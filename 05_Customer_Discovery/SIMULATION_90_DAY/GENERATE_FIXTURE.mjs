// Explicitly authorized synthetic training fixture v1; no regeneration without PM approval.
// Outputs only into a new empty directory. Never use against customer data.
import fs from "node:fs";
import path from "node:path";
function buildFixture() {
  const SEED=20261231, N=1800, PRE=240, DAY=1440, STOP=90*DAY;
  let state=SEED>>>0;
  const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
  const int=(a,b)=>a+Math.floor(rand()*(b-a+1));const pick=a=>a[int(0,a.length-1)];
  const id=(prefix,n)=>`SIM-${prefix}-${String(n).padStart(6,"0")}`;
  const base=Date.parse("2026-10-02T00:00:00Z");
  const iso=m=>m===null||m===undefined?"":new Date(base+m*60000).toISOString().replace(".000Z","Z");
  const date=d=>iso(d*DAY).slice(0,10);
  const ts=day=>day*DAY+int(8*60,16*60);
  const weightedDay=()=>{while(true){const d=int(0,89),dow=new Date(base+d*86400000).getUTCDay();if(dow!==0&&dow!==6||rand()<0.34)return d}};
  const money=n=>(n/100).toFixed(2);
  const r={invoices:[],invoice_lines:[],purchase_orders:[],delivery_evidence:[],customers:[],disputes:[],disputed_lines:[],dispute_events:[],investigation_activity:[],evidence_register:[],communications:[],payments:[],adjustments:[],ar_snapshots:[],daily_workload:[],sla_policies:[],feedback:[],labor_cost_rates:[],improvement_initiatives:[],systems_inventory:[]};
  const add=(name,row)=>{r[name].push(row);return row};
  const count=()=>({invoice:0,line:0,po:0,delivery:0,dispute:0,event:0,activity:0,doc:0,msg:0,pay:0,adjust:0,feedback:0});
  const seq=count();
  const next=(key,prefix)=>id(prefix,++seq[key]);
  const teamRoles=["AR Specialist","Credit Controller","Billing Analyst"];
  for(const [role,rate] of [["AR Specialist",2600],["Credit Controller",3200],["Billing Analyst",2900]])add("labor_cost_rates",{rate_id:`SIM-RATE-${role.replace(/ /g,"_").toUpperCase()}`,owner_role:role,loaded_hourly_cost_pence:rate,currency:"GBP",effective_from:"2026-09-01",effective_to:"",basis:"FICTIONAL_FULLY_LOADED_ROLE_RATE"});
  for(let i=1;i<=86;i++)add("customers",{customer_key:id("CUSTOMER",i),segment:pick(["SME shipper","Wholesale client","Manufacturing shipper","Retail distributor"]),payment_terms_days:pick([15,30,30,30,45,60]),currency:"GBP",provenance:"SYNTHETIC_TRAINING"});
  const customers=r.customers, meta=new Map(), caseMeta=new Map();
  const event=(caseId,t,from,to,type,reason="",actor="AR Specialist")=>{
    if(t>=STOP)return;
    add("dispute_events",{event_id:next("event","EVENT"),dispute_id:caseId,event_at:iso(t),event_type:type,from_status:from,to_status:to,actor_role:actor,reason_code:reason});
  };
  const msg=(caseId,t,dir,kind)=>{
    if(t>=STOP)return;
    add("communications",{communication_id:next("msg","COMM"),dispute_id:caseId,event_at:iso(t),direction:dir,channel:pick(["Email","Customer portal","Telephone log"]),communication_type:kind,sensitive_content:"NOT_INCLUDED"});
  };
  const allocation=(iv,t,amount,type="PAYMENT")=>{
    if(t>=STOP||amount<=0) return;
    if(type==="PAYMENT")add("payments",{allocation_id:next("pay","PAY"),invoice_id:iv.invoice_id,applied_at:iso(t),amount_pence:amount,currency:"GBP",allocation_type:"PAYMENT"});
    else add("adjustments",{adjustment_id:next("adjust","ADJ"),invoice_id:iv.invoice_id,posted_at:iso(t),adjustment_type:type,amount_pence:amount,currency:"GBP",approval_status:"APPROVED",approval_role:"Financial Controller"});
  };
  const plans=[];
  for(let i=0;i<PRE;i++)plans.push({day:int(-30,-1),kind:"LOOKBACK"});
  for(let i=0;i<N;i++)plans.push({day:weightedDay(),kind:"WINDOW"});
  plans.sort((a,b)=>a.day-b.day);
  const reasons=["RATE_QUERY","QUANTITY_QUERY","MISSING_POD","PO_REFERENCE_QUERY","SERVICE_QUERY","DUPLICATE_CHARGE"];
  const reasonWeights=[28,19,23,12,11,7];
  const chooseReason=()=>{let x=int(1,100);for(let i=0;i<reasons.length;i++){x-=reasonWeights[i];if(x<=0)return reasons[i]}return reasons[0]};
  for(const plan of plans){
    const customer=pick(customers),issued=ts(plan.day), due=issued+customer.payment_terms_days*DAY;
    const invoice_id=next("invoice","INV"), flagged=rand()<0.16, reason=flagged?chooseReason():"";
    let lines=[], firstLine=null, total=0, contested=0;
    const numLines=reason==="DUPLICATE_CHARGE"?int(2,3):int(1,3);
    const originalService=[];
    for(let k=0;k<numLines;k++){
      const dup=(k===1&&reason==="DUPLICATE_CHARGE"), qty=int(1,6), agreed=int(60,300)*100+pick([0,250,500,750]), service=id("SERVICE",seq.line+1);
      const po=dup?originalService[0].po_id:next("po","PO");
      const delivery=dup?originalService[0].delivery_id:next("delivery","DEL");
      const serviceId=dup?originalService[0].service_id:service;
      const actualQty=dup?originalService[0].quantity:(k===0&&reason==="QUANTITY_QUERY"?Math.max(1,qty-1):qty);
      const billedQty=dup?originalService[0].quantity:(k===0&&reason==="QUANTITY_QUERY"&&qty===1?2:qty);
      const baseRate=dup?originalService[0].agreed_rate_pence:agreed;
      const billedRate=(k===0&&reason==="RATE_QUERY")?baseRate+int(10,65)*100:baseRate;
      const serviceType=dup?originalService[0].service_type:pick(["Road freight","Handling","Storage","Accessorial"]);
      const serviceDate=issued-int(1,9)*DAY;
      if(!dup){
        add("purchase_orders",{po_id:po,service_id:serviceId,customer_key:customer.customer_key,agreed_quantity:actualQty,agreed_rate_pence:baseRate,currency:"GBP",approved_at:iso(serviceDate-int(1,5)*DAY),contract_version:"SIM-RATE-V1",service_type:serviceType});
        add("delivery_evidence",{delivery_id:delivery,service_id:serviceId,delivered_at:iso(serviceDate),delivered_quantity:actualQty,pod_status:(k===0&&reason==="MISSING_POD")?"MISSING_AT_INVOICE":"AVAILABLE",pod_available_at:(k===0&&reason==="MISSING_POD")?"":iso(serviceDate+int(10,180)),source_system:"SIM-TMS"});
        originalService.push({po_id:po,delivery_id:delivery,service_id:serviceId,quantity:billedQty,agreed_rate_pence:baseRate,service_type:serviceType});
      }
      const line=add("invoice_lines",{invoice_line_id:next("line","LINE"),invoice_id,service_id:serviceId,invoice_po_reference:(k===0&&reason==="PO_REFERENCE_QUERY")?"":po,delivery_reference:delivery,service_type:serviceType,invoiced_quantity:billedQty,invoiced_unit_rate_pence:billedRate,line_amount_pence:billedQty*billedRate,currency:"GBP"});
      if(k===0)firstLine=line;
      if(reason==="DUPLICATE_CHARGE"&&dup){firstLine=line;contested=line.line_amount_pence;}
      else if(k===0&&reason==="RATE_QUERY")contested=billedQty*(billedRate-baseRate);
      else if(k===0&&reason==="QUANTITY_QUERY")contested=(billedQty-actualQty)*billedRate;
      else if(k===0&&flagged&&reason!=="DUPLICATE_CHARGE")contested=line.line_amount_pence;
      total+=line.line_amount_pence;lines.push(line);
    }
    const invoice=add("invoices",{invoice_id,customer_key:customer.customer_key,issue_at:iso(issued),due_at:iso(due),currency:"GBP",invoice_amount_pence:total,cohort:plan.kind,source_system:"SIM-ERP"});
    meta.set(invoice_id,{issued,due,total,caseId:null});
    const open=issued+int(1,16)*DAY+int(0,180);
    let primary=null, resolvedAt=null, credit=0;
    if(flagged&&open<STOP){
      const dispute_id=next("dispute","CASE");const response=open+int(30,420);
      const start=open+int(480,600);
      const waiting=open+int(650,1000);
      const dur=int(2,18)+((reason==="MISSING_POD")?int(2,8):0); 
      const plannedFirst=open+dur*DAY+int(0,120), willResolve=rand()<0.90;
      const first=willResolve&&plannedFirst<STOP?plannedFirst:null;
      const reopen=first!==null&&rand()<0.13?first+int(2,7)*DAY+int(0,120):null;
      const actualReopen=reopen!==null&&reopen<STOP?reopen:null;
      const second=actualReopen===null?null:actualReopen+int(1,8)*DAY;
      resolvedAt=actualReopen!==null?(second<STOP&&rand()<0.88?second:null):first;
      const owner=pick(teamRoles);const sla=contested>=50000?"HIGH":"STANDARD";
      const escalation=rand()<0.22?open+int(2,5)*DAY:null;
      const responseDone=response<STOP?response:null;
      primary=add("disputes",{dispute_id,invoice_id,opened_at:iso(open),priority:sla,reported_reason:reason,owner_role:owner,contested_amount_pence:contested,currency:"GBP",first_response_at:iso(responseDone),first_resolved_at:iso(first),final_resolved_at:iso(resolvedAt),status:resolvedAt===null?"OPEN":"RESOLVED",closure_reason:resolvedAt===null?"":(["RATE_QUERY","QUANTITY_QUERY","DUPLICATE_CHARGE"].includes(reason)?"APPROVED_ADJUSTMENT":"EVIDENCE_ACCEPTED"),recorded_parent_dispute_id:"",source_system:"SIM-CASE"});
      caseMeta.set(dispute_id,{open,first,actualReopen,resolvedAt,duplicate:false});
      meta.get(invoice_id).caseId=dispute_id;
      add("disputed_lines",{dispute_id,invoice_line_id:firstLine.invoice_line_id,contested_amount_pence:contested,currency:"GBP"});
      event(dispute_id,open,"","OPEN","OPENED",reason,"Customer");msg(dispute_id,open,"INBOUND","DISPUTE_RECEIVED");
      event(dispute_id,open+10,"OPEN","ASSIGNED","ASSIGNED","",owner);
      event(dispute_id,response,"ASSIGNED","IN_PROGRESS","FIRST_RESPONSE","",owner);msg(dispute_id,response,"OUTBOUND","ACKNOWLEDGMENT");
      const waitEligible=waiting<STOP&&(first===null||waiting<first);
      if(waitEligible){event(dispute_id,waiting,"IN_PROGRESS","AWAITING_EVIDENCE","WAIT_STARTED","",owner);msg(dispute_id,waiting,"OUTBOUND","EVIDENCE_REQUEST");}
      const returned=waitEligible?(first!==null?Math.max(waiting+60,first-int(120,600)):(rand()<0.35?waiting+int(1,5)*DAY:null)):null;
      const got=returned!==null&&returned<STOP&&(first===null||returned<first);
      if(got){event(dispute_id,returned,"AWAITING_EVIDENCE","IN_PROGRESS","EVIDENCE_RECEIVED","",owner);msg(dispute_id,returned,"INBOUND","EVIDENCE_UPDATE");}
      if(escalation!==null&&escalation<STOP&&(first===null||escalation<first))event(dispute_id,escalation,got&&escalation>=returned?"IN_PROGRESS":waitEligible&&escalation>=waiting?"AWAITING_EVIDENCE":"IN_PROGRESS",got&&escalation>=returned?"IN_PROGRESS":waitEligible&&escalation>=waiting?"AWAITING_EVIDENCE":"IN_PROGRESS","ESCALATED","MANAGER_REVIEW","AR Manager");
      if(first!==null){event(dispute_id,first,got?"IN_PROGRESS":waitEligible?"AWAITING_EVIDENCE":"IN_PROGRESS","RESOLVED","RESOLVED",primary.closure_reason||"INITIAL_RESOLUTION",owner);msg(dispute_id,first,"OUTBOUND","INITIAL_RESOLUTION");}
      if(actualReopen!==null){event(dispute_id,actualReopen,"RESOLVED","REOPENED","REOPENED","CUSTOMER_FOLLOW_UP","Customer");msg(dispute_id,actualReopen,"INBOUND","FOLLOW_UP");}
      if(actualReopen!==null&&resolvedAt!==null){event(dispute_id,resolvedAt,"REOPENED","RESOLVED","RESOLVED",primary.closure_reason,owner);msg(dispute_id,resolvedAt,"OUTBOUND","FINAL_RESOLUTION");}
      const initialActivity=[[response-15,15,"ACKNOWLEDGE"],[start,int(14,48),"RECONCILE"],[start+90,int(8,28),"RETRIEVE_EVIDENCE"]];
      if(waitEligible)initialActivity.push([waiting-25,20,"REQUEST_EVIDENCE"]);
      if(got)initialActivity.push([returned+10,int(8,30),"REVIEW_EVIDENCE"]);
      if(actualReopen!==null)initialActivity.push([actualReopen+30,int(15,46),"REINVESTIGATE"]);
      if(resolvedAt!==null)initialActivity.push([resolvedAt-45,int(10,28),"CLOSE_CASE"]);
      let previousEnd=open;for(const [proposed,length,type] of initialActivity.sort((a,b)=>a[0]-b[0])){const t=Math.max(proposed,previousEnd);if(t>=open&&t+length<STOP){add("investigation_activity",{activity_id:next("activity","ACT"),dispute_id,owner_role:owner,activity_type:type,started_at:iso(t),ended_at:iso(t+length),active_minutes:length,source_system:"SIM-WORKLOG"});previousEnd=t+length;}}
      const po=originalService[0].po_id, line=firstLine;
      const podRow=r.delivery_evidence.find(d=>d.delivery_id===line.delivery_reference);
      if(reason==="MISSING_POD"&&got){podRow.pod_status="LATE_AVAILABLE";podRow.pod_available_at=iso(returned);}
      const poRecord=r.purchase_orders.find(p=>p.service_id===line.service_id);const refPO=poRecord.po_id;
      for(const [kind,reference,available] of [["INVOICE_LINE",line.invoice_line_id,issued],["PURCHASE_ORDER",refPO,Math.round((Date.parse(poRecord.approved_at)-base)/60000)],["DELIVERY_POD",line.delivery_reference,podRow.pod_available_at?Math.round((Date.parse(podRow.pod_available_at)-base)/60000):null]]){
        add("evidence_register",{evidence_id:next("doc","EVID"),dispute_id,invoice_line_id:line.invoice_line_id,evidence_type:kind,source_reference:reference,available_at:iso(available),status_at_cutoff:available===null||available>=STOP?"MISSING":"AVAILABLE",version:"V1"});
      }
      if(resolvedAt!==null&&["RATE_QUERY","QUANTITY_QUERY","DUPLICATE_CHARGE"].includes(reason)){credit=contested;allocation(invoice,resolvedAt+int(30,480),credit,"CREDIT_NOTE");if(r.adjustments.at(-1)?.invoice_id!==invoice_id)credit=0;}
      if(resolvedAt!==null&&rand()<0.36&&resolvedAt+DAY<STOP){add("feedback",{feedback_id:next("feedback","FB"),dispute_id,collected_at:iso(resolvedAt+DAY),satisfaction_score:int(resolvedAt-open>12*DAY?2:3,5),scale_max:5,channel:"SIM_SURVEY"});}
      if(rand()<0.065&&open+DAY<STOP&&(first===null||open+DAY<first)){
        const dupId=next("dispute","CASE"),dupOpen=open+int(90,360),dupClose=dupOpen+int(120,720);
        if(dupClose<STOP&&(first===null||dupClose<first)){
          const linked=rand()<0.78;
          add("disputes",{dispute_id:dupId,invoice_id,opened_at:iso(dupOpen),priority:sla,reported_reason:reason,owner_role:owner,contested_amount_pence:contested,currency:"GBP",first_response_at:iso(dupOpen+30),first_resolved_at:iso(dupClose),final_resolved_at:iso(dupClose),status:"RESOLVED",closure_reason:linked?"DUPLICATE_CLOSED":"MERGED_IN_REVIEW",recorded_parent_dispute_id:linked?dispute_id:"",source_system:"SIM-CASE"});
          caseMeta.set(dupId,{open:dupOpen,first:dupClose,actualReopen:null,resolvedAt:dupClose,duplicate:true});
          add("disputed_lines",{dispute_id:dupId,invoice_line_id:line.invoice_line_id,contested_amount_pence:contested,currency:"GBP"});
          event(dupId,dupOpen,"","OPEN","OPENED",reason,"Customer");msg(dupId,dupOpen,"INBOUND","DISPUTE_RECEIVED");
          event(dupId,dupOpen+30,"OPEN","IN_PROGRESS","FIRST_RESPONSE","",owner);event(dupId,dupClose,"IN_PROGRESS","RESOLVED","RESOLVED",linked?"DUPLICATE_CLOSED":"MERGED_IN_REVIEW",owner);
          add("investigation_activity",{activity_id:next("activity","ACT"),dispute_id:dupId,owner_role:owner,activity_type:"DUPLICATE_REVIEW",started_at:iso(dupOpen+30),ended_at:iso(dupOpen+49),active_minutes:19,source_system:"SIM-WORKLOG"});
        }
      }
    }
    const payDay=due+int(-8,23)*DAY+int(0,240);
    const payAt=Math.max(issued+DAY,payDay);
    if(primary){
      const undisputed=total-contested;
      allocation(invoice,payAt,undisputed);
      if(resolvedAt!==null){
        const paidRemaining=contested-credit;
        allocation(invoice,Math.max(payAt,resolvedAt+int(1,9)*DAY),paidRemaining);
      }
    }else if(rand()<0.018&&due+18*DAY<STOP){allocation(invoice,due+18*DAY,total,"WRITE_OFF");}
    else{allocation(invoice,payAt,total);}
  }
  const parse=s=>Math.round((Date.parse(s)-base)/60000);
  const sums=(arr,k)=>arr.reduce((s,x)=>s+Number(x[k]||0),0);
  const paymentsBy=new Map(),adjustmentsBy=new Map();
  for(const x of r.payments){const a=paymentsBy.get(x.invoice_id)||[];a.push(x);paymentsBy.set(x.invoice_id,a)}
  for(const x of r.adjustments){const a=adjustmentsBy.get(x.invoice_id)||[];a.push(x);adjustmentsBy.set(x.invoice_id,a)}
  const balance=(iv,cut)=>{if(parse(iv.issue_at)>=cut)return 0;return iv.invoice_amount_pence-(paymentsBy.get(iv.invoice_id)||[]).filter(p=>parse(p.applied_at)<cut).reduce((s,p)=>s+p.amount_pence,0)-(adjustmentsBy.get(iv.invoice_id)||[]).filter(p=>parse(p.posted_at)<cut).reduce((s,p)=>s+p.amount_pence,0)};
  for(const cut of [0,STOP]){
    for(const iv of r.invoices){const bal=balance(iv,cut);if(bal>0){const overdueDays=Math.max(0,Math.floor((cut-parse(iv.due_at))/DAY));add("ar_snapshots",{snapshot_at:iso(cut),invoice_id:iv.invoice_id,customer_key:iv.customer_key,due_at:iv.due_at,outstanding_pence:bal,currency:"GBP",aging_band:parse(iv.due_at)>=cut?"NOT_DUE":overdueDays<=30?"01_30":overdueDays<=60?"31_60":"61_PLUS"});}}
  }
  for(const [priority,response,resolution] of [["HIGH",4,72],["STANDARD",8,168]])add("sla_policies",{policy_id:`SIM-SLA-${priority}`,priority,effective_from:"2026-09-01",effective_to:"",response_target_hours:response,resolution_target_hours:resolution,calendar_basis:"ELAPSED_HOURS",policy_note:"Fictional practice parameters"});
  const statusAt=(c,cut)=>c.open<cut&&(c.first===null||c.first>=cut||(c.actualReopen!==null&&c.actualReopen<cut&&(c.resolvedAt===null||c.resolvedAt>=cut)));
  for(let d=0;d<90;d++){
    const start=d*DAY,end=(d+1)*DAY,dow=new Date(base+d*86400000).getUTCDay();
    const cs=[...caseMeta.values()];add("daily_workload",{day:date(d),team_id:"SIM-AR-TEAM",staffed_hours:dow===0||dow===6?8:40,opening_open_cases:cs.filter(c=>statusAt(c,start)).length,cases_created:cs.filter(c=>c.open>=start&&c.open<end).length,resolution_events:r.dispute_events.filter(e=>e.event_type==="RESOLVED"&&parse(e.event_at)>=start&&parse(e.event_at)<end).length,reopening_events:cs.filter(c=>c.actualReopen!==null&&c.actualReopen>=start&&c.actualReopen<end).length,closing_open_cases:cs.filter(c=>statusAt(c,end)).length,active_minutes_recorded:r.investigation_activity.filter(a=>parse(a.started_at)>=start&&parse(a.started_at)<end).reduce((s,a)=>s+a.active_minutes,0)});
  }
  const initiatives=[
    ["SIM-INIT-01","Central accounting ledger","2026-06-01","2026-08-15","IMPLEMENTED","Consolidate invoice and payment reporting","No measured comparable before/after outcome in fixture"],
    ["SIM-INIT-02","Standardize intake and routing","2026-07-01","2026-09-01","IMPLEMENTED","Standard reason capture and ownership","No adoption or effect estimate in fixture"],
    ["SIM-INIT-03","Shared dispute tracker","2026-08-01","2026-09-15","IMPLEMENTED","Track open disputes across teams","No measured comparable outcome in fixture"],
    ["SIM-INIT-04","Payment reminders","2026-08-15","2026-09-15","IMPLEMENTED","Reduce manual reminder work","No isolated dispute impact in fixture"],
    ["SIM-INIT-05","Escalation process","2026-09-01","2026-09-20","IMPLEMENTED","Clarify management review","No measured comparable outcome in fixture"],
    ["SIM-INIT-06","Staff process training","2026-09-20","2026-10-10","IMPLEMENTED","Improve process understanding","No measured comparable outcome in fixture"]];
  const narratives=["Improved posting and visibility; dispute reconciliation still split across sources","More consistent intake and assignment; investigation remains manual","Shared tracking is available; manual updates and data timeliness remain constraints","Routine reminders reduce follow-up work; contested amounts still need investigation","Escalation ownership clarified; cross-team waiting persists","Procedures understood more consistently; resolution remains dependent on experience"];for(const [i,[initiative_id,name,start_date,end_date,status,objective,outcome_evidence_status]] of initiatives.entries())add("improvement_initiatives",{initiative_id,name,start_date,end_date,status,objective,reported_qualitative_outcome:narratives[i],outcome_evidence_status,provenance:"SYNTHETIC_SCENARIO"});
  for(const [system_id,system_label,owner_role,entity,key] of [
    ["SIM-ERP","Fictional accounting/AR ledger","Financial Controller","invoices; invoice_lines; payments; adjustments; ar_snapshots","invoice_id"],
    ["SIM-ORDER","Fictional purchase order/rate register","Operations Manager","purchase_orders","po_id / service_id"],
    ["SIM-TMS","Fictional freight delivery register","Operations Manager","delivery_evidence","delivery_id / service_id"],
    ["SIM-CASE","Fictional dispute case manager","Head of AR","disputes; dispute_events; disputed_lines; evidence_register","dispute_id"],
    ["SIM-WORKLOG","Fictional activity and workload tracker","Head of AR","investigation_activity; daily_workload","dispute_id / day"],
    ["SIM-COMMS","Fictional communications metadata log","Finance Operations Manager","communications","dispute_id"],
    ["SIM-SURVEY","Fictional customer feedback log","Finance Operations Manager","feedback","dispute_id"]])add("systems_inventory",{system_id,system_label,owner_role,logical_entities:entity,link_key:key,fixture_delivery_format:"CSV",actual_api_capability:"NOT_APPLICABLE_SIMULATION"});
  const checks=[];function check(name,condition,detail=""){checks.push({name,pass:!!condition,detail});if(!condition)throw Error(`Validation failed: ${name}: ${detail}`);}
  const uniq=(a,k)=>new Set(a.map(x=>x[k])).size===a.length&&a.every(x=>x[k]!==""&&x[k]!==null);
  const keys={invoices:"invoice_id",invoice_lines:"invoice_line_id",purchase_orders:"po_id",delivery_evidence:"delivery_id",customers:"customer_key",disputes:"dispute_id",dispute_events:"event_id",investigation_activity:"activity_id",evidence_register:"evidence_id",communications:"communication_id",payments:"allocation_id",adjustments:"adjustment_id",feedback:"feedback_id",labor_cost_rates:"rate_id",improvement_initiatives:"initiative_id",systems_inventory:"system_id",daily_workload:"day",sla_policies:"policy_id"};
  for(const [table,k] of Object.entries(keys))check(`${table} unique ${k}`,uniq(r[table],k),`${r[table].length} rows`);
  const ref=(from,col,to,pk,allowBlank=false)=>{const ids=new Set(r[to].map(x=>x[pk]));check(`${from}.${col} links to ${to}.${pk}`,r[from].every(x=>allowBlank&&x[col]===""||ids.has(x[col])));};
  ref("invoices","customer_key","customers","customer_key");ref("invoice_lines","invoice_id","invoices","invoice_id");ref("invoice_lines","invoice_po_reference","purchase_orders","po_id",true);ref("invoice_lines","delivery_reference","delivery_evidence","delivery_id");
  ref("invoice_lines","service_id","purchase_orders","service_id");ref("invoice_lines","service_id","delivery_evidence","service_id");ref("disputes","invoice_id","invoices","invoice_id");ref("disputes","recorded_parent_dispute_id","disputes","dispute_id",true);
  for(const a of ["disputed_lines","dispute_events","investigation_activity","evidence_register","communications","feedback"])ref(a,"dispute_id","disputes","dispute_id");
  ref("disputed_lines","invoice_line_id","invoice_lines","invoice_line_id");ref("evidence_register","invoice_line_id","invoice_lines","invoice_line_id");for(const a of ["payments","adjustments","ar_snapshots"])ref(a,"invoice_id","invoices","invoice_id");
  const lineMap=new Map(r.invoice_lines.map(l=>[l.invoice_line_id,l])),invMap=new Map(r.invoices.map(i=>[i.invoice_id,i])),caseMap=new Map(r.disputes.map(c=>[c.dispute_id,c]));
  check("Disputed line belongs to case invoice",r.disputed_lines.every(x=>lineMap.get(x.invoice_line_id).invoice_id===caseMap.get(x.dispute_id).invoice_id));
  check("Line amount exact integer",r.invoice_lines.every(x=>x.line_amount_pence===x.invoiced_quantity*x.invoiced_unit_rate_pence&&Number.isInteger(x.line_amount_pence)));
  const lineTotal=new Map();for(const l of r.invoice_lines)lineTotal.set(l.invoice_id,(lineTotal.get(l.invoice_id)||0)+l.line_amount_pence);
  check("Invoice headers reconcile to line totals",r.invoices.every(x=>lineTotal.get(x.invoice_id)===x.invoice_amount_pence));
  check("Disputed line amount <= invoiced line amount",r.disputed_lines.every(x=>x.contested_amount_pence>0&&x.contested_amount_pence<=lineMap.get(x.invoice_line_id).line_amount_pence));
  check("Case contested amount equals bridge sum",r.disputes.every(c=>r.disputed_lines.filter(x=>x.dispute_id===c.dispute_id).reduce((s,x)=>s+x.contested_amount_pence,0)===c.contested_amount_pence));
  check("Payment and adjustment timestamps after invoice issue",r.payments.every(x=>parse(x.applied_at)>=parse(invMap.get(x.invoice_id).issue_at))&&r.adjustments.every(x=>parse(x.posted_at)>=parse(invMap.get(x.invoice_id).issue_at)));
  check("No overallocated invoice",r.invoices.every(x=>balance(x,STOP)>=0));
  check("No cases before issuance",r.disputes.every(x=>parse(x.opened_at)>=parse(invMap.get(x.invoice_id).issue_at)));
  const ordered=[...r.dispute_events].sort((a,b)=>a.dispute_id.localeCompare(b.dispute_id)||a.event_at.localeCompare(b.event_at)||a.event_id.localeCompare(b.event_id));
  const states=new Map();
  for(const e of ordered){const prior=states.get(e.dispute_id)||"";checkEvent(e,prior);states.set(e.dispute_id,e.to_status);}
  function checkEvent(e,prior){if(e.from_status!==prior)throw Error(`Lifecycle discontinuity ${e.event_id} ${e.dispute_id}: expected ${prior}, got ${e.from_status}`);}
  check("Lifecycle continuity for all events",true,`${ordered.length} events`);
  check("Final case state agrees with lifecycle",r.disputes.every(c=>c.status==="RESOLVED"?states.get(c.dispute_id)==="RESOLVED":states.get(c.dispute_id)!=="RESOLVED"));
  check("No future events/activity/payments/adjustments",r.dispute_events.every(e=>parse(e.event_at)<STOP)&&r.investigation_activity.every(x=>parse(x.ended_at)<STOP)&&r.payments.every(x=>parse(x.applied_at)<STOP)&&r.adjustments.every(x=>parse(x.posted_at)<STOP));
  check("Activity duration exact and starts after case opening",r.investigation_activity.every(a=>parse(a.ended_at)-parse(a.started_at)===a.active_minutes&&parse(a.started_at)>=parse(caseMap.get(a.dispute_id).opened_at)));
  const actGroup=new Map();for(const a of r.investigation_activity){const g=actGroup.get(a.dispute_id)||[];g.push(a);actGroup.set(a.dispute_id,g)}check("Activity intervals do not overlap within each case",[...actGroup.values()].every(g=>g.sort((a,b)=>a.started_at.localeCompare(b.started_at)).every((a,i)=>i===0||g[i-1].ended_at<=a.started_at)));check("Worklog roles have cost-rate coverage",r.investigation_activity.every(a=>r.labor_cost_rates.some(rate=>rate.owner_role===a.owner_role)));check("90 day daily reporting coverage",r.daily_workload.length===90&&r.daily_workload[0].day==="2026-10-02"&&r.daily_workload.at(-1).day==="2026-12-30");
  check("Window invoice count exact",r.invoices.filter(i=>i.cohort==="WINDOW").length===N);
  const opening=sums(r.ar_snapshots.filter(x=>x.snapshot_at===iso(0)),"outstanding_pence"),closing=sums(r.ar_snapshots.filter(x=>x.snapshot_at===iso(STOP)),"outstanding_pence");
  const issued=sums(r.invoices.filter(i=>parse(i.issue_at)>=0&&parse(i.issue_at)<STOP),"invoice_amount_pence");
  const paid=sums(r.payments.filter(x=>parse(x.applied_at)>=0),"amount_pence");
  const credits=sums(r.adjustments.filter(x=>parse(x.posted_at)>=0&&x.adjustment_type==="CREDIT_NOTE"),"amount_pence");
  const writeoffs=sums(r.adjustments.filter(x=>parse(x.posted_at)>=0&&x.adjustment_type==="WRITE_OFF"),"amount_pence");
  check("Opening AR + billed - payments - credits - writeoffs = closing AR",opening+issued-paid-credits-writeoffs===closing,`Pence residual ${opening+issued-paid-credits-writeoffs-closing}`);
  check("Daily case flow reconciles",r.daily_workload.every(d=>d.opening_open_cases+d.cases_created+d.reopening_events-d.resolution_events===d.closing_open_cases));
  const stats={seed:SEED,window_invoices:N,lookback_invoices:PRE,window_cases:r.disputes.filter(x=>parse(x.opened_at)>=0).length,case_rows:r.disputes.length,opening_ar_pence:opening,issued_pence:issued,payments_pence:paid,credit_notes_pence:credits,writeoffs_pence:writeoffs,closing_ar_pence:closing,closing_overdue_pence:sums(r.ar_snapshots.filter(s=>s.snapshot_at===iso(STOP)&&s.aging_band!=="NOT_DUE"),"outstanding_pence"),rows:Object.fromEntries(Object.entries(r).map(([k,v])=>[k,v.length])),total_checks:checks.length,all_checks_passed:checks.every(x=>x.pass)};
  const csvEscape=x=>{const s=String(x??"");return /[",\r\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s};
  function csv(rows){const cols=Object.keys(rows[0]||{});return cols.join(",")+"\n"+rows.map(x=>cols.map(k=>csvEscape(x[k])).join(",")).join("\n")+"\n";}
  const files=Object.fromEntries(Object.entries(r).map(([k,v])=>[`${k}.csv`,csv(v)]));
  return {files,stats,checks};
}
const args=process.argv.slice(2);
const i=args.indexOf("--output");
if(i===-1||!args[i+1]||!args.includes("--authorized-by-pm"))throw new Error("Usage requires explicit PM authorization: node GENERATE_FIXTURE.mjs --authorized-by-pm --output <new-empty-directory>");
const outDir=path.resolve(args[i+1]);
if(fs.existsSync(outDir)&&fs.readdirSync(outDir).length)throw new Error("Refusing to overwrite an existing dataset");
fs.mkdirSync(outDir,{recursive:true});
const fixture=buildFixture();
for(const [name,content] of Object.entries(fixture.files))fs.writeFileSync(path.join(outDir,name),content,{flag:"wx",encoding:"utf8"});
console.log(JSON.stringify(fixture.stats,null,2));
