// Ambil cart dari localStorage, kalau belum ada bikin baru
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Fungsi untuk menambah ke keranjang
function addToCart(name, price, image) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1; // Tambah qty kalau sudah ada
  } else {
    cart.push({ name, price, image, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} ditambahkan ke keranjang!`);
}

// Fungsi menampilkan keranjang (untuk cart.html)
function displayCart() {
  const cartData = JSON.parse(localStorage.getItem("cart")) || [];
  const tableBody = document.querySelector("#cart-table tbody");
  let total = 0;

  if (!tableBody) return;

  tableBody.innerHTML = "";

  cartData.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    const row = `
      <tr>
        <td><img src="${item.image}" width="50"></td>
        <td>${item.name}</td>
        <td>Rp ${item.price}</td>
        <td>${item.qty}</td>
        <td>Rp ${subtotal}</td>
        <td><button onclick="removeItem(${index})">Hapus</button></td>
      </tr>
    `;
    tableBody.insertAdjacentHTML("beforeend", row);
  });

  document.getElementById("total-price").innerText = `Total: Rp ${total}`;
}

// Fungsi hapus 1 item
function removeItem(index) {
  const cartData = JSON.parse(localStorage.getItem("cart")) || [];
  cartData.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cartData));
  displayCart();
}

// Fungsi hapus semua
function clearCart() {
  localStorage.removeItem("cart");
  displayCart();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const countElement = document.getElementById("cartCount");
  if (countElement) {
    countElement.innerText = cart.length; 
  }
}

// Panggil sekali waktu halaman diload
updateCartCount();

function addToCart(name, price, image) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, image, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));


  updateCartCount();

  showToast(`${name} ditambahkan ke keranjang!`);
}