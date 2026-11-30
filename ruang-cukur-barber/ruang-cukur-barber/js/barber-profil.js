function fokusEditProfil() {
  let inputNama = document.getElementById("inputNama");
  inputNama.focus();
  inputNama.select();
}

function simpanProfilBarber() {
  let nama = document.getElementById("inputNama").value.trim();
  let telepon = document.getElementById("inputTelepon").value.trim();
  let email = document.getElementById("inputEmail").value.trim();
  let spesialisasi = document.getElementById("inputSpesialisasi").value.trim();

  if (!nama || !telepon || !email) {
    alert("Nama lengkap, nomor telepon, dan email wajib diisi!");
    return;
  }

  document.getElementById("bannerNama").textContent = nama.toUpperCase();
  document.getElementById("bannerSpesialisasi").textContent = spesialisasi || "Skin fade & classic cuts";

  localStorage.setItem("barberProfilNama", nama);
  localStorage.setItem("barberProfilTelepon", telepon);
  localStorage.setItem("barberProfilEmail", email);
  localStorage.setItem("barberProfilSpesialisasi", spesialisasi);

  alert("Data profil barber berhasil disimpan!");
}

function bukaModalSandi() {
  document.getElementById("modalSandi").className = "modal-overlay show";
}

function tutupModalSandi() {
  document.getElementById("modalSandi").className = "modal-overlay";
  document.getElementById("sandiLama").value = "";
  document.getElementById("sandiBaru").value = "";
}

function tutupModalLuar(event) {
  if (event.target.id === "modalSandi") {
    tutupModalSandi();
  }
}

function simpanKataSandi() {
  let lama = document.getElementById("sandiLama").value;
  let baru = document.getElementById("sandiBaru").value;

  if (!lama || baru.length < 8) {
    alert("Masukkan kata sandi lama dan kata sandi baru minimal 8 karakter!");
    return;
  }

  tutupModalSandi();
  alert("Kata sandi berhasil diperbarui!");
}
