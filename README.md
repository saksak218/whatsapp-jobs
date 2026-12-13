# NHS Jobs Alerts

A TypeScript service for monitoring UK healthcare job listings, identifying junior-doctor opportunities, deduplicating results in PostgreSQL and optionally delivering alerts to an authorised WhatsApp group.

This is an independent project, not affiliated with the NHS or WhatsApp. It is under development; verify listings on the original source before applying.

## Features

- Source adapters for NHS Jobs, NHS Scotland, HealthJobsUK, NHSJobs.com and HSCNI.
- Job-title and classification matching with regression tests.
- PostgreSQL persistence, deduplication and scheduled polling.
- Optional WhatsApp group notifications through the unofficial Baileys client.
- Configurable sources, delivery controls and dry-run mode.

## Local development

Prerequisites: Git, Node.js 22, npm and a PostgreSQL database you control.

```sh
git clone https://github.com/saksak218/whatsapp-jobs.git
cd whatsapp-jobs
npm ci
cp .env-example .env
```

Set DATABASE_URL in the local .env file to your own PostgreSQL database. Keep DRY_RUN_SENDS=true and DISABLE_WHATSAPP_SENDS=true for initial testing. Never commit credentials, session files or real phone numbers.

```sh
npm run test:matching
npm run build
npm run db:migrate
npm run dev
```

The matching test uses synthetic listings and does not require a live database or WhatsApp account. Starting the service does require a database and can contact job sources. Enable only sources for which you have permission, use conservative polling and respect terms, robots policies and rate limits. Do not circumvent access restrictions.

If permitted and needed, install the Playwright browser with `npx playwright install chromium` (or turn off browser fallback).

## Configuration

| Variable | Purpose |
| --- | --- |
| DATABASE_URL | PostgreSQL connection string |
| DATABASE_SSL | auto, require or disable |
| SCRAPE_INTERVAL_CRON | Polling schedule |
| SEARCH_KEYWORDS | Additional search keywords |
| ENABLE_* | Individual source switches; see .env-example |
| DRY_RUN_SENDS | Disable actual notification delivery during tests |
| DISABLE_WHATSAPP_SENDS | Disable WhatsApp integration |
| WHATSAPP_GROUP_JID | Authorised destination group, if enabling notifications |
| WHATSAPP_AUTH_DIR | Private persistent directory for session data |
| CRON_SECRET | Required for Vercel HTTP cron endpoint; set a strong random secret before deployment |

## Vercel cron security

Set a strong random CRON_SECRET in the deployment environment before deploying this version. Vercel cron requests and authorised manual requests must include the Authorization: Bearer header. Requests without a configured secret are rejected. The standalone Node.js scheduler is unaffected. Do not put the secret in source code or logs.

## Notification safety

WhatsApp support uses an unofficial client and may be incompatible with platform terms or subject to account restrictions. Do not enable it unless you have verified permission and applicable terms. Never send unsolicited messages; use an opted-in group you administer or have permission to use. Keep authentication files private. Prefer an approved messaging integration for production.

## Validation

Run `npm run test:matching` for matching and parser regression checks and `npm run build` for TypeScript compilation. Live scraping and messaging are not part of the offline test suite.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for proposed contribution procedures and [SECURITY.md](SECURITY.md) for responsible reporting.

## License

Original project code is licensed under the [MIT License](LICENSE). Third-party dependencies and externally sourced material retain their respective licenses and terms. This license does not grant rights to scrape third-party sites or use their trademarks or data.
