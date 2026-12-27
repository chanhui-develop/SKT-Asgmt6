# ASGMT7 Phase 4 - Reflection Ownership 인수인계

## 1. 현재 진행 상황

프로젝트:

SKT-Asgmt6


목표:

로그인한 사용자만 자신의 Plan, Task, Execution, Reflection 데이터에 접근 가능하도록 Ownership 기반 인증 구현


현재 완료:

- Phase 1: Plan Ownership ✅
- Phase 2: Task Ownership ✅
- Phase 3: Execution Ownership ✅
- Phase 4: Reflection Ownership ✅


---

# Phase 4 목표

Reflection 데이터에 대해 로그인 사용자 기준 접근 제어 구현


중요 변경점:

기존 예상 구조:

```
Reflection
 ↓
Execution
 ↓
Task
 ↓
Plan
 ↓
User
```


실제 DB 구조:

```
Reflection
 ↓
Plan
 ↓
User
```


따라서 Reflection Ownership은 Plan Ownership 기반으로 구현


검증 구조:

```
Reflection
 ↓
plan_id 확인
 ↓
Plan 조회
 ↓
plan.user_id 확인
 ↓
session.userId 비교
```


---

# 구현 내용


## 1. Reflection Route 인증 적용

파일:

```
backend/routes/reflectionRoutes.js
```


적용:

```javascript
authMiddleware
```


적용 API:

- POST /reflections
- GET /reflections
- GET /reflections/:id
- PUT /reflections/:id
- DELETE /reflections/:id
- GET /reflections/summary/:planId


목적:

비로그인 사용자의 Reflection API 접근 차단


---

## 2. Session User ID 사용


현재 Session 구조:

```
req.session

 └── userId
```


Controller 변경:

기존:

```javascript
req.session.user.id
```


또는 userId 미전달


변경:

```javascript
req.session.userId
```


적용:

- Reflection 생성
- 조회
- 수정
- 삭제
- Summary 조회


---

# 3. Reflection Service Ownership 검증


## Reflection 생성


기존:

```javascript
getPlanById(plan_id)
```


변경:

```javascript
getPlanById(
    plan_id,
    userId
)
```


검증:

사용자는 자신의 Plan에만 Reflection 생성 가능


---

## Reflection 조회


변경:

```javascript
getReflectionById(
    id,
    userId
)
```


검증:

Reflection

↓

Plan

↓

User


소유자가 아니면:

```
Reflection not found.
```


반환


---

## Reflection Summary 보호


대상:

```
GET /reflections/summary/:planId
```


추가 검증:

```
planId
 ↓
Plan 조회
 ↓
user_id 검증
```


목적:

다른 사용자의 Plan 통계 데이터 노출 방지


---

# 4. Reflection Model Ownership 적용


파일:

```
backend/models/reflectionModel.js
```


변경:


## getReflections


기존:

```sql
FROM reflections
JOIN plans
```


변경:

```sql
WHERE plans.user_id = ?
```


결과:

로그인 사용자의 Reflection만 조회


---

## getReflectionById


기존:

```sql
WHERE reflections.id = ?
```


변경:

```sql
JOIN plans
ON reflections.plan_id = plans.id

WHERE reflections.id = ?
AND plans.user_id = ?
```


결과:

다른 사용자의 Reflection 접근 차단


---

# 5. 발생했던 오류 및 해결


## 오류 1

메시지:

```
The requested module '../middlewares/authMiddleware.js'
does not provide an export named 'default'
```


원인:

authMiddleware.js 구조:

```javascript
export function authMiddleware()
```


named export 사용


잘못된 import:

```javascript
import authMiddleware from "../middlewares/authMiddleware.js";
```


수정:

```javascript
import { authMiddleware }
from "../middlewares/authMiddleware.js";
```


---

# Phase 4 테스트 결과


## Test 1. 비로그인 Reflection 접근


요청:

```
GET /api/reflections
```


결과:

```
401 Unauthorized
```


판정:

✅ 성공


---

## Test 2. 자신의 Plan Reflection 생성


상황:

```
User A

Plan A
 |
Reflection A
```


결과:

Reflection 생성 성공


판정:

✅ 성공


---

## Test 3. 다른 사용자의 Plan Reflection 생성


상황:

```
User A 로그인

Plan B
 |
User B
```


결과:

```
Plan not found.
```


판정:

✅ 성공


(권한 없는 데이터 존재 여부 노출 방지)


---

# 현재 완료 구조


```
User

 |

+-- Plan Ownership ✅

 |

+-- Task Ownership ✅

 |

+-- Execution Ownership ✅

 |

+-- Reflection Ownership ✅
```


---

# 다음 작업

## Phase 5 - Authorization Middleware


목표:

현재 각 Controller / Service에 분산된 Ownership 검증 로직을 정리하고

공통 Authorization Middleware 구조 설계


예상 개선 방향:

현재:

```
Controller
 |
Service
 |
Model
 |
Ownership Check
```


개선:

```
Request

 ↓

Authentication Middleware

 ↓

Authorization Middleware

 ↓

Controller

 ↓

Service
```


구현 목표:

- 인증(Authentication)
- 인가(Authorization)

역할 분리

---

# Phase 5 예상 작업


1. 현재 authMiddleware 구조 분석

2. Authorization Middleware 설계

3. Resource Ownership 검증 공통화

4. 기존 Ownership 코드와 충돌 여부 확인

5. 리팩토링 후 테스트
```

---

이제 Phase 5 방향은 **"새 기능 추가"보다 인증 구조 개선 단계**야.

현재 상태에서는 이미:

- 인증(Authentication): `authMiddleware` ✅
- 데이터별 인가(Authorization): 각 Service 내부 구현 ✅

인데, Phase 5는 이걸 분리해서 더 실제 서비스 같은 구조로 만드는 단계라고 보면 돼.

