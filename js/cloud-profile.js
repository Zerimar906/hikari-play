// js/cloud-profile.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import { getFirestore, doc, getDoc, setDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDCOtNveH9gx600h43eh_qqCulXdp_5-v0",
  authDomain: "hikari-play-be5ae.firebaseapp.com",
  projectId: "hikari-play-be5ae",
  storageBucket: "hikari-play-be5ae.firebasestorage.app",
  messagingSenderId: "1052149721229",
  appId: "1:1052149721229:web:c7a4aa49067df1048b1ac4",
  measurementId: "G-WTQFWYD288"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

try {
  if (typeof window !== "undefined") {
    getAnalytics(app);
  }
} catch (_) {
  // Se omite si el navegador bloquea Analytics
}

async function deleteProfileByEmail(email) {
  const cleanEmail = (email || "").trim().toLowerCase();
  if (!cleanEmail) return;

  await deleteDoc(doc(db, "hikari_users", cleanEmail));
}

window.HikariCloud = {
  async saveProfile(email, data = {}) {
    const cleanEmail = (email || "").trim().toLowerCase();
    if (!cleanEmail) return;

    await setDoc(
      doc(db, "hikari_users", cleanEmail),
      {
        ...data,
        email: cleanEmail,
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    );
  },

  async loadProfile(email) {
    const cleanEmail = (email || "").trim().toLowerCase();
    if (!cleanEmail) return null;

    const snap = await getDoc(doc(db, "hikari_users", cleanEmail));
    return snap.exists() ? snap.data() : null;
  },

  deleteProfile: deleteProfileByEmail,
  removeUser: deleteProfileByEmail,
  deleteUser: deleteProfileByEmail
};