let kategoriLayanan = [
  {
    judul: "Men's Haircut",
    paket: [
      { nama: "Reguler", harga: "Rp 40.000" },
      { nama: "Premium", harga: "Rp 80.000" },
      { nama: "Platinum", harga: "Rp 100.000" }
    ]
  },
  {
    judul: "Men's Smoothing",
    paket: [
      { nama: "Reguler", harga: "Rp 150.000" }
    ]
  }
];

function renderLayanan() {
  let wadah = document.getElementById("wadahKategoriLayanan");
  wadah.innerHTML = "";

  kategoriLayanan.forEach(function (kat, katIdx) {
    let barisHTML = "";
    kat.paket.forEach(function (p, pktIdx) {
      barisHTML += `
        <tr>
          <td>${p.nama}</td>
          <td><strong>${p.harga}</strong></td>
          <td class="text-right">
            <button type="button" class="edit-btn" onclick="editPaketLayanan(${katIdx}, ${pktIdx})">Edit</button>
          </td>
        </tr>
      `;
    });

    wadah.innerHTML += `
      <div class="card-panel">
        <div class="service-cat-header">
          <div class="service-cat-left">
            <div class="gray-square"></div>
            <div>
              <strong>${kat.judul}</strong>
              <span>${kat.paket.length} paket layanan</span>
            </div>
          </div>
          <span class="pill-green">&bull; Aktif</span>
        </div>

        <table class="data-table">
          <thead>
            <tr>
              <th>PAKET</th>
              <th>HARGA</th>
              <th class="text-right">AKSI</th>
            </tr>
          </thead>
          <tbody>
            ${barisHTML}
          </tbody>
        </table>
      </div>
    `;
  });
}

function editPaketLayanan(katIdx, pktIdx) {
  let item = kategoriLayanan[katIdx].paket[pktIdx];
  let hargaBaru = prompt("Ubah harga untuk " + kategoriLayanan[katIdx].judul + " (" + item.nama + "):", item.harga);
  if (hargaBaru && hargaBaru.trim() !== "") {
    item.harga = hargaBaru.trim();
    renderLayanan();
  }
}

function tambahLayananBaru() {
  let namaKat = document.getElementById("inputNamaLayanan").value.trim();
  let namaPaket = document.getElementById("inputPaketLayanan").value.trim();
  let harga = document.getElementById("inputHargaLayanan").value.trim();

  if (!namaKat || !namaPaket || !harga) {
    alert("Semua kolom layanan wajib diisi!");
    return;
  }

  let ditemukan = kategoriLayanan.find(function (k) {
    return k.judul.toLowerCase() === namaKat.toLowerCase();
  });

  if (ditemukan) {
    ditemukan.paket.push({ nama: namaPaket, harga: harga });
  } else {
    kategoriLayanan.push({
      judul: namaKat,
      paket: [{ nama: namaPaket, harga: harga }]
    });
  }

  document.getElementById("inputNamaLayanan").value = "";
  document.getElementById("inputPaketLayanan").value = "";
  document.getElementById("inputHargaLayanan").value = "";
  renderLayanan();
}

renderLayanan();
