//No.1 (Assignment=)
let a;
let b = (a = 20);
console.log(a, b); //nilai dari a adalah: 20
                   //nilai dari b adalah: 20

//No.2 
let x;
let y = (x = 15);
console.log(x, y); //output dari kode tersebut adalah:

//No.3 (Mengubah variabel secara langsung)
let tabungan = 100000;
tabungan += 25000;
console.log(tabungan); //saldo tabungan andi setelah kode di jalankan

//No.4 
let uang = 50000;
uang -= 15000;
console.log(uang);

//No.5  (inkremen/dekremen)
let langkah = 0;
langkah++;
langkah++;
console.log(langkah); //jumlah langkah stelah kode dijalankan

//No.6 
let nyawa =5;
nyawa--;
console.log(nyawa); //nyawa pemain yang tersisa adalah

//No.7 (Mengetahui tipe data dengan typeof)
let nama = "andi";
console.log(typeof nama); //hasil dari typeof "nama"

//No.8 
let umur = 17;
let lulus = true;
console.log(typeof umur,typeof lulus) //hasil dari typeof "umur" dan "lulus"

//No.9 (Konversi angka, unary+)
let kasir = "3";
let jumlah1 = "5000"
console.log( +kasir * +jumlah1) //hasil dari jumlah barang

//No.10
let jumlah = "10";
let hasil = jumlah + 5;
console.log(+jumlah + +hasil)
// jumlah sebelum di konversi dari veriabel hasil adalah 105
// hasilnya adlah 115

//No.11 (Presendesi operator)
let hasil1 = 10 + 2 * 3;
console.log(hasil1); //hasil dari "hasil1" tanpa tanda kurung
//karena perkalian di dahulukan dari pada penjumlahan tambahan

//No.12 
let hasil2 = (10 + 2) * 3;
console.log(hasil2); //hasil berbeda karena yang didalam kurung lebih dahulukan

//No.13 ("unary, "binary", "operand")
let x1 = -8; // operator "-" dari opertor unary
let y1 = x1 + 4; //  operator "+" dari operator binary
                 // operand dari operator "+"  adalah x +  4;

//No.14
// operator "*" adalah binary
// ada 2 operand yang telibat dan nilai nya adalah 15 * 2;

//No.15 (penambahan pada string)
let namaDepan = "rina ";
let namaBelakang = "putri";
console.log("nama lengkap saya adalah " + namaDepan + namaBelakang); 

//No.16 ()
let barang = "buku ";
let harga = 15000;
console.log("harga " + barang + "adalah " + harga );

//No.17 (chaining assignments)
let health, energy, power;
health = energy = power =100;
console.log(health, energy, power); //hasil dari  assignments berantai

//No.18 ()
let a1, b2, c3;
a1 = b2 = c3 =50;
console.log(a1, b2, c3);
// karena assignments berantai

//No.19 (penjumlahan)
let roti = 5,
    harga1 = 4000,
    minuman = 10000;
console.log(roti * harga1 + minuman);

//No.20 ()
let siswa = 23,
    permen = 4,
    hasilPermen = siswa / permen;
console.log( hasilPermen % siswa, permen)
//jumlah dari permen yang dapat dibagi kan adalah 5.75
//hasil dari permen yang tersisa adalah 4