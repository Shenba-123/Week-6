class APIClient {

    sendRequest(endpoint: string): void;

    sendRequest(endpoint: string, requestBody: string, requestStatus: boolean): void;

    sendRequest(endpoint: string, requestBody?: string, requestStatus?: boolean): void {

        console.log("Endpoint: " + endpoint);

        if (requestBody !== undefined) {
            console.log("Request Body: " + requestBody);
        }

        if (requestStatus === true) {
            console.log("Request Successful");
        }
        else if (requestStatus === false) {
            console.log("Request Failed");
        }

        console.log("------------------------");
    }

    testAPI(): void {

        console.log("===== METHOD OVERLOADING =====");

        this.sendRequest("/users");

        this.sendRequest("/login", "username=admin", true);

        this.sendRequest("/logout", "logout=true", false);
    }
}

const api = new APIClient();

api.testAPI();