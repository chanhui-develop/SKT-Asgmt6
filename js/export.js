// frontend/js/export.js


import {
    apiGet
} from "./api.js";



/**
 * Export All Data
 */
export async function exportData() {


    try {


        const response =
            await apiGet(
                "/export/json"
            );



        if (!response.success) {

            throw new Error(
                response.message ||
                "Export failed."
            );

        }



        downloadJSON(
            response.data
        );



    } catch(error) {


        console.error(
            "Export Error:",
            error
        );


        alert(
            "데이터 내보내기에 실패했습니다."
        );

    }


}





/**
 * Download JSON File
 */
function downloadJSON(
    data
) {


    const blob =
        new Blob(
            [
                JSON.stringify(
                    data,
                    null,
                    2
                )
            ],
            {
                type:
                "application/json"
            }
        );



    const url =
        URL.createObjectURL(
            blob
        );



    const link =
        document.createElement(
            "a"
        );


    link.href =
        url;


    link.download =
        "pds-export.json";



    document.body.appendChild(
        link
    );


    link.click();



    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );

}