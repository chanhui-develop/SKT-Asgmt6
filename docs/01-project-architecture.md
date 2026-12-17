# 01. Project Architecture

## 1. Project Overview

### Project Name

Plan-Do-See Diary


### Purpose

Plan-Do-See Diary는 사용자의 계획(Plan), 실행(Do), 회고(See) 데이터를 연결하여
계획 대비 실제 수행 결과를 확인하고, 회고를 기반으로 다음 계획 개선 방향을 도출하는 기록 관리 서비스이다.

단순한 TODO 관리가 아닌 계획과 실행의 차이를 분석하는 것을 목표로 한다.


---

## 2. Core Concept

서비스는 아래의 데이터 흐름을 기반으로 한다.

Plan → Do → See


### Plan

사용자가 목표와 계획을 작성한다.

### Do

계획에 대한 실제 실행 결과를 기록한다.

### See

실행 결과를 분석하고 개선점을 기록한다.


---

## 3. System Architecture


User Browser

        ↓

Frontend
(HTML/CSS/JavaScript)

        ↓

REST API

        ↓

Backend Server
(Node.js Express)

        ↓

Database
(SQLite)


---

## 4. Technology Stack


Frontend
- HTML
- CSS
- JavaScript


Backend
- Node.js
- Express


Database
- SQLite


Development
- Git
- npm


---

## 5. Architecture Principles


### Data Persistence

사용자가 입력한 데이터는 서버 데이터베이스에 저장한다.

목표:
- 새로고침 이후 데이터 유지
- CRUD 지원
- 데이터 관계 유지


### Data Relationship

Plan을 기준으로 Execution과 Review 데이터를 연결한다.


Plan

1:N

Execution


Plan

1:1

Review


---

## 6. Security Considerations

현재 버전에서는 로그인 기능을 제공하지 않는다.

따라서:
- 공개되어도 문제가 없는 데이터만 저장한다.
- 사용자 입력값 검증을 수행한다.
- XSS 방지를 적용한다.
- 민감 정보 저장을 금지한다.

접근 제어는 이후 과제에서 적용한다.