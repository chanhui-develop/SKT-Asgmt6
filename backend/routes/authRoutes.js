import express from "express";

import {
    register,
    login,
    logout,
    getSession
} from "../controllers/authController.js";

const router = express.Router();

/**
 * --------------------------------------------------------
 * Authentication
 * --------------------------------------------------------
 */

// 회원가입
router.post(
    "/register",
    register
);

// 로그인
router.post(
    "/login",
    login
);

// 로그아웃
router.post(
    "/logout",
    logout
);

router.get(
    "/session",
    getSession
);

export default router;