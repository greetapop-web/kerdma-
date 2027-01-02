/* งานต้องเข้ากับสิ่งที่เรียนมา ฝีมือที่มี และที่ที่อยู่ · การเงินของคนเร่ร่อน */
/* งานที่ทำได้ในชีวิตเร่ร่อน และงานที่มีเฉพาะในเมืองขนาดหนึ่งขึ้นไป (1 เมืองเล็กหรือชนบท 2 เมืองกลาง 3 เมืองใหญ่) */
const NOMJ=/^(herd|dive|craft|music|shop|teach|nurse|vet|doc)$/,TOWN={dev:2,office:2,eng:2,law:2,res:2,prof:2,factory:2};
const NOMW={shop:'พ่อค้าแม่ค้าเร่ตามเส้นทางย้าย',craft:'ทำเครื่องหนังและงานทอ',teach:'สอนเด็กที่ย้ายตามฝูง',nurse:'ดูแลคนไข้ตามที่พักแต่ละแห่ง',vet:'รักษาสัตว์ให้ทุกครอบครัวในละแวก',doc:'หมอคนเดียวในระยะหลายวันเดินทาง',music:'ร้องเพลงและเล่นดนตรีตามงานรวมญาติ'};
const placeNo=(s,k)=>{if(!WORK[k]||/^lead/.test(k))return'';if(LOCJ[k]&&LOCJ[k]!=s.c)return'อาชีพนี้มีที่'+C[LOCJ[k]].name;if(nmd(s))return NOMJ.test(k)?'':'งานนี้ไม่มีในที่พักเร่ร่อน';if(/^(herd|dive)$/.test(k))return'ต้องใช้ชีวิตเร่ร่อน';const l=lvl(s);if(TOWN[k]>l)return'ที่นี่ไม่มีงานนี้ ต้องอยู่เมืองใหญ่กว่านี้';if(k=='farm'&&l>1)return'ในเมืองไม่มีที่ให้ทำไร่';if(k=='fish'&&!/coast|rice|tropic/.test(s.bio))return'แถวนี้ไม่มีน้ำให้หาปลา';return''};
const skx=(s,k)=>(s.sx||{})[k]||0;
/* ยังขาดอะไร จึงจะทำงานนี้ได้ */
const jobNo=(s,k)=>{const cz=carNo(s,k);if(cz)return cz;if(cz===''&&!/^(gov)$/.test(k))return'';if(bkNo(s,k))return'เพิ่งล้มละลาย รออีก '+(3-s.age+s.bkr)+' ปี';const f=(...a)=>degs(s).some(d=>a.includes(d.f)),old=s.f.uni&&!degs(s).length;if(!degOk(s,k))return NEEDL[k]?`ต้องจบ${DEGN[NEEDL[k]]}`:NEEDG[k]?`ต้องจบ${DEGN[jlev(k)]}${facN(NEEDG[k].split(' ')[0])}`:`ต้องจบคณะ${NEEDF[k].split(' ').slice(0,2).map(facN).join('หรือ')}`;
 if(inField(s,k))return'';switch(k){
 case'dev':return f('eng','sci')||skx(s,'code')>=5?'':'ต้องจบคอมพิวเตอร์ หรือฝึกเขียนโปรแกรมครบ 5 ครั้ง';
 case'office':return s.f.uni||s.f.high&&s.sk>=50?'':'ต้องจบมัธยมและมีความรู้ 50';
 case'write':return skx(s,'art')>=3||old?'':'ต้องฝึกเขียนหรือวาดครบ 3 ครั้ง';
 case'music':return skx(s,'music')>=3?'':'ต้องฝึกดนตรีครบ 3 ครั้ง';
 case'craft':return skx(s,'art')>=2||s.sk>=32?'':'ต้องฝึกงานฝีมือ 2 ครั้ง';
 case'design':return skx(s,'art')>=4?'':'ต้องฝึกวาดหรืองานศิลปะ 4 ครั้ง';
 case'chef':return skx(s,'cook')>=4?'':'ต้องฝึกทำอาหาร 4 ครั้ง';
 case'coach':return skx(s,'sport')>=4||s.he>=78?'':'ต้องมีสุขภาพ 78';
 case'ranger':return s.he>=60?'':'ต้องมีสุขภาพ 60';
 case'hotel':case'guide':return s.sk>=WORK[k][2]?'':`ต้องมีความรู้ ${WORK[k][2]}`;
 case'drive':return s.f.lic?'':'ต้องมีใบขับขี่';
 case'care':return s.sk>=WORK.care[2]?'':`ต้องมีความรู้ ${WORK.care[2]}`;}return''};
