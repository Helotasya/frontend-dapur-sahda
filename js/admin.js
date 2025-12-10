// admin.js
document.addEventListener('DOMContentLoaded', () => {
    // redirect jika bukan admin
    const current = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!current || current.role !== 'admin') {
        alert('Anda harus login sebagai admin untuk mengakses halaman ini.');
        window.location.href = 'login.html';
        return;
    }

    const listEl = document.getElementById('adminProductList');
    const form = document.getElementById('productForm');
    const nameInput = document.getElementById('prodName');
    const catInput = document.getElementById('prodCategory');
    const stockInput = document.getElementById('prodStock');
    const title = document.getElementById('formTitle');
    const cancelBtn = document.getElementById('cancelEdit');

    let products = JSON.parse(localStorage.getItem('products') || '[]');
    let editMode = false;
    let editId = null;

    function saveProducts() {
        localStorage.setItem('products', JSON.stringify(products));
    }

    function renderList() {
        if (!listEl) return;
        if (!products.length) {
            listEl.innerHTML = '<p class="no-result">Belum ada produk.</p>';
            return;
        }
        listEl.innerHTML = products.map(p => `
  <div class="card">
    <h3>${p.name}</h3>
    <p>Kategori: ${p.category}</p>
    <p>Stok: ${p.stock}</p>

    <div class="button-group" style="margin-top: 10px; display: flex; gap: 8px;">
      <button class="btn-view" onclick="viewProduct(${p.id})">Lihat</button>
      <button class="btn-edit" onclick="startEdit(${p.id})">Edit</button>
      <button class="btn-delete" onclick="deleteProduct(${p.id})">Hapus</button>
    </div>
  </div>
`).join('');
    }

    // expose functions to window so inline onclick can call them
    window.viewProduct = function (id) {
        const p = products.find(x => x.id === id);
        if (!p) return alert('Produk tidak ditemukan');
        alert(`Detail Produk\n\nNama: ${p.name}\nKategori: ${p.category}\nStok: ${p.stock}`);
    };

    window.startEdit = function (id) {
        const p = products.find(x => x.id === id);
        if (!p) return alert('Produk tidak ditemukan');
        editMode = true;
        editId = id;
        title.textContent = 'Edit Produk';
        nameInput.value = p.name;
        catInput.value = p.category;
        stockInput.value = p.stock;
        cancelBtn.style.display = 'inline-block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.deleteProduct = function (id) {
        if (!confirm('Yakin ingin menghapus produk ini?')) return;
        products = products.filter(p => p.id !== id);
        saveProducts();
        renderList();
        alert('Produk dihapus.');
    };

    cancelBtn.addEventListener('click', () => {
        editMode = false; editId = null;
        title.textContent = 'Tambah Produk Baru';
        form.reset();
        cancelBtn.style.display = 'none';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = nameInput.value.trim();
        const cat = catInput.value.trim();
        const stock = parseInt(stockInput.value, 10) || 0;
        if (!name || !cat) { alert('Nama dan kategori wajib diisi'); return; }

        if (editMode && editId) {
            // update
            const idx = products.findIndex(p => p.id === editId);
            if (idx === -1) { alert('Produk tidak ditemukan'); return; }
            products[idx].name = name;
            products[idx].category = cat;
            products[idx].stock = stock;
            alert('Produk berhasil diperbarui.');
        } else {
            // create
            const newProd = { id: Date.now(), name, category: cat, stock };
            products.push(newProd);
            alert('Produk berhasil ditambahkan.');
        }

        saveProducts();
        renderList();
        form.reset();
        editMode = false; editId = null;
        title.textContent = 'Tambah Produk Baru';
        cancelBtn.style.display = 'none';
    });

    // initial render
    renderList();
});