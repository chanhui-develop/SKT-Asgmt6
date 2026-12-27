import {
    createExecution,
    getExecutions,
    updateExecution,
    deleteExecution
} from "../models/executionModel.js";

import {
    verifyTaskOwner,
    verifyExecutionOwner
} from "./authorizationService.js";


/**
 * CREATE EXECUTION
 */
export async function createExecutionService(
    data,
    userId
) {

    await verifyTaskOwner(
        data.task_id,
        userId
    );

    if (
        data.executed_time == null ||
        data.executed_time < 0
    ) {

        throw new Error(
            "executed_time must be greater than or equal to 0."
        );

    }

    if (!data.idempotency_key) {

        throw new Error(
            "idempotency_key is required."
        );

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
export async function getExecutionsService(
    filters = {},
    userId
) {

    return await getExecutions(
        filters,
        userId
    );

}


/**
 * GET EXECUTION BY ID
 */
export async function getExecutionByIdService(
    id,
    userId
) {

    return await verifyExecutionOwner(
        id,
        userId
    );

}


/**
 * UPDATE EXECUTION
 */
export async function updateExecutionService(
    id,
    data,
    userId
) {

    await verifyExecutionOwner(
        id,
        userId
    );

    if (
        data.executed_time !== undefined &&
        data.executed_time < 0
    ) {

        throw new Error(
            "executed_time must be greater than or equal to 0."
        );

    }

    return await updateExecution(
        id,
        data
    );

}


/**
 * DELETE EXECUTION
 */
export async function deleteExecutionService(
    id,
    userId
) {

    await verifyExecutionOwner(
        id,
        userId
    );

    return await deleteExecution(id);

}