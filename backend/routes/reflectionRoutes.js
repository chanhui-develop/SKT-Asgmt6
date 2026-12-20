import express from "express";

import {
    createReflection,
    getReflections,
    getReflectionById,
    updateReflection,
    deleteReflection,
    getReflectionSummary
} from "../controllers/reflectionController.js";

const router = express.Router();


/**
 * CREATE REFLECTION
 */
router.post(
    "/",
    createReflection
);


/**
 * GET REFLECTIONS
 */
router.get(
    "/",
    getReflections
);

/**
 * GET /summary/:planId
 * Reflection Summary
 */
router.get(
    "/summary/:planId",
    getReflectionSummary
);

/**
 * GET REFLECTION BY ID
 */
router.get(
    "/:id",
    getReflectionById
);


/**
 * UPDATE REFLECTION
 */
router.put(
    "/:id",
    updateReflection
);


/**
 * DELETE REFLECTION
 */
router.delete(
    "/:id",
    deleteReflection
);


export default router;