/* Flash Air – Wirtschaftsmodell: Nachfrage, Kapazität, Umsteiger, Kosten, Kennzahlen */
var CAL={fare:.85,demx:1.4,ovp:.45,dep:.012};
const fare=d=>(30+2.7*d**.6)*CAL.fare;
const trips=(t,d)=>Math.floor(UTIL/(2*d/t.speed+TURN));
const rotH=(t,d)=>2*d/t.speed+TURN,fref=d=>d<1500?4:d<3000?2:1,fmax=d=>d<1500?20:d<3000?10:4;
const pval=p=>p.own?TYPES[p.t].price*.985**p.age:0;
const fleetVal=s=>s.fleet.reduce((a,p)=>a+pval(p),0);
const limit=s=>Math.round(.5*fleetVal(s)+15+(s.xc||0));
function value(s){const h=s.hist.slice(-4),avg=h.length?h.reduce((a,x)=>a+x.profit,0)/h.length:0;return (s.cash-s.debt+fleetVal(s)+5*Math.max(0,avg))*s.own}
function pairK(a,b){const la=a.d>3000,lb=b.d>3000;if(la!==lb)return .15;if(la&&lb)return .08;return a.d+b.d>1400?.06:0}
function sim(s){
 const q=s.q%4,m=s.mods||{},P=s.perks||{},Cm=s.camp||{};
 const SC=sched(s),byId=Object.fromEntries(s.fleet.map(p=>[p.id,p])),dis=s.disr||[];
 let ha=0,hf=0;for(const pid in SC.P){ha+=SC.P[pid].full;hf+=Math.min(SC.P[pid].used,SC.P[pid].H)}
 const util=ha?hf/ha:0,soft=util<.8||s.fleet.some(p=>p.reserve&&!p.wait)?.5:1;
 const cxF=c=>{let x=0;for(const d of dis){if(d.k==='crew'&&c.d<3000)x+=d.fix==='ot'?0:d.frac*soft;if(d.k==='wx')x+=d.fix==='buf'?.01:d.frac*soft}return x};
 let cancT=0,schedT=0,cancC=0;
 const act=Object.keys(s.routes).filter(id=>s.routes[id].out||SC.R[id].cov>0);
 const brandF=.8+s.brand/100*.5;
 const attr=(Math.max(s.rep,5)/50)**.6*SVC[s.svc].f*brandF*(P.ffp?1.08:1)*(1+.015*Math.min(act.length,20));
 const cf=P.ffp?.85:1,ev=c=>((P.jvna&&rgn(c.id)==='am')||(P.jvas&&rgn(c.id)==='as')?1.2:1)*(m.all||1)*(c.d<3000?(m.short||1):1)*(c.l?(m.leisure||1)*(Cm.social?1.1:1):1)*((m.city||{})[c.id]||1)*(Cm.promo&&s.promo===c.id?1.35:1)*(c.d>3000&&P.lounge?1.1:1);
 const pfix=p=>{const t=TYPES[p.t];return [t.maint*MNT[s.mnt].m*(1+p.age/80),p.own?0:t.price*.03]};
 const R={};let acmi=0;
 for(const id in s.routes){const c=CITY[id],r=s.routes[id],x=SC.R[id],cx=r.out?0:cxF(c);
  let cap=0,fl=0,cr=0,fx=0,cc=0,kg=0,sf=0;
  for(const [pid,f] of x.uses){const p=byId[pid],t=TYPES[p.t],fe=f*(1-cx)*WK,P2=SC.P[pid];cap+=fe*2*t.seats;cc+=fe*2*t.cargo;kg+=fe*2*c.d*t.burn;cr+=fe*rotH(t,c.d)*t.crew*s.crewM;sf+=f*t.seats;
   const fh=P2.used*P2.sc,[a,b]=pfix(p);fx+=(a+b)*(fh?Math.min(1,f*rotH(t,c.d)/fh):0)}
  const canc=r.out?0:(x.gap+x.flown*cx)*WK,avgS=x.flown?sf/x.flown:150;cancT+=canc;schedT+=r.out?0:x.W*WK;cancC+=canc*avgS*.8*(.4*COMP(c.d)+30);
  fl=kg*s.fuel;const env=(rgn(id)==='eu'?kg*3.16/1000*(s.co2??75):0)+kg*s.fuel*safQ(s.q)*2;
  const ff=r.out?1:Math.min(1.15,Math.max(.6,(Math.max(x.flown*(1-cx)/7,.1)/fref(c.d))**.15));
  const comp=(s.comp[id]??c.comp)*cf,share=Math.min(.85,.42*(1-.55*comp)*attr*ff*r.p**-2.2);
  if(r.out){cap=r.out.cap;fx=r.out.fee;acmi+=r.out.fee}
  let dm=1;for(const k in ANC)if(ancOn(s,k,c))dm*=1-ANC[k].dem;
  R[id]={id,c,p:r.p,cap,fl,cr,fx,dm,cc,env,local:CAL.demx*c.dem*1000*SEAS[q]*ev(c)*share*(r.out?.95:1)*dm,tw:0,planes:x.uses.length||(r.out?1:0),out:!!r.out,W:x.W,flown:x.flown*(1-cx),gap:x.gap,canc};
 }
 const pairs=[];
 for(let i=0;i<act.length;i++)for(let j=i+1;j<act.length;j++){const A=R[act[i]],B=R[act[j]],k=pairK(A.c,B.c);if(!k)continue;
  const pm=(A.p+B.p)/2,cm=((s.comp[A.id]??A.c.comp)+(s.comp[B.id]??B.c.comp))/2*cf;
  const t=k*A.c.dem*B.c.dem*SEAS[q]*attr*pm**-2.2*(1-.3*cm)*(P.wave?1.35:1)*(P.lounge&&(A.c.d>3000||B.c.d>3000)?1.1:1)*(s.codeshare||1)*(m.all||1)*Math.sqrt(A.dm*B.dm)*CAL.demx;
  pairs.push({a:A.id,b:B.id,t,pm});A.tw+=t;B.tw+=t}
 for(const id in R){const r=R[id];{const w=r.local+r.tw,x=r.cap?w/r.cap:0;r.fill=x?(r.cap*x/(1+x**4)**.25)/w:0};r.lpax=r.local*r.fill;r.tpax=0;r.trev=0}
 let tpax=0,trevT=0;
 for(const x of pairs){const A=R[x.a],B=R[x.b];x.pax=x.t*Math.min(A.fill,B.fill);const fr=fare(A.c.d+B.c.d)*.9*x.pm*x.pax,sa=A.c.d/(A.c.d+B.c.d);
  A.tpax+=x.pax;B.tpax+=x.pax;A.trev+=fr*sa;B.trev+=fr*(1-sa);tpax+=x.pax;trevT+=fr}
 const rs=[],ai={};let cg=0,envT=0,anc=0,ancC=0,rev=0,fuel=0,crew=0,fees=0,maint=0,lease=0;
 for(const id in R){const r=R[id],pax=r.lpax+r.tpax,rv=(r.lpax*fare(r.c.d)*r.p+r.trev)*(P.rm?1.04:1)*((P.jvna&&rgn(r.id)==='am')||(P.jvas&&rgn(r.id)==='as')?.92:1),fe=pax*(28*(s.feeM||1)+SVC[s.svc].c);
  const cd=CARGO[rgn(r.id)]*(m.cargo||1)*Math.max(.2,Math.min(2,(r.flown||0)/7/(r.c.d>3000?1:3)))**.8,cx=r.cc?cd/r.cc:0,ct=r.cc?r.cc*cx/(1+cx**4)**.25:0,crv=ct*r.c.d*.25*.7;cg+=crv;envT+=r.env;
  let ar=0,ac=0;for(const k in ANC)if(ancOn(s,k,r.c)){const a=ANC[k],x=pax*a.take*a.price;ar+=x;ac+=x*a.cs;ai[k]=(ai[k]||0)+x/1e6}anc+=ar;ancC+=ac;
  rs.push({id,W:r.W,gap:r.gap,canc:r.canc,ct,clf:r.cc?ct/r.cc:0,cargo:crv/1e6,flown:r.flown,out:r.out,cap:r.cap,want:r.local+r.tw,pax,tpax:r.tpax,lf:r.cap?pax/r.cap:0,rev:rv/1e6,anc:ar/1e6,prof:(rv+ar-ac+crv-r.fl-r.env-r.cr-fe)/1e6-r.fx,planes:r.planes});
  rev+=rv;fuel+=r.fl;crew+=r.cr;fees+=fe}
 for(const p of s.fleet){const[a,b]=pfix(p);maint+=a;lease+=b}
 let mk=0;for(const k in Cm)if(Cm[k])mk+=CAMP[k].cost;for(const k in P)if(P[k]&&k!=='rm')mk+=PERK[k].cost;
 let af=0;for(const k in ANC)if((s.anc||{})[k])af+=ANC[k].fix;
 const wxp=dis.reduce((a,d)=>a+(d.k==='wx'?(d.fix==='buf'?-2:-6):0),0),punct=Math.max(55,Math.min(97,86+[-6,0,3][s.mnt]-Math.max(0,util-.85)*80-(P.wave?2:0)+wxp+(m.punct||0)));
 let opsC=OPSM[opsMode(s)].fee(s);for(const d of dis)if(d.fix&&d.cost)opsC+=d.cost;
 const L={util,punct,ops:opsC,canc:cancC/1e6,cancN:cancT,schedN:schedT,cargo:cg/1e6,env:envT/1e6,irr:rev/1e6*(1-punct/100)*.08,anc:anc/1e6,ancC:ancC/1e6+af,ai,rev:rev/1e6,fuel:fuel/1e6,crew:crew/1e6,fees:fees/1e6,maint,lease,over:.8+CAL.ovp*s.fleet.length,dep:s.fleet.reduce((a,p)=>a+(p.own?TYPES[p.t].price*CAL.dep:0),0),mkt:mk,acmi,rm:P.rm?PERK.rm.cost+.04*rev/1e6:0,interest:s.debt*s.rate,tpax,trev:trevT/1e6};
 L.cost=L.fuel+L.crew+L.fees+L.maint+L.lease+L.acmi+L.over+L.mkt+L.rm+L.interest;
 L.cost+=L.ancC+L.dep+L.env+L.irr+L.ops+L.canc;L.profit=L.rev+L.anc+L.cargo-L.cost;
 pairs.sort((x,y)=>y.pax-x.pax);
 return {rs,L,pairs};
}

function autoPrice(s){if(!(s.perks||{}).rm)return;const SC=sched(s),ids=Object.keys(s.routes).filter(id=>s.routes[id].out||SC.R[id].cov>0);
 for(const id of ids){let b=-1e9,bp=s.routes[id].p;for(let p=.7;p<1.51;p+=.1){s.routes[id].p=Math.round(p*100)/100;const v=sim(s).L.profit;if(v>b){b=v;bp=s.routes[id].p}}s.routes[id].p=bp}}

const PARTNER='Rhätia Regional',OUTMAX=3000,OUTCAP=[15000,30000,50000];
const outFee=(c,cap)=>Math.round(cap*(15+.035*c.d)/1e4)/100;
