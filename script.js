const products = [
  { id: 1, name: "Racing Car", price: 699, img: "https://picsum.photos/seed/car/300/200" },
  { id: 2, name: "Cuddly Teddy", price: 499, img: "https://picsum.photos/seed/teddy/300/200" },
  { id: 3, name: "Wooden Puzzle", price: 349, img: "https://picsum.photos/seed/puzzle/300/200" }
];

const cart = {};

const productsDiv = document.getElementById("products");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function renderProducts() {
  productsDiv.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productsDiv.appendChild(card);
  });
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart[id] = (cart[id] || { ...item, qty: 0 });
  cart[id].qty++;
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  Object.values(cart).forEach(item => {
    total += item.qty * item.price;
    cartItems.innerHTML += `<div>${item.name} x ${item.qty} - ₹${item.qty * item.price}</div>`;
  });
  cartTotal.textContent = "Total: ₹" + total;
}

renderProducts();
