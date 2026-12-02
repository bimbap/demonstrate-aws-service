# Amazon API Gateway — REST API (v1)

> **English**: Read the English documentation in [`../../infrastructure/rest-api.md`](../../infrastructure/rest-api.md)

## 🎯 Kapan Memilih REST API (v1)?

Pilih **REST API (v1)** ketika aplikasi membutuhkan fitur enterprise lengkap:
- **Mock Integration** (tanpa backend Lambda/EC2 sama sekali).
- **VTL Mapping Templates** untuk mengubah payload request/response (Non-Proxy) atau menembak langsung DynamoDB/SQS/SNS tanpa Lambda.
- **API Keys & Usage Plans** (kuota harian & throttling per client).
- **Stage Caching** bawaan API Gateway & integrasi langsung dengan **AWS WAF**.

## ⚙️ Jenis Endpoint REST API

| Tipe Endpoint | Deskripsi | Kapan Dipakai? |
|---|---|---|
| **Regional** | Dideploy di 1 AWS Region tertentu (misal `us-east-1`). | Standar utama LKS & trafik dari region yang sama. |
| **Edge-Optimized** | Dilewatkan melalui CloudFront global milik AWS secara otomatis. | Pengguna tersebar di seluruh dunia. |
| **Private** | Hanya bisa diakses dari dalam VPC melalui Interface VPC Endpoint. | API internal perusahaan tanpa akses internet publik. |

## 🔄 Proxy vs Non-Proxy Integration

- **Lambda Proxy (`AWS_PROXY`)**: API Gateway meneruskan seluruh HTTP request ke `event` Lambda secara otomatis, dan Lambda wajib mengembalikan `{statusCode, headers, body}`.
- **Non-Proxy (Custom)**: Menggunakan **Mapping Templates (VTL)** pada *Integration Request* dan *Integration Response* untuk menyaring atau membentuk ulang JSON.
