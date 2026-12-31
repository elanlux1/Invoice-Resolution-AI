# Operational performance and KPI report

Request ID: REQ-002 | Proposed observation period: 2 October–30 December 2026 inclusive (90 complete calendar days) | Accountable source owner: Head of Accounts Receivable

**Status: pending customer-supplied evidence.** This is an evidence specification, not a received customer report. No operational records, measured values, or customer-specific findings are available. Confirm the customer reporting timezone, extraction cutoff, definitions and permissions before extraction. No Atlas/Meridian/Northstar data, synthetic data, personal identifiers or confidential documents are to be inserted in the public repository.

## Requested operational extracts

| Logical extract | Grain | Required fields |
| --- | --- | --- |
| Activity/work log | One activity interval | activity_id, dispute_id, anonymized_role_or_team_id, activity_type, started_at, ended_at, active_minutes_if_logged, source_event_id |
| Dispute lifecycle events | One event | event_id, dispute_id, event_at, event_type, from_status, to_status, owner_role, reason_code, source_event_id |
| Workload snapshots | One team per day or shift | snapshot_at, team_key, staffed_hours_if_available, open_cases, cases_assigned, cases_closed, source_report |
| Service-level policy | One applicable version | policy_id, effective_from, effective_to, priority, response_target, resolution_target, business_calendar, exclusions |
| Customer feedback aggregate | One authorized feedback event or sufficiently aggregated period | feedback_id_or_period, dispute_id_if_permitted, collected_at, score, scale, response_eligibility |

No individual performance rankings. Distinguish active work, queue time, third-party waiting and overlapping activities. If no time logs exist, capture missingness, not invented durations.

## KPI baseline

| KPI | Proposed definition | Result |
| --- | --- | --- |
| Invoice dispute rate | Distinct eligible issued invoices with a recorded dispute in a comparable defined observation window / distinct eligible issued invoices | Pending |
| Average and median resolution time | Elapsed open-to-verified-resolution time for eligible resolved episodes; separately report unresolved age and censoring | Pending |
| Active investigation time | Sum of de-overlapped authorized active intervals per eligible dispute, with missingness | Pending |
| Open backlog | Distinct open eligible cases at as-of cutoff, with aging | Pending |
| First-time resolution | Eligible first-resolved cases without valid reopening in an agreed complete follow-up window / eligible first-resolved cases | Pending |
| Staff productivity | Eligible resolved distinct episodes / corresponding staffed hours or agreed staffing denominator | Pending |
| First response time | First meaningful response minus dispute open time, with missing-response cases reported | Pending |
| SLA compliance | Eligible cases meeting applicable SLA / eligible cases with measurable SLA, distinguishing open breaches | Pending |
| Customer satisfaction | Actual response scores using confirmed scale; report response rate and selection limitations | Pending |
| Escalation rate | Distinct eligible cases with qualifying escalation / corresponding eligible episodes | Pending |

Verify definitions, source coverage, event ordering, duplicates, staffing denominator, time zone and business calendar with the owner before calculating. No numerical target is approved yet.
