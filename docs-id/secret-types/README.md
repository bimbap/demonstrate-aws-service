# AWS Secrets Manager — Jenis Secret & Koneksi (Secret Types)

> **English**: Read the English documentation in [`../../secret-types/README.md`](../../secret-types/README.md)

Saat membuat secret di AWS Secrets Manager Console, kita memilih **Secret Type** yang menentukan struktur JSON, metadata endpoint otomatis, serta dukungan **rotasi password otomatis**.

---

## 📊 Matriks Perbandingan Secret Types

| Secret Type | Layanan Target | Metadata Otomatis | Rotasi Native | Panduan |
|---|---|---|---|---|
| **Credentials for Amazon RDS database** | RDS & Aurora (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server) | `engine`, `host`, `port`, `dbInstanceIdentifier` | **Ya (Built-in)** | [`rds.md`](rds.md) |
| **Credentials for Amazon DocumentDB** | Amazon DocumentDB (kompatibel MongoDB) | `engine`, `host`, `port`, `dbClusterIdentifier` | **Ya (Built-in)** | [`documentdb.md`](documentdb.md) |
| **Credentials for Amazon Redshift cluster** | Amazon Redshift (Data Warehouse) | `engine`, `host`, `port`, `dbClusterIdentifier` | **Ya (Built-in)** | [`redshift.md`](redshift.md) |
| **Credentials for other database** | Database self-hosted di EC2 / On-Premises | Manual (`engine`, `host`, `port`, `dbname`) | Custom Lambda | [`other-secrets.md`](other-secrets.md) |
| **Other type of secret** | API Key, OAuth/JWT, token SaaS, SMTP | Key/Value bebas atau Plaintext JSON | Custom Lambda | [`other-secrets.md`](other-secrets.md) |
