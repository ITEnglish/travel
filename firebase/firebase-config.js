// Firebase 웹 앱 설정 파일
// Firebase Web API 키는 관리자 비밀번호나 서비스 계정 비밀키가 아닙니다.
// 서비스 계정 키(JSON)는 절대 이 파일에 넣지 마세요.

export const firebaseConfig = {
  apiKey: 'AIzaSyBd7BEXhJungHE96AJVZnh6C_j8ECRqcKQ',
  authDomain: 'travel-23910.firebaseapp.com',
  projectId: 'travel-23910',
  storageBucket: 'travel-23910.firebasestorage.app',
  messagingSenderId: '185615049977',
  appId: '1:185615049977:web:1530ce4ab36e3c0801ee28',
  databaseURL: 'https://travel-23910-default-rtdb.asia-southeast1.firebasedatabase.app/'
};

export function isFirebaseConfigReady() {
  return Object.values(firebaseConfig).every(Boolean);
}

