# CloudFront serves the site over HTTPS from edge locations, reading files from the private S3 bucket.

# AWS-managed policies, looked up by name instead of hard-coding their IDs.
data "aws_cloudfront_cache_policy" "caching_optimized" {
  name = "Managed-CachingOptimized" # cache by path only; no cookies, headers or query strings
}

data "aws_cloudfront_response_headers_policy" "security_headers" {
  name = "Managed-SecurityHeadersPolicy" # HSTS, X-Frame-Options, X-Content-Type-Options, ...
}

# Origin Access Control: CloudFront signs its requests to S3, and the bucket policy
# in s3.tf only accepts signed requests from this distribution.
resource "aws_cloudfront_origin_access_control" "emenu_web_oac" {
  name                              = "emenu-web-oac"
  description                       = "Let the emenu-web distribution read the private S3 bucket"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

# Small function that runs on every request before the cache (see cf-function.js):
# redirects www to the main domain, and maps /privacy to /privacy.html.
resource "aws_cloudfront_function" "emenu_web_function" {
  name    = "emenu-web-viewer-request"
  runtime = "cloudfront-js-2.0"
  comment = "www -> apex redirect, clean URLs -> .html"
  code    = file("${path.module}/cf-function.js")
  publish = true
}

resource "aws_cloudfront_distribution" "emenu_web_site_cloudfront" {
  enabled             = true
  is_ipv6_enabled     = true
  http_version        = "http2and3"
  comment             = "emenu-web landing site"
  aliases             = [var.domain_name, "www.${var.domain_name}"]
  default_root_object = "index.html" # serves index.html for https://emenu.au/

  # The cheaper price classes leave out Australian edge locations; our visitors are mostly in Australia.
  price_class = "PriceClass_All"

  origin {
    origin_id                = "emenu-web-s3"
    domain_name              = aws_s3_bucket.emenu_web_bucket.bucket_regional_domain_name # the bucket, not the website domain
    origin_access_control_id = aws_cloudfront_origin_access_control.emenu_web_oac.id
  }

  default_cache_behavior {
    target_origin_id       = "emenu-web-s3"
    allowed_methods        = ["GET", "HEAD"] # a static site only needs reads
    cached_methods         = ["GET", "HEAD"]
    viewer_protocol_policy = "redirect-to-https"
    compress               = true

    # Managed policies replace the old forwarded_values block (the two can't be combined).
    cache_policy_id            = data.aws_cloudfront_cache_policy.caching_optimized.id
    response_headers_policy_id = data.aws_cloudfront_response_headers_policy.security_headers.id

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.emenu_web_function.arn
    }
  }

  # A private bucket answers 403 (not 404) for a file that doesn't exist, because
  # CloudFront isn't allowed to list it. Show our 404 page for both.
  custom_error_response {
    error_code            = 403
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 60
  }

  custom_error_response {
    error_code            = 404
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 60
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    # Use the ARN from the validation resource, so CloudFront is only created
    # after the certificate has been issued.
    acm_certificate_arn      = aws_acm_certificate_validation.emenu_web_cert_validation.certificate_arn
    ssl_support_method       = "sni-only"     # free; dedicated IPs cost US$600/month
    minimum_protocol_version = "TLSv1.2_2021" # no old TLS versions
  }
}
