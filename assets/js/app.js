const products = [
  {
    id: "linen-set",
    name: "Lagos Linen Co-ord",
    category: "Sets",
    price: 68000,
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Olive"],
    stock: 18,
    badge: "New"
  },
  {
    id: "ankara-midi",
    name: "Ankara Midi Dress",
    category: "Dresses",
    price: 52000,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=80",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Coral", "Black"],
    stock: 9,
    badge: "Hot"
  },
  {
    id: "denim-jacket",
    name: "Cropped Denim Jacket",
    category: "Outerwear",
    price: 74000,
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L"],
    colors: ["Denim", "Black"],
    stock: 6,
    badge: "Limited"
  },
  {
    id: "silk-blouse",
    name: "Soft Silk Blouse",
    category: "Tops",
    price: 39000,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cream", "Wine"],
    stock: 22,
    badge: "Restocked"
  },
  {
    id: "wide-leg",
    name: "Wide-leg Tailored Pants",
    category: "Bottoms",
    price: 46000,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Stone"],
    stock: 13,
    badge: "Workwear"
  },
  {
    id: "resort-shirt",
    name: "Printed Resort Shirt",
    category: "Tops",
    price: 34000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    sizes: ["M", "L", "XL"],
    colors: ["Sage", "White"],
    stock: 3,
    badge: "Low stock"
  },
  {
    id: "maxi-skirt",
    name: "Flow Maxi Skirt",
    category: "Bottoms",
    price: 42000,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Coral", "Cocoa"],
    stock: 11,
    badge: "Edit"
  },
  {
    id: "evening-slip",
    name: "Evening Slip Dress",
    category: "Dresses",
    price: 61000,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L"],
    colors: ["Black", "Wine"],
    stock: 7,
    badge: "Occasion"
  }
];

const orders = [
  { id: "BIG-2407", customer: "Amara O.", item: "Lagos Linen Co-ord", total: 68000, status: "Processing", time: "10:24 AM" },
  { id: "BIG-2406", customer: "Bisi A.", item: "Evening Slip Dress", total: 61000, status: "Paid", time: "09:18 AM" },
  { id: "BIG-2405", customer: "Tomi K.", item: "Printed Resort Shirt", total: 34000, status: "Delivered", time: "Yesterday" },
  { id: "BIG-2404", customer: "Nora E.", item: "Cropped Denim Jacket", total: 74000, status: "Processing", time: "Yesterday" },
  { id: "BIG-2403", customer: "Ada M.", item: "Ankara Midi Dress", total: 52000, status: "Paid", time: "Sat" }
];

const customers = [
  { name: "Amara O.", location: "Lekki", spend: 204000, orders: 3, tag: "VIP" },
  { name: "Bisi A.", location: "Ikeja", spend: 141000, orders: 2, tag: "Repeat" },
  { name: "Tomi K.", location: "Surulere", spend: 92000, orders: 2, tag: "Pickup" },
  { name: "Nora E.", location: "Abuja", spend: 74000, orders: 1, tag: "New" }
];

const customerStories = [
  { label: "Styling", icon: "bi-stars" },
  { label: "Sizing", icon: "bi-rulers" },
  { label: "Delivery", icon: "bi-truck" },
  { label: "Restock", icon: "bi-bag-plus" }
];

const customerChatMessages = [
  { from: "brand", text: "Hi Amara. Need sizing, styling, or delivery help?", time: "10:12 AM" },
  { from: "me", text: "Can you help me style the linen set?", time: "10:13 AM" },
  { from: "brand", text: "Yes. Wear it with neutral sandals, gold hoops, and a small clutch.", time: "10:14 AM", productId: "linen-set" }
];

