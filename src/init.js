function intializeUnitBtnEvent() {
    const unitBtn = document.getElementById('unit-btn');
    unitBtn.addEventListener('click', () => {
        unitBtn.classList.toggle('metric');
        const temps = document.querySelectorAll('.unit-identifier');
        if(!unitBtn.classList.contains('metric')) {
            temps.forEach(temp => convertToFahrenheit(temp));
        }else {
            temps.forEach(temp => convertToCelsius(temp));
        }
    })
}

function initializeChangeCityEvent() {
    const changeCityBtn = document.getElementById('change-city');
    const formDialog = document.getElementById('form-dialog');

    changeCityBtn.addEventListener('click', () => {
        formDialog.showModal();
    })
}

function convertToFahrenheit(elem) {
    let temp = Math.round(Number(elem.textContent) * 1.8 + 32);
    elem.textContent = temp;
}

function convertToCelsius(elem) {
    let temp = Math.round((Number(elem.textContent) - 32) / 1.8);
    elem.textContent = temp;
}

export {intializeUnitBtnEvent, initializeChangeCityEvent};