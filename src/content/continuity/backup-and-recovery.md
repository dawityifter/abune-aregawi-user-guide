---
title: Backup and disaster recovery
order: 4
audience: Church leadership, technical administrator
summary: The database dump taken every 6 hours and its encrypted copy in the church’s Google Drive, the weekly copy of the gallery photos, what they do not cover, the recommended routine, and how to recover from data loss or an outage.
updated: 2026-12-26
status: needs-confirmation
related: reports/ledger-backup, technical/database-and-migrations, continuity/taking-over
---

How much could be lost, and how long recovery should take, is set out in [Recovery and reliability targets](#/continuity/recovery-and-reliability-targets).

## What exists today

| Backup | What it covers | Status |
|---|---|---|
| **Database dump on the API server, every 6 hours** | The **whole database**: every member, payment, pledge, expense and reconciliation record | **Running.** A cron job on the Oracle Cloud API server, at 3 a.m., 9 a.m., 3 p.m. and 9 p.m. Central. Keeps about the **last 14 days**, and emails an alert if it fails. See [The database dump](#/continuity/backup-and-recovery?h=the-database-dump) |
| **Encrypted copy in the church’s Google Drive** | The same dump, encrypted | **Running** since 2026-11-11. The same job replaces **one file** in the **Database Backups** folder of the church’s Google Workspace systems account on every run. See [The Google Drive copy](#/continuity/backup-and-recovery?h=the-google-drive-copy) |
| **Gallery photos in the church’s Google Drive** | The photo files: originals and display sizes | **Running** since 2026-12-26. Weekly, on Mondays at 4:30 a.m. Central, and emails an alert if it fails. See [The gallery photo copy](#/continuity/backup-and-recovery?h=the-gallery-photo-copy) |
| **Ledger backup in Google Sheets** | The **ledger only** (income and expense entries), one tab per year, weekly by default | Built into the application. See [Ledger backup](#/reports/ledger-backup). Not enough to restore the application, but it is kept off the server and goes back years |
| **Supabase’s own backups** | Depends on the Supabase plan; free-tier projects get little or no restorable backup | **Unverified.** Check the Supabase dashboard → Database → Backups |
| **Manual dumps** | Everything | Before a data correction or a risky deploy, run the backup script by hand (below), or `pg_dump` from a trusted machine |
| **Source code** | GitHub, plus the developer’s local copies | Safe as long as GitHub access is kept |

## The database dump

The API server’s crontab runs this every day at **3 a.m., 9 a.m., 3 p.m. and 9 p.m. Central** (the server runs on Central time). It ran once a day until December 26, 2026.

```
0 3,9,15,21 * * * /bin/bash /var/www/scripts/backup_script.sh; rc=$?; curl -fsS -m 10 --retry 5 -o /dev/null "$(cat $HOME/.backup-ping-url)/$rc"
```

The part after the script reports the result to Healthchecks.io ([The failure alert](#/continuity/backup-and-recovery?h=the-failure-alert)).

| | |
|---|---|
| **What it does** | `pg_dump` of the production Supabase database, as a plain SQL file, compressed with gzip; then an encrypted copy replaces the one in Google Drive (below) |
| **Where the files are** | `/var/www/backup/` on the API server, named `abune_aregawi_db_YYYY-MM-DD_HHMMSS.sql.gz` |
| **Log** | `/var/www/backup/backup_YYYY-MM-DD.log`, one per day, holding all of that day’s runs. A good run ends with “Backup process completed successfully” |
| **Retention** | Dumps are deleted once they are 14 days old, so about 56 are on hand (building up from December 26, 2026). A failed dump deletes nothing. Logs are kept 7 days |
| **Deploys** | Deploying the backend only touches `/var/www/repo`, so the backups are not affected |
| **Who can reach it** | Anyone who can sign in to the API server. The files on the server are not encrypted |

The live script is on the server. The code repository keeps a reference copy, `scripts/server/backup_script.sh`, which deploys do not install: if you change one, change both. It holds no passwords. Four private files, readable only by the server user that runs the job, hold what it needs: `~/.pgpass` (the database password), `~/.backup-passphrase` (the encryption passphrase), `~/.config/rclone/rclone.conf` (the Google Drive sign-in) and `~/.backup-ping-url` (the private address that reports to Healthchecks.io). Treat them like the `.env` file: never copy them into GitHub or this guide.

### The Google Drive copy

| | |
|---|---|
| **Where** | The Drive of the church’s Google Workspace **systems account** (used only by automated jobs, not by a person), folder **Database Backups**, file `abune_aregawi_db_latest.sql.gz.gpg` |
| **How many** | **One.** Each run’s upload replaces it. Drive usually keeps earlier versions for a few weeks under the file’s **Manage versions** |
| **Encryption** | `gpg`, with a passphrase. **The passphrase must be kept with the church’s records**, outside the server: without it the file can’t be opened, and if the server is lost its copy of the passphrase goes too |
| **How it gets there** | `rclone`, signed in to the systems account through the church’s own Google Cloud project (`church-integrations`), with access to the files it created only, not the rest of the Drive |
| **Moved** | On 2026-12-26, from the church’s older personal-type Google account. That account keeps its last copy, dated 2026-12-26, for 60 days as a fallback. It no longer updates |
| **Who can open it** | Share the folder with no more than two church administrators |
| **Checked** | On 2026-11-11 the Drive copy was downloaded and decrypted on another computer, and it opened as a valid database dump (only its start was read) |
| **Safety check** | The script won’t upload a dump that is damaged or under half the size of a recent one, so a bad run can’t overwrite the last good copy. The Drive file then stays as it was, and the log shows an `ERROR:` line |

If the systems account’s password changes, or rclone’s access is removed in the Google account’s security settings, uploads stop with an error in the log. Reconnect on the server with `rclone config reconnect systemsdrive:`.

### The failure alert

**Healthchecks.io** (free plan) expects a report after every scheduled run. It emails an alert when the dump fails, when the Google Drive copy fails, or when nothing has reported within 1 hour of the scheduled time, for example because the server is down. It emails again when the next scheduled run succeeds. While all is well it sends nothing.

- The failure email was tested, and the first successful run reported in, on 2026-12-26.
- Only scheduled runs report. After you fix a problem and run the script by hand, the check stays red until the next scheduled run.
- If the backup times change, change the schedule in Healthchecks.io too (time zone `America/Chicago`). Otherwise it raises false alarms or misses a run.

### The gallery photo copy

A second job on the API server copies the gallery’s photos from Cloudflare R2 to Google Drive every **Monday at 4:30 a.m. Central**:

```
30 4 * * 1 /bin/bash /var/www/scripts/gallery_backup.sh; rc=$?; curl -fsS -m 10 --retry 5 -o /dev/null "$(cat $HOME/.gallery-ping-url)/$rc"
```

| | |
|---|---|
| **What it copies** | Every photo’s original and display sizes, but not the bucket’s `trash/`. It then checks every file’s size and checksum against the gallery |
| **Where** | The Drive of the church’s Google Workspace systems account, folder **Gallery Photo Backup**. `current/` matches the gallery; `removed/` holds photos deleted or replaced since |
| **Deleted photos** | Kept in `removed/` for 30 days, then deleted for good by the next weekly run. A photo deleted from the gallery can therefore stay in the copy for about 5 to 6 weeks. If one must go sooner, delete it from the Drive folder by hand |
| **Encryption** | None: anyone who can open the folder can see the photos. Share it with no more than two church administrators |
| **Safety check** | It stops, leaves the copy alone and reports a failure if the gallery looks empty, or if more than 5 photos and more than 20% of them have disappeared. If they were deleted on purpose, run the script by hand with `--allow-removals` |
| **Access** | `rclone`, with a Cloudflare key that can only read the live bucket, and a Google sign-in that reaches only the files it created. Neither is shared with the application or the database backup |
| **Log** | `~/gallery-backup-logs/` for the server user that runs the job, kept 90 days. A good run ends with “copy checked” |

To check the copy at any time without changing it, run `/bin/bash /var/www/scripts/gallery_backup.sh --check` on the server. Without `--check`, it makes a fresh copy. The code repository keeps a reference copy, `scripts/server/gallery_backup.sh`: if you change one, change both.

It has its own check in Healthchecks.io, which also alerts when nothing has reported within 2 hours of the scheduled time. The failure email was tested on 2026-12-26.

If the Google sign-in stops working, reconnect on the server with `rclone config reconnect gallerydrive:`, signed in as the systems account.

### Checking that it ran

Sign in to the API server and run:

```
ls -lh /var/www/backup/
grep -E "ERROR|Off-server|completed" /var/www/backup/backup_$(date +%F).log
```

You should see a `.sql.gz` file for each run so far today, of roughly the same size as the days before, and the log showing “Off-server copy replaced in Google Drive” and “completed successfully”. In Drive, the file’s **Last modified** should be today. A file much smaller than usual, a missing run, an `ERROR:` line, or “completed WITH ERRORS” means something failed. The [failure alert](#/continuity/backup-and-recovery?h=the-failure-alert) should already have told you, but look now and then in case the alert itself has stopped working.

### Taking a backup by hand

Before a data correction or a risky deploy, sign in to the server as the user whose crontab holds the job, and run `/bin/bash /var/www/scripts/backup_script.sh`. It also replaces the Google Drive copy. Copy the new file somewhere safe as well if the change is significant: the server deletes it after 14 days, and the next run replaces the Drive copy.

:::danger What the database backup does not cover
- **Only about two weeks of history.** The server keeps about 14 days and Drive keeps one file (plus whatever earlier versions Drive holds, usually a few weeks). A mistake noticed later than that can’t be undone from these files.
- **Losing the passphrase makes the Drive copy useless.** Keep it with the church’s records, and check that two people know where.
- **Moving the application to a new database has not been tested.** The backup itself has been restored in full ([The restore rehearsal](#/continuity/backup-and-recovery?h=the-restore-rehearsal)), but not into a new Supabase project with the application running on it.
- **Gallery photos are not in it.** The dump holds the albums and photo details; the photo files are in Cloudflare R2 and in the weekly Drive copy ([The gallery photo copy](#/continuity/backup-and-recovery?h=the-gallery-photo-copy)). Recovering the gallery needs both.
- **Photos added since Monday’s copy** exist only in Cloudflare R2.
:::

## Recommended backup routine

:::steps
1. **Keep the 6-hourly job** running, act on its alerts, and look at it **weekly** (above).
2. **Monthly**, open the Drive copy on a trusted computer to prove it decrypts (below), then delete the downloaded file.
3. **Keep the passphrase** with the church’s records, and review at each annual meeting who can find it.
4. **Consider a paid Supabase plan** with daily backups and point-in-time recovery, as a second, independent backup.
5. **Once a year**, repeat the [restore rehearsal](#/continuity/backup-and-recovery?h=the-restore-rehearsal).
:::

## The restore rehearsal

A rehearsal proves that the backup can be opened and restored. It runs on a trusted computer, in a temporary database of its own, and never touches production. The script is `scripts/server/restore_rehearsal.sh` in the application repository. It needs PostgreSQL 17 or newer, `gpg` and Python 3.

:::steps
1. Run `scripts/server/restore_rehearsal.sh start` to start the clock.
2. Download `abune_aregawi_db_latest.sql.gz.gpg` from the **Database Backups** folder in Google Drive.
3. Find the passphrase in the church’s records, not on the server. Then run `scripts/server/restore_rehearsal.sh run <downloaded file>` and type it.
4. The script restores the backup, compares every table’s row count with the file, and ends with **PASSED** or **FAILED**. Check that the member count and latest payment look right. A few errors in “Supabase’s internal parts” are expected; errors in the church’s own tables are not.
5. Run `scripts/server/restore_rehearsal.sh cleanup`, then delete the downloaded file. **The restored data is real member data**: don’t leave it on the computer.
6. Record the date, result and time below.
:::

| Date | Result | Time |
|---|---|---|
| 2026-12-26 | **Passed.** The Google Drive copy was decrypted and restored: all 52 application tables, every row count matching, no errors in the church’s tables | Just over 1 minute, including the download |

The time covers getting the data back, not a whole recovery. A real one also needs approval, a new database, and the application pointed at it (below).

## Restoring the database

:::steps
1. **Stop and decide.** Restoring replaces data. **Who authorizes:** the treasurer and a member of church leadership must both agree before any restore of financial records, and the decision is minuted.
2. Take a dump of the **current** state first, even if it is damaged (run the backup script by hand), and copy it off the server.
3. Create a new empty Postgres database: a new Supabase project, or as the provider advises.
4. Pick the dump to restore: the newest one from **before** the problem began. If the server is gone, use the Google Drive copy: download it to a trusted computer and decrypt it with `gpg -d abune_aregawi_db_latest.sql.gz.gpg > abune_aregawi_db_latest.sql.gz` (it asks for the passphrase). If the latest copy is already damaged, look under **Manage versions** in Drive for an earlier one. Restore it with `psql` (the dump files are plain SQL, so `pg_restore` won’t read them). Use **`psql` 17.6 or newer**: the dumps begin with a `\restrict` line that older versions stop on. `gunzip -c abune_aregawi_db_YYYY-MM-DD_HHMMSS.sql.gz | psql "<new database url>"`. The dump covers the whole Supabase database, so messages about objects that already exist in Supabase’s own schemas (such as `auth` or `storage`) are expected in a new Supabase project. What matters is that the application’s tables restore without errors.
5. From `backend/`: `DATABASE_URL='<new url>' npx sequelize-cli db:migrate:status`. Every migration should be “up”.
6. Update the `DATABASE_URL` GitHub secret and **Run workflow → Deploy Backend**.
7. **Validate** (below).
8. Everything recorded **after** the backup date is missing. The treasurer re-enters it from receipts, Zelle Review (**Sync Now**), Square (**Sync from Square**) and the bank statement (re-upload; already-known lines are skipped).
:::

## Restoring gallery photos

:::confirm Not rehearsed yet
The copy has been checked against the gallery file by file, but putting photos back from it has not been tried.
:::

- **One photo deleted by mistake**: restore it in the gallery itself within 30 days. See [Managing the photo gallery](#/administration/photo-gallery).
- **Many photos, or the whole bucket, lost**: first **pause the weekly job**, by putting `#` in front of its crontab line, so it can’t act on the damaged gallery. Then create a temporary Cloudflare key that can write to the bucket (the backup’s own key can’t), add it to rclone under a new name, and copy `Gallery Photo Backup/current` into the bucket with `rclone copy`. Try it with `--dry-run` first. The folder already has the names the application expects (`originals/` and `variants/`), and the albums and captions come from the database. Afterwards, delete the temporary key and turn the weekly job back on.

## Accidental deletion of data

- **A member deleted**: deleting only deactivates. Edit the member and set **Active**.
- **A payment, expense or other record really deleted**: act within 14 days, before the job deletes the older dumps. Restore the dump from before the deletion into a scratch database, and have a developer copy the single record back. Don’t restore the whole database for one record.

## Recovering from an outage

| Outage | Steps |
|---|---|
| API down (`/api/ready` fails) | Check pm2 and the logs ([Logs](#/technical/logs-and-monitoring)); restart the instance in the OCI console; check Supabase |
| Database down | Supabase status page and dashboard; a free project may be **paused**. Resume it from the dashboard |
| Website down | Firebase status; run the frontend deploy workflow again |
| Server lost entirely | Rebuild (below) |

### Rebuilding the API server

:::steps
1. Create a new Ubuntu VM (OCI or any provider) with a public IP.
2. Install Node.js (the version the backend uses), `git`, `nginx`, `pm2` and a Let’s Encrypt client such as `certbot`.
3. Clone the repository to `/var/www/repo`.
4. Configure nginx: HTTPS for `api.abunearegawi.church`, forwarding to `http://127.0.0.1:10000`, with `client_max_body_size` large enough for CSV uploads.
5. Point the DNS `A` record for `api.abunearegawi.church` at the new IP, then obtain the certificate.
6. Update the GitHub secrets `OCI_HOST`, `OCI_USERNAME`, `OCI_SSH_KEY`, and run **Deploy Backend**. It writes `.env`, installs, migrates and starts pm2.
7. Update the **Stripe**, **Square** and **Twilio** webhook settings if the hostname changed.
8. Set up the **database and gallery backup jobs** again: the script, its private files and the crontab line ([The database dump](#/continuity/backup-and-recovery?h=the-database-dump)). The code repository has copies of both scripts in `scripts/server/`, with the database user and host left blank. The private files are not in it.
9. Validate.
:::

## Validating after any recovery

:::steps
1. `/api/ready` answers ready. Sign in as a treasurer.
2. **Overview**: totals look like the last known figures (compare with the Google Sheets ledger backup).
3. **Member Dues**: open three members you know; their history is right.
4. **Bank Integration**: Monthly Summary statuses are as before.
5. Make a $1 test donation online, check it appears, then refund it in Stripe and have it corrected.
6. Ask the treasurer to click **Sync Now** on Ledger Backup.
:::
