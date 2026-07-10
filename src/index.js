async function getWeatherDataToday(location, date) {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${date}?key=MUAWY24H5FE7UVGUTYFAZYLT3&unitGroup=metric`);
        const result = await response.json();
        const formattedData = formatData(result);

        console.log(formattedData);

    }catch(err) {
        console.log(err);
    }

}

function formatData(obj) {
    const location = obj.address;
    const currentConditions = {
        conditon: obj.currentConditions.conditions,
        temp: obj.currentConditions.temp,
    };
    const overallConditions = {
        description: obj.days[0].description,
        feelslike: obj.days[0].feelslike,
        tempmax: obj.days[0].tempmax,
        tempmin: obj.days[0].tempmin,
        sunrise: obj.days[0].sunrise.slice(0, 5),
        sunset: obj.days[0].sunset.slice(0, 5),
        humidity: obj.days[0].humidity,
        precip: obj.days[0].precip,
        pressure: obj.days[0].pressure,
        visibility: obj.days[0].visibility,
        uvindex: obj.days[0].uvindex,
    };
    const hourlyConditions = fomatHourlyData(obj.days[0].hours, obj.currentConditions.datetime);

    return {location, currentConditions, overallConditions, hourlyConditions};

}

function fomatHourlyData(arr, currentTime) {
    const current = Number(currentTime.slice(0, 2));
    const hourlyArray = []
    for(let i = current; i < 24; i++) {
        const hourlycondition = {
            condition: arr[i].conditions,
            datetime: arr[i].datetime,
            temp: arr[i].temp,
        }
        hourlyArray.push(hourlycondition);
    }
    return hourlyArray;
}

getWeatherDataToday('taipei', '2026-07-10');