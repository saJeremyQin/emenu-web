# Private bucket holding the built site (the out/ folder from `npm run build`).
# Visitors never reach it directly: only the CloudFront distribution below can read it.

resource "aws_s3_bucket" "emenu_web_bucket" {
  # Bucket names are global across all AWS accounts; the account ID keeps it unique.
  bucket = var.bucket_name
}

# Turn on all four "Block Public Access" settings, so the bucket can never be made public by mistake.
# (No "static website hosting" either: that needs a public bucket, and CloudFront with OAC replaces it.)
resource "aws_s3_bucket_public_access_block" "emenu_web_bucket_public_access" {
  bucket = aws_s3_bucket.emenu_web_bucket.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# Who may read the bucket: the CloudFront service, and only for requests coming
# from our own distribution (checked by its ARN). Requests are signed via the
# Origin Access Control in cloudfront.tf.
data "aws_iam_policy_document" "emenu_web_bucket_policy" {
  statement {
    sid       = "AllowCloudFrontRead"
    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.emenu_web_bucket.arn}/*"]

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.emenu_web_site_cloudfront.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "emenu_web_bucket_policy" {
  bucket = aws_s3_bucket.emenu_web_bucket.id
  policy = data.aws_iam_policy_document.emenu_web_bucket_policy.json

  # Apply the public access block first; otherwise the two can conflict while being created.
  depends_on = [aws_s3_bucket_public_access_block.emenu_web_bucket_public_access]
}
