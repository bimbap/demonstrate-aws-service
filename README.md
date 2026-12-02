# Amazon SQS — Architecture & Async Messaging Demonstration Material

> 🇮🇩 **Bahasa Indonesia**: Baca versi Bahasa Indonesia di [`docs-id/README.md`](docs-id/README.md)

A concise architectural guide and hands-on CLI lab for **Amazon Simple Queue Service (SQS)**, covering Standard vs. FIFO queues, Visibility Timeout, Long Polling, and Dead-Letter Queues (DLQ).

---

## 📬 What is Amazon SQS?

**Amazon SQS** is a fully managed message queuing service that **decouples** microservices, distributed systems, and serverless applications. Instead of calling a slow backend synchronously, a producer drops a message into SQS and responds immediately while independent consumers process messages at their own pace.

```text
[Producer: Web / API / Lambda]
              │ SendMessage
              ▼
   [Amazon SQS Main Queue]
   ├── Visibility Timeout (default 30s)
   ├── Long Polling (WaitTimeSeconds = 20s)
   └── Redrive Policy (maxReceiveCount = 3) ──> [Dead-Letter Queue (DLQ)]
              │ ReceiveMessage & DeleteMessage
              ▼
[Consumer: Worker EC2 / Lambda / ECS]
```

---

## 📁 Files in This Directory

| File | Description |
|---|---|
| [`README.md`](README.md) | Architectural overview, Standard vs. FIFO comparison, core SQS mechanics, and hands-on console/CLI walkthrough. |
| [`demo/sample-message.json`](demo/sample-message.json) | Sample JSON order event payload for queue ingestion tests. |
| [`demo/cli-demo.sh`](demo/cli-demo.sh) | Executable AWS CLI lab creating a DLQ + Main Queue (`RedrivePolicy`), sending, long-polling, and deleting a message. |

---

## ⚖️ Standard Queue vs. FIFO Queue

| Feature | Standard Queue | FIFO Queue (`.fifo`) |
|---|---|---|
| **Throughput** | **Nearly unlimited** transactions per second (TPS). | Up to 300 msg/s (3,000 msg/s with batching; higher with high-throughput mode). |
| **Ordering** | Best-effort ordering (messages may arrive out of order). | **Strict First-In-First-Out** order within each `MessageGroupId`. |
| **Delivery Guarantee** | **At-least-once** delivery (occasional duplicates possible). | **Exactly-once** processing (5-minute deduplication window). |
| **Naming Rule** | Any valid queue name (e.g., `orders-queue`). | **Must end with `.fifo`** (e.g., `orders-queue.fifo`). |
| **Best Use Case** | High-volume logs, email fan-out, image thumbnails. | Banking transactions, stock inventory deductions, ordered workflows. |

---

## ⚙️ Core SQS Concepts (Frequently Tested in LKS)

1. **Visibility Timeout** *(default: 30s, max: 12h)*:
   - When a consumer receives a message, SQS hides it from other consumers during this timeout.
   - If the consumer finishes and calls `DeleteMessage`, the message is removed permanently.
   - If the consumer crashes before deleting it, the message becomes visible again after the timeout expires.
2. **Long Polling vs. Short Polling**:
   - **Short Polling** (`WaitTimeSeconds = 0`): Queries a subset of servers and returns immediately (even if empty), causing higher API cost.
   - **Long Polling** (`WaitTimeSeconds = 1–20`): Waits until a message arrives or timeout expires—**reduces empty responses and lowers cost**.
3. **Dead-Letter Queue (DLQ) & Redrive Policy**:
   - Captures "poison pill" messages that fail processing `maxReceiveCount` times (e.g., 3 retries).
   - Prevents broken messages from blocking the main queue and allows inspection/redrive later.
   - *Rule*: A Standard queue can only use a Standard DLQ; a FIFO queue can only use a FIFO DLQ.

---

## 🚀 Quick Hands-On Lab (AWS Console & CLI)

### Method 1: AWS Console (2 Minutes)
1. Open **Amazon SQS** (`us-east-1`) -> Click **Create queue**.
2. First create a DLQ: Type **Standard**, Name `lks-demo-orders-queue-dlq` -> Click **Create queue**.
3. Create the Main Queue:
   - Type: **Standard**, Name: `lks-demo-orders-queue`
   - Receive message wait time: **`20` seconds** (Long Polling)
   - Dead-letter queue: **Enabled** -> Select `lks-demo-orders-queue-dlq`, Maximum receives: **`3`**.
4. Open `lks-demo-orders-queue` -> Click **Send and receive messages**:
   - Paste [`demo/sample-message.json`](demo/sample-message.json) -> Click **Send message**.
   - Click **Poll for messages** -> Inspect the message -> Delete it after processing.

### Method 2: AWS CloudShell / CLI
```bash
cd demo && bash cli-demo.sh lks-demo-orders-queue
```
