let daftarBarber = [
  { inisial: "EG", nama: "Erlan Galih", keahlian: "Classic pompadour specialist", tersedia: true, booking: 4 },
  { inisial: "RH", nama: "Rian Hermawan", keahlian: "Skin fade & classic cuts", tersedia: true, booking: 2 },
  { inisial: "FS", nama: "Fajar Sadboy", keahlian: "Haircut premium", tersedia: false, booking: 0 }
];

function buatInisial(nama) {
  let bagian = nama.trim().split(" ");
  if (bagian.length === 1) return bagian[0].substring(0, 2).toUpperCase();
  return (bagian[0][0] + bagian[1][0]).toUpperCase();
}

function renderDaftarBarber() {
  let tbody = document.getElementById("tabelBarberBody");
  let cari = (document.getElementById("searchBarberInput").value || "").toLowerCase();
  tbody.innerHTML = "";

  daftarBarber.forEach(function (b, idx) {
    if (b.nama.toLowerCase().includes(cari) || b.keahlian.toLowerCase().includes(cari)) {
      let badgeStatus = b.tersedia
        ? `<span class="pill-green" style="cursor:pointer;" onclick="toggleStatusBarber(${idx})">&bull; Tersedia</span>`
        : `<span class="pill-red" style="cursor:pointer;" onclick="toggleStatusBarber(${idx})">&bull; Cuti tahunan</span>`;

      tbody.innerHTML += `
        <tr>
          <td>
            <div class="barber-cell">
              <div class="avatar-circle gray">${b.inisial}</div>
              <div>
                <strong>${b.nama}</strong>
                <span>${b.keahlian}</span>
              </div>
            </div>
          </td>
          <td>${badgeStatus}</td>
          <td>${b.booking}</td>
          <td class="text-right">
            <button type="button" class="edit-btn" onclick="editBarber(${idx})">Edit</button>
          </td>
        </tr>
      `;
    }
  });

  document.getElementById("badgeJumlahBarber").textContent = daftarBarber.length + " barber";
}

function toggleStatusBarber(idx) {
  daftarBarber[idx].tersedia = !daftarBarber[idx].tersedia;
  renderDaftarBarber();
}

function editBarber(idx) {
  let namaBaru = prompt("Ubah nama barber:", daftarBarber[idx].nama);
  if (namaBaru && namaBaru.trim() !== "") {
    daftarBarber[idx].nama = namaBaru.trim();
    daftarBarber[idx].inisial = buatInisial(namaBaru);
  }
  let skillBaru = prompt("Ubah keahlian barber:", daftarBarber[idx].keahlian);
  if (skillBaru && skillBaru.trim() !== "") {
    daftarBarber[idx].keahlian = skillBaru.trim();
  }
  renderDaftarBarber();
}

function tambahBarberBaru() {
  let nama = document.getElementById("inputNamaBarber").value.trim();
  let keahlian = document.getElementById("inputKeahlianBarber").value.trim();

  if (!nama || !keahlian) {
    alert("Nama lengkap barber dan keahlian wajib diisi!");
    return;
  }

  daftarBarber.push({
    inisial: buatInisial(nama),
    nama: nama,
    keahlian: keahlian,
    tersedia: true,
    booking: 0
  });

  document.getElementById("inputNamaBarber").value = "";
  document.getElementById("inputKeahlianBarber").value = "";
  renderDaftarBarber();
}

renderDaftarBarber();
