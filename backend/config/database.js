import sqlite3 from "sqlite3";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const databaseDir = path.join(__dirname, "..", "database");

if (!fs.existsSync(databaseDir)) {
    fs.mkdirSync(databaseDir, { recursive: true });
}

const databasePath = path.join(databaseDir, "pds.sqlite");

let db = null;

export default function connectDatabase() {
    return new Promise((resolve, reject) => {

        db = new sqlite3.Database(databasePath, (error) => {

            if (error) {
                return reject(error);
            }

            db.run("PRAGMA foreign_keys = ON;");

            console.log("✅ SQLite Connected");
            console.log(`📁 ${databasePath}`);

            resolve(db);

        });

    });
}

export { db };