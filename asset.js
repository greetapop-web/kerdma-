/* การลงทุนของจริง: ร้าน ของสะสม และของที่คนแต่ละประเทศนิยมเก็บ  ตัวเลขทั้งหมดสมมติ
   แบบ: g โตเฉลี่ย s ผันผวน y รายได้ต่อปีเทียบมูลค่า ys รายได้แกว่ง die โอกาสพังต่อปี q ต้องดูแล */
const TY={
shop:{g:0,s:.05,ys:.7,die:.035,q:1,r:'เสี่ยงปานกลาง ต้องคอยดูแล'},
gold:{g:.035,s:.11,r:'ขึ้นลงตามราคาโลก ขายง่าย'},
land:{g:.045,s:.06,r:'โตช้าแต่มั่นคง ขายช้า'},
flat:{g:.03,s:.06,y:.045,ys:.2,r:'มีค่าเช่าเข้า ความเสี่ยงต่ำ'},
herd:{g:.01,s:.1,y:.1,ys:.6,die:.03,q:1,r:'มีรายได้ แต่อาจเจอโรคระบาด'},
field:{g:.015,s:.05,y:.08,ys:.7,die:.012,q:1,r:'รายได้ขึ้นกับฟ้าฝน'},
ride:{g:-.1,s:.03,y:.3,ys:.25,q:1,r:'รายได้ดี แต่ตัวรถเสื่อมทุกปี'},
boat:{g:-.05,s:.04,y:.2,ys:.6,die:.02,q:1,r:'รายได้ตามคลื่นลม'},
art:{g:.045,s:.16,fake:.14,boom:.025,r:'อาจพุ่งแรง หรืออาจเป็นของปลอม'},
craft:{g:.04,s:.09,fake:.07,boom:.015,r:'ค่อย ๆ มีค่าขึ้นตามอายุ'},
drink:{g:.05,s:.1,fake:.06,boom:.015,r:'ยิ่งเก็บนานยิ่งมีราคา'},
cash:{g:.03,s:.09,r:'กันเงินในประเทศเสื่อมค่า'}};
const SHOPS=[
['cart','รถเข็นขาย{snack}',22000,.42,'ลงทุนน้อย คืนทุนไว ยืนทั้งวัน'],
['online','ร้านค้าออนไลน์',38000,.3,'ห่อของทุกคืน ขายได้ทั่วประเทศ'],
['grocer','ร้านของชำหน้าบ้าน',150000,.17,'กำไรบาง แต่คนเข้าทุกวัน'],
['tutor','โรงเรียนสอนพิเศษ',110000,.2,'ใช้ความรู้ที่มี',s=>s.sk>=60],
['cafe','ร้านกาแฟเล็ก ๆ',220000,.19,'คนมานั่งเพราะกลิ่นและเก้าอี้ริมหน้าต่าง'],
['fix','ร้านซ่อมของ',130000,.19,'ของเก่าในย่านนี้มีเยอะกว่าของใหม่'],
['wash','ร้านซักผ้าหยอดเหรียญ',360000,.13,'แทบไม่ต้องเฝ้า กำไรสม่ำเสมอ'],
['food','ร้านอาหารของตัวเอง',420000,.21,'เหนื่อยที่สุด และภูมิใจที่สุด'],
['room','ห้องเช่าหนึ่งหลัง',900000,.047,'มีค่าเช่าเข้าทุกเดือน',0,'flat']];
const COLL=[
['watch','นาฬิกาเก่า',45000,'art','เดินช้าวันละสองนาที แต่คนตามหา'],
['card','การ์ดและของเล่นเก่า',9000,'art','ของที่เคยถูกแม่ขู่ว่าจะทิ้ง'],
['paint','ภาพวาดของศิลปินที่ยังไม่ดัง',30000,'art','ถ้าเขาดัง คุณจะเป็นคนแรก ๆ ที่เชื่อ'],
['coin','เหรียญและแสตมป์',6000,'craft','ชิ้นเล็กที่สุดมักแพงที่สุด'],
['vinyl','แผ่นเสียงและเครื่องดนตรีเก่า',14000,'craft','ยิ่งเล่นยิ่งเสียงดี'],
['book','หนังสือพิมพ์ครั้งแรก',18000,'craft','มีลายมือของเจ้าของเดิมอยู่หน้าแรก']];
/* ของที่คนประเทศนั้นมักเก็บหรือลงทุน  ชื่อ:แบบ:ราคาฐาน */
const LOC={in:'ทองรูปพรรณ:gold:40000|ที่ดินที่บ้านเกิด:land:260000',cn:'ห้องชุดในเมือง:flat:900000|เหล้าขาวบ่มเก่า:drink:25000',ng:'ที่ดินชานเมือง:land:160000|ฝูงแพะ:herd:45000',pk:'ทองรูปพรรณ:gold:40000|ควายนม:herd:60000',cd:'ฝูงแพะ:herd:40000|แปลงมันสำปะหลัง:field:60000',id:'ทองแท่งเล็ก:gold:35000|ผ้าบาติกเก่า:craft:15000',et:'ฝูงวัว:herd:70000|ไร่กาแฟ:field:120000',us:'การ์ดกีฬาเก่า:art:20000|รถคลาสสิก:craft:380000',bd:'บ่อปลา:field:80000|ทองรูปพรรณ:gold:35000',br:'ฝูงวัว:herd:120000|ที่ดินนอกเมือง:land:220000',eg:'ทองรูปพรรณ:gold:40000|ห้องชุด:flat:650000',tz:'ฝูงวัว:herd:70000|ที่ดินริมทาง:land:120000',mx:'เครื่องเงินทำมือ:craft:16000|ที่ดินบ้านเกิด:land:200000',ph:'ที่ดินต่างจังหวัด:land:180000|รถสามล้อรับจ้าง:ride:70000',ug:'มอเตอร์ไซค์รับจ้าง:ride:45000|ฝูงวัว:herd:70000',ke:'มอเตอร์ไซค์รับจ้าง:ride:45000|ที่ดินแปลงเล็ก:land:140000',vn:'ทองแท่ง:gold:45000|ที่ดินต่างจังหวัด:land:260000',za:'เหรียญทองครูเกอร์แรนด์:gold:60000|ฝูงวัว:herd:90000',ru:'ห้องชุดในเมือง:flat:700000|นาฬิกายุคเก่า:art:20000',iq:'สวนอินทผลัม:field:160000|ทองรูปพรรณ:gold:40000',ir:'พรมเปอร์เซียทอมือ:craft:70000|เหรียญทอง:gold:35000',tr:'เหรียญทอง:gold:35000|ห้องชุดในเมือง:flat:700000',mg:'แปลงวานิลลา:field:70000|วัวซีบู:herd:50000',uz:'ผ้าไหมอิคัต:craft:18000|ทองรูปพรรณ:gold:35000',gh:'ไร่โกโก้:field:110000|ผ้าเคนเต:craft:16000',mm:'หยก:art:40000|ทองรูปพรรณ:gold:35000',jp:'เครื่องปั้นดินเผาเก่า:art:50000|การ์ดสะสมหายาก:art:25000',de:'รถคลาสสิก:craft:380000|ห้องชุดให้เช่า:flat:900000',co:'ไร่กาแฟบนเขา:field:180000|มรกต:art:60000',uk:'วิสกี้บ่มในถัง:drink:90000|ห้องแถวให้เช่า:flat:950000',fr:'ไวน์ขวดเก่า:drink:40000|ภาพพิมพ์ศิลปะ:art:35000',ma:'พรมทอมือชาวเขา:craft:30000|สวนมะกอก:field:140000',th:'พระเครื่อง:art:20000|ทองรูปพรรณ:gold:45000|ที่ดินต่างจังหวัด:land:300000',sa:'อูฐพันธุ์ดี:herd:180000|ที่ดินในเมือง:land:500000',np:'ทองรูปพรรณ:gold:35000|ที่ดินในหุบเขา:land:260000',sn:'แกะพันธุ์ลาดูม:herd:60000|เรือประมง:boat:90000',pe:'ผ้าทอขนอัลปากา:craft:15000|ที่ดินชานเมือง:land:180000',ar:'เงินดอลลาร์เก็บไว้ที่บ้าน:cash:40000|ห้องชุด:flat:700000',my:'สวนปาล์ม:field:200000|ทองรูปพรรณ:gold:40000',kz:'ฝูงม้า:herd:150000|ห้องชุดในเมือง:flat:650000',it:'ไวน์บ่มเก่า:drink:35000|เฟอร์นิเจอร์โบราณ:craft:60000',ca:'การ์ดฮอกกี้เก่า:art:15000|กระท่อมริมทะเลสาบ:land:600000',kh:'ทองรูปพรรณ:gold:35000|ที่ดินริมทาง:land:160000',es:'สวนมะกอก:field:220000|ห้องพักริมทะเล:flat:800000',lk:'ไพลิน:art:50000|ไร่ชา:field:140000',au:'โอปอล:art:45000|บ้านให้เช่าชานเมือง:flat:950000',pl:'อำพัน:craft:15000|ห้องชุดในเมือง:flat:750000',kr:'ห้องชุดให้เช่า:flat:950000|ของสะสมศิลปิน:art:12000',la:'ผ้าไหมทอมือ:craft:14000|ทองรูปพรรณ:gold:35000',mz:'สวนมะม่วงหิมพานต์:field:60000|เรือประมง:boat:60000',mn:'ฝูงแพะแคชเมียร์:herd:80000|ม้าแข่ง:herd:120000',ne:'อูฐ:herd:90000|เครื่องเงินทัวเร็ก:craft:18000'};
const ITEM=()=>{if(nmd(S))return nomItems();const o={},J=myJobs();J.slice(0,2).forEach(j=>CAR[j].slice(0,J.length>1&&J[0]!=j?1:2).forEach(([n,p,y,d],i)=>{o['z'+j+i]={id:'z'+j+i,cat:'shop',n:sub(n),p,y,d:d+' (ตรงกับสายอาชีพของคุณ)',k:'shop',own:1}}));const few=J.length;for(const[id,n,p,y,d,c,k]of SHOPS)if((!c||c(S))&&!(few&&/grocer|tutor|fix|wash/.test(id))&&!(J.includes('food')&&id=='food'))o[id]={id,cat:'shop',n:sub(n),p,y,d,k:k||'shop'};for(const[id,n,p,k,d]of COLL)o[id]={id,cat:'coll',n,p,d,k};(LOC[S.c]||'').split('|').forEach((x,i)=>{const[n,k,p]=x.split(':');o['loc'+i+S.c]={id:'loc'+i+S.c,cat:'loc',n,p:+p,k,d:'คนที่นี่นิยมเก็บไว้ส่งต่อให้ลูกหลาน'}});return o};
const yOf=a=>a.y??TY[a.k].y??0,earn=a=>a.v*yOf(a)*(TY[a.k].q?.35+a.q*.95:1);

