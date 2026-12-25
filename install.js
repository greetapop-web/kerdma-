/* วิธีติดตั้งบนหน้าจอโฮม แสดงเฉพาะตอนเปิดผ่านเบราว์เซอร์ */
{
let ask;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;const b=document.getElementById('addapp');if(b)b.hidden=false});
document.addEventListener('click',e=>{if(e.target.closest('#addapp')&&ask){ask.prompt();ask=null}});
const phone=x=>`<svg viewBox="0 0 150 190" aria-hidden="true"><rect x="25" y="4" width="100" height="182" rx="16" fill="#2a1622"/><rect x="31" y="12" width="88" height="166" rx="10" fill="#fff"/>${x}</svg>`;
const share='<path d="M75 150v-22m-8 7l8-8l8 8M64 143h-4v17h30v-17h-4" fill="none" stroke="#0b6664" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
const baby=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-20" y="-20" width="40" height="40" rx="9" fill="#ffb81c"/><circle r="13" fill="#e9b088"/><circle cx="-5" r="2" fill="#2a1c22"/><circle cx="5" r="2" fill="#2a1c22"/><path d="M-4 5q4 5 8 0z" fill="#8c3a3a"/></g>`;
const step=(n,p,t)=>`<li>${phone(p)}<p><b>${n}.</b> ${t}</p></li>`;
window.INSTALL=()=>{
 if(navigator.standalone||matchMedia('(display-mode:standalone)').matches)return'';
 return `<section class="ins"><h3>ติดตั้งไว้บนหน้าจอโฮม</h3><p>เล่นเต็มจอ และเล่นได้แม้ไม่มีเน็ต แนะนำให้ติดตั้งก่อนเริ่มเล่น เพราะบน iPhone กับ iPad เซฟในเบราว์เซอร์กับเซฟในแอปแยกกัน</p><button class="go" id="addapp" ${ask?'':'hidden'}>ติดตั้งเกม</button><ol>${
 step(1,'<rect x="37" y="22" width="76" height="60" rx="6" fill="#8edcf0"/><rect x="37" y="90" width="76" height="8" rx="4" fill="#d9c9d1"/><rect x="37" y="104" width="50" height="8" rx="4" fill="#d9c9d1"/><circle cx="75" cy="144" r="24" fill="#fff3d1" stroke="#ffb81c" stroke-width="3"/>'+share,'เปิดหน้านี้ใน Safari แล้วแตะปุ่มแชร์ (iPad ปุ่มอยู่ด้านบน บางรุ่นต้องแตะปุ่มสามจุดก่อน)')+
 step(2,'<rect x="37" y="34" width="76" height="22" rx="6" fill="#eee4e9"/><rect x="37" y="62" width="76" height="22" rx="6" fill="#eee4e9"/><rect x="35" y="90" width="80" height="28" rx="7" fill="#fff3d1" stroke="#ffb81c" stroke-width="3"/><path d="M99 98v12m-6-6h12" stroke="#0b6664" stroke-width="3.5" stroke-linecap="round"/><rect x="43" y="101" width="38" height="6" rx="3" fill="#5d4653"/><rect x="37" y="124" width="76" height="22" rx="6" fill="#eee4e9"/>','เลื่อนลงมา แล้วเลือก “เพิ่มไปยังหน้าจอโฮม”')+
 step(3,[[52,40],[75,40],[98,40],[52,66],[75,66]].map(([x,y])=>`<rect x="${x-8}" y="${y-8}" width="16" height="16" rx="4" fill="#d9c9d1"/>`).join('')+baby(75,116,1.1),'แตะ “เพิ่ม” แล้วเปิดเกมจากไอคอนนี้ได้เลย')}</ol><p class="who">Android ใช้ Chrome: แตะเมนูสามจุด แล้วเลือก “ติดตั้งแอป” หรือ “เพิ่มลงในหน้าจอหลัก”</p></section>`;
};
if('serviceWorker'in navigator&&/^http/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
