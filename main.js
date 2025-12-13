const input = require("prompt-sync")();

console.log("=== Program Validasi Masuk Klub ===");

let umur = input("Masukkan Umur Anda: ");
umur = Number(umur);

if (umur < 21) {
  console.log("Hasil: DITOLAK (Umur belum cukup).");
} else {
  //lanjut logika uang
}
