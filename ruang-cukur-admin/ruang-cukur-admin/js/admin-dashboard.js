let dataGrafik7 = [
  { label: "Sen", tinggi: 48, puncak: false },
  { label: "Sel", tinggi: 65, puncak: false },
  { label: "Rab", tinggi: 42, puncak: false },
  { label: "Kam", tinggi: 74, puncak: false },
  { label: "Jum", tinggi: 58, puncak: false },
  { label: "Sab", tinggi: 95, puncak: true },
  { label: "Min", tinggi: 70, puncak: false }
];

let dataGrafik30 = [
  { label: "Mgg 1", tinggi: 62, puncak: false },
  { label: "Mgg 2", tinggi: 78, puncak: false },
  { label: "Mgg 3", tinggi: 70, puncak: false },
  { label: "Mgg 4", tinggi: 92, puncak: true }
];

function renderGrafik(dataList) {
  let wadah = document.getElementById("chartBooking7Hari");
  wadah.innerHTML = "";
  dataList.forEach(function (item) {
    let classPeak = item.puncak ? "bar-fill peak" : "bar-fill";
    wadah.innerHTML += `
      <div class="bar-col">
        <div class="${classPeak}" style="height: ${item.tinggi}%;"></div>
        <span class="bar-label">${item.label}</span>
      </div>
    `;
  });
}

function ubahGrafikHari(tipe) {
  document.getElementById("btn7Hari").className = tipe === "7" ? "seg-btn active" : "seg-btn";
  document.getElementById("btn30Hari").className = tipe === "30" ? "seg-btn active" : "seg-btn";
  document.getElementById("subGrafikBooking").textContent = tipe === "7" ? "Total 107 booking" : "Total 428 booking";
  renderGrafik(tipe === "7" ? dataGrafik7 : dataGrafik30);
}

let barberHariIni = [
  { inisial: "RH", nama: "Rian Hermawan", keahlian: "Classic pompadour specialist", tersedia: true },
  { inisial: "EG", nama: "Erlan Galih", keahlian: "Skin fade & classic cuts", tersedia: true },
  { inisial: "FS", nama: "Fajar Sadboy", keahlian: "Haircut premium", tersedia: false }
];

let wadahBarber = document.getElementById("barberTodayList");
barberHariIni.forEach(function (b) {
  let badge = b.tersedia
    ? `<span class="pill-green">&bull; Tersedia</span>`
    : `<span class="pill-red">&bull; Cuti tahunan</span>`;
  wadahBarber.innerHTML += `
    <div class="barber-today-item">
      <div class="barber-left">
        <div class="avatar-circle gray">${b.inisial}</div>
        <div>
          <strong>${b.nama}</strong>
          <span>${b.keahlian}</span>
        </div>
      </div>
      ${badge}
    </div>
  `;
});

let antrianMenunggu = [
  {
    waktu: "09.00–10.00",
    inisial: "FR",
    pelanggan: "Farhan Ramadhan",
    layanan: "Premium haircut + Beard grooming",
    barber: "Rian Hermawan",
    status: "Diproses"
  },
  {
    waktu: "10.00–11.00",
    inisial: "BP",
    pelanggan: "Bagus Pratama",
    layanan: "Men's Haircut – Regular",
    barber: "Erlan Galih",
    status: "Diproses"
  },
  {
    waktu: "11.00–12.00",
    inisial: "AW",
    pelanggan: "Andi Wijaya",
    layanan: "Men's Smoothing",
    barber: "Rian Hermawan",
    status: "Diproses"
  }
];

function renderTabelMenunggu(kataKunci = "") {
  let tbody = document.getElementById("tabelMenungguBody");
  tbody.innerHTML = "";
  let totalDiproses = 0;

  antrianMenunggu.forEach(function (item, idx) {
    if (item.status === "Diproses") totalDiproses++;

    let cocok =
      item.pelanggan.toLowerCase().includes(kataKunci.toLowerCase()) ||
      item.barber.toLowerCase().includes(kataKunci.toLowerCase()) ||
      item.layanan.toLowerCase().includes(kataKunci.toLowerCase());

    if (cocok) {
      let statusHTML =
        item.status === "Diproses"
          ? `<span class="pill-amber">&bull; Diproses</span>`
          : item.status === "Dikonfirmasi"
          ? `<span class="pill-green">&bull; Dikonfirmasi</span>`
          : `<span class="pill-red">&bull; Dibatalkan</span>`;

      let aksiHTML =
        item.status === "Diproses"
          ? `<button type="button" class="btn-sm-outline" onclick="ubahStatusBooking(${idx}, 'Dibatalkan')">Batalkan</button>
             <button type="button" class="btn-sm-dark" onclick="ubahStatusBooking(${idx}, 'Dikonfirmasi')">Konfirmasi</button>`
          : `<span style="font-size:12px;color:#6b7280;">Selesai</span>`;

      tbody.innerHTML += `
        <tr>
          <td>${item.waktu}</td>
          <td>
            <div class="cust-cell">
              <div class="avatar-circle gray">${item.inisial}</div>
              <span>${item.pelanggan}</span>
            </div>
          </td>
          <td>${item.layanan}</td>
          <td>${item.barber}</td>
          <td>${statusHTML}</td>
          <td class="text-right">
            <div class="action-btns">${aksiHTML}</div>
          </td>
        </tr>
      `;
    }
  });

  document.getElementById("badgeMenunggu").textContent = totalDiproses + " booking";
}

function ubahStatusBooking(index, statusBaru) {
  antrianMenunggu[index].status = statusBaru;
  renderTabelMenunggu(document.getElementById("globalSearch").value);
}

function cariBookingDashboard() {
  let q = document.getElementById("globalSearch").value;
  renderTabelMenunggu(q);
}

function bukaModalBooking() {
  document.getElementById("modalBooking").className = "modal-overlay show";
}

function tutupModalBooking() {
  document.getElementById("modalBooking").className = "modal-overlay";
}

function simpanBookingBaru() {
  let nama = document.getElementById("newBookNama").value.trim();
  let waktu = document.getElementById("newBookWaktu").value.trim();
  let layanan = document.getElementById("newBookLayanan").value;
  let barber = document.getElementById("newBookBarber").value;

  if (!nama) {
    alert("Nama pelanggan wajib diisi!");
    return;
  }

  let kata = nama.split(" ");
  let inisial = (kata[0][0] + (kata[1] ? kata[1][0] : "")).toUpperCase();

  antrianMenunggu.unshift({
    waktu: waktu || "13.00–14.00",
    inisial: inisial,
    pelanggan: nama,
    layanan: layanan,
    barber: barber,
    status: "Diproses"
  });

  let angkaHariIni = parseInt(document.getElementById("dashBookingHariIni").textContent, 10);
  document.getElementById("dashBookingHariIni").textContent = angkaHariIni + 1;

  document.getElementById("newBookNama").value = "";
  tutupModalBooking();
  renderTabelMenunggu();
}

function gantiPeriodeDash() {
  let btn = document.getElementById("btnPeriodeDash");
  btn.textContent = btn.textContent === "Hari ini" ? "Minggu ini" : "Hari ini";
}

renderGrafik(dataGrafik7);
renderTabelMenunggu();
