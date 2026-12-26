/* ระบบเกม */
{
const $=i=>document.getElementById(i),main=$('main'),pic=$('pic');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const pick=a=>a[Math.floor(Math.random()*a.length)],cl=v=>Math.max(0,Math.min(100,Math.round(v)));
const baht=n=>Math.round(n).toLocaleString('en-US')+' บาท';
const REG={north:'ภาคเหนือ',isan:'ภาคอีสาน',central:'ภาคกลาง',south:'ภาคใต้',bkk:'กรุงเทพฯ'};
const REGT={north:'บ้านหลังเล็กเชิงเขา ตอนเช้ามีหมอกลงถึงหน้าประตู',isan:'บ้านกลางทุ่งนา ตอนเย็นได้ยินเสียงแคนมาแต่ไกล',central:'บ้านริมคลอง มีเรือขายก๋วยเตี๋ยวผ่านหน้าบ้านทุกเช้า',south:'บ้านใกล้ทะเล ได้ยินเสียงคลื่นตลอดทั้งคืน',bkk:'บ้านในซอยเล็ก ๆ ที่ไม่เคยเงียบเลยสักคืน'};
const WE=[['ต้องประหยัดมาก',20000],['พอมีพอกิน',80000],['ฐานะปานกลาง',250000],['ค่อนข้างสบาย',900000],['ร่ำรวย',4000000]];
const JOB={lab:['นักเทคนิคการแพทย์',22000],teach:['ครู',19000],dev:['โปรแกรมเมอร์',30000],mech:['ช่างซ่อมรถ',18000],food:['คนขายอาหาร',20000],farm:['เกษตรกร',13000],nurse:['พยาบาล',20000],music:['นักดนตรี',15000],rider:['คนส่งของ',17000],clip:['คนทำคลิป',18000]};
const DEP={dc:'แผนกเคมีคลินิก',dm:'แผนกจุลชีววิทยา',db:'แผนกธนาคารเลือด',dp:'ประจำห้องเจาะเลือด',dh:'แผนกโลหิตวิทยา'};
const NM={f:['มะลิ','ใบเตย','น้ำฝน','ข้าวหอม','พลอย','จันทร์'],m:['ต้นกล้า','ภูผา','ก้อง','ดิน','ตะวัน','เมฆ']};
const ST={he:'สุขภาพ',ha:'ความสุข',sk:'ความรู้',fr:'คนรอบข้าง'};
const FZ=[['ปกติ',18],['ใหญ่',20],['ใหญ่มาก',25]];
const PV=4,M=()=>MODES[S.mode]||MODES.thai,PL=()=>S.pl||M().plan,ER=()=>S.era&&ERAS[S.era];
let S={v:1,view:'home'},U={fz:1,auto:false,spd:1,hold:null,stop:false,snd:true,album:[],hist:{},dh:{},eh:{}};
const KEY='kerdma1';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({S,U}))}catch(e){}};
const sub1=t=>String(t).replace(/\{(\w+)\}/g,(m,k)=>S.sl&&S.sl[k]!=null?S.sl[k]:{n:S.n,p:S.p,k:S.k}[k]??(ER()?ER().w[k]??(/^j\d$/.test(k)?ER().jobs[k[1]]:m):m)),sub=t=>sub1(sub1(t)),fill=t=>esc(sub(t));
/* สุ่มคำให้เรื่องที่ประกอบใหม่ */
const slots=e=>{if(!e.g)return{};const v=typeof e.v=='function'?e.v(S):e.v,o=v?{...pick(v)}:{};for(const k in e.x||{})o[k]=pick(e.x[k]).replace(/\{p\}/g,S.p);return o};
/* เลือกเรื่องที่เคยเจอน้อยที่สุดก่อน นับข้ามทุกชีวิต */
const fresh=av=>{const w=av.map(e=>1/(1+(U.hist[e.id]||0)*(e.g?.5:1))**2*(e.c&&!e.g?2:1));let q=Math.random()*w.reduce((a,b)=>a+b,0);return av.find((e,i)=>(q-=w[i])<0)||av[0]};
function diary(from,to){
 const n=to-from>=5?3:2,av=DIARY.map((d,i)=>[d,i]).filter(([d,i])=>S.age>=d[0]&&S.age<=d[1]&&!S.dd.includes(i)&&(!d[3]||d[3](S))&&(!/\{p\}/.test(d[2])||S.f.mate));
 av.sort((a,b)=>(U.dh[a[1]]||0)-(U.dh[b[1]]||0)+(Math.random()-.5)*1.5);
 return av.slice(0,n).map(([d,i],j)=>{S.dd.push(i);U.dh[i]=(U.dh[i]||0)+1;return[from+1+Math.floor(j*(to-from-1)/n),sub(d[2]).replace(/\(([^)]*\/[^)]*)\)/g,(m,x)=>pick(x.split('/')))]});
}
const paras=t=>fill(t).split('|').map(x=>`<p>${x}</p>`).join('');

