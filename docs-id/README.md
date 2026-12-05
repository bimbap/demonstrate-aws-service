# AWS Elastic Beanstalk — Demo CRUD Node.js & Lab Praktek

> **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 🌱 Apa Itu AWS Elastic Beanstalk?

**AWS Elastic Beanstalk** adalah layanan **Platform-as-a-Service (PaaS)** yang memungkinkan developer men-deploy aplikasi web cukup dengan mengunggah file `.zip` kode program — tanpa repot mengonfigurasi EC2, Auto Scaling Group, Load Balancer, dan Nginx secara manual.

### Kegunaan Utama
- **Deploy Cepat Tanpa Setup Infra Manual**: Otomatis menyiapkan EC2, ALB, ASG, Security Group, dan S3 bucket versi aplikasi.
- **Deployment Policy Zero-Downtime**: Mendukung strategi *All at once*, *Rolling*, *Immutable*, dan *Blue/Green (Swap URLs)*.
- **Multi-Runtime**: Mendukung Node.js, Python, Java, Go, PHP, .NET, Ruby, dan Docker.

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../app/server.js`](../app/server.js) | Server HTTP native Node.js (`PORT=8080`, nol dependency) dengan `/health`, graceful shutdown `SIGTERM`, dan API CRUD in-memory (`/api/items`). |
| [`../app/package.json`](../app/package.json) | Manifest Node.js minimal untuk menjalankan `npm start`. |
| [`../app/Procfile`](../app/Procfile) | Entry point proses Elastic Beanstalk (`web: node server.js`). |
| [`../app/.ebextensions/01-beanstalk-options.config`](../app/.ebextensions/01-beanstalk-options.config) | Konfigurasi deklaratif EB (Nginx proxy, health check `/health`, `NODE_ENV=production`) yang aman untuk *Single Instance* maupun *Load Balanced*. |
| [`../app/.platform/nginx/conf.d/hardening.conf`](../app/.platform/nginx/conf.d/hardening.conf) | Hardening Nginx `http`-block khusus Amazon Linux 2023 (`server_tokens off`, limit body & timeout). |
| [`../app/.ebignore`](../app/.ebignore) | Mengecualikan `.git`, `node_modules`, `.env`, dan `.zip` jika deploy via EB CLI. |
| [`../app/public/index.html`](../app/public/index.html) | Antarmuka web CRUD (Tambah, Edit, Done/Undo, Hapus, Reset). Data disimpan di RAM dan reset saat restart/redeploy. |

---

## 🧪 Lab Praktek Bertahap (Deploy, Update Versi, & Rollback)

### Lab 1 — Package `.zip` & Deploy Versi `v1.0.0`
> [!IMPORTANT]
> Zip **isi di dalam folder `app/`**, bukan folder `app/`-nya! File `package.json`, `Procfile`, dan `server.js` wajib berada di root file `.zip`.

```bash
# Linux / macOS / CloudShell
cd app && zip -r ../eb-v1.0.0.zip package.json Procfile server.js public/ .ebextensions/ .platform/
```
```powershell
# Windows PowerShell
cd app; Compress-Archive -Path package.json, Procfile, server.js, public, .ebextensions, .platform -DestinationPath ../eb-v1.0.0.zip -Force
```

1. Buka **AWS Elastic Beanstalk** $\rightarrow$ **Create environment** $\rightarrow$ **Web server environment**.
2. Platform: **Node.js 20+** (misalnya 20, 22, 24, atau 26 pada **64bit Amazon Linux 2023**).
3. Application code: **Upload your code** $\rightarrow$ unggah `eb-v1.0.0.zip` (Version label: `v1.0.0`).
4. **Service Access (AWS Academy Lab)**: Service role **`LabRole`**, EC2 instance profile **`LabInstanceProfile`**.
5. Klik **Submit**, tunggu ~3–5 menit hingga Health hijau (**OK**), lalu buka URL `*.elasticbeanstalk.com` (serta cek `/health`) dan uji **Add / Edit / Delete** item.

### Lab 2 — Inspeksi Resource Otomatis yang Dibuat Beanstalk
Setelah environment aktif, buka menu AWS Console berikut untuk melihat resource yang dibuat otomatis oleh Beanstalk:
1. **EC2 $\rightarrow$ Instances** (lihat instance yang sedang berjalan).
2. **EC2 $\rightarrow$ Auto Scaling Groups & Security Groups**.
3. **S3** (lihat bucket `elasticbeanstalk-us-east-1-...` tempat file `.zip` disimpan).
4. **Beanstalk $\rightarrow$ Logs $\rightarrow$ Request logs $\rightarrow$ Last 100 lines** (lihat log Nginx & `nodejs.log`).

### Lab 3 — Update ke `v1.1.0` & Uji Rollback ke `v1.0.0`
1. Ubah teks judul `<h1>Beanstalk Notes (In-Memory CRUD)</h1>` di [`../app/public/index.html`](../app/public/index.html) menjadi `<h1>Beanstalk Notes v1.1</h1>`.
2. Zip ulang menjadi `eb-v1.1.0.zip`.
3. Di halaman environment Beanstalk, klik **Upload and deploy** $\rightarrow$ unggah `eb-v1.1.0.zip` (Version label: `v1.1.0`) $\rightarrow$ refresh browser untuk melihat judul berubah & data RAM kembali ke default.
4. Uji **Rollback**: Buka menu **Application versions** $\rightarrow$ centang `v1.0.0` $\rightarrow$ klik **Actions $\rightarrow$ Deploy** untuk mengembalikan aplikasi ke versi awal!
