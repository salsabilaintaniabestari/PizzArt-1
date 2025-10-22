import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  User
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

export interface UserData {
  uid: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  address?: string;
  phone?: string;
  createdAt: Date;
}

export const registerUser = async (email: string, password: string, name: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  const userData: UserData = {
    uid: user.uid,
    email: user.email!,
    name,
    role: 'user',
    createdAt: new Date()
  };

  await setDoc(doc(db, 'users', user.uid), userData);
  return userData;
};

export const loginUser = async (email: string, password: string) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
  return userDoc.data() as UserData;
};

export const logoutUser = async () => {
  await signOut(auth);
};

export const getCurrentUserData = async (user: User): Promise<UserData | null> => {
  if (!user) return null;
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  return userDoc.exists() ? (userDoc.data() as UserData) : null;
};
