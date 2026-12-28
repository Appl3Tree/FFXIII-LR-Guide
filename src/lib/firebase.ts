import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  type Auth,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getFirestore,
  runTransaction,
  serverTimestamp,
  type Firestore,
} from 'firebase/firestore/lite';
import { firebaseConfig, firebaseEnabled } from './firebaseConfig';

export interface FirebaseServices {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
  googleProvider: GoogleAuthProvider;
  onAuthStateChanged: typeof onAuthStateChanged;
  signInWithEmailAndPassword: typeof signInWithEmailAndPassword;
  createUserWithEmailAndPassword: typeof createUserWithEmailAndPassword;
  sendPasswordResetEmail: typeof sendPasswordResetEmail;
  signInWithPopup: typeof signInWithPopup;
  signOut: typeof firebaseSignOut;
  doc: typeof doc;
  getDoc: typeof getDoc;
  runTransaction: typeof runTransaction;
  serverTimestamp: typeof serverTimestamp;
}

let cachedServices: FirebaseServices | null = null;

export function getFirebaseServices(): FirebaseServices | null {
  if (!firebaseEnabled) return null;
  if (cachedServices) return cachedServices;

  const app = getApps().length > 0 ? getApps()[0]! : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);
  const googleProvider = new GoogleAuthProvider();
  googleProvider.setCustomParameters({ prompt: 'select_account' });

  cachedServices = {
    app,
    auth,
    db,
    googleProvider,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    signInWithPopup,
    signOut: firebaseSignOut,
    doc,
    getDoc,
    runTransaction,
    serverTimestamp,
  };
  return cachedServices;
}