/* รายการงานให้เลือกเอง: ที่ทำได้ทั้งหมดก่อน แล้วบอกอีกสองสามงานว่ายังขาดอะไร */
function jobPick(s,chg){
 const K0=Object.keys(WORK).filter(k=>k!=s.job&&!HIDJ.test(k)&&(!/^(herd|dive)$/.test(k)||nmd(s))),pay=(x,y)=>WORK[y][1]-WORK[x][1],here=K0.filter(k=>!placeNo(s,k)&&!(k=='herd'&&NM[s.nom].sea)&&!(k=='dive'&&!NM[s.nom].sea)),can=here.filter(k=>!jobNo(s,k)).sort((x,y)=>(inField(s,y)?9:0)-(inField(s,x)?9:0)||(inField(s,x)?jlev(y)-jlev(x):0)||(nmd(s)?(y==nJob(s))-(x==nJob(s)):0)||pay(x,y)),
  no=nmd(s)?[]:here.filter(k=>jobNo(s,k)).sort((x,y)=>(NEEDF[x]?1:0)-(NEEDF[y]?1:0)||pay(x,y));
 const mk=k=>({t:'เป็น'+WORK[k][0],h:`${nmd(s)&&NOMW[k]?NOMW[k]+' ':LOCJ[k]?'อาชีพประจำถิ่น ':exTxt(s,k)||jlev(k)==3?exTxt(s,k)||'งานระดับปริญญาเอก ':jlev(k)==2?'งานระดับปริญญาโทขึ้นไป ':inField(s,k)?'ตรงกับที่เรียนมา ':k==s.exj?'งานเดิม ที่ทำงานใหม่ ':''}เดือนละราว ${money(rd(wage(k)/12/100)*100)}`,sp:1,r:pick(['วันแรกคุณทำผิดเกือบทุกอย่าง วันที่ร้อยมีคนมาถามคุณแทน','คุณกลับบ้านพร้อมกลิ่นของงานติดเสื้อมาด้วย','เงินเดือนเดือนแรกหมดไปเร็วมาก แต่คุณจำได้ว่ามันรู้สึกอย่างไร']),e:{sk:3,ha:chg?4:2,he:chg?-1:0},job:k});
 if(chg==1)return can.slice(0,3).map(mk).concat({t:'อยู่ที่เดิม',r:'คุณปฏิเสธไป แล้วกลับไปนั่งที่โต๊ะตัวเดิม มันยังอุ่นอยู่',e:{fr:3}});
 /* งานตรงสายที่เมืองนี้ไม่มี: บอกให้รู้ และให้ย้ายไปทำได้เลย */
 const sp_=k=>LOCJ[k]?3:RK[k]?2:0,ex_=c=>exAdd(s,c);
 const byL=()=>{let n=0;return k=>!hasL(s,3)||jlev(k)==3||n++<1},far=nmd(s)?[]:K0.filter(k=>inField(s,k)&&!jobNo(s,k)&&placeNo(s,k)&&cityFor(s,k)).sort((x,y)=>jlev(y)-jlev(x)||pay(x,y)).filter(byL()).slice(0,4),fl=can.filter(k=>inField(s,k)).filter(byL()).slice(0,5),rest=can.filter(k=>!fl.includes(k)&&!(hasL(s,3)&&inField(s,k))),a=[...fl.map(k=>ex_(mk(k))),...far.map(k=>{const c=cityFor(s,k);return{...mk(k),t:`เป็น${WORK[k][0]}ที่${c.n}`,h:`ตรงกับที่เรียนมา ต้องย้ายไปอยู่ที่นั่น เดือนละราว ${money(rd(wage(k)/1200)*100)}`,go:'mv'+c.i}})].sort((x,y)=>jlev(y.job)-jlev(x.job));
 rest.sort((x,y)=>sp_(y)-sp_(x));{const q=rest.filter(sp_),m=(no.length&&q.length<4?7:9)-a.length,sp=q.slice(0,Math.max(1,m-1));a.push(...[...sp,...rest.filter(k=>!sp_(k)).slice(0,m-sp.length)].map(k=>ex_(mk(k))))}if(!nmd(s))no.filter(k=>!NEEDG[k]).sort((x,y)=>(sp_(y)?1:0)-(sp_(x)?1:0)).slice(0,Math.min(far.length?1:3,10-a.length)).forEach(k=>a.push({t:'เป็น'+WORK[k][0],h:'',no:jobNo(s,k)}));
 if(nmd(s))a.push({t:'เข้าเมืองไปหางานอย่างอื่น',h:'ออกจากชีวิตเร่ร่อน กลับมาทีหลังได้',r:'คุณวางกระเป๋าลงในห้องเช่า แล้วเปิดประกาศรับสมัครงาน',e:{sk:2,fr:-4},go:'city'});
 a.push(s.job?{t:'อยู่งานเดิมต่อ',r:'คุณปิดหน้าประกาศงาน แล้วกลับไปทำงานเดิมด้วยใจที่นิ่งขึ้น',e:{ha:2}}:{t:'ยังไม่เลือกตอนนี้',h:'ใช้เงินเก็บไปก่อน ปีหน้าค่อยดูใหม่',r:'คุณพับประกาศทุกใบเก็บไว้ในลิ้นชัก แล้วออกไปเดินเล่น',e:{ha:2},go:'wait'});return a}
