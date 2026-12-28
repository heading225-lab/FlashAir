/* Flash Air – Rotationsplanung: Umläufe, Störungen, Annullierungen und Lösungsvorschläge */
const WIDE=['B789','A359','B77W','A388'];
const AVH=t=>WIDE.includes(t)?16:t==='A21X'?14:11,WK=13;
const WOPT=[1,2,3,4,5,6,7,10,14,21,28,35,42,56,70,84,98,112,126,140];
const wopts=d=>WOPT.filter(x=>x<=fmax(d)*7);
const wLabel=w=>!w?'keine Flüge':w%7===0?(w===7?'täglich':(w/7)+'× täglich'):w+'× pro Woche';
const canFly=(p,id)=>TYPES[p.t].range>=CITY[id].d;
const OPSM={
 manual:{n:'Manuell',fee:s=>0,d:'Du planst jeden Umlauf selbst. Störungen fängst du nur durch eigenes Umplanen auf – sonst werden Flüge annulliert.'},
 semi:{n:'Halbautomatisch',fee:s=>.3,d:'Du planst selbst. Das System erkennt Lücken, Überlastungen und Störungen und schlägt Lösungen vor, die du mit einem Klick übernimmst.'}};
const opsMode=s=>{const m=s.ops&&s.ops.mode;return OPSM[m]?m:'manual'};
const COMP=d=>d<1500?250:d<3500?400:600;

function sched(s){
 const R={},P={},dis=s.disr||[];
 for(const id in s.routes){R[id]={W:0,cov:0,uses:[]}}
 for(const p of s.fleet){if(p.wait)continue;for(const id in p.rot||{})if(R[id]&&!s.routes[id].out&&canFly(p,id)&&p.rot[id]>0)R[id].W+=p.rot[id]}
 for(const id in s.routes)s.routes[id].w=R[id].W;
 for(const p of s.fleet){if(p.wait)continue;const t=TYPES[p.t];let aw=0;
  for(const x of dis)if(x.k==='aog'&&x.p===p.id&&x.fix!=='wet')aw+=x.weeks;
  const full=7*AVH(p.t),H=full*(1-Math.min(WK,aw)/WK);let used=0;const rot={};
  for(const id in p.rot||{}){if(!R[id]||!R[id].W||!canFly(p,id)||!(p.rot[id]>0))continue;rot[id]=p.rot[id];used+=p.rot[id]*rotH(t,CITY[id].d)}
  for(const x of dis)if(x.k==='aog'&&x.fix==='res'&&x.res===p.id){const q=s.fleet.find(z=>z.id===x.p);if(q)for(const id in q.rot||{}){if(!R[id]||!canFly(p,id))continue;const add=q.rot[id]*x.weeks/WK;rot[id]=(rot[id]||0)+add;used+=add*rotH(t,CITY[id].d)}}
  const sc=used>H?H/used:1;P[p.id]={H,used,sc,rot,full};
  for(const id in rot)R[id].cov+=rot[id]*sc}
 for(const id in R){const x=R[id];x.flown=Math.min(x.W,x.cov);x.k=x.cov?x.flown/x.cov:0;x.gap=Math.max(0,x.W-x.cov)}
 for(const pid in P)for(const id in P[pid].rot){const f=P[pid].rot[id]*P[pid].sc*R[id].k;if(f>1e-6)R[id].uses.push([+pid,f])}
 return {R,P};
}
const freeH=(SC,p)=>{const x=SC.P[p.id];return x?Math.max(0,x.H-x.used):0};

