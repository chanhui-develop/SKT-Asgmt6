// frontend/js/task.js

import {
    apiGet,
    apiPost,
    apiPut,
    apiDelete
} from "./api.js";

import {
    loadExecutionTasks
} from "./execution.js";

let currentTasks = [];



/**
 * ======================================================
 * GET TASK LIST
 * ======================================================
 */
export async function getTasks(filters = {}) {

    const query = new URLSearchParams(filters).toString();

    const response = await apiGet(
        `/tasks${query ? `?${query}` : ""}`
    );

    if (!response.success) {

        throw new Error(
            response.message ||
            "Failed to load tasks."
        );

    }

    currentTasks = response.data;

    return currentTasks;

}

/**
 * ======================================================
 * LOAD PLAN OPTIONS
 * ======================================================
 */
export async function loadTaskPlans() {


    const response =
        await apiGet("/plans");


    const select =
        document.querySelector(
            "#task-plan"
        );


    if (!select) {

        return;

    }


    select.innerHTML =
        `
        <option value="">
            계획 선택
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
 * RENDER TASK LIST
 * ======================================================
 */
export function renderTasks(tasks) {

    const container =
        document.querySelector(
            "#task-list"
        );

    if (!container) {

        return;

    }

    container.innerHTML = "";

    if (!tasks || tasks.length === 0) {

        const empty =
            document.createElement("p");

        empty.textContent =
            "등록된 할 일이 없습니다.";

        container.appendChild(
            empty
        );

        return;

    }

    tasks.forEach(task => {

        const card =
            document.createElement(
                "div"
            );

        card.className =
            "card";

        card.dataset.id =
            task.id;



        const title =
            document.createElement(
                "h3"
            );

        title.textContent =
            task.title;

        const plan =
            document.createElement(
                "p"
            );

        plan.textContent =
            `계획 : ${task.plan_title || task.plan_id}`;

        const description =
            document.createElement(
                "p"
            );

        description.textContent =
            task.description || "-";



        const status =
            document.createElement(
                "p"
            );

        status.textContent =
            `상태 : ${task.status}`;



        const priority =
            document.createElement(
                "p"
            );

        priority.textContent =
            `우선순위 : ${task.priority}`;



        const dueDate =
            document.createElement(
                "p"
            );

        dueDate.textContent =
            `마감일 : ${task.due_date || "-"}`;



        const tags =
            document.createElement(
                "p"
            );

        tags.textContent =
            `태그 : ${task.tags || "-"}`;



        const estimated =
            document.createElement(
                "p"
            );

        estimated.textContent =
            `예상 시간 : ${task.estimated_time}분`;



        const buttonGroup =
            document.createElement(
                "div"
            );

        buttonGroup.className =
            "task-buttons";



        const completeButton =
            document.createElement(
                "button"
            );

        completeButton.className =
            "task-complete";

        completeButton.dataset.id =
            task.id;

        completeButton.textContent =
            task.status === "DONE"
                ? "진행중으로"
                : "완료";



        const editButton =
            document.createElement(
                "button"
            );

        editButton.className =
            "task-edit";

        editButton.dataset.id =
            task.id;

        editButton.textContent =
            "수정";



        const deleteButton =
            document.createElement(
                "button"
            );

        deleteButton.className =
            "task-delete";

        deleteButton.dataset.id =
            task.id;

        deleteButton.textContent =
            "삭제";



        buttonGroup.appendChild(
            completeButton
        );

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
            plan
        );

        card.appendChild(
            description
        );

        card.appendChild(
            status
        );

        card.appendChild(
            priority
        );

        card.appendChild(
            dueDate
        );

        card.appendChild(
            tags
        );

        card.appendChild(
            estimated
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
 * CREATE TASK
 * ======================================================
 */
async function createTask(event) {

    event.preventDefault();

    try {

        const task = {

            plan_id: Number(
                document.querySelector("#task-plan").value
            ),

            title:
                document.querySelector("#task-title").value.trim(),

            description:
                document.querySelector("#task-description").value.trim(),

            due_date:
                document.querySelector("#task-deadline").value || null,

            tags:
                document.querySelector("#task-tag").value.trim(),

            estimated_time: Number(
                document.querySelector("#task-estimated-time").value || 0
            ),

            priority: Number(
                document.querySelector("#task-priority").value
            ),

            status:
                document.querySelector("#task-status").value

        };


        await apiPost(
            "/tasks",
            task
        );


        const tasks =
            await getTasks();

        renderTasks(
            tasks
        );
        
        await loadExecutionTasks();

        event.target.reset();

    }
    catch (error) {

        console.error(
            "Create Task Error:",
            error
        );

        alert(
            "할 일 등록에 실패했습니다."
        );

    }

}



/**
 * ======================================================
 * UPDATE TASK
 * ======================================================
 */
async function updateTask(id) {

    const task =
        currentTasks.find(
            item => item.id == id
        );

    if (!task) {

        return;

    }

    const title =
        prompt(
            "할 일 제목",
            task.title
        );

    if (title === null) {

        return;

    }

    try {

        await apiPut(

            `/tasks/${id}`,

            {

                title

            }

        );

        const tasks =
            await getTasks();

        renderTasks(
            tasks
        );

    }
    catch (error) {

        console.error(
            "Update Task Error:",
            error
        );

        alert(
            "수정 실패"
        );

    }

}



/**
 * ======================================================
 * DELETE TASK
 * ======================================================
 */
async function deleteTask(id) {

    const ok =
        confirm(
            "삭제하시겠습니까?"
        );

    if (!ok) {

        return;

    }

    try {

        await apiDelete(
            `/tasks/${id}`
        );

        const tasks =
            await getTasks();

        renderTasks(
            tasks
        );

    }
    catch (error) {

        console.error(
            "Delete Task Error:",
            error
        );

        alert(
            "삭제 실패"
        );

    }

}



/**
 * ======================================================
 * TOGGLE TASK STATUS
 * ======================================================
 */
async function toggleTask(id) {

    const task =
        currentTasks.find(
            item => item.id == id
        );

    if (!task) {

        return;

    }

    const nextStatus =
        task.status === "DONE"
            ? "IN_PROGRESS"
            : "DONE";

    try {

        await apiPut(

            `/tasks/${id}`,

            {

                status: nextStatus

            }

        );

        const tasks =
            await getTasks();

        renderTasks(
            tasks
        );

    }
    catch (error) {

        console.error(
            "Toggle Task Error:",
            error
        );

        alert(
            "상태 변경 실패"
        );

    }

}



/**
 * ======================================================
 * INIT EVENTS
 * ======================================================
 */
export function initTaskEvents() {

    const form =
        document.querySelector(
            "#task-form"
        );

    if (form) {

        form.addEventListener(
            "submit",
            createTask
        );

    }

    const container =
        document.querySelector(
            "#task-list"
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
                    "task-delete"
                )
            ) {

                await deleteTask(id);

                return;

            }

            if (
                event.target.classList.contains(
                    "task-edit"
                )
            ) {

                await updateTask(id);

                return;

            }

            if (
                event.target.classList.contains(
                    "task-complete"
                )
            ) {

                await toggleTask(id);

            }

        }
    );

}
/**
 * ======================================================
 * SEARCH TASKS
 * ======================================================
 */
async function searchTasks() {

    const keyword =
        document
            .querySelector("#task-search")
            .value
            .trim();

    const tasks =
        await getTasks({

            keyword

        });

    renderTasks(
        tasks
    );

}



/**
 * ======================================================
 * FILTER TASKS
 * ======================================================
 */
async function filterTasks() {

    const value =
        document.querySelector(
            "#task-filter"
        ).value;

    const filters = {};

    if (value === "progress") {

        filters.status =
            "IN_PROGRESS";

    }
    else if (value === "completed") {

        filters.status =
            "DONE";

    }

    const tasks =
        await getTasks(
            filters
        );

    renderTasks(
        tasks
    );

}



/**
 * ======================================================
 * SORT TASKS
 * ======================================================
 */
async function sortTasks() {

    const sort =
        document.querySelector(
            "#task-sort"
        ).value;

    const tasks =
        await getTasks({

            sort

        });

    renderTasks(
        tasks
    );

}



/**
 * ======================================================
 * REFRESH TASK LIST
 * ======================================================
 */
async function refreshTaskList() {

    const keyword =
        document
            .querySelector("#task-search")
            ?.value
            .trim();

    const filter =
        document
            .querySelector("#task-filter")
            ?.value;

    const sort =
        document
            .querySelector("#task-sort")
            ?.value;

    const query = {};

    if (keyword) {

        query.keyword = keyword;

    }

    if (filter === "completed") {

        query.status = "DONE";

    }
    else if (filter === "progress") {

        query.status = "IN_PROGRESS";

    }

    if (sort) {

        query.sort = sort;

    }

    const tasks =
        await getTasks(
            query
        );

    renderTasks(
        tasks
    );

}



/**
 * ======================================================
 * EVENT LISTENERS
 * ======================================================
 */

const searchInput =
    document.querySelector(
        "#task-search"
    );

if (searchInput) {

    searchInput.addEventListener(

        "input",

        searchTasks

    );

}



const filterSelect =
    document.querySelector(
        "#task-filter"
    );

if (filterSelect) {

    filterSelect.addEventListener(

        "change",

        filterTasks

    );

}



const sortSelect =
    document.querySelector(
        "#task-sort"
    );

if (sortSelect) {

    sortSelect.addEventListener(

        "change",

        sortTasks

    );

}