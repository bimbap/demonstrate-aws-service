# AWS Elastic Beanstalk — Simple Node.js In-Memory CRUD Demo

> **Bahasa Indonesia**: Baca versi Bahasa Indonesia di [`docs-id/README.md`](docs-id/README.md)

A lightweight, zero-dependency **Node.js** CRUD application stored purely in memory (no database required)—ready to `.zip` and upload directly to **AWS Elastic Beanstalk**.

---

## 🌱 What is AWS Elastic Beanstalk?

**AWS Elastic Beanstalk** is a managed **Platform-as-a-Service (PaaS)** that lets developers deploy and scale web applications simply by uploading source code (such as a `.zip` bundle), without manually configuring servers or load balancers.

### Common Use Cases
- **Rapid Web App Deployment**: Automatically provisions EC2, Auto Scaling, Application Load Balancer, Security Groups, and health monitoring.
- **Zero-Downtime Releases**: Supports built-in Rolling, Immutable, and Blue/Green (URL swap) deployment policies.
- **Multi-Runtime Hosting**: Supports Node.js, Python, Java, Go, .NET, PHP, Ruby, and Docker out of the box.

---

## 📁 Files in This Directory

| File | Description |
|---|---|
| [`app/server.js`](app/server.js) | Native Node.js HTTP server (`PORT=8080`) with `/health`, `SIGTERM` graceful shutdown, and in-memory CRUD REST API (`/api/items`). |
| [`app/package.json`](app/package.json) | Minimal Node.js manifest defining `npm start`. |
| [`app/Procfile`](app/Procfile) | Explicit Elastic Beanstalk process entry point (`web: node server.js`). |
| [`app/.ebextensions/01-beanstalk-options.config`](app/.ebextensions/01-beanstalk-options.config) | Universal EB config-as-code (Nginx proxy, `/health` health check URL, `NODE_ENV=production`) safe for Single Instance & Load Balanced environments. |
| [`app/.platform/nginx/conf.d/hardening.conf`](app/.platform/nginx/conf.d/hardening.conf) | Amazon Linux 2023 Nginx `http`-block hardening (`server_tokens off`, body limit & timeouts). |
| [`app/.ebignore`](app/.ebignore) | Excludes `.git`, `node_modules`, `.env`, and `.zip` files when using EB CLI. |
| [`app/public/index.html`](app/public/index.html) | Clean browser UI for creating, editing, toggling, deleting, and resetting items. |

---

## 🔗 API Endpoints (In-Memory)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Serves the interactive CRUD web UI |
| `GET` | `/health` | Lightweight health probe (`status`, `uptimeSeconds`, `memoryRssMb`) used by EB/ALB |
| `GET` | `/api/items` | Lists all items currently in server memory |
| `POST` | `/api/items` | Creates a new item (`{"title": "...", "note": "..."}`) |
| `PUT` | `/api/items/:id` | Updates title, note, or done status |
| `DELETE` | `/api/items/:id` | Deletes an item by ID |
| `POST` | `/api/reset` | Resets in-memory array back to initial seed items |

*(Data lives in RAM—restarting or redeploying the Elastic Beanstalk environment resets items back to defaults.)*

---

## 📦 Step 1: Package the Zip Bundle

> [!IMPORTANT]
> **Zip the files inside this directory — NOT the parent folder itself!**
> `package.json`, `Procfile`, and `server.js` must be at the **root** of the `.zip` archive.

### Linux / macOS / CloudShell:
```bash
cd app && zip -r ../eb-nodejs-demo.zip package.json Procfile server.js public/ .ebextensions/ .platform/
```

### Windows PowerShell:
```powershell
cd app; Compress-Archive -Path package.json, Procfile, server.js, public, .ebextensions, .platform -DestinationPath ../eb-nodejs-demo.zip -Force
```

---

## 🚀 Step 2: Deploy, Inspect, Update & Rollback (AWS Console)

### Lab 1 — Deploy `v1.0.0`
1. Open **AWS Elastic Beanstalk** -> Click **Create environment**.
2. **Environment Tier**: Choose **Web server environment**.
3. **Platform**: **Node.js** (`Node.js 20+` — e.g., 20, 22, 24, or 26 on **64bit Amazon Linux 2023**).
4. **Application code**: Choose **Upload your code** -> Select `eb-nodejs-demo.zip` -> Version label: `v1.0.0`.
5. **Service Access (AWS Academy Learner Lab)**:
   - Service role: **`LabRole`**
   - EC2 instance profile: **`LabInstanceProfile`**
6. Click **Submit** and wait ~3–5 minutes until Health turns **OK (Green)**, then open the `*.us-east-1.elasticbeanstalk.com` URL (and check `/health`) to test **Add / Edit / Delete**.

### Lab 2 — Inspect Auto-Provisioned Resources
Open the following AWS Console views to observe what Elastic Beanstalk created automatically:
1. **EC2 -> Instances** (running application server).
2. **EC2 -> Auto Scaling Groups & Security Groups**.
3. **S3** (`elasticbeanstalk-us-east-1-...` bucket storing your uploaded `.zip`).
4. **Beanstalk -> Logs -> Request logs -> Last 100 lines** (Nginx & `nodejs.log`).

### Lab 3 — Deploy `v1.1.0` & Test Rollback to `v1.0.0`
1. Edit the `<h1>` heading in [`app/public/index.html`](app/public/index.html) to `Beanstalk Notes v1.1`.
2. Re-zip `app/` into `eb-v1.1.0.zip`.
3. Click **Upload and deploy** -> Upload `eb-v1.1.0.zip` (Version label: `v1.1.0`) -> Refresh browser to confirm the updated heading and reset in-memory data.
4. Test **Rollback**: Open **Application versions** -> Select `v1.0.0` -> Click **Actions -> Deploy** to revert cleanly.

---

## ⚖️ Deployment Policies Comparison (LKS Exam Reference)

| Deployment Policy | Downtime | Extra Cost | Rollback Speed | Best Use Case |
|---|---|---|---|---|
| **All at once** | Yes | None | Slow (redeploy) | Dev / quick testing only |
| **Rolling** | No (reduced capacity) | None | Slow | Balanced cost & availability |
| **Rolling with additional batch** | No (full capacity) | Temporary extra EC2 | Medium | Production with zero capacity drop |
| **Immutable** | No | Temporary full duplicate ASG | Fast (terminate new ASG) | High-safety production releases |
| **Blue/Green (Swap URLs)** | Zero | 2 full environments | Instant (swap URLs back) | Zero-risk major version cutover |
