// Firebase Storage 服務
import {
    ref,
    uploadBytes,
    uploadBytesResumable,
    getDownloadURL,
    deleteObject,
    listAll
} from "firebase/storage";
import { storage } from "./config";

/**
 * 上傳檔案到 Firebase Storage
 * @param {File} file - 要上傳的檔案
 * @param {string} path - 儲存路徑
 * @returns {Promise<string>} 檔案下載 URL
 */
export const uploadFile = async (file, path) => {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    return getDownloadURL(snapshot.ref);
};

/**
 * 上傳檔案（附進度回報）
 * @param {File} file - 要上傳的檔案
 * @param {string} path - 儲存路徑
 * @param {function} onProgress - 進度回報函數 (progress: 0-100)
 * @returns {Promise<string>} 檔案下載 URL
 */
export const uploadFileWithProgress = (file, path, onProgress) => {
    return new Promise((resolve, reject) => {
        const storageRef = ref(storage, path);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on(
            "state_changed",
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                if (onProgress) onProgress(progress);
            },
            (error) => reject(error),
            async () => {
                const url = await getDownloadURL(uploadTask.snapshot.ref);
                resolve(url);
            }
        );
    });
};

/**
 * 取得檔案下載 URL
 * @param {string} path - 檔案路徑
 * @returns {Promise<string>}
 */
export const getFileUrl = async (path) => {
    const storageRef = ref(storage, path);
    return getDownloadURL(storageRef);
};

/**
 * 刪除檔案
 * @param {string} path - 檔案路徑
 * @returns {Promise<void>}
 */
export const deleteFile = async (path) => {
    const storageRef = ref(storage, path);
    return deleteObject(storageRef);
};

/**
 * 上傳使用者頭像
 * @param {string} userId - 使用者 ID
 * @param {File} file - 圖片檔案
 * @returns {Promise<string>} 頭像 URL
 */
export const uploadUserAvatar = async (userId, file) => {
    const path = `avatars/${userId}/${file.name}`;
    return uploadFile(file, path);
};

/**
 * 列出目錄下所有檔案
 * @param {string} path - 目錄路徑
 * @returns {Promise<array>} 檔案列表
 */
export const listFiles = async (path) => {
    const listRef = ref(storage, path);
    const result = await listAll(listRef);

    const files = await Promise.all(
        result.items.map(async (item) => ({
            name: item.name,
            path: item.fullPath,
            url: await getDownloadURL(item)
        }))
    );

    return files;
};
