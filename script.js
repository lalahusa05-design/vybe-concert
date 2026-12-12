// ======================================
// DATA KONSER
// ======================================

const concerts = [
  {
    id: 1,
    name: "Neon Nights Festival",
    artist: "Multiple Artists",
    genre: "EDM",
    date: "2026-12-20",
    dateLabel: "20 Des 2026",
    time: "18.30 WIB",
    location: "Jakarta International Expo",
    city: "Jakarta",
    price: 150000,
    image: "assets/neon-nights.jpg",
    description: "Malam penuh energi dengan musik elektronik dan visual spektakuler."
  },
  {
    id: 2,
    name: "The Midnight Echo",
    artist: "The Midnight Echo",
    genre: "Indie",
    date: "2027-01-10",
    dateLabel: "10 Jan 2027",
    time: "19.00 WIB",
    location: "Tennis Indoor Senayan",
    city: "Jakarta",
    price: 175000,
    image: "assets/midnight-echo.jpg",
    description: "Nikmati atmosfer indie dengan melodi yang hangat dan intim."
  },
  {
    id: 3,
    name: "Ruang Rindu Live",
    artist: "Ruang Rindu",
    genre: "Pop",
    date: "2027-01-24",
    dateLabel: "24 Jan 2027",
    time: "19.30 WIB",
    location: "ICE BSD",
    city: "Tangerang",
    price: 200000,
    image: "assets/ruang-rindu.jpg",
    description: "Bernyanyi bersama dalam malam penuh cerita dan nostalgia."
  },
  {
    id: 4,
    name: "Amplify Rock Fest",
    artist: "Various Rock Bands",
    genre: "Rock",
    date: "2027-02-07",
    dateLabel: "07 Feb 2027",
    time: "16.00 WIB",
    location: "Pantai Carnaval Ancol",
    city: "Jakarta",
    price: 225000,
    image: "assets/amplify-rock.jpg",
    description: "Panggung rock dengan dentuman musik dan energi tanpa batas."
  },
  {
    id: 5,
    name: "Sonic Bloom",
    artist: "Sonic Bloom Collective",
    genre: "Indie",
    date: "2027-02-21",
    dateLabel: "21 Feb 2027",
    time: "18.00 WIB",
    location: "Lapangan PPI Pussenif",
    city: "Bandung",
    price: 160000,
    image: "assets/sonic-bloom.jpg",
    description: "Festival musik independen dengan suasana yang hangat."
  },
  {
    id: 6,
    name: "Afterglow Experience",
    artist: "DJ & Special Guests",
    genre: "EDM",
    date: "2027-03-06",
    dateLabel: "06 Mar 2027",
    time: "20.00 WIB",
    location: "Beach City International Stadium",
    city: "Jakarta",
    price: 250000,
    image: "assets/afterglow.jpg",
    description: "Tutup malam dengan beat, cahaya, dan pengalaman yang berbeda."
  }
];


// ======================================
// HARGA TIKET
// ======================================

const ticketPrices = {
  Regular: 150000,
  Festival: 275000,
  VIP: 450000
};


// ======================================
// FORMAT RUPIAH
// ======================================

const rupiah = value => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
};


// ======================================
// MEMBUAT KARTU KONSER
// ======================================

function eventCard(event) {
  return `
    <article class="event-card">

      <div class="event-poster">

        <img
          src="${event.image}"
          alt="Poster ${event.name}"
          onerror="this.style.display='none'"
        >

        <span class="poster-date">${event.dateLabel}</span>
        <span class="poster-genre">${event.genre}</span>

      </div>

      <div class="event-info">

        <h3>${event.name}</h3>

        <p class="event-location">
          ⌖ ${event.location}
        </p>

        <div class="event-bottom">

          <p class="event-price">
            Mulai dari
            <strong>${rupiah(event.price)}</strong>
          </p>

          <a
            class="card-link"
            href="booking.html?event=${event.id}"
          >
            Pesan tiket ↗
          </a>

        </div>

      </div>

    </article>
  `;
}


// ======================================
// MENAMPILKAN DATA KONSER
// ======================================

function renderEvents(targetId, list) {

  const target = document.getElementById(targetId);

  if (!target) return;

  target.innerHTML = list.map(eventCard).join("");

}


// ======================================
// KONSER UNGGULAN DI BERANDA
// ======================================

