---
title: Managing the photo gallery
order: 9
audience: Admin, Secretary, Relationship Department, Church Leadership
summary: What members see, likes and comments, moderating comments, creating albums, adding photos, publishing, categories, featuring and the hero photo, the slideshow for the church screen, captions and order, deleting and restoring, and where the photos are kept.
updated: 2026-12-26
related: administration/other-modules, getting-started/roles-and-permissions, continuity/integrations
---

The **Photo Gallery** (`/gallery`) shows church members albums of church events, and lets them like and comment on the photos. **Admin**, **Secretary**, **Relationship Department** and **Church Leadership** manage it. For Church Leadership this is one of the exceptions to its view-only role, like announcements and events.

:::note Members only
The gallery is only for signed-in church members, and always will be. The server checks every request for photos, likes and comments, not just the screens. Accounts with only the **Guest** role are refused. A photo link stops working within eight hours, so a copied link cannot be passed around for long.

The old Google Drive gallery is retired. Old links to it (`/gallery/legacy`) open this gallery instead.
:::

## What members see

**The gallery's front page**, from the top:

:::screenshot images/gallery/landing.jpg | The gallery's front page: the hero photo, the heading in both languages and the woven band
:::

- **A hero photo** across the page, under the heading “Our Community, Our Faith, Our Memories”: the photo a manager chose with **Use as gallery hero**; otherwise the newest **featured** photo; otherwise the cover of the newest album. **From …** beneath it opens that photo in its album. The woven band runs under it.
- **Featured** albums, when at least two are featured: the first large beside two smaller ones; on a phone, a row to swipe through.
- **Filters**: a chip for each category that has albums, a **Year** list when albums span more than one year, and **Search albums**. **Clear filters** appears when nothing matches.
- **The albums**, under a heading for each year, newest first: cover, category, title in both languages, date and number of photos.
- **Recent photographs**: the newest photos; each opens in its album.

Sections with nothing to show are left out, so the page reads well with one album or many.

:::screenshot images/gallery/landing-albums.jpg | Featured albums, then the category chips, Year and Search albums above the albums
:::

:::screenshot images/mobile/gallery.jpg | The front page on a phone
:::

**An album** opens with its cover across the page, then its category and number of photos, the title (with the other language beneath when both exist), the date and the description. The photos follow in rows that fill the page, each whole and at its own shape; a **featured** photo gets a row of its own with its caption. More photos load as the reader scrolls, or with **Load more photos**.

:::screenshot images/gallery/album.jpg | An album: its cover, then category and count, the title in both languages, the date and the description
:::

:::screenshot images/gallery/album-photos.jpg | A featured photo in a row of its own with its caption, then the other photos in rows that fill the page
:::

**The viewer**: tapping a photo opens it full screen with its caption and the album's name and date.

:::screenshot images/gallery/viewer.jpg | The viewer on a computer: counter, zoom out and in, full screen and close at the top; arrows at the sides; the caption, album, likes and comments in the panel on the right
:::

- Move with the side arrows, the arrow keys or a swipe; close with **Close**, Escape, the browser's Back button or (on a phone) a swipe down.
- Zoom with a double click or double tap, the **+** and **−** keys, the zoom buttons or a pinch, then drag to look around.
- **Full screen** where the browser allows it. On a computer the controls fade while the mouse rests.
- The address shows the open photo, so a copied link opens straight to it (for signed-in members).

## Likes and comments

Members can like a photo and comment on it from the viewer, on an album's photos.

- **On a computer**, the likes and comments sit in a panel beside the photo, with the caption and the album at the top.
- **On a phone or tablet**, a heart and a **comments** button sit under the photo. The button opens the comments in a sheet over the photo; close it with **Close comments** (or Escape on a keyboard).

:::screenshot images/mobile/gallery-comments.jpg | On a phone: the comments sheet, as a moderator sees it. Remove under other members' comments; Edit and Delete under your own, marked “(You)”
:::
- **Like** with the heart; tap again to take the like back. Each member can like a photo once. The count (**2 likes**) opens a list of who liked it.
- **Comments** show oldest first, 20 at a time; **Show more comments** loads the next ones. Each shows the member's name, their initials (the app has no profile pictures) and when it was written, with **edited** if it was changed.
- **Write a comment…**, then **Post**. Comments are plain text, up to 1,000 characters; the box says how many are left near the end. **Ctrl+Enter** (or **⌘+Enter**) also posts.
- **Edit** and **Delete** appear on your own comments. **Delete** asks “Delete this comment?” first.
- In an album, a photo with likes or comments shows a small badge with the counts. On a phone it is always shown; on a computer it appears when the pointer rests on the photo.
- Members who comment or like very often in a short time are asked to wait a few minutes.

