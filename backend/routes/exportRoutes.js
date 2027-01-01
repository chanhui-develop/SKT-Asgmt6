import express from "express";

import {
    exportJSON
} from "../controllers/exportController.js";

import {
    authMiddleware
} from "../middlewares/authMiddleware.js";


const router = express.Router();


/**
 * 로그인 사용자만 Export 가능
 */
router.use(authMiddleware);


/**
 * GET /api/export/json
 */
router.get(
    "/json",
    exportJSON
);


export default router;