# 02. Database Design


## 1. Database Overview

Database는 Plan, Execution, Review 데이터를 저장한다.

Plan을 중심으로 실행과 회고 데이터를 연결한다.


---

## 2. ERD


Plan

- id (PK)
- title
- description
- planned_date
- planned_time
- category
- created_at


        1:N


Execution

- id (PK)
- plan_id (FK)
- executed_time
- status
- memo
- created_at



        1:1


Review

- id (PK)
- plan_id (FK)
- achievement_rate
- reflection
- improvement
- created_at


---

## 3. Table Design


## plans


| Column | Type | Description |
|-|-|-|
| id | INTEGER | Primary Key |
| title | TEXT | 계획 제목 |
| description | TEXT | 계획 내용 |
| planned_date | TEXT | 계획 날짜 |
| planned_time | INTEGER | 예상 시간 |
| category | TEXT | 분류 |
| created_at | DATETIME | 생성 시간 |



## executions


| Column | Type | Description |
|-|-|-|
| id | INTEGER | Primary Key |
| plan_id | INTEGER | Plan Foreign Key |
| executed_time | INTEGER | 실제 수행 시간 |
| status | TEXT | 완료 상태 |
| memo | TEXT | 실행 기록 |
| created_at | DATETIME | 생성 시간 |



## reviews


| Column | Type | Description |
|-|-|-|
| id | INTEGER | Primary Key |
| plan_id | INTEGER | Plan Foreign Key |
| achievement_rate | INTEGER | 달성률 |
| reflection | TEXT | 회고 |
| improvement | TEXT | 개선점 |
| created_at | DATETIME | 생성 시간 |


---

## 4. Relationship Rules


Plan 삭제 시 연결된 Execution과 Review도 함께 관리한다.

Execution은 여러 개 생성 가능하다.

Review는 하나의 Plan에 하나만 작성 가능하다.