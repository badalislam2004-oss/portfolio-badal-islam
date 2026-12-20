// Hero animation engine (globe, satellite, live numbers, parallax). Called from BadalHero.jsx
export function initHero(root, opts = {}) {
const $ = (id) => root.querySelector('[data-bi="' + id + '"]');
let raf = 0, dead = false;
const off = [];
const on = (t, f) => { window.addEventListener(t, f); off.push(() => window.removeEventListener(t, f)); };
const iv = (f, t) => { const id = setInterval(f, t); off.push(() => clearInterval(id)); };
const cv=$('g'),x=cv.getContext('2d'),TL=.38,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,R,cx,cy,mx=0,C={},T=0;
function col(){const s=getComputedStyle(root);['wire','dot','node','sat','panel','acc'].forEach(k=>C[k]=s.getPropertyValue('--'+k).trim())}
function rs(){const D=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);if(W>900){R=Math.min(W*.46,H*.62);cx=W*.7;cy=H*.47}else{R=W*.8;cx=W*.5;cy=H*.62}draw(T)}
function rnd(){const u=Math.random()*2-1,t=Math.random()*6.2832,s=Math.sqrt(1-u*u);return[s*Math.cos(t),u,s*Math.sin(t)]}
const P=[],N=[];
for(let i=0;i<480;i++){const v=rnd(),r=.9+Math.random()*.24;P.push([v[0]*r,v[1]*r,v[2]*r,1.2+Math.random()*2])}
for(let i=0;i<12;i++){const v=rnd(),r=1+Math.random()*.12;N.push([v[0]*r,v[1]*r,v[2]*r,4+Math.random()*5])}
function pr(p,ry){const c=Math.cos(ry),s=Math.sin(ry),X=p[0]*c+p[2]*s,Z=-p[0]*s+p[2]*c,ct=Math.cos(TL),st=Math.sin(TL);return[cx+X*R,cy+(p[1]*ct-Z*st)*R,p[1]*st+Z*ct]}
function ob(t,i,r){return[Math.cos(t)*r,Math.sin(t)*Math.cos(i)*r,Math.sin(t)*Math.sin(i)*r]}
function ring(i,r,lw,a){x.globalAlpha=a;x.strokeStyle=C.wire;x.lineWidth=lw;x.beginPath();for(let k=0;k<=120;k++){const q=pr(ob(k/120*6.2832,i,r),0);k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])}x.stroke()}
function draw(t){
 const ry=t*.1+mx*.4;x.clearRect(0,0,W,H);x.strokeStyle=C.wire;x.lineWidth=1;
 const seg=(f,n)=>{let pp=null;for(let k=0;k<=n;k++){const q=pr(f(k/n*6.2832),ry);if(pp){x.globalAlpha=.07+.25*(q[2]+pp[2]+2)/4;x.beginPath();x.moveTo(pp[0],pp[1]);x.lineTo(q[0],q[1]);x.stroke()}pp=q}};
 for(let la=-75;la<=75;la+=15){const y=Math.sin(la*.01745),r=Math.cos(la*.01745);seg(a=>[r*Math.cos(a),y,r*Math.sin(a)],64)}
 for(let lo=0;lo<6;lo++){const a0=lo*Math.PI/6;seg(f=>[Math.cos(f)*Math.cos(a0),Math.sin(f),Math.cos(f)*Math.sin(a0)],64)}
 ring(1.0,1.32,R*.012,.25);ring(-.55,1.12,1.2,.35);ring(.2,1.5,1,.2);
 x.fillStyle=C.dot;for(const p of P){const q=pr(p,ry);x.globalAlpha=.12+.5*(q[2]+1.2)/2.4;x.fillRect(q[0],q[1],p[3],p[3])}
 x.fillStyle=C.node;for(const p of N){const q=pr(p,ry);x.globalAlpha=.3+.5*(q[2]+1)/2;x.beginPath();x.arc(q[0],q[1],p[3],0,6.2832);x.fill()}
 const th=t*.4+1,q=pr(ob(th,1.0,1.32),0),q2=pr(ob(th+.03,1.0,1.32),0),ang=Math.atan2(q2[1]-q[1],q2[0]-q[0]),s=R*.07*(1+q[2]*.18);
 x.globalAlpha=1;x.save();x.translate(q[0],q[1]);x.rotate(ang+.6);
 x.fillStyle=C.panel;x.fillRect(-s*.16,-s*1.9,s*.32,s*3.8);
 x.fillStyle=C.sat;x.beginPath();for(let k=0;k<6;k++){const a=k*1.0472,px=Math.cos(a)*s*.62,py=Math.sin(a)*s*.62;k?x.lineTo(px,py):x.moveTo(px,py)}x.fill();
 x.fillStyle="#a35cff";x.fillRect(-s*.05,-s*1.9,s*.1,s*.14);x.restore();x.globalAlpha=1}
