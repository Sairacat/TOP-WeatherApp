import { getWeatherData } from "./dataHandler.js";
import { loadIconsPath, getIconMap, clearIconsArray, iconsWillBeUsed} from "./iconHandler.js";
import { renderCurrentCondition,
         renderHourlyPanel, 
         renderDailyColumn, 
         renderOverallConditions, 
         clearHourlyPanelAndDailyColumn, 
         showLoadingDialog, 
         closeLoadingDialog,
         showErrorDialog } from "./displayController.js";

function initializeAllEvent() {
    initializeChangeCityEvent();
    initializeErrorDialogEvent();
    intializeUnitBtnEvent();
}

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
    const cityForm = document.getElementById('city-form');
    const userInput = document.getElementById('city');
    const formWrapper = document.getElementById('form-wrapper');
    const cancelBtn = document.querySelector('.cancel');

    changeCityBtn.addEventListener('click', () => {
        formDialog.showModal();
        cityForm.reset();
    })

    cancelBtn.addEventListener('click', () => {
        formDialog.close();
        cityForm.reset();
        formWrapper.classList.remove('dialog-shake');
    })

    cityForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if(userInput.validity.valueMissing || userInput.value.trim() === '' || userInput.validity.patternMismatch) {
            e.preventDefault();
            userInput.style.borderColor = 'red';
            formWrapper.classList.remove('dialog-shake');
            setTimeout(() => {
                formWrapper.classList.add('dialog-shake');
            }, 0);
            return;
        }

        loadPage(userInput.value);
        formDialog.close();
        cityForm.reset();
        showLoadingDialog()
        formWrapper.classList.remove('dialog-shake');
    })
}

function initializeErrorDialogEvent() {
    const refreshBtn = document.querySelector('.refresh');
    const errorDialog = document.getElementById('error-dialog');
    refreshBtn.addEventListener('click', () => {
        errorDialog.close();
        location.reload();
    })
}



async function loadPage(str) {
    try {
        clearIconsArray();
        clearHourlyPanelAndDailyColumn();

        const formattedData = await getWeatherData(str);
        const moduleArray = await Promise.all(loadIconsPath(iconsWillBeUsed));
        const iconMap = getIconMap(moduleArray);
        renderCurrentCondition(formattedData);
        renderHourlyPanel(formattedData.hourlyConditionsIn24Hours, iconMap);
        renderDailyColumn(formattedData.overallConditionsInAWeek, iconMap);
        renderOverallConditions(formattedData);
        closeLoadingDialog();
    }catch {
        showErrorDialog();
    }
}

async function initlizeFirstTimeLoad(obj) {
    const location = `${obj.lat},${obj.lon}`;
    const address = obj.address.city;
    const formattedData = await getWeatherData(location);
    formattedData.location = address;
    const moduleArray = await Promise.all(loadIconsPath(iconsWillBeUsed));
    const iconMap = getIconMap(moduleArray);
    renderCurrentCondition(formattedData);
    renderHourlyPanel(formattedData.hourlyConditionsIn24Hours, iconMap);
    renderDailyColumn(formattedData.overallConditionsInAWeek, iconMap);
    renderOverallConditions(formattedData);
    initializeAllEvent();
    closeLoadingDialog();
}

function convertToFahrenheit(elem) {
    let temp = Math.round(Number(elem.textContent) * 1.8 + 32);
    elem.textContent = temp;
}

function convertToCelsius(elem) {
    let temp = Math.round((Number(elem.textContent) - 32) / 1.8);
    elem.textContent = temp;
}

export {initlizeFirstTimeLoad, loadPage, initializeAllEvent};