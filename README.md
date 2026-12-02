# AWS Secrets Manager — Architecture & CLI Demonstration Material

> 🇮🇩 **Bahasa Indonesia**: Baca versi Bahasa Indonesia di [`docs-id/README.md`](docs-id/README.md)

A concise architectural guide and hands-on CLI lab for **AWS Secrets Manager**, covering encrypted credential storage, staging labels, automatic rotation, and comparison with Systems Manager Parameter Store.

---

## 🔐 What is AWS Secrets Manager?

**AWS Secrets Manager** enables applications to securely store, retrieve, and automatically rotate sensitive credentials (database passwords, API keys, OAuth tokens) at runtime via IAM—eliminating hardcoded secrets in source code or `.env` files.

```text
[EC2 / Lambda / ECS / Beanstalk]
         │ (1) Assume IAM Role (Keyless STS)
         ▼
[AWS Secrets Manager] ◄──► [AWS KMS (Envelope Encryption)]
   ├── AWSCURRENT  (Active secret version)
   ├── AWSPREVIOUS (Previous version for safe rollback)
   └── Automatic Rotation ──> [AWS Lambda Rotation Function] ──> [Amazon RDS / DB]
```

---

## 📁 Files in This Directory

| File | Description |
|---|---|
| [`README.md`](README.md) | Architectural overview, comparison matrix, security best practices, and hands-on console/CLI walkthrough. |
| [`demo/sample-secret.json`](demo/sample-secret.json) | Example structured JSON secret payload (database credentials & API key). |
| [`demo/cli-demo.sh`](demo/cli-demo.sh) | Executable AWS CLI walkthrough (`create-secret`, `get-secret-value`, `put-secret-value`, `list-secret-version-ids`). |
| [`secret-types/README.md`](secret-types/README.md) | Comparison matrix & decision guide across all AWS Secrets Manager connection/secret types. |
| [`secret-types/rds.md`](secret-types/rds.md) | Amazon RDS & Aurora credentials schema, Single vs. Alternating User rotation, and VPC networking. |
| [`secret-types/redshift.md`](secret-types/redshift.md) | Amazon Redshift cluster credentials, Data API integration, and managed rotation. |
| [`secret-types/documentdb.md`](secret-types/documentdb.md) | Amazon DocumentDB (MongoDB-compatible) credentials and TLS CA bundle (`global-bundle.pem`) requirements. |
| [`secret-types/other-secrets.md`](secret-types/other-secrets.md) | Self-hosted EC2/on-prem databases and arbitrary API keys / OAuth / JWT secrets. |

---

## ⚖️ Secrets Manager vs. SSM Parameter Store

| Feature | AWS Secrets Manager | AWS Systems Manager Parameter Store |
|---|---|---|
| **Primary Purpose** | Sensitive credentials requiring rotation & cross-account sharing. | General application config & basic encrypted secrets (`SecureString`). |
| **Automatic Rotation** | **Native built-in** (with Lambda integration for RDS/Redshift/DocumentDB). | Manual (requires custom EventBridge + Lambda). |
| **Encryption** | Mandatory via **AWS KMS**. | Optional (`String` plain text or `SecureString` via KMS). |
| **Cross-Region Replication** | **Native multi-region secret replication**. | Not built-in. |
| **Pricing** | ~\$0.40 / secret / month + \$0.05 per 10,000 API calls. | **Free** for Standard tier (up to 10,000 parameters). |

---

## 🔄 Secret Versioning & Staging Labels

Every time a secret value is updated (`put-secret-value` or rotated), Secrets Manager creates a new version and shifts staging labels automatically:
- **`AWSCURRENT`**: The active version returned by default when calling `GetSecretValue`.
- **`AWSPREVIOUS`**: The immediately preceding version, kept for zero-downtime rotation and rollback.
- **`AWSPENDING`**: Temporary label used while a rotation Lambda is testing a newly generated password.

---

## 🚀 Quick Hands-On Lab (AWS Console & CLI)

### Method 1: AWS Console (2 Minutes)
1. Open **AWS Secrets Manager** (`us-east-1`) -> Click **Store a new secret**.
2. Choose **Other type of secret** -> Switch to **Plaintext** tab and paste [`demo/sample-secret.json`](demo/sample-secret.json).
3. Encryption key: keep `aws/secretsmanager` (default KMS key).
4. Secret name: `lks/demo/app-credentials` -> Click **Next** -> Keep automatic rotation disabled for lab -> Click **Store**.
5. Open the secret -> Click **Retrieve secret value** to inspect key/value pairs.

### Method 2: AWS CloudShell / CLI
```bash
cd demo && bash cli-demo.sh lks/demo/app-credentials
```

---

## 🛡️ LKS Production Best Practices

1. **Zero Hardcoded Secrets**: Never commit `.env` passwords or API keys to Git; fetch them at runtime via IAM (`LabRole`).
2. **In-Memory Caching**: Cache the retrieved secret in application memory (or use the AWS Parameters and Secrets Lambda Extension) instead of calling `GetSecretValue` on every HTTP request to avoid latency and throttling.
3. **Least-Privilege IAM Policy**: Restrict `secretsmanager:GetSecretValue` to the specific Secret ARN (`arn:aws:secretsmanager:us-east-1:<account-id>:secret:lks/demo/*`), never `*`.
