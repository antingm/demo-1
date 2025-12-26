// Authentication Context - 全域認證狀態管理
import { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChange, signOut as firebaseSignOut } from '../firebase/auth';
import { createUserProfile, getUserProfile } from '../firebase/firestore';

const AuthContext = createContext(null);

/**
 * 使用認證 Context 的 Hook
 */
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

/**
 * 認證狀態提供者元件
 */
export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 監聽認證狀態變化
        const unsubscribe = onAuthStateChange(async (user) => {
            setCurrentUser(user);

            if (user) {
                // 使用者登入後，取得或建立使用者資料
                let profile = await getUserProfile(user.uid);

                if (!profile) {
                    // 首次登入，建立使用者資料
                    const newProfile = {
                        email: user.email,
                        displayName: user.displayName || '',
                        photoURL: user.photoURL || '',
                        provider: user.providerData[0]?.providerId || 'email'
                    };
                    await createUserProfile(user.uid, newProfile);
                    profile = { id: user.uid, ...newProfile };
                }

                setUserProfile(profile);
            } else {
                setUserProfile(null);
            }

            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    /**
     * 登出
     */
    const signOut = async () => {
        await firebaseSignOut();
        setCurrentUser(null);
        setUserProfile(null);
    };

    const value = {
        currentUser,
        userProfile,
        loading,
        signOut,
        isAuthenticated: !!currentUser
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