/* เสียงสั้น ๆ */
let ac;const beep=(...f)=>{if(!U.snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();f.forEach((q,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type='triangle';o.frequency.value=q;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.32)})}catch(e){}};

function born(par,mode){
 const md=(par?par.mode:mode||S.mode)||'thai',mo=MODES[md]||MODES.thai;
 const g=pick(['f','m']),w=!par&&mo.w!=null?mo.w:par?(par.m>2e6?4:par.m>7e5?3:par.m>2e5?2:par.m>5e4?1:0):pick([0,0,1,1,1,2,2,2,3,3,4]),r=(a,b)=>a+Math.floor(Math.random()*(b-a));
 S={v:1,view:'birth',gen:par?par.gen+1:1,par:par?par.n:'',g:par?par.kg:g,n:par?par.k:pick(NM[g]),reg:par?par.reg:pick(Object.keys(REG)),w,m:!par&&mo.m||WE[w][1],mode:md,bt:birthText(),
 he:r(58,82),ha:r(55,75)+(par&&par.f.kidhappy?8:0),sk:r(26,42)+(par?Math.round(par.sk/12):0),fr:r(30,46),age:0,i:-1,f:{},seen:[],log:[],job:'',ev:'',res:null,note:'',sl:{},dd:[],di:[],w2:0,lr:0,pv:PV,dr:!par&&mo.dr||pick(Object.keys(DREAM))};
 if(mo.st&&!par)for(const k in ST)S[k]=cl(S[k]+mo.st);
 S.p=pick([...NM.f,...NM.m].filter(x=>x!=S.n));S.kg=pick(['f','m']);S.k=pick(NM[S.kg].filter(x=>x!=S.n&&x!=S.p));
 if(mo.hist){Object.assign(S,eraBorn(U.eh));const e=ER();S.n=pick(e[S.g]);S.p=pick([...e.f,...e.m].filter(x=>x!=S.n));S.dr='';S.bt=S.bt.replace(/ พยาบาล.*/,'').replace('ไฟดับทั้งเมือง','ฟ้าใสเป็นพิเศษ').replace('มีงานวัดพอดี','มีงานฉลองพอดี').replace(/ หนัก [\d,]+ กรัม/,'')}
 show();
}
const span=()=>Math.min(S.era=='berlin'?82:120,62+Math.round(S.he*.24+S.ha*.08));
function next(){
 S.res=null;S.adv=null;S.note='';S.di=[];S.dd=S.dd||[];
 for(;;){
  S.i++;const st=PL()[S.i];
  if(!st||S.he<=0||(st[0]>60&&st[0]>span())){S.age=Math.max(S.age,S.he<=0?S.age+1:span());return end()}
  let id=st[1],e=EV[id];
  if(!e){let pool=id=='job'?S.job:id;if(id=='labx'&&S.job!='lab')continue;
   const get=ps=>Object.values(EV).filter(x=>ps.includes(x.pool)&&!S.seen.includes(x.id)&&(!x.c||x.c(S)));
   let av=(id=='adult'||id=='mid')&&(S.w2||0)<2&&Math.random()<.4?get(['world']):[];
   if(av.length)S.w2=(S.w2||0)+1;else av=get(id=='labx'?['lab']:id=='job'?[S.job,'anyjob']:[id]);
   if(!av.length)continue;e=fresh(av)}
  else if(e.c&&!e.c(S))continue;
  const y=st[0]-S.age,old=S.age;S.age=st[0];
  if(S.era);
  else if(S.job&&old<60){let inc=JOB[S.job][1]*(1+(old-22)*.025)*12*y*(.07+S.sk/1300);if(S.f.kid)inc-=9000*y;if(S.f.mort)inc-=14000*y;S.m+=inc;S.note=inc>=0?`ช่วง ${y} ปีที่ผ่านมา คุณเก็บเงินได้ ${baht(inc)}`:`ช่วง ${y} ปีที่ผ่านมา รายจ่ายมากกว่ารายได้ เงินลดลง ${baht(-inc)}`}
  else if(old>=60){const c=24000*y;S.note=S.m>=c?`ช่วง ${y} ปีที่ผ่านมา คุณใช้เงินเก็บไป ${baht(c)}`:'เงินเก็บใกล้หมดแล้ว คุณต้องใช้จ่ายอย่างระวังมากขึ้น';if(S.m<c)S.ha=cl(S.ha-6);S.m-=c}
  S.fn='';const sg=stageOf(S),fo=S.fo&&sg&&FOCUS[sg].find(x=>x[0]==S.fo);
  if(fo){(S.fc=S.fc||{})[fo[0]]=(S.fc[fo[0]]||0)+1;const Y=Math.min(6,y),d=[];for(const k in fo[2]){const v=fo[2][k]*Y;
    if(k=='m'){if(!S.era){const o=S.m;S.m=Math.max(0,S.m+v*(old<20&&S.job?0:1));if(Math.round(S.m-o))d.push(`เงิน ${v>0?'เพิ่มขึ้น':'ลดลง'} ${baht(Math.abs(S.m-o))}`)}}
    else{const o=S[k];S[k]=cl(o+(v>0?v*Math.min(1.3,(100-o)/45):v));if(S[k]!=o)d.push(`${ST[k]} ${S[k]>o?'เพิ่มขึ้น':'ลดลง'} ${Math.abs(S[k]-o)}`)}}
   if(fo[4])S.f[fo[4]]=1;S.fn=`ช่วงที่ผ่านมาคุณเน้น “${fo[1]}” ${pick(fo[3])}${d.length?` (${d.join(', ')})`:''}`}
  else if(sg)S.fo='';
  if(S.m<0)S.m=0;
  const dk=Math.min(1,PL().length/34)*(S.age<6?0:1);S.fr=cl(S.fr-y*.8*dk);S.ha=cl(S.ha-y*.7*dk);
  if(S.age>40)S.he=cl(S.he-y*(S.age>60?1.1:.7)*dk);
  if(S.he<=0)return end();
  const lr=Math.max(18,S.lr||0,S.lr?0:old);if(!S.era&&old>=18&&S.age-lr>=3){S.di=diary(lr,S.age);S.lr=S.age}
  S.sl=slots(e);S.ev=e.id;S.seen.push(e.id);U.hist[e.id]=(U.hist[e.id]||0)+1;S.view=S.di.length?'road':'event';return show();
 }
}
const allow=(c,i)=>{const on=(M().only||{})[S.ev];return !(on?!on(c):c.c&&!c.c(S))&&!(c.need&&S.m<c.need)};
const can=()=>EV[S.ev].ch.map((c,i)=>i).filter(i=>allow(EV[S.ev].ch[i],i));
const helper=()=>S.age<13?(S.era?'พ่อแม่':'แม่'):S.age>=60&&S.f.kid?S.k:S.f.mate?S.p:'เพื่อน';
/* ขอคำแนะนำ: คนใกล้ตัวชี้ข้อที่น่าจะดี แต่ไม่ได้ถูกเสมอ */
function advise(){const sum=e=>Object.entries(e||{}).reduce((a,[k,v])=>a+(k=='m'?v/15000:v),0),a=can(),val=i=>{const c=EV[S.ev].ch[i];return c.p?c.p*sum(c.e)+(1-c.p)*sum(c.e2||c.e):sum(c.e)};
 S.adv={i:Math.random()<.75?a.reduce((b,i)=>val(i)>val(b)?i:b,a[0]):pick(a),w:helper()};beep(523,587);const y=main.scrollTop,w=scrollY;show();main.scrollTop=y;scrollTo(0,w)}
