# EventPass — Portal Tech Summit & Badge Digital (Demo AWS Amplify)

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 🌐 Apa Itu AWS Amplify Hosting?

**AWS Amplify Hosting** adalah layanan hosting dan *continuous deployment* berbasis Git yang dikelola penuh oleh AWS untuk aplikasi web statis maupun *Server-Side Rendered* (SSR). Di balik layar, Amplify otomatis menyiapkan:
1. **Amazon S3** untuk menyimpan aset hasil build secara aman.
2. **Amazon CloudFront** sebagai CDN global dengan 300+ *edge locations* untuk latensi super rendah.
3. **AWS Certificate Manager (ACM)** untuk SSL/TLS HTTPS otomatis gratis.

### Kegunaan Utama
- **Deploy Web SPA Instan**: Cukup sambungkan repo Git atau drag-and-drop file `.zip`.
- **SPA Routing Tanpa Error 404**: Mendukung aturan rewrite `200` untuk client-side routing.
- **CI/CD Otomatis**: Setiap `git push` ke branch langsung memicu build dan deploy atomik.

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../app/index.html`](../app/index.html) | Halaman SPA EventPass (Hero, Katalog Sesi, Pembicara, Pilihan Tiket, Modal Badge Digital). |
| [`../app/style.css`](../app/style.css) | Styling dark theme responsif lengkap dengan aturan `@media print` untuk cetak badge. |
| [`../app/app.js`](../app/app.js) | Router SPA (`#/explore`, `#/speakers`, `#/tickets`, `#/my-pass`), filter pencarian, dan `localStorage`. |
| [`../app/amplify.yml`](../app/amplify.yml) | Konfigurasi build specification resmi AWS Amplify Hosting. |
| [`../app/redirect-rules.json`](../app/redirect-rules.json) | Contoh aturan regex rewrite `200` untuk SPA di CloudFront. |

---

## 🚀 Cara Deploy Cepat di AWS Console

1. Zip seluruh isi folder `app/` (`index.html`, `style.css`, `app.js`, `amplify.yml`).
2. Buka **AWS Amplify Console** $\rightarrow$ **Create new app** $\rightarrow$ **Deploy without Git provider** (Manual Upload `.zip`).
3. Upload file `.zip`, beri nama app & branch (`main`), lalu klik **Save and deploy**.
4. Setelah selesai, buka URL `https://main.xxxx.amplifyapp.com` yang dihasilkan Amplify.
