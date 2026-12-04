# AWS Secrets Manager — Panduan Arsitektur, Connection Types & Lab Praktek

> **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 🔐 Apa Itu AWS Secrets Manager?

**AWS Secrets Manager** adalah layanan terkelola untuk **menyimpan, mengenkripsi (via KMS), mengambil, dan merotasi kredensial sensitif secara otomatis** (password database, API key, OAuth token) saat runtime melalui IAM — tanpa menyimpan password mentah di dalam kode atau `.env`.

### Kegunaan Utama
- **Rotasi Password Otomatis**: Terintegrasi native dengan Amazon RDS, Aurora, Redshift, dan DocumentDB (termasuk *Alternating Users* untuk zero-downtime rotation).
- **Versioning & Staging Labels**: Menggunakan label `AWSCURRENT` dan `AWSPREVIOUS` agar pergantian password aman dan mudah di-rollback.
- **Replikasi Multi-Region**: Menyalin secret secara otomatis ke region lain untuk kebutuhan *disaster recovery*.

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../demo/sample-secret.json`](../demo/sample-secret.json) | Contoh struktur JSON secret (kredensial database & API key). |
| [`../demo/cli-demo.sh`](../demo/cli-demo.sh) | *(Opsional)* Script CLI hands-on bagi yang ingin mencoba lewat terminal/CloudShell. |
| [`secret-types/README.md`](secret-types/README.md) | Matriks perbandingan & panduan memilih jenis Secret / Connection Type. |
| [`secret-types/rds.md`](secret-types/rds.md) | Kredensial **Amazon RDS / Aurora**, rotasi *Single vs Alternating Users*, & VPC Endpoint. |
| [`secret-types/redshift.md`](secret-types/redshift.md) | Kredensial **Amazon Redshift** (`port 5439`) & integrasi Redshift Data API. |
| [`secret-types/documentdb.md`](secret-types/documentdb.md) | Kredensial **Amazon DocumentDB** (`port 27017`) & syarat TLS `global-bundle.pem`. |
| [`secret-types/other-secrets.md`](secret-types/other-secrets.md) | Database self-hosted di EC2/on-prem (*Other database*) & API Key / JWT (*Other type of secret*). |

---

## 🧪 Lab Praktek Simpel (100% AWS Console)

### Lab 1 — Simpan & Baca Secret JSON
1. Buka **AWS Secrets Manager** (`us-east-1`) $\rightarrow$ klik **Store a new secret**.
2. Pilih **Other type of secret**:
   - Bisa isi lewat tab **Key/value** (misal `db_user = app_service`, `db_password = Password123!`, `api_key = demo-001`), **atau**
   - Pindah ke tab **Plaintext** lalu tempel isi [`../demo/sample-secret.json`](../demo/sample-secret.json).
3. Encryption key biarkan default (`aws/secretsmanager`) $\rightarrow$ klik **Next**.
4. Isi **Secret name**: `lks/demo/app-credentials` $\rightarrow$ klik **Next** $\rightarrow$ biarkan rotasi default (off) $\rightarrow$ klik **Next** $\rightarrow$ klik **Store**.
5. Buka `lks/demo/app-credentials` $\rightarrow$ scroll ke **Secret value** $\rightarrow$ klik **Retrieve secret value** untuk melihat isinya.

### Lab 2 — Edit Secret Value & Cek Sample Code
1. Di bagian **Secret value**, klik **Edit** $\rightarrow$ ubah `db_password` menjadi `PasswordBaru2026!` $\rightarrow$ klik **Save**.
2. Scroll ke bawah ke bagian **Sample code** $\rightarrow$ lihat tab **JavaScript v3** dan **Python3** (contoh kode siap pakai dari AWS untuk mengambil secret ini dari aplikasi).

### Lab 3 — Hapus & Batalkan Penghapusan (Recovery Window)
1. Di halaman detail secret, klik **Actions $\rightarrow$ Delete secret**.
2. Isi **Waiting period**: `7` days $\rightarrow$ klik **Schedule deletion** *(amati bahwa secret tidak langsung hilang agar aman jika salah hapus)*.
3. Klik **Actions $\rightarrow$ Cancel deletion** untuk mengembalikan secret menjadi aktif lagi.
