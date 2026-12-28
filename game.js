/* Flash Air – Spielzustand, Ereignisse, Karriereziele und Aktionen */
const $=i=>document.getElementById(i);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nf=(x,d=1)=>x.toLocaleString('de-CH',{minimumFractionDigits:d,maximumFractionDigits:d});
const mio=(x,d=1)=>(x<0?'−':'')+nf(Math.abs(x),d)+' Mio.';
const sg=(x,d=1)=>(x>=0?'+':'−')+nf(Math.abs(x),d)+' Mio.';
const cls=x=>x>=0?'ok':'bad';
const rnd=Math.random;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const qLabel=q=>QN[q%4]+' '+(2027+Math.floor(q/4));
const openCost=c=>1+c.d/2500;
let S;
const TK='q',TL=qLabel,UNIT=['Quartal','Quartale'];
const RANK=[['Luftfahrt-Legende','Flash Air ist eine der großen Airlines Europas.'],['Starke Karriere','Der Verwaltungsrat verlängert deinen Vertrag mit Freude.'],['Solide Laufbahn','Flash Air steht ordentlich da, aber es wäre mehr drin gewesen.'],['Holpriger Flug','Du hast durchgehalten, doch die meisten Ziele blieben unerreicht.']],RANK_B=['Bruchlandung','Die Bank zieht den Stecker: Flash Air ist zahlungsunfähig.'];
const lhr=s=>s.lq||{};
const MISSIONS={
 start:{n:'Start-up Zürich',turns:40,fv:600,d:'Zwei ältere Maschinen, 35 Mio. CHF in der Kasse und eine Airline, die Geld verliert. Baue in zehn Jahren ein Netz auf.',GT:[
 {dur:4,r:5,p:[{t:'Raus aus den roten Zahlen',d:'Erziele zwei Quartale in Folge Gewinn.',v:s=>s.streak||0,n:2},{t:'Flüge füllen',d:'Erreiche in einem Quartal einen Sitzladefaktor von mindestens 75 %.',v:s=>lhr(s).slf||0,n:75,u:' %'}]},
 {dur:5,r:8,p:[{t:'Ab in die Ferne',d:'Betreibe eine Langstrecke über 3000 km mit mindestens 70 % Auslastung.',v:s=>(lhr(s).longLF||0)*100,n:70,u:' %'},{t:'Netz knüpfen',d:'Fliege 10 Ziele gleichzeitig an.',v:s=>lhr(s).act||0,n:10}]},
 {dur:5,r:10,p:[{t:'Drehkreuz Zürich',d:'Befördere 8000 Umsteiger in einem Quartal.',v:s=>(lhr(s).tpax||0)/1000,n:8,u:'k',dec:1},{t:'Bekannte Marke',d:'Steigere die Bekanntheit auf 60.',v:s=>s.brand,n:60}]},
 {dur:5,r:12,p:[{t:'Flotte ausbauen',d:'Besitze oder lease 12 Flugzeuge.',v:s=>s.fleet.length,n:12},{t:'Gewinnmaschine',d:'Erziele 15 Mio. CHF Gewinn in einem Quartal.',v:s=>lhr(s).profit||0,n:15,u:' Mio.',dec:1}]},
 {dur:5,r:15,p:[{t:'Beste Airline',d:'Erreiche einen Ruf von 75.',v:s=>s.rep,n:75},{t:'Drei Kontinente',d:'Fliege gleichzeitig nach Amerika, Asien und Afrika.',v:s=>(lhr(s).reg||[]).length,n:3}]},
 {dur:5,r:18,p:[{t:'Umsteige-Weltmeister',d:'Befördere 25 000 Umsteiger in einem Quartal.',v:s=>(lhr(s).tpax||0)/1000,n:25,u:'k',dec:1},{t:'Schuldenfrei',d:'Tilge alle Schulden und halte 60 Mio. CHF in der Kasse.',v:s=>s.debt>0?0:s.cash,n:60,u:' Mio.'}]},
 {dur:5,r:20,p:[{t:'Föhn Airways überholen',d:'Werde mehr wert als Föhn Airways.',v:s=>value(s)/s.rival*100,n:100,u:' %'},{t:'Rekordquartal',d:'Erziele 30 Mio. CHF Gewinn in einem Quartal.',v:s=>lhr(s).profit||0,n:30,u:' Mio.',dec:1}]},
 {dur:99,r:30,p:[{t:'Die große Airline',d:'Erreiche bis zum Schluss 600 Mio. CHF Unternehmenswert.',v:s=>value(s),n:600,u:' Mio.'},{t:'Europas Spitze',d:'Erreiche bis zum Schluss 800 Mio. CHF Unternehmenswert.',v:s=>value(s),n:800,u:' Mio.'}]}
]},
 rescue:{n:'Sanierungsfall',turns:24,fv:200,d:'Flash Air steht mit 130 Mio. CHF Schulden am Abgrund: alte Flotte, minimale Wartung, schlechter Ruf, zu viele schwache Strecken und hohe Verluste. Die Bank gewährt einen Sanierungsrahmen von 110 Mio. Rette die Airline in sechs Jahren.',
  setup:s=>{Object.assign(s,{cash:25,debt:130,xc:110,rate:.02,rep:38,brand:40,mnt:0,rival:220,nid:9,
   routes:{LON:{p:.95},PAR:{p:.95},MUC:{p:1},BCN:{p:1},MAD:{p:1},VIE:{p:1},BER:{p:1},AMS:{p:1},CPH:{p:1},IST:{p:1},ATH:{p:1},GVA:{p:1},MIL:{p:1},NCE:{p:1}},
   fleet:[{id:1,t:'A20N',own:true,age:20,rot:{LON:21}},{id:2,t:'A20N',own:false,age:20,rot:{PAR:21,MUC:7}},{id:3,t:'A20N',own:true,age:24,rot:{BCN:14,MAD:5}},
    {id:4,t:'A223',own:true,age:28,rot:{VIE:14,BER:7}},{id:5,t:'A223',own:true,age:26,rot:{AMS:14,CPH:7}},{id:6,t:'A21X',own:false,age:12,rot:{IST:7,ATH:5}},
    {id:7,t:'ATR72',own:true,age:40,rot:{GVA:14,MIL:14}},{id:8,t:'ATR72',own:true,age:36,rot:{NCE:14}}]})},
  GT:[
  {dur:4,r:4,p:[{t:'Blutung stoppen',d:'Schreibe ein Quartal ohne Verlust.',v:s=>(lhr(s).profit??-1)>=0?1:0,n:1,show:s=>s.hist.length?'letztes Quartal '+sg(lhr(s).profit||0):'noch kein Quartal abgeschlossen'},{t:'Pünktlich werden',d:'Erreiche eine Pünktlichkeit von 85 %.',v:s=>lhr(s).punct||0,n:85,u:' %'}]},
  {dur:4,r:6,p:[{t:'Schulden abbauen',d:'Tilge 30 Mio. CHF der Altschulden (Schulden höchstens 100 Mio.).',v:s=>130-s.debt,n:30,u:' Mio. getilgt'},{t:'Ruf retten',d:'Bringe den Ruf auf 55.',v:s=>s.rep,n:55}]},
  {dur:4,r:8,p:[{t:'Flüge füllen',d:'Erreiche einen Sitzladefaktor von 82 %.',v:s=>lhr(s).slf||0,n:82,u:' %'},{t:'Wieder Marge',d:'Erreiche eine EBIT-Marge von 5 %.',v:s=>lhr(s).marge||0,n:5,u:' %',dec:1}]},
  {dur:4,r:10,p:[{t:'Schulden halbieren',d:'Tilge 70 Mio. CHF der Altschulden (Schulden höchstens 60 Mio.).',v:s=>130-s.debt,n:70,u:' Mio. getilgt'},{t:'Zweistellig',d:'Erziele 10 Mio. CHF Gewinn in einem Quartal.',v:s=>lhr(s).profit||0,n:10,u:' Mio.',dec:1}]},
  {dur:4,r:12,p:[{t:'Bestnote Service',d:'Erreiche einen Ruf von 70.',v:s=>s.rep,n:70},{t:'Junge Flotte',d:'Senke das Durchschnittsalter der Flotte auf höchstens 5 Jahre.',v:s=>fleetAge(s)<=5?1:0,n:1,show:s=>'Ø '+nf(fleetAge(s),1)+' Jahre'}]},
  {dur:99,r:15,p:[{t:'Gerettet',d:'Erreiche bis zum Schluss 200 Mio. CHF Unternehmenswert.',v:s=>value(s),n:200,u:' Mio.'},{t:'Comeback des Jahres',d:'Erreiche bis zum Schluss 260 Mio. CHF Unternehmenswert.',v:s=>value(s),n:260,u:' Mio.'}]}]},
 long:{n:'Langstrecken-Offensive',turns:30,fv:800,d:'Investoren geben dir 140 Mio. CHF und zwei Boeing 787. Mach Zürich zum Drehkreuz zwischen Europa, Amerika und Asien.',
  setup:s=>{Object.assign(s,{cash:140,rep:55,brand:45,rival:160,nid:6,
   routes:{NYC:{p:1},DXB:{p:1},TLV:{p:1},LON:{p:1},PAR:{p:1},BER:{p:1},VIE:{p:1},MUC:{p:1},GVA:{p:1},MIL:{p:1}},
   fleet:[{id:1,t:'B789',own:true,age:8,rot:{NYC:7}},{id:2,t:'B789',own:true,age:6,rot:{DXB:7,TLV:3}},{id:3,t:'A20N',own:true,age:10,rot:{LON:14,PAR:7}},
    {id:4,t:'A20N',own:true,age:10,rot:{BER:7,VIE:7,MUC:14}},{id:5,t:'A223',own:true,age:12,rot:{GVA:21,MIL:14}}]})},
  GT:[
  {dur:5,r:6,p:[{t:'Drei Langstrecken',d:'Fliege gleichzeitig drei Ziele über 3000 km an.',v:s=>lhr(s).longN||0,n:3},{t:'Erste Umsteigewelle',d:'Befördere 10 000 Umsteiger in einem Quartal.',v:s=>(lhr(s).tpax||0)/1000,n:10,u:'k',dec:1}]},
  {dur:5,r:10,p:[{t:'Asien erobern',d:'Fliege zwei Ziele in Asien an.',v:s=>lhr(s).asiaN||0,n:2},{t:'Fracht-Champion',d:'Erziele 6 Mio. CHF Frachterlös in einem Quartal.',v:s=>lhr(s).cargo||0,n:6,u:' Mio.',dec:1}]},
  {dur:5,r:12,p:[{t:'Starker Partner',d:'Schließe ein Joint Venture ab.',v:s=>s.perks.jvna||s.perks.jvas?1:0,n:1,show:s=>s.perks.jvna||s.perks.jvas?'abgeschlossen':'noch keines'},{t:'Volle Langstrecke',d:'Erreiche auf einer Langstrecke 85 % Auslastung.',v:s=>(lhr(s).longLF||0)*100,n:85,u:' %'}]},
  {dur:5,r:15,p:[{t:'Drei Kontinente',d:'Fliege gleichzeitig nach Amerika, Asien und Afrika.',v:s=>(lhr(s).reg||[]).length,n:3},{t:'Umsteige-Drehscheibe',d:'Befördere 25 000 Umsteiger in einem Quartal.',v:s=>(lhr(s).tpax||0)/1000,n:25,u:'k',dec:1}]},
  {dur:5,r:18,p:[{t:'Großraumflotte',d:'Betreibe acht Großraumflugzeuge.',v:s=>s.fleet.filter(p=>WIDE.includes(p.t)).length,n:8},{t:'Rekordquartal',d:'Erziele 30 Mio. CHF Gewinn in einem Quartal.',v:s=>lhr(s).profit||0,n:30,u:' Mio.',dec:1}]},
  {dur:99,r:25,p:[{t:'Weltairline',d:'Erreiche bis zum Schluss 800 Mio. CHF Unternehmenswert.',v:s=>value(s),n:800,u:' Mio.'},{t:'Globaler Gigant',d:'Erreiche bis zum Schluss 1 Mrd. CHF Unternehmenswert.',v:s=>value(s),n:1000,u:' Mio.'}]}]},
 leisure:{n:'Ferienflieger',turns:24,fv:300,d:'Vier A320neo, 55 Mio. CHF und Sonne im Programm. Werde der Ferienflieger der Schweiz – mit vollen Fliegern und starkem Zusatzgeschäft.',
  setup:s=>{Object.assign(s,{cash:55,rep:50,brand:40,rival:120,nid:5,anc:{bag:1,seat:1,food:1},
   routes:{PMI:{p:1},NCE:{p:1},BCN:{p:1},ROM:{p:1},ATH:{p:1},LIS:{p:1}},
   fleet:[{id:1,t:'A20N',own:true,age:6,rot:{PMI:14,NCE:7}},{id:2,t:'A20N',own:true,age:10,rot:{BCN:14,ROM:7}},{id:3,t:'A20N',own:false,age:14,rot:{ATH:7,LIS:5}},{id:4,t:'A20N',own:false,age:8,rot:{},reserve:true}]})},
  GT:[
  {dur:4,r:4,p:[{t:'Sommerhit',d:'Erreiche in einem Quartal 85 % Sitzladefaktor.',v:s=>lhr(s).slf||0,n:85,u:' %'},{t:'Erster Gewinn',d:'Erziele 3 Mio. CHF Gewinn in einem Quartal.',v:s=>lhr(s).profit||0,n:3,u:' Mio.',dec:1}]},
  {dur:4,r:6,p:[{t:'Sonne satt',d:'Fliege acht Feriendestinationen an.',v:s=>lhr(s).leisN||0,n:8},{t:'Zusatzgeschäft',d:'Erziele 30 CHF Zusatzumsatz pro Flugsegment.',v:s=>lhr(s).ancPP||0,n:30,u:' CHF'}]},
  {dur:4,r:8,p:[{t:'Fernweh',d:'Fliege eine Fernreise-Destination an: Malediven, Miami, Bangkok oder Cancún.',v:s=>lhr(s).farLeis||0,n:1},{t:'Bekannt wie ein Hit',d:'Steigere die Bekanntheit auf 65.',v:s=>s.brand,n:65}]},
  {dur:4,r:10,p:[{t:'Ausgebucht',d:'Erreiche in einem Quartal 88 % Sitzladefaktor.',v:s=>lhr(s).slf||0,n:88,u:' %'},{t:'Zweistellig',d:'Erziele 12 Mio. CHF Gewinn in einem Quartal.',v:s=>lhr(s).profit||0,n:12,u:' Mio.',dec:1}]},
  {dur:4,r:12,p:[{t:'Ferienkönig',d:'Befördere 500 000 Ferienreisende in einem Quartal.',v:s=>(lhr(s).leisPax||0)/1000,n:500,u:'k'},{t:'Bestbewertet',d:'Erreiche einen Ruf von 72.',v:s=>s.rep,n:72}]},
  {dur:99,r:15,p:[{t:'Ferienimperium',d:'Erreiche bis zum Schluss 300 Mio. CHF Unternehmenswert.',v:s=>value(s),n:300,u:' Mio.'},{t:'Sonnenkönig',d:'Erreiche bis zum Schluss 380 Mio. CHF Unternehmenswert.',v:s=>value(s),n:380,u:' Mio.'}]}]}
};
const MS=()=>MISSIONS[S.mission]||MISSIONS.start,GTs=()=>MS().GT;
const fleetAge=s=>s.fleet.length?s.fleet.reduce((a,p)=>a+p.age,0)/s.fleet.length/4:0;
const REG={BOS:'am',ORD:'am',SFO:'am',MEX:'am',CUN:'am',HKG:'as',DEL:'as',ICN:'as',DOH:'as',NBO:'af',NYC:'am',SAO:'am',YYZ:'am',MIA:'am',LAX:'am',TYO:'as',SIN:'as',DXB:'as',BOM:'as',PEK:'as',BKK:'as',MLE:'as',CAI:'af',RAK:'af',JNB:'af'};
/* ---------- Karriere-Ziele ---------- */
const nowT=()=>S[TK];
const fmtG=(v,g)=>nf(Math.max(0,v),g.dec||0)+(g.u||'');
function newGoal(){const T=GTs()[S.gi];if(!T){S.goal=null;return}S.goal={i:S.gi,k:Math.floor(rnd()*T.p.length),dl:T.dur>90?S.turns:Math.min(S.turns,nowT()+T.dur)}}
const curG=()=>S.goal?GTs()[S.goal.i].p[S.goal.k]:null;
function goalCheck(notes){
 if(S.mode!=='career'||!S.goal)return;const g=curG(),T=GTs()[S.goal.i],nx=()=>{S.gi++;newGoal();if(S.goal)notes.push(`Neues Ziel: <b>${curG().t}</b> – bis Ende ${TL(S.goal.dl-1)}.`)};
 if(g.v(S)>=g.n){S.cash+=T.r;S.rep=clamp(S.rep+3,0,100);S.gdone.push(g.t);notes.unshift(`<b class="ok">Ziel erreicht: ${g.t}.</b> Der Verwaltungsrat zahlt ${T.r} Mio. CHF Bonus, Ruf +3.`);nx()}
 else if(nowT()>=S.goal.dl){const fin=T.dur>90;S.gfail.push(g.t);if(!fin)S.trust--;notes.unshift(`<b class="bad">Ziel verfehlt: ${g.t}.</b>${fin?'':` Der Verwaltungsrat verliert Vertrauen (${S.trust} von 3).`}`);if(S.trust<=0){S.end='entlassen';S.goal=null}else nx()}
}
function goalBar(){
 const e=$('goalbar');if(!e)return;
 if(S.endless){e.innerHTML=`<div class="gl"><span>Endlos-Modus</span><b>${S.mode==='career'?MS().n+' abgeschlossen':'Klassik abgeschlossen'}</b><span>${S.mode==='career'?S.gdone.length+' von '+GTs().length+' Zielen erreicht · ':''}Spiele frei weiter, so lange du willst.</span></div>`;return}
 if(S.mode!=='career'){e.innerHTML=`<div class="gl"><span>Klassik-Modus</span><b>${GOAL} Mio. CHF Unternehmenswert</b><span>bis Ende ${TL(S.turns-1)}</span></div>`;return}
 const tr=`<div class="trust"><span>Vertrauen</span>${[0,1,2].map(i=>`<i class="${i<S.trust?'on':''}"></i>`).join('')}</div>`,g=curG();
 if(!g){e.innerHTML=`<div class="gl"><span>${MS().n}</span><b>${S.end==='entlassen'?'Entlassen':'Alle Ziele abgeschlossen'}</b><span>${S.gdone.length} von ${GTs().length} erreicht</span></div>${tr}`;return}
 const v=g.v(S),left=S.goal.dl-nowT();
 e.innerHTML=`<div class="gl"><span>${MS().n} · Ziel ${S.goal.i+1} von ${GTs().length} · noch ${left} ${left===1?UNIT[0]:UNIT[1]}</span><b>${g.t}</b><span>${g.d}</span></div>
 <div class="gp"><div class="goal"><i style="width:${clamp(v/g.n*100,0,100)}%"></i></div><span>${g.show?g.show(S):fmtG(v,g)+' von '+fmtG(g.n,g)}</span></div>${tr}`;
}
function careerEnd(){
 const n=S.gdone.length,rk=S.end==='entlassen'?['Entlassen','Drei verfehlte Ziele – der Verwaltungsrat setzt dich vor die Tür.']:S.end==='bankrott'?RANK_B:n>=GTs().length-1?RANK[0]:n>=GTs().length*.6?RANK[1]:n>=GTs().length*.35?RANK[2]:RANK[3];
 return `<div class="ev"><h3>${rk[0]}</h3><p style="margin:0">${rk[1]}</p><p style="margin:10px 0 0">Erreichte Ziele: <b>${n} von ${GTs().length}</b> · Unternehmenswert: <b>${mio(value(S),0)}</b></p>
 <ul style="margin:8px 0 0;padding-left:20px">${S.gdone.map(t=>`<li>${t} <span class="ok">erreicht</span></li>`).join('')}${S.gfail.map(t=>`<li>${t} <span class="bad">verfehlt</span></li>`).join('')}</ul></div>`;
}
function modeChoice(head){
 return `${head}<h3 style="font-size:24px;margin:16px 0 4px">Missionen</h3><p class="mut" style="margin:0">Der Verwaltungsrat stellt dir nacheinander Ziele mit Frist, jedes Mal zufällig aus zwei Aufgaben. Erreichte Ziele bringen Bonusgeld, drei verfehlte Ziele kosten dich den Job. Nach dem Abschluss kannst du endlos weiterspielen.</p>
 ${Object.entries(MISSIONS).map(([k,m])=>`<div class="ev"><h3>${m.n} · ${m.turns} ${UNIT[1]}</h3><p style="margin:0">${m.d}</p><p class="mut" style="margin:6px 0 0">${m.GT.length} Ziele · Schlussziel ab ${m.fv} Mio. CHF Unternehmenswert</p><div class="btns" style="margin-top:12px"><button class="pri" data-mission="${k}">Mission starten</button></div></div>`).join('')}
 <div class="ev"><h3>Klassik · ${TURNS} ${UNIT[1]}</h3><p style="margin:0">Start-up-Lage, ein einziges Ziel: ${GOAL} Mio. CHF Unternehmenswert bis zum Schluss.</p><div class="btns" style="margin-top:12px"><button data-mode="classic">Klassik starten</button></div></div>`;
}
function startMode(m,mis){S=fresh();S.mode=m;S.mission=m==='career'?(mis||'start'):null;const M=MISSIONS[S.mission];if(M&&M.setup)M.setup(S);
 S.turns=m==='career'?M.turns:TURNS;S.trust=3;S.gi=0;S.gdone=[];S.gfail=[];S.streak=0;S.lq={};S.endless=false;if(m==='career')newGoal();S.intro=false;S.report=null;$('modal').classList.remove('show');render()}


