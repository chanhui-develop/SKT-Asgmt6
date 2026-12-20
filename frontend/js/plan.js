// frontend/js/plan.js

import {
    apiGet,
    apiPost,
    apiPut,
    apiDelete
} from "./api.js";

import {
    loadTaskPlans
} from "./task.js";

import {
    loadReflectionPlans
} from "./reflection.js";

let currentPlans = [];



/**
 * ======================================================
 * GET PLAN LIST
 * ======================================================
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

    currentPlans =
        response.data;

    return currentPlans;

}



/**
 * ======================================================
 * RENDER PLAN LIST
 * ======================================================
 */
export function renderPlans(plans) {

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

        const empty =
            document.createElement(
                "p"
            );

        empty.textContent =
            "등록된 계획이 없습니다.";

        container.appendChild(
            empty
        );

        return;

    }

    plans.forEach(plan => {

        const card =
            document.createElement(
                "div"
            );

        card.className =
            "card";

        card.dataset.id =
            plan.id;



        const title =
            document.createElement(
                "h3"
            );

        title.textContent =
            plan.title;



        const description =
            document.createElement(
                "p"
            );

        description.textContent =
            plan.description || "-";



        const plannedDate =
            document.createElement(
                "p"
            );

        plannedDate.textContent =
            `계획 날짜 : ${plan.planned_date}`;



        const plannedTime =
            document.createElement(
                "p"
            );

        plannedTime.textContent =
            `계획 시간 : ${plan.planned_time}분`;



        const estimatedTime =
            document.createElement(
                "p"
            );

        estimatedTime.textContent =
            `예상 시간 : ${plan.estimated_time}분`;



        const category =
            document.createElement(
                "p"
            );

        category.textContent =
            `카테고리 : ${plan.category || "-"}`;



        const priority =
            document.createElement(
                "p"
            );

        priority.textContent =
            `우선순위 : ${plan.priority}`;



        const success =
            document.createElement(
                "p"
            );

        success.textContent =
            `성공 기준 : ${plan.success_criteria || "-"}`;



        const buttonGroup =
            document.createElement(
                "div"
            );

        buttonGroup.className =
            "plan-buttons";



        const editButton =
            document.createElement(
                "button"
            );

        editButton.className =
            "plan-edit";

        editButton.dataset.id =
            plan.id;

        editButton.textContent =
            "수정";



        const deleteButton =
            document.createElement(
                "button"
            );

        deleteButton.className =
            "plan-delete";

        deleteButton.dataset.id =
            plan.id;

        deleteButton.textContent =
            "삭제";



        buttonGroup.appendChild(
            editButton
        );

        buttonGroup.appendChild(
            deleteButton
        );



        card.appendChild(
            title
        );

        card.appendChild(
            description
        );

        card.appendChild(
            plannedDate
        );

        card.appendChild(
            plannedTime
        );

        card.appendChild(
            estimatedTime
        );

        card.appendChild(
            category
        );

        card.appendChild(
            priority
        );

        card.appendChild(
            success
        );

        card.appendChild(
            buttonGroup
        );

        container.appendChild(
            card
        );

    });

}
/**
 * ======================================================
 * CREATE PLAN
 * ======================================================
 */
async function createPlan(event) {

    event.preventDefault();

    try {

        const plan = {

            title:
                document.querySelector(
                    "#plan-title"
                ).value.trim(),

            description:
                document.querySelector(
                    "#plan-description"
                ).value.trim(),

            planned_date:
                document.querySelector(
                    "#plan-date"
                ).value,

            planned_time: Number(
                document.querySelector(
                    "#plan-planned-time"
                ).value || 0
            ),

            estimated_time: Number(
                document.querySelector(
                    "#plan-estimated-time"
                ).value || 0
            ),

            category:
                document.querySelector(
                    "#plan-category"
                ).value.trim(),

            success_criteria:
                document.querySelector(
                    "#plan-success"
                ).value.trim(),

            priority: Number(
                document.querySelector(
                    "#plan-priority"
                ).value
            )

        };


        await apiPost(
            "/plans",
            plan
        );


        const plans =
            await getPlans();

        renderPlans(
            plans
        );

        await loadTaskPlans();

        await loadReflectionPlans();
        
        event.target.reset();

    }
    catch (error) {

        console.error(
            "Create Plan Error:",
            error
        );

        alert(
            "계획 등록에 실패했습니다."
        );

    }

}



/**
 * ======================================================
 * UPDATE PLAN
 * ======================================================
 */
async function updatePlan(id) {

    const plan =
        currentPlans.find(
            item => item.id == id
        );

    if (!plan) {

        return;

    }

    const title =
        prompt(
            "계획 제목",
            plan.title
        );

    if (title === null) {

        return;

    }

    try {

        await apiPut(

            `/plans/${id}`,

            {

                title

            }

        );


        const plans =
            await getPlans();

        renderPlans(
            plans
        );

    }
    catch (error) {

        console.error(
            "Update Plan Error:",
            error
        );

        alert(
            "계획 수정 실패"
        );

    }

}



/**
 * ======================================================
 * DELETE PLAN
 * ======================================================
 */
async function deletePlan(id) {

    const ok =
        confirm(
            "정말 삭제하시겠습니까?"
        );

    if (!ok) {

        return;

    }

    try {

        await apiDelete(
            `/plans/${id}`
        );


        const plans =
            await getPlans();

        renderPlans(
            plans
        );

    }
    catch (error) {

        console.error(
            "Delete Plan Error:",
            error
        );

        alert(
            "삭제 실패"
        );

    }

}
/**
 * ======================================================
 * REFRESH PLAN LIST
 * ======================================================
 */
async function refreshPlanList() {

    try {

        const plans =
            await getPlans();

        renderPlans(
            plans
        );

    }
    catch (error) {

        console.error(
            "Refresh Plan Error:",
            error
        );

    }

}



/**
 * ======================================================
 * INIT PLAN EVENTS
 * ======================================================
 */
export function initPlanEvents() {

    const form =
        document.querySelector(
            "#plan-form"
        );

    if (form) {

        form.addEventListener(
            "submit",
            createPlan
        );

    }


    const container =
        document.querySelector(
            "#plan-list"
        );

    if (!container) {

        return;

    }


    container.addEventListener(

        "click",

        async (event) => {

            const id =
                event.target.dataset.id;

            if (!id) {

                return;

            }

            if (
                event.target.classList.contains(
                    "plan-edit"
                )
            ) {

                await updatePlan(id);

                return;

            }

            if (
                event.target.classList.contains(
                    "plan-delete"
                )
            ) {

                await deletePlan(id);

                return;

            }

        }

    );

}