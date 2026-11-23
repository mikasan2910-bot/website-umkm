const DATA_URL = "data/products.json";

const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");

console.log("Cek Selector DOM P13:", {
  catalogStatus,
  produkGrid,
  produkRingkasan,
  produkUnggulan,
  jumlahTombolFilter: tombolFilter.length,
});

let products = [];
let activeCategory = "Semua";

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
  const box = document.createElement("div");
  box.className = "empty-state";

  const title = document.createElement("h3");
  title.textContent = "Produk belum tersedia";

  const desc = document.createElement("p");
  desc.textContent =
    category === "Semua"
      ? "Belum ada produk pada data JSON saat ini."
      : `Belum ada produk pada kategori "${category}". Silakan pilih kategori lain.`;

  box.append(title, desc);
  return box;
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.category = product.category;

  const badge = document.createElement("span");
  badge.className = "product-badge";
  badge.textContent = product.featured ? `${product.category} • Unggulan` : product.category;
  card.append(badge);

  if (product.image) {
    const figure = document.createElement("figure");
    figure.className = "product-card-figure";

    const img = document.createElement("img");
    img.className = "product-card-image";
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";

    figure.append(img);
    card.append(figure);
  }

  const title = document.createElement("h3");
  title.textContent = product.name;

  const desc = document.createElement("p");
  desc.textContent = product.description;

  const meta = document.createElement("p");
  meta.className = "product-stock";
  meta.textContent = product.stock > 0 ? `Stok tersedia: ${product.stock} pcs` : "Stok habis";

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = product.discountPercent
    ? `${formatRupiah(product.price)} (Diskon ${product.discountPercent}%)`
    : formatRupiah(product.price);

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const link = document.createElement("a");
  link.className = "button";
  link.href = "kontak.html";
  link.textContent = "Pesan Produk";

  actions.append(link);
  card.append(title, desc, meta, price, actions);
  return card;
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
    setStatus("empty", "Request berhasil, tetapi data untuk tampilan ini kosong.");
    return;
  }

  items.forEach((product) => {
    produkGrid.append(createProductCard(product));
  });

  produkRingkasan.textContent = `${items.length} produk ditampilkan (Kategori: ${activeCategory}).`;
}

function applyFilter(category) {
  activeCategory = category;
  const filtered =
    category === "Semua"
      ? products
      : products.filter((product) => product.category === category);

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
    renderProducts(products);

    if (products.length > 0) {
      setStatus("success", `${products.length} produk berhasil dimuat.`);
    }
  } catch (error) {
    if (produkGrid) produkGrid.replaceChildren();
    if (produkRingkasan) produkRingkasan.textContent = "Gagal memuat katalog produk.";
    if (produkUnggulan) produkUnggulan.textContent = "Produk unggulan tidak dapat ditampilkan.";
    setStatus("error", `Gagal memuat produk: ${error.message}`);
  }
}

tombolFilter.forEach((button) => {
  button.addEventListener("click", (event) => {
    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    event.currentTarget.classList.add("is-active");
    applyFilter(event.currentTarget.dataset.filter ?? "Semua");
  });
});

loadProducts();