import { run, get, all } from "../utils/sqlite.js";
import { getDatabase } from "../config/database.js";

/**
 * Plan 생성
 */
export async function createPlan(userId, planData) {

    const db = getDatabase();

    const {
        title,
        description = "",
        planned_date,
        planned_time = 0,
        category = "",
        success_criteria = "",
        estimated_time = 0,
        priority = 2
    } = planData;

    const sql = `
        INSERT INTO plans
        (
            user_id,
            title,
            description,
            planned_date,
            planned_time,
            category,
            success_criteria,
            estimated_time,
            priority
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = await run(
        db,
        sql,
        [
            userId,
            title,
            description,
            planned_date,
            planned_time,
            category,
            success_criteria || "",
            estimated_time || 0,
            priority
        ]
    );

    return await getPlanById(result.id, userId);

}

/**
 * Plan 단일 조회
 */
export async function getPlanById(id, userId) {

    const db = getDatabase();

    const sql = `
        SELECT
            id,
            user_id,
            title,
            description,
            planned_date,
            planned_time,
            category,
            success_criteria,
            estimated_time,
            priority,
            status,
            created_at,
            updated_at

        FROM plans

        WHERE
            id = ?
            AND user_id = ?
            AND deleted_at IS NULL
    `;

    return await get(
        db,
        sql,
        [id, userId]
    );

}

/**
 * Plan 전체 조회
 */
export async function getPlans(userId) {

    const db = getDatabase();

    const sql = `
        SELECT
            id,
            user_id,
            title,
            description,
            planned_date,
            planned_time,
            category,
            success_criteria,
            estimated_time,
            priority,
            status,
            created_at,
            updated_at

        FROM plans

        WHERE
            user_id = ?
            AND deleted_at IS NULL

        ORDER BY created_at DESC
    `;

    return await all(
        db,
        sql,
        [userId]
    );

}

/**
 * CREATE PLAN HISTORY
 */
export async function createPlanHistory(historyData) {

    const db = getDatabase();

    const sql = `
        INSERT INTO plan_history
        (
            plan_id,
            action,
            before_data,
            after_data
        )
        VALUES (?, ?, ?, ?)
    `;

    const result = await run(
        db,
        sql,
        [
            historyData.plan_id,
            historyData.action,
            historyData.before_data,
            historyData.after_data
        ]
    );

    return result.id;

}

/**
 * UPDATE PLAN
 */
export async function updatePlan(id, userId, data) {

    const db = getDatabase();

    const sql = `
        UPDATE plans

        SET
            title = COALESCE(?, title),

            description = COALESCE(?, description),

            planned_date = COALESCE(?, planned_date),

            planned_time = COALESCE(?, planned_time),

            category = COALESCE(?, category),

            success_criteria = COALESCE(?, success_criteria),

            estimated_time = COALESCE(?, estimated_time),

            priority = COALESCE(?, priority),

            updated_at = datetime('now')

        WHERE
            id = ?
            AND user_id = ?
            AND deleted_at IS NULL
    `;

    const result = await run(
        db,
        sql,
        [
            data.title,
            data.description,
            data.planned_date,
            data.planned_time,
            data.category,
            data.success_criteria,
            data.estimated_time,
            data.priority,
            id,
            userId
        ]
    );

    return result.changes;

}

/**
 * Plan Soft Delete
 */
export async function deletePlan(id, userId) {

    const db = getDatabase();

    const sql = `
        UPDATE plans

        SET
            deleted_at = CURRENT_TIMESTAMP,
            updated_at = CURRENT_TIMESTAMP

        WHERE
            id = ?
            AND user_id = ?
            AND deleted_at IS NULL
    `;

    const result = await run(
        db,
        sql,
        [id, userId]
    );

    if (result.changes === 0) {
        return null;
    }

    return true;

}