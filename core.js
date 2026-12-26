/* เครื่องยนต์ของเกม */
const $=i=>document.getElementById(i),R=Math.random,pick=a=>a[Math.floor(R()*a.length)],pick1=pick,cl=v=>Math.max(0,Math.min(100,v)),rd=Math.round;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ST={he:'สุขภาพ',ha:'ความสุข',sk:'ความรู้',fr:'คนรอบข้าง'},SC={he:'#6fd49a',ha:'#ffd08a',sk:'#6fc4e0',fr:'#ff9fae'};
const FZ=[['ปกติ',18],['ใหญ่',20],['ใหญ่มาก',24]],KEY='kerdma2';
let S={view:'home'},U={fz:1,spd:1,auto:false,snd:true,album:[],hist:{},eh:{},hold:null};
const save=()=>{if(!document.hidden)U.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify({S,U}))}catch(e){}};
const SEX=g=>g=='f'?'หญิง':'ชาย',ER=()=>S.era&&ERAS[S.era],year=(a=S.age)=>S.by+a,yTxt=(a=S.age)=>S.era?yearText(year(a)):`ค.ศ. ${year(a)}`;
const PF=()=>S.era?0:Math.max(.2,Math.min(7,(C[S.c].w/SAL.th)**.7));
/* เสียงเบา ๆ */
let ac;const beep=(...f)=>{if(!U.snd)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();f.forEach((q,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.16;o.type='sine';o.frequency.value=q;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.09,t+.03);g.gain.exponentialRampToValueAtTime(.0005,t+.7);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.72)})}catch(e){}};
/* แทนคำ */
const words=()=>{const w=ER()?ER().w:{},c=C[S.c]||{};return{n:S.n,p:S.mate?S.mate.n:S.p||S.pal||'เพื่อน',k:S.kids&&S.kids[0]?S.kids[0].n:S.k||'',pal:S.pal||'เพื่อน',pet:S.pet||'',j:S.job?WORK[S.job][0]:'',fest:c.fest,...(S.c&&!S.era&&!S.sv?foodWords(S):{food:c.food}),pl:S.pl0||S.pl2||'บ้าน',...w,...S.sl}};
const sub=t=>{const w=words();for(let i=0;i<3;i++)t=String(t).replace(/\{(\w+)\}/g,(m,k)=>w[k]!=null?w[k]:/^j\d$/.test(k)&&ER()?ER().jobs[k[1]]:m);return t},fill=t=>esc(sub(t));
const newName=g=>{const pool=(ER()?ER():nmd(S)?NM[S.nom]:C[S.c])[g],no=[S.n,S.pal,S.mate&&S.mate.n,S.sl&&S.sl.p2,...(S.kids||[]).map(k=>k.n)];const a=pool.filter(n=>!no.includes(n));return pick(a.length?a:pool)};
const sg=(v,u='')=>`${v>0?'+':'−'}${Math.abs(v).toLocaleString('en-US')}${u}`,chg=(d,m)=>[...Object.keys(ST).filter(k=>d[k]).map(k=>`${ST[k]} ${sg(d[k])}`),!S.era&&Math.abs(m)>=1?`เงิน ${m>0?'+':'−'}${money(Math.abs(m))}`:''].filter(Boolean).join(' · '),say=(t,o)=>{S.log.unshift({a:S.age,t,...o});if(S.log.length>260)S.log.length=260};
const bump=(e,q=1)=>{const d={};for(const k in ST)if(e[k]){const o=S[k],v=e[k]*q;S[k]=cl(o+(v>0?v*Math.min(1,(100-o)/55):v));if(rd(S[k])!=rd(o))d[k]=rd(S[k])-rd(o)}return d};

/* ---------- เกิด ---------- */
function chanceOf(k){return rd(BIRTHS/C[k].b)}
function draw(){const ks=Object.keys(C),t=ks.reduce((a,k)=>a+C[k].b,0);let q=R()*t;return ks.find(k=>(q-=C[k].b)<0)||'th'}
const WE=[['ยากจน',9000],['พอมีพอกิน',45000],['ฐานะปานกลาง',160000],['ค่อนข้างสบาย',600000],['ร่ำรวย',2600000]];
/* เกิดที่ไหนก็ได้: ราว 1 ใน 8 ได้เกิดเป็นคนเร่ร่อน (มากกว่าความจริง เพื่อให้ได้เจอ) */
const NOMP=.12,nomPick=()=>{const h=U.nh=U.nh||{},k=Object.keys(NM).map(x=>[x,(h[x]||0)+R()*.9]).sort((a,b)=>a[1]-b[1])[0][0];h[k]=(h[k]||0)+1;return k};
function born(o={}){
 if(!o.c&&o.mode=='world'&&!o.nom&&R()<NOMP)o={...o,nom:nomPick()};if(o.nom&&!o.c)o={...o,c:NM[o.nom].c};
 const c=o.c||draw(),g=o.g||(R()<.512?'m':'f'),w=o.w??pick([0,0,1,1,1,1,2,2,2,3,4]);
 S={v:2,view:'birth',mode:o.mode||'world',c,c0:c,g,w,by:o.by||2026,age:0,gen:o.gen||1,from:o.from||'',city:R()<.5?1:0,seed:1+Math.floor(R()*9999),
  he:60+R()*22,ha:55+R()*18,sk:14+R()*10+w*1.5,fr:38+R()*14,m:0,kids:[],log:[],seen:[],f:{},sl:{},used:[],w8:[],last:0,en:80,sx:{},later:[],yc:{},yn:0,as:[],loans:[],dl:{},job:'',hb:{},way:{},done:{}};
 if(o.era){Object.assign(S,o.era);S.view='birth';S.plan=o.era.pl;delete S.pl;S.i=0;const e=ER();S.c='';S.n=pick(e[g]);S.p=pick([...e.f,...e.m].filter(n=>n!=S.n));S.f={}}
 else{S.n=o.n||pick(C[c][g]);S.pl2=S.pl0=C[c].pl[S.city];S.city0=S.city;S.m=rd(WE[w][1]*PF())+(o.m||0)}
 S.era?S.bio=EB[S.era][0]:place(S);S.hs=S.era?EB[S.era][1]:C[c].hs;if(!S.era&&o.mode!='lab'){const nk=o.nom||(!o.gen&&!o.n&&o.mode!='surv'&&o.mode!='pick'?Object.keys(NM).find(k=>NM[k].c==c&&R()<NM[k].p):'');if(nk){nomInit(nk);S.n=o.n||pick(NM[nk][g])}}S.tone=S.era?EB[S.era][2]:+pick(C[c].sk.split(''));S.hair=S.tone>=3||/01/.test(String(S.tone))&&!/us|uk|de|fr|pl|ru|au|ca|es|it/.test(c)?0:pick([0,1,2,3]);
 S.mom={};S.momA=19+Math.floor(R()*18);S.dad={};S.dadA=S.momA+Math.floor(R()*7);if(S.era||R()<.07)S.dad=R()<.85?{}:null;S.sib=pick([0,0,1,1,2,3]);{const up=Math.max(0,19+S.sib*3-S.momA);S.momA+=up;S.dadA+=up}
 const T=pick(['ตอนเช้ามืด','ตอนบ่ายที่ลมนิ่ง','กลางดึก','ตอนที่ฝนเพิ่งหยุด','ตอนที่ไฟดับทั้งย่าน','ตอนเที่ยงของวันธรรมดา']);
 S.bt=`คุณเกิด${T} แม่อายุ ${S.momA} ปี ${S.sib?`คุณมีพี่ ${S.sib} คน`:'คุณเป็นลูกคนแรก'}`;
 say(`คุณลืมตาดูโลก${T}`,{key:1});
}
/* ภูมิประเทศตามที่อยู่ [ชนบท, เมือง] */
const PB={ir:['desert','mountain'],ke:['highland','savanna'],tz:['savanna','coast'],co:['highland','mountain'],br:['coast','tropic'],ma:['mountain','desert'],it:['highland','coast'],za:['savanna','coast'],gh:['tropic','coast'],ng:['savanna','coast'],kz:['steppe','mountain'],mg:['highland','coast'],sn:['savanna','coast'],lk:['highland','coast'],au:['desert','coast'],kr:['coast','mountain'],es:['highland','coast'],mz:['coast','coast'],us:['plain','temperate'],ca:['snow','temperate'],pe:['highland','desert']};
const place=s=>{if(nmd(s)){s.bio=NM[s.nom].site[(s.nsite||0)%3][1];return}const q=ctOf(s);if(q){s.bio=q.b;return}s.bio=PB[s.c]?PB[s.c][s.city?1:0]:C[s.c].bio};
const EB={siam:['rice','stilt',2],edo:['coast','wood',0],london:['temperate','wood',0],egypt:['desert','adobe',3],pompeii:['volcano','adobe',1],ming:['rice','wood',0],mali:['desert','adobe',5],inca:['snowpeak','adobe',2],joseon:['mountain','hut',0],paris:['temperate','brick',0],dayton:['plain','wood',0],berlin:['temperate','block',0]};

/* ---------- ความสัมพันธ์และเหตุการณ์ชีวิต ---------- */
const wed=s=>{s.mate={n:s.sl.p2,g:(C[s.c].f.includes(s.sl.p2)||s.nom&&NM[s.nom].f.includes(s.sl.p2))?'f':'m',a:Math.max(18,s.age-4+Math.floor(R()*9)),y:0};const q=s.pf;if(q&&q.n==s.mate.n)Object.assign(s.mate,{g:q.g,a:q.a,j:q.j,rk:q.rk,kd:q.kd,tr:q.tr,kn:q.kn,see:q.see,lv:58+Math.floor(R()*18)})},part=s=>{s.mate=null;delete s.f.wed;s.f.rest=1;s.restA=s.age+3};
const born1=(s,a=0)=>{s.kids.push({n:s.sl.k0,g:s.sl.g0,a})};
const quit=s=>{s.f.ret=1;s.exj=s.job;s.job=''};
const move=(s,k)=>relo(s,k,k==s.c0?null:0,'sell');
function jobPick(s,chg){
 const ok=Object.keys(WORK).filter(k=>k!=s.job&&!/^(res|prof)$/.test(NEEDL[k]&&!hasL(s,NEEDL[k])?k:'')&&(s.sk>=WORK[k][2]||inField(s,k))&&(!WORK[k][3]||WORK[k][3](s))&&degOk(s,k));
 let a=ok.sort((x,y)=>WORK[y][2]-WORK[x][2]);const hi=a.filter(k=>WORK[k][2]>40).sort(()=>R()-.5).slice(0,chg?1:3),lo=a.filter(k=>WORK[k][2]<=40).sort(()=>R()-.5).sort((x,y)=>(C[s.c].gdp<14000&&!s.city)*((y=='farm')-(x=='farm')));{const m=ok.filter(k=>inField(s,k)).slice(0,chg?1:3);a=[...m,...[...hi,...lo].filter(k=>!m.includes(k))]}a=a.slice(0,chg?2:5);if(nmd(s)&&!/herd|dive/.test(s.job)){const h=nJob(s);a=[h,...a.filter(k=>k!=h)].slice(0,chg?3:5)}
 if(s.mode=='lab'&&!chg){s.f.uni=1;return[['โรงพยาบาลประจำจังหวัด','เครื่องเยอะ คนไข้เยอะ เวรดึกเยอะ',0],['โรงพยาบาลชุมชนใกล้บ้าน','ทำทุกแผนกในคนเดียว',0],['แล็บเอกชนในเมือง','รายได้ดีกว่า จังหวะเร็วกว่า',.15],['ห้องวิจัยของมหาวิทยาลัย','เงียบกว่า และมีคำถามมากกว่าคำตอบ',.05]].map(([t,h,z])=>({t,h,r:'คุณสวมเสื้อกาวน์ตัวใหม่ที่ยังมีรอยพับ กลิ่นน้ำยาฆ่าเชื้อจะติดตัวคุณไปอีกสามสิบปี',e:{sk:5,ha:4},job:'lab',do:s=>{s.rz=(s.rz||0)+z}}))}
 const c=a.map(k=>({t:'เป็น'+WORK[k][0],h:`${WORKH[k]} เดือนละราว ${money(rd(wage(k)/12/100)*100)}`,r:pick(['วันแรกคุณทำผิดเกือบทุกอย่าง วันที่ร้อยมีคนมาถามคุณแทน','คุณกลับบ้านพร้อมกลิ่นของงานติดเสื้อมาด้วย','เงินเดือนเดือนแรกหมดไปเร็วมาก แต่คุณจำได้ว่ามันรู้สึกอย่างไร']),e:{sk:3,ha:chg?4:2,he:chg?-1:0},job:k}));
 if(chg)c.push({t:'อยู่ที่เดิม',r:'คุณปฏิเสธไป แล้วกลับไปนั่งที่โต๊ะตัวเดิม มันยังอุ่นอยู่',e:{fr:3}});return c}
