/* ============================================================
   LUMEN — Lifestyle Store
   app.js
   ============================================================ */

/* ---------- DATA: PRODUCTOS ---------- */
const PRODUCTS = [
  {
    id: 1,
    name: "Air Runner Pulse",
    cat: "sneakers",
    price: 129.99,
    oldPrice: 159.99,
    rating: 4.8,
    badge: "-20%",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    desc: "Sneaker premium con amortiguación de aire y upper de malla técnica. Ligero, transpirable y diseñado para acompañarte de la ciudad al gimnasio."
  },
  {
    id: 2,
    name: "Storm Hi-Top",
    cat: "sneakers",
    price: 149.0,
    rating: 4.9,
    badge: "Nuevo",
    img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    desc: "Caña alta inspirada en el básquet de los 90. Cuero suave, suela tipo waffle y soporte total para el tobillo."
  },
  {
    id: 3,
    name: "Court Classic White",
    cat: "sneakers",
    price: 99.5,
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80",
    desc: "El blanco que combina con todo. Cuero perforado, plantilla acolchada y un diseño que no pasa de moda."
  },
  {
    id: 4,
    name: "Heritage Hoodie",
    cat: "ropa",
    price: 79.0,
    oldPrice: 95.0,
    rating: 4.6,
    badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    desc: "Sudadera de algodón orgánico con interior afelpado. Corte oversize, capucha forrada y bolsillo canguro."
  },
  {
    id: 5,
    name: "Essential Tee",
    cat: "ropa",
    price: 29.99,
    rating: 4.5,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    desc: "Camiseta básica de algodón pima. Caída perfecta, costuras reforzadas. La que vas a querer en todos los colores."
  },
  {
    id: 6,
    name: "Wind Bomber",
    cat: "ropa",
    price: 189.0,
    rating: 4.9,
    badge: "Premium",
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    desc: "Bomber técnica con membrana cortavientos e interior térmico. Resistente al agua, ligera como una pluma."
  },
  {
    id: 7,
    name: "Trail Backpack 25L",
    cat: "accesorios",
    price: 89.0,
    oldPrice: 110.0,
    rating: 4.8,
    badge: "-19%",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    desc: "Mochila de 25L con compartimento para portátil de 15\", correas ergonómicas y materiales reciclados."
  },
  {
    id: 8,
    name: "Chrono Watch",
    cat: "accesorios",
    price: 219.0,
    rating: 4.7,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    desc: "Reloj automático con caja de acero inoxidable, cristal de zafiro y correa de cuero italiano. Una pieza para toda la vida."
  },
  {
    id: 9,
    name: "Snap Cap Black",
    cat: "accesorios",
    price: 24.99,
    rating: 4.4,
    img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
    desc: "Gorra clásica de algodón con bordado discreto NORTH y cierre snapback ajustable."
  },
  {
    id: 10,
    name: "Solar Shades",
    cat: "accesorios",
    price: 69.0,
    rating: 4.6,
    badge: "Trending",
    img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    desc: "Gafas de sol con protección UV400 y montura ultraligera de acetato. Estilo que se nota."
  },
  {
    id: 11,
    name: "Glide Runner Sand",
    cat: "sneakers",
    price: 119.0,
    oldPrice: 139.0,
    rating: 4.7,
    badge: "-15%",
    img: "https://images.unsplash.com/photo-1597248881519-db089d3744a5?auto=format&fit=crop&w=800&q=80",
    desc: "Sneaker minimalista en tonos arena. Suela responsiva y horma ancha para máxima comodidad."
  },
  {
    id: 12,
    name: "Urban Tote",
    cat: "accesorios",
    price: 59.0,
    rating: 4.5,
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    desc: "Tote bag de lona resistente con asas de cuero, interior forrado y cierre magnético oculto."
  }
];

/* ---------- ESTADO GLOBAL ---------- */
let cart = JSON.parse(localStorage.getItem("lumen_cart") || "[]");
let activeCat = "all";
let searchTerm = "";
let sortBy = "relevance";

