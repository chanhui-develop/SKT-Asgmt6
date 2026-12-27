import {
    getPlans,
    renderPlans,
    initPlanEvents
} from "./plan.js";

import {
    getTasks,
    renderTasks,
    initTaskEvents,
    loadTaskPlans
} from "./task.js";

import {
    getReflections,
    renderReflection,
    initReflection
} from "./reflection.js";

import {
    getExecutions,
    renderExecutions,
    renderExecutionTaskSelect,
    initExecutionEvents
} from "./execution.js";

import {
    exportData
} from "./export.js";

import {
    getSession
} from "./auth.js";

import {
    initLogin
} from "./login.js";

/**
 * Dashboard 초기화
 */
async function init() {

    try {

        console.log(
            "🚀 PDS Frontend Started"
        );

        await loadPlans();

        await loadTaskPlans();

        await loadTasks();

        await loadExecutions();

        await loadReflection();

        initPlanEvents();

        initTaskEvents();

        initExecutionEvents();

        await initReflection();

        initExport();

    }

    catch (error) {

        console.error(
            "Frontend Initialize Error:",
            error
        );

    }

}

/**
 * 인증 초기화
 */
async function initializeApp() {

    initLogin();

    document.addEventListener(
        "login-success",
        async () => {

            showDashboard();

            await init();

        }
    );

    document.addEventListener(
        "logout-success",
        () => {

            showLogin();

        }
    );

    try {

        await getSession();

        showDashboard();

        await init();

    }

    catch (error) {

        console.log(
            "로그인이 필요합니다."
        );

        showLogin();

    }

}

/**
 * Dashboard 표시
 */
function showDashboard() {

    document.querySelector("#login-container").style.display = "none";

    document.querySelector("#dashboard").style.display = "block";

}

/**
 * Login 화면 표시
 */
function showLogin() {

    document.querySelector("#login-container").style.display = "block";

    document.querySelector("#dashboard").style.display = "none";

}

/**
 * Export 초기화
 */
function initExport() {

    const button =
        document.querySelector(
            "#export-btn"
        );

    if (button) {

        button.addEventListener(
            "click",
            exportData
        );

    }

}

/**
 * Plan 로드
 */
async function loadPlans() {

    const plans =
        await getPlans();

    renderPlans(
        plans
    );

}

/**
 * Task 로드
 */
async function loadTasks() {

    const tasks =
        await getTasks();

    renderTasks(
        tasks
    );

    renderExecutionTaskSelect(
        tasks
    );

}

/**
 * Execution 로드
 */
async function loadExecutions() {

    const executions =
        await getExecutions();

    renderExecutions(
        executions
    );

}

/**
 * Reflection 로드
 */
async function loadReflection() {

    const reflections =
        await getReflections();

    renderReflection(
        reflections
    );

}

/**
 * 시작점
 */
document.addEventListener(
    "DOMContentLoaded",
    initializeApp
);