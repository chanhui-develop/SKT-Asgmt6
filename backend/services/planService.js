import {
    createPlan,
    getPlanById,
    getPlans,
    updatePlan,
    deletePlan,
    createPlanHistory
} from "../models/planModel.js";


export async function createPlanService(userId, planData) {

    const {
        title,
        description,
        planned_date,
        planned_time,
        category,
        success_criteria,
        estimated_time,
        priority
    } = planData;


    if (!title || title.trim().length === 0) {

        throw new Error(
            "Plan title is required."
        );

    }


    if (!planned_date) {

        throw new Error(
            "Planned date is required."
        );

    }


    if (
        priority !== undefined &&
        ![1,2,3].includes(Number(priority))
    ) {

        throw new Error(
            "Priority must be 1, 2, or 3."
        );

    }


    const normalizedData = {

        title: title.trim(),

        description:
            description?.trim() || "",

        planned_date,

        planned_time:
            Number(planned_time) || 0,

        category:
            category?.trim() || "",

        success_criteria:
            success_criteria?.trim() || "",

        estimated_time:
            Number(estimated_time) || 0,

        priority:
            Number(priority) || 2

    };


    return await createPlan(userId, normalizedData);

}



export async function getPlansService(userId) {

    return await getPlans(userId);

}



export async function getPlanByIdService(id, userId) {

    if (!id) {

        throw new Error(
            "Plan id is required."
        );

    }


    return await getPlanById(id, userId);

}



/**
 *
 */
export async function updatePlanService(id, userId, planData) {

    if (!id) {

        throw new Error(
            "Plan id is required."
        );

    }


    const existingPlan =
        await getPlanById(id, userId);


    if (!existingPlan) {

        throw new Error(
            "Plan not found."
        );

    }


    const updatedData = {

        title:
            planData.title ??
            existingPlan.title,


        description:
            planData.description ??
            existingPlan.description,


        planned_date:
            planData.planned_date ??
            existingPlan.planned_date,


        planned_time:
            planData.planned_time ??
            existingPlan.planned_time,


        category:
            planData.category ??
            existingPlan.category,

        success_criteria:
            planData.success_criteria ??
            existingPlan.success_criteria,

        estimated_time:
            planData.estimated_time ??
            existingPlan.estimated_time,


        priority:
            planData.priority ??
            existingPlan.priority

    };

    await createPlanHistory({

        plan_id: id,

        action: "UPDATE",

        before_data: JSON.stringify(existingPlan),

        after_data: JSON.stringify(updatedData)

    });

    return await updatePlan(
        id,
        userId,
        updatedData
    );

}



/**
 * Plan 삭제 Service
 */
export async function deletePlanService(id, userId) {

    if (!id) {

        throw new Error(
            "Plan id is required."
        );

    }


    const existingPlan =
        await getPlanById(id, userId);


    if (!existingPlan) {

        throw new Error(
            "Plan not found."
        );

    }


    return await deletePlan(id, userId);

}