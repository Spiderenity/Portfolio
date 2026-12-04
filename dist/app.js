const cutins = [
  {title:'비 오는 도시',slug:'rain-city',dimensions:[1280,720],software:'Python · Blender'},
  {title:'저택',slug:'mansion',dimensions:[960,540],software:'Python'},
  {title:'인간실각살인벽',slug:'ningen',dimensions:[960,540],software:'Python · Photoshop'},
  {title:'교차검증수사대',slug:'crosscheck-success',dimensions:[1280,720],software:'HTML Canvas · JavaScript'},
  {title:'도쿄멸망 1999',slug:'tokyo-1999',dimensions:[1280,960]},
  {title:'Lemon',slug:'lemon-success',dimensions:[1276,962]}
].map(item=>({software:'After Effects',...item}));
const isHSY=/^\/HSY(?:\.html)?\/?$/i.test(location.pathname);
const works = [
  {title:'2026 REEL',slug:isHSY?'reel-hsy':'reel',thumb:isHSY?'reel-hsy-thumb':'reel-thumb',software:'2D Animation · Motion Graphics',dimensions:[1280,720]},
  {title:'Until I Know',slug:'until-i-know',software:'After Effects · Clip Studio Paint'},
  {title:'VOID',slug:'void',description:'캐릭터 일러스트: 공주, 에뜨, 먕, 에규',software:'After Effects',dimensions:[1280,720]},
  {title:'MORGENSHTERN',slug:'morgenshtern',software:'After Effects'},
  {...cutins[0],title:'Cut-in Collection',thumb:'rain-city-thumb',software:'After Effects · Python · JavaScript',collection:cutins},
  {title:'데스트루도의 사자',slug:'destrudo',software:'Python · Blender',dimensions:[1280,720]}
];
const viewer=document.querySelector('#viewer');
const media=document.querySelector('#viewer-media');
let opener,activeCollection=null;
const collectionNav=document.createElement('nav');
collectionNav.className='collection-nav';collectionNav.hidden=true;
collectionNav.setAttribute('aria-label','컷인 작품 선택');media.before(collectionNav);
// 목록이 창보다 넓을 때만 스크롤 막대 대신 쪽 점을 보여 준다.
const collectionDots=document.createElement('div');
collectionDots.className='collection-dots';collectionDots.hidden=true;collectionDots.setAttribute('aria-hidden','true');media.before(collectionDots);
function updateCollectionDots(){
  const max=collectionNav.scrollWidth-collectionNav.clientWidth;
  const pages=!collectionNav.hidden&&max>4?Math.ceil(collectionNav.scrollWidth/collectionNav.clientWidth):0;
  collectionDots.hidden=!pages;
  if(collectionDots.children.length!==pages){
    collectionDots.replaceChildren();
    for(let i=0;i<pages;i++){const dot=document.createElement('span');dot.addEventListener('click',()=>collectionNav.scrollTo({left:(collectionNav.scrollWidth-collectionNav.clientWidth)*i/(pages-1),behavior:'smooth'}));collectionDots.append(dot);}
  }
  const active=pages?Math.round(collectionNav.scrollLeft/max*(pages-1)):0;
  [...collectionDots.children].forEach((dot,i)=>dot.classList.toggle('is-active',i===active));
}
collectionNav.addEventListener('scroll',updateCollectionDots,{passive:true});
globalThis.addEventListener?.('resize',updateCollectionDots);
function releaseVideo(){const video=media.querySelector('video');if(video){video.pause();video.removeAttribute('src');video.load();}}

