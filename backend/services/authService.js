import bcrypt from "bcrypt";

import {
    createUser,
    getUserByUsername
} from "../models/userModel.js";

const SALT_ROUNDS = 10;

/**
 * --------------------------------------------------------
 * Auth Service
 * --------------------------------------------------------
 */

/**
 * 회원가입
 */
export async function registerService(userData) {

    const {
        username,
        password
    } = userData;

    if (!username || username.trim().length === 0) {

        throw new Error(
            "Username is required."
        );

    }

    if (!password || password.length < 4) {

        throw new Error(
            "Password must be at least 4 characters."
        );

    }

    const normalizedUsername =
        username.trim();

    const existingUser =
        await getUserByUsername(
            normalizedUsername
        );

    if (existingUser) {

        throw new Error(
            "Username already exists."
        );

    }

    const password_hash =
        await bcrypt.hash(
            password,
            SALT_ROUNDS
        );

    return await createUser({

        username: normalizedUsername,

        password_hash

    });

}

/**
 * 로그인
 */
export async function loginService(userData) {

    const {
        username,
        password
    } = userData;

    if (!username || !password) {

        throw new Error(
            "Invalid username or password."
        );

    }

    const user =
        await getUserByUsername(
            username.trim()
        );

    if (!user) {

        throw new Error(
            "Invalid username or password."
        );

    }

    const matched =
        await bcrypt.compare(
            password,
            user.password_hash
        );

    if (!matched) {

        throw new Error(
            "Invalid username or password."
        );

    }

    return user;

}