# PDS Dashboard
Personal Development System Dashboard

## 1. Project Overview

PDS Dashboard는 개인의 계획(Plan), 작업(Task), 실행 기록(Execution), 회고(Reflection)을 관리하는 웹 기반 생산성 관리 시스템입니다.

사용자는 목표를 계획하고 세부 작업으로 분리하며, 실제 수행 시간을 기록하고 결과를 분석하여 다음 계획에 반영할 수 있습니다.


---

# 2. Main Features

## Plan

- 계획 생성 / 조회 / 수정 / 삭제
- 계획 정보 관리
    - 제목
    - 설명
    - 날짜
    - 예상 시간
    - 카테고리
    - 우선순위
- Task와 연결


## Task

- 계획별 작업 관리
- Task 생성 / 조회 / 수정 / 삭제
- 상태 관리

지원 상태:

- TODO
- IN_PROGRESS
- DONE


추가 기능:

- 검색
- 상태 필터
- 우선순위 정렬


## Execution

실제 작업 수행 기록 관리

기록 정보:

- 연결 Task
- 시작 시간
- 종료 시간
- 실제 소요 시간
- 막힘 사유
- 메모


## Reflection

계획 단위 회고 관리

지원 기능:

- 달성률 기록
- 회고 작성
- 개선점 작성

자동 집계:

- 전체 Task 수
- 완료 Task 수
- 지연 Task 수
- 막힘 Task 수
- 예상 시간
- 실제 시간
- 시간 차이


## Export

현재 데이터를 JSON 형태로 내보내기 지원


---

# 3. Project Structure
SKT-Asgmt6

├── backend
│
│   ├── controllers
│   ├── services
│   ├── models
│   ├── routes
│   ├── database
│   └── app.js
│
├── frontend
│
│   ├── index.html
│   ├── css
│   │   └── style.css
│   │
│   └── js
│       ├── app.js
│       ├── api.js
│       ├── plan.js
│       ├── task.js
│       ├── execution.js
│       ├── reflection.js
│       └── export.js
│
└── README.md


---

# 4. Tech Stack

## Frontend

- HTML
- CSS
- JavaScript ES Module
- Fetch API


## Backend

- Node.js
- Express.js


## Database

- SQLite


---

# 5. Database Relationship
Plan
|
|
+---- Task
|
|
+---- Execution

Plan
|
|
+---- Reflection


관계:

- 하나의 Plan은 여러 Task를 가질 수 있음
- 하나의 Task는 여러 Execution 기록을 가질 수 있음
- 하나의 Plan은 하나의 Reflection을 가질 수 있음


---

# 6. HOW TO RUN 

* URL 링크는 UI 확인용입니다.

## 프로젝트 다운로드

아래 방법 중 하나로 프로젝트를 내려받을 수 있습니다.

### 방법 1. Git Clone

```bash
git clone [Repository URL]

방법 2. ZIP 다운로드
GitHub Repository → Code → Download ZIP 선택 후 압축 해제합니다.

## 1. Backend 실행

터미널을 열고 backend 폴더로 이동합니다.

```bash
cd backend
```

필요한 패키지를 설치합니다.

```bash
npm install
```

Backend 서버를 실행합니다.

```bash
npm start
```

정상 실행 시 Backend API 서버가 실행됩니다.

Backend API 주소:

```
http://localhost:3000/api
```

---

## 2. Frontend 실행

프로젝트 Root 폴더로 이동합니다.

```bash
cd SKT-Asgmt6
```

Frontend는 정적 파일로 구성되어 있으며, Root 폴더에서 실행합니다.

```bash
npx serve .
```

실행 후 출력되는 Local 주소로 접속합니다.

예:

```
http://localhost:50042
```

---

## 실행 순서 요약

### Terminal 1 (Backend)

```bash
cd backend
npm install
npm start
```

### Terminal 2 (Frontend)

```bash
cd SKT-Asgmt6
npx serve .
```

이후 출력되는 Frontend Local 주소로 접속합니다.

※ Backend 서버가 먼저 실행되어 있어야 Frontend에서 정상적으로 데이터를 불러올 수 있습니다.
# 7. API Overview


## Plan
GET    /api/plans
POST   /api/plans
PUT    /api/plans/:id
DELETE /api/plans/:id

## Task
GET    /api/tasks
POST   /api/tasks
PUT    /api/tasks/:id
DELETE /api/tasks/:id

## execution
GET    /api/executions
POST   /api/executions
PUT    /api/executions/:id
DELETE /api/executions/:id

## Reflection
GET    /api/reflections
POST   /api/reflections
PUT    /api/reflections/:id
DELETE /api/reflections/:id



---

# 8. Test Scenario

검증 완료 항목:

- Plan 생성
- Task 생성 및 Plan 연결
- Execution 생성 및 Task 연결
- Reflection 생성 및 Plan 연결
- Reflection Summary 계산
- Task 검색 / 필터 / 정렬
- JSON Export

---

# 9. Notes

현재 프로젝트는 개인 생산성 관리 시스템(PDS)의 기본 기능 구현을 목표로 합니다.

추후 개선 방향:

- 사용자 인증
- 다중 사용자 지원
- Dashboard 시각화
- Calendar 연동
- AI 기반 일정 추천
- 생산성 분석 기능


---

# 10. Author

SKT-ALEPH Assignment 6
