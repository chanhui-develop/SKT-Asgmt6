import { run, get, all } from "../utils/sqlite.js";
import { getDatabase } from "../config/database.js";


/**
 * CREATE REFLECTION
 */
export async function createReflection(data) {

    const db = getDatabase();

    const sql = `
        INSERT INTO reflections
        (
            plan_id,
            achievement_rate,
            reflection,
            improvement
        )
        VALUES (?, ?, ?, ?)
    `;

    const result = await run(
        db,
        sql,
        [
            data.plan_id,
            data.achievement_rate ?? 0,
            data.reflection ?? "",
            data.improvement ?? ""
        ]
    );

    return result.id;

}


/**
 * GET REFLECTIONS
 */
export async function getReflections() {

    const db = getDatabase();

    const sql = `
        SELECT *
        FROM reflections
        WHERE deleted_at IS NULL
        ORDER BY created_at DESC
    `;

    return await all(db, sql);

}


/**
 * GET REFLECTION BY ID
 */
export async function getReflectionById(id) {

    const db = getDatabase();

    const sql = `
        SELECT *
        FROM reflections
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
 * UPDATE REFLECTION
 */
export async function updateReflection(
    id,
    data
) {

    const db = getDatabase();

    const sql = `
        UPDATE reflections

        SET

            achievement_rate = COALESCE(?, achievement_rate),

            reflection = COALESCE(?, reflection),

            improvement = COALESCE(?, improvement),

            updated_at = datetime('now')

        WHERE id = ?

        AND deleted_at IS NULL
    `;

    const result = await run(
        db,
        sql,
        [
            data.achievement_rate,
            data.reflection,
            data.improvement,
            id
        ]
    );

    return result.changes;

}


/**
 * DELETE REFLECTION
 * Soft Delete
 */
export async function deleteReflection(id) {

    const db = getDatabase();

    const sql = `
        UPDATE reflections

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
/**
 * GET REFLECTION BY PLAN ID
 */
export async function getReflectionByPlanId(planId) {

    const db = getDatabase();

    const sql = `
        SELECT *
        FROM reflections
        WHERE plan_id = ?
        AND deleted_at IS NULL
    `;


    return await get(
        db,
        sql,
        [planId]
    );

}