/* ---------- เงินกู้ ---------- */
const LN={mom:['พ่อแม่',0,6],bank:['ธนาคาร',.08,8],dark:['เงินกู้นอกระบบ',.6,3]};
const annu=(p,r,n)=>r?p*r/(1-(1+r)**-n):p/n;
const famCap=()=>[14000,60000,220000,800000,3200000][S.w??1]*PF()-(S.pgive||0);
const loanPay=()=>(S.loans||[]).reduce((a,l)=>a+l.pay,0);
const bankCap=()=>{if(!S.job||S.hl||S.bad&&S.age-S.bad<7)return 0;const inc=S.inc||wage(S.job),room=inc*.35-loanPay()-(S.mort?mpay():0);return Math.max(0,Math.min(inc*3,room/annu(1,.08,8)))};
const darkCap=()=>Math.max(price(60000),(S.inc||C[S.c].w*USD*12*.6)*1.2)-(S.loans||[]).filter(l=>l.k=='dark').reduce((a,l)=>a+l.left,0);
function borrow(k,need){ /* คืนข้อความเมื่อได้เงิน คืน '' เมื่อไม่ได้ */
 S.loans=S.loans||[];
 if(k=='mom'){S.yc.askp=1;S.askn=(S.askn||0)+1;const z=R(),g=.2+S.fr/260-S.askn*.06;
  if(z<g){S.pgive=(S.pgive||0)+need;S.m+=need;bump({fr:3});return pick(['แม่ยื่นซองให้โดยไม่ให้เปิดดูตรงนั้น “ไม่ต้องคืน เอาไปทำให้ดีก็พอ”','พ่อเงียบไปทั้งมื้อเย็น เช้ามาเงินอยู่ในบัญชีคุณแล้ว ไม่มีใครพูดถึงการคืน'])}
  if(z<g+.45){S.pgive=(S.pgive||0)+need*.5;S.m+=need;S.loans.push({k,left:need,pay:need/6});return'พ่อแม่ให้ยืมโดยไม่คิดดอกเบี้ย พ่อจดตัวเลขไว้หลังปฏิทิน แล้วบอกว่าคืนเมื่อไหว'}
  bump({ha:-3,fr:-2});return''}
 const[,r,n]=LN[k];S.m+=need;S.loans.push({k,left:need,pay:annu(need,r,n),r});
 return k=='bank'?'คุณเซ็นชื่อยี่สิบสองหน้า พนักงานยื่นปากกาให้เป็นของที่ระลึก':'ไม่มีเอกสาร ไม่มีคำถาม มีแค่เงินสดในถุงกระดาษ กับสายตาที่จำหน้าคุณไว้'}
