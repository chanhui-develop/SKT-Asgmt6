import {
    getPlans,
    renderPlans,
    initPlanEvents
} from "./plan.js";

import {
    getTasks,
    renderTasks,
    initTaskEvents,
    loadTaskPlans
} from "./task.js";

import {
    getReflections,
    renderReflection,
    initReflection
} from "./reflection.js";

import {
    getExecutions,
    renderExecutions,
    renderExecutionTaskSelect,
    initExecutionEvents
} from "./execution.js";

import {
    exportData
} from "./export.js";

async function init() {


    try {


        console.log(
            "🚀 PDS Frontend Started"
        );


        await loadPlans();

        await loadTaskPlans();

        await loadTasks();

        await loadExecutions();

        await loadReflection();

        initPlanEvents();

        initTaskEvents();

        initExecutionEvents();

        await initReflection();

        initExport();

    } catch(error) {


        console.error(
            "Frontend Initialize Error:",
            error
        );

    }

}

function initExport(){

    const button =
        document.querySelector(
            "#export-btn"
        );


    if(button){

        button.addEventListener(
            "click",
            exportData
        );

    }

}

async function loadPlans() {

    const plans =
        await getPlans();


    renderPlans(
        plans
    );

}

async function loadTasks() {


    const tasks =
        await getTasks();


    renderTasks(
        tasks
    );

    renderExecutionTaskSelect(
        tasks
    );
}

async function loadExecutions() {

    const executions =
        await getExecutions();

    renderExecutions(
        executions
    );

}

async function loadReflection(){

    const reflections =
        await getReflections();


    renderReflection(
        reflections
    );

}



document.addEventListener(
    "DOMContentLoaded",
    init
);