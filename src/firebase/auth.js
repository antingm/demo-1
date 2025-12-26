// Firebase Authentication 服務
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    signOut as firebaseSignOut,
    onAuthStateChanged,
    updateProfile
} from "firebase/auth";
import { auth } from "./config";

// Google 登入提供者
const googleProvider = new GoogleAuthProvider();

/**
 * 使用 Email/Password 註冊新帳號
 * @param {string} email - 電子郵件
 * @param {string} password - 密碼
 * @param {string} displayName - 顯示名稱（選填）
 * @returns {Promise<UserCredential>}
 */
export const signUpWithEmail = async (email, password, displayName = null) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    // 如果有提供顯示名稱，更新使用者資料
    if (displayName) {
        await updateProfile(userCredential.user, { displayName });
    }

    return userCredential;
};

/**
 * 使用 Email/Password 登入
 * @param {string} email - 電子郵件
 * @param {string} password - 密碼
 * @returns {Promise<UserCredential>}
 */
export const signInWithEmail = async (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
};

/**
 * 使用 Google 帳號登入
 * @returns {Promise<UserCredential>}
 */
export const signInWithGoogle = async () => {
    return signInWithPopup(auth, googleProvider);
};

/**
 * 登出
 * @returns {Promise<void>}
 */
export const signOut = async () => {
    return firebaseSignOut(auth);
};

/**
 * 監聽登入狀態變化
 * @param {function} callback - 狀態變化時的回呼函數
 * @returns {function} 取消訂閱函數
 */
export const onAuthStateChange = (callback) => {
    return onAuthStateChanged(auth, callback);
};

/**
 * 取得目前登入的使用者
 * @returns {User|null}
 */
export const getCurrentUser = () => {
    return auth.currentUser;
};
