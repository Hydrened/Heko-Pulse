import AppPath from "./../utils/utils.app-path.js";

export function redirect(path: string = ""): void {
    window.location.href = `${AppPath}/pulse/${path}`;
}

export function getCookie(name: string): string {
    const cookies: string[] = document.cookie.split("; ");

    for (const c of cookies) {
        const [key, value] = c.split("=");

        if (key == name) {
            return decodeURIComponent(value);
        }
    }

    return "";
}

export function setCookie(name: string, value: string, days: number = 365): void {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}
