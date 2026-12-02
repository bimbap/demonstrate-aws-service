# Secret Types: Other Database & Other Type of Secret

> **English**: Read the English documentation in [`../../secret-types/other-secrets.md`](../../secret-types/other-secrets.md)

## 1. Credentials for Other Database
Digunakan untuk database **self-hosted di EC2** atau **on-premises** (MySQL, PostgreSQL, Oracle, SQL Server, MongoDB) yang bukan dikelola RDS/Aurora.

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

## 2. Other Type of Secret (API Key, Token, Konfigurasi Aplikasi)
Digunakan untuk kredensial non-database dalam bentuk Key/Value atau Plaintext JSON (JWT secret, Stripe API key, kredensial SMTP, webhook secret).

```json
{
  "JWT_SECRET": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
  "STRIPE_SECRET_KEY": "sk_test_demo_placeholder_key",
  "SMTP_USER": "noreply@lks.example.com",
  "SMTP_PASS": "AppSpecificSmtpPassword!"
}
```

> **Best Practice**: Gabungkan beberapa secret milik satu microservice ke dalam 1 objek JSON secret agar hemat biaya bulanan Secrets Manager (~\$0.40/secret/bulan).
