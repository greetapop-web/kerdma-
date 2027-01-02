/* ครอบครัว: อาชีพของแต่ละคน พี่น้อง เงินที่นำมารวม และการมีลูก/รับเลี้ยงเด็ก */
const FAMJ=[['farm','fish','shop','drive','build','factory'],['farm','shop','food','craft','factory','drive','build','care'],['office','teach','shop','craft','factory','food'],['office','teach','nurse','eng','dev'],['doc','eng','dev','ทำธุรกิจของครอบครัว']];
const jn=j=>WORK[j]?WORK[j][0]:j||'',jobOk=k=>!WORK[k]||(k!='farm'||!S.city)&&(!WORK[k][3]||WORK[k][3](S))&&!placeNo(S,k);
const famJob=w=>{if(nmd(S)&&R()<.7)return nJob(S);const a=FAMJ[w??1].filter(jobOk);return a.length?pick(a):nmd(S)?nJob(S):'shop'};
/* งานตามความรู้ของคนนั้น */
const skJob=sk=>{if(nmd(S)&&R()<.7)return nJob(S);const a=Object.keys(WORK).filter(k=>WORK[k][2]<=sk&&!(k in NEEDG)&&!SPJ.test(k)&&jobOk(k)).sort((x,y)=>WORK[y][2]-WORK[x][2]);return pick(R()<.65?a.slice(0,5):a)};
const HOMEJ='ดูแลบ้าน',OLDJ=63;
/* เติมข้อมูลที่ยังไม่มี ใช้กับเซฟเก่าได้ด้วย */
function famFix(){
 if(S.nom&&!S.era)for(const k of['mom','dad'])if(S[k]&&!S[k].j)S[k]={...S[k],j:NM[S.nom].sea?'dive':'herd'};
 if(!S.mom&&!S.dad&&S.sibs&&!S.kids.length&&!S.mate&&!S.pal)return;
 if(S.era){const J=ER().jobs;if(S.mom&&!S.mom.j)S.mom={...S.mom,j:'ทำงานในบ้านและตลาด'};if(S.dad&&!S.dad.j)S.dad={...S.dad,j:pick(J)};if((S.f.mate||S.mate)&&!S.pj)S.pj=pick(J)}
 else{if(S.mom&&!S.mom.j)S.mom={...S.mom,j:R()<.14?HOMEJ:famJob(S.w)};if(S.dad&&!S.dad.j)S.dad={...S.dad,j:R()<.04?HOMEJ:famJob(S.w)};
  if(S.mate&&!S.mate.j)S.mate.j=skJob(Math.max(12,Math.min(90,S.sk-22+R()*36)))}
 if(!S.sibs){S.sibs=[];for(let i=0;i<S.sib;i++){const g=i?(R()<.5?'f':'m'):S.seed%2?'m':'f';S.sibs.push({n:'',g,d:2+i*3})}}
 for(const b of S.sibs){if(!b.n){const no=S.sibs.map(x=>x.n);for(let i=0;i<9&&(!b.n||no.includes(b.n));i++)b.n=newName(b.g)}if(!b.j&&S.age+b.d>=19)b.j=b.jj?b.jj:S.era?pick(ER().jobs):famJob(Math.max(0,Math.min(4,(S.w??1)+pick([-1,0,0,1]))))}
 heirOld();for(const[k,g]of[['mom','f'],['dad','m']])if(S[k]&&!S[k].n)S[k].n=newName(g);
 if(S.pal&&S.age>=21&&(!S.palj||S.palj[0]!=S.pal))S.palj=[S.pal,S.era?pick(ER().jobs):skJob(15+R()*65)];
 if(S.kids.length)S.f.kid=1;for(const k of S.kids){if(k.u==null)k.u=R()<Math.min(.85,.15+(S.w??1)*.1+S.sk/300)?1:0;if(!k.j&&k.a>workAt(k))kidJob(k)}}
