# AWS Systems Manager Parameter Store — Panduan & Lab Praktek

> **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 🗂️ Apa Itu AWS SSM Parameter Store?

**Parameter Store** (bagian dari AWS Systems Manager) adalah layanan penyimpanan **konfigurasi aplikasi dan rahasia (secrets) secara terpusat dan hierarkis**. Daripada menyimpan file `.env` secara manual di setiap EC2 atau Lambda, aplikasi cukup mengambil konfigurasi langsung dari Parameter Store menggunakan IAM Role.

### Kegunaan Utama
- **Pengganti `.env` Terpusat**: Menyimpan variabel lingkungan dengan struktur path (misal `/lks/prod/DB_HOST`).
- **Enkripsi KMS Gratis (Standard Tier)**: Menyimpan password/API key sebagai **`SecureString`** terenkripsi KMS tanpa biaya bulanan (hingga 10.000 parameter).
- **Bulk Load via Path**: Aplikasi bisa mengambil seluruh env sebuah service dalam 1 panggilan `GetParametersByPath`.

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../README.md`](../README.md) | Dokumentasi lengkap bahasa Inggris (Tipe Data, Standard vs Advanced Tier, Best Practices). |
| [`../demo/sample-parameters.json`](../demo/sample-parameters.json) | Contoh 4 parameter hierarkis (`String`, `StringList`, `SecureString`). |
| [`../demo/cli-demo.sh`](../demo/cli-demo.sh) | Script CLI hands-on (`put-parameter`, `get-parameter --with-decryption`, `get-parameters-by-path`). |

---

## 🧪 Lab Praktek Bertahap (Full Console & CloudShell)

### Lab 1 — Buat 3 Tipe Parameter Hierarkis di Console
1. Buka **AWS Systems Manager** $\rightarrow$ **Parameter Store** $\rightarrow$ **Create parameter**.
2. Buat 3 parameter dengan prefix `/lks/prod/`:
   - `/lks/prod/APP_ENV` | Type: **`String`** | Value: `production`
   - `/lks/prod/ALLOWED_ORIGINS` | Type: **`StringList`** | Value: `https://app.lks.local,https://admin.lks.local`
   - `/lks/prod/DB_PASSWORD` | Type: **`SecureString`** | KMS key: `alias/aws/ssm` | Value: `RahasiaLKS2026!`

### Lab 2 — Bandingkan Encrypted vs Decrypted di CloudShell
Jalankan di **AWS CloudShell** untuk melihat perbedaan `SecureString` tanpa vs dengan `--with-decryption`:
```bash
# Tanpa dekripsi (hasil berupa ciphertext terenkripsi KMS)
aws ssm get-parameter --name /lks/prod/DB_PASSWORD --query 'Parameter.Value'

# Dengan dekripsi (hasil plaintext asli)
aws ssm get-parameter --name /lks/prod/DB_PASSWORD --with-decryption --query 'Parameter.Value'
```

### Lab 3 — Uji Versioning (Parameter History)
1. Buka `/lks/prod/APP_ENV` di Console $\rightarrow$ klik **Edit** $\rightarrow$ ubah value menjadi `staging` $\rightarrow$ **Save changes**.
2. Klik tab **History** $\rightarrow$ amati bahwa Parameter Store mencatat **Version 1** (`production`) dan **Version 2** (`staging`) lengkap dengan waktu & user pengubahnya.

### Lab 4 — Tarik Semua Config Sekaligus (`GetParametersByPath`)
```bash
aws ssm get-parameters-by-path \
  --path /lks/prod \
  --recursive \
  --with-decryption \
  --query 'Parameters[*].{Name:Name,Type:Type,Value:Value}' \
  --output table
```

### Bonus — Jalankan Script Demo Otomatis
```bash
cd demo && bash cli-demo.sh /lks/demo
```
