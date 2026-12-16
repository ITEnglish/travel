# 여행예약사이트 PRD

## 1. 제품 개요

여행 상품을 쉽게 찾고 예약할 수 있는 반응형 웹사이트다. 일반 회원은 여행상품을 확인하고 예약·조회·취소를 할 수 있으며, 관리자는 상품과 예약을 한 화면에서 운영한다.

## 2. 주요 사용자

### 일반 회원

- 여행상품 검색 및 상세 확인
- 회원가입·로그인
- 예약 신청
- 내 예약 조회 및 취소 신청
- 문의 등록 및 답변 확인

### 관리자

- 관리자 전용 로그인
- 여행상품 등록·수정·비공개 처리
- 예약 승인·대기·취소·완료 관리
- 회원 및 문의 관리
- 대시보드 통계 확인

## 3. 메뉴와 화면 파일명

| 메뉴 | 화면 파일명 | 주요 내용 |
|---|---|---|
| 홈 | `index.html` | 추천 상품, 검색, 공지, 빠른 예약조회 |
| 여행상품 | `html/trips.html` | 상품 목록, 지역·날짜·가격 필터 |
| 상품 상세 | `html/trip-detail.html` | 일정, 가격, 포함사항, 잔여석, 예약 버튼 |
| 로그인 | `html/login.html` | 회원 로그인 |
| 회원가입 | `html/signup.html` | 이름, 이메일, 전화번호, 비밀번호 |
| 예약 신청 | `html/reservation.html` | 상품·여행자·인원·요청사항 입력 |
| 예약 완료 | `html/reservation-complete.html` | 예약번호, 예약 상태, 안내사항 |
| 내 예약 | `html/my-reservations.html` | 예약 목록, 상세, 취소 신청 |
| 예약 조회 | `html/reservation-search.html` | 예약번호와 전화번호로 조회 |
| 문의 | `html/inquiry.html` | 문의 등록 및 답변 확인 |
| 마이페이지 | `html/mypage.html` | 회원정보, 비밀번호 변경 |
| 관리자 로그인 | `html/admin-login.html` | 관리자 인증 |
| 관리자 대시보드 | `html/admin-dashboard.html` | 핵심 지표와 최근 활동 |
| 상품 관리 | `html/admin-trips.html` | 등록·수정·삭제·공개 상태 관리 |
| 예약 관리 | `html/admin-reservations.html` | 검색, 상태 변경, 예약 상세 |
| 회원 관리 | `html/admin-users.html` | 회원 조회 및 이용 상태 관리 |
| 문의 관리 | `html/admin-inquiries.html` | 문의 답변 및 처리 상태 관리 |

## 4. 최소 데이터 테이블 5개

Realtime Database에서는 관계형 테이블 대신 최상위 컬렉션(노드)으로 관리한다.

### `users` 회원

`uid`, `name`, `email`, `phone`, `role`, `status`, `createdAt`, `updatedAt`

### `trips` 여행상품

`tripId`, `title`, `destination`, `thumbnailUrl`, `description`, `startDate`, `endDate`, `price`, `capacity`, `remainingSeats`, `status`, `createdAt`, `updatedAt`

### `reservations` 예약

`reservationId`, `userId`, `tripId`, `reservationNo`, `customerName`, `phone`, `email`, `adultCount`, `childCount`, `totalAmount`, `status`, `memo`, `createdAt`, `updatedAt`

### `payments` 결제 기록

`paymentId`, `reservationId`, `amount`, `method`, `status`, `paidAt`, `refundedAt`, `createdAt`

### `inquiries` 문의

`inquiryId`, `userId`, `reservationId`, `title`, `content`, `answer`, `status`, `createdAt`, `answeredAt`

권장 경로 예시는 다음과 같다.

```text
/users/{uid}
/trips/{tripId}
/reservations/{reservationId}
/payments/{paymentId}
/inquiries/{inquiryId}
```

## 5. 예약 상태

`PENDING` 신청 완료 → `CONFIRMED` 예약 확정 → `COMPLETED` 여행 완료

취소가 필요한 경우 `CANCEL_REQUESTED` → `CANCELLED`로 변경한다. 관리자는 사유를 기록할 수 있어야 한다.

## 6. 회원 흐름

1. 사용자가 상품 목록에서 상품을 선택한다.
2. 로그인 회원은 바로 예약 화면으로 이동한다.
3. 비회원은 회원가입 또는 예약 조회용 기본정보 입력을 선택한다.
4. 여행자 정보와 인원을 입력한다.
5. 시스템이 잔여석과 필수 입력값을 확인한다.
6. 예약번호를 생성하고 `reservations`에 저장한다.
7. 예약 완료 화면에서 예약번호를 보여준다.
8. 회원은 마이페이지에서 조회·취소 신청을 한다.
9. 비회원은 예약번호와 전화번호로 예약을 조회한다.

## 7. 관리자 흐름

1. 관리자 로그인 화면에서 Firebase Authentication으로 인증한다.
2. `users/{uid}/role` 또는 별도 관리자 권한 정보를 확인한다.
3. 권한이 없는 사용자는 관리자 화면에 접근하지 못한다.
4. 대시보드에서 오늘 예약, 대기 예약, 매출, 문의를 확인한다.
5. 상품 관리에서 상품을 등록하고 공개 상태를 조정한다.
6. 예약 관리에서 예약을 확정·취소·완료 처리한다.
7. 상태 변경 시 잔여석과 결제 상태를 함께 점검한다.
8. 문의 관리에서 답변을 작성하고 처리 완료로 변경한다.

## 8. 관리자 대시보드 항목

- 오늘 예약 건수
- 전체 예약 건수
- 예약 대기 건수
- 예약 확정 건수
- 취소 요청 건수
- 오늘 예상 매출 및 확정 매출
- 판매 중인 여행상품 수
- 잔여석 부족 상품 목록
- 최근 예약 10건: 예약번호, 고객명, 상품명, 금액, 상태, 신청일
- 최근 문의 10건: 제목, 작성자, 상태, 작성일
- 기간별 예약 추이: 일·주·월 선택
- 인기 여행상품 순위
- 예약 상태별 비율

## 9. Firebase 준비 항목

1. Firebase 프로젝트 생성
2. 웹 앱 등록
3. Authentication에서 이메일/비밀번호 로그인 활성화
4. Realtime Database 생성 및 리전 선택
5. 데이터베이스 규칙 작성
6. 필요한 검색 필드에 `.indexOn` 설정
7. 로컬 `.env.local`에 Firebase 웹 설정 입력
8. Vercel 환경변수에 같은 공개 설정 입력
9. Firebase Authentication 승인 도메인에 Vercel 주소 등록

웹 앱 설정은 공개 클라이언트 설정이지만, 관리자 비밀키와 서비스 계정 키는 절대 브라우저 코드에 넣지 않는다.

## 10. 완료 기준

- 루트에 `index.html`이 존재한다.
- 추가 HTML은 `html/`, CSS는 `css/`, JavaScript는 `js/`에 있다.
- 회원·상품·예약·결제·문의 데이터가 Firebase Realtime Database에 저장된다.
- 일반 회원과 관리자의 권한이 Firebase 규칙으로 구분된다.
- 예약 신청·조회·취소 흐름이 정상 작동한다.
- GitHub에 소스코드가 업로드된다.
- Vercel 배포 주소에서 Firebase 연동이 정상 작동한다.

