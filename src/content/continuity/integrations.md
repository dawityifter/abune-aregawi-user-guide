---
title: Integration inventory
order: 2
audience: Church leadership, technical administrator
summary: Every outside service the application depends on — what it does, what breaks without it, how to check it, and how to restore it. No secrets.
updated: 2026-12-27
status: needs-confirmation
related: continuity/account-recovery, technical/configuration-and-secrets, continuity/ownership-matrix
---

:::danger No passwords or keys belong here
This list says **where** access is managed. Logins and keys belong in the **church’s password manager**, with at least **two** church administrators able to open each entry.
:::

**Account owner** is “to be confirmed” throughout. When this guide was written, the developer set up and held most accounts. Leadership should fill in the real owner for each, and make sure the church, not an individual, controls it.

## Critical: the application stops without these

| Service | Used for | If it is unavailable | How to check | Restore or reconfigure | Vendor docs |
|---|---|---|---|---|---|
| **GitHub** | Source code; automatic deployment (Actions); deployment secrets | Can’t change or redeploy the app. The running site keeps working | Repository opens; Actions runs are green | Recover the account owner, or transfer the repo to a church organization; secrets live in repo Settings → Secrets | docs.github.com |
| **Supabase** (PostgreSQL) | The database: every member, payment and pledge | **The whole application fails** | `/api/ready`; Supabase dashboard | Restore from backup; update `DATABASE_URL`; redeploy | supabase.com/docs |
| **Oracle Cloud (OCI)** | The virtual machine running the API (nginx + Node + pm2) | Website loads, but nothing works after sign-in | `/api/ready`; OCI console → Instances | Restart the instance; or rebuild a server and point DNS at it ([guide](#/continuity/backup-and-recovery?h=rebuilding-the-api-server)) | docs.oracle.com/iaas |
| **Firebase** (Google) | Website hosting; phone-number sign-in | Website down, or nobody can sign in | Website loads; Firebase console → Authentication | Firebase console; deploy with `FIREBASE_TOKEN`; service account key for the server (`FIREBASE_SERVICE_ACCOUNT_BASE64`) | firebase.google.com/docs |
| **Domain registrar / DNS** | `abunearegawi.church` and the `api.` / `analytics.` subdomains | API and analytics unreachable once DNS lapses | Domain resolves; registrar shows renewal date | Renew; the DNS `A` record for `api` points to the OCI server | Registrar’s help — **registrar to be confirmed** |

## Money: payments stop or go unrecorded without these

| Service | Used for | If it is unavailable | How to check | Restore or reconfigure | Vendor docs |
|---|---|---|---|---|---|
| **Stripe** | Online giving (card and ACH), treasurer card payments, merchandise checkout | Online giving fails; or gifts are taken but not recorded (webhook failures) | Stripe dashboard → Payments and Webhooks | Keys: `STRIPE_SECRET_KEY` (server), `REACT_APP_STRIPE_PUBLISHABLE_KEY` (website, must be live). Webhooks: `/api/donations/webhook` (`STRIPE_WEBHOOK_SECRET`), `/api/merch/webhook` (`STRIPE_MERCH_WEBHOOK_SECRET`) | stripe.com/docs |
| **Square** | In-person card reader; sends completed payments to Square Review | Square payments stop appearing (**Sync from Square** can catch up later) | Square Developer dashboard → Webhooks | `SQUARE_ACCESS_TOKEN`, `SQUARE_ENV`, webhook to `/api/square/webhook` with `SQUARE_WEBHOOK_SIGNATURE_KEY` and `SQUARE_WEBHOOK_URL` (must exactly match the URL in Square) | developer.squareup.com |
| **Chase** (bank) | The church account; CSV downloads; Zelle notifications | No reconciliation | — | Managed by the church’s bank signatories, not by this application | chase.com |
| **Gmail** (church account receiving Zelle emails) | Zelle Review reads the Zelle notification emails | Zelle gifts must be entered by hand or approved from the bank | Zelle Review receives new rows | OAuth app in Google Cloud; refresh token via `backend/scripts/get-gmail-token.js` → `GMAIL_*` secrets | developers.google.com/gmail |
| **Benevity** | Employer giving reports and deposits | Nothing breaks; reports can be imported later | Benevity Causes Portal | The church’s Causes Portal login | Benevity Causes Portal help |

## Supporting: features degrade without these

| Service | Used for | If it is unavailable | Restore |
|---|---|---|---|
| **Cloudflare R2** | The photo gallery's photos (private buckets `abune-aregawi-photos-prod` and `-dev`) | Albums show but their photos don't load, and uploads fail with “Photo storage is not set up on the server yet” | Cloudflare dashboard → R2: bucket, API tokens and the 30-day `trash/` lifecycle rule; `R2_*` secrets; see [Managing the photo gallery](#/administration/photo-gallery?h=for-the-technical-administrator). A weekly copy is kept in Google Drive: [The gallery photo copy](#/continuity/backup-and-recovery?h=the-gallery-photo-copy) |
| **Google Drive / Sheets** | Ledger backup spreadsheet; the encrypted database copy, replaced every 6 hours; the weekly gallery photo copy; the **Media Archive** shared drive, which holds a copy of the old gallery folder (the Drive gallery screen is retired) | Ledger backup stops; the database and photo copies stop updating | Ledger: from `backend/`, run `node scripts/setup-ledger-sheets-auth.js --account <the systems account>`, approve as that account, then deploy the backend. It finds the existing spreadsheet and saves the `LEDGER_SHEETS_*` secrets. The database copy uses rclone on the API server: `rclone config reconnect systemsdrive:` (the photo copy: `gallerydrive:`), signed in as the Google Workspace systems account |
| **Gmail (mailer)** | Sending emails (meeting minutes, statements) from the church’s no-reply address; replies go to the church office | Emails fail; nothing else stops | From `backend/`, run `node scripts/setup-mailer-auth.js --account <the no-reply account> --test-to <your email>` and approve as that account. It sends a test email and saves the `MAILER_GMAIL_*` secrets; then deploy the backend |
| **Twilio** | SMS to members; church phone line voicemail | No SMS or voicemail | Twilio console: balance, phone number, `TWILIO_*` secrets; voice webhook to `/api/twilio/voice` |
| **YouTube** | Live-stream banner | Banner doesn’t show | `YOUTUBE_*` secrets (API key from Google Cloud) |
| **Umami** (self-hosted) | Website analytics | Analytics stop; the app is unaffected | Runs on the church’s server (`analytics.abunearegawi.church`); see `docs/ANALYTICS_SETUP.md` in the app repository |
| **UptimeRobot** | Emails when the API or database is down | Outages go unnoticed; the app is unaffected | UptimeRobot account: an HTTP monitor on `/api/ready`, every 5 minutes |
| **Healthchecks.io** | Emails when a database or gallery photo backup fails or doesn’t run | Backup failures go unnoticed; backups still run | Healthchecks.io account; its private ping addresses, one per backup, are on the API server. See [The failure alert](#/continuity/backup-and-recovery?h=the-failure-alert) |
| **Sentry** | Error reports | Errors still happen, unseen | `SENTRY_DSN`, `REACT_APP_SENTRY_DSN` |
| **Chatbase** | The chat assistant bubble on the website | Bubble disappears | Chatbase account; the bot ID is set in the frontend code |
| **reCAPTCHA** (Google) | Robot check at sign-in | Sign-in can fail | `REACT_APP_RECAPTCHA_SITE_KEY`; Firebase / Google Cloud console |

## Credentials that expire

| Credential | Expires when | Symptom |
|---|---|---|
| Gmail and Drive **refresh tokens** | The Google password changes, access is revoked, or the Google Cloud OAuth app is left in “testing” mode (tokens then expire after 7 days) | Zelle Review stops filling; gallery/backup fail |
| **HTTPS certificate** for `api.` | Usually every 90 days with Let’s Encrypt; renewal must be automatic | Browser security warnings; app stops working |
| **Domain** registration | Yearly | Everything on `abunearegawi.church` stops |
| **Twilio balance** | When spent | SMS stop |
| **FIREBASE_TOKEN** (CI deploy token) | If revoked | Frontend deploy fails in Actions |
| Stripe / Square keys | When rotated or revoked | Payments or webhooks fail |
