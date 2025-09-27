const deletedOrdersTableBody = document.querySelector("#deleted-orders-table tbody");

// Load deleted orders from localStorage
function loadDeletedOrders() {
    const deletedOrders = JSON.parse(localStorage.getItem("deletedOrders")) || [];
    deletedOrdersTableBody.innerHTML = "";

    deletedOrders.forEach((order, index) => {
        const itemsList = order.items.map(i => i.name).join(", ");
        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td data-label="Order ID">${order.id}</td>
          <td data-label="Customer">${order.customerName || "N/A"}</td>
          <td data-label="Email">${order.customerEmail || "N/A"}</td>
          <td data-label="Shipping Address">${order.customerAddress || "N/A"}</td>
          <td data-label="Items">${itemsList}</td>
          <td data-label="Amount">₱${order.amount.toFixed(2)}</td>
          <td data-label="Transaction Reference">${order.txnRef || "N/A"}</td>
          <td data-label="Status"><span class="badge ${order.status}">${order.status}</span></td>
          <td data-label="Action">
            <button class="restore-btn" data-index="${index}">Restore</button>
            <button class="delete-btn" data-index="${index}">Delete</button>
          </td>
        `;

        deletedOrdersTableBody.appendChild(tr);
    });

    // Restore buttons
    document.querySelectorAll(".restore-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            const idx = parseInt(e.target.dataset.index, 10);
            restoreOrder(idx);
        });
    });

    // Delete buttons
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            const idx = parseInt(e.target.dataset.index, 10);
            permanentlyDeleteOrder(idx);
        });
    });
}

// Restore deleted order to active orders
function restoreOrder(index) {
    const deletedOrders = JSON.parse(localStorage.getItem("deletedOrders")) || [];
    const order = deletedOrders[index];
    if (!order) return;

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    deletedOrders.splice(index, 1);
    localStorage.setItem("deletedOrders", JSON.stringify(deletedOrders));

    loadDeletedOrders();
    alert(`Order ${order.id} restored successfully.`);
}

// Permanently delete order
function permanentlyDeleteOrder(index) {
    const deletedOrders = JSON.parse(localStorage.getItem("deletedOrders")) || [];
    const order = deletedOrders[index];
    if (!order) return;

    if (confirm(`Permanently delete order ${order.id}? This cannot be undone.`)) {
        deletedOrders.splice(index, 1);
        localStorage.setItem("deletedOrders", JSON.stringify(deletedOrders));
        loadDeletedOrders();
    }
}

// Initial load
document.addEventListener("DOMContentLoaded", loadDeletedOrders);
