const ordersTableBody = document.querySelector("#orders-table tbody");

// Load orders from localStorage
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    ordersTableBody.innerHTML = "";

    orders.forEach((order, index) => {
        const tr = document.createElement("tr");

        // Items as list
        const itemsList = order.items.map(i => `${i.name} x1`).join(", ");

        tr.innerHTML = `
            <td data-label="Order ID">${order.id}</td>
            <td data-label="Customer">${order.customerName || "-"}</td>
            <td data-label="Email">${order.customerEmail || "-"}</td>
            <td data-label="Shipping Address">${order.shippingAddress || "-"}</td>
            <td data-label="Items">${itemsList}</td>
            <td data-label="Amount">₱${order.amount.toFixed(2)}</td>
            <td data-label="Transaction Reference">${order.txnRef || "-"}</td>
            <td data-label="Status">
                <span class="badge ${order.status === "verified" ? "verified" : "pending"}">${order.status}</span>
            </td>
            <td data-label="Remarks">
                <input type="text" class="remarks-input" placeholder="Add remarks" value="${order.remarks || ""}">
            </td>
            <td data-label="Action">
                <button class="verify-btn">${order.status === "verified" ? "Verified" : "Verify"}</button>
                <button class="delete-btn">Delete</button>
            </td>
        `;

        // Append row
        ordersTableBody.appendChild(tr);

        // Action buttons
        const verifyBtn = tr.querySelector(".verify-btn");
        const deleteBtn = tr.querySelector(".delete-btn");
        const remarksInput = tr.querySelector(".remarks-input");

        // Verify
        verifyBtn.addEventListener("click", () => {
            order.status = "verified";
            saveOrders(orders);
            loadOrders();
        });

        // Delete
        deleteBtn.addEventListener("click", () => {
            // Move to deleted orders
            const deleted = JSON.parse(localStorage.getItem("deletedOrders")) || [];
            deleted.push(order);
            localStorage.setItem("deletedOrders", JSON.stringify(deleted));

            orders.splice(index, 1);
            saveOrders(orders);
            loadOrders();
        });

        // Save remarks on change
        remarksInput.addEventListener("input", (e) => {
            order.remarks = e.target.value;
            saveOrders(orders);
        });
    });
}

// Save orders to localStorage
function saveOrders(orders) {
    localStorage.setItem("orders", JSON.stringify(orders));
}

// Initial load
document.addEventListener("DOMContentLoaded", loadOrders);