/* ---------- DOM REFS ---------- */
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

const grid = $("#productsGrid");
const emptyState = $("#emptyState");
const cartCount = $("#cartCount");
const cartItemsCount = $("#cartItemsCount");
const cartBody = $("#cartBody");
const cartFoot = $("#cartFoot");
const cartEmpty = $("#cartEmpty");
const cartSubtotal = $("#cartSubtotal");
const cartTotal = $("#cartTotal");
const cartEl = $("#cart");
const overlay = $("#overlay");
const modal = $("#modal");
const modalContent = $("#modalContent");
const toasts = $("#toasts");

/* ---------- UTILS ---------- */
const formatPrice = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const stars = (rating) => {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
};

const saveCart = () => localStorage.setItem("lumen_cart", JSON.stringify(cart));

/* ============================================================
   RENDER PRODUCTOS
   ============================================================ */
function renderProducts() {
  let list = PRODUCTS.slice();

  // Filtro por categoría
  if (activeCat === "ofertas") {
    list = list.filter((p) => p.oldPrice);
  } else if (activeCat !== "all") {
    list = list.filter((p) => p.cat === activeCat);
  }

  // Búsqueda
  if (searchTerm) {
    const q = searchTerm.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q)
    );
  }

  // Orden
  if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);

  grid.innerHTML = "";
  emptyState.hidden = list.length > 0;

  list.forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = `${i * 60}ms`;
    card.innerHTML = `
      <div class="card__media">
        ${p.badge ? `<span class="card__badge">${p.badge}</span>` : ""}
        <button class="card__fav" aria-label="Favorito" data-id="${p.id}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <div class="card__quick">
          <button data-view="${p.id}">Vista rápida</button>
        </div>
      </div>
      <div class="card__body">
        <span class="card__cat">${p.cat}</span>
        <h3 class="card__name">${p.name}</h3>
        <span class="card__rating"><span class="stars">${stars(p.rating)}</span> ${p.rating}</span>
        <div class="card__foot">
          <div class="card__price">
            <span class="now">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="old">${formatPrice(p.oldPrice)}</span>` : ""}
          </div>
          <button class="card__add" aria-label="Añadir al carrito" data-add="${p.id}">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Eventos de cards
  $$(".card__add", grid).forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(+b.dataset.add);
    })
  );
  $$("[data-view]", grid).forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal(+b.dataset.view);
    })
  );
  $$(".card__fav", grid).forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      b.classList.toggle("active");
      showToast(
        b.classList.contains("active") ? "Añadido a favoritos" : "Quitado de favoritos"
      );
    })
  );
  // Click en card → abrir modal
  $$(".card", grid).forEach((c) => {
    const id = c.querySelector("[data-view]")?.dataset.view;
    c.addEventListener("click", () => id && openModal(+id));
  });
}

/* ============================================================
   CARRITO
   ============================================================ */
function addToCart(id, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((i) => i.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty });
  }
  saveCart();
  renderCart();
  bumpCartCounter();
  showToast(`${product.name} añadido al carrito`, "cart");
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart();
  renderCart();
}

function updateQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
  showToast("Carrito vaciado");
}

