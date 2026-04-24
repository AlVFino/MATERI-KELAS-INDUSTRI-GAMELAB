/* 
### Contoh Penggunaan Fungsi di Gamelab.ID  

Agar lebih mudah membayangkan, kita akan menggunakan contoh sebuah website.  

Website **Gamelab.ID** menampilkan data-data berikut secara berulang di berbagai halaman:  

- Jumlah peserta  
- Jumlah peserta lulus  
- Jumlah peserta on-going  
- Jumlah peserta tidak lulus  

#### Informasi Penting  

Setiap kelas memiliki **ID (identitas unik)** yang dapat dijadikan acuan (parameter). Berikut contoh datanya:  

1. **Pemrograman Dasar**  
2. **Pemrograman Berorientasi Objek**  
3. **Pemrograman Game**  
*/


function get_data_kelas(id)
{

  // create tipe data untuk menampung data
  const kelas = 
  {
    id :0,
    nama:"",
    jml_peserta:0,
    jml_peserta_lulus:0,
    jml_peserta_ongoing:0,
    jml_peserta_tidak_lulus:0
  };

// proses data sesuai dengan parameter

const ary_jml_peserta=[100,200,300]
const ary_jml_pserta_lulus=[10,20,30]
const ary_jml_peserta_ongoing=[20,40,50]
const ary_jml_peserta_tidak_lulus=[70,140,218]


kelas.id=id
kelas.jml_peserta=ary_jml_peserta[id-1]
kelas.jml_peserta_lulus=ary_jml_pserta_lulus[id-1]
kelas.jml_peserta_ongoing=ary_jml_peserta_ongoing[id-1]
kelas.jml_peserta_tidak_lulus=ary_jml_peserta_tidak_lulus[id-1]

switch(id)
{
  case 1:
    kelas.nama="Pemrograman Dasar"
    break;
  case 2:
    kelas.nama="Pemrograman Berorientasi Objek"
    break;
  case 3:
    kelas.nama="Pemrograman Game"
    break;
  default:
    kelas.nama="Kelas Tidak Ditemukan"
}
return kelas
}

// debuging

let kelas = get_data_kelas(2)
console.log("ID : "+kelas.id)
console.log("Nama : "+kelas.nama)
console.log("Jumlah Peserta : "+kelas.jml_peserta)
console.log("Jumlah Peserta Lulus : "+kelas.jml_peserta_lulus)
console.log("Jumlah Peserta On-Going : "+kelas.jml_peserta_ongoing)
console.log("Jumlah Peserta Tidak Lulus : "+kelas.jml_peserta_tidak_lulus) 


function publikasi_buku(isbn,judul)
{
    return (isbn + ": ") + (judul)
}
console.log(publikasi_buku(1234,"Magang Online di Gamelab.ID"))

function fibonaci(input)
{
  if(input < 1) 
  {
    return 0;
  }
  else 
  {
    return fibonaci(input - 1) + fibonaci(input - 0);
  }
}
for(let i = 0; i < 8; i++) 
{
    console.log(fibonaci(i));
}