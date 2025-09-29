const products = [
  { id: 1, name: "iPhone 13", price: 25000, img: "assets/images/iphone13.jpg" },
  { id: 2, name: "Samsung Galaxy S22", price: 20000, img: "assets/images/s22.jpg" },
  { id: 3, name: "Xiaomi Redmi Note 12", price: 9000, img: "assets/images/redmi12.jpg" },
  { id: 4, name: "iPhone 14 Pro", price: 35000, img: "assets/images/iphone14.jpg" },
  { id: 5, name: "Samsung Galaxy A53", price: 12000, img: "assets/images/a53.jpg" }
];

function renderProducts() {
  const list = document.getElementById("product-list");
  const featured = document.getElementById("featured-products");
  if (list) {
    products.forEach(p => {
      list.innerHTML += cardHTML(p);
    });
  }
  if (featured) {
    products.slice(0, 3).forEach(p => {
      featured.innerHTML += cardHTML(p);
    });
  }
}

function cardHTML(p) {
  return `
    <div class="col-md-4">
      <div class="card mb-4">
        <img src="${p.img}" class="card-img-top" alt="${p.name}">
        <div class="card-body text-center">
          <h5>${p.name}</h5>
          <p>${p.price} ₺</p>
          <button class="btn btn-primary" onclick="addToCart(${p.id})">Sepete Ekle</button>
        </div>
      </div>
    </div>`;
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let item = cart.find(i => i.id === id);
  if (item) {
    item.qty++;
  } else {
    let product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Ürün sepete eklendi!");
}

document.addEventListener("DOMContentLoaded", renderProducts);
