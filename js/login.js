import {
    login,
    logout
} from "./auth.js";

/**
 * 로그인 이벤트 초기화
 */
export function initLogin() {

    const form =
        document.querySelector("#login-form");

    if (!form) {
        return;
    }

    form.addEventListener(
        "submit",
        handleLogin
    );

    const logoutButton =
        document.querySelector("#logout-btn");

    if (logoutButton) {

        logoutButton.addEventListener(
            "click",
            handleLogout
        );

    }
}

/**
 * 로그인 처리
 */
async function handleLogin(event) {

    event.preventDefault();

    const username =
        document.querySelector("#username").value.trim();

    const password =
        document.querySelector("#password").value;

    const errorElement =
        document.querySelector("#login-error");

    errorElement.textContent = "";

    try {

        await login(
            username,
            password
        );

        document.querySelector("#login-container").style.display = "none";

        document.querySelector("#dashboard").style.display = "block";

        document.dispatchEvent(
            new CustomEvent("login-success")
        );

    }

    catch (error) {

        errorElement.textContent =
            error.message;

    }

}

async function handleLogout() {

    try {

        await logout();

        document.querySelector("#dashboard").style.display = "none";

        document.querySelector("#login-container").style.display = "block";

        document.querySelector("#login-form").reset();

        document.querySelector("#login-error").textContent = "";

    }

    catch (error) {

        alert(error.message);

    }

}