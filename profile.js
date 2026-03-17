document.addEventListener("DOMContentLoaded", () => {

const profile = document.getElementById("profilePic")
const panel = document.getElementById("sidepanel")

if(profile){

profile.addEventListener("click", () => {

panel.classList.add("open")

})

}

})

function closePanel(){

document.getElementById("sidepanel").classList.remove("open")

}

document.getElementById("profileBtn").addEventListener("click", () => {

let user = localStorage.getItem("loggedInUser");

if(!user){
    alert("Please login first");
    window.location.href = "login.html";
} else {
    window.location.href = "profile.html";
}

});
function openProfile(){

const user = firebase.auth().currentUser;

if(!user){
window.location.href = "login.html";
return;
}

document.getElementById("sidepanel").classList.add("open");

}
function logout() {
  signOut(auth)
    .then(() => {
      alert("Logged out successfully");
      window.location.href = "index.html"; 
    })
    .catch((error) => {
      console.error("Logout error:", error);
    });
}