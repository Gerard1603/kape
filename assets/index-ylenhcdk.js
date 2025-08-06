var h = Object.defineProperty;
var m = (o, t, e) =>
  t in o
    ? h(o, t, { enumerable: !0, configurable: !0, writable: !0, value: e })
    : (o[t] = e);
var n = (o, t, e) => m(o, typeof t != "symbol" ? t + "" : t, e);
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) a(i);
  new MutationObserver((i) => {
    for (const r of i)
      if (r.type === "childList")
        for (const s of r.addedNodes)
          s.tagName === "LINK" && s.rel === "modulepreload" && a(s);
  }).observe(document, { childList: !0, subtree: !0 });
  function e(i) {
    const r = {};
    return (
      i.integrity && (r.integrity = i.integrity),
      i.referrerPolicy && (r.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (r.credentials = "include")
        : i.crossOrigin === "anonymous"
        ? (r.credentials = "omit")
        : (r.credentials = "same-origin"),
      r
    );
  }
  function a(i) {
    if (i.ep) return;
    i.ep = !0;
    const r = e(i);
    fetch(i.href, r);
  }
})();
const u = [
  {
    id: 1,
    name: "Kapeng Barako",
    description:
      "Bold and robust liberica coffee from Batangas, perfect for true coffee lovers.",
    price: 350,
    image:
      "https://images.unsplash.com/photo-1559496417-e7f25cb247cd?w=400&h=300&fit=crop&crop=center",
    category: "coffee",
  },
  {
    id: 2,
    name: "Sagada Arabica",
    description:
      "High-altitude arabica beans with bright acidity and floral notes.",
    price: 420,
    image:
      "https://images.unsplash.com/photo-1550681560-a9229ac8bd80?w=400&h=300&fit=crop&crop=center",
    category: "coffee",
  },
  {
    id: 3,
    name: "Benguet Robusta",
    description:
      "Strong and earthy robusta coffee with full body and low acidity.",
    price: 280,
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop&crop=center",
    category: "coffee",
  },
  {
    id: 4,
    name: "Kalinga Blend",
    description:
      "A smooth blend combining arabica and robusta for balanced flavor.",
    price: 380,
    image:
      "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=300&fit=crop&crop=center",
    category: "coffee",
  },
  {
    id: 5,
    name: "Ensaymada",
    description:
      "Classic Filipino brioche topped with butter, sugar, and cheese.",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&crop=center",
    category: "pastries",
  },
  {
    id: 6,
    name: "Pan de Sal",
    description:
      "Traditional Filipino bread roll, perfect with coffee and butter.",
    price: 25,
    image:
      "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&h=300&fit=crop&crop=center",
    category: "pastries",
  },
  {
    id: 7,
    name: "Spanish Bread",
    description: "Sweet bread roll filled with buttery breadcrumb mixture.",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&crop=center",
    category: "pastries",
  },
  {
    id: 8,
    name: "Cheese Roll",
    description: "Soft bread roll filled with creamy cheese filling.",
    price: 55,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop&crop=center",
    category: "pastries",
  },
  {
    id: 9,
    name: "Bibingka",
    description:
      "Traditional rice cake cooked in banana leaves with salted egg and cheese.",
    price: 95,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop&crop=center",
    category: "kakanin",
  },
  {
    id: 10,
    name: "Biko",
    description:
      "Sweet sticky rice cake with coconut milk and brown sugar topping.",
    price: 75,
    image:
      "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&h=300&fit=crop&crop=center",
    category: "kakanin",
  },
  {
    id: 11,
    name: "Maja Blanca",
    description:
      "Coconut pudding with corn kernels, topped with latik and cheese.",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&crop=center",
    category: "kakanin",
  },
  {
    id: 12,
    name: "Ube Halaya",
    description: "Purple yam pudding, creamy and naturally vibrant in color.",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop&crop=center",
    category: "kakanin",
  },
];
class g {
  constructor() {
    n(this, "cart", []);
    n(this, "currentUser", null);
    n(this, "isDarkMode", !1);
    this.loadState(), this.initializeDarkMode();
  }
  addToCart(t, e = 1) {
    const a = this.cart.find((i) => i.product.id === t.id);
    a ? (a.quantity += e) : this.cart.push({ product: t, quantity: e }),
      this.saveState(),
      this.updateCartDisplay(),
      this.showNotification(`Added ${t.name} to cart!`);
  }
  removeFromCart(t) {
    (this.cart = this.cart.filter((e) => e.product.id !== t)),
      this.saveState(),
      this.updateCartDisplay(),
      this.showNotification("Item removed from cart");
  }
  updateQuantity(t, e) {
    const a = this.cart.find((i) => i.product.id === t);
    a &&
      ((a.quantity = Math.max(0, e)),
      a.quantity === 0
        ? this.removeFromCart(t)
        : (this.saveState(), this.updateCartDisplay()));
  }
  getCart() {
    return this.cart;
  }
  getCartTotal() {
    return this.cart.reduce((t, e) => t + e.product.price * e.quantity, 0);
  }
  clearCart() {
    (this.cart = []), this.saveState(), this.updateCartDisplay();
  }
  login(t) {
    (this.currentUser = t),
      this.saveState(),
      this.updateAuthDisplay(),
      this.showNotification(`Welcome back, ${t.name}!`);
  }
  logout() {
    (this.currentUser = null),
      this.saveState(),
      this.updateAuthDisplay(),
      this.showNotification("Logged out successfully");
  }
  getCurrentUser() {
    return this.currentUser;
  }
  toggleDarkMode() {
    (this.isDarkMode = !this.isDarkMode),
      this.saveState(),
      this.applyDarkMode();
  }
  initializeDarkMode() {
    this.applyDarkMode();
  }
  applyDarkMode() {
    this.isDarkMode
      ? document.documentElement.setAttribute("data-theme", "dark")
      : document.documentElement.removeAttribute("data-theme");
    const t = document.querySelector(".dark-mode-icon");
    t && (t.textContent = this.isDarkMode ? "☀️" : "🌙");
  }
  saveState() {
    const t = {
      cart: this.cart,
      currentUser: this.currentUser,
      isDarkMode: this.isDarkMode,
    };
    localStorage.setItem("kapeKalakalState", JSON.stringify(t));
  }
  loadState() {
    const t = localStorage.getItem("kapeKalakalState");
    if (t) {
      const e = JSON.parse(t);
      (this.cart = e.cart || []),
        (this.currentUser = e.currentUser || null),
        (this.isDarkMode = e.isDarkMode || !1);
    }
  }
  updateCartDisplay() {
    const t = document.getElementById("cart-count"),
      e = document.getElementById("cart-total");
    t &&
      (t.textContent = this.cart
        .reduce((a, i) => a + i.quantity, 0)
        .toString()),
      e && (e.textContent = this.getCartTotal().toFixed(2)),
      this.renderCartItems();
  }
  updateAuthDisplay() {
    const t = document.getElementById("login-btn"),
      e = document.getElementById("logout-btn"),
      a = document.getElementById("user-greeting"),
      i = document.getElementById("user-name");
    this.currentUser
      ? (t == null || t.classList.add("hidden"),
        e == null || e.classList.remove("hidden"),
        a == null || a.classList.remove("hidden"),
        i && (i.textContent = this.currentUser.name),
        setTimeout(() => {
          a == null || a.classList.add("hidden");
        }, 3e3))
      : (t == null || t.classList.remove("hidden"),
        e == null || e.classList.add("hidden"),
        a == null || a.classList.add("hidden"));
  }
  showNotification(t) {
    console.log(t);
  }
  renderCartItems() {
    const t = document.getElementById("cart-items");
    if (t) {
      if (this.cart.length === 0) {
        t.innerHTML = `
        <div class="empty-cart">
          <h3>Your cart is empty</h3>
          <p>Start shopping to add items to your cart!</p>
          <button class="btn-cta" data-page="shop">Go Shopping</button>
        </div>
      `;
        return;
      }
      t.innerHTML = this.cart
        .map(
          (e) => `
      <div class="cart-item">
        <img src="${e.product.image}" alt="${
            e.product.name
          }" class="cart-item-image">
        <div class="cart-item-info">
          <div class="cart-item-name">${e.product.name}</div>
          <div class="cart-item-price">₱${e.product.price.toFixed(2)}</div>
          <div class="quantity-controls">
            <button class="quantity-btn" data-action="decrease" data-product-id="${
              e.product.id
            }">-</button>
            <span class="quantity-display">${e.quantity}</span>
            <button class="quantity-btn" data-action="increase" data-product-id="${
              e.product.id
            }">+</button>
          </div>
        </div>
        <button class="remove-item-btn" data-product-id="${
          e.product.id
        }">Remove</button>
      </div>
    `
        )
        .join("");
    }
  }
}
class f {
  constructor() {
    n(this, "currentPage", "home");
    this.initializeNavigation();
  }
  initializeNavigation() {
    document.addEventListener("click", (t) => {
      const a = t.target.getAttribute("data-page");
      a && (t.preventDefault(), this.navigateTo(a));
    }),
      window.addEventListener("popstate", (t) => {
        t.state && t.state.page && this.navigateTo(t.state.page, !1);
      });
  }
  navigateTo(t, e = !0) {
    const a = document.getElementById(`${this.currentPage}-page`);
    a == null || a.classList.remove("active");
    const i = document.getElementById(`${t}-page`);
    i == null || i.classList.add("active"),
      document.querySelectorAll(".nav-link").forEach((r) => {
        r.classList.remove("active"),
          r.getAttribute("data-page") === t && r.classList.add("active");
      }),
      (this.currentPage = t),
      e && history.pushState({ page: t }, "", `#${t}`);
  }
}
class y {
  constructor() {
    n(this, "currentFilter", "all");
    this.renderProducts(), this.initializeFilters();
  }
  initializeFilters() {
    document.addEventListener("click", (t) => {
      const a = t.target.getAttribute("data-filter");
      a &&
        ((this.currentFilter = a),
        this.updateFilterButtons(),
        this.renderProducts());
    });
  }
  updateFilterButtons() {
    document.querySelectorAll(".filter-btn").forEach((t) => {
      t.classList.remove("active"),
        t.getAttribute("data-filter") === this.currentFilter &&
          t.classList.add("active");
    });
  }
  renderProducts() {
    const t = document.getElementById("products-grid");
    if (!t) return;
    const e =
      this.currentFilter === "all"
        ? u
        : u.filter((a) => a.category === this.currentFilter);
    t.innerHTML = e
      .map(
        (a) => `
      <div class="product-card" data-category="${a.category}">
        <img src="${a.image}" alt="${a.name}" class="product-image">
        <div class="product-info">
          <h3 class="product-name">${a.name}</h3>
          <p class="product-description">${a.description}</p>
          <div class="product-price">₱${a.price.toFixed(2)}</div>
          <button class="add-to-cart-btn" data-product-id="${
            a.id
          }">Add to Cart</button>
        </div>
      </div>
    `
      )
      .join("");
  }
}
class v {
  constructor() {
    n(this, "store");
    n(this, "pageManager");
    n(this, "productManager");
    (this.store = new g()),
      (this.pageManager = new f()),
      (this.productManager = new y()),
      this.initializeEventListeners(),
      this.store.updateCartDisplay(),
      this.store.updateAuthDisplay();
  }
  get productDisplay() {
    return this.productManager;
  }
  initializeEventListeners() {
    document.addEventListener("click", (i) => {
      const r = i.target;
      if (r.classList.contains("add-to-cart-btn")) {
        const s = Number.parseInt(r.getAttribute("data-product-id") || "0"),
          c = u.find((d) => d.id === s);
        c && this.store.addToCart(c);
      }
    }),
      document.addEventListener("click", (i) => {
        const r = i.target;
        if (r.classList.contains("quantity-btn")) {
          const s = r.getAttribute("data-action"),
            c = Number.parseInt(r.getAttribute("data-product-id") || "0"),
            d = this.store.getCart().find((l) => l.product.id === c);
          d &&
            (s === "increase"
              ? this.store.updateQuantity(c, d.quantity + 1)
              : s === "decrease" &&
                this.store.updateQuantity(c, d.quantity - 1));
        }
        if (r.classList.contains("remove-item-btn")) {
          const s = Number.parseInt(r.getAttribute("data-product-id") || "0");
          this.store.removeFromCart(s);
        }
      });
    const t = document.getElementById("dark-mode-toggle");
    t == null ||
      t.addEventListener("click", () => {
        this.store.toggleDarkMode();
      }),
      this.initializeLogin();
    const e = document.getElementById("logout-btn");
    e == null ||
      e.addEventListener("click", () => {
        this.store.logout();
      });
    const a = document.getElementById("checkout-btn");
    a == null ||
      a.addEventListener("click", () => {
        this.handleCheckout();
      });
  }
  initializeLogin() {
    const t = document.getElementById("login-btn"),
      e = document.getElementById("login-modal"),
      a = document.querySelector(".close"),
      i = document.getElementById("login-form");
    t == null ||
      t.addEventListener("click", () => {
        e == null || e.classList.add("show");
      }),
      a == null ||
        a.addEventListener("click", () => {
          e == null || e.classList.remove("show");
        }),
      window.addEventListener("click", (r) => {
        r.target === e && (e == null || e.classList.remove("show"));
      }),
      i == null ||
        i.addEventListener("submit", (r) => {
          r.preventDefault();
          const s = new FormData(i),
            c = s.get("email"),
            d = s.get("password");
          if (c && d) {
            const l = c
              .split("@")[0]
              .replace(/[._]/g, " ")
              .replace(/\b\w/g, (p) => p.toUpperCase());
            this.store.login({ name: l, email: c }),
              e == null || e.classList.remove("show"),
              i.reset();
          }
        });
  }
  handleCheckout() {
    if (this.store.getCart().length === 0) {
      alert("Your cart is empty!");
      return;
    }
    if (!this.store.getCurrentUser()) {
      alert("Please login to checkout");
      return;
    }
    const t = this.store.getCartTotal(),
      e = this.store.getCart().reduce((i, r) => i + r.quantity, 0);
    confirm(`Checkout ${e} items for ₱${t.toFixed(2)}?`) &&
      (alert(
        "Thank you for your order! Your delicious Filipino treats will be prepared shortly."
      ),
      this.store.clearCart(),
      this.pageManager.navigateTo("home"));
  }
}
document.addEventListener("DOMContentLoaded", () => {
  new v();
});
