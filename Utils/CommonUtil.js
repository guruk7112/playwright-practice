export default class CommonUtil {

    // 🔹 Generate Random Number (min to max)
    static getRandomNumber(min = 0, max = 1000) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // 🔹 Generate Random String
    static getRandomString(length = 6) {
        const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let result = "";
                              for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    // 🔹 Generate Random Email
    static getRandomEmail() {
        return `user_${this.getRandomString(5)}${this.getRandomNumber(1, 999)}@test.com`;
    }

    // 🔹 Get Current Date
    static getCurrentDate() {
        return new Date();
    }

    // 🔹 Get Formatted Date (dd-MM-yyyy)
    static getFormattedDate() {
        const date = new Date();
        const dd = String(date.getDate()).padStart(2, '0');
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const yyyy = date.getFullYear();
        return `${dd}-${mm}-${yyyy}`;
    }

    // 🔹 Get Date with Offset (+future / -past)
    static getDateWithOffset(days) {
        const date = new Date();
        date.setDate(date.getDate() + days);

        const dd = String(date.getDate()).padStart(2, '0');
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const yyyy = date.getFullYear();

        return `${dd}-${mm}-${yyyy}`;
    }

    // 🔹 Get Timestamp
    static getTimestamp() {
        return Date.now();
    }

    // 🔹 Get Current Time (HH:mm:ss)
    static getCurrentTime() {
        const date = new Date();
        return date.toTimeString().split(" ")[0];
    }

    // 🔹 Get Date & Time Combined
    static getDateTime() {
        return `${this.getFormattedDate()} ${this.getCurrentTime()}`;
    }
}