# 06. Security


## 1. Authentication


현재 버전은 로그인 기능을 제공하지 않는다.

따라서 모든 데이터는 공개 접근 가능하다.


---

## 2. Input Validation


사용자 입력값 검증:

- 빈 값 검사
- 데이터 타입 검사
- 길이 제한


---

## 3. XSS Prevention


사용자가 입력한 텍스트는 HTML로 직접 삽입하지 않는다.

처리:

- textContent 사용
- HTML Escape 적용


---

## 4. Secret Management


금지:

- API Key 저장
- 비밀번호 저장
- 개인정보 저장


---

## 5. Database Security


- SQL Injection 방지
- Parameter Query 사용
- 에러 메시지 최소화