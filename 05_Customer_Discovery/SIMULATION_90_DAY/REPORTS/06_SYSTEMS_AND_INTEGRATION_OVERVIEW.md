# Systems and integration overview

**SYNTHETIC TRAINING REPORT — NOT REAL CUSTOMER EVIDENCE**

Fictional organization: SIM-FREIGHT-01 (a freight supplier; not associated with any researched real company). Reporting window: 2 October through 30 December 2026 inclusive, UTC, cutoff 31 December 2026 00:00 UTC. Prepared from the version 1 simulation fixture, not provided or approved by an actual customer. Responsible practice stakeholder: IT Manager / authorized data owners. Monetary figures are GBP, integer pence in source files; fixture covers modeled invoice charges and excludes VAT/tax.

## Fictional source inventory

| System label | Data entities | Primary linking fields |
| --- | --- | --- |
| SIM-ERP | Invoices, lines, payments, adjustments, AR snapshots | invoice_id, invoice_line_id |
| SIM-ORDER | Approved purchase orders and rate reference | po_id, service_id |
| SIM-TMS | Delivery quantities and POD availability | delivery_id, service_id |
| SIM-CASE | Disputes, events, disputed lines, evidence links | dispute_id, invoice_id, invoice_line_id |
| SIM-WORKLOG | Activity, workload, role cost basis | dispute_id, owner_role, day |
| SIM-COMMS | Communication metadata only | dispute_id |
| SIM-SURVEY | Feedback records | dispute_id |

See [system inventory](../DATA/systems_inventory.csv) and [data dictionary](../DATA_DICTIONARY.md). Fixture source products are intentionally fictional generic labels, not actual vendors, platforms or claimed integrations. All extracts are static CSV; no API, live credentials, real customer inbox, bank access or commercial service is connected.

### Relationship model

- Customer key → invoice (1:M).
- Invoice → invoice lines (1:M); invoice → dispute records (1:M).
- Invoice lines → service and PO/delivery evidence (M:1; multiple invoice lines can reference the same service, and an invoice PO reference may be blank).
- Dispute → disputed lines, lifecycle, worklog, communications, document references and feedback (1:M).
- Invoice → payment allocations, credit/write-off postings and aging snapshots (1:M).
- Worklog owner role → fictional role rate (M:1 in this fixture).

Confirm access, relationship validity, evidence availability and the same-document/version rule before designing a retrieval workflow. Missing document content and actual APIs are not simulated as available.
