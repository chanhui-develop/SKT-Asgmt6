# ASGMT7 Phase 5 - Authorization Middleware 완료 및 Phase 6 인수인계

## 1. 현재 진행 상황

프로젝트

SKT-Asgmt6

목표

로그인한 사용자만 자신의 Plan, Task, Execution, Reflection 데이터에 접근할 수 있도록 Authentication 및 Ownership 기반 Authorization 구현

현재 완료 단계

- Phase 0 : Assignment 6 CRUD 기능 구현 ✅
- Phase 1 : Authentication / Session / User ✅
- Phase 2 : Plan Ownership ✅
- Phase 3 : Task Ownership ✅
- Phase 4 : Execution Ownership ✅
- Phase 5 : Reflection Ownership ✅
- Phase 6 : Authorization Middleware ✅

---

# 현재 인증 구조

```text
Client
    │
    ▼
Session Login
    │
    ▼
authMiddleware
(Authentication)
    │
    ▼
Controller
    │
    ▼
Service
    │
Ownership Validation
    │
    ▼
Model
    │
    ▼
SQLite
```

현재 모든 CRUD API는 로그인(Session)과 Ownership 검증이 적용된 상태이다.

---

# 완료된 구현

## Authentication

구현 완료

- Login
- Logout
- Session
- User 조회
- Session 저장
- Session 기반 인증

---

## Ownership

구현 완료

- Plan Ownership
- Task Ownership
- Execution Ownership
- Reflection Ownership

모든 데이터는 로그인한 사용자 소유 데이터만 접근 가능하다.

---

## Authorization Middleware

적용 완료

```text
backend/middlewares/authMiddleware.js
```

현재 방식

```text
Request

↓

authMiddleware

↓

Controller

↓

Service

↓

Ownership Check

↓

Model
```

모든 API Route에 Authentication이 적용되어 있다.

---

# 현재 완료된 Phase

```
Phase 1
Authentication
Session
User
```

✅ 완료

---

```
Phase 2
Plan Ownership
```

✅ 완료

---

```
Phase 3
Task Ownership
```

✅ 완료

---

```
Phase 4
Execution Ownership
```

✅ 완료

---

```
Phase 5
Reflection Ownership
```

✅ 완료

---

```
Phase 6
Authorization Middleware
```

✅ 완료

---

# 다음 진행 Phase

## Phase 6

```
Frontend Login
```

(프로젝트 전체 Phase 기준으로는 다음 작업)

---

# Phase 6 목표

현재 로그인 기능은 API만 존재한다.

다음 단계에서는 프론트엔드에서 로그인 기능을 구현한다.

구현 예정

- Login 페이지
- Login Form
- 로그인 요청(fetch)
- Session 유지
- 로그인 실패 처리
- Logout 버튼
- 로그인 여부에 따른 화면 전환

---

# 예상 구현 파일

Frontend 기준

```text
frontend/

src/

components/
    LoginForm

pages/
    LoginPage

services/
    auth.js

App.jsx

main.jsx
```

(프로젝트 구조에 맞게 변경 가능)

---

# 구현 흐름

```text
사용자

↓

Login Page

↓

POST /api/auth/login

↓

Express

↓

Session 생성

↓

Cookie 저장

↓

Frontend 이동
```

---

# 구현 체크리스트

□ Login 화면 생성

□ 아이디 입력

□ 비밀번호 입력

□ 로그인 버튼

□ 로그인 실패 메시지

□ 로그인 성공 시 Dashboard 이동

□ Session 유지 확인

□ 새로고침 후 로그인 유지 확인

□ Logout 구현

---

# 현재 백엔드 상태

현재 백엔드는 프론트엔드 구현이 가능한 상태이다.

이미 구현 완료

- Login API
- Logout API
- Session API
- Authentication
- Authorization
- Ownership

따라서 다음 작업은 백엔드 수정 없이 프론트엔드에서 인증 기능을 연결하는 것이다.

---

# 이후 개발 순서

앞으로의 Phase는 아래 순서를 유지한다.

```
Phase 1
Authentication
Session
User
```

↓

```
Phase 2
Plan Ownership
```

↓

```
Phase 3
Task Ownership
```

↓

```
Phase 4
Execution Ownership
```

↓

```
Phase 5
Reflection Ownership
```

↓

```
Phase 6
Frontend Login
```

↓

```
Phase 7
Frontend Session
```

↓

```
Phase 8
Ownership UI
```

↓

```
Phase 9
Testing
```

이 순서는 프로젝트 완료 시까지 변경하지 않는다.