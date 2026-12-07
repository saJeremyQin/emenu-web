# HTTPS certificate for emenu.au and www.emenu.au.
# It must be in us-east-1 because CloudFront only uses certificates from there.

resource "aws_acm_certificate" "emenu_web_cert" {
  provider = aws.us_east_1

  domain_name               = var.domain_name
  subject_alternative_names = ["www.${var.domain_name}"]
  validation_method         = "DNS"

  # When the certificate has to be replaced, create the new one before deleting
  # the old one, so CloudFront always has a valid certificate.
  lifecycle {
    create_before_destroy = true
  }
}

# Waits until ACM has checked the validation records and issued the certificate.
#
# The emenu.au zone is in the dev account, so Terraform can't create the records.
# Add them by hand (see the cert_validation_records output), and this resource
# finishes once ACM sees them. It waits up to 75 minutes.
resource "aws_acm_certificate_validation" "emenu_web_cert_validation" {
  provider = aws.us_east_1

  certificate_arn = aws_acm_certificate.emenu_web_cert.arn

  # Names of the CNAME records ACM asked for, one per domain name.
  validation_record_fqdns = [
    for o in aws_acm_certificate.emenu_web_cert.domain_validation_options : o.resource_record_name
  ]
}
