variable "account_id" {
  description = "The AWS account ID"
  type        = string
}

variable "domain_name" {
  description = "The domain name for the application"
  type        = string
  default     = "emenu.au"
}

variable "bucket_name" {
  description = "The name of the S3 bucket"
  type        = string
}