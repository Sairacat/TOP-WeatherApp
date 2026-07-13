import "./styles/css-reset.css";
import "./styles/weather-column.css";
import { getWeatherData } from "./dataHandler.js";
import { renderCurrentCondtion } from "./displayController.js";

getWeatherData('wenzhou').then(result => renderCurrentCondtion(result));