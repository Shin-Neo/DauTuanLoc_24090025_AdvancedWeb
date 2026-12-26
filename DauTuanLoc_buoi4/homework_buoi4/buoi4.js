var man = [
  { id: 1, name: "The Cosmo (Đen) Quần short khaki", price: "250.000",
    image: "anh0.png" },
  { id: 2, name: "Quần baggy đen sang trọng QQ",  price: "398.000",
    image: "anh1.png" },
  { id: 3, name: "The Cosmo (Đen) Quần short khaki",  price: "300.000",
    image: "anh2.png" },
  { id: 4, name: "The Cosmo (Đen) Quần short khaki", price: "300.000", 
    image: "anh3.png" }
];

var woment = [
  { id: 1, name: "Quần jean nữ", code: "KO0002", price: "269.000", oldPrice: "370.000",
    image: "anh5.png" },
  { id: 2, name: "Áo khoác nữ", code: "VN0002", price: "249.000", oldPrice: "369.000",
    image: "anh6.png" },
  { id: 3, name: "Áo phông nữ", code: "US0002", price: "159.000", oldPrice: "390.000",
    image: "anh7.png" }
];

function createCard(product) {
  return `
    <div class="col-12 col-sm-6 col-lg-3 mb-4">
      <div class="card">
        <img src="${product.image}" class="card-img-top" alt="${product.name}"
        <div class="card-body">
          <h5 class="card-title">${product.name}${product.code ? " - " + product.code : ""}</h5>
          <p class="card-text">${product.price} vnđ </p>
          <button class="btn btn-danger" onclick="order()">Đặt Mua</button>
        </div>
      </div>
    </div>`;
}

function render(id, list) {
  document.getElementById(id).innerHTML = list.length
    ? list.map(createCard).join("")
    : '<p class="col-12 text-center">Không tìm thấy sản phẩm.</p>';
}

function listProducts() {
  render("men", man);
  render("woment", woment);
}

function searchProducts(event) {
  event.preventDefault();
  const key = document.getElementById("keyword").value.trim().toLowerCase();
  const match = p => p.name.toLowerCase().includes(key);
  render("men", man.filter(match));
  render("woment", woment.filter(match));
}

function order() {
  alert("Thank you for your order!");
}