# AWS Systems Manager Parameter Store — Configuration & Secrets Guide

> **Bahasa Indonesia**: Baca versi Bahasa Indonesia di [`docs-id/README.md`](docs-id/README.md)

A concise architectural guide and hands-on CLI lab for **AWS Systems Manager (SSM) Parameter Store**, focused on hierarchical environment configuration, `SecureString` KMS encryption, and bulk env loading via `GetParametersByPath`.

---

## 🗂️ What is AWS SSM Parameter Store?

**Parameter Store** (a capability of AWS Systems Manager) provides secure, hierarchical storage for application configuration data and secrets. Instead of scattering `.env` files across EC2 instances or Lambda functions, applications fetch centralized configuration by path at startup.

```text
[EC2 / Lambda / ECS / Beanstalk]
         │ (1) GetParametersByPath("/lks/prod/", WithDecryption=true)
         ▼
[AWS SSM Parameter Store] ◄──► [AWS KMS (only for SecureString)]
   ├── /lks/prod/APP_ENV          (String)
   ├── /lks/prod/ALLOWED_ORIGINS  (StringList)
   ├── /lks/prod/DB_HOST          (String)
   └── /lks/prod/DB_PASSWORD      (SecureString - KMS Encrypted)
```

---

## 📁 Files in This Directory

| File | Description |
|---|---|
| [`README.md`](README.md) | Architectural overview, data types, Standard vs. Advanced tiers, and hands-on console/CLI lab. |
| [`demo/sample-parameters.json`](demo/sample-parameters.json) | Example hierarchical parameters (`String`, `StringList`, `SecureString`). |
| [`demo/cli-demo.sh`](demo/cli-demo.sh) | Executable AWS CLI lab (`put-parameter`, `get-parameter --with-decryption`, `get-parameters-by-path`). |

---

## 🧱 Parameter Data Types

| Data Type | Encryption | Example Value | Typical Use Case |
|---|---|---|---|
| **`String`** | Plaintext | `production`, `db.internal.local` | Hostnames, ports, feature flags, log levels. |
| **`StringList`** | Plaintext | `us-east-1a,us-east-1b` | Comma-separated lists (CORS origins, allowed IPs, AZs). |
| **`SecureString`** | **AWS KMS** | `SuperSecretPass2026!` | Passwords, API keys, JWT signing secrets (requires `--with-decryption` & `kms:Decrypt`). |

---

## ⚖️ Standard Tier vs. Advanced Tier

| Feature | Standard Tier | Advanced Tier |
|---|---|---|
| **Max Parameter Size** | `4 KB` | `8 KB` |
| **Max Parameters per Region** | `10,000` | `100,000` |
| **Parameter Policies (TTL/Expiration)** | Not supported | **Supported** (expiration / no-change notifications) |
| **Pricing** | **Free** (standard API throughput) | ~\$0.05 / parameter / month + \$0.05 per 10,000 API calls |

---

## 🚀 Simple Hands-On Labs (100% AWS Console)

### Lab 1 — Create 3 Parameter Types
1. Open **AWS Systems Manager** -> In the left sidebar, click **Parameter Store** -> Click **Create parameter**.
2. Create 3 hierarchical parameters under `/lks/prod/`:
   - **Parameter 1 (`String`)**: Name `/lks/prod/APP_ENV`, Tier `Standard`, Type **`String`**, Value `production`.
   - **Parameter 2 (`StringList`)**: Name `/lks/prod/ALLOWED_ORIGINS`, Tier `Standard`, Type **`StringList`**, Value `https://app.lks.local,https://admin.lks.local`.
   - **Parameter 3 (`SecureString`)**: Name `/lks/prod/DB_PASSWORD`, Tier `Standard`, Type **`SecureString`**, KMS key `alias/aws/ssm`, Value `SuperSecretLabPass2026!`.

### Lab 2 — Compare `String` vs. `SecureString`
1. Open `/lks/prod/APP_ENV` -> Value is immediately visible in plaintext.
2. Open `/lks/prod/DB_PASSWORD` -> Value is masked/encrypted via KMS. Toggle **Show decrypted value** to reveal it.

### Lab 3 — Test Versioning (Parameter History)
1. Open `/lks/prod/APP_ENV` -> Click **Edit** -> Change Value to `staging` -> Click **Save changes**.
2. Open the **History** tab -> Observe **Version 1** (`production`) and **Version 2** (`staging`) recorded automatically.

### Lab 4 — Filter by Path Hierarchy
1. Return to **My parameters**.
2. Search by prefix `/lks/prod/` -> Observe all configuration entries for one environment grouped cleanly together.

---

## 🛡️ LKS Best Practices

1. **Use Hierarchical Paths**: Group parameters by `/<project>/<env>/<key>` (e.g., `/lks/prod/DB_HOST`) so IAM policies can grant scoped access to `arn:aws:ssm:us-east-1:<account>:parameter/lks/prod/*` and apps can fetch everything in one `GetParametersByPath` call.
2. **Don't Forget `kms:Decrypt`**: Reading a `SecureString` requires both `ssm:GetParameter(s)` **and** `kms:Decrypt` if using a Customer Managed Key (CMK).
3. **When to Switch to Secrets Manager**: Use **Parameter Store** for free `.env`-style config & static encrypted strings; switch to **Secrets Manager** when you need **built-in automatic database password rotation** or cross-region secret replication.
