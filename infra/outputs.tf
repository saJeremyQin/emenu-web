# CNAME records to add by hand in the dev account's emenu.au zone, so ACM can issue the certificate.
output "cert_validation_records" {
  description = "Add these CNAMEs in Route 53 (dev account, emenu.au zone)"
  value = {
    for o in aws_acm_certificate.emenu_web_cert.domain_validation_options : o.domain_name => {
      name  = o.resource_record_name
      type  = o.resource_record_type
      value = o.resource_record_value
    }
  }
}

# Point emenu.au and www.emenu.au at this (Route 53 alias A + AAAA records).
output "cloudfront_domain_name" {
  value = aws_cloudfront_distribution.emenu_web_site_cloudfront.domain_name
}

# Used by the deploy pipeline: `aws s3 sync out/ s3://<bucket>` and the cache invalidation.
output "bucket_name" {
  value = aws_s3_bucket.emenu_web_bucket.id
}

output "cloudfront_distribution_id" {
  value = aws_cloudfront_distribution.emenu_web_site_cloudfront.id
}
