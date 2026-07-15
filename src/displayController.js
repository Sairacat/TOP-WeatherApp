import { format, parseISO } from "date-fns";

function renderCurrentCondition(obj) {
    const location = document.querySelector('.location');
    const currentCondition = document.querySelector('.current-condition > .condition');
    const currentTemp = document.querySelector('.current-condition > .temp');

    location.textContent = obj.location.slice(0,1).toUpperCase() + obj.location.slice(1);
    currentCondition.textContent = obj.currentConditions.conditions;
    currentTemp.textContent = obj.currentConditions.temp;
    currentTemp.classList.add('unit-identifier');
}

function renderHourlyPanel(arr, obj) {
    const hourlyPanel = document.querySelector('.hourly-panel');
    
    for(const hour of arr) {
        const hourlyUnit = document.createElement('div');
        hourlyUnit.classList.add('hourly-unit');
        const timeLine = document.createElement('div');
        const icon = document.createElement('img');
        const temp = document.createElement('div');
        temp.classList.add('unit-identifier');

        timeLine.textContent = hour === arr[0] ? 'Now' : handleDatetime(hour.datetime);
        icon.src = obj[hour.icon];
        temp.textContent = hour.temp;

        hourlyUnit.append(timeLine, icon, temp);
        hourlyPanel.append(hourlyUnit);
    }
}

function renderDailyColumn(arr, obj) {
    const dailyColumn = document.querySelector('.daily-column');

    for(const day of arr) {
        const dailyUnit = document.createElement('div');
        dailyUnit.classList.add('daily-unit');
        const date = document.createElement('div');
        date.classList.add('date');
        const icon = document.createElement('img');
        const temp = document.createElement('div');
        temp.classList.add('temp')
        const tempmax = document.createElement('div');
        const tempmin = document.createElement('div');
        tempmax.classList.add('unit-identifier');
        tempmin.classList.add('unit-identifier');

        date.textContent = handleDate(day.datetime);
        icon.src = obj[day.icon];
        tempmax.textContent = day.tempmax;
        tempmin.textContent = day.tempmin;

        temp.append(tempmax, tempmin);
        dailyUnit.append(date, icon, temp);
        dailyColumn.append(dailyUnit);
    }


}

function renderOverallConditions(obj) {
    const overallConditions = document.querySelector('.overall-conditions');

    const description = document.querySelector('.description');
    const descriptionValue = document.createElement('div');
    descriptionValue.textContent = obj.todayOverallConditions.description;
    description.append(descriptionValue);

    const sun = document.querySelector('.sun');
    const sunrise = document.querySelector('.sunrise');
    const sunset = document.querySelector('.sunset');
    const sunriseTime = document.createElement('div');
    const sunsetTime = document.createElement('div');
    sunriseTime.textContent = handleSunTime(obj.todayOverallConditions.sunrise);
    sunsetTime.textContent = handleSunTime(obj.todayOverallConditions.sunset);
    sunrise.append(sunriseTime);
    sunset.append(sunsetTime);
    sun.append(sunrise, sunset);

    const precipAndPressure = document.querySelector('.precip-pressure');
    const precip = document.querySelector('.precip');
    const pressure = document.querySelector('.pressure');
    const precipValue = document.createElement('div');
    const pressureValue = document.createElement('div');
    precipValue.textContent = obj.todayOverallConditions.precip + 'mm';
    pressureValue.textContent = Math.round(obj.todayOverallConditions.pressure) + 'hPa';
    precip.append(precipValue);
    pressure.append(pressureValue);
    precipAndPressure.append(precip, pressure);

    const feelslikeAndUvindex = document.querySelector('.feelslike-uvindex');
    const feelslike = document.querySelector('.feelslike');
    const uvindex = document.querySelector('.uvindex');
    const feelslikeTemp = document.createElement('div');
    const uvindexValue = document.createElement('div');
    feelslikeTemp.classList.add('unit-identifier');
    feelslikeTemp.textContent = obj.todayOverallConditions.feelslike;
    uvindexValue.textContent = obj.todayOverallConditions.uvindex;
    feelslike.append(feelslikeTemp);
    uvindex.append(uvindexValue);
    feelslikeAndUvindex.append(feelslike, uvindex);

    overallConditions.append(description, sun, precipAndPressure, feelslikeAndUvindex);

}

function handleDatetime(str) {
    let datetime = str.slice(0, 2);

    if(str.startsWith('0')) {
        datetime = datetime.slice(1);
    }

    if(Number(datetime) > 12) {
        return `${datetime - 12}PM`;
    }else {
        return `${datetime}AM`;
    }
}

function handleDate(str) {
    const dateObject = parseISO(str);
    const formattedDate = format(dateObject, 'eeee');

    return formattedDate;
}

function handleSunTime(str) {
    if(str.startsWith('0')) {
        return str + 'AM';
    }else {
        return Number(str.slice(0,2)) > 12 ? str + 'PM' : str + 'AM'
    }
}


export{renderCurrentCondition, renderHourlyPanel, renderDailyColumn, renderOverallConditions};



