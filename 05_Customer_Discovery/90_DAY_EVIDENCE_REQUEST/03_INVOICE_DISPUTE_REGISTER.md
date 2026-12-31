# Invoice dispute register

Request ID: REQ-003 | Proposed observation period: 2 October–30 December 2026 inclusive (90 complete calendar days) | Accountable source owner: Head of Accounts Receivable

**Status: pending customer-supplied evidence.** This is an evidence specification, not a received customer report. No operational records, measured values, or customer-specific findings are available. Confirm the customer reporting timezone, extraction cutoff, definitions and permissions before extraction. No Atlas/Meridian/Northstar data, synthetic data, personal identifiers or confidential documents are to be inserted in the public repository.

## Data contract

| Logical table | Grain | Required fields |
| --- | --- | --- |
| Disputes | One distinct dispute episode | dispute_id, invoice_id, opened_at, current_status, first_resolved_at, closed_at, owner_role, reported_reason_code, verified_reason_code_if_available, outcome_code, contested_amount, currency, source_system, source_record_id |
| Disputed lines | Bridge per dispute and invoice line | dispute_id, invoice_line_id, contested_quantity, contested_amount, currency |
| Dispute events | One lifecycle event | event_id, dispute_id, event_at, event_type, old_status, new_status, reason_code, actor_role, source_record_id |
| Evidence references | One reference per case and document/version | reference_id, dispute_id, invoice_line_id_if_known, evidence_type, authorized_document_key, document_version, available_at, retrieval_status, verification_status |
| Relationship candidates | One later and earlier dispute relationship | later_dispute_id, earlier_dispute_id, relationship_type_if_recorded, source_reference, link_validation_status |

Keep the disputed amount separate from invoice face value, approved credit, commercial concession and applied payment. Preserve original reason codes and flags; classification is a later analysis. Request ongoing episodes opened before the period but active in it, relevant lifecycle history and an opening/closing snapshot if available.

## Initial profiling and relationship checks

1. Record source versions, extraction time, row counts, field completeness and uniqueness before any transformations.
2. Validate dispute-to-invoice and disputed-line relationships; check original key formats, blanks, broken references, ambiguous links and currency consistency.
3. Validate event-to-dispute relationships, timestamps and status transitions; retain source records including corrections and reopenings.
4. Distinguish confirmed duplicate cases, probable duplicates and distinct episodes on the same invoice. No inferred merges or deleted records.
5. Verify agreed invoice/PO/rate and delivery or service references against the authorized sources; separate observed facts from proposed causes.
6. Reconcile disputed amounts, adjustments and actual settlement; report missingness, unmatched records, and possible double counting.

## Current intake

| Item | Status |
| --- | --- |
| Dispute records | Not received |
| Source record count | Unknown |
| Invoice/line relationships | Not tested |
| Lifecycle history | Not received |
| Root cause and outcomes | Unvalidated |

This file contains no dispute rows. Use a private approved source-data location once authorized.
