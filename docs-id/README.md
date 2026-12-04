# Amazon SQS — Panduan Antrean Pesan Asinkron & Lab Praktek

> **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 📬 Apa Itu Amazon SQS?

**Amazon Simple Queue Service (SQS)** adalah layanan **message queuing** terkelola untuk **memisahkan (*decouple*)** komponen microservice dan aplikasi terdistribusi. Producer menaruh pesan ke antrean lalu langsung merespons user, sementara Consumer (EC2 Worker / Lambda) memproses pesan sesuai kapasitasnya.

### Kegunaan Utama
- **Decoupling & Anti-Overload**: Menahan lonjakan trafik (*traffic spike*) agar database atau worker tidak tumbang.
- **Standard vs FIFO Queue**: Pilih **Standard** untuk throughput nyaris tak terbatas, atau **FIFO (`.fifo`)** untuk urutan ketat & *exactly-once processing*.
- **Isolasi Pesan Bermasalah (DLQ)**: Memindahkan pesan yang gagal diproses berulang kali (`maxReceiveCount`) ke **Dead-Letter Queue (DLQ)** agar tidak memblokir antrean utama.

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../README.md`](../README.md) | Dokumentasi lengkap bahasa Inggris (Standard vs FIFO, Visibility Timeout, Long vs Short Polling, DLQ). |
| [`../demo/sample-message.json`](../demo/sample-message.json) | Contoh payload JSON pesanan untuk dikirim ke antrean SQS. |
| [`../demo/cli-demo.sh`](../demo/cli-demo.sh) | Script CLI hands-on (membuat DLQ + Main Queue dengan `RedrivePolicy`, `send-message`, Long Polling `20s`, & `delete-message`). |

---

## 🧪 Lab Praktek Bertahap (Full Console & CloudShell)

### Lab 1 — Buat DLQ & Main Queue (Long Polling + Visibility Timeout)
1. Buka **Amazon SQS** (`us-east-1`) $\rightarrow$ **Create queue**.
2. Buat DLQ dulu: Type **Standard**, Name `lks-orders-dlq` $\rightarrow$ **Create queue**.
3. Buat Main Queue:
   - Type: **Standard**, Name: `lks-orders-queue`
   - **Visibility timeout**: `15` seconds *(sengaja dibuat singkat untuk eksperimen Lab 2)*
   - **Receive message wait time**: `20` seconds *(Long Polling)*
   - **Dead-letter queue**: **Enabled** $\rightarrow$ pilih `lks-orders-dlq`, **Maximum receives**: `2`.
   - Klik **Create queue**.

### Lab 2 — Eksperimen Visibility Timeout (Pesan "In-Flight")
1. Masuk ke `lks-orders-queue` $\rightarrow$ klik **Send and receive messages**.
2. Isi Message body dari [`../demo/sample-message.json`](../demo/sample-message.json) $\rightarrow$ klik **Send message**.
3. Klik **Poll for messages** $\rightarrow$ pesan akan muncul di daftar. **JANGAN dihapus!**
4. Perhatikan kolom **Messages in flight** naik menjadi `1` (pesan disembunyikan dari consumer lain selama 15 detik).
5. Tunggu > 15 detik lalu klik **Poll for messages** lagi $\rightarrow$ pesan muncul kembali (Receive count = `2`) karena tidak pernah di-delete!

### Lab 3 — Eksperimen Dead-Letter Queue (DLQ) & Redrive
1. Karena di Lab 2 pesan sudah diterima `2` kali (`maxReceiveCount = 2`) tanpa dihapus, tunggu 15 detik lagi lalu cek **Messages available** di `lks-orders-queue` $\rightarrow$ akan jadi `0`.
2. Buka `lks-orders-dlq` $\rightarrow$ **Poll for messages** $\rightarrow$ pesan otomatis pindah ke DLQ!
3. Klik **Start DLQ redrive** $\rightarrow$ pilih **Redrive to source queues** $\rightarrow$ pesan kembali lagi ke `lks-orders-queue` untuk diproses ulang, lalu klik **Delete** setelah selesai.

### Lab 4 — Uji FIFO Queue (Urutan Ketat)
1. Buat queue baru: Type **FIFO**, Name wajib berakhiran `.fifo` (misal `lks-payment.fifo`), aktifkan **Content-based deduplication**.
2. Kirim 2 pesan dengan isi **sama persis** dan `MessageGroupId = group-1` dalam rentang < 5 menit $\rightarrow$ amati bahwa SQS FIFO otomatis membuang duplikatnya!

### Bonus — Uji Otomatis via AWS CloudShell / CLI
```bash
cd demo && bash cli-demo.sh lks-demo-orders-queue
```
