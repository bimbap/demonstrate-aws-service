# Amazon API Gateway — HTTP API (v2)

> **English**: Read the English documentation in [`../../infrastructure/http-api.md`](../../infrastructure/http-api.md)

## ⚡ Kapan Memilih HTTP API (v2)?

**HTTP API (v2)** adalah generasi baru API Gateway yang dirancang khusus untuk **latensi minimal dan biaya hingga 70% lebih murah** dibanding REST API (v1).

### Keunggulan Utama
- **Auto-Deploy Stage (`$default`)**: Perubahan rute otomatis aktif tanpa klik *Deploy API* manual.
- **CORS Native Lebih Simpel**: Cukup isi daftar *Allowed Origins*, *Methods*, dan *Headers* di menu CORS — API Gateway menangani preflight `OPTIONS` dan header otomatis.
- **Native JWT Authorizer**: Validasi token OAuth2 / OIDC (Cognito, Auth0, Google) langsung di level gateway tanpa menulis Lambda Authorizer.
- **Payload Format 2.0**: Format `event` Lambda lebih ringkas (`event.requestContext.http.method`, `event.rawPath`).

### Keterbatasan (Gunakan REST API v1 Jika Butuh Ini)
- Tidak mendukung **Mock Integration**, **VTL Mapping Templates**, **API Keys / Usage Plans**, **Response Caching**, atau **AWS WAF** langsung.