const wage=k=>WORK[k]?C[S.c].w*USD*12*WORK[k][1]:0;
const mainNow=id=>{const q=S.age;switch(id){case'work':return!S.job&&!S.f.ret&&!S.st&&q>=(S.wait||18);case'invest0':return R()<.6;case'house':return R()<.13;case'carep':return R()<.25;case'marry':return R()<.6;case'retire':return S.job&&q>=(S.ret||(S.retA=S.retA||60+Math.floor(R()*5)));default:return true}};
/* เลือกเรื่องของปีนี้ */
function due(){
 if(S.era){const P=S.plan||[];while(S.i<P.length&&P[S.i][0]<S.age-6)S.i++;if(S.i<P.length&&P[S.i][0]<=S.age){const id=P[S.i++][1];if(EV[id])return EV[id];const a=Object.values(EV).filter(x=>x.pool==id&&!S.seen.includes(x.id)&&(!x.c||x.c(S)));if(a.length)return fresh(a)}return null}
 if(S.age<6)return null;if(S.grad)return DEC.grad;if(S.inh)return DEC.inherit;const D=Object.values(DEC).filter(d=>S.age>=d.a[0]&&S.age<=d.a[1]&&!d.uni&&(d.again||!S.seen.includes(d.id)));
 for(const d of D)if(d.main&&(!d.c||d.c(S))&&mainNow(d.id))return d;
 if(S.job=='lab'){if(!S.f.labd&&S.age>=23){S.f.labd=1;return EV.LABDEP}if(!S.f.labu&&S.age>=41&&S.mode=='lab'){S.f.labu=1;return EV.LABUP}}
 if(S.age-S.last<(S.job=='lab'?1:2)||R()>.5)return null;
 if(S.job=='lab'&&R()<(S.mode=='lab'?.72:.4)){const a=Object.values(EV).filter(x=>x.pool=='lab'&&!S.seen.includes(x.id)&&(!x.c||x.c(S)));if(a.length)return fresh(a)}
 const a=D.filter(d=>!d.main&&(!d.c||d.c(S)));if(!a.length)return null;
 const w=a.map(d=>(d.w||1)/(1+(U.hist[d.id]||0)*(d.again?0:.6)));let q=R()*w.reduce((x,y)=>x+y,0);return a.find((d,i)=>(q-=w[i])<0)}
const fresh=a=>{const w=a.map(e=>1/(1+(U.hist[e.id]||0)));let q=R()*w.reduce((x,y)=>x+y,0);return a.find((d,i)=>(q-=w[i])<0)||a[0]};
function open1(d){
 S.sl={};if(d.ch&&EV[d.id]===d){const v=d.g?(typeof d.v=='function'?d.v(S):d.v):0,o=v?{...pick(v)}:{};for(const k in d.x||{})o[k]=pick(d.x[k]);S.sl=o;S.kind='ev'}else S.kind='dec';
 const q=d.c&&d.c(S);if(q&&q.n)S.sl.k=q.n;if(d.pre)d.pre(S);
 S.dec=d.id;S.seen.push(d.id);U.hist[d.id]=(U.hist[d.id]||0)+1;S.last=S.age;
 if(S.kind=='dec'){let ch=typeof d.ch=='function'?d.ch(S):d.ch;S.jobs=typeof d.ch=='function'&&/work|jobx/.test(d.id)?ch.map(c=>[c.t,c.h,c.r,c.e,c.job||'']):0}
 S.dsl={...S.sl};S.fold=0}
const isEv=()=>S.kind=='ev',cur=()=>isEv()?EV[S.dec]:DEC[S.dec];
function choices(){const d=cur();if(isEv())return d.ch;if(S.jobs&&!(S.mode=='lab'&&S.dec=='work'))return S.jobs.map(([t,h,r,e,job])=>({t,h,r,e,job}));return typeof d.ch=='function'?d.ch(S):d.ch}
const costOf=c=>c.cost?price(c.cost):c.need?(S.era?c.need:price(c.need)):0;
const okCh=c=>!c.no&&!(isEv()&&c.c&&!c.c(S))&&!(costOf(c)&&S.m<costOf(c));
function choose(i){
 if(S.dsl)S.sl={...S.dsl};const d=cur(),c=choices()[i],who_=String(d.t||d.title)+(typeof d.x=='string'?d.x:'')+c.t;if(!okCh(c))return;const ok=!c.p||R()<c.p,m0=S.m,key=S.dec+':'+i,was=S.age,one=t=>Array.isArray(t)?pick(t):t,e=(ok?c.e:c.e2||c.e)||{},title=sub(d.t||d.title),label=sub(c.t),o={...S};
 let r=one(ok?c.r:c.r2);if(c.cost)S.m-=price(c.cost);if(e.m&&!S.era)S.m=Math.max(0,S.m+(price(Math.abs(e.m))*Math.sign(e.m)));
 S.dl=bump(e);const f=ok?c.f:c.f2;if(f)f.split(',').forEach(x=>S.f[x]=1);
 if(c.hj!=null)S.hj=ER().jobs[c.hj];if(c.hjt)S.hj=c.hjt;
 if(c.job){const first=!S.job&&!S.exp;S.job=c.job;if(first){S.exp=S.age;const kp=Math.min(S.keepm||0,S.m);S.m=Math.max(price(4000),(S.m-kp)*.12+kp)}if(nmd(S)){if(/herd|dive/.test(c.job))nomStart();else nomLeave(1)}}
 r=sub(r).split('|').join(' ');const M9=S.mate,fn=ok?c.do:c.do2;if(fn)fn(S);if(!isEv()&&M9==S.mate)relDec(who_,e);
 if(LATER[key]&&!isEv())plant(LATER[key],title+' · '+label.replace(/[“”]/g,''));S.log.unshift({a:S.age,t:r,key:1,d:chg(S.dl,S.m-m0),ch:`${title} · ${label.replace(/[“”]/g,'')}`,f:d.fact?d.id:undefined});
 S.path=(S.path||[]);S.path.push([S.age,title,label]);if(d.fact)(S.fx=S.fx||[]).push(d.id);
 S.dec='';S.jobs=0;S.dsl=0;S.fold=0;if(d.id=='grad')S.grad=0;beep(...(ok?[523,659]:[392,330]));hold=2600+r.length*28;adv=null;if(S.nx){const n=S.nx;S.nx='';if(S.view=='live')open1(DEC[n])}}

/* ผลที่จะตามมาในอีกหลายปี */
function plant([n,t,e,x],from){S.later.push({a:S.age+n+Math.floor(R()*3),t:sub(t),e,x,from:`ผลจากตอนอายุ ${S.age} · ${from}`,pal:/\{pal\}/.test(t)?S.pal:''})}
function harvest(){let n=0;S.later=S.later.filter(l=>{if(l.a>S.age||n)return 1;if(l.pal&&l.pal!=S.pal||l.x=='raise'&&!S.job)return 0;const m0=S.m;if(l.x=='raise')S.rz=(S.rz||0)+.1;if(l.x=='pay')S.m+=price(60000);const d=bump(l.e);say(l.t,{key:1,ch:l.from,d:chg(d,S.m-m0)+(l.x=='raise'?' · รายได้เพิ่มขึ้น':'')});n=1;return 0});return n}
/* แรงของแต่ละปี: ขึ้นกับสุขภาพ วัย และสิ่งที่ทำประจำ */
const enMax=()=>Math.max(24,rd(46+S.he*.5-Object.values(S.hb||{}).filter(Boolean).length*4-(S.as||[]).filter(a=>a.k=='shop'&&a.id!='wash').length*5-(S.age<10?12:S.age>60?(S.age-60)*.7:0)));
/* บัญชีของชีวิต: ตัวเลขต่อปีที่เกมใช้คิดเงินจริง  b=1 คือรายการหลักที่คิดใน tick */
function books(){
 famFix();
 const I=[],O=[],A=[],D=[],inn=(t,v,b,h)=>v>0&&I.push([t,v,b,h]),out=(t,v,b)=>v>0&&O.push([t,v,b]),g=stage(),pf=PF(),avg=C[S.c].w*USD*12;
 if(S.job){const inc=wage(S.job)*(1+(S.rz||0))*(1+Math.min(.5,(S.age-S.exp)*.013));S.inc=inc;const L=inc*(.93-S.sk/1000);
  inn((/herd|dive/.test(S.job)?'รายได้ ':'เงินเดือน ')+WORK[S.job][0],inc,1);out('อาหารและของใช้',L*.42,1);out(nmd(S)?'ดูแล'+NM[S.nom].tent+'และย้ายที่':S.f.house?'ดูแลบ้านและค่าน้ำไฟ':'ค่าเช่าบ้านและค่าน้ำไฟ',L*(S.f.house||nmd(S)?.1:.28),1);out('เดินทาง',L*(bestV()?.06:.13),1);out('ภาษีและประกันสังคม',L*.1,1);out('อื่น ๆ',L*.07,1)}
 else if(S.f.ret){const p=(S.inc||avg*.8)*.35;inn('บำนาญและเงินช่วยเหลือ',p,1);out('อาหารและของใช้',p*.6+price(9000),1);out(nmd(S)?'ดูแล'+NM[S.nom].tent+'และย้ายที่':S.f.house?'ดูแลบ้านและค่าน้ำไฟ':'ค่าเช่าบ้านและค่าน้ำไฟ',p*(S.f.house||nmd(S)?.1:.3)+price(4000),1);out('ยาและหมอ',p*.15+price(5000),1)}
 else if(S.exp)out(S.st?'ค่ากินอยู่ระหว่างเรียน':'ใช้จ่ายระหว่างไม่มีงาน',price(38000),1);if(S.st&&S.st.pay=='own')out('ค่าเทอม',feeOf(S.st.f,S.st.l));if(S.exp)for(const v of vhs())out('ดูแล'+VH[v.id][0],vP(VH[v.id][4]),1);
 if(S.exp){if(S.mate&&S.f.wed){const o=S.mate.a>=OLDJ,j=jn(S.mate.j);inn(`${S.mate.n} คู่ชีวิต ${o?'(อดีต'+j+')':'('+j+')'}`,mateIn(),1,`${o?'บำนาญ':'เงินเดือน'}ราว ${short(wage(S.mate.j)*(o?.35:1)/12)} แบ่งมารวม ${o?35:22}%`)}
  for(const k of S.kids)if(kidIn(k))inn(`${k.n} ลูก${k.g=='f'?'สาว':'ชาย'} (${jn(k.j)})`,kidIn(k),1,`เงินเดือนราว ${short(wage(k.j)/12)} ช่วยที่บ้าน ${rd(kidIn(k)/wage(k.j)*100)}%`);
  const n=S.kids.filter(k=>!k.j).length;if(n)out(`เลี้ยงลูก ${n} คน`,Math.max(price(9000),(S.inc||avg)*.07)*n,1);if(S.pet)out(`อาหาร${S.petK||'หมา'}`,price(1800),1);
  if(S.mort)out(`ผ่อน${homeN()} (เหลือ ${S.mort} ปี)`,mpay(),1);if(S.debt>0&&S.job)out('ใช้หนี้',Math.min(S.debt,price(18000)),1);
  for(const a of S.as||[])if(yOf(a))inn(a.n,earn(a));for(const l of S.loans||[])out('ผ่อน'+LN[l.k][0],Math.min(l.pay,l.left*(1+(l.r||0))));const v=INV[S.inv||'cash'];inn(`ผลจาก${v[0]} (โดยเฉลี่ย)`,S.m*v[2])}
 if(g){const F=S.fo&&FOCUS[g].find(x=>x[0]==S.fo);if(F&&F[2].m)(F[2].m>0?inn:out)('จุดเน้น '+F[1],Math.abs(F[2].m)*pf*.8);
  for(const h of HAB[g]){const q=S.hb[h[0]];if(!q||h[4]&&!h[4](S)||h[0]=='par'&&!S.mom&&!S.dad)continue;(h[2]<0?inn:out)(h[1]+(q==3?' (ทุก 3 ปี)':''),Math.abs(h[2])*pf/q)}
  if(S.exp)for(const k in WAY){const e=WAY[k][1][way(k)];if(e[1].m)(e[1].m>0?inn:out)(WAY[k][0]+' '+e[0],Math.abs(e[1].m)*pf)}}
 A.push([S.exp?'เงินเก็บ · '+INV[S.inv||'cash'][0]:'เงินของครอบครัว',S.m]);if(S.f.house)A.push([(homeK(S)=='old'?homeN():homeN()+'ที่อยู่')+(S.at?' '+S.at:''),S.hv||0]);for(const a of S.as||[])A.push([a.n,a.v]);for(const v of vhs())A.push([VH[v.id][0],v.v]);
 if(S.mort)D.push(['หนี้ผ่อน'+homeN(),mdebt()]);if(S.debt>0)D.push(['หนี้เรียน',S.debt]);for(const l of S.loans||[])D.push(['หนี้'+LN[l.k][0],l.left]);
 const t=a=>a.reduce((x,y)=>x+y[1],0);return{I,O,A,D,i:t(I),o:t(O),net:t(A)-t(D)}}
