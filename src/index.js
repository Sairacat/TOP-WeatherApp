async function getWeatherData(location, date) {
    try {
        const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${date}?key=MUAWY24H5FE7UVGUTYFAZYLT3&unitGroup=metric`);
        const result = await response.json();
        console.log(result);
    }catch(err) {
        console.log(err);
    }

}

getWeatherData('hongkong', '2026-07-09');