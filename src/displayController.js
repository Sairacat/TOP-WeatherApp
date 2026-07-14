import { format, parseISO } from "date-fns";

function renderCurrentCondition(obj) {
    const location = document.querySelector('.location');
    const currentCondition = document.querySelector('.current-condition > .condition');
    const currentTemp = document.querySelector('.current-condition > .temp');

    location.textContent = obj.location.slice(0,1).toUpperCase() + obj.location.slice(1);
    currentCondition.textContent = obj.currentConditions.conditions;
    currentTemp.textContent = obj.currentConditions.temp;
}

function renderHourlyPanel(arr, obj) {
    const hourlyPanel = document.querySelector('.hourly-panel');
    
    for(const hour of arr) {
        const hourlyUnit = document.createElement('div');
        hourlyUnit.classList.add('hourly-unit');
        const timeLine = document.createElement('div');
        const icon = document.createElement('img');
        const temp = document.createElement('div');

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

        date.textContent = handleDate(day.datetime);
        icon.src = obj[day.icon];
        tempmax.textContent = day.tempmax;
        tempmin.textContent = day.tempmin;

        temp.append(tempmax, tempmin);
        dailyUnit.append(date, icon, temp);
        dailyColumn.append(dailyUnit);
    }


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

export{renderCurrentCondition, renderHourlyPanel, renderDailyColumn};



