class Browser {

    browserName: string;
    browserVersion: number;

    constructor(browserName: string, browserVersion: number) {
        this.browserName = browserName;
        this.browserVersion = browserVersion;
    }

    openURL(): void {
        console.log(`${this.browserName} is opening the URL`);
    }

    closeBrowser(): void {
        console.log(`${this.browserName} browser is closed`);
    }

    navigateBack(): void {
        console.log(`${this.browserName} is navigating back`);
    }
}

class Chrome extends Browser {

    openIncognito(): void {
        console.log("Chrome opened in Incognito mode");
    }

    clearCache(): void {
        console.log("Chrome cache cleared");
    }
}

class Edge extends Browser {

    takeSnap(): void {
        console.log("Edge screenshot taken");
    }

    clearCookies(): void {
        console.log("Edge cookies cleared");
    }
}
class Safari extends Browser {

    readerMode(): void {
        console.log("Safari Reader Mode enabled");
    }

    fullScreenMode(): void {
        console.log("Safari Full Screen Mode enabled");
    }
}

console.log("===== CHROME BROWSER =====");

let chrome = new Chrome("Chrome", 120);

console.log(chrome.browserName);
console.log(chrome.browserVersion);

chrome.openURL();
chrome.navigateBack();
chrome.openIncognito();
chrome.clearCache();
chrome.closeBrowser();

console.log("===== EDGE BROWSER =====");

let edge = new Edge("Edge", 121);

console.log(edge.browserName);
console.log(edge.browserVersion);

edge.openURL();
edge.navigateBack();
edge.takeSnap();
edge.clearCookies();
edge.closeBrowser();

console.log("===== SAFARI BROWSER =====");

let safari = new Safari("Safari", 17);

console.log(safari.browserName);
console.log(safari.browserVersion);

safari.openURL();
safari.navigateBack();
safari.readerMode();
safari.fullScreenMode();
safari.closeBrowser();