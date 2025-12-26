// Firebase Firestore 資料庫服務
import {
    doc,
    setDoc,
    getDoc,
    updateDoc,
    deleteDoc,
    collection,
    addDoc,
    query,
    where,
    getDocs,
    orderBy,
    serverTimestamp
} from "firebase/firestore";
import { db } from "./config";

// ==================== 使用者資料操作 ====================

/**
 * 建立或更新使用者資料
 * @param {string} userId - 使用者 ID
 * @param {object} userData - 使用者資料
 */
export const createUserProfile = async (userId, userData) => {
    const userRef = doc(db, "users", userId);
    await setDoc(userRef, {
        ...userData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    }, { merge: true });
};

/**
 * 取得使用者資料
 * @param {string} userId - 使用者 ID
 * @returns {Promise<object|null>}
 */
export const getUserProfile = async (userId) => {
    const userRef = doc(db, "users", userId);
    const docSnap = await getDoc(userRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
};

/**
 * 更新使用者資料
 * @param {string} userId - 使用者 ID
 * @param {object} updates - 要更新的欄位
 */
export const updateUserProfile = async (userId, updates) => {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, {
        ...updates,
        updatedAt: serverTimestamp()
    });
};

// ==================== 預約訂單操作 ====================

/**
 * 建立新預約訂單
 * @param {object} bookingData - 預約資料
 * @returns {Promise<string>} 訂單 ID
 */
export const createBooking = async (bookingData) => {
    const bookingsRef = collection(db, "bookings");
    const docRef = await addDoc(bookingsRef, {
        ...bookingData,
        status: "pending",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
    });
    return docRef.id;
};

/**
 * 取得使用者的所有預約
 * @param {string} userId - 使用者 ID
 * @returns {Promise<array>}
 */
export const getUserBookings = async (userId) => {
    const bookingsRef = collection(db, "bookings");
    const q = query(
        bookingsRef,
        where("userId", "==", userId),
        orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

/**
 * 更新預約狀態
 * @param {string} bookingId - 預約 ID
 * @param {string} status - 新狀態
 */
export const updateBookingStatus = async (bookingId, status) => {
    const bookingRef = doc(db, "bookings", bookingId);
    await updateDoc(bookingRef, {
        status,
        updatedAt: serverTimestamp()
    });
};

/**
 * 取得預約詳情
 * @param {string} bookingId - 預約 ID
 * @returns {Promise<object|null>}
 */
export const getBooking = async (bookingId) => {
    const bookingRef = doc(db, "bookings", bookingId);
    const docSnap = await getDoc(bookingRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
};

/**
 * 刪除預約
 * @param {string} bookingId - 預約 ID
 */
export const deleteBooking = async (bookingId) => {
    const bookingRef = doc(db, "bookings", bookingId);
    await deleteDoc(bookingRef);
};
