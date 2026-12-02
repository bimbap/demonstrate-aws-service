# Amazon CloudWatch — Logs, Metrics, Alarms & Insights

> 🇬🇧 **English**: Read the English documentation in [`../README.md`](../README.md)

---

## 📊 Apa Itu Amazon CloudWatch?

**Amazon CloudWatch** adalah layanan **observability dan monitoring terpusat** di AWS yang mengumpulkan log aplikasi, metrik performa, dan event dari seluruh resource AWS secara real-time.

### Kegunaan Utama
- **Log Terpusat & Analisis Cepat**: Menyimpan log di *Log Groups* / *Log Streams* dan menganalisisnya dengan **CloudWatch Logs Insights**.
- **Custom Metrics & Dashboard**: Mengubah pola log menjadi metrik lewat *Metric Filters* atau *Embedded Metric Format (EMF)* untuk ditampilkan di Dashboard.
- **Alerting & Auto-Action**: Membuat **CloudWatch Alarms** untuk mengirim notifikasi email via SNS atau memicu Auto Scaling saat error/latensi melonjak.

---

## 📁 Isi Folder di Repo Ini

| File | Deskripsi |
|---|---|
| [`../queries/logs-insights.sql`](../queries/logs-insights.sql) | 5 query siap pakai untuk CloudWatch Logs Insights (P95 latency, filter error, cold start). |
| [`../dashboards/lambda-monitoring-dashboard.json`](../dashboards/lambda-monitoring-dashboard.json) | Template JSON CloudWatch Dashboard dengan grafik metrik & tabel log error. |
| [`../alarms/alarm-definitions.json`](../alarms/alarm-definitions.json) | Definisi JSON untuk CloudWatch Alarms (Error Rate & Latency Spike). |

---

## 🚀 Cara Pakai di AWS Console

1. **Logs Insights**: Buka **CloudWatch $\rightarrow$ Logs Insights**, pilih Log Group target (misal `/aws/lambda/...`), lalu jalankan query dari [`../queries/logs-insights.sql`](../queries/logs-insights.sql).
2. **Dashboard**: Buka **CloudWatch $\rightarrow$ Dashboards $\rightarrow$ Create dashboard**, pilih **Actions $\rightarrow$ View/edit source**, lalu tempel isi [`../dashboards/lambda-monitoring-dashboard.json`](../dashboards/lambda-monitoring-dashboard.json).
3. **Alarms**: Gunakan parameter di [`../alarms/alarm-definitions.json`](../alarms/alarm-definitions.json) sebagai acuan pembuatan Alarm & integrasi SNS.
