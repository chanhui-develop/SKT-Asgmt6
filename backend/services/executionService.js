import {
    createExecution,
    getExecutions,
    getExecutionById,
    updateExecution,
    deleteExecution
} from "../models/executionModel.js";

import { getTaskById } from "../models/taskModel.js";


/**
 * CREATE EXECUTION
 */
export async function createExecutionService(data) {

    const task = await getTaskById(data.task_id);

    if (!task) {
        throw new Error("Task not found.");
    }

    if (data.executed_time == null || data.executed_time < 0) {
        throw new Error("executed_time must be greater than or equal to 0.");
    }

    if (!data.idempotency_key) {
        throw new Error("idempotency_key is required.");
    }

    return await createExecution({

        task_id: data.task_id,

        started_at: data.started_at,

        ended_at: data.ended_at,

        executed_time: data.executed_time,

        block_reason: data.block_reason || "",

        memo: data.memo || "",

        idempotency_key: data.idempotency_key

    });

}


/**
 * GET EXECUTIONS
 */
export async function getExecutionsService(filters = {}) {

    return await getExecutions(filters);

}


/**
 * GET EXECUTION BY ID
 */
export async function getExecutionByIdService(id) {

    const execution = await getExecutionById(id);

    if (!execution) {
        throw new Error("Execution not found.");
    }

    return execution;

}


/**
 * UPDATE EXECUTION
 */
export async function updateExecutionService(id, data) {

    const execution = await getExecutionById(id);

    if (!execution) {
        throw new Error("Execution not found.");
    }

    if (
        data.executed_time !== undefined &&
        data.executed_time < 0
    ) {
        throw new Error("executed_time must be greater than or equal to 0.");
    }

    return await updateExecution(id, data);

}


/**
 * DELETE EXECUTION
 */
export async function deleteExecutionService(id) {

    const execution = await getExecutionById(id);

    if (!execution) {
        throw new Error("Execution not found.");
    }

    return await deleteExecution(id);

}