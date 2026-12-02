# TaskFlow — Demo Compute Engine & UserData (Amazon EC2)

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 🖥️ Apa Itu Amazon EC2?

**Amazon Elastic Compute Cloud (EC2)** menyediakan server virtual (**instance**) yang fleksibel di AWS dengan kontrol penuh pada level sistem operasi (CPU, RAM, disk EBS, dan jaringan VPC).

### Kegunaan Utama
- **Hosting Web & Backend**: Menjalankan Nginx, Node.js, Python, Docker, atau aplikasi enterprise lainnya.
- **Otomasi Bootstrapping**: Menyiapkan server otomatis saat pertama kali menyala menggunakan script **EC2 UserData**.
- **Skalabilitas Tinggi**: Dikombinasikan dengan Application Load Balancer (ALB) dan Auto Scaling Group (ASG) lintas Availability Zone.

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../app/index.html`](../app/index.html) | Web demo interaktif TaskFlow (simulasi beban CPU/RAM & antrean worker). |
| [`../scripts/user-data.sh`](../scripts/user-data.sh) | Script UserData untuk **Ubuntu 22.04/24.04 LTS** yang menginstall Nginx, Git, Curl, JQ, dan menyiapkan `/var/www/html`. |
| [`../scripts/userdata-nat-instance.sh`](../scripts/userdata-nat-instance.sh) | Script UserData tambahan untuk konfigurasi **NAT Instance** (IP forwarding & `iptables` masquerade). |

---

## 🚀 Cara Deploy Cepat di EC2

1. Buka **EC2 Console $\rightarrow$ Launch Instance**, pilih AMI **Ubuntu 22.04 / 24.04 LTS** dan tipe `t2.micro` / `t3.micro`.
2. Di **Network settings**, pastikan Security Group membuka **Port 80 (HTTP)** dari `0.0.0.0/0` (dan Port 22 jika butuh SSH).
3. Di **Advanced details $\rightarrow$ User data**, tempel isi [`../scripts/user-data.sh`](../scripts/user-data.sh).
4. Setelah instance berjalan, salin [`../app/index.html`](../app/index.html) ke `/var/www/html/index.html` lalu buka Public IP instance di browser.
