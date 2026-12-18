// backend/app.js

import express from "express";
import cors from "cors";

import indexRoutes from "./routes/index.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/", indexRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;