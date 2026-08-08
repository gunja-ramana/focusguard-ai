
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // ✅ ADD THIS

const firebaseConfig = {
  apiKey: "AIzaSyAJI6YKJBBtOAfatmEklaCECiOFQsKLJ0w",
  authDomain: "focusguard-ai-823fe.firebaseapp.com",
  projectId: "focusguard-ai-823fe",
  storageBucket: "focusguard-ai-823fe.firebasestorage.app",
  messagingSenderId: "515666834291",
  appId: "1:515666834291:web:8140d4895ecd2431048b06",
  measurementId: "G-14H7GPP8QV"
};

const app = initializeApp(firebaseConfig);

// ✅ EXPORT BOTH
export const auth = getAuth(app);
export const db = getFirestore(app);
