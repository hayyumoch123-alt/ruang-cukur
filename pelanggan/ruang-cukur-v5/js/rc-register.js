function togglePassword() {
  let inputPass = document.getElementById("regPassword");
  let tombolShow = document.getElementById("toggleRegPass");

  if (inputPass.type == "password") {
    inputPass.type = "text";
    tombolShow.textContent = "Hide";
  } else {
    inputPass.type = "password";
    tombolShow.textContent = "Show";
  }
}

function prosesRegister() {
  let nama = document.getElementById("regNama").value;
  let telepon = document.getElementById("regTelepon").value;
  let email = document.getElementById("regEmail").value;
  let password = document.getElementById("regPassword").value;
  let setuju = document.getElementById("regSetuju").checked;

  if (nama == "" || telepon == "" || email == "" || password == "") {
    alert("Semua kolom wajib diisi!");
  } else if (password.length < 8) {
    alert("Password minimal harus 8 karakter!");
  } else if (setuju == false) {
    alert("Anda harus menyetujui Terms & Privacy Policy terlebih dahulu!");
  } else {
    window.location.href = "rc-login.html";
  }
}

function daftarGoogle() {
  localStorage.setItem("sudahLogin", "true");
  window.location.href = "rc-home.html";
}