function renderFeatured() {

  renderEvents(
    "featuredEvents",
    concerts.slice(0, 3)
  );

}


// ======================================
// MENAMPILKAN JADWAL KONSER
// ======================================

function renderSchedule() {

  const target = document.getElementById("scheduleList");

  if (!target) return;

  const sorted = [...concerts].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  target.innerHTML = sorted.map(event => `

    <article class="schedule-row">

      <div class="schedule-date">
        <strong>${event.dateLabel.split(" ")[0]}</strong>
        <span>
          ${event.dateLabel.split(" ")[1]}
          ${event.dateLabel.split(" ")[2] || ""}
        </span>
      </div>

      <div class="schedule-info">
        <h3>${event.name}</h3>
        <p>${event.time} · ${event.location}</p>
      </div>

      <a
        class="btn btn-outline"
        href="booking.html?event=${event.id}"
      >
        Pilih tiket ↗
      </a>

    </article>

  `).join("");

}


// ======================================
// PENCARIAN DAN FILTER KONSER
// ======================================

function initEventFilters() {

  const search = document.getElementById("eventSearch");
  const genre = document.getElementById("genreFilter");
  const sort = document.getElementById("sortFilter");

  if (!search || !genre || !sort) return;

  function applyFilters() {

    const keyword = search.value.toLowerCase().trim();

    let filtered = concerts.filter(event =>

      (
        event.name.toLowerCase().includes(keyword) ||
        event.location.toLowerCase().includes(keyword) ||
        event.artist.toLowerCase().includes(keyword)
      )

      &&

      (
        genre.value === "all" ||
        event.genre === genre.value
      )

    );

    if (sort.value === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sort.value === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    }

    renderEvents("allEvents", filtered);

    document.getElementById("resultCount").textContent =
      `Menampilkan ${filtered.length} konser`;

    document.getElementById("emptyState")
      .classList.toggle("hidden", filtered.length !== 0);

  }

  [search, genre, sort].forEach(control => {
    control.addEventListener("input", applyFilters);
  });

  applyFilters();

}


// ======================================
// LOCAL STORAGE
// ======================================

function getOrders() {

  return JSON.parse(
    localStorage.getItem("vybeOrders") || "[]"
  );

}


function saveOrder(order) {

  const orders = getOrders();

  orders.unshift(order);

  localStorage.setItem(
    "vybeOrders",
    JSON.stringify(orders)
  );

}


// ======================================
// PEMESANAN TIKET
// ======================================

function initBooking() {

  const form = document.getElementById("bookingForm");

  if (!form) return;

  const eventSelect = document.getElementById("eventSelect");
  const category = document.getElementById("ticketCategory");
  const qty = document.getElementById("ticketQty");

  const params = new URLSearchParams(window.location.search);

  eventSelect.innerHTML =
    '<option value="">Pilih acara</option>' +

    concerts.map(event => `
      <option value="${event.id}">
        ${event.name}
      </option>
    `).join("");

  if (params.get("event")) {
    eventSelect.value = params.get("event");
  }


  function selectedEvent() {

    return concerts.find(
      event => event.id === Number(eventSelect.value)
    );

  }


  // Memperbarui ringkasan pesanan

  function updateSummary() {

    const event = selectedEvent();

    const count = Math.min(
      6,
      Math.max(1, Number(qty.value) || 1)
    );

    const price = ticketPrices[category.value];

    document.getElementById("summaryName").textContent =
      event ? event.name : "Pilih konser";

    document.getElementById("summaryDate").textContent =
      event
        ? `${event.dateLabel} · ${event.city}`
        : "Informasi acara akan tampil di sini";

    document.getElementById("summaryCategory").textContent =
      category.value;

    document.getElementById("summaryPrice").textContent =
      rupiah(price);

    document.getElementById("summaryQty").textContent =
      `${count} tiket`;

    document.getElementById("summaryTotal").textContent =
      rupiah(price * count);

  }


  [eventSelect, category, qty].forEach(element => {
    element.addEventListener("change", updateSummary);
  });

  qty.addEventListener("input", updateSummary);

  updateSummary();


  // Proses ketika tombol buat pesanan diklik

  form.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("buyerName").value.trim();

    const email = document.getElementById("buyerEmail").value.trim();

    const phone = document.getElementById("buyerPhone").value.trim();

    const count = Number(qty.value);

    const event = selectedEvent();


    // Validasi data

    const emailOK =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const phoneOK =
      /^[0-9]{10,13}$/.test(phone);


    document.getElementById("nameError").textContent =
      name.length < 3
        ? "Nama minimal 3 karakter."
        : "";

    document.getElementById("emailError").textContent =
      !emailOK
        ? "Masukkan alamat email yang valid."
        : "";

    document.getElementById("phoneError").textContent =
      !phoneOK
        ? "Nomor telepon harus 10–13 digit angka."
        : "";

    document.getElementById("eventError").textContent =
      !event
        ? "Silakan pilih konser."
        : "";

    document.getElementById("qtyError").textContent =
      (!Number.isInteger(count) || count < 1 || count > 6)
        ? "Jumlah tiket 1 sampai 6."
        : "";


    if (
      name.length < 3 ||
      !emailOK ||
      !phoneOK ||
      !event ||
      !Number.isInteger(count) ||
      count < 1 ||
      count > 6
    ) {
      return;
    }


    // Membuat data pesanan

    const total = ticketPrices[category.value] * count;

    const order = {

      code: "VYB" + Date.now().toString().slice(-8),

      name: name,

      email: email,

      phone: phone,

      event: event.name,

      date: event.dateLabel,

      category: category.value,

      qty: count,

      total: total,

      createdAt: new Date().toLocaleString("id-ID")

    };


    saveOrder(order);

    showTicket(order);

    renderOrderHistory();


    form.reset();

    qty.value = 1;

    eventSelect.value = "";

    category.value = "Regular";

    updateSummary();


    document.getElementById("ticketResult")
      .scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

  });


  // Menghapus riwayat pesanan

  document.getElementById("clearOrders").addEventListener("click", () => {

    if (confirm("Yakin ingin menghapus semua riwayat pesanan?")) {

      localStorage.removeItem("vybeOrders");

      renderOrderHistory();

    }

  });


  renderOrderHistory();

}


