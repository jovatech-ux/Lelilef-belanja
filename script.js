// =====================================
// DAFTAR PRODUK HUAFEI SHOP
// =====================================

const PRODUCTS = [
  {
    id: 1,
    name: "Operator Misterius Edisi Terbatas",
    category: "Operator",
    price: 25000000,
    oldPrice: 50000000,
    discount: "90% OFF",
    image: "photo1.jpg",
    sold: "999+",
    description:"Operator yg bisa berkamuflase menjadi Foreman",
    specs: "Asal kemampuan : Masih menjadi mistery"
  },

  {
    id: 2,
    name: "Operator Andalan Tim3",
    category: "Driver",
    price: 2500,
    oldPrice: 5000,
    discount: "82% OFF",
    image: "photo2.jpg",
    sold: "120",
    description: "Operator pilihan yang punya kemampuan khusus: bisa menghilang saat dicari, lalu muncul saat jam makan.",
    specs: "Keahlian: Membuat Geprek/ Tambahan: Kuat menepi/ Kondisi: Masih oke"
  },

  {
    id: 3,
    name: "Paket Pasukan Tempur Tim3",
    category: "Edisi Limbah IWIP",
    price: 1000000000,
    oldPrice: 99999999999999,
    discount: "75% OFF",
    image: "photo3.jpg",
    sold: "88",
    description: "Barang tidak bisa dikirim melalui ekspedisi. Pengambilan wajib dilakukan langsung di Markas.Pembeli wajib Gadis Cantik dan perawan..",
    specs: "Isi paket: 4 orang / Bonus: Dilengkapi Senjata"
  },

  {
    id: 4,
    name: "Howo Turbo Electric DT",
    category: "Alat Berat",
    price: 50000000,
    oldPrice: 1000000000,
    discount: "OFF",
    image: "photo4.jpg",
    sold: "45",
    description: "Howo Turbo type zombie, Body sudah di modif zombie Style. Edisi terbatas dan sulit ditemukan.",
    specs: "Gaya: Zombie style / Kondisi: Siap Tempur"
  },

  {
    id: 5,
    name: "Ibzan Ganteng",
    category: "Buaya Darat",
    price: 2000,
    oldPrice: 2500,
    discount: "25%",
    image: "photo5.jpg",
    sold: "1",
    description: "Pria Ganteng bintang5 dari tim 3, Penakluk Banyak Wanita. Hanya ada 1 dan tiada duanya.",
    specs: "Gaya: Banyak gaya / Kondisi: lecet sadiki"
  }

  
];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

let activeCategory = "Semua";
let cartCount = 0;
let selectedProduct = null;

const rupiah = value =>
  "Rp" + value.toLocaleString("id-ID");

// =====================================
// TAMPILKAN PRODUK
// =====================================

