---
title: Open questions and known gaps
order: 1
audience: Church leadership, technical administrator, treasurer
summary: Everything this guide could not confirm, the application’s known gaps, and decisions waiting for the church — in priority order.
updated: 2026-12-26
status: needs-confirmation
related: continuity/taking-over, continuity/developer-onboarding, about/completeness-checklist
---

Where this guide says **Needs confirmation**, the item is listed here. Each one should be answered by a named person and the guide updated. Nothing here is a guess presented as fact.

## High priority

| # | Item | Why it matters | Who should answer |
|---|---|---|---|
| 1 | **Moving the application to a new database is unrehearsed**, and Supabase’s own backups are unverified. (Since 2026-12-26 the backup runs every 6 hours, keeps 14 days and sends an alert when it fails; a full restore of the data passed the same day.) See [Backup and recovery](#/continuity/backup-and-recovery) and the [recovery targets](#/continuity/recovery-and-reliability-targets) | The 1-day recovery target is only partly proven; without the passphrase the Drive copy can’t be opened | Technical administrator (switch-over rehearsal); leadership (cost of a paid Supabase plan) |
| 2 | **Members who chose “Recurring” before November 2026** were charged once only. The option is now removed from the Give page; real recurring giving (Stripe subscriptions) is not built | Some members may still believe they give monthly | Treasurer: tell members whose past gifts show recurring; leadership: decide whether real recurring giving is worth building |
| 3 | **The code repository belongs to a personal GitHub account** | The church can’t control the code or deployments without that person | Leadership + developer: create a church organization and transfer |
| 4 | **Account owners for every outside service** (Supabase, Oracle Cloud, Firebase/Google, Stripe, Square, Twilio, Gmail, Cloudflare (photo storage and its payment method), domain registrar, Chatbase, Sentry) | Recovery is hard or impossible without them | Leadership; fill in the [ownership matrix](#/continuity/ownership-matrix) |
| 5 | **Domain registrar and renewal date** for `abunearegawi.church` | A lapsed domain stops the API | Leadership |
| 6 | **Production clean-ups handed over but not confirmed as run**: pending/posted bank duplicates (two type decisions open); multi-payment deposits (type decisions open); undoing one wrongly learned Zelle sender; one duplicate-member merge; the dues-year mismatch report; the ACH expense-rule migration | Double-counted money may still be in the books | Developer/technical administrator with the treasurer |
| 7 | **Refunds and disputes** (Stripe and Square) are not recorded automatically | Refunded gifts stay on statements and in income | Developer (feature); treasurer (manual process meanwhile) |
| 32 | **A second trained operator** who has access and can start a recovery | The [recovery times](#/continuity/recovery-and-reliability-targets) hold only when the technical administrator can be reached | Leadership |

## Practices to confirm with the treasurer

| # | Item |
|---|---|
| 8 | How Sunday cash **DEPOSIT** lines, **Stripe/Square payouts** and **loan deposits** are cleared on Bank Integration (assumed: **Mark Reconciled**) |
| 9 | How **Stripe and Square fees** (payout smaller than the gifts) are booked |
| 10 | How the **cash** from merchandise cash sales is recorded in the books |
| 11 | Policy for **bounced checks**: mark refunded, or a reversing entry |
| 12 | Whether the first **Benevity** production import has been done and checked |

## Decisions for leadership and advisors

| # | Item |
|---|---|
| 13 | Tax advisor: should Benevity personal gifts also appear on church statements if Benevity issues its own receipts? |
| 14 | A past religious item sale categorized as a donation still appears on a statement. Keep or correct? |
| 15 | Is **Texas sales tax** due on merchandise or religious item sales? |
| 16 | Board Summary: whether one category is a building project; whether personnel monthly figures may appear in the wider version; sign-off on the extra tie-out line; a real-data print check in English and Tigrigna |
| 17 | Whether this handbook should be **publicly** readable. GitHub Pages sites are public on standard plans. The guide contains no secrets or member data, but it does describe how the church’s systems are set up |
| 31 | **Calendar dates for clergy** (raised by the 2027 organizer calendar): Great Lent 55 or 62 days before Fasika (the app uses 62); Gena 2028 on Jan 7 or Jan 8 (the app says Jan 8); whether the 2027 Patron Feast is kept on Sunday Oct 24 for Tikimt 14 (Monday Oct 25). The 2027 Patron Feast event is not loaded until answered |

## Application gaps for a developer

| # | Gap |
|---|---|
| 18 | Resolved 2026-11-23: every role the screens describe as reading members can now load the member list |
| 19 | Resolved 2026-11-23: the Secretary now has an Admin Panel link on the Dashboard |
| 20 | Zelle Review: no **Ignore** button (the server supports it); much of the screen is untranslated |
| 21 | Sunday Deposit Check: no way to explain or clear a flag |
| 22 | No screen to email a statement (the server can) |
| 23 | Uptime monitoring resolved 2026-12-26. Still open: `/api/health` reports “connected” without checking the database (use `/api/ready`) |
| 24 | Several Tigrigna strings written during development await native-speaker review (`tigrigna-translation-review.md` in the app repository), including the photo gallery's |
| 25 | HTTPS certificate renewal method on the server, and the server’s OS and Node versions, are undocumented |
| 26 | Department **Request to Join** sends a volunteer request to staff but does not add the person to the department |
| 27 | Resolved 2026-12-07: the yearly budget screen exists (Reports → Budget) |
| 28 | Yearly budget: deactivating a Board member in **Edit Member** does not recount an open vote; unticking **Board member** in Role Management does |
| 29 | Yearly budget: new Tigrigna strings for withdraw, discard, correction and history await native-speaker review |
| 30 | Weekly plan and multi-day events: new Tigrigna strings (the Weekly plan tab, the organizer focus card, **Last day**) await native-speaker review |
| 33 | Restoring gallery photos from the weekly Drive copy has not been rehearsed. See [Restoring gallery photos](#/continuity/backup-and-recovery?h=restoring-gallery-photos) |
