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
 *
 * 로그인 사용자 소유 Reflection 조회
 */
export async function getReflections(
    userId
) {

    const db = getDatabase();


    const sql = `
        SELECT

            reflections.*,

            plans.title AS plan_title


        FROM reflections


        JOIN plans

        ON reflections.plan_id = plans.id


        WHERE reflections.deleted_at IS NULL

        AND plans.user_id = ?


        ORDER BY reflections.created_at DESC
    `;


    return await all(
        db,
        sql,
        [
            userId
        ]
    );

}



/**
 * GET REFLECTION BY ID
 *
 * Ownership 검증 포함
 */
export async function getReflectionById(
    id,
    userId
) {

    const db = getDatabase();


    const sql = `
        SELECT

            reflections.*


        FROM reflections


        JOIN plans

        ON reflections.plan_id = plans.id


        WHERE reflections.id = ?

        AND plans.user_id = ?

        AND reflections.deleted_at IS NULL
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

            achievement_rate = COALESCE(
                ?,
                achievement_rate
            ),

            reflection = COALESCE(
                ?,
                reflection
            ),

            improvement = COALESCE(
                ?,
                improvement
            ),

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
 *
 * Soft Delete
 */
export async function deleteReflection(
    id
) {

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
        [
            id
        ]
    );


    return result.changes;

}



/**
 * GET REFLECTION BY PLAN ID
 */
/**
 * GET REFLECTIONS BY PLAN ID
 */
export async function getReflectionsByPlanId(
    planId
) {

    const db = getDatabase();

    const sql = `
        SELECT *

        FROM reflections

        WHERE plan_id = ?

        AND deleted_at IS NULL
    `;

    return await all(
        db,
        sql,
        [
            planId
        ]
    );

}



/**
 * GET REFLECTION SUMMARY
 */
export async function getReflectionSummary(
    planId
) {

    const db = getDatabase();


    const taskCount = await get(
        db,
        `
        SELECT COUNT(*) AS count

        FROM tasks

        WHERE plan_id = ?

        AND deleted_at IS NULL
        `,
        [
            planId
        ]
    );



    const completedCount = await get(
        db,
        `
        SELECT COUNT(*) AS count

        FROM tasks

        WHERE plan_id = ?

        AND status = 'DONE'

        AND deleted_at IS NULL
        `,
        [
            planId
        ]
    );



    const delayedCount = await get(
        db,
        `
        SELECT COUNT(*) AS count

        FROM tasks

        WHERE plan_id = ?

        AND status != 'DONE'

        AND due_date IS NOT NULL

        AND date(due_date)
            < date('now','localtime')

        AND deleted_at IS NULL
        `,
        [
            planId
        ]
    );



    const blockedCount = await get(
        db,
        `
        SELECT COUNT(DISTINCT e.task_id) AS count

        FROM executions e


        JOIN tasks t

        ON e.task_id = t.id


        WHERE t.plan_id = ?

        AND e.deleted_at IS NULL

        AND block_reason IS NOT NULL

        AND TRIM(block_reason) != ''
        `,
        [
            planId
        ]
    );



    const estimatedTime = await get(
        db,
        `
        SELECT

            COALESCE(
                SUM(estimated_time),
                0
            ) AS total


        FROM tasks


        WHERE plan_id = ?

        AND deleted_at IS NULL
        `,
        [
            planId
        ]
    );



    const actualTime = await get(
        db,
        `
        SELECT

            COALESCE(
                SUM(e.executed_time),
                0
            ) AS total


        FROM executions e


        JOIN tasks t

        ON e.task_id = t.id


        WHERE t.plan_id = ?

        AND e.deleted_at IS NULL
        `,
        [
            planId
        ]
    );



    return {

        task_count:
            taskCount.count,


        completed_count:
            completedCount.count,


        delayed_count:
            delayedCount.count,


        blocked_count:
            blockedCount.count,


        estimated_time:
            estimatedTime.total,


        actual_time:
            actualTime.total,


        difference:
            actualTime.total -
            estimatedTime.total

    };

}