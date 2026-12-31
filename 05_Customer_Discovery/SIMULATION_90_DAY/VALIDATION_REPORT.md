# Synthetic data integrity verification | v1

**Fixture consistency only, not validation of a real customer, commercial demand, AI accuracy or true business impact.**

The deterministic build succeeded with 55 generator checks and 7 separate checks against parsed CSV output. Financial calculations use integer pence. Both sets passed. Dataset: 24,008 records across 20 CSVs.

## Generator checks

| Test | Result | Detail |
| --- | --- | --- |
| invoices unique invoice_id | PASS | 2040 rows |
| invoice_lines unique invoice_line_id | PASS | 4114 rows |
| purchase_orders unique po_id | PASS | 4092 rows |
| delivery_evidence unique delivery_id | PASS | 4092 rows |
| customers unique customer_key | PASS | 86 rows |
| disputes unique dispute_id | PASS | 334 rows |
| dispute_events unique event_id | PASS | 1963 rows |
| investigation_activity unique activity_id | PASS | 1815 rows |
| evidence_register unique evidence_id | PASS | 939 rows |
| communications unique communication_id | PASS | 1539 rows |
| payments unique allocation_id | PASS | 1208 rows |
| adjustments unique adjustment_id | PASS | 135 rows |
| feedback unique feedback_id | PASS | 77 rows |
| labor_cost_rates unique rate_id | PASS | 3 rows |
| improvement_initiatives unique initiative_id | PASS | 6 rows |
| systems_inventory unique system_id | PASS | 7 rows |
| daily_workload unique day | PASS | 90 rows |
| sla_policies unique policy_id | PASS | 2 rows |
| invoices.customer_key links to customers.customer_key | PASS | — |
| invoice_lines.invoice_id links to invoices.invoice_id | PASS | — |
| invoice_lines.invoice_po_reference links to purchase_orders.po_id | PASS | — |
| invoice_lines.delivery_reference links to delivery_evidence.delivery_id | PASS | — |
| invoice_lines.service_id links to purchase_orders.service_id | PASS | — |
| invoice_lines.service_id links to delivery_evidence.service_id | PASS | — |
| disputes.invoice_id links to invoices.invoice_id | PASS | — |
| disputes.recorded_parent_dispute_id links to disputes.dispute_id | PASS | — |
| disputed_lines.dispute_id links to disputes.dispute_id | PASS | — |
| dispute_events.dispute_id links to disputes.dispute_id | PASS | — |
| investigation_activity.dispute_id links to disputes.dispute_id | PASS | — |
| evidence_register.dispute_id links to disputes.dispute_id | PASS | — |
| communications.dispute_id links to disputes.dispute_id | PASS | — |
| feedback.dispute_id links to disputes.dispute_id | PASS | — |
| disputed_lines.invoice_line_id links to invoice_lines.invoice_line_id | PASS | — |
| evidence_register.invoice_line_id links to invoice_lines.invoice_line_id | PASS | — |
| payments.invoice_id links to invoices.invoice_id | PASS | — |
| adjustments.invoice_id links to invoices.invoice_id | PASS | — |
| ar_snapshots.invoice_id links to invoices.invoice_id | PASS | — |
| Disputed line belongs to case invoice | PASS | — |
| Line amount exact integer | PASS | — |
| Invoice headers reconcile to line totals | PASS | — |
| Disputed line amount <= invoiced line amount | PASS | — |
| Case contested amount equals bridge sum | PASS | — |
| Payment and adjustment timestamps after invoice issue | PASS | — |
| No overallocated invoice | PASS | — |
| No cases before issuance | PASS | — |
| Lifecycle continuity for all events | PASS | 1963 events |
| Final case state agrees with lifecycle | PASS | — |
| No future events/activity/payments/adjustments | PASS | — |
| Activity duration exact and starts after case opening | PASS | — |
| Activity intervals do not overlap within each case | PASS | — |
| Worklog roles have cost-rate coverage | PASS | — |
| 90 day daily reporting coverage | PASS | — |
| Window invoice count exact | PASS | — |
| Opening AR + billed - payments - credits - writeoffs = closing AR | PASS | Pence residual 0 |
| Daily case flow reconciles | PASS | — |

## Independent parsed-output checks

| Check | Result |
| --- | --- |
| CSV row totals agree with generator | PASS |
| 90 distinct reporting days | PASS |
| Independent invoice line link and arithmetic test | PASS |
| Independent header / line reconciliation | PASS |
| Independent disputed line relationship check | PASS |
| Independent financial reconciliation (pence) | PASS |
| Independent invoice settlement balance at cutoff | PASS |

## Financial roll-forward

Opening £307,568.50 + window invoice charges £2,349,274.50 − applied payments £1,491,911.00 − credits £25,681.00 − write-offs £14,304.00 = closing £1,124,947.00. Residual £0.00.

## Limitations and intentional scenario conditions

- This is one fictional freight organization and one currency, not a representative sample or a real set of invoices. The 30-day pre-window invoice cohort is deliberately bounded; it is not a full historical accounting ledger.
- The fixture has source cases with duplicate/merge-style records, variable observation time, missing invoice PO references and missing/late POD availability. They are subjects of investigation; integrity checks do not imply that business eligibility or root-cause classifications have been validated.
- Modeled invoice charge amounts exclude VAT/tax; no currency conversion. No actual PDFs, private messages, customer names, bank records or production API credentials.
- Costs and SLA values are synthetic assumptions. Feedback and activity logs are incomplete representations of all work and customers; past initiatives lack measured comparable before/after reports.
- Raw report counts and preliminary metrics are not approved investigation KPIs. Verify data profiling, relationships, duplication, scope, denominator and calculation methodology before using metrics for needs prioritization.
- No new synthetic cases or data expansion once interviews conclude; retain v1 unchanged. During the authorized window, only create separately versioned necessary evidence after checking current coverage and obtaining PM approval. Real customer evidence remains separate, and all actual discovery gates remain unmet.
