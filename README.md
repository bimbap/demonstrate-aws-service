# AWS Service Demonstration Materials

Interactive, zero-dependency web applications and infrastructure automation scripts designed for **LKS Cloud Computing**, hands-on workshops, and AWS service demonstrations.

Each AWS service demonstration is maintained within its own dedicated **Git branch** to keep the codebase clean, modular, and easy to deploy independently.

---

## 🌿 Repository Branch Strategy

Instead of maintaining separate repositories for each AWS service, this repository uses a **Service-as-a-Branch** structure:

```text
demonstrate-aws-service/
├── main          <- Documentation Hub & Demonstration Index (This branch)
├── s3            <- Pustaka: Digital Book Archive & S3 Static Website Hosting
├── ec2           <- TaskFlow: Background Compute Engine & Nginx UserData Bootstrap
├── efs           <- Shared-NFS: Cross-AZ Shared Storage & Multi-Node Cluster
├── lambda        <- Serverless Compute, Cold Starts & Embedded Metric Format (EMF)
├── cloudwatch    <- Logs Insights, Custom Metric Filters, Alarms & Operations Dashboard
├── api-gateway      <- Architecture, OpenAPI 3.0 Mock Integrations & Preflight CORS
├── amplify          <- Global Web Hosting, Managed SSL, SPA Rewrites & CI/CD Pipeline
├── beanstalk        <- Managed PaaS, Zero-Dep Node.js Zip App & Deployment Policies
├── secrets-manager  <- Secret Lifecycle, Connection Types (RDS/Redshift/DocDB) & Rotation
├── parameter-store  <- Hierarchical Config, SecureString (KMS) & Env Loading via CLI
└── sqs              <- Standard vs FIFO Queues, Long Polling, Visibility Timeout & DLQ
```

---

## 📦 Service Catalog