/* ---------- หนึ่งปีผ่านไป ---------- */
const way=k=>(S.way||{})[k]??wayDef(k),stage=(a=S.age)=>a<6?null:S.era?'hist':a<13?'kid':a<20?'teen':a<60?'adult':'old';
const die=(a,L)=>Math.exp((a-(L+6))/9.5)/9.5;
function tick(){
 S.hf=0;relFix(); const o={he:S.he,ha:S.ha,sk:S.sk,fr:S.fr};S.age++;if(nmd(S))nomSite();S.en=enMax()+Math.min(0,S.en||0);S.yc={};S.yn=0;const a=S.age,g=stage(),T={he:0,ha:0,sk:0,fr:0},add=(t,v)=>{if(!S.era&&v){v=rd(v);S.m=Math.max(0,S.m+v);S.sum.push([t,v])}};S.sum=[];S.sl={};const m0=S.m;
 /* ธรรมชาติของวัย */
 T.ha+=(57-S.ha)*.055;T.fr+=(46-S.fr)*.035;if(a<=18)T.sk+=a<6?1:.7;T.he+=a<18?.25:a<40?-.15:a<60?-.5:-.95;
 if(!S.era){eduYear(add,T);relYear(T);vehYear(add,T);
  const B=books();for(const[t,v,b]of B.I)if(b)add(t,v);for(const[t,v,b]of B.O)if(b)add(t,-v);
  if(S.mort)S.mort--;if(S.debt>0&&S.job)S.debt=Math.max(0,S.debt-price(18000));if(S.hv)S.hv*=1.01;
 }
 if(g){const F=S.fo&&FOCUS[g].find(x=>x[0]==S.fo);if(F){(S.fc=S.fc||{})[S.fo]=(S.fc[S.fo]||0)+1;for(const k in F[2])k=='m'?add('จุดเน้น '+F[1],F[2][k]*PF()*.8):T[k]+=F[2][k]*(F[2][k]>0?.75:.6)}else if(S.fo)S.fo='';
  for(const h of HAB[g]){const q=S.hb[h[0]];if(!q||q==3&&a%3||h[4]&&!h[4](S)||h[0]=='par'&&!S.mom&&!S.dad)continue;const c=h[2]*PF();if(c>0&&S.m<c*1.5)continue;add(h[1],-c);for(const k in h[3])T[k]+=h[3][k]*.8;if(h[5])S.f[h[5]]=1;if(!S.era&&g!='kid')habTrip(h[0])}
  if(!S.era&&a>=13)for(const k in WAY){if(!S.exp&&/ins|party/.test(k))continue;const w=WAY[k][1][way(k)],e=w[1];for(const x in e)x=='m'?add(WAY[k][0]+' '+w[0],e[x]*PF()):T[x]+=e[x]*.8}}
 if(S.exp&&!S.era){const[nm,,av,sd]=INV[S.inv||'cash'];add('ผลจาก'+nm,S.m*Math.max(-.45,av+sd*(R()+R()+R()-1.5)*2));assetsYear(add,T);loansYear(add,T);
  if(a>24&&R()<.018+(100-S.he)*.0006){const c=price(30000+R()*60000),p=[0,.5,.9][way('ins')];T.he-=5;add('ค่ารักษาตัว',-c*(1-p));say(`คุณป่วยจนต้องนอนโรงพยาบาลหลายวัน ค่ารักษา ${money(c)}${p?` ประกันช่วยจ่าย ${money(c*p)}`:''}`)}}
 for(const k in T)S[k]=cl(S[k]+(T[k]>0?T[k]*Math.min(1,(100-S[k])/45):T[k]));S.net=S.m-m0;
 /* คนรอบตัว */
 let big=0;const L=S.era?63:C[S.c].le;S.momA++;S.dadA++;if(S.mate){S.mate.a++;S.mate.y++}S.kids.forEach(k=>k.a++);if(S.restA&&a>=S.restA){delete S.f.rest;S.restA=0}
 for(const[k,n]of[['mom','แม่'],['dad','พ่อ']])if(S[k]&&S[k+'A']>38&&R()<die(S[k+'A'],L)){S[k]=null;S.ha=cl(S.ha-(a<25?13:9));say(a<18?`${n}จากไปแล้ว บ้านเงียบลงมาก ญาติผู้ใหญ่จับมือคุณไว้ตลอดงาน`:pick([`${n}จากไปในวัย ${S[k+'A']} ปี คุณยังเผลอหยิบโทรศัพท์จะโทรหา`,`${n}จากไปในวัย ${S[k+'A']} ปี คุณเก็บเสื้อของท่านไว้หนึ่งตัว`]),{key:1});big=1;if(!S.era&&!S.mom&&!S.dad)estate();else if(!S.era&&a>=18)say(`บ้านและเงินเก็บทั้งหมดเป็นของ${S.mom?'แม่':'พ่อ'}ต่อ คุณยังไม่ต้องคิดเรื่องมรดก`)}
 if(S.mate&&S.mate.a>40&&R()<die(S.mate.a,L+1)){say(`${S.mate.n} จากไปในวัย ${S.mate.a} ปี คุณอยู่ด้วยกันมา ${S.mate.y} ปี`,{key:1});S.mate=null;S.f.widow=1;S.f.rest=1;S.restA=a+4;delete S.f.wed;S.ha=cl(S.ha-15);big=1}
 if(S.pal&&a>45&&R()<die(a,L)*.6){say(`${S.pal} จากไปก่อนคุณ คุณเป็นคนเดียวในงานที่รู้จักเขามาตั้งแต่เด็ก`,{key:1});S.pal='';S.ha=cl(S.ha-9);big=1}
 if(S.pet&&a-S.petA>11&&R()<.28){say(`${S.pet} หลับไปบนที่นอนของมัน แล้วไม่ตื่นขึ้นมาอีก`,{key:1});S.pet='';S.ha=cl(S.ha-6);big=1}
 for(const k of S.kids)if(k.a==27+k.n.length%7&&R()<.6&&!k.gk){k.gk=1;say(`${k.n} โทรมาบอกว่าคุณกำลังจะเป็นปู่ย่าตายาย`,{key:1});S.ha=cl(S.ha+6);S.gk=(S.gk||0)+1;big=1}
 if(famYear(L))big=1;if(harvest())big=1;
 /* บันทึกประจำปี */
 if(!big||R()<.3)diary();
 S.dl={};for(const k in ST){const d=rd(S[k])-rd(o[k]);if(d)S.dl[k]=d}
 (S.w8=S.w8||[]).push(rd(S.ha));
 /* จากไป */
 const M=S.era?66:L,h=die(a,M+(S.he-52)*.26)*(a<18?.12:a<40?.6:1);if(S.he<=0||a>=(S.era=='berlin'?82:112)||R()<h)return over();
 const d=due();if(d)open1(d)}
function diary(){
 const A=S.era?LOGH:LOG,a=S.age,av=[];A.forEach((l,i)=>{if(a<l[0]||a>l[1]||S.used.includes(i))return;const q=l[3]?l[3](S):1;if(q)av.push([l,i,q])});if(!av.length)return;
 const w=av.map(([l,i])=>1/(6+l[1]-l[0])/(1+(U.hist['L'+i]||0)*.5));let q=R()*w.reduce((x,y)=>x+y,0);const z=av.find((d,i)=>(q-=w[i])<0)||av[0];
 S.used.push(z[1]);U.hist['L'+z[1]]=(U.hist['L'+z[1]]||0)+1;S.sl=z[2].n?{k:z[2].n}:{};say(sub(z[0][2]))}
function over(){
 if(!S.era&&S.exp){S.m=Math.max(0,books().net);S.rent=0;S.hv=0;S.mort=0;S.debt=0;S.as=[];S.loans=[];S.veh=[]}S.st=0;S.view='end';S.dec='';const w=S.era?ER().name:C[S.c0].name;
 U.album.unshift([S.n,S.age,w,`${S.by<0?'ก่อน ค.ศ.':S.by}`,S.exj||S.job?WORK[S.exj||S.job][0]:S.hj||'']);U.album.length=Math.min(12,U.album.length);beep(440,392,330)}

/* ---------- แสดงผล ---------- */
const WEST=()=>/^(us|uk|de|fr|pl|ru|au|ca|es|it|ar)$/.test(S.c0||'')||/london|paris|dayton|berlin/.test(S.era||'');
/* ข้อมูลหน้าตาของแต่ละคน: หน้าเดิมตลอดชีวิต แก่ขึ้นตามวัย */
const gOf=n=>S.g==='f'&&n==S.n||n!=S.n&&(ER()?ER():C[S.c0]).f.includes(n)||S.c&&S.c!=S.c0&&C[S.c].f.includes(n)||S.nom&&NM[S.nom].f.includes(n)?'f':'m';
const who=(k,a,g,c,o)=>({k:k+S.seed,a,g,s:S.tone,w:WEST()?1:0,c,j:'',md:1,...o});
const ME=()=>who('me',S.age,S.g,S.job=='lab'?'#e8f0f2':['#e07a5a','#d8a24a','#7a9ad0','#5fae8a'][S.seed%4],{me:1,h:S.hair,j:S.job,md:S.view=='end'?1:S.he<25||S.ha<38?0:S.ha>66?2:1});
const PP={mom:()=>S.mom&&who('mom',S.momA,'f','#6fa86a'),dad:()=>S.dad&&who('dad',S.dadA,'m','#5a7ab0'),sib:(i=0)=>{famFix();const b=S.sibs[i];return b&&!b.x?who(i?b.n:'sib',S.age+b.d,b.g,['#c0a050','#b07a9a','#6a9a8a'][i%3]):null},mate:()=>S.mate?who(S.mate.n,S.mate.a,S.mate.g,'#4aa0a8',{md:(S.mate.lv??60)<35?0:(S.mate.lv??60)<55?1:2,j:S.mate.j}):S.f.mate?who(S.p,S.age,S.g=='f'?'m':'f','#4aa0a8',{md:2}):null,kid:k=>who(k.n,k.a,k.g,['#c98ac0','#7ab0d8','#d8b45a','#8ac08a'][k.n.length%4],{md:2}),pal:()=>S.pal&&who(S.pal,S.age,gOf(S.pal),'#a07ac8',{md:2})};
const people=()=>{const p=[];if(S.age<21){p.push(PP.mom(),ME(),PP.dad());if(S.sib&&S.age<17)p.push(PP.sib())}else{if(S.momA>72&&!S.moved)p.push(PP.mom());p.push(ME(),PP.mate());S.kids.filter(k=>k.a<20).slice(0,4).forEach(k=>p.push(PP.kid(k)))}return p.filter(Boolean)};
const FC={};let fcN=0;const pt=(p,z=48)=>{if(!p)return'';const id='f'+(fcN++%400);FC[id]=p;return`<canvas class="pt" data-pt="${id}" width="32" height="36" style="width:${z}px;height:${rd(z*36/32)}px" aria-hidden="true"></canvas>`};
const paint=r=>r.querySelectorAll('[data-pt]').forEach(c=>FC[c.dataset.pt]&&PIX.face(c,FC[c.dataset.pt]));
const cap=()=>{const a=[S.era?ER().name:`${C[S.c].name} ${homeTxt()}`],w=[];if(S.st)w.push('เรียน'+stTxt());if(S.job)w.push(WORK[S.job][0]);else if(S.st);else if(S.exj)w.push('อดีต'+WORK[S.exj][0]);else if(S.hj)w.push(S.hj);if(S.age<21&&(S.mom||S.dad))w.push(`อยู่กับ${[S.mom&&'แม่',S.dad&&'พ่อ'].filter(Boolean).join('และ')}`);if(S.mate)w.push(`อยู่กับ ${S.mate.n}${S.era?'':` (${lvW(S.mate.lv??60,'mate')})`}`);const y=S.kids.filter(k=>k.a<20).length;if(y)w.push(`ลูก ${y} คน`);if(S.pet)w.push(`กับ${S.petK||'หมา'}ชื่อ${S.pet}`);return a.concat(w.length?w.join(' '):[]).map(esc).join('<br>')};
let hold=0,adv=null,lt=0,acc=0,scan=0,front='',cardId='';
const line=(l,n)=>`<div class="ln${l.key?' key':''}${n?' new':''}"><time>${l.a?l.a+' ปี':'เกิด'}</time><div>${l.ch?`<small>${esc(l.ch)}</small>`:''}<p>${esc(l.t)}</p>${l.d?`<small class="fx${l.d.includes('+')?'':' neg'}">${esc(l.d)}</small>`:''}${l.f?`<button class="fb" data-fact="${l.f}">เรื่องจริงในประวัติศาสตร์</button>`:''}</div></div>`;
function render(){
 const live=S.view=='live';$('front').hidden=live;$('top').hidden=$('body').hidden=!live;
 if(!live){if(front!=S.view+(S.n||'')+S.seed){front=S.view+(S.n||'')+S.seed;drawFront()}return save()}
 front='';if(S.sv)return svRender();$('me').innerHTML=pt(ME(),50);paint($('me'));$('age').innerHTML=`${S.age}<small>ปี</small>`;$('meta').innerHTML=`<b>${esc(S.n)}</b> ${SEX(S.g)}<br>${S.era?yTxt():`${year()} · ${money(S.m)}`}`;
 $('st').innerHTML=Object.keys(ST).map(k=>{const d=S.dl[k];return`<div><span>${ST[k]}</span><strong>${rd(S[k])}${d?`<em class="${d>0?'up':'dn'}">${d>0?'+':'−'}${Math.abs(d)}</em>`:''}</strong><i><b style="width:${S[k]}%;background:${SC[k]}"></b></i></div>`}).join('');
 $('tc').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sp==String(U.pause?0:U.spd)));
 $('cap').innerHTML=cap();const g=stage(),f=g&&FOCUS[g].find(x=>x[0]==S.fo);const fin=!!g&&!S.era;$('fin').hidden=!fin;if(fin){const b=books(),q=(t,v,c)=>`<span><small>${t}</small><b${c?` class="${c}"`:''}>${v}</b></span>`,k=n=>short(n/12);$('fin').innerHTML=q('ทรัพย์สินรวม',short(b.net))+q(/herd|dive/.test(S.job)?'รายได้ต่อเดือน':S.job?'เงินเดือน':'รายรับต่อเดือน',S.job?k(S.inc):b.i>0?k(b.i):'ยังไม่มี','up')+q('รายจ่ายต่อเดือน',S.exp?k(b.o):'ครอบครัวดูแล')}$('act').hidden=!g;if(g)$('act').innerHTML=`<button data-p="fo"><span>จุดเน้นของช่วงนี้</span><b>${f?f[1]:'แตะเพื่อเลือก'}</b></button><button data-p="now"><span>แรงเหลือ ${Math.max(0,rd(S.en))} จาก ${enMax()}</span><b>${S.era||!S.exp?'ลงมือทำ':'ลงมือทำ ใช้เงิน'}</b></button>`;
 const L=$('log');L.innerHTML=S.log.slice(0,60).map((l,i)=>line(l,!i)).join('');L.scrollTop=0;card();save()}
