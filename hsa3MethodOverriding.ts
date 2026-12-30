class BasePage {

    findElement(): void {
        console.log("Finding the web element");
    }

    clickElement(): void {
        console.log("Clicking the web element");
    }

    enterText(): void {
        console.log("Entering text into the web element");
    }

    performCommonTasks(): void {
        console.log("Performing common tasks in BasePage");
    }
}
class LoginPage extends BasePage {

    override performCommonTasks(): void {

        super.performCommonTasks();

        console.log("Performing Login Page specific tasks");
    }
}
console.log("===== BASE PAGE =====");

const basePage = new BasePage();

basePage.findElement();
basePage.clickElement();
basePage.enterText();
basePage.performCommonTasks();

console.log("===== LOGIN PAGE =====");

const loginPage = new LoginPage();

loginPage.findElement();
loginPage.clickElement();
loginPage.enterText();
loginPage.performCommonTasks();