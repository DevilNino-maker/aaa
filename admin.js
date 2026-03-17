import { auth, db } from "./firebase.js"

import {
collection,
addDoc,
doc,
setDoc,
getDocs,
getDoc,
query,
where,
deleteDoc,
updateDoc,
onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"

import {
signInWithEmailAndPassword,
onAuthStateChanged,
signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js"


/* ---------------------- */
/* ADMIN SECURITY */
/* ---------------------- */

let adminRole = null

// Only run protection on admin panel
if (window.location.pathname.includes("admin.html")) {

document.body.style.display = "none"

onAuthStateChanged(auth, async (user)=>{

if(!user){
window.location.href="admin-login.html"
return
}

try{

const q=query(collection(db,"admins"),where("email","==",user.email))
const snap=await getDocs(q)

if(snap.empty){

await signOut(auth)
window.location.href="admin-login.html"
return

}

adminRole=snap.docs[0].data().role || "staff"

document.body.style.display="block"

}catch(e){

window.location.href="admin-login.html"

}

})

}



/* ---------------------- */
/* ADMIN LOGIN */
/* ---------------------- */

async function adminLogin(){

const email=document.getElementById("adminEmail").value
const password=document.getElementById("adminPassword").value

try{

await signInWithEmailAndPassword(auth,email,password)

const q=query(collection(db,"admins"),where("email","==",email))
const snap=await getDocs(q)

if(snap.empty){

alert("Not an admin")
await signOut(auth)
return

}

window.location.href="/admin"

}catch(err){

alert(err.message)

}

}



/* ---------------------- */
/* DASHBOARD LOAD */
/* ---------------------- */

window.addEventListener("DOMContentLoaded",()=>{

if(window.location.pathname.includes("admin")){

loadItems()
loadCoupons()
loadOrders()
loadLogs()
loadStats()

}

})



/* ---------------------- */
/* TABS */
/* ---------------------- */

function openTab(tab){

document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"))

const target=document.getElementById(tab)

if(target) target.classList.add("active")

}



/* ---------------------- */
/* POPUPS */
/* ---------------------- */

function openAddItem(){
document.getElementById("itemPopup").style.display="flex"
}

function closePopup(){
document.getElementById("itemPopup").style.display="none"
}

function openCouponPopup(){
document.getElementById("couponPopup").style.display="flex"
}

function closeCoupon(){
document.getElementById("couponPopup").style.display="none"
}



/* ---------------------- */
/* ADD ITEM */
/* ---------------------- */

async function addItem(){

const name=itemName.value.trim()
const price=itemPrice.value
const image=itemImage.value.trim()
const category=itemCategory.value
const rarity=itemRarity.value
const popular=popularItem.checked

if(!name || !price){
alert("Enter item name & price")
return
}

await addDoc(collection(db,"items"),{
name,
price:Number(price),
image,
category,
rarity,
popular
})

await logAdmin("Added item "+name)

loadItems()
closePopup()

}



/* ---------------------- */
/* LOAD ITEMS */
/* ---------------------- */

async function loadItems(){

const container=document.getElementById("adminItems")
if(!container) return

container.innerHTML="Loading..."

const snap=await getDocs(collection(db,"items"))

container.innerHTML=""

snap.forEach(docSnap=>{

const item=docSnap.data()

const div=document.createElement("div")
div.className="admin-item"

div.innerHTML=`

<img src="${item.image}" width="40">

<span>${item.name}</span>

<span>$${item.price}</span>

<button onclick="editItem('${docSnap.id}')">Edit</button>

<button onclick="deleteItem('${docSnap.id}')">Delete</button>

`

container.appendChild(div)

})

}



/* ---------------------- */
/* DELETE ITEM */
/* ---------------------- */

async function deleteItem(id){

if(!confirm("Delete item?")) return

await deleteDoc(doc(db,"items",id))

await logAdmin("Deleted item "+id)

loadItems()

}



/* ---------------------- */
/* EDIT ITEM */
/* ---------------------- */

async function editItem(id){

const ref=doc(db,"items",id)
const snap=await getDoc(ref)

const data=snap.data()

const newPrice=prompt("New price",data.price)

if(newPrice===null) return

await updateDoc(ref,{price:Number(newPrice)})

await logAdmin("Edited item "+data.name)

loadItems()

}



/* ---------------------- */
/* COUPONS */
/* ---------------------- */

async function addCoupon(){

const name=couponName.value.trim()
const discount=couponDiscount.value
const expiry=couponExpiry.value
const category=couponCategory.value

await setDoc(doc(db,"coupons",name),{
name,
discount:Number(discount),
expiry,
category
})

await logAdmin("Created coupon "+name)

loadCoupons()
closeCoupon()

}

async function loadCoupons(){

const table=document.getElementById("couponTable")
if(!table) return

table.innerHTML=""

const snap=await getDocs(collection(db,"coupons"))

snap.forEach(docSnap=>{

const c=docSnap.data()

const row=document.createElement("tr")

row.innerHTML=`

<td>${c.name}</td>
<td>${c.discount}%</td>
<td>-</td>
<td>${c.expiry}</td>
<td><button onclick="deleteCoupon('${docSnap.id}')">Delete</button></td>

`

table.appendChild(row)

})

}

async function deleteCoupon(id){

await deleteDoc(doc(db,"coupons",id))

await logAdmin("Deleted coupon "+id)

loadCoupons()

}



/* ---------------------- */
/* ORDERS (REALTIME) */
/* ---------------------- */

function loadOrders(){

const table=document.getElementById("orderTable")
if(!table) return

onSnapshot(collection(db,"orders"),(snap)=>{

table.innerHTML=""

snap.forEach(docSnap=>{

const o=docSnap.data()

const row=document.createElement("tr")

row.innerHTML=`

<td>${o.item}</td>
<td>${o.category}</td>
<td>${o.username}</td>
<td>${o.date}</td>
<td>$${o.amount}</td>
<td>${o.discount || "-"}</td>

`

table.appendChild(row)

})

})

}



/* ---------------------- */
/* ADMIN LOGS */
/* ---------------------- */

async function logAdmin(action){

await addDoc(collection(db,"adminLogs"),{
action,
date:new Date().toISOString()
})

}

async function loadLogs(){

const list=document.getElementById("logList")
if(!list) return

const snap=await getDocs(collection(db,"adminLogs"))

list.innerHTML=""

snap.forEach(docSnap=>{

const log=docSnap.data()

const li=document.createElement("li")
li.textContent=`${log.action} — ${log.date}`

list.appendChild(li)

})

}



/* ---------------------- */
/* DASHBOARD STATS */
/* ---------------------- */

async function loadStats(){

const items=await getDocs(collection(db,"items"))
const orders=await getDocs(collection(db,"orders"))
const users=await getDocs(collection(db,"users"))

console.log("Items:",items.size)
console.log("Orders:",orders.size)
console.log("Users:",users.size)

}



/* ---------------------- */
/* EXPORT */
/* ---------------------- */

window.adminLogin=adminLogin
window.openTab=openTab
window.openAddItem=openAddItem
window.closePopup=closePopup
window.openCouponPopup=openCouponPopup
window.closeCoupon=closeCoupon
window.addItem=addItem
window.addCoupon=addCoupon
window.deleteItem=deleteItem
window.deleteCoupon=deleteCoupon
window.editItem=editItem