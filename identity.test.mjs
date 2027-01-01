import express from "express";
import http from "node:http";
import { mock } from "node:test";
import assert from "node:assert/strict";

// 테스트 전용 자료
const plans = [
    { id: 6, user_id: 3, title: "User A Plan" },
    { id: 7, user_id: 4, title: "User B Plan" }
];

// 테스트 전용 DB 모델
mock.module("./backend-test/models/planModel.js", {
    exports: {
        getPlans: async (userId) =>
            plans.filter(plan => plan.user_id === userId),

        getPlanById: async () => null,
        createPlan: async () => {},
        updatePlan: async () => {},
        deletePlan: async () => {},
        createPlanHistory: async () => {}
    }
});

// 기존 Controller 사용
const { getPlans } = await import(
    "./backend-test/controllers/planController.js"
);

const app = express();

app.use(express.json());

// 테스트 전용 인증 상태
app.use((req, res, next) => {
    req.session = { userId: 3 };
    next();
});

app.get("/test/plans", getPlans);

// 외부에 노출되지 않는 임시 테스트 서버
const server = app.listen(0, "127.0.0.1", async () => {

    const port = server.address().port;

    const cases = [
        {
            name: "QUERY TEST",
            path: "/test/plans?user_id=4",
            headers: {},
            body: ""
        },
        {
            name: "HEADER TEST",
            path: "/test/plans",
            headers: { "X-User-Id": "4" },
            body: ""
        },
        {
            name: "BODY TEST",
            path: "/test/plans",
            headers: {},
            body: JSON.stringify({ user_id: 4 })
        }
    ];

    try {
        for (const item of cases) {

            await new Promise((resolve, reject) => {

                const request = http.request({
                    hostname: "127.0.0.1",
                    port,
                    path: item.path,
                    method: "GET",
                    headers: {
                        ...item.headers,
                        "Content-Type": "application/json",
                        "Content-Length":
                            Buffer.byteLength(item.body)
                    }
                }, response => {

                    let raw = "";

                    response.on("data", chunk => raw += chunk);

                    response.on("end", () => {

                        try {
                            const result = JSON.parse(raw);

                            console.log("\n===== " + item.name + " =====");
                            console.log("Session User ID: 3");
                            console.log("GET", item.path);
                            console.log("Headers:", item.headers);
                            console.log("Body:", item.body || "None");
                            console.log("Status:", response.statusCode);
                            console.log("Response:", raw);

                            assert.equal(response.statusCode, 200);
                            assert.equal(result.success, true);
                            assert.deepEqual(result.data, [plans[0]]);

                            console.log("Result: PASS");

                            resolve();

                        } catch (error) {
                            reject(error);
                        }
                    });
                });

                request.on("error", reject);
                request.end(item.body);
            });
        }

        console.log("\nTOTAL: 3 PASS");

    } catch (error) {
        console.error("TEST FAILED:", error.message);
        process.exitCode = 1;
    } finally {
        server.close();
    }
});