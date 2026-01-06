import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAV7DKmHc4bBTkV-BAFfDJPvzrz4YNtHRM",
  authDomain: "expense-tracker-final-c2c6e.firebaseapp.com",
  projectId: "expense-tracker-final-c2c6e",
  storageBucket: "expense-tracker-final-c2c6e.firebasestorage.app",
  messagingSenderId: "899448658406",
  appId: "1:899448658406:web:39d1067bb36c9f4184de27"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/* THIS FUNCTION IS CALLED BY BUTTON */
window.signup = function () {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Signup successful!");
    })
    .catch(error => {
      alert(error.message);
    });
};