/* ใครอยู่ในเรื่องนี้ */
const cast=d=>{const t=String(d.t||d.title)+(typeof d.x=='string'?d.x:d.text||''),w=S.sl;if(/\{p2\}/.test(t)){const q=S.pf&&S.pf.n==w.p2&&S.pf;return who(w.p2,q?q.a:S.age,q?q.g:gOf(w.p2),'#4aa0a8',{md:2,j:q?q.j:''})}if(/\{k\}/.test(t)){const k=S.kids.find(x=>x.n==w.k)||S.kids[0];if(k)return PP.kid(k)}if(/\{p\}/.test(t)&&(S.mate||S.f.mate))return PP.mate();if(/\{pal\}/.test(t)&&S.pal)return PP.pal();if(/\{pk\}/.test(t))return{pet:w.pk};if(/\{par\}/.test(t))return PP[w.par=='แม่'?'mom':'dad']();if(/แม่/.test(t)&&S.mom)return PP.mom();return ME()};
const mini=t=>{const el=$('card');$('veil').hidden=true;cardId='';el.className='mini';el.style.animation='none';el.innerHTML=`<button data-h="unf"><span><small>เวลาหยุดรอ มีเรื่องที่ยังไม่ได้ตัดสินใจ</small><b>${esc(t)}</b></span><strong>เปิด</strong></button>`};
function card(){
 if(S.sv)return svCard();
 const el=$('card'),on=!!S.dec;el.hidden=$('veil').hidden=!on;if(!on){cardId='';return}if(S.dsl)S.sl={...S.dsl};
 const d=cur();if(S.fold)return mini(sub(d.t||d.title));const C0=choices(),n=d.n?d.n(S):'';
 el.style.animation=cardId==S.dec+S.age?'none':'';
 el.innerHTML=`<div class="lab"><span>${d.fact?'เหตุการณ์จริงในประวัติศาสตร์':d.main===1||d.pool=='main'?'ทางแยกของชีวิต':'เรื่องที่ต้องตัดสินใจ'}</span><span>${S.age} ปี · ${yTxt()}</span></div><div class="hd">${pt(cast(d),54)}<h2 tabindex="-1">${fill(d.t||d.title)}</h2></div>${sub(d.x&&typeof d.x=='string'?d.x:d.text).split('|').map(p=>`<p>${esc(p)}</p>`).join('')}${n?`<div class="note">${esc(n)}</div>`:''}${pfBox()}<div id="chs">${C0.map((c,i)=>{if(isEv()&&c.c&&!c.c(S))return'';const k=costOf(c),no=c.no||(k&&S.m<k?`ต้องมีเงิน ${money(k)}`:''),h=c.no?c.no:[no?no:c.cost?`ใช้เงิน ${money(k)}`:'',isEv()&&!S.era&&c.h?c.h.replace(/([\d,]{4,}) บาท/g,(m,n)=>money(price(+n.replace(/,/g,'')))):c.h,c.p&&!c.sp&&'โอกาส'+(c.p<.15?'น้อยมาก':c.p<.45?'ค่อนข้างน้อย':c.p<=.55?'ครึ่งต่อครึ่ง':'ค่อนข้างมาก')].filter(Boolean).join(' · ');return`<button class="ch" data-c="${i}"${no?` aria-disabled="true" data-why="${esc(whyT(no,k))}"`:''}><span>${i+1}</span><span>${fill(c.t)}${h?`<small>${fill(h)}</small>`:''}${adv==i?`<small class="up">${esc(helper())}คิดว่าข้อนี้ดี</small>`:''}</span></button>`}).join('')}</div><div class="hp">${adv==null?`<button data-h="ask">ถาม${esc(helper())}</button>`:''}<button data-h="fold">พับไว้ก่อน</button><button data-h="auto">ให้เลือกเอง</button></div>`;
 const R0=document.documentElement.style,b=FZ[U.fz][1],ov=()=>el.scrollHeight>el.clientHeight+2;paint(el);el.className='';R0.setProperty('--fs',b+'px');if(C0.length>8){el.className='k0 k1 k2 k9';for(let i=b;i>=15&&(R0.setProperty('--fs',i+'px'),ov());i--);}else if(ov())el.className='k0';if(C0.length<9&&ov()){el.className='k0 k1';for(let i=b-1;i>=17&&ov();i--)R0.setProperty('--fs',i+'px');if(ov()&&C0.length>3)el.className='k0 k1 k2';if(ov())R0.setProperty('--fs','16px');if(ov())el.className+=' k3'}
 if(cardId!=S.dec+S.age){cardId=S.dec+S.age;el.scrollTop=0;if(!$('dlg').open)el.querySelector('h2').focus({preventScroll:true})}}
const short=n=>money(Math.abs(n)>=1e6?n:rd(n/(Math.abs(n)>=1e4?100:10))*(Math.abs(n)>=1e4?100:10));
/* หน้ารายละเอียดการเงิน */
let ft='i';
const finance=()=>{const b=books(),m=v=>short(v/12),d=b.i-b.o,T={i:['รายรับ',m(b.i),b.I,m,'up'],o:['รายจ่าย',m(b.o),b.O,m,''],a:['ทรัพย์สิน',short(b.net),b.A,short,'']},t=T[ft],by=a=>[...a].sort((x,y)=>y[1]-x[1]);
 show('fin',`${head('การเงินตอนนี้')}<nav class="fn">${Object.keys(T).map(k=>`<button data-ft="${k}" aria-pressed="${ft==k}">${T[k][0]}<small>${T[k][1]}</small></button>`).join('')}</nav>${ft!='a'?S.exp?`<p class="who">ต่อเดือน เหลือเก็บราว <b class="${d>=0?'up':'dn'}">${d<0?'−':''}${m(Math.abs(d))}</b></p>`:'<p class="who">คุณยังอยู่ในความดูแลของครอบครัว จะเริ่มนับจริงเมื่อมีงานทำ</p>':'<p class="who">หักหนี้แล้วเป็นยอดด้านบน</p>'}<div class="rows fr${t[2].length>11?' many':''}">${by(t[2]).map(x=>`<div><span style="min-width:0">${esc(x[0])}${x[3]?`<small>${esc(x[3])}</small>`:''}</span><span style="flex:none" class="${t[4]}">${t[3](x[1])}</span></div>`).join('')||'<div><span class="soft">ยังไม่มี</span></div>'}${ft=='a'?b.D.map(x=>`<div><span>${esc(x[0])}</span><span class="dn">−${short(x[1])}</span></div>`).join(''):''}</div><p class="who">ตัวเลขโดยประมาณ ปีที่ป่วยหรือตลาดขึ้นลงจะต่างจากนี้</p>`)};
const helper=()=>S.mate?S.mate.n:S.age<18&&S.mom?'แม่':S.pal||(S.f.mate?S.p:'')||(S.kids[0]&&S.kids[0].a>14?S.kids[0].n:'คนข้างบ้าน');
function ask(){const v=e=>Object.entries(e||{}).reduce((a,[k,x])=>a+(k=='m'?0:x),0),a=choices().map((c,i)=>[i,c]).filter(([,c])=>okCh(c)),z=c=>c.p?c.p*v(c.e)+(1-c.p)*v(c.e2):v(c.e);adv=(R()<.72?a.reduce((p,q)=>z(q[1])>z(p[1])?q:p):pick(a))[0];beep(587);card()}

/* หน้าแรก หน้าเกิด หน้าสุดท้าย */
const wave=()=>{const a=S.w8||[];if(a.length<2)return'';const p=a.map((v,i)=>[i/(a.length-1)*600,100-v*.9]),d='M'+p.map(q=>q.map(n=>n.toFixed(1)).join(' ')).join('L');return`<svg id="wave" viewBox="0 0 600 110" preserveAspectRatio="none" role="img" aria-label="คลื่นความสุขตลอดชีวิต"><path d="${d}L600 110L0 110Z" fill="#12414f"/><path d="${d}" fill="none" stroke="#6fe0d2" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><p class="sm soft">คลื่นความสุข ตั้งแต่ปีแรกถึงปีสุดท้าย</p>`};
function obit(){const j=S.exj||S.job,b=[];b.push(S.era?`${S.n} เกิดที่${ER().name} ${yTxt(0)}`:`${S.n} เกิดที่ประเทศ${C[S.c0].name} ในปี ${S.by}`);if(S.c!=S.c0&&!S.era)b.push(`และจากไปที่ประเทศ${C[S.c].name}`);if(j)b.push(`เป็น${WORK[j][0]}เกือบทั้งชีวิต`);else if(S.hj)b.push(`เป็น${S.hj}`);
 const q=[];if(S.mate)q.push(`มี ${S.mate.n} อยู่ข้าง ๆ จนถึงวันสุดท้าย`);else if(S.f.widow)q.push('เคยรักใครคนหนึ่งยาวนาน');else if(S.f.mate)q.push(`ใช้ชีวิตร่วมกับ ${S.p}`);if(S.kids.length)q.push(`มีลูก ${S.kids.length} คน ชื่อ ${S.kids.map(k=>k.n).join(' ')}`);if(S.shopn)q.push(`เคยเปิด${S.shopn}`);if(S.f.help)q.push('มีคนแปลกหน้าหลายคนที่ยังจำความช่วยเหลือของเขาได้');{const n=(S.trv||[]).length;if(n>2)q.push(`ไปเที่ยวมา ${n} ที่ใน ${new Set(S.trv.map(x=>x.c)).size} ประเทศ`);else if(S.f.trav)q.push('เคยเห็นโลกไกลกว่าบ้านเกิด')}{const g=degs(S).slice(-1)[0];if(g)q.push(`จบ${DEGN[g.l]} คณะ${facN(g.f)}`)};const sx=Object.keys(S.sx||{}).sort((a,b)=>S.sx[b]-S.sx[a])[0];if(sx&&S.sx[sx]>=3&&sx!='kind')q.push(`รัก${SKILL[sx][0]}มาเกือบทั้งชีวิต`);if(S.pal)q.push(`และมี ${S.pal} เป็นเพื่อนมาตั้งแต่เด็ก`);return[b.join(' '),q.join(' ')].filter(Boolean)}
