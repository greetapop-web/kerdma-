/* ใช้ชีวิตต่อเป็นรุ่นลูก: พ่อแม่คือคนที่เพิ่งเล่นจบ ชื่อ อาชีพ หน้าตา อายุ พี่น้อง และเงินตรงกัน */
const slotOf=g=>g=='f'?'mom':'dad';
/* จำอาชีพตามอายุ และจำว่าใครเป็นพ่อหรือแม่อีกคนของลูก */
function heirNote(){if(S.era||S.sv)return;const h=S.jh=S.jh||[],j=S.job||'',l=h[h.length-1];if(l?l[1]!=j:j)h.push([S.age,j]);if(S.mate)for(const k of S.kids)if(!k.pa)k.pa={n:S.mate.n,g:S.mate.g,a:S.mate.a-k.a,j:S.mate.j};else if(k.pa.n==S.mate.n)k.pa.j=S.mate.j||k.pa.j}
const jobAt=(h,a)=>{let j=null;for(const[x,y]of h)if(x<=a)j=y;return j};
function heirGo(i){const s=S,k=s.kids[i||0];if(!k)return;const n=s.kids.length,me=slotOf(s.g),pa=k.pa||s.mate&&{n:s.mate.n,g:s.mate.g,a:s.mate.a-k.a,j:s.mate.j},net=s.m,h=s.jh||[],base=s.age-k.a,last=mainJob(s);
 born({mode:s.mode=='lab'?'th':s.mode,c:s.c,nom:nmd(s)?s.nom:'',g:k.g,n:k.n,by:s.by+s.age-k.a,gen:s.gen+1,from:s.n,w:net>PR(2e6)?4:net>PR(5e5)?3:net>PR(1.2e5)?2:1});
 S.fk=k.n+s.seed;S.tone=s.tone;S.city=S.city0=s.at?+(s.home&&lvlAt(s)>1):s.city;if(!nmd(S)){S.pl2=S.pl0=C[S.c].pl[S.city];place(S)}
 const ot=me=='mom'?'dad':'mom';S.ph={k:me,b:base,h,last,main:last,die:k.a,ret:s.retA||64};S[me]={n:s.n,j:phJob({h,last},base),fk:'me'+s.seed,h:s.hair};S[me+'A']=base;
 if(pa&&pa.g!=s.g){S[ot]={n:pa.n,j:pa.j||HOMEJ,fk:pa.n+s.seed};S[ot+'A']=Math.max(16,pa.a)}else{S[ot]=null;S[ot+'A']=base;S.np=ot}
 if(k.step)S.ph.step=1;S.ph.safe=s.mate&&pa&&s.mate.n==pa.n?1:0;
 S.will=Math.max(0,net*.8/n);S.sibs=[];S.sby=[];s.kids.forEach((q,x)=>{if(x==(i||0))return;const b={n:q.n,g:q.g,d:q.a-k.a,jj:q.j,fk:q.n+s.seed};(b.d>=0?S.sibs:S.sby).push(b)});S.sibs.sort((a,b)=>b.d-a.d);S.sib=S.sibs.length;
 S.bt=`คุณเป็นลูกของ${s.n}${S[ot]?`กับ${S[ot].n}`:''} ตอนนั้น${s.n}อายุ ${base} ปี ${S.sib?`คุณมีพี่ ${S.sib} คน`:'คุณเป็นลูกคนแรก'}`;front='';render()}
const lvlAt=s=>{const c=ctOf(s);return c?c.z:s.city?3:1};
/* ทุกปีของรุ่นลูก: พ่อแม่เปลี่ยนงานตามชีวิตจริงที่เล่นไว้ น้องเกิดตามปีจริง และพ่อแม่จากไปตามอายุจริง */
function heirYear(){const p=S.ph,a=S.age;if(!p)return 0;let big=0;for(const b of S.sby||[])if(a+b.d==0){S.sibs.push(b);S.sib++;say(`${b.n} เกิดแล้ว คุณมี${b.g=='f'?'น้องสาว':'น้องชาย'}หนึ่งคน และตั้งใจจะสอนทุกอย่างที่รู้`,{key:1});big=1}
 S.sby=(S.sby||[]).filter(b=>a+b.d<0);const q=S[p.k];if(q&&p.h.length){const j=phJob(p,p.b+a);if(j&&j!=q.j&&j!=HOMEJ){q.j=j;say(`${p.k=='mom'?'แม่':'พ่อ'}เปลี่ยนมาทำงานใหม่ เป็น${jn(j)}`)}}
 if(q&&a>=p.die){const n=p.k=='mom'?'แม่':'พ่อ',v=S.will||0;S[p.k]=null;S.ha=cl(S.ha-(a<25?13:9));S.will=0;S.willp=1;say(`${q.n} ${n}ของคุณ จากไปในวัย ${S[p.k+'A']} ปี คุณรู้เรื่องราวของ${n}ดีกว่าที่ใครคิด`,{key:1});
  if(v<price(3000))say(`${n}ไม่ได้ทิ้งเงินไว้ มีแต่สมุดบันทึกหนึ่งเล่ม`);else if(a<18){S.m+=v;S.keepm=(S.keepm||0)+v;say(`${n}ทิ้งเงินไว้ให้คุณ ${money(rd(v))} ญาติผู้ใหญ่ฝากธนาคารไว้ในชื่อคุณ`,{key:1})}else{const c=1+S.sibs.filter(b=>!b.x).length;S.inh={t:v*c,n:c,me:v,ho:!nmd(S)}}big=1}
 return big}
