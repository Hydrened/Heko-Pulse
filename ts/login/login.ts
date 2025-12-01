import App from "./../app/app.js";
import * as Requests from "./../utils/utils.requests.js";
import * as Functions from "./../utils/utils.functions.js";

class Login {
    private readonly emailInputElement: HTMLInputElement = document.querySelector("#email-input")!;
    private readonly passwordInputElement: HTMLInputElement = document.querySelector("#password-input")!;
    private readonly loginButtonElement: HTMLButtonElement = document.querySelector("#login-button")!;

    constructor() {
        this.initEvents();
    }

    private initEvents(): void {
        this.loginButtonElement.addEventListener("click", () => this.loginButtonOnClick());
    }

    private async loginButtonOnClick(): Promise<void> {
        const email: string = this.emailInputElement.value;
        const password: string = this.passwordInputElement.value;

        const loginReqRes: any = await Requests.user.login(email, password);
        if (!loginReqRes.success) {
            console.error(loginReqRes.error); // temp
            return;
        }

        const userID: ID = loginReqRes.userID;
        Functions.setCookie("userID", String(userID), 7);

        const token: Token = loginReqRes.token;
        Functions.setCookie("token", String(token), 7);

        Functions.redirect();
    }
};

window.addEventListener("load", async () => {
    const notAvailable: boolean = (await App.init() != 0);
    if (notAvailable) {
        return;
    }

    new Login();
});
