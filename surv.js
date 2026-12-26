/* เครื่องยนต์โหมดเอาตัวรอด  ใช้ S เดียวกับเกมหลัก แต่มี S.sv เป็นสถานการณ์ */
const VN={he:'สุขภาพ',fd:'อิ่มท้อง',wa:'น้ำในตัว',ha:'กำลังใจ'},VC={he:'#6fd49a',fd:'#ffd08a',wa:'#6fc4e0',ha:'#ff9fae'};
const SVK=Object.keys(SV),svD=()=>SV[S.sv.k],svHas=i=>S.sv.it.includes(i);
const svMe=()=>who('me',S.age,S.g,['#e07a5a','#d8a24a','#7a9ad0','#5fae8a'][S.seed%4],{me:1,h:S.hair,md:S.he<30||S.ha<30?0:S.ha>66?2:1});
const svCo=c=>c.dog?{pet:'หมา'}:who(c.n,Math.floor(c.a),c.g,['#6fa86a','#5a7ab0','#c0a050','#a07ac8'][c.n.length%4],{md:c.hp<35?0:1});
const svDay=(d=S.sv.day)=>d<365?`วันที่ ${d}`:`ปีที่ ${Math.floor(d/365)+1} วันที่ ${d%365+1}`;
const svSay=(t,o={})=>S.log.unshift({a:S.age,dy:S.sv.day,t,...o});
const svLine=(l,n)=>`<div class="ln${l.key?' key':''}${n?' new':''}"><time>${l.dy<365?'วัน '+l.dy:`ปี ${Math.floor(l.dy/365)+1}`}</time><div>${l.ch?`<small>${esc(l.ch)}</small>`:''}<p>${esc(l.t)}</p>${l.d?`<small class="fx${l.d.includes('+')?'':' neg'}">${esc(l.d)}</small>`:''}</div></div>`;
/* ---------- เริ่มสถานการณ์ใหม่ ---------- */
let svWant='';
function svStart(k){
 const h=U.sh=U.sh||{};k=k||SVK.map(x=>[x,(h[x]||0)+R()*.9]).sort((a,b)=>a[1]-b[1])[0][0];
 const c=draw();born({c,mode:'surv'});const a=R()<.45?6+Math.floor(R()*7):R()<.4?13+Math.floor(R()*6):19+Math.floor(R()*34);
 S.age=a;S.by=2026-a;S.he=86;S.ha=62;S.fd=68;S.wa=68;S.en=80;S.dl={};S.log=[];S.w8=[62];
 const kid_=a<13,nm=g=>{const n=newName(g);return n},co=[],g2=pick(['f','m']),A=(r,g,age,o)=>co.push({r,n:nm(g),g,a:age,hp:80,...o});
 const q=R();if(kid_){if(q<.26)A('แม่','f',a+24+Math.floor(R()*10));else if(q<.5)A('พ่อ','m',a+25+Math.floor(R()*10));else if(q<.66)A(g2=='f'?'พี่สาว':'พี่ชาย',g2,a+3+Math.floor(R()*5));else if(q<.8)A('ครู',g2,28+Math.floor(R()*20));else if(q<.93)A('คนแปลกหน้าใจดี',g2,30+Math.floor(R()*30));if(R()<.25||!co.length)co.push({r:'หมา',n:pick(DOGN),dog:1,g:'m',a:3,hp:80})}
 else{if(q<.25)A('เพื่อนสนิท',g2,a+Math.floor(R()*3));else if(q<.4)A(g2=='f'?'น้องสาว':'น้องชาย',g2,Math.max(5,a-4-Math.floor(R()*5)));else if(q<.55)A('เด็กที่พลัดกับครอบครัว',g2,6+Math.floor(R()*5));else if(q<.68)A('คนแปลกหน้า',g2,20+Math.floor(R()*45));if(R()<.22)co.push({r:'หมา',n:pick(DOGN),dog:1,g:'m',a:3,hp:80})}
 const D=SV[k],it=Object.keys(SVI).sort(()=>R()-.5).slice(0,co.length>1?1:2);
 S.sv={k,day:1,co,it,food:3,water:3,mat:1,sh:0,fire:0,sig:0,esc:0,kn:0,plan:'',px:{},yc:{},used:[],n:0,why:pick(D.why),co0:co.length};S.view='svbirth';
 S.sv.age0=a;S.en=svMax();front='';render()}
