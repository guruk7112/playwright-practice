import fs from "fs";

export default class JsonUtil {

    constructor(filePath) {
        this.filePath = filePath;
        this.data = null;
    }

    // Load JSON File
    loadJson() {
        const file = fs.readFileSync(this.filePath, "utf-8");
        this.data = JSON.parse(file);
    }

    // Get Full Data
    getAllData() {
        return this.data;
    }

    // Get Data by Key
    getData(key) {
        return this.data[key];
    }

    // Get Nested Data
    getNestedData(...keys) {
        return keys.reduce((acc, key) => acc?.[key], this.data);
    }

    // Write Data (overwrite file)
    writeJson(newData) {
        fs.writeFileSync(this.filePath, JSON.stringify(newData, null, 2));
    }

    // Update Specific Key
    updateKey(key, value) {
        this.data[key] = value;
        this.writeJson(this.data);
    }

    // Verify Data
    verifyData(key, expected) {
        return this.data[key] === expected;
    }
}