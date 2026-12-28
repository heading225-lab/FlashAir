/* Flash Air – Darstellung, Reiter, Bedienung und Start */
/* ---------- Rendern ---------- */
function pos(c){const r=50+Math.log(c.d/150)/4.3*195,b=c.b*Math.PI/180;return [500+Math.sin(b)*r*1.75,265-Math.cos(b)*r]}
const PL='M9 0L3-1.3-1-7h-2l1.2 5.7H-6l-2-2.3h-1.5l1 3.6-1 3.6H-8l2-2.3h3.8L-3 7h2l4-5.7z';
function drawMap(){
 const SCm=sched(S),H=[500,265],maxR=Math.max(...S.fleet.map(p=>TYPES[p.t].range));
 let g='<defs><radialGradient id="glow"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
 g+=[[260,90,120,26],[780,470,150,30],[150,420,90,18],[860,140,110,22]].map(([x,y,rx,ry])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".1"/>`).join('');
 for(const d of [500,2000,8000]){const r=50+Math.log(d/150)/4.3*195;g+=`<ellipse cx="500" cy="265" rx="${r*1.75}" ry="${r}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-dasharray="4 6"/><text x="500" y="${265-r-6}" text-anchor="middle" style="font-size:12px;font-weight:500;opacity:.75">${nf(d,0)} km</text>`}
 for(const id in S.routes){const c=CITY[id],[x,y]=pos(c),mx=(H[0]+x)/2,my=(H[1]+y)/2,dx=x-H[0],dy=y-H[1],cx=mx-dy*.18,cy=my+dx*.18*.6;
  const d=`M${H[0]} ${H[1]}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  g+=`<path d="${d}" fill="none" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>`;
  const n=SCm.R[id]?SCm.R[id].uses.length:0;
  if(!RM)for(let i=0;i<Math.min(n,3);i++){const dur=(4+c.d/1400).toFixed(1);g+=`<g><path d="${PL}" fill="#fff" stroke="#0c1b2e" stroke-width=".8" transform="scale(1.4)"/><animateMotion dur="${dur}s" begin="-${(i*dur/Math.max(n,1)).toFixed(1)}s" repeatCount="indefinite" rotate="auto" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" path="${d}"/></g>`}
  else if(n)g+=`<path d="${PL}" fill="#fff" transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)}) scale(1.4)"/>`;
 }
 g+=`<circle cx="500" cy="265" r="46" fill="url(#glow)"/><circle cx="500" cy="265" r="11" fill="#fff" stroke="var(--red)" stroke-width="5"/><text x="500" y="300" text-anchor="middle" style="font-size:17px">Zürich</text>`;
 const placed=[];
 for(const c of [...CITIES].sort((a,b)=>(S.routes[b.id]?1:0)-(S.routes[a.id]?1:0))){const [x,y]=pos(c),on=!!S.routes[c.id],far=c.d>maxR&&!on,inF=rFilter!=='all'&&rFilter!=='mine'&&CLOF[c.id]===rFilter,dim=rFilter!=='all'&&rFilter!=='mine'&&!inF&&!on,lab=on||inF;
  let a=x<500?'end':'start',lx=x<500?x-11:x+11,ly=y+5;if(x>850){a='end';lx=x+6;ly=y-12}if(x<150){a='start';lx=x-6;ly=y-12}
  if(lab){const wd=c.n.length*7.4,x0=a==='end'?lx-wd:lx;for(const dy of [0,14,-14,28,-28,42]){const yy=ly+dy;if(!placed.some(p=>x0<p[0]+p[2]&&x0+wd>p[0]&&Math.abs(yy-p[1])<13)){ly=yy;break}}placed.push([x0,ly,wd])}
  g+=`<g class="city" data-go="${c.id}" opacity="${dim?.3:far?.45:1}"><title>${c.n} · ${nf(c.d,0)} km</title><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="transparent"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${on?7:5.5}" fill="${on?'var(--red)':'#fff'}" stroke="${on?'#fff':'#0c1b2e'}" stroke-width="2"/>${lab?`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${a}">${c.n}</text>`:''}</g>`}
 $('map').innerHTML=g;
}
function plane(t){const W={ATR72:130,A223:160,A20N:175,A21X:190,B789:228,A359:238,B77W:250,A388:256}[t],h=50,j=t!=='ATR72';
 let s=`<svg viewBox="0 0 ${W} ${h}" aria-hidden="true"><ellipse cx="${W/2}" cy="${h-3}" rx="${W*.38}" ry="3" fill="currentColor" opacity=".12"/>`;
 s+=`<path d="M12 22L5 4h11l13 18z" fill="var(--red)"/>`;
 s+=`<path d="M10 21H${W-30}Q${W-6} 21 ${W-3} 28Q${W-6} 35 ${W-30} 35H18Q9 35 8 28z" fill="#fff" stroke="#9fb3c8" stroke-width="1.2"/>`;
 if(t==='A388')s+=`<path d="M22 22Q34 9 ${W*.55} 10H${W-34}Q${W-18} 11 ${W-10} 24z" fill="#fff" stroke="#9fb3c8" stroke-width="1.2"/>`+Array.from({length:Math.floor((W-80)/8)},(_,i)=>`<rect x="${44+i*8}" y="15" width="4" height="4" rx="1.5" fill="#1d3550"/>`).join('');
 s+=`<path d="M10 31H${W-12}Q${W-8} 34 ${W-30} 35H18Q9 35 8 30z" fill="#dfe8f2"/>`;
 s+=`<path d="M${W-20} 24q7 0 10 4h-10z" fill="#1d3550"/>`;
 for(let x=30;x<W-34;x+=8)s+=`<rect x="${x}" y="25" width="4" height="4" rx="1.5" fill="#1d3550"/>`;
 s+=`<path d="M${W*.42} 31l-${W*.06} 12h9l${W*.14}-12z" fill="#7d91a8"/>`;
 s+=j?`<rect x="${W*.38}" y="36" width="${['B789','A359','B77W','A388'].includes(t)?28:18}" height="8" rx="4" fill="#5b6f87"/>`:`<rect x="${W*.5}" y="17" width="14" height="5" rx="2.5" fill="#5b6f87"/><path d="M${W*.5+15} 13v13" stroke="#5b6f87" stroke-width="2"/>`;
 s+=`<path d="M6 22l-1-4h12l2 4z" fill="var(--red)" opacity=".75"/></svg>`;return s}

function kpis(R){const L=R.L;let ask=0,rpk=0,cc=0,ct=0;for(const r of R.rs){const d=CITY[r.id].d;ask+=r.cap*d;rpk+=r.pax*d;if(r.clf){cc+=r.ct/r.clf;ct+=r.ct}}
 const tot=L.rev+L.anc+L.cargo;return {slf:ask?rpk/ask*100:0,rask:ask?(L.rev+L.anc)*1e8/ask:0,cask:ask?(L.cost-L.fuel-L.env-L.interest)*1e8/ask:0,marge:tot?(L.profit+L.interest)/tot*100:0,punct:L.punct,tpax:L.tpax,clf:cc?ct/cc*100:0}}
function stats(){
 const v=value(S),R=sim(S),K=kpis(R),tgt=S.mode==='career'?MS().fv:GOAL;
 const tile=(l,val,sub,c)=>`<div class="kt${c?' '+c:''}"><span>${l}</span><b>${val}</b>${sub?`<small>${sub}</small>`:''}</div>`;
 const vs=(x,ref,hi=true)=>x?((hi?x>=ref:x<=ref)?'good':'weak'):'';
 $('stats').innerHTML=`<div class="kg">${[
  tile('Quartal',S.end?'Ende':qLabel(S.q),S.endless?'Endlos-Modus':`${Math.min(S.q+1,S.turns)} von ${S.turns}`),
  tile('Prognose',sg(R.L.profit),'Quartalsergebnis',R.L.profit>=0?'good':'weak'),
  tile('Kasse',mio(S.cash),`Schulden ${nf(S.debt,0)} von ${limit(S)}`),
  tile('Unternehmenswert',mio(v,0),S.endless?`Föhn Airways ${nf(S.rival,0)} Mio.`:`${Math.round(clamp(v/tgt*100,0,999))} % von ${tgt} Mio.`),
  tile('Ruf',Math.round(S.rep),'von 100'),
  tile('Bekanntheit',Math.round(S.brand),'von 100'),
  tile('Kerosin',nf(S.fuel,2),'CHF pro kg')].join('')}</div><div class="kg">${[
  tile('Sitzladefaktor',K.slf?nf(K.slf,1)+' %':'–','LH 83,2 %',vs(K.slf,83.2)),
  tile('Stückerlös',K.rask?nf(K.rask,1)+' Rp.':'–','LH 8,3 ct'),
  tile('Stückkosten o. Treibstoff',K.cask?nf(K.cask,1)+' Rp.':'–','LH 6,7 ct',vs(K.cask,6.7,false)),
  tile('EBIT-Marge',nf(K.marge,1)+' %','Ziel 8–10 %',K.marge>=8?'good':K.marge<0?'bad':'weak'),
  tile('Pünktlichkeit',Math.round(K.punct)+' %','Ziel ab 80 %',K.punct>=80?'good':'weak'),
  tile('Annullierungen',R.L.schedN?nf(R.L.cancN/R.L.schedN*100,1)+' %':'–',`${nf(R.L.cancN,0)} Flüge · ${mio(R.L.canc,1)}`,R.L.schedN&&R.L.cancN/R.L.schedN>.03?'bad':R.L.cancN>0?'weak':'good'),
  tile('Umsteiger',nf(K.tpax/1000,1)+'k','pro Quartal'),
  tile('Fracht-Nutzladefaktor',K.clf?Math.round(K.clf)+' %':'–','LH 58,3 %')].join('')}</div>`;
 $('fcst').innerHTML=S.end?'Spiel beendet':`Prognose ${qLabel(S.q)}<b class="${cls(R.L.profit)}">${sg(R.L.profit)}</b>`;
 $('next').disabled=!!S.end;
 return R;
}
function freqBox(c,SC){const x=SC.R[c.id],w=x.W,B=baseSC(S);
 const fit=Object.entries(TYPES).filter(([k,t])=>t.range>=c.d);
 const need=w?fit.slice(0,3).map(([k,t])=>`<b>${nf(w*rotH(t,c.d)/(7*AVH(k)),1)} × ${t.n}</b>`).join(' oder '):'';
 const on=S.fleet.filter(p=>(p.rot||{})[c.id]>0&&!p.wait);
 const rows=on.map(p=>{const t=TYPES[p.t],h=rotH(t,c.d),fr=planFree(B,p);return `<div class="rl"><span>${pName(p)}<small>${nf(fr,0)} h pro Woche frei</small></span><button data-rot="${p.id}" data-rid="${c.id}" data-dir="-1" aria-label="Weniger">−</button><b>${p.rot[c.id]}×</b><button data-rot="${p.id}" data-rid="${c.id}" data-dir="1" aria-label="Mehr"${fr<h-1e-9?' disabled':''}>+</button></div>`}).join('');
 const cand=S.fleet.filter(p=>!p.wait&&canFly(p,c.id)&&!(p.rot||{})[c.id]&&planFree(B,p)>=rotH(TYPES[p.t],c.d)-1e-9);
 return `<div class="freq"><div class="stepper"><button data-freq="${c.id}" data-dir="-1" aria-label="Seltener fliegen"${w<=0?' disabled':''}>−</button><span><b>${wLabel(w)}</b></span><button data-freq="${c.id}" data-dir="1" aria-label="Öfter fliegen"${w>=fmax(c.d)*7?' disabled':''}>+</button></div>
 <div class="row" style="display:block">${w?`Bedarf für diese Frequenz: ${need}`:'Noch keine Flüge. Mit + plant das Spiel das passendste Flugzeug mit freien Stunden ein.'}</div>
 ${rows}
 ${x.gap>.05?`<div class="bad" style="font-size:14px">Diese Woche fehlen durch eine Störung ${nf(x.gap,x.gap%1?1:0)} Flüge – Lösungen im Reiter Umläufe.</div>`:''}
 ${cand.length?`<select id="pl-${c.id}" data-plan="${c.id}" aria-label="Weiteres Flugzeug einplanen"><option value="">${on.length?'Weiteres Flugzeug einplanen …':'Flugzeug einplanen …'}</option>${cand.map(p=>`<option value="${p.id}">${pName(p)}${p.reserve?' (Reserve)':''} · ${nf(planFree(B,p),0)} h frei</option>`).join('')}</select>`:w?'':'<div class="row">Kein Flugzeug mit freien Stunden und genug Reichweite. Kaufe oder lease eines im Flugzeugmarkt.</div>'}</div>`}
function hoursBar(p,SC){const x=SC.P[p.id],full=7*AVH(p.t),t=TYPES[p.t];if(!x)return '';const segs=Object.entries(x.rot).map(([id,f],i)=>`<i style="width:${Math.min(100,f*x.sc*rotH(t,CITY[id].d)/full*100)}%;background:hsl(${(i*67+200)%360} 65% 50%)" title="${CITY[id].n}"></i>`).join('');
 return `<div class="hb">${segs}${x.H<full?`<i class="aog" style="width:${(full-x.H)/full*100}%"></i>`:''}</div><div class="row"><span>${nf(Math.min(x.used,x.H),0)} von ${nf(full,0)} h pro Woche</span>${x.sc<.999?'<span class="bad">überplant</span>':''}${x.H<full?'<span class="bad">Ausfall</span>':''}</div>`}
function rotSummary(p,SC){if(p.wait)return `<div class="row">${Object.keys(p.rot||{}).length?'Vorgeplant: '+Object.entries(p.rot).map(([id,f])=>`${CITY[id].n} ${f}×/Woche`).join(', '):'Noch nicht eingeplant.'}</div>`;
 const r=Object.entries((SC.P[p.id]||{}).rot||{});return hoursBar(p,SC)+`<div class="row">${r.length?r.map(([id,f])=>`${CITY[id].n} <b>${nf(f,f%1?1:0)}×</b>`).join(' · ')+' pro Woche':'Steht am Boden – keine Umläufe.'}</div>`}
function renderOps(R){
 const SC=sched(S),m=opsMode(S),L=R.L,pr=problems(S);
 $('opsMode').innerHTML=Object.entries(OPSM).map(([k,o])=>`<article class="card${m===k?' on':''}"><h3>${o.n}<small>${k==='manual'?'kostenlos':k==='semi'?mio(.3,1)+'/Q':mio(o.fee(S),2)+'/Q'}</small></h3><div class="row">${o.d}</div><button data-opsmode="${k}" aria-pressed="${m===k}">${m===k?'Aktiv':'Wählen'}</button></article>`).join('');
 const W=Object.values(SC.R).reduce((a,x)=>a+x.W,0),gap=Object.values(SC.R).reduce((a,x)=>a+x.gap,0);
 $('opsK').innerHTML=`<span>Geplante Flüge<b>${nf(W,0)} pro Woche</b></span><span>Ohne Flugzeug<b class="${gap>.05?'bad':''}">${nf(gap,gap%1?1:0)}</b></span><span>Annullierungen (Prognose)<b>${nf(L.cancN,0)} im Quartal</b></span><span>Kosten Annullierungen<b>${mio(L.canc)}</b></span><span>Flottenauslastung<b>${Math.round(L.util*100)} %</b></span><span>Pünktlichkeit<b>${Math.round(L.punct)} %</b></span>`;
 $('opsProb').innerHTML=pr.length?pr.map(x=>{let act='';
  if(x.kind==='dis'){const o=fixOpts(S,x.x),cur=x.x.fix;
   if(m==='auto')act=`<div class="ok" style="font-size:14px">Automatisch gelöst: ${cur==='plan'?'durch Umplanung aufgefangen':(o.find(v=>v.fix===cur)||{}).t||'–'}${x.x.cost?' · '+mio(x.x.cost):''}</div>`;
   else if(m==='semi')act=`<div class="row">Vorschläge:</div><div class="btns">${o.map((v,i)=>`<button data-fix="${x.x.id}" data-i="${i}" aria-pressed="${cur===v.fix&&(v.fix!=='res'||x.x.res===v.res)}">${v.t}${v.cost?' · '+mio(v.cost):''}</button>`).join('')}</div>`;
   else act=`<div class="row">Manuell: Plane die betroffenen Flüge selbst auf andere Flugzeuge um oder senke die Frequenzen. Sonst werden Flüge annulliert. Vorschläge gibt es im halbautomatischen Modus.</div>`}
  else if(m==='semi'){const o=x.kind==='gap'?gapOpts(S,x.id):overOpts(S,x.p);act=`<div class="row">Vorschläge – bestehende Umläufe bleiben unverändert:</div><div class="btns">${o.map((v,i)=>`<button ${x.kind==='gap'?`data-gfix="${x.id}"`:`data-ofix="${x.pid}"`} data-i="${i}">${v.t}</button>`).join('')}</div>${!o.some(v=>/^(Freie|Reserve|Auf freie)/.test(v.t))?'<div class="row">Keine freie Kapazität und kein passendes Reserveflugzeug verfügbar.</div>':''}`}
  return `<article class="card prob${x.done?' done':''}"><h3>${x.t}</h3><div class="row">${x.d}</div>${act}</article>`}).join('')+(m==='semi'&&pr.some(z=>z.kind!=='dis'||!z.x.fix)?`<article class="card"><h3>Alles auf einmal</h3><div class="row">Übernimmt für jede offene Störung den ersten Vorschlag und füllt Lücken mit freier Kapazität. Bestehende Umläufe werden nicht umgestellt.</div><button class="pri" data-fixall>Alle Vorschläge übernehmen</button></article>`:''):'<article class="card"><h3>Keine Probleme</h3><div class="row">Alle Flüge sind eingeplant, keine Störungen gemeldet.</div></article>';
 $('opsBoard').innerHTML=S.fleet.map(p=>{const t=TYPES[p.t],x=SC.P[p.id],rot=p.rot||{},add=Object.keys(S.routes).filter(id=>!S.routes[id].out&&canFly(p,id)&&!rot[id]&&planFree(baseSC(S),p)>=rotH(t,CITY[id].d)-1e-9);
  return `<article class="card${p.reserve?' on':''}"><h3>${pName(p)}<small>${p.wait?'in Auslieferung':p.reserve?'Reserve':AVH(p.t)+' h pro Tag'}</small></h3>${p.wait?'':hoursBar(p,SC)}
  ${!p.wait&&!Object.keys(rot).length?`<button data-reserve="${p.id}" aria-pressed="${!!p.reserve}">${p.reserve?'Reserve · aufheben':'Als Reserveflugzeug vorhalten'}</button>${p.reserve?'<div class="row">Springt bei Ausfällen ein und halbiert Annullierungen durch Crew-Engpässe und Wetter.</div>':''}`:''}
  ${Object.keys(rot).map(id=>`<div class="rl"><span>${CITY[id].n}<small>${nf(rotH(t,CITY[id].d),1)} h pro Umlauf</small></span>${m==='auto'?`<b>${rot[id]}×</b>`:`<button data-rot="${p.id}" data-rid="${id}" data-dir="-1" aria-label="Weniger">−</button><b>${rot[id]}×</b><button data-rot="${p.id}" data-rid="${id}" data-dir="1" aria-label="Mehr"${p.wait||planFree(baseSC(S),p)<rotH(t,CITY[id].d)-1e-9?' disabled':''}>+</button>`}</div>`).join('')||'<div class="row">Keine Umläufe.</div>'}
  ${m!=='auto'&&add.length&&!p.reserve&&!p.wait?`<select id="ar-${p.id}" data-addrot="${p.id}" aria-label="Strecke hinzufügen"><option value="">Strecke hinzufügen …</option>${add.map(id=>`<option value="${id}">${CITY[id].n} · ${nf(rotH(t,CITY[id].d),1)} h</option>`).join('')}</select>`:''}</article>`}).join('');
}
function routeFc(r){if(!r||!r.planes)return '<div class="mut" style="font-size:14px">Kein Flugzeug zugewiesen – die Strecke bringt nichts.</div>';
 return `<div class="fc"><div>Auslastung<b>${Math.round(r.lf*100)} %</b></div><div>Passagiere<b>${nf(r.pax/1000,1)}k</b></div><div>Ergebnis<b class="${cls(r.prof)}">${sg(r.prof)}</b></div></div>${r.tpax>50?`<div class="mut" style="font-size:13px">davon ${nf(r.tpax/1000,1)}k Umsteiger</div>`:''}${r.ct>1?`<div class="mut" style="font-size:13px">Fracht ${nf(r.ct/1000,1)}k t · Nutzladefaktor ${Math.round(r.clf*100)} % · ${sg(r.cargo)}</div>`:''}${r.want>r.cap*1.05?`<div class="mut" style="font-size:13px">${nf((r.want-r.cap)/1000,1)}k Passagiere finden keinen Platz.</div>`:''}`}
function render(){
 autoOps(S);autoPrice(S);const R=stats();drawMap();goalBar();const SC=sched(S);
 const rmap=Object.fromEntries(R.rs.map(r=>[r.id,r]));
 const card=c=>{const on=S.routes[c.id],comp=S.comp[c.id]??c.comp;
  let h=`<article class="card${on?' on':''}" id="r-${c.id}"><h3>${c.n}<small>${nf(c.d,0)} km</small></h3>
  <div class="row"><span>Nachfrage <b>${c.dem}k</b></span><span>Ticket <b>${nf(fare(c.d)*(on?on.p:1),0)} CHF</b></span>${c.l?'<span>Feriendestination</span>':''}</div>
  <div class="row"><span>Wettbewerb ${Math.round(comp*100)} %</span></div><div class="bar"><i style="width:${comp*100}%"></i></div>`;
  if(on){
   h+=`<label class="row" for="p-${c.id}">Preisniveau <b id="pv-${c.id}">${Math.round(on.p*100)} %</b></label><input type="range" id="p-${c.id}" data-price="${c.id}" min="70" max="150" step="5" value="${Math.round(on.p*100)}"${S.perks.rm?' disabled':''}>${S.perks.rm?'<div class="mut" style="font-size:13px">Preis wird vom Revenue Management gesteuert.</div>':''}
   ${on.out?`<div class="chips"><span class="chip">${PARTNER}</span></div>`:''}
   <div id="f-${c.id}">${routeFc(rmap[c.id])}</div>
   ${on.out?'':freqBox(c,SC)}
   ${on.out?`<div class="out"><b>Geflogen von ${PARTNER}</b><span>${nf(on.out.cap/1000,0)}k Sitze pro Quartal zum Fixpreis von ${mio(on.out.fee,2)} – Ticketverkauf und Umsteiger bleiben bei Flash Air.</span><button data-unout="${c.id}">Vertrag kündigen · Gebühr ${mio(on.out.fee,2)}</button></div>`:
   c.d<=OUTMAX?`<details class="out"><summary>An ${PARTNER} auslagern</summary><span>Der Partner fliegt die Strecke mit eigenen Flugzeugen und Crews zu einem festen Preis pro Quartal, Kerosin inklusive. Du verkaufst weiter die Tickets. Etwas schwächeres Produkt: −5 % Nachfrage.</span><div class="btns">${OUTCAP.map(k=>`<button data-out="${c.id}" data-cap="${k}">${k/1000}k Sitze · ${mio(outFee(c,k),2)}</button>`).join('')}</div></details>`:''}
   <div class="btns"><button data-close="${c.id}">Strecke einstellen${on.out?' · Gebühr '+mio(on.out.fee,2):''}</button></div>`}
  else h+=`<button data-open="${c.id}">Eröffnen · ${nf(openCost(c),1)} Mio.</button>`;
  return h+'</article>'};
 const chips=[['all','Alle'],['mine','Meine Strecken'],...CLUSTERS.map(k=>[k.id,k.n])];
 $('rfil').innerHTML=chips.map(([id,n])=>{const k=CLUSTERS.find(z=>z.id===id),cnt=k?k.c.filter(x=>S.routes[x]).length:id==='mine'?Object.keys(S.routes).length:CITIES.length;return `<button data-rf="${id}" aria-pressed="${rFilter===id}">${n} <small>${cnt}</small></button>`}).join('');
 $('routes').innerHTML=rFilter==='mine'?(Object.keys(S.routes).length?`<div class="grid">${CITIES.filter(c=>S.routes[c.id]).map(card).join('')}</div>`:'<p class="lead">Noch keine Strecken. Wähle eine Region und eröffne dein erstes Ziel.</p>')
  :CLUSTERS.filter(k=>rFilter==='all'||k.id===rFilter).map(k=>{const cs=k.c.map(id=>CITY[id]).sort((a,b)=>a.d-b.d),mine=cs.filter(c=>S.routes[c.id]).length,op=rFilter!=='all'||mine||rOpen.has(k.id);
   return `<details class="cl" data-cl="${k.id}"${op?' open':''}><summary><b>${k.n}</b><span>${mine?mine+' von '+cs.length+' bedient':cs.length+' Ziele'} · ${nf(cs[0].d,0)}–${nf(cs.at(-1).d,0)} km</span></summary><div class="grid">${cs.map(card).join('')}</div></details>`}).join('');
 $('fleet').innerHTML=S.fleet.map(p=>{const t=TYPES[p.t];return `<article class="card ac">${plane(p.t)}<h3>${t.n}<small>#${p.id}</small></h3>
  <div class="row"><span>${p.own?'Eigentum · Wert <b>'+mio(pval(p))+'</b>':'Geleast · <b>'+mio(t.price*.03,2)+'</b>/Q'}</span><span>Alter <b>${nf(p.age/4,1)} J.</b></span>${p.wait?`<span class="bad">Auslieferung in ${p.wait} ${p.wait>1?'Quartalen':'Quartal'}</span>`:''}</div>
  ${rotSummary(p,SC)}<button data-tab="umlaeufe">Umläufe bearbeiten</button>
  <button data-sell="${p.id}">${p.own?'Verkaufen für '+mio(pval(p)*.92):'Zurückgeben (Gebühr '+mio(t.price*.03,2)+')'}</button></article>`}).join('')||'<p class="mut">Keine Flugzeuge.</p>';
 $('market').innerHTML=Object.entries(TYPES).map(([k,t])=>`<article class="card ac">${plane(k)}<h3>${t.n}</h3>
  <div class="spec">${t.seats} Sitze${t.cargo?' · '+t.cargo+' t Fracht':''} · Reichweite ${nf(t.range,0)} km · ${t.speed} km/h · Wartung ${nf(t.maint,2)} Mio./Q${t.used?' · Produktion eingestellt, nur gebraucht ('+t.used/4+' Jahre alt)':''}</div>
  <div class="btns"><button data-buy="${k}">Kaufen · ${t.price} Mio.</button><button data-lease="${k}">Leasen · ${nf(t.price*.03,2)}/Q</button></div></article>`).join('');
 const L=R.L,h=S.hist.slice(-12),mx=Math.max(1,...h.map(x=>Math.abs(x.profit)));
 const seg=(k,arr)=>`<div class="seg" role="group">${arr.map((o,i)=>`<button data-${k}="${i}" aria-pressed="${S[k]===i}">${o.n}</button>`).join('')}</div>`;
 $('strat').innerHTML=`
 ${kpiCard(R)}
 ${perkCard('rm')}
 <article class="card"><h3>Service an Bord</h3>${seg('svc',SVC)}<div class="row">Kosten pro Passagier: Basis 6, Standard 14, Premium 28 CHF. Premium zieht mehr Kundschaft und hebt den Ruf.</div>
  <h3 style="margin-top:8px">Wartung</h3>${seg('mnt',MNT)}<div class="row">Minimal spart 30 % Wartungskosten, macht Zwischenfälle aber viel wahrscheinlicher.</div>
</article>
 <article class="card"><h3>Prognose ${qLabel(S.q)}</h3><table class="pl"><tbody>
  ${[['Ticketumsatz',L.rev],['Zusatzleistungen',L.anc],['Kosten Zusatzleistungen',-L.ancC],['Kerosin',-L.fuel],['Crews',-L.crew],['Gebühren & Service',-L.fees],['Wartung',-L.maint],['Leasing',-L.lease],['Partnerflüge',-L.acmi],['Fracht (netto)',L.cargo],['CO₂-Zertifikate & SAF',-L.env],['Verspätungen',-L.irr],['Annullierungen & Entschädigungen',-L.canc],['Umlaufplanung & Störungsbehebung',-L.ops],['Abschreibungen',-L.dep],['Verwaltung',-L.over],['Marketing',-L.mkt],['Revenue Management',-L.rm],['Zinsen',-L.interest]].map(([a,b])=>`<tr><td>${a}</td><td>${mio(b)}</td></tr>`).join('')}
  <tr class="t"><td>Ergebnis</td><td class="${cls(L.profit)}">${sg(L.profit)}</td></tr></tbody></table>
  <div class="row">Saison: ${['Winterflaute','Frühling','Sommerhoch','Herbst'][S.q%4]} (${Math.round(SEAS[S.q%4]*100)} % Nachfrage)</div></article>
 <article class="card"><h3>Bank</h3><div class="row"><span>Schulden <b>${mio(S.debt,0)}</b></span><span>Rahmen <b>${limit(S)} Mio.</b></span><span>Zins <b>${nf(S.rate*100,1)} %/Q</b></span></div>
  <div class="btns"><button data-borrow>+10 Mio. leihen</button><button data-repay${S.debt?'':' disabled'}>10 Mio. tilgen</button></div>
  <div class="row">Kreditrahmen: halber Wert deiner eigenen Flugzeuge plus 15 Mio. Fällt die Kasse ins Minus, springt die Bank automatisch ein – solange der Rahmen reicht.</div>
  <h3 style="margin-top:8px">Bisherige Quartale</h3>
  ${h.length?`<div class="hist">${h.map(x=>`<div title="${qLabel(x.q)}: ${sg(x.profit)}"><span style="flex:1;display:flex;align-items:flex-end"><i style="width:100%;height:${x.profit>0?x.profit/mx*100:0}%;background:var(--ok)"></i></span><span style="flex:1"><i style="width:100%;height:${x.profit<0?-x.profit/mx*100:0}%;background:var(--bad)"></i></span></div>`).join('')}</div>`:'<div class="row">Noch keine Ergebnisse.</div>'}
  <div class="row"><span>Föhn Airways <b>${mio(S.rival,0)}</b></span><span>Dein Anteil <b>${Math.round(S.own*100)} %</b></span></div></article>`;
 renderMkt(R);renderHub(R);renderAnc(R);renderOps(R);tabBadges();
 save();
}
function renderMkt(R){
 const sb=Object.keys(CAMP).reduce((a,k)=>a+(S.camp[k]?CAMP[k].brand:0),0),steady=Math.min(100,Math.round(sb/.12));
 const ro=Object.keys(S.routes);
 $('mktK').innerHTML=`<span>Bekanntheit<b>${Math.round(S.brand)} / 100</b></span><span>Nachfragefaktor<b>${Math.round((.8+S.brand/100*.5)*100)} %</b></span><span>Marketingkosten<b>${mio(R.L.mkt)}/Q</b></span><span>Langfristig erreichbar<b>${steady} / 100</b></span>`;
 $('mkt').innerHTML=Object.entries(CAMP).map(([k,c])=>`<article class="card${S.camp[k]?' on':''}"><h3>${c.n}<small>${mio(c.cost,1)}/Q</small></h3><div class="row">${c.d}</div>
  ${k==='promo'&&S.camp.promo?`<select id="promo" data-promo aria-label="Strecke für die Aktion">${ro.map(id=>`<option value="${id}"${S.promo===id?' selected':''}>${CITY[id].n}</option>`).join('')}</select>`:''}
  <button data-camp="${k}" aria-pressed="${!!S.camp[k]}">${S.camp[k]?'Läuft · beenden':'Starten'}</button></article>`).join('')+
  ['ffp','lounge'].map(k=>perkCard(k)).join('');
}
function renderAnc(R){
 const L=R.L,pax=R.rs.reduce((a,r)=>a+r.pax,0);
 $('ancK').innerHTML=`<span>Zusatzumsatz<b>${mio(L.anc)}/Q</b></span><span>Pro Flugsegment<b>${pax?nf(L.anc*1e6/pax,2):'0'} CHF</b></span><span>Kosten<b>${mio(L.ancC)}/Q</b></span><span>Anteil am Umsatz<b>${L.rev+L.anc?Math.round(L.anc/(L.rev+L.anc)*100):0} %</b></span>`;
 $('anc').innerHTML=Object.entries(ANC).map(([k,a])=>{const on=(S.anc||{})[k];return `<article class="card${on?' on':''}"><h3>${a.n}</h3><div class="row">${a.d}</div>
  <div class="row"><span>Preis <b>${a.price} CHF</b></span><span>Kaufquote <b>${Math.round(a.take*100)} %</b></span>${a.setup?`<span>Einführung <b>${mio(a.setup,1)}</b></span>`:''}${a.fix?`<span>Betrieb <b>${mio(a.fix,1)}/Q</b></span>`:''}</div>
  ${on?`<div class="row"><span>Umsatz <b>${mio(L.ai[k]||0)}/Q</b></span></div>`:''}<button data-anc="${k}" aria-pressed="${!!on}">${on?'Aktiv · einstellen':'Einführen'}</button></article>`}).join('');
}
function kpiCard(R){
 const L=R.L;let ask=0,rpk=0;for(const r of R.rs){const d=CITY[r.id].d;ask+=r.cap*d;rpk+=r.pax*d}
 const ct=x=>ask?nf(x*1e6/ask*100,1)+' Rp.':'–',tot=L.rev+L.anc+L.cargo,ebit=L.profit+L.interest;
 const rows=[['Sitzladefaktor',ask?nf(rpk/ask*100,1)+' %':'–','83,2 %'],['Durchschnittserlös (Yield)',rpk?nf(L.rev*1e6/rpk*100,1)+' Rp.':'–','10,0 ct'],['Stückerlös (RASK)',ct(L.rev+L.anc),'8,3 ct'],
  ['Stückkosten ohne Treibstoff',ct(L.cost-L.fuel-L.env-L.interest),'6,7 ct'],['EBIT-Marge',tot?nf(ebit/tot*100,1)+' %':'–','3,6 %'],['Pünktlichkeit',Math.round(L.punct)+' %','–'],
  ['Fracht-Nutzladefaktor',(()=>{const c=R.rs.reduce((a,r)=>a+(r.clf?r.ct/r.clf:0),0),t=R.rs.reduce((a,r)=>a+(r.ct||0),0);return c?Math.round(t/c*100)+' %':'–'})(),'58,3 %']];
 return `<article class="card"><h3>Kennzahlen</h3><table class="pl"><tbody><tr><td><b>Prognose ${qLabel(S.q)}</b></td><td><b>Flash Air</b></td><td><b>LH 2025</b></td></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="mut">${r[2]}</td></tr>`).join('')}</tbody></table>
 <div class="row">Vergleich: Passagier-Airlines der Lufthansa Group 2025 laut Geschäftsbericht, in Euro-Cent. Mittelfristziel des Konzerns: 8–10 % Marge. Flash Air rechnet in Rappen; ein kurzstreckenlastiges Netz hat höhere Stückwerte.</div></article>`}
function perkCard(k){const c=PERK[k],on=S.perks[k];return `<article class="card${on?' on':''}"><h3>${c.n}</h3><div class="row">${c.d}</div><div class="row"><span>Einführung <b>${mio(c.setup,1)}</b></span><span>Betrieb <b>${mio(c.cost,1)}/Q</b></span></div>
 <button data-perk="${k}">${on?'Aktiv · einstellen':'Einführen'}</button></article>`}
function renderHub(R){
 const L=R.L,tot=R.rs.reduce((a,r)=>a+r.pax,0),top=R.pairs.filter(x=>x.pax>50).slice(0,8),mx=Math.max(1,...top.map(x=>x.pax));
 $('hubK').innerHTML=`<span>Umsteiger pro Quartal<b>${nf(L.tpax/1000,1)}k</b></span><span>Anteil an allen Flugsegmenten<b>${tot?Math.round(L.tpax*2/tot*100):0} %</b></span><span>Umsatz Umsteiger<b>${mio(L.trev)}</b></span>${S.codeshare>1?'<span>Codeshare<b>+25 %</b></span>':''}`;
 $('hub').innerHTML=`<article class="card"><h3>Stärkste Verbindungen</h3>${top.length?top.map(x=>`<div><div class="row" style="justify-content:space-between"><span><b>${CITY[x.a].n} – ${CITY[x.b].n}</b></span><span>${nf(x.pax/1000,1)}k</span></div><div class="bar"><i style="width:${x.pax/mx*100}%"></i></div></div>`).join(''):'<div class="row">Noch keine Umsteiger. Kombiniere eine Langstrecke mit europäischen Zubringern.</div>'}
  <div class="row">Kurz + Lang bringt am meisten Umsteiger, Europa – Europa wenig, Nachbarstädte gar keine. Ist ein Flug voll, verlierst du zuerst Umsteiger.</div></article>${perkCard('wave')}${perkCard('jvna')}${perkCard('jvas')}`;
}
function live(){const R=stats(),m=Object.fromEntries(R.rs.map(r=>[r.id,r]));for(const id in S.routes){const e=$('f-'+id);if(e)e.innerHTML=routeFc(m[id])}}

/* ---------- Runde ---------- */
function endTurn(){
 autoOps(S);autoPrice(S);S.mods.punct=(S.mods.punct||0)+(rnd()-.5)*6;const q=S.q,R=sim(S),notes=[];
 if(R.L.cancN>=1)notes.push(`${nf(R.L.cancN,0)} Flüge wurden annulliert (${nf(R.L.cancN/Math.max(1,R.L.schedN)*100,1)} %). Entschädigungen und Betreuung kosteten ${mio(R.L.canc)}`);
 if(R.L.punct<75)notes.push(`Pünktlichkeit nur ${Math.round(R.L.punct)} %: Entschädigungen und Betreuungskosten belasten das Ergebnis, der Ruf leidet.`);
 S.cash+=R.L.profit+R.L.dep;
 for(const r of R.rs)if(r.lf>.85&&r.prof>1.5&&rnd()<.6){S.comp[r.id]=Math.min(.95,(S.comp[r.id]??CITY[r.id].comp)+.04);notes.push(`Deine Gewinne nach ${CITY[r.id].n} locken Konkurrenz an (Wettbewerb +4 %).`)}
 const tgt=35+SVC[S.svc].r+MNT[S.mnt].r+Math.min(6,S.brand/15)+(S.camp.sponsor?5:0)+(S.perks.lounge?3:0)+Object.keys(ANC).reduce((a,k)=>a+((S.anc||{})[k]?ANC[k].rep:0),0)+clamp((R.L.punct-80)/3,-5,3)-Math.min(8,(R.L.schedN?R.L.cancN/R.L.schedN:0)*80)-Math.min(12,S.newP*3);
 S.brand=clamp(S.brand*.88+Object.keys(CAMP).reduce((a,k)=>a+(S.camp[k]?CAMP[k].brand:0),0),0,100);
 if(S.newP>=3)notes.push('Das schnelle Wachstum überfordert Personal und Abläufe – der Ruf leidet.');
 S.rep=clamp(S.rep+(tgt-S.rep)*.3,0,100);S.newP=0;
 S.fleet.forEach(p=>{p.age++;if(p.wait&&--p.wait<=0)delete p.wait});
 if(S.q%4===3){S.crewM*=1.03;S.feeM=(S.feeM||1)*1.04;notes.push('Neues Jahr: Tarifabschluss mit den Crews (+3 % Löhne), Flughäfen und Flugsicherung erhöhen ihre Gebühren um 4 %.');if(S.q===11)notes.push('Ab 2030 gilt eine SAF-Beimischquote von 6 % statt 2 % – der Treibstoff wird teurer.')}
 S.fuel=clamp(S.fuel+.25*(.85-S.fuel)+(rnd()-.5)*.26,.45,1.8);S.fuelH.push(S.fuel);
 S.rival*=1.015+rnd()*.045;
 S.mods={};S.q++;
 S.disr=genDisr(S);autoOps(S);if(S.disr.length)notes.push(`Betriebslage ${qLabel(S.q)}: ${S.disr.length} ${S.disr.length>1?'Störungen gemeldet':'Störung gemeldet'} – ${opsMode(S)==='auto'?'die automatische Planung hat sie bereits behandelt':'siehe Reiter Umläufe'}.`);
 S.hist.push({q,profit:R.L.profit});
 S.streak=R.L.profit>0?(S.streak||0)+1:0;
 S.lq={slf:(()=>{let a=0,b=0;for(const r of R.rs){const d=CITY[r.id].d;a+=r.cap*d;b+=r.pax*d}return a?b/a*100:0})(),profit:R.L.profit,tpax:R.L.tpax,act:R.rs.filter(r=>r.planes).length,longLF:Math.max(0,...R.rs.filter(r=>r.planes&&CITY[r.id].d>3000).map(r=>r.lf)),reg:[...new Set(R.rs.filter(r=>r.planes&&REG[r.id]).map(r=>REG[r.id]))],punct:R.L.punct,cargo:R.L.cargo,marge:(()=>{const t=R.L.rev+R.L.anc+R.L.cargo;return t?(R.L.profit+R.L.interest)/t*100:0})(),longN:R.rs.filter(r=>r.planes&&CITY[r.id].d>3000).length,asiaN:R.rs.filter(r=>r.planes&&REG[r.id]==='as').length,leisN:R.rs.filter(r=>r.planes&&CITY[r.id].l).length,farLeis:R.rs.filter(r=>r.planes&&['MLE','MIA','BKK','CUN'].includes(r.id)).length,ancPP:(()=>{const p=R.rs.reduce((a,r)=>a+r.pax,0);return p?R.L.anc*1e6/p:0})(),leisPax:R.rs.filter(r=>CITY[r.id].l).reduce((a,r)=>a+r.pax,0)};
 if(S.cash<0){const need=Math.ceil(-S.cash+2);if(S.debt+need<=limit(S)){S.debt+=need;S.cash+=need;notes.push(`Die Kasse war leer: Die Bank gewährt automatisch ${need} Mio. Notkredit.`)}else S.end='bankrott'}
 if(!S.end)goalCheck(notes);
 if(!S.end&&S.q>=S.turns)S.end='fertig';
 const ev=S.end?null:drawEvent(S);
 S.rep=clamp(S.rep,0,100);
 S.report={q,R,notes,ev,res:null};
 render();showReport();
}
function showReport(){
 const P=S.report;if(!P){$('modal').classList.remove('show');return}
 const L=P.R.L,best=[...P.R.rs].sort((a,b)=>b.prof-a.prof);
 let h=`<h2>Bericht ${qLabel(P.q)}</h2><div class="mut">Quartalsergebnis</div><div class="big ${cls(L.profit)}">${sg(L.profit)}</div>
 <table class="pl"><tbody><tr><td>Umsatz</td><td>${mio(L.rev+(L.anc||0))}</td></tr><tr><td>Kosten</td><td>${mio(-L.cost)}</td></tr><tr><td>Flugsegmente</td><td>${nf(P.R.rs.reduce((a,r)=>a+r.pax,0)/1000,1)}k</td></tr><tr><td>davon Umsteiger</td><td>${nf(P.R.L.tpax/1000,1)}k</td></tr>
 ${best.length?`<tr><td>Beste Strecke</td><td>${CITY[best[0].id].n} ${sg(best[0].prof)}</td></tr><tr><td>Schwächste Strecke</td><td>${CITY[best.at(-1).id].n} ${sg(best.at(-1).prof)}</td></tr>`:''}</tbody></table>
 ${P.notes.map(n=>`<p class="mut" style="margin:10px 0 0">${n}</p>`).join('')}`;
 if(P.ev){h+=`<div class="ev"><h3>${P.ev.t}</h3><p style="margin:0">${P.ev.d}</p>`;
  if(P.ev.opts&&!P.res)h+=`<div class="btns" style="margin-top:12px">${P.ev.opts.map((o,i)=>`<button data-ch="${i}">${o}</button>`).join('')}</div>`;
  if(P.res)h+=`<p style="margin:10px 0 0"><b>${P.res}</b></p>`;h+='</div>'}
 const cont=S.end==='fertig'?'<button class="pri" data-endless>Endlos weiterspielen</button>':'';
 if(S.end&&S.mode==='career')h+=careerEnd()+`<div class="btns"><button data-x>Ansehen</button><button${cont?'':' class="pri"'} data-restart>Neues Spiel</button>${cont}</div>`;
 else if(S.end){const v=value(S),rk=S.end==='bankrott'?['Bruchlandung','Die Bank zieht den Stecker: Deine Airline ist zahlungsunfähig.']:v>=GOAL?['Luftfahrt-Legende','Ziel erreicht – deine Airline gehört zur Spitze Europas.']:v>=200?['Solider Steigflug','Gute Arbeit, das Ziel von '+GOAL+' Mio. hast du knapp verfehlt.']:v>=140?['Turbulenter Flug','Du hast überlebt, aber das große Wachstum blieb aus.']:['Notlandung','Die Airline lebt noch, doch die Investoren sind enttäuscht.'];
  h+=`<div class="ev"><h3>${rk[0]}</h3><p style="margin:0">${rk[1]}</p><p style="margin:10px 0 0">Dein Unternehmenswert: <b>${mio(v,0)}</b> · Föhn Airways: <b>${mio(S.rival,0)}</b> – ${v>S.rival?'du hast die Konkurrenz geschlagen!':'die Konkurrenz liegt vorne.'}</p></div>
  <div class="btns"><button data-x>Ansehen</button><button${cont?'':' class="pri"'} data-restart>Neues Spiel</button>${cont}</div>`}
 else h+=`<div class="btns" style="margin-top:14px"><button class="pri" data-x${P.ev&&P.ev.opts&&!P.res?' disabled':''}>Weiter zu ${qLabel(S.q)}</button></div>`;
 $('box').innerHTML=h;$('modal').classList.add('show');
}
function intro(){
 $('box').innerHTML=modeChoice(`<h2>Willkommen an Bord</h2><p>Du leitest Flash Air mit Drehkreuz Zürich. Jede Mission startet mit einer anderen Lage.</p>
<p>Jedes Quartal entscheidest du: Strecken eröffnen und mit Flügen belegen, Flugzeuge kaufen oder leasen, Preise, Service, Wartung und Marketing. Dann schließt du das Quartal ab und reagierst auf Ereignisse.</p>
 <p><b>Tipps:</b> Ein zu großes Flugzeug auf einer kleinen Strecke fliegt halb leer. Langstrecken lohnen sich besonders mit europäischen Zubringern, denn Umsteiger füllen beide Flüge. Ohne Marketing sinkt deine Bekanntheit. Wer zu schnell wächst, verliert an Ruf.</p>
 <p>Unternehmenswert = Kasse − Schulden + Flottenwert + 5× Durchschnittsgewinn.</p>`);$('modal').classList.add('show');
}

/* ---------- Ereignis-Bindung ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-go]');if(!b)return;const d=b.dataset;
 if(d.go!==undefined){showTab('strecken');if(rFilter!=='all'&&rFilter!=='mine'&&CLOF[d.go]!==rFilter||rFilter==='mine'&&!S.routes[d.go]){rFilter=CLOF[d.go];render()}const dl=$('r-'+d.go)?.closest('details');if(dl)dl.open=true;$('r-'+d.go)?.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});return}
 if(d.tab!==undefined){location.hash=d.tab;showTab(d.tab);return}
 if(d.ch!==undefined){const P=S.report,ev=EVENTS[P.ev.i];P.res=ev.ch[+d.ch][1](S,P.ev.c&&CITY[P.ev.c]);S.rep=clamp(S.rep,0,100);render();showReport();return}
 if(d.x!==undefined){if(S.intro)S.intro=false;S.report=null;$('modal').classList.remove('show');render();return}
 if(d.restart!==undefined){intro();return}
 if(d.mode!==undefined){startMode(d.mode);return}
 if(d.mission!==undefined){startMode('career',d.mission);return}
 if(d.endless!==undefined){S.endless=true;S.end=null;S.turns=1e9;S.goal=null;S.report=null;$('modal').classList.remove('show');render();toast('Endlos-Modus: Spiele frei weiter.');return}
 if(b.id==='newg'){$('box').innerHTML='<h2>Neues Spiel?</h2><p>Dein aktueller Fortschritt geht verloren.</p><div class="btns"><button data-x>Abbrechen</button><button class="pri" data-restart>Neu starten</button></div>';$('modal').classList.add('show');return}
 if(b.id==='next'){const L=openIssues(S);if(L.length){$('box').innerHTML=`<h2>Ungelöste Unregelmäßigkeiten</h2><p>Für ${qLabel(S.q)} ${L.length>1?'sind noch '+L.length+' Probleme':'ist noch ein Problem'} offen. Ohne Lösung werden Flüge annulliert – mit Entschädigungen und Rufschaden.</p><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul><div class="btns"><button data-cno data-tab="umlaeufe">Zu den Umläufen</button><button class="pri" data-force>Trotzdem abschließen</button></div>`;$('modal').classList.add('show');return}endTurn();return}
 if(d.force!==undefined){$('modal').classList.remove('show');endTurn();return}
 if(d.out!==undefined){A.out(d.out,d.cap);render();return}
 if(d.freq!==undefined){A.freq(d.freq,d.dir);render();return}
 if(d.rot!==undefined){A.rot(d.rot,d.rid,d.dir);render();return}
 if(d.opsmode!==undefined){A.opsmode(d.opsmode);render();return}
 if(d.gfix!==undefined){A.gfix(d.gfix,d.i);render();return}
 if(d.ofix!==undefined){A.ofix(d.ofix,d.i);render();return}
 if(d.reserve!==undefined){A.reserve(d.reserve);render();return}
 if(b.id==='saves'){openSaves();return}
 if(d.export!==undefined){exportSave();return}
 if(d.ssave!==undefined){const n=+d.ssave;if(rdSlot(n))askC(['ssave',n],`Platz ${n} überschreiben?`,`Der dort gespeicherte Stand (${sInfo(rdSlot(n).s)}) wird ersetzt.`,'Überschreiben');else{A.ssave(n);openSaves()}return}
 if(d.sload!==undefined){const n=+d.sload;askC(['sload',n],`Platz ${n} laden?`,`Das laufende Spiel (${sInfo(S)}) wird ersetzt. Speichere es vorher in einem freien Platz, wenn du es behalten willst.`,'Laden');return}
 if(d.sdel!==undefined){const n=+d.sdel;askC(['sdel',n],`Platz ${n} löschen?`,'Der Spielstand in diesem Platz wird endgültig entfernt.','Löschen');return}
 if(d.cok!==undefined){const k=pendC;pendC=null;$('modal').classList.remove('show');if(k){A[k[0]](k[1]);render()}return}
 if(d.cno!==undefined){pendC=null;$('modal').classList.remove('show');if(d.tab){location.hash=d.tab;showTab(d.tab)}return}
 if(d.rf!==undefined){rFilter=d.rf;render();return}
 if(d.open!==undefined){const c=CITY[d.open],k=openCost(c);askC(['open',d.open],`Strecke nach ${c.n} eröffnen?`,`Die Start- und Landerechte kosten einmalig ${mio(k,1)} CHF. Danach legst du die Frequenz fest und planst Flugzeuge ein.`,`Eröffnen · ${mio(k,1)}`);return}
 if(d.close!==undefined){const c=CITY[d.close],r=S.routes[d.close],SC=sched(S),n=SC.R[d.close].uses.length;askC(['close',d.close],`Strecke nach ${c.n} einstellen?`,`${r.out?`Der Partnervertrag wird gekündigt (Gebühr ${mio(r.out.fee,2)}). `:`Alle ${wLabel(r.w||0)} geplanten Flüge werden gestrichen${n?`, ${n} ${n>1?'Flugzeuge bekommen':'Flugzeug bekommt'} dadurch freie Stunden`:''}. `}Die bezahlten Start- und Landerechte sind verloren, ebenso die Umsteiger über diese Strecke.`,'Strecke einstellen');return}
 if(d.fix!==undefined){A.fix(d.fix,d.i);render();return}
 if(d.fixall!==undefined){A.fixall();render();return}
 const k=['open','close','buy','lease','sell','borrow','repay','svc','mnt','camp','perk','unout','anc'].find(k=>d[k]!==undefined);if(k){A[k](d[k]);render()}
});
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(t.id==='imp'&&t.files&&t.files[0]){const f=t.files[0];f.text().then(x=>{let j=null;try{j=JSON.parse(x)}catch(err){}const s=j&&(j.s||j);if(!s||s.v!==2||!s.fleet||!s.routes)return toast('Diese Datei ist kein Flash-Air-Spielstand.');pendImp=s;askC(['simport',0],'Spielstand importieren?',`Importiert wird: ${sInfo(s)}. Das laufende Spiel wird ersetzt.`,'Importieren')});return}
 if(d.plan){A.planOn(t.value,d.plan);render()}
 else if(d.addrot){if(t.value)A.rot(d.addrot,t.value,1);render()}
 else if(d.promo!==undefined){S.promo=t.value;render()}
 else if(d.price)render();
});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(d.price){S.routes[d.price].p=t.value/100;$('pv-'+d.price).textContent=t.value+' %';live()}
});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('modal').classList.contains('show')&&!S.report&&!S.intro){$('modal').classList.remove('show')}});

/* ---------- Reiter ---------- */
const TABS=['strecken','flotte','umlaeufe','markt','marketing','zusatz','umsteiger','finanzen'];
let pendC=null,rFilter='all';const rOpen=new Set();
/* ---------- Spielstände (lokal auf dem Gerät) ---------- */
const SLOTS=[1,2,3],skey=n=>'flashair-slot-'+n;
const rdSlot=n=>{try{const d=JSON.parse(localStorage.getItem(skey(n)));return d&&d.s&&d.s.v===2?d:null}catch(e){return null}};
const sInfo=s=>`${s.mode==='career'?(MISSIONS[s.mission]||MISSIONS.start).n:'Klassik'}${s.endless?' (endlos)':''} · ${s.end?'beendet':qLabel(s.q)} · Wert ${mio(value(s),0)}`;
const stamp=t=>new Date(t).toLocaleString('de-CH',{dateStyle:'medium',timeStyle:'short'});
A.ssave=n=>{try{localStorage.setItem(skey(n),JSON.stringify({at:Date.now(),s:S}));toast('In Platz '+n+' gespeichert.')}catch(e){toast('Speichern fehlgeschlagen – der Speicher des Geräts ist voll oder gesperrt.')}};
A.sload=n=>{const d=rdSlot(n);if(!d)return toast('Dieser Platz ist leer.');S=d.s;start(S);toast('Spielstand aus Platz '+n+' geladen.')};
A.sdel=n=>{try{localStorage.removeItem(skey(n))}catch(e){}toast('Platz '+n+' gelöscht.')};
A.simport=()=>{if(!pendImp)return;S=pendImp;pendImp=null;start(S);toast('Spielstand importiert.')};
let pendImp=null;
function openSaves(){
 let h=`<h2>Spielstände</h2><p>Alles wird nur lokal auf diesem Gerät gespeichert. Das laufende Spiel sichert sich nach jeder Aktion automatisch.</p>
 <div class="slot"><div><b>Aktuelles Spiel</b><div class="mut">${sInfo(S)}</div></div><span class="ok">automatisch</span></div>`;
 for(const n of SLOTS){const d=rdSlot(n);h+=`<div class="slot"><div><b>Platz ${n}</b><div class="mut">${d?sInfo(d.s)+' · '+stamp(d.at):'leer'}</div></div><span></span>
  <div class="btns"><button data-ssave="${n}">${d?'Überschreiben':'Hier speichern'}</button>${d?`<button data-sload="${n}">Laden</button><button data-sdel="${n}">Löschen</button>`:''}</div></div>`}
 h+=`<h3 style="font-size:22px;margin:16px 0 6px">Sicherung als Datei</h3><p class="mut" style="margin:0 0 8px">Wird die App vom Home-Bildschirm gelöscht, sind auch ihre Spielstände weg. Eine exportierte Datei kannst du in „Dateien“ oder iCloud Drive ablegen und später wieder importieren.</p>
 <div class="btns"><button data-export>Exportieren</button><label class="btnl" for="imp"><input type="file" id="imp" class="filein" accept=".json,application/json">Importieren</label></div>
 <div class="btns" style="margin-top:14px"><button class="pri" data-cno>Schließen</button></div>`;
 $('box').innerHTML=h;$('modal').classList.add('show');
}
function exportSave(){try{const b=new Blob([JSON.stringify({app:'flash-air',at:Date.now(),s:S},null,1)],{type:'application/json'}),a=document.createElement('a');
 a.href=URL.createObjectURL(b);a.download=`flash-air-${S.mode==='career'?'karriere':'klassik'}-${qLabel(S.q).replace(' ','-')}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}catch(e){toast('Export nicht möglich.')}}