function loansYear(add,T){
 S.loans=(S.loans||[]).filter(l=>{const nm=LN[l.k][0];l.left*=1+(l.r||0);const p=Math.min(l.left,l.pay);
  if(S.m>=p){add('ผ่อน'+nm,-p);l.left-=p;l.miss=0;if(l.left<1){say(l.k=='dark'?'คุณจ่ายหนี้นอกระบบงวดสุดท้าย แล้วเดินกลับบ้านโดยไม่ต้องหันมองข้างหลัง':`คุณคืนเงิน${nm}ครบแล้ว`,{key:1});T.ha+=l.k=='dark'?9:4;return 0}return 1}
  l.miss=(l.miss||0)+1;
  if(l.k=='mom'){T.fr-=2;if(l.miss==1)say('ปีนี้คุณไม่มีเงินคืนพ่อแม่ ท่านบอกว่าไม่เป็นไร ซึ่งทำให้รู้สึกแย่กว่าเดิม');if(l.miss>3){say('แม่ฉีกกระดาษที่จดหนี้ทิ้ง แล้วถามว่ากินอะไรหรือยัง',{key:1});return 0}return 1}
  if(l.k=='bank'||l.k=='car'){S.bad=S.age;T.ha-=5;const a=topAsset();if(l.miss>1&&a){const v=a.v*.7;S.as=S.as.filter(x=>x!=a);l.left-=v;say(`ธนาคารยึด${a.n}ไปขายใช้หนี้`,{key:1});if(l.left<1){S.m-=l.left;return 0}l.pay=annu(l.left,.08,8)}else say('คุณผ่อนธนาคารไม่ไหวในปีนี้ มีจดหมายมาถึงสามฉบับ ฉบับที่สามใช้ตัวหนา',{key:1});if(l.miss>5){say('ธนาคารตกลงปิดบัญชีหนี้ของคุณ ประวัติการเงินเสียไปอีกหลายปี');return 0}return 1}
  T.ha-=9;T.he-=5;T.fr-=4;l.left*=1.15;S.f.dun=1;say(pick(['มีคนมายืนพิงรั้วบ้านคุณทั้งวัน ไม่พูดอะไร แค่ให้เห็นว่ามา','โทรศัพท์ดังตอนตีสามทุกคืน คุณเริ่มจำเสียงหายใจปลายสายได้']),{key:1});
  const a=topAsset();if(l.miss>1&&a){S.as=S.as.filter(x=>x!=a);l.left-=a.v*.5;say(`พวกเขาเอา${a.n}ของคุณไป ในราคาที่พวกเขาตั้งเอง`,{key:1})}if(l.left<1)return 0;return 1})}
const topAsset=()=>[...(S.as||[])].sort((a,b)=>b.v-a.v)[0];

