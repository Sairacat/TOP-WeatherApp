function renderCurrentCondtion(obj) {
    const location = document.querySelector('.location');
    const currentCondition = document.querySelector('.current-condition > .condition');
    const currentTemp = document.querySelector('.current-condition > .temp');

    location.textContent = obj.location;
    currentCondition.textContent = obj.currentConditions.conditions;
    currentTemp.textContent = obj.currentConditions.temp;
}

export{renderCurrentCondtion};