function autoPlan(s,keep,only){
 const fl=s.fleet.filter(p=>!p.wait);
 for(const p of s.fleet){p.rot=p.rot||{};for(const id in p.rot)if(!s.routes[id]||s.routes[id].out||!canFly(p,id)||!(p.rot[id]>0))delete p.rot[id]}
 if(!keep)for(const p of fl)p.rot={};
 if(keep){const SC=sched(s);for(const p of fl){const x=SC.P[p.id];if(x&&x.sc<1)for(const id in p.rot){p.rot[id]=Math.floor(p.rot[id]*x.sc+1e-9);if(!p.rot[id])delete p.rot[id]}}}
 const ids=(only?[only]:Object.keys(s.routes)).filter(id=>s.routes[id]&&!s.routes[id].out).sort((a,b)=>CITY[b].d-CITY[a].d);
 for(const id of ids){const c=CITY[id],w=s.routes[id].w||0;if(!w)continue;
  const want=CAL.demx*c.dem*1000*SEAS[s.q%4]*.3/(w*WK*2);
  for(let g=0;g<30;g++){const SC=sched(s);let need=Math.round(SC.R[id].gap*10)/10;if(need<.5)break;
   const cand=fl.filter(p=>canFly(p,id)&&freeH(SC,p)>=rotH(TYPES[p.t],c.d)-1e-9);if(!cand.length)break;
   cand.sort((a,b)=>((b.rot[id]?1:0)-(a.rot[id]?1:0))||(Math.abs(TYPES[a.t].seats-want)-Math.abs(TYPES[b.t].seats-want))||(freeH(SC,b)-freeH(SC,a)));
   const p=cand[0],n=Math.min(Math.ceil(need),Math.floor(freeH(SC,p)/rotH(TYPES[p.t],c.d)+1e-9));if(n<1)break;p.rot[id]=(p.rot[id]||0)+n}}
}

function genDisr(s){const L=[];let k=0;
 for(const p of s.fleet){if(p.wait)continue;if(rnd()<.04+[.07,0,-.025][s.mnt]+p.age/600)L.push({id:++k,k:'aog',p:p.id,weeks:1+Math.floor(rnd()*4)})}
 if(rnd()<.22)L.push({id:++k,k:'crew',frac:.06});
 if(rnd()<[.5,.1,.1,.3][s.q%4])L.push({id:++k,k:'wx',frac:.04});
 return L}
const pName=p=>p?TYPES[p.t].n+' #'+p.id:'Flugzeug';
function disrText(s,x){const p=s.fleet.find(z=>z.id===x.p);
 return x.k==='aog'?[`Technischer Ausfall: ${pName(p)}`,`Ungeplante Reparatur – das Flugzeug steht ${x.weeks} ${x.weeks>1?'Wochen':'Woche'} am Boden. Ohne Ersatz fallen seine Flüge in dieser Zeit aus.`]
  :x.k==='crew'?['Crew-Engpass Kurz- und Mittelstrecke','Krankheitswelle beim Kabinenpersonal: Ohne Gegenmaßnahme fallen rund 6 % der Europa-Flüge aus.']
  :['Winterwetter am Drehkreuz','Schnee und Enteisung in Zürich: Ohne Puffer fallen rund 4 % aller Flüge aus und die Pünktlichkeit sinkt.']}
function fixOpts(s,x){const o=[];
 if(x.k==='aog'){const p=s.fleet.find(z=>z.id===x.p);if(!p)return o;const save=x.fix;x.fix=null;const SC=sched(s);x.fix=save;
  const lost=(SC.P[p.id]?SC.P[p.id].used:0)*x.weeks/WK;
  const ok=s.fleet.filter(q=>q!==p&&!q.wait&&Object.keys(p.rot||{}).every(id=>!s.routes[id]||canFly(q,id))&&freeH(SC,q)>=lost).sort((a,b)=>freeH(SC,b)-freeH(SC,a));
  const rv=ok.find(q=>q.reserve),fc=ok.find(q=>!q.reserve);
  if(lost<.01)o.push({fix:'acc',cost:0,t:'Keine Maßnahme nötig – das Flugzeug fliegt derzeit nichts.'});
  else{if(rv)o.push({fix:'res',res:rv.id,cost:0,t:`Reserveflugzeug ${pName(rv)} springt ein (kostenlos)`});
   if(fc)o.push({fix:'res',res:fc.id,cost:0,t:`Freie Kapazität: ${pName(fc)} fliegt die Flüge zusätzlich (kostenlos)`});
   o.push({fix:'wet',cost:Math.round(x.weeks*TYPES[p.t].price*.006*100)/100,t:`Ersatzflugzeug im Wet-Lease`});
   o.push({fix:'acc',cost:0,t:'Flüge annullieren'})}}
 else if(x.k==='crew'){o.push({fix:'ot',cost:Math.max(.2,Math.round(.04*s.fleet.filter(p=>!WIDE.includes(p.t)).length*100)/100),t:'Überstunden und Bereitschaftscrews bezahlen'});o.push({fix:'acc',cost:0,t:'Flüge annullieren'})}
 else{o.push({fix:'buf',cost:.5,t:'Zusätzliche Enteisung und Reservecrews'});o.push({fix:'acc',cost:0,t:'Annullierungen in Kauf nehmen'})}
 return o}
