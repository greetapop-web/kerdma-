/* ภาพพิกเซล วาดเองทั้งหมดด้วยโค้ด  ท้องฟ้าค่อย ๆ เปลี่ยนตามอายุ: รุ่งเช้าตอนเด็ก กลางวันตอนหนุ่มสาว พลบค่ำตอนแก่ */
const PIX=(()=>{
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const rnd=s=>{let a=s*2654435761>>>0||1;return()=>((a^=a<<13,a^=a>>>17,a^=a<<5,a>>>=0)/4294967296)};
const SKY=[[0,['#152741','#3d5270','#8a7f94','#d9a48c']],[.14,['#1f4a66','#3f7c93','#86b3b5','#dcd9bd']],[.42,['#1d5a78','#3b8aa1','#74b3b9','#b9dcd3']],[.62,['#27486b','#5b7690','#b19a8f','#ecc188']],[.76,['#2a2348','#66406a','#b3596a','#eb9a5c']],[.88,['#0d1630','#1f2c50','#3f4a72','#7a6a86']],[1,['#050d1b','#0a1a30','#123049','#1f4a5c']]];
const sky=f=>{let i=0;while(i<SKY.length-2&&SKY[i+1][0]<f)i++;const[a,A]=SKY[i],[b,B]=SKY[i+1],t=Math.max(0,Math.min(1,(f-a)/(b-a)));return A.map((c,j)=>mix(c,B[j],t))};
const SKIN=['#f1cdb0','#e3b48c','#cf9a6e','#b27a50','#8a5a3c','#633f2c'],HAIR=['#17131a','#2a1c18','#4a3020','#8a5c30'];
let W=200,H=90,x,t=0,cat=0;const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
const GR={rice:'#3f7a4a',tropic:'#2f6b45',desert:'#b08a5a',savanna:'#9a8a4a',mountain:'#4a7550',highland:'#5f8050',snowpeak:'#5f7a55',temperate:'#4a7a4a',snow:'#c9d8e0',steppe:'#8f9a5a',plain:'#8a9a50',coast:'#c9b07a',volcano:'#3f7048'};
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
 else if(k=='brick'){R(a,g-14,25,14,T('#a8674e'));for(let j=0;j<4;j++)R(a,g-12+j*3,25,1,T('#985a44'));for(let i=0;i<5;i++)R(a-2+i*2,g-15-i,29-i*4,1,T('#6b4048'));R(a+4,g-10,4,4,w);R(a+17,g-10,4,4,w);R(a+11,g-8,4,8,T('#4a3028'))}
 else{R(a,g-14,25,14,T('#cfc4b0'));for(let i=0;i<7;i++)R(a-2+i*2,g-15-i,29-i*4,1,T('#4f6070'));R(a+18,g-24,3,6,T('#8a6a5a'));R(a+4,g-10,4,4,w);R(a+16,g-10,4,4,w);R(a+10,g-8,4,8,T('#5a4a44'))}};
/* คน: อายุ เพศ สีผิว สีเสื้อ */
const man=(a,g,p,L)=>{const T=c=>mix(c,'#0a1626',(1-L)*.6),sk=T(SKIN[p.s]),h=p.a>=62?T('#d5dade'):p.a>=50?T('#77747a'):T(HAIR[p.h||0]),bob=Math.floor(t*1.6+a)%2,c=T(p.c),d=T(mix(p.c,'#000000',.25));
 if(p.a<1){R(a,g-3,5,3,c);R(a+4,g-4,2,2,sk);return}
 const k=p.a<4?0:p.a<9?1:p.a<14?2:3,bh=[2,3,4,5][k],lh=[1,2,3,4][k],y=g-lh-bh-4,s=p.a>=75?1:0;
 R(a,g-lh,1,lh,T('#26364a'));R(a+2,g-lh,1,lh,T('#26364a'));
 if(p.g=='f'&&k)R(a-.5,g-lh-1,4,2,d);
 R(a,y+4,3,bh,c);R(a+2,y+4,1,bh,d);R(a-1,y+4+(bob&&k?0:1),1,Math.max(1,bh-2),sk);R(a+3,y+5,1,Math.max(1,bh-2),sk);
 R(a+s,y+1,3,3,sk);R(a+s,y,3,1,h);R(a-1+s,y+1,1,p.g=='f'?4:1,h);if(p.g=='f')R(a+3+s,y+1,1,3,h);
 if(p.a>=75)R(a+5,g-5,1,5,T('#7a5a40'));
 if(p.me){R(a+1,y-4-bob,1,1,'#7ff0e0');R(a,y-5-bob,3,1,'#7ff0e0')}};
const beast=(a,g,L)=>{if(cat){const T=c=>mix(c,'#0a1626',(1-L)*.6),b=Math.floor(t*1.5)%2;R(a,g-3,4,2,T('#b9b2a8'));R(a+3,g-5,3,3,T('#b9b2a8'));R(a+3,g-6,1,1,T('#b9b2a8'));R(a+5,g-6,1,1,T('#b9b2a8'));R(a,g-1,1,1,T('#8f887e'));R(a+3,g-1,1,1,T('#8f887e'));R(a-1,g-6-b,1,4,T('#8f887e'));return}const T=c=>mix(c,'#0a1626',(1-L)*.6),b=Math.floor(t*3)%2;R(a,g-3,5,2,T('#c08a58'));R(a+4,g-5,3,3,T('#c08a58'));R(a+4,g-6,1,1,T('#8a5a38'));R(a,g-1,1,1,T('#8a5a38'));R(a+4,g-1,1,1,T('#8a5a38'));R(a-1,g-4-b,1,2,T('#8a5a38'))};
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
 let G=GR[b]||'#4a7a4a';G=mix(G,'#0a1626',1-L);R(0,g,W,H-g,G);R(0,g,W,1,mix(G,'#ffffff',.14));for(let i=0;i<W*.5;i++)R(r()*W,g+2+r()*(H-g),2,1,mix(G,r()>.5?'#000000':'#ffffff',.09));
 if(b=='rice')for(let i=0;i<W*.55;i+=3)if(i<W*.42||i>W*.9)R(i+(Math.floor(t*1.2+i)%5==0?1:0),g-2,1,2,mix('#7ab05a','#0a1626',1-L));
 const K={rice:'palm',tropic:'palm',coast:'palm',desert:'cactus',savanna:'acacia',mountain:'pine',snowpeak:'pine',snow:'pine',highland:'round',volcano:'palm'}[b]||'round';
 for(let i=0;i<Math.max(3,W/42);i++){const a=r()*W;if(a>W*.12&&a<W*.72)continue;tree(K,Math.floor(a),g+1,r,L)}
 house(o.hs,Math.floor(W*.13),g+1,L,dark>.1||f<.08);
 const P=o.people,sp=8,x0=Math.floor(W*.55-P.length*sp/2);P.forEach((p,i)=>man(x0+i*sp,g+4+(i%2),p,L));cat=o.petK=='แมว';if(o.pet)beast(x0+P.length*sp+1,g+5,L);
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
return{scene,world}})();
