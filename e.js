let cart = [];
let products = [];
let currentCategory = "All";

// ✅ Fetch products from backend
async function loadProducts() {
  const res = await fetch("http://localhost:5000/api/products");
  products = await res.json();
  renderProducts();
}

async function addToCart(id) {
  const res = await fetch("http://localhost:5000/api/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id })
  });
  const data = await res.json();
  showToast(data.message);
}

async function viewCart() {
  const res = await fetch("http://localhost:5000/api/cart");
  const cart = await res.json();

  if (cart.length === 0) {
    alert("🧺 Your cart is empty!");
  } else {
    const items = cart.map(p => `• ${p.name} — ₹${p.price}`).join("\n");
    const total = cart.reduce((t, p) => t + p.price, 0);
    alert(`🛒 Your Cart:\n\n${items}\n\nTotal: ₹${total.toLocaleString()}`);
  }
}

function filterProducts() {
  renderProducts();
}

function filterByCategory(category) {
  currentCategory = category;
  renderProducts();
}

function renderProducts() {
  const container = document.getElementById("product-list");
  container.innerHTML = "";
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = products
    .filter(p => (currentCategory === "All" || p.category === currentCategory))
    .filter(p => p.name.toLowerCase().includes(search));

  if (filtered.length === 0) {
    container.innerHTML = "<p style='text-align:center;'>No products found 😕</p>";
    return;
  }

  filtered.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h2>${product.name}</h2>
      <p>${product.description}</p>
      <p><strong>₹${product.price.toLocaleString()}</strong></p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2000);
}

loadProducts();
