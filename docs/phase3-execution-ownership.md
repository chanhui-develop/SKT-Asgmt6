2. ASGMT7 Phase3 인수인계 문서
docs/11-phase3-execution-ownership.md

로 저장하면 좋아.
# ASGMT7 Phase 3 - Execution Ownership 인수인계

## 1. 현재 진행 상황

프로젝트:
SKT-Asgmt6

목표:
로그인한 사용자만 자신의 Plan, Task, Execution, Reflection 데이터에 접근 가능하도록 Ownership 기반 인증 구현

현재 완료:

- Phase 1: Plan Ownership ✅
- Phase 2: Task Ownership ✅
- Phase 3: Execution Ownership ✅


---

# Phase 3 목표

Execution 데이터에 대해 로그인 사용자 기준 접근 제어 구현

검증 구조:

User
 ↓
Plan
 ↓
Task
 ↓
Execution


Execution 접근 시:

Execution
 → Task 확인
 → Task의 Plan 확인
 → Plan의 user_id 확인
 → 현재 로그인 userId와 비교


---

# 구현 내용


## 1. Execution Route 인증 적용

파일:

backend/routes/executionRoutes.js


적용:

authMiddleware 추가


목적:

비로그인 사용자의 Execution API 접근 차단


---

## 2. Session User ID 사용

기존 문제:

```javascript
req.session.user.id

현재 세션 구조와 불일치

수정:
req.session.userId

현재 Session 구조:
req.session

 └── userId

3. Execution Controller 수정
변경 전:
req.session.user.id

변경 후:
req.session.userId

적용 API:
- POST /executions
- GET /executions
- GET /executions/:id
- PUT /executions/:id
- DELETE /executions/:id
4. Execution Service Ownership 검증
Execution 생성 과정:
createExecutionService()

        |
        ↓

getTaskById(
 task_id,
 userId
)

        |
        ↓

getPlanById(
 task.plan_id,
 userId
)

        |
        ↓

Execution 생성

검증 목적:

사용자가 자신의 Task에만 Execution 생성 가능
5. 발생했던 오류 및 해결
오류 1
메시지:
Cannot read properties of undefined (reading 'id')

원인:

Controller에서:
req.session.user.id

사용

하지만 실제 Session:
req.session.userId

해결:
req.session.userId

오류 2
메시지:
Task not found.

원인:

taskModel:
getTaskById(id, userId)

두 번째 인자인 userId 전달 누락

수정:
getTaskById(
 task_id,
 userId
)

오류 3
메시지:
Plan not found.

원인:

planModel:
getPlanById(id, userId)

userId 전달 누락

수정:
getPlanById(
 plan_id,
 userId
)

Phase 3 테스트 결과
Test 1. 비로그인 접근
요청:
GET /executions

결과:
401 Unauthorized

판정:

✅ 성공
Test 2. 로그인 사용자 Execution 조회
상황:

User A

Plan 존재

Task 없음

Execution 없음

결과:
{
 "success":true,
 "data":[]
}

판정:

✅ 성공
Test 3. 자신의 Task Execution 생성
결과:

Execution 생성 성공

판정:

✅ 성공
Test 4. 다른 사용자의 Task에 Execution 생성
상황:

User A 로그인

User B Task 사용

결과:
{
 "success":false,
 "message":"Task not found."
}

판정:

✅ 성공

(권한 없는 데이터 존재 여부 노출 방지)
현재 완료 구조
User
 |
 +-- Plan Ownership ✅
 |
 +-- Task Ownership ✅
 |
 +-- Execution Ownership ✅
 |
 +-- Reflection Ownership 예정

다음 작업
Phase 4 Reflection Ownership
목표:

Reflection 데이터도 로그인 사용자 본인의 Execution에만 접근 가능하도록 구현

예상 검증 구조:
User

 ↓

Plan

 ↓

Task

 ↓

Execution

 ↓

Reflection

Reflection 접근 시:
1. Reflection 조회
2. 연결된 execution 확인
3. execution → task 확인
4. task → plan 확인
5. plan.user_id 검증