const DOGN=['ข้าวตัง','ถั่วแดง','จุก','หมอก','โมจิ','บาหลี','กะทิ','เกาลัด'];
/* ---------- ค่าต่าง ๆ ---------- */
const svMax=()=>Math.max(30,rd(34+S.he*.38+S.ha*.2+(S.age<13?-8:S.age>60?-10:0))),svCo1=()=>S.sv.co.find(c=>!c.dog),svDog=()=>S.sv.co.find(c=>c.dog);
const svSub=t=>String(t).replace(/\{co\}/g,()=>(svCo1()||{n:'เพื่อน'}).n).replace(/\{dog\}/g,()=>(svDog()||{n:'หมา'}).n);
const svAdd=(k,v)=>{S[k]=cl(S[k]+v)},svLoot=()=>{const a=Object.keys(SVI).filter(i=>!svHas(i));if(!a.length)return'';const i=pick(a);S.sv.it.push(i);return i};
/* ใช้ผลหนึ่งชุด คืนข้อความสรุป */
function svFx(e={}){const V=S.sv,o={},T=[],b={he:S.he,fd:S.fd,wa:S.wa,ha:S.ha};
 for(const k in VN)if(e[k])svAdd(k,e[k]);for(const k in VN){const d=rd(S[k])-rd(b[k]);if(d){o[k]=d;S.dl[k]=(S.dl[k]||0)+d;T.push(`${VN[k]} ${d>0?'+':'−'}${Math.abs(d)}`)}}
 for(const[k,f,n]of[['F','food','เสบียง'],['W','water','น้ำ'],['M','mat','วัสดุ']])if(e[k]){const m=V[f];V[f]=Math.max(0,m+e[k]);const d=V[f]-m;if(d)T.push(`${n} ${d>0?'+':'−'}${Math.abs(d)}`)}
 for(const[k,f,n]of[['K','kn','รู้จักพื้นที่'],['G','sig','สัญญาณ'],['X','esc',svD().es]])if(e[k]){const m=V[f];V[f]=cl(m+e[k]);if(rd(V[f]-m))T.push(`${n} ${e[k]>0?'+':'−'}${Math.abs(rd(V[f]-m))}%`)}
 if(e.H){const m=V.sh;V.sh=Math.max(0,Math.min(5,m+e.H));if(V.sh!=m)T.push('ที่พัก'+(V.sh>m?'ดีขึ้น +':'แย่ลง'))}
 if(e.fire)V.fire=Math.max(V.fire,e.fire);if(e.it){const i=e.it===1?svLoot():svHas(e.it)?'':(V.it.push(e.it),e.it);if(i)T.push(`ได้ ${i} +1`)}
 const c=svCo1();if(e.ch&&c)c.hp=cl(c.hp+e.ch);if(e.cu&&c)c.hp=Math.max(c.hp,75);
 if(e.add&&V.co.length<4){const g=pick(['f','m']);V.co.push({r:'คนที่คุณช่วยไว้',n:newName(g),g,a:18+Math.floor(R()*40),hp:55})}
 if(e.dog&&!svDog())V.co.push({r:'หมา',n:pick(DOGN),dog:1,g:'m',a:4,hp:80});return T.join(' · ')}
