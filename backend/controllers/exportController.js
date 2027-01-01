import {
    createExportData
} from "../services/exportService.js";


/**
 * JSON Export
 */
export async function exportJSON(req, res) {

    try {

        const userId = req.session.userId;

        const data = await createExportData(userId);

        res.set("Cache-Control", "no-store");

        return res.status(200).json({

            success: true,

            data

        });

    } catch (error) {

        console.error("Export Error:", error.message);

        return res.status(500).json({

            success: false,

            message: "Failed to export data."

        });

    }

}