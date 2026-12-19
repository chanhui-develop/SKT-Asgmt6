import { Router } from "express";

import planRoutes from "./planRoutes.js";
import taskRoutes from "./taskRoutes.js";
import executionRoutes from "./executionRoutes.js";
import reflectionRoutes from "./reflectionRoutes.js";
import exportRoutes from "./exportRoutes.js";

const router = Router();



/**
 * Root API
 */
router.get("/", (req, res) => {

    res.json({

        message:
            "Plan-Do-See API",

        version:
            "1.0.0",

        status:
            "OK"

    });

});



/**
 * Health Check
 */
router.get("/health", (req, res) => {

    res.status(200).json({

        status:
            "OK",

        database:
            "connected",

        timestamp:
            new Date().toISOString()

    });

});



/**
 * Plan API
 *
 * /api/plans
 */
router.use(
    "/api/plans",
    planRoutes
);



/**
 * Task API
 *
 * /api/tasks
 */
router.use(
    "/api/tasks",
    taskRoutes
);

/**
 * Execution API
 *
 * /api/executions
 */
router.use(
    "/api/executions",
    executionRoutes
);

/**
 * Reflection API
 *
 * /api/reflections
 */
router.use(
    "/api/reflections",
    reflectionRoutes
);

/**
 * Export API
 *
 * /api/export
 */
router.use(
    "/api/export",
    exportRoutes
);

export default router;