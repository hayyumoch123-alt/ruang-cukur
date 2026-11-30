function togglePasswordLogin() {
  let inputPass = document.getElementById("loginPassword");
  let tombolShow = document.getElementById("toggleLoginPass");

  if (inputPass.type == "password") {
    inputPass.type = "text";
    tombolShow.textContent = "Hide";
  } else {
    inputPass.type = "password";
    tombolShow.textContent = "Show";
  }
}

function prosesLogin() {
  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value.trim();

  if (email == "" || password == "") {
    alert("Email dan password tidak boleh kosong!");
  } else {
    localStorage.setItem("sudahLogin", "true");
    window.location.href = "rc-home.html";
  }
}

function lupaPassword() {
  let emailReset = prompt("Masukkan alamat email Anda untuk reset password:");

  if (emailReset != null && emailReset != "") {
    alert("Link reset password telah dikirim ke " + emailReset);
  }
}

function loginGoogle() {
  localStorage.setItem("sudahLogin", "true");
  window.location.href = "rc-home.html";
}