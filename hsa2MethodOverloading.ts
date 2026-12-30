class Report {
    reportStep(msg: string, status: string): void;

    reportStep(msg: string, status: string, snap: boolean): void;

    reportStep(msg: string, status: string, snap?: boolean): void {

        console.log("Message: " + msg);
        console.log("Status: " + status);

        if (snap === true) {
            console.log("Snapshot Taken");
        }
        else if (snap === false) {
            console.log("Snapshot Not Taken");
        }

        console.log("------------------------");
    }

    testReport(): void {

        console.log("===== METHOD OVERLOADING =====");

        this.reportStep("Login Successful", "PASS");

        this.reportStep("Login Failed", "FAIL", true);

        this.reportStep("Logout Successful", "PASS", false);
    }
}

const report = new Report();

report.testReport();