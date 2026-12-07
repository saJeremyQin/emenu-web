# eMenu Web

The public landing site for **eMenu**, a table-ordering system for restaurants.
It's live at **[emenu.au](https://emenu.au)**.

The site has the product overview, pricing, privacy policy and terms of service. It also links to the eMenu admin console, where restaurant owners manage their menu, tables and staff.

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS, Font Awesome icons |
| Build | Static export (`output: 'export'`), no Node.js server at runtime |
| Hosting | Amazon S3 (private) behind Amazon CloudFront |
| TLS | AWS Certificate Manager, for `emenu.au` and `www.emenu.au` |
| Infrastructure as code | Terraform (AWS provider 6.x), with remote state in S3 |
| Linting | ESLint 9 (flat config) with `eslint-config-next` |

## Architecture

```
            ┌──────────────────────────────────────────────┐
 Browser ──▶│ CloudFront (HTTP/2 + HTTP/3, IPv6, TLS 1.2+) │
            │  ├─ CloudFront Function (viewer request)     │
            │  │    • www.emenu.au → 301 → emenu.au        │
            │  │    • /privacy → /privacy.html             │
            │  ├─ Managed caching + security headers       │
            │  └─ 403/404 → /404.html                      │
            └───────────────┬──────────────────────────────┘
                            │ Origin Access Control (SigV4)
                            ▼
                  S3 bucket (all public access blocked)
```

- **Static export:** `next build` writes plain HTML, CSS and JS to `out/`. Nothing is rendered on a server, so the site has no server to patch or scale, and hosting costs only cents a month.
- **Private bucket:** the S3 bucket blocks all public access. Only this CloudFront distribution can read it, using Origin Access Control, and the bucket policy is limited to the distribution's ARN.
- **Clean URLs:** a small [CloudFront Function](infra/cf-function.js) maps `/terms` to `/terms.html` and redirects `www` to the apex domain at the edge.
- **Security headers:** AWS's managed `SecurityHeadersPolicy` adds HSTS, `X-Content-Type-Options`, `X-Frame-Options` and `Referrer-Policy`.
- **Separate AWS accounts:** production runs in its own AWS account. The `emenu.au` DNS zone is in a different account, so the certificate validation and alias records are added there.

## Project structure

```
app/
  layout.tsx        Root layout and metadata
  page.tsx          Landing page (features, how it works, pricing, contact)
  privacy/          Privacy policy
  terms/            Terms of service
components/
  legal.tsx         Shared layout for the legal pages
lib/
  site.ts           Site-wide constants (admin URL, contact email)
public/             Logo and icons
infra/              Terraform for S3, CloudFront, ACM and the edge function
```

## Local development

Requires Node.js 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000, with hot reload
npm run lint       # ESLint
npm run build      # static export to out/
npm run preview    # serve out/ locally to check the production build
```

## Infrastructure

All AWS resources are in [`infra/`](infra/):

| File | Resources |
|---|---|
| `s3.tf` | Private bucket, public access block, bucket policy that only allows CloudFront |
| `cloudfront.tf` | Distribution, Origin Access Control, CloudFront Function |
| `acm.tf` | Certificate in `us-east-1` (required by CloudFront), with DNS validation |
| `providers.tf` | Default region `ap-southeast-2`, a `us-east-1` alias for ACM, an account ID guard and default tags |
| `outputs.tf` | Validation records, CloudFront domain, bucket name, distribution ID |

```bash
cd infra
terraform init -backend-config=backend-prod.hcl
terraform plan  -var-file=prod.tfvars
terraform apply -var-file=prod.tfvars
```

`allowed_account_ids` stops Terraform from running against the wrong AWS account.

## Deployment

Upload the static build to S3, then clear the CloudFront cache:

```bash
npm run build
aws s3 sync out/ s3://<bucket_name> --delete
aws cloudfront create-invalidation --distribution-id <distribution_id> --paths '/*'
```

**Coming next:** a GitHub Actions pipeline that lints, builds and deploys on every merge to `master`. It will sign in to AWS through GitHub's OIDC provider and assume an IAM role that can only write to this bucket and invalidate this distribution, so the repository stores no AWS keys.

## Related projects

eMenu has 4 parts:

- **eMenu Web** (this repository): the landing site
- **eMenu Admin**: the web console for restaurant owners
- **eMenu Backend**: the API, on AWS with MongoDB Atlas
- **eMenu App**: the React Native app waiters use at the table

## Branching

`feature/*` → `dev` → `master`. Every change is merged through a pull request, and `master` is what runs in production.
