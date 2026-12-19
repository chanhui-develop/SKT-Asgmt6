import express from "express";

import {
    createExecution,
    getExecutions,
    getExecutionById,
    updateExecution,
    deleteExecution
} from "../controllers/executionController.js";

const router = express.Router();


/**
 * CREATE EXECUTION
 */
router.post(
    "/",
    createExecution
);


/**
 * GET EXECUTIONS
 */
router.get(
    "/",
    getExecutions
);


/**
 * GET EXECUTION BY ID
 */
router.get(
    "/:id",
    getExecutionById
);


/**
 * UPDATE EXECUTION
 */
router.put(
    "/:id",
    updateExecution
);


/**
 * DELETE EXECUTION
 */
router.delete(
    "/:id",
    deleteExecution
);


export default router;