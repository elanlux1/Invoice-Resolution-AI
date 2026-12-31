# Data dictionary and relationship model

**Synthetic training fixture v1.** All IDs beginning SIM- are fabricated only for the authorized simulation, not customer identities. All timestamp fields `*_at` use ISO 8601 UTC. Blank means not recorded/not applicable; inspect accompanying status. All `*_pence` fields are integer GBP minor units; do not mix with pounds or imply tax/VAT. Each table includes its field names in its CSV header.

| Table | Grain/key | Main analytical content and relationships |
| --- | --- | --- |
| customers | customer_key | Fictional customer pseudokeys, segment and payment terms |
| invoices | invoice_id | customer_key -> customers; issue/due timestamps, currency, charge total, WINDOW/LOOKBACK cohort |
| invoice_lines | invoice_line_id | invoice_id -> invoices; service_id; invoice_po_reference may be blank; delivery_reference; billed quantity, unit rate, amount |
| purchase_orders | po_id | service_id, customer_key; approved quantity/rate, approval date, contract version, service type |
| delivery_evidence | delivery_id | service_id; delivered quantity/date; POD availability status and timestamp; no actual document pixels |
| disputes | dispute_id | invoice_id -> invoices; case source reason, priority, owner role, contested amount, timestamps, status, closure reason, recorded parent where known |
| disputed_lines | dispute_id + invoice_line_id | Case-to-line cross-reference and contested charge amount |
| dispute_events | event_id | dispute_id -> disputes; event time/type, prior/new state, actor role and reason |
| investigation_activity | activity_id | dispute_id -> disputes; active interval, role, activity type, logged minutes |
| evidence_register | evidence_id | dispute_id, invoice_line_id; type-specific source reference to invoice line, purchase order or delivery row; available timestamp and state |
| communications | communication_id | dispute_id -> disputes; time, direction, channel, communication type; no message body |
| payments | allocation_id | invoice_id -> invoices; applied date/amount and allocation type |
| adjustments | adjustment_id | invoice_id -> invoices; posted date, CREDIT_NOTE or WRITE_OFF, amount and modeled approval |
| ar_snapshots | snapshot_at + invoice_id | Opening/closing outstanding balances, due date, aging band |
| daily_workload | day | 90 daily team snapshots; opening, new, resolution/reopening events, closing, staffed hours, logged minutes |
| sla_policies | policy_id | Priority, elapsed response/resolution targets and effective interval |
| feedback | feedback_id | dispute_id -> disputes; collected date and score/scale |
| labor_cost_rates | rate_id | owner_role -> activity; fictional fully loaded hourly cost, effective dates |
| improvement_initiatives | initiative_id | Fictional change history, dates, qualitative scenario outcome, evidence limitations |
| systems_inventory | system_id | Fictional sources, owner roles, entities, keys and CSV delivery; no actual API |

## Relationship and interpretation rules

- Invoice line amount is bill quantity × billed unit rate; sum matches header charge. Order rate and delivered quantity can differ from billed values. More than one line can reference one service, so investigate rather than blindly aggregating by shipment.
- Case-level contested amount reconciles to disputed-line bridge. Multiple case records may concern the same invoice/line; their raw sums are not necessarily unique contested amounts. Do not count repeat cases or sum invoice face values as incremental cash benefits.
- Lifecycle events are ordered state transitions; ESCALATED is a same-state process event. First resolution and later reopenings have separate timestamps. Final resolution may be missing for open cases.
- Status snapshots at boundaries are calculated from authorized fictional events; payments/credits/write-offs are separate ledger allocations and may follow case resolution.
- Report window is half-open `[2026-10-02T00:00:00Z, 2026-12-31T00:00:00Z)`; window invoices issued in that interval have different exposure. Supplemental history exists but is not part of the 90-day issued denominator. Report open cases and observation gaps separately.
- Source reason and closure label are scenario source fields; independently investigate with linked evidence; do not treat them as verified root cause. Missing-POD scenario rows have missing or later available evidence status. A missing invoice PO reference is not proof no PO exists.
- Activity contains direct logged case work, not all employees or all cost; role rates are modeled, not actual salaries. Feedback is an incomplete subset. Do not backfill missing times, data, or survey responses.
