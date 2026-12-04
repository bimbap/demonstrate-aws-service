# Amazon SQS — Architecture & Async Messaging Demonstration Material

> **Bahasa Indonesia**: Baca versi Bahasa Indonesia di [`docs-id/README.md`](docs-id/README.md)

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

## 🚀 Simple Hands-On Labs (100% AWS Console)

### Lab 1 — Create DLQ & Main Queue (Long Polling + Visibility Timeout)
1. Open **Amazon SQS** (`us-east-1`) -> Click **Create queue**.
2. Create the DLQ first: Type **Standard**, Name `lks-orders-dlq` -> Click **Create queue**.
3. Create the Main Queue:
   - Type: **Standard**, Name: `lks-orders-queue`
   - **Visibility timeout**: `15` seconds *(short timeout for Lab 2 experiment)*
   - **Receive message wait time**: `20` seconds *(Long Polling)*
   - **Dead-letter queue**: **Enabled** -> Select `lks-orders-dlq`, **Maximum receives**: `2`.
   - Click **Create queue**.

### Lab 2 — Visibility Timeout Experiment (In-Flight Message)
1. Open `lks-orders-queue` -> Click **Send and receive messages**.
2. Paste [`demo/sample-message.json`](demo/sample-message.json) into Message body -> Click **Send message**.
3. Click **Poll for messages** -> Observe the message appears. **Do NOT delete it!**
4. Notice **Messages in flight** becomes `1` (hidden from other consumers for 15 seconds).
5. Wait > 15 seconds and click **Poll for messages** again -> The message reappears (Receive count = `2`) because it was never deleted.

### Lab 3 — Dead-Letter Queue (DLQ) & Redrive Experiment
1. After the message has been received `2` times (`maxReceiveCount = 2`) without deletion, wait 15 seconds -> **Messages available** in `lks-orders-queue` drops to `0`.
2. Open `lks-orders-dlq` -> Click **Poll for messages** -> The message automatically moved to the DLQ!
3. Click **Start DLQ redrive** -> Choose **Redrive to source queues** -> The message returns to `lks-orders-queue`, then delete it after verification.

### Lab 4 — FIFO Queue Deduplication
1. Create a new queue: Type **FIFO**, Name ending with `.fifo` (e.g., `lks-payment.fifo`), enable **Content-based deduplication**.
2. Send two identical messages with `MessageGroupId = group-1` within 5 minutes -> Observe that SQS FIFO automatically drops the duplicate.
