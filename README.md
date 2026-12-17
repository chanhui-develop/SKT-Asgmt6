# Plan-Do-See Diary


## 1. Project Overview

Plan-Do-See Diary는 사용자의 계획(Plan), 실행(Do), 회고(See) 데이터를 연결하여
계획 대비 실제 수행 결과를 확인하고 다음 계획 개선 방향을 도출하는 기록 관리 서비스입니다.

단순한 TODO 관리가 아닌 계획과 실행 사이의 차이를 분석하는 것을 목표로 합니다.


---

# 2. Core Concept


서비스 데이터 흐름:


## Plan

사용자가 수행할 목표와 계획을 작성합니다.

예:
- 목표
- 예정 날짜
- 예상 시간
- 카테고리


## Do

작성한 계획을 실제 수행한 결과를 기록합니다.

예:
- 실제 수행 시간
- 완료 상태
- 실행 메모


## See

실행 결과를 회고하고 개선점을 작성합니다.

예:
- 달성률
- 잘한 점
- 개선할 점


---

# 3. Features


## Plan Management

- 계획 생성
- 계획 조회
- 계획 수정
- 계획 삭제


## Execution Management

- 계획별 실행 기록 추가
- 실행 결과 저장
- 계획과 실행 데이터 연결


## Review Management

- 계획별 회고 작성
- 달성률 기록
- 개선점 관리


## Data Persistence

- 서버 데이터베이스 저장
- 새로고침 이후 데이터 유지


---

# 4. Technology Stack


## Frontend

- HTML
- CSS
- JavaScript


## Backend

- Node.js
- Express


## Database

- SQLite


## Development

- Git
- npm


---

# 5. Project Structure

asgmt6

├── backend
│   ├── server.js
│   ├── routes
│   ├── controllers
│   └── db
│
├── frontend
│   ├── index.html
│   ├── css
│   └── js
│
├── contracts
│   └── pds-schema-v2.json
│
├── docs
│   ├── 01-project-architecture.md
│   ├── 02-database-design.md
│   ├── 03-api-design.md
│   ├── 04-ui-design.md
│   ├── 05-data-flow.md
│   ├── 06-security.md
│   ├── 07-development-order.md
│   └── 08-checklist.md
│
├── package.json
└── README.md

---

# 6. Installation


## Install dependencies

```bash
npm install
# 7. Run Development Server


Development mode:

```bash
npm run dev
```


Production mode:

```bash
npm start
```


서버가 정상적으로 실행되면 Backend API 요청을 처리할 수 있다.


---

# 8. API Overview


Base URL:

```
/api
```


## Plan API


### Create Plan

```
POST /api/plans
```


### Get Plans

```
GET /api/plans
```


### Get Plan Detail

```
GET /api/plans/:id
```


### Update Plan

```
PUT /api/plans/:id
```


### Delete Plan

```
DELETE /api/plans/:id
```



---

## Execution API


### Create Execution

```
POST /api/plans/:id/executions
```


### Get Execution Records

```
GET /api/plans/:id/executions
```



---

## Review API


### Create Review

```
POST /api/plans/:id/review
```


### Get Review

```
GET /api/plans/:id/review
```



---

# 9. Database Relationship


Plan-Do-See Diary는 Plan 데이터를 중심으로 Execution과 Review 데이터를 연결한다.


```
Plan

  |
  |
  +----------------+
  |                |
  ↓                ↓

Execution       Review
```


Relationship:


```
Plan 1:N Execution

Plan 1:1 Review
```


Plan은 사용자가 작성한 목표와 계획을 저장한다.

Execution은 계획 이후 실제 수행 결과를 저장한다.

Review는 수행 결과를 분석하고 개선 방향을 기록한다.


---

# 10. Security Notice


현재 버전에서는 로그인 및 사용자 인증 기능을 제공하지 않는다.


따라서:


- 링크를 알고 있는 사용자는 데이터에 접근할 수 있다.
- 공개되어도 문제가 없는 내용만 입력해야 한다.
- 개인정보 및 민감정보 입력을 금지한다.


적용된 보안:


## Input Validation

사용자가 입력하는 데이터의 형식과 길이를 검증한다.


## XSS Prevention

사용자 입력값을 HTML로 직접 실행하지 않고 안전하게 처리한다.


## SQL Injection Prevention

Database Query 작성 시 Parameter Query 방식을 사용한다.


## Secret Management

다음 정보를 저장하지 않는다.


```
- API Key
- Password
- 개인정보
- 민감한 인증 정보
```



---

# 11. Current Limitations


현재 버전에서는 아래 기능을 제공하지 않는다.


## Authentication

사용자 로그인 및 회원 관리 기능 없음


## Authorization

사용자별 데이터 접근 제어 기능 없음


## Privacy Protection

개별 사용자의 데이터 분리 기능 없음


해당 기능은 이후 접근 제어 기능 추가 단계에서 구현 예정이다.


---

# Future Improvements


향후 개선 방향:


- 사용자 인증 추가
- 사용자별 데이터 분리
- 권한 관리 기능 추가
- 데이터 분석 기능 추가
- 계획 대비 실행률 통계 제공
- 회고 기반 개선 추천 기능 추가