// ===============================
// NisaTech Store - script.js FINAL
// ===============================

// Menambahkan produk ke keranjang
function addToCart(nama, harga) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Cek apakah produk sudah ada
    let index = cart.findIndex(item => item.nama === nama);

    if (index !== -1) {
        cart[index].jumlah += 1;
    } else {
        cart.push({
            nama: nama,
            harga: harga,
            jumlah: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(nama + " berhasil ditambahkan ke keranjang!");

    window.location.href = "cart.html";
}

// Mengambil data keranjang
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Menyimpan keranjang
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Menghapus satu produk
function hapusProduk(index) {

    let cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);

    location.reload();

}

// Mengosongkan keranjang
function kosongkanKeranjang() {

    localStorage.removeItem("cart");

    location.reload();

}

// Menghitung total belanja
function hitungTotal() {

    let cart = getCart();

    let total = 0;

    cart.forEach(item => {
        total += item.harga * item.jumlah;
    });

    return total;

}

// Format Rupiah
function formatRupiah(angka) {

    return "Rp" + angka.toLocaleString("id-ID");

}