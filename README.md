# TaskFlow — EC2 Background Compute Engine (Demonstration Material)

> 🇮🇩 **Bahasa Indonesia**: Baca versi Bahasa Indonesia di [`docs-id/README.md`](docs-id/README.md)

A modern, interactive background task processing engine web application designed to demonstrate **Amazon EC2 compute capabilities, CPU/RAM workload dynamics, and worker concurrency**.

---

## 🖥️ What is Amazon EC2?

**Amazon Elastic Compute Cloud (EC2)** provides resizable, on-demand virtual servers (**instances**) in the AWS Cloud with full OS-level control over CPU, memory, storage, and networking.

### Common Use Cases
- **Web & Application Hosting**: Run Nginx, Node.js, Python, Java, or containerized workloads with predictable performance.
- **Automated Bootstrapping**: Provision servers automatically on first boot using **EC2 UserData** scripts and Launch Templates.
- **Elastic Scaling**: Combine with Application Load Balancers (ALB) and Auto Scaling Groups (ASG) for high availability across Availability Zones.

---

## 📁 Files in This Directory

| File | Description |
|---|---|
| [`app/index.html`](app/index.html) | Standalone single-page web application (HTML, CSS, JS) with live server vitals HUD, worker thread queue, and job execution simulator. |
| [`scripts/user-data.sh`](scripts/user-data.sh) | EC2 UserData bootstrap script for **Ubuntu 22.04 / 24.04 LTS** focused purely on **Server & Nginx Preparation** (updates apt, installs Nginx, Git, Curl, JQ, and configures web root permissions). |

---

## ⚙️ What `user-data.sh` Does

The UserData script is dedicated strictly to **server environment preparation**:
1. Sets non-interactive apt environment.
2. Updates Ubuntu package repositories (`apt-get update -y`).
3. Installs `nginx`, `curl`, `wget`, `git`, `unzip`, and `jq`.
4. Prepares `/var/www/html` with proper `www-data` ownership and `755` permissions.
5. Enables and starts the Nginx service.
6. Logs all execution details to `/var/log/user-data.log`.

---

## 🚀 Deployment Workflow

### Step 1: Launch EC2 Instance with UserData
- **AMI**: Ubuntu Server 24.04 LTS or 22.04 LTS (`ami-...`)
- **Instance Type**: `t2.micro` or `t3.micro`
- **Security Group Inbound Rules**:
  - `HTTP` (Port 80): `0.0.0.0/0`
  - `SSH` (Port 22): `My IP` or `0.0.0.0/0`
- **User data**: Paste [`scripts/user-data.sh`](scripts/user-data.sh) into **Advanced Details** -> **User data**.

---

### Step 2: Deploy `index.html` to Server

Once the instance is running and Nginx is prepared, deploy the web application:

#### Option A: Copy via SCP
```bash
scp -i <my-key.pem> index.html ubuntu@<EC2-PUBLIC-IP>:/tmp/
ssh -i <my-key.pem> ubuntu@<EC2-PUBLIC-IP> "sudo mv /tmp/index.html /var/www/html/index.html && sudo chown www-data:www-data /var/www/html/index.html"
```

#### Option B: Pull from S3 (If using S3 Bucket / IAM Role)
```bash
aws s3 cp s3://<my-bucket>/index.html /var/www/html/index.html
sudo chown www-data:www-data /var/www/html/index.html
```

---

## 🔍 Verification

1. Open in browser: `http://<EC2-PUBLIC-IP>`
2. Inspect UserData logs:
   ```bash
   sudo cat /var/log/user-data.log
   ```
3. Check Nginx service:
   ```bash
   sudo systemctl status nginx
   ```
