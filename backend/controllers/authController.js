import {
    registerService,
    loginService
} from "../services/authService.js";

/**
 * --------------------------------------------------------
 * Authentication Controller
 * --------------------------------------------------------
 */

/**
 * POST /api/auth/register
 * 회원가입
 */
export async function register(req, res) {

    try {

        const user =
            await registerService(req.body);

        return res.status(201).json({

            success: true,

            message: "User registered successfully.",

            data: {

                id: user.id,

                username: user.username,

                created_at: user.created_at

            }

        });

    } catch (error) {

        console.error(
            "Register Error:",
            error
        );

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

}

/**
 * POST /api/auth/login
 * 로그인
 */
export async function login(req, res) {

    try {

        const user =
            await loginService(req.body);

        req.session.userId =
            user.id;

        return res.status(200).json({

            success: true,

            message: "Login successful.",

            data: {

                id: user.id,

                username: user.username,

                created_at: user.created_at

            }

        });

    } catch (error) {

        console.error(
            "Login Error:",
            error
        );

        return res.status(400).json({

            success: false,

            message: error.message

        });

    }

}

/**
 * POST /api/auth/logout
 * 로그아웃
 */
export async function logout(req, res) {

    req.session.destroy((error) => {

        if (error) {

            console.error(
                "Logout Error:",
                error
            );

            return res.status(500).json({

                success: false,

                message: "Logout failed."

            });

        }

        res.clearCookie("connect.sid");

        return res.status(200).json({

            success: true,

            message: "Logout successful."

        });

    });

}

/**
 * GET /api/auth/session
 * 현재 로그인 상태 확인
 */
export async function getSession(req, res) {

    if (!req.session.userId) {

        return res.status(401).json({

            success: false,

            message: "Unauthorized"

        });

    }

    return res.status(200).json({

        success: true,

        message: "Session is valid.",

        data: {

            userId: req.session.userId

        }

    });

}