const svChance=(id,p,i)=>Math.max(.05,Math.min(.97,p+Math.min(.2,(S.sv.px[id]||0)*.035)+(i&&svHas(i)?.22:0)+(svCo1()&&svCo1().hp>30?.05:0)-(S.age<9?.09:S.age<13?.04:0)-(S.he<30?.12:0)));
/* ---------- สิ่งที่ทำได้ ---------- */
const SVA=[['get','หาของ'],['mk','สร้าง'],['exp','สำรวจ'],['car','ดูแลกัน']];
const SVX={f1:['get',18,.68],f2:['get',29,.38],wa:['get',19,.64],wo:['get',18,.84],sh:['mk',26,.76],fi:['mk',12,.5],si:['mk',20,.78],es:['mk',30,.7],ex:['exp',26,.68],go:['exp',30,0],re:['car',-24,1],ta:['car',8,1],fu:['car',10,1],hl:['car',14,.6]};
const SVT={re:'นอนพักให้เต็มที่',ta:'คุยกับ {co}',fu:'ทำอะไรสนุก ๆ',hl:'ดูแลแผลและร่างกาย'},svName=id=>svSub(SVT[id]||(svD().a[id]||'').split('|')[0]);
const svHint=id=>({f1:'ได้เสบียงนิดหน่อย',f2:'ได้เยอะ แต่พลาดง่าย',wa:'ได้น้ำ',wo:'ได้วัสดุ',sh:'ใช้วัสดุ 3 ที่พักดีขึ้น',fi:'ใช้วัสดุ 1 อุ่นขึ้น',si:'คนมาช่วยง่ายขึ้น',es:`ใช้วัสดุ 2 ${svD().es}คืบหน้า`,ex:'รู้จักพื้นที่ อาจเจอของ',go:`โอกาสรอด${svWord(svGoP())}`,re:'ได้แรงคืน',ta:'กำลังใจเพิ่ม',fu:'กำลังใจเพิ่ม',hl:'สุขภาพเพิ่ม'})[id];
const svWord=p=>p<.2?'น้อยมาก':p<.45?'ค่อนข้างน้อย':p<=.6?'ครึ่งต่อครึ่ง':p<.8?'ค่อนข้างมาก':'สูงมาก';
const svGoP=()=>{const V=S.sv;return Math.max(.08,Math.min(.92,.02+V.esc*.0046+V.kn*.0022+(S.he-50)*.003+(V.food>3?.05:0)+(V.water>3?.06:0)+(svHas('แผนที่')?.08:0)))};
function svWhy(id){const V=S.sv,w=SVX[id][1];if(!SVT[id]&&!svD().a[id])return'ที่นี่ทำไม่ได้';if(id=='sh'&&V.sh>=5)return'ดีที่สุดแล้ว';if(id=='sh'&&V.mat<3||id=='es'&&V.mat<2||id=='fi'&&V.mat<1)return'วัสดุไม่พอ';if(id=='fi'&&V.fire>=3)return'ไฟยังติดดี';if(id=='es'&&V.esc>=100)return'พร้อมแล้ว';if(id=='si'&&V.sig>=100)return'ชัดเจนที่สุดแล้ว';if(id=='go'&&V.esc<50)return'ต้องเตรียมให้ถึง 50% ก่อน';if(id=='re'&&(V.yc.re||S.en>=svMax()))return V.yc.re?'พักไปแล้ว':'ยังไม่เหนื่อย';if((id=='ta'||id=='hl')&&(V.yc[id]||0)>=2)return'พอแล้วสำหรับช่วงนี้';if(id=='ta'&&!V.co.length)return'ไม่มีใครให้คุยด้วย';if(w>0&&S.en-w<-25)return'เหนื่อยเกินไป';return''}
const svActs=c=>Object.keys(SVX).filter(k=>SVX[k][0]==c&&(SVT[k]||svD().a[k])&&(k!='ta'||S.sv.co.length));
const TOOL={f1:'หม้อ',f2:'เบ็ด',wa:'ผ้าใบ',wo:'มีด',sh:'เชือก',fi:'ไฟแช็ก',si:'กระจก',es:'เชือก',ex:'ไฟฉาย',hl:'ยา'};
function svAct(id,sure){
 const V=S.sv,x=SVX[id];if(!x||svWhy(id)||S.view!='live')return;if(id=='go'&&!sure){pk='go';return}pk=null;S.dl={};
 S.en=Math.min(svMax(),S.en-x[1]);V.yc[id]=(V.yc[id]||0)+1;let t='',e={};
 if(id=='go'){const p=svGoP(),D=svD();msg='';if(R()<p){dlg.close();return svEnd('esc')}e={he:-20-R()*14,ha:-14,X:-30,F:-2,W:-2};t=pick(['คุณไปได้ครึ่งทาง แล้วต้องหันกลับ ทางกลับยาวกว่าทางไปเสมอ','อากาศเปลี่ยนกะทันหัน คุณกลับมาถึงที่เดิมด้วยสองมือสองเข่า'])}
 else if(id=='re'){e={he:2,ha:1};t=pick(['คุณหลับลึกจนไม่ฝัน','คุณนอนฟังเสียงรอบตัว แล้วแรงก็ค่อย ๆ กลับมา'])}
 else if(id=='ta'){const c=svCo1(),d=svDog();e={ha:V.yc.ta>1?3:7};t=c?svSub(pick(['{co} เล่าเรื่องตอนเด็ก ๆ ที่ไม่เคยเล่าให้ใครฟัง','คุณกับ {co} ทำรายการของที่จะกินเมื่อกลับไป ข้อแรกตรงกัน','คุณถาม {co} ว่ากลัวไหม เขาตอบว่ากลัว แล้วคุณก็กลัวน้อยลง'])):svSub(pick(['คุณเล่าแผนทั้งหมดให้ {dog} ฟัง มันเห็นด้วยทุกข้อ','{dog} เอาหัวมาวางบนตักคุณ ไม่ต้องพูดอะไรกันเลย']));if(c)c.hp=cl(c.hp+4)}
 else if(id=='fu'){e={ha:Math.max(1,8-3*(V.yc.fu-1))};t=pick(['คุณเต้นคนเดียวโดยไม่มีเพลง ท่าดีกว่าตอนมีเพลง','คุณแกะสลักไม้เป็นรูปหน้าใครสักคน มันเหมือนมันฝรั่งมากกว่า','คุณตั้งชื่อให้ก้อนหินห้าก้อน แล้วให้พวกมันแข่งกัน','คุณร้องเพลงโปรดเสียงดังที่สุด ไม่มีเพื่อนบ้านมาบ่น'])}
 else if(id=='hl'){const m=svHas('ยา');e={he:m?9:3};t=m?'คุณล้างแผลและใช้ยาทีละนิด ให้มันอยู่ได้นาน ๆ':'คุณล้างแผลด้วยน้ำสะอาด ยืดตัวช้า ๆ แล้วพันผ้าใหม่'}
 else{const A=svD().a[id].split('|'),ok=R()<svChance(id,x[2],TOOL[id]);t=ok?pick([A[1],A[2]]):A[3];V.px[id]=(V.px[id]||0)+1;const r=(a,b)=>a+Math.floor(R()*(b-a+1));
  if(id=='sh')V.mat-=ok?3:1;if(id=='es')V.mat-=ok?2:1;if(id=='fi')V.mat-=1;
  if(ok)e=({f1:()=>({F:r(1,2)}),f2:()=>({F:r(3,5),ha:2}),wa:()=>({W:r(2,3)}),wo:()=>({M:r(2,4)}),sh:()=>({H:1,ha:4}),fi:()=>({fire:4,ha:5}),si:()=>({G:12,ha:2}),es:()=>({X:r(6,9),ha:3}),ex:()=>({K:r(9,14),...(R()<.34?{it:1}:R()<.4?{F:1,M:1}:{})})})[id]();
  else e=id=='f2'||id=='ex'?{he:-r(3,8),ha:-1}:{ha:-2}}
 let d=svFx(e);if(x[1]>0&&S.en<0){const h=Math.min(8,2-S.en*.2);svAdd('he',-h);d+=(d?' · ':'')+`ฝืนเกินแรง สุขภาพ −${rd(h)}`}
 svSay(t,{ch:svName(id),d});msg=`<p>${esc(t)}</p>${d?`<small>${esc(d)}</small>`:''}`;if(S.he<=0)return svDown();beep(523,659)}
