import {
    createExportData
} from "../services/exportService.js";


/**
 * JSON Export
 */
export async function exportJSON(req, res) {

    try {

        const data =
            await createExportData();


        return res.status(200).json({

            success: true,

            data

        });

    }
    catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

}