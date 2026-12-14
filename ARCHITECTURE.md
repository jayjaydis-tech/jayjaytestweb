# Jay Jay wholesale catalog

Serve the repository root with python -m http.server 8080 or deploy the static files and functions directory using Cloudflare Pages Git integration. No build needed. GitHub Pages only serves the static catalog.

## Data
catalog.js contains brand, listing title, strength if specified, photo path and product slug from https://nicokick.com/us/nicotine-pouches pages 1–8 on December 14, 2026. Unique key is the source slug. Mixed bundles and accessories are included. This is a snapshot. Product information links open the source site. No pricing, inventory or eligibility is inferred. Images are third-party requests. Confirm reuse permission and migrate to approved storage before launch. Reconcile each variant with Jay Jay item codes and pack units.

## Current workflow
Quantities stay in local browser storage. Email drafts need manual sending. No orders are stored. For long requests use the text download. No consumer checkout.

## Payment test
Use a restricted Cloudflare Pages preview with TEST_LOGIN and TEST_KEY as Authorize.net sandbox secrets and SANDBOX_ENABLED=yes. Visit /api/payment. Only a fixed $1 test invoice is supported. Use test cards only. No production endpoint. See https://developer.authorize.net/api/reference/features/accept-hosted.html

## Production design still to implement
1. Authenticate wholesale accounts and validate business documents, buyer age and ship-to eligibility through approved verification services. Block unresolved decisions.
2. Store accounts, approved SKUs, price tiers, inventory reservations, quotes and immutable invoice lines in PostgreSQL. Apply destination rules, tax and shipping server-side. Lock inventory and calculate totals in one transaction.
3. Require written processor approval for the products and sales channel. Create hosted payment sessions only for eligible invoices. Use unique invoice and payment attempt IDs. Never accept browser totals or log payment tokens.
4. Verify signed gateway notifications and retrieve the transaction independently. Match merchant, invoice, currency, amount and status. Deduplicate events in a transaction. A browser redirect cannot mark an order paid.
5. Queue fulfillment only after verified payment and final compliance review. Reconcile settlements, refunds and expired reservations. Restrict admin access with MFA, audit changes and test backups before launch.
