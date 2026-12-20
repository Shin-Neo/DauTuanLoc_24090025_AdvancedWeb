const form = document.getElementById("frm");
const productNameInput = document.getElementById("pname");
const quantityInput = document.getElementById("qty");
const priceInput = document.getElementById("pri");
const tableBody = document.getElementById("tbody");
const totalCell = document.getElementById("total");
const message = document.getElementById("message");

let itemCount = 0;
let total = 0;

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const productName = productNameInput.value.trim();
    const quantity = Number(quantityInput.value);
    const price = Number(priceInput.value);

    if (
        productName === "" ||
        quantityInput.value === "" ||
        priceInput.value === "" ||
        !Number.isFinite(quantity) ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        !Number.isFinite(price) ||
        price < 0
    ) {
        message.textContent = "Enter a product name, a positive whole quantity, and a valid price.";
        return;
    }

    const subtotal = quantity * price;
    if (!Number.isFinite(subtotal)) {
        message.textContent = "The subtotal is too large to calculate.";
        return;
    }

    itemCount += 1;
    total += subtotal;

    const row = document.createElement("tr");
    const values = [itemCount, productName, quantity, price, subtotal];

    values.forEach(function (value) {
        const cell = document.createElement("td");
        cell.textContent = String(value);
        row.appendChild(cell);
    });

    tableBody.appendChild(row);
    totalCell.textContent = String(total);
    message.textContent = "";
    form.reset();
    productNameInput.focus();
});

form.addEventListener("reset", function () {
    message.textContent = "";
});