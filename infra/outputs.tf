output "cloudfront_url" {
  description = "CloudFront distribution URL (your live site)"
  value       = "https://${aws_cloudfront_distribution.site.domain_name}"
}

output "cloudfront_distribution_id" {
  description = "CloudFront distribution ID (used for cache invalidations)"
  value       = aws_cloudfront_distribution.site.id
}

output "s3_bucket_name" {
  description = "S3 bucket name (used for uploading site files)"
  value       = aws_s3_bucket.site.id
}

output "deploy_command" {
  description = "Command to deploy site contents after `npm run build`"
  value       = "aws s3 sync ../out/ s3://${aws_s3_bucket.site.id}/ --delete"
}

output "github_deploy_role_arn" {
  description = "IAM role ARN that GitHub Actions assumes via OIDC"
  value       = aws_iam_role.github_deploy.arn
}
