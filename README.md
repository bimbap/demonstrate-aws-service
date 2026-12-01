# AWS Elastic Beanstalk — Zero-Dependency Node.js PaaS Demo

A minimal, zero-dependency **Node.js** application ready to zip and deploy directly to **AWS Elastic Beanstalk** without external `npm install` overhead.

---

## 📁 Files in This Directory

| File | Description |
|---|---|
| [`server.js`](server.js) | Native Node.js HTTP server listening on `process.env.PORT \|\| 8080`, exposing `/`, `/health`, and `/api/info`. |
| [`package.json`](package.json) | Minimal Node.js manifest defining `npm start`. |
| [`Procfile`](Procfile) | Explicit Elastic Beanstalk process entry point (`web: node server.js`). |
| [`public/index.html`](public/index.html) | Live status dashboard displaying `APP_VERSION`, `ENV_NAME`, instance hostname, and health badge. |

---

## 🏗️ Elastic Beanstalk Architecture

AWS Elastic Beanstalk is a **Platform-as-a-Service (PaaS)** orchestration layer that automatically provisions and manages the underlying AWS resources (EC2, Auto Scaling Group, Application Load Balancer, Security Groups, S3 version bucket, and CloudWatch Health Monitoring) from a single `.zip` bundle.

```text
[Developer Zip Bundle]
         │ (Upload to EB Console / CLI)
         ▼
[AWS Elastic Beanstalk]
   ├── Application Load Balancer (Port 80 -> 8080)
   ├── Auto Scaling Group (EC2 Amazon Linux 2023 + Node.js)
   ├── Managed Nginx Reverse Proxy -> Node.js (PORT=8080)
   └── Enhanced Health Reporting (GET /health)
```

---

## 📦 Step 1: Package the Zip Bundle

> [!IMPORTANT]
> **Zip the files inside this directory — NOT the parent folder itself!**
> `package.json`, `Procfile`, and `server.js` must sit at the **root** of the `.zip` archive.

### Linux / macOS / CloudShell:
```bash
zip -r eb-nodejs-demo.zip package.json Procfile server.js public/
```

### Windows PowerShell:
```powershell
Compress-Archive -Path package.json, Procfile, server.js, public -DestinationPath eb-nodejs-demo.zip -Force
```

---

## 🚀 Step 2: Deploy on AWS Elastic Beanstalk Console

1. Open **AWS Elastic Beanstalk** -> Click **Create application** (or **Create environment**).
2. **Environment Tier**: Choose **Web server environment**.
3. **Platform**:
   - Platform: **Node.js**
   - Platform branch: **Node.js 20** or **Node.js 22** running on **64bit Amazon Linux 2023**.
4. **Application code**:
   - Choose **Upload your code** -> Select `eb-nodejs-demo.zip` -> Version label: `v1.0.0`.
5. **Service Access (AWS Academy Learner Lab)**:
   - Service role: Use existing **`LabRole`**.
   - EC2 instance profile: Select **`LabInstanceProfile`**.
6. **Optional — Environment Properties** (*Step 5 -> Updates, monitoring, and logging*):
   - `APP_VERSION` = `v1.0.0`
   - `ENV_NAME` = `production`
   - Health check path: `/health`
7. Click **Submit** and wait ~3–5 minutes until Health turns **OK (Green)**, then open the generated `*.us-east-1.elasticbeanstalk.com` URL.

---

## ⚖️ Deployment Policies Comparison (LKS Exam Reference)

| Deployment Policy | Downtime | Extra Cost | Rollback Speed | Best Use Case |
|---|---|---|---|---|
| **All at once** | Yes | None | Slow (redeploy) | Dev / quick testing only |
| **Rolling** | No (reduced capacity) | None | Slow | Balanced cost & availability |
| **Rolling with additional batch** | No (full capacity) | Temporary extra EC2 | Medium | Production with zero capacity drop |
| **Immutable** | No | Temporary full duplicate ASG | Fast (terminate new ASG) | High-safety production releases |
| **Blue/Green (Swap URLs)** | Zero | 2 full environments | Instant (swap URLs back) | Zero-risk major version cutover |