const adminThreads = [
  {
    id: "ig-amara",
    customer: "Amara O.",
    handle: "@amara.olu",
    channel: "Instagram",
    avatar: "AO",
    status: "VIP",
    unread: 2,
    productId: "linen-set",
    last: "Is medium true to size?",
    time: "2m",
    messages: [
      { from: "customer", text: "Hi, I saw the linen co-ord on your story.", time: "10:20 AM" },
      { from: "customer", text: "Is medium true to size?", time: "10:21 AM" },
      { from: "admin", text: "Yes, medium fits UK 10-12. I can reserve one for you.", time: "10:22 AM" }
    ]
  },
  {
    id: "wa-bisi",
    customer: "Bisi A.",
    handle: "WhatsApp",
    channel: "WhatsApp",
    avatar: "BA",
    status: "Repeat",
    unread: 1,
    productId: "evening-slip",
    last: "Can this arrive today?",
    time: "8m",
    messages: [
      { from: "customer", text: "Can this arrive today?", time: "10:04 AM" },
      { from: "admin", text: "Yes. Same-day Lagos delivery is available before 3 PM.", time: "10:06 AM" }
    ]
  },
  {
    id: "ig-tomi",
    customer: "Tomi K.",
    handle: "@tomi.k",
    channel: "Instagram",
    avatar: "TK",
    status: "Pickup",
    unread: 0,
    productId: "resort-shirt",
    last: "I want pickup tomorrow.",
    time: "26m",
    messages: [
      { from: "customer", text: "I want pickup tomorrow.", time: "9:42 AM" },
      { from: "admin", text: "Done. Your pickup slot is 12 PM-4 PM.", time: "9:45 AM" }
    ]
  }
];

const sales = [
  { day: "Mon", value: 120000 },
  { day: "Tue", value: 185000 },
  { day: "Wed", value: 142000 },
  { day: "Thu", value: 218000 },
  { day: "Fri", value: 265000 },
  { day: "Sat", value: 312000 },
  { day: "Sun", value: 174000 }
];

const swatchMap = {
  Black: "#171717",
  White: "#f7f7f7",
  Olive: "#66704f",
  Coral: "#d94f3d",
  Denim: "#3454d1",
  Cream: "#efe6d2",
  Wine: "#6f1d35",
  Stone: "#a7a5a0",
  Sage: "#9caf88",
  Cocoa: "#6b4f3f"
};

const navItems = {
  customer: [
    { view: "home", label: "Home", icon: "bi-house" },
    { view: "shop", label: "Shop", icon: "bi-grid" },
    { view: "customer-chat", label: "Chat", icon: "bi-chat-dots" },
    { view: "cart", label: "Bag", icon: "bi-bag" },
    { view: "checkout", label: "Pay", icon: "bi-credit-card" }
  ],
  admin: [
    { view: "dashboard", label: "Today", icon: "bi-speedometer2" },
    { view: "products", label: "Stock", icon: "bi-tags" },
    { view: "orders", label: "Orders", icon: "bi-receipt" },
    { view: "customers", label: "Clients", icon: "bi-people" },
    { view: "admin-chat", label: "Inbox", icon: "bi-inboxes" }
  ]
};

const screenTitles = {
  home: "Shop",
  shop: "Collection",
  cart: "Bag",
  checkout: "Checkout",
  "customer-chat": "Chat",
  success: "Confirmed",
  dashboard: "Manager",
  products: "Products",
  orders: "Orders",
  customers: "Customers",
  "admin-chat": "Inbox"
};

const state = {
  mode: "customer",
  view: "home",
  category: "All",
  productSearch: "",
  adminProductSearch: "",
  orderFilter: "All",
  activeAdminThreadId: "ig-amara",
  cart: {
    "linen-set": 1,
    "silk-blouse": 1
  }
};

const money = (value) => `NGN ${value.toLocaleString("en-NG")}`;
const categories = ["All", ...new Set(products.map((product) => product.category))];
const orderFilters = ["All", "Processing", "Paid", "Delivered"];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => (
    {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[char]
  ));
}

function shortTime() {
  return new Date().toLocaleTimeString("en-NG", {
    hour: "numeric",
    minute: "2-digit"
  });
}

function layerController(el, type) {
  if (window.bootstrap && type === "modal" && window.bootstrap.Modal) {
    return window.bootstrap.Modal.getOrCreateInstance(el);
  }

  if (window.bootstrap && type === "offcanvas" && window.bootstrap.Offcanvas) {
    return window.bootstrap.Offcanvas.getOrCreateInstance(el);
  }

  return {
    show() {
      el.classList.add("show");
      el.removeAttribute("aria-hidden");

      if (type === "modal") {
        el.classList.add("d-block");
        el.style.display = "block";
        document.body.classList.add("modal-open");
      }
    },
    hide() {
      el.classList.remove("show", "d-block");
      el.setAttribute("aria-hidden", "true");

      if (type === "modal") {
        el.style.display = "none";
        document.body.classList.remove("modal-open");
      }
    }
  };
}

