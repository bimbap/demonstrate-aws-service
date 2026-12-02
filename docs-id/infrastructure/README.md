# Infrastruktur Amazon API Gateway — Matriks Perbandingan

> **English**: Read the English documentation in [`../../infrastructure/README.md`](../../infrastructure/README.md)

Panduan perbandingan tiga jenis API pada **Amazon API Gateway** (REST API v1, HTTP API v2, dan WebSocket API v2) untuk memilih arsitektur terbaik sesuai kebutuhan aplikasi dan skenario LKS.

---

## 📊 Matriks Perbandingan

| Fitur | REST API (v1) | HTTP API (v2) | WebSocket API (v2) |
|---|---|---|---|
| **Protokol** | HTTP/HTTPS (Request–Response) | HTTP/HTTPS (Request–Response) | WebSocket (`wss://`, Full-Duplex) |
| **Biaya** | ~\$3.50 / juta request | ~\$1.00 / juta request *(70% lebih murah)* | ~\$1.00 / juta pesan + biaya menit koneksi |
| **Latensi** | Rendah | **Paling rendah** | Real-time dua arah |
| **Integrasi** | Lambda (Proxy & Custom), Mock, AWS Services (DynamoDB/SQS langsung), HTTP | Lambda Proxy, HTTP, VPC Link (ALB/NLB/Cloud Map) | Lambda, AWS Services, Mock |
| **Mapping Templates (VTL)** | **Penuh** (Request & Response) | Terbatas (parameter mapping dasar) | **Didukung** |
| **API Caching & Usage Plans** | **Native** (API Keys & Throttling per key) | Tidak tersedia | Tidak tersedia |
| **Native JWT / OIDC** | Via Lambda Authorizer / Cognito | **Native built-in** | Via Lambda Authorizer (`$connect`) |

---

## 📂 Panduan Mendalam per Tipe API

- [`rest-api.md`](rest-api.md) — REST API (v1), VTL Mapping Templates, Mock Integration, & Caching.
- [`http-api.md`](http-api.md) — HTTP API (v2), Payload Format 2.0, Native CORS & JWT.
- [`websocket-api.md`](websocket-api.md) — WebSocket API, siklus `$connect`/`$disconnect`, & `@connections` push.
