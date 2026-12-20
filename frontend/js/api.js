// frontend/js/api.js


const BASE_URL =
    "http://localhost:3000/api";



/**
 * GET Request
 */
export async function apiGet(url) {


    const response =
        await fetch(
            BASE_URL + url
        );


    if (!response.ok) {

        throw new Error(
            `GET Error: ${response.status}`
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

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify(data)

            }
        );



    if (!response.ok) {

        throw new Error(
            `POST Error: ${response.status}`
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

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body:
                    JSON.stringify(data)

            }
        );



    if (!response.ok) {

        throw new Error(
            `PUT Error: ${response.status}`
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

                method:"DELETE"

            }
        );



    if (!response.ok) {

        throw new Error(
            `DELETE Error: ${response.status}`
        );

    }


    return await response.json();

}