function coin(){const i=pick(can());choose(i,`เหรียญเลือกให้คุณ: “${sub(EV[S.ev].ch[i].t).replace(/[“”]/g,'')}”|`)}
function choose(n,pre=''){
 const E0=EV[S.ev],c=E0.ch[n],one=t=>Array.isArray(t)?pick(t):t,ok=!c.p||Math.random()<c.p,e={...(ok?c.e:c.e2||c.e)},m0=S.m;
 for(const k in ST)if(e[k]){const o=S[k];S[k]=cl(o+(e[k]>0?Math.max(1,e[k]*Math.min(1,(100-o)/65)):e[k]));e[k]=S[k]-o}
 if(S.era)delete e.m;if(c.hj!=null)S.hj=ER().jobs[c.hj];if(c.hjt)S.hj=c.hjt;if(E0.fact)(S.fx=S.fx||[]).push(S.ev);
 if(e.m&&E0.g&&!E0.main&&!c.need)e.m=Math.round(e.m*(.75+Math.random()*.6)/500)*500;
 if(e.m){S.m=Math.max(0,S.m+e.m);e.m=S.m-m0}
 const f=ok?c.f:c.f2;if(f)f.split(',').forEach(x=>S.f[x]=1);
 let x='';
 if(c.job){S.job=c.job;const keep=Math.round(S.m*.3);e.m=(S.f.loan?-60000:0);S.m=Math.max(0,keep+e.m);e.m=0;x=`|พ่อกับแม่แบ่งเงินให้ตั้งตัว${S.f.loan?' และคุณทยอยคืนเงินกู้เรียนไปแล้ว':''} ตอนนี้คุณมีเงินของตัวเอง ${baht(S.m)}`}
 S.log.push([S.age,sub(E0.title),sub(c.t).replace(/[“”]/g,'')]);
 S.res={r:pre+one(ok?c.r:c.r2)+x,e};S.view='result';beep(...(ok&&(e.ha||0)>=0?[523,659,784]:[392,330]));show();
}
const title=()=>S.era?HTITLE(S):S.he<=0&&S.age<60?['ดาวที่ส่องแสงสั้น ๆ','ชีวิตของคุณไม่ยาวนัก แต่ทุกคนที่เคยเจอคุณยังพูดถึงคุณอยู่']:
 S.f.expert&&S.sk>=93&&S.ha>=55?['ตำนานแห่งห้องแล็บ','เครื่องตรวจในแล็บยังมีชื่อที่คุณตั้งไว้ และทุกคนยังทักมันทุกเช้า']:
 S.f.head&&S.fr>=66?['หัวหน้าที่ทุกคนคิดถึง','ตารางเวรวันนั้นว่างทั้งแล็บ เพราะทุกคนขอมาส่งคุณ']:
 S.f.clinic&&S.fr>=58?['คลินิกใจดีหน้าปากซอย','ป้ายร้านยังอยู่ที่เดิม และมีคนเอาทุเรียนมาวางไว้หน้าประตู']:
 S.seen.includes('lg1')&&S.ha>=84?['ขวัญใจเวรดึก','ตอนตีสาม คนในแล็บยังได้ยินเพลงลูกทุ่งของคุณแว่วมา และไม่มีใครกลัวเลย']:
 lead();