function productById(id) {
  return products.find((product) => product.id === id);
}

function cartEntries() {
  return Object.entries(state.cart)
    .map(([id, qty]) => ({ product: productById(id), qty }))
    .filter((entry) => entry.product && entry.qty > 0);
}

function cartCount() {
  return cartEntries().reduce((sum, entry) => sum + entry.qty, 0);
}

function cartSubtotal() {
  return cartEntries().reduce((sum, entry) => sum + entry.product.price * entry.qty, 0);
}

function cartDelivery() {
  return cartCount() > 0 ? 3500 : 0;
}

function routeTo(view) {
  const isAdminView = navItems.admin.some((item) => item.view === view);
  const isCustomerView = navItems.customer.some((item) => item.view === view);
  const nextMode = isAdminView ? "admin" : isCustomerView ? "customer" : state.mode;

  if (nextMode !== state.mode) {
    state.mode = nextMode;
    state.view = view;
  } else {
    state.view = view;
  }

  if (view === "checkout" && cartCount() === 0) {
    state.view = "cart";
  }

  syncPanels();
}

function setMode(mode) {
  state.mode = mode;
  state.view = mode === "customer" ? "home" : "dashboard";
  syncPanels();
}

function syncPanels() {
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.mode === state.mode);
  });

  document.querySelectorAll(".mode-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.modePanel === state.mode);
  });

  document.querySelectorAll(`[data-mode-panel="${state.mode}"] .view`).forEach((view) => {
    view.classList.toggle("active", view.dataset.view === state.view);
  });

  document.getElementById("screenTitle").textContent = screenTitles[state.view] || "Preview";
  renderBottomNav();
  renderAll();
  document.getElementById("appMain").scrollTo({ top: 0, behavior: "smooth" });
}

function productCard(product) {
  return `
    <article class="product-card">
      <button class="product-media border-0 p-0 w-100" type="button" data-product-id="${product.id}" aria-label="View ${product.name}">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-badge">${product.badge}</span>
      </button>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="price-row">
          <strong>${money(product.price)}</strong>
          <button class="add-mini" type="button" data-add-product-id="${product.id}" aria-label="Add ${product.name} to bag">
            <i class="bi bi-plus-lg" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCategoryChips(targetId) {
  const target = document.getElementById(targetId);
  target.innerHTML = categories
    .map((category) => `
      <button class="chip ${state.category === category ? "active" : ""}" type="button" data-category="${category}">
        ${category}
      </button>
    `)
    .join("");
}

function filteredProducts() {
  const query = state.productSearch.trim().toLowerCase();
  return products.filter((product) => {
    const matchesCategory = state.category === "All" || product.category === state.category;
    const matchesSearch = !query || `${product.name} ${product.category} ${product.colors.join(" ")}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  renderCategoryChips("homeCategoryChips");
  renderCategoryChips("shopCategoryChips");

  document.getElementById("featuredGrid").innerHTML = products.slice(0, 4).map(productCard).join("");

  const productGrid = document.getElementById("productGrid");
  const matches = filteredProducts();
  productGrid.innerHTML = matches.length
    ? matches.map(productCard).join("")
    : `<div class="empty-state">No matching pieces.</div>`;

  const cartIconBadge = document.getElementById("cartIconBadge");
  if (cartIconBadge) {
    cartIconBadge.textContent = cartCount();
  }
}

function renderCart() {
  const entries = cartEntries();
  const cartItems = document.getElementById("cartItems");

  if (!entries.length) {
    cartItems.innerHTML = `
      <div class="empty-state">
        <div>
          <i class="bi bi-bag" aria-hidden="true"></i>
          <p>Your bag is empty.</p>
        </div>
      </div>
    `;
  } else {
    cartItems.innerHTML = entries
      .map(({ product, qty }) => `
        <article class="cart-item">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div>
            <h3>${product.name}</h3>
            <p>${product.category} . ${product.sizes.join("/")}</p>
            <div class="cart-controls">
              <strong>${money(product.price * qty)}</strong>
              <div class="stepper" aria-label="Quantity for ${product.name}">
                <button type="button" data-cart-action="decrease" data-cart-id="${product.id}" aria-label="Decrease quantity">
                  <i class="bi bi-dash" aria-hidden="true"></i>
                </button>
                <span>${qty}</span>
                <button type="button" data-cart-action="increase" data-cart-id="${product.id}" aria-label="Increase quantity">
                  <i class="bi bi-plus" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </div>
        </article>
      `)
      .join("");
  }

  renderTotals("cartTotals");
  renderCheckoutSummary();
  renderCartPreview();
}

