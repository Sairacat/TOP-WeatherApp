import "./styles/css-reset.css";
import "./styles/current-condition.css";
import "./styles/hourly-panel.css";
import { getWeatherData } from "./dataHandler.js";
import { loadIconsPath, getIconsPath, iconsWillBeUsed} from "./iconHandler.js";
import { renderCurrentCondtion, renderHourlyPanel } from "./displayController.js";

async function init() {
    const formattedData = await getWeatherData('wenzhou');
    const moduleArray = await Promise.all(loadIconsPath(iconsWillBeUsed));
    getIconsPath(moduleArray);
    renderCurrentCondtion(formattedData);
    renderHourlyPanel(formattedData.hourlyConditionsIn24Hours);
}

init();