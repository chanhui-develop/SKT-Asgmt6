import { run, get, all } from "../utils/sqlite.js";
import { getDatabase } from "../config/database.js";

/**
 * CREATE TASK
 */
export async function createTask(data) {

    const db = getDatabase();

    const sql = `
        INSERT INTO tasks
        (
            plan_id,
            title,
            description,
            due_date,
            tags,
            estimated_time,
            priority,
            status,
            order_no
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = await run(
        db,
        sql,
        [
            data.plan_id,
            data.title,
            data.description || "",
            data.due_date || null,
            data.tags || "",
            data.estimated_time || 0,
            data.priority || 2,
            data.status || "TODO",
            data.order_no || 0
        ]
    );

    return result.id;
}

/**
 * GET TASKS
 */
export async function getTasks(userId, filters = {}) {

    const db = getDatabase();

    let sql = `
        SELECT
            tasks.*,
            plans.title AS plan_title

        FROM tasks

        JOIN plans
        ON tasks.plan_id = plans.id

        WHERE
            plans.user_id = ?
        AND
            tasks.deleted_at IS NULL
    `;

    const params = [userId];

    if (filters.plan_id) {

        sql += `
            AND tasks.plan_id = ?
        `;

        params.push(filters.plan_id);

    }

    if (filters.status) {

        sql += `
            AND tasks.status = ?
        `;

        params.push(filters.status);

    }

    if (filters.keyword) {

        sql += `
            AND tasks.title LIKE ?
        `;

        params.push(`%${filters.keyword}%`);

    }

    if (filters.sort === "priority") {

        sql += `
            ORDER BY tasks.priority ASC, tasks.created_at DESC
        `;

    }
    else if (filters.sort === "due_date") {

        sql += `
            ORDER BY tasks.due_date ASC, tasks.created_at DESC
        `;

    }
    else {

        sql += `
            ORDER BY tasks.created_at DESC
        `;

    }

    return await all(
        db,
        sql,
        params
    );

}

/**
 * GET TASK BY ID
 */
export async function getTaskById(id, userId) {

    const db = getDatabase();

    const sql = `
        SELECT
            tasks.*,
            plans.title AS plan_title

        FROM tasks

        JOIN plans
        ON tasks.plan_id = plans.id

        WHERE
            tasks.id = ?
        AND
            plans.user_id = ?
        AND
            tasks.deleted_at IS NULL
    `;

    return await get(
        db,
        sql,
        [
            id,
            userId
        ]
    );

}

/**
 * UPDATE TASK
 */
export async function updateTask(
    id,
    data
) {

    const db = getDatabase();

    const sql = `
        UPDATE tasks

        SET

            title = COALESCE(?, title),

            description = COALESCE(?, description),

            due_date = COALESCE(?, due_date),

            tags = COALESCE(?, tags),

            estimated_time = COALESCE(?, estimated_time),

            priority = COALESCE(?, priority),

            status = COALESCE(?, status),

            updated_at = datetime('now')

        WHERE id = ?

        AND deleted_at IS NULL
    `;

    const result = await run(
        db,
        sql,
        [
            data.title,
            data.description,
            data.due_date,
            data.tags,
            data.estimated_time,
            data.priority,
            data.status,
            id
        ]
    );

    return result.changes;

}

/**
 * DELETE TASK
 * Soft Delete
 */
export async function deleteTask(id) {

    const db = getDatabase();

    const sql = `
        UPDATE tasks

        SET

            deleted_at = datetime('now'),

            updated_at = datetime('now')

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
 * GET TASKS BY PLAN ID
 */
export async function getTasksByPlanId(
    planId
) {

    const db = getDatabase();

    const sql = `
        SELECT *

        FROM tasks

        WHERE plan_id = ?

        AND deleted_at IS NULL

        ORDER BY created_at DESC
    `;

    return await all(
        db,
        sql,
        [
            planId
        ]
    );

}