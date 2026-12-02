# AWS Secrets Manager — Panduan Arsitektur, Connection Types & CLI

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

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
| [`../secret-types/README.md`](../secret-types/README.md) | Matriks perbandingan & panduan memilih jenis Secret / Connection Type. |
| [`../secret-types/rds.md`](../secret-types/rds.md) | Kredensial **Amazon RDS / Aurora**, rotasi *Single vs Alternating Users*, & VPC Endpoint. |
| [`../secret-types/redshift.md`](../secret-types/redshift.md) | Kredensial **Amazon Redshift** (`port 5439`) & integrasi Redshift Data API. |
| [`../secret-types/documentdb.md`](../secret-types/documentdb.md) | Kredensial **Amazon DocumentDB** (`port 27017`) & syarat TLS `global-bundle.pem`. |
| [`../secret-types/other-secrets.md`](../secret-types/other-secrets.md) | Database self-hosted di EC2/on-prem (*Other database*) & API Key / JWT (*Other type of secret*). |

---

## 🚀 Uji Cepat via AWS CloudShell / CLI

```bash
cd demo && bash cli-demo.sh lks/demo/app-credentials
```
