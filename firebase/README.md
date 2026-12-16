# Firebase 연결 준비 안내

## 1. Firebase 프로젝트 만들기

1. Firebase 콘솔에서 새 프로젝트를 만듭니다.
2. 웹 앱을 등록합니다.
3. Authentication에서 이메일/비밀번호 로그인을 활성화합니다.
4. Realtime Database를 생성합니다.
5. 프로젝트 설정의 웹 앱 SDK 설정을 확인합니다.

## 2. 설정값 입력

`firebase-config.js`의 예시 문구를 Firebase 콘솔의 실제 설정값으로 교체합니다.

`databaseURL`은 다음 형태를 사용합니다.

```text
https://PROJECT_ID-default-rtdb.firebaseio.com
```

## 3. 파일 적용

- `firebase-config.js`: 웹 앱 연결 정보
- `firebase-init.js`: Firebase App·Authentication·Realtime Database 초기화
- `database.rules.json`: 읽기·쓰기 권한 규칙
- `database.indexes.json`: 검색 성능을 위한 인덱스

`index.html` 또는 각 화면의 JavaScript에서 다음처럼 사용할 수 있습니다.

```javascript
import { database, auth, firebaseReady } from '../firebase/firebase-init.js';

if (!firebaseReady) {
  throw new Error('Firebase 설정을 먼저 입력해 주세요.');
}
```

루트 `index.html`에서 불러올 때는 경로를 `./firebase/firebase-init.js`로 사용합니다.

## 4. 콘솔에 보안 규칙 적용

Firebase 콘솔 > Realtime Database > 규칙 메뉴에서 `database.rules.json` 내용을 붙여넣고 게시합니다.

관리자 계정은 회원 데이터의 `role` 값을 `admin`으로 변경해야 합니다. 화면에서 관리자 버튼을 숨기는 것만으로는 보안이 되지 않으며, 실제 권한은 반드시 Firebase 규칙이 검사합니다.

## 5. 배포 전 확인

- Vercel 배포 도메인을 Firebase Authentication 승인 도메인에 추가
- `databaseURL`과 `projectId` 오탈자 확인
- 일반 회원이 다른 회원의 예약을 읽을 수 없는지 확인
- 관리자가 상품·예약·문의 데이터를 관리할 수 있는지 확인
- 실제 서비스에서는 결제 처리를 별도 서버 또는 안전한 결제 모듈로 구현