function renderTotals(targetId) {
  const target = document.getElementById(targetId);
  const subtotal = cartSubtotal();
  const delivery = cartDelivery();
  const total = subtotal + delivery;

  target.innerHTML = `
    <div class="cart-summary-row">
      <span class="muted-text">Subtotal</span>
      <strong>${money(subtotal)}</strong>
    </div>
    <div class="cart-summary-row">
      <span class="muted-text">Delivery</span>
      <strong>${money(delivery)}</strong>
    </div>
    <div class="cart-summary-row cart-summary-total">
      <span>Total</span>
      <strong>${money(total)}</strong>
    </div>
    <button class="btn btn-dark w-100 mt-3" type="button" data-route="checkout" ${cartCount() ? "" : "disabled"}>
      Checkout
    </button>
  `;
}

function renderCheckoutSummary() {
  const target = document.getElementById("checkoutSummary");
  const entries = cartEntries();

  if (!entries.length) {
    target.innerHTML = `<p class="muted-text">Add items to continue.</p>`;
    return;
  }

  target.innerHTML = `
    <div class="sheet-items">
      ${entries
        .map(({ product, qty }) => `
          <div class="sheet-item">
            <span>${product.name} x${qty}</span>
            <strong>${money(product.price * qty)}</strong>
          </div>
        `)
        .join("")}
      <div class="cart-summary-row cart-summary-total">
        <span>Total</span>
        <strong>${money(cartSubtotal() + cartDelivery())}</strong>
      </div>
    </div>
  `;
}

function renderCartPreview() {
  const target = document.getElementById("cartPreviewBody");
  const entries = cartEntries();
  target.innerHTML = `
    <div class="sheet-items">
      ${
        entries.length
          ? entries
              .slice(0, 3)
              .map(({ product, qty }) => `
                <div class="sheet-item">
                  <div>
                    <strong>${product.name}</strong>
                    <p class="muted-text">Qty ${qty}</p>
                  </div>
                  <strong>${money(product.price * qty)}</strong>
                </div>
              `)
              .join("")
          : `<p class="muted-text">Your bag is empty.</p>`
      }
      <button class="btn btn-dark w-100 mt-2" type="button" data-route="cart" data-bs-dismiss="offcanvas">
        View bag
      </button>
    </div>
  `;
}

function renderProductModal(product) {
  document.getElementById("productModalContent").innerHTML = `
    <div class="modal-product-media">
      <button type="button" class="btn-close modal-close" data-bs-dismiss="modal" aria-label="Close"></button>
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="modal-product-body">
      <span class="mini-label">${product.category}</span>
      <h2>${product.name}</h2>
      <div class="modal-price">${money(product.price)}</div>
      <div class="option-row" aria-label="Available sizes">
        ${product.sizes.map((size) => `<button class="size-pill" type="button">${size}</button>`).join("")}
      </div>
      <div class="option-row" aria-label="Available colors">
        ${product.colors
          .map((color) => `
            <button class="color-pill" type="button">
              <span class="swatch" style="--swatch: ${swatchMap[color] || "#ddd"}"></span>
              ${color}
            </button>
          `)
          .join("")}
      </div>
      <div class="modal-actions">
        <button class="btn btn-outline-dark" type="button" data-bs-dismiss="modal" aria-label="Close product">
          <i class="bi bi-x-lg" aria-hidden="true"></i>
        </button>
        <button class="btn btn-dark" type="button" data-add-product-id="${product.id}">
          Add to bag
        </button>
      </div>
    </div>
  `;
}

