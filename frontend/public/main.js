import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";

// https://firebase.google.com/docs/web/setup#available-libraries
const firebaseConfig = {
  apiKey: "AIzaSyBgmyxSq54sEK6yK-aCIhHrsDoAFBTMscM",
  authDomain: "carrier1.firebaseapp.com",
  projectId: "carrier1",
  storageBucket: "carrier1.firebasestorage.app",
  messagingSenderId: "823294435980",
  appId: "1:823294435980:web:53f17f9382f67a032451a9",
  measurementId: "G-25VBSP56K5",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = "en";

let analytics = null;
try {
  analytics = getAnalytics(app);
} catch {
  // Analytics may be unavailable in restricted or offline environments
}

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

// Expose Firebase Auth helpers for the CareerOne frontend
window.careeroneFirebase = {
  app,
  auth,
  analytics,
  provider,
  signInWithGooglePopup: async () => {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const user = result.user;
    const idToken = await user.getIdToken();

    try {
      sessionStorage.setItem(
        "careerone_firebase_user",
        JSON.stringify({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          photoURL: user.photoURL,
          emailVerified: user.emailVerified,
        })
      );
    } catch {
      // Ignore storage errors
    }

    return { user, credential, idToken };
  },
  signOutFirebase: async () => {
    await signOut(auth);
    try {
      sessionStorage.removeItem("careerone_firebase_user");
    } catch {
      // Ignore storage errors
    }
  },
  onAuthStateChanged: (callback) => onAuthStateChanged(auth, callback),
};

// Direct DOM listener support for standalone #google-login-btn
const googleLogin = document.getElementById("google-login-btn");
if (googleLogin && !googleLogin.dataset.reactManaged) {
  googleLogin.addEventListener("click", function () {
    window.careeroneFirebase
      .signInWithGooglePopup()
      .then(({ user }) => {
        console.log("Firebase Google user:", user);
        window.location.href = "/logged.html";
      })
      .catch((error) => {
        console.error("Firebase Google Auth Error:", error.code, error.message);
      });
  });
}