function applyFix(s,x,o){x.fix=o.fix;x.cost=o.cost;if(o.res)x.res=o.res;else delete x.res}
function autoOps(s){if(opsMode(s)!=='auto')return;const dis=s.disr||[];
 for(const x of dis){x.fix=null;x.cost=0;delete x.res}
 autoPlan(s,false);
 for(const x of dis){if(x.k==='aog'){const SC=sched(s),p=s.fleet.find(z=>z.id===x.p);const hit=p&&Object.keys(p.rot||{}).some(id=>SC.R[id]&&SC.R[id].gap>.5);
   if(hit){const o=fixOpts(s,x),r=o.find(v=>v.fix==='res')||o.find(v=>v.fix==='wet');if(r)applyFix(s,x,r);autoPlan(s,true)}else{x.fix='plan';x.cost=0}}
  else applyFix(s,x,fixOpts(s,x)[0])}
}
function problems(s){const SC=sched({...s,disr:[]}),L=[],m=opsMode(s);
 for(const x of s.disr||[]){const [t,d]=disrText(s,x);L.push({kind:'dis',x,t,d,done:!!x.fix})}
 for(const id in SC.R){const g=SC.R[id].gap;if(g>.05)L.push({kind:'gap',id,t:`${CITY[id].n}: ${nf(g,g%1?1:0)} Flüge pro Woche ohne Flugzeug`,d:'Diese Flüge sind verkauft, aber nicht eingeplant. Sie werden annulliert – mit Entschädigungen und Rufschaden.',gap:g})}
 for(const p of s.fleet){const x=SC.P[p.id];if(x&&x.sc<.999)L.push({kind:'over',p,pid:p.id,t:`${pName(p)} ist überplant`,d:`Geplant ${nf(x.used,0)} h, verfügbar ${nf(x.H,0)} h pro Woche. Was nicht passt, fällt aus.`})}
 return L}

/* Vorschläge: nur freie Kapazität und Reserveflugzeuge, bestehende Umläufe bleiben unverändert */
const baseSC=s=>sched({...s,disr:[]});
function gapPlan(s,id,res){const SC=baseSC(s),c=CITY[id];let need=Math.ceil(SC.R[id].gap-1e-9);const out=[];
 const fl=s.fleet.filter(p=>!p.wait&&canFly(p,id)&&(res?!!p.reserve:!p.reserve)).sort((a,b)=>(((b.rot||{})[id]?1:0)-((a.rot||{})[id]?1:0))||(freeH(SC,b)-freeH(SC,a)));
 for(const p of fl){if(need<=0)break;const n=Math.min(need,Math.floor(freeH(SC,p)/rotH(TYPES[p.t],c.d)+1e-9));if(n>0){out.push([p,n]);need-=n}}
 return out}
function applyPlan(s,id,pl){for(const [p,n] of pl){p.rot=p.rot||{};p.rot[id]=(p.rot[id]||0)+n;delete p.reserve}}
const sumN=pl=>pl.reduce((a,x)=>a+x[1],0),names=pl=>pl.map(x=>pName(x[0])).join(', ');
function gapOpts(s,id){const SC=baseSC(s),x=SC.R[id],need=Math.ceil(x.gap-1e-9),o=[];
 const f=gapPlan(s,id,false);if(f.length)o.push({t:`Freie Kapazität nutzen: ${names(f)} – ${sumN(f)} von ${need} Flügen`,run:()=>applyPlan(s,id,f)});
 const r=gapPlan(s,id,true);if(r.length)o.push({t:`Reserveflugzeug einsetzen: ${names(r)} – ${sumN(r)} von ${need} Flügen`,run:()=>applyPlan(s,id,r)});
 const nw=Math.floor(x.cov+1e-9);
 if(nw!=null&&nw<x.W)o.push({t:`Frequenz auf ${wLabel(nw)} senken`,run:()=>{let k=x.W-nw,g=0;while(k>0&&g++<200){if(removeFlight(s,id))break;k--}}});
 return o}
