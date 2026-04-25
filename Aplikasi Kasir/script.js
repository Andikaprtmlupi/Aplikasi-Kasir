// Data keranjang belanja
let cart = [];

// Tambah barang
document.getElementById('itemForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nama = document.getElementById('namaBarang').value;
    const harga = parseFloat(document.getElementById('harga').value);
    const jumlah = parseInt(document.getElementById('jumlah').value);
    
    if (harga <= 0 || jumlah <= 0) {
        alert('Harga dan jumlah harus lebih dari 0!');
        return;
    }
    
    const item = {
        nama: nama,
        harga: harga,
        jumlah: jumlah,
        subtotal: harga * jumlah
    };
    
    cart.push(item);
    updateCart();
    this.reset();
    document.getElementById('jumlah').value = 1;
});

// Update keranjang
function updateCart() {
    const tbody = document.getElementById('cartBody');
    tbody.innerHTML = '';
    
    if (cart.length === 0) {
        tbody.innerHTML = '<tr class="empty"><td colspan="6">Keranjang kosong</td></tr>';
        updateTotal();
        return;
    }
    
    cart.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama}</td>
                <td>${formatRupiah(item.harga)}</td>
                <td>${item.jumlah}</td>
                <td><strong>${formatRupiah(item.subtotal)}</strong></td>
                <td><button class="btn-remove" onclick="removeItem(${index})">Hapus</button></td>
            </tr>
        `;
    });
    
    updateTotal();
}

// Hapus item
function removeItem(index) {
    if (confirm('Hapus barang ini?')) {
        cart.splice(index, 1);
        updateCart();
    }
}

// Update total
function updateTotal() {
    const total = cart.reduce((sum, item) => sum + item.subtotal, 0);
    document.getElementById('totalBelanja').textContent = formatRupiah(total);
}

// Format Rupiah
function formatRupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID');
}

// Proses pembayaran
function prosesPembayaran() {
    if (cart.length === 0) {
        alert('Keranjang masih kosong!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + item.subtotal, 0);
    const bayar = parseFloat(document.getElementById('bayar').value);
    
    if (!bayar || bayar <= 0) {
        alert('Masukkan jumlah pembayaran!');
        return;
    }
    
    if (bayar < total) {
        alert('Uang tidak cukup!\nTotal: ' + formatRupiah(total) + '\nDibayar: ' + formatRupiah(bayar));
        return;
    }
    
    const kembalian = bayar - total;
    
    document.getElementById('uangBayar').textContent = formatRupiah(bayar);
    document.getElementById('kembalian').textContent = formatRupiah(kembalian);
    document.getElementById('changeSection').style.display = 'block';
    
    alert('Pembayaran berhasil!\nKembalian: ' + formatRupiah(kembalian));
}

// Reset kasir
function resetKasir() {
    if (confirm('Mulai transaksi baru?')) {
        cart = [];
        updateCart();
        document.getElementById('bayar').value = '';
        document.getElementById('changeSection').style.display = 'none';
    }
}

// Init
updateCart();