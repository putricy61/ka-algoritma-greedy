// Daftar harga barang
var harga = [12000, 8000, 5000, 3000, 2000];
var uang = 19000;

// Urutkan dari yang paling mahal ke termurah 
harga.sort(function(a, b) { return b - a; });

var total = 0;
var dibeli = [];
var i = 0;

// Selama masih ada uang yang bisa dipakai
while (i < harga.length && total < uang) {
  if (total + harga[i] <= uang) {
    total += harga[i];
    dibeli.push(harga[i]);
  } else {
    i++;
  }
}

// Cek hasil
if (total === uang) {
  console.log("Total uang:", uang);
  console.log("Barang yang dibeli (harga):", dibeli);
  console.log("Jumlah barang:", dibeli.length);
} else {
  console.log("Uang tidak bisa dihabiskan pas dengan kombinasi harga yang ada.");
}
