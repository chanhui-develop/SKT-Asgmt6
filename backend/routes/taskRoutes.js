// backend/routes/taskRoutes.js

import express from "express";

import {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} from "../controllers/taskController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

/**
 * ======================================================
 * 모든 Task API는 로그인 필요
 * ======================================================
 */
router.use(authMiddleware);

/**
 * POST /api/tasks
 * Create Task
 */
router.post(
    "/",
    createTask
);

/**
 * GET /api/tasks
 * Get Tasks
 */
router.get(
    "/",
    getTasks
);

/**
 * GET /api/tasks/:id
 * Get Task Detail
 */
router.get(
    "/:id",
    getTaskById
);

/**
 * PUT /api/tasks/:id
 * Update Task
 */
router.put(
    "/:id",
    updateTask
);

/**
 * DELETE /api/tasks/:id
 * Soft Delete Task
 */
router.delete(
    "/:id",
    deleteTask
);

export default router;