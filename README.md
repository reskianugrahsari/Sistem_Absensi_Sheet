# Sistem_Absensi_Sheet

Aplikasi ini adalah Google Apps Script web app untuk mencatat absensi ke Google Sheets.

## Cara menjalankan

1. Buka Google Sheets dan buat spreadsheet baru.
2. Tambahkan sheet baru dengan nama `Data_Absensi`.
3. (Opsional) Tambahkan header kolom di sheet `Data_Absensi`:
   - `Nama`
   - `Jabatan`
   - `Status`
   - `Waktu`
   - `Keterangan`
4. Dari Google Sheets, buka menu `Extensions` > `Apps Script`.
5. Buat file `code.gs` di Apps Script dan paste isi dari file `code.gs` di repositori.
6. Buat file `Index.html` di Apps Script dan paste isi dari file `Index.html` di repositori.
7. Simpan project.
8. Klik `Deploy` > `New deployment`.
9. Pilih `Web app`.
10. Set `Execute as` menjadi `Me` dan `Who has access` menjadi `Anyone` atau sesuai kebutuhan.
11. Klik `Deploy` dan salin URL web app.
12. Buka URL tersebut, isi form absensi, lalu klik `Kirim Absensi`.

## Catatan

- Pastikan sheet bernama persis `Data_Absensi`.
- Script ini menggunakan `google.script.run`, jadi hanya berjalan di lingkungan Google Apps Script.
- Jika muncul error nama sheet tidak ditemukan, periksa kembali nama sheet di spreadsheet.