/* ---------- ทรัพย์สินที่ถืออยู่ ---------- */
const N3=()=>(R()+R()+R()-1.5)*2;
function assetsYear(add,T){
 const bz=(S.sx||{}).biz||0;S.as=(S.as||[]).filter(a=>{const t=TY[a.k];a.v=Math.max(price(200),a.v*Math.max(.4,1+t.g+t.s*N3()));
  if(yOf(a))add(a.n,earn(a)*(1+(t.ys||0)*N3()));if(t.q){a.q=Math.max(0,a.q-(bz>=3?.04:.08));if(a.k=='shop')T.fr+=.3}
  const d=(t.die||0)*(a.q>.75?.3:a.q<.25?2.4:1)*(bz>=7?.5:1)*(a.own?.5:a.k=='shop'?1.2:1);
  if(d&&S.age>a.b+1&&R()<d){const v=a.v*(a.k=='shop'?.22:.4);S.m+=v;T.ha-=6;say(({shop:`คุณปิด${a.n}เป็นวันสุดท้าย พลิกป้ายกลับด้าน แล้วยืนมองมันจากอีกฝั่งถนน`,herd:`โรคระบาดมาถึง${a.n}ของคุณ เหลือรอดไม่ถึงครึ่ง คุณขายส่วนที่เหลือไป`,field:`น้ำมาผิดฤดู ${a.n}เสียหายจนต้องขายที่ไป`,boat:`พายุพัดหนึ่งคืน เช้ามาไม่มี${a.n}อยู่ตรงนั้นแล้ว`})[a.k]||`คุณเสีย${a.n}ไป`,{key:1,d:'ได้คืนมา '+money(v)});return 0}
  if(t.boom&&!a.f&&R()<t.boom){a.v*=2.1;T.ha+=5;say(`จู่ ๆ ก็มีคนตามหา${a.n}กันทั้งประเทศ ราคาในมือคุณเพิ่มเป็นสองเท่า`,{key:1})}
  if(a.k=='shop'&&S.age-a.b>1&&R()<.13)say(sub(pick([`ลูกค้าคนแรกของ${a.n}กลับมาอีกครั้ง คราวนี้พาลูกมาด้วย`,`คุณปิด${a.n}ดึกกว่าทุกวัน เพราะมีคนหนึ่งยังไม่อยากกลับบ้าน`,`มีคนถ่ายรูป${a.n}ของคุณไปลง เช้าวันต่อมาคิวยาวถึงหัวมุม`,`ฝนตกทั้งเดือน ${a.n}เงียบจนได้ยินเสียงนาฬิกา`])));
  return 1})}
const saleOf=a=>a.f?a.v*.06:a.v;
function makeAsset(it){const t=TY[it.k],p=PR(it.p),a={id:it.id,k:it.k,n:it.n,v:p,c:p,b:S.age,q:it.own?.75:.6};if(it.own)a.own=1;if(it.y)a.y=it.y;if(t.fake){a.v=p*(.75+R()*.55);if(R()<t.fake*(((S.sx||{}).biz||0)>=3?.4:1))a.f=1}(S.as=S.as||[]).push(a);if(it.k=='shop'){S.shopn=it.n;S.sx.biz=(S.sx.biz||0)+1}
 const r={shop:`คุณแขวนป้าย${it.n}เอง มันเอียงนิดหน่อย และไม่มีใครยอมให้คุณแก้`,flat:'คุณได้กุญแจมาหนึ่งพวง และติดป้ายให้เช่าไว้หน้าประตู',land:'คุณเดินรอบที่ดินหนึ่งรอบ แล้วเก็บก้อนหินกลับมาหนึ่งก้อน',gold:'มันเย็นและหนักกว่าที่คิด คุณซ่อนไว้ในที่ที่มีแค่คุณรู้',herd:'คุณตั้งชื่อให้ตัวแรก แล้วรู้ทันทีว่าไม่ควรทำ เพราะวันหนึ่งต้องขาย',field:'คุณกำดินขึ้นมาหนึ่งกำมือ มันชื้นและมีกลิ่นดี',ride:'คุณเช็ดรถจนเห็นหน้าตัวเอง แล้วส่งกุญแจให้คนขับ',boat:'คุณทาชื่อคนที่รักไว้ข้างเรือ',art:'คุณวางมันไว้ตรงที่แสงส่องถึงพอดี แล้วนั่งมองอยู่นาน',craft:'คนขายลูบมันเป็นครั้งสุดท้ายก่อนส่งให้คุณ',drink:'คุณจดวันที่ไว้ แล้วสัญญากับตัวเองว่าจะไม่เปิด',cash:'คุณห่อมันด้วยถุงสามชั้น แล้วซ่อนไว้หลังตู้'}[it.k];nthFix();const nw=S.as[S.as.length-1];return nw.nt>1?r+` นี่คือ${nw.n}`:r}

