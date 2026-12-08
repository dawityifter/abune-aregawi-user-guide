---
title: Zelle payments
order: 5
audience: Treasurer, Bookkeeper, Admin
summary: How Zelle emails enter Zelle Review, matching each to a member, creating the payment, payments sent on someone else’s behalf, and how the bank statement confirms them without duplicates.
updated: 2026-12-08
related: reconciliation/reviewing-bank-transactions, reconciliation/finding-duplicates, help/incident-history, pledges/payments-and-pledges
---

Members send Zelle gifts to the church’s Zelle email address, which is shown on the Give page. Each time, Chase sends a **notification email** (“… sent you money”) to that mailbox, and later the payment appears on the **bank statement**. The application uses both: the **email** to record the gift quickly, and the **bank line** to confirm it.

:::admin
**Zelle Review** is for **Treasurer**, **Bookkeeper** and **Admin**. Only the Treasurer and Admin can open a *new* pledge while recording. **Church Leadership**, **Auditor**, **AR Team** and **AP Team** can see the list but cannot sync, match, create or ignore anything.
:::

## How Zelle emails arrive

- The application reads the church’s Gmail inbox automatically: **every 5 minutes on Sundays from 9:00 AM to 12:30 PM (Central)**, and **every hour** at other times.
- Each Zelle email becomes a row in **Zelle Review**, with amount, date, the sender’s name (the **payer**), the memo, and a **suggested member**.
- **Nothing is recorded as money at this stage.** A row becomes a payment only when a treasurer creates it, or when the bank line is approved on the Bank Integration tab.
- **Sync Now** fetches new emails immediately.
- The **Memo** column shows only what the sender typed, without the sender’s name and the bank’s notice text that follow it in the email. It shows **-** when the sender left no memo. Hover over it to see the full email text.
- The automatic sync looks back **30 days**. A technical administrator can load older Zelle emails once (see [Loading older Zelle emails](#loading-older-zelle-emails)).
- An email whose payment was already approved from the bank line is filed as **Posted by bank** when it arrives, so it never appears as new work.

:::screenshot images/zelle/zelle-review.png | Zelle Review: each Zelle email with its payer, memo and matched member
1 @ 46,47 Filter, status, Refresh and Sync Now
2 @ 27,62 Payer name from the email
3 @ 44,64 Member: a known sender is filled in
4 @ 68,57 Or search for a different member
5 @ 51,69 Payment type, receipt and Record gift (or Match only)
6 @ 51,80 Payer name (required) when the email had none
:::

## Statuses

| Status | Meaning | What to do |
|---|---|---|
| **NEEDS_REVIEW** | New email; no member confirmed | Match it |
| **MATCHED** | A member is chosen, but no payment exists yet | Create the transaction, or let the bank line do it |
| **CREATED** | A treasurer created the payment from this email. Shown as **Created · awaiting bank**, then **Bank-confirmed** once the bank line links | Nothing, unless it stays “awaiting bank” for more than 10 days |
| **BANK_POSTED** | The bank line was recorded first, and the email was linked to it (**Posted by bank**) | Nothing |
| **AUTO_CREATED** | Created automatically by an older version of the system | Nothing |
| **IGNORED** | Marked as not a gift (set by the system or a technical administrator; there is no button for it) | — |
| **ERROR** | The email couldn’t be read | Tell the technical administrator |

## Reviewing a Zelle payment

:::steps
1. **Treasurer → Zelle Review**. Use the status filter **NEEDS_REVIEW** to see what’s new.
2. Read the **Payer** and **Memo**. The memo often names the member or purpose, for example “dues for my mother” or “building fund”.
3. Check the **Member** column:
   - **Known sender**: a treasurer credited this sender to this member before, so the member is already filled in.
   - **Similar name**: the sender’s name looks like a member’s. Click **Use** if it is the right person.
   - Nobody, or the wrong person: search with *Search member by name or phone…* and select the right person. Your choice replaces any suggestion.
4. If the payer name is empty, type it in **Payer name (required)**, **exactly as it appears on the bank statement**. Bank matching depends on it.
5. Answer **Who is the sender?** if asked. See [Paid on behalf of someone else](#paid-on-behalf-of-someone-else) below.
6. Check the **Payment type**. It starts from the memo: “member fee”, “monthly payment”, or a month or year with a payment word such as “December payment” or “2026 payment”, gives **Membership Due** (with the **For year** when the memo names a year), “asrat” gives **Tithe**, “fundraising”, “church construction” or “new church” gives **Pledge Drive**, “5K run”, “t-shirt” or “netela” gives **Religious Item Sales**, and Tigray relief gives the **Tigray Hunger Fundraiser**. Anything else starts as **Donation**. Change it whenever the memo says otherwise.
7. Optionally enter **Receipt # (optional)**.
8. Click **Record gift**. You’ll see “Transaction created.” The row becomes **Created · awaiting bank**.
:::

:::tip A suggestion is never recorded by itself
Nothing is recorded until you click **Record gift**, even for a known sender. Read the memo first: a payment made for someone else (“dues for my mother”) comes from a known sender but belongs to another member.
:::

:::tip Match only
Under **Record gift**, **Match only** ties this payment to the member without recording the gift, so the bank line records it later. Unless you chose *this payment only* under **Who is the sender?**, the sender is also remembered for that member. You rarely need it: when the Chase CSV is uploaded, the bank line arrives with the member suggested, approving it records the payment, and the email shows **Posted by bank**. Either way, the payment is recorded once.
:::

### Pledge Drive payments

If the type is **Pledge Drive**, the screen shows the member’s open pledge and credits it, or, for the Treasurer and Admin, offers **Also record this as a pledge**. Others see a note that the Treasurer opens new pledges. See [How payments credit pledges](#/pledges/payments-and-pledges).

## “This payment may already be recorded”

When you click **Record gift**, the application first checks for the same money recorded another way. If it finds something, it shows **This payment may already be recorded** with the candidates and where each came from: **Bank reconciliation**, **Zelle email** or **Entered manually**.

| You see | Do this |
|---|---|
| A candidate that is clearly this payment (same member, same amount, within a few days) | Click **Attach to this entry**. The email is linked; nothing new is created. |
| The candidates are a *different* gift, for example the member really gave twice | Click **It’s a separate payment — create anyway** and confirm |
| “Bank reconciliation had already recorded this payment; the email is now linked to it.” | Nothing; it was handled for you |

:::danger When in doubt, don’t create
Creating “anyway” when it was the same gift records the money twice. Check the member’s Dues page and the bank statement first.
:::

## Paid on behalf of someone else

Often the sender is not the member, for example a son paying his mother’s dues, or a friend paying someone’s pledge. The application separates two questions:

1. **Whose gift is it?** Credit it to the member you choose.
2. **Should the application remember that this sender’s future Zelle payments belong to that member?**

When the payer and the member differ, **Who is the sender?** asks:

| Choice | Effect |
|---|---|
| **This payment only — {payer} paid on behalf of {member}** | This gift is credited to the member. The sender is **not** remembered, so their future payments are suggested as before. |
| **Remember — future payments from {payer} are {member}’s** | From now on, payments from this sender are suggested for this member |

Choose **Remember** only when this account *always* pays for this member, for example a shared household account. If the sender is already remembered as someone else, the screen says so and pre-selects “This payment only”.

:::example Why this matters (what happened before)
In September 2026, a member paid another member’s pledge once, by Zelle. The old system silently “learned” that all of the sender’s future payments belonged to the other person, and their own later gifts were suggested for the wrong member. The **Who is the sender?** question was added so that one-off gifts on someone’s behalf never change future matching.
:::

## How the bank statement confirms a Zelle payment

When the Chase CSV is uploaded:

- If a Zelle payment was **created from its email** and the application is certain the bank line is the same payment, it **links** them automatically. The email shows **Bank-confirmed**. Certain means same amount, same payer name, and the bank posted it between 1 day before and 5 days after the email, with no other possible match either way.
- If it’s **plausible but not certain**, for example a different name spelling or two same-amount gifts that week, the bank line stays **pending** and shows **Possible Existing Entry** with **Link to this entry**. Plain **Approve** is refused, so it can’t be recorded twice.
- If **nobody created it** from the email, the bank line is pending with the member suggested. **Approve** creates the payment and links the email.

The date given by the donor (the email date) is kept as the payment date, which matters for year-end statements.

## Problems and fixes

| Problem | Likely cause | What to do |
|---|---|---|
| A Zelle gift isn’t in Zelle Review | The email hasn’t been read yet, went to another mailbox, or Chase changed its email layout | Click **Sync Now**. If still missing, check the church Gmail for the notification. If the email exists but never appears, escalate. |
| Payer name is blank on many rows | Chase changed its email template | Type names by hand meanwhile, and tell the technical administrator, because it affects bank matching |
| A row stays **Created · awaiting bank** for more than 10 days | Bank CSV not uploaded, names differ, or the Zelle was reversed | Upload a newer CSV; open the pending bank line and use **Link to this entry**; if no bank line ever appears, check with the donor |
| The same Zelle gift is recorded twice | Created from the email **and** approved separately from the bank | See [Finding duplicates](#/reconciliation/finding-duplicates). Don’t delete anything yourself |
| Wrong member | Wrong suggestion accepted | See [Correcting a payment](#/donations/correcting-a-payment) |
| An email isn’t a gift (e.g. a refund paid to the church) | — | Don’t create a transaction from it. Zelle Review has **no Ignore button** (the server supports one, but the screen doesn’t offer it), so the row simply stays unmatched. Handle the money on the bank side. |

:::note Mixed language
Most of the Zelle Review screen is in English even when the app is set to Tigrigna. This is a known gap.
:::

## Loading older Zelle emails

:::admin
For the **technical administrator**. The automatic sync reads only the last 30 days of the mailbox, so Zelle payments from before it started have no email, and no memo, in Zelle Review. To load them, run from `backend/` with the production settings:

1. `node scripts/backfill-zelle-emails.js --from YYYY-MM-DD --to YYYY-MM-DD`: counts the emails month by month and changes nothing. `--to` is the first day *not* included.
2. The same command with `--apply` loads them.

Nothing is recorded as money. Emails already in Zelle Review are left as they are. An email whose payment was already approved from the bank line is filed as **Posted by bank**. The rest appear as **NEEDS_REVIEW**, with their memo, for the treasurer to work through as usual. Running it twice is harmless.
:::