function askC(k,t,d,ok){pendC=k;$('box').innerHTML=`<h2>${t}</h2><p>${d}</p><div class="btns"><button data-cno>Abbrechen</button><button class="pri" data-cok>${ok}</button></div>`;$('modal').classList.add('show')}
function showTab(id){if(!TABS.includes(id))id='strecken';for(const t of TABS){$('p-'+t).hidden=t!==id;const b=$('t-'+t);b.setAttribute('aria-selected',t===id);b.tabIndex=t===id?0:-1}if(showTab.cur&&showTab.cur!==id)scrollTo({top:Math.min(scrollY,$('tabs').offsetTop),behavior:'auto'});showTab.cur=id}
function tabBadges(){const n=Object.keys(S.routes).length,f=S.fleet.length,c=Object.values(S.camp||{}).filter(Boolean).length,a=Object.values(S.anc||{}).filter(Boolean).length;
 const set=(t,v)=>{const e=$('t-'+t).querySelector('small');e.textContent=v};set('strecken',n);set('flotte',f);set('marketing',c||'');set('zusatz',a||'')}
addEventListener('hashchange',()=>showTab(location.hash.slice(1)));
$('tabs').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const i=TABS.indexOf(showTab.cur),n=TABS[(i+(e.key==='ArrowRight'?1:TABS.length-1))%TABS.length];location.hash=n;showTab(n);$('t-'+n).focus()});

