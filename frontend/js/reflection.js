// frontend/js/reflection.js

import {
    apiGet,
    apiPost,
    apiPut,
    apiDelete
} from "./api.js";


let currentReflections = [];



/**
 * ======================================================
 * GET REFLECTION LIST
 * ======================================================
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

    currentReflections =
        response.data;

    return currentReflections;

}


/**
 * ======================================================
 * LOAD PLAN OPTIONS
 * ======================================================
 */
export async function loadReflectionPlans() {


    const response =
        await apiGet("/plans");


    const select =
        document.querySelector(
            "#reflection-plan-id"
        );


    if (!select) {

        return;

    }


    select.innerHTML =
    `
    <option value="">
        Plan 선택
    </option>
    `;


    response.data.forEach(plan => {


        const option =
            document.createElement(
                "option"
            );


        option.value =
            plan.id;


        option.textContent =
            plan.title;


        select.appendChild(
            option
        );


    });

}
/**
 * ======================================================
 * GET REFLECTION SUMMARY
 * ======================================================
 */
export async function getReflectionSummary(
    planId
) {

    const response =
        await apiGet(
            `/reflections/summary/${planId}`
        );

    if (!response.success) {

        throw new Error(
            response.message ||
            "Failed to load reflection summary."
        );

    }

    return response.data;

}



/**
 * ======================================================
 * RENDER REFLECTION
 * ======================================================
 */
export async function renderReflection(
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

        const empty =
            document.createElement(
                "p"
            );

        empty.textContent =
            "등록된 회고가 없습니다.";

        container.appendChild(
            empty
        );

        return;

    }


    for (const reflection of reflections) {

        const summary =
            await getReflectionSummary(
                reflection.plan_id
            );


        const card =
            document.createElement(
                "div"
            );

        card.className =
            "card";

        card.dataset.planId =
            reflection.plan_id;


        const title =
            document.createElement(
                "h3"
            );

        title.textContent =
            `${reflection.plan_title || `Plan #${reflection.plan_id}`}`;


        const taskCount =
            document.createElement(
                "p"
            );

        taskCount.className =
            "summary-task-count";

        taskCount.textContent =
            `계획 수 : ${summary.task_count}`;


        const completed =
            document.createElement(
                "p"
            );

        completed.className =
            "summary-completed-count";

        completed.textContent =
            `완료 수 : ${summary.completed_count}`;


        const delayed =
            document.createElement(
                "p"
            );

        delayed.className =
            "summary-delayed-count";

        delayed.textContent =
            `지연 수 : ${summary.delayed_count}`;


        const blocked =
            document.createElement(
                "p"
            );

        blocked.className =
            "summary-blocked-count";

        blocked.textContent =
            `막힘 수 : ${summary.blocked_count}`;


        const estimated =
            document.createElement(
                "p"
            );

        estimated.className =
            "summary-estimated-time";

        estimated.textContent =
            `예상 시간 : ${summary.estimated_time}분`;


        const actual =
            document.createElement(
                "p"
            );

        actual.className =
            "summary-actual-time";

        actual.textContent =
            `실제 시간 : ${summary.actual_time}분`;


        const difference =
            document.createElement(
                "p"
            );

        difference.className =
            "summary-difference";

        difference.textContent =
            `시간 차이 : ${summary.difference}분`;


        const rate =
            document.createElement(
                "p"
            );

        rate.textContent =
            `달성률 : ${reflection.achievement_rate}%`;


        const reflectionText =
            document.createElement(
                "p"
            );

        reflectionText.textContent =
            `회고 : ${reflection.reflection || "-"}`;


        const improvement =
            document.createElement(
                "p"
            );

        improvement.textContent =
            `개선점 : ${reflection.improvement || "-"}`;


        card.appendChild(title);
        card.appendChild(taskCount);
        card.appendChild(completed);
        card.appendChild(delayed);
        card.appendChild(blocked);
        card.appendChild(estimated);
        card.appendChild(actual);
        card.appendChild(difference);
        card.appendChild(rate);
        card.appendChild(reflectionText);
        card.appendChild(improvement);
        const buttonGroup =
            document.createElement(
                "div"
            );

        buttonGroup.className =
            "button-group";

        buttonGroup.innerHTML = `

            <button
                class="reflection-update-btn"
                data-id="${reflection.id}">
                수정
            </button>

            <button
                class="reflection-delete-btn"
                data-id="${reflection.id}">
                삭제
            </button>

        `;

        card.appendChild(buttonGroup);
        container.appendChild(
            card
        );

    }

}
/**
 * ======================================================
 * CREATE REFLECTION
 * ======================================================
 */