/* ฉายาตามด้านที่เด่นที่สุดของชีวิตนั้น เทียบกับค่าเฉลี่ยของผู้เล่น และตามสิ่งที่เลือกเน้นบ่อย */
const UF=[62,10,74,7,78,6];
const lead=()=>{const n=S.fc||{},u=used(S),q=(...a)=>a.reduce((t,k)=>t+(n[k]||0),0)*.22,z=[
 [(S.fr-UF[0]-UF[1]*u)/13+q('friend','fam','near'),'คนที่ทั้งซอยรัก','งานอำลาของคุณมีคนมาแน่นจนต้องยืมเก้าอี้จากวัด'],
 [(S.sk-UF[2]-UF[3]*u)/12+q('study','learn','read','teach'),'ผู้รู้แห่งยุค','คำสอนของคุณยังถูกพูดต่อในหมู่คนรุ่นหลัง'],
 [(S.ha-UF[4]-UF[5]*u)/11+q('play','hobby','calm'),'คนที่ยิ้มได้ทุกวัน','คุณอาจไม่มีทุกอย่าง แต่คุณพอใจกับสิ่งที่มี'],
 [(S.age-81)/7+q('health','sport'),'คนแข็งแรงประจำซอย','คุณเดินเร็วกว่าหลานจนวันสุดท้าย และหมอยังเอาคุณไปเล่าให้คนไข้ฟัง'],
 [(S.f.trav?.2+.3*u:-2)+q('trip'),'นักเดินทาง','ในกระเป๋าใบเก่าของคุณมีตั๋วรถไฟ ทราย และที่อยู่ของเพื่อนอีกหลายเมือง'],
 [(S.f.help?.35:-2)+q('give','camp'),'ผู้ให้','มีคนแปลกหน้าหลายคนมาส่งคุณ และทุกคนบอกว่า “เคยช่วยผมไว้ครับ”'],
 [(S.f.art||S.job=='music'||S.f.guitar?.5:-2)+q('music','art','write'),'ศิลปินประจำบ้าน','เพลงและรูปของคุณยังอยู่ในบ้านทุกหลังที่คุณเคยรัก'],
 S.m>=1500000&&S.ha<60?[1.4,'รวยแต่เหงา','คุณมีทุกอย่างที่ซื้อได้ และเสียดายบางอย่างที่ซื้อไม่ได้']:[(S.m-1100000)/900000+q('work','save','job'),'เศรษฐีใจดี','คุณมีเงินมาก และรู้ว่าควรใช้มันกับใคร'],
 [S.m<150000?.9:-2,'นักสู้ตัวจริง','เงินไม่เคยเหลือมาก แต่คุณไม่เคยยอมแพ้เลยสักวัน'],
 [.3,'คนธรรมดาที่ไม่ธรรมดา','ไม่มีใครใช้ชีวิตเหมือนคุณ และไม่มีใครทำแทนคุณได้']];return z.sort((a,b)=>b[0]-a[0])[0].slice(1)};
