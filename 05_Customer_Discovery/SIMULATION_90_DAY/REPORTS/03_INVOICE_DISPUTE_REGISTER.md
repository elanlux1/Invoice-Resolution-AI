# Invoice dispute register

**SYNTHETIC TRAINING REPORT — NOT REAL CUSTOMER EVIDENCE**

Fictional organization: SIM-FREIGHT-01 (a freight supplier; not associated with any researched real company). Reporting window: 2 October through 30 December 2026 inclusive, UTC, cutoff 31 December 2026 00:00 UTC. Prepared from the version 1 simulation fixture, not provided or approved by an actual customer. Responsible practice stakeholder: Head of Accounts Receivable. Monetary figures are GBP, integer pence in source files; fixture covers modeled invoice charges and excludes VAT/tax.

## Register contents

| Source extract | Full fixture records | Grain |
| --- | ---: | --- |
| [Disputes](../DATA/disputes.csv) | 334 | One source case record, including repeat/merged records |
| [Disputed lines](../DATA/disputed_lines.csv) | 334 | Case-to-invoice-line bridge |
| [Lifecycle events](../DATA/dispute_events.csv) | 1,963 | Event record |
| [Evidence references](../DATA/evidence_register.csv) | 939 | Case document reference |
| [Communication events](../DATA/communications.csv) | 1,539 | Communication metadata |
| [Activity logs](../DATA/investigation_activity.csv) | 1,815 | Logged active work interval |

The register covers cases opened during the 90-day period and supplemental pre-window cases for opening balance and activity context. The source reason is a reported category, not an independently adjudicated root cause. Certain cases have recorded linkage or merge/duplicate-style closure; other relationships must be investigated. Missing references are intentional scenario conditions, not grounds to invent source documents.

Join case records to invoice headers, lines, purchase orders, delivery evidence, event history and ledger allocations. Keep original IDs and distinguish confirmed duplicates from uncertain candidate relationships. Validate the numerator, denominator, timing, eligibility, and case-to-invoice/line relationship before counting or reporting root causes. The [data dictionary](../DATA_DICTIONARY.md) defines identifiers and source grains.
