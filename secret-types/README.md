# AWS Secrets Manager — Secret & Connection Types

When creating a secret in the AWS Secrets Manager Console, AWS asks you to choose a **Secret Type**. Selecting the right type determines the JSON schema, auto-discovered endpoint metadata, and whether **native automatic rotation** is supported out of the box.

---

## 📊 Secret Type Comparison Matrix

| Secret Type | Target Service | Auto-Populated Metadata | Native Rotation Support | Guide |
|---|---|---|---|---|
| **Credentials for Amazon RDS database** | RDS (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, Aurora) | `engine`, `host`, `port`, `dbInstanceIdentifier` | **Yes (Built-in)** | [`rds.md`](rds.md) |
| **Credentials for Amazon DocumentDB** | Amazon DocumentDB (MongoDB-compatible) | `engine`, `host`, `port`, `dbClusterIdentifier` | **Yes (Built-in)** | [`documentdb.md`](documentdb.md) |
| **Credentials for Amazon Redshift cluster** | Amazon Redshift (Data Warehouse) | `engine`, `host`, `port`, `dbClusterIdentifier` | **Yes (Built-in)** | [`redshift.md`](redshift.md) |
| **Credentials for other database** | Self-hosted DB on EC2 / On-Premises | Manual (`engine`, `host`, `port`, `dbname`) | Custom / Lambda template | [`other-secrets.md`](other-secrets.md) |
| **Other type of secret** | API Keys, OAuth/JWT, SaaS tokens, app configs | Arbitrary Key/Value or Plaintext JSON | Custom Lambda only | [`other-secrets.md`](other-secrets.md) |

---

## 🎯 Quick Decision Guide (LKS Exam)

- **Using AWS-managed RDS / Aurora?** -> Choose **Credentials for Amazon RDS** (or let RDS manage the master password directly via *"Manage master credentials in AWS Secrets Manager"*).
- **Using Amazon Redshift or DocumentDB?** -> Choose their dedicated AWS-managed secret types so rotation templates work automatically.
- **Storing DB credentials for MySQL/Postgres running on EC2?** -> Choose **Credentials for other database**.
- **Storing Stripe API keys, JWT secrets, or third-party webhooks?** -> Choose **Other type of secret**.
