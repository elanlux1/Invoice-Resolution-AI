# Existing systems and integration overview

Request ID: REQ-006 | Proposed observation period: 2 October–30 December 2026 inclusive (90 complete calendar days) | Accountable source owner: IT Manager / authorized data owners

**Status: pending customer-supplied evidence.** This is an evidence specification, not a received customer report. No operational records, measured values, or customer-specific findings are available. Confirm the customer reporting timezone, extraction cutoff, definitions and permissions before extraction. No Atlas/Meridian/Northstar data, synthetic data, personal identifiers or confidential documents are to be inserted in the public repository.

## System inventory

All system categories below are candidate source types, not verified deployed products.

| Candidate source category | Required information | Confirmed system |
| --- | --- | --- |
| Accounting/ERP/AR ledger | Product/version, invoice/line IDs, payment and adjustment records, export and source owner | Pending |
| Order/contract/rate source | Purchase order ID, version, agreed prices/charges, effective dates, invoice mapping | Pending |
| TMS/service delivery source | Shipment/service ID, delivery date, status, POD/receipt reference/version and invoice mapping | Pending |
| Dispute case/CRM or register | Case ID, ownership, lifecycle, status, timestamps, evidence links and audit history | Pending |
| Approved communication source | Authorized message metadata, case reference, timestamp and direction; avoid content unless separately authorized | Pending |
| Reporting/BI and work tracking | KPI definitions, source tables, refresh timestamps, activity logs and completeness | Pending |

## Integration inventory and data contract

For each confirmed system record system_key, owner_role, purpose, source_of_truth_by_field, logical_entity, primary_key, foreign_key, export_format, timestamp_timezone, source_version, retention, access_authority, refresh_frequency, integration_direction, known_missingness, documented limits, security and audit controls. No endpoints, credentials, DNS, access tokens, private URLs or confidential configuration in this public repo.

Request authorized references to invoice lines, purchase order/rate terms and delivery/receipt evidence, with original stable keys and version history. Obtain only minimum relevant, de-identified extracts using approved read-only access. Confirm where relationships are one-to-many or many-to-many and how IDs map between systems. Record unresolved linkage and incomplete evidence; never infer or replace source IDs.

## Integration validation

1. Confirm actual systems and ownership; establish approved access and transfer.
2. Inventory export columns, keys, timestamps, versions, currencies and formats; verify source record counts.
3. Validate relationship mappings with owners and compare sample authorized references if permitted.
4. Identify data availability and gaps, distinguish limitations from features not yet tested, and confirm the human decision boundary.
5. Only after discovery approval, evaluate read-only workflows and technical feasibility; no live integration, autonomous communication or accounting actions.

No actual named systems, API capability, credentials or integration topology have been verified.
