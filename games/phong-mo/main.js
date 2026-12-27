/* PHÒNG MỔ REQUIREMENT. Gọi: PhongMo.mount(el, ca, {luu, onSave(luu), onDone(kq), next}) */
const PhongMo=(()=>{
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nw=w=>w.toLowerCase().replace(/^["“(]+|[.,;:!?"”)]+$/g,'');
const clean=s=>s.replace(/[.,;:]+$/,'');
const ICON={mt:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>',dt:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.6 3.7-7 8-7s7.400 2.400 8 7"/>',hn:'<path d="M9 11V4.500a1.600 1.600 0 0 1 3.200 0V10l5 1.200c1.500.4 2.300 1.500 2 3L18 21H9.500L5 14.800c-.8-1.200.9-2.500 2-1.500l2 1.700z"/>',hh:'<rect x="3" y="4" width="18" height="12.500" rx="2"/><path d="M8.500 20.500h7M12 16.500v4M12.800 6.500 9.500 11h4.500l-3 3.500"/>',dk:'<rect x="5" y="10.500" width="14" height="10" rx="2"/><path d="M8 10.500V7a4 4 0 0 1 7.700-1.500M12 14.500v2.500"/>',rb:'<path d="M2.500 15.500 15.500 2.500l6 6-13 13zM6.500 11.500l2 2M9.500 8.500l3 3M12.500 5.500l2 2"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const KEU=['Áaa! Rạch gì mà đau vậy bác sĩ!','Ui da! Bác sĩ cầm nhầm đồ rồi!','Á á! Em khai, em khai hết!','Trời ơi, chưa có thuốc tê mà!','Đau! Em đòi đổi bác sĩ!'];
const SUONG=['Ơ, hết đau rồi nè!','Nhẹ cả người!','Êm như chưa hề mổ.','Tay nghề được đó bác sĩ!','Lấy ra xong ăn được phở rồi hả?','Khỏe re!'];
const NHOT=['Hí hí, nhột! Chỗ này có gì đâu.','Bác sĩ ơi, chỗ đó là thịt lành mà.'];
const pick=a=>a[Math.floor(Math.random()*a.length)];
let fx=true,ac=null;
function snd(type){if(!fx)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const T={cut:[[900,.05,0]],ok:[[660,.09,0],[990,.13,.08]],bad:[[230,.12,0],[165,.2,.1]],zap:[[90,.25,0],[700,.1,.25]],win:[[523,.1,0],[659,.1,.1],[784,.2,.2]]}[type];
 T.forEach(([f,d,at])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type==='bad'||type==='zap'?'sawtooth':'triangle';o.frequency.value=f;const t=ac.currentTime+at;g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)})}catch(e){}}

/* mặt bệnh nhân: một tờ requirement */
function face(m,bang){const eye={
  calm:'<circle cx="50" cy="66" r="4.500"/><circle cx="86" cy="66" r="4.500"/>',
  ok:'<path d="M43 68q7-9 14 0M79 68q7-9 14 0" class="l"/>',
  bad:'<path d="M43 60l13 7-13 7M93 60l-13 7 13 7" class="l"/>',
  tickle:'<path d="M43 68q7-9 14 0" class="l"/><circle cx="86" cy="66" r="4.500"/>',
  worry:'<circle cx="50" cy="68" r="4.500"/><circle cx="86" cy="68" r="4.500"/><path d="M41 57l13-5M95 57l-13-5" class="l"/>',
  faint:'<path d="M44 60l12 12M56 60l-12 12M80 60l12 12M92 60l-12 12" class="l"/>'}[m];
 const mouth={calm:'<path d="M59 88h18" class="l"/>',ok:'<path d="M54 84q14 17 28 0z"/>',bad:'<ellipse cx="68" cy="92" rx="11" ry="13"/><path d="M61 99q7-6 14 0" fill="#ff8fae" stroke="none"/>',tickle:'<path d="M56 85q13 13 25-2" class="l"/>',worry:'<path d="M57 92q5-7 11 0t11 0" class="l"/>',faint:'<path d="M58 90q10-6 20 0" class="l"/><path d="M70 88v10a5 5 0 0 0 9 0v-9" fill="#ff8fae" stroke="none"/>'}[m];
 const bd=[[30,42,-24],[92,104,18],[34,104,-12],[84,40,30]].slice(0,bang).map(([x,y,a])=>`<g transform="rotate(${a} ${x+10} ${y})"><rect x="${x}" y="${y-5}" width="22" height="10" rx="5" fill="#F0A873"/><rect x="${x+7}" y="${y-5}" width="8" height="10" fill="#FBD3B4"/></g>`).join('');
 return `<svg class="mat ${m}" viewBox="0 0 136 136" role="img" aria-label="Bệnh nhân"><path d="M24 22q0-8 8-8h56l24 24v78q0 8-8 8H32q-8 0-8-8z" fill="#FFF6E3"/><path d="M88 14v16q0 8 8 8h16z" fill="#E4D3AF"/><g fill="#2a2140" stroke="none">${eye}${mouth}</g><circle cx="38" cy="82" r="6" fill="#FFB9A8" opacity=".75"/><circle cx="98" cy="82" r="6" fill="#FFB9A8" opacity=".75"/>${m==='bad'||m==='worry'?'<path d="M106 48q8 11 0 15q-8-4 0-15" fill="#8fd4ff"/>':''}${bd}</svg>`}