function loop(ms){if(dead)return;T=ms/1000;draw(T);raf=requestAnimationFrame(loop)}
col();rs();on('resize',rs);
if(!RM){on('pointermove',e=>{mx=e.clientX/innerWidth-.5});raf=requestAnimationFrame(loop)}
$('tg').onclick=()=>opts.toggle&&opts.toggle();
const ws=["performance ads.","google ads.","meta ads.","tiktok ads.","ga4 tracking."],we=$('w');let wi=0;
if(!RM)iv(()=>{wi=(wi+1)%ws.length;if(we){we.style.animation='none';we.offsetWidth;we.style.animation='';we.textContent=ws[wi];}},2800);
const ts=["Google Ads & Search","Meta & TikTok Ads","Website Conversion Tracking","Google Analytics (GA4)","Server-Side GTM & CAPI","Performance Max & ROAS"],te=$('ty');
if(te&&!RM){let ti=0,ci=0,pause=0;iv(()=>{if(pause>0){pause--;return;}const s=ts[ti];if(ci<=s.length){te.textContent=s.slice(0,ci);ci++;if(ci>s.length)pause=26;}else{ci=0;ti=(ti+1)%ts.length;te.textContent='';}},105);}
const ads=[
  {n:'Google Ads',s:'<svg viewBox="0 0 64 60"><line x1="30" y1="14" x2="14" y2="40" stroke="#fbbc04" stroke-width="14" stroke-linecap="round"/><line x1="32" y1="14" x2="52" y2="46" stroke="#4285f4" stroke-width="14" stroke-linecap="round"/><circle cx="14" cy="46" r="8.5" fill="#34a853"/></svg>'},
  {n:'Meta Ads',s:'<svg viewBox="0 0 64 60"><path d="M18 42c-6 0-10-5-10-12 0-8 5-14 12-14 6 0 10 5 12 10 2-5 6-10 12-10 7 0 12 6 12 14 0 7-4 12-10 12-5 0-9-4-14-12-5 8-9 12-14 12z" fill="none" stroke="#0081FB" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'},
  {n:'TikTok Ads',s:'<svg viewBox="0 0 64 60"><path d="M36 12v24a9 9 0 1 1-7-8.8V33a4 4 0 1 0 3 3.9V12h4c1.2 5 5.2 8.8 10.2 9.4v5.2c-3.8-.3-7.3-1.8-10.2-4.2z" fill="#111"/><path d="M34 10v24a9 9 0 1 1-7-8.8" fill="none" stroke="#25F4EE" stroke-width="2.5"/><path d="M38 14v24a9 9 0 1 1-7-8.8" fill="none" stroke="#FE2C55" stroke-width="2.5"/></svg>'},
  {n:'GA4 Analytics',s:'<svg viewBox="0 0 64 60"><rect x="12" y="34" width="10" height="16" rx="4" fill="#F9AB00"/><rect x="27" y="22" width="10" height="28" rx="4" fill="#F9AB00"/><rect x="42" y="10" width="10" height="40" rx="4" fill="#E37400"/></svg>'},
  {n:'GTM & Tracking',s:'<svg viewBox="0 0 64 60"><polygon points="32,8 54,30 32,52 10,30" fill="#246FDB"/><polygon points="32,8 54,30 32,30" fill="#8AB4F8"/><circle cx="32" cy="30" r="6" fill="#fff"/></svg>'}
],ad=$('adt');
if(ad&&!RM){let ai=0;ad.style.transition='opacity .3s ease, transform .3s ease';iv(()=>{ai=(ai+1)%ads.length;ad.style.opacity='0';ad.style.transform='translateZ(120px) scale(.9)';setTimeout(()=>{ad.innerHTML=ads[ai].s+'<b>'+ads[ai].n+'</b>';ad.style.opacity='1';ad.style.transform='translateZ(120px) scale(1)';},280);},3200);}

