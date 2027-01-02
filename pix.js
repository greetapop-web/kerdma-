/* ภาพพิกเซล วาดเองทั้งหมดด้วยโค้ด  ท้องฟ้าค่อย ๆ เปลี่ยนตามอายุ: รุ่งเช้าตอนเด็ก กลางวันตอนหนุ่มสาว พลบค่ำตอนแก่ */
const PIX=(()=>{
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const rnd=s=>{let a=s*2654435761>>>0||1;return()=>((a^=a<<13,a^=a>>>17,a^=a<<5,a>>>=0)/4294967296)};
const SKY=[[0,['#152741','#3d5270','#8a7f94','#d9a48c']],[.14,['#1f4a66','#3f7c93','#86b3b5','#dcd9bd']],[.42,['#1d5a78','#3b8aa1','#74b3b9','#b9dcd3']],[.62,['#27486b','#5b7690','#b19a8f','#ecc188']],[.76,['#2a2348','#66406a','#b3596a','#eb9a5c']],[.88,['#0d1630','#1f2c50','#3f4a72','#7a6a86']],[1,['#050d1b','#0a1a30','#123049','#1f4a5c']]];
const sky=f=>{let i=0;while(i<SKY.length-2&&SKY[i+1][0]<f)i++;const[a,A]=SKY[i],[b,B]=SKY[i+1],t=Math.max(0,Math.min(1,(f-a)/(b-a)));return A.map((c,j)=>mix(c,B[j],t))};
const SKIN=['#f1cdb0','#e3b48c','#cf9a6e','#b27a50','#8a5a3c','#633f2c'],HAIR=['#17131a','#2a1c18','#4a3020','#8a5c30'];
let W=200,H=90,x,t=0,cat=0;const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
const GR={rice:'#3f7a4a',tropic:'#2f6b45',desert:'#b08a5a',savanna:'#9a8a4a',mountain:'#4a7550',highland:'#5f8050',snowpeak:'#5f7a55',temperate:'#4a7a4a',snow:'#c9d8e0',steppe:'#8f9a5a',plain:'#8a9a50',coast:'#c9b07a',coldplain:'#6f7f5a',volcano:'#3f7048'};
/* แนวเขา */
const ridge=(r,base,amp,step,c,cap)=>{let y=base-amp*r();const pts=[];for(let i=0;i<=W+step;i+=step)pts.push(base-amp*(.25+.75*r()));for(let i=0;i<W;i++){const k=Math.floor(i/step),u=(i%step)/step,h=pts[k]+(pts[k+1]-pts[k])*u;R(i,h,1,H-h,c);if(cap&&h<base-amp*.55)R(i,h,1,Math.max(1,(base-amp*.5-h)*.7),cap)}};
const tree=(k,a,g,r,L)=>{const T=c=>mix(c,'#0a1626',1-L);
 if(k=='palm'){R(a,g-13,1,13,T('#6b4a34'));for(const[d,e]of[[-4,-12],[-3,-14],[2,-14],[3,-12],[-1,-15]])R(a+d,g+e,3,1,T('#3f8a55'))}
 else if(k=='pine'){R(a,g-3,1,3,T('#4a3528'));for(let i=0;i<5;i++)R(a-i*.8,g-13+i*2,1+i*1.6,2,T(i%2?'#2f6650':'#28584a'))}
 else if(k=='acacia'){R(a,g-8,1,8,T('#5a4030'));R(a-6,g-10,13,2,T('#5f7a3a'));R(a-4,g-12,9,2,T('#6f8a42'))}
 else if(k=='cactus'){R(a,g-8,2,8,T('#4a8055'));R(a-2,g-6,2,1,T('#4a8055'));R(a-2,g-8,1,2,T('#4a8055'));R(a+2,g-5,2,1,T('#4a8055'));R(a+3,g-7,1,2,T('#4a8055'))}
 else{R(a,g-6,1,6,T('#5a4030'));R(a-4,g-12,9,6,T('#3f7a4a'));R(a-2,g-14,5,2,T('#4d8a55'));R(a-3,g-8,3,2,T('#336a42'))}};
/* บ้าน */
const house=(k,a,g,L,lit)=>{const T=c=>mix(c,'#0a1626',1-L),w=lit?'#ffd58a':T('#8fc4cf');
 if(k=='stilt'){for(const d of[2,12,22])R(a+d,g-8,1,8,T('#5a4030'));R(a,g-20,25,12,T('#8a5f42'));R(a,g-14,25,1,T('#75503a'));for(let i=0;i<6;i++)R(a-3+i*2.6,g-21-i*1.4,31-i*5.2,2,T('#6b4a3a'));R(a+4,g-17,5,5,w);R(a+15,g-18,5,10,T('#4a3028'));for(let i=0;i<4;i++)R(a+16+i,g-8+i*2,4,1,T('#6b4a34'))}
 else if(k=='hut'){R(a+2,g-11,21,11,T('#a07850'));for(let i=0;i<7;i++)R(a-1+i*1.8,g-12-i*1.4,27-i*3.6,2,T(i%2?'#8a7240':'#9a8248'));R(a+10,g-8,5,8,T('#4a3428'));R(a+4,g-8,3,3,w)}
 else if(k=='adobe'){R(a,g-15,26,15,T('#c2986a'));R(a,g-16,26,2,T('#d0a878'));R(a+15,g-22,11,7,T('#b88c60'));R(a+4,g-8,5,8,T('#5a3c2c'));R(a+12,g-11,4,4,w);R(a+19,g-19,3,3,w)}
 else if(k=='block'){R(a,g-38,24,38,T('#8a9aa5'));R(a+20,g-38,4,38,T('#76868f'));for(let j=0;j<6;j++)for(let i=0;i<3;i++)R(a+3+i*6,g-35+j*6,3,3,(i*7+j*5)%3==0||lit&&(i+j)%2?(lit?'#ffd58a':T('#a8d0d8')):T('#4a5f70'));R(a+9,g-4,4,4,T('#33424f'))}
 else if(k=='ger'){R(a+1,g-9,26,9,T('#ece6da'));R(a+1,g-6,26,1,T('#c9a26a'));for(let i=0;i<6;i++)R(a+1+i*2,g-10-i,26-i*4,1,T(i%2?'#f6f2e8':'#ddd5c4'));R(a+12,g-17,4,2,T('#6b4a34'));R(a+11,g-8,6,8,T('#c0533a'));R(a+13,g-6,2,3,w);R(a+14,g-22-Math.floor(t*2)%3,1,3,'rgba(230,235,240,.4)')}
 else if(k=='tent'){for(let i=0;i<9;i++)R(a+i*1.5,g-5-i,28-i*3,1,T(i%2?'#2e2622':'#3c322c'));R(a,g-5,28,5,T('#352b26'));R(a+8,g-7,12,7,T('#7a4a34'));R(a+10,g-5,8,5,w);R(a-3,g-1,2,1,T('#8a7a60'));R(a+29,g-1,2,1,T('#8a7a60'));R(a+13,g-16,1,3,T('#6b4a34'))}
 else if(k=='chum'){for(let i=0;i<19;i++)R(a+13-i*.62,g-19+i,1+i*1.24,1,T(i%5==0?'#8a6a4c':'#a5835f'));R(a+11,g-23,1,5,T('#5a4030'));R(a+15,g-23,1,5,T('#5a4030'));R(a+13,g-24,1,5,T('#5a4030'));R(a+11,g-8,5,8,T('#4a3428'));R(a+13,g-28-Math.floor(t*2)%3,1,4,'rgba(230,235,240,.4)')}
 else if(k=='lepa'){const b=Math.round(Math.sin(t*1.4)),y=g-3+b;R(a-2,y-4,32,4,T('#7a4f34'));R(a,y,28,2,T('#5e3a26'));R(a-5,y-6,5,2,T('#7a4f34'));R(a+28,y-6,5,2,T('#7a4f34'));R(a+5,y-13,17,2,T('#c9a86a'));R(a+4,y-11,19,2,T('#b08e52'));R(a+6,y-9,1,5,T('#5e3a26'));R(a+20,y-9,1,5,T('#5e3a26'));R(a+25,y-20,1,16,T('#5e3a26'));R(a+14,y-20,11,8,T('#d8603e'));R(a+14,y-17,11,2,T('#f0c050'))}
 else if(k=='tiny'){R(a+6,g-9,14,9,T('#c8b89c'));for(let i=0;i<5;i++)R(a+4+i*2,g-10-i,18-i*4,1,T('#7a4f44'));R(a+8,g-6,3,3,w);R(a+14,g-6,3,6,T('#5a4a44'))}
 else if(k=='big'){R(a-4,g-22,34,22,T('#d4c8b4'));R(a-4,g-12,34,1,T('#b8a98f'));for(let i=0;i<8;i++)R(a-6+i*2.2,g-23-i,38-i*4.4,1,T('#4f6070'));for(const x of[0,8,20])R(a+x,g-19,4,4,w);R(a,g-8,4,4,w);R(a+20,g-8,4,4,w);R(a+9,g-9,6,9,T('#5a4a44'));R(a+24,g-32,3,7,T('#8a6a5a'))}
 else if(k=='manor'){R(a-12,g-26,50,26,T('#e4dccb'));R(a+5,g-32,16,32,T('#efe8d9'));R(a-12,g-27,50,2,T('#8a7f6a'));for(let i=0;i<6;i++)R(a+5+i*1.4,g-33-i,16-i*2.8,1,T('#5c6b78'));for(const x of[-9,-2,25,32])for(const y of[-22,-11])R(a+x,g+y,4,6,w);for(const x of[6,10,15,19])R(a+x,g-20,1,20,T('#cfc5b0'));R(a+11,g-9,4,9,T('#5a4030'));R(a+12,g-28,3,4,w);R(a-18,g-3,6,3,T('#3f7a4a'));R(a+39,g-3,6,3,T('#3f7a4a'))}
 else if(k=='jail'){R(a-10,g-26,48,26,T('#7d8790'));R(a-10,g-27,48,2,T('#5f6870'));R(a-14,g-34,6,34,T('#6b747c'));R(a-15,g-37,8,3,T('#4f585f'));for(let j=0;j<2;j++)for(let i=0;i<5;i++){R(a-5+i*8,g-21+j*9,5,5,lit?'#e8c987':T('#2e3a44'));for(let q=0;q<3;q++)R(a-4+i*8+q*2,g-21+j*9,.7,5,T('#9aa4ac'))}R(a+11,g-7,6,7,T('#39434b'))}
 else if(k=='camp'){for(const[x,c]of[[-14,'#dfe5e6'],[4,'#c9d6da'],[22,'#dfe5e6']]){for(let i=0;i<9;i++)R(a+x+i,g-i-1,16-i*2,1,T(i%4==3?'#9fb4bb':c));R(a+x+6,g-5,4,5,T('#39505a'))}R(a+2,g-20,1,20,T('#6b5a48'));R(a+3,g-20,6,4,T('#4f9fc4'))}
 else if(k=='tarp'){R(a+2,g-4,22,4,T('#a8825a'));R(a+2,g-4,22,1,T('#8f6c48'));for(let i=0;i<8;i++)R(a+1+i*1.2,g-5-i,24-i*2.4,1,T(i%3?'#2f7fb0':'#3d93c6'));R(a+9,g-5,7,5,T('#1c2a33'));R(a+27,g-5,5,5,T('#b08a5e'));R(a+28,g-8,4,3,T('#9a7650'));R(a-5,g-3,4,3,T('#6d7378'));if(L<.7){R(a-4,g-5-Math.floor(t*3)%2,2,2,'#ffb04a')}}
 else if(k=='condo'){const N=11;R(a+1,g-N*5-3,22,N*5+3,T('#3f6f86'));R(a+19,g-N*5-3,4,N*5+3,T('#30566a'));R(a+4,g-N*5-6,12,3,T('#5a8ea4'));R(a+9,g-N*5-10,1,4,T('#c0d8e0'));for(let j=0;j<N;j++){R(a,g-N*5+2+j*5,24,1,T('#dfe9ec'));for(let i=0;i<4;i++)R(a+3+i*4,g-N*5-1+j*5,3,2,j==3?'#ffd58a':lit&&(i*5+j*3)%4<2?'#ffd58a':T('#a8d8e4'))}R(a+8,g-5,8,5,T('#22303c'))}
 else if(k=='brick'){R(a,g-14,25,14,T('#a8674e'));for(let j=0;j<4;j++)R(a,g-12+j*3,25,1,T('#985a44'));for(let i=0;i<5;i++)R(a-2+i*2,g-15-i,29-i*4,1,T('#6b4048'));R(a+4,g-10,4,4,w);R(a+17,g-10,4,4,w);R(a+11,g-8,4,8,T('#4a3028'))}
 else{R(a,g-14,25,14,T('#cfc4b0'));for(let i=0;i<7;i++)R(a-2+i*2,g-15-i,29-i*4,1,T('#4f6070'));R(a+18,g-24,3,6,T('#8a6a5a'));R(a+4,g-10,4,4,w);R(a+16,g-10,4,4,w);R(a+10,g-8,4,8,T('#5a4a44'))}};
/* หน้าตา: สุ่มจากชื่อครั้งเดียว ใช้ทั้งในฉากและภาพหน้าใหญ่ */
const GN={},gene=q=>{if(GN[q.k])return GN[q.k];let h=7;for(const c of String(q.k))h=(h*31+c.charCodeAt(0))>>>0;const r=rnd(h%99991+3);for(let i=0;i<4;i++)r();const HC=q.w?['#2a1c18','#4a3020','#8a5c30','#c89a50','#a04a28']:['#17131a','#211a1c','#2a1c18'];return GN[q.k]={hc:q.h!=null&&q.w?HAIR[q.h]:HC[Math.floor(r()*HC.length)],hs:Math.floor(r()*6),br:Math.floor(r()*5),gl:r()<.2,gl2:r()<.55,ey:q.w?['#4a6a8a','#3a6a4a','#4a3020'][Math.floor(r()*3)]:'#2a1a14',nz:Math.floor(r()*3),fc:Math.floor(r()*3),bald:r()<.45,bl:Math.floor(r()*9),mo:Math.floor(r()*3)}};
const hairOf=(q,g)=>q.a>=72?'#eef1f3':q.a>=60?'#cfd4d8':q.a>=52?mix(g.hc,'#a9adb2',.6):q.a>=44?mix(g.hc,'#a9adb2',.25):g.hc;
/* ตัวเต็มในฉาก หัวโตให้เห็นตา ปาก ผม */
const man=(a,g,p,L)=>{const T=c=>mix(c,'#0a1626',(1-L)*.45),G=gene(p),sk=T(SKIN[p.s]),sd=T(mix(SKIN[p.s],'#5a2a1a',.28)),h=T(hairOf(p,G)),c=T(p.c),d=T(mix(p.c,'#000000',.28)),bk=T('#1a1216'),wh=T('#f6f4ee'),f=p.g=='f',bob=Math.floor(t*1.5+a*.3)%2,blink=Math.floor(t*2+G.bl)%11==0;
 const k=p.a<1?0:p.a<4?1:p.a<10?2:p.a<15?3:4,bw=[0,5,7,7,9][k],bh=[0,3,5,7,9][k],lh=[0,2,3,4,6][k];
 if(!k){R(a,g-6,9,6,T('#e9f2f4'));R(a+1,g-5,7,5,c);R(a+1,g-9,7,6,sk);R(a+2,g-10,5,1,h);R(a+2,g-6,1,1,bk);R(a+6,g-6,1,1,bk);R(a+4,g-4,1,1,sd);if(p.me){R(a+4,g-14-bob,1,1,'#7ff0e0');R(a+3,g-15-bob,3,1,'#7ff0e0')}return}
 const cx=a+5,y=g-lh-bh-10,bx=cx-Math.floor(bw/2);
 R(cx-Math.floor(bw/4)-1,g-lh,2,lh,T('#26364a'));R(cx+Math.floor(bw/4),g-lh,2,lh,T('#26364a'));R(cx-Math.floor(bw/4)-1,g-1,3,1,bk);R(cx+Math.floor(bw/4),g-1,3,1,bk);
 if(f&&k>1){R(bx-1,g-lh-1,bw+2,2,d);R(bx-2,g-lh+1,bw+4,2,d);R(cx-2,g-lh+3,1,Math.max(0,lh-4),sk);R(cx+2,g-lh+3,1,Math.max(0,lh-4),sk)}R(bx,g-lh-bh,bw,bh,c);if(!f&&k>3){R(bx-1,g-lh-bh,bw+2,2,c)}R(bx+bw-2,g-lh-bh,2,bh,d);if(p.j=='lab'){R(cx-1,g-lh-bh,2,bh,T('#4aa0a8'))}
 R(bx-1,g-lh-bh+(bob?0:1),1,bh-1,d);R(bx+bw,g-lh-bh+1,1,bh-1,d);R(bx-1,g-lh-1,1,1,sk);R(bx+bw,g-lh-1,1,1,sk);
 if(f&&p.a<60&&G.hs!=2)R(a-1,y+2,13,G.hs==1?8:11,h);if(f&&G.hs==4&&p.s>2)R(a-2,y-2,15,9,h);
 R(a+1,y+1,9,9,sk);R(a,y+3,11,5,sk);R(a+9,y+4,1,5,sd);
 const old=p.a>=58&&!f&&G.bald;if(!old){R(a+1,y-1,9,3,h);R(a,y,11,2,h);if(f){R(a,y+1,1,G.hs==2||p.a>=60?4:8,h);R(a+10,y+1,1,G.hs==2||p.a>=60?4:8,h);if(G.hs==2||p.a>=60)R(a+3,y-4,5,3,h);else if(p.a<13){R(a+8,y-2,3,2,T('#ff7f9a'))}if(G.hs==3)R(a+11,y+1,2,7,h);R(a+1,y+2,G.fc?3:6,1,h)}else{R(a,y+1,1,3,h);R(a+10,y+1,1,3,h);if(G.hs==2)for(let i=0;i<4;i++)R(a+1+i*2.4,y-2,2,1,h);if(G.hs%2)R(a+1,y+2,4,1,h)}}else{R(a-.0,y+2,1,4,h);R(a+10,y+2,1,4,h)}
 if(blink){R(a+2,y+5,2,1,sd);R(a+7,y+5,2,1,sd)}else{R(a+2,y+4,2,2,wh);R(a+7,y+4,2,2,wh);R(a+3,y+4,1,2,bk);R(a+7,y+4,1,2,bk)}R(a+2,y+3,2,1,mix(h,'#000000',.2));R(a+7,y+3,2,1,mix(h,'#000000',.2));R(a+5,y+6,1,1,sd);
 const ml=T(f&&p.a>12?'#c8465a':'#8a3a36');if(f&&p.a>9&&!blink){R(a+1,y+4,1,1,bk);R(a+9,y+4,1,1,bk)}if(p.md==0){R(a+4,y+8,3,1,ml);R(a+3,y+9,1,1,ml);R(a+7,y+9,1,1,ml)}else{R(a+4,y+8,3,1,ml);if(p.md==2){R(a+3,y+7,1,1,ml);R(a+7,y+7,1,1,ml)}}
 if(p.a<13){R(a+1,y+6,1,1,T('#e8907a'));R(a+9,y+6,1,1,T('#e8907a'))}if(!f&&p.a>24&&G.br==1)R(a+3,y+7,5,1,h);if(!f&&p.a>26&&G.br==2){R(a+1,y+8,9,2,h);R(a+4,y+8,3,1,ml)}
 if(p.a>=60?G.gl2:p.a>9&&G.gl){R(a+1,y+4,1,2,bk);R(a+4,y+5,3,1,bk);R(a+9,y+4,1,2,bk)}if(p.a>=75)R(a+13,g-10,1,10,T('#8a6a48'));
 if(p.me){R(cx,y-5-bob,1,1,'#7ff0e0');R(cx-1,y-6-bob,3,1,'#7ff0e0')}};
/* ภาพหน้าใหญ่ 32 x 36  ผู้หญิงผมยาว ขนตา ปากสี คอเรียว  ผู้ชายผมสั้น คิ้วหนา กรามเหลี่ยม บ่ากว้าง  เด็กหัวกลมตาโต  คนแก่ผมขาว แว่น ริ้วรอย */
function face(cv,p){const X=x;x=cv.getContext('2d');x.clearRect(0,0,32,36);const f=p.g=='f';R(0,0,32,36,p.pet?'#12384c':f?'#40305c':'#12405a');R(0,0,32,1,p.pet?'#1d4d64':f?'#5a4580':'#1d5a7a');
 if(p.pet){const c=p.pet=='แมว'?'#b9b2a8':'#c08a58',d=mix(c,'#3a2418',.4);if(p.pet=='แมว'){R(7,6,5,7,c);R(20,6,5,7,c);R(8,8,3,4,'#d89a8a');R(21,8,3,4,'#d89a8a')}else{R(4,10,5,13,d);R(23,10,5,13,d)}R(7,10,18,18,c);R(9,28,14,8,c);R(11,15,3,4,'#1a1216');R(18,15,3,4,'#1a1216');R(11,15,1,1,'#fff');R(18,15,1,1,'#fff');R(12,20,8,6,mix(c,'#ffffff',.45));R(15,20,2,2,'#3a2020');R(15,23,2,1,'#8a3a36');x=X;return}
 const G=gene(p),sk=SKIN[p.s],sd=mix(sk,'#5a2a1a',.25),hl=mix(sk,'#ffffff',.18),ol=p.a>=60,bb=p.a<3,ch=p.a<12,tn=p.a>=12&&p.a<19,h=ol?(p.a>=72?'#eef1f3':'#cfd4d8'):hairOf(p,G),hd=mix(h,'#000000',ol?.16:.3),hh=mix(h,'#ffffff',.2),bk='#1a1014',c=p.c,cd=mix(c,'#000000',.22),cl=mix(c,'#ffffff',.3),wh='#fbfaf5',lip=f&&!ch?(ol?'#b86a6a':'#c8465a'):'#8f4a40',md=p.md;
 const brow=(a,y,w,q)=>{R(a,y,w,f||ch?1:2,q)};
 /* ---- ทารกและเด็ก: หัวกลมใหญ่ ตัวเล็ก ---- */
 if(ch){const y=bb?9:8;
  R(bb?9:8,30,bb?14:16,6,c);R(bb?9:8,30,bb?14:16,1,cl);if(bb){R(12,30,8,4,'#f4f7f8');R(15,31,2,2,'#7fc4d0')}else{R(13,28,6,3,sd);if(f){R(8,33,16,3,cl)}else R(15,31,2,5,cl)}
  if(f&&!bb){const m=G.hs%3;if(m==0){R(1,13,5,10,h);R(26,13,5,10,h);R(2,22,3,3,hd);R(27,22,3,3,hd);R(4,12,3,3,'#ff7f9a');R(25,12,3,3,'#ff7f9a')}else if(m==1){R(4,8,24,19,hd)}else{R(2,5,6,6,h);R(24,5,6,6,h);R(3,4,4,1,h);R(25,4,4,1,h)}}
  R(6,y+2,20,17,sk);R(7,y,18,21,sk);R(9,y+21,14,1,sk);R(5,y+9,1,4,sk);R(26,y+9,1,4,sd);R(24,y+5,1,12,sd);
  if(bb){R(13,y-2,6,2,h);R(15,y-4,3,2,h);if(f){R(18,y-4,3,3,'#ff7f9a');R(22,y-4,3,3,'#ff7f9a');R(21,y-3,1,1,'#ffd0da')}}
  else{R(7,y-3,18,5,h);R(6,y-1,20,5,h);R(9,y-4,14,1,h);R(10,y-3,8,1,hh);if(f){R(6,y+3,3,8,h);R(23,y+3,3,8,h);R(8,y+3,16,G.fc?2:3,h);if(G.hs%3!=0){R(19,y-4,3,3,'#ff7f9a');R(23,y-4,3,3,'#ff7f9a');R(22,y-3,1,1,'#ffd0da')}}else{R(6,y+3,2,3,h);R(24,y+3,2,3,h);for(let i=0;i<5;i++)R(8+i*3.4,y+3,2,1+((i+G.hs)%2),h);if(G.hs%2)R(14,y-6,3,3,h)}}
  const e=y+9;if(!bb){brow(9,e-3,4,hd);brow(19,e-3,4,hd)}for(const a of[9,19]){R(a,e,4,5,wh);R(a+1,e,3,5,G.ey);R(a+1,e+1,2,3,'#0e0a0c');R(a+1,e,2,2,'#ffffff');R(a,e-1,4,1,bk)}if(f){R(8,e-1,1,1,bk);R(23,e-1,1,1,bk);R(8,e-2,1,1,bk);R(23,e-2,1,1,bk)}
  R(15,e+5,2,1,sd);R(7,e+6,3,2,'#f0988a');R(22,e+6,3,2,'#f0988a');
  const m=e+8;if(bb&&md){R(14,m,4,3,'#7fc4d0');R(15,m+1,2,1,'#e6f6f8')}else if(!md){R(14,m,4,1,lip);R(13,m+1,1,1,lip);R(18,m+1,1,1,lip)}else if(md==2){R(13,m-1,1,1,lip);R(18,m-1,1,1,lip);R(13,m,6,1,lip);R(14,m+1,4,1,'#d86a6a')}else R(14,m,4,1,lip);
  if(!bb&&p.a>8&&G.gl)gls(8,e-1,6,7);x=X;return}
 function gls(a,y,w,hq){const q=ol?'#5a4a30':'#20303a';for(const o of[a,32-a-w]){R(o,y,w,1,q);R(o,y+hq,w,1,q);R(o,y,1,hq,q);R(o+w-1,y,1,hq,q)}R(a+w,y+1,32-2*(a+w),1,q)}
 const y=6,st=ol?(p.a>=75?2:1):0;/* คนแก่ตัวเตี้ยลง */
 const O=y+st;
 if(f){
  /* ผมด้านหลัง: ยาวเสมอ ยกเว้นคนแก่ที่ม้วนมวย */
  const m=ol?'bun':['long','bob','bun','pony','curl','long'][G.hs];
  if(m=='long')R(5,O+4,22,26,hd);else if(m=='bob'){R(5,O+4,22,16,hd);R(6,O+20,20,1,hd)}else if(m=='pony'){R(24,O+5,5,17,hd);R(25,O+22,3,4,hd);R(23,O+4,3,3,'#ff7f9a')}else if(m=='curl'){R(4,O+2,24,20,hd);for(let i=0;i<5;i++){R(3+(i%2),O+3+i*4,3,3,h);R(26-(i%2),O+3+i*4,3,3,h)}}else{R(11,O-5,10,5,h);R(12,O-6,8,1,h);R(12,O-4,4,1,hh);if(!ol)R(11,O-1,10,1,'#ff7f9a')}
  /* คอเรียว ไหล่แคบ คอเสื้อวี */
  R(14,O+21,4,6,sd);R(7,O+26,18,10,c);R(5,O+28,22,8,c);R(24,O+28,3,8,cd);R(12,O+26,8,2,sk);R(13,O+28,6,1,sk);R(14,O+29,4,1,sk);R(15,O+30,2,1,sk);if(ol){R(9,O+27,14,1,cl);R(8,O+29,2,7,cl);R(22,O+29,2,7,cl)}else if(p.j!='lab')for(const[a,b]of[[12,27],[13,28],[14,29],[17,29],[18,28],[19,27]])R(a,O+b,1,1,'#ffe2a0');
  /* หน้าไข่ คางเรียว */
  R(8,O+3,16,13,sk);R(9,O+16,14,3,sk);R(10,O+19,12,1,sk);R(12,O+20,8,1,sk);R(13,O+21,6,1,sk);R(22,O+6,2,10,sd);R(7,O+9,1,3,sk);R(24,O+9,1,3,sd);
  if(m!='long'||tn){R(7,O+13,1,2,'#ffd76a');R(24,O+13,1,2,'#ffd76a')}
  /* ผมด้านหน้า */
  R(8,O-2,16,5,h);R(7,O,18,4,h);R(10,O-3,12,1,h);R(10,O-1,7,1,hh);
  if(m=='bun'){R(7,O+3,2,4,h);R(23,O+3,2,4,h);R(9,O+3,5,1,h);R(18,O+3,5,1,h)}else{const l=m=='long'?22:m=='bob'?15:m=='curl'?14:8;R(6,O+3,3,l,h);R(23,O+3,3,l,h);if(m=='bob'){R(8,O+16,1,2,h);R(23,O+16,1,2,h)}}
  if(!ol){if(G.fc==0)R(9,O+3,14,3,h);else if(G.fc==1){R(9,O+3,9,2,h);R(9,O+5,5,2,h)}else{R(9,O+3,4,3,h);R(19,O+3,4,3,h);R(9,O+6,2,1,h);R(21,O+6,2,1,h)}}
  const e=O+9;brow(9,e-2,5,ol?'#aab0b6':hd);brow(18,e-2,5,ol?'#aab0b6':hd);
  for(const a of[9,18]){R(a,e,5,3,wh);R(a+1,e,3,3,G.ey);R(a+2,e+1,1,1,'#0e0a0c');R(a+1,e,1,1,'#ffffff');R(a,e-1,5,1,bk)}R(8,e-1,1,1,bk);R(23,e-1,1,1,bk);R(8,e-2,1,1,bk);R(23,e-2,1,1,bk);
  R(16,e+4,1,2,sd);R(15,e+6,2,1,sd);R(9,e+5,3,2,mix(sk,'#e0605a',.36));R(20,e+5,3,2,mix(sk,'#e0605a',.36));
  const q=O+18;if(!md){R(14,q,4,1,lip);R(13,q+1,1,1,lip);R(18,q+1,1,1,lip)}else if(md==2){R(13,q-1,6,1,lip);R(14,q-1,4,1,'#ffffff');R(14,q,4,1,lip)}else{R(13,q-1,6,1,lip);R(14,q,4,1,mix(lip,'#ffffff',.2))}
 }else{
  const bald=ol&&G.bald||p.a>=50&&G.bald&&G.hs%2;
  /* คอหนา บ่ากว้าง */
  R(11,O+20,10,7,sd);R(3,O+27,26,9,c);R(1,O+29,30,7,c);R(26,O+29,5,7,cd);R(10,O+26,12,2,cl);R(13,O+28,6,1,cl);if(!tn&&!ol&&G.fc==0&&p.j!='lab'){R(15,O+28,2,8,'#26364a')}
  /* กรามเหลี่ยม */
  R(7,O+3,18,16,sk);R(8,O+19,16,2,sk);R(9,O+21,14,1,sk);R(5,O+9,2,4,sk);R(25,O+9,2,4,sd);R(23,O+6,2,13,sd);R(21,O+19,3,2,sd);
  if(bald){R(8,O+1,16,2,sk);R(10,O,12,1,sk);R(10,O+1,6,1,hl);R(5,O+4,2,6,h);R(25,O+4,2,6,h);R(7,O+4,1,3,h);R(24,O+4,1,3,h)}
  else{const s=G.hs;R(7,O-1,18,4,h);R(6,O+1,20,3,h);R(8,O-2,16,1,h);R(6,O+4,2,5,h);R(24,O+4,2,5,h);R(9,O-1,8,1,hh);if(s==0)R(8,O+4,16,1,h);if(s==1){R(8,O+4,11,2,h);R(8,O+6,4,1,h)}if(s==2)for(let i=0;i<6;i++){R(6+i*3.4,O-4+(i%2),2,3,h);R(8+i*2.8,O+4,2,1,h)}if(s==3){R(6,O-2,20,3,'#12405a');R(8,O+1,16,1,hd)}if(s==4){R(9,O-5,15,3,h);R(17,O+4,7,2,h);R(12,O-5,8,1,hh)}if(s==5){R(8,O+4,4,2,h);R(14,O+4,4,1,h);R(20,O+4,4,2,h)}}
  const e=O+10,bc=ol?'#b4babf':hd;R(8,e-3,6,2,bc);R(18,e-3,6,2,bc);if(!md){R(13,e-3,1,1,sk);R(18,e-3,1,1,sk);R(13,e-2,2,1,bc);R(17,e-2,2,1,bc)}
  for(const a of[9,19]){R(a,e,4,2,wh);R(a+1,e,2,2,G.ey);R(a+2,e,1,1,'#0e0a0c');R(a+1,e,1,1,'#ffffff');R(a,e-1,4,1,mix(sd,'#000000',.45))}
  R(15,e+1,3,4,hl);R(17,e+2,1,4,sd);R(14,e+5,4,1,sd);if(G.nz==2)R(18,e+5,1,1,sd);
  const q=O+18;if(!md){R(13,q,6,1,lip);R(12,q+1,1,1,lip);R(19,q+1,1,1,lip)}else if(md==2){R(12,q-1,8,1,lip);R(13,q-1,6,1,'#ffffff');R(13,q,6,1,lip)}else R(12,q,8,1,lip);
  const br=tn?0:G.br;if(br==1||ol&&br==4){R(11,q-2,10,1,h);R(10,q-1,2,1,h);R(20,q-1,2,1,h)}else if(br==2){R(7,O+14,2,7,h);R(23,O+14,2,7,h);R(8,O+20,16,2,h);R(10,O+22,12,1,h);R(11,q-2,10,1,h);R(10,q-2,1,3,h);R(21,q-2,1,3,h)}else if(!tn&&!ol){R(9,O+19,14,2,mix(sk,h,.2));R(12,q,8,1,lip)}
 }
 /* ริ้วรอยและแว่น */
 if(p.a>=45){const e=O+(f?9:10);R(9,e+4,3,1,sd);R(20,e+4,3,1,mix(sd,'#000000',.1));if(ol){R(10,O+(f?5:6),12,1,sd);R(10,O+16,1,3,sd);R(21,O+16,1,3,mix(sd,'#000000',.12));R(8,e+2,1,1,sd);R(23,e+2,1,1,sd)}if(p.a>=72){R(11,O+(f?3:4),10,1,sd);R(12,O+20,1,1,sd);R(19,O+20,1,1,sd)}}
 if(ol?G.gl2||p.a>74:G.gl)gls(8,O+(f?8:9),7,f?5:4);
 if(p.j=='lab'||p.j=='doc'||p.j=='pharm'||p.j=='vet'){R(f?5:2,O+29,6,7,'#eef4f6');R(f?21:24,O+29,6,7,'#dfe8ec');R(f?10:8,O+28,2,8,'#eef4f6');R(f?20:22,O+28,2,8,'#dfe8ec');if(p.j=='doc'){R(12,O+28,1,5,'#33434f');R(19,O+28,1,4,'#33434f');R(18,O+32,3,2,'#9fb0b8')}}
 x=X}
const beast=(a,g,L)=>{if(cat){const T=c=>mix(c,'#0a1626',(1-L)*.6),b=Math.floor(t*1.5)%2;R(a,g-3,4,2,T('#b9b2a8'));R(a+3,g-5,3,3,T('#b9b2a8'));R(a+3,g-6,1,1,T('#b9b2a8'));R(a+5,g-6,1,1,T('#b9b2a8'));R(a,g-1,1,1,T('#8f887e'));R(a+3,g-1,1,1,T('#8f887e'));R(a-1,g-6-b,1,4,T('#8f887e'));return}const T=c=>mix(c,'#0a1626',(1-L)*.6),b=Math.floor(t*3)%2;R(a,g-3,5,2,T('#c08a58'));R(a+4,g-5,3,3,T('#c08a58'));R(a+4,g-6,1,1,T('#8a5a38'));R(a,g-1,1,1,T('#8a5a38'));R(a+4,g-1,1,1,T('#8a5a38'));R(a-1,g-4-b,1,2,T('#8a5a38'))};
/* พาหนะของผู้เล่น */
const ride=(k,a,g,L)=>{const T=c=>mix(c,'#0a1626',(1-L)*.6),w=(b,r=4)=>{R(b,g-r,r,r,T('#14181c'));R(b+1,g-r+1,r-2,r-2,T('#8a969c'))},car=(c,l,h)=>{R(a,g-7,l,5,T(c));R(a,g-4,l,1,T(mix(c,'#000000',.25)));R(a+4,g-7-h,l-10,h,T(c));R(a+5,g-6-h,(l-12)/2,h-1,T('#a8d4e0'));R(a+6+(l-12)/2,g-6-h,(l-12)/2-1,h-1,T('#a8d4e0'));R(a+l-1,g-6,1,2,T('#ffe08a'));R(a,g-6,1,2,T('#e05a5a'));w(a+3);w(a+l-7)};
 if(k=='bike'){w(a);w(a+9);R(a+2,g-6,9,1,T('#e0705a'));R(a+3,g-8,1,4,T('#e0705a'));R(a+10,g-9,1,6,T('#e0705a'));R(a+2,g-9,3,1,T('#14181c'));R(a+9,g-10,3,1,T('#14181c'))}
 else if(k=='moto'){w(a,5);w(a+11,5);R(a+3,g-8,9,4,T('#d8483a'));R(a+1,g-9,6,2,T('#14181c'));R(a+12,g-11,1,7,T('#8a969c'));R(a+10,g-12,3,1,T('#14181c'));R(a+13,g-9,2,2,T('#ffe08a'))}
 else if(k=='pick'){R(a,g-8,25,5,T('#4a7ab0'));R(a+13,g-13,9,5,T('#4a7ab0'));R(a+15,g-12,6,4,T('#a8d4e0'));R(a+1,g-9,12,1,T('#33567c'));R(a+24,g-7,1,2,T('#ffe08a'));w(a+3,5);w(a+18,5)}
 else if(k=='van'){R(a,g-15,28,12,T('#ece8dc'));R(a,g-9,28,2,T('#d8784a'));R(a+3,g-13,5,3,T('#a8d4e0'));R(a+11,g-13,5,3,T('#a8d4e0'));R(a+22,g-13,5,4,T('#a8d4e0'));R(a+27,g-6,1,2,T('#ffe08a'));w(a+3,5);w(a+20,5)}
 else if(k=='horse'){R(a+2,g-9,11,5,T('#8a5a38'));R(a+11,g-14,4,7,T('#8a5a38'));R(a+13,g-14,5,3,T('#8a5a38'));R(a+10,g-14,1,6,T('#3a2418'));R(a,g-9,2,6,T('#3a2418'));for(const i of[3,5,9,11])R(a+i,g-4,1,4,T('#6a4228'));R(a+15,g-13,1,1,T('#14181c'))}
 else car({used:'#a89a7a',car:'#c8443a',ev:'#e6eef0',lux:'#1c2026'}[k]||'#c8443a',k=='lux'?27:23,k=='lux'?4:5)};
/* ฉากเต็ม: o={age,bio,hs,seed,city,people,pet,f?} */
function scene(cv,o,time){
 t=time;const bw=cv.clientWidth,bh=cv.clientHeight;if(!bw||!bh)return;const u=Math.max(2,Math.round(Math.min(bw/190,bh/78)));W=Math.ceil(bw/u);H=Math.ceil(bh/u);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}x=cv.getContext('2d');
 const f=o.f??Math.min(1,o.age/88),S=sky(f),dark=f>.7?Math.min(1,(f-.7)/.2):f<.06?.45:0,L=1-dark*.5-.12,g=H-Math.max(9,Math.round(H*.13)),r=rnd(o.seed+7),b=o.bio;
 for(let y=0;y<g;y++){const p=y/g*3,i=Math.min(2,Math.floor(p)),q=Math.floor((p-i)*7)/7;R(0,y,W,1,mix(S[i],S[i+1],q))}
 if(dark>.2)for(let i=0;i<W*.45;i++){const a=r()*W,y=r()*g*.7;if((Math.floor(t*1.3+i*1.7))%9)R(a,y,1,1,`rgba(235,245,255,${dark*(.35+r()*.6)})`)}
 /* ดวงอาทิตย์หรือดวงจันทร์ */
 const sun=f<.8,px=W*(sun?.12+f*.95:.78),py=sun?g*(.62-Math.sin(Math.min(1,f/.8)*Math.PI)*.42):g*.22,sc=sun?(f>.6||f<.1?'#ffcf8a':'#fff0c0'):'#e6edf0';
 R(px-3,py-4,7,9,sc);R(px-4,py-3,9,7,sc);if(!sun)R(px+1,py-3,3,3,'#cfd9de');
 for(let i=0;i<4;i++){const a=(r()*W+t*(.5+r()*.6))%(W+30)-20,y=g*(.12+r()*.3),w=10+r()*14,c=`rgba(255,255,255,${.1+.1*(1-dark)})`;R(a,y,w,2,c);R(a+3,y-1,w*.55,1,c)}
 const M=(c,k)=>mix(c,S[2],k);
 if(/mountain|highland|snowpeak/.test(b)){ridge(r,g+2,H*(b=='snowpeak'?.72:.5),26,M('#3a5a70',.45),b=='snowpeak'||b=='mountain'?M('#e8f2f5',.2):0);ridge(r,g+2,H*.28,18,M('#2f5a50',.2))}
 else if(b=='volcano'){for(let i=0;i<W;i++){const d=Math.abs(i-W*.68),h=Math.max(0,H*.55-d*.75);if(h>0)R(i,g-Math.min(h,H*.48),1,h,M('#40566a',.3))}R(W*.68-2+Math.sin(t)*1,g-H*.48-5,5,4,'rgba(230,230,235,.35)');R(W*.68+1,g-H*.48-9,7,3,'rgba(230,230,235,.22)');ridge(r,g+2,H*.2,16,M('#2f6048',.15))}
 else if(b=='desert'){ridge(r,g+2,H*.2,34,M('#b98f62',.35));ridge(r,g+2,H*.11,24,M('#a87f52',.15))}
 else if(b=='coast'){R(0,g-H*.16,W,H*.2,M('#2a7a8c',.2));for(let i=0;i<16;i++)R((r()*W+t*2)%W,g-H*.15+r()*H*.14,4,1,'rgba(230,250,255,.35)')}
 else ridge(r,g+2,H*(b=='steppe'||b=='plain'?.09:.17),22,M(mix(GR[b]||'#4a7a4a','#1d3a44',.35),.3));
 /* เมืองไกล ๆ */
 if(o.city)for(let a=-2;a<W;){const w=7+r()*8,h=H*(.16+r()*.34),c=M('#33485a',.25);R(a,g-h,w,h,c);for(let yy=g-h+2;yy<g-2;yy+=4)for(let xx=a+1;xx<a+w-2;xx+=3)if(r()>.45)R(xx,yy,1,2,dark>.15?`rgba(255,213,138,${.35+dark*.5})`:'rgba(220,240,245,.4)');a+=w+1+r()*3}
 if(o.ruin)ruins(r,g,L,o.ruin);let G=o.gr||GR[b]||'#4a7a4a';G=mix(G,'#0a1626',1-L);R(0,g,W,H-g,G);R(0,g,W,1,mix(G,'#ffffff',.14));for(let i=0;i<W*.5;i++)R(r()*W,g+2+r()*(H-g),2,1,mix(G,r()>.5?'#000000':'#ffffff',.09));
 if(b=='rice')for(let i=0;i<W*.55;i+=3)if(i<W*.42||i>W*.9)R(i+(Math.floor(t*1.2+i)%5==0?1:0),g-2,1,2,mix('#7ab05a','#0a1626',1-L));
 const K={rice:'palm',tropic:'palm',coast:'palm',desert:'cactus',savanna:'acacia',mountain:'pine',snowpeak:'pine',snow:'pine',highland:'round',volcano:'palm'}[b]||'round';
 for(let i=0;i<Math.max(3,W/42);i++){const a=r()*W;if(a>W*.12&&a<W*.72)continue;tree(K,Math.floor(a),g+1,r,L)}
 if(o.an)herdPix(o.an,g,L,r);if(o.camp)camp(o,g,L,dark);else house(o.hs,Math.floor(W*.13),g+1,L,dark>.1||f<.08);
 if(o.veh)ride(o.veh,Math.floor(W*(W>150?.76:.72)),g+3,L);const P=o.people,sp=P.length>5?12:14,x0=Math.floor(Math.min(W-P.length*sp-10,Math.max(W*.28,W*.6-P.length*sp/2)));cat=o.petK=='แมว';P.forEach((p,i)=>man(x0+i*sp,H-1-(i%2)*2,p,L));if(o.pet)beast(x0+P.length*sp+1,H-2,L);
 if(b=='snow'||b=='temperate'&&o.age%4==3)for(let i=0;i<W*.25;i++)R((r()*W+Math.sin(t+i)*2+W)%W,(r()*H+t*(5+r()*5))%H,1,1,'rgba(240,250,255,.7)');
 if((b=='tropic'||b=='rice'||b=='coast')&&o.age%6==5)for(let i=0;i<W*.2;i++)R(r()*W,(r()*H+t*60)%H,1,3,'rgba(190,220,235,.35)');
}
/* แผนที่โลกแบบจุดแสง */
const bits=LAND.split('').map(c=>parseInt(c,16).toString(2).padStart(4,'0')).join(''),MW=128,MH=58;
const spot=c=>[((c.lon+170+360)%360)/350*MW,(78-c.lat)/132*MH];
function world(cv,time,sel,scan){
 const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const d=Math.min(2,window.devicePixelRatio||1);if(cv.width!=w*d){cv.width=w*d;cv.height=h*d}else if(cv.height!=h*d)cv.height=h*d;x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
 const u=Math.min(w/MW,h/MH),ox=(w-u*MW)/2,oy=(h-u*MH)/2,s=u*.62;
 for(let j=0;j<MH;j++)for(let i=0;i<MW;i++)if(bits[j*MW+i]=='1'){const q=.5+.5*Math.sin(time*.8+i*.21+j*.33);x.fillStyle=`rgba(111,196,206,${.22+q*.16})`;x.fillRect(ox+i*u,oy+j*u,s,s)}
 const ks=Object.keys(C);ks.forEach((k,i)=>{const[a,b]=spot(C[k]),tw=.5+.5*Math.sin(time*1.7+i*2.1),on=sel==k;if(sel&&!on&&!scan)return;x.fillStyle=`rgba(255,214,140,${.35+tw*.5})`;const z=Math.max(2,u*.9);x.fillRect(ox+a*u-z/2,oy+b*u-z/2,z,z)});
 if(sel){const[a,b]=spot(C[sel]||sel),X=ox+a*u,Y=oy+b*u;if(!scan){for(let i=0;i<3;i++){const p=(time*.45+i/3)%1;x.strokeStyle=`rgba(255,214,140,${(1-p)*.8})`;x.lineWidth=1.5;x.beginPath();x.arc(X,Y,4+p*26,0,7);x.stroke()}}x.fillStyle='#ffe2a6';x.beginPath();x.arc(X,Y,scan?3:4.5,0,7);x.fill()}
}
/* ฝูงสัตว์ของคนเร่ร่อน */
const herdPix=(k,g,L,r)=>{const T=c=>mix(c,'#0a1626',1-L),n=k=='camel'?3:k=='goat'?6:4;for(let i=0;i<n;i++){const a=Math.floor(W*.3+(i*W*.42/n)+r()*6),y=g-1-Math.floor(r()*2),b=Math.floor(t*.7+i*1.3)%4==0?1:0;
 if(k=='camel'){R(a,y-7,8,4,T('#c49a62'));R(a+3,y-9,3,2,T('#c49a62'));R(a+8,y-10,2,6,T('#c49a62'));R(a+9,y-11,3,2,T('#c49a62'));for(const d of[0,2,5,7])R(a+d,y-3,1,4,T('#9a7444'))}
 else if(k=='deer'){R(a,y-5,7,3,T('#9a8674'));R(a+6,y-7+b,3,2,T('#b8a694'));R(a+6,y-10+b,1,3,T('#6b5444'));R(a+8,y-10+b,1,3,T('#6b5444'));R(a+5,y-10+b,1,1,T('#6b5444'));R(a+9,y-10+b,1,1,T('#6b5444'));for(const d of[0,2,4,6])R(a+d,y-2,1,3,T('#6b5a4c'))}
 else if(k=='yak'){R(a,y-6,9,5,T('#33292a'));R(a+8,y-6+b,3,3,T('#3e3233'));R(a+8,y-8+b,1,2,T('#d8d0c0'));R(a+11,y-8+b,1,2,T('#d8d0c0'));R(a,y-1,9,2,T('#241d1e'))}
 else if(k=='cow'){R(a,y-6,8,4,T(i%2?'#8a4a34':'#d8cabb'));R(a+7,y-7+b,3,3,T(i%2?'#8a4a34':'#c9b9a8'));R(a+7,y-10+b,1,3,T('#ece4d4'));R(a+10,y-10+b,1,3,T('#ece4d4'));for(const d of[0,2,5,7])R(a+d,y-2,1,3,T('#5e3a2c'))}
 else{R(a,y-4,5,3,T(i%3?'#eee8dc':'#4a3c34'));R(a+4,y-5+b,2,2,T(i%3?'#d8cfc0':'#3a2e28'));R(a,y-1,1,2,T('#5a4a40'));R(a+4,y-1,1,2,T('#5a4a40'))}}};
/* ---------- ฉากเอาตัวรอด ---------- */
const flame=(a,g)=>{const k=Math.floor(t*7)%3;R(a-3,g-1,7,1,'#5a4030');R(a-2,g-4-k%2,4,4,'#e8742a');R(a-1,g-6-k,2,4,'#ffb040');R(a,g-3,1,2,'#fff0b0');x.fillStyle='rgba(255,170,70,.13)';x.beginPath();x.arc(a,g-4,15+k,0,7);x.fill()};
/* ที่พัก ไฟ สัญญาณ และทางออก */
const camp=(o,g,L)=>{const T=c=>mix(c,'#0a1626',1-L),a=Math.floor(W*.09),s=o.sh,w=o.k=='sno'?'#dfeaf0':o.k=='des'||o.k=='war'?'#b89a70':'#7f7040',d=mix(w,'#000000',.25);
 if(s==1){for(let i=0;i<9;i++)R(a+i*1.6,g-1-i,13-i*1.2,1,T(i%2?w:d))}
 else if(s>=2){const z=Math.min(5,s),W0=13+z*3,h0=5+z*2;R(a+1,g-h0,W0,h0,T(d));for(let i=0;i<4+z;i++)R(a-1+i*1.5,g-h0-i,W0+4-i*3,1,T(i%2?w:mix(w,'#ffffff',.12)));R(a+W0/2-1,g-Math.min(8,h0-1),4,Math.min(8,h0-1),T('#2a1c18'));if(z>=4)R(a+3,g-h0+3,3,3,'#ffd58a')}
 if(o.fire>0)flame(Math.floor(W*.33),g+3);
 if(o.sig>12){const b=Math.floor(W*.86),k=Math.floor(t*4)%2;R(b,g-17,1,18,T('#6b4a34'));R(b+1,g-17,6+k,4,'#ff6a4a')}
 if(o.esc>12){const b=Math.floor(W*.74),n=Math.ceil(o.esc/20);if(o.k=='isl'){for(let i=0;i<n;i++)R(b,g+3-i*.0+i%2,14,1,T('#8a6040'));R(b,g+1,4+n*2,2,T('#9a7050'));if(o.esc>70){R(b+6,g-10,1,11,T('#6b4a34'));R(b+7,g-9,6,7,T('#e8dcc0'))}}else if(o.k=='cit'){R(b-2,g-4,17,5,T('#a04a3a'));R(b+1,g-8,10,4,T('#8a3a2e'));R(b+2,g-7,3,3,T('#a8c8d0'));R(b,g,3,3,'#15151a');R(b+10,g,3,3,'#15151a')}else{R(b,g-5,6,7,T('#a0522d'));R(b+1,g-7,4,2,T('#7a3e22'))}}};
const ruins=(r,g,L,m)=>{const T=c=>mix(c,'#0a1626',1-L);for(let a=-3;a<W;){const w=11+r()*12,h=H*(.2+r()*.32),c=T(m=='war'?'#6f665e':'#4a5866');for(let i=0;i<w;i++){const k=m=='war'?Math.floor(r()*r()*h*.55):0;R(a+i,g-h+k,1,h-k,c)}for(let y=g-h*.7;y<g-3;y+=5)for(let i=a+2;i<a+w-2;i+=4)if(r()>.3)R(i,y,2,3,T(m=='war'?'#2c2a2e':'#1c2830'));if(m!='war')for(let i=0;i<3;i++)R(a+r()*w,g-r()*h*.8,2,3,T('#3f7a4a'));a+=w+2+r()*5}};
function surv(cv,o,time){const k=o.k,B={isl:['coast'],jun:['tropic'],sno:['snowpeak','#d6e3ea'],des:['desert'],war:['plain','#6a655c'],cit:['plain','#4d5a50']}[k];
 if(B){scene(cv,{age:30,f:o.f,bio:B[0],gr:B[1],seed:o.seed,city:0,people:o.people,pet:o.dog,petK:'หมา',camp:1,ruin:k=='war'?'war':k=='cit'?'cit':'',k,sh:o.sh,fire:o.fire,sig:o.sig,esc:o.esc},time);
  if(k=='sno')for(let i=0;i<W*.3;i++){const r=rnd(i+9);R((r()*W+Math.sin(time+i)*3+time*3+W*9)%W,(r()*H+time*(6+r()*6))%H,1,1,'rgba(245,250,255,.8)')}
  if(k=='jun'){const r=rnd(o.seed+3);for(let i=0;i<9;i++){const a=r()*W;R(a,0,1,H*(.1+r()*.25),'#1f4a34')}}return}
 t=time;const bw=cv.clientWidth,bh=cv.clientHeight;if(!bw||!bh)return;const u=Math.max(2,Math.round(Math.min(bw/190,bh/78)));W=Math.ceil(bw/u);H=Math.ceil(bh/u);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}x=cv.getContext('2d');const r=rnd(o.seed+7),P=o.people;cat=0;
 if(k=='cav'){R(0,0,W,H,'#0b1119');const g=H-10;for(let i=0;i<W;i+=2){R(i,0,2,H*(.12+.1*Math.sin(i*.13+o.seed)+r()*.05),'#1c2733');R(i,g+Math.sin(i*.21)*1.5,2,H,'#26323c')}for(let i=0;i<W/9;i++){const a=r()*W,h=6+r()*H*.28;for(let j=0;j<h;j++)R(a-(1-j/h)*2.5,H*.12+j,(1-j/h)*5,1,'#26333f');if(r()>.55)R(a,(H*.12+h+(t*22+i*17)%(H*.6)),1,2,'#6fc4e0')}
  R(W*.7,g+3,W*.3,4,'#1d4a5c');for(let i=0;i<6;i++)R(W*.72+(i*11+t*5)%(W*.26),g+4+i%3,4,1,'#4a8a9c');for(let i=0;i<10;i++)R(r()*W,H*.2+r()*H*.5,1,1,`rgba(110,230,200,${.3+.3*Math.sin(t*2+i)})`);
  const n=P.length,x0=Math.floor(W*.5-n*7);if(o.sh)R(x0-14,g-3,n*14+20,3,'#33424e');const a=x0+n*7;const q=x.createRadialGradient(a,g-12,3,a,g-12,46);q.addColorStop(0,'rgba(255,214,140,.34)');q.addColorStop(1,'rgba(255,214,140,0)');x.fillStyle=q;x.fillRect(0,0,W,H);if(o.esc>12){const z=2+o.esc/14;R(W*.9-z/2,H*.34-z/2,z,z,'#cfeaf0');x.fillStyle='rgba(200,235,240,.1)';x.beginPath();x.moveTo(W*.9,H*.34);x.lineTo(W*.72,g);x.lineTo(W*.84,g);x.fill()}
  P.forEach((p,i)=>man(x0+i*14,g+(o.sh?-3:0),p,.9));if(o.dog)beast(x0+n*14+1,g+(o.sh?-3:0),.9);return}
 /* กลางทะเล */
 const f=o.f,S=sky(f),dk=f>.7?Math.min(1,(f-.7)/.2):0,L=1-dk*.5-.08,h=Math.floor(H*.5);for(let y=0;y<h;y++){const p=y/h*3,i=Math.min(2,Math.floor(p)),q=Math.floor((p-i)*7)/7;R(0,y,W,1,mix(S[i],S[i+1],q))}if(dk>.2)for(let i=0;i<W*.4;i++)R(r()*W,r()*h*.8,1,1,`rgba(235,245,255,${dk*.7})`);
 const px=W*(.12+f*.85),py=h*(.8-Math.sin(Math.min(1,f/.8)*Math.PI)*.6);if(f<.82){R(px-3,py-4,7,9,'#ffe2a0');R(px-4,py-3,9,7,'#ffe2a0')}else R(W*.76,h*.25,7,7,'#e6edf0');
 for(let y=h;y<H;y++)R(0,y,W,1,mix(mix('#2f7f95','#0b2f48',(y-h)/(H-h)),'#0a1626',1-L));for(let i=0;i<W*.5;i++){const y=h+r()*(H-h);R((r()*W+t*(2+y*.06))%W,y,3+r()*5,1,'rgba(220,245,250,.22)')}
 const n=P.length,rw=Math.max(34,n*14+(o.dog?10:0)+14),x0=Math.floor(W*.5-rw/2),b=Math.sin(t*1.3)*2,g=Math.floor(H*.8+b);R(x0,g,rw,4,'#e8742a');R(x0+2,g+4,rw-4,2,'#a84a1c');R(x0,g,rw,1,'#ffa860');
 if(o.sh){const z=12+o.sh*2;R(x0+2,g-24,1,24,'#6b4a34');R(x0+z+2,g-24,1,24,'#6b4a34');for(let i=0;i<3;i++)R(x0,g-26+i,z+5,1,i%2?'#e8dcc0':'#c9b890')}if(o.esc>12){R(x0+rw-6,g-28,1,28,'#6b4a34');const s=o.esc/100*14;for(let i=0;i<18;i++)R(x0+rw-5,g-26+i,s*Math.sin(i/18*3.1),1,'#f2ead6')}else if(o.sig>12){R(x0+rw-4,g-16,1,16,'#6b4a34');R(x0+rw-3,g-16,6,4,'#ff6a4a')}
 P.forEach((p,i)=>man(x0+6+i*14,g+1,p,L));if(o.dog)beast(x0+8+n*14,g+1,L);for(let i=0;i<rw+12;i+=3)R(x0-6+i,g+5+Math.round(Math.sin(t*2+i)),3,2,mix('#3f93a8','#0a1626',1-L))}
return{scene,world,face,surv}})();
