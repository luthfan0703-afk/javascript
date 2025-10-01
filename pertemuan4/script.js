// unary
let x = 1;
x = -x;
console.log(x);

// binary
let a = 1,
  b = 2;

console.log(a + b);

// macam macam operasi math
// penambahan: +
// pengurangan: -
// perkalian: *
// pembagian: /
// sisa bagi: %
// eksponensial: **.

// sisa bagi
console.log(10 % 2);
console.log(3 % 6);

// eksponensial/pangkatan
console.log(2 ** 4); // 1.contoh 2x2x2x2=16
console.log(3 ** 5); // 2.contoh 3x3x3x3x3=243

// penambahan string dengan +
console.log(5 + 3);
console.log("abu" + "Dzar");
console.log("50" + "50");
// jika kedua string di jumlahkan menggunakan +, maka dia hanya di gabungkan, dan tidak di tambahkan
console.log(typeof +"50");

// konversi angka, unary

let kresek = 50;
console.log(+kresek);

let kresekHitam = "bakpao";
console.log(+kresekHitam);

let saklar = true;
console.log(+saklar);

let stringKosong = "";
console.log(+stringKosong);

let stringAngka = "50";
console.log(+stringAngka);

let apple = "40",
  manggo = "20";
console.log(+apple + +manggo);

// presedensi operator
console.log(1 + 2 * 2);
console.log((1 + 2) * 2);

// penetapan
let kresekUngu = 2 * 2 + 1;
console.log(kresekUngu);

let m = 1,
  n = 2,
  o = 3 - (m = n + 1);
console.log(o);

// Chaining assignments / Assignments berantai
let p, q, r;

p = q = r = 2 + 3;
console.log(p, q, r);

// Mengubah variabel secara langsung
let s = 2;
s = s + 5;
console.log(s);

s = s * 2;
console.log(s);

// cara lain
let t = 2;
t += 5;
console.log(t); // t = t + 5

t *= 2;
console.log(t); // t = t * 2

// Inkremen/dekremen
let counter = 10;
counter++; //counter = counter + 1
console.log(counter);

counter--;
console.log(counter);

// Mengetahui tipe data dengan Typeof
console.log(typeof 10);
console.log(typeof "10");
console.log(typeof true);
console.log(typeof null);
