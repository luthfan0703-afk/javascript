alert ("sudah aman")

console.log ("test")

let kresek1 = "bakwan" ,
    kresek2 = 100 ,
    kresek3 = 20 ,
kresekHasil = kresek2 + kresek3;

console.log (kresek1);
console.log (kresek2 + kresek3);
console.log (kresekHasil);

// tipe data

// membuat sebuah variabel dgn velue numerik
let umur = 20;
console.log (umur) ;

// proses update isi dari variabel umur, sebelumnya numerik menjadi string 
umur = "dua puluh";
console.log(umur); 

// tipe data BigInt
let angkaBesar = 461873648751285892587n

console.log (angkaBesar)

let contohSatu = "di apit oleh petik atas 2 " + kresek1 + "  ini tambahan tulisan",
    contohDua = 'di apit oleh petik 1 ',
    contohTiga = `menggunakan backtic ${kresek1} ini tambahan tulisan `;

console.log (contohSatu)
console.log (contohDua)
console.log (contohTiga)

// tipe data boolean
//* tipe data boolean harus true /1, dan false /0
let hidup = 1;
let mati = 0;

// operator typeof
let gayung = true;
console.log (gayung);
console.log (typeof gayung);
// typeof digunakan untuk melihat isi jenis value

// interaksi 
let age = prompt ("berapakah umur anda ", 17);
alert ("umur anda adalah " + age );