import { run, get } from "../utils/sqlite.js";
import { getDatabase } from "../config/database.js";

/**
 * --------------------------------------------------------
 * User Model
 * --------------------------------------------------------
 */

/**
 * User 생성
 */
export async function createUser(userData) {

    const db = getDatabase();

    const {
        username,
        password_hash
    } = userData;

    const sql = `

        INSERT INTO users
        (
            username,
            password_hash
        )

        VALUES (?, ?)

    `;

    const result = await run(
        db,
        sql,
        [
            username,
            password_hash
        ]
    );

    return await getUserById(
        result.id
    );

}

/**
 * Username으로 User 조회
 */
export async function getUserByUsername(username) {

    const db = getDatabase();

    const sql = `

        SELECT

            id,
            username,
            password_hash,
            created_at,
            updated_at

        FROM users

        WHERE username = ?

        AND deleted_at IS NULL

    `;

    return await get(
        db,
        sql,
        [username]
    );

}

/**
 * ID로 User 조회
 */
export async function getUserById(id) {

    const db = getDatabase();

    const sql = `

        SELECT

            id,
            username,
            password_hash,
            created_at,
            updated_at

        FROM users

        WHERE id = ?

        AND deleted_at IS NULL

    `;

    return await get(
        db,
        sql,
        [id]
    );

}