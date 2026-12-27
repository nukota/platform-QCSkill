/* null = bà hiểu; chuỗi = bà hiểu lầm */
const dung_=(e,co)=>e.split('|').some(x=>x.split('+').every(k=>co.has(k)));
function docCau(c,rm){const co=new Set(c.tu.filter((t,i)=>t[1]&&!rm.has(i)).map(t=>t[1]));
 if(!co.size)return'Im re vậy ai biết mua con gì!';
 const l=c.lech.find(x=>(x.co||[]).every(k=>co.has(k))&&x.khong.every(k=>!co.has(k)));if(l)return l.loi;
 if(!dung_(c.can,co))return c.hoi;
 return c.khoi.some(([k,e])=>k.split(',').some(x=>co.has(x))&&!dung_(e,co))?'Câu gì cụt đầu cụt đuôi, tui nghe không ra!':null}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tien=n=>n.toLocaleString('vi-VN')+'đ';
const MAU=['#F28C5B','#4FA3C7','#E7B53C','#6DB58A','#D9738F','#8A86D1','#F5B21E','#5FB3B3'];
const veCa=i=>`<svg viewBox="0 0 120 64" aria-hidden="true"><path d="M88 32 114 12q-5 20 0 40z" fill="${MAU[i]}"/><path d="M52 12q12-14 26-4l-6 10z" fill="${MAU[i]}" opacity=".75"/><ellipse cx="52" cy="33" rx="45" ry="22" fill="${MAU[i]}"/><path d="M12 42q38 20 76-3-6 16-36 16-27 0-40-13z" fill="#fff" opacity=".35"/><path d="M34 16q9 17 0 34" stroke="#00000033" stroke-width="3" fill="none"/><path d="M52 24q6 8 0 16M66 24q6 8 0 16" stroke="#ffffff66" stroke-width="3" fill="none"/><circle cx="22" cy="27" r="6" fill="#fff"/><circle cx="21" cy="27" r="3" fill="#152"/></svg>`;
const veBa=m=>`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M18 120q0-34 42-34t42 34z" fill="#7B4FA3"/><path d="M36 120V98q24 12 48 0v22z" fill="#EADFF5"/><circle cx="60" cy="58" r="27" fill="#F0C39B"/><path d="M4 48Q60-14 116 48q-56-14-112 0z" fill="#E9CF8C"/><path d="M4 48Q60-14 116 48" fill="none" stroke="#B99A52" stroke-width="2"/>${m==='hieu'?'<path d="M46 58q5-6 10 0M64 58q5-6 10 0" stroke="#3A2418" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 69q10 10 20 0z" fill="#8C2F2F"/>':m==='lam'?'<circle cx="51" cy="58" r="4.500" fill="#3A2418"/><circle cx="69" cy="58" r="4.500" fill="#3A2418"/><path d="M43 50l12-3M77 46l-12 3" stroke="#3A2418" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="73" rx="5" ry="6" fill="#8C2F2F"/>':'<circle cx="51" cy="58" r="3.500" fill="#3A2418"/><circle cx="69" cy="58" r="3.500" fill="#3A2418"/><path d="M52 70q8 5 16 0" stroke="#8C2F2F" stroke-width="3" fill="none" stroke-linecap="round"/>'}</svg>`;