The slideshow and the front page's **Recent photographs** show photos only, never comments, so nothing from the comments appears on the church screen.

Titles, descriptions and captions show in Tigrigna when the reader has chosen Tigrigna and a Tigrigna text exists; otherwise in English.
- Members see only **published photos in published albums**. Drafts, unpublished photos and deleted photos are never shown to them.

## Moderating comments

**Admin**, **Secretary**, **Relationship Department** and **Church Leadership** (the same roles that manage the gallery) can remove **any** member's comment:

:::steps
1. Open the photo in its album.
2. Under the comment, click **Remove**.
3. Confirm with **Remove** after “Remove this member’s comment?”.
:::

Moderators can remove other members' comments but cannot edit them. A removed comment disappears for everyone; the app keeps a record of who removed it, and the removal appears in the [activity logs](#/administration/activity-logs) as `GALLERY_COMMENT_MODERATE`.

## Opening the manager

:::steps
1. Open **Photo Gallery**.
2. Click **Manage gallery** (top right). Only the four roles above see it.
3. The list shows every album, drafts included, with **Draft** or **Published** and how many of its photos are published. Click **Manage** next to an album.
:::

While viewing an album, the same roles also see **Manage this album**, which goes straight to it.

:::screenshot images/gallery/manage-albums.png | Manage gallery: every album with its category, date, how many photos are published, and Featured and Published badges
:::

## Creating an album

:::steps
1. In **Manage gallery**, click **New album**.
2. Enter the **Album title** (required), and if you like the **Album title (Tigrigna)**, the **Event date**, the **Category** and a **Description** in either language.
3. Click **Create album**. The album opens, as a **Draft**.
:::

## Adding photos

Drag photos onto the dashed **Add photos** area, or click **Choose photos**. Several photos can go at once; two upload at a time, each with its own progress bar, and you can **Cancel** any that has not finished.

- **JPEG, PNG or WebP, up to 20 MB each.** A file that is larger or of another kind is refused before it is sent, with the reason beside it.
- **iPhone HEIC photos are not accepted yet.** On a Mac, convert them to JPEG first: open them in **Preview**, select all the thumbnails, choose **File → Export Selected Images…**, and under **Options** choose **JPEG**. Do **not** choose PNG: a photo becomes ten times larger and goes over the limit. Uploading from an iPhone or iPad through Safari usually converts them for you.
- **The same photo twice** in one album is refused as **Already in this album**.
- If an upload fails for another reason (for example the connection dropped), click **Retry**.

The app keeps the original photo privately and makes four smaller copies for viewing, plus a tiny blurred preview shown while a photo loads. Photos taken sideways on a phone are turned upright, and location and camera details are removed from the copies members see.

:::screenshot images/gallery/album-manager.jpg | An album in the manager: the visibility banner, the details (with Category and Feature on the gallery home page), the upload area, and each photo's controls
:::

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

## Categories and featuring

