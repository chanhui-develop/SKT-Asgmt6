import {
    createExecution,
    getExecutions,
    getExecutionById,
    updateExecution,
    deleteExecution
} from "../models/executionModel.js";


import { getTaskById } from "../models/taskModel.js";
import { getPlanById } from "../models/planModel.js";



/**
 * Execution 소유권 검증
 *
 * Execution
 *      |
 *      task_id
 *      |
 *      Task
 *      |
 *      plan_id
 *      |
 *      Plan
 *      |
 *      user_id
 *
 * 현재 로그인 사용자와 비교
 */
async function checkExecutionOwner(
    execution,
    userId
) {

    const task = await getTaskById(
        execution.task_id,
        userId
    );


    if (!task) {
        throw new Error("Task not found.");
    }


    const plan = await getPlanById(
        task.plan_id,
        userId
    );


    if (!plan) {
        throw new Error("Plan not found.");
    }


    if (plan.user_id !== userId) {
        throw new Error("Forbidden.");
    }

}




/**
 * CREATE EXECUTION
 */
export async function createExecutionService(
    data,
    userId
) {

    const task = await getTaskById(
        data.task_id,
        userId
    );


    if (!task) {
        throw new Error("Task not found.");
    }


    const plan = await getPlanById(
        task.plan_id,
        userId
    );


    if (!plan) {
        throw new Error("Plan not found.");
    }


    // 다른 사용자의 Task에 Execution 생성 방지
    if (plan.user_id !== userId) {
        throw new Error("Forbidden.");
    }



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

    const execution =
        await getExecutionById(id);



    if (!execution) {

        throw new Error(
            "Execution not found."
        );

    }



    await checkExecutionOwner(
        execution,
        userId
    );



    return execution;

}




/**
 * UPDATE EXECUTION
 */
export async function updateExecutionService(
    id,
    data,
    userId
) {


    const execution =
        await getExecutionById(id);



    if (!execution) {

        throw new Error(
            "Execution not found."
        );

    }



    await checkExecutionOwner(
        execution,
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


    const execution =
        await getExecutionById(id);



    if (!execution) {

        throw new Error(
            "Execution not found."
        );

    }



    await checkExecutionOwner(
        execution,
        userId
    );



    return await deleteExecution(id);

}