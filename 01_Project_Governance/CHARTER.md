# Project charter | Invoice Resolution AI

29 December 2026. Project initialized as an independent AI product management portfolio and commercial discovery initiative.

## Purpose

Investigate whether supplier finance teams face a recurring, measurable post-invoice dispute reconciliation problem and whether a traceable, human-supervised AI workflow offers sufficient benefit over existing tools. Demonstrate end-to-end PM capability: evidence-based discovery, stakeholder and workflow analysis, commercial validation, strategy, requirements, UX, AI architecture and evaluation, deployment and honest portfolio reporting.

Primary customer hypothesis: freight forwarders/logistics suppliers; secondary wholesale and distribution. Accounts receivable, credit control and billing are target users; finance leadership is the potential economic buyer. Accounts payable/procurement provide counterpart evidence. Sector and geography are hypotheses, not confirmed demand.

## Scope and guardrails

- Review already-issued contested invoices and distinguish them from late but undisputed invoices, valid credits and pre-billing exceptions.
- Candidate workflow: human-verified factual reconciliation of invoice lines, purchase orders, agreed rates, proof of delivery and authorized communications; evidence and missing-item references, suggested next steps, case ownership.
- No autonomous external messages, accounting changes, payments, credits, collections or contractual adjudication.
- Use existing or customer-authorized data for real customer analysis; never fabricate actual customer findings. The PM approved a [temporary, simulation-only exception](DR-002_SIMULATION_DATA_EXCEPTION.md) for this new project during discovery interviews. Preserve and use the new fictional v1 source fixture; generate only necessary additional simulation evidence with separate PM approval if existing data is insufficient, then freeze it at interview completion. No synthetic data substitutes for real evidence. Privacy, credentials and confidential source documents stay outside this public repository.
- The founder is the product manager and sole approval authority. Existing desk research is retained; no claims of validated customer demand, real interviews, revenue, deployment or AI performance.
- Governance: this repository is the source of truth for this project's public-safe documents and later code. The original source documents are copied with provenance; the broader venture remains separate.

## Team and stakeholder governance (30 December 2026)

Awunti Elan remains the sole real owner, product manager and approval authority. See the [internal team and role register](TEAM_AND_ROLES.md) for named proposed AI-role aliases, review responsibilities and handoffs, and the [customer and stakeholder register](../05_Customer_Discovery/CUSTOMER_STAKEHOLDER_REGISTER.md) for actual public company candidates and desired participant roles. AI aliases do not represent employees or active deployments. Named customer participants are not verified; their actual identities must remain private.

## Current gate

Phase 3B customer discovery. Collect 12 independent interviews (6 freight AR, 2 wholesale AR, 4 buyer AP), validate recurrence, quantified benefit, evidence access, competitor gaps and credible purchase intent using the [existing scorecard](../06_Business_Validation/PHASE_3B_INVOICE_DISPUTES_VALIDATION_SCORECARD.md). A passed gate supports a separately approved pilot proposal; it does not authorize implementation, spend or outreach automatically. Current verified completed interviews: 0. First task: speak to supplier finance leadership before interviewing process owners and frontline staff, following the [leadership-first discovery plan](../05_Customer_Discovery/LEADERSHIP_FIRST_DISCOVERY.md). Recruit qualified voluntary participants through permitted channels and record authorized de-identified evidence privately. This interview order does not change the 12-organization quota or validation gates. Clearly labelled interview practice is not customer evidence.

## Success measures for later assessment

Active investigation minutes, evidence-readiness and resolution outcomes, correct source-linked responses, incorrect/confident unsupported claims, abstention on missing evidence, human approval performance, processing costs, user adoption and verified economic impact. Baselines and targets must be established by real evidence and approved before evaluation. No performance numbers are claimed here.