/* ---------- เวลาเดิน ---------- */
const SVP=[['save','ประหยัดของกิน','กินครึ่งเดียว กำลังใจลดนิดหน่อย'],['work','ขยันหาของ','ได้ของเพิ่มทุกช่วง แต่เหนื่อย'],['look','เฝ้ามองหาคนช่วย','โอกาสมีคนมาเจอเพิ่มขึ้น'],['heal','พักฟื้น','สุขภาพดีขึ้นทุกช่วง'],['care','ดูแลใจกัน','กำลังใจดีขึ้นทุกช่วง']];
const svStep=()=>{const d=S.sv.day;return Math.min(svD().step,d<14?1:d<60?3:d<200?10:d<720?45:180)};
function svTick(){
 const V=S.sv,D=svD(),n=svStep(),p=V.plan;S.dl={};const o={he:S.he,fd:S.fd,wa:S.wa,ha:S.ha},y0=Math.floor(V.day/365);V.day+=n;V.n++;S.age=V.age0+Math.floor(V.day/365);V.co.forEach(c=>c.a+=n/365);S.en=svMax()+Math.min(0,S.en);V.yc={};
 /* กินและดื่ม */
 const m=(1+V.co.reduce((a,c)=>a+(c.dog?.3:.55),0))*(p=='save'?.55:1);V.acf=(V.acf||0)+m;V.acw=(V.acw||0)+m;const eat=Math.floor(V.acf),dr=Math.floor(V.acw);V.acf-=eat;V.acw-=dr;
 const f=Math.min(V.food,eat),w=Math.min(V.water,dr);V.food-=f;V.water-=w;svAdd('fd',eat&&f<eat?-17:p=='save'?-3:5);svAdd('wa',dr&&w<dr?-22:p=='save'?-2:6);
 /* เพื่อนช่วยหา และอยู่มานานจนเก่ง */
 const help=V.co.filter(c=>!c.dog&&c.a>=11&&c.hp>35).length;if(R()<.42*help+(p=='work'?.55:0)+Math.min(.45,V.day/900))V.food++;if(R()<.4*help+(p=='work'?.5:0)+Math.min(.45,V.day/900))V.water++;if(p=='work'){V.mat+=R()<.7?1:0;svAdd('he',-2)}
 /* ร่างกาย */
 const cold=D.cold*(1-V.sh*.17)*(V.fire>0?.4:1);let h=-cold*(.5+R()*.8);if(S.fd<=5)h-=9;else if(S.fd<25)h-=3;if(S.wa<=5)h-=13;else if(S.wa<25)h-=4;if(S.fd>45&&S.wa>45)h+=1.8;if(p=='heal')h+=4;if(S.age>66)h-=(S.age-66)*.28;if(V.n>4&&R()<.09){const k=7+R()*15;h-=k;svAdd('ha',-3);svSay(pick(['คุณลื่นล้ม แขนกระแทกอย่างแรง ใช้ข้างเดียวไปหลายวัน','คุณมีไข้ทั้งคืน ฝันกับความจริงปนกัน','ของที่กินเมื่อวานไม่ยอมอยู่ในท้อง','คุณถูกบาดเป็นแผลลึก ต้องกดไว้นานกว่าเลือดจะหยุด']),{d:'สุขภาพ −'+rd(k)})}svAdd('he',h);
 svAdd('ha',-2.6+(V.co.length?1:0)+(V.sh>2?.8:0)+(V.fire>0?.8:0)+(p=='care'?4:p=='save'?-1:0)+(svHas('สมุด')?.6:0)+(S.ha>70?-1:S.ha<25?1:0));V.fire=Math.max(0,V.fire-1);V.sig=Math.max(0,V.sig-3);
 for(const c of V.co){c.hp=cl(c.hp+(f<eat||w<dr?-8:2.5)-cold*.25*(c.a<10||c.a>60?1.3:1)+(p=='care'?3:0));if(c.dog&&c.a>13)c.hp-=20}
 const gone=V.co.find(c=>c.hp<=0);if(gone){V.co=V.co.filter(c=>c!=gone);V.lost=(V.lost||0)+1;svAdd('ha',-22);svSay(gone.dog?`${gone.n} หลับไปข้าง ๆ คุณ แล้วไม่ตื่นขึ้นมาอีก`:`${gone.n} จากไปอย่างสงบตอนใกล้เช้า คุณนั่งอยู่ตรงนั้นจนพระอาทิตย์ขึ้นสูง`,{key:1})}
 for(const k in o){const d=rd(S[k])-rd(o[k]);if(d)S.dl[k]=d}S.w8.push(rd(S.ha));
 if(S.he<=0)return svDown();
 if(S.age>74&&R()<(S.age-72)*.02)return svEnd('old');
 /* มีคนมาเจอ */
 const pr=(.001+V.sig*.0004+(svHas('วิทยุ')?.005:0)+Math.min(.02,V.n*.0004))*D.resc*(p=='look'?1.7:1);if(V.n>3&&R()<pr)return svEnd('res');
 const y1=Math.floor(V.day/365);if(y1>y0)svSay(pick(SVY.filter((t,i)=>i||S.age<19)),{key:1});
 if(R()<(V.n<3?.85:.52))return svOpen();
 const c=svCo1(),L=[...D.d,...SVD,...(c?SVC:[])].map(svSub).filter(t=>!V.used.includes(t));if(L.length){const t=pick(L);V.used.push(t);if(V.used.length>26)V.used.splice(0,8);svSay(t)}}