function renderBottomNav() {
  const nav = document.getElementById("bottomNav");
  const items = navItems[state.mode];
  nav.style.gridTemplateColumns = `repeat(${items.length}, 1fr)`;
  nav.innerHTML = items
    .map((item) => `
      <button class="nav-item ${state.view === item.view ? "active" : ""}" type="button" data-route="${item.view}">
        <i class="bi ${item.icon}" aria-hidden="true"></i>
        <span>${item.label}</span>
        ${item.view === "cart" && cartCount() ? `<span class="nav-badge">${cartCount()}</span>` : ""}
        ${item.view === "admin-chat" && unreadCount() ? `<span class="nav-badge">${unreadCount()}</span>` : ""}
      </button>
    `)
    .join("");
}

function renderAdmin() {
  renderAdminMetrics();
  renderSales();
  renderInventory();
  renderAdminProducts();
  renderOrders();
  renderCustomers();
}

function renderAdminMetrics() {
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pending = orders.filter((order) => order.status === "Processing").length;
  const lowStock = products.filter((product) => product.stock <= 6).length;
  const metricData = [
    { label: "Revenue", value: money(revenue), icon: "bi-cash-stack" },
    { label: "Orders", value: orders.length, icon: "bi-bag-check" },
    { label: "Low stock", value: lowStock, icon: "bi-exclamation-triangle" },
    { label: "Pending", value: pending, icon: "bi-truck" }
  ];

  document.getElementById("adminMetrics").innerHTML = metricData
    .map((metric) => `
      <div class="metric-card">
        <i class="bi ${metric.icon}" aria-hidden="true"></i>
        <span>${metric.label}</span>
        <strong>${metric.value}</strong>
      </div>
    `)
    .join("");
}

function renderSales() {
  const max = Math.max(...sales.map((item) => item.value));
  document.getElementById("salesTotal").textContent = money(sales.reduce((sum, item) => sum + item.value, 0));
  document.getElementById("salesBars").innerHTML = sales
    .map((item) => {
      const height = Math.max(28, Math.round((item.value / max) * 118));
      return `
        <div class="bar-wrap">
          <div class="bar" style="--bar-height: ${height}px"></div>
          <span>${item.day}</span>
        </div>
      `;
    })
    .join("");
}

function stockStatus(product) {
  if (product.stock <= 0) return { label: "Out", className: "out" };
  if (product.stock <= 6) return { label: "Low", className: "low" };
  return { label: "Good", className: "good" };
}

function renderInventory() {
  const topProducts = [...products].sort((a, b) => a.stock - b.stock).slice(0, 4);
  document.getElementById("inventorySummary").innerHTML = topProducts
    .map((product) => {
      const status = stockStatus(product);
      const fill = Math.min(100, Math.max(6, product.stock * 4));
      return `
        <div class="inventory-item">
          <div>
            <div class="admin-row-meta">
              <strong>${product.name}</strong>
              <span>${product.stock}</span>
            </div>
            <div class="inventory-track">
              <div class="inventory-fill" style="--fill: ${fill}%"></div>
            </div>
          </div>
          <span class="status-pill ${status.className}">${status.label}</span>
        </div>
      `;
    })
    .join("");
}