/* ---------- หน้าลงทุน ---------- */
let iv={s:'save',id:'',cash:0};
const ISUB=[['save','เงินเก็บ'],['shop','เปิดร้าน'],['coll','ของสะสม'],['loc','นิยมที่นี่'],['own','ที่มีอยู่']];
const pc=a=>{const p=rd((a.v/a.c-1)*100);return`<span class="${p>=0?'up':'dn'}">${p>=0?'+':'−'}${Math.abs(p)}%</span>`};
const opt=(k,t,l,x,no)=>`<button class="ch" data-l="${k}"${no?` aria-disabled="true" data-why="${esc(/^วงเงิน/.test(no)?no+' ซึ่งน้อยกว่าเงินที่ต้องใช้ ธนาคารดูจากเงินเดือนและหนี้ที่มีอยู่':whyT(no))}"`:''}><span></span><span>${t}<small>${no||l}</small>${no?'':`<small>${x}</small>`}</span></button>`;
/* เลือกแหล่งเงินกู้ */
function lenders(need){const mc=famCap(),bc=bankCap(),dc=darkCap(),b=annu(need,.08,8),d=annu(need,.6,3);return`<div class="ln3">${
 opt('mom','ขอจากพ่อแม่','อาจให้เลย ให้ยืม หรือไม่ให้','ไม่มีดอกเบี้ย',!S.mom&&!S.dad?'พ่อแม่จากไปแล้ว':S.yc.askp?'ปีนี้ถามไปแล้ว':need>mc?'เกินกำลังของพ่อแม่':'')}${
 opt('bank','กู้ธนาคาร',`ดอกเบี้ยปีละ 8% ผ่อน 8 ปี เดือนละ ${short(b/12)}`,`รวมจ่ายคืน ${short(b*8)}`,!S.job?'ต้องมีงานประจำ':S.bad&&S.age-S.bad<7?'ประวัติการเงินเสีย รออีกหลายปี':need>bc?`วงเงินที่กู้ได้ ${short(bc)}`:'')}${
 opt('dark','กู้นอกระบบ',`ดอกเบี้ยปีละ 60% ผ่อน 3 ปี เดือนละ ${short(d/12)}`,`รวมจ่ายคืน ${short(d*3)} ถ้าผิดนัดจะโดนตามทวงถึงบ้าน`,need>dc?'เขาไม่ให้มากขนาดนี้':'')}</div>`}
function investView(cd){
 const c=S.inv||'cash',I=ITEM(),chip=`<div class="cats">${ISUB.map(x=>`<button data-is="${x[0]}" aria-pressed="${iv.s==x[0]}">${x[1]}</button>`).join('')}</div>`,ms=msg?`<div class="res" role="status">${msg}</div>`:'',back='<button class="btn" data-ii="" style="margin-top:10px">กลับ</button>',foot='<p class="who">ตัวเลขสมมติเพื่อเกม ไม่ใช่คำแนะนำการลงทุน</p>';
 if(iv.s=='loan'){if(!iv.cash)return chip+ms+`<p class="who">อยากกู้เงินสดเท่าไร</p><div class="gr">${[30000,100000,300000,800000].map(v=>cd(`data-lc="${v}"`,money(PR(v)),'เลือกแล้วค่อยเลือกแหล่งเงิน')).join('')}</div>`+back;return chip+`<h3>กู้เงินสด ${money(iv.cash)}</h3>${lenders(iv.cash)}`+back}
 if(iv.id){const A=S.as||[];
  if(/^a\d/.test(iv.id)){const a=A[+iv.id.slice(1)];if(!a){iv.id='';return investView(cd)}const t=TY[a.k],up=PR(1000)&&a.c*.5;return chip+ms+`<h3>${esc(a.n)}</h3><div class="rows fr"><div><span>มูลค่าโดยประมาณ</span><span>${short(a.v)} ${pc(a)}</span></div><div><span>ซื้อตอนอายุ ${a.b} ปี</span><span>${short(a.c)}</span></div>${yOf(a)?`<div><span>รายได้ราวเดือนละ</span><span class="up">${short(earn(a)/12)}</span></div>`:''}${t.q?`<div><span>สภาพและการดูแล</span><span>${a.q>.75?'ดีมาก':a.q>.45?'พอใช้':a.q>.2?'เริ่มทรุด':'แย่มาก'}</span></div>`:''}</div><div class="gr" style="margin-top:10px">${t.q?cd('data-ia="care"','ลงไปดูแลเอง','แรง 14 รายได้ดีขึ้น',S.en-14<-30?'!เหนื่อยเกินไป':a.q>.97?'!ดีอยู่แล้ว':''):''}${a.k=='shop'||a.k=='field'||a.k=='herd'?cd('data-ia="grow"','ขยายให้ใหญ่ขึ้น',money(rd(up)),S.m<up?'!เงินไม่พอ':'มูลค่าและรายได้เพิ่ม'):''}${cd('data-ia="sell"','ขาย','ราคาจริงขึ้นกับคนซื้อ','')}</div>`+back}
  if(/^l\d/.test(iv.id)){const l=(S.loans||[])[+iv.id.slice(1)];if(!l){iv.id='';return investView(cd)}return chip+ms+`<h3>หนี้${LN[l.k][0]}</h3><div class="rows fr"><div><span>ยอดคงเหลือ</span><span class="dn">${short(l.left)}</span></div><div><span>ผ่อนเดือนละ</span><span>${short(l.pay/12)}</span></div><div><span>ดอกเบี้ยต่อปี</span><span>${rd((l.r||0)*100)}%</span></div></div><div class="gr" style="margin-top:10px">${cd('data-ia="payall"','โปะให้หมด',money(rd(l.left)),S.m<l.left?'!เงินไม่พอ':'ปิดหนี้ก้อนนี้')}${cd('data-ia="payhalf"','โปะครึ่งหนึ่ง',money(rd(l.left/2)),S.m<l.left/2?'!เงินไม่พอ':'ดอกเบี้ยลดลง')}</div>`+back}
  const it=I[iv.id];if(!it){iv.id='';return investView(cd)}const p=PR(it.p),need=Math.max(0,p-S.m),y=it.y??TY[it.k].y;
  return chip+ms+`<h3>${esc(it.n)}${sameN(it).length?` (${nthW(it.k)} ${Math.max(sameN(it).length,...sameN(it).map(a=>a.nt||0))+1})`:''}</h3><p>${esc(it.d)}</p><div class="rows fr"><div><span>ราคา</span><span>${money(p)}</span></div>${y?`<div><span>รายได้ราวเดือนละ</span><span class="up">${short(p*y*(TY[it.k].q?.92:1)/12)}</span></div>`:''}<div><span>ลักษณะ</span><span style="white-space:normal;text-align:end">${it.own?'ตรงสายงาน เสี่ยงน้อยกว่าร้านทั่วไปครึ่งหนึ่ง':it.k=='shop'&&myJobs().length?'นอกสายงาน เสี่ยงกว่าเล็กน้อย':TY[it.k].r}</span></div></div>${need?`<p class="who big2">เงินเก็บขาดอีก ${money(rd(need))} จะหามาจากไหน</p>${lenders(need)}`:`<button class="btn pri" data-ia="buy" style="margin-top:12px">ซื้อด้วยเงินเก็บ</button>`}`+back}
 if(iv.s=='save'){const t=(S.sum||[]).filter(x=>x[1]).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,3);return chip+ms+`<p class="who">มีเงินเก็บ ${money(S.m)} จะเก็บไว้ที่ไหนดี</p><div class="gr">${invKeys().map(k=>cd(`data-v="${k}"`,invN(k)[0],invN(k)[1],'',c==k)).join('')}</div>${nmd(S)?'<p class="who">ชีวิตที่ย้ายไปเรื่อย ๆ ไม่มีบัญชีหุ้นหรือกองทุน ถ้าอยากลงทุนแบบนั้นต้องเข้าเมืองก่อน</p>':''}${t.length&&!msg?`<p class="who">ปีที่ผ่านมา: ${t.map(x=>`${esc(x[0])} ${x[1]>0?'+':'−'}${short(Math.abs(x[1]))}`).join(', ')}</p>`:''}`+foot}
 if(iv.s=='own'){const A=S.as||[],L=S.loans||[];return chip+ms+(A.length||L.length?`<div class="rows${A.length+L.length>7?' own9':''}">${A.map((a,i)=>`<button data-ii="a${i}"><span><b>${esc(a.n)}</b><small>${yOf(a)?`รายได้เดือนละ ${short(earn(a)/12)}`:TY[a.k].r}</small></span><span style="text-align:end">${short(a.v)}<small>${pc(a)}</small></span></button>`).join('')}${L.map((l,i)=>`<button data-ii="l${i}"><span><b>หนี้${LN[l.k][0]}</b><small>ผ่อนเดือนละ ${short(l.pay/12)}</small></span><span class="dn">−${short(l.left)}</span></button>`).join('')}</div>`:'<p class="who">ยังไม่มีอะไรเลย ลองดูหน้าเปิดร้าน ของสะสม หรือนิยมที่นี่</p>')+`<button class="btn" data-is="loan" style="margin-top:10px">กู้เงินสด</button>`}
 const X=Object.values(I).filter(x=>x.cat==iv.s),full=(S.as||[]).length>=9;return chip+ms+`<p class="who">${full?'ตอนนี้ถือครบ 9 อย่างแล้ว ขายบางอย่างก่อนนะ':iv.s=='loc'?`สิ่งที่คนใน${C[S.c].name}นิยมเก็บหรือลงทุน`:iv.s=='shop'?(myJobs().length?`★ ตรงสายงาน${myJobs().slice(0,2).map(j=>WORK[j][0]).join('และ')} `:'มีอาชีพแล้วจะมีร้านตามสายงานให้เลือก ')+'(กู้) คือเงินไม่พอ':'ซื้อเก็บไว้ รอวันที่มีคนตามหา'}</p><div class="gr">${X.map(x=>{const p=PR(x.p),y=x.y??TY[x.k].y;return cd(`data-ii="${x.id}"`,(x.own?'★ ':'')+x.n,(sameN(x).length?`มีแล้ว ${sameN(x).length} · `:'')+money(p),full?'!เต็มแล้ว':y?`เดือนละราว ${short(p*y*(TY[x.k].q?.92:1)/12)}${p>S.m?' (กู้)':''}`:(p>S.m?'ต้องกู้':'พอซื้อได้'))}).join('')}</div>`+foot}
