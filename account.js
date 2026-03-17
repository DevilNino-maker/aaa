import { auth, db } from "./firebase.js";

import {
onAuthStateChanged,
updatePassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
doc,
setDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

let currentUser = null;



// Wait until page loads
window.addEventListener("DOMContentLoaded", () => {

loadSavedProfile();

setupProfileUpload();

});



// AUTH CHECK
onAuthStateChanged(auth, (user) => {

if (!user) {

window.location.href = "login.html";
return;

}

currentUser = user;


// show email
const emailEl = document.getElementById("userEmail");

if (emailEl) {
emailEl.textContent = user.email;
}


// show masked password
const passField = document.getElementById("passwordField");

if (passField) {
passField.value = "********";
}

});



// SAVE MINECRAFT USERNAME
window.saveUsername = async function () {

const usernameInput = document.getElementById("mcUsername");

if (!usernameInput || !currentUser) return;

const username = usernameInput.value.trim();

if (username === "") {

alert("Please enter a username");
return;

}

try {

await setDoc(
doc(db, "users", currentUser.uid),
{ minecraftUsername: username },
{ merge: true }
);

alert("Username saved successfully!");

} catch (err) {

alert(err.message);

}

};



// CHANGE PASSWORD
window.changePassword = async function () {

if (!currentUser) return;

const newPassword = prompt("Enter new password");

if (!newPassword || newPassword.length < 6) {

alert("Password must be at least 6 characters.");
return;

}

try {

await updatePassword(currentUser, newPassword);

alert("Password updated successfully!");

} catch (err) {

alert(err.message);

}

};



// TOGGLE PASSWORD
window.togglePassword = function () {

const field = document.getElementById("passwordField");

if (!field) return;

field.type = field.type === "password" ? "text" : "password";

};



// PROFILE IMAGE EDIT
window.changeProfilePic = function () {

document.getElementById("profileInput").click();

};



// HANDLE IMAGE UPLOAD
function setupProfileUpload(){

const input = document.getElementById("profileInput");

if(!input) return;

input.addEventListener("change",(e)=>{

const file = e.target.files[0];

if(!file) return;

const reader = new FileReader();

reader.onload = function(event){

document.getElementById("profilePic").src = event.target.result;

localStorage.setItem("profilePic", event.target.result);

};

reader.readAsDataURL(file);

});

}



// LOAD SAVED IMAGE
function loadSavedProfile(){

const savedPic = localStorage.getItem("profilePic");

if(savedPic){

const img = document.getElementById("profilePic");

if(img){
img.src = savedPic;
}

}

}