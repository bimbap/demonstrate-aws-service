# Secret Types: Other Database & Other Type of Secret

Covers non-AWS-managed databases and arbitrary application secrets (API keys, OAuth tokens, webhook signing keys).

---

## 1. Credentials for Other Database

Used when your database is **self-hosted on EC2** or **on-premises** (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, MongoDB) instead of RDS/Aurora.

```json
{
  "engine": "postgres",
  "host": "10.0.128.45",
  "port": 5432,
  "dbname": "custom_app_db",
  "username": "app_user",
  "password": "SelfHostedDbPassword!2026"
}
```
- **When to use**: EC2-hosted database containers, hybrid VPN/Direct Connect databases.
- **Rotation**: Requires configuring a custom AWS Lambda rotation function with network reachability to the host IP.

---

## 2. Other Type of Secret (API Keys, Tokens, App Config)

Used for any **key/value** or **plaintext JSON** credential that is not a database login.

```json
{
  "JWT_SECRET": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
  "STRIPE_SECRET_KEY": "sk_test_demo_placeholder_key",
  "SMTP_USER": "noreply@lks.example.com",
  "SMTP_PASS": "AppSpecificSmtpPassword!"
}
```
- **When to use**: Third-party SaaS API keys, OAuth client secrets, JWT signing keys, SSH private keys, SMTP credentials.
- **Best Practice**: Bundle related secrets for one microservice into a single JSON secret (e.g., `lks/prod/payment-service`) to minimize Secrets Manager monthly cost (\$0.40/secret/month) and reduce `GetSecretValue` API calls.
