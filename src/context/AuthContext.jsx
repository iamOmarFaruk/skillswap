import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { auth, googleProvider } from '../firebase';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  deleteUser,
  sendPasswordResetEmail,
} from 'firebase/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  };

  const loginWithGoogle = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    // Google already provides photoURL, but ensure it's set
    if (cred.user.photoURL) {
      await updateProfile(cred.user, {
        displayName: cred.user.displayName,
        photoURL: cred.user.photoURL,
      });
    }
    return cred.user;
  };

  const register = async ({ fullName, email, password, photoURL }) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    // Set displayName and photoURL
    await updateProfile(cred.user, {
      displayName: fullName,
      photoURL: photoURL || null,
    });
    // Reload user to get updated profile
    await cred.user.reload();
    return cred.user;
  };

  const logout = async () => {
    await signOut(auth);
  };

  const updateUserProfile = async ({ displayName, photoURL }) => {
    if (!auth.currentUser) throw new Error('No authenticated user');

    const sanitizedName = (displayName || '').trim();
    const sanitizedPhoto = (photoURL || '').trim();

    await updateProfile(auth.currentUser, {
      displayName: sanitizedName || null,
      photoURL: sanitizedPhoto || null,
    });

    await auth.currentUser.reload();
    setUser(auth.currentUser);
    return auth.currentUser;
  };

  const deleteAccount = async () => {
    if (!auth.currentUser) throw new Error('No authenticated user');
    await deleteUser(auth.currentUser);
    setUser(null);
  };

  const sendPasswordReset = async (email) => {
    const sanitizedEmail = (email || '').trim();
    if (!sanitizedEmail) throw new Error('auth/invalid-email');

    // Optionally provide a continue URL back to the app after reset flow
    const actionCodeSettings = {
      url: `${window.location.origin}/login`,
      handleCodeInApp: false,
    };

    await sendPasswordResetEmail(auth, sanitizedEmail, actionCodeSettings).catch((error) => {
      // Re-throw to let UI map and display friendly message
      throw error;
    });
  };

  const value = useMemo(
    () => ({ user, loading, login, loginWithGoogle, register, logout, updateUserProfile, deleteAccount, sendPasswordReset }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}


