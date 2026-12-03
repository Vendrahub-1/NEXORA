# CJdropshipping catalogue and fulfilment integration

The backend includes a protected CJdropshipping catalogue synchronizer.

## Configuration

Set these environment variables:

- `CJ_ACCESS_TOKEN`: CJdropshipping API access token
- `CJ_API_BASE_URL`: optional API base URL override

Do not commit real credentials.

## Catalogue synchronization

A NEXORA administrator can call:

```text
GET /api/admin/suppliers/cjdropshipping
POST /api/admin/suppliers/cjdropshipping
POST /api/admin/fulfilment/cjdropshipping
```

- GET reports configuration and the latest sync run.
- POST synchronizes up to 100 catalogue items from CJdropshipping.
- Fulfilment is currently not implemented and returns HTTP 501 until order, recipient, shipping, pricing, and idempotency validation exist.

Imported catalogue products remain `DRAFT` and are stored with an inactive supplier-import category when no active category exists. This prevents unverified supplier imports from becoming customer-visible. Stock and minor-unit pricing fields are synchronized where available. Raw supplier references are stored in JSON for auditability.

CJ API field names and response shapes can vary by account and API version. Confirm the response contract in the current CJdropshipping API documentation and run sync in a controlled environment before production use. Supplier price is a reference value only; validate final selling price, shipping cost, tax, stock, and fulfilment eligibility before publishing.
