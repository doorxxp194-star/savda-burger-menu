let cart = JSON.parse(localStorage.getItem("savdaCart") || "[]");
const quantities = {};
let selectedCategory = "الكل";

const categoriesContainer = document.getElementById("categories");
const productsGrid = document.getElementById("productsGrid");
const categoryTitle = document.getElementById("categoryTitle");
const productsCount = document.getElementById("productsCount");

const desktopCartBtn = document.getElementById("desktopCartBtn");
const mobileCartBtn = document.getElementById("mobileCartBtn");
const desktopCartCount = document.getElementById("desktopCartCount");
const mobileCartCount = document.getElementById("mobileCartCount");
const mobileCartTotal = document.getElementById("mobileCartTotal");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItems = document.getElementById("cartItems");
const cartItemsCount = document.getElementById("cartItemsCount");
const totalPrice = document.getElementById("totalPrice");
const clearCartBtn = document.getElementById("clearCartBtn");
const orderBtn = document.getElementById("orderBtn");
const toast = document.getElementById("toast");

function formatPrice(price) {
  return `${Number(price || 0).toLocaleString("ar-IQ")} د.ع`;
}

function saveCart() {
  localStorage.setItem("savdaCart", JSON.stringify(cart));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1700);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

function renderCategories() {
  const categories = ["الكل", ...new Set(products.map(product => product.category))];

  categoriesContainer.innerHTML = categories.map(category => `
    <button
      type="button"
      class="category-btn ${category === selectedCategory ? "active" : ""}"
      data-category="${category}"
    >
      ${category}
    </button>
  `).join("");

  categoriesContainer.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;
      renderCategories();
      renderProducts();
    });
  });
}

function renderProducts() {
  const filteredProducts =
    selectedCategory === "الكل"
      ? products
      : products.filter(product => product.category === selectedCategory);

  categoryTitle.textContent =
    selectedCategory === "الكل" ? "كل الأصناف" : selectedCategory;

  productsCount.textContent = `${filteredProducts.length} صنف`;

  productsGrid.innerHTML = filteredProducts.map(product => {
    if (!quantities[product.id]) {
      quantities[product.id] = 1;
    }

    return `
      <article class="product-card">
        <div class="product-image-wrap">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='images/logo.png';"
          >
        </div>

        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>

          <p class="product-description">
            ${product.description || "وجبة طازجة ومحضرة حسب الطلب"}
          </p>

          <div class="product-price">${formatPrice(product.price)}</div>

          <div class="product-actions">
            <div class="quantity-box">
              <button type="button" onclick="changeProductQuantity(${product.id}, -1)">−</button>
              <span id="quantity-${product.id}">${quantities[product.id]}</span>
              <button type="button" onclick="changeProductQuantity(${product.id}, 1)">+</button>
            </div>

            <button class="add-btn" type="button" onclick="addToCart(${product.id})">
              إضافة
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function changeProductQuantity(productId, amount) {
  quantities[productId] = Math.max(1, (quantities[productId] || 1) + amount);

  const quantityElement = document.getElementById(`quantity-${productId}`);
  if (quantityElement) {
    quantityElement.textContent = quantities[productId];
  }
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  const quantity = quantities[productId] || 1;
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  quantities[productId] = 1;

  const quantityElement = document.getElementById(`quantity-${productId}`);
  if (quantityElement) {
    quantityElement.textContent = "1";
  }

  saveCart();
  renderCart();
  showToast(`تمت إضافة ${product.name}`);
}

function changeCartQuantity(productId, amount) {
  const item = cart.find(product => product.id === productId);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== productId);
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(product => product.id !== productId);
  saveCart();
  renderCart();
}

function getCartTotals() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return { totalItems, total };
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <div>
          <div style="font-size:52px;margin-bottom:10px;">🛒</div>
          <strong>السلة فارغة حاليًا</strong>
          <p>أضف وجبتك من المنيو</p>
        </div>
      </div>
    `;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img
          src="${item.image}"
          alt="${item.name}"
          onerror="this.onerror=null;this.src='images/logo.png';"
        >

        <div>
          <div class="cart-item-name">${item.name}</div>

          <div class="cart-quantity">
            <button type="button" onclick="changeCartQuantity(${item.id}, -1)">−</button>
            <span>${item.quantity}</span>
            <button type="button" onclick="changeCartQuantity(${item.id}, 1)">+</button>
          </div>

          <button class="remove-item" type="button" onclick="removeFromCart(${item.id})">
            حذف
          </button>
        </div>

        <div class="cart-item-price">
          ${formatPrice(item.price * item.quantity)}
        </div>
      </div>
    `).join("");
  }

  const { totalItems, total } = getCartTotals();

  desktopCartCount.textContent = totalItems;
  mobileCartCount.textContent = totalItems;
  cartItemsCount.textContent = totalItems;

  totalPrice.textContent = formatPrice(total);
  mobileCartTotal.textContent = formatPrice(total);
}

desktopCartBtn.addEventListener("click", openCart);
mobileCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
  }
});

clearCartBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("السلة فارغة");
    return;
  }

  if (!confirm("متأكد تريد تفريغ السلة؟")) {
    return;
  }

  cart = [];
  saveCart();
  renderCart();
  showToast("تم تفريغ السلة");
});

orderBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("أضف منتجًا للسلة أولًا");
    return;
  }

  const lines = cart.map(item =>
    `${item.name} × ${item.quantity} = ${formatPrice(item.price * item.quantity)}`
  );

  const { total } = getCartTotals();

  alert(`طلبك:\n\n${lines.join("\n")}\n\nالمجموع: ${formatPrice(total)}`);
});

renderCategories();
renderProducts();
renderCart();
