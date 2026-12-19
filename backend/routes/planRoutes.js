import express from "express";

import {
    createPlan,
    getPlans,
    getPlanById,
    updatePlan,
    deletePlan
} from "../controllers/planController.js";


const router = express.Router();



/**
 * POST /api/plans
 * Plan 생성
 */
router.post(
    "/",
    createPlan
);



/**
 * GET /api/plans
 * Plan 전체 조회
 */
router.get(
    "/",
    getPlans
);



/**
 * GET /api/plans/:id
 * Plan 상세 조회
 */
router.get(
    "/:id",
    getPlanById
);

/**
 * PUT /api/plans/:id
 * Plan 수정
 */
router.put(
    "/:id",
    updatePlan
);

/**
 * DELETE /api/plans/:id
 * Plan Soft Delete
 */
router.delete(
    "/:id",
    deletePlan
);

export default router;