function investDo(d){
 const say2=(t,o={})=>{say(t,{key:1,...o});msg=`<p>${esc(t)}</p>${o.d?`<small>${esc(o.d)}</small>`:''}`};msg='';
 if('is'in d){iv={s:d.is,id:'',cash:0};return}
 if('ii'in d){iv.id=d.ii;if(!d.ii&&iv.s=='loan'){if(iv.cash)iv.cash=0;else iv.s='own'}return}
 if(d.lc){iv.cash=PR(+d.lc);return}
 if(d.l){const it=iv.id&&ITEM()[iv.id],need=it?Math.max(0,PR(it.p)-S.m):iv.cash;if(!need)return;const t=borrow(d.l,need);if(!t){say2('พ่อถอนหายใจ แล้วบอกว่าตอนนี้ไม่ไหวจริง ๆ แม่เดินมาส่งคุณถึงประตู');return}
  if(it){S.m-=PR(it.p);const r=makeAsset(it);say2(t+' '+r,{ch:it.n+' · '+(d.l=='mom'?'พ่อแม่ช่วย':d.l=='bank'?'กู้ธนาคาร':'กู้นอกระบบ')});iv={s:'own',id:'',cash:0}}else{say2(t,{ch:'กู้เงินสด',d:'เงิน +'+money(need)});iv={s:'own',id:'',cash:0}}S.dl=bump({ha:2});return}
 if(d.ia=='buy'){const it=ITEM()[iv.id];if(!it||S.m<PR(it.p)||(S.as||[]).length>=9)return;S.m-=PR(it.p);say2(makeAsset(it),{ch:it.n,d:'เงิน −'+money(PR(it.p))});S.dl=bump({ha:3});iv={s:'own',id:'',cash:0};return}
 const i=+iv.id.slice(1);
 if(iv.id[0]=='l'){const l=S.loans[i],v=d.ia=='payall'?l.left:l.left/2;if(S.m<v)return;S.m-=v;l.left-=v;if(l.left<1){S.loans.splice(i,1);iv.id='';say2(`คุณปิดหนี้${LN[l.k][0]}หมดแล้ว คืนนั้นนอนหลับสนิท`);S.dl=bump({ha:6})}else{l.pay*=.5;msg='<p>หนี้เหลือครึ่งเดียวแล้ว ค่างวดก็ลดลงครึ่งหนึ่งด้วย</p>'}return}
 const a=S.as[i];if(!a)return;
 if(d.ia=='care'){if(S.en-14<-30)return;S.en-=14;S.yn++;a.q=Math.min(1,a.q+.3);if(S.en<0)S.he=cl(S.he-3);S.sx.biz=(S.sx.biz||0)+(a.k=='shop'?1:0);msg=`<p>${esc(pick(['คุณตื่นมาทำเองทั้งวัน และเจอสามเรื่องที่ไม่มีใครเคยบอก','คุณเช็ดทุกอย่างด้วยมือตัวเอง มันดูดีขึ้นจริง ๆ','คุณนั่งคุยกับคนที่ทำงานให้จนมืด วันรุ่งขึ้นทุกอย่างลื่นขึ้น']))}</p>`}
 if(d.ia=='grow'){const u=a.c*.5;if(S.m<u)return;S.m-=u;a.c+=u;a.v+=u*.95;say2(`คุณขยาย${a.n}ให้ใหญ่ขึ้น`,{d:'เงิน −'+money(rd(u))})}
 if(d.ia=='sell'){const v=saleOf(a)*(.88+R()*.24),g=v-a.c;S.m+=v;S.as.splice(i,1);iv.id='';S.dl=bump(g>0?{ha:5}:{ha:-4});say2(a.f?`คนซื้อหยิบแว่นขยายมาส่อง${a.n}อยู่นาน แล้วส่ายหน้า มันเป็นของปลอม`:g>0?`คุณขาย${a.n}ได้กำไร แล้วเดินผ่านที่เดิมของมันอีกหลายวัน`:`คุณขาย${a.n}ไปต่ำกว่าที่ซื้อมา บางอย่างถือไว้ก็หนักเกินไป`,{ch:'ขาย'+a.n,d:'ได้เงิน '+money(rd(v))})}}