function openWork(item,button,collection=item.collection){
  const alreadyOpen=viewer.open;
  opener=button;
  const rebuildCollection=activeCollection!==collection;
  if(rebuildCollection)collectionNav.replaceChildren();
  activeCollection=collection;collectionNav.hidden=!collection;
  viewer.classList.toggle('has-collection',!!collection);
  if(collection){
    if(item.collection)item=collection[0];
    if(rebuildCollection)collection.forEach(entry=>{
      const choice=document.createElement('button');choice.type='button';
      choice.dataset.slug=entry.slug;choice.setAttribute('aria-pressed',String(entry.slug===item.slug));
      const thumb=new Image();thumb.src=`/assets/${entry.slug}.jpg`;thumb.alt='';
      const label=document.createElement('span');label.textContent=entry.title;
      choice.append(thumb,label);
      choice.addEventListener('click',()=>{openWork(entry,button,collection);collectionNav.querySelector('[aria-pressed="true"]').focus({preventScroll:true});});
      collectionNav.append(choice);
    });
    for(const choice of collectionNav.children)choice.setAttribute('aria-pressed',String(choice.dataset.slug===item.slug));
  }
  document.querySelector('#viewer-title').textContent=item.title;
  document.querySelector('#viewer-category').textContent=item.image?'ILLUSTRATION':item.software;
  const description=document.querySelector('#viewer-description');description.replaceChildren();
  if(item.originalUrl){const credit=document.createElement('a');credit.href=item.originalUrl;credit.target='_blank';credit.rel='noopener noreferrer';credit.textContent=item.description;description.append(credit);}
  else description.textContent=item.description||'';
  releaseVideo();media.replaceChildren();
  if(item.image){const img=new Image();img.src=item.image;img.alt=item.title;media.append(img);}
  else{const video=document.createElement('video');const dimensions=item.dimensions||(item.slug==='paranoia'?[1080,1080]:item.slug==='until-i-know'?[960,960]:item.slug==='critical'?[1276,962]:[1280,720]);video.width=dimensions[0];video.height=dimensions[1];video.style.aspectRatio=dimensions.join(' / ');video.style.setProperty('--video-ratio',dimensions[0]/dimensions[1]);video.dataset.work=item.slug;video.style.objectFit='contain';video.src=`/assets/${item.slug}.mp4`;if(!item.videoPoster)video.poster=`/assets/${item.slug}.jpg`;video.controls=true;video.playsInline=true;video.preload='metadata';video.loop=!!item.loop;video.muted=!!item.loop;video.setAttribute('aria-label',item.title);media.append(video);}
  document.body.classList.add('modal-open');if(!alreadyOpen){viewer.showModal();document.querySelector('#close-viewer').focus();}
  updateCollectionDots();
}
function cleanViewer(){releaseVideo();media.replaceChildren();collectionNav.replaceChildren();activeCollection=null;collectionNav.hidden=true;collectionDots.hidden=true;viewer.classList.remove('has-collection');document.body.classList.remove('modal-open');opener?.focus();}
document.querySelector('#close-viewer').addEventListener('click',()=>viewer.close());
viewer.addEventListener('close',cleanViewer);
viewer.addEventListener('click',e=>{const r=viewer.getBoundingClientRect();if(e.target===viewer&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))viewer.close();});
const mobilePreviews=[];
works.forEach((item,i)=>{
  const button=document.createElement('button');button.className='work-card';button.dataset.work=item.slug;button.setAttribute('aria-label',`${item.title} 영상 보기`);
  const frame=document.createElement('div');frame.className='work-image';
  const img=item.videoPoster?document.createElement('video'):new Image();if(item.videoPoster){img.className='video-poster';img.src=`/assets/${item.slug}.mp4#t=0.1`;img.muted=true;img.playsInline=true;img.preload='metadata';img.setAttribute('aria-hidden','true');}else{img.src=`/assets/${item.thumb||item.slug}.jpg`;img.alt=`${item.title} 영상 썸네일`;img.loading=i<2?'eager':'lazy';img.decoding='async';}frame.append(img);if(item.originalUrl){const badge=document.createElement('span');badge.className='study-badge';badge.textContent='MV 모작';button.append(badge);}
  const preview=document.createElement('video');preview.className='hover-preview';preview.muted=true;preview.loop=true;preview.playsInline=true;preview.preload='none';preview.setAttribute('aria-hidden','true');frame.append(preview);
  let hovering=false;
  const stop=()=>{hovering=false;preview.pause();preview.classList.remove('is-playing');};
  const start=(force=false)=>{if(force!==true&&(!matchMedia('(hover: hover)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches))return;hovering=true;if(!preview.getAttribute('src'))preview.src=`/assets/${item.slug}${item.fullPreview?'':'-preview'}.mp4`;preview.play().then(()=>{if(hovering)preview.classList.add('is-playing');else stop();}).catch(stop);};
  mobilePreviews.push({button,start:()=>start(true),stop});
  button.addEventListener('pointerenter',start);button.addEventListener('pointerleave',()=>{if(matchMedia('(hover: hover)').matches)stop();});button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))start();});button.addEventListener('blur',()=>{if(matchMedia('(hover: hover)').matches)stop();});button.addEventListener('click',stop);
  new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)stop();}).observe(button);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  const play=document.createElement('span');play.className='play-icon';play.setAttribute('aria-hidden','true');play.textContent='▶';frame.append(play);
  const meta=document.createElement('div');meta.className='work-meta';const title=document.createElement('h2');title.textContent=item.title;const type=document.createElement('span');type.className='work-type';type.textContent=item.software;meta.append(title,type);
  const index=document.createElement('span');index.className='work-index';index.textContent=String(i+1).padStart(2,'0');button.append(frame,meta,index);button.addEventListener('click',()=>openWork(item,button));document.querySelector('#motion-grid').append(button);
});
for(let i=1;i<=6;i++){
  const num=String(i).padStart(2,'0');const stamp=[6,8].includes(i);const item={title:`Illustration ${num}`,image:`/assets/${stamp?'stamp-white':'sticker'}-${num}.webp`};
  if(i===4){item.image='/assets/sticker-04.webp';item.description='캐릭터 출처: Darkest Dungeon';}
  if(i===5){item.description='커미션 작업 · 캐릭터: 신청자 OC';}
  const button=document.createElement('button');button.className='illustration-card';button.setAttribute('aria-label',`${item.title} 크게 보기`);const img=new Image();img.src=item.image;img.alt=item.title;img.loading='lazy';const label=document.createElement('span');label.textContent=`VIEW ${num} ↗`;button.append(img,label);button.addEventListener('click',()=>openWork(item,button));document.querySelector('#illustration-grid').append(button);
  button.classList.add(stamp?'is-stamp':'is-sticker');button.style.setProperty('--tilt',[-6,5,-4,4,7,-5,-7,5][i-1]+'deg');window.attachPeel(button,img);
}
const tabs=[...document.querySelectorAll('[role=tab]')];
function applyTab(tab){tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!selected;});}
function selectTab(tab){if(window.transitionPortfolioTab)window.transitionPortfolioTab(tab,()=>applyTab(tab));else applyTab(tab);}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectTab(tab));tab.addEventListener('keydown',e=>{let index;if(e.key==='ArrowRight')index=(i+1)%tabs.length;else if(e.key==='ArrowLeft')index=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')index=0;else if(e.key==='End')index=tabs.length-1;else return;e.preventDefault();selectTab(tabs[index]);tabs[index].focus();});});
document.querySelector('#year').textContent=new Date().getFullYear();

function showContact(event){
  event.preventDefault();
  selectTab(document.querySelector('#tab-about'));
  document.querySelector('#contact').scrollIntoView({block:'center'});
  document.querySelector('#contact-email').focus({preventScroll:true});
}
document.querySelectorAll('[data-contact]').forEach(link=>link.addEventListener('click',showContact));
let copyStatusTimer;
async function copyContactEmail(){
  const status=document.querySelector('#copy-status');
  try{await navigator.clipboard.writeText('shalespire@naver.com');clearTimeout(copyStatusTimer);status.textContent='복사 완료';status.classList.add('is-visible');copyStatusTimer=setTimeout(()=>status.classList.remove('is-visible'),1800);}
  catch{clearTimeout(copyStatusTimer);status.classList.add('is-visible');status.textContent='주소를 선택해서 복사해 주세요.';const range=document.createRange();range.selectNodeContents(document.querySelector('#contact-email'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);}
}
document.querySelector('#copy-email').addEventListener('click',copyContactEmail);
if(new URLSearchParams(location.search).get('theme')!=='legacy'){
 document.querySelector('#copy-email').hidden=true;
 document.querySelector('#contact-email').addEventListener('click',copyContactEmail);
}

document.querySelector('#scroll-top').addEventListener('click',()=>{document.querySelector('#page-scroll').scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});

// Touch devices highlight the project closest to the scroll area's center.
const touchLayout=matchMedia('(hover: none)'),projectRows=[...document.querySelectorAll('.project-row')];
const scrollArea=document.querySelector('#page-scroll');let highlightedRow=null,projectFrame=0;
function updateProjectHighlight(){projectFrame=0;if(!touchLayout.matches||document.querySelector('#panel-other').hidden){projectRows.forEach(row=>row.classList.remove('is-scroll-active'));highlightedRow=null;return;}
 const maxScroll=Math.max(0,scrollArea.scrollHeight-scrollArea.clientHeight);
 const progress=maxScroll>0?Math.max(0,Math.min(1,scrollArea.scrollTop/maxScroll)):0;
 const index=Math.min(projectRows.length-1,Math.floor(progress*projectRows.length));
 const closest=projectRows[index];
 if(closest===highlightedRow)return;
 projectRows.forEach(row=>row.classList.toggle('is-scroll-active',row===closest));highlightedRow=closest;
}
function queueProjectHighlight(){if(!projectFrame)projectFrame=requestAnimationFrame(updateProjectHighlight);}
scrollArea.addEventListener('scroll',queueProjectHighlight,{passive:true});window.addEventListener('resize',queueProjectHighlight);touchLayout.addEventListener('change',queueProjectHighlight);new MutationObserver(queueProjectHighlight).observe(document.querySelector('#panel-other'),{attributes:true,attributeFilter:['hidden']});


const stickerBoard=document.querySelector('#illustration-grid');
let stickerGesture=null,stickerHoldTimer=0,stickerEndTimer=0,ignoreNativeClickUntil=0,syntheticStickerClick=false;
function finishStickerGesture(){clearTimeout(stickerHoldTimer);clearTimeout(stickerEndTimer);stickerGesture=null;window.stopTouchPeel?.();}
stickerBoard.addEventListener('touchstart',e=>{
 if(e.touches.length!==1){finishStickerGesture();return;}finishStickerGesture();
 const t=e.touches[0],card=e.target.closest('.illustration-card');
stickerGesture={card,x:t.clientX,y:t.clientY,lastY:t.clientY,mode:'pending'};
 if(!card)window.moveTouchPeel({x:t.clientX,y:t.clientY});
 stickerHoldTimer=setTimeout(()=>{if(stickerGesture?.mode==='pending'){stickerGesture.mode='peel';window.moveTouchPeel({x:stickerGesture.x,y:stickerGesture.y});}},220);
},{passive:false});
stickerBoard.addEventListener('touchmove',e=>{
 if(!stickerGesture||e.touches.length!==1)return;const t=e.touches[0],g=stickerGesture;
 if(g.mode!=='peel'){if(Math.hypot(t.clientX-g.x,t.clientY-g.y)>12){g.mode='scroll';clearTimeout(stickerHoldTimer);window.stopTouchPeel();}return;}e.preventDefault();
 if(g.mode==='pending'&&Math.hypot(t.clientX-g.x,t.clientY-g.y)>12){clearTimeout(stickerHoldTimer);g.mode='peel';window.stopTouchPeel();}
 if(g.mode==='peel')window.moveTouchPeel({x:t.clientX,y:t.clientY});
 g.lastY=t.clientY;
},{passive:false});
stickerBoard.addEventListener('touchend',e=>{
 if(!stickerGesture)return;const g=stickerGesture;if(!g.card&&g.mode==='scroll'){finishStickerGesture();return;}e.preventDefault();clearTimeout(stickerHoldTimer);stickerGesture=null;ignoreNativeClickUntil=Date.now()+700;
 if(g.mode==='pending'&&g.card){window.stopTouchPeel();syntheticStickerClick=true;try{g.card.click();}finally{syntheticStickerClick=false;}}
 else stickerEndTimer=setTimeout(()=>window.stopTouchPeel(),g.mode==='pending'?260:0);
},{passive:false});
stickerBoard.addEventListener('touchcancel',finishStickerGesture);
stickerBoard.addEventListener('click',e=>{if(!syntheticStickerClick&&Date.now()<ignoreNativeClickUntil){e.preventDefault();e.stopImmediatePropagation();}},true);
stickerBoard.addEventListener('contextmenu',e=>e.preventDefault());
new MutationObserver(()=>{if(document.querySelector('#panel-illustration').hidden)finishStickerGesture();}).observe(document.querySelector('#panel-illustration'),{attributes:true,attributeFilter:['hidden']});

let activeMobilePreview=null,mobilePreviewFrame=0;
function updateMobilePreview(){mobilePreviewFrame=0;let best=null,bestDistance=Infinity;
 if(matchMedia('(hover: none)').matches&&!document.hidden&&!viewer.open&&!document.querySelector('#panel-motion').hidden){
  const viewport=scrollArea.getBoundingClientRect(),center=(viewport.top+viewport.bottom)/2;
  for(const item of mobilePreviews){const r=item.button.getBoundingClientRect(),visible=Math.max(0,Math.min(r.bottom,viewport.bottom)-Math.max(r.top,viewport.top));if(visible<Math.min(r.height,viewport.height)*.45)continue;const distance=Math.abs((r.top+r.bottom)/2-center);if(distance<bestDistance){best=item;bestDistance=distance;}}
 }
 if(best&&scrollArea.scrollTop<24)best=mobilePreviews[0];
 else if(best&&scrollArea.scrollTop+scrollArea.clientHeight>=scrollArea.scrollHeight-24)best=mobilePreviews[mobilePreviews.length-1];
 if(best===activeMobilePreview)return;activeMobilePreview?.stop();activeMobilePreview=best;best?.start();
}
function queueMobilePreview(){if(!mobilePreviewFrame)mobilePreviewFrame=requestAnimationFrame(updateMobilePreview);}
scrollArea.addEventListener('scroll',queueMobilePreview,{passive:true});window.addEventListener('resize',queueMobilePreview);document.addEventListener('visibilitychange',queueMobilePreview);new MutationObserver(queueMobilePreview).observe(document.querySelector('#panel-motion'),{attributes:true,attributeFilter:['hidden']});new MutationObserver(queueMobilePreview).observe(viewer,{attributes:true,attributeFilter:['open']});touchLayout.addEventListener('change',queueMobilePreview);queueMobilePreview();

// Resolve touch positions against all stickers, independent of pointer capture.
let touchPeelCard=null;
window.moveTouchPeel=function(point){const cards=[...document.querySelectorAll('.illustration-card')];let next=null,best=Infinity;for(const card of cards){const r=card.getBoundingClientRect();const dx=Math.max(r.left-point.x,0,point.x-r.right),dy=Math.max(r.top-point.y,0,point.y-r.bottom),d=Math.hypot(dx,dy);if(d<best){next=card;best=d;}}
 if(next!==touchPeelCard){touchPeelCard?.dispatchEvent(new CustomEvent('background-peel',{detail:null}));touchPeelCard=next;}touchPeelCard?.dispatchEvent(new CustomEvent('background-peel',{detail:point}));};
window.stopTouchPeel=function(){touchPeelCard?.dispatchEvent(new CustomEvent('background-peel',{detail:null}));touchPeelCard=null;};