root.querySelectorAll('.dn').forEach(e=>{let o=0,h='';e.dataset.s.split(';').forEach(s=>{const[l,c]=s.split(',');h+=`<circle r="40" cx="50" cy="50" pathLength="100" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${l-3} 100" stroke-dashoffset="${-o-1.5}" transform="rotate(-90 50 50)"/>`;o+=+l});e.innerHTML=`<svg viewBox="0 0 100 100"><circle r="40" cx="50" cy="50" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="11"/>${h}<text x="50" y="57" text-anchor="middle" font-size="21" font-weight="300" fill="currentColor">${e.dataset.t}</text></svg>`});
root.querySelectorAll('.bars').forEach(e=>{let h='';for(let i=0;i<+e.dataset.n;i++)h+=`<span style="--h:${25+Math.round(Math.abs(Math.sin(i*1.7)*55+i*1.6))%70};--i:${i}"></span>`;e.innerHTML=h});
if(!RM)on('pointermove',e=>{const s=root.querySelector('.scene').style;s.setProperty('--ry',(e.clientX/innerWidth-.5).toFixed(3));s.setProperty('--rx',(e.clientY/innerHeight-.5).toFixed(3))});

const K=[["Users",242,"\u25BC -4.5%","d"],["New users",55,"\u25B2 +1.8%","u"],["Page views",908,"\u25BC -2.9%","d"],["Avg. time","5:36","\u25B2 +9.5%","u"],["Bounce rate","34%","\u25BC -6.2%","u"],["Conversion","12%","\u25B2 +2.1%","u"]];
$('kp').innerHTML=K.map((k,i)=>`<div class="k"><small>${k[0]}</small><strong data-bi="k${i}">${k[1]}</strong><svg viewBox="0 0 30 8" preserveAspectRatio="none"><polyline fill="none" stroke="#3b8cf5" stroke-width="1" vector-effect="non-scaling-stroke" points="${[...Array(10)].map((_,j)=>(j*3.3).toFixed(1)+','+(4+Math.sin(j*1.9+i*2)*2.6).toFixed(1)).join(' ')}"/></svg><em class="${k[3]}">${k[2]}</em></div>`).join('');
const M=["     ####        ##   ########        ","   ########     #### ############       ","  ##########     ### ##############   #  ","  ###########    ## ################## ## ","   #########      ##  ###############  #  ","    #######           ############       ","     #####   ######    ##########  ###   ","      ###   ########    #######    ####  ","       ##   ########     #####           ","        #    ######       ###      ####  ","        ##    ####                #####  ","        ###   ###                  ###   "];
$('mp').innerHTML=M.map((r,y)=>[...r].map((c,x)=>c=='#'?`<circle cx="${x+.5}" cy="${y+.5}" r=".38" fill="#3b8cf5" opacity="${(.5+((x*7+y*3)%5)/10).toFixed(1)}"/>`:'').join('')).join('')+'<circle class="pg" cx="8" cy="4" r="1"/><circle class="pg" cx="27" cy="3.5" r="1" style="animation-delay:-.8s"/><circle class="pg" cx="31" cy="9" r="1" style="animation-delay:-1.5s"/>';
if(!RM){let u=242,p=908;iv(()=>{u+=1+Math.floor(Math.random()*3);p+=2+Math.floor(Math.random()*5);$('k0').textContent=u;$('k2').textContent=p},2400)}
return {
  recolor() { col(); draw(T); },
  destroy() { dead = true; cancelAnimationFrame(raf); off.forEach((f) => f()); },
};
}
