import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import session from "express-session";
import SQLiteStoreFactory from "connect-sqlite3";

import planRoutes from "./routes/planRoutes.js";
import indexRoutes from "./routes/index.js";
import taskRoutes from "./routes/taskRoutes.js";
import executionRoutes from "./routes/executionRoutes.js";
import reflectionRoutes from "./routes/reflectionRoutes.js";
import exportRoutes from "./routes/exportRoutes.js";
import authRoutes from "./routes/authRoutes.js";

import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";

const SQLiteStore = SQLiteStoreFactory(session);

const app = express();

app.use(cors({

    origin: "http://localhost:5500",

    credentials: true

}));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

console.log("SESSION_SECRET =", process.env.SESSION_SECRET);

app.use(
    session({

        store: new SQLiteStore({

            db: "sessions.sqlite",

            dir: "./backend/database"

        }),

        secret: process.env.SESSION_SECRET,

        resave: false,

        saveUninitialized: false,

        cookie: {

            httpOnly: true,

            secure: false,

            sameSite: "lax",

            maxAge: 1000 * 60 * 30

        }

    })
);

app.use("/", indexRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/plans", planRoutes);

app.use("/api/tasks", taskRoutes);

app.use("/api/executions", executionRoutes);

app.use("/api/reflections", reflectionRoutes);

app.use("/api/export", exportRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;