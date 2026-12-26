import { run, get, all } from "../utils/sqlite.js";
import { getDatabase } from "../config/database.js";



/**
 * CREATE EXECUTION
 */
export async function createExecution(data) {

    const db = getDatabase();


    const sql = `
        INSERT INTO executions
        (
            task_id,
            started_at,
            ended_at,
            executed_time,
            block_reason,
            memo,
            idempotency_key
        )

        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;


    const result = await run(
        db,
        sql,
        [
            data.task_id,
            data.started_at,
            data.ended_at,
            data.executed_time,
            data.block_reason || "",
            data.memo || "",
            data.idempotency_key
        ]
    );


    return result.id;

}




/**
 * GET EXECUTIONS
 *
 * 로그인 사용자 소유 Execution만 조회
 */
export async function getExecutions(
    filters = {},
    userId
) {

    const db = getDatabase();



    let sql = `

        SELECT

            executions.*,

            tasks.title AS task_title,

            tasks.plan_id,

            plans.title AS plan_title


        FROM executions


        LEFT JOIN tasks

        ON executions.task_id = tasks.id



        LEFT JOIN plans

        ON tasks.plan_id = plans.id



        WHERE executions.deleted_at IS NULL

        AND plans.user_id = ?

    `;



    const params = [
        userId
    ];




    if (filters.task_id) {

        sql += `

            AND executions.task_id = ?

        `;


        params.push(
            filters.task_id
        );

    }




    sql += `

        ORDER BY executions.created_at DESC

    `;



    return await all(
        db,
        sql,
        params
    );

}





/**
 * GET EXECUTION BY ID
 */
export async function getExecutionById(id) {

    const db = getDatabase();



    const sql = `

        SELECT *

        FROM executions

        WHERE id = ?

        AND deleted_at IS NULL

    `;



    return await get(
        db,
        sql,
        [
            id
        ]
    );

}





/**
 * UPDATE EXECUTION
 */
export async function updateExecution(
    id,
    data
) {

    const db = getDatabase();



    const sql = `

        UPDATE executions

        SET

            started_at = COALESCE(?, started_at),

            ended_at = COALESCE(?, ended_at),

            executed_time = COALESCE(?, executed_time),

            block_reason = COALESCE(?, block_reason),

            memo = COALESCE(?, memo)


        WHERE id = ?

        AND deleted_at IS NULL

    `;



    const result = await run(
        db,
        sql,
        [
            data.started_at,

            data.ended_at,

            data.executed_time,

            data.block_reason,

            data.memo,

            id
        ]
    );



    return result.changes;

}





/**
 * DELETE EXECUTION
 *
 * Soft Delete
 */
export async function deleteExecution(id) {

    const db = getDatabase();



    const sql = `

        UPDATE executions

        SET

            deleted_at = datetime('now')


        WHERE id = ?

        AND deleted_at IS NULL

    `;



    const result = await run(
        db,
        sql,
        [
            id
        ]
    );



    return result.changes;

}





/**
 * Task별 Execution 조회
 */
export async function getExecutionsByTaskId(
    taskId
) {

    const db = getDatabase();



    const sql = `

        SELECT

            executions.*,

            tasks.title AS task_title


        FROM executions


        JOIN tasks

        ON executions.task_id = tasks.id



        WHERE executions.task_id = ?

        AND executions.deleted_at IS NULL



        ORDER BY executions.created_at DESC

    `;



    return await all(
        db,
        sql,
        [
            taskId
        ]
    );

}