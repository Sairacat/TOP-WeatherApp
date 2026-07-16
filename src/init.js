import { getWeatherData } from "./dataHandler.js";
import { loadIconsPath, getIconMap, clearIconsArray, iconsWillBeUsed} from "./iconHandler.js";
import { renderCurrentCondition, renderHourlyPanel, renderDailyColumn, renderOverallConditions, clearHourlyPanelAndDailyColumn, showLoadingDialog, closeLoadingDialog } from "./displayController.js";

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
    const cancelBtn = document.querySelector('.cancel');

    changeCityBtn.addEventListener('click', () => {
        formDialog.showModal();
        cityForm.reset();
    })

    cancelBtn.addEventListener('click', () => {
        formDialog.close();
        cityForm.reset();
    })

    cityForm.addEventListener('submit', (e) => {
        e.preventDefault();
        loadPage(userInput.value);
        formDialog.close();
        cityForm.reset();
        showLoadingDialog()
    })


}


async function loadPage(str) {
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
}

async function initlizeFirstTimeLoad() {
    showLoadingDialog();
    const formattedData = await getWeatherData('hongkong');
    const moduleArray = await Promise.all(loadIconsPath(iconsWillBeUsed));
    const iconMap = getIconMap(moduleArray);
    renderCurrentCondition(formattedData);
    renderHourlyPanel(formattedData.hourlyConditionsIn24Hours, iconMap);
    renderDailyColumn(formattedData.overallConditionsInAWeek, iconMap);
    renderOverallConditions(formattedData);
    intializeUnitBtnEvent();
    initializeChangeCityEvent();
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

export {initlizeFirstTimeLoad};