const workAt=k=>k.u?22:18,kidJob=k=>{k.j=skJob(k.u?56+R()*30+(k.dc&&eduT(k.dc)>eduT(S.c)?14:0):12+R()*36);k.h=R()<.15?0:.05+R()*.08};
/* เงินที่คนในบ้านนำมารวมต่อปี */
const mateIn=()=>S.mate.a>=OLDJ?wage(S.mate.j)*.35*.35:wage(S.mate.j)*.22,kidIn=k=>k.j&&k.h&&k.a<OLDJ?wage(k.j)*k.h*(k.gk?.6:1):0;
const jobTxt=(j,a)=>!j?'':a>=OLDJ&&j!=HOMEJ?`เกษียณแล้ว เคยเป็น${WORK[j]?jn(j):`คน${jn(j)}`.replace('คนคน','คน')}`:jn(j);
const kidTxt=k=>k.j?jobTxt(k.j,k.a):k.a<3?'อยู่บ้าน':k.a<6?'เรียนอนุบาล':k.a<12?'เรียนประถม':k.a<18?'เรียนมัธยม':'เรียนมหาวิทยาลัย';
/* ปีที่ลูกเริ่มทำงาน และพี่น้องที่จากไป */
function famYear(L){let big=0;famFix();
 for(const k of S.kids)if(!k.j&&k.a>=workAt(k)){kidJob(k);const v=kidIn(k);say(pick([`${k.n} ได้งานแรกเป็น${jn(k.j)} คืนนั้นโทรมาเล่าให้ฟังตั้งแต่ต้นจนจบ`,`${k.n} เริ่มทำงานเป็น${jn(k.j)} คุณแกล้งทำเป็นไม่ตื่นเต้น แต่รีดเสื้อให้สองรอบ`]),{key:1,d:v?`ช่วยค่าใช้จ่ายในบ้านเดือนละ ${short(v/12)}`:'ตอนนี้ยังพอแค่เลี้ยงตัวเอง'});S.ha=cl(S.ha+5);big=1}
 for(const b of S.sibs)if(!b.x&&S.age+b.d>45&&R()<die(S.age+b.d,L)){b.x=1;say(`${b.n} ${b.g=='f'?'พี่สาว':'พี่ชาย'}ของคุณจากไป ตอนนี้ไม่มีใครจำบ้านหลังแรกได้เหมือนคุณแล้ว`,{key:1});S.ha=cl(S.ha-8);big=1}
 return big}
/* ---------- มีลูกและรับเลี้ยงเด็ก ---------- */
const mumAge=s=>s.g=='f'?s.age:s.mate?s.mate.a:0;
const noBaby=s=>!s.mate?'ต้องมีคู่ก่อน หรือรับเลี้ยงเด็ก':!s.f.wed?'คุยเรื่องอยู่ด้วยกันก่อน':s.kids.length>=6?'ที่บ้านเต็มแล้ว':kid(s,0,0)?'ลูกคนเล็กยังไม่ถึงขวบ':s.mate.g==s.g?'ลองรับเลี้ยงเด็กแทนได้':mumAge(s)>46?'เลยวัยแล้ว รับเลี้ยงเด็กได้':'';
const noAdopt=s=>s.kids.length>=6?'ที่บ้านเต็มแล้ว':!s.exp?'ต้องมีรายได้ของตัวเองก่อน':'';
const two=s=>{s.sl.g0=pick1('fm');s.sl.k0=newName(s.sl.g0);s.sl.g1=pick1('fm');for(let i=0;i<9&&(!s.sl.k1||s.sl.k1==s.sl.k0);i++)s.sl.k1=newName(s.sl.g1)};
const inn1=(s,a,i=0)=>s.kids.push({n:s.sl['k'+i],g:s.sl['g'+i],a,ad:1});
Object.assign(DEC.baby,{pre:two,ch:s=>{const m=mumAge(s),h=s.kids.length,pr=m<31?.86:m<36?.74:m<40?.55:m<43?.34:.14,a=[
 {t:'พร้อมแล้ว',h:'รายจ่ายเพิ่มทุกปี',p:pr,r:h?'{k0} เกิดตอนเช้ามืด พี่ ๆ แย่งกันบอกว่าใครจะได้อุ้มก่อน':'{k0} เกิดตอนเช้ามืด คุณลืมทุกอย่างที่เคยกังวล',e:{ha:12,he:-2},do:s=>born1(s),r2:'คุณสองคนรอแล้วรออีก ปีนี้ยังไม่มีข่าวดี',e2:{ha:-5}}];
 if(m>=33)a.push({t:'ปรึกษาหมอเรื่องมีลูกยาก',h:'ค่าใช้จ่ายสูง',cost:180000,p:Math.min(.75,pr+.22),r:'หลังจากนั่งรอหน้าห้องหมออยู่หลายเดือน {k0} ก็มาถึง ตัวเล็กกว่าที่คิด เสียงดังกว่าที่คิด',e:{ha:13,he:-3},do:s=>born1(s),r2:'หมอพูดช้าลงกว่าทุกครั้ง คุณสองคนเดินกลับบ้านโดยไม่เรียกรถ',e2:{ha:-8,fr:2}});
 a.push({t:'รับเด็กมาเลี้ยง',cost:15000,r:'{k0} ถือถุงใบเดียวมาถึงบ้าน คืนแรกหลับไปทั้งที่ยังจับมือคุณอยู่',e:{ha:12,fr:4},do:s=>inn1(s,3+Math.floor(R()*4))},{t:'รออีกหน่อย',r:'คุณสองคนตกลงว่าจะคุยกันใหม่ภายหลัง',e:{ha:1},do:s=>{s.kidw=s.age+3}},
 h?{t:'มีเท่านี้ก็พอดีแล้ว',r:'คุณนับรองเท้าหน้าบ้าน แล้วรู้สึกว่าครบ',e:{ha:5,fr:1},f:'nokid'}:{t:'เราสองคนก็พอแล้ว',r:'คุณสองคนไม่ได้พูดถึงเรื่องนี้อีก และไม่ได้เสียใจ',e:{ha:5,fr:1},f:'nokid'});return a}});