// ======================================
// MENAMPILKAN E-TICKET
// ======================================

function showTicket(order) {

  const result = document.getElementById("ticketResult");

  result.classList.remove("hidden");

  result.innerHTML = `

    <p class="eyebrow">
      BOOKING CONFIRMED · DEMO
    </p>

    <h2>Pesanan berhasil dibuat!</h2>

    <p>
      Terima kasih, ${order.name}.
      Berikut ringkasan e-ticket demo kamu.
    </p>

    <div class="ticket-code">
      ${order.code}
    </div>

    <p>
      <b>${order.event}</b> · ${order.date}
    </p>

    <p>
      ${order.category} · ${order.qty} tiket · ${rupiah(order.total)}
    </p>

    <button
      class="btn btn-outline btn-small"
      type="button"
      onclick="window.print()"
    >
      Cetak e-ticket
    </button>

  `;

}


// ======================================
// RIWAYAT PESANAN
// ======================================

function renderOrderHistory() {

  const target = document.getElementById("orderHistory");

  if (!target) return;

  const orders = getOrders();

  target.innerHTML = orders.length

    ? orders.map(order => `

      <article class="history-item">

        <div>
          <b>${order.event}</b>

          <small>
            ${order.code} · ${order.date} · ${order.qty} tiket
          </small>
        </div>

        <strong>${rupiah(order.total)}</strong>

      </article>

    `).join("")

    : `
      <p class="history-empty">
        Belum ada pesanan.
        Pesanan yang dibuat akan muncul di sini.
      </p>
    `;

}


// ======================================
// NAVIGASI RESPONSIVE
// ======================================

function initNavigation() {

  const toggle = document.getElementById("menuToggle");

  const nav = document.getElementById("navLinks");

  if (toggle && nav) {

    toggle.addEventListener("click", () => {

      nav.classList.toggle("open");

    });

  }

}


// ======================================
// JQUERY FAQ
// ======================================

function initFAQ() {

  if (window.jQuery) {

    $(".faq-question").on("click", function() {

      $(this).next(".faq-answer").stop(true, true).slideToggle(220);

      $(this).find("span").text(
        $(this).find("span").text() === "＋" ? "－" : "＋"
      );

    });

  }

}


// ======================================
// MENJALANKAN SEMUA FUNGSI
// ======================================

document.addEventListener("DOMContentLoaded", () => {

  initNavigation();

  renderFeatured();

  renderSchedule();

  initEventFilters();

  initBooking();

  initFAQ();

});