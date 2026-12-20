
function validasiNama(nama) {
  if (typeof nama !== 'string' || nama.trim() === '') {
    throw new Error('Nama produk wajib diisi');
  }
  return nama.trim();
}

function validasiHarga(harga) {
  if (
    typeof harga !== 'number' ||
    !Number.isFinite(harga) ||
    harga <= 0
  ) {
    throw new Error('Harga harus berupa angka lebih dari 0');
  }
  return harga;
}

function validasiStok(stok) {
  if (!Number.isInteger(stok) || stok < 0) {
    throw new Error('Stok harus berupa bilangan bulat minimal 0');
  }
  return stok;
}

function tambahProduk(daftarProduk, produk) {
  const nama = validasiNama(produk.nama);
  const harga = validasiHarga(produk.harga);
  const stok = validasiStok(produk.stok);
  const id = produk.id ?? Date.now();

  if (daftarProduk.some((item) => item.id === id)) {
    throw new Error('ID produk sudah digunakan');
  }

  return [...daftarProduk, { id, nama, harga, stok }];
}

function hapusProduk(daftarProduk, id) {
  const hasil = daftarProduk.filter((item) => item.id !== id);

  if (hasil.length === daftarProduk.length) {
    throw new Error('Produk tidak ditemukan');
  }

  return hasil;
}

function cariProduk(daftarProduk, kataKunci) {
  const keyword = String(kataKunci).toLowerCase();

  return daftarProduk.filter((item) =>
    item.nama.toLowerCase().includes(keyword)
  );
}

function ubahHarga(daftarProduk, id, hargaBaru) {
  validasiHarga(hargaBaru);

  const ditemukan = daftarProduk.some((item) => item.id === id);

  if (!ditemukan) {
    throw new Error('Produk tidak ditemukan');
  }

  return daftarProduk.map((item) =>
    item.id === id ? { ...item, harga: hargaBaru } : item
  );
}

function cekStok(daftarProduk, id) {
  const produk = daftarProduk.find((item) => item.id === id);

  if (!produk) {
    throw new Error('Produk tidak ditemukan');
  }

  return produk.stok > 0;
}

function hitungTotal(harga, jumlah) {
  validasiHarga(harga);

  if (!Number.isInteger(jumlah) || jumlah <= 0) {
    throw new Error('Jumlah harus berupa bilangan bulat lebih dari 0');
  }

  return harga * jumlah;
}

function hitungDiskon(total, persen) {
  if (
    typeof total !== 'number' ||
    !Number.isFinite(total) ||
    total < 0
  ) {
    throw new Error('Total tidak valid');
  }

  if (
    typeof persen !== 'number' ||
    persen < 0 ||
    persen > 100
  ) {
    throw new Error('Persentase diskon harus 0 sampai 100');
  }

  return total - (total * persen / 100);
}

module.exports = {
  validasiNama,
  validasiHarga,
  validasiStok,
  tambahProduk,
  hapusProduk,
  cariProduk,
  ubahHarga,
  cekStok,
  hitungTotal,
  hitungDiskon
};