function boot(){
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 try{if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&window.top===window)navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
}
boot();
function start(d){S=(d&&d.v===2)?d:(load()||fresh());S.mode??='classic';if(S.mode==='career')S.mission??='start';S.feeM??=1;S.co2??=75;S.turns??=TURNS;S.anc??={};S.ops??={mode:'manual'};if(!OPSM[S.ops.mode])S.ops={mode:'semi'};S.disr??=[];
 if(S.fleet.some(p=>'route' in p)){for(const id in S.routes){const r=S.routes[id];if(r.w==null){const n=S.fleet.filter(p=>p.route===id&&!p.wait).reduce((a,p)=>a+7*AVH(p.t)/rotH(TYPES[p.t],CITY[id].d),0);r.w=r.out?0:wopts(CITY[id].d).filter(v=>v<=Math.max(1,Math.min((r.f??99)*7,n))).pop()||1}delete r.f}
  for(const p of S.fleet){p.rot={};if(p.route&&S.routes[p.route]&&!S.routes[p.route].out){const id=p.route,others=S.fleet.filter(q=>q.route===id&&!q.wait);const tot=others.reduce((a,q)=>a+7*AVH(q.t)/rotH(TYPES[q.t],CITY[id].d),0);p.rot[id]=Math.max(1,Math.round(S.routes[id].w*(7*AVH(p.t)/rotH(TYPES[p.t],CITY[id].d))/Math.max(tot,1e-9)))}}
  for(const p of S.fleet)delete p.route}showTab(location.hash.slice(1));render();if(S.report)showReport();else if(S.intro)intro()}
window.claude?.hot?.snapshot(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??null);

document.addEventListener('toggle',e=>{const d=e.target;if(d.classList&&d.classList.contains('cl')){if(d.open)rOpen.add(d.dataset.cl);else rOpen.delete(d.dataset.cl)}},true);
