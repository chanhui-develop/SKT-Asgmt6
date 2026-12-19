import express from "express";

import {
    createPlan,
    getPlans,
    getPlanById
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



export default router;