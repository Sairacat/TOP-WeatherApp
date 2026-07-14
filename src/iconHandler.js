const iconsWillBeUsed = [];
const iconsObject = {};

function iconFilter(iconName) {
    if(!iconsWillBeUsed.includes(iconName)) {
        iconsWillBeUsed.push(iconName);
    }
}

function loadIconsPath(arr) {
    const iconsWillBePromised = arr.map(async icon => {
        const iconPath = await import (`./icons/${icon}.svg`);
        iconsObject[icon] = undefined;
        return iconPath;
    })
    console.log(iconsObject);
    return iconsWillBePromised;
}

function getIconsPath(arr) {
    Object.keys(iconsObject).forEach((key, index) => {
        iconsObject[key] = arr[index].default;
    })
}



export {iconFilter, loadIconsPath, getIconsPath, iconsWillBeUsed, iconsObject};