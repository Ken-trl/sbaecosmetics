// my-orders.js
const ordersList = document.getElementById("orders-list");
const cartCount = document.getElementById("cart-count");

function loadMyOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    ordersList.innerHTML = "";

    if (orders.length === 0) {
        ordersList.innerHTML = "<p>You have no orders yet.</p>";
        return;
    }

    orders.forEach(order => {
        const div = document.createElement("div");
        div.classList.add("order-card");
        div.innerHTML = `
            <div class="order-header">
                <h3>Order ID: ${order.id}</h3>
                <span class="badge ${order.status === 'verified' ? 'verified' : 'pending'}">${order.status.toUpperCase()}</span>
            </div>
            <p><strong>Customer:</strong> ${order.customerName}</p>
            <p><strong>Email:</strong> ${order.customerEmail}</p>
            <p><strong>Shipping Address:</strong> ${order.shippingAddress}</p>
            <p><strong>Transaction Ref:</strong> ${order.txnRef || 'N/A'}</p>
            <p><strong>Items:</strong> ${order.items.map(i => i.name + " (" + i.price + ")").join(", ")}</p>
            <p><strong>Amount:</strong> ₱${order.amount.toFixed(2)}</p>
            <p><strong>Remarks:</strong> ${order.remarks || ''}</p>
        `;
        ordersList.appendChild(div);
    });

    // Update cart count in header
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartCount.textContent = cart.length;
}

document.addEventListener("DOMContentLoaded", loadMyOrders);
