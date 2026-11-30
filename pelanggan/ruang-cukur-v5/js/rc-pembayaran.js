let barber = localStorage.getItem("barberDipilih") || "Rizky";
let layanan = localStorage.getItem("layananDipilih") || "Regular";
let tanggal = localStorage.getItem("tanggalDipilih") || "20 Sep";
let jam = localStorage.getItem("jamDipilih") || "10.00";
let total = localStorage.getItem("hargaDipilih") || "Rp 40.000";

document.getElementById("payBarber").textContent = barber;
document.getElementById("payService").textContent = layanan;
document.getElementById("payDate").textContent = tanggal;
document.getElementById("payTime").textContent = jam;
document.getElementById("payTotal").textContent = total;

let metodeTerpilih = "QRIS";

function pilihMetode(indexPilihan, namaMetode) {
  metodeTerpilih = namaMetode;

  for (let i = 0; i < 4; i++) {
    document.getElementById("metode-" + i).className = "method-card";
    document.getElementById("radio-" + i).className = "radio-circle";
    document.getElementById("radio-" + i).textContent = "";
  }

  document.getElementById("metode-" + indexPilihan).className = "method-card selected";
  document.getElementById("radio-" + indexPilihan).className = "radio-circle active";
  document.getElementById("radio-" + indexPilihan).textContent = "✓";

  document.getElementById("sumPayment").textContent = metodeTerpilih;
}

function prosesBayar() {
  let namaLengkap = document.getElementById("payNama").value;
  let nomorHp = document.getElementById("payTelepon").value;
  let emailPemesan = document.getElementById("payEmail").value;

  if (namaLengkap == "" || nomorHp == "") {
    alert("Harap isi Full Name dan Phone Number terlebih dahulu!");
  } else {
    let angkaAcak = Math.floor(1000 + Math.random() * 9000);
    let kodeBooking = "RC-" + angkaAcak;

    localStorage.setItem("namaPemesan", namaLengkap);
    localStorage.setItem("teleponPemesan", nomorHp);
    localStorage.setItem("emailPemesan", emailPemesan);
    localStorage.setItem("metodePembayaran", metodeTerpilih);
    localStorage.setItem("kodeBooking", kodeBooking);
    localStorage.setItem("adaBookingBaru", "true");

    window.location.href = "rc-pembayaran-sukses.html";
  }
}
