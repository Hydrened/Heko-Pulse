import Account from "./app.account.js";
import * as Requests from "./../utils/utils.requests.js";
import "./../utils/utils.types.js";

export default class App {
    private readonly account: Account;

    constructor() {
        this.account = new Account(this);
    }

    public static async init(): Promise<number> {
        const getResponseResRes: any = await Requests.app.getResponse();
        if (!getResponseResRes.success) {
            console.error("No internet connection.");
            return 1;
        }

        const response: number = (getResponseResRes.response as number);
        switch (response) {
            case 200: return 0;
            case 503: break;
            default: break;
        }

        // show maintenance popup
        
        return 1;
    }

    public async isTokenValid(): Promise<boolean> {
        return await this.account.isTokenValid();
    }
    
    public getUserData(): UserData {
        return this.account.getUserData();
    }

    public isLoggedIn(): boolean {
        return this.account.isLoggedIn();
    }
};
