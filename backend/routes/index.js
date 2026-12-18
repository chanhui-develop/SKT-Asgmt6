import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {

    res.json({
        message: "Plan-Do-See API",
        version: "1.0.0",
        status: "OK"
    });

});

router.get("/health", (req, res) => {

    res.status(200).json({
        status: "OK",
        database: "connected",
        timestamp: new Date().toISOString()
    });

});

export default router;