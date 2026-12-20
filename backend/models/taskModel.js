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
export async function getTasks(filters = {}) {


    const db = getDatabase();



    let sql = `

        SELECT

            tasks.*,

            plans.title AS plan_title


        FROM tasks


        JOIN plans

        ON tasks.plan_id = plans.id


        WHERE tasks.deleted_at IS NULL

    `;



    const params = [];



    if(filters.plan_id){

        sql += `
            AND plan_id = ?
        `;

        params.push(
            filters.plan_id
        );

    }



    if(filters.status){

        sql += `
            AND status = ?
        `;


        params.push(
            filters.status
        );

    }

    if (filters.keyword) {

        sql += `
            AND title LIKE ?
        `;

        params.push(
            `%${filters.keyword}%`
        );

    }

    if (filters.sort === "priority") {

        sql += `
            ORDER BY priority ASC, created_at DESC
        `;

    }
    else if (filters.sort === "due_date") {

        sql += `
            ORDER BY due_date ASC, created_at DESC
        `;

    }
    else {

        sql += `
            ORDER BY created_at DESC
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
export async function getTaskById(id) {


    const db = getDatabase();



    const sql = `

        SELECT

            tasks.*,

            plans.title AS plan_title


        FROM tasks


        JOIN plans

        ON tasks.plan_id = plans.id


        WHERE tasks.id = ?

        AND tasks.deleted_at IS NULL

    `;



    return await get(
        db,
        sql,
        [id]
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
        [id]
    );



    return result.changes;

}