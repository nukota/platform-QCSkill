const chu=(n,k)=>(MANH[n].v.find(x=>x[0]===k)||[])[1],haiVe=h=>!!(MANH.h.v.find(x=>x[0]===h)||[])[2];
function xet({a,r,s,h,o}){const S=chu('s',s),O=o&&chu('o',o),hoi=t=>({hoi:t});
 if(a==='nut')return hoi('Câu này đang test cái nút. Scenario thì nói người dùng làm gì.');
 if(a==='chuyen')return hoi('Chuyển tiền là tính năng khác. Đề này là nạp tiền điện thoại mà.');
 if(r==='dung')return hoi('“Hiển thị đúng” là đúng cái gì? Em cần biết nạp thành công hay thất bại.');
 if(h==='hl')return hoi(`${S[0].toUpperCase()+S.slice(1)} “hợp lý” là sao? Mỗi người hiểu một kiểu, em không biết test sao.`);
 if(h==='co'||h==='ko')return s==='tk'?{k:'xt.'+h}:hoi(`Requirement nói xác thực tài khoản, đâu có xác thực ${S}.`);
 if(h==='minh'||h==='nguoi')return s==='sdt'?{k:'so.'+h}:s==='tk'?hoi('Requirement nói nạp cho số của ai, chứ không nói ví của ai.'):hoi(`${S[0].toUpperCase()+S.slice(1)} thì của ai cũng vậy thôi mà?`);
 if(h==='th'||h==='kt'){if(s==='mg'&&o==='muc')return{k:h==='th'?'mg.trong':'mg.ngoai'};if(s==='sdt'&&o==='mang')return{k:h==='th'?'mang.co':'mang.ko'};return hoi(`${S[0].toUpperCase()+S.slice(1)} thì thuộc ${O} kiểu gì?`)}
 if(o==='muc'||o==='mang')return hoi(`${O[0].toUpperCase()+O.slice(1)} đâu phải một con số để so ${chu('h',h)}.`);
 if(s===o)return hoi('Tự so với chính nó thì lúc nào chẳng bằng.');
 const nguoc={lt:'gt',gt:'lt',eq:'eq'};
 if(s==='du'&&o==='mg')return{k:'du.'+h};if(s==='mg'&&o==='du')return{k:'du.'+nguoc[h]};if(s==='tong'&&o==='tr')return{k:'ngay.'+h};
 if(['tk','sdt'].includes(s))return hoi(`${S[0].toUpperCase()+S.slice(1)} đâu phải con số mà so ${chu('h',h)}.`);
 if(s==='du')return hoi('Mức 2.000.000đ tính trên tiền nạp trong ngày, không tính trên số dư ví.');
 if(s==='mg')return hoi('Mệnh giá lớn nhất có 500.000đ thôi. Một lần nạp sao so với hạn mức cả ngày?');
 return hoi(o==='du'?'Tổng nạp là tiền đã nạp rồi, so với số dư hiện tại không nói lên điều gì.':'So cả ngày với một lần nạp để làm gì? Requirement giới hạn tổng cả ngày ở mức khác.')}
/* ĐÊM TRỰC PHÁT HÀNH, bản ghép mảnh. Gọi: DemTruc.mount(el, de, {luu, onSave(luu), onDone(kq)}) */
const DemTruc=(()=>{
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KQ={ok:'thành công',no:'thất bại'};let fx=true,ac=null;
function snd(ty){if(!fx)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();({ring:[[880,.08,0],[1100,.08,.1],[880,.08,.2],[1100,.08,.3]],pick:[[420,.06,0]],add:[[620,.08,0]],bad:[[200,.15,0]],dau:[[130,.1,0],[90,.12,.03]],win:[[523,.12,0],[659,.12,.12],[784,.25,.24]]}[ty]).forEach(([f,d,at])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=f;const t=ac.currentTime+at;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)})}catch(e){}}

