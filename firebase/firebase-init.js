import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { firebaseConfig, isFirebaseConfigReady } from './firebase-config.js';

export const firebaseReady = isFirebaseConfigReady();
export const firebaseApp = firebaseReady ? initializeApp(firebaseConfig) : null;
export const database = firebaseApp ? getDatabase(firebaseApp) : null;
export const auth = firebaseApp ? getAuth(firebaseApp) : null;

if (!firebaseReady) {
  console.info('Firebase 설정값을 firebase/firebase-config.js에 입력하면 연결됩니다.');
}

