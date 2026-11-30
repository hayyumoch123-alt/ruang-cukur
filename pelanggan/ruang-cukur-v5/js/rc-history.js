let riwayatBooking = [
  {
    kode: "RC-8401",
    namaPemesan: "Eka Fajar",
    teleponPemesan: "08383004202",
    tanggal: "20",
    bulan: "SEP",
    layanan: "Men's Haircut – Regular",
    paketDetail: "Wash + Cut + Pomade Styling",
    status: "Processing",
    barber: "Erlan",
    jam: "10.00",
    metode: "QRIS",
    statusBayar: "Paid",
    detail: "Wash + Cut + Pomade Styling",
    harga: "Rp 40.000"
  },
  {
    kode: "RC-8395",
    namaPemesan: "Eka Fajar",
    teleponPemesan: "08383004202",
    tanggal: "21",
    bulan: "SEP",
    layanan: "Men's Haircut – Regular",
    paketDetail: "Wash + Cut + Pomade Styling",
    status: "Processing",
    barber: "Erlan",
    jam: "10.00",
    metode: "Bank Transfer",
    statusBayar: "Paid",
    detail: "Wash + Cut + Pomade Styling",
    harga: "Rp 40.000"
  },
  {
    kode: "RC-8388",
    namaPemesan: "Eka Fajar",
    teleponPemesan: "08383004202",
    tanggal: "22",
    bulan: "SEP",
    layanan: "Men's Haircut – Regular",
    paketDetail: "Wash + Cut + Pomade Styling",
    status: "Processing",
    barber: "Erlan",
    jam: "10.00",
    metode: "E-Wallet",
    statusBayar: "Paid",
    detail: "Wash + Cut + Pomade Styling",
    harga: "Rp 40.000"
  },
  {
    kode: "RC-8312",
    namaPemesan: "Eka Fajar",
    teleponPemesan: "08383004202",
    tanggal: "14",
    bulan: "SEP",
    layanan: "Men's Haircut – Regular",
    paketDetail: "Wash + Cut + Pomade Styling",
    status: "Completed",
    barber: "Erlan",
    jam: "10.00",
    metode: "QRIS",
    statusBayar: "Paid",
    detail: "Wash + Cut + Pomade Styling",
    harga: "Rp 40.000"
  }
];

function dapatkanDetailPaket(namaLayanan) {
  let teks = namaLayanan.toLowerCase();
  if (teks.includes("premium")) {
    return "Regular package + Hot towel shave + Head massage";
  } else if (teks.includes("platinum")) {
    return "Premium package + Hair spa + Massage";
  } else if (teks.includes("smoothing")) {
    return "Hair straightening, smoothing & styling";
  } else {
    return "Wash + Cut + Pomade Styling";
  }
}

let adaBookingBaru = localStorage.getItem("adaBookingBaru");
if (adaBookingBaru == "true") {
  let kodeBaru = localStorage.getItem("kodeBooking") || "RC-8492";
  let namaBaru = localStorage.getItem("namaPemesan") || "Eka Fajar";
  let teleponBaru = localStorage.getItem("teleponPemesan") || "08383004202";
  let barberBaru = localStorage.getItem("barberDipilih") || "Rizky";
  let layananBaru = localStorage.getItem("layananDipilih") || "Regular";
  let tanggalBaru = localStorage.getItem("tanggalDipilih") || "20 Sep";
  let jamBaru = localStorage.getItem("jamDipilih") || "10.00";
  let hargaBaru = localStorage.getItem("hargaDipilih") || "Rp 40.000";
  let metodeBaru = localStorage.getItem("metodePembayaran") || "QRIS";

  let bagianTanggal = tanggalBaru.split(" ");
  let angkaHari = bagianTanggal[0] || "20";
  let namaBulan = (bagianTanggal[1] || "SEP").toUpperCase();
  let statusBayarBaru = metodeBaru == "Pay at Barbershop" ? "Pay at Counter" : "Paid";

  riwayatBooking.unshift({
    kode: kodeBaru,
    namaPemesan: namaBaru,
    teleponPemesan: teleponBaru,
    tanggal: angkaHari,
    bulan: namaBulan,
    layanan: "Men's Haircut – " + layananBaru,
    paketDetail: dapatkanDetailPaket(layananBaru),
    status: "Processing",
    barber: barberBaru,
    jam: jamBaru,
    metode: metodeBaru,
    statusBayar: statusBayarBaru,
    detail: "Paid via " + metodeBaru,
    harga: hargaBaru
  });

  document.getElementById("statTotal").textContent = "13";
  document.getElementById("statActive").textContent = "4";
  document.getElementById("statNextTime").textContent = tanggalBaru + " - " + jamBaru;
  document.getElementById("statNextDetail").textContent = "with " + barberBaru + " · Men's Haircut – " + layananBaru;
  document.getElementById("btn-All").innerHTML = "All &nbsp;5";
  document.getElementById("btn-Processing").innerHTML = "Processing &nbsp;4";
}

