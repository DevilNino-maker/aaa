import { auth } from "./firebase.js";

import {
signInWithEmailAndPassword,
createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";


// LOGIN
window.login = async function(){

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

try{

await signInWithEmailAndPassword(auth,email,password);

window.location.href="index.html";

}catch(err){

alert(err.message);

}

}


// REGISTER
window.register = async function(){

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

try{

await createUserWithEmailAndPassword(auth,email,password);

alert("Account created! You can login now.");

showLogin();

}catch(err){

alert(err.message);

}

}


// SWITCH TO REGISTER
window.showRegister = function(){

document.getElementById("formTitle").innerText="Register";

document.getElementById("loginBtn").innerText="Register";

document.getElementById("loginBtn").onclick=register;

document.querySelector(".switch").classList.add("hidden");

document.getElementById("loginSwitch").classList.remove("hidden");

}


// SWITCH TO LOGIN
window.showLogin = function(){

document.getElementById("formTitle").innerText="Login";

document.getElementById("loginBtn").innerText="Login";

document.getElementById("loginBtn").onclick=login;

document.querySelector(".switch").classList.remove("hidden");

document.getElementById("loginSwitch").classList.add("hidden");

}