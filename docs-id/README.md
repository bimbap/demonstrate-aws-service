# Amazon SQS — Panduan Antrean Pesan Asinkron & DLQ

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 📬 Apa Itu Amazon SQS?

**Amazon Simple Queue Service (SQS)** adalah layanan **message queuing** terkelola yang berfungsi untuk **memisahkan (*decouple*)** komponen microservice dan aplikasi terdistribusi. Producer cukup menaruh pesan ke antrean lalu langsung merespons user, sementara Consumer (EC2 Worker / Lambda) memproses pesan sesuai kapasitasnya.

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

## 🚀 Uji Cepat via AWS CloudShell / CLI

```bash
cd demo && bash cli-demo.sh lks-demo-orders-queue
```
