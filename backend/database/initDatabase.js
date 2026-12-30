import sqlite3 from "sqlite3";

/**
 * --------------------------------------------------------
 * Assignment6
 * Database Initialization
 * --------------------------------------------------------
 */

function run(db, sql) {
    return new Promise((resolve, reject) => {
        db.run(sql, (error) => {
            if (error) {
                reject(error);
            } else {
                resolve();
            }
        });
    });
}

export default async function initDatabase(db) {

    if (!db) {
        throw new Error("Database instance not found.");
    }

    try {

        console.log("====================================");
        console.log("🛠 Initializing Database...");
        console.log("====================================");

        //--------------------------------------------------
        // PRAGMA
        //--------------------------------------------------

        await run(db, `PRAGMA foreign_keys = ON;`);
        await run(db, `PRAGMA journal_mode = WAL;`);
        await run(db, `PRAGMA synchronous = NORMAL;`);

        //--------------------------------------------------
        // Transaction Start
        //--------------------------------------------------

        await run(db, "BEGIN TRANSACTION;");

        //--------------------------------------------------
        // users
        //--------------------------------------------------

        await run(db, `
            CREATE TABLE IF NOT EXISTS users (

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                username TEXT NOT NULL UNIQUE,

                password_hash TEXT NOT NULL,

                created_at TEXT NOT NULL
                    DEFAULT (datetime('now')),

                updated_at TEXT NOT NULL
                    DEFAULT (datetime('now')),

                deleted_at TEXT DEFAULT NULL

            );
        `);

        console.log("✅ users");

        //--------------------------------------------------
        // plans
        //--------------------------------------------------

        await run(db, `
            CREATE TABLE IF NOT EXISTS plans (

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                user_id INTEGER NOT NULL,

                title TEXT NOT NULL,

                description TEXT DEFAULT '',

                planned_date TEXT NOT NULL,

                planned_time INTEGER NOT NULL DEFAULT 0,

                category TEXT DEFAULT '',

                success_criteria TEXT DEFAULT '',

                estimated_time INTEGER NOT NULL DEFAULT 0,

                priority INTEGER NOT NULL DEFAULT 2
                    CHECK(priority IN (1,2,3)),

                status TEXT NOT NULL DEFAULT 'ACTIVE',

                created_at TEXT NOT NULL
                    DEFAULT (datetime('now')),

                updated_at TEXT NOT NULL
                    DEFAULT (datetime('now')),

                deleted_at TEXT DEFAULT NULL,

                FOREIGN KEY(user_id)
                REFERENCES users(id)
                ON DELETE CASCADE

            );
        `);

        console.log("✅ plans");

        //--------------------------------------------------
        // plan_history
        //--------------------------------------------------

        await run(db, `
            CREATE TABLE IF NOT EXISTS plan_history (

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                plan_id INTEGER NOT NULL,

                action TEXT NOT NULL,

                before_data TEXT,

                after_data TEXT,

                created_at TEXT NOT NULL
                    DEFAULT (datetime('now')),

                FOREIGN KEY(plan_id)
                    REFERENCES plans(id)
                    ON DELETE CASCADE

            );
        `);

        console.log("✅ plan_history");

        //--------------------------------------------------
        // tasks
        //--------------------------------------------------

        await run(db, `
            CREATE TABLE IF NOT EXISTS tasks (

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                plan_id INTEGER NOT NULL,

                title TEXT NOT NULL,

                description TEXT DEFAULT '',

                due_date TEXT DEFAULT NULL,

                tags TEXT DEFAULT '',

                estimated_time INTEGER NOT NULL DEFAULT 0,

                priority INTEGER NOT NULL DEFAULT 2
                    CHECK(priority IN (1,2,3)),

                status TEXT NOT NULL DEFAULT 'TODO'
                    CHECK (
                        status IN (
                            'TODO',
                            'IN_PROGRESS',
                            'DONE'
                        )
                    ),

                order_no INTEGER NOT NULL DEFAULT 0,

                created_at TEXT NOT NULL
                    DEFAULT (datetime('now')),

                updated_at TEXT NOT NULL
                    DEFAULT (datetime('now')),

                deleted_at TEXT DEFAULT NULL,

                FOREIGN KEY(plan_id)
                    REFERENCES plans(id)
                    ON DELETE CASCADE

            );
        `);

        console.log("✅ tasks");
                //--------------------------------------------------
        // executions
        //--------------------------------------------------

        await run(db, `
            CREATE TABLE IF NOT EXISTS executions (

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                task_id INTEGER NOT NULL,

                started_at TEXT NOT NULL,

                ended_at TEXT NOT NULL,

                block_reason TEXT DEFAULT '',

                executed_time INTEGER NOT NULL DEFAULT 0,

                memo TEXT DEFAULT '',

                idempotency_key TEXT NOT NULL UNIQUE,

                created_at TEXT NOT NULL
                    DEFAULT (datetime('now')),

                deleted_at TEXT DEFAULT NULL,    

                FOREIGN KEY(task_id)
                    REFERENCES tasks(id)
                    ON DELETE CASCADE

            );
        `);

        console.log("✅ executions");

        //--------------------------------------------------
        // reflections
        //--------------------------------------------------

        await run(db, `
            CREATE TABLE IF NOT EXISTS reflections (

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                plan_id INTEGER NOT NULL,

                achievement_rate INTEGER NOT NULL DEFAULT 0
                    CHECK (
                        achievement_rate >= 0
                        AND
                        achievement_rate <= 100
                    ),

                reflection TEXT DEFAULT '',

                improvement TEXT DEFAULT '',

                created_at TEXT NOT NULL
                    DEFAULT (datetime('now')),

                updated_at TEXT NOT NULL
                    DEFAULT (datetime('now')),

                deleted_at TEXT DEFAULT NULL,

                FOREIGN KEY(plan_id)
                    REFERENCES plans(id)
                    ON DELETE CASCADE

            );
        `);

        console.log("✅ reflections");

        // 기존 reflections 테이블 구조 확인

const reflectionTable = await new Promise(
    (resolve, reject) => {

        db.get(
            `
            SELECT sql
            FROM sqlite_master
            WHERE type = 'table'
            AND name = 'reflections'
            `,
            (error, row) => {

                if (error) {
                    reject(error);
                } else {
                    resolve(row);
                }

            }
        );

    }
);


// 기존 UNIQUE 제약조건이 있는 경우에만 실행

if (
    /plan_id\s+INTEGER\s+NOT\s+NULL\s+UNIQUE/i
        .test(reflectionTable.sql)
) {

    console.log("🔄 Migrating reflections...");


    await run(db, `
        CREATE TABLE reflections_new (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            plan_id INTEGER NOT NULL,

            achievement_rate INTEGER NOT NULL DEFAULT 0
                CHECK (
                    achievement_rate >= 0
                    AND achievement_rate <= 100
                ),

            reflection TEXT DEFAULT '',

            improvement TEXT DEFAULT '',

            created_at TEXT NOT NULL
                DEFAULT (datetime('now')),

            updated_at TEXT NOT NULL
                DEFAULT (datetime('now')),

            deleted_at TEXT DEFAULT NULL,

            FOREIGN KEY(plan_id)
                REFERENCES plans(id)
                ON DELETE CASCADE

        );
    `);


    // 기존 데이터 복사

    await run(db, `
        INSERT INTO reflections_new (
            id,
            plan_id,
            achievement_rate,
            reflection,
            improvement,
            created_at,
            updated_at,
            deleted_at
        )
        SELECT
            id,
            plan_id,
            achievement_rate,
            reflection,
            improvement,
            created_at,
            updated_at,
            deleted_at
        FROM reflections;
    `);


    // 기존 테이블 교체

    await run(db, `
        DROP TABLE reflections;
    `);

    await run(db, `
        ALTER TABLE reflections_new
        RENAME TO reflections;
    `);


    console.log("✅ Reflections migration complete");

}

        //--------------------------------------------------
        // plans index
        //--------------------------------------------------
        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_plans_user
            ON plans(user_id);
        `);
        

        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_plans_date
            ON plans(planned_date);
        `);

        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_plans_category
            ON plans(category);
        `);

        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_plans_priority
            ON plans(priority);
        `);

        //--------------------------------------------------
        // plan_history index
        //--------------------------------------------------

        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_history_plan
            ON plan_history(plan_id);
        `);

        //--------------------------------------------------
        // tasks index
        //--------------------------------------------------

        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_tasks_plan
            ON tasks(plan_id);
        `);

        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_tasks_status
            ON tasks(status);
        `);

        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_tasks_priority
            ON tasks(priority);
        `);

        //--------------------------------------------------
        // executions index
        //--------------------------------------------------

        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_execution_task
            ON executions(task_id);
        `);

        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_execution_created
            ON executions(created_at);
        `);

        //--------------------------------------------------
        // reflections index
        //--------------------------------------------------

        await run(db, `
            CREATE INDEX IF NOT EXISTS idx_reflection_plan
            ON reflections(plan_id);
        `);
        
        await run(db, `
            CREATE UNIQUE INDEX IF NOT EXISTS
            idx_reflections_active_plan

            ON reflections(plan_id)

            WHERE deleted_at IS NULL;
        `);

        console.log("✅ Reflection Partial Unique Index");
        console.log("✅ Indexes Created");

        //--------------------------------------------------
        // Commit
        //--------------------------------------------------

        await run(db, "COMMIT;");

        console.log("====================================");
        console.log("✅ Database Initialization Complete");
        console.log("====================================");

    } catch (error) {

        try {

            await run(db, "ROLLBACK;");

        } catch (_) {
            // ignore rollback error
        }

        console.error("====================================");
        console.error("❌ Database Initialization Failed");
        console.error(error);
        console.error("====================================");

        throw error;

    }

}