const burgers = [
  {
    id: 1,
    name: "Classic Smash Burger",
    category: "classic",
    price: 42000,
    desc: "Shirali mol go'shti kotleti, cheddar pishlog'i, tuzlangan bodring va maxsus sous.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Double Monster Cheese",
    category: "double",
    price: 58000,
    desc: "Ikki qavat mol go'shti, ikki hissa eritilgan cheddar va karamellashgan piyoz.",
    img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Jalapeño Fire Burger",
    category: "spicy",
    price: 48000,
    desc: "Achchiq xalapenyo qalampiri, chili sousi, pepper jack pishlog'i va qarsildoq piyoz.",
    img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "BBQ Bacon Crunch",
    category: "double",
    price: 55000,
    desc: "Tutunli BBQ sousi, qovurilgan mol go'shti bekon va oltinrang piyoz halqalari.",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  }
];

let cart = [];

const menuGrid = document.getElementById("menuGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartModal = document.getElementById("cartModal");

function renderMenu(category = "all") {
  const filtered = category === "all"
    ? burgers
    : burgers.filter(item => item.category === category);

  menuGrid.innerHTML = filtered.map(burger =>
    '<div class="burger-card">' +
    '<img src="' + burger.img + '" alt="' + burger.name + '" />' +
    '<div class="card-body">' +
    '<h3>' + burger.name + '</h3>' +
    '<p>' + burger.desc + '</p>' +
    '<div class="card-footer">' +
    '<span class="price">' + burger.price.toLocaleString() + " so'm</span>" +
    '<button class="add-btn" onclick="addToCart(' + burger.id + ')">+ Qo'shish</button>' +
    '</div>' +
    '</div>' +
    '</div>'
  ).join("");
}

function addToCart(id) {
  const item = burgers.find(b => b.id === id);
  if (item) {
    cart.push(item);
    updateCartUI();
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  cartCount.textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = total.toLocaleString() + " so'm";

  if (cart.length === 0) {
    cartItems.innerHTML = '<p style="color:#94a3b8;">Savatchangiz hozircha bo'sh.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((item, idx) =>
    '<div class="cart-item">' +
    '<div>' +
    '<strong>' + item.name + '</strong>' +
    '<div style="font-size:0.85rem;color:#94a3b8;">' + item.price.toLocaleString() + " so'm</div>" +
    '</div>' +
    '<button class="remove-item" onclick="removeFromCart(' + idx + ')">O'chirish</button>' +
    '</div>'
  ).join("");
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.category);
  });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("active");
});

document.getElementById("openCartBtn").addEventListener("click", () => {
  cartModal.classList.add("open");
});

document.getElementById("closeCartBtn").addEventListener("click", () => {
  cartModal.classList.remove("open");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return alert("Avval savatchaga burger qo'shing!");
  alert("Buyurtmangiz qabul qilindi! Kuryer 30 daqiqada yetkazib beradi.");
  cart = [];
  updateCartUI();
  cartModal.classList.remove("open");
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("userName").value;
  document.getElementById("formStatus").textContent =
    "Rahmat, " + name + "! Xabaringiz qabul qilindi, tez orada bog'lanamiz.";
  e.target.reset();
});

renderMenu();
updateCartUI();
