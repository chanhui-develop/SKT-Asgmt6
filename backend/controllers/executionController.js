import {
    createExecutionService,
    getExecutionsService,
    getExecutionByIdService,
    updateExecutionService,
    deleteExecutionService
} from "../services/executionService.js";



/**
 * CREATE EXECUTION
 */
export async function createExecution(req, res) {

    try {

        const execution = await createExecutionService(
            req.body,
            req.session.userId
        );


        return res.status(201).json({
            success: true,
            data: execution
        });


    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });

    }

}




/**
 * GET EXECUTIONS
 */
export async function getExecutions(req, res) {

    try {

        const executions = await getExecutionsService(
            req.query,
            req.session.userId
        );


        return res.json({
            success: true,
            data: executions
        });


    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });

    }

}




/**
 * GET EXECUTION BY ID
 */
export async function getExecutionById(req, res) {

    try {

        const execution = await getExecutionByIdService(
            req.params.id,
            req.session.userId
        );


        return res.json({
            success: true,
            data: execution
        });


    } catch (error) {

        return res.status(404).json({
            success: false,
            message: error.message
        });

    }

}




/**
 * UPDATE EXECUTION
 */
export async function updateExecution(req, res) {

    try {

        const changes = await updateExecutionService(
            req.params.id,
            req.body,
            req.session.userId
        );


        return res.json({
            success: true,
            changes
        });


    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });

    }

}




/**
 * DELETE EXECUTION
 */
export async function deleteExecution(req, res) {

    try {

        const changes = await deleteExecutionService(
            req.params.id,
            req.session.userId
        );


        return res.json({
            success: true,
            changes
        });


    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error.message
        });

    }

}