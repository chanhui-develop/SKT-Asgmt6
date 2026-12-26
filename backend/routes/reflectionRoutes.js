import express from "express";

import {
    createReflection,
    getReflections,
    getReflectionById,
    updateReflection,
    deleteReflection,
    getReflectionSummary
} from "../controllers/reflectionController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";


const router = express.Router();


/**
 * CREATE REFLECTION
 */
router.post(
    "/",
    authMiddleware,
    createReflection
);


/**
 * GET REFLECTIONS
 */
router.get(
    "/",
    authMiddleware,
    getReflections
);


/**
 * GET REFLECTION SUMMARY
 */
router.get(
    "/summary/:planId",
    authMiddleware,
    getReflectionSummary
);


/**
 * GET REFLECTION BY ID
 */
router.get(
    "/:id",
    authMiddleware,
    getReflectionById
);


/**
 * UPDATE REFLECTION
 */
router.put(
    "/:id",
    authMiddleware,
    updateReflection
);


/**
 * DELETE REFLECTION
 */
router.delete(
    "/:id",
    authMiddleware,
    deleteReflection
);


export default router;