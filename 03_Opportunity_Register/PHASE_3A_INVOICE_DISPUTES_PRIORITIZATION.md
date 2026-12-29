# Phase 3A | Ten invoice dispute problem hypotheses

See [evidence register I01–I26](../02_Market_Research/PHASE_3A_INVOICE_DISPUTES_EVIDENCE.md). Each hypothesized root cause must be verified with the buyer's actual data. Qualitative priority uses evidence strength, financial mechanism, read-only feasibility, and alternative solutions. No fabricated frequency estimates or separate additive market sizes.

| ID | Problem and possible root cause | Evidence | Measure / workaround | Priority |
|---|---|---|---|---|
| INV-001 | Invoice-PO mismatch: outdated orders, missing PO reference, changed terms | I02/I08/I19/I20/I22 | Affected unique invoices, line variance, cause, approved PO changes; native matching and procurement | Core (supplier evidence matching, not full AP automation) |
| INV-002 | Incorrect price/quantity: outdated rate, split shipments, incorrect charge | I11/I16/I19/I20/I21/I22 | disputed line amount and validated/legitimate change; finance/sales review | Core, only agreed explicit data and owner confirmation |
| INV-003 | Missing delivery/service evidence: POD, rate confirmation, timesheets scattered | I11/I12/I15/I17 | % disputes missing required docs, chase time, blocked amount, availability; TMS/folders/mail | Core; direct niche with evidence requirements |
| INV-004 | Slow approvals: unclear validation chain, unposted receipt, waiting for customer | I02/I04/I05/I07/I08/I10/I19 | waiting days vs active staff time, pending owner; ERP approval and escalation | Supporting; cannot control external buyer approval |
| INV-005 | Disputes scattered across email and disconnected tools | I09/I13/I19 | systems per case, duplicate case count, time to retrieve evidence; shared inbox/CRM | Core workflow layer (not a separate product) |
| INV-006 | Ownership/next action unclear across AR, ops, customer | I13/I16/I19 | open cases without confirmed owner/next step, handoff delays; shared queue | Supporting action register; evidence mainly qualitative |
| INV-007 | Repeated invoice revisions/resubmissions | I02/I10/I17/I18/I21 | distinct correction episodes, staff time, correct version links; finance-approved correction | Supporting; no unilateral invoice amendments |
| INV-008 | Unresolved credit notes and payment deductions; shortage/claims/promotions | I15/I16/I23 | net deduction validated, credits posted, disputed vs valid deduction, recovery vs write-off; cash application | Potential later vertical (wholesale/retail), high contract complexity |
| INV-009 | Excess investigation time for each case | I09/I13/I16/I17/I19 | active minutes and waiting separately; email/portal/ERP retrieval | Core outcome measured across workflow, not additive market |
| INV-010 | Recurring disputes, root causes not fixed | I17/I19 | repeated reason/owner/process within fixed cohort; corrective action tracking | Supporting preventive feedback; prevalence not established |

Recommended combined workflow: post-issue supplier invoice disputes involving missing or mismatched delivery/PO/rate evidence (001/002/003) with case reconstruction (005) and time reduction (009). Assign owner/next action and measure outcomes; capture recurrence without double counting. Keep approval/reissue/credits customer-controlled. Do not count unbilled delivered loads (OPP-003) as disputed issued invoices. Construction variation disagreements (OPP-008) can overlap but are specialist contractual cases. General liquidity/credit risk, deliberate nonpayment, debt collection/legal action, fraud investigation and substantive contractual adjudication are out of scope.

### Supplier (AR) vs buyer (AP)
| Factor | Supplier Accounts Receivable | Buyer Accounts Payable |
|---|---|---|
| Pays for solution | CFO/owner/AR credit controller; wants correct invoices paid sooner, fewer queries | Controller/AP manager/procurement; wants valid supplier payments, fewer errors and approval delays |
| Evidence | I02 supplier 24% admin; I03 30% dispute reason; I09 time; I13 case | I02 buyer 31% dispute reason & 36% admin; I08 14% AP exceptions |
| Value | Staff time, verified acceleration, avoidable write-offs only if proven | Staff time, verified erroneous overcharges avoided, supplier relationship; delay itself not financial benefit |
| Data | Sales invoices, outstanding/paid, rate/PO/POD, emails/claims | Vendor bills, PO and receipts, three-way match, approval controls |
| Barriers | Cannot force customer to pay or accept evidence; fragmented external inputs | Native AP/ERP matching, procurement and approval authority, financial control risk |
| Decision | **First test hypothesis**: supplier-side workflow fits one-sided audit, measurable outcomes, logistics expertise | Compare in discovery; defer full AP automation and payment authority |

Evidence does not prove which side is statistically more severe; noncomparable surveys and case populations. Buyer-side pain credible, but supplier first reduces permission/payment-control complexity.
