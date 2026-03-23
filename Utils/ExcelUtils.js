import ExcelJS from "exceljs";
import path from "path";

export default class ExcelUtil {

    constructor(filePath) {
        this.filePath = filePath;
        this.workbook = new ExcelJS.Workbook();
    }

    // Load Excel file
    async loadExcel() {
        await this.workbook.xlsx.readFile(this.filePath);
    }

    // Get Sheet
    getSheet(sheetName) {
        return this.workbook.getWorksheet(sheetName);
    }

    // Get Row Count
    getRowCount(sheetName) {
        const sheet = this.getSheet(sheetName);
        return sheet.actualRowCount;
    }

    // Get Column Count
    getColumnCount(sheetName) {
        const sheet = this.getSheet(sheetName);
        return sheet.actualColumnCount;
    }

    // Read Cell Data
    getCellData(sheetName, row, col) {
        const sheet = this.getSheet(sheetName);
        const cell = sheet.getRow(row).getCell(col).value;
        return cell ? cell.toString() : "";
    }

    // Write Data to Cell
    async setCellData(sheetName, row, col, value) {
        const sheet = this.getSheet(sheetName);
        sheet.getRow(row).getCell(col).value = value;
        await this.workbook.xlsx.writeFile(this.filePath);
    }

    // Read All Data (Array of Objects)
    getAllData(sheetName) {
        const sheet = this.getSheet(sheetName);
        let data = [];

        for (let r = 2; r <= sheet.actualRowCount; r++) {
            let row = sheet.getRow(r);

            let obj = {
                url: row.getCell(1).toString(),
                username: row.getCell(2).toString(),
                password: row.getCell(3).toString()
            };

            data.push(obj);
        }
        return data;
    }

    // Verify Expected Data
    verifyCellData(sheetName, row, col, expected) {
        const actual = this.getCellData(sheetName, row, col);
        return actual === expected;
    }
}