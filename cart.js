// cart.js - full version with GCash modal & customer info

const cartItemsContainer = document.getElementById("cart-items");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartShippingEl = document.getElementById("cart-shipping");
const cartTotalEl = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

// Modal elements
const gcashModal = document.getElementById("gcash-modal");
const modalCloseBtn = document.getElementById("modal-close");
const orderIdEl = document.getElementById("order-id");
const orderAmountEl = document.getElementById("order-amount");
const txnRefInput = document.getElementById("txn-ref");
const customerNameInput = document.getElementById("customer-name");
const customerEmailInput = document.getElementById("customer-email");
const customerAddressInput = document.getElementById("customer-address");
const paidBtn = document.getElementById("paid-btn");
const copyAmountBtn = document.getElementById("copy-amount");

// Utility: create unique order id
function generateOrderId() {
  const t = Date.now().toString(36);
  const r = Math.random().toString(36).slice(2, 8);
  return `SBAE-${t}-${r}`.toUpperCase();
}

// Render cart, subtotal, shipping, total
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartItemsContainer.innerHTML = "";
  let subtotal = 0;

  cart.forEach((item, index) => {
    let price = parseFloat(item.price.toString().replace(/[₱,]/g, "")) || 0;
    subtotal += price;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.image || item.img || './images/placeholder.png'}" alt="${item.name}" onerror="this.src='./images/placeholder.png'">
      <div class="cart-item-details">
        <h3>${item.name}</h3>
        <p>₱${price.toFixed(2)}</p>
      </div>
      <button class="remove-btn" data-index="${index}">Remove</button>
    `;
    cartItemsContainer.appendChild(div);
  });

  const shipping = cart.length > 0 ? Math.ceil(cart.length / 3) * 100 : 0;
  const grandTotal = subtotal + shipping;

  if (cartSubtotalEl) cartSubtotalEl.textContent = subtotal.toFixed(2);
  if (cartShippingEl) cartShippingEl.textContent = shipping.toFixed(2);
  if (cartTotalEl) cartTotalEl.textContent = grandTotal.toFixed(2);
  if (cartCount) cartCount.textContent = cart.length;

  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.target.dataset.index, 10);
      cart.splice(idx, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      loadCart();
    });
  });
}

// Open GCash modal — prepare order info
function openGcashModal() {
  const subtotal = parseFloat(cartSubtotalEl?.textContent || "0") || 0;
  const shipping = parseFloat(cartShippingEl?.textContent || "0") || 0;
  const grand = subtotal + shipping;
  const orderId = generateOrderId();

  orderIdEl.textContent = orderId;
  orderAmountEl.textContent = grand.toFixed(2);

  txnRefInput.value = "";
  customerNameInput.value = "";
  customerEmailInput.value = "";
  customerAddressInput.value = "";

  if (gcashModal) gcashModal.setAttribute("aria-hidden", "false");
}

// Close modal
function closeGcashModal() {
  if (gcashModal) gcashModal.setAttribute("aria-hidden", "true");
}

// Copy amount helper
function copyAmountToClipboard() {
  const amt = orderAmountEl?.textContent || "";
  if (!amt) return;
  navigator.clipboard?.writeText(amt).then(() => {
    copyAmountBtn.textContent = "Copied ✓";
    setTimeout(() => (copyAmountBtn.textContent = "Copy Amount"), 1500);
  }).catch(() => {
    alert(`Amount: ₱${amt}`);
  });
}

// Confirm payment flow (when user clicks "I have paid")
function confirmPayment() {
  const orderId = orderIdEl?.textContent || generateOrderId();
  const amount = parseFloat(orderAmountEl?.textContent || "0") || 0;
  const txnRef = txnRefInput?.value.trim() || null;
  const customerName = customerNameInput?.value.trim() || "";
  const customerEmail = customerEmailInput?.value.trim() || "";
  const customerAddress = customerAddressInput?.value.trim() || "";
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const createdAt = new Date().toISOString();
  // Redirect customer to My Orders page
window.location.href = "my-orders.html";


  if (!txnRef || !customerName || !customerEmail || !customerAddress) {
    alert("Please fill out all required fields to proceed.");
    return;
  }

  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const order = {
    id: orderId,
    amount,
    txnRef,
    customerName,
    customerEmail,
    customerAddress,
    items: cart,
    status: "pending",
    createdAt
  };
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  // Clear cart and UI
  localStorage.removeItem("cart");
  closeGcashModal();
  loadCart();

  alert(`Thanks, ${customerName}! Your payment has been recorded as pending.\nOrder ID: ${orderId}\nWe will verify your transaction and update you.`);
}

// DOM ready
document.addEventListener("DOMContentLoaded", () => {
  loadCart();

  const checkoutForm = document.getElementById("checkout-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      openGcashModal();
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeGcashModal);
  if (gcashModal) gcashModal.addEventListener("click", (e) => {
    if (e.target === gcashModal) closeGcashModal();
  });

  if (copyAmountBtn) copyAmountBtn.addEventListener("click", copyAmountToClipboard);
  if (paidBtn) paidBtn.addEventListener("click", confirmPayment);
});
