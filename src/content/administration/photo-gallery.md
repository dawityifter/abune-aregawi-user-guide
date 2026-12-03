---
title: Managing the photo gallery
order: 9
audience: Admin, Secretary, Relationship Department, Church Leadership
summary: Creating albums, adding photos, publishing them for members, captions and order, deleting and restoring, and where the photos are kept.
updated: 2026-12-02
related: administration/other-modules, getting-started/roles-and-permissions, continuity/integrations
---

The **Photo Gallery** (`/gallery`) shows signed-in members albums of church events. **Admin**, **Secretary**, **Relationship Department** and **Church Leadership** manage it. For Church Leadership this is one of the exceptions to its view-only role, like announcements and events.

:::note Two galleries during the move from Google Drive
Until the technical administrator switches the new gallery on (`GALLERY_V2_ENABLED`, see [For the technical administrator](#/administration/photo-gallery?h=for-the-technical-administrator) below), **Photo Gallery** still shows the old Google Drive gallery. After the switch, the Drive gallery stays at `/gallery/legacy` until the move is approved and it is retired.
:::

## What members see

- **Photo Gallery** lists the **published** albums, newest event first, each with a cover photo, the event date and the number of photos.
- Opening an album shows its photos in a grid. Tapping a photo opens it full screen; move with the arrows, the arrow keys or a swipe, and close with **Close** or Escape.
- Titles, descriptions and captions show in Tigrigna when the reader has chosen Tigrigna and a Tigrigna text exists; otherwise in English.
- Members see only **published photos in published albums**. Drafts, unpublished photos and deleted photos are never shown to them.

## Opening the manager

:::steps
1. Open **Photo Gallery**.
2. Click **Manage gallery** (top right). Only the four roles above see it.
3. The list shows every album, drafts included, with **Draft** or **Published** and how many of its photos are published. Click **Manage** next to an album.
:::

While viewing an album, the same roles also see **Manage this album**, which goes straight to it.

## Creating an album

:::steps
1. In **Manage gallery**, click **New album**.
2. Enter the **Album title** (required), and if you like the **Album title (Tigrigna)**, the **Event date** and a **Description** in either language.
3. Click **Create album**. The album opens, as a **Draft**.
:::

## Adding photos

Drag photos onto the dashed **Add photos** area, or click **Choose photos**. Several photos can go at once; two upload at a time, each with its own progress bar, and you can **Cancel** any that has not finished.

- **JPEG, PNG or WebP, up to 20 MB each.** A file that is larger or of another kind is refused before it is sent, with the reason beside it.
- **iPhone HEIC photos are not accepted yet.** On a Mac, convert them to JPEG first: open them in **Preview**, select all the thumbnails, choose **File → Export Selected Images…**, and under **Options** choose **JPEG**. Do **not** choose PNG: a photo becomes ten times larger and goes over the limit. Uploading from an iPhone or iPad through Safari usually converts them for you.
- **The same photo twice** in one album is refused as **Already in this album**.
- If an upload fails for another reason (for example the connection dropped), click **Retry**.

The app keeps the original photo privately and makes three smaller copies for viewing. Photos taken sideways on a phone are turned upright, and location and camera details are removed from the copies members see.

## Publishing: the album and its photos

Publishing has **two levels**, and members see a photo only when **both** are published.

| | Starts as | How to publish |
|---|---|---|
| **The album** | **Draft** | The banner at the top of the album: **Publish album**. While it is a draft the banner reads “Members can't see this album yet. It's a draft.” |
| **Each photo** | **Not published** | **Publish** on the photo, or tick several (or **Select all**) and click **Publish selected** |

New photos always start **Not published**, so you can check them first. After an upload finishes, a reminder says so.

:::tip If members see “No albums yet”
The album is still a draft. Open it and click **Publish album**. A manager in this situation sees “No published albums yet. Albums stay hidden from members until you publish them in Manage gallery.”
:::

## Captions, cover and order

- **Caption** and **Caption (Tigrigna)**: after you change either, **Save** and **Cancel** appear on that photo. **Save** (or Enter) saves both and shows **Saved**; **Cancel** puts back the saved text. Captions are not saved until you click **Save**.
- **Use as cover** picks the photo shown on the album’s card. Without one, the first published photo is used.
- **Move earlier** and **Move later** (the arrows on each photo) change the order; on a computer you can also drag one photo onto another.
- **Save details** saves the album’s title, date and description.
- **Download original** downloads the full-size original, for keeping or printing.

Changes to a published album reach members straight away; there is no need to publish again.

## Hiding, deleting and restoring

- **Unpublish** on a photo hides it from members but keeps it in the album.
- **Unpublish album** (in the green banner of a published album) hides the whole album again.
- **Delete** on a photo, or **Delete selected**, asks first. A deleted photo can be brought back with **Undo** straight after, and the files are kept for **30 days**; after that they are removed for good.
- **Delete album** removes the album and all its photos, after a confirmation. To bring a deleted album back within the 30 days, ask the technical administrator.
- **Move to album** (with photos selected) moves them into another album.

Every change is recorded in the [activity logs](#/administration/activity-logs) with who made it.

## For the technical administrator

| | |
|---|---|
| **Where photos are kept** | Cloudflare R2 buckets, private: `abune-aregawi-photos-prod` for the live site, `abune-aregawi-photos-dev` for development. Albums and photo details are in the database (`gallery_albums`, `gallery_photos`). Members only ever get links that expire, signed by the server |
| **Settings** | `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `GALLERY_V2_ENABLED` (see [Configuration and secrets](#/technical/configuration-and-secrets)) |
| **Deleted photos** | Moved to `trash/` in the bucket; a lifecycle rule on each bucket deletes `trash/` after 30 days |
| **Upload size** | The app allows 20 MB per photo. nginx in front of the API must allow at least that: `client_max_body_size 21m;` |
| **Cost** | Within Cloudflare’s free allowance at the church’s size (10 GB stored, 1 million writes and 10 million reads a month). A usage alert is set in Cloudflare → Notifications |

### Moving the photos from Google Drive

`backend/scripts/migrate-drive-gallery.js` copies the Drive gallery folder into the new gallery: photos in the folder go to one album (“Parish photos (archive)” unless `--album-title` says otherwise), and each subfolder becomes an album of its name. Albums are created as **drafts** for review; the photos are published, as they were on Drive. Drive itself is only read.

:::steps
1. Run it **without** `--apply` first. Nothing is copied; it reports what would be.
2. Run it with `--apply`. Each photo goes through the normal upload checks. Running it again skips photos already copied.
3. Read the summary: it should say “Every Drive photo is accounted for”. The CSV report (written to the computer’s temporary folder, because file names can name people) lists each Drive file as copied, already copied, duplicate or failed with the reason.
4. Review the new albums in **Manage gallery**, then publish them.
5. Switch the new gallery on by setting `GALLERY_V2_ENABLED` to `true` and redeploying the backend.
:::

The run against the live database is done by the technical administrator, with the live database and bucket settings, never from a copy of the live data.
