const iconsWillBeUsed = [];

function iconFilter(iconName) {
    if(!iconsWillBeUsed.includes(iconName)) {
        iconsWillBeUsed.push(iconName);
    }
}

function loadIconsPath(arr) {
    const iconsWillBePromised = arr.map(async icon => {

        const iconModule = await import (`./icons/${icon}.svg`);
        return {name: icon, path: iconModule.default};
    })
    return iconsWillBePromised;
}

function getIconMap(arr) {
    const iconMap = {};
    arr.forEach((obj) => {
        iconMap[obj.name] = obj.path;
    })

    return iconMap;
}

function clearIconsArray() {
    iconsWillBeUsed.length = 0;
}



export {iconFilter, loadIconsPath, getIconMap, clearIconsArray, iconsWillBeUsed};