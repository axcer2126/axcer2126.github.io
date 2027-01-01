const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const icons={
globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M3 12h18"/>',
mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',
pin:'<path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.9"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
doc:'<path d="M5 3a1 1 0 0 1 1-1h8l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2ZM14 2v6h5M9 12h6M9 16h6"/>',
folder:'<path d="M2 6a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1"/>',
linkedin:'<path fill="currentColor" stroke="none" d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2M8 19H5V9h3ZM6.5 7.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 1 1 0 3.5M19 19h-3v-5.2c0-1.4-.4-2.3-1.6-2.3S12.5 12.4 12.5 14v5h-3V9h2.9v1.35C13 9.4 14 8.8 15.3 8.8 18 8.8 19 10.3 19 13Z"/>',
db:'<ellipse cx="12" cy="5" rx="8.5" ry="3.2"/><path d="M3.5 5v14c0 4.25 17 4.25 17 0V5M3.5 12c0 4.2 17 4.2 17 0"/>',
monitor:'<rect x="1.5" y="3" width="21" height="14" rx="2.3"/><path d="M12 17v4M7 21h10"/>',
code:'<path d="m6.5 6.5-5 5.5 5 5.5m11-11 5 5.5-5 5.5M14 3l-4 18"/>',
server:'<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h2m-2 11h2"/>',
plus:'<path d="M5 12h14M12 5v14"/>',eye:'<path d="M1 12q11-17 22 0Q12 29 1 12Z"/><circle cx="12" cy="12" r="3"/>'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'+icons[k]+'</svg>';
all('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
$('.layer').innerHTML=Art.hero();
const atlasNode=$('.atlas');
let atlas;
function addRegions(){
 const view=$('.region-view');
 view.append(atlasNode);
 atlasNode.hidden=false;
 view.addEventListener('toggle',()=>{
   if(!view.open)return;
   if(!atlas)atlas=createAtlas(atlasNode,(id,part)=>{
     if(id===activeCase.id&&part!==undefined){
       if(part===3){
         const capacity=detail.querySelector('#casebody .fact:last-child');
         capacity.tabIndex=-1;
         capacity.focus({preventScroll:true});
         capacity.scrollIntoView({block:'center'});
         return;
       }
       caseOption(part);
       const button=detail.querySelector('[data-option="'+part+'"]');
       button.focus({preventScroll:true});
       button.scrollIntoView({block:'center'});
     }else showProject(cases.find(c=>c.id===id));
   });
   atlas.language(en);
   view.scrollIntoView({block:'nearest'});
 });
}
$('nav').insertAdjacentHTML('beforeend','<a class="mobileContact" href="#contact">Contact</a>');
const pictures=Object.fromEntries(cases.map(c=>[c.id,Art.illustration(c.id)]));
const skills=[
 ['Endpoint','Microsoft Windows, SCCM / MECM, Intune, BitLocker, Apple macOS, Platform SSO, Jamf Pro'],
 ['Infrastructure','VMware vSphere / ESXi, VDI, CTERA, Windows Server, Ubuntu, Active Directory, Microsoft Entra ID'],
 ['Networking','TCP/IP, DNS, BlueCat, NAC, SMB, SSH'],
 ['IT Operations','ServiceNow (Incident, CMDB), Zabbix, NMS'],
 ['Automation','Python, Selenium, PowerShell, Excel VBA, MySQL, Power Automate, SharePoint, Microsoft Copilot']
];
$('#toolset').innerHTML=skills.map(s=>'<div class="skill"><b>'+s[0]+'</b><span>'+s[1]+'</span></div>').join('');
const nav=$('nav'), menu=$('.menu'), modal=$('#dialog'), detail=$('#detail');
let en=false,activeCase=null,timer;
const tr=(ko,eng)=>en?eng:ko, pick=a=>a[+en];
const pdfName=(type,english=en)=>'Jonghoo_Moon_'+(type==='resume'?'Resume':'Portfolio')+'_'+(english?'EN':'KR')+'.pdf';
const pdf=(type,english=en)=>'./'+pdfName(type,english);
const org=c=>c.samsung?tr('삼성 R&D 연구소 상주','On-site at Samsung R&D'):tr('퀄컴코리아','Qualcomm Korea');
const shortcuts={
 infra:['CTERA 프로젝트 상세 보기','View CTERA project details'],
 device:['엔드포인트 문제 해결 사례 보기','View endpoint troubleshooting cases'],
 auto:['업무 개선 및 자동화 사례 보기','View process improvements and automation']
};
function draw(){
  const open=new Set(all('#incidents details[open]').map(el=>el.id));
  $('#gallery').innerHTML=cases.map(c=>
    '<button class="project" type="button" aria-haspopup="dialog" data-project="'+c.id+'"><span class="art">'+pictures[c.id]+'</span><i class="more">'+icon('plus')+'</i><span class="meta"><b>'+pick(c.highlight)+'</b><span>'+org(c)+'</span></span><strong>'+pick(c.title)+'</strong><span class="desc">'+pick(c.desc)+'</span></button>').join('');
  $('#worklist').innerHTML=improvements.map(c=>
    '<li><i>'+icon(c.icon)+'</i><div><div class="work-title"><h3>'+pick(c.title)+'</h3><span>'+org(c)+'</span></div><p>'+pick(c.text)+'</p></div></li>').join('');
  const renderIncident=(c,example=false)=>
    '<details class="'+(example?'example':'incident')+'" id="'+c.id+'"'+(open.has(c.id)?' open':'')+'><summary><span>'+(example?'<small>'+tr('추가 진단 예시','Additional diagnostic example')+'</small>':'')+pick(c.title)+'</span><i>'+icon('plus')+'</i></summary><div class="analysis">'+showFacts(c.facts)+'</div></details>';
  $('#incidents').innerHTML=troubleshooting.map(c=>renderIncident(c)).join('')+renderIncident(networkExample,true);
}
function language(lang){
  en=lang==='en';
  document.documentElement.lang=en?'en':'ko';
  document.title=tr('문종후 · Jonghoo Moon','Jonghoo Moon')+' — IT Infrastructure & Endpoint Engineer';
  all('[data-kr]').forEach(el=>el.textContent=tr(el.dataset.kr,el.dataset.en));
  all('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
  $('#bio').innerHTML=tr('<span>삼성 R&D 연구소에서 약 2,000명이 사용하는 파일 공유 서비스 구축·운영</span><span>퀄컴코리아에서 Windows·macOS 지원 및 해외 IT팀과 영어로 협업</span>','I built and ran a file service for about 2,000 researchers at Samsung R&D. At Qualcomm Korea, I supported Windows and macOS users and handled escalations in English with overseas IT teams.');
  all('[data-jump]').forEach(el=>el.setAttribute('aria-label',pick(shortcuts[el.dataset.jump])));
  $('[data-close]').setAttribute('aria-label',tr('닫기','Close'));
  $('[data-copy]').setAttribute('aria-label',tr('이메일 주소 복사','Copy email address'));
  menu.setAttribute('aria-label',tr('메뉴','Menu'));
  const jobs=[
   [tr('퀄컴코리아','Qualcomm Korea'),tr('2025.08 – 2027.01','Aug 2025 – Jan 2027'),'IT Engineer, Associate',
    tr('Windows·macOS 및 네트워크 장애 대응, ServiceNow 자산 정보 정비 주도, 장비 교체 안내 자동화. 아시아·태평양 및 북미 IT팀과 영어로 장애 원인 분석 및 해결','Supported Windows and macOS users, investigated network incidents, led a ServiceNow inventory cleanup and automated device replacement reminders. Worked in English with IT teams in Asia Pacific and North America.'),
    tr('IncidentIQ로 퀄컴 글로벌 IT 해커톤 결선 진출','Global IT hackathon finalist with IncidentIQ')],
   [tr('삼성 R&D 연구소 상주','Samsung R&D Institute Korea · On-site'),tr('2021.02 – 2025.08','Feb 2021 – Aug 2025'),'System Network Administrator (Assistant Manager)',
    tr('한국·인도·북미에 걸친 CTERA 파일 공유 서비스 설계 및 운영. Windows·Ubuntu VDI 이미지 제작과 Zabbix 기반 인프라 모니터링','Designed and operated CTERA file services across Korea, India and North America. Built Windows and Ubuntu VDI images and monitored infrastructure with Zabbix.'),
    tr('Inbridge / E-Tech System 소속','Employed by Inbridge / E-Tech System')]
  ];
  $('#jobs').innerHTML=jobs.map((j,i)=>'<article class="job"><div class="jhead"><h3>'+j[0]+'</h3><time>'+j[1]+'</time></div><b>'+j[2]+'</b>'+(i?'<small>'+j[4]+'</small>':'')+'<p>'+j[3]+'</p>'+(!i?'<small>'+j[4]+'</small>':'')+'</article>').join('');
  draw();
  try{localStorage.setItem('jm-language',lang)}catch{}
}
let initial='ko';
try{initial=new URLSearchParams(location.search).get('lang')||localStorage.getItem('jm-language')||'ko'}catch{}
language(initial==='en'?'en':'ko');
function showDialog(context,content,library){
  modal.classList.toggle('library',library);$('#context').textContent=context;detail.innerHTML=content;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  $('[data-close]').focus({preventScroll:true});
}
function showFacts(items){return items.map(f=>'<div class="fact"><h3>'+pick(f)+'</h3><p>'+f[2+Number(en)]+'</p></div>').join('')}
function caseOption(num){
  const c=activeCase;
  if(c.diagram){
    $('.diagram p').textContent=c.diagram[num][3+Number(en)];
  }
  all('[data-option]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.option===num)));
}
function showProject(c){
  activeCase=c;
  let str='<div class="case-scroll" role="region" aria-labelledby="dialogTitle" tabindex="0"><h2 id="dialogTitle">'+pick(c.title)+'</h2><p>'+pick(c.desc)+'</p>';
  if(c.diagram)str+='<div class="diagram"><div class="route">'+c.diagram.map((r,i)=>'<button data-option="'+i+'"><i>'+icon(r[2])+'</i>'+pick(r)+'</button>').join('<hr>')+'</div><p aria-live="polite"></p></div>';
  if(c.id==='infra')str+='<details class="region-view"><summary>'+tr('한국·인도·북미 운영 지역 지도','Service map for Korea, India and North America')+'</summary></details>';
  str+='<div id="casebody" aria-live="polite">'+showFacts(c.facts||[])+'</div>';
  str+='<div class="tags"><b>'+tr('관련 기술','Tools')+'</b><div>'+c.tags.map(t=>'<span>'+t+'</span>').join(' &nbsp;·&nbsp; ')+'</div></div>';
  str+='</div><div class="casefoot"><a href="'+pdf('portfolio')+'#page='+c.no+'" target="_blank" rel="noopener"><i>'+icon('doc')+'</i>'+tr('포트폴리오 PDF','Portfolio PDF')+'</a><button data-close>'+tr('목록으로','Back to projects')+'</button></div>';
  showDialog(org(c)+'   /   '+pick(c.highlight),str,false);
  caseOption(c.diagram?1:0);
  if(c.id==='infra')addRegions();
}
function documents(type){
  let res=type==='resume';
  const title=res?tr('이력서','Résumé'):tr('포트폴리오','Portfolio');
  const file=(eng)=>{
    const path=pdf(type,eng),label=eng?'English':'한국어';
    return '<div class="pdfrow"><b>'+label+'</b><a href="'+path+'" target="_blank" rel="noopener" aria-label="'+label+' '+tr('PDF 열기','Open PDF')+'"><i>'+icon('eye')+'</i>'+tr('열기','View')+'</a><a href="'+path+'" download="'+pdfName(type,eng)+'" aria-label="'+label+' '+tr('PDF 다운로드','Download PDF')+'">'+tr('다운로드','Download')+'</a></div>';
  };
  const other=res?'portfolio':'resume';
  showDialog('Jonghoo Moon','<h2 id="dialogTitle">'+title+'</h2><p>PDF · '+(res?2:6)+tr('페이지',' pages')+'</p><div class="documents">'+file(en)+file(!en)+'</div><button class="switchdoc" data-docs="'+other+'"><i>'+icon(res?'folder':'doc')+'</i>'+ (res?tr('포트폴리오도 보기','View portfolio'):tr('이력서도 보기','View résumé'))+'</button>',true);
}
function toggleNav(open){
  nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.innerHTML='<i>'+icon(open?'close':'menu')+'</i>';
}
async function copy(){
  const txt='jhmoonqc96@gmail.com';
  let ok=false;
  try{await navigator.clipboard.writeText(txt);ok=true}catch{
    const r=document.createRange();r.selectNodeContents($('.email a'));const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);
    try{ok=document.execCommand('copy');if(ok)sel.removeAllRanges()}catch{}
  }
  $('#toast').textContent=ok?tr('이메일 주소를 복사했어요','Email address copied'):tr('선택된 이메일 주소를 복사해 주세요','Copy the selected address');
  $('#toast').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('visible'),2300)
}
document.addEventListener('click',e=>{
  if(menu.contains(e.target)){toggleNav(!nav.classList.contains('open'));return}
  if(nav.classList.contains('open'))toggleNav(false);
  if(e.target===modal){modal.close();return}
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.lang){
    const anchor=pages.find(link=>link.classList.contains('current'));
    const section=anchor&&$(anchor.hash);
    const top=section&&section.getBoundingClientRect().top;
    language(d.lang);
    if(section)window.scrollBy({top:section.getBoundingClientRect().top-top,behavior:'instant'});
    track();
  }
  if(d.jump==='infra')showProject(cases.find(c=>c.id==='infra'));
  if(d.jump==='device'||d.jump==='auto'){
    const section=$(d.jump==='device'?'#troubleshooting':'#improvements');
    section.querySelector('h2').focus({preventScroll:true});
    section.scrollIntoView();
  }
  if(d.project)showProject(cases.find(c=>c.id===d.project));
  if(d.option!==undefined)caseOption(+d.option);
  if(d.close!==undefined)modal.close();
  if(d.docs)documents(d.docs);
  if(d.copy!==undefined)copy();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleNav(false);menu.focus()}});
const pages=all('nav a');
function track(){
 const y=window.scrollY+document.querySelector("header").offsetHeight+40;
 const target=pages.filter(link=>$(link.hash).getBoundingClientRect().top+window.scrollY<=y).pop()||pages[0];
 pages.forEach(el=>{el.classList.toggle('current',el===target);if(el===target)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')})
}
window.addEventListener('scroll',track,{passive:true});window.addEventListener('resize',track);track();
const visual=$('.visual'),motion=matchMedia('(prefers-reduced-motion: reduce)');
if(matchMedia('(pointer:fine)').matches){visual.addEventListener('pointermove',e=>{if(motion.matches)return;const r=visual.getBoundingClientRect();visual.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*12+'px');visual.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*8+'px')});visual.addEventListener('pointerleave',()=>{visual.style.removeProperty('--mx');visual.style.removeProperty('--my')})}