const goWork={city:s=>{nomLeave(1);s.job='';s.nx='work'},wait:s=>{s.wait=s.age+1}};
DEC.work.ch=s=>jobPick(s,2);DEC.work.t='{wt}';DEC.work.x='{wx}';DEC.work.pre=s=>{s.sl.wt=s.exp?'หางานใหม่':'งานแรก';s.sl.wx=nmd(s)?`รอบ${NM[s.nom].tent}มีงานที่คุณทำได้อยู่เท่านี้`:`งานที่เปิดรับ${s.at?'ใน'+s.at:'แถวนี้'} ตามสิ่งที่คุณเรียนและฝึกมา`};
DEC.jobx.ch=s=>jobPick(s,1);DEC.jobx.c=s=>s.job&&!s.f.head&&s.mode!='lab'&&!nmd(s);
D('jobs',[18,70],'หางานใหม่','งานที่เปิดรับตอนนี้ ตามสิ่งที่คุณเรียนและฝึกมา เลือกได้เลย',s=>jobPick(s,2),{c:()=>0,again:1});
DOS.find(d=>d.id=='jobx').open=s=>s.job?'jobs':'work';
/* ตกงาน: งานหายไปจริง แล้วได้เลือกงานใหม่เอง */
const lose=s=>{s.exj=s.job;s.job='';s.wait=s.age;s.rz=Math.max(0,(s.rz||0)-.05);delete s.f.head};
DEC.laid.c=s=>s.job&&!/farm|fish|herd|dive|sold|poli|fire|lead|thief|spy|athl|gov/.test(s.job)&&!nmd(s);
DEC.laid.ch=[{t:'หางานใหม่ทันที',h:'ดูงานที่ทำได้ แล้วเลือกเอง',r:'คุณแก้ประวัติส่วนตัวตอนตีสอง และพบว่าตัวเองทำอะไรมาเยอะกว่าที่คิด',e:{ha:-3,sk:2},do:s=>{lose(s);s.nx='work'}},
 {t:'พักหนึ่งปีก่อน',h:'ไม่มีรายได้ระหว่างนี้',r:'คุณจำไม่ได้ว่าครั้งสุดท้ายที่นอนกลางวันคือเมื่อไร',e:{he:7,ha:4},do:s=>{lose(s);s.wait=s.age+1}},
 {t:'เรียนเพิ่ม เปลี่ยนสายไปเลย',r:'คุณวางซองนั้นไว้ใต้ใบสมัครเรียน',e:{sk:3,ha:1},do:s=>{lose(s);s.f.high=1;s.nx='fac';s.rej=[]}},
 {t:'รวมตัวกับเพื่อนเปิดร้านเอง',cost:60000,p:.5,r:'ปีแรกแทบไม่มีกำไร ปีที่สามเริ่มมีคนมาขอทำงานด้วย',e:{ha:9,fr:6},do:s=>{lose(s);s.job='shop';s.rz=(s.rz||0)+.25},r2:'กิจการอยู่ได้ปีเดียว แต่ไม่มีใครโทษกัน',e2:{fr:5,sk:6,ha:-4},do2:s=>{lose(s);s.wait=s.age+1}}];
