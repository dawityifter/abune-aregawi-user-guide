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
They were set on December 26, 2026. Backups and availability are watched automatically, and a backup was restored in full on December 26, 2026. **The full recovery times are still unproven**: moving the application to a new database or server has not been rehearsed.
:::

- **What is protected.** The whole database (members, payments, pledges, expenses and bank records) is copied every 6 hours, and an encrypted copy is kept in the church’s Google Drive. The gallery’s photos are copied there once a week.
- **What could be lost.** Up to 6 hours of entries, or more if a backup fails and the alert isn’t acted on. For the gallery, up to a week of new photos.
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
| **RPO: database** | 6 hours | On schedule since December 26, and one dump restored in full | Only just started; review after a month |
| **RPO: gallery photos** | 1 week | First copy made and checked December 26; weekly from December 28 | Putting photos back from the copy has not been rehearsed |
| **RTO: application crash or bad deploy** | 4 hours | Not measured | Recovery times are not recorded |
| **RTO: database restore** | 1 day, including the required approvals | Partly proven December 26: the data was restored in about 1 minute | Approval, a new Supabase project and switching the application over have not been rehearsed |
| **RTO: server lost** | 2 days | Unproven | The rebuild has never been rehearsed |
| **SLO: availability** | 99% of each calendar month (about 7 hours down) | Measured since December 26 | No full month yet; January 2027 will be the first |
| **SLO: backup freshness** | A good off-server copy never more than 8 hours old | Watched automatically since December 26 | Alerts depend on one person reading them |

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
| **RPO and backup freshness** | Healthchecks.io emails when a database or photo run fails or is missing: [The failure alert](#/continuity/backup-and-recovery?h=the-failure-alert) | Read the log, fix the cause, and take a backup by hand the same day |
| **RTO: crash or bad deploy** | Note when you were alerted and when `/api/ready` answered again | Write down what slowed the recovery, and correct the procedure |
| **RTO: restore or server lost** | Time a rehearsal, using a scratch database or a spare server, never production | Shorten the slow steps, or change the target to what is realistic |
| **Availability** | UptimeRobot’s figure for the month. Write it down each month: the free plan keeps only 3 months | Find the longest outage and fix its cause before starting other changes |

The procedures are on other pages: [recovering from an outage](#/continuity/backup-and-recovery?h=recovering-from-an-outage), [restoring the database](#/continuity/backup-and-recovery?h=restoring-the-database) and [rolling back a deploy](#/technical/hosting-and-deployment).

## Closing the gaps

**Done on December 26, 2026:**

- An **uptime monitor** (UptimeRobot) checks `/api/ready` every 5 minutes and emails when it goes down.
- A **backup failure alert** (Healthchecks.io) emails when a backup fails or doesn’t run.
- The **database dump runs every 6 hours** instead of once a day, and the server keeps 14 days instead of about 4.
- A **restore rehearsal** passed: the Google Drive copy was decrypted and restored in full. See [The restore rehearsal](#/continuity/backup-and-recovery?h=the-restore-rehearsal).
- A **second copy of the gallery photos** is made in Google Drive every week, with its own failure alert. See [The gallery photo copy](#/continuity/backup-and-recovery?h=the-gallery-photo-copy).

**Still to do:**

:::steps
1. **A second trained operator**, who also receives all the alerts and can repeat the restore rehearsal.
2. **A rehearsal of the switch-over**: the application running on a new database, and the API on a new server.
3. **A rehearsal of putting gallery photos back** from the copy, into a test bucket.
:::

## Keeping this page true

Update the status table and its date after each gap is closed, after any outage or data loss, and once a year with the restore test. If a target turns out to be unrealistic, change it here and tell leadership why.
