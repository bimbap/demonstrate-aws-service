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
| [`../demo/cli-demo.sh`](../demo/cli-demo.sh) | Script CLI hands-on (`create-secret`, `get-secret-value`, `put-secret-value`, `list-secret-version-ids`). |
| [`secret-types/README.md`](secret-types/README.md) | Matriks perbandingan & panduan memilih jenis Secret / Connection Type. |
| [`secret-types/rds.md`](secret-types/rds.md) | Kredensial **Amazon RDS / Aurora**, rotasi *Single vs Alternating Users*, & VPC Endpoint. |
| [`secret-types/redshift.md`](secret-types/redshift.md) | Kredensial **Amazon Redshift** (`port 5439`) & integrasi Redshift Data API. |
| [`secret-types/documentdb.md`](secret-types/documentdb.md) | Kredensial **Amazon DocumentDB** (`port 27017`) & syarat TLS `global-bundle.pem`. |
| [`secret-types/other-secrets.md`](secret-types/other-secrets.md) | Database self-hosted di EC2/on-prem (*Other database*) & API Key / JWT (*Other type of secret*). |

---

## 🧪 Lab Praktek Bertahap (Full Console & CloudShell)

### Lab 1 — Simpan & Ambil Secret JSON di Console
1. Buka **AWS Secrets Manager** (`us-east-1`) $\rightarrow$ **Store a new secret**.
2. Pilih **Other type of secret** $\rightarrow$ tab **Plaintext** $\rightarrow$ tempel isi [`../demo/sample-secret.json`](../demo/sample-secret.json).
3. Secret name: `lks/demo/app-credentials` $\rightarrow$ klik **Next** $\rightarrow$ **Next** $\rightarrow$ **Store**.
4. Buka secret tersebut $\rightarrow$ klik **Retrieve secret value** untuk melihat pasangan key/value.

### Lab 2 — Eksperimen Staging Labels (`AWSCURRENT` vs `AWSPREVIOUS`)
1. Di halaman detail secret, klik **Retrieve secret value** $\rightarrow$ **Edit** $\rightarrow$ ubah `db_password` menjadi `PasswordBaru2026!` $\rightarrow$ **Save**.
2. Jalankan perintah berikut di **AWS CloudShell** untuk melihat pergeseran label versi:
   ```bash
   aws secretsmanager list-secret-version-ids --secret-id lks/demo/app-credentials --output table
   ```
3. Coba ambil versi lama (`AWSPREVIOUS`) dibanding versi aktif (`AWSCURRENT`):
   ```bash
   aws secretsmanager get-secret-value --secret-id lks/demo/app-credentials --version-stage AWSCURRENT --query SecretString
   aws secretsmanager get-secret-value --secret-id lks/demo/app-credentials --version-stage AWSPREVIOUS --query SecretString
   ```

### Lab 3 — Eksperimen Recovery Window (Hapus & Restore Secret)
1. Jadwalkan penghapusan dengan masa tenggang minimum 7 hari:
   ```bash
   aws secretsmanager delete-secret --secret-id lks/demo/app-credentials --recovery-window-in-days 7
   ```
2. Coba `get-secret-value` $\rightarrow$ akan ditolak karena secret sedang dalam status *scheduled for deletion*.
3. Kembalikan lagi secret sebelum terhapus permanen:
   ```bash
   aws secretsmanager restore-secret --secret-id lks/demo/app-credentials
   ```

### Bonus — Jalankan Script Demo Otomatis
```bash
cd demo && bash cli-demo.sh lks/demo/app-credentials
```
