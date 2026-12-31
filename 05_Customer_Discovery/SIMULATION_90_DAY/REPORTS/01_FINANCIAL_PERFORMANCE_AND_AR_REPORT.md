# Financial performance and accounts receivable report

**SYNTHETIC TRAINING REPORT — NOT REAL CUSTOMER EVIDENCE**

Fictional organization: SIM-FREIGHT-01 (a freight supplier; not associated with any researched real company). Reporting window: 2 October through 30 December 2026 inclusive, UTC, cutoff 31 December 2026 00:00 UTC. Prepared from the version 1 simulation fixture, not provided or approved by an actual customer. Responsible practice stakeholder: Financial Controller. Monetary figures are GBP, integer pence in source files; fixture covers modeled invoice charges and excludes VAT/tax.

## Synthetic financial ledger summary

| Measure | Amount | Source |
| --- | ---: | --- |
| Opening AR balance | £307,568.50 | Opening snapshot |
| Issued invoice charges during window | £2,349,274.50 | In-window invoice headers |
| Applied payments during window | £1,491,911.00 | Payment allocations |
| Approved credit notes during window | £25,681.00 | Adjustment postings |
| Approved write-offs during window | £14,304.00 | Adjustment postings |
| Closing AR balance | £1,124,947.00 | Closing snapshot |
| Overdue receivables at cutoff | £214,564.50 | Closing aging snapshot |
| Overdue share of closing AR | 19.07% | Overdue / total closing AR |
| Raw contested face amount of open cases | £32,285.50 | Open case register; not lost revenue or automatically recoverable |
| Illustrative period DSO | 43.57 days | Closing AR / (in-window issued charge minus in-window credits) × 90; simulation definition only |

The AR roll-forward balances to zero residual in integer pence. This bounded fictional opening ledger includes only the 30-day lookback invoice cohort, not a real company's full opening AR. Credit postings include adjustments for any included invoice, not necessarily one issued during the window. The displayed DSO is a scenario reporting convention, not a claim of actual DSO or approved benchmark.

## Files for financial investigation

- [Invoices](../DATA/invoices.csv), [invoice lines](../DATA/invoice_lines.csv), [customer keys and payment terms](../DATA/customers.csv).
- [Applied payment allocations](../DATA/payments.csv), [credit notes and write-offs](../DATA/adjustments.csv), [AR snapshots](../DATA/ar_snapshots.csv).
- [Disputes](../DATA/disputes.csv), [disputed lines](../DATA/disputed_lines.csv), [purchase orders](../DATA/purchase_orders.csv), [delivery evidence](../DATA/delivery_evidence.csv).
- [Investigation activity](../DATA/investigation_activity.csv) and [role cost rates](../DATA/labor_cost_rates.csv).

The figures are management-report inputs for a simulated PM investigation, not finalized causal findings. Do not equate delayed invoice amount with lost revenue, credits with avoidable cost, or allocated staff time with actual payroll savings. Establish relationships, eligibility and counterfactual before estimating recovery or savings.
