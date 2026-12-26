// backend/controllers/taskController.js

import {
    createTaskService,
    getTasksService,
    getTaskByIdService,
    updateTaskService,
    deleteTaskService
} from "../services/taskService.js";


/**
 * ======================================================
 * POST /api/tasks
 * Create Task
 * ======================================================
 */

export async function createTask(req, res) {

    try {

        const userId = req.session.userId;

        const taskId =
            await createTaskService(
                userId,
                req.body
            );

        return res.status(201).json({

            success: true,

            message:
                "Task created successfully.",

            data: {

                id: taskId

            }

        });

    } catch(error) {

        console.error(
            "Create Task Error:",
            error
        );

        return res.status(400).json({

            success:false,

            message:
                error.message

        });

    }

}




/**
 * ======================================================
 * GET /api/tasks
 * Get Tasks
 * ======================================================
 */

export async function getTasks(req, res) {

    try {

        const userId = req.session.userId;

        const tasks =
            await getTasksService(
                userId,
                req.query
            );

        return res.status(200).json({

            success:true,

            data:tasks

        });

    } catch(error) {

        console.error(
            "Get Tasks Error:",
            error
        );

        return res.status(500).json({

            success:false,

            message:
                error.message

        });

    }

}




/**
 * ======================================================
 * GET /api/tasks/:id
 * Get Task Detail
 * ======================================================
 */

export async function getTaskById(req, res) {

    try {

        const userId = req.session.userId;

        const task =
            await getTaskByIdService(
                req.params.id,
                userId
            );

        return res.status(200).json({

            success:true,

            data:task

        });

    } catch(error) {

        console.error(
            "Get Task Error:",
            error
        );

        return res.status(404).json({

            success:false,

            message:
                error.message

        });

    }

}




/**
 * ======================================================
 * PUT /api/tasks/:id
 * Update Task
 * ======================================================
 */

export async function updateTask(req, res) {

    try {

        const userId = req.session.userId;

        const result =
            await updateTaskService(

                req.params.id,

                userId,

                req.body

            );

        return res.status(200).json({

            success:true,

            message:
                "Task updated successfully.",

            data: {

                changes: result

            }

        });

    } catch(error) {

        console.error(
            "Update Task Error:",
            error
        );

        return res.status(400).json({

            success:false,

            message:
                error.message

        });

    }

}




/**
 * ======================================================
 * DELETE /api/tasks/:id
 * Soft Delete Task
 * ======================================================
 */

export async function deleteTask(req, res) {

    try {

        const userId = req.session.userId;

        await deleteTaskService(

            req.params.id,

            userId

        );

        return res.status(200).json({

            success:true,

            message:
                "Task deleted successfully."

        });

    } catch(error) {

        console.error(
            "Delete Task Error:",
            error
        );

        return res.status(400).json({

            success:false,

            message:
                error.message

        });

    }

}