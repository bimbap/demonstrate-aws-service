#!/usr/bin/env bash
# AWS Systems Manager (SSM) Parameter Store — Hands-On CLI Demonstration
# Prerequisites: AWS CLI v2 configured with IAM permissions (e.g., AWS CloudShell / LabRole)

set -e

REGION="${AWS_REGION:-us-east-1}"
PREFIX="${1:-/lks/demo}"

echo "=== 1. Creating String, StringList, and SecureString parameters under $PREFIX ==="
aws ssm put-parameter \
  --region "$REGION" \
  --name "${PREFIX}/APP_ENV" \
  --type "String" \
  --value "production" \
  --overwrite

aws ssm put-parameter \
  --region "$REGION" \
  --name "${PREFIX}/ALLOWED_ORIGINS" \
  --type "StringList" \
  --value "https://app.example.com,https://admin.example.com" \
  --overwrite

aws ssm put-parameter \
  --region "$REGION" \
  --name "${PREFIX}/DB_PASSWORD" \
  --type "SecureString" \
  --value "SuperSecretLabPass2026!" \
  --overwrite

echo ""
echo "=== 2. Reading SecureString WITHOUT decryption (ciphertext) vs WITH decryption ==="
echo "-- Encrypted:"
aws ssm get-parameter \
  --region "$REGION" \
  --name "${PREFIX}/DB_PASSWORD" \
  --query 'Parameter.{Name:Name,Type:Type,Value:Value}' \
  --output json

echo "-- Decrypted (--with-decryption):"
aws ssm get-parameter \
  --region "$REGION" \
  --name "${PREFIX}/DB_PASSWORD" \
  --with-decryption \
  --query 'Parameter.{Name:Name,Type:Type,Value:Value}' \
  --output json

echo ""
echo "=== 3. Loading all app env configs recursively via GetParametersByPath ==="
aws ssm get-parameters-by-path \
  --region "$REGION" \
  --path "$PREFIX" \
  --recursive \
  --with-decryption \
  --query 'Parameters[*].{Name:Name,Type:Type,Value:Value}' \
  --output table

echo ""
echo "=== 4. Cleanup command ==="
echo "aws ssm delete-parameters --region $REGION --names ${PREFIX}/APP_ENV ${PREFIX}/ALLOWED_ORIGINS ${PREFIX}/DB_PASSWORD"
