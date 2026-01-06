// Firebase v8 signup code

const firebaseConfig = {
  apiKey: "AIzaSyAV7DKmHc4bBTkV-BAFfDJPvzrz4YNtHRM",
  authDomain: "expense-tracker-final-c2c6e.firebaseapp.com",
  projectId: "expense-tracker-final-c2c6e",
  storageBucket: "expense-tracker-final-c2c6e.appspot.com",
  messagingSenderId: "899448658406",
  appId: "1:899448658406:web:39d1067bb36c9f4184de27"
};

// Initialize Firebase (v8)
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

// Called from button
function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.createUserWithEmailAndPassword(email, password)
    .then(() => {
      alert("Signup successful!");
      window.location.href = "login.html";
    })
    .catch(error => alert(error.message));
}



