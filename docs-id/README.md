# Amazon EFS (Elastic File System) — Panduan Shared Storage Multi-AZ

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 📂 Apa Itu Amazon EFS?

**Amazon Elastic File System (EFS)** adalah layanan **shared network file storage (NFSv4)** yang elastis dan terkelola penuh. Berbeda dengan EBS yang umumnya hanya menempel pada 1 instance EC2 di 1 AZ, EFS dapat di-mount secara **bersamaan oleh puluhan hingga ribuan EC2 lintas Availability Zone**.

### Kegunaan Utama
- **Shared Storage untuk Web Cluster / ASG**: Menyimpan file upload user, aset media, atau log aplikasi yang harus bisa diakses semua server EC2 secara bersamaan.
- **Elastis Otomatis**: Kapasitas tumbuh dan menyusut otomatis sesuai jumlah data (bayar sesuai pemakaian saja).
- **Lifecycle Hemat Biaya**: Otomatis memindahkan file jarang diakses ke kelas penyimpanan *Infrequent Access (IA)* atau *Archive*.

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../README.md`](../README.md) | Tutorial lengkap EFS (perbandingan EFS vs EBS vs S3, arsitektur, mount `/etc/fstab`, Access Points, troubleshooting). |
| [`../scripts/user-data.sh`](../scripts/user-data.sh) | Script bootstrap EC2 UserData otomatis untuk install `amazon-efs-utils` dan mount EFS secara persisten. |

---

## 🚀 Ringkasan Langkah Mount EFS di EC2

1. Buat File System EFS bertipe **Regional** dengan **Mount Targets** di semua subnet target.
2. Pastikan **Security Group EFS** mengizinkan **Inbound TCP Port 2049 (NFS)** dari Security Group EC2.
3. Di EC2 (Amazon Linux 2023), install helper lalu mount:
   ```bash
   sudo dnf install -y amazon-efs-utils
   sudo mkdir -p /mnt/efs
   sudo mount -t efs -o tls <EFS_ID>:/ /mnt/efs
   ```
4. Untuk auto-mount saat reboot, tambahkan ke `/etc/fstab`:
   ```text
   <EFS_ID>:/ /mnt/efs efs _netdev,tls 0 0
   ```
