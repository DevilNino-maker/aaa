// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";


// Firebase config
const firebaseConfig = {

apiKey: "AIzaSyBAITYaK99tsvj0k8qcoHb1ZtDuSH45J-k",

authDomain: "breakpointmcstore.firebaseapp.com",

projectId: "breakpointmcstore",

storageBucket: "breakpointmcstore.firebasestorage.app",

messagingSenderId: "320343394629",

appId: "1:320343394629:web:5b70d6d380ccd29e7f162c"

};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);