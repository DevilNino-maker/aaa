import { db } from "./firebase.js";
import {
  collection,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const grid = document.getElementById("storeGrid");
const popularBox = document.getElementById("popularItem");

function createItem(item) {
  const div = document.createElement("div");
  div.className = "item " + (item.rarity || "");

  const imageSrc = item.image && item.image.trim() !== ""
    ? item.image
    : "https://mc-heads.net/avatar/Steve";

  div.innerHTML = `
    <img src="${imageSrc}" alt="${item.name}">
    <h3>${item.name}</h3>
    ${item.rarity ? `<p>${item.rarity}</p>` : ""}
    <p class="price">$${item.price}</p>
    <button class="add">Add to Cart</button>
  `;

  const addButton = div.querySelector(".add");
  addButton.addEventListener("click", () => {
    if (typeof addToCart === "function") {
      addToCart(item);
    } else {
      alert("Cart system not loaded.");
    }
  });

  grid.appendChild(div);
}

async function loadCategory(category) {
  grid.innerHTML = "";

  try {
    const q = query(collection(db, "items"), where("category", "==", category));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      grid.innerHTML = `<p>No items found in ${category}.</p>`;
      return;
    }

    snapshot.forEach((doc) => {
      createItem(doc.data());
    });
  } catch (error) {
    console.error("Error loading category:", error);
    grid.innerHTML = `<p>Failed to load items.</p>`;
  }
}

async function searchItem() {
  const term = document.getElementById("search").value.toLowerCase();
  grid.innerHTML = "";

  try {
    const snapshot = await getDocs(collection(db, "items"));

    let found = false;

    snapshot.forEach((doc) => {
      const item = doc.data();
      if (item.name && item.name.toLowerCase().includes(term)) {
        createItem(item);
        found = true;
      }
    });

    if (!found) {
      grid.innerHTML = `<p>No matching items found.</p>`;
    }
  } catch (error) {
    console.error("Search error:", error);
    grid.innerHTML = `<p>Search failed.</p>`;
  }
}

async function loadPopular() {
  popularBox.innerHTML = "";

  try {
    const q = query(collection(db, "items"), where("popular", "==", true));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      popularBox.innerHTML = `<p>No popular items selected yet.</p>`;
      return;
    }

    snapshot.forEach((doc) => {
      const item = doc.data();

      const imageSrc = item.image && item.image.trim() !== ""
        ? item.image
        : "https://mc-heads.net/avatar/Steve";

      const div = document.createElement("div");
      div.className = "item";

      div.innerHTML = `
        <img src="${imageSrc}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p class="price">$${item.price}</p>
      `;

      popularBox.appendChild(div);
    });
  } catch (error) {
    console.error("Error loading popular items:", error);
    popularBox.innerHTML = `<p>Failed to load popular items.</p>`;
  }
}

window.loadCategory = loadCategory;
window.searchItem = searchItem;

loadPopular();