function end(){S.view='end';S.t=title();U.album.unshift([S.n,S.age,S.t[0],S.era?ER().name:S.job?JOB[S.job][0]:'ยังไม่ได้ทำงาน']);U.album.length=Math.min(U.album.length,8);beep(523,494,440,392,523);show()}

/* แถบสถานะด้านบน อยู่ติดจอตลอด */
const SEX=()=>S.g=='f'?'หญิง':'ชาย';
function bar(){
 const on=!/home/.test(S.view),d=S.view=='result'&&S.res?S.res.e:{};
 $('ttl').innerHTML=on?`<b>${esc(S.n)}</b><span>${SEX()} ${S.view=='birth'||!S.age?'แรกเกิด':S.age+' ปี'}${S.era?'':` · ${baht(S.m)}`}</span>`:'<b>เกิดมาทั้งที</b>';
 $('bar').hidden=!on;if(on)$('bar').innerHTML=Object.entries(ST).map(([k,t])=>`<div class="${S[k]<30?'low':''}"><span>${t}</span><strong>${S[k]}${d[k]?`<em class="${d[k]>0?'':'dn'}">${d[k]>0?'+':'−'}${Math.abs(d[k])}</em>`:''}</strong><i><b style="width:${S[k]}%"></b></i></div>`).join('');
 document.documentElement.style.scrollPaddingTop=$('top').offsetHeight+'px';
}
const chips=()=>{const g=stageOf(S);return g?`<section class="focus" id="focus"><h3>ช่วงต่อไปอยากเน้นอะไร</h3><p class="who">เลือกแล้วมีผลไปเรื่อย ๆ จนกว่าจะเปลี่ยน</p><div>${FOCUS[g].map(f=>`<button data-f="${f[0]}" aria-pressed="${S.fo==f[0]}">${f[1]}</button>`).join('')}</div></section>`:''};
const go=(a,t)=>`<div class="stick"><button class="go" data-a="${a}">${t}</button></div>`;
const old=a=>a?`อายุ ${a} ปี`:'แรกเกิด';
const who=()=>`<p class="who">${esc(S.n)} ${old(S.age)}${S.job?` เป็น${S.age>=60?'อดีต':''}${JOB[S.job][0]}`:S.hj?` เป็น${S.age>=60?'อดีต':''}${S.hj}`:''}${S.era?`<br>${ER().name} · ${yearText(S.by+S.age)}`:''}</p>`;
const factBox=id=>{const e=EV[id];return`<aside class="fact"><b>เรื่องจริง</b><p>${esc(e.fact)}</p><p class="src">อ้างอิง: ${e.src.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(', ')}</p></aside>`};
const HOMEPIC={reg:'isan',age:9,g:'f',job:''};
const isAuto=()=>M().auto||U.auto;
function show(){
 let h='',sc,D=S;
 if(S.view=='home'){sc='home+d';D=HOMEPIC;h=`<h1 tabindex="-1">เกิดมาทั้งที</h1><p>ทุกคนเริ่มจากทารกตัวเล็ก ๆ เหมือนกัน แต่เลือกที่เกิดไม่ได้ จากนั้นชีวิตเป็นของคุณ</p><p>สิ่งที่เลือกไว้ตอนเด็ก อาจย้อนกลับมาหาคุณอีกครั้งตอนโต</p>${U.hold?`<button class="go" data-a="back">เล่นต่อ: ${esc(U.hold.n)} ${old(U.hold.age)}</button>`:''}<h3>อยากใช้ชีวิตแบบไหน</h3>${Object.entries(MODES).map(([k,m])=>`<button class="choice" data-m="${k}">${m.name}<small>${m.desc}</small></button>`).join('')}${window.INSTALL?INSTALL():''}${U.album.length?`<h3>ชีวิตที่เคยใช้มา</h3><ul class="tl">${U.album.map(a=>`<li>${esc(a[0])} — ${esc(a[2])}<span>${esc(a[3])} อายุ ${+a[1]} ปี</span></li>`).join('')}</ul>`:''}<p class="who">เรื่องและตัวละครแต่งขึ้น โอกาสต่าง ๆ ในเกมไม่ใช่สถิติจริง</p>`}
 else if(S.view=='birth'){sc=S.era?'h+m':'crib+m';h=`<p class="who">โหมด${M().name}${S.era?` · ${yearText(S.by)}`:''}</p><h2 tabindex="-1">อุแว้! คุณเกิดแล้ว</h2>${S.bt?`<p>${S.bt}</p>`:''}${S.era?`<p>คุณเป็น<b>เด็กผู้${SEX()}</b> เกิดที่ <b>${ER().name}</b> ${yearText(S.by)}</p><p>${ER().birth}</p>`:`<p>คุณเป็น<b>เด็กผู้${SEX()}</b> เกิดที่${REG[S.reg]} ${REGT[S.reg]}</p><p>${S.par?`คุณเป็นลูกของ ${esc(S.par)} นี่คือรุ่นที่ ${S.gen} ของครอบครัว `:''}ครอบครัวของคุณ<b>${WE[S.w][0]}</b> มีเงินเก็บ ${baht(S.m)}</p>`}${S.dr?`<p>ความฝันวัยเด็กของคุณคือ <b>${DREAM[S.dr][0]}</b></p>`:''}<label for="nm">ชื่อเล่นของคุณ (เปลี่ยนได้)</label><input id="nm" maxlength="14" autocomplete="off" value="${esc(S.n)}"><button class="go" data-a="next">เริ่มใช้ชีวิต</button>${S.par?'':'<button class="go alt" data-a="born">สุ่มเกิดใหม่</button>'}`}
 else if(S.view=='road'){sc=S.age>=60?'house'+(S.f.mate?'+p':''):S.job?JS[S.job]:'city';h=who()+`<h2 tabindex="-1">ระหว่างทาง</h2><ul class="tl">${S.di.map(d=>`<li><span>อายุ ${d[0]} ปี</span>${esc(d[1])}</li>`).join('')}</ul>${S.note?`<p class="who">${S.note}</p>`:''}${chips()}${go('walk','ไปต่อ')}`}
 else if(S.view=='event'){const e=EV[S.ev];sc=sub(e.scene);h=who()+`<h2 tabindex="-1">${fill(e.title)}</h2>${S.note&&!(S.di||[]).length?`<p class="who">${S.note}</p>`:''}${S.fn?`<p class="who">${esc(S.fn)}</p>`:''}${paras(e.text)}`+e.ch.map((c,i)=>{const on=(M().only||{})[S.ev];if(on?!on(c):c.c&&!c.c(S))return'';const no=c.need&&S.m<c.need;const hint=no?`ยังเลือกไม่ได้ ต้องมีเงิน ${baht(c.need)}`:[c.h,c.p&&`โอกาสสำเร็จ${c.p<.15?'น้อยมาก':c.p<.45?'ค่อนข้างน้อย':c.p<=.55?'ครึ่งต่อครึ่ง':'ค่อนข้างมาก'}`].filter(Boolean).join(' · ');const ad=S.adv&&S.adv.i==i;return`<button class="choice${ad?' adv':''}" data-c="${i}"${no?' disabled':''}>${fill(c.t)}${hint?`<small>${hint}</small>`:''}${ad?`<small class="up">${esc(S.adv.w)}แนะนำข้อนี้</small>`:''}</button>`}).join('')+`<div class="help">${S.age>=4&&!S.adv?`<button data-a="ask">ถาม${esc(helper())}</button>`:''}<button data-a="coin">โยนเหรียญ</button></div>`}
 else if(S.view=='result'){const e=EV[S.ev];sc=sub(e.scene);const it=Object.entries(S.res.e).filter(x=>x[1]);h=who()+`<h2 tabindex="-1">แล้วก็เป็นแบบนี้</h2>${paras(S.res.r)}${it.length?`<ul class="eff">${it.map(([k,v])=>`<li>${k=='m'?'เงิน':ST[k]} <span class="${v>0?'up':'dn'}">${v>0?'เพิ่มขึ้น':'ลดลง'} ${k=='m'?baht(Math.abs(v)):Math.abs(v)}</span></li>`).join('')}</ul>`:''}${e.fact?factBox(S.ev):''}${chips()}${go('next','ไปต่อ')}`}
 else{sc=S.era?'h'+(S.f.mate&&S.he>0?'+p':''):'house'+(S.f.mate?'+p':S.f.dog?'+d':'');h=`<p class="who">${esc(S.n)} จากไป${S.era&&S.he<=0?'':'อย่างสงบ'} ในวัย ${S.age} ปี${S.era?`<br>${ER().name} · ${yearText(S.by+S.age)}`:''}</p><h2 tabindex="-1">“${S.t[0]}”</h2><p>${S.t[1]}</p><p>${S.hj?`คุณเป็น${S.hj} `:''}${S.job?`คุณเป็น${JOB[S.job][0]}${DEP[Object.keys(DEP).find(k=>S.f[k])]||''} `:''}${S.f.mate?`ใช้ชีวิตคู่กับ ${esc(S.p)} `:''}${S.f.kid?`และมีลูกชื่อ ${esc(S.k)}`:''}</p>${S.dr?`<p>ตอนเด็กคุณฝันว่าจะ${DREAM[S.dr][0]} ${DREAM[S.dr][1](S)?'<b class="up">และคุณทำได้จริง</b>':'<b>ฝันนั้นไม่เป็นจริง</b> แต่ชีวิตก็พาคุณไปเจอเรื่องอื่นแทน'}</p>`:''}${S.f.kid?`<button class="go" data-a="heir">เล่นต่อเป็น ${esc(S.k)} (รุ่นลูก)</button>`:''}<button class="go ${S.f.kid?'alt':''}" data-a="born">${S.era?'ย้อนเวลาอีกครั้ง':'เกิดใหม่เป็นคนอื่น'}</button><button class="go alt" data-a="home">เลือกโหมดอื่น</button>${(S.fx||[]).length?`<h3>เหตุการณ์จริงที่คุณผ่านมา</h3>${S.fx.map(x=>`<h4>${fill(EV[x].title)}</h4>${factBox(x)}`).join('')}<p class="who">ตัวละคร ทางเลือก และเรื่องประจำวันแต่งขึ้น ส่วนกล่อง “เรื่องจริง” มีแหล่งอ้างอิงทุกข้อ</p>`:''}<h3>เรื่องราวที่คุณเลือก</h3><ul class="tl">${S.log.map(l=>`<li>${fill(l[1])}<span>${old(l[0])} เลือก: ${fill(l[2])}</span></li>`).join('')}</ul>`}
 if(isAuto()&&!/home|end/.test(S.view))h='<button class="go alt hold" data-a="stop">'+(U.stop?'เดินเรื่องต่อ':'หยุดไว้ก่อน')+'</button>'+h;
 pic.innerHTML=`<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice">${drawScene(sc,D)}</svg>`;
 main.innerHTML=h;bar();main.scrollTop=0;window.scrollTo(0,0);main.querySelector('[tabindex]').focus({preventScroll:true});save();auto();
}
/* โหมดเดินเรื่องเอง เวลารอตามความยาวข้อความ */
let tm;function auto(){
 clearTimeout(tm);if(!isAuto()||U.stop||$('menu').open||/home|end/.test(S.view))return;
 const go=()=>{if(document.hidden){tm=setTimeout(go,1500);return}
  if(S.view!='event'){const g=stageOf(S);if(g&&(!S.fo||Math.random()<.2))S.fo=pick(FOCUS[g])[0];return main.querySelector('[data-a=walk],[data-a=next]').click()}
  const b=pick([...main.querySelectorAll('[data-c]:not(:disabled)')]);b.classList.add('pick');b.scrollIntoView({block:'nearest'});tm=setTimeout(()=>choose(+b.dataset.c),1500)};
 const n=[...main.querySelectorAll('h2,p:not(.who),.choice,.tl li')].reduce((a,e)=>a+e.textContent.length,0);
 tm=setTimeout(go,Math.min(14000,2200+n*45)/U.spd*(window.FAST||1));
}
main.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.c!=null)return choose(+b.dataset.c);if(b.dataset.f){S.fo=S.fo==b.dataset.f?'':b.dataset.f;beep(587);$('focus').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.f==S.fo));return save()}if(b.dataset.m){beep(440,660);return born(null,b.dataset.m)}beep(440);({ask:advise,coin,born:()=>born(),next,walk:()=>{S.view='event';show()},heir:()=>born(S),home:()=>{if(S.view!='end')U.hold=S;S={v:1,view:'home'};show()},back:()=>{S=U.hold;U.hold=null;show()},stop:()=>{U.stop=!U.stop;show()}})[b.dataset.a]()});
main.addEventListener('input',e=>{if(e.target.id=='nm'){S.n=e.target.value.trim()||(ER()||NM)[S.g][0];save()}});
/* เมนู */
const menu=$('menu'),ui=()=>{document.documentElement.style.setProperty('--fs',FZ[U.fz][1]+'px');
 const play=!/home|end/.test(S.view),B=(a,t,v)=>`<button data-k="${a}"><span>${t}</span>${v?`<b>${v}</b>`:''}</button>`;
 $('mbody').innerHTML=(play?B('auto','ให้เกมเลือกแทน',isAuto()?'เปิด':'ปิด')+(isAuto()?B('spd','ความเร็ว',U.spd+' เท่า'):'')+B('log','บันทึกชีวิต')+B('home','พักไว้ แล้วกลับหน้าแรก'):'')+B('fz','ขนาดตัวหนังสือ',FZ[U.fz][0])+B('snd','เสียง',U.snd?'เปิด':'ปิด')+B('close','ปิดเมนู')};