function tampilkanRiwayat(kategori) {
  let wadah = document.getElementById("historyList");
  wadah.innerHTML = "";
  let jumlahTampil = 0;

  for (let i = 0; i < riwayatBooking.length; i++) {
    let item = riwayatBooking[i];

    if (kategori == "All" || item.status == kategori) {
      jumlahTampil = jumlahTampil + 1;

      let warnaKotakTanggal = "date-box dark";
      let classStatus = "status-badge processing";
      let tombolKanan = "";

      if (item.status == "Completed") {
        warnaKotakTanggal = "date-box light";
        classStatus = "status-badge completed";
        tombolKanan = `<button type="button" class="btn-book-again" onclick="pesanLagiEvent(event)">Book Again</button>`;
      }

      wadah.innerHTML += `
        <div class="history-card" onclick="bukaRingkasan(${i})">
          <div class="history-left">
            <div class="${warnaKotakTanggal}">
              <span class="date-day">${item.tanggal}</span>
              <span class="date-month">${item.bulan}</span>
            </div>
            <div>
              <div class="booking-title-row">
                <h3>${item.layanan}</h3>
                <span class="${classStatus}">${item.status}</span>
              </div>
              <p class="booking-meta">with ${item.barber} &middot; ${item.jam} &middot; ${item.detail}</p>
              <span class="click-hint">View purchase summary &rarr;</span>
            </div>
          </div>
          <div class="history-right">
            <span class="booking-price">${item.harga}</span>
            ${tombolKanan}
          </div>
        </div>
      `;
    }
  }

  if (jumlahTampil == 0) {
    wadah.innerHTML = `<div class="empty-msg">Belum ada riwayat booking untuk kategori ${kategori}.</div>`;
  }
}

function bukaRingkasan(indexData) {
  let data = riwayatBooking[indexData];

  document.getElementById("modKode").textContent = "#" + data.kode;
  document.getElementById("modStatus").textContent = data.status;
  document.getElementById("modNama").textContent = data.namaPemesan;
  document.getElementById("modTelepon").textContent = data.teleponPemesan;
  document.getElementById("modLayanan").textContent = data.layanan;
  document.getElementById("modPaketDetail").textContent = data.paketDetail;
  document.getElementById("modBarber").textContent = data.barber;
  document.getElementById("modJadwal").textContent = data.tanggal + " " + data.bulan + " · " + data.jam;
  document.getElementById("modMetode").textContent = data.metode;
  document.getElementById("modStatusBayar").textContent = data.statusBayar;
  document.getElementById("modHarga").textContent = data.harga;

  document.getElementById("modalRingkasan").className = "modal-overlay show";
}

function tutupModalRingkasan() {
  document.getElementById("modalRingkasan").className = "modal-overlay";
}

function tutupModalLuar(event) {
  if (event.target.id == "modalRingkasan") {
    tutupModalRingkasan();
  }
}

function filterRiwayat(kategori) {
  document.getElementById("btn-All").className = "filter-btn";
  document.getElementById("btn-Processing").className = "filter-btn";
  document.getElementById("btn-Completed").className = "filter-btn";

  document.getElementById("btn-" + kategori).className = "filter-btn active";
  tampilkanRiwayat(kategori);
}

function pesanLagiEvent(event) {
  event.stopPropagation();
  window.location.href = "rc-services.html";
}

function pesanLagi() {
  window.location.href = "rc-services.html";
}

tampilkanRiwayat("All");
