# AWS Elastic Beanstalk — Demo CRUD Node.js Sederhana (In-Memory)

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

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
| [`../app/server.js`](../app/server.js) | Server HTTP native Node.js (`PORT=8080`, nol dependency) dengan API CRUD in-memory (`/api/items`). |
| [`../app/package.json`](../app/package.json) | Manifest Node.js minimal untuk menjalankan `npm start`. |
| [`../app/Procfile`](../app/Procfile) | Entry point proses Elastic Beanstalk (`web: node server.js`). |
| [`../app/public/index.html`](../app/public/index.html) | Antarmuka web CRUD (Tambah, Edit, Done/Undo, Hapus, Reset). Data disimpan di RAM dan reset saat restart/redeploy. |

---

## 📦 Langkah Package & Deploy ke AWS

> [!IMPORTANT]
> Zip **isi di dalam folder `app/`**, bukan folder `app/`-nya! File `package.json`, `Procfile`, dan `server.js` wajib berada di root file `.zip`.

```bash
# Linux / macOS / CloudShell
cd app && zip -r ../eb-nodejs-demo.zip package.json Procfile server.js public/
```

```powershell
# Windows PowerShell
cd app; Compress-Archive -Path package.json, Procfile, server.js, public -DestinationPath ../eb-nodejs-demo.zip -Force
```

1. Buka **AWS Elastic Beanstalk** $\rightarrow$ **Create environment** $\rightarrow$ **Web server environment**.
2. Pilih Platform **Node.js 20 / 22** (64bit Amazon Linux 2023).
3. Pilih **Upload your code** lalu unggah `eb-nodejs-demo.zip`.
4. Pada **Service Access (AWS Academy Lab)**: pilih Service role **`LabRole`** dan EC2 instance profile **`LabInstanceProfile`**.
5. Klik **Submit**, tunggu ~3–5 menit hingga Health hijau (**OK**), lalu buka URL `*.elasticbeanstalk.com`.