/* เหตุการณ์ */
const svEv=()=>S.sv.ev&&(S.sv.ev[0]=='g'?SVG:svD().ev)[S.sv.ev[1]];
function svOpen(){const V=S.sv,a=[];svD().ev.forEach((e,i)=>a.push(['s',i,3]));SVG.forEach((e,i)=>{if(!e[3]||e[3]({food:V.food,water:V.water,co:V.co,day:V.day,k:V.k}))a.push(['g',i,1.3])});V.evs=V.evs||{};U.hist=U.hist||{};
 const w=a.map(([t,i,q])=>q/(1+(V.evs[t+i]||0)*7+(U.hist['V'+V.k+t+i]||0)*.35));let q=R()*w.reduce((x,y)=>x+y,0);const z=a.find((e,i)=>(q-=w[i])<0)||a[0];V.ev=[z[0],z[1]];V.evs[z[0]+z[1]]=(V.evs[z[0]+z[1]]||0)+1;const hk='V'+V.k+z[0]+z[1];U.hist[hk]=(U.hist[hk]||0)+1;S.dec='sv'}
const svP=c=>c[1]>=1?1:Math.max(.05,Math.min(.95,(c[1]+(c[6]&&svHas(c[6])?.25:0))*(c[3]&&c[3].end?Math.min(.7,.26+S.sv.n*.008):1)));
function svChoose(i){const e=svEv(),c=e&&e[2][i];if(!c)return;S.dl={};const ok=R()<svP(c),t=svSub(ok?c[2]:c[4]),x=(ok?c[3]:c[5])||{},ch=`${svSub(e[0])} · ${svSub(c[0])}`,d=svFx(x);S.sv.ev=null;S.dec='';adv=null;svSay(t,{key:1,ch,d});hold=2600+t.length*28;beep(...(ok?[523,659]:[392,330]));if(x.end)return svEnd(x.end,1);if(S.he<=0)svDown()}
/* หมดแรง: ถ้ายังมีคนอยู่ด้วย จะช่วยไว้ได้หนึ่งครั้ง */
function svDown(){const V=S.sv,c=V.co.find(c=>c.hp>25);if(c&&!V.saved){V.saved=1;S.he=24;S.fd=Math.max(S.fd,22);S.wa=Math.max(S.wa,26);V.day+=2;svSay(c.dog?`คุณล้มลง ${c.n} นอนทับอกคุณให้อุ่นทั้งคืน และเห่าจนคุณลืมตา`:`คุณล้มลง พอรู้สึกตัวอีกที ${c.n} กำลังป้อนน้ำให้ทีละหยด เขาไม่ได้นอนมาสองคืนแล้ว`,{key:1});msg='<p>คุณเกือบไม่รอด แต่มีคนไม่ยอมปล่อยมือ</p>';return}svEnd('die')}
const SVE={res:'มีคนมาช่วยได้ทัน',esc:'หาทางออกได้ด้วยตัวเอง',die:'ไปได้ไกลที่สุดเท่านี้',old:'อยู่ที่นั่นจนแก่'};
function svEnd(k){const V=S.sv,D=svD();if(dlg.open)dlg.close();V.end=k;V.ev=null;S.dec='';V.txt=k=='res'?pick(D.res):k=='esc'?D.esc:k=='old'?'คุณเลิกนับวันมานานแล้ว ที่นี่กลายเป็นบ้าน และคุณรู้จักทุกเสียงของมัน':pick(['คุณหลับตาลงเบา ๆ เสียงรอบตัวค่อย ๆ ไกลออกไป เหมือนมีคนหรี่ไฟให้','คุณนอนมองฟ้า มันกว้างและใจดีกว่าที่เคยเห็น แล้วคุณก็หลับไป']);
 const h=U.sb=U.sb||{},b=h[V.k]=h[V.k]||{n:0,w:0,d:0};b.n++;if(k!='die')b.w++;b.d=Math.max(b.d,V.day);(U.sh=U.sh||{})[V.k]=(U.sh[V.k]||0)+1;
 svSay(V.txt,{key:1});U.album.unshift([S.n,S.age,`${D.n} ${V.day} วัน ${k=='die'?'ไม่รอด':'รอด'}`,S.by,'']);U.album.length=Math.min(12,U.album.length);S.view='svend';front='';k=='die'?beep(440,392,330):beep(523,659,784)}
