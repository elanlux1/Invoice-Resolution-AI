# Recorded-source comparison registers (synthetic fixture)

These registers were extracted before the independent duplicate and reopening investigation at Awunti Elan's request. They preserve the source-recorded markers from simulation v1; they are **not independent findings, ground truth, a newly generated operational dataset, or real customer records**. Use them after committing the independent investigation results, to compare coverage, missed or ambiguous source records, and discrepancies. Do not treat source markers as validated eligibility or automatically exclude cases.

## Files

- [Recorded duplicate and merge register](RECORDED_DUPLICATE_AND_MERGE_REGISTER.csv): one existing case with a populated `recorded_parent_dispute_id`, a `DUPLICATE_CLOSED` label, or a `MERGED_IN_REVIEW` label. Blank parent IDs remain blank; no inferred link is supplied. The merge label is a review candidate, not confirmation of a duplicate. Invoice and disputed line references are mechanically copied/joined from the source.
- [Recorded reopening event register](RECORDED_REOPENING_EVENT_REGISTER.csv): one existing event with `event_type = REOPENED`; copied event, case, invoice, original status transition, reason, first resolution and any recorded parent. No alternative workflow transitions were recoded. A reopening retains the original case ID. Multiple events may refer to a single case.

Both registers retain any available pre-window source history, with period flags to separate cases opened or events occurring before the 90-day window. Period: 2026-10-02T00:00:00Z inclusive to 2026-12-31T00:00:00Z exclusive. This is the existing bounded synthetic history, not a complete record of earlier years. Do not confuse a duplicate charge (invoice-line discrepancy) with duplicate case creation.

## Reproducibility and lineage

Source commit: `aa60c5fa07105c13dcb686f7a29fa334fd207f60`. All source records are unchanged.

| Source file | Source Git blob SHA | Rows |
| --- | --- | ---: |
| [disputes.csv](../DATA/disputes.csv) | `21dbb451a817063317eb15e62ace392e891193a4` | 334 |
| [dispute_events.csv](../DATA/dispute_events.csv) | `2f21ea92d3580bedd65b7cbdeade07a2dd594074` | 1963 |
| [disputed_lines.csv](../DATA/disputed_lines.csv) | `efa65b3773a347041e45a3913a216b7cad06194a` | 334 |

Mechanical checks: unique output IDs, source-case relationships, populated parent reference existence and exact source row counts passed. Source flags or reopening event labels have not been substantively reviewed. Both registers are explicitly marked NOT_REVIEWED.

## Comparison procedure (after independent investigation)

1. Profile the original case, line and lifecycle records, not these registers, and independently identify overlaps, duplicate candidates, valid reopenings and distinct later episodes.
2. Agree investigation eligibility and classification; preserve source IDs, evidence, and uncertainties.
3. Save the independently derived registers before comparing. Join duplicate candidates on later case ID (also check parent, disputed line and timing), and reopenings on event ID and case ID. Compare source-only, investigation-only and matches; investigate conflicts rather than treating source markers as authoritative.
4. Calculate reopening rates using unique eligible cases and a fair observation window; event count is not case count. Keep confirmed duplicate treatment separate from probable or inconclusive records.
5. Record an explicit decision before excluding records or calculating final rates. The comparison may expose missing links or ambiguous classifications.

No new customer, case, source event, payment, invoice, or activity data was generated.
