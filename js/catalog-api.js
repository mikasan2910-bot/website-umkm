const DATA_URL = "data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");
const navFilterLinks = document.querySelectorAll("[data-nav-filter]");
const navSearchForm = document.querySelector("#nav-search-form");
const navSearchInput = document.querySelector("#nav-search-input");

let products = [];
let activeCategory = "Semua";
let searchQuery = "";

function setStatus(state, message) {
  if (!catalogStatus) return;
  catalogStatus.className = "catalog-status";
  if (state) {
    catalogStatus.classList.add(state);
  }
  catalogStatus.textContent = message;
}

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
}

function createEmptyState(category = activeCategory) {
  const col = document.createElement("div");
  col.className = "col-12";

  const box = document.createElement("div");
  box.className = "empty-state";

  const title = document.createElement("h3");
  title.className = "h5 fw-bold";
  title.textContent = "Produk belum tersedia";

  const desc = document.createElement("p");
  desc.className = "mb-0 text-body-secondary";
  if (searchQuery) {
    desc.textContent = `Tidak ada produk yang cocok dengan pencarian "${searchQuery}".`;
  } else {
    desc.textContent =
      category === "Semua"
        ? "Belum ada produk pada data JSON saat ini."
        : `Belum ada produk pada kategori "${category}". Silakan pilih kategori lain.`;
  }

  box.append(title, desc);
  col.append(box);
  return col;
}

function createProductCard(product) {
  const col = document.createElement("article");
  col.className = "col-md-6 col-lg-4";
  col.dataset.category = product.category;

  const card = document.createElement("div");
  card.className = "card product-card h-100 shadow-sm";

  if (product.image) {
    const img = document.createElement("img");
    img.className = "card-img-top product-card-image";
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";
    card.append(img);
  }

  const body = document.createElement("div");
  body.className = "card-body d-flex flex-column gap-2";

  const badge = document.createElement("span");
  badge.className = product.featured
    ? "badge text-bg-warning align-self-start"
    : "badge text-bg-secondary align-self-start";
  badge.textContent = product.featured
    ? `${product.category} • Unggulan`
    : product.category;

  const title = document.createElement("h3");
  title.className = "h5 card-title mb-0";
  title.textContent = product.name;

  const desc = document.createElement("p");
  desc.className = "card-text text-body-secondary mb-1";
  desc.textContent = product.description;

  const meta = document.createElement("p");
  meta.className = "product-stock small mb-1";
  meta.textContent =
    product.stock > 0 ? `Stok tersedia: ${product.stock} pcs` : "Stok habis";

  const price = document.createElement("p");
  price.className = "price fw-bold mb-2";
  price.textContent = product.discountPercent
    ? `${formatRupiah(product.price)} (Diskon ${product.discountPercent}%)`
    : formatRupiah(product.price);

  const actions = document.createElement("div");
  actions.className = "card-actions mt-auto pt-2";

  const link = document.createElement("a");
  link.className = "btn btn-primary w-100";
  link.href = "kontak.html";
  link.innerHTML =
    '<i class="bi bi-bag-check me-1" aria-hidden="true"></i> Pesan Produk';

  actions.append(link);
  body.append(badge, title, desc, meta, price, actions);
  card.append(body);
  col.append(card);
  return col;
}

function renderFeatured(items) {
  if (!produkUnggulan) return;
  const unggulan = items.filter((item) => item.featured);
  if (unggulan.length === 0) {
    produkUnggulan.textContent = "Belum ada produk unggulan.";
    return;
  }
  const daftarNama = unggulan.map((item) => item.name).join(", ");
  produkUnggulan.textContent = `Produk unggulan: ${daftarNama}.`;
}

function renderProducts(items) {
  if (!produkGrid || !produkRingkasan) return;
  produkGrid.replaceChildren();

  if (items.length === 0) {
    produkGrid.append(createEmptyState(activeCategory));
    produkRingkasan.textContent = "0 produk ditemukan.";
    setStatus(
      "empty",
      "Request berhasil, tetapi data untuk tampilan ini kosong.",
    );
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  const labelPencarian = searchQuery ? `, Kata kunci: "${searchQuery}"` : "";
  produkRingkasan.textContent = `${items.length} produk ditampilkan (Kategori: ${activeCategory}${labelPencarian}).`;
}

function applyFilter(category) {
  activeCategory = category;

  tombolFilter.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === category);
  });

  const keyword = searchQuery.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchCategory = category === "Semua" || product.category === category;
    const matchSearch =
      !keyword ||
      product.name.toLowerCase().includes(keyword) ||
      product.description.toLowerCase().includes(keyword);
    return matchCategory && matchSearch;
  });

  renderProducts(filtered);

  if (filtered.length > 0) {
    setStatus("success", `${filtered.length} produk berhasil dimuat.`);
  }
}

async function loadProducts() {
  try {
    setStatus("loading", "Memuat data produk...");
    const response = await fetch(DATA_URL);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("Format data JSON harus berupa array.");
    }

    products = data;
    renderFeatured(products);
    applyFilter("Semua");

    if (products.length > 0) {
      setStatus("success", `${products.length} produk berhasil dimuat.`);
    }
  } catch (error) {
    if (produkGrid) produkGrid.replaceChildren();
    if (produkRingkasan)
      produkRingkasan.textContent = "Gagal memuat katalog produk.";
    if (produkUnggulan)
      produkUnggulan.textContent = "Produk unggulan tidak dapat ditampilkan.";
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    applyFilter(event.currentTarget.dataset.filter ?? "Semua");
  });
});

navFilterLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    applyFilter(event.currentTarget.dataset.navFilter ?? "Semua");
  });
});

if (navSearchForm && navSearchInput) {
  navSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchQuery = navSearchInput.value;
    applyFilter(activeCategory);
    document
      .querySelector("#produk-title")
      ?.scrollIntoView({ behavior: "smooth" });
  });

  navSearchInput.addEventListener("input", () => {
    searchQuery = navSearchInput.value;
    applyFilter(activeCategory);
  });
}

loadProducts();
