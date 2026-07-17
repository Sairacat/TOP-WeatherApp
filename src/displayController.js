import { format, parseISO } from "date-fns";

function renderCurrentCondition(obj) {
    const location = document.querySelector('.location');
    const currentCondition = document.querySelector('.current-condition > .condition');
    const currentTemp = document.querySelector('.current-condition > .temp');

    location.textContent = handleLocationName(obj.location);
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
    const descriptionValue = document.querySelector('.des-value');
    descriptionValue.textContent = obj.todayOverallConditions.description;

    const sun = document.querySelector('.sun');
    const sunrise = document.querySelector('.sunrise');
    const sunset = document.querySelector('.sunset');
    const sunriseTime = document.querySelector('.sunrise-time');
    const sunsetTime = document.querySelector('.sunset-time');
    sunriseTime.textContent = handleSunTime(obj.todayOverallConditions.sunrise);
    sunsetTime.textContent = handleSunTime(obj.todayOverallConditions.sunset);
    sun.append(sunrise, sunset);

    const precipAndPressure = document.querySelector('.precip-pressure');
    const precip = document.querySelector('.precip');
    const pressure = document.querySelector('.pressure');
    const precipValue = document.querySelector('.precip-value');
    const pressureValue = document.querySelector('.pressure-value');
    precipValue.textContent = obj.todayOverallConditions.precip + 'mm';
    pressureValue.textContent = Math.round(obj.todayOverallConditions.pressure) + 'hPa';
    precipAndPressure.append(precip, pressure);

    const feelslikeAndUvindex = document.querySelector('.feelslike-uvindex');
    const feelslike = document.querySelector('.feelslike');
    const uvindex = document.querySelector('.uvindex');
    const feelslikeTemp = document.querySelector('.feelslike-value');
    const uvindexValue = document.querySelector('.uvindex-value');
    feelslikeTemp.classList.add('unit-identifier');
    feelslikeTemp.textContent = obj.todayOverallConditions.feelslike;
    uvindexValue.textContent = obj.todayOverallConditions.uvindex;
    feelslikeAndUvindex.append(feelslike, uvindex);

    overallConditions.append(description, sun, precipAndPressure, feelslikeAndUvindex);

}

function clearHourlyPanelAndDailyColumn() {
    const hourlyPanel = document.querySelector('.hourly-panel');
    const dailyColumn = document.querySelector('.daily-column');

    hourlyPanel.replaceChildren();
    dailyColumn.replaceChildren();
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

function handleLocationName(str) {
    const nameArray = str.split('');
    nameArray[0] = nameArray[0].toUpperCase();

    for(let i = 0; i < nameArray.length; i++) {
        if(nameArray[i] === ' ' && nameArray[i + 1] !== undefined) {
            nameArray[i + 1] = nameArray[i + 1].toUpperCase();
        }
    }

    return nameArray.join('')
}

function showLoadingDialog() {
    const loadingDialog = document.getElementById('loading-dialog');
    loadingDialog.showModal();
}

function closeLoadingDialog() {
    const loadingDialog = document.getElementById('loading-dialog');
    loadingDialog.close();
}

function showErrorDialog() {
    const errorDialog = document.getElementById('error-dialog');
    errorDialog.showModal();
}



export{renderCurrentCondition, 
       renderHourlyPanel,
       renderDailyColumn,
       renderOverallConditions,
       clearHourlyPanelAndDailyColumn,
       showLoadingDialog,
       closeLoadingDialog,
       showErrorDialog,
      };



