import {
    getPlans
} from "../models/planModel.js";

import {
    getTasksByPlanId
} from "../models/taskModel.js";

import {
    getExecutionsByTaskId
} from "../models/executionModel.js";

import {
    getReflectionsByPlanId
} from "../models/reflectionModel.js";


/**
 * 로그인 사용자 데이터 Export
 */
export async function createExportData(userId) {

    if (!userId) {

        throw new Error("User ID is required.");

    }


    // 로그인 사용자 소유 Plan 조회
    const plans = await getPlans(userId);

    const result = [];


    for (const plan of plans) {

        // 소유권 추가 확인
        if (Number(plan.user_id) !== Number(userId)) {

            throw new Error("Plan ownership mismatch.");

        }


        // Plan에 연결된 Task 조회
        const tasks = await getTasksByPlanId(plan.id);

        const taskList = [];


        for (const task of tasks) {

            // Task에 연결된 Execution 조회
            const executions =
                await getExecutionsByTaskId(task.id);

            taskList.push({

                ...task,

                executions

            });

        }


        // Plan에 연결된 Reflection 조회
        const reflection =
            await getReflectionsByPlanId(plan.id);


        result.push({

            ...plan,

            tasks: taskList,

            reflection: reflection || null

        });

    }


    return {

        exported_at: new Date().toISOString(),

        plans: result

    };

}