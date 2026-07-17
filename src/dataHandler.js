import {addDays, format} from 'date-fns'; 
import { iconFilter, iconsWillBeUsed } from './iconHandler.js';


async function getWeatherData(location) {
    try {
        const todayObject = new Date();
        const nextWeekDateObject = addDays(todayObject, 6);
        const today = format(todayObject, 'yyyy-MM-dd');
        const newxWeekDate = format(nextWeekDateObject, 'yyyy-MM-dd');

        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${today}/${newxWeekDate}?key=MUAWY24H5FE7UVGUTYFAZYLT3&unitGroup=metric`);
        const result = await response.json();
        const formattedData = formatData(result);
        console.log(result);
        console.log(formattedData);
        console.log(iconsWillBeUsed);
        return formattedData

    }catch(err) {
        console.log(err);
    }

}

function formatData(obj) {
    const location = obj.address;
    const currentConditions = {
        conditions: obj.currentConditions.conditions,
        temp: Math.round(obj.currentConditions.temp),
    };
    const todayOverallConditions = {
        description: obj.description,
        feelslike: Math.round(obj.days[0].feelslike),
        sunrise: obj.days[0].sunrise.slice(0, 5),
        sunset: obj.days[0].sunset.slice(0, 5),
        humidity: obj.days[0].humidity,
        precip: obj.days[0].precip,
        pressure: obj.days[0].pressure,
        uvindex: obj.days[0].uvindex,
    };
    const hourlyConditionsIn24Hours = fomatHourlyData([...obj.days[0].hours, ...obj.days[1].hours], obj.currentConditions.datetime);
    const overallConditionsInAWeek = getConditionsInAWeek(obj.days);

    return {location, currentConditions, todayOverallConditions, hourlyConditionsIn24Hours, overallConditionsInAWeek};

}

function fomatHourlyData(arr, currentTime) {
    const current = Number(currentTime.slice(0, 2));
    const conditionsIn24Hours = []
    for(let i = current; i < current + 24; i++) {
        const hourlycondition = {
            icon: arr[i].icon,
            datetime: arr[i].datetime,
            temp: Math.round(arr[i].temp),
        }
        conditionsIn24Hours.push(hourlycondition);
        iconFilter(hourlycondition.icon);
    }
    return conditionsIn24Hours;
}

function getConditionsInAWeek(arr) {
    const conditionsInAWeek = arr.map(day => {
        const conditionsOfThisDay = {
            datetime: day.datetime,
            icon: day.icon,
            tempmax: Math.round(day.tempmax),
            tempmin: Math.round(day.tempmin),
        }
        iconFilter(day.icon);
        return conditionsOfThisDay;
    })
    return conditionsInAWeek;
}

function handleGeolocation(obj) {
    const latitude = obj.coords.latitude;
    const longitude = obj.coords.longitude;
    return {latitude, longitude};
}

async function reverseTrackGeolocation(obj) {
    const location = handleGeolocation(obj);
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${location.latitude}&lon=${location.longitude}&format=json&accept-language=en-US`);
    const result = await response.json();
    console.log(result);
    return result;
}



export {getWeatherData, handleGeolocation, reverseTrackGeolocation};