// backend/server.js

import dotenv from "dotenv";
dotenv.config();

console.log("SESSION_SECRET =", process.env.SESSION_SECRET);
import app from "./app.js";
import connectDatabase from "./config/database.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {

        await connectDatabase();

        app.listen(PORT, () => {
            console.log("====================================");
            console.log("🚀 PDS Server Started");
            console.log(`🌐 http://localhost:${PORT}`);
            console.log("====================================");
        });

    } catch (error) {

        console.error("❌ Failed to start server");
        console.error(error);

        process.exit(1);

    }
}

startServer();