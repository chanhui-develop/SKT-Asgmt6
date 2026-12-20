// backend/app.js

import express from "express";
import cors from "cors";

import planRoutes from "./routes/planRoutes.js";
import indexRoutes from "./routes/index.js";
import taskRoutes from "./routes/taskRoutes.js";
import executionRoutes from "./routes/executionRoutes.js";
import reflectionRoutes from "./routes/reflectionRoutes.js";
import exportRoutes from "./routes/exportRoutes.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/", indexRoutes);

app.use(
    "/api/plans",
    planRoutes
);

app.use(
    "/api/tasks",
    taskRoutes
);


app.use(
    "/api/executions",
    executionRoutes
);


app.use(
    "/api/reflections",
    reflectionRoutes
);


app.use(
    "/api/export",
    exportRoutes
);

app.use(notFound);

app.use(errorHandler);

export default app;