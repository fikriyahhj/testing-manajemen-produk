const {
  validasiNama,
  validasiHarga,
  validasiStok,
  tambahProduk,
  hapusProduk,
  cariProduk,
  ubahHarga,
  cekStok,
  hitungTotal,
  hitungDiskon,
} = require("../src/produk");

describe("Pengujian Sistem Manajemen Produk", () => {
  //Arrange
  const dataProduk = [
    { id: 1, nama: "Laptop", harga: 5000000, stok: 5 },
    { id: 2, nama: "Mouse", harga: 150000, stok: 0 },
  ];

  test("1. Nama produk valid", () => {
    expect(validasiNama(" Laptop ")).toBe("Laptop");
  });

  test("2. Nama produk kosong ditolak", () => {
    expect(() => validasiNama("")).toThrow();
  });

  test("3. Harga produk valid", () => {
    expect(validasiHarga(50000)).toBe(50000);
  });

  test("4. Harga nol ditolak", () => {
    expect(() => validasiHarga(0)).toThrow();
  });

  test("5. Stok produk valid", () => {
    expect(validasiStok(10)).toBe(10);
  });

  test("6. Stok negatif ditolak", () => {
    expect(() => validasiStok(-1)).toThrow();
  });

  test("7. Produk berhasil ditambahkan", () => {
    //Act
    const hasil = tambahProduk([], {
      id: 3,
      nama: "Keyboard",
      harga: 200000,
      stok: 10,
    });

    //Assert
    expect(hasil).toHaveLength(1);
    expect(hasil[0].nama).toBe("Keyboard");
  });

  test("8. ID produk duplikat ditolak", () => {
    expect(() =>
      tambahProduk(dataProduk, {
        id: 1,
        nama: "Keyboard",
        harga: 200000,
        stok: 10,
      }),
    ).toThrow();
  });

  test("9. Produk berhasil dihapus", () => {
    const hasil = hapusProduk(dataProduk, 1);
    expect(hasil).toHaveLength(1);
    expect(hasil[0].id).toBe(2);
  });

  test("10. Menghapus produk yang tidak ada ditolak", () => {
    expect(() => hapusProduk(dataProduk, 99)).toThrow();
  });

  test("11. Pencarian produk berhasil", () => {
    const hasil = cariProduk(dataProduk, "lap");
    expect(hasil).toHaveLength(1);
    expect(hasil[0].nama).toBe("Laptop");
  });

  test("12. Harga produk berhasil diubah", () => {
    const hasil = ubahHarga(dataProduk, 1, 6000000);
    expect(hasil[0].harga).toBe(6000000);
  });

  test("13. Mengubah harga produk yang tidak ada ditolak", () => {
    expect(() => ubahHarga(dataProduk, 99, 100000)).toThrow();
  });

  test("14. Stok tersedia menghasilkan true", () => {
    expect(cekStok(dataProduk, 1)).toBe(true);
  });

  test("15. Stok kosong menghasilkan false", () => {
    expect(cekStok(dataProduk, 2)).toBe(false);
  });

  test("16. Produk tidak ditemukan saat cek stok", () => {
    expect(() => cekStok(dataProduk, 99)).toThrow();
  });

  test("17. Total pembelian berhasil dihitung", () => {
    expect(hitungTotal(10000, 3)).toBe(30000);
  });

  test("18. Jumlah pembelian tidak valid ditolak", () => {
    expect(() => hitungTotal(10000, 0)).toThrow();
  });

  test("19. Diskon berhasil dihitung", () => {
    expect(hitungDiskon(100000, 10)).toBe(90000);
  });

  test("20. Persentase diskon tidak valid ditolak", () => {
    expect(() => hitungDiskon(100000, 150)).toThrow();
  });
});
