const input = require("prompt-sync")();

console.log("=== Program Validasi Masuk Klub ===");

let umur = input("Masukkan Umur Anda: ");
umur = Number(umur);

if (umur < 21) {
  console.log("Hasil: DITOLAK (Umur belum cukup).");
} else {
  let uang = input("Berapa jumlah uang yang Anda bawa? ");
  uang = Number(uang);
  if (uang < 500000) {
    console.log("Hasil: DITOLAK (Uang tidak cukup).");
  } else {
    console.log("Hasil: BOLEH MASUK. Selamat menikmati!");
  }
}
