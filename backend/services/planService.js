import {
    createPlan,
    getPlanById,
    getPlans,
    updatePlan,
    deletePlan
} from "../models/planModel.js";


export async function createPlanService(planData) {

    const {
        title,
        description,
        planned_date,
        planned_time,
        category,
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

        priority:
            Number(priority) || 2

    };


    return await createPlan(normalizedData);

}



export async function getPlansService() {

    return await getPlans();

}



export async function getPlanByIdService(id) {

    if (!id) {

        throw new Error(
            "Plan id is required."
        );

    }


    return await getPlanById(id);

}

/**
 * Plan 수정 Service
 */
export async function updatePlanService(id, planData) {

    if (!id) {

        throw new Error(
            "Plan id is required."
        );

    }


    const existingPlan =
        await getPlanById(id);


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


        priority:
            planData.priority ??
            existingPlan.priority

    };


    return await updatePlan(
        id,
        updatedData
    );

}

/**
 * Plan 삭제 Service
 */
export async function deletePlanService(id) {

    if (!id) {

        throw new Error(
            "Plan id is required."
        );

    }


    const existingPlan =
        await getPlanById(id);


    if (!existingPlan) {

        throw new Error(
            "Plan not found."
        );

    }


    return await deletePlan(id);

}