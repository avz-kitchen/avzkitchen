/* Opens the cookie banner again from anywhere (the footer link uses it). */
export const COOKIE_SETTINGS_EVENT = "avz:cookie-settings";
export const openCookieSettings = () => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
