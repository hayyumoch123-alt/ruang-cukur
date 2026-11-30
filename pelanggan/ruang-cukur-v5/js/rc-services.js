let paketHaircut = [
  {
    kode: "regular",
    tier: "REGULAR",
    harga: "Rp 40.000",
    populer: false,
    fitur1: "Wash",
    fitur2: "Cut",
    fitur3: "Pomade styling",
    teksTombol: "Choose Regular"
  },
  {
    kode: "premium",
    tier: "PREMIUM",
    harga: "Rp 80.000",
    populer: true,
    fitur1: "Regular package",
    fitur2: "Hot towel shave",
    fitur3: "Head massage",
    teksTombol: "Choose Premium"
  },
  {
    kode: "platinum",
    tier: "PLATINUM",
    harga: "Rp 100.000",
    populer: false,
    fitur1: "Premium package",
    fitur2: "Hair spa",
    fitur3: "Massage",
    teksTombol: "Choose Platinum"
  }
];

let wadahPaket = document.getElementById("haircutList");

for (let i = 0; i < paketHaircut.length; i++) {
  let item = paketHaircut[i];
  let classKartu = "price-card";
  let badgeHTML = "";
  let classTombol = "btn-dark";

  if (item.populer == true) {
    classKartu = "price-card popular";
    badgeHTML = `<span class="popular-badge">MOST POPULAR</span>`;
    classTombol = "btn-white";
  }

  wadahPaket.innerHTML += `
    <div class="${classKartu}">
      <div>
        <div class="card-top-row">
          <span class="tier-label">${item.tier}</span>
          ${badgeHTML}
        </div>
        <div class="price-amount">${item.harga}</div>
        <ul class="feature-list">
          <li>&#10003; &nbsp;${item.fitur1}</li>
          <li>&#10003; &nbsp;${item.fitur2}</li>
          <li>&#10003; &nbsp;${item.fitur3}</li>
        </ul>
      </div>
      <button class="${classTombol}" onclick="pilihPaket('${item.kode}')">${item.teksTombol}</button>
    </div>
  `;
}

let daftarBarber = [
  {
    nama: "Rizky Pratama",
    bio: "Rizky Pratama has 5 years of experience as a professional barber. He is skilled in low fade, mid fade, taper, undercut and classic haircuts, handles many hair types, and always puts precision and client satisfaction first.",
    foto: "js/Photo (3).png"
  },
  {
    nama: "Dimas Saputra",
    bio: "Dimas Saputra has worked as a barber for 4 years with expertise in a wide range of modern hairstyles. With a focus on detail, cleanliness and comfort, he serves clients of all ages with fades, tapers, crops, pompadours and classic cuts.",
    foto: "js/Photo (4).png"
  }
];

let wadahBarber = document.getElementById("barberServiceList");

daftarBarber.forEach(function (barber) {
  wadahBarber.innerHTML += `
    <div class="barber-card">
      <img src="${barber.foto}" alt="${barber.nama}">
      <div>
        <h4>${barber.nama}</h4>
        <p>${barber.bio}</p>
      </div>
    </div>
  `;
});

function pilihPaket(kodePaket) {
  let namaLayanan = "";
  let hargaLayanan = "";

  switch (kodePaket) {
    case "regular":
      namaLayanan = "Regular";
      hargaLayanan = "Rp 40.000";
      break;
    case "premium":
      namaLayanan = "Premium";
      hargaLayanan = "Rp 80.000";
      break;
    case "platinum":
      namaLayanan = "Platinum";
      hargaLayanan = "Rp 100.000";
      break;
    case "smoothing":
      namaLayanan = "Smoothing";
      hargaLayanan = "Rp 150.000";
      break;
    default:
      namaLayanan = "Regular";
      hargaLayanan = "Rp 40.000";
  }

  localStorage.setItem("layananDipilih", namaLayanan);
  localStorage.setItem("hargaDipilih", hargaLayanan);

  window.location.href = "rc-booking.html";
}