/* กลับไปใช้ชีวิตปกติต่อ */
function svLife(){const V=S.sv,o=S,a=S.age,D=svD(),mum=V.co.find(c=>c.r=='แม่'),dad=V.co.find(c=>c.r=='พ่อ');born({c:o.c,mode:'world',g:o.g,n:o.n,by:o.by,w:2});
 Object.assign(S,{seed:o.seed,tone:o.tone,hair:o.hair,age:a,view:'live',he:Math.max(45,o.he),ha:Math.max(50,o.ha),sk:cl(18+Math.min(a,24)*1.7+V.day*.02),fr:46+V.co.length*6});S.momA+=a;S.dadA+=a;S.en=enMax();S.log=[];
 if(mum)S.momA=Math.floor(mum.a);if(dad)S.dadA=Math.floor(dad.a);if(a>=19){S.f.high=1;S.wait=18}if(a>10)S.pal=newName(pick(['f','m']));if(a>=60)S.wait=a;S.last=a;if(a>=60)S.f.ret=1,S.exp=20;
 say(`คุณกลับถึงบ้านหลังจาก${D.n} ${V.day} วัน คืนแรกคุณนอนบนพื้น เพราะเตียงนุ่มเกินไป`,{key:1,ch:SVE[V.end]});plant([4,`คุณกลับไปที่นั่นอีกครั้ง คราวนี้มีตั๋วขากลับ`,{ha:9,sk:3}],D.n);if(a>=22&&a<60){if(R()<.55)S.f.uni=1;open1(DEC.work)}acc=0;hold=900;U.pause=false;front='';render()}
/* ---------- หน้าจอ ---------- */
function svRender(){
 const V=S.sv,D=svD();$('me').innerHTML=pt(svMe(),50);paint($('me'));$('age').innerHTML=`${V.day<365?V.day:Math.floor(V.day/365)+1}<small>${V.day<365?'วัน':'ปีที่อยู่'}</small>`;$('meta').innerHTML=`<b>${esc(S.n)}</b> ${SEX(S.g)}<br>อายุ ${S.age} ปี`;
 $('st').innerHTML=Object.keys(VN).map(k=>{const d=S.dl[k];return`<div><span>${VN[k]}</span><strong>${rd(S[k])}${d?`<em class="${d>0?'up':'dn'}">${d>0?'+':'−'}${Math.abs(d)}</em>`:''}</strong><i><b style="width:${S[k]}%;background:${VC[k]}"></b></i></div>`}).join('');
 $('tc').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sp==String(U.pause?0:U.spd)));
 $('cap').innerHTML=`${esc(D.n)} จาก${esc(C[S.c].name)}<br>${V.co.length?'อยู่กับ '+esc(V.co.map(c=>c.n).join(' ')):'อยู่คนเดียว'}`;
 const q=(t,v,c)=>`<span><small>${t}</small><b${c?` class="${c}"`:''}>${v}</b></span>`;$('fin').hidden=false;$('fin').innerHTML=q('เสบียง',V.food+' มื้อ',V.food<2?'dn':'')+q('น้ำดื่ม',V.water+' ขวด',V.water<2?'dn':'')+q('วัสดุ',V.mat+' ชิ้น');
 const P=SVP.find(x=>x[0]==V.plan);$('act').hidden=false;$('act').innerHTML=`<button data-p="plan"><span>แผนของช่วงนี้</span><b>${P?P[1]:'แตะเพื่อเลือก'}</b></button><button data-p="do"><span>แรงเหลือ ${Math.max(0,rd(S.en))} จาก ${svMax()}</span><b>ลงมือทำ</b></button>`;
 const L=$('log');L.innerHTML=S.log.slice(0,60).map((l,i)=>svLine(l,!i)).join('');L.scrollTop=0;svCard();save()}
function svCard(){const el=$('card'),e=svEv(),on=!!S.dec&&!!e;el.hidden=$('veil').hidden=!on;if(!on){cardId='';return}if(S.fold)return mini(svSub(e[0]));
 const V=S.sv,t=e[0]+e[1],w=/\{co\}/.test(t)&&svCo1()?svCo(svCo1()):/\{dog\}/.test(t)&&svDog()?svCo(svDog()):svMe(),id='sv'+V.n+V.ev;el.style.animation=cardId==id?'none':'';
 el.innerHTML=`<div class="lab"><span>${esc(svD().n)}</span><span>${svDay()}</span></div><div class="hd">${pt(w,54)}<h2 tabindex="-1">${esc(svSub(e[0]))}</h2></div><p>${esc(svSub(e[1]))}</p><div id="chs">${e[2].map((c,i)=>{const p=svP(c),h=[p<1?'โอกาส'+svWord(p):'',c[6]&&svHas(c[6])?`มี${c[6]}ช่วย`:''].filter(Boolean).join(' · ');return`<button class="ch" data-c="${i}"><span>${i+1}</span><span>${esc(svSub(c[0]))}${h?`<small>${h}</small>`:''}</span></button>`}).join('')}</div><div class="hp"><button data-h="fold">พับไว้ก่อน</button><button data-h="auto">ให้เกมเลือกเองตั้งแต่นี้</button></div>`;
 const Z=document.documentElement.style,b=FZ[U.fz][1],ov=()=>el.scrollHeight>el.clientHeight+2;paint(el);el.className='';Z.setProperty('--fs',b+'px');if(ov()){el.className='k0 k1';for(let i=b-1;i>=16&&ov();i--)Z.setProperty('--fs',i+'px')}
 if(cardId!=id){cardId=id;el.scrollTop=0;if(!dlg.open)el.querySelector('h2').focus({preventScroll:true})}}
