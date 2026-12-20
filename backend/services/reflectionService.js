import {
    createReflection,
    getReflections,
    getReflectionById,
    updateReflection,
    deleteReflection,
    getReflectionSummary
} from "../models/reflectionModel.js";

import { getPlanById } from "../models/planModel.js";


/**
 * CREATE REFLECTION
 */
export async function createReflectionService(data) {

    const plan = await getPlanById(data.plan_id);

    if (!plan) {
        throw new Error("Plan not found.");
    }

    if (
        data.achievement_rate == null ||
        data.achievement_rate < 0 ||
        data.achievement_rate > 100
    ) {
        throw new Error(
            "achievement_rate must be between 0 and 100."
        );
    }

    return await createReflection({
        plan_id: data.plan_id,
        achievement_rate: data.achievement_rate,
        reflection: data.reflection || "",
        improvement: data.improvement || ""
    });

}


/**
 * GET REFLECTIONS
 */
export async function getReflectionsService() {

    return await getReflections();

}


/**
 * GET REFLECTION BY ID
 */
export async function getReflectionByIdService(id) {

    const reflection = await getReflectionById(id);

    if (!reflection) {
        throw new Error("Reflection not found.");
    }

    return reflection;

}


/**
 * UPDATE REFLECTION
 */
export async function updateReflectionService(
    id,
    data
) {

    const reflection = await getReflectionById(id);

    if (!reflection) {
        throw new Error("Reflection not found.");
    }

    if (
        data.achievement_rate !== undefined &&
        (
            data.achievement_rate < 0 ||
            data.achievement_rate > 100
        )
    ) {
        throw new Error(
            "achievement_rate must be between 0 and 100."
        );
    }

    return await updateReflection(id, data);

}


/**
 * DELETE REFLECTION
 */
export async function deleteReflectionService(id) {

    const reflection = await getReflectionById(id);

    if (!reflection) {
        throw new Error("Reflection not found.");
    }

    return await deleteReflection(id);

}

/**
 * ======================================================
 * GET REFLECTION SUMMARY
 * ======================================================
 */
export async function getReflectionSummaryService(planId) {


    if (!planId) {

        throw new Error(
            "plan_id is required."
        );

    }


    return await getReflectionSummary(
        planId
    );

}