/* ย้ายที่อยู่แล้วงานเดิมไม่มีที่ใหม่ */
function jobFix(){if(S.cm&&S.cm.j==S.job&&S.cm.c==S.c||S.era||S.sv||!S.job||S.f.ret)return;const w=placeNo(S,S.job);if(!w)return;const n=WORK[S.job][0];lose(S);say(nmd(S)?`คุณเป็น${n} แต่ใน${NM[S.nom].tent}ไม่มีงานแบบนั้นให้ทำ ต้องเลือกงานที่เข้ากับที่นี่`:`${S.at||'ที่นี่'}ไม่มีงาน${n} คุณต้องหางานใหม่ที่นี่ทำ`,{key:1})}
K('code','edu','ฝึกเขียนโปรแกรม',[12,70],1500,18,[[3,'โปรแกรมแรกของคุณพูดคำว่าสวัสดีได้ คุณสวัสดีตอบ',{sk:4,ha:2},{do:s=>{s.sx.code=(s.sx.code||0)+1}}],[2,'คุณหาจุดผิดอยู่สามชั่วโมง มันคือจุดเดียวจริง ๆ',{sk:3,ha:-1},{do:s=>{s.sx.code=(s.sx.code||0)+1}}]],{c:s=>!s.era&&!s.st&&!inField(s,'dev'),no:s=>nmd(s)?'ที่พักไม่มีไฟและสัญญาณพอ':'' ,max:3});

