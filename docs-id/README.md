# AWS Lambda — Matriks Demo Multi-Runtime & Pola Dependensi

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

---

## ⚡ Apa Itu AWS Lambda?

**AWS Lambda** adalah layanan **komputasi serverless berbasis event** (*event-driven*) yang menjalankan kode program secara otomatis saat ada pemicu (request API Gateway, upload S3, pesan SQS, atau jadwal EventBridge) tanpa perlu mengelola server.

### Kegunaan Utama
- **Backend API Serverless**: Dipasangkan dengan Amazon API Gateway & DynamoDB untuk REST/HTTP API yang auto-scaling.
- **Otomasi Berbasis Event**: Memproses upload file, stream database, atau antrean pesan secara asinkron.
- **Bayar Sesuai Pemakaian**: Tidak ada biaya saat idle — biaya dihitung murni per jumlah eksekusi dan durasi (milidetik).

---

## 📁 Isi Folder di Repo Ini

| Direktori | Runtime | Dependensi | Fokus Demo |
|---|---|---|---|
| [`../nodejs-zero-lib/`](../nodejs-zero-lib/) | Node.js 20–26 ESM | **0 library** (`fetch` native) | Cold start super cepat, structured JSON logging, CloudWatch EMF. |
| [`../nodejs-with-lib/`](../nodejs-with-lib/) | Node.js 20–26 ESM | `@aws-sdk/client-s3`, `axios` | Packaging ZIP / Lambda Layer + integrasi AWS SDK v3. |
| [`../nodejs-crud-api-gateway/`](../nodejs-crud-api-gateway/) | Node.js 20–26 ESM | DynamoDB SDK (built-in) | Handler CRUD REST API (`AWS_PROXY`) + fallback mock lokal. |
| [`../python-zero-lib/`](../python-zero-lib/) | Python 3.12 / 3.13 | **0 library** (`urllib.request`) | Copy-paste langsung di Console, JSON logging & EMF. |
| [`../python-with-lib/`](../python-with-lib/) | Python 3.12 / 3.13 | `requests` | Packaging `pip install -t .` atau Lambda Layer untuk Python. |

---

## 🚀 Cara Menjalankan Uji Lokal

Masuk ke salah satu folder di atas lalu baca `README.md`-nya untuk menjalankan `test-local.js` atau `test-local.py` sebelum di-deploy ke AWS Lambda Console.
