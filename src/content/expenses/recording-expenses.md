---
title: Recording expenses and checks
order: 1
audience: Treasurer, Bookkeeper, AP Team
summary: Add Expense for checks and cash paid out, check numbers, voided checks, the skipped-check report, and correcting an expense.
updated: 2026-12-05
related: expenses/expenses-from-the-bank, expenses/employees-and-vendors, reports/expense-report
---

Every amount the church pays out must be recorded as an **expense** with a **category** (GL code), so reports show what the money was spent on.

- **Checks and cash payments**: record with **Add Expense** when the check is written or the cash is paid. The bank statement then confirms the check automatically.
- **ACH bills, card purchases and other bank debits**: record from the bank line. See [Expenses from the bank](#/expenses/expenses-from-the-bank).

:::admin
Recording and editing expenses: **Admin, Treasurer, Bookkeeper, AP Team**. Viewing: also Church Leadership, Auditor, Budget Committee, AR Team.
:::

## Which category?

The list was renamed on 5 December 2026 so each name says what it holds. The codes did not change, so earlier reports are unaffected.

| Code | Category | Use it for |
|---|---|---|
| EXP001 | Clergy & staff pay | Salaries and allowances |
| EXP003 | Building loan interest | The monthly interest on the Barnes Bridge building loan |
| EXP004 | Subscriptions, phone & card machine | Zoom, web hosting, antivirus, phone service, card-terminal fees |
| EXP005 | Utilities (electric, water, gas) | Electricity, water and gas |
| EXP006 | Internet & TV | Internet and TV service (one account per building) |
| EXP007 | Insurance | Property and liability insurance |
| EXP100 | Building renovation (Barnes Bridge) | Renovation work and materials, including plans and drawings |
| EXP101 | Security & alarm | Alarm monitoring and security |
| EXP102 | Repairs & maintenance | Repairs, maintenance, parts and fixtures |
| EXP103 | Relief & charity | Relief assistance and charitable giving |
| EXP104 | Equipment & supplies (office, kitchen, media) | Office, kitchen and media equipment and supplies |
| EXP106 | Religious items & teaching (Newaye Kidusan) | Bibles, candles and other religious items; teaching fees |
| EXP107 | Sebket Wengel (preaching) services | Preaching services |
| EXP108 | Government fees, permits & fines | State and city fees and taxes, permits, inspections, licences, title fees and fines |
| EXP109 | Member loan repayment | Repaying the interest-free loans from members |
| EXP110 | Visiting priests: allowance, travel & immigration | Visiting priests' allowances and travel; immigration costs for a priest |
| EXP112 | Events & fundraisers (incl. catering) | Event and fundraiser costs, including catering, venues, t-shirts, event insurance and security |
| EXP113 | Bank fees | Bank service charges, such as the monthly and cash deposit fees |
| EXP114 | Deacons & youth ministry | Gifts, training and vestments for the young deacons |
| EXP115 | Petty cash (not itemized) | Checks written to petty cash, while what is bought with the cash isn’t recorded item by item |
| EXP999 | Other | Only what fits nowhere else. Say what it was in the **Memo** |

From January 2027 the plan is to run petty cash as a cash fund: the check moves money to the cash box, and each purchase is recorded on **Add Expense** with method **Cash** and its receipt.

Mortgage, Rent Expense, Chase Credit Card Payment and Parts & Fixtures were never used and no longer appear. Marble Jones was retired too, once its entries had been moved to **Building renovation** and **Government fees, permits & fines**.

## Adding an expense

:::steps
1. **Treasurer → Expenses → Add Expense** (or **Add Expense** on the Overview tab).
2. **Payment Method**: **Cash** or **Check**.
3. For a check, enter the **Check Number**, digits only, e.g. 1593. Every check number can be used only once.
4. **Category**: the expense category (GL code). See [Which category?](#which-category) below.
5. **Payee**: choose an **Employee** or **Vendor** from the lists, or type the name of the person or organization being paid.
6. **Amount** and **Date**. The date must be in 2025 or later and can’t be in the future. An older expense can still be corrected as long as its date is left as it is.
7. Optional: **Receipt Number**, **Invoice Number** (the vendor’s bill number), **Memo**.
8. Click **Save Expense**.
:::

:::screenshot images/expenses/add-expense.png | The Add Expense form
1 @ 33,18 Payment Method: Cash or Check
2 @ 50,29 Check Number (unique, digits only)
3 @ 50,40 Category (GL code)
4 @ 50,49 Amount
5 @ 50,59 Date (not in the future)
:::

:::success
The expense appears in the **Expenses** list. When the check clears, the bank line is matched to it automatically, and the expense shows **Reconciled**. If the bank line is already there (the check cleared before you recorded it), the match happens as soon as you save.
:::

## Voided checks

A spoiled or cancelled check still uses up its number. Record it so the checkbook sequence has no gap:

:::steps
1. **Add Expense**, method **Check**, the voided **Check Number**.
2. **Amount: 0.00**.
3. **Memo** must contain the word **void**, e.g. “Void — misprinted, reissued as 1594”. A $0 expense is refused without it.
4. Save.
:::

## Skipped check numbers

On the **Expenses** tab, click **Show Skipped Check Numbers**. **Missing Check Numbers** lists every number in the checked range that has no expense. For each: find the check stub, then record the expense, or record it as a voided check.

## Finding and editing an expense

Filter the **Expenses** list by **Start Date**/**End Date**, **Category**, **Payment Method** and **Payee**. Click **Details** to see the expense, who recorded it, and its **Bank Reconciliation** (the statement line, posting date and bank amount it was matched to).

Click **Edit** to correct the method, check number, receipt or invoice number, memo, category, amount or date, then **Save Changes**. For an expense recorded from the bank (debit card, ACH or other, and refunds) the method, amount and date come from the bank line and can’t be changed (“From the bank, so the method, amount and date can’t be changed”); you can still change its category, memo, receipt and invoice numbers. The **payee cannot be changed** after an expense is recorded (“Payee cannot be changed after an expense is recorded.”). If the payee is wrong, ask the technical administrator.

Deleting an expense is **Admin only**, and there is no delete button on screen. Ask the technical administrator. If the expense was matched to a bank line, deleting it puts that bank line back to pending, so it can be matched to the right expense or recorded again.

## Common mistakes

| Mistake | Effect | Fix |
|---|---|---|
| Check amount typed wrong | The bank line stays pending, shown red **NOT RECONCILED** with both amounts | **Edit** the expense amount; the bank line matches when you save |
| Check not recorded before it cleared | Pending check debit on the bank; check appears as skipped | Record the expense with **Add Expense**; the bank line then matches |
| Same check recorded twice | Refused: “This check number has already been used.” | Find the existing one |
| Expense in the wrong category | Wrong figures in the Expense Report and Board Summary | **Edit → Category** |

:::note Two months of salary at once is normal
The church often pays two months of salary together. The Expense Report dates salary by when the check was written, so one month may show nothing and the next month double. This is not an error or a missed payroll.
:::
