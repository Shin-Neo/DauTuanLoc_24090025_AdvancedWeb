// Hai mảng chứa các đối tượng sản phẩm (oldPrice là giá gốc minh họa)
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

// Ảnh thay thế khi link ảnh bị hỏng
var noImage = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400">' +
  '<rect width="100%" height="100%" fill="#eee"/>' +
  '<text x="150" y="200" text-anchor="middle" fill="#888">Không tải được ảnh</text></svg>'
);

// Tạo HTML cho 1 sản phẩm
function createCard(product) {
  return `
    <div class="col-12 col-sm-6 col-lg-3 mb-4">
      <div class="card">
        <img src="${product.image}" class="card-img-top" alt="${product.name}"
             onerror="this.onerror=null; this.src=noImage;">
        <div class="card-body">
          <h5 class="card-title">${product.name}${product.code ? " - " + product.code : ""}</h5>
          <p class="card-text">${product.price} vnđ </p>
          <button class="btn btn-danger" onclick="oder()">Đặt Mua</button>
        </div>
      </div>
    </div>`;
}

// Hiển thị danh sách vào thẻ có id tương ứng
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

function oder() {
  alert("Thank you for your order!");
}