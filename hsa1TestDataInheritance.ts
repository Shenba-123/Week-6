class TestData {

    enterCredentials(): void {
        console.log("Entering login credentials");
    }

    navigateToHomePage(): void {
        console.log("Navigating to Home Page");
    }
}
class LoginTestData extends TestData {

    enterUsername(): void {
        console.log("Entering Username: Admin");
    }

    enterPassword(): void {
        console.log("Entering Password");
    }
}
console.log("===== TEST DATA =====");

let testData = new TestData();

testData.enterCredentials();
testData.navigateToHomePage();

console.log("===== LOGIN TEST DATA =====");

let login = new LoginTestData();

login.enterUsername();
login.enterPassword();

login.enterCredentials();
login.navigateToHomePage();