import { iconsObject } from "./iconHandler.js";

function renderCurrentCondtion(obj) {
    const location = document.querySelector('.location');
    const currentCondition = document.querySelector('.current-condition > .condition');
    const currentTemp = document.querySelector('.current-condition > .temp');

    location.textContent = obj.location;
    currentCondition.textContent = obj.currentConditions.conditions;
    currentTemp.textContent = obj.currentConditions.temp;
}

function renderHourlyPanel(arr) {
    const hourlyPanel = document.querySelector('.hourly-panel');
    
    for(const hour of arr) {
        const hourlyUnit = document.createElement('div');
        hourlyUnit.classList.add('hourly-unit');
        const timeLine = document.createElement('div');
        const icon = document.createElement('img');
        const temp = document.createElement('div');

        timeLine.textContent = hour === arr[0] ? 'Now' : handleDatetime(hour.datetime);
        icon.src = iconsObject[hour.icon];
        temp.textContent = hour.temp;

        hourlyUnit.append(timeLine, icon, temp);
        hourlyPanel.append(hourlyUnit);
    }
}

export{renderCurrentCondtion, renderHourlyPanel};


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

