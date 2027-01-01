import { getPlanById } from "../models/planModel.js";
import { getTaskById } from "../models/taskModel.js";
import { getReflectionById } from "../models/reflectionModel.js";
import { getExecutionById } from "../models/executionModel.js";

/**
 * ======================================================
 * Plan Ownership
 * ======================================================
 */
export async function verifyPlanOwner(
    planId,
    userId
) {

    const plan = await getPlanById(
        planId,
        userId
    );

    if (!plan) {

        const error = new Error("Plan not found.");
        error.statusCode = 404;
        throw error;

    }

    return plan;

}


/**
 * ======================================================
 * Task Ownership
 * ======================================================
 */
export async function verifyTaskOwner(
    taskId,
    userId
) {

    const task = await getTaskById(
        taskId,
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
 * Execution Ownership
 * ======================================================
 *
 * Execution은 task_id를 통해
 * Task Ownership을 검증한다.
 */
export async function verifyExecutionOwner(
    executionId,
    userId
) {

    const execution =
        await getExecutionById(
            executionId
        );

    if (!execution) {

        throw new Error(
            "Execution not found."
        );

    }

    await verifyTaskOwner(
        execution.task_id,
        userId
    );

    return execution;

}


/**
 * ======================================================
 * Reflection Ownership
 * ======================================================
 */
export async function verifyReflectionOwner(
    reflectionId,
    userId
) {

    const reflection =
        await getReflectionById(
            reflectionId,
            userId
        );

    if (!reflection) {

        throw new Error(
            "Reflection not found."
        );

    }

    return reflection;

}