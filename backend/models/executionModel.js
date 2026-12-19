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
            executed_time,
            memo,
            idempotency_key
        )

        VALUES (?, ?, ?, ?)

    `;

    const result = await run(
        db,
        sql,
        [
            data.task_id,
            data.executed_time,
            data.memo || "",
            data.idempotency_key
        ]
    );

    return result.id;
}


/**
 * GET EXECUTIONS
 */
export async function getExecutions(filters = {}) {

    const db = getDatabase();

    let sql = `

        SELECT *

        FROM executions

        WHERE deleted_at IS NULL

    `;

    const params = [];

    if (filters.task_id) {

        sql += `

            AND task_id = ?

        `;

        params.push(filters.task_id);

    }

    sql += `

        ORDER BY created_at DESC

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
        [id]
    );

}


/**
 * UPDATE EXECUTION
 */
export async function updateExecution(id, data) {

    const db = getDatabase();

    const sql = `

        UPDATE executions

        SET

            executed_time = COALESCE(?, executed_time),

            memo = COALESCE(?, memo)

        WHERE id = ?

        AND deleted_at IS NULL

    `;

    const result = await run(
        db,
        sql,
        [
            data.executed_time,
            data.memo,
            id
        ]
    );

    return result.changes;

}


/**
 * DELETE EXECUTION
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
        [id]
    );

    return result.changes;

}

/**
 * Task별 Execution 조회
 */
export async function getExecutionsByTaskId(taskId) {

    const db = getDatabase();

    const sql = `
        SELECT *
        FROM executions
        WHERE task_id = ?
        AND deleted_at IS NULL
        ORDER BY created_at DESC
    `;


    return await all(
        db,
        sql,
        [taskId]
    );

}