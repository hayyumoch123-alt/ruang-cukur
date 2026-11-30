let statusLogin = localStorage.getItem("sudahLogin");
let wadahAuth = document.getElementById("navAuth");

if (statusLogin == "true") {
  wadahAuth.innerHTML = `
    <a href="rc-profile.html" class="profile-icon" title="My Profile">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="8" r="4"></circle>
        <path d="M5 20c0-3.8 3.1-7 7-7s7 3.2 7 7"></path>
      </svg>
    </a>
  `;
} else {
  wadahAuth.innerHTML = `
    <a href="rc-register.html" class="link-signin">Sign in</a>
    <a href="rc-login.html" class="btn-dark-sm">Login &#8599;</a>
  `;
}

let daftarGaya = ["FADE", "TAPER", "CROP", "POMPADOUR", "BEARD TRIM"];
let wadahMarquee = document.getElementById("marqueeBar");

for (let ulang = 0; ulang < 3; ulang++) {
  for (let i = 0; i < daftarGaya.length; i++) {
    wadahMarquee.innerHTML += `<span>${daftarGaya[i]}</span><span>/</span>`;
  }
}

let timBarber = [
  {
    nama: "ALEX CARTER",
    namaPanggilan: "Alex",
    rating: "5.0",
    foto: "js/Photo (3).png"
  },
  {
    nama: "MARCO ROSSI",
    namaPanggilan: "Marco",
    rating: "4.9",
    foto: "js/Photo (4).png"
  },
  {
    nama: "JAYDEN MALIK",
    namaPanggilan: "Jayden",
    rating: "4.9",
    foto: "js/barber 3.jpg"
  }
];

let daftarLayanan = [
  {
    nomor: "01",
    nama: "MEN'S HAIRCUT - REGULAR",
    namaSingkat: "Regular",
    deskripsi: "Wash + Cut + Pomade Styling",
    harga: "Rp 40.000"
  },
  {
    nomor: "02",
    nama: "MEN'S HAIRCUT - PREMIUM",
    namaSingkat: "Premium",
    deskripsi: "Regular package + Hot Towel shave + head massage",
    harga: "Rp 80.000"
  },
  {
    nomor: "03",
    nama: "MEN'S HAIRCUT - PLATINUM",
    namaSingkat: "Platinum",
    deskripsi: "Premium package + Hair spa + massage",
    harga: "Rp 100.000"
  },
  {
    nomor: "04",
    nama: "MEN'S SMOOTHING",
    namaSingkat: "Smoothing",
    deskripsi: "Hair-straightening service for men: smoother texture, less frizz, softer and easier to style",
    harga: "From Rp 150.000",
    hargaBersih: "Rp 150.000"
  }
];

let wadahTeam = document.getElementById("teamList");

timBarber.forEach(function (barber) {
  wadahTeam.innerHTML += `
    <div class="team-card">
      <img src="${barber.foto}" alt="${barber.nama}">
      <h3>${barber.nama}</h3>
      <div class="team-rating"><span>&#9733;&#9733;&#9733;&#9733;&#9733;</span> ${barber.rating}</div>
      <button class="btn-full-dark" onclick="pilihBarberHome()">
        Book with ${barber.namaPanggilan}
      </button>
    </div>
  `;
});

let wadahService = document.getElementById("serviceList");

daftarLayanan.forEach(function (item) {
  let hargaKirim = item.hargaBersih ? item.hargaBersih : item.harga;
  wadahService.innerHTML += `
    <div class="service-row">
      <div class="srv-left">
        <span class="srv-num">${item.nomor}</span>
        <div>
          <div class="srv-name">${item.nama}</div>
          <div class="srv-desc">${item.deskripsi}</div>
        </div>
      </div>
      <div class="srv-right">
        <span class="srv-price">${item.harga}</span>
        <button type="button" class="circle-arrow" onclick="pilihLayananHome('${item.namaSingkat}', '${hargaKirim}')">&rarr;</button>
      </div>
    </div>
  `;
});

function pilihBarberHome() {
  window.location.href = "rc-booking.html";
}

function pilihLayananHome(namaLayanan, hargaLayanan) {
  localStorage.setItem("layananDipilih", namaLayanan);
  localStorage.setItem("hargaDipilih", hargaLayanan);
  window.location.href = "rc-booking.html";
}
