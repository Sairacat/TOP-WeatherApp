import "./styles/css-reset.css";
import "./styles/basic.css";
import "./styles/current-condition.css";
import "./styles/hourly-panel.css";
import "./styles/daily-column.css";
import "./styles/overall-conditions.css"
import "./styles/animation.css";
import { initlizeFirstTimeLoad, loadPage, initializeAllEvent } from "./init.js";
import { reverseTrackGeolocation } from "./dataHandler.js";
import { showLoadingDialog } from "./displayController.js";



// initlizeFirstTimeLoad();
showLoadingDialog();
navigator.geolocation.getCurrentPosition(
    (position) => {
        reverseTrackGeolocation(position).then(result => initlizeFirstTimeLoad(result));
    },
    (error) => {
        if(error.PERMISSION_DENIED) {
            loadPage('Hongkong');
            initializeAllEvent();
        }
    }
)