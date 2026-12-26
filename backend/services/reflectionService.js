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
export async function createReflectionService(
    data,
    userId
) {

    const plan =
        await getPlanById(
            data.plan_id,
            userId
        );


    if (!plan) {

        throw new Error(
            "Plan not found."
        );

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

        plan_id:data.plan_id,

        achievement_rate:data.achievement_rate,

        reflection:data.reflection || "",

        improvement:data.improvement || ""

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


    const reflection =
        await getReflectionById(
            id,
            userId
        );


    if(!reflection){

        throw new Error(
            "Reflection not found."
        );

    }


    return reflection;

}



/**
 * UPDATE REFLECTION
 */
export async function updateReflectionService(
    id,
    data,
    userId
){

    const reflection =
        await getReflectionById(
            id,
            userId
        );


    if(!reflection){

        throw new Error(
            "Reflection not found."
        );

    }


    if(
        data.achievement_rate !== undefined &&
        (
            data.achievement_rate < 0 ||
            data.achievement_rate > 100
        )
    ){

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
){

    const reflection =
        await getReflectionById(
            id,
            userId
        );


    if(!reflection){

        throw new Error(
            "Reflection not found."
        );

    }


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
){

    if(!planId){

        throw new Error(
            "plan_id is required."
        );

    }


    const plan =
        await getPlanById(
            planId,
            userId
        );


    if(!plan){

        throw new Error(
            "Plan not found."
        );

    }


    return await getReflectionSummary(
        planId
    );

}