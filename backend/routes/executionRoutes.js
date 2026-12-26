import express from "express";

import {
    createExecution,
    getExecutions,
    getExecutionById,
    updateExecution,
    deleteExecution
} from "../controllers/executionController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";


const router = express.Router();



/**
 * CREATE EXECUTION
 */
router.post(
    "/",
    authMiddleware,
    createExecution
);



/**
 * GET EXECUTIONS
 */
router.get(
    "/",
    authMiddleware,
    getExecutions
);



/**
 * GET EXECUTION BY ID
 */
router.get(
    "/:id",
    authMiddleware,
    getExecutionById
);



/**
 * UPDATE EXECUTION
 */
router.put(
    "/:id",
    authMiddleware,
    updateExecution
);



/**
 * DELETE EXECUTION
 */
router.delete(
    "/:id",
    authMiddleware,
    deleteExecution
);



export default router;