const last=()=>{const a=S.w8||[],m=a.reduce((x,y)=>x+y,0)/(a.length||1);return S.age<40?'เวลาสั้นไป แต่ไม่ได้ว่างเปล่า':m>78?'ส่วนใหญ่แล้ว นี่เป็นชีวิตที่มีความสุข':S.fr>72?'วันสุดท้าย ห้องนั้นเต็มไปด้วยคนที่รัก':S.sk>80?'มีสิ่งที่เขาสอนไว้ และมันยังเดินทางต่อ':m<54?'มันไม่ง่ายเลย แต่เขาเดินมาจนสุดทาง':'ชีวิตธรรมดาหนึ่งชีวิต ที่ไม่มีใครเคยใช้เหมือนกัน'};
function drawFront(){
 const F=$('front'),v=S.view;document.documentElement.style.setProperty('--fs',FZ[U.fz][1]+'px');
 if(S.sv)svFront(F);else if(v=='home')F.innerHTML=`<canvas id="map" aria-hidden="true"></canvas><div class="txt"><h1 tabindex="-1">เกิดมาทั้งที</h1><p class="soft">วันนี้มีเด็กเกิดใหม่ราวสามแสนหกหมื่นคนทั่วโลก คุณเป็นหนึ่งในนั้น แต่เลือกไม่ได้ว่าจะเกิดที่ไหน</p></div><div class="gap">${U.hold?`<button class="btn" data-a="back">${holdTxt(U.hold)}</button>`:''}<button class="btn pri" data-a="world">เกิดที่ไหนก็ได้บนโลก</button></div><div class="gap g2 modes"><button class="btn" data-a="pickc">เลือกประเทศเอง<small>${Object.keys(C).length} ประเทศ</small></button><button class="btn" data-a="th">เกิดที่ไทย<small>เริ่มจากบ้านเรา</small></button><button class="btn" data-a="surv">เอาตัวรอด<small>เกาะร้าง ป่า หิมะ ถ้ำ ฯลฯ</small></button><button class="btn" data-a="time">ย้อนเวลา<small>12 เมืองในประวัติศาสตร์</small></button><button class="btn wide" data-a="nom">ชีวิตเร่ร่อน<small>7 กลุ่ม จากทุ่งหญ้ามองโกเลียถึงคนเรือกลางทะเล</small></button></div><div class="links">${U.album.length||U.hold?`<button data-a="album">จัดการชีวิต (${U.album.length+(U.hs||[]).length+(U.hold?1:0)})</button>`:''}${window.INSTALL&&INSTALL()?'<button data-a="inst">ติดตั้งในเครื่อง</button>':''}<button data-a="src">ที่มาของข้อมูล</button><button data-a="set">ตั้งค่า</button></div>`;
 else if(v=='birth'){const e=ER(),c=C[S.c];F.innerHTML=`<canvas id="map" aria-hidden="true"></canvas><div class="txt" id="bx"${scan?' style="visibility:hidden"':''}><p class="soft sm">${yTxt(0)}${S.gen>1?` · รุ่นที่ ${S.gen} ลูกของ ${esc(S.from)}`:''}</p><h2 tabindex="-1">คุณเกิดที่${e?e.name:c.name}</h2>${e?`<p>${e.birth}</p>`:`${S.nom?`<p>ในครอบครัว${NM[S.nom].n} ${S.pl2}</p><p class="soft sm">${NM[S.nom].why}</p>`:`<p>${S.pl2}</p>`}<p class="soft sm">เด็กที่เกิดปีนี้ ราว <span class="big">1 ใน ${chanceOf(S.c)}</span> คน เกิดในประเทศนี้ คนที่นี่อายุยืนเฉลี่ย ${c.le} ปี</p>`}<p>คุณเป็น<b>เด็กผู้${SEX(S.g)}</b> ${S.bt.replace('คุณเกิด','เกิด')}${e?'':` ครอบครัว<b>${WE[S.w][0]}</b>`}</p><div class="hd">${pt(ME(),62)}<div style="flex:1"><label for="nm" class="sm soft">ชื่อของคุณ (เปลี่ยนได้)</label><input id="nm" maxlength="14" autocomplete="off" value="${esc(S.n)}"></div></div></div><div class="gap g2"><button class="btn pri" data-a="live">เริ่มใช้ชีวิต</button>${S.gen>1?'<button class="btn" data-a="home">กลับหน้าแรก</button>':'<button class="btn" data-a="again">สุ่มใหม่</button>'}</div>${S.gen>1?'':`<div class="links">${S.mode=='nom'?'<button data-a="nomp">เลือกกลุ่มเอง</button>':''}<button data-a="home">กลับหน้าแรก</button></div>`}`}
 else{const c=C[S.c0];F.innerHTML=`<canvas id="cv2" style="flex:1 1 110px;min-height:110px;width:100%;image-rendering:pixelated;border-radius:10px" aria-hidden="true"></canvas><div class="txt" style="margin-top:12px"><p class="soft sm">${S.by<0?yTxt(0):S.by} – ${S.by<0?yTxt():year()}</p><div class="hd">${pt(ME(),62)}<h2 tabindex="-1">${esc(S.n)} จากไปในวัย ${S.age} ปี</h2></div>${obit().map(t=>`<p>${esc(t)}</p>`).join('')}<p class="big">${last()}</p>${c&&!S.era?`<p class="soft sm">อายุคาดเฉลี่ยของคนที่เกิดใน${c.name}คือ ${c.le} ปี</p>`:''}</div>${wave()}<div class="gap"><button class="btn pri" data-a="again">${S.era?'ย้อนเวลาอีกครั้ง':'เกิดใหม่อีกครั้ง'}</button>${S.kids.length&&!S.era?`<button class="btn" data-a="heir">ใช้ชีวิตต่อเป็น ${esc(S.kids[0].n)} (รุ่นลูก)</button>`:''}<div class="gap g2" style="margin:0"><button class="btn" data-a="book">อ่านบันทึกทั้งชีวิต</button><button class="btn" data-a="home">กลับหน้าแรก</button></div></div>`}
 paint(F);const h=F.querySelector('[tabindex]');h&&h.focus({preventScroll:true});F.scrollTop=0;
 /* ให้จบในหน้าเดียว */
 for(let n=FZ[U.fz][1];n>16&&F.scrollHeight>F.clientHeight+2;n--)document.documentElement.style.setProperty('--fs',n-1+'px')}

/* ---------- เวลา ---------- */
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let lastDraw=0;
const stop=()=>S.view!='live'||S.dec||$('dlg').open||document.hidden||U.pause;
function frame(n){
 requestAnimationFrame(frame);const dt=Math.min(120,n-lt||0);lt=n;const t=still?1:n/1000;
 if(n-lastDraw>(S.view=='live'||S.view=='end'?110:50)){lastDraw=n;
  if(S.sv){const c=S.view=='live'?$('cv'):$('cv3');c&&PIX.surv(c,svCam(),t)}else if(S.view=='live')PIX.scene($('cv'),{age:S.age,bio:S.bio,hs:nmd(S)?NM[S.nom].hs:homeK(S)=='condo'?'condo':S.at&&!S.f.house&&lvl(S)>1?'block':S.hs,seed:S.seed+(S.at||'').length*77,city:S.city,people:people(),pet:S.pet,petK:S.petK,veh:S.era?'':vehPic(),an:nmd(S)?NM[S.nom].an:''},t);
  else if(S.view=='end'&&$('cv2'))PIX.scene($('cv2'),{age:90,f:1,bio:S.bio,hs:S.hs,seed:S.seed,city:S.city,people:[],pet:''},t);
  else if($('map')){if(scan){const k=Object.keys(C);PIX.world($('map'),t,k[Math.floor(n/70)%k.length],1);if(n>scan){scan=0;$('bx').style.visibility='';beep(523,784)}}else PIX.world($('map'),t,S.view=='birth'?(S.era?ES[S.era]:S.c):'')}}
 if(S.view=='live'&&S.dec&&U.auto&&!$('dlg').open&&!U.pause&&!document.hidden){if(S.fold)return;hold-=dt*U.spd;if(!S.au){S.au=1;hold=2400+$('card').textContent.length*12}else if(hold<=0){S.au=0;if(S.sv){const e=svEv(),a=e[2].map((c,i)=>[svP(c)+R()*.5,i]).sort((x,y)=>y[0]-x[0]);svChoose(a[0][1]);return render()}const a=choices().map((c,i)=>[c,i]).filter(([c])=>okCh(c));choose(pick(a)[1]);render()}return}
 if(stop())return;if(hold>0){hold-=dt*Math.max(1,U.spd*.75);return}
 acc+=dt*U.spd/(S.st&&!S.sv?16000:8000);if(S.st&&!S.sv&&!S.hf&&acc>=.5){S.hf=1;uniMid();return render()}$('yr').firstChild.style.width=Math.min(100,acc*100)+'%';if(acc>=1){acc=0;if(S.sv){if(U.auto)svAuto();if(S.view=='live')svTick()}else{if(U.auto)autoLife();tick()}render()}}
const ES={siam:{lat:14,lon:100},edo:{lat:36,lon:140},london:{lat:51,lon:0},egypt:{lat:26,lon:33},pompeii:{lat:41,lon:14},ming:{lat:32,lon:119},mali:{lat:17,lon:-3},inca:{lat:-13,lon:-72},joseon:{lat:37,lon:127},paris:{lat:49,lon:2},dayton:{lat:40,lon:-84},berlin:{lat:52,lon:13}};
function skip(){let n=0;hold=0;acc=0;while(S.view=='live'&&!S.dec&&n++<40)S.sv?svTick():S.st&&!S.hf?(S.hf=1,uniMid()):tick();U.pause=false;beep(440);render()}

