const API_BASE = "http://localhost:3000/api/auth";

/**
 * 로그인
 */
export async function login(username, password) {
    const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
            username,
            password,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Login failed");
    }

    return data;
}

/**
 * 로그아웃
 */
export async function logout() {
    const response = await fetch(`${API_BASE}/logout`, {
        method: "POST",
        credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Logout failed");
    }

    return data;
}

/**
 * 현재 로그인 상태 확인
 */
export async function getSession() {
    const response = await fetch(`${API_BASE}/session`, {
        method: "GET",
        credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to get session");
    }

    return data;
}