let svTab='do',svC='get';
function svSheet(t){if(t){svTab=t;pk=null}const V=S.sv,cd=(at,n,a,b,on)=>`<button ${at}${on==null?'':` aria-pressed="${!!on}"`}${b&&b[0]=='!'?` aria-disabled="true" data-why="${esc(whyT(b.slice(1)))}"`:''}><b>${esc(n)}</b><small>${esc(a)}</small>${b?`<small>${esc(b.replace('!',''))}</small>`:''}</button>`;let h=`<nav>${[['plan','แผน'],['do','ลงมือทำ'],['kit','ของและคน']].map(x=>`<button data-sv="t${x[0]}" aria-pressed="${svTab==x[0]}">${x[1]}</button>`).join('')}</nav>`;
 if(svTab=='plan')h+=`<p class="who">เลือกหนึ่งอย่าง มีผลไปเรื่อย ๆ จนกว่าจะเปลี่ยน</p><div class="gr">${SVP.map(p=>cd(`data-sv="p${p[0]}"`,p[1],p[2],'',V.plan==p[0])).join('')}</div>`;
 if(svTab=='do'){const mx=svMax(),en=rd(S.en);h+=`<div class="en"><span>${en>0?`แรงเหลือ ${en} จาก ${mx}`:'หมดแรงแล้ว ถ้าทำต่อจะเสียสุขภาพ'}</span><i><b style="width:${Math.max(0,Math.min(100,en/mx*100))}%"></b></i></div>`;
  if(pk=='go')h+=`<div class="res"><p><b>${esc(svName('go'))}</b></p><p>โอกาสรอด${svWord(svGoP())} ถ้าพลาดจะเจ็บหนักและเสียของ</p></div><div class="gap g2"><button class="btn pri" data-sv="ygo">ไปเลย</button><button class="btn" data-sv="n">เตรียมอีกหน่อย</button></div>`;
  else h+=`<div class="cats">${SVA.map(c=>`<button data-sv="c${c[0]}" aria-pressed="${svC==c[0]}">${c[1]}</button>`).join('')}</div>${msg?`<div class="res" role="status">${msg}</div>`:''}<div class="gr">${svActs(svC).map(id=>{const w=svWhy(id),x=SVX[id],n=V.yc[id],i=TOOL[id];return cd(`data-sv="a${id}"`,svName(id),x[1]>0?'แรง '+x[1]:'ได้แรงคืน',w?'!'+w:svHint(id)+(i&&svHas(i)?` · มี${i}ช่วย`:''))}).join('')}</div><p class="who">เสบียง ${V.food} · น้ำ ${V.water} · วัสดุ ${V.mat}</p>`}
 if(svTab=='kit'){const bar=(n,v)=>`<div><span>${n}</span><span>${v}</span></div>`;h+=`<div class="rows fr" style="margin-top:8px">${bar('ที่พัก',['ยังไม่มี','พอหลบลม','พออยู่ได้','ดี','ดีมาก','เหมือนบ้าน'][V.sh])}${svD().a.fi?bar('กองไฟ',V.fire>0?'ติดอยู่':'ดับแล้ว'):''}${bar('สัญญาณขอความช่วยเหลือ',rd(V.sig)+'%')}${bar(esc(svD().es),rd(V.esc)+'%')}${bar('รู้จักพื้นที่',rd(V.kn)+'%')}</div><h3>คนที่อยู่ด้วยกัน</h3>${V.co.length?`<div class="rows kn${V.co.length>2?' many':''}">${V.co.map(c=>`<div>${pt(svCo(c),44)}<span style="flex:1"><b>${esc(c.n)}</b><small>${esc(c.r)} · ${c.hp>65?'แข็งแรงดี':c.hp>35?'เริ่มอ่อนแรง':'อาการไม่ดี'}</small></span></div>`).join('')}</div>`:'<p class="who">ตอนนี้มีแค่คุณคนเดียว</p>'}<h3>ของที่มี</h3>${V.it.length>4||V.co.length>2?`<p class="who" style="color:var(--ink)">${V.it.join(' · ')||'ยังไม่มี'}</p>`:`<div class="rows fr">${V.it.map(i=>`<div><span>${i}</span><span class="soft" style="white-space:normal;text-align:end">${SVI[i]}</span></div>`).join('')||'<div><span class="soft">ยังไม่มี</span></div>'}</div>`}`}
 show('sv',head(`${svDay()}`)+h);paint($('db'))}