/* ---------- แผ่นเลือก ---------- */
const dlg=$('dlg');let tab='fo',cat='self',pk=null,msg='',kind='';
const TAB=()=>{const g=stage();return[['fo','จุดเน้น'],['now','ลงมือทำ'],['hab','ทำประจำ'],!S.era&&S.exp&&['inv','ลงทุน'],!S.era&&g!='kid'&&['way','นิสัย']].filter(Boolean)};
const eff=e=>Object.keys(ST).filter(k=>e[k]).map(k=>ST[k]+(e[k]>0?'เพิ่ม':'ลด')).join(' '),PR=n=>Math.sign(n)*price(Math.abs(n)),cost=c=>S.era||!c?'ไม่เสียเงิน':c>0?money(PR(c)):'ได้เงิน '+money(-PR(c));
const acts=(q=cat)=>DOS.filter(d=>d.cat==q&&S.age>=d.a[0]&&S.age<=d.a[1]&&(!d.c||d.c(S)));
function why(d){if(d.no&&d.no(S))return d.no(S);if(d.max&&(S.yc[d.id]||0)>=d.max)return d.id=='rest'?'พักพอแล้วปีนี้':'ปีนี้พอแล้ว';if(S.dec&&(d.open||d.ask))return'มีเรื่องรอตัดสินใจอยู่';if(d.open&&S.yc[d.id]&&!d.mul)return'ปีนี้ลองไปแล้ว';if(d.id=='rest'&&S.en>=enMax())return'ยังไม่เหนื่อย';if(!S.era&&d.m&&S.m<PR(d.m))return'เงินไม่พอ';if(d.w>0&&S.en-d.w<-30)return'เหนื่อยเกินไป';return''}
/* บอกให้ชัดว่าทำไมกดไม่ได้ และต้องทำอะไรก่อน */
const WHYL={'พักพอแล้วปีนี้':'ปีนี้พักครบจำนวนครั้งแล้ว รอปีถัดไปจะพักได้อีก','ปีนี้พอแล้ว':'เรื่องนี้ทำได้จำกัดต่อปี และปีนี้ครบแล้ว รอปีถัดไป','ปีนี้ลองไปแล้ว':'เรื่องนี้ทำได้ปีละครั้ง และปีนี้ทำไปแล้ว รอปีถัดไป','ยังไม่เหนื่อย':'แรงยังเต็มอยู่ ไปทำอย่างอื่นก่อน แล้วค่อยกลับมาพัก','มีเรื่องรอตัดสินใจอยู่':'คุณพับเรื่องหนึ่งไว้ ต้องเลือกเรื่องนั้นให้เสร็จก่อน จึงจะเริ่มเรื่องใหญ่เรื่องใหม่ได้','ต้องมีคู่ก่อน หรือรับเลี้ยงเด็ก':'ตอนนี้คุณยังไม่มีคู่ ลอง “ออกไปหาความรัก” ก่อน หรือเลือก “รับเลี้ยงเด็ก” ได้เลย','คุยเรื่องอยู่ด้วยกันก่อน':'คุณสองคนยังไม่ได้ตกลงใช้ชีวิตร่วมกัน กด “คุยเรื่องอยู่ด้วยกัน” ก่อน','ที่บ้านเต็มแล้ว':'เกมนี้มีลูกได้สูงสุด 6 คน ตอนนี้ครบแล้ว','ลูกคนเล็กยังไม่ถึงขวบ':'รอให้ลูกคนเล็กอายุครบหนึ่งขวบก่อน','ลองรับเลี้ยงเด็กแทนได้':'คุณกับคนรักเป็นเพศเดียวกัน จึงมีลูกเองไม่ได้ในเกมนี้ แต่เป็นพ่อแม่ได้ด้วยการกด “รับเลี้ยงเด็ก”','เลยวัยแล้ว รับเลี้ยงเด็กได้':'ฝ่ายหญิงอายุเกิน 46 ปีแล้ว โอกาสตั้งครรภ์น้อยมาก แต่ยัง “รับเลี้ยงเด็ก” ได้','ต้องมีรายได้ของตัวเองก่อน':'ต้องเคยมีงานทำก่อน เจ้าหน้าที่จึงจะให้รับเด็กไปเลี้ยง','กำลังเรียนอยู่':'เรียนได้ทีละหลักสูตร รอเรียนจบก่อน หรือกด “เลิกเรียนกลางคัน”','ต้องจบมัธยมก่อน':'คุณออกจากโรงเรียนก่อนจบ กด “เรียนเทียบมัธยม” ให้ได้ใบจบก่อน','ต้องจบปริญญาตรีก่อน':'เรียนปริญญาตรีให้จบหนึ่งใบก่อน แล้วจะต่อโทได้','ต้องจบปริญญาโทก่อน':'เรียนปริญญาโทให้จบก่อน แล้วจะต่อเอกได้','รออายุ 18 ปีก่อน':'มหาวิทยาลัยรับตั้งแต่อายุ 18 ปี ระหว่างนี้ตั้งใจเรียนให้ความรู้สูงไว้ก่อน','สอบไม่ติด':'','ต้องมีใบขับขี่ก่อน':'ไปที่ ลงมือทำ หมวดออกไป แล้วกด “สอบใบขับขี่” (อายุ 18 ปีขึ้นไป)','ที่บ้านส่งไม่ไหว':'ครอบครัวนี้มีรายได้ไม่พอส่งเรียน ลองสอบชิงทุน กู้เรียน หรือทำงานส่งตัวเอง','ต้องมีงานประจำ':'ธนาคารดูจากเงินเดือน ต้องมีงานประจำก่อนจึงกู้ได้','พ่อแม่จากไปแล้ว':'พ่อแม่จากไปแล้ว จึงขอความช่วยเหลือไม่ได้','ปีนี้ถามไปแล้ว':'ปีนี้ขอพ่อแม่ไปแล้วครั้งหนึ่ง รอปีหน้าค่อยถามใหม่','เกินกำลังของพ่อแม่':'เงินก้อนนี้มากกว่าที่พ่อแม่มี ลองเลือกของที่ราคาถูกลง หรือกู้ธนาคาร','เขาไม่ให้มากขนาดนี้':'เงินก้อนนี้เกินวงเงินที่เขาให้คนรายได้เท่าคุณ','เต็มแล้ว':'ถือทรัพย์สินได้สูงสุด 9 อย่าง ขายบางอย่างในหน้า “ที่มีอยู่” ก่อน','ดีอยู่แล้ว':'ที่นี่ได้รับการดูแลเต็มที่แล้ว ค่อยกลับมาใหม่เมื่อเริ่มทรุด','อยู่ที่นี่แล้ว':'คุณอยู่เมืองนี้อยู่แล้ว เลือกเมืองอื่นได้','ปีนี้สอบไม่ติด':'ปีนี้คณะนี้ไม่รับคุณแล้ว เลือกคณะอื่น หรือเพิ่มความรู้แล้วลองใหม่ปีหน้า','มีพาหนะครบ 4 คันแล้ว':'จอดได้สูงสุด 4 คัน ขายคันเดิมก่อนจึงซื้อใหม่ได้','คณะนี้ต้องเรียนเต็มเวลา':'คณะนี้มีเรียนกลางวันและฝึกงาน จึงไม่มีภาคค่ำ'};
const whyT=(w,k)=>{w=String(w);if(/^ต้องมีเงิน|^เงินไม่พอ$/.test(w)&&k)return`ต้องใช้ ${money(k)} ตอนนี้มี ${money(rd(S.m))} ขาดอีก ${money(Math.max(1,rd(k-S.m)))} พับเรื่องนี้ไว้ แล้วไปหาเงินหรือกู้ก่อนได้`;if(/^ความรู้ต้องถึง/.test(w))return`${w} ตอนนี้คุณมี ${rd(S.sk)} เรียนเพิ่มหรืออ่านหนังสือก่อน แล้วกลับมาใหม่`;if(w=='เหนื่อยเกินไป')return`แรงเหลือ ${rd(S.en)} ฝืนต่อไม่ไหวแล้ว นอนพัก หรือรอปีถัดไป`;if(w=='เงินไม่พอ')return`ตอนนี้มีเงินเก็บ ${money(rd(S.m))} ยังไม่พอสำหรับเรื่องนี้ ลองทำงานเพิ่ม ขายของ หรือกู้ก่อน`;return WHYL[w]||w};
const whyA=(d,w)=>w=='เงินไม่พอ'?whyT(w,PR(d.m)).replace('พับเรื่องนี้ไว้ แล้วไปหาเงินหรือกู้ก่อนได้','ลองรับงานพิเศษ ขายของ หรือกู้ก่อน'):w=='เหนื่อยเกินไป'?`เรื่องนี้ใช้แรง ${d.w} แต่แรงเหลือ ${rd(S.en)} ลองนอนพักทั้งวัน หรือรอปีถัดไปแรงจะกลับมา`:whyT(w);
let toT=0;const toast=t=>{const o=$('toast');if(o)o.remove();const e=document.createElement('div');e.id='toast';e.setAttribute('role','status');e.innerHTML=`<b>ทำไมยังกดไม่ได้</b>${esc(t)}`;(dlg.open?dlg:$('app')).append(e);clearTimeout(toT);toT=setTimeout(()=>e.remove(),6500);beep(330)};
document.addEventListener('click',e=>{const o=$('toast');if(o)o.remove();const b=e.target.closest&&e.target.closest('[aria-disabled=true]');if(b){e.stopPropagation();e.preventDefault();toast(b.dataset.why||'ตอนนี้ยังทำไม่ได้')}},true);
const head=t=>`<div class="ph"><h2 tabindex="-1">${t}</h2><button class="ib" data-x>ปิด</button></div>`;
function sheet(){
 const g=stage();if(!TAB().some(t=>t[0]==tab))tab='fo';let h='';S.p=S.mate?S.mate.n:S.p;S.k=S.kids[0]?S.kids[0].n:'';
 const cd=(at,n,t,x,on,wl)=>`<button ${at}${on==null?'':` aria-pressed="${!!on}"`}${x&&x[0]=='!'?` aria-disabled="true" data-why="${esc(wl||whyT(x.slice(1)))}"`:''}><b>${fill(n)}</b><small>${esc(t)}</small>${x?`<small>${esc(x.replace('!',''))}</small>`:''}</button>`;
 if(tab=='fo')h=`<p class="who">เลือกหนึ่งอย่าง มีผลทุกปีจนกว่าจะเปลี่ยน</p><div class="gr">${FOCUS[g].map(f=>cd(`data-f="${f[0]}"`,f[1],eff(f[2])+(f[2].m&&!S.era?(f[2].m>0?' เงินเพิ่ม':' ใช้เงิน'):''),'',S.fo==f[0])).join('')}</div>`;
 if(tab=='now'){const cs=CAT.filter(c=>acts(c[0]).length);if(!cs.some(c=>c[0]==cat))cat=cs[0][0];const mx=enMax(),en=rd(S.en),q=pk&&DOS.find(d=>d.id==pk);
  h=`<div class="en"><span>${en>0?`แรงเหลือ ${en} จาก ${mx}`:'หมดแรงแล้ว ถ้าทำต่อจะเสียสุขภาพ'}</span><i><b style="width:${Math.max(0,Math.min(100,en/mx*100))}%"></b></i></div>`;
  if(q)h+=`<div class="res"><p><b>${fill(q.n)}</b></p><p>เรื่องนี้เปลี่ยนชีวิตพอสมควร แน่ใจแล้วใช่ไหม</p></div><div class="gap g2"><button class="btn pri" data-n="${q.id}" data-y="1">แน่ใจ</button><button class="btn" data-n="">ขอคิดก่อน</button></div>`;
  else h+=`<div class="cats">${cs.map(c=>`<button data-q="${c[0]}" aria-pressed="${cat==c[0]}">${c[1]}</button>`).join('')}</div>${msg?`<div class="res" role="status">${msg}</div>`:cat=='edu'?eduInfo():''}<div class="gr">${acts().map(d=>{const w=why(d),n=S.yc[d.id];S.sl={};if(/\{k\}/.test(d.n)){const k=d.c(S);if(k&&k.n)S.sl.k=k.n}return cd(`data-n="${d.id}"`,d.n,[S.era||!d.m?'':money(PR(d.m)),d.w>0?'แรง '+d.w:'ได้แรงคืน '+-d.w].filter(Boolean).join(' · '),w?'!'+w:n?`ปีนี้ทำแล้ว ${n} ครั้ง`:S.en<d.w&&d.w>0?'ต้องฝืน':d.o?eff(d.o[0][2])||'แตะเพื่อทำ':d.id=='veh'?'ดูรายการและราคา':'ได้ตัดสินใจเอง',null,w?whyA(d,w):'')}).join('')}</div>`}
 if(tab=='hab')h=`<p class="who">แตะเพื่อเปลี่ยน ระบบทำให้เองทุกปี${S.era?'':' และงดให้ถ้าเงินไม่พอ'}</p><div class="rows">${HAB[g].filter(x=>!x[4]||S.kids.length).filter(x=>x[0]!='par'||S.mom||S.dad).map(x=>{const f=S.hb[x[0]];return`<button data-h="${x[0]}" class="${f?'on':''}"><span><b>${x[1]}</b><small>${S.era?eff(x[3]):cost(x[2])+' · '+eff(x[3])}</small></span><strong>${f==1?'ทุกปี':f==3?'ทุก 3 ปี':'ไม่ทำ'}</strong></button>`}).join('')}</div>`;
 if(tab=='inv')h=investView(cd);
 if(tab=='way')h=`<p class="who">มีผลทีละนิดทุกปี</p>${Object.keys(WAY).filter(k=>S.exp||!/ins|party/.test(k)).map(k=>{const w=way(k),e=WAY[k][1][w][1];return`<h3>${WAY[k][0]}</h3><div class="seg">${WAY[k][1].map((o,i)=>`<button data-w="${k}${i}" aria-pressed="${w==i}">${o[0]}</button>`).join('')}</div><p class="who">${[eff(e),e.m&&(e.m<0?`ปีละ ${money(PR(-e.m))}`:`ประหยัดปีละ ${money(PR(e.m))}`),k=='ins'&&['ป่วยแล้วจ่ายเองทั้งหมด','ช่วยค่ารักษาครึ่งหนึ่ง','ช่วยค่ารักษาเกือบทั้งหมด'][w]].filter(Boolean).join(' · ')||'แบบปกติ ไม่มีผลเพิ่ม'}</p>`}).join('')}`;
 put(`${head(`${S.age} ปี${S.era?'':` · ${money(S.m)}`}`)}<nav>${TAB().map(t=>`<button data-t="${t[0]}" aria-pressed="${tab==t[0]}">${t[1]}</button>`).join('')}</nav>${h}`)}
function put(h){$('db').innerHTML=h;dlg.classList.remove('tight','tt');const ov=()=>dlg.scrollHeight>dlg.clientHeight+1;if(ov())dlg.classList.add('tight');if(ov())dlg.classList.add('tt')}
function show(k,h){kind=k;if(!dlg.open)dlg.showModal();h?put(h):sheet();dlg.scrollTop=0;const q=$('db').querySelector('h2');q&&q.focus({preventScroll:true})}
function act(id,sure){
 const d=DOS.find(x=>x.id==id);if(!d||why(d))return;if(id=='move'){gv={r:-1,c:'',i:''};return goShow()}if(id=='veh'){vs='';return vehShow()}if(id=='loan'){tab='inv';iv={s:'loan',id:'',cash:0};msg='';return}if(d.ask&&!sure){pk=id;return}pk=null;S.sl={};if(d.c){const k=d.c(S);if(k&&k.n)S.sl.k=k.n}if(d.pre)d.pre(S);
 const m0=S.m,name=sub(d.n),ex=[];if(!S.era&&d.m)S.m-=PR(d.m);S.en=Math.min(enMax(),S.en-d.w);
 if(d.open){S.yc[id]=(S.yc[id]||0)+1;const t=typeof d.open=='function'?d.open(S):d.open;if(t=='baby'){delete S.f.nokid;S.kidw=0}dlg.close();open1(DEC[t]);return render()}
 const lv=(S.sx[d.s]||0),W=d.o.map((o,i)=>i?o[0]:o[0]*(1+Math.min(lv,8)*.18));let o;if(d.luck)o=d.o.find(x=>x[3]&&R()<x[3].p)||d.o[d.o.length-1];else{let q=R()*W.reduce((a,b)=>a+b,0);o=d.o.find((x,i)=>(q-=W[i])<0)||d.o[0]}
 const x=o[3]||{},e=o[2],k=Math.max(.2,.88**S.yn*.65**(S.yc[id]||0)),good={},bad={};for(const z in e)(e[z]>0?good:bad)[z]=e[z];
 const t=sub(o[1]),D=bump(good,d.ask?1:k*.62),B=bump(bad);for(const z in B)D[z]=(D[z]||0)+B[z];
 if(x.m&&!S.era)S.m+=PR(x.m);for(const f of[d.f,x.f])if(f)S.f[f]=1;if(x.do)x.do(S);relAct(id);if(x.later)plant(x.later,name);
 S.yc[id]=(S.yc[id]||0)+1;S.yn++;
 if(d.s){const n=S.sx[d.s]=lv+1,g=SKILL[d.s].slice(1).find(z=>z[0]==n);if(g){const q=bump(g[2]);for(const z in q)D[z]=(D[z]||0)+q[z];ex.push(g[1])}}
 /* ฝืนจนเกินแรง */
 if(d.w>0&&S.en<0){const v=Math.min(9,1+-S.en*.22);S.he=cl(S.he-v);D.he=(D.he||0)-rd(v);ex.push(S.en<-14&&R()<.5?(S.he=cl(S.he-5),D.he-=5,S.en=-30,'คุณล้มลงกลางวัน ต้องนอนพักหลายวัน ปีหน้าจะเริ่มด้วยแรงที่น้อยลง'):'ร่างกายบอกให้หยุด แต่คุณฝืนทำจนจบ')}
 if(!S.era&&d.m>0&&S.m<price(1500)&&!(S.brk>S.age-5)){S.brk=S.age;const q=bump({ha:-3,fr:-2});for(const z in q)D[z]=(D[z]||0)+q[z];ex.push(S.age<20?'แม่เปิดกล่องเก็บเงินดู แล้วปิดลงเงียบ ๆ เดือนนี้ทุกคนกินง่ายขึ้น':'เงินเหลือไม่ถึงสัปดาห์ คุณล้วงหาเหรียญในกระเป๋าเสื้อทุกตัว')}
 S.dl=D;const c=chg(D,S.m-m0);say([t,...ex].join(' '),{ch:name,d:c});msg=`<p>${esc(t)}</p>${ex.map(z=>`<p class="big2">${esc(z)}</p>`).join('')}${c?`<small>${esc(c)}</small>`:''}`;if(S.he<=0){dlg.close();over();return render()}beep(523,659)}