function mount(root,ca,opt={}){
 const W=ca.req.split(/\s+/);const N=W.map(nw);
 const tim=(t,a=0,b=N.length-1)=>{const p=t.split(/\s+/).map(nw);for(let k=a;k+p.length-1<=b;k++)if(p.every((x,j)=>x===N[k+j]))return[k,k+p.length-1];throw Error('Đề sai, không tìm thấy đoạn: '+t)};
 const S=ca.doan.map((d,i)=>{const [s,e]=tim(d.t),[cs,ce]=d.cot?tim(d.cot,s,e):[s,e];let rs=s,re=e;if(d.rong){[rs,re]=tim(d.rong);if(rs>s||re<e)throw Error('Đề sai, rong không chứa t: '+d.t)}return{...d,i,s,e,cs,ce,rs,re,sai:0,nhac:0,bien:0,xong:false,chon:[],...(opt.luu?opt.luu.doan[i]:{})}});
 const DAU='Kéo chuột qua một ý, hoặc bấm từ đầu rồi bấm từ cuối. Sau đó chọn dụng cụ cho ý đó.';
 let cam=false,ngat=null,tool=null,sel=null,anchor=null,drag=null,cur=0,mood='calm',noi='Bác sĩ nhẹ tay nha…',yta=DAU,ytaKind='',loi=opt.luu?opt.luu.loi:0,hoi=false,xong=false,tm=null,raf=0,last=null;
 const segAt=i=>S.find(x=>x.xong&&i>=x.s&&i<=x.e);
 const $=q=>root.querySelector(q);

 root.innerHTML=`<div class="mo"><div class="mo-top"><div class="mo-bn"><div class="mo-mat"></div><div class="mo-noi" aria-live="polite"></div></div>
  <div class="mo-mon"><canvas width="520" height="120" aria-hidden="true"></canvas><div><b class="bpm">72</b><span>nhịp/phút</span></div></div></div>
  <div class="mo-ban"><div class="mo-khan"><p class="mo-req" tabindex="0" role="application" aria-label="Requirement. Dùng mũi tên trái phải để di chuyển, Enter để chọn từ đầu và từ cuối."></p></div></div>
  <div class="mo-yta" aria-live="polite"></div>
  <div class="mo-khay" role="toolbar" aria-label="Dụng cụ">${Object.entries(NHAN).map(([k,v],i)=>`<div class="kh" data-k="${k}" style="--c:${v.c}"><button data-tool="${k}" aria-pressed="false">${svg(k)}<span><b>${v.n}</b><small>${v.q}</small></span><kbd>${i+1}</kbd></button><div class="mn"></div></div>`).join('')}</div>
  <div class="mo-foot"><button class="b2" data-m="fx"></button><div><button class="b1" data-m="khau">Khâu lại, kết thúc ca mổ</button></div></div></div>`;
 const req=$('.mo-req');

 /* lưu sau mỗi nhát rạch; phần đang bôi dở không cần lưu */
 const luuLai=khau=>opt.onSave&&opt.onSave({loi,khau,doan:S.map(({sai,nhac,bien,xong,chon})=>({sai,nhac,bien,xong,chon}))});
 function draw(){
  const a=sel?sel.s:anchor!=null?anchor:-1,b=sel?sel.e:anchor!=null?anchor:-1;let h='';
  W.forEach((w,i)=>{const g=segAt(i);const st=g?`style="--c:${NHAN[g.l].c}"`:'';
   h+=`<span class="t ${g?'xong':''} ${g&&i===g.s?'dau':''} ${g&&i===g.e?'cuoi':''} ${i>=a&&i<=b?'chon':''} ${i===cur?'cur':''}" data-i="${i}" ${st}>${esc(w)}${i<W.length-1&&g&&i<g.e||(i>=a&&i<b)?' ':''}</span>${g&&i<g.e||(i>=a&&i<b)?'':' '}`});
  req.innerHTML=h;
  $('.mo-mat').innerHTML=face(mood,Math.min(4,loi));$('.mo-noi').textContent=noi;
  const y=$('.mo-yta');y.className='mo-yta '+ytaKind;y.innerHTML=hoi?`<p><b>Bệnh nhân:</b> “Bác sĩ ơi, hình như còn quên cái gì trong bụng em?”</p><div><button class="b1" data-m="timlai">Tìm lại</button><button class="b2" data-m="khauluon">Kệ, khâu luôn</button></div>`:`<p><b>Y tá:</b> ${yta}</p>${sel||anchor!=null?'<div><button class="b2" data-m="bo">Bỏ chọn</button></div>':''}`;
  $('.mo-khay').classList.toggle('cho',!!sel&&!tool);
  root.querySelectorAll('.kh').forEach(k=>{const id=k.dataset.k;k.classList.toggle('on',tool===id);k.firstChild.setAttribute('aria-pressed',tool===id);k.lastChild.innerHTML=S.filter(x=>x.xong&&x.l===id).map(x=>`<i data-seg="${x.i}" class="${last===x.i?'moi':''}">${esc(clean(W.slice(x.s,x.e+1).join(' ')))}</i>`).join('')});
  root.firstChild.style.setProperty('--tool',tool?NHAN[tool].c:'#8FA3D9');
  req.classList.toggle('co',!!tool);if(tool){const c=encodeURIComponent(NHAN[tool].c);req.style.cursor=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='30'%3E%3Cpath d='M2 28 13 12l5 5z' fill='%23e9eefc' stroke='%23222b45'/%3E%3Cpath d='M13 12 24 1.500l4.500 4.500L18 17z' fill='${c}' stroke='%23222b45'/%3E%3C/svg%3E") 2 28, crosshair`}
  $('[data-m=fx]').textContent=fx?'Tắt hiệu ứng và âm thanh':'Bật hiệu ứng và âm thanh';root.firstChild.classList.toggle('nofx',!fx);
 }
 function say(m,n,y,k){mood=m;noi=n;yta=y;ytaKind=k||'';clearTimeout(tm);if(m!=='faint')tm=setTimeout(()=>{if(xong)return;mood=loi>2?'worry':'calm';$('.mo-mat').innerHTML=face(mood,Math.min(4,loi))},2600)}

 function cat(){cham();if(!xong)luuLai(false)}
 function cham(){ // chấm một nhát rạch
  if(!sel||ngat)return;
  if(!tool){anchor=null;hoi=false;yta='Đoạn này là gì? Chọn dụng cụ bên dưới.';ytaKind='';return draw()}
  const giu=sel,{s,e}=sel;sel=null;anchor=null;hoi=false;last=null;if(tool)snd('cut');
  const ov=x=>Math.max(0,Math.min(e,x.e)-Math.max(s,x.s)+1),L=x=>x.e-x.s+1;
  const dinh=S.filter(x=>ov(x)*2>=L(x)),cham=S.filter(x=>ov(x)>0).sort((a,b)=>ov(b)-ov(a))[0]||S.find(x=>s>=x.rs&&e<=x.re);
  const con=dinh.filter(x=>!x.xong);
  if(dinh.length>1){say('worry','Khoan khoan, rạch gì rộng dữ!','Nhát này dính nhiều bộ phận cùng lúc. Mỗi lần chỉ lấy một ý thôi.');return draw()}
  if(!cham){say('tickle',pick(NHOT),'Đoạn này không có trong đáp án của bài. Không bị trừ điểm.');return draw()}
  const x=con[0]||dinh[0]||cham;
  if(x.xong){say('tickle','Chỗ đó mổ rồi mà bác sĩ!','Đoạn này đã lấy ra. Tìm chỗ khác nhé.');return draw()}
  const txt=esc(clean(W.slice(x.s,x.e+1).join(' '))),boi=esc(clean(W.slice(s,e+1).join(' ')));
  const dung=tool;tool=null; // mổ xong thì đặt dụng cụ xuống, để nhát sau không bị chấm bằng dụng cụ cũ
  const LAI=' Đoạn này vẫn đang chọn, bấm dụng cụ khác để thử lại.';
  if(dung!==x.l){sel=giu;const T=NHAN[dung];
   if(x.chon.includes(dung)){say('worry','Cái này hồi nãy thử rồi mà bác sĩ!',`Bạn đã thử <b>${T.n}</b> cho đoạn này rồi, nên không tính thêm lỗi. ${esc(x.gy)}${LAI}`);return draw()}
   x.chon.push(dung);
   if((x.nham||[]).includes(dung)&&!x.nhac){x.nhac=1;say('worry','Khoan bác sĩ, coi lại dụng cụ giùm em!',`Hiểu là <b>${T.n}</b> cũng có lý, nên <b>chưa tính lỗi</b>. Nhưng trong bài này, <b>${T.n}</b> chỉ dùng cho câu “${T.q}” Có dụng cụ khác hợp hơn đó.${LAI}`);return draw()}
   x.sai++;loi++;snd('bad');
   const g=`“${boi}” không phải <b>${T.n}</b>. ${x.sai>1?`Gợi ý: ${esc(x.gy)}`:`${T.n} trả lời câu “${T.q}” Thử xem đoạn này đang trả lời câu nào.`}`;
   if(loi===5){say('faint','…',g+LAI,'bad');
    const m=LAN.filter(p=>S.some(y=>y.xong&&y.chon.some(c=>c!==y.l&&p.k.includes(c)&&p.k.includes(y.l)))).slice(0,2);
    ngat={g,meo:(m.length?m:[LAN[0],LAN[1]]).map(p=>p.t)};draw();return bang()}
   say('bad',pick(KEU),g+LAI,'bad');draw();shake();return}
  // đúng nhãn, giờ mới xét bôi thiếu hay dư: chỉ nhắc một lần, lần sau lấy giúp
  const truoc=s>x.cs,sau=e<x.ce,du=Math.max(0,x.rs-s)+Math.max(0,e-x.re),thieu=truoc||sau;let kem='';
  if(thieu||du>Math.max(3,Math.floor(L(x)*.5))){
   if(!x.bien){x.bien=1;tool=dung;say('worry',thieu?'Đúng đồ nghề rồi, mà còn sót một khúc!':'Đúng đồ nghề rồi, mà lấy hơi dư!',`Đúng là <b>${NHAN[x.l].n}</b>, nhưng ${thieu?`ý này còn chữ ở phía ${truoc&&sau?'trước và phía sau':truoc?'trước':'sau'}`:'đoạn bôi dư nhiều chữ'}. Dụng cụ vẫn cầm trên tay, rạch lại ${thieu?'dài':'gọn'} hơn nhé.`);return draw()}
   kem=` Ý này trọn vẹn là “${txt}”.`}
  // đúng
  const span=[...req.querySelectorAll('.t')].filter(n=>+n.dataset.i>=x.s&&+n.dataset.i<=x.e);const r0=span[0].getBoundingClientRect();
  if(cam)tool=dung; // cầm dụng cụ trước rồi mới bôi: đúng thì cầm tiếp, sai thì đặt xuống
  x.xong=true;last=x.i;snd('ok');say('ok',pick(SUONG),`Lấy đúng <b>${NHAN[x.l].n}</b>.${kem} ${esc(x.w)}`,'ok');draw();bay(x,r0,txt);
  if(S.every(y=>y.xong)){yta+=' Có vẻ đã lấy hết rồi, khâu lại được.';draw()}
 }
 function bang(){const d=document.createElement('div');d.className='mo-ngat';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Bệnh nhân ngất');
  d.innerHTML=`<div>${face('faint',4)}<h2>Bệnh nhân ngất rồi!</h2><p>Bạn vừa sai lần thứ 5. Đọc lại một chút rồi cứu bệnh nhân nhé, không cần vội.</p><section><h3>Nhát vừa rồi</h3><p>${ngat.g}</p></section><section><h3>Mẹo phân biệt</h3>${ngat.meo.map(t=>`<p>${t}</p>`).join('')}</section><button class="b1" data-m="cuu">Sốc điện, cứu bệnh nhân</button><small>Các ý đã lấy ra vẫn được giữ nguyên.</small></div>`;
  root.firstChild.append(d);d.querySelector('button').focus()}
 function cuu(){const d=$('.mo-ngat');ngat=null;snd('zap');mood='worry';noi='Em vừa thấy ông bà vẫy tay. Bác sĩ bình tĩnh lại giùm em!';d.remove();draw();req.focus({preventScroll:true})}
 function shake(){if(fx&&root.animate)$('.mo-ban').animate([{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(6px)'},{transform:'translateX(-3px)'},{transform:'none'}],{duration:320})}
 function bay(x,r0,txt){const d=$(`i[data-seg="${x.i}"]`);if(!fx||!d||matchMedia('(prefers-reduced-motion:reduce)').matches)return;let r1=d.getBoundingClientRect();if(!r1.width)r1=d.closest('.kh').getBoundingClientRect();
  const f=document.createElement('div');f.className='mo-bay';f.style.cssText=`left:${r0.left}px;top:${r0.top}px;background:${NHAN[x.l].c}`;f.innerHTML=txt;document.body.append(f);d.style.opacity=0;
  const dx=r1.left-r0.left,dy=r1.top-r0.top;const done=()=>{f.remove();d.style.opacity=''};
  f.animate([{transform:'none'},{transform:`translate(${dx*.45}px,${dy*.3-60}px) rotate(-9deg) scale(1.060)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.82)`}],{duration:620,easing:'cubic-bezier(.4,0,.3,1)'}).onfinish=done;setTimeout(done,900)}

 /* điện tâm đồ */
 const cv=$('canvas'),cx=cv.getContext('2d');let ph=0,X=0,pt=0,bp=72;const buf=new Float32Array(260);
 const beat=p=>p<.08?Math.sin(p/.08*Math.PI)*6:p<.14?0:p<.17?-7:p<.21?46:p<.25?-17:p<.42?0:p<.56?Math.sin((p-.42)/.14*Math.PI)*9:0;
 function tick(t){if(!root.isConnected||xong)return;raf=requestAnimationFrame(tick);const dt=Math.min(50,t-pt||16);pt=t;const target=mood==='faint'?0:72+loi*13+(mood==='bad'?25:0);bp+=(target-bp)*Math.min(1,dt/300);
  const col=mood==='faint'||bp>125?'#FF6F86':bp>98?'#FFCB57':'#5FE3A1';ph=(ph+dt/60000*Math.max(bp,1)*1)%1;
  const n=fx?Math.max(1,Math.round(dt/16*1.500)):0;for(let k=0;k<n;k++){buf[X]=bp<12?0:beat((ph+k*.004)%1);X=(X+1)%260}
  cx.clearRect(0,0,520,120);cx.lineWidth=3;cx.lineJoin='round';cx.strokeStyle=col;cx.beginPath();for(let i=0;i<260;i++){const gap=(i-X+260)%260<12;const y=74-buf[i];gap||i===0?cx.moveTo(i*2,y):cx.lineTo(i*2,y)}cx.stroke();
  const b=$('.bpm');b.textContent=Math.round(bp);b.style.color=col}
 raf=requestAnimationFrame(tick);

 function ket(moi){xong=true;document.querySelectorAll('.mo-bay').forEach(n=>n.remove());cancelAnimationFrame(raf);clearTimeout(tm);
  const d1=S.filter(x=>x.xong&&!x.sai),d2=S.filter(x=>x.xong&&x.sai),sot=S.filter(x=>!x.xong);
  const tim=S.length-sot.length;const kq={ca:ca.id,score:d1.length,maxScore:S.length,timDuoc:tim,dungNgay:d1.length,dungSauSua:d2.length,boSot:sot.length,tong:S.length,doan:S.map(x=>({t:x.t,nhan:x.l,object:x.ob||null,trangThai:!x.xong?'sot':x.sai?'sua':'dung',daChon:x.chon}))};
  const [m,h,p]=sot.length?['worry','Bệnh nhân về nhà, nhưng bụng còn kêu lạ lắm',`Còn ${sot.length} thứ để quên trong bụng.`]:d2.length?['calm','Ca mổ thành công, có vài vết sẹo','Lấy ra đủ hết, chỉ hơi run tay vài lần.']:['ok','Xuất viện trong ngày!','Lấy đủ, đúng ngay từ nhát đầu tiên.'];
  if(!sot.length)snd('win');
  const tt=x=>!x.xong?'sot':x.sai?'sua':'dung',doan=x=>esc(clean(W.slice(x.s,x.e+1).join(' ')));
  const IC={sot:'✕',sua:'↻',dung:'✓'},TEN={sot:'Để quên',sua:'Phải sửa lại',dung:'Đúng ngay'},so={sot:sot.length,sua:d2.length,dung:d1.length};
  const nh=k=>`<em class="nh" style="--c:${NHAN[k].c}">${NHAN[k].n}</em>`;
  let t='';for(let i=0;i<W.length;i++){const g=S.find(x=>i===x.s);if(g){t+=`<span role="button" tabindex="0" class="dg ${tt(g)}" data-xem="${g.i}" style="--c:${NHAN[g.l].c}">${tt(g)==='dung'?'':`<i>${IC[tt(g)]}</i>`}${esc(W.slice(g.s,g.e+1).join(' '))}${g.xong?'':`<sup>${NHAN[g.l].n}</sup>`}</span> `;i=g.e}else t+=esc(W[i])+' '}
  const the=x=>`<li><details class="vs"><summary>${x.xong?`<span class="sosanh"><s>${[...new Set(x.chon)].map(nh).join(' ')}</s><b aria-label="đúng là">→</b>${nh(x.l)}</span>`:nh(x.l)}<span class="cau">${doan(x)}</span><u>Vì sao?</u></summary><small>${esc(x.w)}</small></details></li>`;
  const khung=(k,a)=>a.length?`<section class="kq ${k}"><h3><i>${IC[k]}</i>${TEN[k]} <span>${a.length} ý</span></h3><ul>${a.map(the).join('')}</ul></section>`:'';
  const gon=d1.length?`<details class="kq dung" ${sot.length||d2.length?'':'open'}><summary><i>${IC.dung}</i>${TEN.dung} <span>${d1.length} ý</span></summary><dl>${Object.keys(NHAN).filter(k=>d1.some(x=>x.l===k)).map(k=>`<div><dt>${nh(k)}</dt><dd>${d1.filter(x=>x.l===k).map(x=>`<span>${doan(x)}</span>`).join('')}</dd></div>`).join('')}</dl></details>`:'';
  root.innerHTML=`<div class="mo ba"><div class="ba-h">${face(m,Math.min(4,loi))}<div><h2>${h}</h2><p>${p}</p></div><div class="ba-s"><div><b>${d1.length}/${S.length}</b><span>đúng ngay lần đầu</span></div></div></div>
   <div class="thanh"><div aria-hidden="true">${['sot','sua','dung'].map(k=>`<i class="${k}"></i>`.repeat(so[k])).join('')}</div><p>${['sot','sua','dung'].map(k=>`<span class="${k}${so[k]?'':' khong'}"><i>${IC[k]}</i>${TEN[k]} <b>${so[k]}</b></span>`).join('')}</p></div>
   <div class="ba-g"><section class="ba-r"><h3>Requirement đã gắn nhãn đúng</h3><p class="ba-t">${t}</p><div class="chu">${Object.keys(NHAN).filter(k=>S.some(x=>x.l===k)).map(nh).join('')}</div><div class="ba-x" aria-live="polite">Bấm vào một đoạn màu để xem vì sao.</div>${ca.thieu?`<p class="ba-n">${esc(ca.thieu)}</p>`:''}</section>
   <div class="ba-l">${khung('sot',sot)}${khung('sua',d2)}${gon}</div></div>
   <div class="mo-foot"><button class="b2" data-m="lai">Mổ lại ca này</button>${opt.next?`<button class="b1" data-m="next">Ca tiếp theo: ${esc(opt.next)}</button>`:''}</div></div>`;
  window.scrollTo(0,0);if(moi){luuLai(true);opt.onDone&&opt.onDone(kq)}}

 /* thao tác */
 const at=ev=>{const n=document.elementFromPoint(ev.clientX,ev.clientY);const t=n&&n.closest&&n.closest('.t');return t&&root.contains(t)?+t.dataset.i:null};
 const fin=(a,b)=>{sel={s:Math.min(a,b),e:Math.max(a,b)};anchor=null;cat()};
 const gan=ev=>{let b=null,k=1e9;req.querySelectorAll('.t').forEach(n=>{for(const q of n.getClientRects()){const dx=Math.max(q.left-ev.clientX,0,ev.clientX-q.right),dy=Math.max(q.top-ev.clientY,0,ev.clientY-q.bottom),v=dx+dy*4;if(v<k){k=v;b=n}}});return b};
 const down=ev=>{if(ngat||xong)return;const t=ev.target.closest('.t')||(ev.pointerType==='mouse'&&ev.target.closest('.mo-req')?gan(ev):null);if(!t||ev.button)return;drag={s:+t.dataset.i,e:+t.dataset.i,m:ev.pointerType==='mouse'};if(drag.m){ev.preventDefault();req.focus({preventScroll:true})}};
 const move=ev=>{if(!drag||!drag.m)return;let i=at(ev);if(i==null){const q=req.getBoundingClientRect();if(ev.clientY>=q.top&&ev.clientY<=q.bottom)i=+gan(ev).dataset.i}if(i==null||i===drag.e)return;drag.e=i;const a=Math.min(drag.s,i),b=Math.max(drag.s,i);req.querySelectorAll('.t').forEach(n=>n.classList.toggle('chon',+n.dataset.i>=a&&+n.dataset.i<=b))};
 const up=ev=>{if(!drag)return;const d=drag;drag=null;if(xong)return;cur=d.e;if(d.s!==d.e)return fin(d.s,d.e);if(!d.m&&at(ev)!==d.s)return;if(anchor!=null)return fin(anchor,d.s);sel=null;anchor=d.s;yta=`Bắt đầu từ “${esc(clean(W[d.s]))}”. Giờ bấm từ cuối của ý.`;ytaKind='';hoi=false;draw()};
 const key=ev=>{if(xong&&ev.target.dataset&&ev.target.dataset.xem&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();return ev.target.click()}if(xong||ngat||ev.ctrlKey||ev.metaKey||ev.altKey)return;const ks=Object.keys(NHAN);if(/^[1-6]$/.test(ev.key))return chon(ks[ev.key-1]);if(document.activeElement!==req)return;
  if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();cur=Math.max(0,Math.min(W.length-1,cur+(ev.key==='ArrowRight'?1:-1)));draw()}
  else if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();if(anchor!=null)fin(anchor,cur);else{sel=null;anchor=cur;draw()}}else if(ev.key==='Escape')bo()};
 function bo(){sel=anchor=null;yta=DAU;ytaKind='';draw()}
 function chon(k){if(ngat)return;hoi=false;if(sel){tool=k;cam=false;return cat()}cam=true;if(tool===k){tool=null;yta=DAU;ytaKind='';return draw()}tool=k;yta=`Đang cầm <b>${NHAN[k].n}</b>: “${NHAN[k].q}” ${anchor!=null?'Giờ bấm từ cuối của ý.':'Bôi đoạn trả lời câu này.'}`;ytaKind='';draw()}
 const click=ev=>{const b=ev.target.closest('button,[data-xem]');if(!b)return;if(b.dataset.tool)return chon(b.dataset.tool);if(b.dataset.xem){const x=S[+b.dataset.xem];root.querySelectorAll('.dg').forEach(n=>n.classList.toggle('mo2',n===b));$('.ba-x').innerHTML=`<em class="nh" style="--c:${NHAN[x.l].c}">${NHAN[x.l].n}</em> ${esc(x.w)}`;return}
  switch(b.dataset.m){case 'bo':bo();break;case 'cuu':cuu();break;case 'fx':fx=!fx;draw();break;case 'khau':sel=anchor=null;if(S.some(x=>!x.xong)){hoi=true;mood='worry';noi='Khoan… em thấy sao sao á.';clearTimeout(tm);draw()}else ket(true);break;case 'timlai':hoi=false;yta='Đọc lại từng câu: còn đoạn nào nói ai, làm gì, khi nào được phép, hay giới hạn bao nhiêu mà chưa lấy ra?';ytaKind='';draw();break;case 'khauluon':ket(true);break;case 'lai':off();opt.onLai&&opt.onLai();break;case 'next':off();opt.onNext&&opt.onNext();break}};
 const cancel=()=>{drag=null};
 root.addEventListener('pointerdown',down);document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',cancel);document.addEventListener('keydown',key);root.addEventListener('click',click);
 function off(){cancelAnimationFrame(raf);clearTimeout(tm);xong=true;root.removeEventListener('pointerdown',down);document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',cancel);document.removeEventListener('keydown',key);root.removeEventListener('click',click)}
 if(opt.luu&&opt.luu.khau)ket(false);else draw();return off}
return{mount}})();
/* NỐI VỚI CỔNG
 luu = {ca: thứ tự ca đang mở, bai: {[id ca]: bài đang làm}, best: {[id ca]: số ý đúng ngay lần đầu cao nhất}} */
let huy=null,luu={ca:0,bai:{},best:{}};
const cho=document.getElementById('cho'),nav=document.querySelector('nav');
const guiLuu=()=>SkillLab.save(luu);
/* đề đổi số ý sau khi người chơi đã lưu thì bỏ bài cũ của ca đó */
function docLuu(s){if(!s||!s.bai||!s.best)return;
 CA.forEach(c=>{const b=s.bai[c.id];if(b&&Array.isArray(b.doan)&&b.doan.length===c.doan.length)luu.bai[c.id]=b;
  if(Number.isInteger(s.best[c.id]))luu.best[c.id]=Math.min(s.best[c.id],c.doan.length)});
 if(CA[s.ca])luu.ca=s.ca}
/* cổng chỉ giữ lượt cao nhất, nên gửi tổng điểm tốt nhất của mọi ca */
function guiDiem(kq){luu.best[kq.ca]=Math.max(luu.best[kq.ca]||0,kq.score);guiLuu();
 const diem=c=>luu.best[c.id]||0,cong=f=>CA.reduce((n,c)=>n+f(c),0);
 SkillLab.finish({score:cong(diem),maxScore:cong(c=>c.doan.length),passed:CA.every(c=>diem(c)>=c.doan.length*TI_LE_QUA)})}
function mo(i){if(huy)huy();const ca=CA[i],n=(i+1)%CA.length;luu.ca=i;
 nav.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
 huy=PhongMo.mount(cho,ca,{luu:luu.bai[ca.id],next:CA[n].ten,
  onNext:()=>{mo(n);guiLuu()},onLai:()=>{delete luu.bai[ca.id];mo(i);guiLuu()},
  onSave:b=>{luu.bai[ca.id]=b;guiLuu()},onDone:guiDiem});
 window.scrollTo(0,0)}
nav.innerHTML=CA.map((c,i)=>`<button data-ca="${i}">${c.ten}</button>`).join('');
nav.onclick=e=>{const b=e.target.closest('button');if(b){mo(+b.dataset.ca);guiLuu()}};
SkillLab.ready(({save})=>{docLuu(save);mo(luu.ca)});
