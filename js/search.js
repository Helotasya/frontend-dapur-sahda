document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("searchResults");
  const searchInput = document.getElementById("searchInput");
  const filterSelect = document.getElementById("filterCategory");
  const sortSelect = document.getElementById("sortSelect");

  let products = [];

  async function loadProducts() {
    try {
      const res = await fetch("http://localhost:3000/products");
      console.log("Response status:", res.status);
      products = await res.json();
      console.log("Data dari server:", products);
      render(products);
    } catch (err) {
      console.error("Gagal ambil data:", err);
      container.innerHTML = <p style="color:red;">Gagal memuat data. Pastikan JSON Server berjalan.</p>;
    }
  }

  function render(list) {
    console.log("🧩 Render dijalankan, jumlah produk:", list.length);
    if (!list.length) {
      container.innerHTML = <p class="no-result">Produk tidak ditemukan</p>;
      return;
    }

    container.innerHTML = list
      .map(
        (p) => `
        <div class="card">
          <h3>${p.name}</h3>
          <p>Kategori: ${p.category}</p>
          <p>Stok: ${p.stock}</p>
        </div>
      `
      )
      .join("");
  }

  function updateDisplay() {
    const keyword = searchInput.value.toLowerCase().trim();
    const category = filterSelect.value;
    const sort = sortSelect.value;

    let filtered = products.filter((p) => {
      const cocokNama = p.name.toLowerCase().includes(keyword);
      const cocokKategori = category === "semua" || p.category === category;
      return cocokNama && cocokKategori;
    });

    if (sort === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") filtered.sort((a, b) => b.name.localeCompare(a.name));

    console.log("Filtered hasil:", filtered);
    render(filtered);
  }

  searchInput.addEventListener("input", updateDisplay);
  filterSelect.addEventListener("change", updateDisplay);
  sortSelect.addEventListener("change", updateDisplay);

  await loadProducts();
});