import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";

// Public Firebase configuration loaded from environment variables
const firebaseConfig = {
  apiKey:
    (typeof import.meta !== "undefined" && import.meta.env?.PUBLIC_FIREBASE_API_KEY) ||
    (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_FIREBASE_API_KEY) ||
    "",
  authDomain:
    (typeof import.meta !== "undefined" && import.meta.env?.PUBLIC_FIREBASE_AUTH_DOMAIN) ||
    (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN) ||
    "",
  projectId:
    (typeof import.meta !== "undefined" && import.meta.env?.PUBLIC_FIREBASE_PROJECT_ID) ||
    (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_FIREBASE_PROJECT_ID) ||
    "",
  storageBucket:
    (typeof import.meta !== "undefined" && import.meta.env?.PUBLIC_FIREBASE_STORAGE_BUCKET) ||
    (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET) ||
    "",
  messagingSenderId:
    (typeof import.meta !== "undefined" && import.meta.env?.PUBLIC_FIREBASE_MESSAGING_SENDER_ID) ||
    (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID) ||
    "",
  appId:
    (typeof import.meta !== "undefined" && import.meta.env?.PUBLIC_FIREBASE_APP_ID) ||
    (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_FIREBASE_APP_ID) ||
    "",
};

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}

export function getFirebaseAuth(): Auth | null {
  if (typeof window === "undefined") return null;

  if (!authInstance) {
    if (!firebaseConfig.apiKey) {
      console.warn(
        "[BAZZARO Auth] Firebase API key not found. Using local simulation mode."
      );
      return null;
    }
    appInstance = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    authInstance = getAuth(appInstance);
  }
  return authInstance;
}
