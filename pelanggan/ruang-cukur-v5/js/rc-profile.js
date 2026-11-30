let dataProfil = {
  nama: "Eka Fajar",
  email: "ekafajar@gmail.com",
  telepon: "08383004202",
  tanggalLahir: "3-9-2010"
};

function bukaFormEdit() {
  document.getElementById("editNama").value = dataProfil.nama;
  document.getElementById("editEmail").value = dataProfil.email;
  document.getElementById("editTelepon").value = dataProfil.telepon;
  document.getElementById("editTglLahir").value = dataProfil.tanggalLahir;

  document.getElementById("tampilanProfil").style.display = "none";
  document.getElementById("formEditBox").style.display = "block";
}

function tutupFormEdit() {
  document.getElementById("tampilanProfil").style.display = "block";
  document.getElementById("formEditBox").style.display = "none";
}

function simpanProfil() {
  let namaBaru = document.getElementById("editNama").value;
  let emailBaru = document.getElementById("editEmail").value;
  let teleponBaru = document.getElementById("editTelepon").value;
  let tglBaru = document.getElementById("editTglLahir").value;

  if (namaBaru == "" || emailBaru == "" || teleponBaru == "") {
    alert("Nama, email, dan nomor telepon tidak boleh kosong!");
  } else {
    dataProfil.nama = namaBaru;
    dataProfil.email = emailBaru;
    dataProfil.telepon = teleponBaru;
    dataProfil.tanggalLahir = tglBaru;

    document.getElementById("cardNama").textContent = dataProfil.nama;
    document.getElementById("cardEmail").textContent = dataProfil.email;
    document.getElementById("infoEmail").textContent = dataProfil.email;
    document.getElementById("infoTelepon").textContent = dataProfil.telepon;
    document.getElementById("infoTglLahir").textContent = dataProfil.tanggalLahir;

    tutupFormEdit();
  }
}

function keluarAkun() {
  localStorage.setItem("sudahLogin", "false");
  window.location.href = "rc-home.html";
}
