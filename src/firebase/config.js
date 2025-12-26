// Firebase 核心設定
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase 專案設定
const firebaseConfig = {
  apiKey: "AIzaSyBr8s9CaliJe3hzIH7R0OF3ohXfFKOPjEQ",
  authDomain: "clean-mast-man.firebaseapp.com",
  projectId: "clean-mast-man",
  storageBucket: "clean-mast-man.firebasestorage.app",
  messagingSenderId: "393087346912",
  appId: "1:393087346912:web:1a5c133f28efe18a020885",
  measurementId: "G-XMNLF8EL65"
};

// 初始化 Firebase
const app = initializeApp(firebaseConfig);

// 匯出 Firebase 服務實例
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