| Branch / Folder | Service | Application / Topic | Key Concepts Demonstrated | Core Tech |
|---|---|---|---|---|
| [`s3`](https://github.com/bimbap/demonstrate-aws-service/tree/s3) | **Amazon S3** | **Pustaka — Digital Book Archive** | Static Website Hosting, Bucket Policies, Object CRUD, Client-Side Loan Tickets, CloudFront OAC. | HTML5, Vanilla CSS, JS (Zero Build) |
| [`ec2`](https://github.com/bimbap/demonstrate-aws-service/tree/ec2) | **Amazon EC2** | **TaskFlow — Compute Engine** | Ubuntu 22.04/24.04 LTS UserData Bootstrap, Nginx Web Server, CPU/RAM Workload Dynamics, Worker Concurrency. | Bash UserData, Nginx, Vanilla JS |
| [`efs`](https://github.com/bimbap/demonstrate-aws-service/tree/efs) | **Amazon EFS** | **Shared Storage & Multi-AZ Cluster** | Multi-AZ Mount Targets, NFSv4 / `amazon-efs-utils`, Persistent `/etc/fstab`, Access Points, Port 2049 SG. | NFSv4, Bash Bootstrap, Linux POSIX |
| [`lambda`](https://github.com/bimbap/demonstrate-aws-service/tree/lambda) | **AWS Lambda** | **Serverless Logger & EMF** | Cold Start detection, Context extraction, Structured JSON logs, CloudWatch EMF custom metrics, Error simulation. | Node.js 20 ESM, JSON Logging |
| [`cloudwatch`](https://github.com/bimbap/demonstrate-aws-service/tree/cloudwatch) | **Amazon CloudWatch** | **Logs, Metrics & Alarms** | Log Groups/Streams, Metric Filters, CloudWatch Alarms (SNS alerts), CloudWatch Logs Insights queries, Monitoring Dashboards. | CloudWatch JSON, SQL Queries |
| [`api-gateway`](https://github.com/bimbap/demonstrate-aws-service/tree/api-gateway) | **Amazon API Gateway** | **Mock APIs & CORS** | HTTP API vs REST API, OpenAPI 3.0 Mock Integrations (zero backend), Preflight CORS handling, Stage deployments. | OpenAPI 3.0, VTL Context, REST |
| [`amplify`](https://github.com/bimbap/demonstrate-aws-service/tree/amplify) | **AWS Amplify** | **Amplify Hosting & SPA** | Global CloudFront CDN edge delivery, Auto SSL (ACM), Atomic Git CI/CD, SPA 200 Rewrite Rules, Environment variables. | HTML5, CSS3, Vanilla JS, amplify.yml |
| [`beanstalk`](https://github.com/bimbap/demonstrate-aws-service/tree/beanstalk) | **AWS Elastic Beanstalk** | **Simple Node.js In-Memory CRUD** | Managed EC2/ALB/ASG provisioning, Zip deployment, Zero-dependency Node.js CRUD in RAM, Rolling & Blue-Green deploys. | Node.js 20/22 (Zero Deps), Procfile |
| [`secrets-manager`](https://github.com/bimbap/demonstrate-aws-service/tree/secrets-manager) | **AWS Secrets Manager** | **Secrets Lifecycle & Connection Types** | Encrypted credentials (KMS), Secret Types (RDS, Redshift, DocumentDB, Other), Staging Labels (`AWSCURRENT`/`AWSPREVIOUS`), Rotation. | AWS CLI, JSON, IAM |
| [`parameter-store`](https://github.com/bimbap/demonstrate-aws-service/tree/parameter-store) | **AWS SSM Parameter Store** | **Hierarchical Config & SecureString** | `String` / `StringList` / `SecureString` (KMS), Path hierarchy (`/app/prod/*`), `GetParametersByPath`, Standard vs Advanced tier. | AWS CLI, JSON, KMS |
| [`sqs`](https://github.com/bimbap/demonstrate-aws-service/tree/sqs) | **Amazon SQS** | **Async Queues & DLQ Guide** | Decoupled messaging, Standard vs FIFO Queues, Visibility Timeout, Long Polling, Dead-Letter Queues (DLQ) & Redrive. | AWS CLI, JSON |

---

## 🚀 Quick Setup & Branch Navigation

### 1. Clone the Repository
```bash
git clone https://github.com/bimbap/demonstrate-aws-service.git
cd demonstrate-aws-service
```

### 2. Switch to a Specific Service Branch

#### To explore the **Amazon S3** demonstration:
```bash
git checkout s3
```
- Open `index.html` in your browser for local testing.
- Refer to `README.md` on the `s3` branch for AWS S3 bucket setup and CLI deployment commands.

#### To explore the **Amazon EC2** demonstration:
```bash
git checkout ec2
```
- Inspect `user-data.sh` for the Ubuntu server bootstrap script.
- Refer to `README.md` on the `ec2` branch for launch instance parameters, Security Group rules (Port 80), and verification.

---

## 🛠️ Workflow for Adding New Services (Service-as-a-Branch)

> [!IMPORTANT]
> **Strict Isolation Rule on `main` Branch**:
> The `main` branch serves **strictly as the documentation and navigation hub**. It must NEVER track or contain service implementation files.
> **Whenever a new service is added, its folder MUST immediately be appended to `.gitignore` on the `main` branch before any files are created or staged.**

### Step 1: Register Service in `.gitignore` on `main`
```bash
# On branch main:
echo "<new-service>/" >> .gitignore
git add .gitignore README.md
git commit -m "chore(main): ignore <new-service> and update service catalog"
git push origin main
```

---

### Step 2: Push Service Code to Dedicated Branch

#### Pushing S3 Material:
```bash
cd s3
git init
git remote add origin https://github.com/bimbap/demonstrate-aws-service.git
git checkout -B s3
git add .
git commit -m "feat(s3): add Pustaka digital book archive demonstration"
git push -u origin s3 --force
```

#### Pushing EC2 Material:
```bash
cd ec2
git init
git remote add origin https://github.com/bimbap/demonstrate-aws-service.git
git checkout -B ec2
git add .
git commit -m "feat(ec2): add TaskFlow compute engine and Nginx user-data bootstrap"
git push -u origin ec2 --force
```

#### Pushing EFS Material:
```bash
cd efs
git init
git remote add origin https://github.com/bimbap/demonstrate-aws-service.git
git checkout -B efs
git add .
git commit -m "feat(efs): add Amazon EFS hands-on tutorial and EC2 bootstrap script"
git push -u origin efs --force
```

---

## 📐 Design & Engineering Principles

1. **Zero AI Slop & Real Content**: Demonstrations use real-world books (*Atomic Habits*, *Sapiens*, *Bumi Manusia*) and realistic compute tasks rather than lorem ipsum or arbitrary stubs.
2. **Zero Dependencies**: Applications are built using clean, accessible Vanilla HTML5, CSS3, and JavaScript, ensuring instant load times and offline compatibility.
3. **Cloud Practitioner Friendly**: Ready to be deployed via AWS Console, AWS CLI, UserData, or IaC (Terraform / CloudFormation).