function renderAdminProducts() {
  const query = state.adminProductSearch.trim().toLowerCase();
  const matches = products.filter((product) => `${product.name} ${product.category} ${product.colors.join(" ")}`.toLowerCase().includes(query));
  document.getElementById("adminProductList").innerHTML = matches
    .map((product) => {
      const status = stockStatus(product);
      return `
        <article class="admin-row with-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <div>
            <div class="admin-row-header">
              <div>
                <h3>${product.name}</h3>
                <p>${product.category} . ${money(product.price)}</p>
              </div>
              <span class="status-pill ${status.className}">${status.label}</span>
            </div>
            <div class="admin-row-actions">
              <div class="stock-buttons" aria-label="Adjust stock for ${product.name}">
                <button type="button" data-stock-action="decrease" data-stock-id="${product.id}" aria-label="Decrease stock">
                  <i class="bi bi-dash" aria-hidden="true"></i>
                </button>
                <span>${product.stock}</span>
                <button type="button" data-stock-action="increase" data-stock-id="${product.id}" aria-label="Increase stock">
                  <i class="bi bi-plus" aria-hidden="true"></i>
                </button>
              </div>
              <button class="btn btn-sm btn-outline-dark rounded-pill px-3" type="button">Edit</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderOrders() {
  const recent = orders.slice(0, 3);
  document.getElementById("recentOrders").innerHTML = recent.map(orderRowCompact).join("");

  document.getElementById("orderStatusFilters").innerHTML = orderFilters
    .map((filter) => `
      <button class="chip ${state.orderFilter === filter ? "active" : ""}" type="button" data-order-filter="${filter}">
        ${filter}
      </button>
    `)
    .join("");

  const matches = orders.filter((order) => state.orderFilter === "All" || order.status === state.orderFilter);
  document.getElementById("adminOrderList").innerHTML = matches.map(orderRowFull).join("");
}

function statusClass(status) {
  return status.toLowerCase();
}

function orderRowCompact(order) {
  return `
    <article class="admin-row">
      <div class="admin-row-header">
        <div>
          <h3>${order.id}</h3>
          <p>${order.customer} . ${order.item}</p>
        </div>
        <span class="status-pill ${statusClass(order.status)}">${order.status}</span>
      </div>
      <div class="admin-row-meta">
        <span class="muted-text">${order.time}</span>
        <strong>${money(order.total)}</strong>
      </div>
    </article>
  `;
}

function orderRowFull(order) {
  return `
    <article class="admin-row">
      <div class="admin-row-header">
        <div>
          <h3>${order.id}</h3>
          <p>${order.customer} . ${order.item}</p>
        </div>
        <strong>${money(order.total)}</strong>
      </div>
      <div class="admin-row-actions">
        <select class="form-select" data-order-id="${order.id}" aria-label="Status for ${order.id}">
          ${["Processing", "Paid", "Delivered", "Cancelled"]
            .map((status) => `<option value="${status}" ${status === order.status ? "selected" : ""}>${status}</option>`)
            .join("")}
        </select>
        <span class="status-pill ${statusClass(order.status)}">${order.status}</span>
      </div>
    </article>
  `;
}

function renderCustomers() {
  const totalSpend = customers.reduce((sum, customer) => sum + customer.spend, 0);
  const repeat = customers.filter((customer) => customer.orders > 1).length;
  document.getElementById("customerMetrics").innerHTML = `
    <div class="metric-card">
      <i class="bi bi-person-heart" aria-hidden="true"></i>
      <span>Customers</span>
      <strong>${customers.length}</strong>
    </div>
    <div class="metric-card">
      <i class="bi bi-stars" aria-hidden="true"></i>
      <span>Repeat</span>
      <strong>${repeat}</strong>
    </div>
  `;

  document.getElementById("customerList").innerHTML = customers
    .map((customer) => `
      <article class="admin-row">
        <div class="admin-row-header">
          <div>
            <h3>${customer.name}</h3>
            <p>${customer.location} . ${customer.orders} orders</p>
          </div>
          <span class="status-pill paid">${customer.tag}</span>
        </div>
        <div class="admin-row-meta">
          <span class="muted-text">Lifetime value</span>
          <strong>${money(customer.spend)}</strong>
        </div>
      </article>
    `)
    .join("");

  return totalSpend;
}

function unreadCount() {
  return adminThreads.reduce((sum, thread) => sum + thread.unread, 0);
}

function activeAdminThread() {
  return adminThreads.find((thread) => thread.id === state.activeAdminThreadId) || adminThreads[0];
}

function productAttachment(productId) {
  const product = productById(productId);
  if (!product) return "";

  return `
    <div class="chat-product">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div>
        <strong>${product.name}</strong>
        <span>${money(product.price)} . ${product.stock} left</span>
      </div>
    </div>
  `;
}

function messageBubble(message, ownerMap) {
  const side = ownerMap[message.from] || "incoming";
  return `
    <div class="message-row ${side}">
      <div class="message-bubble">
        <p>${escapeHtml(message.text)}</p>
        ${message.productId ? productAttachment(message.productId) : ""}
        <span>${escapeHtml(message.time)}</span>
      </div>
    </div>
  `;
}

function renderCustomerChat() {
  document.getElementById("customerStoryRow").innerHTML = customerStories
    .map((story) => `
      <button class="story-chip" type="button" data-chat-quick="${story.label}">
        <span><i class="bi ${story.icon}" aria-hidden="true"></i></span>
        ${story.label}
      </button>
    `)
    .join("");

  document.getElementById("customerChatPanel").innerHTML = `
    <div class="chat-shell">
      <div class="chat-profile">
        <div class="avatar brand-avatar">BS</div>
        <div>
          <h2>bigstores Stylist</h2>
          <p>Online . replies in minutes</p>
        </div>
        <span class="status-pill paid">Live</span>
      </div>

      <div class="chat-messages">
        ${customerChatMessages.map((message) => messageBubble(message, { me: "outgoing", brand: "incoming" })).join("")}
      </div>

      <div class="quick-replies" aria-label="Quick chat replies">
        <button type="button" data-chat-quick="What size should I pick?">Sizing</button>
        <button type="button" data-chat-quick="Can I get same-day delivery?">Delivery</button>
        <button type="button" data-chat-quick="Show me what matches this">Match it</button>
      </div>

      <form class="chat-composer" id="customerChatForm">
        <input id="customerMessageInput" type="text" placeholder="Message bigstores" autocomplete="off">
        <button type="submit" aria-label="Send message">
          <i class="bi bi-send" aria-hidden="true"></i>
        </button>
      </form>
    </div>
  `;
}

function renderAdminChat() {
  const activeThread = activeAdminThread();
  if (activeThread && state.mode === "admin" && state.view === "admin-chat") {
    activeThread.unread = 0;
  }

  document.getElementById("adminInboxList").innerHTML = adminThreads
    .map((thread) => `
      <button class="inbox-card ${thread.id === activeThread.id ? "active" : ""}" type="button" data-admin-thread-id="${thread.id}">
        <span class="avatar">${thread.avatar}</span>
        <span class="inbox-copy">
          <strong>${escapeHtml(thread.customer)}</strong>
          <small>${escapeHtml(thread.handle)} . ${escapeHtml(thread.time)}</small>
          <span>${escapeHtml(thread.last)}</span>
        </span>
        ${thread.unread ? `<span class="thread-badge">${thread.unread}</span>` : `<i class="bi bi-chevron-right" aria-hidden="true"></i>`}
      </button>
    `)
    .join("");

  document.getElementById("adminChatPanel").innerHTML = `
    <div class="chat-shell admin-chat-shell">
      <div class="chat-profile">
        <div class="avatar">${activeThread.avatar}</div>
        <div>
          <h2>${escapeHtml(activeThread.customer)}</h2>
          <p>${escapeHtml(activeThread.channel)} . ${escapeHtml(activeThread.handle)}</p>
        </div>
        <span class="status-pill paid">${escapeHtml(activeThread.status)}</span>
      </div>

      ${productAttachment(activeThread.productId)}

      <div class="chat-messages">
        ${activeThread.messages.map((message) => messageBubble(message, { admin: "outgoing", customer: "incoming" })).join("")}
      </div>

      <div class="quick-replies" aria-label="Saved admin replies">
        <button type="button" data-admin-reply="Yes, this item is available now.">Available</button>
        <button type="button" data-admin-reply="Same-day Lagos delivery is available before 3 PM.">Delivery</button>
        <button type="button" data-admin-reply="I can reserve this for you for the next 2 hours.">Reserve</button>
      </div>

      <form class="chat-composer" id="adminReplyForm">
        <input id="adminReplyInput" type="text" placeholder="Reply as bigstores" autocomplete="off">
        <button type="submit" aria-label="Send reply">
          <i class="bi bi-send" aria-hidden="true"></i>
        </button>
      </form>
    </div>
  `;

  renderBottomNav();
}

function renderChat() {
  renderCustomerChat();
  renderAdminChat();
}

function renderAll() {
  renderProducts();
  renderCart();
  renderAdmin();
  renderChat();
}

function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  renderAll();
  renderBottomNav();

  const modalEl = document.getElementById("productModal");
  if (modalEl.classList.contains("show")) {
    layerController(modalEl, "modal").hide();
  }

  const cartPreview = layerController(document.getElementById("cartPreview"), "offcanvas");
  cartPreview.show();
}

function sendCustomerMessage(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  customerChatMessages.push({ from: "me", text: trimmed, time: shortTime() });
  customerChatMessages.push({
    from: "brand",
    text: "Got it. I can help with sizing, styling, delivery, or reserving the item.",
    time: shortTime()
  });
  renderCustomerChat();
}

function sendAdminReply(text) {
  const trimmed = text.trim();
  const thread = activeAdminThread();
  if (!trimmed || !thread) return;

  thread.messages.push({ from: "admin", text: trimmed, time: shortTime() });
  thread.last = trimmed;
  thread.time = "now";
  renderAdminChat();
}

document.addEventListener("click", (event) => {
  const dismissButton = event.target.closest("[data-bs-dismiss]");
  if (dismissButton && !window.bootstrap) {
    const layer = dismissButton.closest(".modal, .offcanvas");
    const dismissRoute = dismissButton.closest("[data-route]");
    if (layer) {
      layerController(layer, layer.classList.contains("modal") ? "modal" : "offcanvas").hide();
    }
    if (dismissRoute) {
      routeTo(dismissRoute.dataset.route);
    }
    return;
  }

  const customerQuickButton = event.target.closest("[data-chat-quick]");
  if (customerQuickButton) {
    sendCustomerMessage(customerQuickButton.dataset.chatQuick);
    return;
  }

  const adminThreadButton = event.target.closest("[data-admin-thread-id]");
  if (adminThreadButton) {
    state.activeAdminThreadId = adminThreadButton.dataset.adminThreadId;
    renderAdminChat();
    return;
  }

  const adminReplyButton = event.target.closest("[data-admin-reply]");
  if (adminReplyButton) {
    sendAdminReply(adminReplyButton.dataset.adminReply);
    return;
  }

  const modeButton = event.target.closest("[data-mode]");
  if (modeButton) {
    setMode(modeButton.dataset.mode);
    return;
  }

  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    routeTo(routeButton.dataset.route);
    return;
  }

  const categoryButton = event.target.closest("[data-category]");
  if (categoryButton) {
    state.category = categoryButton.dataset.category;
    if (state.mode === "customer") {
      state.view = "shop";
    }
    syncPanels();
    return;
  }

  const orderFilterButton = event.target.closest("[data-order-filter]");
  if (orderFilterButton) {
    state.orderFilter = orderFilterButton.dataset.orderFilter;
    renderOrders();
    return;
  }

  const productButton = event.target.closest("[data-product-id]");
  if (productButton) {
    const product = productById(productButton.dataset.productId);
    if (product) {
      renderProductModal(product);
      layerController(document.getElementById("productModal"), "modal").show();
    }
    return;
  }

  const addButton = event.target.closest("[data-add-product-id]");
  if (addButton) {
    addToCart(addButton.dataset.addProductId);
    return;
  }

  const cartButton = event.target.closest("[data-cart-action]");
  if (cartButton) {
    const id = cartButton.dataset.cartId;
    if (cartButton.dataset.cartAction === "increase") {
      state.cart[id] = (state.cart[id] || 0) + 1;
    } else {
      state.cart[id] = Math.max(0, (state.cart[id] || 0) - 1);
      if (!state.cart[id]) {
        delete state.cart[id];
      }
    }
    renderAll();
    renderBottomNav();
    return;
  }

  const stockButton = event.target.closest("[data-stock-action]");
  if (stockButton) {
    const product = productById(stockButton.dataset.stockId);
    if (product) {
      product.stock += stockButton.dataset.stockAction === "increase" ? 1 : -1;
      product.stock = Math.max(0, product.stock);
      renderAdmin();
    }
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "customerChatForm") {
    event.preventDefault();
    const input = document.getElementById("customerMessageInput");
    sendCustomerMessage(input.value);
    return;
  }

  if (event.target.id === "adminReplyForm") {
    event.preventDefault();
    const input = document.getElementById("adminReplyInput");
    sendAdminReply(input.value);
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "productSearch") {
    state.productSearch = event.target.value;
    renderProducts();
  }

  if (event.target.id === "adminProductSearch") {
    state.adminProductSearch = event.target.value;
    renderAdminProducts();
  }
});

document.addEventListener("change", (event) => {
  const select = event.target.closest("[data-order-id]");
  if (!select) return;

  const order = orders.find((item) => item.id === select.dataset.orderId);
  if (order) {
    order.status = select.value;
    renderAdmin();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".payment-pill").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".payment-pill").forEach((pill) => pill.classList.remove("active"));
      button.classList.add("active");
    });
  });

  document.getElementById("placeOrderButton").addEventListener("click", () => {
    if (!cartCount()) {
      routeTo("cart");
      return;
    }

    Object.keys(state.cart).forEach((id) => delete state.cart[id]);
    routeTo("success");
  });

  syncPanels();
});
