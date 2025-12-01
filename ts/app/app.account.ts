import App from "./app.js";
import * as Requests from "./../utils/utils.requests.js";
import * as Functions from "./../utils/utils.functions.js";

export default class Account {
    private userID: ID | null = null;
    private token: Token | null = null;

    constructor(private app: App) {
        
    }

    public async isTokenValid(): Promise<boolean> {
        const token: Token = Functions.getCookie("token");

        const isTokenValidReqRes: any = await Requests.user.isTokenValid(token);
        if (!isTokenValidReqRes.success) {
            Functions.redirect("login");
            return false;
        }

        const userID: ID = Number(isTokenValidReqRes.userID);

        this.userID = userID;
        this.token = token;

        return true;
    }

    public getUserData(): UserData {
        return {
            id: this.userID,
            token: this.token,
        };
    }

    public isLoggedIn(): boolean {
        return (this.userID != null && this.token != null);
    }
};
