import pkg from "pg";
const { Client } = pkg;

export default class PostgresUtil {

    constructor(config) {
        this.config = config;
        this.client = new Client(this.config);
    }

    // Connect to DB
    async connect() {
        await this.client.connect();
    }

    // Execute SELECT Query
    async executeQuery(query, params = []) {
        const result = await this.client.query(query, params);
        return result.rows;
    }

    // Execute Insert/Update/Delete
    async executeUpdate(query, params = []) {
        const result = await this.client.query(query, params);
        return result;
    }

    // Get Single Value
    async getSingleValue(query, params = []) {
        const rows = await this.executeQuery(query, params);
        return rows.length ? Object.values(rows[0])[0] : null;
    }

    // Verify Data
    async verifyData(query, expected, params = []) {
        const actual = await this.getSingleValue(query, params);
        return actual == expected;
    }

    // Close Connection
    async close() {
        await this.client.end();
    }
}