function svClick(v){const a=v[0],r=v.slice(1);if(a=='t'){msg='';return svSheet(r)}if(a=='p'){S.sv.plan=S.sv.plan==r?'':r;beep(587)}if(a=='c'){svC=r;msg='';pk=null}if(a=='n')pk=null;if(a=='a'||a=='y'){svAct(r,a=='y');if(S.view!='live'){if(dlg.open)dlg.close();return render()}}if(a=='s'){dlg.close();return svStart(r)}svSheet();save()}
const svPick=()=>show('svp',`${head('อยากติดอยู่ที่ไหน')}<div class="gr">${SVK.map(k=>{const b=(U.sb||{})[k];return`<button data-sv="s${k}"><b>${SV[k].n}</b><small>${b?`รอด ${b.w} จาก ${b.n} ครั้ง นานสุด ${b.d} วัน`:'ยังไม่เคยลอง'}</small></button>`}).join('')}</div>`);
const svMenu=()=>show('menu',`${head('เมนู')}<div class="rows">${row('auto','ให้เกมเลือกเอง',U.auto?'เปิด':'ปิด')+row('kin','ของและคนที่อยู่ด้วยกัน')+row('book','บันทึกทั้งหมด')+row('home','พักไว้ แล้วกลับหน้าแรก')}${row('fz','ขนาดตัวหนังสือ',FZ[U.fz][0])}${row('snd','เสียง',U.snd?'เปิด':'ปิด')}</div>`);
function svAuto(q=4){const V=S.sv,w=(c,id)=>c&&!svWhy(id)&&S.en-SVX[id][1]>=0&&(q>1||!z)&&(z=1,svAct(id));let z=0;if(!V.plan||R()<.1)V.plan=S.he<40?'heal':S.ha<35?'care':V.food+V.water<3?'work':'look';for(let i=0;i<q&&S.view=='live';i++){w(V.water<3,'wa');w(V.food<3,R()<.7?'f1':'f2');w(V.mat<4,'wo');w(S.he<50,'hl');w(V.sh<3,'sh');if(svD().a.fi)w(V.fire<1,'fi');w(V.sig<50,'si');w(R()<.5,'es');w(R()<.3,'ex')}msg='';if(S.view=='live'&&svGoP()>.72&&S.he>55&&!svWhy('go'))svAct('go',1);pk=null;msg=''}
const svCam=()=>({k:S.sv.k,f:S.view=='live'?.05+Math.min(1,acc)*.88:S.sv.end=='die'?.9:.3,seed:S.seed,sh:S.sv.sh,fire:S.sv.fire,sig:S.sv.sig,esc:S.sv.esc,people:S.sv.end=='die'?[]:[svMe(),...S.sv.co.filter(c=>!c.dog).map(svCo)],dog:!!svDog()&&S.sv.end!='die'});
function svFront(F){const V=S.sv,D=svD(),cv='<canvas id="cv3" style="flex:1 1 130px;min-height:120px;width:100%;image-rendering:pixelated;border-radius:10px" aria-hidden="true"></canvas>';
 if(S.view=='svbirth')F.innerHTML=`${cv}<div class="txt" style="margin-top:10px"><p class="soft sm">โหมดเอาตัวรอด · จาก${esc(C[S.c].name)}</p><h2 tabindex="-1">${D.n}</h2><p>${esc(V.why)}</p><p>${V.co.length?`คุณอยู่กับ ${V.co.map(c=>`<b>${esc(c.n)}</b> (${esc(c.r)})`).join(' และ ')}`:'คุณอยู่คนเดียว'} ในกระเป๋ามี${V.it.map(esc).join('กับ')}</p><div class="hd">${pt(svMe(),62)}<div style="flex:1"><label for="nm" class="sm soft">${S.age<13?'เด็ก'+SEX(S.g):SEX(S.g)} อายุ ${S.age} ปี ชื่อ (เปลี่ยนได้)</label><input id="nm" maxlength="14" autocomplete="off" value="${esc(S.n)}"></div></div></div><div class="gap g2"><button class="btn pri" data-a="svgo">เริ่มเอาตัวรอด</button><button class="btn" data-a="surv">สุ่มใหม่</button></div><div class="links"><button data-a="svpick">เลือกสถานการณ์เอง</button><button data-a="home">กลับหน้าแรก</button></div>`;
 else F.innerHTML=`${cv}<div class="txt" style="margin-top:10px"><p class="soft sm">${D.n} · ${V.day} วัน</p><div class="hd">${pt(svMe(),62)}<h2 tabindex="-1">${esc(S.n)} ${V.end=='die'?'ไปได้ไกลที่สุดเท่านี้':V.end=='old'?'อยู่ที่นั่นจนแก่':'รอดแล้ว'}</h2></div><p>${esc(V.txt)}</p><p class="soft">${V.co.length?`อยู่ด้วยกันจนถึงวันสุดท้าย: ${esc(V.co.map(c=>c.n).join(' '))}`:V.co0?'คุณยังพูดถึงคนที่จากไปเสมอ':'คุณทำทั้งหมดนี้ด้วยตัวคนเดียว'}</p><p class="big">${V.day>=365?`${Math.floor(V.day/365)} ปีที่ไม่มีใครเชื่อ นอกจากคนที่อยู่ตรงนั้น`:V.end=='die'?`${V.day} วันที่ไม่ยอมแพ้เลยสักวัน`:V.lost?'กลับมาแล้ว แต่ไม่ครบทุกคน':`${V.day} วัน ที่จะเล่าได้ทั้งชีวิต`}</p></div>${wave().replace('ตั้งแต่ปีแรกถึงปีสุดท้าย','ตั้งแต่วันแรกถึงวันสุดท้าย')}<div class="gap"><button class="btn pri" data-a="surv">สถานการณ์ใหม่</button>${V.end=='res'||V.end=='esc'?`<button class="btn" data-a="svlife">กลับบ้าน แล้วใช้ชีวิตต่อเป็น ${esc(S.n)}</button>`:''}<div class="gap g2" style="margin:0"><button class="btn" data-a="book">อ่านบันทึก</button><button class="btn" data-a="home">กลับหน้าแรก</button></div></div>`}
