// frontend/js/execution.js

import {
    apiGet,
    apiPost,
    apiPut,
    apiDelete
} from "./api.js";


let currentExecutions = [];

/**
 * ======================================================
 * LOAD TASK OPTIONS
 * ======================================================
 */
export async function loadExecutionTasks() {


    const response =
        await apiGet("/tasks");


    const select =
        document.querySelector(
            "#execution-task"
        );


    if (!select) {

        return;

    }


    select.innerHTML =
    `
    <option value="">
        Task 선택
    </option>
    `;


    response.data.forEach(task => {


        const option =
            document.createElement(
                "option"
            );


        option.value =
            task.id;


        option.textContent =
            task.title;


        select.appendChild(
            option
        );


    });

}

/**
 * ======================================================
 * GET EXECUTION LIST
 * ======================================================
 */
export async function getExecutions() {

    const response =
        await apiGet(
            "/executions"
        );

    if (!response.success) {

        throw new Error(
            response.message ||
            "Failed to load executions."
        );

    }

    currentExecutions =
        response.data;

    return currentExecutions;

}



/**
 * ======================================================
 * RENDER EXECUTION LIST
 * ======================================================
 */
export function renderExecutions(executions) {

    const container =
        document.querySelector(
            "#execution-list"
        );

    if (!container) {

        return;

    }

    container.innerHTML = "";


    if (
        !executions ||
        executions.length === 0
    ) {

        const empty =
            document.createElement(
                "p"
            );

        empty.textContent =
            "등록된 실행 기록이 없습니다.";

        container.appendChild(
            empty
        );

        return;

    }


    executions.forEach(execution => {

        const card =
            document.createElement(
                "div"
            );

        card.className =
            "card";

        card.dataset.id =
            execution.id;



        const title =
            document.createElement(
                "h3"
            );

        title.textContent =
            `Execution #${execution.id}`;



        const task =
            document.createElement(
                "p"
            );

        task.textContent =
            `Task : ${execution.task_title || execution.task_id}`;

        const plan =
            document.createElement(
                "p"
            );

        plan.textContent =
            `Plan : ${execution.plan_title || execution.plan_id}`;

        const started =
            document.createElement(
                "p"
            );

        started.textContent =
            `시작 : ${execution.started_at || "-"}`;



        const ended =
            document.createElement(
                "p"
            );

        ended.textContent =
            `종료 : ${execution.ended_at || "-"}`;



        const time =
            document.createElement(
                "p"
            );

        time.textContent =
            `실행 시간 : ${execution.executed_time}분`;


        const block =
            document.createElement(
                "p"
            );

        block.textContent =
            `막힘 사유 : ${execution.block_reason || "-"}`;



        const memo =
            document.createElement(
                "p"
            );

        memo.textContent =
            `메모 : ${execution.memo || "-"}`;



        const buttonGroup =
            document.createElement(
                "div"
            );

        buttonGroup.className =
            "execution-buttons";



        const editButton =
            document.createElement(
                "button"
            );

        editButton.className =
            "execution-edit";

        editButton.dataset.id =
            execution.id;

        editButton.textContent =
            "수정";



        const deleteButton =
            document.createElement(
                "button"
            );

        deleteButton.className =
            "execution-delete";

        deleteButton.dataset.id =
            execution.id;

        deleteButton.textContent =
            "삭제";



        buttonGroup.appendChild(
            editButton
        );

        buttonGroup.appendChild(
            deleteButton
        );



        card.appendChild(title);
        card.appendChild(plan);
        card.appendChild(task);
        card.appendChild(started);
        card.appendChild(ended);
        card.appendChild(time);
        card.appendChild(block);
        card.appendChild(memo);
        card.appendChild(buttonGroup);

        container.appendChild(
            card
        );

    });

}

export function renderExecutionTaskSelect(tasks){

    const select =
        document.querySelector(
            "#execution-task"
        );


    if(!select){
        return;
    }


    select.innerHTML = `
        <option value="">
            Task 선택
        </option>
    `;


    tasks.forEach(task=>{

        const option =
            document.createElement(
                "option"
            );


        option.value =
            task.id;


        option.textContent =
            task.title;


        select.appendChild(
            option
        );

    });

}
/**
 * ======================================================
 * CREATE EXECUTION
 * ======================================================
 */
async function createExecution(event) {

    event.preventDefault();

    try {

        const execution = {

            task_id: Number(
                document.querySelector(
                    "#execution-task"
                ).value
            ),

            started_at:
                document.querySelector(
                    "#execution-start"
                ).value,

            ended_at:
                document.querySelector(
                    "#execution-end"
                ).value,

            executed_time: Number(
                document.querySelector(
                    "#execution-duration"
                ).value || 0
            ),

            block_reason:
                document.querySelector(
                    "#execution-blocker"
                ).value.trim(),

            memo: "",

            idempotency_key:
                crypto.randomUUID()

        };

        await apiPost(
            "/executions",
            execution
        );


        const executions =
            await getExecutions();

        renderExecutions(
            executions
        );


        event.target.reset();

    }
    catch (error) {

        console.error(
            "Create Execution Error:",
            error
        );

        alert(
            "실행 기록 등록 실패"
        );

    }

}



/**
 * ======================================================
 * UPDATE EXECUTION
 * ======================================================
 */
async function updateExecution(id) {

    const execution =
        currentExecutions.find(
            item => item.id == id
        );

    if (!execution) {

        return;

    }


    const memo =
        prompt(
            "메모 수정",
            execution.memo
        );

    if (memo === null) {

        return;

    }


    try {

        await apiPut(

            `/executions/${id}`,

            {

                memo

            }

        );


        const executions =
            await getExecutions();

        renderExecutions(
            executions
        );

    }
    catch (error) {

        console.error(
            "Update Execution Error:",
            error
        );

        alert(
            "수정 실패"
        );

    }

}



/**
 * ======================================================
 * DELETE EXECUTION
 * ======================================================
 */
async function deleteExecution(id) {

    const ok =
        confirm(
            "실행 기록을 삭제하시겠습니까?"
        );

    if (!ok) {

        return;

    }


    try {

        await apiDelete(
            `/executions/${id}`
        );


        const executions =
            await getExecutions();

        renderExecutions(
            executions
        );

    }
    catch (error) {

        console.error(
            "Delete Execution Error:",
            error
        );

        alert(
            "삭제 실패"
        );

    }

}
/**
 * ======================================================
 * REFRESH EXECUTION LIST
 * ======================================================
 */
async function refreshExecutionList() {

    try {

        const executions =
            await getExecutions();

        renderExecutions(
            executions
        );

    }
    catch (error) {

        console.error(
            "Refresh Execution Error:",
            error
        );

    }

}



/**
 * ======================================================
 * INIT EXECUTION EVENTS
 * ======================================================
 */
export function initExecutionEvents() {

    const form =
        document.querySelector(
            "#execution-form"
        );

    if (form) {

        form.addEventListener(
            "submit",
            createExecution
        );

    }


    const container =
        document.querySelector(
            "#execution-list"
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
                    "execution-edit"
                )
            ) {

                await updateExecution(id);

                return;

            }


            if (
                event.target.classList.contains(
                    "execution-delete"
                )
            ) {

                await deleteExecution(id);

                return;

            }

        }

    );

}