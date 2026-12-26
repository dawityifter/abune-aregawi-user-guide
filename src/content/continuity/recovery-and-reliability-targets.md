---
title: Recovery and reliability targets
order: 7
audience: Church leadership, technical administrator
summary: How much recent work the church could lose, how long recovery should take, and how reliable the application should be, with where each target stands today and what still has to be done.
updated: 2026-12-26
status: needs-confirmation
related: continuity/backup-and-recovery, technical/logs-and-monitoring, continuity/ownership-matrix, about/open-questions
---

## Summary for church leadership

:::warning These are targets, not guarantees
They were set on December 26, 2026. None has been proven yet: recovery has not been rehearsed, and nothing measures the application’s availability.
:::

- **What is protected.** The whole database (members, payments, pledges, expenses and bank records) is copied every day, and an encrypted copy is kept in the church’s Google Drive.
- **What could be lost.** Up to one day of entries. It could be more if a backup had failed without anyone noticing. Gallery photos have no second copy.
- **How long recovery should take.** About 4 hours for an ordinary fault, 1 day to restore the database, and 2 days if the server is lost. These times apply only when the technical administrator can be reached.
- **What to do meanwhile.** Keep working on paper: write receipts as usual and enter them when the application is back.

**What leadership is asked to do, in order:**

:::steps
1. **Name a second operator**, to be trained and given access, so that recovery doesn’t depend on one person.
2. **Confirm who owns each outside account**, with a backup person for each. Use the [ownership matrix](#/continuity/ownership-matrix).
3. **Decide whether to pay for a Supabase plan** that includes daily backups, as a second, independent copy of the database.
:::

The rest of this page is for whoever runs the system.

## What the terms mean

| Term | Question it answers |
|---|---|
| **RPO** (recovery point objective) | How much recent work can we afford to lose? |
| **RTO** (recovery time objective) | How long until we are working again? |
| **SLO** (service level objective) | How reliable should the application be in an ordinary month? |

## Targets and where we stand

Status as of December 26, 2026.

| Measure | Target | Status | Gap |
|---|---|---|---|
| **RPO: database** | 24 hours, then 6 hours once dumps run every 6 hours | Unproven | One dump a day, at 3:45 p.m. Central. A failure alerts no one |
| **RPO: gallery photos** | None set | No protection | No second copy of the photo files |
| **RTO: application crash or bad deploy** | 4 hours | Not measured | Recovery times are not recorded |
| **RTO: database restore** | 1 day, including the required approvals | Unproven | A full restore has never been tested |
| **RTO: server lost** | 2 days | Unproven | The rebuild has never been rehearsed |
| **SLO: availability** | 99% of each calendar month (about 7 hours down) | Not measured | No uptime monitor |
| **SLO: backup freshness** | A good off-server copy never more than 26 hours old, then 8 hours once dumps run every 6 hours | Checked by hand | No automatic check or alert |

How to count:

- **The RTO clock starts when someone is alerted.** Record separately how long the fault went unnoticed.
- **The RTOs assume the technical administrator is reachable.** This stays true until a second operator is trained and has access.
- **Availability** means that `/api/ready` answers “ready” to a monitor outside the server. It covers the API and the database. It does not cover the website, sign-in texts or card payments, which run on other companies’ services.
- **Planned maintenance counts as downtime.**
- **A disaster may miss that month’s availability target.** The SLO is for ordinary months; the RTOs are for disasters.

## What can be rebuilt after a loss

Restoring a backup loses whatever was entered after it was taken. How hard that is to replace depends on where it came from:

| Entered after the last backup | How to get it back |
|---|---|
| Online gifts | Compare with the payments in the Stripe dashboard |
| Card-reader payments | **Sync from Square** |
| Zelle gifts | **Sync Now** on Zelle Review |
| Bank lines | Upload the bank statement again; lines already known are skipped |
| Cash and checks | Re-enter from the paper receipt book |
| Member edits, pledges, matching and corrections | Re-enter by hand. There may be no other record |

## How each target is checked

| Target | How to check it | If it is missed |
|---|---|---|
| **RPO and backup freshness** | Weekly for now: [Checking that it ran](#/continuity/backup-and-recovery?h=checking-that-it-ran) | Read the log, fix the cause, and take a backup by hand the same day |
| **RTO: crash or bad deploy** | Note when you were alerted and when `/api/ready` answered again | Write down what slowed the recovery, and correct the procedure |
| **RTO: restore or server lost** | Time a rehearsal, using a scratch database or a spare server, never production | Shorten the slow steps, or change the target to what is realistic |
| **Availability** | The uptime monitor’s monthly figure, once there is one | Find the longest outage and fix its cause before starting other changes |

The procedures are on other pages: [recovering from an outage](#/continuity/backup-and-recovery?h=recovering-from-an-outage), [restoring the database](#/continuity/backup-and-recovery?h=restoring-the-database) and [rolling back a deploy](#/technical/hosting-and-deployment).

## Closing the gaps

In this order:

:::steps
1. **Uptime monitor and backup failure alert.** An outside service checks `/api/ready` every few minutes, and a failed backup sends a message. Both should reach two people once there is a second operator.
2. **A database dump every 6 hours**, each replacing the Google Drive copy. The RPO then becomes 6 hours and the freshness limit 8 hours.
3. **A timed restore rehearsal** into a scratch database, to prove the 1-day target or correct it.
:::

Training the second operator doesn’t depend on these steps and can start now.

## Keeping this page true

Update the status table and its date after each gap is closed, after any outage or data loss, and once a year with the restore test. If a target turns out to be unrealistic, change it here and tell leadership why.
