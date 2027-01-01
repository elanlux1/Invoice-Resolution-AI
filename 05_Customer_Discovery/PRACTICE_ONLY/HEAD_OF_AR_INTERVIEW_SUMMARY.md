# Head of Accounts Receivable interview | Practice-only summary

**Status: completed.** PM: Awunti Elan. Stakeholder: Daniel Mercer, fictional Head of Accounts Receivable for SIM-FREIGHT-01. This records the role-play and existing synthetic fixture reports, not a real customer interview, stakeholder identity, independently validated finding or commercial requirement. No source records were added or modified.

## Current operational workflow

Daily management: review receivables, new tickets, backlog and SLA breaches; prioritize and allocate work; monitor investigations and evidence requests; handle escalations; coordinate billing, finance, logistics and customer service; review proposed resolutions and approval; report performance and review outstanding priorities.

Process hypothesis: intake → classification and priority → assignment → evidence retrieval → invoice/PO/rate/delivery reconciliation → investigation and information requests → proposed resolution/approval → customer communication → case closure and settlement/reopening monitoring. Validate ownership, actual waiting and work steps against source events and frontline accounts; do not assume the longest stage from the interview alone.

## Workload (source-register counts, not deduplicated)

Observation: 2 October–30 December 2026 inclusive, UTC. Derived from `disputes.csv` using case opened_at and recorded owner_role. Monthly dates are partial October/December, comparable 30-day calendar intervals here. Counts are raw case records; no case is treated as confirmed duplicate or excluded yet.

| Period | AR Specialist | Billing Analyst | Credit Controller | Raw opened cases |
| --- | ---: | ---: | ---: | ---: |
| 2–31 October | 34 | 37 | 19 | 90 |
| 1–30 November | 36 | 33 | 35 | 104 |
| 1–30 December | 36 | 49 | 25 | 110 |
| Total | 106 | 119 | 79 | 304 |

Role shares: approximately 34.9%, 39.1%, and 26.0% respectively. Average 101.3 raw cases per 30-day period. Source `daily_workload.csv`: 40 staffed hours on weekdays, 8 on weekend days; 2,768 staffed hours in the window and 571.83 recorded dispute-handling hours (approximately 20.7% of capacity). Assuming eight-hour shifts, this is five weekday and one weekend full-day equivalents, **not verified headcount or individual workload**. No agent-level roster or assignment history exists in the fixture; the PM has not authorized supplemental generation because role-level records presently suffice for the investigation.

Management describes allocation by priority, complexity, category, availability and escalation; this is a practice hypothesis, not a verified routing rule or assignment history. Investigate workload based on effort as well as case count.

## Pain points and associated operational risks

| Management-reported practice pain | Potential operational risk | Perceived severity (not a measured risk score) |
| --- | --- | --- |
| Fragmented systems | Unreliable decisions and longer investigation | Critical |
| Manual invoice reconciliation | Reduced capacity and error | High |
| Missing support/POD | Delayed substantiation and resolution | High |
| Duplicate tickets | Repeated work and conflicting resolutions | High |
| Reopened tickets | Rework and cost | High |
| Growing backlog | SLA breaches and dissatisfaction | Critical |
| Interdepartmental dependencies | Waiting and unclear accountability | High |
| Inefficient allocation | Uneven workloads and delays | High |
| Inconsistent root-cause classification | Recurrence | High |
| Limited management visibility | Weak prioritization and resourcing | Critical |
| Incorrect financial adjustments | Revenue leakage and control failures | Critical |

These are hypotheses for evidence-based investigation; severity is a fictional management judgment and not a validated prioritization.

## Existing report measures and proposed success

| Metric | Raw fixture report | Provisional desired target |
| --- | ---: | ---: |
| Mean active investigation time per logged case | 109.27 min | ≤60 min |
| Mean elapsed resolution time | 11.37 days | ≤7 days |
| Raw first-time resolution (14 days) | 87.08% | ≥95% |
| Raw resolved-case SLA compliance | 21.90% | ≥90% |
| Modeled direct cost per logged case | £52.34 | ≤£30 |
| Mean recorded feedback | 3.51/5 | ≥4.5/5 |

Other report context: 35 reopening events in the window (not unique cases), backlog 11 to 74, 65 escalations among in-period opened cases. Raw metrics require eligibility, deduplication, denominators, active/waiting separation and like-for-like evaluation before approval. Targets agree with Helen's practice suggestions, not approved commitments. Additional desired outcomes: detect duplicate case creation, maintain traceable reopen histories, reliable evidence, allocate work by complexity and capacity, track backlog age, prevent recurrence, adoption with limited disruption, scalability without proportional staffing increase. Human financial approval and traceability remain non-negotiable.

## Records and investigation comparison

Existing files: disputes, dispute_events, disputed_lines, investigation_activity, communications, invoices, invoice_lines, purchase_orders, delivery_evidence, evidence_register, daily_workload and labor_cost_rates. Reopening retains existing case ID, parent field can be blank. Source does not include complete independently validated duplicate registry.

At PM request [recorded-source comparison registers](../SIMULATION_90_DAY/REFERENCE_REGISTERS/README.md) were mechanically extracted before independent investigation. Compare only after saving independent results. They are source markers, not ground truth or eligibility decisions. No underlying operational records changed. Distinguish duplicate ticket creation from duplicate invoice charge and valid post-resolution separate episodes.

## Next questions for investigation

- Which activities, missing documents and dependencies cause hands-on work and waiting? What can be prevented?
- Are cases categorized, prioritized and allocated appropriately? Role-level data cannot prove individual allocation or routing accuracy.
- Which repeated cases are confirmed duplicates, probable, inconclusive or separate episodes, and which reopens are valid?
- Which charges, credits and outstanding amounts are attributable to verified dispute causes? Separate cash timing from losses or savings.
- What is the measurable impact of preventable recurring causes, evidence reliability, capacity recovery and adoption, without compromising human financial controls?

## Handoff

Conduct a joint frontline interview with AR Specialist, Billing Analyst and Credit Controller before IT/data-owner follow-up. Obtain independent role perspectives and counterexamples rather than steering towards management hypotheses. Do not generate new operational data where existing records suffice. The interview phase remains open under DR-002; freeze the fixture when discovery interviews conclude.