function fresh(){return {v:2,q:0,cash:35,debt:0,rate:.02,rep:50,svc:1,mnt:1,brand:35,camp:{},perks:{},promo:null,codeshare:1,fuel:.85,crewM:1,own:1,comp:{},mods:{},
 routes:{PAR:{p:1,w:21},GVA:{p:1,w:14}},fleet:[{id:1,t:'A223',own:true,age:16,rot:{PAR:21}},{id:2,t:'ATR72',own:true,age:20,rot:{GVA:14}}],ops:{mode:'manual'},disr:[],
 nid:3,hist:[],fuelH:[.85],rival:110,rivalH:[110],newP:0,report:null,end:null,intro:true}}
function save(){try{localStorage.setItem('hoehenflug',JSON.stringify(S))}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem('hoehenflug'));return d&&d.v===2?d:null}catch(e){return null}}
function toast(t){const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.display='none',2600)}

/* ---------- Ereignisse ---------- */
const pickCity=(s,f)=>{const l=CITIES.filter(f);return l.length?l[Math.floor(rnd()*l.length)]:null};
const EVENTS=[
 {w:s=>1,t:'Kerosinpreis explodiert',d:'Spannungen am Ölmarkt: Kerosin wird schlagartig rund 35 % teurer.',fx:s=>{s.fuel=Math.min(1.8,s.fuel*1.35)}},
 {w:s=>.9,t:'Piloten drohen mit Streik',d:'Die Gewerkschaft fordert 8 % mehr Lohn für alle Crews.',ch:[
  ['Forderung annehmen',s=>{s.crewM*=1.08;return 'Crewkosten steigen dauerhaft um 8 %. Der Betrieb läuft ruhig weiter.'}],
  ['Hart bleiben',s=>{if(rnd()<.5){s.mods.all=.6;s.rep-=6;return 'Gestreikt! Im nächsten Quartal fallen 40 % der Nachfrage weg, Ruf −6.'}return 'Die Gewerkschaft lenkt ein – keine Mehrkosten.'}]]},
 {w:s=>.6,t:'Vulkanasche über Europa',d:'Im nächsten Quartal sinkt die Nachfrage auf allen Strecken unter 3000 km um 30 %.',fx:s=>{s.mods.short=.7}},
 {w:s=>1.1,city:s=>pickCity(s,c=>1),t:'Großmesse in {c}',d:'Im nächsten Quartal +60 % Nachfrage nach {c}. Wer jetzt dorthin fliegt, profitiert.',fx:(s,c)=>{s.mods.city={[c.id]:1.6}}},
 {w:s=>.7,t:'Gebrauchter Airbus A220-300 im Angebot',d:'Eine insolvente Airline verkauft einen acht Jahre alten Airbus A220-300 für 26 Mio. CHF (neu: 45 Mio.). Ältere Maschinen kosten mehr Wartung.',ch:[
  ['Kaufen für 26 Mio.',s=>{if(s.cash<26)return 'Zu wenig Geld in der Kasse – das Angebot verfällt.';s.cash-=26;s.fleet.push({id:s.nid++,t:'A223',own:true,age:32,rot:{}});s.newP++;return 'Der Jet steht sofort in Zürich bereit. Plane ihn in die Umläufe einer Strecke zu.'}],
  ['Ablehnen',s=>'Du lässt das Angebot verstreichen.']]},
 {w:s=>[1.6,.45,.12][s.mnt],t:'Technischer Zwischenfall',d:'Eine Maschine muss wegen eines Triebwerksproblems außerplanmäßig landen. Niemand wird verletzt, doch die Presse berichtet ausführlich. Ruf −12, Kosten 3 Mio.',fx:s=>{s.rep-=12;s.cash-=3}},
 {w:s=>Object.keys(s.routes).length?1.3:0,city:s=>pickCity(s,c=>s.routes[c.id]&&(s.comp[c.id]??c.comp)<.9),t:'Föhn Airways greift an',d:'Die Konkurrenz stockt ihr Angebot nach {c} kräftig auf. Dort wird es enger.',fx:(s,c)=>{s.comp[c.id]=Math.min(.95,(s.comp[c.id]??c.comp)+.2)}},
 {w:s=>.6,city:s=>pickCity(s,c=>(s.comp[c.id]??c.comp)>.35),t:'Konkurrent gibt {c} auf',d:'Eine Airline streicht ihre Flüge nach {c}. Der Wettbewerb dort lässt deutlich nach.',fx:(s,c)=>{s.comp[c.id]=Math.max(.05,(s.comp[c.id]??c.comp)-.25)}},
 {w:s=>s.rep>70?1.2:0,t:'Auszeichnung: Airline des Jahres',d:'Die Fachpresse lobt deinen Service. Ruf +6.',fx:s=>{s.rep+=6}},
 {w:s=>s.rate<.035?.6:0,t:'Zentralbank erhöht die Zinsen',d:'Dein Kreditzins steigt um 0,5 Prozentpunkte pro Quartal.',fx:s=>{s.rate+=.005}},
 {w:s=>s.rate>.015?.5:0,t:'Zinsen sinken',d:'Gute Nachricht für Schuldner: Der Kreditzins fällt um 0,5 Prozentpunkte pro Quartal.',fx:s=>{s.rate-=.005}},
 {w:s=>.9,t:'Tourismusboom am Mittelmeer',d:'Ferienziele (Rom, Barcelona, Athen, Lissabon, Kairo) haben im nächsten Quartal 30 % mehr Nachfrage.',fx:s=>{s.mods.leisure=1.3}},
 {w:s=>s.own>.7&&s.q>2&&s.q<16?.6:0,t:'Ein Investor klopft an',d:'Ein Fonds bietet 60 Mio. CHF für 15 % deiner Airline. Am Ende zählt aber nur noch dein Anteil am Unternehmenswert.',ch:[
  ['Annehmen: +60 Mio.',s=>{s.cash+=60;s.own=Math.round((s.own-.15)*100)/100;return 'Frisches Kapital! Dir gehören jetzt '+Math.round(s.own*100)+' % der Airline.'}],
  ['Ablehnen',s=>'Du behältst die volle Kontrolle.']]},
 {w:s=>s.fuel>.9?.7:0,t:'Absicherungsgeschäft für Kerosin',d:'Eine Bank bietet an, deinen Kerosinpreis für das nächste Quartal bei 0,70 CHF/kg zu fixieren. Gebühr: 2 Mio.',ch:[
  ['Absichern (2 Mio.)',s=>{s.cash-=2;s.fuel=.7;return 'Kerosin kostet dich im nächsten Quartal 0,70 CHF/kg.'}],
  ['Nein danke',s=>'Du bleibst dem Markt ausgesetzt.']]},
 {w:s=>Object.keys(s.routes).some(id=>rgn(id)==='as')?.8:0,t:'Frachtboom in Asien',d:'Lieferketten laufen heiß, Frachtraum nach Asien ist knapp. Nächstes Quartal +40 % Frachtnachfrage.',fx:s=>{s.mods.cargo=1.4}},
 {w:s=>.6,t:'CO₂-Preis steigt',d:'Der Preis für Emissionszertifikate im europäischen Handel steigt um 15 CHF pro Tonne. Europa-Flüge werden teurer.',fx:s=>{s.co2=(s.co2??75)+15}},
 {w:s=>.6,t:'Luftsicherheitsgebühren steigen',d:'Die Flughäfen erhöhen die Sicherheitsgebühren kräftig: +6 % auf alle Passagiergebühren.',fx:s=>{s.feeM=(s.feeM||1)*1.06}},
 {w:s=>.7,t:'Fluglotsenstreik in Frankreich',d:'Überflugsperren und Umleitungen: Nächstes Quartal sinkt die Pünktlichkeit um rund 10 Prozentpunkte.',fx:s=>{s.mods.punct=-10}},
 {w:s=>s.camp.social?.8:0,t:'Euer Video geht viral',d:'Ein Clip der Flash-Air-Crew wird millionenfach geteilt. Bekanntheit +12.',fx:s=>{s.brand=Math.min(100,s.brand+12)}},
 {w:s=>s.perks.ffp?0:.7,t:'Föhn Airways startet ein Vielfliegerprogramm',d:'Die Konkurrenz bindet Stammkunden mit Meilen. Ohne eigenes Programm steigt der Wettbewerb auf all deinen Strecken.',fx:s=>{for(const id in s.routes)s.comp[id]=Math.min(.95,(s.comp[id]??CITY[id].comp)+.06)}},
 {w:s=>s.codeshare===1&&Object.keys(s.routes).some(id=>CITY[id].d>3000)?.7:0,t:'Codeshare-Angebot',d:'Eine große Allianz-Airline bietet eine Partnerschaft an: Ihre Kunden buchen Anschlussflüge über Zürich bei dir. Einmalig 3 Mio. für die Integration.',ch:[
  ['Partnerschaft eingehen (3 Mio.)',s=>{s.cash-=3;s.codeshare=1.25;return 'Ab sofort dauerhaft +25 % Umsteigenachfrage.'}],
  ['Unabhängig bleiben',s=>'Flash Air bleibt eigenständig.']]},
 {w:s=>s.fleet.length>=4?.6:0,t:'Verspätungschaos am Drehkreuz',d:'Ein IT-Ausfall am Flughafen sorgt für Chaos, viele Umsteiger verpassen ihren Anschluss. Entschädigst du großzügig oder sitzt du es aus?',ch:[
  ['Großzügig entschädigen (4 Mio.)',s=>{s.cash-=4;s.rep+=3;return 'Die Kundschaft ist versöhnt, Ruf +3.'}],
  ['Nur das Nötigste zahlen (1 Mio.)',s=>{s.cash-=1;s.rep-=7;return 'Die sozialen Medien kochen, Ruf −7.'}]]}
];
function drawEvent(s){
 if(rnd()>.7)return null;
 const pool=EVENTS.map(e=>[e,e.w(s)]).filter(x=>x[1]>0);let tot=pool.reduce((a,x)=>a+x[1],0),r=rnd()*tot;
 for(const [e,w] of pool){if((r-=w)<=0){let c=null;if(e.city){c=e.city(s);if(!c)return null}
  const sub=x=>x.replaceAll('{c}',c?c.n:'');const ev={t:sub(e.t),d:sub(e.d),i:EVENTS.indexOf(e),c:c&&c.id};
  if(!e.ch){e.fx(s,c);ev.done=true}else ev.opts=e.ch.map(x=>x[0]);return ev}}
 return null;
}

