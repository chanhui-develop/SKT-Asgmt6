// frontend/js/plan.js


import {
    apiGet
} from "./api.js";



/**
 * Get Plan List
 */
export async function getPlans() {


    const response =
        await apiGet(
            "/plans"
        );


    if (!response.success) {

        throw new Error(
            response.message ||
            "Failed to load plans."
        );

    }


    return response.data;

}





/**
 * Render Plan List
 */
export function renderPlans(
    plans
) {


    const container =
        document.querySelector(
            "#plan-list"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";



    if (
        !plans ||
        plans.length === 0
    ) {


        container.innerHTML = `

            <p>
                등록된 계획이 없습니다.
            </p>

        `;


        return;

    }




    plans.forEach(plan => {


        const card =
            document.createElement(
                "div"
            );


        card.className =
            "card";



        card.innerHTML = `

            <h3>
                ${plan.title}
            </h3>


            <p>
                날짜:
                ${plan.planned_date}
            </p>


            <p>
                예상 시간:
                ${plan.planned_time}분
            </p>


            <p>
                카테고리:
                ${plan.category || "-"}
            </p>


            <p>
                우선순위:
                ${plan.priority}
            </p>


            <p>
                성공 기준:
                ${plan.success_criteria || "-"}
            </p>

        `;


        container.appendChild(
            card
        );


    });


}