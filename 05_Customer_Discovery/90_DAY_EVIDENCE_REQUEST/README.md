# 90-day evidence intake | Invoice Resolution AI

## Scope and cutoff

The product manager requested six new, relevant documents specific to Invoice Resolution AI. Do not import data from Atlas, Northstar, Meridian, unrelated ventures or public benchmarks as customer records. On 31 December 2026 the PM reaffirmed the use of existing or customer-supplied data only. No synthetic operational data.

Proposed reporting window: **2026-10-02 through 2026-12-30 inclusive (90 complete days)**. The equivalent half-open window starts at 00:00 on 2 October and ends at 00:00 on 31 December in the customer-confirmed reporting timezone. The timezone, actual extraction time, date field and eligibility rules remain pending. Include opening snapshots and pre-period records needed to reconcile in-period activity; use sufficient authorized follow-up for reopened cases or mark incomplete observation. Do not combine incompatible currencies or exposure windows.

## Evidence request register

| ID | Document | Owner | Status |
| --- | --- | --- | --- |
| REQ-001 | [Financial performance and AR report](01_FINANCIAL_PERFORMANCE_AND_AR_REPORT.md) | Financial Controller | Pending source |
| REQ-002 | [Operational KPI report](02_OPERATIONAL_KPI_REPORT.md) | Head of Accounts Receivable | Pending source |
| REQ-003 | [Invoice dispute register](03_INVOICE_DISPUTE_REGISTER.md) | Head of Accounts Receivable | Pending source |
| REQ-004 | [Dispute-resolution procedures](04_CURRENT_DISPUTE_RESOLUTION_PROCEDURES.md) | Finance Operations Manager | Pending source |
| REQ-005 | [Past improvement initiatives and outcomes](05_PREVIOUS_IMPROVEMENT_INITIATIVES_AND_OUTCOMES.md) | Finance Operations Manager / Financial Controller | Pending source |
| REQ-006 | [Systems and integration overview](06_SYSTEMS_AND_INTEGRATION_OVERVIEW.md) | IT Manager / data owners | Pending source |

These are six prepared specifications, not filled customer reports. As of preparation, the project repository and title searches of saved files did not contain relevant customer invoice-dispute operational extracts. **Received documents: 0/6; operational record count: unknown; calculated baselines: none.** No outreach or data transfer has been performed.

## Intake and validation order

1. Complete consent, access authority, privacy/retention and secure approved transfer. Confirm customer, owner, source, versions, observation dates, grain, currency, timezone, extraction cutoff, definitions and expected counts. Use pseudonymous stable keys across extracts.
2. Preserve original restricted copies and metadata/checksums; maintain a separate analysis copy. Real customer raw records, private documents and identifiable information must not be committed to this public repo; publish only authorized, sufficiently anonymized findings.
3. Profile each extract for record counts, missing values, exact duplicates, uniqueness and date coverage. Record incompleteness honestly.
4. Validate invoice/dispute/event/line/PO/rate/delivery/payment/credit relationships with the source owners. Do not invent missing references or merge ambiguous cases.
5. Agree eligibility, duplicate/reopen treatment, complete observation windows, mapping and calculation rules before reporting KPIs; reconcile financial balances and avoid double counting.
6. David and Omar prepare workflow/financial/data analysis, Maya organizes customer interviews, Sarah reviews customer alignment and evidence, Awunti approves the next step as product manager. Pending source evidence does not pass discovery gates.

See [practice interview summary](../PRACTICE_ONLY/LEADERSHIP_INTERVIEW_SUMMARY.md) for hypotheses only. Actual customer interview counts and validation scorecard remain unchanged.

## Subsequent simulation-only decision

The PM authorized a temporary exception for the new project's fictional exercise during discovery interviews. See [DR-002](../../01_Project_Governance/DR-002_SIMULATION_DATA_EXCEPTION.md) and the [separate populated 90-day training fixture](../SIMULATION_90_DAY/README.md). Real customer records are still pending; nothing in this request register is replaced by simulated data.
