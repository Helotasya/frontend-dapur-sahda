// simple viewer used by menu.html
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('productContainer');
  if (!container) return;

  function getProducts() {
    return JSON.parse(localStorage.getItem('products') || '[]');
  }

  function renderAll() {
    const products = getProducts();
    if (!products || products.length === 0) {
      container.innerHTML = '<p class="no-result">Belum ada produk.</p>';
      return;
    }
    container.innerHTML = products.map(p => `
  <div class="card">
    <h3>${p.name}</h3>
    <p>Kategori: ${p.category}</p>
    <p>Stok: ${p.stock}</p>
    <button class="add-to-cart-btn" 
      data-name="${p.name}" 
      data-price="${p.price || 0}" 
      data-stock="${p.stock}">
      Tambah ke Keranjang
    </button>
  </div>
`).join('');

    const buttons = container.querySelectorAll('.add-to-cart-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-name');
        const price = parseInt(btn.getAttribute('data-price')) || 0;
        addToCart(name, price);
      });
    });
  }

  renderAll();
});