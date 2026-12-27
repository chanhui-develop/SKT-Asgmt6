import { getPlans } from "../models/planModel.js";
import { getTasks } from "../models/taskModel.js";
import { getExecutionsByTaskId } from "../models/executionModel.js";
import { getReflectionsByPlanId } from "../models/reflectionModel.js";


/**
 * 전체 데이터 Export 생성
 */
export async function createExportData() {


    const plans = await getPlans();


    const result = [];


    for (const plan of plans) {


        const tasks = await getTasks({
            plan_id: plan.id
        });


        const taskList = [];


        for (const task of tasks) {


            const executions =
                await getExecutionsByTaskId(task.id);


            taskList.push({

                ...task,

                executions

            });

        }



        const reflection =
            await getReflectionsByPlanId(plan.id);



        result.push({

            ...plan,

            tasks: taskList,

            reflection: reflection || null

        });

    }



    return {

        exported_at:
            new Date().toISOString(),

        plans: result

    };

}