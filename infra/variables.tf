variable "region" {
  description = "AWS region for the S3 bucket"
  type        = string
  default     = "ap-northeast-1"
}

variable "project_name" {
  description = "Project name used for resource naming and tagging"
  type        = string
  default     = "iwatsuka-portfolio"
}

variable "bucket_name" {
  description = "S3 bucket name (globally unique, lowercase, 3-63 chars)"
  type        = string

  validation {
    condition     = can(regex("^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$", var.bucket_name))
    error_message = "Bucket name must be 3-63 chars, lowercase alphanumerics, dots and hyphens only."
  }
}

variable "alert_email" {
  description = "Email address that receives Budgets cost alerts"
  type        = string

  validation {
    condition     = can(regex("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$", var.alert_email))
    error_message = "alert_email must be a valid email address."
  }
}

variable "monthly_budget_usd" {
  description = "Monthly cost budget in USD that triggers alerts"
  type        = number
  default     = 1
}

variable "github_owner" {
  description = "GitHub user or organization that hosts the deploy repository"
  type        = string
  default     = "IwatsukaYura"
}

variable "github_repo" {
  description = "GitHub repository name"
  type        = string
  default     = "my-potfolio"
}

variable "github_deploy_branches" {
  description = "Branches allowed to assume the deploy role via OIDC"
  type        = list(string)
  default     = ["main"]
}
