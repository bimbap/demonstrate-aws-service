# Secret Type: Kredensial Amazon Redshift Cluster

> **English**: Read the English documentation in [`../../secret-types/redshift.md`](../../secret-types/redshift.md)

Menyimpan kredensial admin atau user ETL untuk **Amazon Redshift** cluster dan **Redshift Serverless**.

## 📄 Contoh Skema JSON Otomatis
```json
{
  "username": "awsuser",
  "password": "RedshiftWarehousePassword!2026",
  "engine": "redshift",
  "host": "lks-warehouse.c1234567890.us-east-1.redshift.amazonaws.com",
  "port": 5439,
  "dbClusterIdentifier": "lks-warehouse"
}
```

## ⚙️ Poin Penting Integrasi
- **Redshift Data API**: Lambda / Step Functions bisa menjalankan query SQL cukup dengan menyertakan `--secret-arn` tanpa setup driver JDBC/ODBC.
- **Rotasi Native**: Mendukung rotasi *Single User* maupun *Alternating Users*.
- **Port Default**: TCP **`5439`** pada Security Group cluster Redshift.
