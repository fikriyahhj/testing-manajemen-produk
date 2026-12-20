# Sistem Manajemen Produk Sederhana

## Deskripsi
Project ini merupakan sistem manajemen produk sederhana yang dibuat untuk menerapkan unit testing menggunakan Jest dan integrasi otomatis menggunakan GitHub Actions.

## Teknologi
- Node.js
- JavaScript
- Jest
- Git dan GitHub
- GitHub Actions

## Fitur Program
1. Validasi nama produk.
2. Validasi harga produk.
3. Validasi stok produk.
4. Menambahkan produk.
5. Menghapus produk.
6. Mencari produk.
7. Mengubah harga produk.
8. Memeriksa ketersediaan stok.
9. Menghitung total pembelian.
10. Menghitung diskon.

## Struktur Project

```text
testing-manajemen-produk/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   └── produk.js
├── tests/
│   └── produk.test.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Cara Menjalankan Project

Instal dependensi:

```bash
npm install
```

Menjalankan pengujian:

```bash
npm test
```

## Hasil Pengujian

Pengujian menggunakan Jest menghasilkan:

- Total test case: 20
- Test berhasil: 20
- Test gagal: 0
- Statements coverage: 97,87%
- Branch coverage: 94,87%
- Functions coverage: 100%
- Lines coverage: 97,67%

Hasil coverage telah memenuhi target minimal 70%.

## Continuous Integration

Project menggunakan GitHub Actions untuk menjalankan pengujian secara otomatis setiap kali terdapat push ke branch main atau pull request menuju branch main.

Status pengujian CI: Success.

## Repository GitHub

https://github.com/fikriyahhj/testing-manajemen-produk