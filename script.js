let cart = [];
const quantities = {};

const categoriesContainer = document.getElementById("categories");
const productsGrid = document.getElementById("productsGrid");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");
const clearCartBtn = document.getElementById("clearCartBtn");
const orderBtn = document.getElementById("orderBtn");

function formatPrice(price) {
  return `${price.toLocaleString("ar-IQ")} د.ع`;
}

function renderCategories() {
  const categories = ["الكل", ...new Set(products.map(product => product.category))];

  categoriesContainer.innerHTML = categories
    .map((category, index) => `
      <button
        class="category-btn ${index === 0 ? "active" : ""}"
        onclick="filterProducts('${category}', this)"
      >
        ${category}
      </button>
    `)
    .join("");
}

function renderProducts(selectedCategory = "الكل") {
  const filteredProducts =
    selectedCategory === "الكل"
      ? products
      : products.filter(product => product.category === selectedCategory);

  productsGrid.innerHTML = filteredProducts
    .map(product => {
      if (!quantities[product.id]) {
        quantities[product.id] = 1;
      }

      return `
        <article class="product-card">
          <div class="product-image">
            <img
              src="${product.image}"
              alt="${product.name}"
              onerror="this.src='https://via.placeholder.com/600x450?text=صورة+المنتج'"
            >
          </div>

          <div class="product-info">
            <h3>${product.name}</h3>

            <p class="product-description">
              ${product.description}
            </p>

            <span class="product-price">
              ${formatPrice(product.price)}
            </span>

            <div class="product-actions">
              <div class="quantity-box">
                <button onclick="changeProductQuantity(${product.id}, -1)">
                  −
                </button>

                <span id="quantity-${product.id}">
                  ${quantities[product.id]}
                </span>

                <button onclick="changeProductQuantity(${product.id}, 1)">
                  +
                </button>
              </div>

              <button
                class="add-btn"
                onclick="addToCart(${product.id})"
              >
                إضافة للسلة
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function filterProducts(category, button) {
  document
    .querySelectorAll(".category-btn")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");

  renderProducts(category);
}

function changeProductQuantity(productId, amount) {
  quantities[productId] = Math.max(
    1,
    (quantities[productId] || 1) + amount
  );

  const quantityElement = document.getElementById(`quantity-${productId}`);

  if (quantityElement) {
    quantityElement.textContent = quantities[productId];
  }
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  const quantity = quantities[productId] || 1;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      ...product,
      quantity
    });
  }

  quantities[productId] = 1;

  const quantityElement = document.getElementById(`quantity-${productId}`);

  if (quantityElement) {
    quantityElement.textContent = 1;
  }

  renderCart();
}

function changeCartQuantity(productId, amount) {
  const item = cart.find(product => product.id === productId);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== productId);
  }

  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(product => product.id !== productId);
  renderCart();
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="empty-cart">
        السلة فارغة حاليًا
      </p>
    `;
  } else {
    cartItems.innerHTML = cart
      .map(item => `
        <div class="cart-item">
          <div>
            <div class="cart-item-name">
              ${item.name}
            </div>

            <div class="cart-item-controls">
              <button onclick="changeCartQuantity(${item.id}, -1)">
                −
              </button>

              <span>${item.quantity}</span>

              <button onclick="changeCartQuantity(${item.id}, 1)">
                +
              </button>

              <button
                class="remove-item"
                onclick="removeFromCart(${item.id})"
              >
                حذف
              </button>
            </div>
          </div>

          <div class="cart-item-price">
            ${formatPrice(item.price * item.quantity)}
          </div>
        </div>
      `)
      .join("");
  }

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartCount.textContent = totalItems;
  totalPrice.textContent = formatPrice(total);
}

clearCartBtn.addEventListener("click", () => {
  cart = [];
  renderCart();
});

orderBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("السلة فارغة");
    return;
  }

  alert("تم تجهيز الطلب بنجاح");
});

renderCategories();
renderProducts();
renderCart();