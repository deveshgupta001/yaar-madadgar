import { initializeApp, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from "firebase/auth";
import {
  doc,
  getDoc,
  getFirestore,
  setDoc,
  type Firestore,
} from "firebase/firestore";
import type { SavedItemsState } from "../types";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.appId &&
    firebaseConfig.authDomain
);

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;

function ensureFirebase() {
  if (!isFirebaseConfigured) return null;
  if (!appInstance) {
    appInstance = initializeApp(firebaseConfig);
    authInstance = getAuth(appInstance);
    dbInstance = getFirestore(appInstance);
  }
  return { app: appInstance, auth: authInstance!, db: dbInstance! };
}

export async function signInWithGoogleOptional(): Promise<User | null> {
  const ctx = ensureFirebase();
  if (!ctx) return null;
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(ctx.auth, provider);
  return result.user;
}

export async function signOutOptional(): Promise<void> {
  const ctx = ensureFirebase();
  if (!ctx) return;
  await signOut(ctx.auth);
}

export async function loadSavedFromFirestore(
  uid: string
): Promise<SavedItemsState | null> {
  const ctx = ensureFirebase();
  if (!ctx) return null;
  const ref = doc(ctx.db, "userFavourites", uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  const data = snap.data() as Partial<SavedItemsState>;
  return {
    rooms: Array.isArray(data.rooms) ? data.rooms : [],
    hostels: Array.isArray(data.hostels) ? data.hostels : [],
    tiffin: Array.isArray(data.tiffin) ? data.tiffin : [],
    tourist: Array.isArray(data.tourist) ? data.tourist : [],
  };
}

export async function persistSavedToFirestore(
  uid: string,
  saved: SavedItemsState
): Promise<void> {
  const ctx = ensureFirebase();
  if (!ctx) return;
  const ref = doc(ctx.db, "userFavourites", uid);
  await setDoc(ref, { ...saved, updatedAt: new Date().toISOString() }, { merge: true });
}
