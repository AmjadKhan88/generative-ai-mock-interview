/**
 * lib/firebase.js
 * Firebase app initialization with lazy singleton pattern.
 * Exports: auth, db (Firestore), googleProvider, and helper functions.
 */

import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

// Firebase project configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Lazy singleton: only initialize if no app already exists
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Core Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// ─── Auth Helpers ────────────────────────────────────────────────────────────

/** Sign in with Google popup */
export const signInWithGoogle = () => signInWithPopup(auth, googleProvider);

/** Register a new user with email and password */
export const registerWithEmail = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

/** Sign in existing user with email and password */
export const loginWithEmail = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

/** Sign out the current user */
export const logoutUser = () => signOut(auth);

// ─── Firestore Helpers ───────────────────────────────────────────────────────

/**
 * Save a completed interview to Firestore.
 * Path: users/{uid}/interviews/{auto-id}
 * @param {string} uid - Firebase user ID
 * @param {object} interviewData - Interview data to persist
 * @returns {Promise<string>} The new document ID
 */
export async function saveInterview(uid, interviewData) {
  const interviewsRef = collection(db, "users", uid, "interviews");
  const docRef = await addDoc(interviewsRef, {
    ...interviewData,
    date: serverTimestamp(),
  });
  return docRef.id;
}

/**
 * Fetch all past interviews for a user, newest first.
 * @param {string} uid - Firebase user ID
 * @returns {Promise<Array>} Array of interview objects with their IDs
 */
export async function getUserInterviews(uid) {
  const interviewsRef = collection(db, "users", uid, "interviews");
  const q = query(interviewsRef, orderBy("date", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Fetch a single interview by ID.
 * @param {string} uid - Firebase user ID
 * @param {string} interviewId - The interview document ID
 */
export async function getInterview(uid, interviewId) {
  const docRef = doc(db, "users", uid, "interviews", interviewId);
  const snap = await getDoc(docRef);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}
