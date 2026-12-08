---
title: Assigning roles (Role Management)
order: 1
audience: Admin
summary: Giving and removing roles, combining roles, and handling a staff member’s arrival and departure.
updated: 2026-12-05
related: getting-started/roles-and-permissions, continuity/account-recovery, administration/activity-logs
---

**Admin Panel → Role Management** (“Manage member roles and permissions”). Only **Admin** sees this tab.

## Giving someone a role

:::steps
1. The person must be **registered** and able to sign in. See [Signing in](#/getting-started/signing-in).
2. **Admin Panel → Role Management**. Use **Search**, or filter by **Role**, to find them.
3. Click **Change Role** on their row.
4. In **Updating role for {name}**, tick every role they should have under **New Role**. A person can hold several, for example *Treasurer* and *Secretary*. Each role’s description is shown beside it.
5. Click **Update Role**. You can’t remove every role; at least one must stay, normally **Member**.
6. Ask the person to **sign out and sign in again**, then check they can see their new screens.
:::

:::screenshot images/administration/role-management.png | Role Management: how many people hold each role, and the Update Role list
1 @ 46,38 Number of people holding each role
2 @ 22,90 Search for the person, then Change Role
:::

## Marking the Board members

The yearly budget is approved by a simple majority of the **Board members**, not of everyone who holds Church Leadership. You mark them:

:::steps
1. **Admin Panel → Role Management**. Above the list it says **Board members marked: {count} (the bylaws say 9)**.
2. In the **Board member** column, tick the box on each Board member's row. Untick it when someone leaves the Board.
3. Check the count matches the Board.
:::

A Board member votes **Approve** or **Reject** on the budget whatever other roles they hold. Only active members who are ticked count toward the majority. If nobody is ticked, the budget screen says **No Board members are marked** and a vote cannot pass. See [Yearly Budget](#/reports/yearly-budget).

## Roles that act on the budget

| Role | On the yearly budget |
|---|---|
| **Budget Committee** | Prepares the budget: starts the draft, edits the grid, submits it to the Board, starts amendments. Give it to the Chief Accountant first. A draft cannot be started until someone holds it |
| **Secretary**, **Treasurer**, **Admin** | Record the General Assembly's decision after the annual meeting |
| Church Leadership, Bookkeeper, AR Team, AP Team, Auditor | Read the budget and print it |

## When someone joins or leaves a role

| Event | Do this |
|---|---|
| New treasurer | Give **Treasurer** (keep **Member**). Walk them through [A new treasurer’s first week](#/getting-started/treasurer-first-week). |
| Treasurer steps down | On their last day, untick **Treasurer**. Check the new treasurer has it first. |
| Volunteer helps with Sunday entry only | **AR Team** |
| Chief Accountant or helper starts preparing the yearly budget | **Budget Committee** |
| Auditor reviewing the year | **Auditor/Reviewer** for the review period, then remove it |
| Admin leaves | Make sure at least **two other** Admins exist before removing theirs |

## Annual role review

Once a year, filter **Role Management** by each role other than *Member* and confirm every person still needs it. Record the review in the church minutes.

:::danger Never leave the church with one Admin
Only an Admin can change roles. If the only Admin is unavailable, nobody can give the next treasurer access without a developer changing the database directly. Keep **two** Admins at all times. See [Account recovery](#/continuity/account-recovery).
:::

:::note Role changes are logged
Every role change is written to the **Activity Logs**. The server accepts role changes only from an Admin.
:::
