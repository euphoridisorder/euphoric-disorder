// ============================================
// SIMPUL — Studio Pakaian
// Dummy data + interactions
// ============================================

const PRODUCTS = [
  {
    name: "Jaket Denim Raw Indigo",
    tag: "100% COTTON · SIZE S–XL · BATCH 026",
    price: "Rp 649.000",
    swatch: "linear-gradient(135deg, #3F5166, #232E3B)",
  },
  {
    name: "Kemeja Kanvas Utility",
    tag: "COTTON CANVAS · SIZE S–XXL · BATCH 014",
    price: "Rp 429.000",
    swatch: "linear-gradient(135deg, #7A6A4E, #4E4530)",
  },
  {
    name: "Celana Cargo Ripstop",
    tag: "RIPSTOP TWILL · SIZE 29–36 · BATCH 031",
    price: "Rp 549.000",
    swatch: "linear-gradient(135deg, #5C5F45, #34362A)",
  },
  {
    name: "Kaos Heavyweight Oversize",
    tag: "240GSM COTTON · SIZE S–XL · BATCH 002",
    price: "Rp 249.000",
    swatch: "linear-gradient(135deg, #A85A32, #6B3A1F)",
  },
  {
    name: "Rompi Canvas Multi-pocket",
    tag: "COTTON CANVAS · SIZE M–XL · BATCH 019",
    price: "Rp 599.000",
    swatch: "linear-gradient(135deg, #6B6B4F, #3B3B29)",
  },
  {
    name: "Topi Bucket Kanvas",
    tag: "COTTON CANVAS · ONE SIZE · BATCH 007",
    price: "Rp 189.000",
    swatch: "linear-gradient(135deg, #C9A227, #7E6516)",
  },
];

const ARTICLES = [
  {
    meta: "PERAWATAN · 5 MENIT BACA",
    title: "Cara Merawat Denim Raw Agar Tahan Lama",
    excerpt: "Jarang dicuci itu bukan mitos. Ini cara menjaga warna indigo dan serat kain tetap kuat bertahun-tahun.",
    swatch: "linear-gradient(135deg, #3F5166, #1E2A38)",
  },
  {
    meta: "CERITA MEREK · 4 MENIT BACA",
    title: "Filosofi di Balik Nama SIMPUL",
    excerpt: "Dari garasi kecil di Jakarta Selatan hingga jadi nama yang dikenal — begini kisah di balik simpul benang pertama kami.",
    swatch: "linear-gradient(135deg, #A85A32, #5E3018)",
  },
  {
    meta: "DI BALIK LAYAR · 6 MENIT BACA",
    title: "Proses Jahit: Dari Kain ke Karya",
    excerpt: "Ikuti perjalanan sehelai kanvas mentah menjadi rompi utilitarian, lewat tangan penjahit lokal mitra kami.",
    swatch: "linear-gradient(135deg, #5C5F45, #2E301F)",
  },
];

function renderProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <article class="card-product">
      <div class="card-product__grommet"></div>
      <div class="card-product__media" style="background:${p.swatch}">
        <span>SIMPUL №${String(i + 1).padStart(2, "0")}</span>
      </div>
      <h3 class="card-product__name">${p.name}</h3>
      <span class="card-product__tag">${p.tag}</span>
      <div class="card-product__footer">
        <span class="card-product__price">${p.price}</span>
        <button class="card-product__add" type="button" data-index="${i}">+ Keranjang</button>
      </div>
    </article>
  `).join("");

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".card-product__add");
    if (!btn) return;
    btn.classList.add("is-added");
    btn.textContent = "Ditambahkan";
    setTimeout(() => {
      btn.classList.remove("is-added");
      btn.textContent = "+ Keranjang";
    }, 1500);
  });
}

function renderArticles() {
  const grid = document.getElementById("articleGrid");
  grid.innerHTML = ARTICLES.map((a) => `
    <article class="card-article">
      <div class="card-article__media" style="background:${a.swatch}"></div>
      <span class="card-article__meta">${a.meta}</span>
      <h3 class="card-article__title">${a.title}</h3>
      <p class="card-article__excerpt">${a.excerpt}</p>
      <a href="#" class="card-article__link">Baca Selengkapnya →</a>
    </article>
  `).join("");
}

// Mobile nav toggle
function initNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Newsletter dummy submit
function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  const note = document.getElementById("newsletterNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.querySelector("input").value;
    note.textContent = `Terima kasih! ${email} sudah terdaftar untuk kabar terbaru SIMPUL.`;
    form.reset();
  });
}

// Reveal-on-scroll for section titles / cards
function initReveal() {
  const targets = document.querySelectorAll(
    ".card-product, .card-article, .about__inner, .product__header, .article__header"
  );
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = "translateY(0)";
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  targets.forEach((el) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(18px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    io.observe(el);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderArticles();
  initNav();
  initNewsletter();
  initReveal();
});
