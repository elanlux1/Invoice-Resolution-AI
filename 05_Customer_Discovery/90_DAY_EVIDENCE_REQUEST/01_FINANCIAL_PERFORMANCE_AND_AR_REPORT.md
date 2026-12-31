# Financial performance and accounts receivable report

Request ID: REQ-001 | Proposed observation period: 2 October–30 December 2026 inclusive (90 complete calendar days) | Accountable source owner: Financial Controller

**Status: pending customer-supplied evidence.** This is an evidence specification, not a received customer report. No operational records, measured values, or customer-specific findings are available. Confirm the customer reporting timezone, extraction cutoff, definitions and permissions before extraction. No Atlas/Meridian/Northstar data, synthetic data, personal identifiers or confidential documents are to be inserted in the public repository.

## Requested source extracts

| Logical extract | Grain | Required fields (use authorized stable pseudonymous IDs) |
| --- | --- | --- |
| Invoice headers | One issued invoice | invoice_id, customer_key, issue_at, due_at, currency, original_gross_amount, invoice_status, source_record_id |
| Invoice lines | One invoice line | invoice_id, invoice_line_id, quantity, unit_rate, tax_amount, line_amount, PO_reference, shipment/service_reference, agreed_rate_reference |
| Payments applied | One allocation event | allocation_id, invoice_id, applied_at, applied_amount, currency, reversal_reference, source_record_id |
| Approved credits and write-offs | One posting/allocation | adjustment_id, invoice_id, type, effective_at, amount, currency, approval_status, reason_code, reversal_reference |
| AR aging snapshot | One invoice per snapshot | snapshot_at, invoice_id, customer_key, due_at, outstanding_amount, currency, aging_band |
| Finance summary | One company/business unit and reporting period/currency | reporting_period, opening_AR, gross_issued_sales, net_credit_sales_on_agreed_basis, applied_payments, approved_credits, write_offs, other_adjustments, closing_AR, metric_definition, source_report |

Provide a beginning and ending AR snapshot on the agreed boundary, in-period movements, and any pre-period invoices with in-period activity or opening outstanding balance. Preserve corrections and reversals. Obtain finance-approved loaded labor cost ranges separately if available; do not request individual compensation, bank details, or actual customer names.

## Baseline reporting table

| Metric | Proposed calculation/definition | 90-day result |
| --- | --- | --- |
| DSO | Finance-approved consistent DSO method; if using closing AR / net credit sales × days, record basis, scope, currency and period | Pending |
| Outstanding receivables | Reconciled closing AR balance at cutoff | Pending |
| Overdue receivables rate | Outstanding amount past contractual due date / total eligible outstanding amount, same currency and cutoff | Pending |
| Disputed invoice value | Open contested amount at cutoff, deduplicated and separated from full invoice face value | Pending |
| Write-off rate | Approved write-offs / matching eligible invoiced amount; define cohort and timing before calculation | Pending |
| Payments delayed by disputes | Confirmed affected collectible amounts and actual timing, with evidence of causation; do not equate dispute value to loss | Pending |
| Cost per dispute | Eligible active labor cost / corresponding distinct cases, using validated activity and labor cost basis | Pending |

Validate opening + signed movements = closing within approved accounting tolerances; reconcile line totals, currencies, credits/payments and reversals. Do not mix currency without approved FX methodology. Missing or unmatched records remain flagged. No financial or investment advice.