/* ---------- เงินของคนเร่ร่อน ---------- */
INV.nh=['ฝากเลี้ยงสัตว์กับญาติ','เฉลี่ยปีละ 5% ปีที่แล้งหรือหนาวจัดจะลดแรง',.05,.17];INV.nb=['ร่วมหุ้นเรือกับญาติ','เฉลี่ยปีละ 5% ปีที่มรสุมแรงจะลดหนัก',.05,.17];
const invKeys=()=>nmd(S)?['cash','gold',NM[S.nom].sea?'nb':'nh']:Object.keys(INV).filter(k=>!/^n[hb]$/.test(k));
const invN=k=>nmd(S)?({cash:['เงินสดในหีบ','หยิบใช้ได้ทันที แทบไม่งอก'],gold:['เครื่องเงินและทองติดตัว','เฉลี่ยปีละ 3% พกไปได้ทุกที่ที่ย้าย']})[k]||INV[k]:INV[k];
function invFix(){if(!invKeys().includes(S.inv||'cash')){const o=INV[S.inv][0];S.inv='cash';if(S.exp)say(nmd(S)?`คุณถอนเงินจาก${o}มาเก็บเป็นเงินสด เพราะที่นี่ไม่มีทั้งธนาคารและที่ซื้อขายหุ้น`:`คุณย้ายเงินจาก${o}มาฝากธนาคารในเมือง`)}}
{const ch=DEC.invest0.ch;DEC.invest0.ch=s=>nmd(s)?invKeys().map(k=>({t:invN(k)[0],h:invN(k)[1],r:k=='cash'?'คุณเก็บมันไว้ก้นหีบ ใต้ผ้าห่มผืนที่หนาที่สุด':k=='gold'?'มันเย็นและหนัก คุณใส่ติดตัวไว้แม้ตอนนอน':'ลุงรับไปเลี้ยงรวมกับของเขา แล้วจำได้ว่าตัวไหนเป็นของคุณ',e:{sk:3},do:s=>{s.inv=k}})):ch.filter((c,i)=>i<6);DEC.invest0.x='คุณมีเงินเหลือเป็นครั้งแรก จะเก็บมันไว้ที่ไหน (เปลี่ยนได้ทีหลังที่หน้าลงทุน)'}
/* ร้าน ของสะสม และของนิยมที่เข้ากับชีวิตย้ายถิ่น */
const NSH={land:[['nmilk','ทำชีสและเนื้อแห้งขาย',20000,.4,'แดดกับลมทำงานให้ครึ่งหนึ่ง'],['ntrade','ค้าขายเร่ตามเส้นทางย้าย',35000,.32,'ของจากเมืองแลกของจากทุ่ง'],['nweave','งานทอและเครื่องหนัง',26000,.33,'ลายที่ไม่มีใครวาดแบบไว้'],['nguestx','ที่พักให้นักเดินทาง',90000,.24,'แขกมาจากเมืองที่คุณออกเสียงชื่อไม่ถูก']],sea:[['ndry','ปลาตากแห้งขาย',15000,.42,'กลิ่นนำทางกลับบ้านได้'],['nfix','ซ่อมและต่อเรือ',60000,.27,'คุณฟังเสียงไม้แล้วรู้ว่าตรงไหนรั่ว'],['ntour','พานักท่องเที่ยวดำน้ำ',80000,.25,'เขากลั้นหายใจได้สิบวินาที คุณปรบมือให้']]};
const NCO=[['nsad','อานม้าและเครื่องหนังเก่า',14000,'craft','มีรอยของคนขี่มาแล้วสามรุ่น'],['njew','เครื่องเงินโบราณ',22000,'craft','คุณย่าบอกว่าอย่าขาย แล้วก็หัวเราะ'],['nrug','พรมและผ้าทอมือเก่า',18000,'craft','ลายเล่าเรื่องที่ไม่มีใครจำได้ครบ']];
const NLO={mongol:'ม้าแข่ง:herd:70000|ฝูงแพะแคชเมียร์:herd:60000',tuareg:'อูฐเพิ่มอีกฝูง:herd:80000|เกลือแท่งจากบิลมา:craft:12000',maasai:'วัวเพิ่มอีกฝูง:herd:70000|เครื่องประดับลูกปัด:craft:8000',qashqai:'พรมกับเบห์ทอมือ:craft:40000|แกะเพิ่มอีกฝูง:herd:55000',changpa:'แพะปัชมีนาเพิ่มอีกฝูง:herd:65000|จามรี:herd:70000',nenets:'กวางเรนเดียร์เพิ่มอีกฝูง:herd:75000|เลื่อนและหนังกวาง:craft:15000',bajau:'เรือประมงลำที่สอง:boat:70000|แปลงสาหร่ายทะเล:field:30000'};
const nomItems=()=>{const o={},N=NM[S.nom];NSH[N.sea?'sea':'land'].forEach(([id,n,p,y,d])=>o[id]={id,cat:'shop',n,p,y,d,k:'shop'});if(S.job=='vet'||S.exj=='vet')o.nvet={id:'nvet',cat:'shop',n:'หมอสัตว์เคลื่อนที่ของคุณเอง',p:60000,y:.36,d:'กระเป๋ายาหนึ่งใบกับม้าหนึ่งตัว (ตรงกับสายอาชีพของคุณ)',k:'shop',own:1};NCO.forEach(([id,n,p,k,d],i)=>{if(!N.sea||i==1)o[id]={id,cat:'coll',n,p,d,k}});NLO[S.nom].split('|').forEach((x,i)=>{const[n,k,p]=x.split(':');o['nl'+i]={id:'nl'+i,cat:'loc',n,p:+p,k,d:'สิ่งที่ทุกครอบครัวที่นี่อยากมีเพิ่ม'}});return o};
{const h=DOS.find(d=>d.id=='house');h.no=s=>nmd(s)?'ต้องย้ายเข้าเมืองก่อน':''}
SKILL.code=['เขียนโปรแกรม'];