const chu=t=>t.trim().split(/\s+/).length;
// lời kỳ kèo chỉ theo số từ đã gạch, không mách đúng sai
const KEO=['Bớt một ngàn hả? Ừ, được.','Hai ngàn luôn? Kỹ dữ ta!','Nữa hả? Cá tươi mà cậu!','Bốn ngàn rồi đó nghen!','Trời, bớt gì bớt dữ vậy!','Tui bán chớ tui cho đâu!','Lột da tui luôn đi cậu!','Nghe hết ra câu rồi đó!'];
/* Gọi: ChoCa.mount(el, sap, {luu, onSave(luu), onDone(kq)}) */
const ChoCa={mount(el,sap,opt={}){
 let S,vi,cur,noi,mat,xong;
 const G=t=>chu(t)*sap.gia,H_=sap.ca.length-1,la=i=>i===H_,gt=i=>sap.ca[i].gia||sap.gia,goc=i=>sap.ca[i].tu.length*gt(i);
 // giá thấp nhất mà câu còn đủ nghĩa: thử hết mọi cách gạch
 const RE=new Map();const re=i=>{const c=sap.ca[i];if(!RE.has(c)){const n=c.tu.length;let m=n;for(let b=0;b<1<<n;b++){const rm=new Set();for(let j=0;j<n;j++)if(b>>j&1)rm.add(j);if(n-rm.size<m&&docCau(c,rm)===null)m=n-rm.size}RE.set(c,m*gt(i))}return RE.get(c)};
 const sum=f=>sap.ca.reduce((a,_,i)=>la(i)?a:a+f(i),0);
 const viDau=Math.round((sum(re)+(sum(goc)-sum(re))*sap.noi)/1000)*1000;
 const moi=()=>{S=sap.ca.map(c=>({rm:new Set(),kien:c.kien||sap.kien,phu:0,loi:[],hong:null,thach:null,kqT:null,st:null,gia:0}));vi=viDau;xong=false;mat='';noi='Cá tươi đây! Một từ một ngàn. Bớt từ nào tui bớt tiền từ đó, miễn tui nghe còn hiểu!';mo(0)};
 /* bài lưu: Set đổi thành mảng, cá ghi theo id vì mỗi lượt xếp một thứ tự */
 const luuLai=()=>opt.onSave&&opt.onSave({vi,cur,noi,mat,xong,ca:sap.ca.map(c=>c.id),S:S.map(x=>({...x,rm:[...x.rm],loi:x.loi.map(t=>[t[0],t[1],[...t[2]]])}))});
 const docLai=l=>{sap={...sap,ca:l.ca.map(id=>sap.ca.find(c=>c.id===id))};({vi,cur,noi,mat,xong}=l);S=l.S.map(x=>({...x,rm:new Set(x.rm),loi:x.loi.map(t=>[t[0],t[1],new Set(t[2])])}))};
 const mo=i=>{cur=i};
 const gop=t=>{t=t.replace(/[,\s]+$/,'');return t?t[0].toUpperCase()+t.slice(1):''};
 const cau=i=>gop(sap.ca[i].tu.filter((x,j)=>!S[i].rm.has(j)).map(x=>x[0]).join(' ')),cauGoc=i=>gop(sap.ca[i].tu.map(x=>x[0]).join(' ')),cauGon=i=>sap.ca[i].mau;
 const giaTra=i=>goc(i)-S[i].rm.size*gt(i)+S[i].phu,ky=s=>[...s.rm].sort((a,b)=>a-b).join();
 const con=()=>S.filter((x,i)=>!la(i)&&!x.st).length,du6=()=>S.every((x,i)=>la(i)||x.st==='mua'),moHiem=()=>du6()&&(!!S[H_].st||vi>=re(H_));
 const sang=()=>{for(let k=1;k<=S.length;k++){const j=(cur+k)%S.length;if(!la(j)&&!S[j].st){mat='';noi='Con này nè, trả giá đi!';return mo(j)}}if(moHiem()&&!S[H_].st){mo(H_);mat='hieu';noi='Cậu dư tiền dữ, tui mới dám đem con cá hiếm ra nè!'}};
 const hetCon=()=>{if(du6()&&!S[H_].st)noi+=moHiem()?' Đủ con rồi, mà cậu còn dư tiền mua cá hiếm đó!':` Đủ ${H_} con rồi. Còn cá hiếm thì cậu thiếu ${tien(re(H_)-vi)}, bữa sau nha!`};
 // các từ còn bỏ được nữa trong câu đã trả (bỏ dần từng từ tới khi hết bỏ được)
 const thua=(i,rm)=>{const r=new Set(rm),out=new Set();for(let co=true;co;){co=false;for(let j=0;j<sap.ca[i].tu.length;j++)if(!r.has(j)&&docCau(sap.ca[i],new Set([...r,j]))===null){r.add(j);out.add(j);co=true}}return out};
 // câu trả bậy thiếu từ nào: tìm ít từ nhất cần lấy lại để bà hiểu
 const thieu_=(i,rm)=>{const c=sap.ca[i],a=[...rm].filter(j=>c.tu[j][1]);const thu_=(b,n)=>{if(!n)return docCau(c,new Set([...rm].filter(j=>!b.includes(j))))===null?b:null;for(const j of a)if(!b.length||j>b[b.length-1]){const z=thu_([...b,j],n-1);if(z)return z}return null};for(let n=1;n<=5;n++){const z=thu_([],n);if(z)return new Set(z)}return new Set()};
 const soi=(i,rm,{th=new Set(),ti=new Set()}={})=>{let dau=true;return sap.ca[i].tu.map((t,j)=>{if(rm.has(j)&&!ti.has(j))return'';let w=esc(t[0]);if(dau){w=w[0].toUpperCase()+w.slice(1);dau=false}return ti.has(j)?`<ins>${w}</ins>`:th.has(j)?`<del>${w}</del>`:w}).filter(Boolean).join(' ')};
 const CHU='<p class="chuthich"><del>từ thừa</del> bỏ được nữa <ins>từ thiếu</ins> phải giữ lại</p>';
 function ketCon(i){const s=S[i],mua_=s.st==='mua',th=mua_?thua(i,s.rm):new Set();
  return `<div class="kc"><dl>${mua_?`<div><dt>Bạn trả</dt><dd class="b">${soi(i,s.rm,{th})} <em>${tien(s.gia)}</em></dd></div>`:''}${s.st==='mat'||th.size?`<div><dt>Gọn nhất</dt><dd class="g">${esc(cauGon(i))} <em>${tien(re(i))}</em></dd></div>`:''}${s.loi.map(t=>`<div><dt>Trả bậy</dt><dd>${soi(i,t[2],{ti:thieu_(i,t[2])})}<span class="x">${esc(t[1])}</span></dd></div>`).join('')}</dl>${mua_&&!th.size?'<p class="hetco">Câu này gọn hết cỡ rồi.</p>':''}${th.size||s.loi.length?CHU:''}</div>`}
 const NHAN_={mua:'Đã mua',mat:'Bà không bán',bo:'Đã bỏ qua'};
 function ve(){luuLai();if(xong)return ket(true);const s=S[cur],g=giaTra(cur),g0=goc(cur)+s.phu,doi=g<g0,y=s.hong!=null&&s.hong===ky(s),gio=S.map((x,i)=>i).filter(i=>S[i].st==='mua');
  el.innerHTML=`<div class="cho"><section class="sap"><div class="mai"></div><div class="quay"><div class="ba">${veBa(mat)}<p class="noi ${mat}" aria-live="polite">${esc(noi)}</p></div>
   <div class="da" role="group" aria-label="Cá trên sạp">${sap.ca.map((x,i)=>la(i)?`<button data-ca="${i}" class="hiem ${i===cur?'nay':''} ${S[i].st?'het':''}" ${moHiem()?'':'disabled'}>${veCa(i)}<span>${S[i].st?NHAN_[S[i].st]:`Cá hiếm, ${tien(gt(i))} một từ<small>${moHiem()?'Trả giá bằng tiền dư của bạn':du6()?`Bạn dư ${tien(vi)}, còn thiếu ${tien(re(i)-vi)} mới mở được`:`Mua đủ ${H_} con mà còn dư ${tien(re(i))} thì mới mở`}</small>`}</span></button>`:`<button data-ca="${i}" class="${i===cur?'nay':''} ${S[i].st?'het':''}" aria-current="${i===cur}">${veCa(i)}<span>${S[i].st?NHAN_[S[i].st]:tien(goc(i)+S[i].phu)}</span></button>`).join('')}</div></div></section>
   <div class="hai"><section class="ban">
    <div class="dau"><h2>${s.st?NHAN_[s.st]:'Bà bán cá ra giá'}</h2><div class="tag">${doi&&!s.st?`<s>${tien(g0)}</s>`:''}<b>${tien(s.st==='mua'?s.gia:g)}</b></div></div>
    ${s.thach?`<p class="cau">${sap.ca[cur].tu.map((t,j)=>s.rm.has(j)?'':`<button data-th="${j}" class="${j===s.thach.j?'do':''}" aria-pressed="false">${esc(t[0])}</button>`).join('')}</p>
     <div class="thach"><h3>Cược với bà: câu này còn bớt được nữa không?</h3><div class="the_"><b>Còn, bấm vào từ muốn bỏ</b><span>Bỏ đúng: bớt thêm ${tien(sap.gia+sap.thach.dam)}</span><span class="rui">Bỏ sai nghĩa: trả đủ ${tien(g0)}</span><button class="b1" data-m="dam" ${s.thach.j==null?'disabled':''}>${s.thach.j==null?'Chưa chọn từ nào':`Bỏ luôn chữ “${esc(tuCua(cur,s.thach.j))}”`}</button></div><div class="the_"><b>Hết bớt được rồi</b><span>Đúng là hết: thưởng ${tien(sap.thach.khong)}</span><span class="rui">Còn mà không thấy: trả thêm ${tien(sap.thach.sai)}</span><button class="b1" data-m="khong">Cược là gọn hết rồi</button></div><button class="b2 khoi" data-m="khoi">Không cược, mua luôn ${tien(g)}</button></div>`:s.st?`${ketCon(cur)}${con()||(moHiem()&&!S[H_].st)?`<button class="b1" data-m="ke">${con()?'Xem con tiếp theo':'Xem cá hiếm'}</button>`:''}`:`<p class="cau">${sap.ca[cur].tu.map((t,j)=>`<button data-tu="${j}" aria-pressed="${s.rm.has(j)}">${esc(t[0])}</button>`).join(' ')}</p>
    <div class="nut"><button class="b1" data-m="tra" ${g>vi||y?'disabled':''}>${g>vi?'Chưa đủ tiền, gạch bớt đi':y?'Đổi cách nói đã':doi?'Trả '+tien(g):'Mua luôn '+tien(g)}</button>${s.rm.size?'<button class="b2" data-m="lai1">Trả lại hết từ</button>':''}${g>vi&&!la(cur)?'<button class="b3" data-m="bo">Hết tiền, bỏ con này</button>':''}<span class="kien" aria-label="Còn ${s.kien} lần">${s.kien>1?`Trả bậy <b>${s.kien}</b> lần là mất con này`:'<b>Trả bậy lần nữa là mất con này</b>'}</span></div>`}
    <details class="req" open><summary>Requirement</summary><p>${esc(sap.req)}</p></details></section>
   <aside class="gio"><div class="vi"><span>Ví còn</span><b>${tien(vi)}</b></div><h3>Giỏ cá <span>${gio.filter(i=>!la(i)).length}/${H_} con${S[H_].st==='mua'?' và cá hiếm':''}</span></h3>${gio.length?`<ol>${gio.map(i=>`<li>${veCa(i)}<span>${esc(cau(i))}</span><em>${tien(S[i].gia)}</em></li>`).join('')}</ol>`:'<p class="mo_">Tiền này không đủ mua hết theo giá bà nói. Phải kỳ kèo mới đủ, và còn dư để mua cá hiếm.</p>'}
    <button class="b1" data-m="ve" ${con()?'disabled':''}>${con()?`Còn ${con()} con trên sạp`:moHiem()&&!S[H_].st?'Về nhà, bỏ cá hiếm':'Xách giỏ về nhà'}</button></aside></div></div>`}
 function tra(){const s=S[cur],i=cur;
  const l=docCau(sap.ca[i],s.rm);
  if(l){s.loi.push([cau(i)||'…',l,new Set(s.rm)]);s.kien--;s.phu+=sap.ca[i].phu??sap.phu;mat='lam';if(!s.kien){s.st='mat';noi=l+' Thôi, tui không bán con này nữa!'}else{s.hong=ky(s);noi=l+(la(i)?' Còn một lần nữa thôi nghen!':` Lên ${tien(sap.phu)}!`)}return ve()}
  if(s.rm.size>=sap.thach.tu&&!la(i)&&Math.random()<sap.thach.tile){s.thach={j:null};mat='hieu';noi=`Rồi, ${tien(giaTra(i))} tui bán. Khoan, dám cược với tui không? Câu này còn bớt được nữa không?`;return ve()}
  mua(giaTra(i));ve()}
 const tuCua=(i,j)=>sap.ca[i].tu[j][0].replace(/,$/,'');
 const thu=(i,j)=>docCau(sap.ca[i],new Set([...S[i].rm,j])); // bỏ thêm từ j thì bà còn hiểu không
 const conBo=i=>sap.ca[i].tu.map((t,j)=>j).filter(j=>!S[i].rm.has(j)&&!thu(i,j)).map(j=>tuCua(i,j));
 function mua(g,loiBa){const s=S[cur],i=cur;s.gia=g;vi-=g;s.st='mua';s.thach=null;mat=loiBa&&loiBa[0]||'hieu';
  noi=loiBa?loiBa[1]:(la(i)?'Trời ơi, con hiếm nhất chợ cũng mua được! Phục cậu luôn!':goc(i)-s.rm.size*sap.gia===re(i)?'Trời đất, hết bớt nổi luôn! Mà nghe gọn dễ hiểu, bán!':'Bán liền! Hí hí, con này tui còn lời nha.');hetCon()}
 function tl(dam){const s=S[cur],t=s.thach,H=sap.thach,g=giaTra(cur);if(dam&&t.j==null)return;
  if(g>vi){s.thach=null;mat='lam';noi='Ủa, tiền đâu mà mua? Gạch bớt nữa đi!';return ve()}
  const con_=conBo(cur),chu=dam?tuCua(cur,t.j):'',loi=dam?thu(cur,t.j):null;
  s.kqT={dam,chu,loi,con:con_,trung:dam?!loi:!con_.length};
  if(dam&&!loi){s.rm.add(t.j);mua(g-sap.gia-H.dam,['hieu',`Trời, bỏ chữ “${chu}” nghe vẫn hiểu. Tui thua, thưởng thêm ${tien(H.dam)}!`])}
  else if(dam){const du=goc(cur)+s.phu;if(du>vi){s.st='mat';s.thach=null;mat='lam';noi=`${loi} Thua rồi, trả đủ ${tien(du)}. Không đủ tiền hả? Vậy khỏi mua!`}else mua(du,['lam',`${loi} Thua rồi nghen, trả đủ ${tien(du)}!`])}
  else if(!con_.length)mua(Math.max(0,g-H.khong),['hieu',`Khôn dữ! Bớt từ nào nữa cũng sai nghĩa hết. Thưởng ${tien(H.khong)}!`]);
  else mua(Math.min(vi,g+H.sai),['lam',`Hí hí, còn chữ “${con_[0]}” bỏ được mà không thấy! Thua tui ${tien(H.sai)} nha!`]);ve()}
 const khoiCa=()=>{const g=giaTra(cur),con_=conBo(cur);if(g>vi){S[cur].thach=null;mat='lam';noi='Ủa, tiền đâu mà mua? Gạch bớt nữa đi!';return ve()}mua(g,['',con_.length?'Chắc ăn dữ! Mà câu đó tui còn lời nha.':'Chắc ăn dữ! Uổng ghê, câu đó gọn hết cỡ rồi.']);ve()};
 function ket(moi){const mua=S.map((x,i)=>i).filter(i=>S[i].st==='mua'),hiem=S[H_].st==='mua',hut=S.map((x,i)=>i).filter(i=>S[i].st!=='mua'&&(!la(i)||S[i].st)),max=sum(i=>goc(i)-re(i)),bot=Math.max(0,mua.reduce((a,i)=>la(i)?a:a+goc(i)-S[i].gia,0)),hoi=mua.filter(i=>conBo(i).length),tT=S.filter(x=>x.kqT),tD=tT.filter(x=>x.kqT.trung).length,tot=mua.filter(i=>!hoi.includes(i)),sai=S.reduce((a,x)=>a+x.loi.length,0),thieu=hut.filter(i=>!la(i)).length;
  const h=thieu?`Về nhà thiếu ${thieu} con cá!`:hiem?'Vua đi chợ! Có cả cá hiếm!':bot>=max?'Trả giá bậc thầy!':bot>=max*.7?'Đi chợ khéo ghê!':'Đủ cá, mà bà bán cá còn lời dữ!';
  const dong=i=>`<li>${veCa(i)}<dl><div><dt>Bà nói</dt><dd>${esc(cauGoc(i))} <em>${tien(goc(i))}</em></dd></div>${S[i].st==='mua'?`<div><dt>Bạn trả</dt><dd class="b">${soi(i,S[i].rm,{th:thua(i,S[i].rm)})} <em>${tien(S[i].gia)}</em>${S[i].phu?` <i>gồm ${tien(S[i].phu)} trả bậy</i>`:''}</dd></div>`:''}${S[i].st!=='mua'||hoi.includes(i)?`<div><dt>Gọn nhất</dt><dd class="g">${esc(cauGon(i))} <em>${tien(re(i))}</em></dd></div>`:''}${la(i)&&S[i].st==='mua'?`<div><dt>Vì sao hiếm</dt><dd class="g2">${esc(sap.ca[i].hay)}</dd></div>`:''}${S[i].kqT?(q=>`<div><dt>Cược</dt><dd class="${q.trung?'g2':'x'}">${q.dam?`Bạn bỏ thêm “${esc(q.chu)}”, ${q.loi?'thua: '+esc(q.loi):'thắng, vẫn đủ nghĩa.'}`:q.con.length?`Bạn nói hết bớt được, mà còn “${esc(q.con.join('”, “'))}” bỏ được.`:'Bạn nói hết bớt được, thắng.'}</dd></div>`)(S[i].kqT):''}${S[i].loi.map(t=>`<div><dt>Trả bậy</dt><dd>${soi(i,t[2],{ti:thieu_(i,t[2])})}<span class="x">${esc(t[1])}</span></dd></div>`).join('')}</dl></li>`;
  const nhom=(k,t,p,a,dong_)=>a.length?`<section class="nh ${k}"><h3>${t} <span>${p}</span></h3><ul>${a.map(dong).join('')}</ul></section>`:'';
  el.innerHTML=`<div class="cho"><section class="kq"><div><h2>${h}</h2><p>Bớt được <b>${tien(bot)}</b> nhờ kỳ kèo. Gạch gọn hết cỡ là ${tien(max)}. ${hiem?'':'Chưa có cá hiếm.'} ${sai?`Trả bậy ${sai} lần.`:'Không trả bậy lần nào.'}${tT.length?` Thắng cược ${tD}/${tT.length}.`:''}</p></div><div class="mam">${mua.map(veCa).join('')||'Mâm trống trơn'}</div></section>${hoi.length||S.some(x=>x.loi.length)?CHU:''}
   ${nhom('sot','Không mua được','Scenario này không có trong giỏ',hut)}${nhom('trung','Còn nói gọn hơn được','Đúng nghĩa nhưng hơi dài',hoi)}${nhom('dung','Gọn mà đủ nghĩa','',tot)}
   <div class="nut"><button class="b1" data-m="choi">Đi chợ lại</button></div></div>`;
  if(moi&&opt.onDone)opt.onDone({sap:sap.ten,score:Math.min(bot,max)/1000,maxScore:max/1000,thangThach:tD,caHiem:hiem,mua:mua.filter(i=>!la(i)).length,traBay:sai});scrollTo(0,0)}
 el.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const x=b.dataset,s=S[cur];let f=null;
  if(x.ca!=null){mo(+x.ca);f=`.da [data-ca="${cur}"]`}
  else if(x.th!=null){s.thach.j=s.thach.j===+x.th?null:+x.th;f=`[data-th="${x.th}"]`}
  else if(x.tu!=null&&!s.thach){const j=+x.tu,them=s.rm.has(j);them?s.rm.delete(j):s.rm.add(j);mat='';noi=them?'Ừ, thêm từ thì thêm tiền!':KEO[Math.min(s.rm.size,KEO.length)-1];f=`[data-tu="${j}"]`}
  else switch(x.m){case 'dam':return tl(true);case 'khong':return tl(false);case 'khoi':return khoiCa();case 'tra':return tra();case 'ke':sang();break;case 'lai1':s.rm.clear();mat='';noi='Rồi, khỏi kỳ kèo nữa hả?';break;case 'bo':s.st='bo';s.rm.clear();mat='';noi='Hết tiền hả? Thôi để bữa khác ghé!';sang();break;case 've':xong=true;break;case 'choi':sap={...sap,ca:[...sap.ca.slice(0,H_).map(c=>[Math.random(),c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),sap.ca[H_]]};moi();scrollTo(0,0)}
  ve();if(f){const q=el.querySelector(f);q&&q.focus({preventScroll:true})}});
 if(opt.luu){docLai(opt.luu);xong?ket(false):ve()}else{moi();ve()}}};
/* NỐI VỚI CỔNG
 Chỉ có một sạp nên bài lưu chính là lượt đang chơi, cổng tự giữ lượt điểm cao nhất. */
const huongDan=document.getElementById('hdg');
document.getElementById('hd').onclick=()=>huongDan.showModal();
document.getElementById('hdx').onclick=()=>huongDan.close();
const soCa=SAP.ca.filter(c=>!c.hiem).length;
/* đề đổi cá hoặc đổi số từ sau khi người chơi đã lưu thì chơi lại từ đầu */
const conKhop=l=>!!l&&Array.isArray(l.ca)&&l.ca.length===SAP.ca.length&&l.ca.every((id,i)=>{const c=SAP.ca.find(x=>x.id===id);return c&&[...l.S[i].rm,...l.S[i].loi.flatMap(t=>t[2])].every(j=>j<c.tu.length)});
SkillLab.ready(({save})=>{
 const luot=conKhop(save)?save:null;
 ChoCa.mount(document.getElementById('cho'),SAP,{luu:luot,onSave:SkillLab.save,
  onDone:k=>SkillLab.finish({score:k.score,maxScore:k.maxScore,passed:k.mua===soCa})});
 if(!luot)huongDan.showModal()});
