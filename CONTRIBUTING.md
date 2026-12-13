# Contributing

Thank you for your interest in improving NHS Jobs Alerts.

Until a project license is confirmed, please discuss proposed changes through an issue and obtain permission before modifying or distributing code.

## Useful areas

- Reproducible matching bugs with synthetic job titles and classification text.
- Tests for deduplication, date parsing and source normalization.
- Setup documentation and safe configuration defaults.
- Accessibility and reliability improvements.

## Development checks

Use Node.js 22 and npm. Run `npm ci`, `npm run test:matching`, and `npm run build`. Use synthetic fixtures and disabled sends. Avoid tests that contact external sites or send real WhatsApp messages.

For authorised changes, keep pull requests focused, explain the problem and solution, include regression tests where appropriate and report which checks ran. Do not commit credentials, personal data, real phone numbers or WhatsApp sessions. Respect source terms and rate limits. Do not add scraping bypasses.

Report security concerns privately as described in SECURITY.md.
