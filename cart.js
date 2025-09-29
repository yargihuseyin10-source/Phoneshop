let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    let subtotal = item.price * item.qty;
    total += subtotal;
    cartItems.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.price} ₺</td>
        <td>${item.qty}</td>
        <td>${subtotal} ₺</td>
        <td><button class="btn btn-danger btn-sm" onclick="removeItem(${index})">Sil</button></td>
      </tr>`;
  });
  totalPrice.innerText = total;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

document.addEventListener("DOMContentLoaded", renderCart);
