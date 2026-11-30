const dataLaporan = {
  hari: {
    pendapatan: "Rp 2.480.000",
    deltaPendapatan: "+12%",
    ketPendapatan: "dari kemarin",
    booking: "12",
    deltaBooking: "+3",
    ketBooking: "dari kemarin",
    batal: "11%",
    detailBatal: "2 dari 18",
    subGrafik: "Hari ini, dalam ratusan ribu rupiah",
    grafik: [
      { jam: "09", nilai: 42, peak: false },
      { jam: "10", nilai: 65, peak: false },
      { jam: "11", nilai: 34, peak: false },
      { jam: "12", nilai: 85, peak: false },
      { jam: "13", nilai: 54, peak: false },
      { jam: "14", nilai: 96, peak: true },
      { jam: "15", nilai: 75, peak: false },
      { jam: "16", nilai: 42, peak: false },
      { jam: "17", nilai: 65, peak: false }
    ],
    terlaris: [
      { nama: "1.  Men's Haircut", jumlah: "14 booking", persen: 100 },
      { nama: "2.  Men's Smoothing", jumlah: "4 booking", persen: 29 }
    ]
  },
  minggu: {
    pendapatan: "Rp 14.920.000",
    deltaPendapatan: "+18%",
    ketPendapatan: "dari minggu lalu",
    booking: "107",
    deltaBooking: "+15",
    ketBooking: "dari minggu lalu",
    batal: "7%",
    detailBatal: "8 dari 115",
    subGrafik: "Minggu ini, dalam jutaan rupiah",
    grafik: [
      { jam: "09", nilai: 50, peak: false },
      { jam: "10", nilai: 72, peak: false },
      { jam: "11", nilai: 60, peak: false },
      { jam: "12", nilai: 88, peak: false },
      { jam: "13", nilai: 76, peak: false },
      { jam: "14", nilai: 98, peak: true },
      { jam: "15", nilai: 82, peak: false },
      { jam: "16", nilai: 64, peak: false },
      { jam: "17", nilai: 74, peak: false }
    ],
    terlaris: [
      { nama: "1.  Men's Haircut", jumlah: "84 booking", persen: 100 },
      { nama: "2.  Men's Smoothing", jumlah: "23 booking", persen: 27 }
    ]
  },
  bulan: {
    pendapatan: "Rp 58.640.000",
    deltaPendapatan: "+24%",
    ketPendapatan: "dari bulan lalu",
    booking: "428",
    deltaBooking: "+62",
    ketBooking: "dari bulan lalu",
    batal: "6%",
    detailBatal: "26 dari 454",
    subGrafik: "Bulan ini, rata-rata per jam operasional",
    grafik: [
      { jam: "09", nilai: 55, peak: false },
      { jam: "10", nilai: 78, peak: false },
      { jam: "11", nilai: 68, peak: false },
      { jam: "12", nilai: 90, peak: false },
      { jam: "13", nilai: 80, peak: false },
      { jam: "14", nilai: 100, peak: true },
      { jam: "15", nilai: 86, peak: false },
      { jam: "16", nilai: 70, peak: false },
      { jam: "17", nilai: 79, peak: false }
    ],
    terlaris: [
      { nama: "1.  Men's Haircut", jumlah: "340 booking", persen: 100 },
      { nama: "2.  Men's Smoothing", jumlah: "88 booking", persen: 26 }
    ]
  }
};

function ubahPeriodeLaporan(periode) {
  document.getElementById("lap-hari").className = periode === "hari" ? "seg-btn active" : "seg-btn";
  document.getElementById("lap-minggu").className = periode === "minggu" ? "seg-btn active" : "seg-btn";
  document.getElementById("lap-bulan").className = periode === "bulan" ? "seg-btn active" : "seg-btn";

  let d = dataLaporan[periode];
  document.getElementById("lapPendapatan").textContent = d.pendapatan;
  document.getElementById("lapDeltaPendapatan").textContent = d.deltaPendapatan;
  document.getElementById("lapKetPendapatan").textContent = d.ketPendapatan;
  document.getElementById("lapBooking").textContent = d.booking;
  document.getElementById("lapDeltaBooking").textContent = d.deltaBooking;
  document.getElementById("lapKetBooking").textContent = d.ketBooking;
  document.getElementById("lapBatal").textContent = d.batal;
  document.getElementById("lapDetailBatal").textContent = d.detailBatal;
  document.getElementById("lapSubGrafik").textContent = d.subGrafik;

  let wadahChart = document.getElementById("chartPendapatanJam");
  wadahChart.innerHTML = "";
  d.grafik.forEach(function (g) {
    let cls = g.peak ? "bar-fill peak" : "bar-fill";
    wadahChart.innerHTML += `
      <div class="bar-col">
        <div class="${cls}" style="height: ${g.nilai}%;"></div>
        <span class="bar-label">${g.jam}</span>
      </div>
    `;
  });

  let wadahTerlaris = document.getElementById("topServiceList");
  wadahTerlaris.innerHTML = "";
  d.terlaris.forEach(function (t) {
    wadahTerlaris.innerHTML += `
      <div>
        <div class="top-srv-head">
          <strong>${t.nama}</strong>
          <span>${t.jumlah}</span>
        </div>
        <div class="progress-track">
          <div class="progress-bar" style="width: ${t.persen}%;"></div>
        </div>
      </div>
    `;
  });
}

function unduhLaporanCSV() {
  let pendapatan = document.getElementById("lapPendapatan").textContent;
  let booking = document.getElementById("lapBooking").textContent;
  let batal = document.getElementById("lapBatal").textContent;

  let isiCSV =
    "Metrik,Nilai\n" +
    "Total Pendapatan,\"" + pendapatan + "\"\n" +
    "Total Booking," + booking + "\n" +
    "Tingkat Pembatalan," + batal + "\n";

  let blob = new Blob([isiCSV], { type: "text/csv;charset=utf-8;" });
  let url = URL.createObjectURL(blob);
  let link = document.createElement("a");
  link.href = url;
  link.download = "laporan-ruang-cukur.csv";
  link.click();
}

ubahPeriodeLaporan("hari");
