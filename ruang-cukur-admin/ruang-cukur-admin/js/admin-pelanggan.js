let daftarPelanggan = [
  { id: 1, inisial: "EG", nama: "Erlan Galih", telepon: "+62764896623", booking: 12, status: "Aktif" },
  { id: 2, inisial: "FR", nama: "Farhan Ramadhan", telepon: "+62764896712", booking: 8, status: "Aktif" },
  { id: 3, inisial: "BP", nama: "Bagus Pratama", telepon: "+62764897345", booking: 5, status: "Riwayat" },
  { id: 4, inisial: "AW", nama: "Andi Wijaya", telepon: "+62764898120", booking: 3, status: "Riwayat" },
  { id: 5, inisial: "RA", nama: "Rizky Aditya", telepon: "+62764895567", booking: 7, status: "Aktif" },
  { id: 6, inisial: "DS", nama: "Dimas Saputra", telepon: "+62764894408", booking: 2, status: "Riwayat" }
];

let filterStatusAktif = "Semua";
let indexTerpilih = 0;
let modeBaru = false;

function buatInisial(nama) {
  let bagian = nama.trim().split(" ");
  if (bagian.length === 1) return bagian[0].substring(0, 2).toUpperCase();
  return (bagian[0][0] + bagian[1][0]).toUpperCase();
}

function renderTabelPelanggan() {
  let tbody = document.getElementById("tabelPelangganBody");
  let cari = (
    document.getElementById("inputCariNama").value ||
    document.getElementById("topSearchPelanggan").value
  ).toLowerCase();

  tbody.innerHTML = "";

  daftarPelanggan.forEach(function (p, idx) {
    let cocokStatus = filterStatusAktif === "Semua" || p.status === filterStatusAktif;
    let cocokTeks = p.nama.toLowerCase().includes(cari) || p.telepon.toLowerCase().includes(cari);

    if (cocokStatus && cocokTeks) {
      let badge =
        p.status === "Aktif"
          ? `<span class="pill-green">&bull; Aktif</span>`
          : `<span class="pill-gray">&bull; Riwayat</span>`;

      let rowClass = !modeBaru && idx === indexTerpilih ? "selected-row" : "";

      tbody.innerHTML += `
        <tr class="${rowClass}">
          <td>
            <div class="cust-cell">
              <div class="avatar-circle gray">${p.inisial}</div>
              <span>${p.nama}</span>
            </div>
          </td>
          <td>${p.telepon}</td>
          <td>${p.booking}</td>
          <td>${badge}</td>
          <td class="text-right">
            <button type="button" class="edit-btn" onclick="pilihPelanggan(${idx})">Edit</button>
          </td>
        </tr>
      `;
    }
  });
}

function pilihPelanggan(idx) {
  modeBaru = false;
  indexTerpilih = idx;
  let p = daftarPelanggan[idx];

  document.getElementById("detJudulPanel").textContent = "Detail pelanggan";
  document.getElementById("detInisial").textContent = p.inisial;
  document.getElementById("detNama").value = p.nama;
  document.getElementById("detTelepon").value = p.telepon;
  document.getElementById("detPassword").value = "rahasia12345";

  let badge = document.getElementById("detStatusBadge");
  if (p.status === "Aktif") {
    badge.className = "pill-green";
    badge.innerHTML = "&bull; Aktif";
  } else {
    badge.className = "pill-gray";
    badge.innerHTML = "&bull; Riwayat";
  }

  document.getElementById("btnHapusPelanggan").style.visibility = "visible";
  renderTabelPelanggan();
}

function modeTambahPelanggan() {
  modeBaru = true;
  document.getElementById("detJudulPanel").textContent = "Tambah pelanggan baru";
  document.getElementById("detInisial").textContent = "+";
  document.getElementById("detNama").value = "";
  document.getElementById("detTelepon").value = "";
  document.getElementById("detPassword").value = "";
  document.getElementById("detStatusBadge").className = "pill-green";
  document.getElementById("detStatusBadge").innerHTML = "&bull; Baru";
  document.getElementById("btnHapusPelanggan").style.visibility = "hidden";
  renderTabelPelanggan();
}

function simpanPelanggan() {
  let nama = document.getElementById("detNama").value.trim();
  let telepon = document.getElementById("detTelepon").value.trim();

  if (!nama || !telepon) {
    alert("Nama lengkap dan nomor telepon wajib diisi!");
    return;
  }

  if (modeBaru) {
    daftarPelanggan.unshift({
      id: Date.now(),
      inisial: buatInisial(nama),
      nama: nama,
      telepon: telepon,
      booking: 0,
      status: "Aktif"
    });
    let totalEl = document.getElementById("statTotalPelanggan");
    totalEl.textContent = parseInt(totalEl.textContent, 10) + 1;
    pilihPelanggan(0);
  } else {
    daftarPelanggan[indexTerpilih].nama = nama;
    daftarPelanggan[indexTerpilih].telepon = telepon;
    daftarPelanggan[indexTerpilih].inisial = buatInisial(nama);
    pilihPelanggan(indexTerpilih);
  }
}

function hapusPelanggan() {
  if (daftarPelanggan.length <= 1) {
    alert("Minimal harus tersisa 1 data pelanggan.");
    return;
  }
  daftarPelanggan.splice(indexTerpilih, 1);
  let totalEl = document.getElementById("statTotalPelanggan");
  totalEl.textContent = parseInt(totalEl.textContent, 10) - 1;
  pilihPelanggan(0);
}

function setStatusFilter(status) {
  filterStatusAktif = status;
  document.getElementById("tab-Semua").className = status === "Semua" ? "seg-btn active" : "seg-btn";
  document.getElementById("tab-Aktif").className = status === "Aktif" ? "seg-btn active" : "seg-btn";
  document.getElementById("tab-Riwayat").className = status === "Riwayat" ? "seg-btn active" : "seg-btn";
  renderTabelPelanggan();
}

function filterPelanggan() {
  renderTabelPelanggan();
}

pilihPelanggan(0);
