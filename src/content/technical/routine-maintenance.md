---
title: Routine maintenance calendar
order: 7
audience: Technical administrator
summary: What to check weekly, monthly, quarterly and yearly to keep the system healthy.
updated: 2026-12-26
related: technical/logs-and-monitoring, continuity/backup-and-recovery, continuity/account-recovery
---

## Weekly (10 minutes)

- `/api/ready` answers “ready”; the website loads; sign-in works.
- Zelle Review is receiving new emails (if there were Zelle gifts).
- No failed GitHub Actions runs.
- The **database dump** is running every 6 hours: Healthchecks.io is green, the newest files in `/var/www/backup/` on the API server are a normal size, and the Google Drive copy is dated today. See [Checking that it ran](#/continuity/backup-and-recovery?h=checking-that-it-ran).
- The **gallery photo copy** ran on Monday: its check in Healthchecks.io is green. See [The gallery photo copy](#/continuity/backup-and-recovery?h=the-gallery-photo-copy).

## Monthly

- **Ledger Backup → Last Run** succeeded recently.
- Write down last month’s **availability** from UptimeRobot, and compare it with the [99% target](#/continuity/recovery-and-reliability-targets).
- Download the **Google Drive copy** of the database to a trusted computer, check it decrypts, then delete the download. See [Backup and recovery](#/continuity/backup-and-recovery).
- Stripe and Square dashboards: no failing webhooks.
- Twilio balance is sufficient.
- Glance at `pm2 logs` for repeated errors, and check server disk space (`df -h`).

## Quarterly

- Apply operating-system security updates on the OCI server (`sudo apt update && sudo apt upgrade` or equivalent), then check the site.
- Check the HTTPS certificate expiry date for `api.abunearegawi.church`.
- Review GitHub repository collaborators and secrets: remove anyone who no longer needs access.
- Run the application’s test suites before and after dependency updates (`npm test` in `backend/` and `frontend/`). Some backend tests fail at random under load; a single failure needs a re-run before you treat it as a real problem.

## Yearly

- **Restore rehearsal**: repeat it and record the result. See [The restore rehearsal](#/continuity/backup-and-recovery?h=the-restore-rehearsal). Last passed 2026-12-26.
- Review **roles** in the application (Admin Panel → Role Management).
- Review **account owners** for every outside service. At least two church administrators each. See [Integrations](#/continuity/integrations).
- Renew the **domain** `abunearegawi.church` (confirm the registrar and renewal date).
- Update this guide’s “checked against the application” dates after re-checking each page.
