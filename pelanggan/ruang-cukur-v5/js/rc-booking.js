let layananDipilih = localStorage.getItem("layananDipilih");
let hargaDipilih = localStorage.getItem("hargaDipilih");

if (layananDipilih == null || layananDipilih == "") {
  layananDipilih = "Regular";
}
if (hargaDipilih == null || hargaDipilih == "") {
  hargaDipilih = "Rp 40.000";
}

document.getElementById("sumService").textContent = layananDipilih;
document.getElementById("sumTotal").textContent = hargaDipilih;

let barberDipilih = "Rizky";
let tanggalDipilih = "20 Sep";
let jamDipilih = "10.00";

let daftarJam = [
  "10.00", "11.00", "12.00", "13.00",
  "14.00", "15.00", "16.00", "17.00",
  "18.00", "19.00", "20.00", "21.00"
];

let wadahJam = document.getElementById("slotJamContainer");

for (let i = 0; i < daftarJam.length; i++) {
  let jam = daftarJam[i];

  if (jam == "11.00") {
    wadahJam.innerHTML += `<button type="button" class="time-btn disabled" disabled>${jam}</button>`;
  } else if (jam == "10.00") {
    wadahJam.innerHTML += `<button type="button" class="time-btn active" onclick="pilihJam(this, '${jam}')">${jam}</button>`;
  } else {
    wadahJam.innerHTML += `<button type="button" class="time-btn" onclick="pilihJam(this, '${jam}')">${jam}</button>`;
  }
}

function pilihBarber(nama) {
  barberDipilih = nama;

  document.getElementById("barber-Rizky").className = "barber-select-card";
  document.getElementById("barber-Dimas").className = "barber-select-card";
  document.getElementById("check-Rizky").className = "radio-circle";
  document.getElementById("check-Dimas").className = "radio-circle";
  document.getElementById("check-Rizky").textContent = "";
  document.getElementById("check-Dimas").textContent = "";

  document.getElementById("barber-" + nama).className = "barber-select-card selected";
  document.getElementById("check-" + nama).className = "radio-circle active";
  document.getElementById("check-" + nama).textContent = "✓";

  document.getElementById("sumBarber").textContent = barberDipilih;
}

function pilihTanggal(indexTombol, labelTanggal) {
  tanggalDipilih = labelTanggal;

  for (let i = 0; i < 3; i++) {
    document.getElementById("tgl-" + i).className = "date-btn";
  }

  document.getElementById("tgl-" + indexTombol).className = "date-btn active";
  document.getElementById("sumDate").textContent = tanggalDipilih;
}

function pilihTanggalKalender() {
  let nilaiKalender = document.getElementById("customTanggal").value;
  if (nilaiKalender != "") {
    tanggalDipilih = nilaiKalender;
    document.getElementById("sumDate").textContent = tanggalDipilih;
  }
}

function pilihJam(tombolDiklik, jam) {
  jamDipilih = jam;

  let semuaTombolJam = document.getElementsByClassName("time-btn");
  for (let i = 0; i < semuaTombolJam.length; i++) {
    if (semuaTombolJam[i].disabled == false) {
      semuaTombolJam[i].className = "time-btn";
    }
  }

  tombolDiklik.className = "time-btn active";
  document.getElementById("sumTime").textContent = jamDipilih;
}

function konfirmasiBooking() {
  localStorage.setItem("barberDipilih", barberDipilih);
  localStorage.setItem("layananDipilih", layananDipilih);
  localStorage.setItem("tanggalDipilih", tanggalDipilih);
  localStorage.setItem("jamDipilih", jamDipilih);
  localStorage.setItem("hargaDipilih", hargaDipilih);

  window.location.href = "rc-pembayaran.html";
}
