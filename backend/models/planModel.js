import { run, get, all } from "../utils/sqlite.js";
import { getDatabase } from "../config/database.js";



/**
 * Plan 생성
 */
export async function createPlan(planData) {


    const db = getDatabase();


    const {
        title,
        description = "",
        planned_date,
        planned_time = 0,
        category = "",
        priority = 2

    } = planData;



    const sql = `

        INSERT INTO plans

        (
            title,
            description,
            planned_date,
            planned_time,
            category,
            priority
        )

        VALUES (?, ?, ?, ?, ?, ?)

    `;



    const result = await run(
        db,
        sql,
        [
            title,
            description,
            planned_date,
            planned_time,
            category,
            priority
        ]
    );



    return await getPlanById(result.id);

}



/**
 * Plan 단일 조회
 */
export async function getPlanById(id) {


    const db = getDatabase();


    const sql = `

        SELECT

            id,
            title,
            description,
            planned_date,
            planned_time,
            category,
            priority,
            status,
            created_at,
            updated_at

        FROM plans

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
 * Plan 전체 조회
 */
export async function getPlans() {


    const db = getDatabase();


    const sql = `

        SELECT

            id,
            title,
            description,
            planned_date,
            planned_time,
            category,
            priority,
            status,
            created_at,
            updated_at

        FROM plans

        WHERE deleted_at IS NULL

        ORDER BY created_at DESC

    `;



    return await all(
        db,
        sql
    );

}





/**
 * Plan 수정
 */
export async function updatePlan(
    id,
    planData
) {


    const db = getDatabase();


    const {
        title,
        description,
        planned_date,
        planned_time,
        category,
        priority

    } = planData;



    const sql = `

        UPDATE plans

        SET

            title = ?,

            description = ?,

            planned_date = ?,

            planned_time = ?,

            category = ?,

            priority = ?,

            updated_at = CURRENT_TIMESTAMP


        WHERE id = ?

        AND deleted_at IS NULL

    `;



    const result = await run(
        db,
        sql,
        [
            title,
            description,
            planned_date,
            planned_time,
            category,
            priority,
            id
        ]
    );



    if(result.changes === 0){

        return null;

    }



    return await getPlanById(id);

}





/**
 * Plan Soft Delete
 */
export async function deletePlan(id) {


    const db = getDatabase();



    const sql = `

        UPDATE plans

        SET

            deleted_at = CURRENT_TIMESTAMP,

            updated_at = CURRENT_TIMESTAMP


        WHERE id = ?

        AND deleted_at IS NULL

    `;



    const result = await run(
        db,
        sql,
        [id]
    );



    if(result.changes === 0){

        return null;

    }



    return true;

}