const cyc=id=>{S.hb[id]={0:1,1:3,3:0}[S.hb[id]||0]};
function invest(k){if(k=='+'){if(S.m<PR(HOUSE)||(S.rent||0)>=5)return;S.m-=PR(HOUSE);S.rent=(S.rent||0)+1;msg='คุณได้กุญแจมาหนึ่งพวง';say('คุณซื้อบ้านหลังหนึ่งไว้ให้คนอื่นเช่า')}else if(k=='-'){if(!S.rent)return;const p=rd(PR(HOUSE)*(.85+R()*.45)/1000)*1000;S.rent--;S.m+=p;msg=`ขายได้ ${money(p)}`;say(`คุณขายบ้านให้เช่าไปหนึ่งหลัง ได้ ${money(p)}`)}else{S.inv=k;msg=`ย้ายเงินเก็บไปไว้ที่${INV[k][0]}แล้ว`}}
function autoLife(){const g=stage();if(!g)return;if(!S.fo||R()<.07)S.fo=pick(FOCUS[g])[0];if(R()<.08)cyc(pick(HAB[g])[0]);for(let i=0;i<2;i++)if(R()<.4){const a=CAT.flatMap(c=>acts(c[0])).filter(d=>!d.open&&!d.ask&&!why(d)&&S.en-d.w>5&&(!d.m||S.era||S.m>PR(d.m)*5));if(a.length)act(pick(a).id);msg=''}if(S.exp&&!S.era&&S.age<70&&R()<.05){const a=Object.values(ITEM()).filter(x=>PR(x.p)<S.m*.6);if(a.length&&(S.as||[]).length<6){iv={s:'own',id:pick(a).id};investDo({ia:'buy'});msg=''}}}
/* หน้าต่างอื่น */
const row=(a,t,v)=>`<button data-k="${a}"><span>${t}</span>${v?`<strong>${v}</strong>`:''}</button>`;
const menu=()=>{if(S.sv&&S.view=='live')return svMenu();const L=S.view=='live';show('menu',`${head(L?'เมนู':'ตั้งค่า')}<div class="rows">${L?row('auto','ให้ชีวิตเลือกเอง',U.auto?'เปิด':'ปิด')+row('kin','คนใกล้ตัว')+row('book','บันทึกทั้งชีวิต')+(S.era?'':row('trv','ที่ที่เคยไปเที่ยว',(S.trv||[]).length?S.trv.length+' ที่':''))+row('home','พักไว้ แล้วกลับหน้าแรก'):''}${row('fz','ขนาดตัวหนังสือ',FZ[U.fz][0])}${row('snd','เสียง',U.snd?'เปิด':'ปิด')}${row('xfer','ย้ายเซฟ')}${oldSave()?row('old','เปิดเกมรุ่นก่อน (เซฟเดิม)'):''}</div>`)};
const xfer=t=>show('xfer',`${head('ย้ายเซฟ')}<p>ใช้ตอนติดตั้งแอปใหม่ เปลี่ยนไอคอน หรือย้ายไปเล่นอีกเครื่อง</p><div class="gap"><button class="btn pri" data-z="copy">คัดลอกเซฟ</button><label class="sm soft" for="sv">วางเซฟที่คัดลอกไว้ตรงนี้</label><input id="sv" autocomplete="off" placeholder="KERDMA…"><button class="btn" data-z="load">ใช้เซฟนี้</button></div><p class="who${t?' msg':''}" role="status">${t||'คัดลอกแล้วควรวางเก็บไว้ในแอปโน้ตก่อน กันหาย'}</p>`);
async function moveSave(z){if(z=='copy'){let o='';try{o=localStorage.getItem('kerdma1')||''}catch(e){}const t='KERDMA'+JSON.stringify({S,U,o});try{await navigator.clipboard.writeText(t);xfer('คัดลอกแล้ว เปิดแอปโน้ตแล้ววางเก็บไว้ได้เลย')}catch(e){xfer('คัดลอกให้เองไม่ได้ แตะค้างที่ช่องด้านบน เลือกทั้งหมด แล้วคัดลอก');$('sv').value=t}return}
 const t=$('sv').value.trim();try{const o=JSON.parse(t.slice(t.indexOf('{')));if(!t.startsWith('KERDMA')||!o.S||!o.U)throw 0;U={...U,...o.U};S=mend(o.S.view?o.S:{view:'home'});U.hold=mend(U.hold);if(o.o)try{localStorage.setItem('kerdma1',o.o)}catch(e){}U.pause=true;front='';dlg.close();render()}catch(e){xfer('อ่านเซฟนี้ไม่ได้ ลองคัดลอกใหม่ให้ครบทั้งข้อความ')}}
/* เซฟจากรุ่นก่อนหน้า: เติมค่าใหม่ และตั้งชื่อสัตว์เลี้ยงให้เข้ากับประเทศ */
function mend(s){if(!s||!s.log||s.sv)return s;s.en??=70;s.sx||={};s.later||=[];s.yc||={};s.yn||=0;s.as||=[];s.loans||=[];while(s.rent>0){s.rent--;const v=HOUSE*Math.max(.2,Math.min(7,(C[s.c].w/SAL.th)**.7));s.as.push({id:'room',k:'flat',n:'ห้องเช่าหนึ่งหลัง',v,c:v,b:s.age,q:.6,y:.047})}if(s.f.house&&!s.hv&&s.c)s.hv=HOUSE*Math.max(.2,Math.min(7,(C[s.c].w/SAL.th)**.7));s.done||={};s.veh||=[];s.trv||=[];s.deg||=[];if(!s.era&&s.c&&!s.pl0){s.pl0=s.moved?C[s.c0].pl[0]:s.pl2;s.city0=s.moved?0:s.city;if(s.f.house)s.home={k:'house'}}if(s.pet&&!s.petK&&!s.era){const o=s.pet,[n,k]=petPick(s);s.petK=k;if(s.c!='th'){s.pet=n;s.log.forEach(l=>{l.t=l.t.split(o).join(n)})}}if(!s.era&&s.c)place(s);return s}
const oldSave=()=>{try{return/^http/.test(location.protocol)&&!window.claude&&!!localStorage.getItem('kerdma1')}catch(e){return false}};
const kin=()=>{if(S.sv)return svSheet('kit');famFix();if(!S.era)relFix();const E=S.era,A=[],L=S.rl||{},sx=g=>g=='f'?'หญิง':'ชาย',r=(p,a,b,c,lv,k)=>A.push(`<div>${pt(p,46)||'<span style="width:46px;flex:none"></span>'}<span style="flex:1;min-width:0"><b>${a}</b><small>${b}</small>${c?`<small class="jb">${esc(c)}</small>`:''}${lv!=null&&!E?`<small class="rl" style="color:${lvC(lv)}"><i><b style="width:${rd(lv)}%;background:${lvC(lv)}"></b></i>${lvW(lv,k)}</small>`:''}</span></div>`);
 r(ME(),`${esc(S.n)} (คุณ)`,`${sx(S.g)} ${S.age} ปี`,(S.st?'เรียน'+stTxt()+(S.job?' ':''):'')+(S.job?jn(S.job):S.st?'':S.exj?'อดีต'+jn(S.exj):S.hj||(S.era||S.age<6?'':S.age<S.wait||S.age<18?'กำลังเรียน':'ยังไม่มีงาน')));
 for(const[k,n]of[['mom','แม่'],['dad','พ่อ']])r(PP[k](),n,S[k]?`${k=='mom'?'หญิง':'ชาย'} ${S[k+'A']} ปี`:'จากไปแล้ว',S[k]&&jobTxt(S[k].j,S[k+'A']),S[k]?L[k]:null);
 S.sibs.forEach((b,i)=>r(PP.sib(i),`${esc(b.n)} (${b.g=='f'?'พี่สาว':'พี่ชาย'})`,b.x?'จากไปแล้ว':`${sx(b.g)} ${S.age+b.d} ปี`,b.x?'':b.j?jobTxt(b.j,S.age+b.d):S.era?'':kidTxt({a:S.age+b.d}),b.x?null:b.l));
 if(S.mate)r(PP.mate(),`${esc(S.mate.n)} (${S.f.wed?'คู่ชีวิต':'คนรัก'})`,`${sx(S.mate.g)} ${S.mate.a} ปี คบกัน ${S.mate.y} ปี`,jobTxt(S.mate.j,S.mate.a)+(S.mate.kn&&S.mate.rk?' · '+RISK[S.mate.rk][2]:''),S.mate.lv,'mate');else if(S.f.mate)r(PP.mate(),esc(S.p)+' (คู่ชีวิต)','อยู่ด้วยกัน',S.pj);
 S.kids.forEach(k=>r(PP.kid(k),`${esc(k.n)} (ลูก${k.g=='f'?'สาว':'ชาย'})`,`${sx(k.g)} ${k.a} ปี`+(k.ad?' รับมาเลี้ยง':''),kidTxt(k),k.l));if(S.gk)r(null,'หลาน',S.gk+' คน');if(S.pal)r(PP.pal(),esc(S.pal)+' (เพื่อน)',sx(gOf(S.pal)),S.palj&&S.palj[0]==S.pal?jobTxt(S.palj[1],S.age):'',L.pal);if(S.pet)r({pet:S.petK||'หมา'},`${esc(S.pet)} (${S.petK||'หมา'})`,`อยู่ด้วยกัน ${S.age-S.petA} ปี`);
 show('kin',`${head('คนใกล้ตัว')}<div class="rows kn${A.length>5?' many':''}">${A.join('')}</div>`);paint($('db'))};
