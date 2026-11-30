let jadwalHariIni = [
  {
    id: 1,
    jamMulai: "09.00",
    jamSelesai: "sampai 10.00",
    nama: "Erlan",
    layanan: "Premium haircut",
    catatan: "–",
    telepon: "+62 678 9213 02",
    status: "BERJALAN"
  },
  {
    id: 2,
    jamMulai: "10.00",
    jamSelesai: "sampai 11.00",
    nama: "hayyu",
    layanan: "Premium haircut",
    catatan: "–",
    telepon: "+62 678 9213 02",
    status: "DIPROSES"
  },
  {
    id: 3,
    jamMulai: "12.00",
    jamSelesai: "sampai 13.00",
    nama: "erlan",
    layanan: "Premium haircut",
    catatan: "–",
    telepon: "+62 678 9213 02",
    status: "DIPROSES"
  }
];

let daftarAntrian = [
  {
    id: 101,
    jamMulai: "13.00",
    jamSelesai: "sampai 14.00",
    nama: "Farhan Ramadhan",
    layanan: "Men's Haircut – Regular",
    catatan: "Low fade",
    telepon: "+62 812 3411 90",
    status: "DIPROSES"
  },
  {
    id: 102,
    jamMulai: "14.00",
    jamSelesai: "sampai 15.00",
    nama: "Bagus Pratama",
    layanan: "Men's Smoothing",
    catatan: "Natural sleek",
    telepon: "+62 813 7782 11",
    status: "DIPROSES"
  },
  {
    id: 103,
    jamMulai: "15.00",
    jamSelesai: "sampai 16.00",
    nama: "Andi Wijaya",
    layanan: "Men's Haircut – Platinum",
    catatan: "–",
    telepon: "+62 857 9012 44",
    status: "DIPROSES"
  },
  {
    id: 104,
    jamMulai: "16.00",
    jamSelesai: "sampai 17.00",
    nama: "Rizky Aditya",
    layanan: "Premium haircut",
    catatan: "Trim kumis",
    telepon: "+62 821 4455 78",
    status: "DIPROSES"
  },
  {
    id: 105,
    jamMulai: "17.00",
    jamSelesai: "sampai 18.00",
    nama: "Dimas Saputra",
    layanan: "Men's Haircut – Regular",
    catatan: "–",
    telepon: "+62 838 2219 04",
    status: "DIPROSES"
  }
];

let tabAktif = "jadwal";
let jumlahSelesai = 8;

function renderDaftar() {
  let wadah = document.getElementById("scheduleListContainer");
  let dataSumber = tabAktif === "jadwal" ? jadwalHariIni : daftarAntrian;
  wadah.innerHTML = "";

  let hitungBerjalan = 0;

  dataSumber.forEach(function (item, idx) {
    if (item.status === "BERJALAN") {
      hitungBerjalan++;
    }

    let isBerjalan = item.status === "BERJALAN";
    let isSelesai = item.status === "SELESAI";

    let cardClass = isBerjalan ? "schedule-card active-card" : "schedule-card";
    let timeBoxClass = isBerjalan ? "time-box dark" : "time-box light";

    let pillClass = "status-pill diproses";
    if (isBerjalan) pillClass = "status-pill berjalan";
    if (isSelesai) pillClass = "status-pill selesai";

    let tombolHTML = isSelesai
      ? `<button type="button" class="btn-done completed" disabled>&#10003; Selesai</button>`
      : `<button type="button" class="btn-done" onclick="tandaiSelesai(${idx})">&#10003; Tandai selesai</button>`;

    wadah.innerHTML += `
      <div class="${cardClass}">
        <div class="schedule-left">
          <div class="${timeBoxClass}">
            <span class="time-tag">JAM</span>
            <div class="time-main">${item.jamMulai}</div>
            <span class="time-sub">${item.jamSelesai}</span>
          </div>

          <div class="cust-info">
            <h3>${item.nama}</h3>
            <div class="cust-service">${item.layanan} &middot; catatan: ${item.catatan}</div>
            <div class="cust-phone">${item.telepon}</div>
          </div>
        </div>

        <div class="schedule-right">
          <span class="${pillClass}">${item.status}</span>
          ${tombolHTML}
        </div>
      </div>
    `;
  });

  if (tabAktif === "jadwal") {
    document.getElementById("judulDaftar").textContent = "JADWAL PELAYANAN AKTIF";
    document.getElementById("jumlahPelangganNote").textContent = jadwalHariIni.length + " pelanggan hari ini";
    document.getElementById("statBerjalan").textContent = hitungBerjalan;
  } else {
    document.getElementById("judulDaftar").textContent = "DAFTAR ANTRIAN MENUNGGU";
    document.getElementById("jumlahPelangganNote").textContent = daftarAntrian.length + " pelanggan dalam antrian";
  }

  document.getElementById("statSelesai").textContent = jumlahSelesai;
}

function tandaiSelesai(idx) {
  let dataSumber = tabAktif === "jadwal" ? jadwalHariIni : daftarAntrian;
  if (dataSumber[idx].status === "SELESAI") return;

  dataSumber[idx].status = "SELESAI";
  jumlahSelesai++;

  // Jika slot berjalan selesai, otomatis naikkan antrian berikutnya menjadi BERJALAN
  if (tabAktif === "jadwal") {
    let berikut = jadwalHariIni.find(function (d) {
      return d.status === "DIPROSES";
    });
    if (berikut) {
      berikut.status = "BERJALAN";
    }
  }

  renderDaftar();
}

function gantiTabDashboard(namaTab) {
  tabAktif = namaTab;
  document.getElementById("tabJadwal").className = namaTab === "jadwal" ? "tab-btn active" : "tab-btn";
  document.getElementById("tabAntrian").className = namaTab === "antrian" ? "tab-btn active" : "tab-btn";
  renderDaftar();
}

renderDaftar();
