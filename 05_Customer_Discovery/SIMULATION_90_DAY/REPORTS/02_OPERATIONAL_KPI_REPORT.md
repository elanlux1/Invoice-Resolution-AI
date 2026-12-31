# Operational KPI report

**SYNTHETIC TRAINING REPORT — NOT REAL CUSTOMER EVIDENCE**

Fictional organization: SIM-FREIGHT-01 (a freight supplier; not associated with any researched real company). Reporting window: 2 October through 30 December 2026 inclusive, UTC, cutoff 31 December 2026 00:00 UTC. Prepared from the version 1 simulation fixture, not provided or approved by an actual customer. Responsible practice stakeholder: Head of Accounts Receivable. Monetary figures are GBP, integer pence in source files; fixture covers modeled invoice charges and excludes VAT/tax.

## Raw synthetic operational reporting

These are descriptive management-report figures calculated from the fixture, **before investigative deduplication and validated cohort rules**. Counts include the source register's repeat/merged records; the project PM should verify those cases and agree exclusions, observation periods and KPI definitions before treating any value as the investigation baseline.

| Reported metric | Raw figure | Scope |
| --- | ---: | --- |
| Cases opened during period | 304 | Raw case records |
| Distinct invoice IDs among those cases | 284 | Includes earlier issued invoices |
| Opening open-case backlog | 11 | At window start |
| Closing open-case backlog | 74 | At cutoff |
| Final resolutions in period | 242 | Raw case records including duplicates/merges |
| Mean elapsed resolution time | 11.37 days | Final-resolved cases in period |
| Median elapsed resolution time | 11.07 days | Same cohort |
| Mean first response time | 215.09 min | In-period opened cases with recorded response (304) |
| Worklog activity records in period | 1,665 | Activity starts within window |
| Logged active time | 34,310 min | Recorded AR work only |
| Logged cases (distinct) | 314 | Worklog activity in period, not necessarily opened/resolved in period |
| Mean logged active time per logged case | 109.27 min | Above two measures, before eligibility treatment |
| Staffed hours | 2,768 h | Synthetic daily team capacity |
| Modeled direct AR activity cost | £16,435.77 | Active minutes × fictional role rates; pence rounded at total |
| Modeled direct cost per logged case | £52.34 | Activity cost / distinct logged cases; not total case cost or real savings |
| Reopening events | 35 | Valid event type in-period; not unique-case reopening rate |
| Raw first-time resolution (14 days) | 87.08% | 209 raw first-resolved cases with full 14-day observation; 27 have at least one reopening within 14 days; eligibility not finalized |
| Raw resolved-case SLA compliance | 21.90% | 53/242 final-resolved cases versus fictional elapsed-hour SLA; open breaches excluded |
| Raw escalation count | 65 | In-period opened distinct case IDs with in-period escalation |
| Feedback mean | 3.51/5 | 71 recorded feedback responses in period; not representative |

A simple observed join identifies 271/1,800 in-period issued invoices with a case opened in the window. Exposure differs by issue date; **do not present 15.06% as a validated comparable dispute incidence rate.** Define the observation window with the PM first.

## Supporting files

[Dispute cases](../DATA/disputes.csv), [status events](../DATA/dispute_events.csv), [activity logs](../DATA/investigation_activity.csv), [daily workload](../DATA/daily_workload.csv), [SLA policies](../DATA/sla_policies.csv), [role rates](../DATA/labor_cost_rates.csv), [feedback](../DATA/feedback.csv), [communications metadata](../DATA/communications.csv). Mean active time represents recorded work, not waiting; some role effort outside the worklog is unmeasured.
