#!/usr/bin/env bash
# AWS Secrets Manager — Hands-On CLI Lifecycle Demonstration
# Prerequisites: AWS CLI v2 configured with IAM permissions (e.g., AWS CloudShell / LabRole)

set -e

REGION="${AWS_REGION:-us-east-1}"
SECRET_NAME="${1:-lks/demo/app-credentials}"

echo "=== 1. Creating secret: $SECRET_NAME ==="
aws secretsmanager create-secret \
  --region "$REGION" \
  --name "$SECRET_NAME" \
  --description "LKS Cloud Computing demo application credentials" \
  --secret-string file://sample-secret.json

echo ""
echo "=== 2. Retrieving active secret value (AWSCURRENT) ==="
aws secretsmanager get-secret-value \
  --region "$REGION" \
  --secret-id "$SECRET_NAME" \
  --query '{Name:Name, VersionId:VersionId, Stages:VersionStages, SecretString:SecretString}' \
  --output json

echo ""
echo "=== 3. Updating secret (triggers new AWSCURRENT, moves old to AWSPREVIOUS) ==="
aws secretsmanager put-secret-value \
  --region "$REGION" \
  --secret-id "$SECRET_NAME" \
  --secret-string '{"db_host":"lks-prod-db.us-east-1.rds.amazonaws.com","db_user":"app_service","db_password":"RotatedPassword456!","api_key":"lks_live_rotated_002"}'

echo ""
echo "=== 4. Listing secret versions and staging labels ==="
aws secretsmanager list-secret-version-ids \
  --region "$REGION" \
  --secret-id "$SECRET_NAME" \
  --output table

echo ""
echo "=== 5. Cleanup (force delete without recovery window for lab demo) ==="
echo "To delete this demo secret, run:"
echo "aws secretsmanager delete-secret --region $REGION --secret-id $SECRET_NAME --force-delete-without-recovery"
