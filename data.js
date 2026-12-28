/* Flash Air – Spieldaten: Flugzeugtypen, Ziele, Angebote, Konstanten */
const TYPES={
 ATR72:{cargo:0,n:'ATR 72-600',seats:70,speed:510,range:1500,price:26,burn:1.6,crew:1250,maint:.25},
 A223:{cargo:1,n:'Airbus A220-300',seats:140,speed:830,range:6300,price:45,burn:3.4,crew:1650,maint:.5},
 A20N:{cargo:2,n:'Airbus A320neo',seats:180,speed:830,range:6300,price:54,burn:3.9,crew:1850,maint:.6},
 A21X:{cargo:3,n:'Airbus A321XLR',seats:210,speed:830,range:8700,price:68,burn:4.6,crew:2150,maint:.75},
 B789:{cargo:16,n:'Boeing 787-9',seats:290,speed:900,range:14000,price:125,burn:7.6,crew:3700,maint:1.4},
 A359:{cargo:18,n:'Airbus A350-900',seats:325,speed:900,range:15000,price:142,burn:8.3,crew:4000,maint:1.55},
 B77W:{cargo:22,n:'Boeing 777-300ER',seats:370,speed:905,range:13600,price:160,burn:9.6,crew:4500,maint:1.85},
 A388:{cargo:12,n:'Airbus A380-800',seats:500,speed:900,range:15000,price:130,burn:12.6,crew:5800,maint:2.6,used:24}
};
const ANC={
 bag:{n:'Aufgabegepäck gegen Gebühr',price:35,take:.4,cs:.1,dem:.03,rep:-2,setup:0,fix:0,sh:1,d:'Auf Strecken unter 3000 km kostet der Koffer extra. Langstrecke bleibt inklusive. Etwas weniger Nachfrage, Ruf −2.'},
 seat:{n:'Sitzplatzreservierung',price:15,take:.3,cs:.05,dem:.01,rep:-1,setup:0,fix:0,d:'Wunschplatz gegen Aufpreis auf allen Flügen.'},
 food:{n:'Bordverkauf',price:9,take:.35,cs:.45,dem:0,rep:0,setup:0,fix:0,sh:1,d:'Snacks und Getränke zum Kaufen auf Kurz- und Mittelstrecke. Entfällt bei Premium-Service, weil dort alles inklusive ist.'},
 prio:{n:'Priority Boarding & Fast Lane',price:14,take:.12,cs:.1,dem:0,rep:0,setup:0,fix:.1,d:'Früher einsteigen, schneller durch die Sicherheitskontrolle.'},
 upgrade:{n:'Upgrade-Auktion',price:180,take:.03,cs:.15,dem:0,rep:1,setup:.5,fix:0,lg:1,d:'Passagiere bieten auf freie Plätze in der höheren Klasse. Nur Langstrecke.'},
 wifi:{n:'Bord-WLAN',price:9,take:.25,cs:.2,dem:-.02,rep:2,setup:3,fix:.3,d:'Umrüstung der Flotte nötig. Beliebt: +2 % Nachfrage, Ruf +2.'},
 hotel:{n:'Hotel- & Mietwagen-Provisionen',price:7,take:.12,cs:0,dem:0,rep:0,setup:.5,fix:0,d:'Provision für jede Buchung über die Flash-Air-Website.'}
};
const ancOn=(s,k,c)=>{const a=ANC[k];if(!(s.anc||{})[k])return false;if(a.sh&&c.d>=3000)return false;if(a.lg&&c.d<3000)return false;if(k==='food'&&s.svc===2)return false;return true};
const CAMP={
 social:{n:'Social-Media-Kampagne',cost:.6,brand:5,d:'Günstig. Bekanntheit +5 pro Quartal und +10 % Nachfrage nach Feriendestinationen.'},
 tv:{n:'TV & Plakate',cost:2,brand:13,d:'Teuer, aber stärkster Schub für die Bekanntheit: +13 pro Quartal.'},
 sponsor:{n:'Sport-Sponsoring',cost:1.5,brand:6,d:'Bekanntheit +6 pro Quartal und ein besseres Image (Ruf).'},
 promo:{n:'Streckenaktion',cost:.8,brand:1,d:'Rabattaktion auf einer Strecke: dort +35 % Nachfrage.'}
};
const PERK={
 ffp:{n:'Vielfliegerprogramm Flash Miles',setup:4,cost:.8,d:'+8 % Marktanteil auf allen Strecken, Konkurrenz wirkt 15 % schwächer.'},
 lounge:{n:'Business-Lounge Zürich',setup:6,cost:.5,d:'+10 % Nachfrage auf Langstrecken und bei Umsteigern, Ruf steigt.'},
 jvna:{n:'Joint Venture Nordatlantik',setup:5,cost:.5,d:'Gemeinsamer Verkauf und abgestimmte Flugpläne mit einer US-Partnerairline: +20 % Nachfrage auf Amerika-Strecken, dafür gehen 8 % der Ticketerlöse dort an den Partner.'},
 jvas:{n:'Joint Venture Asien',setup:5,cost:.5,d:'Partnerschaft mit einer asiatischen Airline: +20 % Nachfrage auf Asien-Strecken, 8 % der Ticketerlöse dort gehen an den Partner.'},
 wave:{n:'Wellenflugplan am Drehkreuz',setup:1,cost:.6,d:'Ankünfte und Abflüge in Wellen gebündelt: +35 % Umsteigenachfrage.'},
 rm:{n:'Automatisches Revenue Management',setup:3,cost:.8,d:'Eine Software setzt auf jeder Strecke den gewinnbringendsten Preis und passt die Tarife laufend der Buchungslage an: +4 % Ticketerlös. Gebühr: 0,8 Mio. pro Quartal plus 4 % des Ticketumsatzes.'}
};
const CITIES=[
 ['MIL','Mailand',220,45,.5,165,0],['GVA','Genf',225,55,.45,240,0],['MUC','München',240,60,.55,70,0],
 ['PAR','Paris',490,110,.5,290,0],['VIE','Wien',600,60,.45,95,0],['BER','Berlin',670,75,.45,25,0],
 ['ROM','Rom',690,80,.5,150,1],['LON','London',780,140,.6,318,0],['BCN','Barcelona',860,85,.55,225,1],
 ['ATH','Athen',1630,55,.4,130,1],['LIS','Lissabon',1720,50,.35,252,1],['IST','Istanbul',1860,70,.45,108,0],
 ['CAI','Kairo',2770,40,.3,142,1],['DXB','Dubai',4770,90,.55,118,0],['NYC','New York',6320,100,.6,295,0],
 ['SAO','São Paulo',9500,45,.3,218,0],['TYO','Tokio',9600,70,.45,38,0],['SIN','Singapur',10300,60,.4,98,0],
 ['NCE','Nizza',380,45,.4,195,1],['PRG','Prag',520,40,.35,58,0],['AMS','Amsterdam',600,75,.55,335,0],['BUD','Budapest',800,40,.35,103,0],
 ['CPH','Kopenhagen',950,50,.45,10,0],['PMI','Palma de Mallorca',980,55,.45,208,1],['MAD','Madrid',1240,70,.5,236,0],['DUB','Dublin',1240,45,.4,303,0],
 ['RAK','Marrakesch',2000,35,.3,228,1],['TLV','Tel Aviv',2600,45,.4,125,0],['YYZ','Toronto',6500,55,.45,309,0],['BOM','Mumbai',6700,50,.4,106,0],
 ['PEK','Peking',7900,60,.45,55,0],['MLE','Malediven',7900,25,.25,128,1],['MIA','Miami',8200,60,.5,272,1],['JNB','Johannesburg',8300,40,.35,175,0],
 ['BKK','Bangkok',9000,55,.45,88,1],['LAX','Los Angeles',9500,65,.5,326,0]
,
 ['BRU','Brüssel',490,45,.45,316,0],['DUS','Düsseldorf',500,40,.4,343,0],['HAM','Hamburg',690,45,.4,4,0],['SPU','Split',700,25,.25,124,1],
 ['NAP','Neapel',860,35,.35,148,1],['WAW','Warschau',1050,35,.35,66,0],['MAN','Manchester',1100,35,.35,322,0],['EDI','Edinburgh',1300,30,.3,331,0],
 ['OSL','Oslo',1400,40,.4,2,0],['OTP','Bukarest',1450,30,.3,111,0],['ARN','Stockholm',1500,50,.45,18,0],['MLA','Malta',1500,25,.25,160,1],
 ['OPO','Porto',1550,30,.3,246,1],['HEL','Helsinki',1800,30,.35,30,0],['HER','Heraklion',2050,30,.3,136,1],['DOH','Doha',4700,40,.5,114,0],
 ['BOS','Boston',6000,45,.45,297,0],['NBO','Nairobi',6200,25,.25,155,0],['DEL','Delhi',6200,45,.4,94,0],['ORD','Chicago',7100,55,.5,311,0],
 ['ICN','Seoul',8800,50,.45,50,0],['CUN','Cancún',8800,30,.3,276,1],['HKG','Hongkong',9300,55,.5,70,0],['SFO','San Francisco',9400,55,.5,330,0],
 ['MEX','Mexiko-Stadt',9900,35,.35,281,0]
].map(([id,n,d,dem,comp,b,l])=>({id,n,d,dem,comp,b,l})).sort((a,b)=>a.d-b.d);
const CLUSTERS=[
 {id:'we',n:'Westeuropa',c:['GVA','PAR','BRU','DUS','AMS','LON','MAN','EDI','DUB']},
 {id:'ne',n:'Nordeuropa',c:['HAM','CPH','OSL','ARN','HEL']},
 {id:'ce',n:'Mittel- und Osteuropa',c:['MUC','PRG','VIE','BER','BUD','WAW','OTP']},
 {id:'se',n:'Südeuropa und Mittelmeer',c:['MIL','NCE','ROM','SPU','NAP','BCN','PMI','MAD','LIS','OPO','MLA','ATH','HER']},
 {id:'me',n:'Nahost und Afrika',c:['IST','RAK','TLV','CAI','DOH','DXB','NBO','JNB']},
 {id:'am',n:'Amerika',c:['BOS','NYC','YYZ','ORD','MIA','CUN','LAX','SFO','MEX','SAO']},
 {id:'as',n:'Asien und Indischer Ozean',c:['DEL','BOM','MLE','PEK','ICN','BKK','HKG','TYO','SIN']}];
