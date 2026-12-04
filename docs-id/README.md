# AWS Systems Manager Parameter Store — Panduan & Lab Praktek

> **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 🗂️ Apa Itu AWS SSM Parameter Store?

**Parameter Store** (bagian dari AWS Systems Manager) adalah layanan penyimpanan **konfigurasi aplikasi dan rahasia (secrets) secara terpusat dan hierarkis**. Daripada menyimpan file `.env` secara manual di setiap EC2 atau Lambda, aplikasi cukup mengambil konfigurasi langsung dari Parameter Store menggunakan IAM Role.

### Kegunaan Utama
- **Pengganti `.env` Terpusat**: Menyimpan variabel lingkungan dengan struktur path (misal `/lks/prod/DB_HOST`).
- **Enkripsi KMS Gratis (Standard Tier)**: Menyimpan password/API key sebagai **`SecureString`** terenkripsi KMS tanpa biaya bulanan (hingga 10.000 parameter).
- **Bulk Load via Path**: Aplikasi bisa mengambil seluruh env sebuah service sekaligus berdasarkan prefix path.

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../README.md`](../README.md) | Dokumentasi lengkap bahasa Inggris (Tipe Data, Standard vs Advanced Tier, Best Practices). |
| [`../demo/sample-parameters.json`](../demo/sample-parameters.json) | Contoh 4 parameter hierarkis (`String`, `StringList`, `SecureString`). |
| [`../demo/cli-demo.sh`](../demo/cli-demo.sh) | *(Opsional)* Script CLI hands-on bagi yang ingin mencoba lewat terminal/CloudShell. |

---

## 🧪 Lab Praktek Simpel (100% AWS Console)

### Lab 1 — Buat 3 Tipe Parameter
1. Buka **AWS Systems Manager** $\rightarrow$ di menu kiri pilih **Parameter Store** $\rightarrow$ klik **Create parameter**.
2. Buat 3 parameter dengan prefix `/lks/prod/`:
   - **Parameter 1 (`String`)**: Name `/lks/prod/APP_ENV`, Tier `Standard`, Type **`String`**, Value `production` $\rightarrow$ **Create parameter**.
   - **Parameter 2 (`StringList`)**: Name `/lks/prod/ALLOWED_ORIGINS`, Tier `Standard`, Type **`StringList`**, Value `https://app.lks.local,https://admin.lks.local` $\rightarrow$ **Create parameter**.
   - **Parameter 3 (`SecureString`)**: Name `/lks/prod/DB_PASSWORD`, Tier `Standard`, Type **`SecureString`**, KMS key `alias/aws/ssm`, Value `RahasiaLKS2026!` $\rightarrow$ **Create parameter**.

### Lab 2 — Lihat Perbedaan `String` vs `SecureString`
1. Klik `/lks/prod/APP_ENV` $\rightarrow$ nilainya langsung terlihat jelas (`production`).
2. Klik `/lks/prod/DB_PASSWORD` $\rightarrow$ nilainya **disembunyikan** (terenkripsi KMS). Klik toggle **Show decrypted value** untuk melihat password aslinya.

### Lab 3 — Uji Versioning (Parameter History)
1. Buka `/lks/prod/APP_ENV` $\rightarrow$ klik **Edit** $\rightarrow$ ubah Value menjadi `staging` $\rightarrow$ **Save changes**.
2. Buka tab **History** $\rightarrow$ lihat riwayat **Version 1** (`production`) dan **Version 2** (`staging`) yang tersimpan otomatis.

### Lab 4 — Filter Hierarki Path
1. Kembali ke daftar **My parameters**.
2. Di kotak pencarian, filter berdasarkan prefix `/lks/prod/` $\rightarrow$ lihat seluruh konfigurasi 1 aplikasi langsung terkumpul rapi di satu tempat.