$('mb').onclick=()=>{clearTimeout(tm);ui();menu.showModal()};
menu.addEventListener('close',()=>auto());
menu.addEventListener('click',e=>{if(e.target==menu)return menu.close();const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
 if(k=='close')return menu.close();
 if(k=='home'){menu.close();U.hold=S;S={v:1,view:'home'};return show()}
 if(k=='log'){$('mbody').innerHTML=`<h2>บันทึกชีวิต</h2>${S.log.length?`<ul class="tl">${[...S.log].reverse().map(l=>`<li>${fill(l[1])}<span>${old(l[0])} เลือก: ${fill(l[2])}</span></li>`).join('')}</ul>`:'<p>ชีวิตเพิ่งเริ่มต้น ยังไม่มีบันทึก</p>'}<button data-k="back"><span>กลับไปที่เมนู</span></button>`;return menu.scrollTo(0,0)}
 if(k=='auto'){if(M().auto)U.stop=!U.stop;else{U.auto=!U.auto;U.stop=false}show()}
 if(k=='spd')U.spd={1:2,2:4,4:1}[U.spd]||1;
 if(k=='fz')U.fz=(U.fz+1)%3;if(k=='snd'){U.snd=!U.snd;beep(523)}
 ui();bar();save();const n=$('mbody').querySelector(`[data-k=${k}]`);n&&n.focus()});
const fix=h=>h&&h.pv!==PV&&h.i>=0?{...h,i:(MODES[h.mode]||MODES.thai).plan.filter(x=>x[0]<=h.age).length-1,pv:PV}:h;
const start=d=>{try{const o=d&&d.S?d:JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.S&&o.S.v===1){U={...U,...o.U};U.hist=U.hist||{};U.dh=U.dh||{};U.eh=U.eh||{};U.hold=fix(U.hold);if(!o.S.ev||EV[o.S.ev]){S=o.S;if(S.view!='home'&&S.pv!==PV){if(S.i>=0)S.i=PL().filter(x=>x[0]<=S.age).length-1;S.pv=PV}}}}catch(e){}ui();show()};
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({S,U}));
hot&&hot.ready?hot.ready(start):start(hot&&hot.data);
}
