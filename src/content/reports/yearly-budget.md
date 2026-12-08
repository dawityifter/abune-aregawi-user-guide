---
title: Yearly Budget
order: 6
audience: Budget Committee, Board members, Treasurer, Secretary, Admin
summary: The whole budget lifecycle — preparing, submitting, withdrawing, Board vote, General Assembly record and correction, amendments, discarding a draft, the history of every step — and reading the plan against what was actually spent.
updated: 2026-12-07
status: needs-confirmation
related: reports/yearly-budget-problems, reports/board-summary, reports/expense-report, getting-started/roles-and-permissions, administration/roles-and-permissions
---

**Treasurer → Reports → Budget** (the page is called “Yearly budget”).

The church plans its money before it spends it. One **general** budget covers the whole church for the year. The bylaws ask for it: the Board prepares an annual budget in writing (8.9.3.3), the Chief Accountant prepares it with the Chairperson (8.21.4.12), and the General Assembly approves it at the annual meeting (6.2.4, 6.5.4). The fiscal year is January to December.

This is the church’s first budget in the application, and the first round is expected to be bumpy. Every step can be undone or corrected, and every step is written to the version’s **History**, so the second year can learn from the first. When something goes wrong, see [When the budget process goes wrong](#/reports/yearly-budget-problems).

## The lifecycle at a glance

:::screenshot images/reports/budget-lifecycle.svg | A budget version from Draft to approval, with the ways back: Reject or Withdraw return it to Draft, Discard sets a draft aside, and an amendment replaces a version in force
:::

1. The **Budget Committee** starts a **Draft** and fills in the grid.
2. They **Submit to the Board**. Editing locks and the Board votes.
3. If they spot a mistake, they **Withdraw** it back to Draft. If a Board member **Rejects** it, it comes back to Draft with the reason. Either way: fix it and submit again.
4. When a majority approves, it is **Approved by the Board** and in force.
5. After the annual meeting, the Secretary, Treasurer or Admin records the **General Assembly decision**, and can **correct** it if it was entered wrong.
6. To change a budget in force, start an **amendment**. A draft nobody needs is **Discarded**, not deleted.

:::confirm
This is the first release of the budget. Budgets for each department (bylaw 8.15) come later. The over-budget warnings when you record an expense, and a budget column on the [Board Summary](#/reports/board-summary), are also planned for a later release. Today the budget screen is the only place the plan is compared with actual spending.
:::

## Who does what

| Step | Who | How |
|---|---|---|
| Prepare the budget | **Budget Committee** role: the Chief Accountant and the people who help | Start a draft, fill in the grid, **Submit to the Board**; **Withdraw** it from the vote or **Discard** a draft when needed |
| Approve it | **Board members** | Each Board member votes **Approve** or **Reject**. A simple majority approves it |
| Record the General Assembly’s decision | **Secretary**, **Treasurer** or **Admin** | After the annual meeting, **Record the decision**; **Correct this record** if it was entered wrong |
| Read it, and print it | Budget Committee, Church Leadership, Secretary, Treasurer, Admin, Bookkeeper, AR Team, AP Team, Auditor, and any Board member | Everyone who can read the budget sees **Yearly budget** under **Church administration** on the Dashboard (on a phone, in the **More** menu). Roles that can open Reports can also use **Treasurer → Reports → Budget**. The text sent when a vote opens links to the same page (`/budget`) |

Only a person with the **Budget Committee** role can start or change a draft. An Admin who does not also hold that role can read but not draft. See [Roles](#/getting-started/roles-and-permissions).

**Board members** are the people an Admin has ticked **Board member** in **Admin Panel → Role Management**. A Board member votes whatever other roles they hold, including Budget Committee. Church Leadership alone does not make someone a voter, because many more people hold that role than sit on the Board. Role Management shows **Board members marked: {count} (the bylaws say 9)**, so a missing tick is noticed.

## Before the first budget

Two things must be set up by an **Admin** in **Admin Panel → Role Management** before anyone can prepare or approve a budget:

:::steps
1. Tick **Board member** for each of the nine Board members. Check the line **Board members marked: {count} (the bylaws say 9)**.
2. Give the Chief Accountant (and anyone helping) the **Budget Committee** role with **Change Role**.
:::

:::screenshot images/administration/role-management-board.png | Role Management: the Board member tick-boxes and the count line
:::

## Choosing the year

Use **Year** at the top. From October the page opens on next year, the one being prepared. Each year’s budget is kept as **versions** (**Version 1**, **Version 2**, and so on) with a status:

| Status | Meaning |
|---|---|
| **Draft** | Being prepared. Only the Budget Committee can edit it |
| **Board vote open** | Submitted. Board members are voting. Editing is locked |
| **Approved by the Board** | In force. This is the budget the church works to |
| **Approved by the General Assembly** | In force, and the Assembly has approved it too |
| **Replaced by an amendment** | An older version, kept for the record |
| **Discarded** | A draft the Budget Committee set aside. Kept and read-only; it does not block a new draft |

A version the General Assembly turned down shows **Not approved by the General Assembly** beside its status. It stays in force as approved by the Board until an amendment replaces it.

## Starting a draft

Only the Budget Committee sees this part, when the year has no draft or vote in progress. Everyone else, Admins included, sees “There is no {year} budget yet” with a note that the Budget Committee prepares it. If nobody has started it, an Admin gives the Chief Accountant the **Budget Committee** role in **Admin Panel → Role Management**.

:::steps
1. Choose the **Year**.
2. Under **Start from**, choose one of: **Last year’s actual income and spending**, **Last year’s approved budget**, or **A blank budget**.
3. Click **Start the {year} budget**.
:::

:::screenshot images/reports/budget-start.png | No budget for the year yet: choose where to start, then Start the budget
:::

**The first year:** there is no approved budget from the year before, so **Last year’s approved budget** is refused with “There is no approved {last year} budget to start from”. Use **Last year’s actual income and spending** or **A blank budget**.

:::screenshot images/reports/budget-no-approved-last-year.png | The first year: no approved budget from last year to start from
:::

Started from the wrong source? **Discard** the draft (below) and start again; nothing is lost, and the discarded draft stays on record.

Some lines do not simply copy last year:

- **Building loan interest** is filled in from the church’s debts (the monthly interest payment for twelve months), so two months paid together last year do not distort it.
- **Member loan repayment** starts at **zero**.
- **Petty cash (not itemized)** starts at **zero**.

:::confirm
The church’s plan, to be confirmed: nothing on the member loans is repaid until the current church is sold, and from 2027 petty cash is kept as a cash fund with purchases recorded under their own categories.
:::

:::warning Starting from actuals can understate income
If last year still has bank deposits that are not recorded as gifts (Zelle, Square or ACH), the page says: “Last year’s income is understated by about {amount}: {count} bank deposits are not yet recorded.” Record those deposits first, or raise the planned income by hand.
:::

## The grid

The grid has three parts. Each shows its own planned income, planned spending, and the difference.

| Part | Income | Spending |
|---|---|---|
| **Day-to-day** | Offering, donations, dues, tithe, sales, vows, events and other | Every spending line except renovation and relief, under the same group headings as the Board Summary. This includes the building loan interest and the member loan repayment |
| **Building** | **Building: pledges & building fund** | **Renovation only.** Building money pays for the renovation, nothing else |
| **Tigray relief** | **Tigray relief** | **Relief & charity.** For this first budget the whole line sits here |

Designated money (building and Tigray relief) is kept apart so it never looks available for day-to-day costs. Under the three parts, **All parts** gives the totals.

:::steps
1. Type the **Year** amount for a line. It spreads evenly across the twelve months.
2. Change any single month if the year is not even, for example a feast or an annual insurance bill. The yearly amount becomes the total of the twelve months.
3. A line you leave empty is planned at zero.
4. Under the grid, set the **Petty cash allowance**: “Cash kept on hand for small purchases. It is not counted as spending.”
:::

Changes save as you go. When a draft is ready, click **Submit to the Board**. The draft locks.

:::screenshot images/reports/budget-grid.png | A draft: each line has a yearly amount spread over the months; here the offering is higher in the feast months
:::

## The Board votes

When a version is submitted, every Board member receives a text with a link to the Budget page. The text names the year and the step and carries no figures. A Board member who has not voted after **three days** gets **one** reminder.

On the page, a Board member sees **Board vote** with the progress: “{approvals} of {needed} needed approvals”.

:::steps
1. Read the budget on the page.
2. Click **Approve**, or **Reject**.
3. For **Reject**, write the **Reason for rejecting**. It is required.
:::

:::screenshot images/reports/budget-vote.png | The Board vote: approvals so far against the majority needed, who has voted, and Approve or Reject with a reason
:::

- A simple majority is enough: more than half of the active Board members approve. The version is then **Approved by the Board** and in force.
- Once you have voted, the panel shows “You voted: …”. A vote cannot be changed during that round.
- A rejection sends the version back to **Draft** straight away. The Budget Committee sees “The Board sent this budget back: {reason}”, changes it, and submits again. Earlier votes are kept on record, and after the budget is resubmitted a new round counts from zero.
- The result is texted to the Budget Committee.
- If no Board member is marked, the page says **No Board members are marked** and the vote cannot pass. Ask an Admin to tick the Board members in Role Management.
- A Board member is reminded **once**. There is no deadline: a vote nobody finishes stays open until the Board finishes it or the Budget Committee withdraws it.

:::screenshot images/reports/budget-sent-back.png | A rejected budget is back in Draft, with the Board’s reason above the grid
:::

## Withdrawing it from the vote

The Budget Committee can take a budget out of the vote at any time before the Board finishes, for example when a mistake is noticed after submitting or a figure changes (a new insurance quote).

:::steps
1. Open the version (it shows **Board vote open**).
2. Click **Withdraw from the Board vote**.
3. Write **Why are you withdrawing it?** It is required.
4. Click **Withdraw from the vote**.
:::

:::screenshot images/reports/budget-withdraw.png | Withdrawing from the Board vote: the reason is required
:::

- The version goes back to **Draft** and shows “Withdrawn from the Board vote by {name}: {reason}”.
- Every Board member is texted that the vote was withdrawn and no vote is needed now.
- Votes already cast stay on record in the History. When it is submitted again, a **new round** counts from zero, so everyone votes again.

:::screenshot images/reports/budget-withdrawn.png | Back in Draft after a withdrawal, with who withdrew it and why
:::

Withdrawing only works while the vote is open. Once the Board has approved it, change it with an **amendment** instead.

:::screenshot images/reports/budget-approved.png | Approved by the Board: the budget is in force, and the General Assembly decision can be recorded
:::

## Recording the General Assembly’s decision

Approval by the Board puts the budget in force. The General Assembly votes at the annual meeting, and its result is recorded afterwards as a second step. Nothing waits for it. The vote itself happens at the meeting, not in the application.

After the meeting, the **Secretary**, **Treasurer** or **Admin** opens the version and fills in **General Assembly decision**:

:::steps
1. **Date of the meeting**.
2. **Outcome**: **Approved** or **Not approved**.
3. **Votes for**, **Votes against** and **Abstained**.
4. Click **Record the decision**.
:::

:::screenshot images/reports/budget-assembly.png | General Assembly decision, filled in after the annual meeting
:::

The page then shows, for example, “On {date} the General Assembly approved the budget: {for} for, {against} against, {abstained} abstained.” An approved version becomes **Approved by the General Assembly**. If it is not approved, the version stays in force and is marked **Not approved by the General Assembly**, and the Budget Committee prepares an amendment.

:::screenshot images/reports/budget-assembly-recorded.png | The recorded decision; the version now shows Approved by the General Assembly
:::

### Correcting the record

A decision is recorded **once**. If it was entered wrong (a miscount, the wrong date, the wrong outcome), correct it rather than recording again:

:::steps
1. Under the recorded decision, click **Correct this record**.
2. The form opens with what was recorded. Change what was wrong.
3. Write **What was wrong**. It is required.
4. Click **Save the correction**.
:::

:::screenshot images/reports/budget-correct.png | Correcting a General Assembly record: the form opens pre-filled, and What was wrong is required
:::

- The original entry is kept in the History, with the before and after.
- The status follows the corrected outcome: corrected to **Not approved**, the version goes back to **Approved by the Board** (still in force); corrected to **Approved**, it becomes **Approved by the General Assembly**.
- If a later General Assembly approves a budget it first turned down, enter that as a correction too, and say so in **What was wrong**.

## Changing the budget during the year

A budget in force is never edited. The Budget Committee clicks **Start an amendment** on the version in force. That makes a new draft (it says **Amends version {n}**) that goes through the same steps: submit, Board vote, General Assembly record. The version in force stays in force until the amendment is approved by the Board. Every version is kept and can be opened from the version buttons at the top.

Only one version of a year can be in Draft or in a vote at a time. Finish it, withdraw it, or discard it before starting another.

## Discarding a draft

A draft that will not go forward (started from the wrong source, or an amendment that is no longer wanted) is **discarded**, not deleted.

:::steps
1. Open the draft. Withdraw it first if it is in a Board vote.
2. Click **Discard this draft**.
3. Write **Why is this draft being discarded?** It is required.
4. Click **Discard this draft** in the box.
:::

:::screenshot images/reports/budget-discard.png | Discarding an amendment that is no longer wanted
:::

- The version shows **Discarded**. It can still be opened, read-only, with “Discarded by {name} on {date}: {reason}” and its History.
- It no longer blocks a new draft. Version numbers are never reused, so the next draft gets the next number.
- Discarding an amendment leaves the version in force untouched.

:::screenshot images/reports/budget-discarded.png | A discarded version: kept, read-only, with who discarded it and why
:::

## The History of a version

Under each version, **History** lists every step, oldest first, with the date and who did it: started (and from what), each submission and round, each vote and reason, sent back, withdrawn, approved (and whether a change to the Board completed the majority), replaced, discarded, the General Assembly decision and any correction, and each reminder text. Nothing in the History can be changed or removed.

:::screenshot images/reports/budget-history.png | The History of a version: withdrawn after two approvals, sent back by a Board member, approved in round 3, recorded and then corrected
:::

Use it after the first year to see where the process slowed down: how many rounds it took, who had not voted, and why it came back.

## Planned against actual

Under the budget, **Planned against actual** compares the plan in force with what was really recorded. It reads from the same figures as the [Expense Report](#/reports/expense-report) and the [Board Summary](#/reports/board-summary), so they agree. Before a budget is approved it says “No approved budget for {year} yet.”

The page shows **Figures through {month}**: the last completed month. Months count whole, so the figures do not change day by day. For each line, group and part it shows **Planned for the year**, **Planned to date**, **Actual to date**, **This month (planned / actual)**, **Remaining** and **% used**.

| Note | Meaning |
|---|---|
| **Over budget** (red) | Spending for the year has gone past the year’s plan |
| **Ahead of pace** (amber) | Spending so far is above the plan so far, but the year’s plan is not passed yet |

Income below plan is shown but never warned about. Above the table, **Spending is {percent}% off the approved budget so far** gives the overall figure. When spending is more than **10%** off, the page adds: “This needs a written justification to the General Assembly (bylaws 8.15.2).”

**To clean up** lists spending with no category and income under **Events & other**. Fix these on the Expenses and payment screens so the comparison is true.

:::screenshot images/reports/budget-plan-vs-actual.png | Planned against actual: one line Ahead of pace, one Over budget, the 10% warning and To clean up
:::

## Printing for the General Assembly

Once a version is in force, click **Print for the General Assembly**. The print is headed **Budget {year}** with the church’s name and the version’s status. For each part it shows **Plan {year}** beside **Actual {last year}**, for income and spending by **group**, and the **Planned net**, then **All parts**. It also notes that the petty cash allowance is not counted in spending.

The print shows **group totals only**. No category detail and no individual pay appears, so it is safe to hand out at the meeting. The line detail on the screen is for staff only.

:::screenshot images/reports/budget-print.png | The General Assembly print: group totals per part, plan beside last year’s actual
:::

## Bylaws behind the budget

| Bylaw | What it says, in short |
|---|---|
| 6.2.4, 6.5.4 | The General Assembly approves the annual budget |
| 8.9.3.3 | The Board prepares the annual budget and presents it in writing |
| 8.15.2 | Spending more than 10% off the approved budget needs a written justification to the General Assembly |
| 8.21.4.12 | The Chief Accountant prepares the budget with the Chairperson |

:::tip Before the annual meeting
1. Check that the Board has approved the version and that **To clean up** is empty or understood.
2. Print for the General Assembly.
3. After the meeting, record the decision.
:::
