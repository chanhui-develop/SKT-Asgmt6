import express from "express";

import {
    exportJSON
} from "../controllers/exportController.js";


const router = express.Router();



/**
 * JSON Export
 *
 * GET /api/export/json
 */
router.get(
    "/json",
    exportJSON
);



export default router;