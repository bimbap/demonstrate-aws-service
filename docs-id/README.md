# Pustaka — Arsip Buku Digital (Demo Amazon S3)

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 🪣 Apa Itu Amazon S3?

**Amazon Simple Storage Service (S3)** adalah layanan **object storage** dengan durabilitas sangat tinggi (`99,999999999%` / 11 nines) dan kapasitas tak terbatas untuk menyimpan serta mengambil file apa pun dari mana saja melalui internet.

### Kegunaan Utama
- **Static Website Hosting**: Menjalankan aplikasi web statis (HTML/CSS/JS) langsung dari bucket S3 atau lewat CloudFront CDN.
- **Penyimpanan File, Aset & Backup**: Menyimpan gambar, sertifikat, log, dan backup database dengan aturan Lifecycle (Standard $\rightarrow$ IA $\rightarrow$ Glacier).
- **Event Trigger**: Memicu AWS Lambda secara otomatis setiap ada file baru di-upload ke bucket.

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../app/index.html`](../app/index.html) | Aplikasi web katalog buku *Pustaka* (HTML5, CSS, JS tanpa build) siap upload langsung ke S3. |
| [`../README.md`](../README.md) | Panduan lengkap Static Website Hosting, cara mematikan **Block All Public Access**, dan 3 template **Bucket Policy** (Public Read All, Public Read + List, Specific Prefix). |

---

## 🔓 Ringkasan Konfigurasi Public Access (No Block All + Bucket Policy)

Jika ingin semua file di bucket dapat diakses publik:
1. Di **Permissions $\rightarrow$ Block public access**, matikan (uncheck) **ke-4 opsi** (*Block all public access* = OFF).
2. Pasang **Bucket Policy** berikut (ganti `<your-bucket-name>`):
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "PublicReadAllObjects",
         "Effect": "Allow",
         "Principal": "*",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::<your-bucket-name>/*"
       }
     ]
   }
   ```
3. Upload [`../app/index.html`](../app/index.html) ke bucket (atau aktifkan **Static website hosting** dengan index document `index.html`).
