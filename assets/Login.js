var m = Object.defineProperty;
var p = (d, t, e) =>
  t in d
    ? m(d, t, { enumerable: !0, configurable: !0, writable: !0, value: e })
    : (d[t] = e);
var c = (d, t, e) => p(d, typeof t != "symbol" ? t + "" : t, e);
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) i(s);
  new MutationObserver((s) => {
    for (const a of s)
      if (a.type === "childList")
        for (const r of a.addedNodes)
          r.tagName === "LINK" && r.rel === "modulepreload" && i(r);
  }).observe(document, { childList: !0, subtree: !0 });
  function e(s) {
    const a = {};
    return (
      s.integrity && (a.integrity = s.integrity),
      s.referrerPolicy && (a.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (a.credentials = "include")
        : s.crossOrigin === "anonymous"
        ? (a.credentials = "omit")
        : (a.credentials = "same-origin"),
      a
    );
  }
  function i(s) {
    if (s.ep) return;
    s.ep = !0;
    const a = e(s);
    fetch(s.href, a);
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
    rating: 4.8,
    reviewCount: 24,
    reviews: [
      {
        id: 1,
        productId: 1,
        author: "Maria Santos",
        rating: 5,
        title: "Authentic Filipino Coffee Experience",
        text: "This brings back memories of my lola's coffee in Batangas. Rich, bold, and truly authentic!",
        date: "2024-01-15",
      },
      {
        id: 2,
        productId: 1,
        author: "Juan Cruz",
        rating: 5,
        title: "Best Barako I've tried",
        text: "Strong flavor profile with earthy undertones. Perfect for morning energy boost!",
        date: "2024-01-10",
      },
      {
        id: 3,
        productId: 1,
        author: "Anna Reyes",
        rating: 4,
        title: "Great quality, a bit strong",
        text: "High quality beans but might be too strong for casual coffee drinkers.",
        date: "2024-01-08",
      },
    ],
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
    rating: 4.6,
    reviewCount: 18,
    reviews: [
      {
        id: 4,
        productId: 2,
        author: "Carlos Mendoza",
        rating: 5,
        title: "Exceptional Mountain Coffee",
        text: "The floral notes really come through. You can taste the mountain air in every cup!",
        date: "2024-01-12",
      },
    ],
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
    rating: 4.4,
    reviewCount: 15,
    reviews: [],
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
    rating: 4.5,
    reviewCount: 12,
    reviews: [],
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
    rating: 4.7,
    reviewCount: 31,
    reviews: [
      {
        id: 5,
        productId: 5,
        author: "Rosa Garcia",
        rating: 5,
        title: "Like my mom used to make",
        text: "Soft, buttery, and perfectly sweet. Brings back childhood memories!",
        date: "2024-01-14",
      },
    ],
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
    rating: 4.3,
    reviewCount: 42,
    reviews: [],
  },
  {
    id: 7,
    name: "Spanish Bread",
    description: "Sweet bread roll filled with buttery breadcrumb mixture.",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop&crop=center",
    category: "pastries",
    rating: 4.5,
    reviewCount: 28,
    reviews: [],
  },
  {
    id: 8,
    name: "Cheese Roll",
    description: "Soft bread roll filled with creamy cheese filling.",
    price: 55,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop&crop=center",
    category: "pastries",
    rating: 4.4,
    reviewCount: 19,
    reviews: [],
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
    rating: 4.9,
    reviewCount: 36,
    reviews: [
      {
        id: 6,
        productId: 9,
        author: "Lilia Fernandez",
        rating: 5,
        title: "Perfect for Christmas season",
        text: "Authentic taste, cooked perfectly. The banana leaf aroma makes it special!",
        date: "2024-01-11",
      },
    ],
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
    rating: 4.6,
    reviewCount: 22,
    reviews: [],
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
    rating: 4.5,
    reviewCount: 17,
    reviews: [],
  },
  {
    id: 12,
    name: "Ube Halaya",
    description: "Purple yam pudding, creamy and naturally vibrant in color.",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop&crop=center",
    category: "kakanin",
    rating: 4.8,
    reviewCount: 29,
    reviews: [],
  },
];
class v {
  constructor() {
    c(this, "cart", []);
    c(this, "currentUser", null);
    c(this, "isDarkMode", !1);
    c(this, "orders", []);
    this.loadState(), this.initializeDarkMode();
  }
  addToCart(t, e = 1) {
    const i = this.cart.find((s) => s.product.id === t.id);
    i ? (i.quantity += e) : this.cart.push({ product: t, quantity: e }),
      this.saveState(),
      this.updateCartDisplay(),
      this.showNotification(`Added ${t.name} to cart!`, "success");
  }
  removeFromCart(t) {
    (this.cart = this.cart.filter((e) => e.product.id !== t)),
      this.saveState(),
      this.updateCartDisplay(),
      this.showNotification("Item removed from cart", "warning");
  }
  updateQuantity(t, e) {
    const i = this.cart.find((s) => s.product.id === t);
    i &&
      ((i.quantity = Math.max(0, e)),
      i.quantity === 0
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
  createOrder(t, e) {
    const i = {
      id: "KK" + Date.now().toString().slice(-8),
      items: [...this.cart],
      total: this.getCartTotal(),
      status: "pending",
      date: new Date().toISOString(),
      deliveryInfo: t,
      paymentMethod: e,
    };
    return (
      this.orders.unshift(i),
      this.clearCart(),
      this.saveState(),
      setTimeout(() => this.updateOrderStatus(i.id, "preparing"), 2e3),
      setTimeout(() => this.updateOrderStatus(i.id, "delivered"), 8e3),
      i
    );
  }
  updateOrderStatus(t, e) {
    const i = this.orders.find((s) => s.id === t);
    i &&
      ((i.status = e),
      this.saveState(),
      this.renderOrders(),
      this.showNotification(`Order ${t} is now ${e}`, "success"));
  }
  getOrders() {
    return this.orders;
  }
  addReview(t, e) {
    const i = u.find((s) => s.id === t);
    if (i) {
      const s = {
        id: Date.now(),
        productId: t,
        date: new Date().toLocaleDateString(),
        ...e,
      };
      i.reviews.unshift(s),
        (i.reviewCount = i.reviews.length),
        (i.rating =
          i.reviews.reduce((a, r) => a + r.rating, 0) / i.reviews.length),
        this.showNotification("Review submitted successfully!", "success");
    }
  }
  login(t) {
    (this.currentUser = t),
      this.saveState(),
      this.updateAuthDisplay(),
      this.showNotification(`Welcome back, ${t.name}!`, "success");
  }
  logout() {
    (this.currentUser = null),
      this.saveState(),
      this.updateAuthDisplay(),
      this.showNotification("Logged out successfully", "success");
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
      orders: this.orders,
    };
    localStorage.setItem("kapeKalakalState", JSON.stringify(t));
  }
  loadState() {
    const t = localStorage.getItem("kapeKalakalState");
    if (t) {
      const e = JSON.parse(t);
      (this.cart = e.cart || []),
        (this.currentUser = e.currentUser || null),
        (this.isDarkMode = e.isDarkMode || !1),
        (this.orders = e.orders || []);
    }
  }
  updateCartDisplay() {
    const t = document.getElementById("cart-count"),
      e = document.getElementById("cart-total");
    t &&
      (t.textContent = this.cart
        .reduce((i, s) => i + s.quantity, 0)
        .toString()),
      e && (e.textContent = this.getCartTotal().toFixed(2)),
      this.renderCartItems();
  }
  updateAuthDisplay() {
    const t = document.getElementById("login-btn"),
      e = document.getElementById("logout-btn"),
      i = document.getElementById("user-greeting"),
      s = document.getElementById("user-name"),
      a = document.getElementById("orders-link");
    this.currentUser
      ? (t == null || t.classList.add("hidden"),
        e == null || e.classList.remove("hidden"),
        a == null || a.classList.remove("hidden"),
        i == null || i.classList.remove("hidden"),
        s && (s.textContent = this.currentUser.name),
        setTimeout(() => {
          i == null || i.classList.add("hidden");
        }, 3e3))
      : (t == null || t.classList.remove("hidden"),
        e == null || e.classList.add("hidden"),
        a == null || a.classList.add("hidden"),
        i == null || i.classList.add("hidden"));
  }
  showNotification(t, e = "success") {
    const i = document.getElementById("notification-toast"),
      s = document.getElementById("notification-message");
    i &&
      s &&
      ((s.textContent = t),
      (i.className = `notification-toast ${e}`),
      i.classList.remove("hidden"),
      setTimeout(() => {
        i.classList.add("hidden");
      }, 3e3));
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
  renderOrders() {
    const t = document.getElementById("orders-list");
    if (t) {
      if (this.orders.length === 0) {
        t.innerHTML = `
        <div class="empty-cart">
          <h3>No orders yet</h3>
          <p>Your order history will appear here after you make your first purchase.</p>
          <button class="btn-cta" data-page="shop">Start Shopping</button>
        </div>
      `;
        return;
      }
      t.innerHTML = this.orders
        .map(
          (e) => `
      <div class="order-item">
        <div class="order-header">
          <div>
            <div class="order-id">Order #${e.id}</div>
            <div class="order-date">${new Date(
              e.date
            ).toLocaleDateString()}</div>
          </div>
          <span class="order-status ${
            e.status
          }">${e.status.toUpperCase()}</span>
        </div>
        <div class="order-items">
          ${e.items
            .map(
              (i) => `
            <div class="order-item-row">
              <span>${i.product.name} x${i.quantity}</span>
              <span>₱${(i.product.price * i.quantity).toFixed(2)}</span>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="order-total">Total: ₱${e.total.toFixed(2)}</div>
      </div>
    `
        )
        .join("");
    }
  }
}
class f {
  constructor() {
    c(this, "searchInput");
    c(this, "searchSuggestions");
    c(this, "currentSearchTerm", "");
    (this.searchInput = document.getElementById("product-search")),
      (this.searchSuggestions = document.getElementById("search-suggestions")),
      this.initializeSearch();
  }
  initializeSearch() {
    !this.searchInput ||
      !this.searchSuggestions ||
      (this.searchInput.addEventListener("input", (t) => {
        const e = t.target;
        (this.currentSearchTerm = e.value.toLowerCase().trim()),
          this.currentSearchTerm.length > 0
            ? this.showSuggestions()
            : this.hideSuggestions();
      }),
      this.searchInput.addEventListener("blur", () => {
        setTimeout(() => this.hideSuggestions(), 150);
      }),
      this.searchInput.addEventListener("focus", () => {
        this.currentSearchTerm.length > 0 && this.showSuggestions();
      }));
  }
  showSuggestions() {
    const t = u.filter(
      (e) =>
        e.name.toLowerCase().includes(this.currentSearchTerm) ||
        e.description.toLowerCase().includes(this.currentSearchTerm) ||
        e.category.toLowerCase().includes(this.currentSearchTerm)
    );
    t.length === 0
      ? (this.searchSuggestions.innerHTML = `
        <div class="search-suggestion">
          <span>No products found for "${this.currentSearchTerm}"</span>
        </div>
      `)
      : ((this.searchSuggestions.innerHTML = t
          .slice(0, 5)
          .map(
            (e) => `
        <div class="search-suggestion" data-product-id="${e.id}">
          <img src="${e.image}" alt="${e.name}" class="suggestion-image">
          <div class="suggestion-info">
            <div class="suggestion-name">${e.name}</div>
            <div class="suggestion-price">₱${e.price.toFixed(2)}</div>
          </div>
        </div>
      `
          )
          .join("")),
        this.searchSuggestions
          .querySelectorAll(".search-suggestion")
          .forEach((e) => {
            e.addEventListener("click", (i) => {
              const s = Number.parseInt(
                i.currentTarget.getAttribute("data-product-id") || "0"
              );
              s && this.selectProduct(s);
            });
          })),
      this.searchSuggestions.classList.remove("hidden");
  }
  hideSuggestions() {
    this.searchSuggestions.classList.add("hidden");
  }
  selectProduct(t) {
    const e = u.find((i) => i.id === t);
    if (e) {
      (this.searchInput.value = e.name), this.hideSuggestions();
      const i = window.kapeKalakalApp;
      i && i.showProductModal(e);
    }
  }
}
class w {
  constructor() {
    c(this, "currentPage", "home");
    this.initializeNavigation();
  }
  initializeNavigation() {
    document.addEventListener("click", (t) => {
      const i = t.target.getAttribute("data-page");
      i && (t.preventDefault(), this.navigateTo(i));
    }),
      window.addEventListener("popstate", (t) => {
        var e;
        (e = t.state) != null && e.page && this.navigateTo(t.state.page, !1);
      });
  }
  navigateTo(t, e = !0) {
    const i = document.getElementById(`${this.currentPage}-page`);
    i == null || i.classList.remove("active");
    const s = document.getElementById(`${t}-page`);
    s == null || s.classList.add("active");
    for (const a of document.querySelectorAll(".nav-link"))
      a.classList.remove("active"),
        a.getAttribute("data-page") === t && a.classList.add("active");
    (this.currentPage = t), e && history.pushState({ page: t }, "", `#${t}`);
  }
}
class y {
  constructor() {
    c(this, "currentFilter", "all");
    this.renderProducts(), this.initializeFilters();
  }
  initializeFilters() {
    document.addEventListener("click", (t) => {
      const i = t.target.getAttribute("data-filter");
      i &&
        ((this.currentFilter = i),
        this.updateFilterButtons(),
        this.renderProducts());
    });
  }
  updateFilterButtons() {
    for (const t of document.querySelectorAll(".filter-btn"))
      t.classList.remove("active"),
        t.getAttribute("data-filter") === this.currentFilter &&
          t.classList.add("active");
  }
  renderProducts() {
    const t = document.getElementById("products-grid");
    if (!t) return;
    const e =
      this.currentFilter === "all"
        ? u
        : u.filter((i) => i.category === this.currentFilter);
    t.innerHTML = e
      .map(
        (i) => `
      <div class="product-card" data-category="${
        i.category
      }" data-product-id="${i.id}">
        <img src="${i.image}" alt="${i.name}" class="product-image">
        <div class="product-info">
          <h3 class="product-name">${i.name}</h3>
          <p class="product-description">${i.description}</p>
          <div class="product-rating">
            <span class="stars">${"★".repeat(Math.floor(i.rating))}${"☆".repeat(
          5 - Math.floor(i.rating)
        )}</span>
            <span class="rating-text">${i.rating.toFixed(1)} (${
          i.reviewCount
        } reviews)</span>
          </div>
          <div class="product-price">₱${i.price.toFixed(2)}</div>
          <button class="add-to-cart-btn" data-product-id="${
            i.id
          }">Add to Cart</button>
        </div>
      </div>
    `
      )
      .join("");
  }
}
class b {
  constructor() {
    c(this, "store");
    c(this, "pageManager");
    c(this, "productManager");
    c(this, "searchManager");
    (this.store = new v()),
      (this.pageManager = new w()),
      (this.productManager = new y()),
      (this.searchManager = new f()),
      this.initializeEventListeners(),
      this.store.updateCartDisplay(),
      this.store.updateAuthDisplay(),
      this.store.renderOrders(),
      (window.kapeKalakalApp = this);
  }
  get productDisplay() {
    return this.productManager;
  }
  get searchDisplay() {
    return this.searchManager;
  }
  showProductModal(t) {
    const e = document.getElementById("product-modal"),
      i = document.getElementById("product-details");
    e &&
      i &&
      ((i.innerHTML = `
        <div class="product-detail-image-container">
          <img src="${t.image}" alt="${t.name}" class="product-detail-image">
        </div>
        <div class="product-detail-info">
          <h2>${t.name}</h2>
          <div class="product-rating">
            <span class="stars">${"★".repeat(Math.floor(t.rating))}${"☆".repeat(
        5 - Math.floor(t.rating)
      )}</span>
            <span class="rating-text">${t.rating.toFixed(1)} (${
        t.reviewCount
      } reviews)</span>
          </div>
          <div class="product-detail-price">₱${t.price.toFixed(2)}</div>
          <p class="product-detail-description">${t.description}</p>
          <div class="product-actions">
            <button class="add-to-cart-btn" data-product-id="${
              t.id
            }">Add to Cart</button>
            <button class="write-review-btn" data-product-id="${
              t.id
            }">Write Review</button>
          </div>
        </div>
        <div class="reviews-section">
          <div class="reviews-header">
            <h3>Customer Reviews</h3>
          </div>
          <div class="reviews-summary">
            <div class="average-rating">${t.rating.toFixed(1)}</div>
            <div>
              <div class="stars">${"★".repeat(
                Math.floor(t.rating)
              )}${"☆".repeat(5 - Math.floor(t.rating))}</div>
              <div class="rating-text">Based on ${t.reviewCount} reviews</div>
            </div>
          </div>
          <div class="reviews-list">
            ${t.reviews
              .map(
                (s) => `
              <div class="review-item">
                <div class="review-header">
                  <span class="review-author">${s.author}</span>
                  <span class="review-date">${s.date}</span>
                </div>
                <div class="review-rating">
                  <span class="stars">${"★".repeat(s.rating)}${"☆".repeat(
                  5 - s.rating
                )}</span>
                </div>
                <div class="review-title">${s.title}</div>
                <div class="review-text">${s.text}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `),
      e.classList.add("show"));
  }
  initializeEventListeners() {
    document.addEventListener("click", (s) => {
      const a = s.target,
        r = a.closest(".product-card");
      if (r && !a.classList.contains("add-to-cart-btn")) {
        const o = Number.parseInt(r.getAttribute("data-product-id") || "0"),
          n = u.find((l) => l.id === o);
        n && this.showProductModal(n);
      }
    }),
      document.addEventListener("click", (s) => {
        const a = s.target;
        if (a.classList.contains("add-to-cart-btn")) {
          const r = Number.parseInt(a.getAttribute("data-product-id") || "0"),
            o = u.find((n) => n.id === r);
          o && this.store.addToCart(o);
        }
      }),
      document.addEventListener("click", (s) => {
        const a = s.target;
        if (a.classList.contains("write-review-btn")) {
          if (!this.store.getCurrentUser()) {
            this.store.showNotification(
              "Please login to write a review",
              "warning"
            );
            return;
          }
          const r = Number.parseInt(a.getAttribute("data-product-id") || "0");
          this.showReviewModal(r);
        }
      }),
      document.addEventListener("click", (s) => {
        const a = s.target;
        if (a.classList.contains("quantity-btn")) {
          const r = a.getAttribute("data-action"),
            o = Number.parseInt(a.getAttribute("data-product-id") || "0"),
            n = this.store.getCart().find((l) => l.product.id === o);
          n &&
            (r === "increase"
              ? this.store.updateQuantity(o, n.quantity + 1)
              : r === "decrease" &&
                this.store.updateQuantity(o, n.quantity - 1));
        }
        if (a.classList.contains("remove-item-btn")) {
          const r = Number.parseInt(a.getAttribute("data-product-id") || "0");
          this.store.removeFromCart(r);
        }
      });
    const t = document.getElementById("dark-mode-toggle");
    t == null ||
      t.addEventListener("click", () => {
        this.store.toggleDarkMode();
      }),
      document.addEventListener("click", (s) => {
        var r, o, n;
        const a = s.target;
        (a.classList.contains("close") ||
          a.classList.contains("product-close")) &&
          ((r = document.getElementById("product-modal")) == null ||
            r.classList.remove("show")),
          a.classList.contains("review-close") &&
            ((o = document.getElementById("review-modal")) == null ||
              o.classList.remove("show")),
          a.classList.contains("checkout-close") &&
            ((n = document.getElementById("checkout-modal")) == null ||
              n.classList.remove("show"));
      }),
      document.addEventListener("click", (s) => {
        var r, o, n;
        const a = s.target;
        a.id === "product-modal" &&
          ((r = document.getElementById("product-modal")) == null ||
            r.classList.remove("show")),
          a.id === "review-modal" &&
            ((o = document.getElementById("review-modal")) == null ||
              o.classList.remove("show")),
          a.id === "checkout-modal" &&
            ((n = document.getElementById("checkout-modal")) == null ||
              n.classList.remove("show"));
      }),
      this.initializeLogin(),
      this.initializeReviewSystem(),
      this.initializeCheckout();
    const e = document.getElementById("logout-btn");
    e == null ||
      e.addEventListener("click", () => {
        this.store.logout();
      });
    const i = document.getElementById("checkout-btn");
    i == null ||
      i.addEventListener("click", () => {
        this.showCheckoutModal();
      });
  }
  initializeLogin() {
    const t = document.getElementById("login-btn"),
      e = document.getElementById("login-modal"),
      i = document.querySelector(".close"),
      s = document.getElementById("login-form");
    t == null ||
      t.addEventListener("click", () => {
        e == null || e.classList.add("show");
      }),
      i == null ||
        i.addEventListener("click", () => {
          e == null || e.classList.remove("show");
        }),
      window.addEventListener("click", (a) => {
        a.target === e && (e == null || e.classList.remove("show"));
      }),
      s == null ||
        s.addEventListener("submit", (a) => {
          a.preventDefault();
          const r = new FormData(s),
            o = r.get("email"),
            n = r.get("password");
          if (o && n) {
            const l = o
              .split("@")[0]
              .replace(/[._]/g, " ")
              .replace(/\b\w/g, (h) => h.toUpperCase());
            this.store.login({ name: l, email: o }),
              e == null || e.classList.remove("show"),
              s.reset();
          }
        });
  }
  initializeReviewSystem() {
    const t = document.getElementById("review-form"),
      e = document.querySelectorAll("#review-stars .star");
    let i = 0;
    e.forEach((s) => {
      s.addEventListener("mouseover", () => {
        const a = Number.parseInt(s.getAttribute("data-rating") || "0");
        this.highlightStars(a);
      }),
        s.addEventListener("mouseout", () => {
          this.highlightStars(i);
        }),
        s.addEventListener("click", () => {
          i = Number.parseInt(s.getAttribute("data-rating") || "0");
          const a = document.getElementById("review-rating");
          a && (a.value = i.toString()), this.highlightStars(i);
        });
    }),
      t == null ||
        t.addEventListener("submit", (s) => {
          var h;
          s.preventDefault();
          const a = new FormData(t),
            r = Number.parseInt(a.get("rating")),
            o = a.get("title"),
            n = a.get("text"),
            l = this.store.getCurrentUser();
          if (l && r && o && n) {
            const g = Number.parseInt(t.getAttribute("data-product-id") || "0");
            this.store.addReview(g, {
              author: l.name,
              rating: r,
              title: o,
              text: n,
            }),
              (h = document.getElementById("review-modal")) == null ||
                h.classList.remove("show"),
              t.reset(),
              (i = 0),
              this.highlightStars(0);
          }
        });
  }
  highlightStars(t) {
    document.querySelectorAll("#review-stars .star").forEach((i, s) => {
      s < t ? i.classList.add("active") : i.classList.remove("active");
    });
  }
  showReviewModal(t) {
    const e = document.getElementById("review-modal"),
      i = document.getElementById("review-form");
    e &&
      i &&
      (i.setAttribute("data-product-id", t.toString()),
      e.classList.add("show"));
  }
  initializeCheckout() {
    const t = document.getElementById("checkout-form"),
      e = document.getElementById("place-order-btn");
    e == null ||
      e.addEventListener("click", () => {
        var o;
        if (!this.store.getCurrentUser()) {
          this.store.showNotification(
            "Please login to place an order",
            "warning"
          );
          return;
        }
        if (this.store.getCart().length === 0) {
          this.store.showNotification("Your cart is empty!", "warning");
          return;
        }
        const i = new FormData(t),
          s = document.querySelector('input[name="payment"]:checked'),
          a = {
            name: i.get("name"),
            phone: i.get("phone"),
            address: i.get("address"),
            notes: i.get("notes"),
          };
        if (!a.name || !a.phone || !a.address) {
          this.store.showNotification(
            "Please fill in all required delivery information",
            "warning"
          );
          return;
        }
        const r = this.store.createOrder(
          a,
          (s == null ? void 0 : s.value) || "gcash"
        );
        (o = document.getElementById("checkout-modal")) == null ||
          o.classList.remove("show"),
          t.reset(),
          this.store.showNotification(
            `Order ${r.id} placed successfully! Thank you for your order.`,
            "success"
          ),
          this.pageManager.navigateTo("orders");
      });
  }
  showCheckoutModal() {
    if (this.store.getCart().length === 0) {
      this.store.showNotification("Your cart is empty!", "warning");
      return;
    }
    if (!this.store.getCurrentUser()) {
      this.store.showNotification("Please login to checkout", "warning");
      return;
    }
    const t = document.getElementById("checkout-modal"),
      e = document.getElementById("checkout-items"),
      i = document.getElementById("checkout-total");
    t &&
      e &&
      i &&
      ((e.innerHTML = this.store
        .getCart()
        .map(
          (s) => `
        <div class="checkout-item">
          <span>${s.product.name} x${s.quantity}</span>
          <span>₱${(s.product.price * s.quantity).toFixed(2)}</span>
        </div>
      `
        )
        .join("")),
      (i.textContent = this.store.getCartTotal().toFixed(2)),
      t.classList.add("show"));
  }
}
document.addEventListener("DOMContentLoaded", () => {
  new b();
});
