// Firebase 웹 앱 설정 파일
// Firebase 콘솔 > 프로젝트 설정 > 내 앱 > SDK 설정에서 값을 복사해 입력하세요.
// Firebase Web API 키는 관리자 비밀번호나 서비스 계정 키가 아닙니다.
// 실제 비밀키(service account key)는 브라우저 파일에 절대 넣지 마세요.

export const firebaseConfig = {
  apiKey: '여기에_FIREBASE_API_KEY_입력',
  authDomain: '여기에_FIREBASE_AUTH_DOMAIN_입력',
  databaseURL: 'https://여기에_PROJECT_ID-default-rtdb.firebaseio.com',
  projectId: '여기에_FIREBASE_PROJECT_ID_입력',
  storageBucket: '여기에_FIREBASE_STORAGE_BUCKET_입력',
  messagingSenderId: '여기에_FIREBASE_MESSAGING_SENDER_ID_입력',
  appId: '여기에_FIREBASE_APP_ID_입력'
};

export function isFirebaseConfigReady() {
  return Object.values(firebaseConfig).every(
    (value) => value && !value.includes('여기에_')
  );
}

