// ================================================
// GACOR CART SYSTEM
// cart          -> isi keranjang belanja saat ini [{nama, harga, qty}]
// gacorRiwayat  -> riwayat pesanan yang sudah checkout
// ================================================

function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function tambahKeranjang(nama, harga) {
    let cart = getCart();
    let existing = cart.find(item => item.nama === nama);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ nama: nama, harga: harga, qty: 1 });
    }
    saveCart(cart);
    updateBadgeKeranjang();
    alert(nama + " berhasil masuk keranjang gann! 🛒");
}

function updateBadgeKeranjang() {
    let cart = getCart();
    let totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    let badge = document.getElementById('badgeKeranjang');
    if (badge) badge.innerText = totalQty;
}

function tambahQty(index) {
    let cart = getCart();
    cart[index].qty += 1;
    saveCart(cart);
    tampilkanKeranjang();
}

function kurangQty(index) {
    let cart = getCart();
    cart[index].qty -= 1;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart(cart);
    tampilkanKeranjang();
}

function hapusItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    tampilkanKeranjang();
}

function tampilkanKeranjang() {
    let cart = getCart();
    let list = document.getElementById('cart-list');
    if (!list) return;
    let total = 0;
    list.innerHTML = "";

    if (cart.length === 0) {
        document.getElementById('cart-empty').style.display = 'block';
    } else {
        document.getElementById('cart-empty').style.display = 'none';
        cart.forEach((item, index) => {
            let subtotal = item.harga * item.qty;
            total += subtotal;
            list.innerHTML +=
                '<div class="item">' +
                '<span class="item-nama">' + item.nama + '</span>' +
                '<div class="qty-control">' +
                '<button class="btn-qty" onclick="kurangQty(' + index + ')">-</button>' +
                '<span class="qty-num">' + item.qty + '</span>' +
                '<button class="btn-qty" onclick="tambahQty(' + index + ')">+</button>' +
                '</div>' +
                '<span class="item-harga">Rp ' + subtotal.toLocaleString('id-ID') + '</span>' +
                '<button class="btn-hapus" onclick="hapusItem(' + index + ')">Hapus</button>' +
                '</div>';
        });
    }

    document.getElementById('total-price').innerText = "Rp " + total.toLocaleString('id-ID');
    updateBadgeKeranjang();
}

function getRiwayat() {
    return JSON.parse(localStorage.getItem('gacorRiwayat')) || [];
}

function checkout() {
    let cart = getCart();
    if (cart.length === 0) {
        alert("Keranjang kamu masih kosong gann, belanja dulu yuk!");
        return;
    }
    let total = cart.reduce((sum, item) => sum + (item.harga * item.qty), 0);
    let riwayat = getRiwayat();
    riwayat.unshift({
        tanggal: new Date().toLocaleString('id-ID'),
        items: cart,
        total: total
    });
    localStorage.setItem('gacorRiwayat', JSON.stringify(riwayat));
    localStorage.removeItem('cart');
    alert("Pesanan segera diproses gann! Terima kasih. 🎉 Cek riwayat di menu Pesanan Saya ya.");
    window.location.href = 'index.html';
}

// ================================================
// FILTER KATEGORI + PENCARIAN (khusus produk.html)
// ================================================
let kategoriAktif = 'semua';

function filterKategori(kategori) {
    kategoriAktif = kategori;
    document.querySelectorAll('.btn-kategori').forEach(btn => btn.classList.remove('kategori-active'));
    document.getElementById('kat-' + kategori).classList.add('kategori-active');
    filterProduk();
}

function filterProduk() {
    var input = document.getElementById('cariProduk').value.toLowerCase();
    var sections = document.getElementsByClassName('kategori-section');
    var adaProduk = false;

    for (var j = 0; j < sections.length; j++) {
        var kategoriSection = sections[j].id.replace('sec-', '');
        var cocokKategori = (kategoriAktif === 'semua' || kategoriAktif === kategoriSection);

        var cardDiDalam = sections[j].getElementsByClassName('card-produk');
        var cocok = 0;
        for (var k = 0; k < cardDiDalam.length; k++) {
            var nama = cardDiDalam[k].getElementsByTagName('h4')[0].innerText.toLowerCase();
            if (nama.includes(input) && cocokKategori) {
                cardDiDalam[k].style.display = "";
                cocok++;
                adaProduk = true;
            } else {
                cardDiDalam[k].style.display = "none";
            }
        }
        sections[j].style.display = (cocok > 0) ? "" : "none";
    }

    document.getElementById('no-result').style.display = adaProduk ? "none" : "block";
}