/* khách hàng và dev, vẽ bằng SVG */
const TOC=['<path d="M22 44q0-26 28-26t28 26q-8-12-28-12t-28 12z" fill="#2B2238"/>','<path d="M16 74q-4-58 34-58t34 58q-10-4-10-28-24 2-34-10-6 10-14 12 0 20-10 26z" fill="#5A2E3C"/>','<path d="M22 42l4-20 10 6 8-12 9 9 11-8 5 13 9 12q-28-14-56 0z" fill="#3A3F58"/>','<circle cx="50" cy="16" r="11" fill="#C9CEDC"/><path d="M20 48q0-30 30-30t30 30q-10-14-30-14t-30 14z" fill="#C9CEDC"/>','<circle cx="17" cy="34" r="11" fill="#3B2A22"/><circle cx="83" cy="34" r="11" fill="#3B2A22"/><path d="M22 44q0-26 28-26t28 26q-8-10-28-10t-28 10z" fill="#3B2A22"/>','<path d="M20 50q-2-34 30-34t30 34l-6-10H26z" fill="#1E2A4A"/><path d="M14 52q0-40 36-40t36 40" fill="none" stroke="#6C86F5" stroke-width="6"/><rect x="8" y="46" width="12" height="20" rx="6" fill="#6C86F5"/><rect x="80" y="46" width="12" height="20" rx="6" fill="#6C86F5"/>'];
const DA=['#F2C49B','#F6CFAE','#DDA679','#EBC09A','#FAD7B8','#EFC6A2'];
const mat=i=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="54" r="30" fill="${DA[i]}"/>${TOC[i]}<g stroke="#2B2238" stroke-width="3.500" stroke-linecap="round" fill="none"><path d="M33 47l10 4M67 47l-10 4"/></g><circle cx="40" cy="57" r="3.500" fill="#2B2238"/><circle cx="60" cy="57" r="3.500" fill="#2B2238"/><ellipse cx="50" cy="71" rx="9" ry="6.500" fill="#7A2233"/></svg>`;

function canh(m){ // m: ngu | giat | vui
 const sao=[[70,40],[150,78],[228,34],[300,92],[388,48],[110,120],[340,30],[262,70]].map(([x,y],i)=>`<circle class="sao" style="animation-delay:${i*.4}s" cx="${x}" cy="${y}" r="${i%3?1.800:2.800}"/>`).join('');
 const nha=[[40,120,70],[104,150,46],[146,104,60],[214,160,50],[262,128,66],[334,146,54],[384,112,56]].map(([x,h,w],i)=>`<rect x="${x}" y="${250-h+40}" width="${w}" height="${h}" fill="#1F2C58"/>${[0,1,2,3].map(r=>[0,1].map(c=>(r*3+c*5+i)%4<2?`<rect class="den" x="${x+10+c*22}" y="${250-h+54+r*24}" width="10" height="12"/>`:'').join('')).join('')}`).join('');
 const dau=m==='giat'?`<g transform="translate(610 196)"><circle r="44" fill="#F6CFAE"/><path d="M-44 0q-2-48 44-48t44 48q-8-20-22-24-30 8-46-2-12 8-20 26z" fill="#2B2238"/><circle cx="-15" cy="4" r="9" fill="#fff"/><circle cx="15" cy="4" r="9" fill="#fff"/><circle cx="-13" cy="4" r="3.500"/><circle cx="17" cy="4" r="3.500"/><ellipse cy="26" rx="6" ry="8" fill="#7A2233"/><path d="M-22-46l-8-16M0-50v-18M22-46l8-16" stroke="#2B2238" stroke-width="5" stroke-linecap="round"/></g><path d="M556 312q0-70 54-70t54 70z" fill="#4B6BF5"/>`
  :`<path d="M540 312q10-52 72-52t84 52z" fill="#4B6BF5"/><g class="tho"><g transform="translate(588 262) rotate(-16)"><circle r="42" fill="#F6CFAE"/><path d="M-42 4q-4-48 42-48t44 44q-14-18-40-18t-46 22z" fill="#2B2238"/><path d="M-20 6q6 6 12 0M8 6q6 6 12 0" fill="none" stroke="#2B2238" stroke-width="3.500" stroke-linecap="round"/><path d="${m==='vui'?'M-8 20q8 10 18 0':'M-3 22q4 4 8 0'}" fill="none" stroke="#2B2238" stroke-width="3.500" stroke-linecap="round"/></g></g><g class="zz" fill="#3B57E0" font-weight="600"><text x="640" y="214" font-size="22">z</text><text x="662" y="186" font-size="30">z</text><text x="690" y="150" font-size="40">Z</text></g>`;
 return `<svg class="canh" viewBox="0 0 960 400" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Phòng trực đêm"><defs><clipPath id="cs"><rect x="40" y="24" width="400" height="266" rx="10"/></clipPath><linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E86D8"/><stop offset=".6" stop-color="#FFB38A"/><stop offset="1" stop-color="#FFE0A3"/></linearGradient></defs>
 <rect width="960" height="400" fill="#DCE6FB"/><g clip-path="url(#cs)"><rect x="40" y="24" width="400" height="270" fill="#34457F"/>${sao}<g class="trang"><circle cx="360" cy="82" r="26" fill="#F7EFD2"/><circle cx="371" cy="75" r="22" fill="#34457F"/></g><rect class="bm" x="40" y="24" width="400" height="270" fill="url(#bm)"/>${nha}</g><rect x="40" y="24" width="400" height="266" rx="10" fill="none" stroke="#FFFFFF" stroke-width="10"/><path d="M240 24v266" stroke="#FFFFFF" stroke-width="8"/>
 ${dau}<rect y="306" width="960" height="94" fill="#D9A877"/><rect y="306" width="960" height="8" fill="#EBC496"/>
 <g transform="translate(730 218)"><rect width="150" height="92" rx="8" fill="#0B1228" stroke="#33406E" stroke-width="6"/><path d="M18 26h60M18 44h90M18 62h44" stroke="#5FE3A1" stroke-width="6" stroke-linecap="round" opacity=".7"/></g>
 <g class="dt" transform="translate(420 268)"><g class="may-dt"><rect x="24" y="-28" width="52" height="90" rx="9" fill="#0B1228" stroke="#8FB0FF" stroke-width="4"/><rect class="mh" x="30" y="-19" width="40" height="70" rx="4" fill="#26345F"/><g class="tb"><rect x="34" y="-10" width="32" height="12" rx="4" fill="#FFF6E3"/><rect x="34" y="7" width="32" height="12" rx="4" fill="#FFF6E3"/><circle cx="76" cy="-27" r="10" fill="#FF4F6B"/></g></g></g></svg>`}


const TOI_DA=5,GOI=2;
function mount(root,de,opt={}){
 let d,v,so,lan,msg,kieu,g={},goiLan={},gy=0,vua='',goiY=0,ban=0,po=[],ketqua=[],bao=[],tinCu=[],the=null,timer=0,pha='';const $=q=>root.querySelector(q);
 const D=()=>de.dem[d],T=k=>D().tinh[k],cau=(k,r)=>`${de.hd} ${KQ[r]} khi ${T(k).t}`,ngu=ms=>new Promise(o=>setTimeout(o,fx?ms:0));
 const CH=x=>Object.keys(x.tinh).filter(k=>x.tinh[k].chinh),tong=de.dem.reduce((n,x)=>n+CH(x).length,0);
 /* mỗi phần giữ bài làm riêng, qua lại tự do */
 let luu=[];
 /* điểm lần phát hành đầu tiên của từng nhánh: ghi một lần, chơi lại không đổi. daGui: đã báo điểm cho cổng */
 let diem=[],daGui=false;const congDiem=()=>diem.reduce((n,x)=>n+(x?x.dung:0),0),duDiem=()=>de.dem.every((_,i)=>diem[i]);
 function chot(i,dung){if(diem[i])return false;diem[i]={dung,tong:CH(de.dem[i]).length};return true}
 function guiDiem(){if(daGui||!duDiem())return;daGui=true;guiLuu();opt.onDone&&opt.onDone({dung:congDiem(),tong})}
 /* bài gửi cho cổng: pha chỉ gồm ngay, viet, het, vì đang xem đêm hay đáp án mà thoát thì vào lại sổ của nhánh */
 function guiLuu(){if(['ngay','dem','dapan'].includes(pha))cat();opt.onSave&&opt.onSave({d,luu,ketqua,bao,tinCu,goiY,diem,daGui,pha:pha==='viet'||pha==='het'?pha:'ngay'})}
 function cat(){if(d!=null)luu[d]={so,lan,po,g,goiLan,gy,msg,kieu,v}}
 function vao(i){if(pha==='ngay'||pha==='dapan'||pha==='dem')cat();d=i;ban++;the=null;const l=luu[i];
  if(l)({so,lan,po,g,goiLan,gy,msg,kieu,v}=l);else{v={...D().goc};so=[];lan=0;po=[];g={};goiLan={};gy=0;msg='Ghép câu nào cũng ghi được. Đúng hay sai thì phát hành rồi mới biết.';kieu=''}
  vNgay()}
 const dam=c=>esc(c).replace(/thất bại|thành công|hiển thị đúng/,m=>`<b>${m}</b>`);
 const nhanh=()=>{const mo=pha==='ngay'||pha==='dapan';return `<nav class="cay" aria-label="Mindmap"><div class="goc">${esc(de.ten)}<small>Điểm <b>${congDiem()}/${tong}</b></small></div><ul>${de.dem.map((x,i)=>{const n=i===d&&pha!=='het',b=bao[i];return `<li class="${b?'reo':ketqua[i]?'xong':''} ${n?'nay':''}" style="--c:${x.c}"><button class="obj" data-phan="${i}" ${mo?'':'disabled'} ${n?'aria-current="step"':''}>${esc(x.ten)}<small>${b?'Có tin nhắn':ketqua[i]?'Đã yên':n?'Đang làm':luu[i]&&luu[i].so.length?'Làm dở':'Chưa làm'}${diem[i]?` · ${diem[i].dung}/${diem[i].tong}`:''}</small></button><div class="la">${x.the.map((t,k)=>`<button data-phan="${i}" data-the="${k}" ${mo?'':'disabled'} aria-pressed="${n&&the===k}">${esc(t.t)}</button>`).join('')}</div></li>`}).join('')}</ul></nav>`};
 const ke=()=>{for(let n=1;n<=de.dem.length;n++){const i=(d+n)%de.dem.length;if(!ketqua[i])return i}return -1},nutKe=()=>ke()<0?'Xem tổng kết':`Làm nhánh ${esc(de.dem[ke()].ten)}`;


 const man=x=>`<div class="may"><div class="gia"><span>${esc(de.hd)}</span><b>${tien(x.gia)}</b></div>${x.man.map(n=>n.kieu==='thanh'?`<div class="keo"><span>${n.n} <b data-so="${n.id}">${tien(v[n.id])}</b></span><div class="th"><i data-th="${n.id}" style="width:${v[n.id]/n.max*100}%"></i></div></div>`:`<div class="cong"><span>${n.n}</span><b data-chu="${n.id}">${n.chu[v[n.id]]}</b></div>`).join('')}${x.them?`<p class="cg">${x.them(v)}</p>`:''}<div class="vet"></div></div>`;
 const o=n=>`<button class="o n-${n} ${g[n]?'co':''} ${vua===n?'vua':''}" data-bo="${n}" ${g[n]?`aria-label="Bỏ mảnh ${chu(n,g[n])}"`:'disabled'}>${g[n]?chu(n,g[n]):MANH[n].n.toLowerCase()}</button>`,du=()=>g.a&&g.r&&g.s&&g.h&&(!haiVe(g.h)||g.o),cauG=()=>`${chu('a',g.a)} ${chu('r',g.r)} khi ${chu('s',g.s)} ${chu('h',g.h)}${haiVe(g.h)?' '+chu('o',g.o):''}`;
 de.dem.forEach(x=>x.the.forEach(t=>{if(!de.req.includes(t.ref))throw Error('Thẻ không có nguồn: '+t.t)}));
 const req=x=>{let h=esc(de.req);(the==null?x.the:[x.the[the]]).forEach(t=>{h=h.replace(t.ref,`<mark>${t.ref}</mark>`)});return h};let moReq=false;
 function vNgay(){pha='ngay';const x=D(),vd=x.ten==='Ví'&&!so.length&&!lan;
  root.innerHTML=`<div class="dem"><div class="tren"><div>${nhanh()}<details class="req1" style="--c:${x.c}" ${moReq||the!=null?'open':''}><summary>${the==null?'Xem requirement của nhánh này':`“${esc(x.the[the].t)}” lấy từ đâu trong requirement?`}</summary><p>${req(x)}</p></details><section class="vi">
     ${vd?`<p class="vd">Ví dụ: ${de.vidu.cau.map(([t,k])=>`<mark class="${k}">${t}</mark>`).join(' ')}</p>`:''}
     <div class="cauG" aria-label="Câu đang ghép">${o('a')}${o('r')}<b>khi</b>${o('s')}${o('h')}${g.h&&!haiVe(g.h)?'':o('o')}<button class="b1" data-m="ghi" ${du()?'':'disabled'}>Ghi vào sổ</button></div>
     <div class="khoM">${Object.entries(MANH).map(([n,m])=>`<div class="hm n-${n}"><span>${m.n}</span><div>${m.v.map(([k,t])=>`<button data-g="${n}" data-k="${k}" aria-pressed="${g[n]===k}" ${n==='o'&&g.h&&!haiVe(g.h)?'disabled':''}>${t}</button>`).join('')}</div></div>`).join('')}</div></section></div><section class="so"><h2>Sổ của nhánh ${esc(x.ten)} <span>${so.length}/${TOI_DA}</span></h2><p class="tin ${kieu}" aria-live="polite">${msg}</p>${tinCu[d]?`<div class="cu">${tinCu[d].map(c=>`<p><b>${esc(c.ai)}:</b> ${esc(c.loi)}</p>`).join('')}</div>`:''}
     ${so.length?`<ul>${so.map((s,i)=>`<li class="${s.moi?'moi':''} ${s.goi?'bigoi':''}"><span>${dam(s.cau)}</span><button data-xoa="${i}" aria-label="Bỏ câu này">✕</button></li>`).join('')}</ul>`:''}
     <p class="chot">${diem[d]?`Điểm đã chốt: <b>${diem[d].dung}/${diem[d].tong}</b>. Làm lại không đổi điểm này.`:'Điểm được tính ở <b>lần phát hành đầu tiên</b> của nhánh, sau đó không đổi.'}</p>
     <button class="b1" data-m="ngu" ${so.length?'':'disabled'}>Phát hành, đi ngủ</button><div class="hg"><button class="gy" data-m="gy">Gợi ý</button>${lan>1&&!ketqua[d]?'<button class="b2" data-m="thua">Chịu thua, xem đáp án</button>':''}${de.dem.every((_,i)=>ketqua[i])?'<button class="b2" data-m="tk">Xem tổng kết</button>':''}</div></section></div></div>`;
  so.forEach(s=>s.moi=0);guiLuu()}
 function ve(){const y=scrollY,f=document.activeElement,q=f&&f.dataset&&f.dataset.g?`[data-g="${f.dataset.g}"][data-k="${f.dataset.k}"]`:null;vNgay();scrollTo(0,y);if(q&&$(q))$(q).focus({preventScroll:true})}

 function doc(){if(!du())return;const c=cauG();if(so.some(s=>s.cau===c)){msg='Câu này có trong sổ rồi.';kieu='bad';snd('bad');return ve()}
  if(so.length>=TOI_DA){msg=`Sổ chỉ chứa ${TOI_DA} câu. Bỏ bớt câu bạn thấy ít quan trọng.`;kieu='bad';snd('bad');return ve()}
  const z=xet(g);so.push({cau:c,r:g.r,k:z.k||null,hoi:z.hoi||null,moi:1});snd('add');msg='Đã ghi. Còn tình huống nào dễ gây chuyện nữa không?';kieu='';g={a:g.a};ve()}
 function goi(){goiY++;const c=CH(D());msg=esc(T(c[gy++%c.length]).gy);kieu='';ve()} // gợi lần lượt, không cho biết câu nào đã đúng

 function vDem(){pha='dem';lan++;const X=D().tinh,day=s=>s.k&&X[s.k];
  const la=so.filter(s=>s.hoi),sai=so.filter(s=>day(s)&&X[s.k].r&&X[s.k].r!==s.r),khac=so.filter(s=>s.k&&!X[s.k]);po=[...new Set(so.filter(s=>day(s)&&X[s.k].r===null).map(s=>X[s.k].t))];
  const coDung=k=>so.some(s=>s.k===k&&s.r===X[k].r)&&!sai.some(s=>s.k===k),sot=CH(D()).filter(k=>!so.some(s=>s.k===k)),dung=CH(D()).filter(coDung).length;const moiChot=chot(d,dung),D1=diem[d];so.forEach(s=>s.goi=0);
  const dev=[...sai.map(s=>({s,key:s.cau,ai:'Dev',mat:5,loi:goiLan[s.cau]?`QC ơi, câu “${s.cau}” sai rồi. ${T(s.k).dev}`:`QC ơi, em làm đúng requirement mà câu “${s.cau}” lại báo bug. Xem lại giùm em!`})),...la.map(s=>({s,key:s.cau,ai:'Dev',mat:5,loi:goiLan[s.cau]?`QC ơi, câu “${s.cau}”: ${s.hoi}`:`QC ơi, câu “${s.cau}” em đọc hoài mà không biết test kiểu gì.`}))],khach=sot.map(k=>({key:k,ai:T(k).ai,mat:T(k).mat,loi:goiLan[k]?T(k).goi:T(k).mo}));
  const het=[...dev,...khach],ds=dev.length&&khach.length?[dev[0],khach[0]]:het.slice(0,GOI),con=het.length-ds.length;const ro=ds.some(x=>!goiLan[x.key]);bao[d]=ds.length>0;ds.forEach(x=>{goiLan[x.key]=1;if(x.s)x.s.goi=1});
  const them=(khac.length?` Có ${khac.length} câu không nói về ${esc(D().ten)} nên không kiểm tra.`:'')+(po.length?` PO khen bạn hỏi đúng chỗ: ${esc(po.join(', '))} thì requirement chưa nói.`:'');
  tinCu[d]=ds.length?ds.map(c=>({ai:c.ai,loi:c.loi})):null;msg=ds.length?'Sửa sổ rồi phát hành lại.':'';kieu='';guiLuu();guiDiem();
  const bang=`<div class="diem"><strong>${D1.dung}/${D1.tong}</strong><p>${moiChot?`<b>Điểm nhánh ${esc(D().ten)} đã chốt</b>Tổng điểm: ${congDiem()}/${tong}. Bạn làm lại được, nhưng điểm này không đổi.`:`<b>Điểm đã chốt từ lần đầu, không đổi</b>Lần này bạn bắt được ${dung}/${D1.tong} tình huống chính.`}</p></div>`;
  root.innerHTML=`<div class="dem ${fx?'':'nofx'}"><p class="truc">Đêm trực sau khi phát hành nhánh <b class="ten-nhanh" style="--c:${D().c}">${esc(D().ten)}</b></p><div class="kh-canh"><div class="ve"></div><div class="gio">22:00</div><div class="nhan" aria-live="polite">Zzz…</div><div class="cuoc" aria-live="assertive"></div></div></div>`;
  const vs=$('.ve'),cu=$('.cuoc'),gi=$('.gio'),nh=$('.nhan');const dat=m=>{vs.innerHTML=canh(m)};dat('ngu');let phut=0,dung_=false,prev=performance.now();const moc=130,cham_=!fx||matchMedia('(prefers-reduced-motion:reduce)').matches;
  const buoc=now=>{if(!root.isConnected||pha!=='dem')return;timer=requestAnimationFrame(buoc);const dt=Math.min(60,now-prev);prev=now;if(dung_)return;phut+=dt/1000*(cham_?900:260);const p=Math.min(480,phut),h=(22+Math.floor(p/60))%24;gi.textContent=`${String(h).padStart(2,'0')}:${String(Math.floor(p%60)).padStart(2,'0')}`;const bm=vs.querySelector('.bm');bm.style.opacity=Math.max(0,(p-330)/150);
   if(ds.length&&phut>=moc){dung_=true;cancelAnimationFrame(timer);nhanTin();return}
   if(phut>=480){dung_=true;cancelAnimationFrame(timer);xongDem()}};
  function nhanTin(){dat('giat');vs.firstChild.classList.add('reng');snd('ring');nh.textContent='';
   cu.className='cuoc hien';cu.innerHTML=`${bang}<div class="hop"><h3><span>Tin nhắn về <b class="ten-nhanh" style="--c:${D().c}">${esc(D().ten)}</b></span><em>${het.length}</em></h3>${ds.map((c,i)=>`<div class="tn" style="--i:${i}"><div class="ava">${mat(c.mat)}</div><div><b>${esc(c.ai)}</b><p>${esc(c.loi)}</p></div></div>`).join('')}${con>0?`<p class="nua"><b>+${con}</b> tin nữa chưa đọc, xử lý mấy tin này trước đã</p>`:''}</div><button class="b1" data-m="cup">Dậy sửa liền</button>`;const q=$('[data-m=cup]');q.focus({preventScroll:true});
   q.onclick=()=>{snd('pick');kieu='bad';msg=`Đêm qua có ${het.length} tin nhắn${con>0?`, bạn mới đọc ${ds.length}`:''}. ${ro?`Họ mới than thôi, chưa nói rõ. Xem lại nhánh ${esc(D().ten)} trên mindmap nhé.`:'Sửa sổ rồi phát hành lại.'}${them}`;vNgay()}}
  function xongDem(){dat('vui');vs.querySelector('.bm').style.opacity=1;snd('win');nh.textContent='';ghi(false);cu.className='cuoc hien';cu.innerHTML=`${bang}<div class="the-goi ngon"><div><b>Ngủ ngon tới sáng!</b><p>${lan===1?'Đủ ngay, không ai nhắn tin.':`Yên ổn sau ${lan} lần phát hành.`}${them}</p></div></div><button class="b1" data-m="tiep">${nutKe()}</button>`;$('[data-m=tiep]').focus({preventScroll:true})}
  timer=requestAnimationFrame(buoc);if(root.getBoundingClientRect().top<0)root.scrollIntoView()}
 function ghi(thua){ketqua[d]={lan,thua,po:[...po],viet:so.filter(s=>s.k&&D().tinh[s.k]).map(s=>s.cau)};guiLuu()}
 const tiep=()=>{const i=ke();cat();i<0?vViet():vao(i)};
 let cauCuoi=null;
 function vViet(){pha='viet';ban++;const ds=de.dem.flatMap((x,i)=>CH(x).map(k=>({i,k}))),c=ds[Math.floor(Math.random()*ds.length)];d=c.i;const x=D();v={...x.goc,...T(c.k).dat};const r=T(c.k).r;cauCuoi=null;
  root.innerHTML=`<div class="dem">${nhanh()}<div class="ban"><section class="vi"><h2>Câu cuối: tự viết, không có mảnh ghép</h2><p class="trich">Dev gửi màn hình này và hỏi: “Đây là scenario nào vậy QC?”</p><label class="go"><span>Viết một câu cho dev hiểu</span><textarea rows="2" maxlength="200"></textarea></label><div class="hg"><button class="b2" data-m="qua">Bỏ qua</button><button class="b1" data-m="so_">So với câu mẫu</button></div><div class="kqv"></div></section><section class="app">${man(x)}</section></div></div>`;
  $('.vet').innerHTML=`<b class="${r}">${r==='ok'?'THÀNH CÔNG':'THẤT BẠI'}</b>`;scrollTo(0,0);
  root.firstChild.dataset.mau=cau(c.k,r);guiLuu()}
 function soMau(){const t=$('textarea').value.trim();if(!t){$('textarea').focus();return}cauCuoi={viet:t,mau:root.firstChild.dataset.mau};$('.kqv').innerHTML=`<div class="doi"><p><span>Của bạn</span>${esc(t)}</p><p><span>Câu mẫu</span>${esc(cauCuoi.mau)}</p></div><p class="mo">Tự kiểm tra: câu của bạn đã nói rõ làm gì, kết quả ra sao và khi nào chưa? Viết khác chữ câu mẫu vẫn được.</p>`;const b=$('[data-m=qua]');b.textContent='Xem tổng kết';b.className='b1';$('[data-m=so_]').className='b2'}

 function vHet(){pha='het';const n=congDiem(),po=ketqua.flatMap(x=>x.po);
  root.innerHTML=`<div class="dem">${nhanh()}<div class="tk-h"><div class="ve sm">${canh('vui')}</div><div><h2>${n===tong?'QC ngủ ngon cả đêm!':'Hết ca trực!'}</h2><p>Ngay lần phát hành đầu tiên của mỗi nhánh, bạn bắt được <b>${n}/${tong}</b> tình huống chính.${goiY?` Đã dùng ${goiY} gợi ý.`:''}</p><p>Đây là điểm được lưu. Trực lại từ đầu để luyện thêm thì điểm vẫn giữ nguyên.</p></div></div>
   <section><h2>Câu bạn ghép và câu tham khảo</h2><div class="bo">${de.dem.map((x,i)=>`<div style="--c:${x.c}"><h3>${esc(x.ten)} <span>${diem[i].dung}/${diem[i].tong} lần đầu</span></h3>${ketqua[i].viet.map(c=>`<p class="cv">${esc(c)}</p>`).join('')}<ul>${CH(x).map(k=>`<li>${de.hd} <b>${KQ[x.tinh[k].r]}</b> khi ${esc(x.tinh[k].t)}</li>`).join('')}</ul></div>`).join('')}</div>${po.length?`<p class="mo">Bạn cũng tìm ra câu cần hỏi PO: ${po.map(esc).join(', ')}.</p>`:''}</section>
   <button class="b1" data-m="lai">Trực lại từ đầu</button></div>`;$('.sm .bm').style.opacity=1;scrollTo(0,0);guiLuu();guiDiem()}
 function vThua(){pha='dapan';ghi(true);root.innerHTML=`<div class="dem">${nhanh()}<section class="so"><h2>Đáp án nhánh ${esc(D().ten)}</h2><ul>${CH(D()).map(k=>`<li><span>${dam(cau(k,T(k).r))}</span></li>`).join('')}</ul><button class="b1" data-m="tiep">${nutKe()}</button></section></div>`}

 const click=ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const x=b.dataset;
  if(x.g){g[x.g]=g[x.g]===x.k?null:x.k;if(x.g==='h'&&g.h&&!haiVe(g.h))g.o=null;if(kieu==='bad'){msg='';kieu=''}vua=x.g;ve();vua='';return}if(x.bo){g[x.bo]=null;return ve()}
  if(x.xoa){so.splice(+x.xoa,1);msg='Đã bỏ khỏi sổ.';kieu='';return ve()}if(x.m==='ghi')return doc();if(x.m==='gy')return goi();
  if(x.phan!=null){const t=x.the==null?null:+x.the,cu=the;if(+x.phan!==d||pha==='dapan')vao(+x.phan);the=t!=null&&t===cu&&+x.phan===d?null:t;return ve()}if(x.m==='tk'){cat();return vViet()}
  if(x.m==='ngu')vDem();else if(x.m==='tiep')tiep();else if(x.m==='qua')vHet();else if(x.m==='so_')soMau();else if(x.m==='thua')vThua();else if(x.m==='lai'){ketqua=[];luu=[];bao=[];tinCu=[];d=null;goiY=0;vao(de.batDau)}};
 root.addEventListener('click',click);root.addEventListener('toggle',e=>{if(e.target.matches('.req1')&&the==null)moReq=e.target.open},true);
 const cu=opt.luu;if(cu){({luu,ketqua,bao,tinCu,goiY,diem,daGui}=cu)}
 if(cu&&cu.pha==='viet')vViet();else if(cu&&cu.pha==='het')vHet();else vao(cu?cu.d:de.batDau);
 return()=>{pha='x';cancelAnimationFrame(timer);root.removeEventListener('click',click);}}
return{mount,tat(){fx=!fx;return fx}}})();

/* NỐI VỚI CỔNG */
/* đề đổi số nhánh, hoặc bài lưu thiếu phần, thì chơi lại từ đầu */
function docLuu(s){const n=DE.dem.length;
 if(!s||!['luu','ketqua','bao','tinCu'].every(k=>Array.isArray(s[k])&&s[k].length<=n))return null;
 if(s.pha==='ngay'?!DE.dem[s.d]:!DE.dem.every((_,i)=>s.ketqua[i]))return null;
 /* bài lưu từ bản cũ chưa có diem: lấy lại từ sổ, màn tổng kết cũ thì đã gửi điểm rồi */
 if(!Array.isArray(s.diem)){s.daGui=s.pha==='het';s.diem=DE.dem.map((x,i)=>{const l=s.luu[i],q=s.ketqua[i],dung=l&&l.dau!=null?l.dau:q?q.dau:null;
  return dung==null?null:{dung,tong:Object.values(x.tinh).filter(t=>t.chinh).length}})}
 return s}
SkillLab.ready(({save})=>DemTruc.mount(document.getElementById('cho'),DE,{luu:docLuu(save),onSave:SkillLab.save,
 onDone:({dung,tong})=>SkillLab.finish({score:dung,maxScore:tong,passed:dung>=tong*TI_LE_QUA})}));
document.getElementById('fx').onclick=e=>{e.target.textContent=DemTruc.tat()?'Tắt hiệu ứng':'Bật hiệu ứng'};