async function createReflection(event) {

    event.preventDefault();

    try {

        const reflection = {

            plan_id: Number(
                document.querySelector(
                    "#reflection-plan-id"
                ).value
            ),

            achievement_rate: Number(
                document.querySelector(
                    "#reflection-rate"
                ).value || 0
            ),

            reflection:
                document.querySelector(
                    "#reflection-text"
                ).value.trim(),

            improvement:
                document.querySelector(
                    "#reflection-improvement"
                ).value.trim()

        };

       

        await apiPost(
            "/reflections",
            reflection
        );


        const reflections =
            await getReflections();

        await renderReflection(
            reflections
        );


        event.target.reset();

    }
    catch (error) {

        console.error(
            "Create Reflection Error:",
            error
        );

        alert(
            "회고 등록 실패"
        );

    }

}



/**
 * ======================================================
 * UPDATE REFLECTION
 * ======================================================
 */
async function updateReflection(id) {

    const reflection =
        currentReflections.find(
            item => item.id == id
        );

    if (!reflection) {

        return;

    }


    const text =
        prompt(
            "회고 수정",
            reflection.reflection
        );

    if (text === null) {

        return;

    }


    try {

        await apiPut(

            `/reflections/${id}`,

            {

                reflection: text

            }

        );


        const reflections =
            await getReflections();

        await renderReflection(
            reflections
        );

    }
    catch (error) {

        console.error(
            "Update Reflection Error:",
            error
        );

        alert(
            "회고 수정 실패"
        );

    }

}



/**
 * ======================================================
 * DELETE REFLECTION
 * ======================================================
 */
async function deleteReflection(id) {

    const ok =
        confirm(
            "회고를 삭제하시겠습니까?"
        );

    if (!ok) {

        return;

    }


    try {

        await apiDelete(
            `/reflections/${id}`
        );


        const reflections =
            await getReflections();

        await renderReflection(
            reflections
        );

    }
    catch (error) {

        console.error(
            "Delete Reflection Error:",
            error
        );

        alert(
            "삭제 실패"
        );

    }

}
/**
 * ======================================================
 * REFLECTION EVENT
 * ======================================================
 */
export async function initReflection() {


    await loadReflectionPlans();


    const form =
        document.querySelector(
            "#reflection-form"
        );


    if (form) {

        form.addEventListener(
            "submit",
            createReflection
        );

    }

}



/**
 * ======================================================
 * REFLECTION CARD EVENT
 * ======================================================
 */
document.addEventListener(
    "click",
    async (event) => {

        const updateButton =
            event.target.closest(
                ".reflection-update-btn"
            );

        if (updateButton) {

            await updateReflection(
                updateButton.dataset.id
            );

            return;

        }


        const deleteButton =
            event.target.closest(
                ".reflection-delete-btn"
            );

        if (deleteButton) {

            await deleteReflection(
                deleteButton.dataset.id
            );

            return;

        }


        // -----------------------------
        // T06-C83
        // 집계 클릭 → 해당 Task 영역으로 이동
        // -----------------------------
        const summary =
            event.target.closest(
                ".summary-task-count, .summary-completed-count, .summary-delayed-count, .summary-blocked-count, .summary-estimated-time, .summary-actual-time, .summary-difference"
            );

        if (summary) {

            const card =
                summary.closest(".card");

            if (!card) {

                return;

            }

            const planId =
                card.dataset.planId;

            const taskSection =
                document.querySelector(
                    "#task-section"
                );

            if (taskSection) {

                taskSection.scrollIntoView({

                    behavior: "smooth"

                });

            }

            console.log(
                `Summary Click → Plan ${planId}`
            );

        }

    }
);