const book=()=>show('book',`${head('บันทึกทั้งชีวิต')}${S.log.map(l=>S.sv?svLine(l):line(l)).join('')}`);
const fact=id=>{const e=EV[id];show('fact',`${head(fill(e.title))}<p>${esc(e.fact)}</p><p class="who">อ้างอิง: ${e.src.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(', ')}</p>`)};
const src=()=>show('src',`${head('ที่มาของข้อมูล')}<p>โอกาสเกิดในแต่ละประเทศคิดจากจำนวนการเกิดปี 2025 ของ ${Object.keys(C).length} ประเทศ ซึ่งรวมกันราว ${rd(Object.values(C).reduce((a,c)=>a+c.b,0)/BIRTHS*100)}% ของการเกิดทั้งโลก</p><p class="who">การเกิด: UN World Population Prospects 2024 ผ่าน Our World in Data และ Visual Capitalist<br>อาหาร: รายการอาหารประจำชาติของ Wikipedia (ธันวาคม 2026) และความรู้ทั่วไป<br>ชีวิตเร่ร่อน: National Geographic, FAO, The Moscow Times, Bradshaw Foundation, MERIP, The Wire, Harvard Magazine<br>โอกาสเกิดเป็นคนเร่ร่อนตั้งไว้ราว 1 ใน 8 มากกว่าความจริง เพื่อให้ได้เจอในเกม<br>อายุคาดเฉลี่ย: UN Population Division ผ่าน Worldometers (ปี 2026)<br>เงินเดือนเฉลี่ย: wage.is รวบรวมจากสำนักงานสถิติ ILO และ OECD (ปี 2023–2025)<br>ระดับเศรษฐกิจ: IMF ผ่าน Worldometers (ปี 2026)<br>แผนที่: Natural Earth</p><p>เงินเดือนใช้ค่าเฉลี่ยก่อนหักภาษีของแต่ละประเทศ แปลงที่ 34 บาทต่อดอลลาร์ แล้วปรับตามอาชีพโดยประมาณ ส่วนราคาของในเกมสมมติขึ้นตามระดับเงินเดือน โอกาสต่าง ๆ ในเรื่องไม่ใช่สถิติจริง และเกมนี้ให้เด็กรอดพ้นวัยเด็กมากกว่าความเป็นจริง</p><p>เรื่องและตัวละครแต่งขึ้น ส่วนโหมดย้อนเวลามีเหตุการณ์จริงพร้อมแหล่งอ้างอิงทุกข้อ</p>`);
const nomGo=()=>{const k=nomPick();start0({c:NM[k].c,nom:k,mode:'nom'},1)};
const nomList=()=>show('nomp',`${head('อยากเร่ร่อนที่ไหน')}<div class="rows">${Object.keys(NM).map(k=>`<button data-nm="${k}"><span><b>${NM[k].n}</b><small>${C[NM[k].c].name} · ${NM[k].tent}</small></span></button>`).join('')}</div>`);
const list=()=>show('list',`${head('อยากเกิดที่ไหน')}<div class="gr">${Object.keys(C).sort((a,b)=>C[a].name.localeCompare(C[b].name,'th')).map(k=>`<button data-go="${k}"><b>${C[k].name}</b><small>โอกาส 1 ใน ${chanceOf(k)}</small></button>`).join('')}</div>`);
const album=()=>{delK='';lvT='p';holds()};

/* ---------- ปุ่ม ---------- */
const start0=(o,fast)=>{born(o);scan=still||fast?0:performance.now()+1500;front='';render()};
const eraGo=()=>start0({mode:'time',by:0,era:eraBorn(U.eh)});
const again=()=>S.mode=='time'?eraGo():S.mode=='th'||S.mode=='lab'?start0({c:'th',mode:S.mode},1):S.mode=='nom'?nomGo():S.mode=='pick'?start0({c:S.c0,mode:'pick'},1):start0({mode:'world'});
/* พักชีวิตไว้: เก็บล่าสุดหนึ่งชีวิตบนปุ่มใหญ่ ที่เหลืออยู่ในรายการ */
const lid=s=>[s.n,s.seed,s.by,s.c0,s.mode].join(),keep=x=>{if(S.view!='live'&&!(x&&/end$/.test(S.view)))return;if(U.hold&&lid(U.hold)!=lid(S)){U.hs=[U.hold,...(U.hs||[]).filter(x=>lid(x)!=lid(U.hold))].slice(0,5)}U.hs=(U.hs||[]).filter(x=>lid(x)!=lid(S));U.hold=S};
const holdTxt=s=>`${/end$/.test(s.view)?'ดูตอนจบ':'ใช้ชีวิตต่อ'}: ${esc(s.n)} ${s.sv?`${SV[s.sv.k].n} ${s.sv.day} วัน`:s.age+' ปี'}`;
/* รายการชีวิต: p พักไว้ (h คือชีวิตบนปุ่มใหญ่) a จบแล้ว  ลบต้องแตะยืนยันอีกครั้ง */
let delK='',lvT='p';
const kb=o=>Math.max(1,rd(new Blob([JSON.stringify(o)]).size/1024));
const dBtn=(k,n)=>delK==k?`<span class="dq"><button class="db yes" data-del="${k}" aria-label="ยืนยันลบ ${esc(n)}">ลบเลย</button><button class="db" data-del="">ไม่ลบ</button></span>`:`<button class="db" data-del="?${k}" aria-label="ลบ ${esc(n)}">ลบ</button>`;
const lvPlace=s=>s.sv?SV[s.sv.k].n:s.era?ERAS[s.era].name:s.nom&&!s.nomOff?NM[s.nom].n:C[s.c].name,lvAge=s=>s.sv?s.sv.day+' วัน':s.age+' ปี';
const holds=()=>{const H=U.hs||[],A=U.album,P=[...(U.hold?[['h',U.hold]]:[]),...H.map((s,i)=>['p'+i,s])];
 if(!P.length&&A.length)lvT='a';else if(!A.length)lvT='p';
 show('holds',`${head('จัดการชีวิต')}${P.length||A.length?`<nav><button data-lv="p" aria-pressed="${lvT=='p'}">พักไว้ (${P.length})</button><button data-lv="a" aria-pressed="${lvT=='a'}">จบแล้ว (${A.length})</button></nav>`:''}${lvT=='p'&&P.length?`<div class="lv">${P.map(([k,s])=>`<div><button class="go1" data-hs="${k}"><b>${esc(s.n)}</b><small>${esc(lvPlace(s))} · ${lvAge(s)}</small></button>${dBtn(k,s.n)}</div>`).join('')}</div>`:''}${lvT=='a'&&A.length?`<div class="lv${A.length>5?' two':''}">${A.map((a,i)=>`<div><span class="go1"><b>${esc(a[0])}</b><small>${esc(a[2])} · ${+a[1]} ปี</small></span>${dBtn('a'+i,a[0])}</div>`).join('')}</div>`:''}${!P.length&&!A.length?'<p class="who">ตอนนี้ไม่มีชีวิตเก็บไว้เลย</p>':`<p class="who">ทั้งหมดนี้ใช้ที่ในเครื่องราว ${kb([U.hold,H,A])} KB</p>${lvT=='a'&&A.length?`<div class="hp">${delK=='all'?'<button class="yes" data-del="all">ลบเลย</button><button data-del="">ไม่ลบ</button>':'<button data-del="?all">ลบชีวิตที่จบแล้วทั้งหมด</button>'}</div>`:''}`}`)};
const lvDel=v=>{if(v[0]=='?'||!v)delK=v.slice(1);else{if(v=='all')U.album=[];else if(v=='h'){U.hold=(U.hs||[]).shift()||null}else(v[0]=='p'?U.hs:U.album).splice(+v.slice(1),1);delK='';beep(392);front='';render()}holds()};
const holdGo=k=>{if(k=='h'){dlg.close();return A.back()}const i=+k.slice(1),s=U.hs[i];if(!s)return;U.hs.splice(i,1);if(U.hold)U.hs.unshift(U.hold);U.hold=null;S=mend(s);U.pause=false;acc=0;hold=900;dlg.close();front='';render()};
const home=x=>{keep(x===1);S={view:'home'};front='';hold=0;acc=0;render()};
const A={world:()=>start0({mode:'world'}),pickc:list,th:()=>start0({c:'th',mode:'th'},1),lab:()=>start0({c:'th',mode:'lab',w:pick([1,2,2,3])},1),time:eraGo,nom:()=>nomGo(),nomp:()=>nomList(),back:()=>{S=U.hold;U.hold=null;U.pause=false;acc=0;hold=900;render()},holds,surv:()=>svStart(),svgo:()=>{S.view='live';U.pause=false;acc=0;hold=900;svSay(S.sv.why,{key:1});render()},svpick:()=>svPick(),svlife:()=>svLife(),again,home,live:()=>{S.view='live';U.pause=false;acc=0;hold=900;render()},heir:()=>{const k=S.kids[0],s=S;born({mode:s.mode=='lab'?'th':s.mode,c:s.c,nom:nmd(s)?s.nom:'',g:k.g,n:k.n,by:s.by+s.age-k.a,gen:s.gen+1,from:s.n,m:s.m*.8/s.kids.length,w:s.m>PR(2e6)?4:s.m>PR(5e5)?3:s.m>PR(1.2e5)?2:1});front='';render()},book,album,src,set:menu,inst:()=>show('inst',head('ติดตั้งในเครื่อง')+INSTALL())};
$('front').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!scan){beep(440);A[b.dataset.a]()}});
$('front').addEventListener('input',e=>{if(e.target.id=='nm'){const v=e.target.value.trim();if(v)S.n=v;save()}});
$('tc').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.sp;if(v=='n'){if(!S.dec)skip();else if(S.fold){S.fold=0;render()}return}if(v=='0')U.pause=!U.pause;else{U.spd=+v;U.pause=false}hold=Math.min(hold,300);beep(494);render()};
$('act').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(S.sv){msg='';beep(587);return svSheet(b.dataset.p)}tab=b.dataset.p;pk=null;msg='';iv={s:'save',id:'',cash:0};beep(587);show('sheet')};
$('fin').onclick=()=>S.sv?svSheet('kit'):finance();$('mb').onclick=menu;$('pic').onclick=$('me').onclick=kin;
$('log').onclick=e=>{const b=e.target.closest('[data-fact]');b&&fact(b.dataset.fact)};
$('card').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c!=null){S.sv?svChoose(+b.dataset.c):choose(+b.dataset.c);render()}else if(b.dataset.h=='ask')ask();else if(b.dataset.h=='fold'||b.dataset.h=='unf'){S.fold=b.dataset.h=='fold'?1:0;render()}else{U.auto=true;U.pause=false;S.au=0;render()}};
dlg.addEventListener('click',e=>{if(e.target==dlg)return dlg.close();const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('x'in d)return dlg.close();if(d.z)return moveSave(d.z);if(d.g)return goDo(d.g);if(d.veh)return vehDo(d.veh);if(d.sv)return svClick(d.sv);if(d.hs)return holdGo(d.hs);if('del'in d)return lvDel(d.del);if(d.lv){lvT=d.lv;delK='';return holds()}if(d.ft){ft=d.ft;finance();return $('db').querySelector(`[data-ft=${ft}]`).focus()}
 if(d.fact)return fact(d.fact);if(d.nm){dlg.close();return start0({c:NM[d.nm].c,nom:d.nm,mode:'nom'},1)}if(d.go){dlg.close();return start0({c:d.go,mode:'pick'},1)}
 if(d.k){const k=d.k;if(k=='home'){dlg.close();return home()}if(k=='xfer')return xfer();if(k=='kin')return kin();if(k=='book')return book();if(k=='trv')return trvShow();if(k=='old'){location.href='old/';return}if(k=='auto'){U.auto=!U.auto;S.au=0}if(k=='fz'){U.fz=(U.fz+1)%3;front=''}if(k=='snd'){U.snd=!U.snd;beep(523)}document.documentElement.style.setProperty('--fs',FZ[U.fz][1]+'px');render();menu();const q=$('db').querySelector(`[data-k=${k}]`);q&&q.focus();return}
 if(kind!='sheet')return;let k;if(d.t){tab=d.t;pk=null;msg='';k='t="'+d.t}else if(d.f){S.fo=S.fo==d.f?'':d.f;beep(587);k='f="'+d.f}else if(d.h){cyc(d.h);beep(587);k='h="'+d.h}else if(d.w){S.way[d.w.slice(0,-1)]=+d.w.slice(-1);beep(587);k='w="'+d.w}else if(d.v){msg='';invest(d.v);beep(587);k='v="'+d.v}else if('is'in d||'ii'in d||d.ia||d.l||d.lc){investDo(d);beep(587);k='t="inv'}else if(d.q){cat=d.q;msg='';k='q="'+d.q}else if('n'in d){msg='';if(!d.n)pk=null;else act(d.n,d.y);if(kind=='go'||kind=='veh'||!dlg.open)return;k=pk?'t="now':'n="'+(d.n||'')}
 if(!dlg.open)return;
 sheet();save();const q=k&&dlg.querySelector(`[data-${k}"]`);q&&q.focus({preventScroll:true})});
dlg.addEventListener('close',()=>{if(S.view=='live')render()});
addEventListener('resize',()=>{front='';render()});
/* ออกจากแอปไม่เกิน 30 นาที กลับมาที่เดิม นานกว่านั้นเริ่มที่หน้าแรก */
const AWAY=30*6e4,leave=()=>{U.t=Date.now();save()},stale=()=>U.t&&Date.now()-U.t>AWAY;
document.addEventListener('visibilitychange',()=>{if(document.hidden)return leave();lt=performance.now();hold=Math.max(hold,1200);if($('sv')&&dlg.open||S.view=='home'||!stale())return;if(dlg.open)dlg.close();home(1)});
addEventListener('pagehide',leave);
/* ---------- เริ่ม ---------- */
const load=d=>{try{const o=d&&d.S?d:JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.S){U={...U,...o.U};if(o.S.view!='birth'&&(!o.S.dec||o.S.sv||EV[o.S.dec]||DEC[o.S.dec]))S=mend(o.S);U.hold=mend(U.hold);U.hs=(U.hs||[]).map(mend);if(S.view!='home'&&(stale()||!U.t)){keep(1);S={view:'home'}}hold=1500}}catch(e){}document.documentElement.style.setProperty('--fs',FZ[U.fz][1]+'px');render();requestAnimationFrame(frame);document.fonts&&document.fonts.ready.then(()=>{front='';render()})};
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)hot.snapshot(()=>({S,U}));hot&&hot.ready?hot.ready(load):load(hot&&hot.data);
