# Financial Controller interview | Practice-only summary

**Status: completed by the PM in the simulation.** Interview led by Awunti Elan. Helen Foster is a fictional Finance Controller persona for SIM-FREIGHT-01, not a real customer or participant. This summary records the practice conversation and existing synthetic fixture reports; it is not real customer testimony, market validation or a verified commercial requirement. Actual fieldwork counts are unchanged.

## Objectives and discussion

- Understand day-to-day financial oversight: cash flow, receivables, reconciliation, dispute monitoring, approval of credits/adjustments/write-offs, departmental coordination, forecasting, KPI and management reporting.
- Leadership concerns: delayed collection of legitimate payments, inaccurate charges, manual reconciliation, missing evidence, rate/quantity differences, repeated work, dependencies, limited root-cause visibility and scalability.
- Hypothesis: both active investigation work and waiting for evidence/other departments contribute to elapsed time; investigate the separate time components rather than assuming all work is avoidable.
- Potential impacts: reduced capacity for collections/reporting/prevention, higher operational work cost, cash timing uncertainty and customer experience. Actual causal attribution and preventability are not established.

## Reported scenario measures and provisional target discussion

Source: [Financial performance report](../SIMULATION_90_DAY/REPORTS/01_FINANCIAL_PERFORMANCE_AND_AR_REPORT.md), [Operational KPI report](../SIMULATION_90_DAY/REPORTS/02_OPERATIONAL_KPI_REPORT.md), [role rate table](../SIMULATION_90_DAY/DATA/labor_cost_rates.csv). 90-day period: 2 October–30 December 2026 inclusive, UTC. Raw report values before investigation eligibility, deduplication and validated definitions.

| Measure | Existing raw synthetic report | Possible success target discussed |
| --- | ---: | ---: |
| Active investigation time per logged case | 109.27 min | ≤60 min |
| Average elapsed resolution time | 11.37 days | ≤7 days |
| Modeled direct cost per logged case | £52.34 | ≤£30 |
| Raw first-time resolution (14 days) | 87.08% | ≥95% |
| Raw resolved-case SLA compliance | 21.90% | ≥90% |
| Recorded feedback mean | 3.51/5 | ≥4.5/5 |

Targets were suggested in the simulated interview, **not approved commitments**. Validate baseline eligibility, complete observation periods, comparable cohorts, costs, and feasibility before deciding targets. Financial outcomes and avoidable cost require separate attribution.

Other context from the reports: 304 raw cases opened, 35 reopening events (not unique reopened cases), 65 in-period opened cases with an escalation, backlog 11 at start and 74 at close, 34,310 logged active minutes (571.83 hours) out of 2,768 staffed hours (approximately 20.7%), £16,435.77 modeled active labor cost, £214,564.50 overdue receivables, and illustrative DSO of 43.57 days. None of the total overdue balance, approved credits or modeled labor cost is automatically recoverable. Fictional loaded rates: AR Specialist £26/h, Billing Analyst £29/h, Credit Controller £32/h. Not actual pay.

## Duplicate and reopening controls

The fixture records reopened events against the original dispute ID, including event type, time, prior/new state and first resolution timestamp. Some related cases have recorded parent IDs or duplicate/merge-style closure labels; no complete independently validated duplicate register exists. Compare case invoice and disputed line, timing overlap, status history, closure/parent evidence and activity; distinguish duplicates from independent later investigations. Preserve source IDs and do not infer missing parent links. No new data is needed for this particular investigation.

## Questions to investigate

1. Which worklog activities consume the most time? How much is active versus waiting, and where do handoffs block resolution?
2. Which cases are duplicates, reopened or distinct episodes? What is the correct denominator and observation window?
3. Which disputed line charges reflect verified rate/quantity/service/evidence discrepancies, and what proportion is preventable before issue?
4. Which overdue amounts are associated with disputes and actually collectible? Separate legitimate credits, write-offs, outstanding receivables and timing; avoid double counting or causal overstatement.
5. What case-level cost and capacity could be realistically reduced? Compare like cases and avoid counting all staff time as waste.
6. Where is information incomplete or conflicting? Which systems and owners provide authoritative evidence and approval?

## Non-negotiable controls

Traceable evidence, human approval of financial corrections/credits/write-offs, no autonomous payment or communication, separation of valid credits from recoverable amounts, and integration with existing infrastructure. Examine prevention as well as faster resolution; do not extend approved scope without PM decision.

## Next step

Interview the Head of Accounts Receivable / operational management, followed by frontline investigators and relevant cross-functional owners. The overall interview phase remains open; DR-002 temporary simulation-data exception remains limited to necessary missing evidence with PM approval. Version 1 dataset is unchanged. No new operational data has been generated. Maintain actual-customer discovery separately.
