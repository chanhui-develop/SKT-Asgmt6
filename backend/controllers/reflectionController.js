import {
    createReflectionService,
    getReflectionsService,
    getReflectionByIdService,
    updateReflectionService,
    deleteReflectionService,
    getReflectionSummaryService
} from "../services/reflectionService.js";


/**
 * CREATE REFLECTION
 */
export async function createReflection(req, res) {

    try {

        const reflection = await createReflectionService(
            req.body
        );

        return res.status(201).json({

            success: true,

            data: reflection

        });

    }
    catch (error) {

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

}


/**
 * GET REFLECTIONS
 */
export async function getReflections(req, res) {

    try {

        const reflections = await getReflectionsService();

        return res.json({

            success: true,

            data: reflections

        });

    }
    catch (error) {

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

}


/**
 * GET REFLECTION BY ID
 */
export async function getReflectionById(req, res) {

    try {

        const reflection = await getReflectionByIdService(
            req.params.id
        );

        return res.json({

            success: true,

            data: reflection

        });

    }
    catch (error) {

        return res.status(404).json({

            success: false,

            message: error.message

        });

    }

}


/**
 * UPDATE REFLECTION
 */
export async function updateReflection(req, res) {

    try {

        const changes = await updateReflectionService(
            req.params.id,
            req.body
        );

        return res.json({

            success: true,

            changes

        });

    }
    catch (error) {

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

}


/**
 * DELETE REFLECTION
 */
export async function deleteReflection(req, res) {

    try {

        const changes = await deleteReflectionService(
            req.params.id
        );

        return res.json({

            success: true,

            changes

        });

    }
    catch (error) {

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

}

/**
 * ======================================================
 * GET /api/reflections/summary/:planId
 * Reflection Summary
 * ======================================================
 */

export async function getReflectionSummary(req, res) {


    try {


        const summary =
            await getReflectionSummaryService(
                req.params.planId
            );


        return res.status(200).json({

            success: true,

            data: summary

        });


    } catch(error) {


        console.error(
            "Get Reflection Summary Error:",
            error
        );


        return res.status(400).json({

            success: false,

            message:
                error.message

        });

    }

}