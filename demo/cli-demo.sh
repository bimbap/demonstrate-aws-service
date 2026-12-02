#!/usr/bin/env bash
# Amazon SQS — Hands-On CLI Demonstration (Main Queue + DLQ + Long Polling)
# Prerequisites: AWS CLI v2 configured with IAM permissions (e.g., AWS CloudShell / LabRole)

set -e

REGION="${AWS_REGION:-us-east-1}"
MAIN_QUEUE="${1:-lks-demo-orders-queue}"
DLQ_NAME="${MAIN_QUEUE}-dlq"

echo "=== 1. Creating Dead-Letter Queue (DLQ): $DLQ_NAME ==="
DLQ_URL=$(aws sqs create-queue \
  --region "$REGION" \
  --queue-name "$DLQ_NAME" \
  --query 'QueueUrl' \
  --output text)

DLQ_ARN=$(aws sqs get-queue-attributes \
  --region "$REGION" \
  --queue-url "$DLQ_URL" \
  --attribute-names QueueArn \
  --query 'Attributes.QueueArn' \
  --output text)

echo "DLQ ARN: $DLQ_ARN"

echo ""
echo "=== 2. Creating Main Queue with Long Polling (20s) & RedrivePolicy (maxReceiveCount=3) ==="
REDRIVE_POLICY="{\"deadLetterTargetArn\":\"${DLQ_ARN}\",\"maxReceiveCount\":\"3\"}"

MAIN_URL=$(aws sqs create-queue \
  --region "$REGION" \
  --queue-name "$MAIN_QUEUE" \
  --attributes "ReceiveMessageWaitTimeSeconds=20,VisibilityTimeout=30,RedrivePolicy=${REDRIVE_POLICY}" \
  --query 'QueueUrl' \
  --output text)

echo "Main Queue URL: $MAIN_URL"

echo ""
echo "=== 3. Sending sample order message ==="
aws sqs send-message \
  --region "$REGION" \
  --queue-url "$MAIN_URL" \
  --message-body file://sample-message.json \
  --message-attributes '{"Source":{"DataType":"String","StringValue":"lks-cli-demo"}}'

echo ""
echo "=== 4. Receiving message using Long Polling (WaitTimeSeconds=20) ==="
RECEIPT=$(aws sqs receive-message \
  --region "$REGION" \
  --queue-url "$MAIN_URL" \
  --max-number-of-messages 1 \
  --wait-time-seconds 20 \
  --query 'Messages[0].ReceiptHandle' \
  --output text)

echo "Received ReceiptHandle (truncated): ${RECEIPT:0:40}..."

echo ""
echo "=== 5. Deleting processed message ==="
if [ -n "$RECEIPT" ] && [ "$RECEIPT" != "None" ]; then
  aws sqs delete-message \
    --region "$REGION" \
    --queue-url "$MAIN_URL" \
    --receipt-handle "$RECEIPT"
  echo "Message deleted successfully."
fi

echo ""
echo "=== 6. Cleanup commands ==="
echo "aws sqs delete-queue --region $REGION --queue-url $MAIN_URL"
echo "aws sqs delete-queue --region $REGION --queue-url $DLQ_URL"
