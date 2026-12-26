// backend/services/taskService.js

import {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} from "../models/taskModel.js";

import {
    getPlanById
} from "../models/planModel.js";



/**
 * ======================================================
 * CREATE TASK
 * ======================================================
 */

export async function createTaskService(userId, data) {

    if (!data.plan_id) {

        throw new Error(
            "plan_id is required."
        );

    }

    if (!data.title) {

        throw new Error(
            "Task title is required."
        );

    }

    if (
        data.estimated_time !== undefined &&
        Number(data.estimated_time) < 0
    ) {

        throw new Error(
            "Estimated time must be 0 or greater."
        );

    }

    /**
     * Plan 존재 여부 + 사용자 소유 확인
     */
    const plan =
        await getPlanById(
            data.plan_id,
            userId
        );

    if (!plan) {

        throw new Error(
            "Parent Plan not found."
        );

    }

    validatePriority(
        data.priority
    );

    validateStatus(
        data.status
    );

    return await createTask(data);

}



/**
 * ======================================================
 * GET TASKS
 * ======================================================
 */

export async function getTasksService(userId, filters) {

    return await getTasks(
        userId,
        filters
    );

}



/**
 * ======================================================
 * GET TASK BY ID
 * ======================================================
 */

export async function getTaskByIdService(
    id,
    userId
) {

    const task =
        await getTaskById(
            id,
            userId
        );

    if (!task) {

        throw new Error(
            "Task not found."
        );

    }

    return task;

}



/**
 * ======================================================
 * UPDATE TASK
 * ======================================================
 */

export async function updateTaskService(
    id,
    userId,
    data
) {

    const task =
        await getTaskById(
            id,
            userId
        );

    if (!task) {

        throw new Error(
            "Task not found."
        );

    }

    validatePriority(
        data.priority
    );

    validateStatus(
        data.status
    );

    if (
        data.estimated_time !== undefined &&
        Number(data.estimated_time) < 0
    ) {

        throw new Error(
            "Estimated time must be 0 or greater."
        );

    }

    const result =
        await updateTask(
            id,
            data
        );

    return result;

}



/**
 * ======================================================
 * DELETE TASK
 * ======================================================
 */

export async function deleteTaskService(
    id,
    userId
) {

    const task =
        await getTaskById(
            id,
            userId
        );

    if (!task) {

        throw new Error(
            "Task not found."
        );

    }

    return await deleteTask(id);

}



/**
 * ======================================================
 * Validation
 * ======================================================
 */

function validatePriority(priority) {

    if (
        priority === undefined ||
        priority === null
    ) {

        return;

    }

    const allowed = [
        1,
        2,
        3
    ];

    if (
        !allowed.includes(
            Number(priority)
        )
    ) {

        throw new Error(
            "Priority must be 1, 2, or 3."
        );

    }

}



function validateStatus(status) {

    if (
        status === undefined ||
        status === null
    ) {

        return;

    }

    const allowed = [

        "TODO",

        "IN_PROGRESS",

        "DONE"

    ];

    if (
        !allowed.includes(status)
    ) {

        throw new Error(
            "Invalid task status."
        );

    }

}