import { test, mock } from "node:test";
import assert from "node:assert/strict";

// 가상 테스트 데이터
const plans = [
    { id: 6, user_id: 3, title: "User A Plan" },
    { id: 7, user_id: 4, title: "User B Plan" }
];

// 데이터 변경 여부 확인
let writeCount = 0;

const unexpectedWrite = async () => {
    writeCount++;
    throw new Error("Unexpected database modification");
};

// 실제 DB 대신 가상 모델 사용
mock.module("./backend-test/models/planModel.js", {
    exports: {
        getPlanById: async (id, userId) =>
            plans.find(
                p => p.id === Number(id)
                    && p.user_id === userId
            ),

        getPlans: async () => [],
        createPlan: unexpectedWrite,
        updatePlan: unexpectedWrite,
        deletePlan: unexpectedWrite,
        createPlanHistory: unexpectedWrite
    }
});

mock.module("./backend-test/models/taskModel.js", {
    exports: {
        getTaskById: async () => null,
        getTasksByPlanId: async () => [],
        deleteTask: unexpectedWrite
    }
});

mock.module("./backend-test/models/executionModel.js", {
    exports: {
        getExecutionById: async () => null,
        getExecutionsByTaskId: async () => [],
        deleteExecution: unexpectedWrite
    }
});

mock.module("./backend-test/models/reflectionModel.js", {
    exports: {
        getReflectionById: async () => null,
        getReflectionsByPlanId: async () => [],
        deleteReflection: unexpectedWrite
    }
});

// 실제 컨트롤러 불러오기
const {
    getPlanById,
    updatePlan,
    deletePlan
} = await import(
    "./backend-test/controllers/planController.js"
);

const cases = [
    ["A -> B READ", 3, 7, getPlanById],
    ["A -> B UPDATE", 3, 7, updatePlan],
    ["A -> B DELETE", 3, 7, deletePlan],
    ["B -> A READ", 4, 6, getPlanById],
    ["B -> A UPDATE", 4, 6, updatePlan],
    ["B -> A DELETE", 4, 6, deletePlan]
];

for (const [name, userId, planId, handler] of cases) {

    test(name, async (t) => {

        writeCount = 0;

        t.mock.method(console, "error", () => {});

        const req = {
            session: { userId },
            params: { id: String(planId) },
            body: { title: "Test Update" }
        };

        const res = {
            statusCode: null,
            responseBody: null,

            status(code) {
                this.statusCode = code;
                return this;
            },

            json(data) {
                this.responseBody = data;
                return this;
            }
        };

        await handler(req, res);

        console.log(
            name,
            "| Status:", res.statusCode,
            "| Response:", JSON.stringify(res.responseBody),
            "| Writes:", writeCount
        );

        assert.equal(res.statusCode, 404);
        assert.equal(res.responseBody.success, false);
        assert.equal(
            res.responseBody.message,
            "Plan not found."
        );

        assert.equal(writeCount, 0);

    });

}