/* ---------- เรื่องให้ตัดสินใจจากการลงทุน ---------- */
const hasK=(s,f)=>(s.as||[]).find(a=>f.test(a.k)&&s.age-a.b>=2);
D('offer',[22,80],'มีคนอยากซื้อ{an}','ชายคนหนึ่งยืนมอง{an}ของคุณอยู่นาน แล้วเสนอเงิน {a} ซึ่งมากกว่าราคาทั่วไป',[
 {t:'ขาย',r:'คุณนับเงินสองรอบ แล้วหันกลับไปมองเป็นครั้งสุดท้าย',e:{ha:4},do:s=>{const a=s.as.find(x=>x.n==s.sl.an);if(a){s.m+=s.sl.v;s.as=s.as.filter(x=>x!=a)}}},
 {t:'ต่อราคาให้สูงขึ้นอีก',p:.45,r:'เขาหัวเราะ แล้วเพิ่มให้อีกสองในสิบ',e:{ha:7,sk:3},do:s=>{const a=s.as.find(x=>x.n==s.sl.an);if(a){s.m+=s.sl.v*1.2;s.as=s.as.filter(x=>x!=a)}},r2:'เขาพยักหน้าลา แล้วเดินจากไป',e2:{ha:-2,sk:2}},
 {t:'ไม่ขาย',r:'คุณบอกว่ายังไม่ถึงเวลา เขายิ้มเหมือนเข้าใจดี',e:{ha:3}}],{again:1,w:1.6,c:s=>!s.era&&(s.as||[]).some(a=>s.age-a.b>=3&&!a.f),pre:s=>{const a=pick(s.as.filter(a=>s.age-a.b>=3&&!a.f));s.sl.an=a.n;s.sl.v=a.v*(1.35+R()*.4);s.sl.a=short(s.sl.v)}});
D('staff',[22,78],'เงินในลิ้นชักหายไป','เงินใน{an}หายไปทีละน้อยมาสองเดือน คนที่ถือกุญแจมีแค่คุณกับลูกจ้างคนเดียว',[
 {t:'คุยกันตรง ๆ สองคน',r:'เขาร้องไห้ก่อนที่คุณจะพูดจบ แม่เขาป่วย คุณสองคนตกลงผ่อนคืนกัน',e:{fr:8,ha:2}},
 {t:'ให้ออกทันที',r:'ร้านเงียบลง คุณต้องเปิดร้านเองทุกเช้าอยู่หลายเดือน',e:{sk:3,ha:-3,he:-2}},
 {t:'ติดกล้องแล้วรอดู',p:.5,r:'คนที่หยิบไปคือหนูตัวใหญ่ มันเอาธนบัตรไปทำรัง',e:{ha:9,sk:2},r2:'ภาพชัดเจนจนคุณไม่อยากดูซ้ำ',e2:{ha:-5,sk:3}},
 {t:'ทำเป็นไม่รู้',r:'เงินหยุดหายเอง ไม่มีใครพูดถึงมัน แต่ทุกคนรู้',e:{ha:-2,fr:2,m:-6000}}],{c:s=>!s.era&&hasK(s,/shop/),w:3,pre:s=>{s.sl.an=hasK(s,/shop/).n}});
