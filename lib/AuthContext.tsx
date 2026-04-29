'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from './firestoreUtils';

export interface UserProfile {
  email: string;
  displayName: string;
  photoURL: string;
  streakCount: number;
  lastActiveDate: string;
  gems: number;
  lastClaimedChallengeDay?: number;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signIn: () => Promise<void>;
  logOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) {
        setUserProfile(null);
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const userRef = doc(db, 'users', user.uid);
    const todayStr = new Date().toISOString().split('T')[0];

    const unsubscribe = onSnapshot(userRef, async (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as UserProfile;
        
        // Handle streak logic
        let updatedStreak = data.streakCount || 0;
        let lastActive = data.lastActiveDate || '';

        if (lastActive !== todayStr) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];

          if (lastActive === yesterdayStr) {
            updatedStreak += 1; // Consecutive day
          } else {
            updatedStreak = 1; // Reset streak
          }
          lastActive = todayStr;

          // Update strictly following rules
          try {
            await setDoc(userRef, {
              streakCount: updatedStreak,
              lastActiveDate: lastActive
            }, { merge: true });
          } catch (e) {
             handleFirestoreError(e, OperationType.UPDATE, `users/${user.uid}`);
          }
        }
        
        setUserProfile({ ...data, streakCount: updatedStreak, lastActiveDate: lastActive });
        setLoading(false);
      } else {
        // Create initial profile
        const initialProfile: UserProfile = {
          email: user.email || '',
          displayName: user.displayName || '',
          photoURL: user.photoURL || '',
          streakCount: 1,
          lastActiveDate: todayStr,
          gems: 0
        };
        try {
          await setDoc(userRef, initialProfile);
          setUserProfile(initialProfile);
        } catch (e) {
          handleFirestoreError(e, OperationType.CREATE, `users/${user.uid}`);
        }
        setLoading(false);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const signIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Sign in failed", error);
    }
  };

  const logOut = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, signIn, logOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
