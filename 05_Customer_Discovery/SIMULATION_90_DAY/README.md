# Invoice Resolution AI | 90-day synthetic discovery fixture v1

**EXPLICITLY FICTIONAL TRAINING DATA. NOT REAL CUSTOMER RECORDS.** PM authorization: temporary simulation-data exception during the discovery interview period only. Preserve the generated v1 files; do not generate or edit operational records when relevant source evidence already exists. At interview completion, freeze the fixture. The real customer evidence gate, actual interview register and commercial validation remain separate and unpopulated.

Fictional freight supplier: **SIM-FREIGHT-01**. No real company or prospect is represented. UTC window: 2026-10-02 00:00 inclusive to 2026-12-31 00:00 exclusive (90 days). Invoice lookback: 30 preceding days, plus associated earlier service/order dates. Monetary amounts are integer GBP pence, modeled charges only (no VAT/tax). All IDs, events, balances, costs, and observations are synthetic. Version 1 seed: `20261231`.

## Reports (six requested documents)

1. [Financial performance and AR](REPORTS/01_FINANCIAL_PERFORMANCE_AND_AR_REPORT.md)
2. [Operational KPIs](REPORTS/02_OPERATIONAL_KPI_REPORT.md)
3. [Invoice dispute register](REPORTS/03_INVOICE_DISPUTE_REGISTER.md)
4. [Dispute-resolution procedures](REPORTS/04_CURRENT_DISPUTE_RESOLUTION_PROCEDURES.md)
5. [Previous initiatives and outcomes](REPORTS/05_PREVIOUS_IMPROVEMENT_INITIATIVES_AND_OUTCOMES.md)
6. [Systems and integration overview](REPORTS/06_SYSTEMS_AND_INTEGRATION_OVERVIEW.md)

## Data inventory

| CSV | Rows | Source status |
| --- | ---: | --- |
| [invoices.csv](DATA/invoices.csv) | 2,040 | Synthetic v1 |
| [invoice_lines.csv](DATA/invoice_lines.csv) | 4,114 | Synthetic v1 |
| [purchase_orders.csv](DATA/purchase_orders.csv) | 4,092 | Synthetic v1 |
| [delivery_evidence.csv](DATA/delivery_evidence.csv) | 4,092 | Synthetic v1 |
| [customers.csv](DATA/customers.csv) | 86 | Synthetic v1 |
| [disputes.csv](DATA/disputes.csv) | 334 | Synthetic v1 |
| [disputed_lines.csv](DATA/disputed_lines.csv) | 334 | Synthetic v1 |
| [dispute_events.csv](DATA/dispute_events.csv) | 1,963 | Synthetic v1 |
| [investigation_activity.csv](DATA/investigation_activity.csv) | 1,815 | Synthetic v1 |
| [evidence_register.csv](DATA/evidence_register.csv) | 939 | Synthetic v1 |
| [communications.csv](DATA/communications.csv) | 1,539 | Synthetic v1 |
| [payments.csv](DATA/payments.csv) | 1,208 | Synthetic v1 |
| [adjustments.csv](DATA/adjustments.csv) | 135 | Synthetic v1 |
| [ar_snapshots.csv](DATA/ar_snapshots.csv) | 1,132 | Synthetic v1 |
| [daily_workload.csv](DATA/daily_workload.csv) | 90 | Synthetic v1 |
| [sla_policies.csv](DATA/sla_policies.csv) | 2 | Synthetic v1 |
| [feedback.csv](DATA/feedback.csv) | 77 | Synthetic v1 |
| [labor_cost_rates.csv](DATA/labor_cost_rates.csv) | 3 | Synthetic v1 |
| [improvement_initiatives.csv](DATA/improvement_initiatives.csv) | 6 | Synthetic v1 |
| [systems_inventory.csv](DATA/systems_inventory.csv) | 7 | Synthetic v1 |
| **Total records across 20 CSV tables** | **24,008** | Rows are not distinct cases or customers |

1,800 in-window issued invoices plus 240 lookback invoices; case and event timestamps can precede the window for related opening history. Disputes include original and potentially duplicate/merged case records; no investigation treatment is pre-approved. Raw management reports are for practice; derive validated baselines only after profiling, relationship validation and agreed eligibility.

- [Recorded-source comparison registers (use after independent investigation)](REFERENCE_REGISTERS/README.md)
- [Data dictionary and relationships](DATA_DICTIONARY.md)
- [Integrity validation](VALIDATION_REPORT.md)
- [Deterministic generator](GENERATE_FIXTURE.mjs) (archived implementation, not an instruction to regenerate)
- [Governance decision](../../01_Project_Governance/DR-002_SIMULATION_DATA_EXCEPTION.md)

Do not add real customer records here. Public source research, actual fieldwork and fictional simulation have separate evidence classifications.