const CLOF=Object.fromEntries(CLUSTERS.flatMap(k=>k.c.map(id=>[id,k.id])));
const RGN={BOS:'am',ORD:'am',SFO:'am',MEX:'am',CUN:'am',HKG:'as',DEL:'as',ICN:'as',DOH:'me',NBO:'me',NYC:'am',SAO:'am',YYZ:'am',MIA:'am',LAX:'am',TYO:'as',SIN:'as',BOM:'as',PEK:'as',BKK:'as',MLE:'as',DXB:'me',CAI:'me',TLV:'me',RAK:'me',JNB:'me',IST:'me'};
const rgn=id=>RGN[id]||'eu',CARGO={as:2400,am:1800,me:1300,eu:150};
const safQ=q=>2027+Math.floor(q/4)>=2030?.06:.02;
const CITY=Object.fromEntries(CITIES.map(c=>[c.id,c]));
const UTIL=800,TURN=1.5,SEAS=[.85,1.05,1.2,.95],QN=['Q1','Q2','Q3','Q4'];
const SVC=[{n:'Basis',c:6,f:.88,r:0},{n:'Standard',c:14,f:1,r:14},{n:'Premium',c:28,f:1.14,r:27}];
const MNT=[{n:'Minimal',m:.7,r:-8},{n:'Normal',m:1,r:0},{n:'Gründlich',m:1.3,r:5}];
const GOAL=300,TURNS=20;
