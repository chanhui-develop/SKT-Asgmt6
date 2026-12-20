// frontend/js/reflection.js


import {
    apiGet
} from "./api.js";



/**
 * Get Reflection List
 */
export async function getReflections() {


    const response =
        await apiGet(
            "/reflections"
        );


    if (!response.success) {

        throw new Error(
            response.message ||
            "Failed to load reflections."
        );

    }


    return response.data;

}





/**
 * Get Reflection Summary
 */
export async function getReflectionSummary(
    planId
) {


    const response =
        await apiGet(
            `/reflections/${planId}/summary`
        );


    if (!response.success) {

        throw new Error(
            response.message ||
            "Failed to load summary."
        );

    }


    return response.data;

}





/**
 * Render Reflection
 */
export function renderReflection(
    reflections
) {


    const container =
        document.querySelector(
            "#reflection-summary"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";



    if (
        !reflections ||
        reflections.length === 0
    ) {


        container.innerHTML = `

            <p>
                등록된 회고가 없습니다.
            </p>

        `;


        return;

    }




    reflections.forEach(item => {


        const card =
            document.createElement(
                "div"
            );


        card.className =
            "card";



        card.innerHTML = `

            <h3>
                Plan ID :
                ${item.plan_id}
            </h3>


            <p>
                달성률 :
                ${item.achievement_rate}%
            </p>


            <p>
                회고 :
                ${item.reflection || "-"}
            </p>


            <p>
                개선점 :
                ${item.improvement || "-"}
            </p>

        `;


        container.appendChild(
            card
        );


    });


}