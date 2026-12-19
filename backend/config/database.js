import sqlite3 from "sqlite3";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import initDatabase from "../database/initDatabase.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const databaseDirectory = path.join(__dirname, "..", "database");
const databasePath = path.join(databaseDirectory, "pds.sqlite");

if (!fs.existsSync(databaseDirectory)) {
    fs.mkdirSync(databaseDirectory, {
        recursive: true
    });
}

let db = null;

export default async function connectDatabase() {

    if (db) {
        return db;
    }

    return new Promise((resolve, reject) => {

        db = new sqlite3.Database(databasePath, async (error) => {

            if (error) {
                return reject(error);
            }

            try {

                console.log("====================================");
                console.log("✅ SQLite Connected");
                console.log(`📁 ${databasePath}`);
                console.log("====================================");

                await initDatabase(db);

                resolve(db);

            } catch (initError) {

                db.close();

                db = null;

                reject(initError);

            }

        });

    });

}

export { db };