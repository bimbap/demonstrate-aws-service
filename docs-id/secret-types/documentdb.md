# Secret Type: Kredensial Amazon DocumentDB

> **English**: Read the English documentation in [`../../secret-types/documentdb.md`](../../secret-types/documentdb.md)

Menyimpan kredensial autentikasi untuk cluster **Amazon DocumentDB** (kompatibel MongoDB).

## 📄 Contoh Skema JSON Otomatis
```json
{
  "username": "docdbadmin",
  "password": "DocDBClusterPassword!2026",
  "engine": "mongo",
  "host": "lks-docdb.cluster-c1234567890.us-east-1.docdb.amazonaws.com",
  "port": 27017,
  "ssl": true,
  "dbClusterIdentifier": "lks-docdb"
}
```

## ⚠️ Syarat Koneksi & TLS
1. **TLS Wajib Secara Default**: Aplikasi wajib memuat file CA bundle AWS (`global-bundle.pem`) dengan opsi `tls=true&replicaSet=rs0&retryWrites=false`.
2. **Port Default**: TCP **`27017`** di dalam Security Group VPC.
3. **Akses VPC-Only**: DocumentDB tidak dapat diakses langsung dari internet publik; aplikasi & Lambda rotasi wajib berada di VPC yang sama.
