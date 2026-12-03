# AI and communications

Phase 6 adds an OpenAI-powered shopping assistant, in-app notifications, support tickets, email delivery integration, and an administrator summary report.

## Configuration

Set `OPENAI_API_KEY` and optionally `OPENAI_MODEL`. The assistant uses only published products from active categories and never sends payment credentials or passwords to the provider.

For email, set `RESEND_API_KEY` and `NEXORA_EMAIL_FROM`. Email delivery is implemented as a server helper and is not triggered automatically until notification workers or lifecycle events are added.

## API boundaries

- `POST /api/assistant`: authenticated shopping questions using published catalogue context.
- `GET /api/notifications`: authenticated in-app notifications.
- `POST /api/notifications`: mark authenticated user's notification IDs as read.
- `POST /api/support/tickets`: authenticated support ticket creation.
- `GET /api/admin/reports/summary`: administrator-only aggregate reporting.

No prompt or conversation history is stored in the current schema. Add retention policies, moderation, abuse controls, and audit logging before production use. No notification is sent without an explicit application call; in-app records and email delivery are separate channels.
