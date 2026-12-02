# AWS Systems Manager Parameter Store — Panduan Konfigurasi & SecureString

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 🗂️ Apa Itu AWS SSM Parameter Store?

**Parameter Store** (bagian dari AWS Systems Manager) adalah layanan penyimpanan **konfigurasi aplikasi dan rahasia (secrets) secara terpusat dan hierarkis**. Daripada menyimpan file `.env` secara manual di setiap server EC2 atau Lambda, aplikasi cukup mengambil konfigurasi langsung dari Parameter Store menggunakan IAM Role.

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

## 🧱 3 Tipe Data Parameter Store

| Tipe Data | Enkripsi | Contoh Penggunaan |
|---|---|---|
| **`String`** | Plaintext | `APP_ENV=production`, endpoint database, port. |
| **`StringList`** | Plaintext | Daftar dipisah koma (misal daftar CORS origins atau AZ). |
| **`SecureString`** | **AWS KMS** | Password database, API Key, JWT Secret (butuh `--with-decryption` & `kms:Decrypt`). |

---

## 🚀 Uji Cepat via AWS CloudShell / CLI

```bash
cd demo && bash cli-demo.sh /lks/demo
```
