let saldo = 100000,
  jajan = 15000,
  beliPulsa = 25000,
  beliMakanan = 30000,
  tambahanUang = 50000;

let hasilPengurangan = saldo - jajan,
  hasilPengurangan2 = hasilPengurangan - beliPulsa,
  hasilPengurangan3 = hasilPengurangan2 - beliMakanan,
  hasilPengurangan4 = hasilPengurangan3 + tambahanUang;

console.log("===Aplikasi Dompet Sederhana===");
console.log("saldo awal anda: " + saldo + " rupiah");

console.log("saldo akhir adalah: " + hasilPengurangan + " rupiah");

console.log("saldo akhir adalah: " + hasilPengurangan2 + " rupiah");

console.log("saldo akhir adalah: " + hasilPengurangan3 + " rupiah");

console.log("saldo akhir adalah: " + hasilPengurangan4 + " rupiah");
