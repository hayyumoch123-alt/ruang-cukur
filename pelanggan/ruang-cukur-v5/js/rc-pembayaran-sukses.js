let kode = localStorage.getItem("kodeBooking") || "RC-8492";
let nama = localStorage.getItem("namaPemesan") || "Eka Fajar";
let telepon = localStorage.getItem("teleponPemesan") || "08383004202";
let barber = localStorage.getItem("barberDipilih") || "Rizky";
let layanan = localStorage.getItem("layananDipilih") || "Regular";
let tanggal = localStorage.getItem("tanggalDipilih") || "20 Sep";
let jam = localStorage.getItem("jamDipilih") || "10.00";
let metode = localStorage.getItem("metodePembayaran") || "QRIS";
let total = localStorage.getItem("hargaDipilih") || "Rp 40.000";

document.getElementById("recKode").textContent = "#" + kode;
document.getElementById("recNama").textContent = nama;
document.getElementById("recTelepon").textContent = telepon;
document.getElementById("recBarber").textContent = barber;
document.getElementById("recService").textContent = "Men's Haircut – " + layanan;
document.getElementById("recSchedule").textContent = tanggal + " · " + jam;
document.getElementById("recMetode").textContent = metode;
document.getElementById("recTotal").textContent = total;

if (metode == "Pay at Barbershop") {
  document.getElementById("bannerStatusPill").textContent = "RESERVATION CONFIRMED";
  document.getElementById("recStatusBayar").textContent = "PAY AT SHOP";
} else {
  document.getElementById("bannerStatusPill").textContent = "PAYMENT SUCCESSFUL";
  document.getElementById("recStatusBayar").textContent = "PAID";
}
