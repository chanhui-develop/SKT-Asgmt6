import {
    createReflection,
    getReflections,
    updateReflection,
    deleteReflection,
    getReflectionSummary
} from "../models/reflectionModel.js";

import {
    verifyPlanOwner,
    verifyReflectionOwner
} from "./authorizationService.js";


/**
 * CREATE REFLECTION
 */
export async function createReflectionService(
    data,
    userId
) {

    await verifyPlanOwner(
        data.plan_id,
        userId
    );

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
export async function getReflectionsService(
    userId
) {

    return await getReflections(
        userId
    );

}



/**
 * GET REFLECTION BY ID
 */
export async function getReflectionByIdService(
    id,
    userId
) {

    return await verifyReflectionOwner(
        id,
        userId
    );

}



/**
 * UPDATE REFLECTION
 */
export async function updateReflectionService(
    id,
    data,
    userId
) {

    await verifyReflectionOwner(
        id,
        userId
    );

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

    return await updateReflection(
        id,
        data,
        userId
    );

}



/**
 * DELETE REFLECTION
 */
export async function deleteReflectionService(
    id,
    userId
) {

    await verifyReflectionOwner(
        id,
        userId
    );

    return await deleteReflection(
        id,
        userId
    );

}



/**
 * GET REFLECTION SUMMARY
 */
export async function getReflectionSummaryService(
    planId,
    userId
) {

    if (!planId) {

        throw new Error(
            "plan_id is required."
        );

    }

    await verifyPlanOwner(
        planId,
        userId
    );

    return await getReflectionSummary(
        planId
    );

}