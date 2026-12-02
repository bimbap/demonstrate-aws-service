# Amazon API Gateway — WebSocket API (v2)

> **English**: Read the English documentation in [`../../infrastructure/websocket-api.md`](../../infrastructure/websocket-api.md)

## 🔌 Kapan Memilih WebSocket API?

**WebSocket API (`wss://`)** menjaga koneksi persisten dua arah (*full-duplex*) antara client dan backend, sehingga server dapat mengirim (*push*) pesan ke client kapan saja tanpa polling. Cocok untuk **aplikasi chat, dashboard live, notifikasi real-time, dan game multiplayer**.

## 🔄 Siklus Rute Utama

| Route Key | Kapan Dipicu? | Tugas Umum di Lambda |
|---|---|---|
| **`$connect`** | Saat client pertama kali membuka koneksi WebSocket. | Autentikasi & simpan `connectionId` ke tabel DynamoDB. |
| **`$disconnect`** | Saat koneksi ditutup (oleh client atau timeout). | Hapus `connectionId` dari tabel DynamoDB. |
| **`$default`** | Fallback jika pesan tidak cocok dengan route selection expression. | Tangani pesan umum atau kembalikan error format. |
| **Custom Route** *(misal `sendMessage`)* | Berdasarkan properti JSON (contoh: `{"action": "sendMessage", "text": "Halo"}`). | Ambil daftar `connectionId` aktif lalu broadcast pesan via `@connections` API. |

## 📤 Cara Server Mengirim Pesan Balik (Push)

Backend menggunakan **ApiGatewayManagementApi** (`PostToConnection`) ke endpoint callback:
`https://{api-id}.execute-api.{region}.amazonaws.com/{stage}/@connections/{connectionId}`
dengan izin IAM `execute-api:ManageConnections`.
