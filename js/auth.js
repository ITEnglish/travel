import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { ref, set } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js';
import { auth, database, firebaseReady } from '../firebase/firebase-init.js';

export function requireFirebase() {
  if (!firebaseReady || !auth || !database) {
    alert('Firebase 설정을 먼저 입력해 주세요.');
    return false;
  }
  return true;
}

export async function registerUser({ name, email, phone, password }) {
  if (!requireFirebase()) return false;
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await set(ref(database, `users/${credential.user.uid}`), {
    name, email, phone, role: 'user', status: 'active', createdAt: new Date().toISOString()
  });
  alert('가입 완료되었습니다.');
  window.location.href = '../index.html';
  return true;
}

export async function loginUser(email, password) {
  if (!requireFirebase()) return false;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert('로그인 되었습니다.');
    window.location.href = '../index.html';
    return true;
  } catch {
    alert('로그인 실패되었습니다.');
    return false;
  }
}

export async function logoutUser() {
  if (!requireFirebase()) return;
  await signOut(auth);
  alert('로그아웃되었습니다');
  window.location.href = '../index.html';
}

export function watchAuth(callback) {
  if (firebaseReady && auth) return onAuthStateChanged(auth, callback);
  callback(null);
}