D('queue',[22,78],'คิวยาวถึงหัวมุม','มีคนดังแวะมาที่{an}โดยบังเอิญ เช้านี้คนต่อคิวจนล้นถนน',[
 {t:'จ้างคนเพิ่มทันที',cost:30000,r:'วุ่นวายสามเดือน แล้วทุกอย่างก็ลงตัวในขนาดที่ใหญ่กว่าเดิม',e:{sk:4,ha:4},do:s=>boost(s,1.45)},
 {t:'ขึ้นราคา',p:.5,r:'คิวสั้นลงพอดี กำไรมากขึ้น และคุณยังได้กินมื้อเที่ยงตรงเวลา',e:{sk:5},do:s=>boost(s,1.3),r2:'ลูกค้าเก่าหายไปทีละคน คุณสังเกตช้าไปหน่อย',e2:{fr:-5,ha:-3},do2:s=>boost(s,.85)},
 {t:'ทำเหมือนเดิมทุกอย่าง',r:'คนที่มาตามกระแสหายไปในสองเดือน ที่เหลืออยู่คือคนที่ชอบจริง ๆ',e:{ha:6,fr:6},do:s=>boost(s,1.1)}],{c:s=>!s.era&&hasK(s,/shop/),w:3,pre:s=>{s.sl.an=hasK(s,/shop/).n}});
const boost=(s,k)=>{const a=(s.as||[]).find(x=>x.n==s.sl.an);if(a){a.v*=k;a.q=Math.min(1,a.q+.2)}};
D('expert',[24,85],'แว่นขยายของผู้เชี่ยวชาญ','มีคนที่รู้เรื่อง{an}ดีที่สุดในเมืองแวะมา เขาขอดูของคุณใต้แสงไฟ',[
 {t:'ให้ดู',r:'{rs}',e:{sk:4},do:s=>{const a=s.as.find(x=>x.n==s.sl.an);if(a&&a.f){a.f=0;a.v*=.06;s.ha=cl(s.ha-7)}else if(a){a.v*=1.35;s.ha=cl(s.ha+6)}}},
 {t:'ไม่ดูดีกว่า',r:'คุณบอกว่าชอบมันแบบที่ไม่ต้องรู้ เขาพยักหน้าแล้วกินน้ำชาจนหมดแก้ว',e:{ha:4}},
 {t:'ขายให้เขาเลยตอนนี้',p:.6,r:'เขารับซื้อในราคาที่ยุติธรรม และไม่ได้บอกว่าเห็นอะไร',e:{ha:3},do:s=>{const a=s.as.find(x=>x.n==s.sl.an);if(a){s.m+=a.v*.8;s.as=s.as.filter(x=>x!=a)}},r2:'เขายิ้มบาง ๆ แล้วส่งคืนให้คุณด้วยสองมือ',e2:{ha:-3,sk:2}}],{c:s=>!s.era&&hasK(s,/art|craft|drink/),w:2.5,pre:s=>{const a=hasK(s,/art|craft|drink/);s.sl.an=a.n;s.sl.rs=a.f?'เขาวางแว่นลงช้า ๆ แล้วพูดว่า “คนทำเก่งมาก แต่มันเพิ่งทำเมื่อไม่กี่ปีนี้เอง”':'เขาเงียบไปนานมาก แล้วถามว่าคุณรู้ไหมว่าถืออะไรอยู่'}});
D('dun',[18,95],'เสียงเคาะประตูตอนกลางคืน','เจ้าหนี้นอกระบบส่งคนมาสองคน คนหนึ่งพูดสุภาพมาก อีกคนไม่พูดเลย',[
 {t:'ขอความช่วยเหลือจากเจ้าหน้าที่',r:'มีคนช่วยไกล่เกลี่ยให้คิดดอกเบี้ยตามกฎหมาย คุณเพิ่งรู้ว่าทางนี้มีอยู่ตลอด',e:{ha:6,sk:5},do:s=>s.loans.forEach(l=>{if(l.k=='dark'){l.r=.15;l.pay=annu(l.left,.15,5);l.miss=0}})},
 {t:'บอกความจริงกับคนที่บ้าน',r:'ไม่มีใครโกรธอย่างที่กลัว ทุกคนนั่งนับเงินด้วยกันบนโต๊ะอาหาร',e:{fr:8,ha:4},do:s=>s.loans.forEach(l=>{if(l.k=='dark'){l.left*=.6;l.pay*=.6;l.miss=0}})},
 {t:'ขายของที่มีเพื่อใช้หนี้',r:'บ้านโล่งขึ้น และเงียบขึ้น คืนนั้นไม่มีใครมาเคาะประตูอีก',e:{ha:-2},do:s=>{const l=s.loans.find(l=>l.k=='dark'),a=topAsset();if(l){const v=a?a.v*.85:s.m*.8;if(a)s.as=s.as.filter(x=>x!=a);else s.m-=v;l.left-=v;if(l.left<1){s.m-=l.left;s.loans=s.loans.filter(x=>x!=l)}else l.pay=annu(l.left,.6,3);l.miss=0}}},
 {t:'ปิดไฟ แล้วทำเป็นไม่อยู่บ้าน',r:'พวกเขารอ คุณก็รอ เช้ามามีรอยสีแดงบนประตู',e:{ha:-9,he:-4,fr:-3}}],{main:1,again:1,c:s=>s.f.dun&&(s.loans||[]).some(l=>l.k=='dark'),pre:s=>{delete s.f.dun}});
