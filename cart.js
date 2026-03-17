import { auth } from "./firebase.js";

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cartContainer");
const totalBox = document.getElementById("totalPrice");

function renderCart(){

container.innerHTML = "";

let total = 0;

cart.forEach((item,index)=>{

total += item.price;

let div = document.createElement("div");

div.className = "cart-item";

div.innerHTML = `

<img src="${item.image || "https://mc-heads.net/avatar/Steve"}">

<h3>${item.name}</h3>

<p>$${item.price}</p>

<div class="qty">

<button onclick="decrease(${index})">-</button>

<span>1</span>

<button onclick="increase(${index})">+</button>

</div>

`;

container.appendChild(div);

});

totalBox.innerText = total;

}

/* ADD MORE */

function increase(index){

cart.push(cart[index]);

localStorage.setItem("cart",JSON.stringify(cart));

renderCart();

}

/* REMOVE */

function decrease(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

renderCart();

}

/* CHECKOUT POPUP */

function openCheckout(){

document.getElementById("overlay").style.display = "flex";

}

function closeCheckout(){

document.getElementById("overlay").style.display = "none";

}

/* NEXT PAYMENT */

function nextPayment(){

let username = document.getElementById("mcusername").value;

if(username === ""){

alert("Enter Minecraft username first");
return;

}

closeCheckout();

document.getElementById("paymentPopup").style.display = "flex";

}

/* CLOSE PAYMENT */

function closePayment(){

document.getElementById("paymentPopup").style.display = "none";

}

/* FINAL CHECKOUT */

async function checkout(){

const user = auth.currentUser;

if(!user){

window.location.href = "login.html";
return;

}

const username = document.getElementById("mcusername").value;

try{

await fetch("http://YOUR_SERVER_IP:3000/deliver",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

username: username,

cart: cart

})

});

alert("Order sent!");

cart = [];

localStorage.removeItem("cart");

renderCart();

}catch(err){

alert("Payment failed");

console.error(err);

}

}

window.increase = increase;
window.decrease = decrease;
window.openCheckout = openCheckout;
window.closeCheckout = closeCheckout;
window.nextPayment = nextPayment;
window.closePayment = closePayment;
window.checkout = checkout;

renderCart();