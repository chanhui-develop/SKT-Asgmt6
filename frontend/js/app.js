import {
    getPlans,
    renderPlans
} from "./plan.js";

import {
    getTasks,
    renderTasks,
    initTaskEvents
} from "./task.js";

import {
    getReflections,
    renderReflection
} from "./reflection.js";


import {
    exportData
} from "./export.js";

async function init() {


    try {


        console.log(
            "🚀 PDS Frontend Started"
        );


        await loadPlans();


        await loadTasks();
        initTaskEvents();


        await loadReflection();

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