D('adopt',[24,62],'เก้าอี้ที่ยังว่างอยู่','เจ้าหน้าที่บ้านเด็กพาคุณเดินดูห้องเล่น แล้วถามว่าคุณพร้อมจะเป็นบ้านให้ใคร',s=>[
 {t:'เด็กทารก',h:'รอนาน และอาจไม่ผ่าน',cost:20000,p:s.f.wed?.6:.42,r:'เอกสารผ่านในวันที่ฝนตก {k0} หลับมาตลอดทางถึงบ้าน',e:{ha:13,he:-2},do:s=>inn1(s,0),r2:'มีครอบครัวอื่นได้ไปก่อน คุณเก็บผ้าห่มผืนเล็กไว้ในตู้',e2:{ha:-5}},
 {t:'เด็กเล็ก',h:'วัย 3 ถึง 6 ขวบ',cost:15000,p:.85,r:'{k0} เดินสำรวจทุกห้อง แล้วถามว่า “นอนที่นี่ได้กี่คืน” คุณตอบว่าทุกคืน',e:{ha:12,fr:4},do:s=>inn1(s,3+Math.floor(R()*4)),r2:'เจ้าหน้าที่ขอให้คุณยื่นเรื่องใหม่ปีหน้า',e2:{ha:-4}},
 {t:'เด็กโตที่รอมานาน',h:'วัย 9 ถึง 13 ปี',cost:9000,r:'{k0} ไม่เรียกคุณว่าอะไรเลยอยู่ครึ่งปี จนวันหนึ่งก็เรียก',e:{ha:9,fr:8},do:s=>inn1(s,9+Math.floor(R()*5))},
 s.kids.length<5&&{t:'พี่น้องสองคนที่ไม่อยากแยกกัน',h:'รายจ่ายเพิ่มสองเท่า',cost:26000,r:'{k0} กับ {k1} ขอนอนเตียงเดียวกันในคืนแรก คุณปูเพิ่มอีกเตียงไว้เผื่อวันหน้า',e:{ha:12,fr:9,he:-3},do:s=>{inn1(s,6+Math.floor(R()*3));inn1(s,3+Math.floor(R()*3),1)}},
 {t:'ขอกลับไปคิดก่อน',r:'คุณโบกมือลาเด็ก ๆ ที่หน้าต่าง มีคนหนึ่งโบกตอบจนรถลับตา',e:{fr:2}}].filter(Boolean),{c:s=>!s.era&&s.exp&&!s.kids.length&&s.age>32&&!s.f.nokid&&!s.f.adq,again:1,w:1.2,pre:s=>{s.f.adq=1;two(s)}});
