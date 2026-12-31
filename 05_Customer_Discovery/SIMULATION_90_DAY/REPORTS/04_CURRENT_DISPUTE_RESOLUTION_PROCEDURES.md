# Current dispute-resolution procedures

**SYNTHETIC TRAINING REPORT — NOT REAL CUSTOMER EVIDENCE**

Fictional organization: SIM-FREIGHT-01 (a freight supplier; not associated with any researched real company). Reporting window: 2 October through 30 December 2026 inclusive, UTC, cutoff 31 December 2026 00:00 UTC. Prepared from the version 1 simulation fixture, not provided or approved by an actual customer. Responsible practice stakeholder: Finance Operations Manager. Monetary figures are GBP, integer pence in source files; fixture covers modeled invoice charges and excludes VAT/tax.

## Fictional as-is process for the exercise

| Step | Responsible practice role | Scenario procedure | Data linkage |
| --- | --- | --- | --- |
| Intake | AR Specialist | Capture customer objection in the case register and retain an invoice reference | OPENED event, incoming communication |
| Assignment | AR team | Assign role and select priority based on internal policy | ASSIGNED event, owner and priority |
| Acknowledgment | AR Specialist | Respond to the customer, then begin reviewing the case | FIRST_RESPONSE and communication |
| Investigation | Credit Controller / Billing Analyst | Verify invoice line against approved rate, PO, delivery evidence and relevant charge | Activity, invoice line, PO/service and delivery keys |
| Evidence dependency | Operations and finance | Request needed records; await/receive evidence; retain missing-evidence state | WAIT_STARTED, EVIDENCE_RECEIVED, evidence register |
| Escalation | AR Manager | Review exceptions requiring management coordination | ESCALATED event |
| Resolution | AR team, human approver | Record case outcome after evidence review; legitimate credit/write-off must have approval | RESOLVED event; adjustment ledger |
| Reopening | AR team | Reinvestigate if a customer follows up with a qualifying objection | REOPENED event, new activity |
| Settlement | Finance | Apply payment/approved credit to ledger; case closure does not necessarily mean full settlement | Payment and adjustment allocations, AR snapshot |

The fictional SLA policy has High priority response 4 elapsed hours and resolution 72 elapsed hours, Standard 8 and 168 elapsed hours. This is a scenario policy, not an approved actual customer target. Use [SLA table](../DATA/sla_policies.csv) for the applicable version.

The scenario has manual cross-system reconciliation, document dependencies, and human final approval. It does not imply actual integration capabilities or customer-approved process controls. The data logs describe recorded work, not all employee tasks. Validate the actual flow as a simulated interview exercise using source records, rather than inventing additional cases. Any proposed product must not autonomously send messages, post credits or initiate payments.