function overPlan(s,p,res){const SC=baseSC(s),x=SC.P[p.id];if(!x)return [];let over=x.used-x.H;const free={},mv={};
 for(const q of s.fleet)free[q.id]=freeH(SC,q);
 for(const id of Object.keys(p.rot||{}).sort((a,b)=>CITY[b].d-CITY[a].d)){let left=p.rot[id];
  while(over>1e-6&&left>0){const q=s.fleet.find(q=>q!==p&&!q.wait&&canFly(q,id)&&(res?!!q.reserve:!q.reserve)&&free[q.id]>=rotH(TYPES[q.t],CITY[id].d)-1e-9);if(!q)break;
   free[q.id]-=rotH(TYPES[q.t],CITY[id].d);over-=rotH(TYPES[p.t],CITY[id].d);left--;const k=q.id+'|'+id;mv[k]=(mv[k]||0)+1}}
 return Object.entries(mv).map(([k,n])=>{const [qid,id]=k.split('|');return {q:s.fleet.find(z=>z.id==qid),id,n}})}
function applyMoves(s,p,mv){for(const m of mv){p.rot[m.id]-=m.n;if(p.rot[m.id]<=0)delete p.rot[m.id];m.q.rot=m.q.rot||{};m.q.rot[m.id]=(m.q.rot[m.id]||0)+m.n;delete m.q.reserve}}
function overOpts(s,p){const o=[],f=overPlan(s,p,false),r=overPlan(s,p,true),lbl=mv=>mv.map(m=>`${m.n}× ${CITY[m.id].n} an ${pName(m.q)}`).join(', ');
 if(f.length)o.push({t:`Auf freie Kapazität verschieben: ${lbl(f)}`,run:()=>applyMoves(s,p,f)});
 if(r.length)o.push({t:`Reserveflugzeug einsetzen: ${lbl(r)}`,run:()=>applyMoves(s,p,r)});
 o.push({t:'Überzählige Flüge streichen',run:()=>{const x=baseSC(s).P[p.id];for(const id in p.rot){p.rot[id]=Math.floor(p.rot[id]*x.sc+1e-9);if(!p.rot[id])delete p.rot[id]}}});
 return o}

/* Planung: Strecken-Frequenz = Summe der eingeplanten Umläufe */
const planFree=(SC,p)=>{const x=SC.P[p.id];return x?Math.max(0,x.full-x.used):0};
function addFlight(s,id,pid){const SC=baseSC(s),c=CITY[id];let p=pid!=null?s.fleet.find(z=>z.id==pid):null;
 if(!p){const want=CAL.demx*c.dem*1000*SEAS[s.q%4]*.3/(((s.routes[id].w||0)+1)*WK*2);
  const cand=s.fleet.filter(q=>!q.wait&&!q.reserve&&canFly(q,id)&&planFree(SC,q)>=rotH(TYPES[q.t],c.d)-1e-9);
  cand.sort((a,b)=>(((b.rot||{})[id]?1:0)-((a.rot||{})[id]?1:0))||(Math.abs(TYPES[a.t].seats-want)-Math.abs(TYPES[b.t].seats-want))||(planFree(SC,b)-planFree(SC,a)));p=cand[0]}
 if(!p)return 'Kein Flugzeug mit freien Stunden und genug Reichweite. Kaufe, lease oder nimm Flüge von einer anderen Strecke weg.';
 if(p.wait)return pName(p)+' ist noch nicht ausgeliefert.';
 if(!canFly(p,id))return 'Reichweite zu gering.';
 if(planFree(SC,p)<rotH(TYPES[p.t],c.d)-1e-9)return pName(p)+' hat keine freien Stunden mehr.';
 p.rot=p.rot||{};p.rot[id]=(p.rot[id]||0)+1;delete p.reserve;return ''}
function removeFlight(s,id,pid){let p=pid!=null?s.fleet.find(z=>z.id==pid):null;
 if(!p)p=s.fleet.filter(q=>(q.rot||{})[id]>0).sort((a,b)=>(TYPES[b.t].seats-TYPES[a.t].seats)||(b.rot[id]-a.rot[id]))[0];
 if(!p||!(p.rot||{})[id])return 'Auf dieser Strecke ist kein Flug eingeplant.';p.rot[id]--;if(!p.rot[id])delete p.rot[id];return ''}
function openIssues(s){const SC=sched(s),L=[];
 for(const x of s.disr||[])if(!x.fix){const [t]=disrText(s,x);L.push(t)}
 for(const id in SC.R){const g=SC.R[id].gap;if(g>.05&&!(s.disr||[]).some(x=>x.fix==='acc'))L.push(`${CITY[id].n}: ${nf(g,g%1?1:0)} Flüge pro Woche ohne Flugzeug`)}
 return L}
