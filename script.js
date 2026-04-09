const products = [
  {
    id: 1,
    name: "Aurora SmartWatch Pro",
    category: "Wearables",
    price: 129990,
    emoji: "⌚",
    description: "Monitorea salud, deporte y notificaciones en tiempo real.",
  },
  {
    id: 2,
    name: "PulseBuds Air X",
    category: "Audio",
    price: 69990,
    emoji: "🎧",
    description: "Cancelación de ruido y batería de larga duración.",
  },
  {
    id: 3,
    name: "LumaDesk Lamp",
    category: "Hogar",
    price: 45990,
    emoji: "💡",
    description: "Luz inteligente regulable ideal para setup de trabajo.",
  },
  {
    id: 4,
    name: "Nova Keyboard 75%",
    category: "Tech",
    price: 89990,
    emoji: "⌨️",
    description: "Teclado mecánico premium con switches silenciosos.",
  },
  {
    id: 5,
    name: "FitBand Core",
    category: "Wearables",
    price: 39990,
    emoji: "📟",
    description: "Seguimiento de actividad con diseño minimalista.",
  },
  {
    id: 6,
    name: "Echo Mini Speaker",
    category: "Audio",
    price: 54990,
    emoji: "🔊",
    description: "Sonido 360 con conexión bluetooth multipunto.",
  },
  {
    id: 7,
    name: "Smart Bottle",
    category: "Hogar",
    price: 29990,
    emoji: "🧴",
    description: "Te recuerda hidratarte y controla tu consumo diario.",
  },
  {
    id: 8,
    name: "Orbit Mouse Pro",
    category: "Tech",
    price: 49990,
    emoji: "🖱️",
    description: "Precisión gamer y ergonomía para largas jornadas.",
  },
];

const state = {
  cart: [],
};

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const openCartBtn = document.getElementById("openCart");
const closeCartBtn = document.getElementById("closeCart");
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");
const themeToggle = document.getElementById("themeToggle");
const newsletterForm = document.getElementById("newsletterForm");

const money = (value) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);

function renderProducts() {
  productList.innerHTML = products
    .map(
      (p) => `
      <article class="product">
        <div class="product__img">${p.emoji}</div>
        <div class="product__body">
          <small>${p.category}</small>
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <div class="product__meta">
            <strong>${money(p.price)}</strong>
            <button class="btn btn--ghost" data-id="${p.id}">Agregar</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(productId) {
  const item = products.find((p) => p.id === productId);
  if (!item) return;

  const existing = state.cart.find((i) => i.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...item, qty: 1 });
  }
  renderCart();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  renderCart();
}

function renderCart() {
  const totalItems = state.cart.reduce((acc, i) => acc + i.qty, 0);
  const totalPrice = state.cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  cartCount.textContent = totalItems;
  cartTotal.textContent = money(totalPrice);

  if (state.cart.length === 0) {
    cartItems.innerHTML = '<p class="empty">Tu carrito está vacío.</p>';
    return;
  }

  cartItems.innerHTML = state.cart
    .map(
      (item) => `
      <article class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <p>${item.qty} x ${money(item.price)}</p>
        </div>
        <button class="icon-btn" data-remove="${item.id}" aria-label="Eliminar producto">✕</button>
      </article>
    `
    )
    .join("");
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
  cartPanel.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
  cartPanel.setAttribute("aria-hidden", "true");
}

function toggleTheme() {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeToggle.innerHTML = `<span>${isLight ? "☀️" : "🌙"}</span>`;
}

productList.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-id]");
  if (!btn) return;
  addToCart(Number(btn.dataset.id));
  openCart();
});

cartItems.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-remove]");
  if (!btn) return;
  removeFromCart(Number(btn.dataset.remove));
});

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
themeToggle.addEventListener("click", toggleTheme);

menuBtn.addEventListener("click", () => {
  mainNav.classList.toggle("show");
});

mainNav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    mainNav.classList.remove("show");
  }
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = newsletterForm.querySelector("button");
  button.textContent = "¡Listo!";
  button.disabled = true;
  setTimeout(() => {
    button.textContent = "Suscribirme";
    button.disabled = false;
    newsletterForm.reset();
  }, 1500);
});

renderProducts();
renderCart();
