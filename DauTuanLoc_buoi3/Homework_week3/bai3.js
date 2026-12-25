var id = 0;
function add() {
    id++;

    var pname = frm.pname.value;
    var qty = frm.qty.value;
    var price = frm.pri.value;
    var sub = qty * price;
    var row = "<tr>";
    row += "<td>" + id + "</td>";
    row += "<td>" + pname + "</td>";
    row += "<td>" + qty + "</td>";
    row += "<td>" + price + "</td>";
    row += "<td>" + sub + "</td>";
    row += "</tr>";

    var total = document.getElementById("total").innerHTML;

    total = parseInt(total) + parseInt(sub);

    var row_total = "<tr>";
    row_total += "<td>Total</td>";
    row_total += "<td></td>";
    row_total += "<td></td>";
    row_total += "<td></td>";
    row_total += "<td id='total'>" + total + "</td>";
    row_total += "</tr>";

    document.getElementById("thead").innerHTML += row;
    document.getElementById("tbody").innerHTML = row_total;
}

function add() {
    var pname = document.getElementById("pname").value.trim();
    var qty = document.getElementById("qty").value.trim();
    var price = document.getElementById("pri").value.trim();
    var quantity = Number(qty);
    var unitPrice = Number(price);

    var sub = quantity * unitPrice;
    var totalCell = document.getElementById("total");
    var newTotal = Number(totalCell.textContent) + sub;

    id++;

    var row = document.createElement("tr");
    var values = [id, pname, quantity, unitPrice, sub];

    values.forEach(function (value) {
        var cell = document.createElement("td");
        cell.textContent = String(value);
        row.appendChild(cell);
    });

    var tableBody = document.getElementById("tbody");
    var totalRow = document.getElementById("totalrow");
    tableBody.insertBefore(row, totalRow);
    totalCell.textContent = String(newTotal);
    document.getElementById("frm").reset();
    document.getElementById("pname").focus();
}

function cancel() {
    document.getElementById("frm").reset();
    document.getElementById("pname").focus();
}