function renderProducts() {
  const keyword = searchInput.value.toLowerCase();

  const filtered = PRODUCTS.filter(product => {
    const categoryMatch =
      activeCategory === "Semua" ||
      product.category === activeCategory;

    const searchMatch =
      product.name.toLowerCase().includes(keyword);

    return categoryMatch && searchMatch;
  });

  document.getElementById("productTotal").textContent =
    filtered.length + " produk";

  if (filtered.length === 0) {
    grid.innerHTML =
      "<p>Produk tidak ditemukan 🔎</p>";
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <article class="product-card" data-id="${product.id}">

      <div class="product-image">
        <img src="${product.image}"
          onerror="this.onerror=null;this.src='placeholder.svg'"
          alt="${product.name}">

        <span class="sale">${product.discount}</span>
      </div>

      <div class="product-info">

        <small>${product.category.toUpperCase()}</small>

        <h3>${product.name}</h3>

        <div class="price">
          ${rupiah(product.price)}
        </div>

        <div class="old-price">
          ${rupiah(product.oldPrice)}
        </div>

        <div class="rating">
          ⭐ 5.0 • Terjual ${product.sold}
        </div>

        <div class="card-bottom">
          <small>Stok terbatas </small>
          <button class="add-cart"
            data-cart="${product.id}">
            + Keranjang
          </button>
        </div>

      </div>
    </article>
  `).join("");
}

// =====================================
// NOTIFIKASI
// =====================================

function toast(message) {
  const box = document.getElementById("toast");

  box.textContent = message;
  box.classList.add("show");

  setTimeout(() => {
    box.classList.remove("show");
  }, 2200);
}

// =====================================
// KERANJANG
// =====================================

function addCart(product) {
  cartCount++;

  document.getElementById("cartCount").textContent =
    cartCount;

  toast("Produk masuk keranjang! 😂");
}

grid.addEventListener("click", event => {

  const cartButton = event.target.closest("[data-cart]");

  if (cartButton) {
    const product = PRODUCTS.find(
      item => item.id === Number(cartButton.dataset.cart)
    );

    addCart(product);
    return;
  }

  const card = event.target.closest(".product-card");

  if (card) {
    const product = PRODUCTS.find(
      item => item.id === Number(card.dataset.id)
    );

    openProduct(product);
  }
});

// =====================================
// DETAIL PRODUK
// =====================================

function openProduct(product) {
  selectedProduct = product;

  document.getElementById("modalImage").src =
    product.image;

  document.getElementById("modalCategory").textContent =
    product.category;

  document.getElementById("modalName").textContent =
    product.name;

  document.getElementById("modalPrice").textContent =
    rupiah(product.price);

  document.getElementById("modalDescription").textContent =
    product.description;

  document.getElementById("modalSpecs").textContent =
    product.specs;

  document.getElementById("modal").classList.add("show");
}

document.getElementById("modalClose").onclick = () => {
  document.getElementById("modal").classList.remove("show");
};

// =====================================
// KATEGORI
// =====================================

document.querySelectorAll(".categories button").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelector(".categories .active")
      .classList.remove("active");

    button.classList.add("active");

    activeCategory = button.dataset.category;

    renderProducts();
  });

});

// =====================================
// PENCARIAN
// =====================================

searchInput.addEventListener("input", renderProducts);

// =====================================
// TOMBOL KERANJANG
// =====================================

document.getElementById("cartButton").onclick = () => {

  toast(
    cartCount > 0
      ? `Ada ${cartCount} teman di keranjang 😂`
      : "Keranjang masih kosong!"
  );

};

// =====================================
// CHECKOUT PRANK
// =====================================

document.getElementById("modalBuy").onclick = () => {

  if (!selectedProduct) return;

  document.getElementById("modal")
    .classList.remove("show");

  startCheckout(selectedProduct);
};

function startCheckout(product) {

  const checkout = document.getElementById("checkout");
  const title = document.getElementById("checkoutTitle");
  const text = document.getElementById("checkoutText");
  const bar = document.getElementById("progressBar");
  const result = document.getElementById("checkoutResult");

  result.classList.remove("show");

  title.style.display = "block";
  text.style.display = "block";

  document.querySelector(".progress").style.display =
    "block";

  title.textContent = "Memproses pesanan...";
  text.textContent =
    "Menghubungi " + product.name + "...";

  bar.style.width = "0%";

  checkout.classList.add("show");

  const steps = [
    [25, "Memeriksa ketersediaan barang..."],
    [55, "Menghubungi Jumali..."],
    [82, "Menunggu jawaban dari Mr.wang..."],
    [100, "Pemeriksaan selesai..."]
  ];

  steps.forEach((step, index) => {

    setTimeout(() => {

      bar.style.width = step[0] + "%";
      text.textContent = step[1];

      if (index === 3) {

        setTimeout(() => {

          title.style.display = "none";
          text.style.display = "none";

          document.querySelector(".progress")
            .style.display = "none";

          result.classList.add("show");

        }, 650);

      }

    }, (index + 1) * 850);

  });

}

// =====================================
// KEMBALI KE TOKO
// =====================================

document.getElementById("backToShop").onclick = () => {

  document.getElementById("checkout")
    .classList.remove("show");

};

// TAMPILKAN PRODUK SAAT HALAMAN DIBUKA

renderProducts();


// SPLASH SCREEN
window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("splash-screen").classList.add("hide");
    }, 2800);
});