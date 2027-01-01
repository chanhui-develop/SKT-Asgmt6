import {
    createPlanService,
    getPlansService,
    getPlanByIdService,
    updatePlanService,
    deletePlanService
} from "../services/planService.js";


/**
 * POST /api/plans
 * Plan 생성
 */
export async function createPlan(req, res) {

    try {

        const userId = req.session.userId;

        const plan =
            await createPlanService(
                userId,
                req.body
            );


        return res.status(201).json({

            success: true,

            data: plan

        });


    } catch (error) {

        console.error(
            "Create Plan Error:",
            error
        );


        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

}



/**
 * GET /api/plans
 * Plan 전체 조회
 */
export async function getPlans(req, res) {

    try {

        const userId = req.session.userId;

        const plans =
            await getPlansService(userId);


        return res.status(200).json({

            success: true,

            data: plans

        });


    } catch (error) {

        console.error(
            "Get Plans Error:",
            error
        );


        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

}



/**
 * GET /api/plans/:id
 * Plan 상세 조회
 */
export async function getPlanById(req, res) {

    try {

        const userId = req.session.userId;

        const plan =
            await getPlanByIdService(
                req.params.id,
                userId
            );


        if (!plan) {

            return res.status(404).json({

                success: false,

                message:
                    "Plan not found."

            });

        }


        return res.status(200).json({

            success: true,

            data: plan

        });


    } catch (error) {

        console.error(
            "Get Plan Error:",
            error
        );


        return res.status(error.statusCode === 404 ? 404 : 500).json({

            success: false,

            message: error.message

        });

    }

}



/**
 * PUT /api/plans/:id
 * Plan 수정
 */
export async function updatePlan(req, res) {

    try {

        const userId = req.session.userId;

        const updatedPlan =
            await updatePlanService(
                req.params.id,
                userId,
                req.body
            );


        return res.status(200).json({

            success: true,

            data: updatedPlan

        });


    } catch (error) {

        console.error(
            "Update Plan Error:",
            error
        );


        return res.status(error.statusCode === 404 ? 404 : 400).json({

            success: false,

            message: error.message

        });

    }

}



/**
 * DELETE /api/plans/:id
 * Plan Soft Delete
 */
export async function deletePlan(req, res) {

    try {

        const userId = req.session.userId;

        await deletePlanService(
            req.params.id,
            userId
        );


        return res.status(200).json({

            success: true,

            message:
                "Plan deleted successfully."

        });


    } catch (error) {

        console.error(
            "Delete Plan Error:",
            error
        );


        return res.status(error.statusCode === 404 ? 404 : 400).json({

            success: false,

            message:
                error.message

        });

    }

}