- **Category**: in the album's details (or when creating it), choose one of the church's ten: Divine Liturgy & Worship, Timket, Meskel, Easter & Christmas, Baptisms & Weddings, Church Celebrations, Community Fellowship, Youth & Children, Outreach & Volunteering, Church Milestones. Members can then filter by it. Click **Save details**.
- **Feature on the gallery home page** (in the album's details, then **Save details**): the album appears in **Featured**, larger, at the top of the gallery.
- **Feature** on a photo (or tick several and **Feature selected**): the photo gets a row of its own in its album. **Unfeature** undoes it. A featured photo still has to be published, in a published album, for members to see it.
- **Use as gallery hero** on a photo makes it the large photo at the top of the gallery, and marks it **Gallery hero**; there is one for the whole gallery. **Stop using as hero** goes back to the automatic choice (the newest featured photo). The chosen photo has to be published, in a published album; while it is not, the automatic choice shows.

The hero is the most-seen photo in the gallery: choose one with room above people's heads, since a wide screen shows a shorter strip of it.

## Slideshow on the church screen

Any signed-in member can play the gallery as a full-screen slideshow: **Play slideshow** on the gallery's front page, or **Play this album** on an album.

:::steps
1. Choose **All albums** or tick the albums to show.
2. Choose **Seconds per photo**, the **Order** (**In album order** or **Shuffle**), what happens **At the end** (**Play once** or **Loop**, which starts again without stopping), and whether to **Show captions**.
3. Click **Start slideshow**. The screen goes full screen and is kept from going to sleep.
:::

While it plays: **Space** pauses, **←** and **→** move, **Esc** leaves. **Play once** ends with “The slideshow has finished.” and **Play again**. The choices are remembered on that computer for next time. Only published photos in published albums are shown.

:::admin Signing in on the church screen
Use a **separate account with only the Member role** for the church screen, and tick **Keep me signed in on this computer** when signing in. Staff accounts are signed out after two hours without activity, which would stop a long loop, and a staff account should not be left signed in on a public screen. A looping slideshow fetches fresh photo links every three hours, so it can run for days.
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
| **Where photos are kept** | Cloudflare R2 buckets, private: `abune-aregawi-photos-prod` for the live site, `abune-aregawi-photos-dev` for development. Albums and photo details are in the database (`gallery_albums`, `gallery_photos`); likes and comments too (`gallery_photo_likes`, `gallery_photo_comments`), never in R2 |
| **Who may see it** | Every gallery request needs a signed-in, active member who is not only a **Guest**, checked on the server (`backend/src/config/galleryAccess.js`); a later rule could require members the Relationship department has welcomed. Photos are only reached through links the server signs after that check. Each link lasts **eight hours** and the same link is handed out for four, and browsers are told to keep photos privately. The buckets must have **no public r2.dev address and no custom domain**: check both under each bucket's **Settings** in Cloudflare |
| **Comment limits** | 1,000 characters. Per member: 20 comments or edits every 10 minutes and 120 likes a minute (`GALLERY_COMMENT_RATE_LIMIT_MAX`, `GALLERY_LIKE_RATE_LIMIT_MAX` to change them) |
| **Sizes** | Each photo: the original (private), 300, 800, 1600 and 2400 px WebP copies, a 16 px preview and its main colour. Photos uploaded before the redesign get the 2400 px copy and the preview from `backend/scripts/backfill-gallery-images.js` (dry run first, then `--apply`; safe to run again) |
| **Settings** | `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET` (see [Configuration and secrets](#/technical/configuration-and-secrets)) |
| **Deleted photos** | Moved to `trash/` in the bucket; a lifecycle rule on each bucket deletes `trash/` after 30 days |
| **Backup** | The live bucket’s photos are copied to the church’s Google Drive every Monday. A deleted photo can stay in that copy for about 5 to 6 weeks: [The gallery photo copy](#/continuity/backup-and-recovery?h=the-gallery-photo-copy) |
| **Upload size** | The app allows 20 MB per photo. nginx in front of the API must allow at least that: `client_max_body_size 21m;` |
| **Cost** | Within Cloudflare’s free allowance at the church’s size (10 GB stored, 1 million writes and 10 million reads a month). A usage alert is set in Cloudflare → Notifications |

### Moving the photos from Google Drive

The move is done and the Drive gallery is retired. The script stays for the record, and for a folder found later. `backend/scripts/migrate-drive-gallery.js` copies the Drive gallery folder into the new gallery: photos in the folder go to one album (“Parish photos (archive)” unless `--album-title` says otherwise), and each subfolder becomes an album of its name. Albums are created as **drafts** for review; the photos are published, as they were on Drive. Drive itself is only read.

:::steps
1. Run it **without** `--apply` first. Nothing is copied; it reports what would be.
2. Run it with `--apply`. Each photo goes through the normal upload checks. Running it again skips photos already copied.
3. Read the summary: it should say “Every Drive photo is accounted for”. The CSV report (written to the computer’s temporary folder, because file names can name people) lists each Drive file as copied, already copied, duplicate or failed with the reason.
4. Review the new albums in **Manage gallery**, then publish them.
:::

The run against the live database is done by the technical administrator, with the live database and bucket settings, never from a copy of the live data.