/* ---------- Aktionen ---------- */
const A={
 open(id){const c=CITY[id],k=openCost(c);if(S.cash<k)return toast('Zu wenig Geld für die Start- und Landerechte.');S.cash-=k;S.routes[id]={p:1,w:0};toast(c.n+' eröffnet. Tippe auf + oder wähle ein Flugzeug, um Flüge einzuplanen.')},
 close(id){const o=S.routes[id].out;if(o){if(S.cash<o.fee)return toast('Zu wenig Geld für die Kündigungsgebühr.');S.cash-=o.fee}S.fleet.forEach(p=>{if(p.rot)delete p.rot[id]});delete S.routes[id]},
 out(id,cap){const c=CITY[id];cap=+cap;const fee=outFee(c,cap);S.fleet.forEach(p=>{if(p.rot)delete p.rot[id]});S.routes[id].out={cap,fee};toast(`${c.n} wird ab sofort von ${PARTNER} geflogen – ${mio(fee,2)} pro Quartal.`)},
 unout(id){const o=S.routes[id].out;if(!o)return;if(S.cash<o.fee)return toast('Zu wenig Geld für die Kündigungsgebühr.');S.cash-=o.fee;delete S.routes[id].out;toast('Vertrag gekündigt. Weise wieder eigene Flugzeuge zu.')},
 planOn(pid,rid){if(!pid||!rid)return;const e=addFlight(S,rid,pid);if(e)toast(e);else toast(`${pName(S.fleet.find(x=>x.id==pid))} fliegt jetzt 1× pro Woche nach ${CITY[rid].n}. Mit + erhöhst du die Frequenz.`)},
 rot(pid,rid,dir){A.freq(rid,dir,pid)},
 opsmode(m){S.ops={mode:m};if(m==='auto'){autoOps(S);toast('Vollautomatische Planung aktiv.')}else for(const x of S.disr||[])if(x.fix==='plan')x.fix=null},
 gfix(id,i){const o=gapOpts(S,id)[+i];if(o){o.run();toast('Vorschlag übernommen.')}},
 ofix(pid,i){const p=S.fleet.find(z=>z.id==pid);if(!p)return;const o=overOpts(S,p)[+i];if(o){o.run();toast('Vorschlag übernommen.')}},
 reserve(pid){const p=S.fleet.find(z=>z.id==pid);if(!p)return;if(Object.keys(p.rot||{}).length)return toast('Nur Flugzeuge ohne Umläufe können Reserve sein.');p.reserve=!p.reserve;toast(p.reserve?pName(p)+' steht jetzt als Reserve bereit.':pName(p)+' ist keine Reserve mehr.')},
 fix(did,i){const x=(S.disr||[]).find(z=>z.id==did);if(!x)return;const o=fixOpts(S,x)[+i];if(o)applyFix(S,x,o)},
 fixall(){for(const x of S.disr||[])if(!x.fix){const o=fixOpts(S,x);applyFix(S,x,o.find(v=>v.fix==='res')||o[0])}
  for(const id in S.routes){const f=gapPlan(S,id,false);if(f.length)applyPlan(S,id,f)}
  for(const p of S.fleet){const f=overPlan(S,p,false);if(f.length)applyMoves(S,p,f)}
  toast('Vorschläge übernommen – nur freie Kapazität, bestehende Umläufe unverändert.')},
 buy(t){const k=TYPES[t].price;if(S.cash<k)return toast('Zu wenig Geld. Nimm einen Kredit auf oder lease.');S.cash-=k;const dl=TYPES[t].used||rnd()>.35?0:1+Math.floor(rnd()*2);S.fleet.push({id:S.nid++,t,own:true,age:TYPES[t].used||0,rot:{},wait:1+dl});S.newP++;toast(dl?`Der Hersteller meldet Lieferverzögerung: ${TYPES[t].n} kommt erst in ${1+dl} Quartalen.`:TYPES[t].n+' bestellt – Auslieferung nächstes Quartal.')},
 lease(t){const k=TYPES[t].price*.03;if(S.cash<k)return toast('Zu wenig Geld für die Leasing-Anzahlung.');S.cash-=k;S.fleet.push({id:S.nid++,t,own:false,age:TYPES[t].used||0,rot:{},wait:1});S.newP++;toast(TYPES[t].n+' geleast – Auslieferung nächstes Quartal.')},
 sell(pid){const p=S.fleet.find(x=>x.id==pid);if(!p)return;if(p.own){S.cash+=pval(p)*.92}else S.cash-=TYPES[p.t].price*.03;S.fleet=S.fleet.filter(x=>x!==p)},
 borrow(){if(S.debt+10>limit(S))return toast('Kreditrahmen ausgeschöpft.');S.debt+=10;S.cash+=10},
 repay(){const k=Math.min(10,S.debt);if(S.cash<k)return toast('Zu wenig Geld.');S.debt-=k;S.cash-=k},
 svc(v){S.svc=+v},mnt(v){S.mnt=+v},
 freq(id,dir,pid){const e=+dir>0?((S.routes[id].w||0)>=fmax(CITY[id].d)*7?'Maximale Frequenz erreicht.':addFlight(S,id,pid)):removeFlight(S,id,pid);if(e)toast(e)},
 anc(k){S.anc=S.anc||{};if(S.anc[k]){S.anc[k]=0;toast(ANC[k].n+' eingestellt.');return}const c=ANC[k].setup;if(S.cash<c)return toast('Zu wenig Geld für die Einführung.');S.cash-=c;S.anc[k]=1;toast(ANC[k].n+' eingeführt.')},
 camp(k){S.camp[k]=S.camp[k]?0:1;if(k==='promo'&&S.camp.promo&&!S.routes[S.promo])S.promo=Object.keys(S.routes)[0]||null},
 perk(k){if(S.perks[k]){S.perks[k]=0;toast(PERK[k].n+' eingestellt.');return}const c=PERK[k].setup;if(S.cash<c)return toast('Zu wenig Geld für die Einführung.');S.cash-=c;S.perks[k]=1;toast(PERK[k].n+' eingeführt.')},
};

