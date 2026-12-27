// frontend/js/api.js

const BASE_URL =
    "http://localhost:3000/api";



/**
 * 공통 Error Handler
 */
function handleError(status) {

    if (status === 401) {

        throw new Error(
            "로그인이 필요합니다."
        );

    }


    if (status === 403) {

        throw new Error(
            "접근 권한이 없습니다."
        );

    }


    if (status >= 500) {

        throw new Error(
            "서버 오류가 발생했습니다."
        );

    }


    throw new Error(
        `요청 오류: ${status}`
    );

}



/**
 * GET Request
 */
export async function apiGet(url) {

    const response =
        await fetch(
            BASE_URL + url,
            {
                credentials: "include"
            }
        );


    if (!response.ok) {

        handleError(
            response.status
        );

    }


    return await response.json();

}





/**
 * POST Request
 */
export async function apiPost(
    url,
    data
) {

    const response =
        await fetch(
            BASE_URL + url,
            {

                method: "POST",

                credentials: "include",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify(data)

            }
        );


    if (!response.ok) {

        handleError(
            response.status
        );

    }


    return await response.json();

}





/**
 * PUT Request
 */
export async function apiPut(
    url,
    data
) {

    const response =
        await fetch(
            BASE_URL + url,
            {

                method: "PUT",

                credentials: "include",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify(data)

            }
        );


    if (!response.ok) {

        handleError(
            response.status
        );

    }


    return await response.json();

}





/**
 * DELETE Request
 */
export async function apiDelete(
    url
) {

    const response =
        await fetch(
            BASE_URL + url,
            {

                method: "DELETE",

                credentials: "include"

            }
        );


    if (!response.ok) {

        handleError(
            response.status
        );

    }


    return await response.json();

}