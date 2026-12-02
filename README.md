# Pustaka — Digital Book Archive (Amazon S3 Demonstration Material)

> 🇮🇩 **Bahasa Indonesia**: Baca versi Bahasa Indonesia di [`docs-id/README.md`](docs-id/README.md)

An interactive, responsive digital book archive application designed to demonstrate **Amazon S3 Object Storage & Static Website Hosting**.

---

## 🪣 What is Amazon S3?

**Amazon Simple Storage Service (S3)** is a highly durable (`99.999999999%` / 11 nines), infinitely scalable **object storage service** designed to store and retrieve any amount of data from anywhere on the web.

### Common Use Cases
- **Static Website Hosting**: Host HTML/CSS/JS SPAs directly from a bucket or globally via Amazon CloudFront (OAC).
- **Media, Assets & Backups**: Store user uploads, certificates, logs, and database backups with Lifecycle transition rules (Standard -> IA -> Glacier).
- **Data Lakes & Event Triggers**: Trigger AWS Lambda or EventBridge automatically whenever objects are created or deleted.

---

## 📁 Files in This Directory

| File | Description |
|---|---|
| [`app/index.html`](app/index.html) | Standalone single-page application (HTML5, Vanilla CSS, JS) featuring an editorial book catalog, search and category filtering, add/delete book object forms, and a dynamic digital loan receipt popup. |

---

## ✨ Features & Architecture

- **S3 Static Web Ready**: 100% client-side with zero build steps or server dependencies — directly deployable to an Amazon S3 bucket.
- **Editorial Book Catalog**: Realistic books spanning Self Development, Philosophy, Finance, History, and Literature (*Atomic Habits*, *Sapiens*, *Bumi Manusia*, etc.).
- **Live Search & Category Filtering**: Instant multi-parameter search (title, author, publisher, ISBN) and category filtering with dynamic count badges.
- **Interactive Loan Receipt ("Peminjaman Berhasil")**:
  - Interactive loan duration slider & preset chips (**3**, **7**, **14**, and **30 Hari**).
  - Dynamic due date calculation (`Today + X days`) in real-time.
  - Unique transaction ticket code (`#PSTK-XXXXXX`) and active loan status.
- **Client-Side State Persistence**: Retains state across browser sessions using `localStorage`.

---

## 🚀 Deploying to Amazon S3 (Static Website Hosting)

### Method 1: Using the AWS Management Console

1. **Create an S3 Bucket**:
   - Open the **Amazon S3 Console** and click **Create bucket**.
   - Bucket name: e.g. `pustaka-archive-demo-2026` (must be globally unique).
   - Region: Select your preferred region (e.g. `us-east-1` or `ap-southeast-1`).
   - Uncheck **Block *all* public access** (and acknowledge the warning) if using direct static website hosting.

2. **Enable Static Website Hosting**:
   - Open your bucket -> **Properties** tab -> Scroll down to **Static website hosting**.
   - Click **Edit** -> Select **Enable**.
   - Hosting type: **Host a static website**.
   - Index document: `index.html`.
   - Click **Save changes**.

3. **Configure Public Read Bucket Policy**:
   - Go to the **Permissions** tab -> **Bucket policy** -> Click **Edit**.
   - Paste the following policy (replace `<your-bucket-name>` with your actual bucket name):
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "PublicReadGetObject",
         "Effect": "Allow",
         "Principal": "*",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::<your-bucket-name>/*"
       }
     ]
   }
   ```
   - Click **Save changes**.

4. **Upload `index.html`**:
   - Go to the **Objects** tab -> Click **Upload** -> Select [`app/index.html`](app/index.html) -> Click **Upload**.

5. **Access the Web App**:
   - Return to the **Properties** tab -> **Static website hosting**.
   - Copy the **Bucket website endpoint** URL (e.g. `http://<your-bucket-name>.s3-website.<region>.amazonaws.com`).
   - Open it in your web browser.

---

### Method 2: Using the AWS CLI

```bash
# 1. Create S3 Bucket
aws s3 mb s3://pustaka-archive-demo-2026 --region us-east-1

# 2. Disable Block Public Access
aws s3api put-public-access-block \
  --bucket pustaka-archive-demo-2026 \
  --public-access-block-configuration "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false"

# 3. Enable Static Website Hosting
aws s3 website s3://pustaka-archive-demo-2026/ --index-document index.html

# 4. Apply Public Read Policy
aws s3api put-bucket-policy --bucket pustaka-archive-demo-2026 --policy '{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::pustaka-archive-demo-2026/*"
    }
  ]
}'

# 5. Upload index.html with public-read and HTML content-type
aws s3 cp app/index.html s3://pustaka-archive-demo-2026/index.html \
  --content-type "text/html"
```

---

## 🔓 Public Access Configuration (No Block All Public Access + Bucket Policy)

When you need an S3 bucket where **all uploaded files are publicly accessible** (e.g., public assets, certificates, downloads, or direct S3 URLs without Static Website Hosting), configure **both** Block Public Access and a Bucket Policy:

### 1. Turn Off "Block All Public Access"
In **Bucket -> Permissions -> Block public access (bucket settings) -> Edit**, uncheck **all 4 checkboxes** and confirm:
- `BlockPublicAcls=false` — Allows public ACLs on new objects.
- `IgnorePublicAcls=false` — Honors existing public ACLs.
- `BlockPublicPolicy=false` — Allows attaching a public bucket policy.
- `RestrictPublicBuckets=false` — Allows public/cross-account access via bucket policy.

**AWS CLI equivalent:**
```bash
aws s3api put-public-access-block \
  --bucket <your-bucket-name> \
  --public-access-block-configuration "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false"
```

### 2. Bucket Policy Templates

#### Option A — Public Read All Files (`s3:GetObject`)
Allows anyone to open/download any object directly via its Object URL (`https://<bucket>.s3.<region>.amazonaws.com/<key>`), without exposing the directory listing:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadAllObjects",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::<your-bucket-name>/*"
    }
  ]
}
```

#### Option B — Public Read All Files + List Bucket (`s3:GetObject` & `s3:ListBucket`)
Allows anyone to both **list all files** in the bucket and **download any object**:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicListBucket",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::<your-bucket-name>"
    },
    {
      "Sid": "PublicReadAllObjects",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::<your-bucket-name>/*"
    }
  ]
}
```

#### Option C — Public Read for a Specific Folder Only (`public/*`)
Keeps the rest of the bucket private while exposing only objects inside `public/`:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadSpecificPrefix",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::<your-bucket-name>/public/*"
    }
  ]
}
```

---

## 💻 Local Preview

Simply double-click [`app/index.html`](app/index.html) in your file explorer or open it in any modern browser (Chrome, Edge, Firefox, Safari). Zero dependencies required.
