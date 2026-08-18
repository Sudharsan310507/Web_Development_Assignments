// User-defined function to calculate one product amount.
function productAmount(quantity, price) {
    return quantity * price;
}

// User-defined function to calculate the final bill.
function calculateBill(items) {
    let total = 0;
    for (const item of items) {
        total += productAmount(item.quantity, item.price);
    }

    let discount = 0;
    if (total > 2000) { // selection statement
        discount = total * 0.10;
    }

    const finalAmount = total - discount;
    return { total, discount, finalAmount };
}

function generateBill() {
    const items = [1, 2, 3].map(i => ({
        name: document.getElementById("p" + i).value || "Product " + i,
        quantity: Number(document.getElementById("q" + i).value) || 0,
        price: Number(document.getElementById("pr" + i).value) || 0
    }));

    const bill = calculateBill(items);

    document.getElementById("billOutput").innerHTML = `
        <b>Product 1:</b> ${items[0].name} - ₹${productAmount(items[0].quantity, items[0].price).toFixed(2)}<br>
        <b>Product 2:</b> ${items[1].name} - ₹${productAmount(items[1].quantity, items[1].price).toFixed(2)}<br>
        <b>Product 3:</b> ${items[2].name} - ₹${productAmount(items[2].quantity, items[2].price).toFixed(2)}<br><hr>
        <b>Total:</b> ₹${bill.total.toFixed(2)}<br>
        <b>Discount:</b> ₹${bill.discount.toFixed(2)}<br>
        <b>Final Payable:</b> ₹${bill.finalAmount.toFixed(2)}
    `;
}
