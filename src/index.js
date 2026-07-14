import "./styles/css-reset.css";
import "./styles/basic.css";
import "./styles/current-condition.css";
import "./styles/hourly-panel.css";
import "./styles/daily-column.css";
import { getWeatherData } from "./dataHandler.js";
import { loadIconsPath, getIconMap, iconsWillBeUsed} from "./iconHandler.js";
import { renderCurrentCondition, renderHourlyPanel, renderDailyColumn } from "./displayController.js";

async function init() {
    const formattedData = await getWeatherData('wenzhou');
    const moduleArray = await Promise.all(loadIconsPath(iconsWillBeUsed));
    const iconMap = getIconMap(moduleArray);
    renderCurrentCondition(formattedData);
    renderHourlyPanel(formattedData.hourlyConditionsIn24Hours, iconMap);
    renderDailyColumn(formattedData.overallConditionsInAWeek, iconMap);
}

init();