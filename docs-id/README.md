# Amazon API Gateway — Arsitektur & Demo Mock API

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 🌐 Apa Itu Amazon API Gateway?

**Amazon API Gateway** adalah layanan terkelola yang berfungsi sebagai **"Pintu Depan" (Front Door)** bagi aplikasi backend. API Gateway menerima request HTTPS dari browser/mobile/CLI, lalu meneruskannya ke AWS Lambda, EC2, ALB, service AWS lain, atau langsung mengembalikan *Mock Response* tanpa backend.

### Kegunaan Utama
- **Manajemen REST, HTTP, & WebSocket API**: Mendukung versi API, stage deployment (`dev`, `prod`), dan custom domain.
- **Keamanan & Throttling**: Mendukung Cognito, IAM, Lambda Authorizer, API Keys, serta pembatasan *rate limit*.
- **CORS & Transformasi Payload**: Mengatur preflight `OPTIONS` serta transformasi request/response (VTL Mapping Templates).

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../demo/openapi-mock-spec.yaml`](../demo/openapi-mock-spec.yaml) | Spesifikasi OpenAPI 3.0 lengkap dengan ekstensi `mock` yang bisa langsung di-import ke AWS Console. |
| [`../demo/curl-tests.sh`](../demo/curl-tests.sh) | Script pengujian endpoint (`GET /health`, `GET /products`, `POST /orders`, `OPTIONS`) via `curl`. |
| [`../infrastructure/README.md`](../infrastructure/README.md) | Matriks perbandingan **REST API vs HTTP API vs WebSocket API**. |
| [`../infrastructure/rest-api.md`](../infrastructure/rest-api.md) | Detail arsitektur REST API (v1), VTL, API Keys, dan Caching. |
| [`../infrastructure/http-api.md`](../infrastructure/http-api.md) | Detail arsitektur HTTP API (v2) yang lebih murah & cepat. |
| [`../infrastructure/websocket-api.md`](../infrastructure/websocket-api.md) | Detail arsitektur WebSocket API dua arah (`$connect`, `$disconnect`). |

---

## 🚀 Cara Uji Cepat (Import OpenAPI)

1. Buka **Amazon API Gateway Console** $\rightarrow$ **Create API** $\rightarrow$ **REST API** $\rightarrow$ **Import**.
2. Pilih atau tempel isi [`../demo/openapi-mock-spec.yaml`](../demo/openapi-mock-spec.yaml) lalu klik **Import**.
3. Klik **Deploy API** ke stage baru bernama `prod`.
4. Jalankan pengujian dengan `bash demo/curl-tests.sh <INVOKE_URL>`.