/* พ่อหรือแม่ที่เราเล่นมาแล้วยังไม่จากไปก่อนเวลา และอีกคนอยู่ด้วยจนถึงตอนนั้น */
const heirSafe=k=>S.ph&&(k==S.ph.k||S.ph.safe)&&S.age<S.ph.die;
/* ชีวิตรุ่นลูกที่เริ่มไว้ก่อนแก้ไข: เอาชื่อและอาชีพจากบันทึกชีวิตที่จบแล้ว */
function heirOld(){if(S.era||S.sv||S.hfx||S.ph||!(S.gen>1)||!S.from)return;S.hfx=1;const al=((typeof U!='undefined'&&U.album)||[]).find(x=>x[0]==S.from),k=slotOf(gOf(S.from)),q=S[k];if(!q)return;q.n=S.from;const j=al&&Object.keys(WORK).find(w=>WORK[w][0]==al[4]);if(j)q.j=j}
const heirList=()=>S.kids.length<2?heirGo(0):show('heir',`${head('อยากเป็นลูกคนไหน')}<div class="rows">${S.kids.map((k,i)=>`<button data-hr="${i}"><span><b>${esc(k.n)}</b><small>${k.step?esc(stepT(k)):'ลูก'+(k.g=='f'?'สาว':'ชาย')} ${k.a} ปี ${esc(kidTxt(k)||'')}</small></span></button>`).join('')}</div>`);
/* อาชีพหลักของชีวิต: งานที่ทำนานที่สุด ถ้าไม่มีบันทึกใช้งานล่าสุด */
function mainJob(s){const h=s.jh||[],t={};h.forEach(([a,j],i)=>{if(WORK[j])t[j]=(t[j]||0)+((h[i+1]||[s.age+1])[0]-a)});const k=Object.keys(t).sort((a,b)=>t[b]-t[a])[0];return k||(WORK[s.job]?s.job:WORK[s.exj]?s.exj:'')}
/* อาชีพตอนอายุ a ของพ่อหรือแม่ที่เล่นมาแล้ว: ถ้าบันทึกเริ่มช้ากว่านั้น ใช้งานแรกที่จดไว้ */
const phJob=(p,a)=>{const h=p.h||[],j=jobAt(h,a);if(j)return j;const f=h.find(x=>x[1]);return j===null?(f?f[1]:p.last||HOMEJ):HOMEJ};
function parJob(k){const q=S[k],p=S.ph;if(p&&p.k==k){if(!p.main){const h=p.h||[];p.main=mainJob({jh:h,age:p.b+p.die,job:p.last})}const j=phJob(p,p.b+S.age);if(j!=q.j)q.j=j;if(p.main&&p.main!=j)return`${jn(j)} ต่อมาเป็น${jn(p.main)}`}return jobTxt(q.j,S[k+'A'])}
/* ชีวิตรุ่นลูกที่เริ่มก่อนเกมจดอาชีพไว้: ให้พิมพ์แก้เอง */
const pjEdit=k=>show('pj',`${head('แก้อาชีพของ'+esc(S.from))}<label for="pjn">อาชีพที่ทำจริงในชีวิตที่แล้ว</label><input id="pjn" maxlength="30" value="${esc(jn(S[k]&&S[k].j))}"><button class="btn pri" data-pjs="${k}" style="margin-top:12px">บันทึก</button>`);
const pjSave=k=>{const v=$('pjn').value.trim();if(v&&S[k])S[k].j=Object.keys(WORK).find(w=>WORK[w][0]==v)||v;save();kin()};
