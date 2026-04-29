#!/usr/bin/env bash
set -euo pipefail

# Deploy static site to S3 and invalidate CloudFront cache.
# Reads bucket name and distribution ID from terraform outputs.

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
INFRA_DIR="$ROOT_DIR/infra"
OUT_DIR="$ROOT_DIR/out"

if ! command -v terraform >/dev/null; then
  echo "ERROR: terraform not found in PATH" >&2
  exit 1
fi

if ! command -v aws >/dev/null; then
  echo "ERROR: aws CLI not found in PATH" >&2
  exit 1
fi

echo "==> Reading Terraform outputs"
BUCKET=$(cd "$INFRA_DIR" && terraform output -raw s3_bucket_name)
DIST_ID=$(cd "$INFRA_DIR" && terraform output -raw cloudfront_distribution_id)
URL=$(cd "$INFRA_DIR" && terraform output -raw cloudfront_url)

if [[ -z "$BUCKET" || -z "$DIST_ID" ]]; then
  echo "ERROR: failed to read terraform outputs. Did you run 'terraform apply'?" >&2
  exit 1
fi

echo "==> Building Next.js (static export)"
cd "$ROOT_DIR"
npm run build

if [[ ! -d "$OUT_DIR" ]]; then
  echo "ERROR: $OUT_DIR not found after build" >&2
  exit 1
fi

echo "==> Syncing to s3://$BUCKET"
aws s3 sync "$OUT_DIR/" "s3://$BUCKET/" \
  --delete \
  --cache-control "public, max-age=300, s-maxage=86400"

echo "==> Re-uploading immutable assets with long cache"
aws s3 sync "$OUT_DIR/_next/static/" "s3://$BUCKET/_next/static/" \
  --cache-control "public, max-age=31536000, immutable"

echo "==> Creating CloudFront invalidation"
INVALIDATION_ID=$(aws cloudfront create-invalidation \
  --distribution-id "$DIST_ID" \
  --paths "/*" \
  --query 'Invalidation.Id' \
  --output text)

echo ""
echo "Done."
echo "  Site:          $URL"
echo "  Invalidation:  $INVALIDATION_ID (takes 1-3 min)"
