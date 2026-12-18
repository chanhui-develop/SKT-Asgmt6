# 09. Requirements Traceability Matrix (RTM)

## 목적

본 문서는 ALEPH Assignment 6의 모든 요구사항(T06-Cxx)을 프로젝트 구현 요소와 연결하기 위한 추적 문서이다.

모든 기능은 본 문서를 기준으로 개발 및 검증한다.

---

# Card 1. 계획 등록과 수정 이력 보존

| Requirement | Description | Implementation |
|-------------|-------------|----------------|
| T06-C04 | 계획 기간 저장 | plans.period_start, plans.period_end |
| T06-C05 | 우선순위 저장 | plans.priority |
| T06-C06 | 성공 기준 저장 | plans.success_criteria |
| T06-C07 | 예상 시간 저장 | plans.estimated_minutes |
| T06-C08 | 수정 이력 보존 | plan_history table + GET /plans/:id/history |

---

# Card 2. Task CRUD

| Requirement | Description | Implementation |
|-------------|-------------|----------------|
| T06-C09 | Task 생성 | POST /plans/:id/tasks |
| T06-C10 | Task 수정 | PUT /tasks/:id |
| T06-C11 | 완료 처리 | PATCH /tasks/:id/status |
| T06-C12 | 완료 취소 | PATCH /tasks/:id/status |
| T06-C13 | Task 삭제 | Soft Delete (deleted_at) |
| T06-C14 | 마감일 저장 | tasks.deadline |
| T06-C15 | 우선순위 저장 | tasks.priority |
| T06-C16 | 태그 저장 | tasks.tag |
| T06-C17 | 예상 시간 저장 | tasks.estimated_minutes |
| T06-C18 | 검색 | GET /tasks?search= |
| T06-C19 | 필터 | GET /tasks?priority=&status=&tag= |
| T06-C20 | 정렬 | GET /tasks?sort= |

---

# Card 3. Execution

| Requirement | Description | Implementation |
|-------------|-------------|----------------|
| T06-C21 | 중복 완료 방지 | Idempotency Key + UNIQUE Constraint |
| T06-C22 | 완료 집계 1회 증가 | Review Service |
| T06-C23 | 시작 시각 저장 | executions.start_time |
| T06-C24 | 종료 시각 저장 | executions.end_time |
| T06-C25 | 실제 시간 저장 | executions.actual_minutes |
| T06-C26 | 막힘 사유 저장 | executions.block_reason |
| T06-C27 | 계획값 유지 | Execution Table 분리 |

---

# Card 4. Review

| Requirement | Description | Implementation |
|-------------|-------------|----------------|
| T06-C28 | 계획 수 집계 | Review Service |
| T06-C29 | 완료 수 집계 | Review Service |
| T06-C30 | 지연 수 집계 | Review Service |
| T06-C31 | 막힘 수 집계 | Review Service |
| T06-C32 | 예상/실제 시간 비교 | Review Service |
| T06-C33 | 개선점 저장 | reflections.improvement |
| T06-C83 | 근거 기록 이동 | GET /plans/:id/review/details |

---

# Card 5. Persistence

| Requirement | Description | Implementation |
|-------------|-------------|----------------|
| T06-C01 | 로그인 없이 접근 | Public Deployment |
| T06-C34 | DB 영속화 | SQLite |
| T06-C35 | 새로고침 후 유지 | SQLite 조회 |
| T06-C36 | Export | GET /export |
| T06-C57 | XSS 방지 | Input Escape |
| T06-C58 | Secret 노출 방지 | .env + Git Ignore |
| T06-C59 | 확인 방법 작성 | README |
| T06-C60 | AI 활용 내용 작성 | README |
| T06-C78 | 실제 Plan 입력 | Seed 대신 실제 입력 |
| T06-C79 | 실제 Task 5개 이상 | UI 입력 |
| T06-C80 | Execution 3개 이상 | UI 입력 |
| T06-C81 | Review 집계 확인 | Dashboard |
| T06-C82 | 로그인 없음 안내 | Home Banner |

---

# 구현 순서

1. Backend Architecture
2. SQLite Database
3. Plan API
4. Task API
5. Execution API
6. Review Service
7. Export API
8. Frontend UI
9. Integration Test
10. Deployment

---

# 검증 원칙

모든 기능은 아래 순서를 따른다.

Requirement

↓

Database

↓

API

↓

Frontend

↓

Test

↓

Complete

모든 구현은 RTM 기준으로 검증한다.