function renderCart() {
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  cartCount.textContent = totalQty;
  cartCount.classList.toggle("show", totalQty > 0);
  cartItemsCount.textContent = `(${totalQty})`;

  if (cart.length === 0) {
    cartEmpty.style.display = "flex";
    cartFoot.hidden = true;
    cartBody.innerHTML = "";
    cartBody.appendChild(cartEmpty);
    return;
  }

  cartEmpty.style.display = "none";
  cartFoot.hidden = false;

  let html = "";
  cart.forEach((item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    if (!p) return;
    html += `
      <div class="cart-item">
        <img class="cart-item__img" src="${p.img}" alt="${p.name}" />
        <div class="cart-item__info">
          <span class="cart-item__cat">${p.cat}</span>
          <span class="cart-item__name">${p.name}</span>
          <div class="qty">
            <button data-dec="${p.id}" aria-label="Disminuir">−</button>
            <span>${item.qty}</span>
            <button data-inc="${p.id}" aria-label="Aumentar">+</button>
          </div>
        </div>
        <div class="cart-item__right">
          <span class="cart-item__price">${formatPrice(p.price * item.qty)}</span>
          <button class="cart-item__remove" data-remove="${p.id}">Eliminar</button>
        </div>
      </div>
    `;
  });

  cartBody.innerHTML = html;

  // Eventos qty
  $$("[data-inc]", cartBody).forEach((b) =>
    b.addEventListener("click", () => updateQty(+b.dataset.inc, +1))
  );
  $$("[data-dec]", cartBody).forEach((b) =>
    b.addEventListener("click", () => updateQty(+b.dataset.dec, -1))
  );
  $$("[data-remove]", cartBody).forEach((b) =>
    b.addEventListener("click", () => removeFromCart(+b.dataset.remove))
  );

  const subtotal = cart.reduce((s, i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  cartSubtotal.textContent = formatPrice(subtotal);
  cartTotal.textContent = formatPrice(subtotal);
}

function bumpCartCounter() {
  cartCount.classList.remove("bump");
  void cartCount.offsetWidth; // reflow para reiniciar animación
  cartCount.classList.add("bump");
}

function openCart() {
  cartEl.classList.add("open");
  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartEl.classList.remove("open");
  overlay.classList.remove("show");
  document.body.style.overflow = "";
}

/* ============================================================
   MODAL DETALLE
   ============================================================ */
const SIZES = ["38", "39", "40", "41", "42", "43", "44"];

function openModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;

  const isClothing = p.cat === "ropa";
  const sizeOptions = isClothing ? ["S", "M", "L", "XL"] : SIZES;
  const showSizes = p.cat !== "accesorios";

  modalContent.innerHTML = `
    <div class="modal__media">
      <img src="${p.img}" alt="${p.name}" />
    </div>
    <div class="modal__info">
      <span class="modal__cat">${p.cat}${p.badge ? " · " + p.badge : ""}</span>
      <h2 class="modal__name">${p.name}</h2>
      <span class="card__rating"><span class="stars">${stars(p.rating)}</span> ${p.rating} (${Math.round(p.rating * 38)} reseñas)</span>
      <div class="modal__price">
        <span class="now">${formatPrice(p.price)}</span>
        ${p.oldPrice ? `<span class="old">${formatPrice(p.oldPrice)}</span>` : ""}
      </div>
      <p class="modal__desc">${p.desc}</p>
      ${
        showSizes
          ? `<div>
              <strong style="font-size:0.9rem; letter-spacing:0.04em; text-transform:uppercase;">Talla</strong>
              <div class="modal__sizes">
                ${sizeOptions.map((s, i) => `<button class="${i === 1 ? "active" : ""}" data-size="${s}">${s}</button>`).join("")}
              </div>
            </div>`
          : ""
      }
      <div class="modal__actions">
        <button class="btn btn--primary" id="modalAdd">Añadir al carrito</button>
        <button class="btn btn--ghost" id="modalClose2">Seguir mirando</button>
      </div>
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  $$(".modal__sizes button", modalContent).forEach((b) =>
    b.addEventListener("click", () => {
      $$(".modal__sizes button", modalContent).forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
    })
  );
  $("#modalAdd", modalContent).addEventListener("click", () => {
    addToCart(p.id);
    closeModal();
  });
  $("#modalClose2", modalContent).addEventListener("click", closeModal);
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ============================================================
   TOAST
   ============================================================ */
function showToast(msg, icon = "check") {
  const toast = document.createElement("div");
  toast.className = "toast";
  const iconSvg =
    icon === "cart"
      ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>`
      : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`;
  toast.innerHTML = `${iconSvg}<span>${msg}</span>`;
  toasts.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}
window.showToast = showToast; // exposed for inline use (newsletter)

/* ============================================================
   THEME (DARK / LIGHT)
   ============================================================ */
function initTheme() {
  // Por defecto siempre claro; solo respetamos lo que el usuario haya cambiado
  // manualmente con el botón (guardado en localStorage).
  const saved = localStorage.getItem("lumen_theme");
  const theme = saved === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", theme);
}
function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("lumen_theme", next);
  showToast(`Modo ${next === "dark" ? "oscuro" : "claro"} activado`);
}

/* ============================================================
   NAVBAR · CATEGORIAS · BUSCADOR
   ============================================================ */
function setActiveCat(cat) {
  activeCat = cat;
  $$(".chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === cat));
  $$(".nav__link[data-cat]").forEach((l) =>
    l.classList.toggle("active", l.dataset.cat === cat)
  );
  renderProducts();
}

/* ============================================================
   LOADER
   ============================================================ */
function hideLoader() {
  const loader = $("#loader");
  setTimeout(() => loader.classList.add("hidden"), 800);
}

/* ============================================================
   INIT · EVENTOS
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderProducts();
  renderCart();
  hideLoader();

  // Carrito
  $("#cartToggle").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#cartClear").addEventListener("click", clearCart);
  $("#emptyShopBtn").addEventListener("click", () => {
    closeCart();
    document.getElementById("productos").scrollIntoView({ behavior: "smooth" });
  });
  $("#checkoutBtn").addEventListener("click", () => {
    showToast("¡Pedido recibido! Te contactaremos pronto.");
    cart = [];
    saveCart();
    renderCart();
    closeCart();
  });

  // Overlay
  overlay.addEventListener("click", () => {
    closeCart();
    $("#navMenu").classList.remove("open");
  });

  // Modal
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Tema
  $("#themeToggle").addEventListener("click", toggleTheme);

  // Categorías
  $$(".chip").forEach((c) =>
    c.addEventListener("click", () => setActiveCat(c.dataset.cat))
  );
  $$(".nav__link[data-cat]").forEach((l) =>
    l.addEventListener("click", () => {
      setActiveCat(l.dataset.cat);
      $("#navMenu").classList.remove("open");
    })
  );

  // Sort
  $("#sortSelect").addEventListener("change", (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  // Buscador
  const searchBar = $("#searchBar");
  const searchInput = $("#searchInput");
  $("#searchToggle").addEventListener("click", () => {
    searchBar.classList.toggle("open");
    if (searchBar.classList.contains("open")) {
      setTimeout(() => searchInput.focus(), 200);
    }
  });
  $("#searchClose").addEventListener("click", () => {
    searchBar.classList.remove("open");
    searchInput.value = "";
    searchTerm = "";
    renderProducts();
  });
  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value.trim();
    renderProducts();
  });

  // Menú móvil
  $("#menuToggle").addEventListener("click", () => {
    $("#navMenu").classList.toggle("open");
  });

  // Navbar scroll: estilo + auto-hide al bajar / mostrar al subir
  let lastScroll = 0;
  let ticking = false;
  const navbar = $("#navbar");
  window.addEventListener("scroll", () => {
    if (ticking) return;
    window.requestAnimationFrame(() => {
      const cur = window.scrollY;
      navbar.classList.toggle("scrolled", cur > 8);

      // Si estamos cerca del top, siempre visible
      if (cur < 120) {
        navbar.classList.remove("nav-hidden");
      } else if (cur > lastScroll + 6) {
        // bajando → ocultar
        navbar.classList.add("nav-hidden");
        // si la búsqueda está abierta, ciérrala para no dejar elementos flotando
        $("#searchBar").classList.remove("open");
        $("#navMenu").classList.remove("open");
      } else if (cur < lastScroll - 6) {
        // subiendo → mostrar
        navbar.classList.remove("nav-hidden");
      }
      lastScroll = cur;
      ticking = false;
    });
    ticking = true;
  });

  // ESC para cerrar
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeModal();
      searchBar.classList.remove("open");
      $("#navMenu").classList.remove("open");
    }
  });
});
