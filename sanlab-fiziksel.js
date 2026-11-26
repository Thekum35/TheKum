/* SanLab · Fiziksel Pano sekmesi (eklenti). index.html'de </body> öncesine: <script src="sanlab-fiziksel.js"></script>
   Katalog (CAT/DV/MD/BR/AMP/IN) tek yerde: model ve değerleri buradan düzenle. */
(()=>{if(document.getElementById('pagePhys'))return;
const $=(s,r=document)=>r.querySelector(s),M=26,VW=1160,VH=760,KEY='kumandalab.my.phys',RY=[20,200,380,560],SQ=Math.sqrt(3);
const fm=v=>String(Math.round(v*10)/10).replace('.',',');
const BR={ABB:['#e6e8eb','#e4002b'],Schneider:['#f1f2f0','#3dcd58'],Siemens:['#d9dee2','#009999'],Legrand:['#eceef0','#d6001c'],Viko:['#efede6','#0b67b2'],Gamak:['#2f6db5','#e30613'],WEG:['#1d5fa6','#00a1e0']};
const MD={mcb:{ABB:'S200',Schneider:'Acti9 iC60N',Siemens:'5SL6',Legrand:'DX³',Viko:'Dolphin'},rcd:{ABB:'F200',Schneider:'Acti9 iID',Siemens:'5SM3',Legrand:'DX³-ID',Viko:'Dolphin RCD'},mpcb:{ABB:'MS116',Schneider:'GV2ME',Siemens:'3RV2'},cont:{ABB:'AF',Schneider:'LC1D',Siemens:'3RT2'},tor:{ABB:'TF42',Schneider:'LRD',Siemens:'3RU2'},vfd:{ABB:'ACS355',Schneider:'ATV320',Siemens:'SINAMICS V20'},motor:{Gamak:'AGM',Siemens:'1LE1',ABB:'M2BAX',WEG:'W22'},sock:{Legrand:'Mosaic',Viko:'Karre',Schneider:'Unica'},src:{ABB:''}};
const mdl=d=>MD[d.t.replace(/[0-9]/g,'').replace(/^(mcb|rcd)$/,'$1')]?.[d.b]||'';
const AM=[0.63,1,1.6,2.5,4,6.3,8,10,12.5,14,18,23,25,32,40],KW=[0.37,0.55,0.75,1.1,1.5,2.2,3,4,5.5,7.5,11,15,18.5,22,30,37];
const IN={.37:1.1,.55:1.5,.75:2,1.1:2.7,1.5:3.6,2.2:5,3:6.6,4:8.5,5.5:11.5,7.5:15.2,11:22,15:29.5,18.5:36,22:42,30:57,37:69};
const AMP={1.5:18,2.5:25,4:34,6:43,10:60,16:80,25:101,35:126,50:153,70:196}; /* Cu/PVC, 3 yüklü iletken, yöntem C (IEC 60364-5-52) — projede doğrula */
const MMS=Object.keys(AMP).map(Number);
const pl=(n,h,tl,bl,ex=[])=>({w:n,h,pins:[...tl.map((l,i)=>[l,(i+.5)*M,0]),...bl.map((l,i)=>[l,(i+.5)*M,h])].concat(ex),pairs:tl.map((_,i)=>[i,i+tl.length])});
const S=(l,o,d)=>({l,o,d}),P3=['1','3','5'],Q3=['2','4','6'],BM=['ABB','Schneider','Siemens','Legrand','Viko'];
const DV={
src:{n:'Şebeke 3~ 400 V / 50 Hz',c:'Besleme',r:0,w:5,h:44,pins:['L1','L2','L3','N','PE'].map((l,i)=>[l,(i+.5)*M,44]),pairs:[],br:['ABB'],s:{}},
mcb1:{...pl(1,110,['1'],['2']),n:'Otomat sigorta 1P',c:'Koruma',r:1,br:BM,s:{In:S('Anma akımı (A)',[6,10,16,20,25,32],10),cv:S('Açma eğrisi',['B','C','D'],'C')}},
mcb3:{...pl(3,110,P3,Q3),n:'Otomat sigorta 3P',c:'Koruma',r:1,br:BM,s:{In:S('Anma akımı (A)',[6,10,16,20,25,32,40,50,63],16),cv:S('Açma eğrisi',['B','C','D'],'C')}},
rcd2:{...pl(2,120,['L','N'],['L','N']),n:'Kaçak akım rölesi 2P',c:'Koruma',r:1,br:['ABB','Schneider','Siemens','Legrand','Viko'],s:{In:S('Anma akımı (A)',[25,40,63],25),dn:S('Kaçak akım IΔn (mA)',[30,100,300],30)}},
rcd4:{...pl(4,120,['L1','L2','L3','N'],['L1','L2','L3','N']),n:'Kaçak akım rölesi 4P',c:'Koruma',r:1,br:['ABB','Schneider','Siemens','Legrand','Viko'],s:{In:S('Anma akımı (A)',[25,40,63],40),dn:S('Kaçak akım IΔn (mA)',[30,100,300],30)}},
mpcb:{...pl(3,120,P3,Q3),n:'Motor koruma şalteri',c:'Koruma',r:2,br:['Schneider','Siemens','ABB'],s:{Ir:S('Termik ayar Ir (A)',AM,6.3)}},
cont:{...pl(3,120,P3,Q3,[['A1',3.5*M,0],['A2',3.5*M,120]]),w:4,n:'Kontaktör',c:'Kumanda',r:2,br:['Schneider','Siemens','ABB'],s:{Ie:S('Ana kontak AC-3 (A)',[9,12,18,25,32,40],12),cv:S('Bobin gerilimi',['230 V AC','400 V AC','24 V AC'],'230 V AC')}},
tor:{...pl(3,100,P3,Q3),n:'Termik röle',c:'Kumanda',r:2,br:['Schneider','Siemens','ABB'],s:{Ir:S('Ayar akımı Ir (A)',AM,6.3)}},
vfd:{...pl(3,150,['L1','L2','L3'],['U','V','W']),w:5,n:'Motor sürücü',c:'Sürücü',r:2,br:['Siemens','ABB','Schneider'],s:{kw:S('Güç (kW)',KW,3),fs:S('Hedef frekans (Hz)',[10,20,25,30,40,50],50),rp:S('Rampa (sn)',[2,5,10],5)}},
motor:{n:'Asenkron motor 3~',c:'Yük',r:3,w:5,h:110,pins:['U1','V1','W1','PE'].map((l,i)=>[l,(i+.5)*M,0]),pairs:[],load:1,br:['Gamak','Siemens','ABB','WEG'],s:{kw:S('Güç (kW)',KW,3)}},
sock:{n:'Priz hattı 1~ 230 V',c:'Yük',r:3,w:3,h:80,pins:['L','N','PE'].map((l,i)=>[l,(i+.5)*M,0]),pairs:[],load:1,br:['Legrand','Viko','Schneider'],s:{kw:S('Çekilen güç (kW)',[.5,1,2.2,3.68],2.2)}}};
const CATS=['Besleme','Koruma','Kumanda','Sürücü','Yük'];
const WC={L1:'#7a4a21',L2:'#1b1e24',L3:'#8a8f98',N:'#2352d8',PE:'#2f9e44'};
let devs=[],wires=[],nid=1,sel=null,wst=null,run=false,mm=2.5,len=3,issues=[],tripMsg=[],sig='',LB={},FX=null,faults=[];
const key=(d,p)=>d+':'+p,dev=id=>devs.find(d=>d.id===id),T=d=>DV[d.t],rate=x=>/^mcb/.test(x.t)?x.s.In:x.t==='mpcb'?x.s.Ir:0;
const pinXY=(d,p)=>{const q=T(d).pins[p];return[d.x+q[1],d.y+q[2]]};
const Iof=d=>d.t==='sock'?d.s.kw*1000/230:(IN[d.s.kw]||d.s.kw*2.2);
function add(t,x,y){const d={id:nid++,t,b:DV[t].br[0],s:Object.fromEntries(Object.entries(DV[t].s).map(([k,v])=>[k,v.d])),on:1,f:0};d.x=x??next(t);d.y=y??RY[DV[t].r]+14;devs.push(d);return d}
function next(t){const y=RY[DV[t].r]+14,xs=devs.filter(d=>Math.abs(d.y-y)<5).map(d=>d.x+T(d).w*M+20);return Math.min(1160-DV[t].w*M-10,Math.max(30,...xs))}
const closed=d=>/^(mcb|rcd|mpcb)/.test(d.t)?d.on&&!d.trip:d.t==='tor'?!d.trip:d.t==='cont'?d.coil&&!d.off:d.t==='vfd'?d.run&&d.coil&&!d.trip:false;
function solve(){let lab,f;
for(let it=0;it<4;it++){const par={};f=k=>par[k]===undefined||par[k]===k?(par[k]=k):(par[k]=f(par[k]));const u=(a,b)=>{par[f(a)]=f(b)};
wires.forEach(w=>u(key(...w.a),key(...w.b)));devs.forEach(d=>closed(d)&&T(d).pairs.forEach(([a,b])=>u(key(d.id,a),key(d.id,b))));
lab={};devs.forEach(d=>d.t==='src'&&T(d).pins.forEach((q,i)=>{const r=f(key(d.id,i));(lab[r]=lab[r]||new Set()).add(q[0])}));
const one=k=>{const s=lab[f(k)];return s&&s.size===1?[...s][0]:null};
devs.forEach(d=>{d.burnt=d.burnt||0;if(d.t==='cont'){const a=one(key(d.id,6)),b=one(key(d.id,7));d.coil=!!(a&&b&&a!==b&&a!=='PE'&&b!=='PE');if(d.coil){const v=(a==='N'||b==='N')?'230 V AC':'400 V AC';d.cvIn=v;if(v!==d.s.cv){d.coil=false;d.bad=v==='400 V AC'&&d.s.cv==='230 V AC'?'yandı':'uyumsuz'}else d.bad=''}else d.bad=''}
if(d.t==='vfd'){const p=[0,1,2].map(i=>one(key(d.id,i)));d.coil=p.every(x=>x&&x!=='N'&&x!=='PE')&&new Set(p).size===3}})}
LB=lab;FX=f;const one=k=>{const s=lab[f(k)];return s&&s.size===1?[...s][0]:null};
devs.forEach(d=>{if(d.t==='motor'){const p=[0,1,2].map(i=>one(key(d.id,i)));d.on=p.every(x=>x&&/^L/.test(x))&&new Set(p).size===3&&!d.trip}else if(d.t==='sock'){d.on=/^L/.test(one(key(d.id,0))||'')&&one(key(d.id,1))==='N'}});
faults=[];Object.entries(lab).forEach(([r,s])=>{const a=[...s];if(a.filter(x=>x!=='PE').length>1)faults.push({r,t:'Kısa devre'});else if(a.includes('PE')&&a.length>1)faults.push({r,t:'Toprak kaçağı',e:1})})}
function trace(d,p){const st=key(d.id,p),prev={[st]:null},q=[st];
while(q.length){const k=q.shift(),[id,pi]=k.split(':').map(Number),dv=dev(id);
if(k!==st&&dv.t==='src'&&/^L/.test(T(dv).pins[pi][0])){const path=[];let c=k;while(prev[c]){path.push(prev[c][1]);c=prev[c][0]}return path.reverse()}
wires.forEach(w=>{const a=key(...w.a),b=key(...w.b),o=a===k?b:b===k?a:null;if(o&&!(o in prev)){prev[o]=[k,{w:w.id}];q.push(o)}});
T(dv).pairs.forEach(([t,b])=>{const o=key(id,t);if(b===pi&&!(o in prev)){prev[o]=[k,{d:id}];q.push(o)}})}return null}
function analyze(){const I=[],add=(lv,m,ids=[])=>I.push({lv,m,ids});
devs.filter(d=>T(d).load).forEach(L=>{const cur=Iof(L),nm=(L.t==='sock'?'Priz hattı':'Motor')+' '+L.id,path=trace(L,0);
if(!path){add('w',nm+': şebeke kaynağına bağlı değil.',[L.id]);return}
const ds=path.filter(s=>s.d).map(s=>dev(s.d)),mot=L.t==='motor',vf=ds.find(x=>x.t==='vfd');L._path=path;
const pr=ds.filter(x=>/^(mcb|mpcb)/.test(x.t)),ov=ds.filter(x=>x.t==='mpcb'||x.t==='tor');
if(!pr.length)add('e',nm+': kısa devre koruması yok (otomat sigorta veya motor koruma şalteri ekle).',[L.id]);
if(mot&&!ov.length&&!vf)add('e',nm+': aşırı yük koruması yok (termik röle veya motor koruma şalteri ekle).',[L.id]);
ov.forEach(x=>{const r=x.s.Ir/cur;if(mot&&r<.95)add('e',`${nm}: ${x.t==='tor'?'Termik röle':'MPCB'} ayarı ${fm(x.s.Ir)} A, motor ${fm(cur)} A çeker → sürekli atar.`,[x.id]);else if(mot&&r>1.15)add('e',`${nm}: koruma ayarı ${fm(x.s.Ir)} A, motor ${fm(cur)} A → motoru korumaz (ayar ≈ ${fm(cur)} A olmalı).`,[x.id])});
ds.filter(x=>/^mcb/.test(x.t)).forEach(x=>{if(x.s.In<cur)add('e',`${nm}: otomat ${x.s.In} A < yük ${fm(cur)} A → sürekli atar.`,[x.id]);if(mot&&x.s.cv==='B')add('w',nm+': motor kalkış akımı için B eğrisi uygun değil, C veya D seç.',[x.id]);if(mot&&x.s.In<1.25*cur&&x.s.In>=cur)add('w',`${nm}: kalkışta atabilir, otomat ≥ 1,25×In (${fm(1.25*cur)} A) olmalı.`,[x.id])});
ds.filter(x=>x.t==='cont').forEach(x=>{if(x.s.Ie<cur)add('e',`${nm}: kontaktör ${x.s.Ie} A (AC-3) < yük ${fm(cur)} A.`,[x.id]);if(x.bad)add('e',`Kontaktör ${x.id}: bobin ${x.s.cv}, uygulanan ${x.cvIn} → ${x.bad}.`,[x.id])});
if(vf&&mot&&vf.s.kw<L.s.kw)add('e',`${nm}: sürücü ${vf.s.kw} kW < motor ${L.s.kw} kW.`,[vf.id]);
if(L.t==='sock'){const r=ds.find(x=>/^rcd/.test(x.t)&&x.s.dn<=30);if(!r)add('e',nm+': priz hattında 30 mA kaçak akım rölesi yok.',[L.id]);else if(r.s.In<cur)add('e',nm+': RCD akımı yetersiz.',[r.id])}
let drop=0;path.forEach((s,i)=>{if(!s.w)return;const w=wires.find(x=>x.id===s.w);let p=path.slice(i+1).find(x=>x.d&&rate(dev(x.d))),pd=p&&dev(p.d);if(!pd){p=path.slice(0,i).reverse().find(x=>x.d&&rate(dev(x.d)));pd=p&&dev(p.d)}
const need=Math.max(cur,pd?rate(pd):0);if(AMP[w.mm]<need)add('e',`${nm}: ${w.mm} mm² kablo ${AMP[w.mm]} A taşır, gereken ≥ ${fm(need)} A (${pd?'koruma '+rate(pd)+' A':'yük'}).`,[L.id]);
drop+=(L.t==='sock'?2:SQ)*cur*0.0225*w.len/w.mm});
const pc=drop/(L.t==='sock'?230:400)*100;L.drop=pc;if(pc>5)add('w',`${nm}: gerilim düşümü %${fm(pc)} (>%5), kesiti artır.`,[L.id])});
devs.filter(d=>d.t==='cont'&&!(d.id in{})&&d.bad).forEach(d=>{if(!I.some(i=>i.ids.includes(d.id)))add('e',`Kontaktör ${d.id}: bobin ${d.s.cv}, uygulanan ${d.cvIn} → ${d.bad}.`,[d.id])});
if(!devs.length)add('w','Pano boş: soldan cihaz ekle ya da “Örnek pano”yu aç.');issues=I}
function step(dt){solve();const cur={};
devs.filter(d=>T(d).load&&d.on&&d._path).forEach(L=>L._path.forEach(s=>{if(s.d)cur[s.d]=(cur[s.d]||0)+Iof(L)}));
faults.forEach(fl=>{const c=devs.filter(d=>/^(mcb|mpcb|rcd)/.test(d.t)&&closed(d)&&T(d).pins.some((q,i)=>i>=T(d).pairs.length&&FX(key(d.id,i))===fl.r));const x=(fl.e&&c.find(d=>/^rcd/.test(d.t)))||c[0];
if(x){x.trip=1;tripMsg.unshift(`${fl.t}: ${x.t.replace(/\d/g,'').toUpperCase()}${x.id} attı.`)}else tripMsg.unshift(`${fl.t}: devreyi kesen koruma yok, kablolar yanar!`)});
devs.forEach(d=>{const r=/^mcb|^mpcb/.test(d.t)?rate(d):d.t==='tor'?d.s.Ir:0;if(!r||d.trip||!cur[d.id])return;const x=cur[d.id]/r;d.heat=(d.heat||0)+(x>1.05?(x*x-1)*dt:-dt*.3);if(d.heat<0)d.heat=0;
if(d.heat>=(d.t==='mcb1'||d.t==='mcb3'?14:8)){d.trip=1;d.heat=0;tripMsg.unshift(`Aşırı akım: ${d.t.replace(/\d/g,'').toUpperCase()}${d.id} attı (${fm(cur[d.id])} A).`)}});
devs.forEach(d=>{if(d.t==='vfd'){const g=d.run&&d.coil&&!d.trip?d.s.fs:0,k=Math.max(.5,d.s.fs/d.s.rp)*dt;d.f+=Math.max(-k,Math.min(k,g-d.f))}});
tripMsg=tripMsg.slice(0,3);devs.forEach(d=>d.I=cur[d.id]||0)}
const svgNS=s=>s;
function art(d){const t=d.t,Td=T(d),w=Td.w*M,h=Td.h,B=BR[d.b]||BR.ABB,ac=B[1],on=d.on&&!d.trip,m=mdl(d),dk=B[0]==='#2f6db5'||B[0]==='#1d5fa6';let s='';
const R=(x,y,W,H,f,e='')=>`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="3" fill="${f}" stroke="#6b7280" ${e}/>`,X=(x,y,v,z=9,f='#1f2937',a='middle',e='')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" fill="${f}" font-family="system-ui" ${e}>${v}</text>`;
const tag=()=>(w>=M*2?X(w/2,12,d.b,9,'#fff','middle','font-weight="700"')+X(w/2,27,m,7.5):'');
if(/^(mcb|rcd)/.test(t)){s=R(0,0,w,h,B[0])+R(0,0,w,16,ac,'stroke="none"')+tag()+R(5,d.trip?56:on?44:72,w-10,24,'#2b2f36')+X(w/2,d.trip?72:on?60:88,d.trip?'ATTI':on?'I':'O',10,'#fff','middle','font-weight="700"')+X(w/2,h-16,(d.s.cv||'')+d.s.In,10,'#111','middle','font-weight="700"');
if(/^rcd/.test(t))s+=`<circle cx="${w/2}" cy="${h-44}" r="8" fill="#f5c542" stroke="#6b7280"/>`+X(w/2,h-41,'T',8)+X(w/2,h-4,d.s.dn+' mA',8)}
else if(t==='mpcb'||t==='tor'){const a=-135+270*(d.s.Ir-.63)/39.4;s=R(0,0,w,h,B[0])+R(0,0,w,16,ac,'stroke="none"')+tag()+`<circle cx="${w/2}" cy="${t==='mpcb'?58:52}" r="22" fill="#2b2f36"/><g transform="translate(${w/2} ${t==='mpcb'?58:52}) rotate(${a})"><line y1="0" y2="-18" stroke="#fff" stroke-width="3"/></g>`+X(w/2,h-30,fm(d.s.Ir)+' A',11,'#111','middle','font-weight="700"');
s+=t==='mpcb'?R(10,h-22,w-20,16,d.trip?'#e03131':on?'#2fb344':'#9aa4b2')+X(w/2,h-10,d.trip?'ATTI':on?'I':'O',10,'#fff'):X(w/2,h-12,d.trip?'ATTI · RESET':'RESET',8,d.trip?'#e03131':'#555')}
else if(t==='cont'){s=R(0,0,w,h,B[0])+R(0,0,w,16,ac,'stroke="none"')+tag()+R(6,36,M*3-8,40,'#c7cdd4')+R(8,d.coil&&!d.off?44:58,M*3-12,18,'#4b5563')+`<circle cx="${w-14}" cy="30" r="5" fill="${d.coil&&!d.off?'#2fb344':'#9aa4b2'}"/>`+X(w/2,h-30,d.s.Ie+' A AC-3',9)+X(w/2,h-16,d.s.cv,8)+(d.bad?X(w/2,h-4,d.bad.toUpperCase(),9,'#e03131','middle','font-weight="700"'):'')}
else if(t==='vfd'){s=R(0,0,w,h,B[0])+R(0,0,w,16,ac,'stroke="none"')+tag()+R(10,36,w-20,40,'#0f172a')+X(w/2,62,fm(d.f)+' Hz',18,d.f>0?'#7ef29a':'#64748b','middle','font-weight="700"')+X(w/2,90,d.trip?'ARIZA':d.run&&d.coil?(Math.abs(d.f-d.s.fs)<.2?'ÇALIŞIYOR':'RAMPA'):'HAZIR',9,d.trip?'#e03131':'#111','middle','font-weight="700"')+X(w/2,h-12,d.s.kw+' kW · 3~400 V',9)}
else if(t==='motor'){const sp=d.on?Math.max(.15,(LB&&devs.find(v=>v.t==='vfd'&&v.run&&v.f>0)?(50/Math.max(5,devs.find(v=>v.t==='vfd').f)):1)*0.5):0;s=R(0,0,w,h,B[0]==='#2f6db5'?B[0]:B[0],'')+R(8,-2,w-16,16,'#444')+[0,1,2,3,4,5,6].map(i=>`<line x1="${12+i*17}" y1="30" x2="${12+i*17}" y2="${h-14}" stroke="rgba(0,0,0,.25)" stroke-width="5"/>`).join('')+`<circle cx="${w/2}" cy="${h-30}" r="22" fill="#fff" stroke="#555"/><g transform="translate(${w/2} ${h-30})"><g ${d.on?`class="phys-spin" style="animation-duration:${sp}s"`:''}>${[0,120,240].map(a=>`<path d="M0 0 C6-6 10-14 0-20 C-6-14-6-6 0 0Z" fill="#475569" transform="rotate(${a})"/>`).join('')}</g></g>`+X(w/2,24,d.b+' '+m,8,dk?'#fff':'#111')+X(w/2,h-3,d.s.kw+' kW · '+fm(Iof(d))+' A',9,dk?'#fff':'#111')}
else if(t==='sock'){s=R(0,0,w,h,B[0])+`<circle cx="${w/2-12}" cy="34" r="6" fill="#222"/><circle cx="${w/2+12}" cy="34" r="6" fill="#222"/>`+R(w/2-9,52,18,5,'#999','')+X(w/2,h-6,d.s.kw+' kW',9)+(d.on?`<circle cx="${w-9}" cy="9" r="4" fill="#2fb344"/>`:'')}
else if(t==='src'){s=R(0,0,w,h,'#1f2937')+X(w/2,18,'ŞEBEKE 3~ 400 V 50 Hz',9,'#fff')}
return s}
const sk=d=>d.t==='src'?'':'';
function draw(){const svg=$('#phSvg');if(!svg)return;let h='';
h+=RY.map(y=>`<rect x="10" y="${y+4}" width="${VW-20}" height="9" fill="#9aa4b2" stroke="#6b7280"/>`+Array.from({length:30},(_,i)=>`<circle cx="${40+i*38}" cy="${y+8.5}" r="2" fill="#6b7280"/>`).join('')).join('');
const bad=new Set(issues.filter(i=>i.lv==='e').flatMap(i=>i.ids));
devs.forEach(d=>{const w=T(d).w*M,h2=T(d).h;h+=`<g class="phd" data-id="${d.id}" transform="translate(${d.x},${d.y})"><g class="phb" style="cursor:${run?'pointer':'grab'}">${art(d)}</g>${sel&&sel.d===d.id?`<rect x="-4" y="-4" width="${w+8}" height="${h2+8}" fill="none" stroke="#e8590c" stroke-dasharray="5 3" stroke-width="2"/>`:''}${bad.has(d.id)?`<rect x="-4" y="-4" width="${w+8}" height="${h2+8}" fill="none" stroke="#e03131" stroke-width="2.5"/>`:''}</g>`});
let ws='';wires.forEach(w=>{const[a,b]=[pinXY(dev(w.a[0]),w.a[1]),pinXY(dev(w.b[0]),w.b[1])],ya=pinXY(dev(w.a[0]),w.a[1])[1],da=T(dev(w.a[0])).pins[w.a[1]][2]===0?-1:1,db=T(dev(w.b[0])).pins[w.b[1]][2]===0?-1:1,y1=a[1]+da*14,y2=b[1]+db*14,ym=da===db?(da<0?Math.min(y1,y2)-10:Math.max(y1,y2)+10)+((w.id%5)-2)*5:(y1+y2)/2+((w.id%5)-2)*5,
lb=run&&LB[FX(key(...w.a))],c=lb&&lb.size===1?WC[[...lb][0]]:'#7b8494',on=run&&lb&&lb.size>0,p=`M${a[0]} ${a[1]} V${y1} V${ym} H${b[0]} V${y2} V${b[1]}`.replace(/V(-?[\d.]+) V/,'V$1 V'),sw=1.6+Math.sqrt(w.mm)*.9;
ws+=`<g class="phw" data-w="${w.id}"><path d="${p}" fill="none" stroke="#0004" stroke-width="${sw+2}"/><path d="${p}" fill="none" stroke="${c}" stroke-width="${sw}"/>${on?`<path class="phflow" d="${p}" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 9"/>`:''}${sel&&sel.w===w.id?`<path d="${p}" fill="none" stroke="#e8590c" stroke-width="2" stroke-dasharray="4 4"/>`:''}<path d="${p}" fill="none" stroke="transparent" stroke-width="12"/><text x="${(a[0]+b[0])/2+4}" y="${ym-3}" font-size="9" fill="#222" font-family="system-ui">${w.mm}</text></g>`});
let pins='';devs.forEach(d=>T(d).pins.forEach((q,i)=>{const x=d.x+q[1],y=d.y+q[2],top=q[2]===0,a=wst&&wst[0]===d.id&&wst[1]===i;pins+=`<circle class="phpin" data-d="${d.id}" data-p="${i}" cx="${x}" cy="${y}" r="6.5" fill="${a?'#e8590c':'#d1d5db'}" stroke="#374151" stroke-width="1.4"/><text x="${x}" y="${top?y+16:y-9}" text-anchor="middle" font-size="8" fill="#111" font-family="system-ui">${q[0]}</text>`}));
svg.innerHTML=h+ws+pins;panel();sigSet()}
const sigSet=()=>{sig=JSON.stringify([devs.map(d=>[d.on,d.trip,d.coil,d.run,d.off,Math.round(d.f)]),run])};
function panel(){const p=$('#phSide');let h='';const d=sel&&sel.d&&dev(sel.d),w=sel&&sel.w&&wires.find(x=>x.id===sel.w);
if(d){h+=`<h3>${DV[d.t].n} <small>#${d.id}</small></h3>`;if(DV[d.t].br.length>1)h+=`<label>Marka<select data-k="b">${DV[d.t].br.map(b=>`<option${b===d.b?' selected':''}>${b}</option>`).join('')}</select></label><div class="phm">${d.b} ${mdl(d)}</div>`;
Object.entries(DV[d.t].s).forEach(([k,v])=>h+=`<label>${v.l}<select data-s="${k}">${v.o.map(o=>`<option value="${o}"${String(o)===String(d.s[k])?' selected':''}>${typeof o==='number'?fm(o):o}</option>`).join('')}</select></label>`);
h+=`<button data-a="del">Cihazı sil</button>`}
else if(w){h+=`<h3>Kablo <small>#${w.id}</small></h3><label>Kesit (mm²)<select data-w="mm">${MMS.map(m=>`<option${m===w.mm?' selected':''}>${m}</option>`).join('')}</select></label><label>Boy (m)<input data-w="len" type="number" min="0.5" step="0.5" value="${w.len}"></label><div class="phm">Taşıma kapasitesi: ${AMP[w.mm]} A</div><button data-a="del">Kabloyu sil</button>`}
else h+=`<div class="phm">Bir cihaz ya da kablo seç. Bağlamak için iki bağlantı ucuna sırayla tıkla; yeni kablo üstteki kesit ve boyla çizilir.</div>`;
const e=issues.filter(i=>i.lv==='e').length,wn=issues.length-e;
h+=`<h4 class="${e?'bad':'ok'}">Pano kontrolü: ${e?e+' hata':'hata yok'}${wn?', '+wn+' uyarı':''}</h4>`+(tripMsg.length?tripMsg.map(m=>`<div class="phi e">${m}</div>`).join(''):'')+issues.map(i=>`<div class="phi ${i.lv}">${i.m}</div>`).join('')||'';
p.innerHTML=h}
/* --- arayüz --- */
const st=document.createElement('style');st.textContent=`#pagePhys.on{display:flex!important;flex-direction:column;overflow:hidden}#phBar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 16px;background:#fff;border-bottom:1px solid var(--line)}#phBar b{font-size:18px;margin-right:8px}#phBar button,#phSide button,#phPal button{font:600 14px system-ui;border:1px solid var(--line);background:#fff;border-radius:10px;padding:8px 12px;cursor:pointer}#phBar button.on{background:#1f2430;color:#fff}#phBar button.go{background:#2f9e44;color:#fff;border-color:#2f9e44}#phBar button.go.on{background:#e03131;border-color:#e03131}#phBar label,#phSide label{display:flex;flex-direction:column;font-size:12px;color:var(--muted);gap:3px;margin:8px 0}#phBar label{flex-direction:row;align-items:center;margin:0}#phBar select,#phBar input,#phSide select,#phSide input{font:600 14px system-ui;padding:6px 8px;border:1px solid var(--line);border-radius:8px;color:var(--ink);background:#fff}#phMain{flex:1;min-height:0;display:grid;grid-template-columns:190px 1fr 320px}#phPal,#phSide{background:#fff;overflow:auto;padding:12px}#phPal{border-right:1px solid var(--line)}#phPal h5{margin:12px 0 6px;font-size:12px;color:var(--muted)}#phPal button{display:block;width:100%;text-align:left;margin-bottom:6px;font-size:13px}#phSide{border-left:1px solid var(--line)}#phSide h3{margin:0 0 6px;font-size:16px}#phSide h4{margin:16px 0 6px;font-size:14px}#phSide h4.bad{color:#e03131}#phSide h4.ok{color:#2f9e44}.phm{font-size:12px;color:var(--muted);margin:4px 0 8px}.phi{font-size:12.5px;padding:7px 9px;border-radius:8px;margin:5px 0;background:#fff4e5;border-left:3px solid #f59f00}.phi.e{background:#ffe9e9;border-color:#e03131}#phWrap{overflow:auto;background:#e9ebee;padding:12px}#phSvg{width:100%;min-width:900px;background:#f7f7f4;border-radius:6px;box-shadow:0 2px 12px rgba(0,0,0,.15);touch-action:none;user-select:none}.phpin{cursor:crosshair}.phw{cursor:pointer}.phflow{animation:phflow .7s linear infinite}.phys-spin{animation:phsp .6s linear infinite;transform-origin:0 0}@keyframes phflow{to{stroke-dashoffset:-12}}@keyframes phsp{to{transform:rotate(360deg)}}@media(max-width:900px){#phMain{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.phflow,.phys-spin{animation:none}}`;document.head.appendChild(st);
const pg=document.createElement('section');pg.className='page';pg.id='pagePhys';
pg.innerHTML=`<div id="phBar"><b>Fiziksel pano</b><button class="go" id="phRun">▶ Çalıştır</button><label>Kesit<select id="phMm">${MMS.map(m=>`<option${m===2.5?' selected':''}>${m}</option>`).join('')}</select> mm²</label><label>Boy<input id="phLen" type="number" min="0.5" step="0.5" value="3" style="width:64px"> m</label><button id="phEx">Örnek pano</button><button id="phClr">Temizle</button></div><div id="phMain"><div id="phPal"></div><div id="phWrap"><svg id="phSvg" viewBox="0 0 ${VW} ${VH}"></svg></div><div id="phSide"></div></div>`;
$('#content').appendChild(pg);
$('#phPal').innerHTML=CATS.map(c=>`<h5>${c}</h5>`+Object.entries(DV).filter(([,v])=>v.c===c).map(([k,v])=>`<button data-add="${k}">${v.n}</button>`).join('')).join('');
const nb=document.createElement('button');nb.className='nv';nb.innerHTML='<span class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M8 9v6M13 15v6"/></svg></span>Fiziksel';$('#nav').appendChild(nb);
nb.onclick=()=>{document.querySelectorAll('.page.on').forEach(p=>p.classList.remove('on'));pg.classList.add('on');document.querySelectorAll('.nv').forEach(x=>x.classList.toggle('on',x===nb));document.body.classList.remove('taskmode','libmode','drawpage');try{if(mode==='sim')setMode('edit')}catch(e){}refresh()};
document.addEventListener('click',e=>{const x=e.target.closest('.nv');if(x&&x!==nb)pg.classList.remove('on')},true);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({devs:devs.map(({id,t,x,y,b,s,on})=>({id,t,x,y,b,s,on}),wires,nid}))}catch(e){}};
function load(){try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&o.devs){devs=o.devs.map(d=>Object.assign({f:0},d));wires=o.wires||[];nid=o.nid||1;return}}catch(e){}sample()}
const refresh=()=>{solve();analyze();draw();save()};
function sample(){devs=[];wires=[];nid=1;const s=add('src',40),a=add('mcb3',40),c=add('cont',40),t=add('tor',40+4*M+30),mo=add('motor',40),k=add('mcb1',40+3*M+20);c.x=a.x+3*M+30;t.x=c.x+4*M+30;mo.x=t.x+3*M+40;k.x=mo.x+5*M+30;k.y=RY[1]+14;a.x=40;
const W=(x,i,y,j,m=2.5)=>wires.push({id:nid++,a:[x.id,i],b:[y.id,j],mm:m,len:3});
for(let i=0;i<3;i++){W(s,i,a,i);W(a,3+i,c,i);W(c,3+i,t,i);W(t,3+i,mo,i)}W(s,4,mo,3);W(s,0,k,0,1.5);W(k,1,c,6,1.5);W(c,7,s,3,1.5)}
$('#phPal').onclick=e=>{const b=e.target.closest('[data-add]');if(!b)return;const d=add(b.dataset.add);sel={d:d.id};refresh()};
$('#phRun').onclick=e=>{run=!run;e.currentTarget.classList.toggle('on',run);e.currentTarget.textContent=run?'■ Durdur':'▶ Çalıştır';if(!run){devs.forEach(d=>{d.trip=0;d.heat=0;d.f=0;d.run=0;if(/^(motor|sock)/.test(d.t))d.on=0});tripMsg=[]}refresh()};
$('#phMm').onchange=e=>{mm=+e.target.value};$('#phLen').onchange=e=>{len=+e.target.value||3};
$('#phEx').onclick=()=>{sample();sel=null;refresh()};$('#phClr').onclick=()=>{devs=[];wires=[];sel=null;wst=null;refresh()};
$('#phSide').onchange=e=>{const t=e.target,d=sel&&sel.d&&dev(sel.d),w=sel&&sel.w&&wires.find(x=>x.id===sel.w);
if(d&&t.dataset.k==='b')d.b=t.value;else if(d&&t.dataset.s){const o=DV[d.t].s[t.dataset.s].o;d.s[t.dataset.s]=o.find(v=>String(v)===t.value)}else if(w&&t.dataset.w==='mm')w.mm=+t.value;else if(w&&t.dataset.w==='len')w.len=+t.value||1;refresh()};
$('#phSide').onclick=e=>{if(e.target.dataset.a!=='del')return;if(sel.d){wires=wires.filter(w=>w.a[0]!==sel.d&&w.b[0]!==sel.d);devs=devs.filter(d=>d.id!==sel.d)}else wires=wires.filter(w=>w.id!==sel.w);sel=null;refresh()};
let dr=null;const svg=$('#phSvg'),pt=e=>{const r=svg.getBoundingClientRect();return[(e.clientX-r.left)*VW/r.width,(e.clientY-r.top)*VW/r.width]};
svg.addEventListener('pointerdown',e=>{const pin=e.target.closest('.phpin'),g=e.target.closest('.phd'),w=e.target.closest('.phw');
if(pin){const a=[+pin.dataset.d,+pin.dataset.p];if(!wst)wst=a;else{if(wst[0]!==a[0]||wst[1]!==a[1])if(!wires.some(x=>(x.a+''===wst+''&&x.b+''===a+'')||(x.b+''===wst+''&&x.a+''===a+'')))wires.push({id:nid++,a:wst,b:a,mm,len});wst=null}refresh();return}
if(g){const d=dev(+g.dataset.id),[x,y]=pt(e);dr={d,ox:x-d.x,oy:y-d.y,x0:x,y0:y,mv:0};sel={d:d.id};svg.setPointerCapture(e.pointerId);draw();return}
if(w){sel={w:+w.dataset.w};draw();return}sel=null;wst=null;draw()});
svg.addEventListener('pointermove',e=>{if(!dr)return;const[x,y]=pt(e);if(Math.hypot(x-dr.x0,y-dr.y0)>5)dr.mv=1;if(!dr.mv)return;const d=dr.d,Td=T(d);d.x=Math.max(10,Math.min(VW-Td.w*M-10,Math.round((x-dr.ox)/13)*13));const ty=y-dr.oy-14;d.y=RY.reduce((b,v)=>Math.abs(v-ty)<Math.abs(b-ty)?v:b,RY[0])+14;draw()});
svg.addEventListener('pointerup',()=>{if(!dr)return;const d=dr.d;if(!dr.mv&&run){if(/^(mcb|rcd|mpcb)/.test(d.t)){if(d.trip){d.trip=0;d.on=1}else d.on=d.on?0:1}else if(d.t==='tor')d.trip=0;else if(d.t==='cont')d.off=!d.off;else if(d.t==='vfd'){if(d.trip)d.trip=0;d.run=!d.run}}dr=null;refresh()});
document.addEventListener('keydown',e=>{if(!pg.classList.contains('on')||!sel||e.target.matches('input,select'))return;if(e.key==='Delete'||e.key==='Backspace'){$('#phSide').onclick({target:{dataset:{a:'del'}}})}});
load();setInterval(()=>{if(!pg.classList.contains('on'))return;if(run){step(.1);analyze();const s=JSON.stringify([devs.map(d=>[d.on,d.trip,d.coil,d.run,d.off,Math.round(d.f)]),run,tripMsg]);if(s!==sig){draw();sig=s}}},100);
})();
