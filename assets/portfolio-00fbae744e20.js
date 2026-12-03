'use strict';
const siteRoot=document.currentScript?.src?new URL('../',document.currentScript.src).pathname:'/';
const $ = id => document.getElementById(id);
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const chipStyles=[
 ['🏛️','#ede4fb','#e3d1fa','#42334e','#584369','#c299ef'],
 ['💻','#f6eee1','#f5e6d2','#494036','#5d4935','#d8aa74'],
 ['⚙️','#e4efea','#d5ebdf','#304642','#40594e','#87c9b4'],
 ['','#f8e6eb','#f8d7e2','#4e353e','#623f4d','#e591ac'],
 ['🐸','#e5ecf9','#d9e6fc','#33445b','#3c5071','#8fb5ec'],
 ['✨','#eee7f9','#e7dafa','#41364f','#553e73','#bf98f1'],
 ['🎙️','#f8ebde','#f7dfc3','#4b392e','#684936','#e8aa76'],
 ['🫧','#e3eff8','#d8ebf9','#313f52','#3a536a','#8fc6ef'],
 ['💌','#f5e9ef','#f4dce9','#493640','#623e57','#e3a0c7']
];
const chipBlurbs=['Architecture at JMI','Product Designer at IIT Delhi','I worked in mixed reality','I designed dashboards','I designed for NEXA and Arena','Independent design and prototypes','I write and produce music','Find me online','Hi, let’s talk · +91 88267 56314'];
const chapters = [
 {id:'architecture',name:'Architecture',intro:'I studied architecture at Jamia Millia Islamia. It’s where I learned to think about scale, movement and how people inhabit a space.'},
 {id:'product',name:'Product Design',title:'IIT Delhi - UI/UX',intro:'At IIT Delhi, I moved from designing spaces to designing products and interactions. I earned my M.Des and worked across physical and digital design.'},
 {id:'siemens',name:'Siemens',intro:'I worked in UX research at Siemens, exploring how mixed-reality interactions fit into physical spaces and shared activities.'},
 {id:'tcs',name:'TCS',intro:'At TCS Design Studio, I designed enterprise tools for people making decisions with complex information.'},
 {id:'frog',name:'frog / Capgemini Invent',intro:'As a UX Designer II at frog / Capgemini Invent, I worked across the Maruti Suzuki digital ecosystem.'},
 {id:'ai',name:'Freelance Projects'},
 {id:'music',name:'Music'},
 {id:'socials',name:'Socials',intro:'You can find me on'},
 {id:'contact',name:'Contact me'}
];
const defaultChapter=chapters.findIndex(chapter=>chapter.id==='product');
const images = Object.fromEntries(Object.entries({"architecture-study-09-thumb":"/assets/architecture-study-09-thumb.jpg","nexa-study-archetypes":"/assets/nexa-study-archetypes.webp","crisis-study-double-diamond":"/assets/crisis-study-double-diamond.jpg","architecture-study-16":"/assets/architecture-study-16.webp","architecture-study-02":"/assets/architecture-study-02.webp","architecture-study-03":"/assets/architecture-study-03.webp","arena-study-legacy":"/assets/arena-study-legacy.webp","arena-study-legacy-thumb":"/assets/arena-study-legacy-thumb.jpg","architecture-study-04-thumb":"/assets/architecture-study-04-thumb.jpg","architecture-study-10-thumb":"/assets/architecture-study-10-thumb.jpg","architecture-study-01":"/assets/architecture-study-01.webp","architecture-study-15":"/assets/architecture-study-15.webp","architecture-study-14":"/assets/architecture-study-14.webp","smiley-icon":"/assets/smiley-icon.png","arena-study-audit-scope":"/assets/arena-study-audit-scope.jpg","architecture-study-04":"/assets/architecture-study-04.webp","architecture-study-10":"/assets/architecture-study-10.webp","architecture-study-11":"/assets/architecture-study-11.webp","architecture-study-05":"/assets/architecture-study-05.webp","product-study-06-thumb":"/assets/product-study-06-thumb.jpg","arena-study-mood-board":"/assets/arena-study-mood-board.webp","crisis-study-typography":"/assets/crisis-study-typography.jpg","iit-branding-cover":"/assets/iit-branding-cover.jpg","nexa-study-photography":"/assets/nexa-study-photography.webp","architecture-study-13":"/assets/architecture-study-13.webp","architecture-study-07":"/assets/architecture-study-07.webp","architecture-study-06":"/assets/architecture-study-06.webp","architecture-study-12":"/assets/architecture-study-12.webp","portfolio-preview":"/assets/portfolio-preview.png","architecture-study-02-thumb":"/assets/architecture-study-02-thumb.jpg","architecture-study-16-thumb":"/assets/architecture-study-16-thumb.jpg","smiley-touch":"/assets/smiley-touch.png","arena-study-palette":"/assets/arena-study-palette.jpg","architecture-study-08-thumb":"/assets/architecture-study-08-thumb.jpg","product-study-01-thumb":"/assets/product-study-01-thumb.jpg","nexa-study-interview-1":"/assets/nexa-study-interview-1.webp","sio-study-priorities":"/assets/sio-study-priorities.webp","product-study-01":"/assets/product-study-01.webp","architecture-study-11-thumb":"/assets/architecture-study-11-thumb.jpg","product-study-03":"/assets/product-study-03.webp","architecture-study-05-thumb":"/assets/architecture-study-05-thumb.jpg","nexa-study-interview-2":"/assets/nexa-study-interview-2.webp","product-study-02":"/assets/product-study-02.webp","nexa-study-goals":"/assets/nexa-study-goals.webp","product-study-06":"/assets/product-study-06.jpg","product-study-07":"/assets/product-study-07.jpg","product-study-07-thumb":"/assets/product-study-07-thumb.jpg","product-study-05":"/assets/product-study-05.webp","product-study-04":"/assets/product-study-04.webp","product-study-10":"/assets/product-study-10.webp","architecture-study-03-thumb":"/assets/architecture-study-03-thumb.jpg","nexa-3-video":"/assets/nexa-3.mp4","crisis-study-controls":"/assets/crisis-study-controls.jpg","crisis-study-iconography":"/assets/crisis-study-iconography.jpg","product-study-09":"/assets/product-study-09.webp","sio-study-entry":"/assets/sio-study-entry.webp","product-study-02-thumb":"/assets/product-study-02-thumb.jpg","product-study-08":"/assets/product-study-08.webp","crisis-study-news":"/assets/crisis-study-news.webp","cv":"/assets/Ish-Singh-CV.pdf","architecture-study-06-thumb":"/assets/architecture-study-06-thumb.jpg","crisis-study-card-sorting":"/assets/crisis-study-card-sorting.webp","architecture-study-12-thumb":"/assets/architecture-study-12-thumb.jpg","product-study-04-thumb":"/assets/product-study-04-thumb.jpg","crisis-study-cover":"/assets/crisis-study-cover.webp","sio-study-context":"/assets/sio-study-context.webp","crisis-study-interview-guide":"/assets/crisis-study-interview-guide.webp","product-study-10-thumb":"/assets/product-study-10-thumb.jpg","sio-study-timeline":"/assets/sio-study-timeline.webp","product-study-09-thumb":"/assets/product-study-09-thumb.jpg","architecture-study-14-thumb":"/assets/architecture-study-14-thumb.jpg","crisis-study-empathy-map":"/assets/crisis-study-empathy-map.webp","crisis-study-information-architecture":"/assets/crisis-study-information-architecture.webp","icarus-cover":"/assets/icarus-cover.png","smiley-share":"/assets/smiley-share.png","crisis-study-concept-sketches":"/assets/crisis-study-concept-sketches.webp","apron-cover":"/assets/apron-cover.jpg","nexa-study-activities":"/assets/nexa-study-activities.webp","arena-3-video":"/assets/arena-3.mp4","product-study-03-thumb":"/assets/product-study-03-thumb.jpg","sio-study-architecture":"/assets/sio-study-architecture.webp","arena-study-palette-thumb":"/assets/arena-study-palette-thumb.jpg","architecture-study-08":"/assets/architecture-study-08.webp","arena-study-audit-findings":"/assets/arena-study-audit-findings.jpg","architecture-study-09":"/assets/architecture-study-09.webp","arena-study-values":"/assets/arena-study-values.webp","crisis-study-component-states":"/assets/crisis-study-component-states.webp","architecture-study-13-thumb":"/assets/architecture-study-13-thumb.jpg","architecture-study-07-thumb":"/assets/architecture-study-07-thumb.jpg","product-study-05-thumb":"/assets/product-study-05-thumb.jpg","arena-study-icons":"/assets/arena-study-icons.jpg","nexa-study-approach":"/assets/nexa-study-approach.webp","sio-study-overload":"/assets/sio-study-overload.webp","crisis-study-home":"/assets/crisis-study-home.webp","architecture-study-15-thumb":"/assets/architecture-study-15-thumb.jpg","product-study-08-thumb":"/assets/product-study-08-thumb.jpg","architecture-study-01-thumb":"/assets/architecture-study-01-thumb.jpg","crisis-study-interview-insights":"/assets/crisis-study-interview-insights.jpg","crisis-study-project-brief":"/assets/crisis-study-project-brief.jpg","nexa-study-components":"/assets/nexa-study-components.webp","nexa-extra-1":"/assets/nexa-extra-1.webp","icarus-design-1":"/assets/icarus-design-1.webp","car-0":"/assets/car-0.webp","nexa-1":"/assets/nexa-1.webp","sio-1":"/assets/sio-1.webp","bajaj-2":"/assets/bajaj-2.webp","aspataal-1":"/assets/aspataal-1.webp","pito-5":"/assets/pito-5.webp","bharat-4":"/assets/bharat-4.webp","bharat-5":"/assets/bharat-5.webp","pito-4":"/assets/pito-4.webp","aspataal-0":"/assets/aspataal-0.webp","bajaj-3":"/assets/bajaj-3.webp","sio-0":"/assets/sio-0.webp","nexa-0":"/assets/nexa-0.webp","car-1":"/assets/car-1.webp","icarus-design-0":"/assets/icarus-design-0.webp","nexa-extra-0":"/assets/nexa-extra-0.webp","bajaj-4":"/assets/bajaj-4.webp","pito-3":"/assets/pito-3.webp","bharat-2":"/assets/bharat-2.webp","mixed-reality-2":"/assets/mixed-reality-2.webp","audio-1":"/assets/audio-1.webp","arena-3":"/assets/arena-3.webp","finance-1":"/assets/finance-1.webp","car-6":"/assets/car-6.webp","finance-0":"/assets/finance-0.webp","arena-2":"/assets/arena-2.webp","audio-0":"/assets/audio-0.webp","bharat-3":"/assets/bharat-3.webp","pito-2":"/assets/pito-2.webp","aspataal-6":"/assets/aspataal-6.webp","bajaj-5":"/assets/bajaj-5.webp","bharat-0":"/assets/bharat-0.webp","pito-1":"/assets/pito-1.webp","aspataal-5":"/assets/aspataal-5.webp","bajaj-6":"/assets/bajaj-6.webp","car-4":"/assets/car-4.webp","finance-3":"/assets/finance-3.webp","arena-1":"/assets/arena-1.webp","audio-3":"/assets/audio-3.webp","mixed-reality-0":"/assets/mixed-reality-0.webp","mixed-reality-1":"/assets/mixed-reality-1.webp","audio-2":"/assets/audio-2.webp","arena-0":"/assets/arena-0.webp","finance-2":"/assets/finance-2.webp","car-5":"/assets/car-5.webp","aspataal-4":"/assets/aspataal-4.webp","pito-0":"/assets/pito-0.webp","bharat-1":"/assets/bharat-1.webp","car-2":"/assets/car-2.webp","arena-extra-1":"/assets/arena-extra-1.webp","bharat-6":"/assets/bharat-6.webp","aspataal-3":"/assets/aspataal-3.webp","bajaj-0":"/assets/bajaj-0.webp","nexa-3":"/assets/nexa-3.webp","sio-2":"/assets/sio-2.webp","bajaj-1":"/assets/bajaj-1.webp","aspataal-2":"/assets/aspataal-2.webp","audio-4":"/assets/audio-4.webp","arena-extra-0":"/assets/arena-extra-0.webp","finance-4":"/assets/finance-4.webp","icarus-design-2":"/assets/icarus-design-2.webp","car-3":"/assets/car-3.webp"}).map(([key,path])=>[key,siteRoot+path.slice(1)]));
const rail=$('chapters'),track=$('track'),menu=$('menu');
if('scrollRestoration' in history)history.scrollRestoration='manual';
const desktopRail=matchMedia('(min-width: 681px)');
const detail=$('chapterDetailTemplate').content.firstElementChild.cloneNode(true);
let expanded=null,landed=null,blurbTimer=0,railMotion=null;
const copies=[];
let preview=null,scrollTimer=0,previewFrame=0,detentTimer=0,scrollChanged=false;
let segment=0, drag=null, pinchedClick=false, closing=false, centerFrame=0;

for(let copy=0;copy<5;copy++){
 const group=document.createElement('div');group.className='group';
 if(copy!==2)group.setAttribute('aria-hidden','true');
 chapters.forEach((chapter,index)=>{
  const slot=document.createElement('div');slot.className='chapter-slot';
  const button=document.createElement('button');button.type='button';button.className='chapter';button.dataset.id=chapter.id;button.dataset.index=index;
  button.tabIndex=copy===2&&index===defaultChapter?0:-1;
  button.setAttribute('aria-expanded','false');
  const [emoji,pill,chosen,night,nightChosen,glow]=chipStyles[index];
  for(const [key,value] of Object.entries({
   pill,chosen,night,'night-chosen':nightChosen,glow
  }))button.style.setProperty('--'+key,value);
  const glyph=document.createElement('span');glyph.className='chapter-glyph';glyph.setAttribute('aria-hidden','true');
  if(chapter.id==='tcs'){
   glyph.innerHTML='<span class="tcs-board"><b>TCS</b><svg viewBox="0 0 22 12" aria-hidden="true"><path d="M2 10h18M3 8l5-3 3 2 6-5 3 1"/></svg></span>';
  }else{
   const graphic=document.createElement('span');graphic.className='chapter-emoji';graphic.textContent=emoji;glyph.append(graphic);
  }
  button.setAttribute('aria-label',chapter.name);
  const line=document.createElement('span');line.className='chapter-line';
  const label=document.createElement('span');label.className='chapter-label';label.dataset.label=chapter.name;
  const labelText=document.createElement('span');labelText.textContent=chapter.name;label.append(labelText);
  const expander=document.createElement('span');expander.className='chip-expander';expander.setAttribute('aria-hidden','true');
  const ticker=document.createElement('span');ticker.className='chip-ticker';ticker.setAttribute('aria-hidden','true');
  const belt=document.createElement('span');belt.className='chip-ticker-belt';
  for(let repeat=0;repeat<2;repeat++){
   const words=document.createElement('span');words.textContent=(chapter.title||chapter.name)+' - '+chipBlurbs[index];belt.append(words);
  }
  ticker.append(belt);line.append(label,expander,ticker);button.append(glyph,line);
  button.addEventListener('click',event=>activateChip(event,button,chapter));
  slot.append(button);group.append(slot);
 });
 track.append(group);copies.push(group);
}
function activateChip(event,button,chapter){
 if(pinchedClick){event.preventDefault();return;}
 if(expanded){if(performance.now()-lastChapterSwipe>=280)switchChapter(button);return;}
 const atAnchor=Math.abs(anchorOffset(button)-rail.scrollLeft)<=2;
 const tickerStarted=button.querySelector('.chip-ticker-belt').classList.contains('is-moving');
 if(!railMotion&&atAnchor&&landed===button&&(tickerStarted||reduced.matches)){
  openChapter(chapter,button);
  return;
 }
 if(railMotion?.button!==button)requestSnap(button);
}
function normalize(x){
 if(!segment)return x;
 return ((x-segment*2)%segment+segment)%segment+segment*2;
}
function anchorX(){
 return desktopRail.matches?rail.getBoundingClientRect().left+rail.clientWidth/2:$('home').getBoundingClientRect().left;
}
function chipAnchor(item){
 const bounds=item.getBoundingClientRect();
 return desktopRail.matches?bounds.left+bounds.width/2:bounds.left;
}
function closestToAnchor(){
 const anchor=anchorX();

 let winner=null,best=Infinity;
 for(const slot of copies.flatMap(group=>Array.from(group.children))){
  const item=slot?.firstElementChild;
  if(!item)continue;
  const distance=Math.abs(chipAnchor(item)-anchor);
  if(distance<best){best=distance;winner=item;}
 }
 return winner;
}
function releaseBlurb(){
 stopCentering();
 if(!landed)return;
 clearTimeout(blurbTimer);
 landed.classList.remove('landed');
 landed.querySelector('.chip-ticker-belt').classList.remove('is-moving');
 landed=null;
}
function landBlurb(item){
 if(landed===item||expanded)return;
 releaseBlurb();landed=item;
 if(!item)return;
 const stretch=item.querySelector('.chip-expander'),belt=item.querySelector('.chip-ticker-belt');
 const base=item.offsetWidth-stretch.offsetWidth-(parseFloat(getComputedStyle(stretch).marginLeft)||0);
 const idealWidth=desktopRail.matches?208:Math.min(208,Math.round((rail.getBoundingClientRect().left+rail.clientWidth/2)-anchorX()));
 const target=item.dataset.id==='frog'?Math.max(idealWidth,base+12):idealWidth;
 item.dataset.baseWidth=base;
 item.style.setProperty('--blurb-width',(target-base)+'px');
 item.classList.add('landed');
 centerDuring(item,480);
 blurbTimer=setTimeout(()=>{
  if(landed!==item||expanded)return;
  belt.style.setProperty('--ticker-time',Math.max(7,belt.scrollWidth/68)+'s');
  belt.classList.add('is-moving');
 },200);
}
let lastRailWheel=-Infinity,railWheelFrame=0,railWheelDistance=0;
let railTouchDown=false,railTouchScrolling=false;
function updatePreview(){
 if(!segment||expanded)return;
 const next=closestToAnchor();
 if(next!==preview){
  releaseBlurb();
  preview?.classList.remove('preview','attached');
  preview=next;preview?.classList.add('preview');
 }
 if(!next)return;
 const distance=Math.abs(chipAnchor(next)-anchorX());
 const canLand=desktopRail.matches?!railMotion&&distance<=2:(!railMotion||railMotion.button===next)&&distance<=clamp(rail.clientWidth*.08,24,65);
 if(canLand&&!drag&&performance.now()-lastRailWheel>=95)landBlurb(next);
}
function queuePreview(){
 if(!previewFrame)previewFrame=requestAnimationFrame(()=>{previewFrame=0;updatePreview();});
}
function anchorOffset(item){return rail.scrollLeft+chipAnchor(item)-anchorX();}
function stopCentering(){
 if(centerFrame)cancelAnimationFrame(centerFrame);
 centerFrame=0;
}
function centerDuring(item,duration){
 stopCentering();
 if(!desktopRail.matches)return;
 rail.scrollLeft=anchorOffset(item);
 if(reduced.matches)return;
 const end=performance.now()+duration;
 const center=now=>{
  rail.scrollLeft=anchorOffset(item);
  centerFrame=now<end?requestAnimationFrame(center):0;
 };
 centerFrame=requestAnimationFrame(center);
}
function attach(item){
 if(!item||!scrollChanged)return;
 scrollChanged=false;item.classList.remove('attached');
 requestAnimationFrame(()=>item.classList.add('attached'));
 clearTimeout(detentTimer);
 detentTimer=setTimeout(()=>item.classList.remove('attached'),350);
 if(!reduced.matches&&matchMedia('(pointer: coarse)').matches&&navigator.userActivation?.hasBeenActive)navigator.vibrate?.(8);
}
function stopRailMotion(){
 stopCentering();
 if(!railMotion)return;
 cancelAnimationFrame(railMotion.frame);
 railMotion=null;
}
function chipClosest(index){
 const x=anchorX();
 const buttons=copies.map(group=>group.children[index].firstElementChild);
 return buttons.reduce((a,b)=>Math.abs(chipAnchor(a)-x)<=Math.abs(chipAnchor(b)-x)?a:b);
}
function requestSnap(button){
 stopRailMotion();clearTimeout(scrollTimer);
 if(!button||expanded)return;
 const index=Number(button.dataset.index),bounds=button.getBoundingClientRect();
 if(bounds.right<=0||bounds.left>=innerWidth)button=chipClosest(index);
 const from=rail.scrollLeft,distance=Math.abs(anchorOffset(button)-from);
 if(landed!==button)releaseBlurb();
 const finish=()=>{
  railMotion=null;
  rail.scrollLeft=anchorOffset(button);
  if(rail.scrollLeft<segment||rail.scrollLeft>=segment*3.35){
   rail.scrollLeft=normalize(rail.scrollLeft);
   button=chipClosest(index);rail.scrollLeft=anchorOffset(button);
  }
  updatePreview();attach(button);landBlurb(button);
 };
 if(reduced.matches||distance<1.5){finish();return;}
 const state={button,frame:0,start:performance.now()};
 railMotion=state;
 const duration=clamp(235+distance*.19,255,470);
 const move=now=>{
  if(railMotion!==state)return;
  const progress=clamp((now-state.start)/duration,0,1);
  const ease=1-(1-progress)**3;
  rail.scrollLeft=from+(anchorOffset(button)-from)*ease;
  if(progress>=1){finish();return;}
  state.frame=requestAnimationFrame(move);
 };
 state.frame=requestAnimationFrame(move);
}
function settle(){
 if(drag||railTouchDown||expanded||menu.open||railMotion||railWheelFrame||centerFrame||!segment)return;
 if(railTouchScrolling){
  railTouchScrolling=false;
  const position=rail.scrollLeft,target=wrapRail(position);
  if(Math.abs(position-target)>1)rail.scrollLeft=target;
 }
 const item=closestToAnchor();
 if(!item)return;
 if(Math.abs(anchorOffset(item)-rail.scrollLeft)>1.5){requestSnap(item);return;}
 attach(item);landBlurb(item);
}
function layoutRail(){
 if(expanded||railMotion)return;
 releaseBlurb();
 const previous=segment, within=previous?(rail.scrollLeft-previous*2)/previous:0;
 segment=copies[0].getBoundingClientRect().width;
 const openingPosition=anchorOffset(copies[2].children[defaultChapter].firstElementChild);
 rail.scrollLeft=previous?normalize(segment*(2+within)):openingPosition;
 updatePreview();
 clearTimeout(scrollTimer);scrollTimer=setTimeout(settle,160);
}

new ResizeObserver(layoutRail).observe(rail);
function settleRailAfter(delay=95){
 clearTimeout(scrollTimer);
 scrollTimer=setTimeout(settle,delay);
}
function wrapRail(position){
 if(!segment)return position;
 const limit=rail.scrollWidth-rail.clientWidth;
 const reserve=Math.min(segment*.6,limit/3);
 if(position>=reserve&&position<=limit-reserve)return position;
 return position+segment*Math.round((limit/2-position)/segment);
}
function moveRailBy(delta){
 rail.scrollLeft=wrapRail(rail.scrollLeft+delta);
 queuePreview();
}
rail.addEventListener('scroll',()=>{
 if(expanded||centerFrame)return;
 if(railTouchDown||railTouchScrolling){
  if(!railTouchScrolling){
   railTouchScrolling=true;scrollChanged=true;releaseBlurb();
  }
  settleRailAfter(180);
  return;
 }
 if(!railMotion){
  const position=rail.scrollLeft,target=wrapRail(position);
  if(Math.abs(position-target)>1)rail.scrollLeft=target;
  settleRailAfter();
 }
 queuePreview();
},{passive:true});
rail.addEventListener('focusin',queuePreview);
rail.addEventListener('touchstart',()=>{
 if(expanded||menu.open)return;
 railTouchDown=true;
 stopRailMotion();stopRailWheel();clearTimeout(scrollTimer);
},{passive:true});
for(const eventName of ['touchend','touchcancel'])rail.addEventListener(eventName,event=>{
 if(!railTouchDown||event.touches.length)return;
 railTouchDown=false;settleRailAfter(180);
},{passive:true});
function stopRailWheel(){
 cancelAnimationFrame(railWheelFrame);
 railWheelFrame=0;railWheelDistance=0;
}
function animateRailWheel(){
 railWheelFrame=0;
 if(expanded||menu.open){stopRailWheel();return;}
 const step=Math.abs(railWheelDistance)<1?railWheelDistance:railWheelDistance*.4;
 moveRailBy(step);
 railWheelDistance-=step;
 if(railWheelDistance)railWheelFrame=requestAnimationFrame(animateRailWheel);
 else settleRailAfter();
}
document.querySelector('.stage').addEventListener('wheel',e=>{
 if(expanded||menu.open||e.ctrlKey||(!rail.contains(e.target)&&desktopRail.matches))return;
 const delta=Math.abs(e.deltaX)>=Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 if(!delta)return;
 e.preventDefault();
 stopRailMotion();releaseBlurb();scrollChanged=true;lastRailWheel=performance.now();
 const distance=delta*(e.deltaMode===1?17:e.deltaMode===2?rail.clientWidth:1);
 if(reduced.matches){moveRailBy(distance);settleRailAfter();return;}
 railWheelDistance+=distance;
 if(!railWheelFrame)railWheelFrame=requestAnimationFrame(animateRailWheel);
},{passive:false});
rail.addEventListener('pointerdown',e=>{
 if(expanded||drag||e.pointerType==='touch'||!e.isPrimary||e.button!==0)return;
 stopRailMotion();stopRailWheel();
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastTime:e.timeStamp,velocity:0,active:false};
 pinchedClick=false;
});
rail.addEventListener('pointermove',e=>{
 if(drag?.id!==e.pointerId)return;
 const distance=e.clientX-drag.x;
 if(!drag.active){
  if(Math.abs(distance)<=5||Math.abs(distance)<Math.abs(e.clientY-drag.y))return;
  releaseBlurb();clearTimeout(scrollTimer);scrollChanged=true;drag.active=true;
  rail.setPointerCapture(e.pointerId);rail.classList.add('dragging');
 }
 const delta=drag.lastX-e.clientX,elapsed=Math.max(4,e.timeStamp-drag.lastTime);
 drag.velocity=clamp(drag.velocity*.28+delta/elapsed*.72,-5,5);
 drag.lastX=e.clientX;drag.lastTime=e.timeStamp;
 moveRailBy(delta);
});
function coastRail(velocity){
 const state={frame:0};
 let last=performance.now();
 railMotion=state;
 function move(now){
  if(railMotion!==state)return;
  const elapsed=clamp(now-last,0,32);last=now;
  moveRailBy(velocity*elapsed);
  velocity*=Math.exp(-elapsed/155);
  if(Math.abs(velocity)<.055){railMotion=null;settle();return;}
  state.frame=requestAnimationFrame(move);
 }
 state.frame=requestAnimationFrame(move);
}
for(const name of ['pointerup','pointercancel','lostpointercapture','pointerleave'])rail.addEventListener(name,e=>{
 if(drag?.id!==e.pointerId||(name==='pointerleave'&&drag.active))return;
 const {active,velocity,lastTime}=drag;
 pinchedClick=active;drag=null;rail.classList.remove('dragging');
 if(active){
  setTimeout(()=>{pinchedClick=false;},0);
  if(name==='pointerup'&&!reduced.matches&&e.timeStamp-lastTime<90&&Math.abs(velocity)>.16)coastRail(velocity);
  else settleRailAfter();
 }
});
function currentGroup(group,index){
 for(const g of copies){
  if(g===group)g.removeAttribute('aria-hidden');
  else g.setAttribute('aria-hidden','true');
  for(const slot of g.children)slot.firstElementChild.tabIndex=-1;
 }
 group.children[index].firstElementChild.tabIndex=0;
}
rail.addEventListener('keydown',e=>{
 const item=e.target.closest('.chapter');if(!item||expanded)return;
 const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(!dir)return;
 e.preventDefault();
 if(!segment)return;
 stopRailMotion();
 const index=(Number(item.dataset.index)+dir+chapters.length)%chapters.length;
 const buttons=[...track.querySelectorAll('[data-index="'+index+'"]')];
 const itemCenter=anchorOffset(item);
 const adjacent=buttons.reduce((best,candidate)=>{
  const distance=(anchorOffset(candidate)-itemCenter)*dir;
  return distance>1&&(!best||distance<(anchorOffset(best)-itemCenter)*dir)?candidate:best;
 },null)||copies[2].children[index].firstElementChild;
 rail.scrollLeft=normalize(anchorOffset(adjacent));
 const next=closestToAnchor();
 currentGroup(next.parentElement.parentElement,index);next.focus({preventScroll:true});
 scrollChanged=true;updatePreview();attach(next);
});
const themeButtons=[$('home'),$('menuTheme')];
function applyTheme(dark){
 document.documentElement.dataset.theme=dark?'dark':'light';
 for(const button of themeButtons){
  button.setAttribute('aria-pressed',String(dark));
  button.setAttribute('aria-label',dark?'Ish Singh, switch to light mode':'Ish Singh, switch to night mode');
 }
 document.querySelector('meta[name="theme-color"]').content=dark?'#0b0b0d':'#f4f3f5';
}
applyTheme(true);
function revealCircle(control,event){
 const bounds=control.getBoundingClientRect();
 const pointer=event?.detail>0&&event.clientX>=bounds.left&&event.clientX<=bounds.right&&event.clientY>=bounds.top&&event.clientY<=bounds.bottom;
 const x=pointer?event.clientX:bounds.x+bounds.width/2,y=pointer?event.clientY:bounds.y+bounds.height/2;
 const radius=Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+2;
 return ['circle(0px at '+x+'px '+y+'px)','circle('+radius+'px at '+x+'px '+y+'px)'];
}
let themeTransition=false;
for(const themeButton of themeButtons)themeButton.addEventListener('click',event=>{
 if(themeTransition)return;
 const root=document.documentElement,dark=root.dataset.theme!=='dark';
 const commit=()=>applyTheme(dark);
 if(reduced.matches||!document.startViewTransition){commit();return;}
 themeTransition=true;root.setAttribute('data-theme-reveal','');
 const clips=revealCircle(themeButton,event);
 const transition=document.startViewTransition(commit);
 transition.ready.then(()=>{
  root.animate({clipPath:clips},{duration:440,easing:'cubic-bezier(.2,.72,.26,1)',fill:'both',pseudoElement:'::view-transition-new(root)'});
 }).catch(()=>{});
 transition.finished.finally(()=>{themeTransition=false;root.removeAttribute('data-theme-reveal');});
});
const chapterFacts={
 music:[['Artist','Ish Singh'],['Total views','18M'],['Most streamed','444 feat. Yudee'],['Total streams','12M+ and counting']],
 product:[['School','IIT Delhi'],['Dates','2019–2021'],['Projects','4']],
 siemens:[['Dates','July 2020–May 2021'],['Role','UX Researcher'],['Focus','UX research']],
 tcs:[['Dates','Jul 2021–Dec 2023'],['Role','UI/UX Designer'],['Focus','Enterprise dashboards']],
 frog:[['Dates','Jan 2024–Mar 2026'],['Role','UX Designer II'],['Focus','B2C, B2B and enterprise ecosystem']]
};
function addChapterFacts(container,chapter){
 const facts=chapterFacts[chapter.id];
 if(!facts)return;
 const list=document.createElement('dl');list.className='chapter-facts';
 for(const [label,value] of facts){
  const group=document.createElement('div'),term=document.createElement('dt'),data=document.createElement('dd');
  if(label==='Focus')group.className='chapter-focus';
  term.textContent=label;data.textContent=value;group.append(term,data);list.append(group);
 }
 container.append(list);
}
const project = (title, icon, description, details, media=[], url='', link='View website') => ({title,icon,description,details,media,url,link});
const mediaSeries = (prefix,count) => Array.from({length:count},(_,i)=>prefix+'-'+i);
const chapterProjects = {
 architecture:[
  project('Kepler','📐','Architecture project','Architectural studies and drawings.'),
  project('Thesis','📓','Architecture thesis','An independent architecture study at Jamia Millia Islamia.'),
  project('Hospital','🏥','Healthcare architecture','An architectural project focused on a hospital.'),
  project('Housing Society','🏘️','Residential architecture','A housing project at the scale of a residential community.'),
  project('Adaptive Reuse: An Aircraft Carrier','⚓','Adaptive reuse','An architectural study exploring adaptive reuse of an aircraft carrier.', [],'https://www.behance.net/gallery/84262433/Adaptive-Re-Use-An-Aircraft-Carrier','View on Behance'),
  project('Regeneration of Chandni Chowk','🏙️','Urban design','An urban design study on the regeneration of Chandni Chowk.', [],'https://www.behance.net/gallery/84259337/Urban-Design-Regeneration-Of-Chandni-Chowk','View on Behance')
 ],
 product:[
  project('Shared Information Organizer','🗂️','An app concept for organizing shared information.','SIO explores a single place to find and organize media shared across conversations.',mediaSeries('sio',3),'https://www.behance.net/gallery/102865719/UIUX-Shared-Information-Organisation-App-SIO','View on Behance'),
  project('Apron','🧵','Industrial design','A physical product design project from my M.Des at IIT Delhi.'),
  project('IIT Delhi branding','✳️','Visual identity','An identity design project for IIT Delhi.'),
  project('Coffee Mug for the Senses','☕','Industrial design','A product design study of the sensory experience of drinking coffee.'),
  project('Icarus Lamp','💡','Industrial design','A lighting design project developed with George Geo.', ['icarus-cover',...mediaSeries('icarus-design',3)],'https://www.behance.net/gallery/91610039/PRODUCT-DESIGN-Icarus-Lamp','View on Behance'),
  project('Bloo','🗓️','Class management app concept','Bloo explores bringing the information needed to manage a class into one place.')
 ],
 siemens:[
  project('Mixed Reality','🥽','Research and prototyping across MR and VR.','I explored how mixed-reality interactions could support activities in shared physical spaces.',mediaSeries('mixed-reality',3),'https://www.behance.net/gallery/154701881/MIXED-REALITY-UIUX-Socio-Technical-Systems','View on Behance')
 ],
 tcs:[
  project('Crisis Management','🚨','Internal crisis alerts and response protocols.','An internal Android app for location-specific crisis alerts, response protocols and staff communications.',[],'https://www.behance.net/gallery/194745559/UXUI-Crisis-Management-Application','View on Behance'),
  project('PITO','📊','Enterprise design','An enterprise design project from my time at TCS Design Studio.')
 ],
 frog:[
  project('NEXA','🚘','Vehicle discovery and interaction design.','I worked on how customers explore the NEXA lineup and discover individual vehicles online.',mediaSeries('nexa',4),'https://www.nexaexperience.com/'),
  project('Arena / Maruti','🛞','Vehicle discovery, model information and enquiries.','I led UX work on Arena’s digital platform, covering how people find vehicles, read model information and enquire.',mediaSeries('arena',4),'https://www.marutisuzuki.com/arena')
 ],
 ai:[
  project('Bajaj Finserv','🏦','Financial product design','An AI-assisted design exploration for Bajaj Finserv.'),
  project('Personal Finance AI','💸','Money.me personal finance prototype','A working prototype for exploring spending, subscriptions and recurring expenses.',mediaSeries('finance',3),'https://ishsinghdes.github.io/money.me/'),
  project('Aspataal','🏥','Hospital management system','A hospital operations dashboard for patient care, ward activity, and bed and room management.'),
  project('Car Analytics','🚗','Automotive analytics','An AI-assisted prototype for presenting automotive data in a dashboard.'),
  project('Bharat Crypto','🪙','Crypto product exploration','An AI-assisted exploration of a crypto product for an Indian audience.'),
  project('Audio Visualizer','🎛️','Audio-reactive visuals','An experiment in translating sound into visuals.')
 ]
};

const profileLinks = {
 spotify:'https://open.spotify.com/artist/3ouHh5kK3likV9T9Cnv5W8',
 youtube:'https://www.youtube.com/watch?v=2TkjMkNgcHM',
 apple:'https://music.apple.com/us/artist/ish-singh/1793762599',
 linkedin:'https://www.linkedin.com/in/ish-singh/',
 github:'https://github.com/ishsinghdes',
 instagram:'https://www.instagram.com/ishtagramm/'
};
const platformIcons={"spotify":"M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z","youtube":"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z","apple":"M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z"};
function platformMark(key){
 const mark=chapterElement('span','platform-mark mark-'+key);
 mark.setAttribute('aria-hidden','true');
 mark.innerHTML='<svg viewBox="0 0 24 24"><path d="'+platformIcons[key]+'"/></svg>';
 return mark;
}
const cvLink=images.cv;
function chapterElement(tag,className,copy){
 const element=document.createElement(tag);
 if(className)element.className=className;
 if(copy)element.textContent=copy;
 return element;
}
function chapterLink(label,url,className='chapter-link'){
 const link=chapterElement('a',className,label);
 link.href=url;
 if(url.startsWith('https://')){link.target='_blank';link.rel='noopener';}
 return link;
}
function buildSocials(container){
 const stickers=chapterElement('div','social-stickers');
 const destinations=[
  ['LinkedIn','in',profileLinks.linkedin],
  ['GitHub','<svg viewBox="0 0 24 24"><path d="M7 18c-3 0-4-2-4-5 0-2 1-4 3-5l1-3 4 2h2l4-2 1 3c2 1 3 3 3 5 0 3-1 5-4 5M9 20v-3m6 3v-3"/></svg>',profileLinks.github],
  ['Spotify',null,profileLinks.spotify,'spotify'],
  ['Instagram','◎',profileLinks.instagram],
  ['X','𝕏','https://x.com/search?q=%22Ish%20Singh%22&f=user'],
  ['Apple Music',null,profileLinks.apple,'apple']
 ];
 for(const [name,icon,url,platform] of destinations){
  const sticker=chapterLink('',url,'social-sticker');
  sticker.dataset.platform=name.toLowerCase();
  const mark=platform?platformMark(platform):chapterElement('b');
  if(icon?.startsWith('<svg'))mark.innerHTML=icon;
  else if(icon)mark.textContent=icon;
  mark.setAttribute('aria-hidden','true');
  sticker.append(mark,chapterElement('span','',name));
  if(name==='X')sticker.setAttribute('aria-label','Find Ish Singh on X');
  stickers.append(sticker);
 }
 container.append(stickers);
}
function buildContact(container){
 const layout=chapterElement('div','contact-layout');
 const actions=chapterElement('div','contact-actions');
 for(const [name,icon,url] of [
  ['Call me','📞','tel:+918826756314'],['Email','✉️','mailto:ishnishansingh@gmail.com']
 ]){
  const action=chapterLink(icon,url,'contact-action');
  action.setAttribute('aria-label',name);action.title=name;actions.append(action);
 }
 const paper=chapterLink('',cvLink,'cv-paper');
 paper.download='Ish-Singh-CV.pdf';
 paper.append(chapterElement('small','','Curriculum vitae'),chapterElement('strong','','Ish Singh'),chapterElement('span','','Product Designer'),chapterElement('i'),chapterElement('span','cv-download','Click to download CV'));
 layout.append(paper,actions);container.append(layout);
}

const exhibitions={"architecture":{"id":"architecture","slug":"architecture","title":"Architecture","overviewTitle":"Architecture","organization":"Jamia Millia Islamia","role":"B.Arch","duration":"2014–2019","location":"New Delhi, India","contributions":["Developed architectural studies and drawings during my B.Arch.","Worked across a thesis, healthcare and residential architecture projects."],"projects":[{"title":"Kepler","slug":"kepler","icon":"📐","type":"Architecture","role":"","date":null,"summary":"Architectural studies and drawings.","skills":[],"tools":[],"media":[],"headline":"Kepler","question":null,"metrics":[],"documented":["Impact"],"preview":null,"chapters":[{"name":"Brief","text":"Architectural studies and drawings.","images":[],"heading":"Kepler","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"From concept to design","video":null,"hasContent":false},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[]},{"title":"Thesis","slug":"thesis","icon":"📓","type":"Architecture thesis","role":"","date":null,"summary":"An independent architecture study at Jamia Millia Islamia.","skills":[],"tools":[],"media":[],"headline":"Thesis","question":null,"metrics":[],"documented":["Impact"],"preview":null,"chapters":[{"name":"Brief","text":"An independent architecture study at Jamia Millia Islamia.","images":[],"heading":"Thesis","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"From concept to design","video":null,"hasContent":false},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[]},{"title":"Hospital","slug":"hospital","icon":"🏥","type":"Healthcare architecture","role":"","date":null,"summary":"An architectural project focused on a hospital.","skills":[],"tools":[],"media":[],"headline":"Hospital","question":null,"metrics":[],"documented":["Impact"],"preview":null,"chapters":[{"name":"Brief","text":"An architectural project focused on a hospital.","images":[],"heading":"Hospital","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"From concept to design","video":null,"hasContent":false},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[]},{"title":"Housing Society","slug":"housing-society","icon":"🏘️","type":"Residential architecture","role":"","date":null,"summary":"A housing project at the scale of a residential community.","skills":[],"tools":[],"media":[],"headline":"Housing Society","question":null,"metrics":[],"documented":[],"preview":null,"chapters":[{"name":"Brief","text":"A housing project at the scale of a residential community.","images":[],"heading":"Housing Society","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"From concept to design","video":null,"hasContent":false},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[]},{"title":"Adaptive Reuse: An Aircraft Carrier","slug":"adaptive-reuse-an-aircraft-carrier","icon":"⚓","type":"Adaptive reuse","role":"","date":null,"summary":"An architectural study exploring adaptive reuse of an aircraft carrier.","skills":[],"tools":[],"media":[],"headline":"Adaptive Reuse: An Aircraft Carrier","question":null,"metrics":[],"documented":[],"preview":null,"chapters":[{"name":"Brief","text":"An architectural study exploring adaptive reuse of an aircraft carrier.","images":[],"heading":"Adaptive Reuse: An Aircraft Carrier","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"From concept to design","video":null,"hasContent":false},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[{"kind":"behance","label":"Behance case study","url":"https://www.behance.net/gallery/84262433/Adaptive-Re-Use-An-Aircraft-Carrier"}]},{"title":"Regeneration of Chandni Chowk","slug":"regeneration-of-chandni-chowk","icon":"🏙️","type":"Urban design","role":"","date":null,"summary":"An urban design study on the regeneration of Chandni Chowk.","skills":[],"tools":[],"media":[],"headline":"Regeneration of Chandni Chowk","question":null,"metrics":[],"documented":[],"preview":null,"chapters":[{"name":"Brief","text":"An urban design study on the regeneration of Chandni Chowk.","images":[],"heading":"Regeneration of Chandni Chowk","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"From concept to design","video":null,"hasContent":false},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[{"kind":"behance","label":"Behance case study","url":"https://www.behance.net/gallery/84259337/Urban-Design-Regeneration-Of-Chandni-Chowk"}]}],"behance":"https://www.behance.net/ishnishansingh","mosaic":[{"layout":"wide","artworks":[{"id":"architecture-study-01","alt":"Rocky landscape with a cluster of geodesic habitats under a red sky"}]},{"layout":"stack","artworks":[{"id":"architecture-study-02","alt":"Hospital entrance with planted terraces and a winding pedestrian ramp"},{"id":"architecture-study-03","alt":"Wide view of the hospital and its exterior ramp"},{"id":"architecture-study-04","alt":"Hospital emergency entrance with an ambulance"}]},{"layout":"pair","artworks":[{"id":"architecture-study-05","alt":"Exploded diagram of the redesigned INS Viraat decks"},{"id":"architecture-study-06","alt":"INS Viraat flight deck plan and longitudinal section"}]},{"layout":"feature","artworks":[{"id":"architecture-study-07","alt":"Overhead site plan of INS Viraat and its waterfront approach","title":"Thesis project","description":"Mixed-use redevelopment of the aircraft carrier INS Viraat off Colaba, Mumbai."}]},{"layout":"pair","artworks":[{"id":"architecture-study-08","alt":"Perspective view of INS Viraat and the public promenade"},{"id":"architecture-study-09","alt":"Expresso Uno coffee kiosk in wood and metal at night"}]},{"layout":"stack-reverse","artworks":[{"id":"architecture-study-10","alt":"Front elevation of Expresso Uno beneath a teal night sky"},{"id":"architecture-study-11","alt":"Helix Housing site plan and landscape details"},{"id":"architecture-study-12","alt":"Helix Housing apartment plans and interior renderings"}]},{"layout":"feature","artworks":[{"id":"architecture-study-13","alt":"Residential tower elevation and the diagrams behind its helical form","title":"Helix Housing","description":"Using organic forms to shape residential high-rises."}]},{"layout":"urban","artworks":[{"id":"architecture-study-14","alt":"Chandni Chowk plaza rendering and street cross-section"},{"id":"architecture-study-15","alt":"Chandni Chowk streetscape with rickshaws beneath a sunset","title":"Urban regeneration of Chandni Chowk","description":"Reimagining public space in India’s capital."},{"id":"architecture-study-16","alt":"Chandni Chowk street and pedestrian crossings in evening light"}]}]},"product":{"id":"product","slug":"iit-delhi","title":"IIT Delhi","overviewTitle":"UI/UX Design · IIT Delhi","organization":"IIT Delhi","role":"M.Des, Industrial Design (UI/UX)","duration":"2019–2021","location":"New Delhi, India","contributions":["Worked across digital and physical product design, class management and visual identity.","Collaborated with an IIT Delhi batchmate on SIO, including user testing and card sorting."],"projects":[{"title":"SIO","slug":"shared-information-organizer","icon":"🗂️","type":"Digital product concept","role":"UI/UX Design","date":null,"summary":"SIO explores a single place to find and organize media shared across conversations.","skills":["UX Research","User Testing","Information Architecture","Interaction Design"],"tools":[],"media":[{"id":"sio-0","alt":"Shared Information Organizer overview"},{"id":"sio-1","alt":"Shared Information Organizer screens"},{"id":"sio-2","alt":"Shared Information Organizer documentation"}],"headline":"SIO","question":null,"metrics":[],"documented":["Research"],"preview":null,"chapters":[{"name":"Brief","text":"Shared Information Organizer (SIO) is a mobile product concept for finding links, photos, and documents scattered across messaging and social apps. The idea was to bring them into a personal library that people could organise and search without remembering which app or conversation they came from.","images":[{"id":"sio-study-entry","alt":"SIO sign-in screen and Your Database, with separate sections for sent and received items"}],"heading":"One place to find what you’ve shared and received","quietHeading":true,"facts":[["Role","UI/UX"],["Scope","Digital product concept"],["Type","UI/UX · B2C product"],["Team size","2"]],"hasContent":true},{"name":"Research","text":"An IIT Delhi batchmate and I used interviews, card sorting, and user testing to explore what people wanted to keep, how they grouped it, and how they expected to find it again.","images":[],"heading":"How people keep track of shared information","blocks":[{"heading":"Information spread and overload","text":"The desk research looked at how links, images, and messages move between apps. The volume of incoming material made useful items easy to lose. Misinformation was part of the broader research context and made the original source worth keeping visible.","paired":true,"images":[{"id":"sio-study-context","alt":"Research board on digital information spreading across messaging and social platforms"},{"id":"sio-study-overload","alt":"Research collage illustrating information overload, false information, and misinformation"}]},{"heading":"What users wanted from a personal library","text":"Interviewees wanted to organise items their own way, control what appeared in their space, and keep saved material private. They also wanted to see what they had shared or received and keep track of how much space it took up.","images":[{"id":"sio-study-priorities","alt":"Interview synthesis showing organisation, safekeeping, personalisation, and storage management as design priorities"}]}],"hasContent":true},{"name":"Design","text":"The prototype gave people two starting points: browse what they sent or received, or search for a specific item across connected apps.","images":[],"heading":"From shared items to a searchable library","blocks":[{"heading":"Information architecture","text":"The proposed flow asks for permission before connecting an app, then groups items by type or source. People can browse a combined timeline or narrow it to one app, and filter by keyword, date, or source app.","images":[{"id":"sio-study-architecture","alt":"SIO information architecture from app permissions to sent and received timelines, search, and filters"}]},{"heading":"Browsing and reopening an item","text":"The Sent screens explore grid and list views grouped by time. Each item can show its source and open in the original app so people can return to the conversation or post for context.","images":[{"id":"sio-study-timeline","alt":"SIO Sent screens showing weekly grid and list views, search, and an item with an option to reopen it in the source app"}]}],"video":null,"hasContent":true},{"name":"Outcome","text":"A concept for organizing and sharing data and apps.","images":[],"heading":"Early feedback on the concept","blocks":[{"heading":"Survey results","metrics":[["15","Survey participants"],["98%","Approval rating"]],"note":"Project-reported results from a survey on the SIO concept."}],"hasContent":true}],"actions":[{"kind":"behance","label":"Behance case study","url":"https://www.behance.net/gallery/102865719/UIUX-Shared-Information-Organisation-App-SIO"}]},{"title":"Apron","slug":"apron","icon":"🧵","type":"Industrial design","role":"","date":null,"summary":"A physical product design project from my M.Des at IIT Delhi.","skills":["Industrial Design"],"tools":[],"media":[{"id":"apron-cover","alt":"Mix-use painter’s apron project cover"}],"headline":"Apron","question":null,"metrics":[],"documented":[],"preview":null,"chapters":[{"name":"Brief","text":"A physical product design project from my M.Des at IIT Delhi.","images":[{"id":"apron-cover","alt":"Mix-use painter’s apron project cover"}],"heading":"Apron","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":"A mix-use painter’s apron developed as an industrial design project.","images":[{"id":"apron-cover","alt":"Mix-use painter’s apron project cover"}],"heading":"From concept to design","video":null,"hasContent":true},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[{"kind":"behance","label":"Behance case study","url":"https://www.behance.net/gallery/105260403/PRODUCT-DESIGN-The-Painters-Apron-Mix-Use"}]},{"title":"IIT Delhi branding","slug":"iit-delhi-branding","icon":"✳️","type":"Visual identity","role":"","date":"2019","summary":"An identity design project for IIT Delhi.","skills":["Visual Identity"],"tools":[],"media":[{"id":"iit-branding-cover","alt":"IIT Delhi convocation visual identity cover"}],"headline":"IIT Delhi branding","question":null,"metrics":[],"documented":[],"preview":null,"chapters":[{"name":"Brief","text":"An identity design project for IIT Delhi.","images":[{"id":"iit-branding-cover","alt":"IIT Delhi convocation visual identity cover"}],"heading":"IIT Delhi branding","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":"A visual identity designed for IIT Delhi’s 2019 convocation.","images":[{"id":"iit-branding-cover","alt":"IIT Delhi convocation visual identity cover"}],"heading":"From concept to design","video":null,"hasContent":true},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[{"kind":"behance","label":"Behance case study","url":"https://www.behance.net/gallery/105220673/LOGO-DESIGN-IIT-Delhi-%28Convocation-2019%29"}]},{"title":"Coffee Mug for the Senses","slug":"coffee-mug-for-the-senses","icon":"☕","type":"Industrial design","role":"","date":null,"summary":"A product design study of the sensory experience of drinking coffee.","skills":["Industrial Design"],"tools":[],"media":[],"headline":"Coffee Mug for the Senses","question":null,"metrics":[],"documented":[],"preview":null,"chapters":[{"name":"Brief","text":"A product design study of the sensory experience of drinking coffee.","images":[],"heading":"Coffee Mug for the Senses","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"From concept to design","video":null,"hasContent":false},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[]},{"title":"Icarus Lamp","slug":"icarus-lamp","icon":"💡","type":"Lighting design","role":"","date":"2020","summary":"A lighting design project developed with George Geo.","skills":["Industrial Design"],"tools":[],"media":[{"id":"icarus-cover","alt":"Icarus Lamp project artwork"},{"id":"icarus-design-0","alt":"Icarus Lamp design board 1"},{"id":"icarus-design-1","alt":"Icarus Lamp design board 2"},{"id":"icarus-design-2","alt":"Icarus Lamp design board 3"}],"headline":"Icarus Lamp","question":null,"metrics":[],"documented":["Strategy"],"preview":null,"chapters":[{"name":"Brief","text":"A lighting design project developed with George Geo.","images":[{"id":"icarus-cover","alt":"Icarus Lamp project artwork"}],"heading":"Icarus Lamp","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":"The project boards document the collaborative lighting design through product visuals.","images":[{"id":"icarus-design-0","alt":"Icarus Lamp design board 1"},{"id":"icarus-design-1","alt":"Icarus Lamp design board 2"},{"id":"icarus-design-2","alt":"Icarus Lamp design board 3"}],"heading":"From concept to design","video":null,"hasContent":true},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[{"kind":"behance","label":"Behance case study","url":"https://www.behance.net/gallery/91610039/PRODUCT-DESIGN-Icarus-Lamp"}]},{"title":"Bloo","slug":"bloo","icon":"🗓️","type":"Class management app concept","role":"","date":null,"summary":"Bloo explores bringing the information needed to manage a class into one place.","skills":["Digital Product Design"],"tools":[],"media":[],"headline":"Bloo","question":null,"metrics":[],"documented":["Impact"],"preview":null,"chapters":[{"name":"Brief","text":"Bloo explores bringing the information needed to manage a class into one place.","images":[],"heading":"Bloo","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"From concept to design","video":null,"hasContent":false},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[]}],"degree":"M.Des","behance":"https://www.behance.net/ishnishansingh","featured":"shared-information-organizer","featuredLabel":"Digital Product Concept · UI/UX","mosaic":[{"layout":"pair","artworks":[{"id":"product-study-01","alt":"Coffee mug fabrication and early prototype studies"},{"id":"product-study-02","alt":"Coffee Mug for the Senses prototype and its components","title":"Coffee Mug for the Senses","description":"A study of the sensory experience of drinking coffee."}]},{"layout":"wide","artworks":[{"id":"product-study-03","alt":"Icarus Lamp mounted on a living room wall","title":"Icarus Lamp","description":"A lighting design project developed with George Geo."}]},{"layout":"pair","artworks":[{"id":"product-study-04","alt":"Icarus Lamp and its circular aperture"},{"id":"product-study-05","alt":"Bloo class management app screens and interaction flow","title":"Bloo","description":"A class management app concept."}]},{"layout":"wide","artworks":[{"id":"product-study-06","alt":"PITO visual identity and wordmark development","title":"PITO","description":"Branding and interface design for online interviews."}]},{"layout":"stack","artworks":[{"id":"product-study-07","alt":"Annotated PITO interview interface showing the test area, participants and chat"},{"id":"product-study-08","alt":"PITO interview completion screen on a laptop"},{"id":"product-study-09","alt":"PITO candidate waiting room on a laptop"}]},{"layout":"wide","artworks":[{"id":"product-study-10","alt":"PITO splash screen and sign-in options for candidates and interviewers"}]}]},"siemens":{"id":"siemens","slug":"siemens","title":"Siemens","overviewTitle":"Siemens","organization":"Siemens","role":"UX Researcher","duration":"July 2020–May 2021","location":"Bengaluru, India","contributions":["Researched how people interact with mixed and virtual reality in shared physical spaces.","Explored urban planning and communication scenarios using MR and VR prototypes."],"projects":[{"title":"Mixed Reality","slug":"mixed-reality","icon":"🥽","type":"MR/VR research","role":"UX Researcher","date":null,"summary":"I explored how mixed-reality interactions could support activities in shared physical spaces.","skills":["UX Research","Mixed Reality","Prototyping"],"tools":["Microsoft VR","Xbox Kinect"],"media":[{"id":"mixed-reality-0","alt":"Siemens mixed-reality project overview"},{"id":"mixed-reality-1","alt":"Siemens mixed-reality research illustration"},{"id":"mixed-reality-2","alt":"Mixed-reality case study documentation"}],"headline":"What if cities could be explored in layers?","question":"How could people explore urban mobility data in a shared physical space?","metrics":[],"documented":["Impact"],"preview":null,"chapters":[{"name":"Brief","text":"Explore how an immersive interaction fits into the surrounding physical environment and shared activities.","images":[{"id":"mixed-reality-0","alt":"Siemens mixed-reality project overview"}],"heading":"What if cities could be explored in layers?","hasContent":true},{"name":"Research","text":"I explored mixed and virtual reality interactions in shared physical environments, using urban planning and communication scenarios.","images":[{"id":"mixed-reality-1","alt":"Siemens mixed-reality research illustration"}],"heading":"Understanding the problem","hasContent":true},{"name":"Design","text":"The previous case study describes MR/VR studies and prototypes using Microsoft VR and Xbox Kinect.","images":[{"id":"mixed-reality-1","alt":"Siemens mixed-reality research illustration"},{"id":"mixed-reality-2","alt":"Mixed-reality case study documentation"}],"heading":"From concept to design","video":null,"hasContent":true},{"name":"Outcome","text":"Use urban-planning and communication scenarios to explore applications of mixed reality.","images":[],"heading":"What the work delivered","hasContent":true}],"actions":[{"kind":"behance","label":"Behance case study","url":"https://www.behance.net/gallery/154701881/MIXED-REALITY-UIUX-Socio-Technical-Systems"}]}],"behance":"https://www.behance.net/gallery/154701881/MIXED-REALITY-UIUX-Socio-Technical-Systems","behanceLabel":"View on Behance"},"tcs":{"id":"tcs","slug":"tcs-design-studio","title":"TCS Design Studio","overviewTitle":"TCS Design Studio","organization":"TCS Design Studio","role":"UI/UX Designer","duration":"Jul 2021–Dec 2023","location":"Gurugram, India","contributions":["Designed enterprise dashboards and workflows for monitoring complex information.","Designed incident prioritisation, escalation and response flows for an internal crisis management tool."],"projects":[{"title":"Crisis Management","slug":"crisis-management","icon":"🚨","type":"Enterprise mobile application","role":"UX Designer","date":null,"summary":"An internal Android app for location-specific crisis alerts, response protocols and staff communications.","skills":["UI Design","Interaction Design","Information Architecture"],"tools":[],"media":[{"id":"crisis-study-cover","alt":"Crisis Alert Management Android application cover showing the News and Home screens"}],"headline":"Making an internal crisis management tool","question":"How can staff get relevant alerts and follow the right crisis response protocol?","metrics":[],"documented":[],"preview":null,"chapters":[{"name":"Brief","text":"We designed an internal Android app for TCS so employees could see what was happening near their office, understand what to do and reach the right people during a crisis.","images":[{"id":"crisis-study-cover","alt":"Crisis Alert Management Android application cover showing the News and Home screens"}],"heading":"Making an internal crisis management tool","quietHeading":true,"facts":[["Role","UX Designer"],["Scope","Enterprise mobile application"],["Type","B2B · Internal"],["Team size","7"]],"hasContent":true},{"name":"Research","text":"We used stakeholder interviews, an employee empathy map and card sorting to understand what people needed first and how they expected to find it.","images":[],"heading":"How employees find information during a crisis","blocks":[{"heading":"Project context","text":"The brief emerged during the pandemic, when employees needed timely guidance about incidents near them. The app was designed to bring local crisis updates and recommended actions into one place, using news supplied by MitKat Advisory.","images":[{"id":"crisis-study-project-brief","alt":"Project brief for location-specific crisis news and guidance for TCS employees"}]},{"heading":"Double Diamond","text":"We started by understanding employees’ needs and defining the problem. We then explored alternatives, narrowed them down and tested a working prototype.","images":[{"id":"crisis-study-double-diamond","alt":"Double Diamond diagram showing empathise, define, ideate, prototype and test"}]},{"heading":"Stakeholder interviews","text":"The interview guide asked who would use the app, what problems it needed to solve, what evidence and constraints already existed, and how stakeholders would define success.","images":[{"id":"crisis-study-interview-guide","alt":"Nine stakeholder interview questions about users, goals, constraints and measures of success"}]},{"heading":"Interview insights","text":"Stakeholders wanted a first point of reference for any employee during an incident. They prioritised updates from multiple sources, employee-added resources and a direct way to reach supervisors or coordinate communications with employees, clients and vendors.","images":[{"id":"crisis-study-interview-insights","alt":"Stakeholder priorities for timely communications, access to resources and reaching supervisors"}]},{"heading":"Employee empathy map","text":"The map followed an employee balancing calls, tasks and family commitments while trying to stay informed. Updates competed with news and social feeds, so the app needed to make relevant alerts easy to spot and colleagues easy to reach.","images":[{"id":"crisis-study-empathy-map","alt":"Employee empathy map showing distractions, work tasks, sources of news and attempts to contact colleagues"}]},{"heading":"Card sorting","text":"We grouped features into Home, News, Notifications, Worklist, the menu and supporting resources. This helped define where employees would find crisis alerts, contacts and the difference between items to act on and items to read.","images":[{"id":"crisis-study-card-sorting","alt":"Card-sorting board grouping features into six areas, including news, notifications and worklist"}]},{"heading":"Tools used","text":"Adobe XD, Adobe Photoshop, Microsoft Excel and Microsoft Word."}],"hasContent":true},{"name":"Design","text":"We organised the app around the jobs employees needed to do during an incident: check what was happening, find help and act on assigned work.","images":[],"heading":"From information architecture to the Android app","blocks":[{"heading":"Information architecture","text":"The main navigation links Home, News, Notifications and Worklist. Home puts emergency contacts and resources within reach. News can be filtered by date, severity, category or location. The Worklist distinguishes For Your Information (FYI) from For Your Action (FYA).","images":[{"id":"crisis-study-information-architecture","alt":"App sitemap spanning sign-in, quick links, news filters, notifications and the FYI and FYA worklists"}]},{"heading":"Concept sketches and low-fidelity prototype","text":"We sketched layouts on paper, shortlisted promising ideas and reviewed pain points as a team. We then converted the selected sketches into low-fidelity wireframes to check spacing and hierarchy before refining the screens.","images":[{"id":"crisis-study-concept-sketches","alt":"Concept board showing sketches, shortlisting, team reviews and the move to a low-fidelity prototype"}]},{"heading":"Component states","text":"The early component library defined normal, pressed and disabled states for filled and outlined controls, with reusable icons and feedback labels.","images":[{"id":"crisis-study-component-states","alt":"Blue component library showing button states, interface icons and layered app screens"}]},{"heading":"Typography","text":"Roboto Medium at 20 pt anchors headers. Roboto Regular at 18 pt serves headlines, titles and primary buttons. The 14 pt styles distinguish tabs and chips from body copy and filters, while 10 pt is reserved for dates and compact Worklist details.","images":[{"id":"crisis-study-typography","alt":"Roboto type scale mapping 20, 18, 14 and 10 pt styles to interface roles"}]},{"heading":"Iconography","text":"A consistent line icon set identifies news, alerts, tasks, contacts, location and filters across the app.","images":[{"id":"crisis-study-iconography","alt":"Line icon set for navigation, alerts, communication and location-based resources"}]},{"heading":"Interface controls","text":"Filled, outlined and disabled buttons clarify which actions are available. Tabs, radio buttons and checkboxes show whether an option is selected.","images":[{"id":"crisis-study-controls","alt":"Final UI controls including buttons, tabs, radio buttons and checkboxes"}]},{"heading":"Crisis news and alerts","text":"News cards surface the incident category, severity, location and recency. Opening an alert reveals the description, background, impact and recommendations. Employees can then share it with colleagues or a saved group.","images":[{"id":"crisis-study-news","alt":"Android screens showing the crisis news feed, an incident detail view and group sharing"}]},{"heading":"Home and quick links","text":"The home screen pairs featured news with shortcuts to recent communications, the call tree, public utilities, crisis committee contacts, SOS and location switching. The shortcut layout leaves room for additional resources.","images":[{"id":"crisis-study-home","alt":"Home screen and quick links for the call tree, nearby emergency services, committee contacts and recent communications"}]}],"video":null,"hasContent":true},{"name":"Outcome","text":null,"images":[],"heading":"From internal tool to wider rollout","blocks":[{"heading":"Desired outcome","text":"Give teams one tool to plan for disasters, mitigate their impact and follow a defined response protocol for different types of crisis."},{"heading":"Expected outcome","text":"The app was intended for use across TCS towers through MassCOM and Ultimatix. Advisory feeds such as MitKat Advisory would keep incident information current and help notify employees about crises relevant to their location."},{"heading":"Rollout and licensing","text":"The tool went on to be used in TCS offices in India and internationally. It was also licensed to other companies for their own crisis communications."}],"hasContent":true}],"actions":[{"kind":"behance","label":"Behance case study","url":"https://www.behance.net/gallery/194745559/UXUI-Crisis-Management-Application"}]},{"title":"PITO","slug":"pito","icon":"📊","type":"Enterprise design","role":"","date":null,"summary":"A UX/UI case study for a job interview and pre-hire assessment app.","skills":["Enterprise UX"],"tools":[],"media":[{"id":"pito-0","alt":"PITO portfolio visual · image 1"},{"id":"pito-1","alt":"PITO portfolio visual · image 2"},{"id":"pito-2","alt":"PITO portfolio visual · image 3"},{"id":"pito-3","alt":"PITO portfolio visual · image 4"},{"id":"pito-4","alt":"PITO portfolio visual · image 5"},{"id":"pito-5","alt":"PITO portfolio visual · image 6"}],"headline":"Making the first interview easier to navigate","question":"How can early-career candidates prepare for and navigate pre-hire assessments?","metrics":[],"documented":["Impact"],"preview":["pito-0","pito-4","pito-5","pito-1"],"chapters":[{"name":"Brief","text":"Research and design a hiring and interview experience, moving from UX research into visual and interface design.","images":[{"id":"pito-0","alt":"PITO portfolio visual · image 1"}],"heading":"Making the first interview easier to navigate","hasContent":true},{"name":"Research","text":"The case study documents research into the steps and handoffs involved in pre-hire interviews.","images":[],"heading":"Understanding the problem","hasContent":true},{"name":"Design","text":"A simple, playful experience designed primarily for freshers.","images":[{"id":"pito-1","alt":"PITO portfolio visual · image 2"},{"id":"pito-2","alt":"PITO portfolio visual · image 3"},{"id":"pito-3","alt":"PITO portfolio visual · image 4"},{"id":"pito-4","alt":"PITO portfolio visual · image 5"},{"id":"pito-5","alt":"PITO portfolio visual · image 6"}],"heading":"From concept to design","video":null,"hasContent":true},{"name":"Outcome","text":"The design presents an interview and pre-hire workflow as a portfolio case study.","images":[],"heading":"What the work delivered","hasContent":true}],"actions":[{"kind":"behance","label":"Behance case study","url":"https://www.behance.net/gallery/128252833/UIUX-Job-Interview-and-Pre-Hire-Tests-App-%28PITO%29"}]}]},"frog":{"id":"frog","slug":"frog","title":"frog / Capgemini Invent","overviewTitle":"frog / Capgemini Invent","organization":"frog / Capgemini Invent","role":"UX Designer II","duration":"Jan 2024–Mar 2026","location":"Gurugram, India","contributions":["Worked across the NEXA and Arena digital experiences for Maruti Suzuki.","Designed vehicle discovery, model information and enquiry journeys.","Contributed to Maruti Suzuki’s digital transformation across apps, tablets, mobile and desktop."],"projects":[{"title":"NEXA","slug":"nexa","icon":"🚘","type":"Automotive web experience","role":"UX Designer II","date":null,"summary":"I worked on how customers explore the NEXA lineup and discover individual vehicles online.","skills":["Interaction Design","Web Design"],"tools":[],"media":[{"id":"nexa-0","alt":"NEXA digital experience overview"},{"id":"nexa-1","alt":"NEXA mobile experience"},{"id":"nexa-3","alt":"e VITARA interaction excerpt"},{"id":"nexa-extra-0","alt":"NEXA portfolio visual · image 1"},{"id":"nexa-extra-1","alt":"NEXA portfolio visual · image 2"}],"headline":"NEXA","question":null,"metrics":[["+34%","Engagement in the first month"]],"documented":["Strategy"],"preview":null,"chapters":[{"name":"Brief","text":"We set out to reimagine NEXA’s digital world and redefine the experience for its target audience, from discovering a car online to deciding what to do next.","images":[{"id":"nexa-0","alt":"NEXA digital experience overview"}],"heading":"A complete redesign of Maruti Suzuki’s flagship premium dealership experience — NEXA","quietHeading":true,"facts":[["Role","UX Designer II"],["Scope","Complete Maruti Suzuki ecosystem · 15M+"],["Type","B2C website · UI/UX"],["Team size","11"]],"hasContent":true},{"name":"Research","text":"Research across NEXA and ARENA included 16 user interviews, eight dealership visits, workshops for kickoff, stakeholders and the car configurator, and five days of synthesis.","images":[],"heading":"Discovery, immersion and foundation","blocks":[{"heading":"Discovery","text":"We ran UX studies, interviewed car buyers, audited the existing website against usability heuristics and reviewed competing automotive sites. We looked for where people struggled to find information, compare models or decide when to contact a dealer."},{"heading":"Immersion","text":"We met with stakeholders, visited dealerships, scored competing websites against a common framework and benchmarked their features and flows. We also looked at automotive and broader digital trends.","images":[{"id":"nexa-study-approach","alt":"Research framework linking market and brand understanding with stakeholder, customer and dealership insights"},{"id":"nexa-study-activities","alt":"Research activities including three workshops, 16 user interviews, eight dealership visits and five days of synthesis"}]},{"heading":"Foundation","text":"We combined market and competitor findings, stakeholder and dealership priorities, user needs and NEXA’s brand direction. The resulting brief prioritized easier navigation, faster load times, mobile usability, search visibility, consistent branding and more relevant content.","images":[{"id":"nexa-study-goals","alt":"Workshop synthesis showing eight goals across UX, navigation, load times, search, mobile, brand consistency, personalization and content"}]},{"heading":"Buyer interviews and dealership visits","text":"We spoke with dealership teams and used a structured interview guide with car buyers. We asked where they started their search, how they compared models and prices, what they expected from the configurator, and what still required a visit, test drive or financing conversation.","images":[{"id":"nexa-study-interview-1","alt":"Customer interview guide covering how buyers start researching a car and explore brands"},{"id":"nexa-study-interview-2","alt":"Follow-up questions about car comparison, configurator use, dealership visits and financing"}],"paired":true},{"heading":"From interviews to buyer archetypes","text":"We grouped buying behaviours by how much people relied on digital tools or in-person advice, and how quickly they made decisions. Four archetypes helped us map journeys for different levels of research, comparison and dealership support.","images":[{"id":"nexa-study-archetypes","alt":"Four buyer archetypes plotted by digital confidence and decision-making style"}]}],"hasContent":true},{"name":"Design","text":"We turned the archetypes into journeys and mockups for vehicle discovery, comparison, configuration and dealership contact. The visual explorations used a black-led palette, high-contrast automotive photography and a distinctive 55-degree angle across selected components.","images":[{"id":"nexa-1","alt":"NEXA mobile experience"},{"id":"nexa-3","alt":"e VITARA interaction excerpt"},{"id":"nexa-extra-0","alt":"NEXA portfolio visual · image 1"},{"id":"nexa-extra-1","alt":"NEXA portfolio visual · image 2"}],"heading":"From buyer journeys to interface concepts","blocks":[{"heading":"Visual direction","images":[{"id":"nexa-study-photography","alt":"NEXA photography mood board spanning formal, modern, futuristic, aspirational and lifestyle references"},{"id":"nexa-study-components","alt":"Elevate Fusion concept board showing vehicle cards, buttons and 55-degree angled UI components"}]}],"video":"nexa-3","hasContent":true},{"name":"Outcome","text":null,"images":[],"heading":"Improved outcomes","blocks":[{"metrics":[["+17%","Organic traffic"],["+6.2%","Conversion"],["+2.5%","Brand authority"],["+34%","Engagement in the first month"]]},{"heading":"Public search estimate","text":"Ahrefs estimated 385,000 monthly Google searches in India for “Maruti Suzuki” in November 2026.","links":[{"label":"Ahrefs search estimate","url":"https://ahrefstop.com/websites/marutisuzuki.com"}]}],"hasContent":true}],"actions":[{"kind":"live","label":"Live website","url":"https://www.nexaexperience.com/"}]},{"title":"Arena / Maruti","slug":"arena-maruti","icon":"🛞","type":"Automotive web experience","role":"UX Designer II","date":null,"summary":"The nationwide redesign of Maruti Suzuki ARENA brought familiar cars into a modern digital experience across mobile, desktop and tablet.","skills":["Interaction Design","Information Architecture"],"tools":[],"media":[{"id":"arena-0","alt":"Maruti Suzuki Arena digital experience"},{"id":"arena-study-legacy-thumb","alt":"Archive photographs tracing more than four decades of Maruti Suzuki’s history in India"},{"id":"arena-study-palette-thumb","alt":"ARENA’s deep-blue and neutral palette with a blue WagonR against teal and magenta","position":"center bottom"},{"id":"arena-1","alt":"Arena vehicle discovery screens"},{"id":"arena-2","alt":"Arena design details"},{"id":"arena-3","alt":"Arena portfolio motion excerpt"},{"id":"arena-extra-0","alt":"Arena / Maruti portfolio visual · image 1"},{"id":"arena-extra-1","alt":"Arena / Maruti portfolio visual · image 2"}],"headline":"A modern digital experience for a familiar Indian brand","question":"How could ARENA modernise its website while keeping the brand approachable?","metrics":[["10–15M","Approximate monthly visitors"],["~27%","Traffic increase after launch"]],"documented":[],"preview":null,"chapters":[{"name":"Brief","text":"Maruti Suzuki has grown alongside generations of Indian drivers. The challenge was to give familiar ARENA cars like the Alto and WagonR a fresh, engaging digital experience while keeping the brand approachable for the people who already knew it.","images":[{"id":"arena-0","alt":"Maruti Suzuki Arena digital experience"}],"heading":"A modern digital experience for a familiar Indian brand","quietHeading":true,"facts":[["Role","UX Designer II"],["Scope","ARENA ecosystem redesign"],["Type","B2C product detail pages (PDPs) · B2B (dealerships and workshops)"],["Team size","11"]],"blocks":[{"images":[{"id":"arena-study-legacy","alt":"Archive photographs tracing more than four decades of Maruti Suzuki’s history in India"}]}],"hasContent":true},{"name":"Research","text":"We looked at how existing Maruti Suzuki customers and people new to the brand researched a car. Buyer interviews and dealership visits helped us understand which decisions people made online and where they still needed help from a dealer.","images":[],"heading":"Understanding the problem","blocks":[{"heading":"What people expect from ARENA","text":"We used ARENA’s brand values to guide the experience. It needed to feel reliable, welcoming and easy to use, with a visual style that reflected how Indian customers live and drive today.","images":[{"id":"arena-study-values","alt":"ARENA brand values mapped around reliability, efficiency, dynamism, style and being welcoming"}]},{"heading":"Where we focused the audit","text":"We reviewed six frequently used pages: Home, Car Detail, Configurator, Book a Test Drive, Finance and Reach Us. Together they covered early browsing, evaluating a car and getting help with a decision.","images":[{"id":"arena-study-audit-scope","alt":"The six pages prioritised for the ARENA heuristic review, from the homepage to Reach Us"}]},{"heading":"Issues identified in user studies","text":"We used buyer interactions and a heuristic review to identify and prioritise friction. Consistency and clarity issues appeared throughout the site, and the car detail pages and configurator stood out for severe usability issues. Test-drive booking also surfaced problems with guidance.","images":[{"id":"arena-study-audit-findings","alt":"ARENA assessment matrix grading consistency, usability, clarity, guidance and error handling issues by severity"}]}],"hasContent":true},{"name":"Design","text":"We gave vehicle pages dedicated interior and exterior views and put model information alongside relevant next steps. ARENA’s visual identity draws on the colour and energy of everyday life in India, with the cars and their finishes taking centre stage.","images":[],"heading":"Visual direction and vehicle pages","blocks":[{"heading":"Mood board","text":"Lifestyle photography and automotive interface references helped define a direction that felt trustworthy, dynamic and rooted in everyday driving.","images":[{"id":"arena-study-mood-board","alt":"Mood board pairing colourful streets and everyday driving with automotive interfaces"}]},{"heading":"Colour palette","text":"Deep ARENA blue anchors the interface. Grey, white and black give the photography room, while brighter accents complement the cars’ paint colours.","images":[{"id":"arena-study-palette","alt":"ARENA’s deep-blue and neutral palette with a blue WagonR against teal and magenta","position":"center bottom"}]},{"heading":"Iconography","text":"Simple line icons keep common actions easy to recognise. The dual-tone set adds ARENA blue where an action or state needs emphasis.","images":[{"id":"arena-study-icons","alt":"ARENA iconography showing line and dual-tone treatments for the same set of actions"}]},{"heading":"Vehicle details and configuration","text":"The redesigned product pages give shoppers a clearer look at the cabin and key features. The configurator lets them explore how the car looks before they visit a showroom.","images":[{"id":"arena-extra-1","alt":"Vehicle product page highlighting the infotainment system alongside the car’s interior"},{"id":"arena-3","alt":"Red Maruti Suzuki on the ARENA configurator stage"}]},{"heading":"Comparing options and taking the next step","text":"Variant cards make prices and options easier to compare. The loan calculator helps buyers estimate payments, while booking and test-drive actions give them clear ways to continue.","images":[{"id":"arena-2","alt":"Alto K10 price and variant comparison cards"},{"id":"arena-extra-0","alt":"Alto K10 loan calculator with inputs and a monthly payment estimate"},{"id":"arena-1","alt":"ARENA booking and test-drive actions shown side by side"}]}],"video":"arena-3","hasContent":true},{"name":"Outcome","text":null,"images":[],"heading":"Improved outcomes","blocks":[{"metrics":[["10–15M","Approximate monthly visitors"],["~27%","Traffic increase after launch"]]},{"heading":"Deliverable","text":"We delivered the redesigned ARENA website nationwide across mobile, desktop web and tablet. Customers had easier access to vehicle information and the configurator across devices from launch."},{"heading":"Dealership visibility","text":"Making dealerships easier to find was a key goal. Soon after launch, dealerships began receiving calls about the new site and the car configurator."}],"hasContent":true}],"actions":[{"kind":"live","label":"Live website","url":"https://www.marutisuzuki.com/arena"}]}]},"ai":{"id":"ai","slug":"ai","title":"Freelance Projects","overviewTitle":"Freelance Projects Made by Ish Singh","organization":"Independent","role":"AI-assisted product design","duration":"","location":null,"contributions":["Used AI to design and build prototypes across finance, healthcare, automotive and audio.","Built Money.me to bring spending, subscriptions and recurring expenses into one view."],"projects":[{"title":"Bajaj Finserv","slug":"bajaj-finserv","icon":"🏦","type":"Financial product design","role":"","date":null,"summary":"A recurring electricity-payment journey that recognises returning customers and makes the next bill easier to find, understand and pay.","skills":[],"tools":[],"media":[{"id":"bajaj-0","alt":"Bajaj Finserv case-study cover for recurring electricity payments"},{"id":"bajaj-1","alt":"Audit of the existing homepage, provider selection and account setup"},{"id":"bajaj-2","alt":"Proposed features for first-time payment, consent, return and bill insights"},{"id":"bajaj-3","alt":"First-time electricity payment beside the returning bill-ready screen"},{"id":"bajaj-4","alt":"Understand Your Bill screen with usage comparison and a payment action"},{"id":"bajaj-5","alt":"Bill-not-ready and homepage Bill Due states"},{"id":"bajaj-6","alt":"Next-cycle journey from the saved biller to bill-ready, bill-not-ready and payment states"}],"headline":"Making the next electricity bill easier to pay","question":"How can the first payment make the next one simpler?","metrics":[],"documented":["Impact"],"preview":["bajaj-0","bajaj-1","bajaj-3","bajaj-5"],"chapters":[{"name":"Brief","text":"Customers face a generic bill-payment journey that does not feel personal. Electricity gets lost among promotions, provider lists repeat, and saving an account does not clearly explain how it makes next month’s payment easier.","images":[{"id":"bajaj-0","alt":"Bajaj Finserv case-study cover for recurring electricity payments"}],"heading":"Making the next electricity bill easier to pay","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Where the first payment lost momentum","blocks":[{"heading":"Three points of friction","text":"On the homepage, electricity competed with promotions. Provider selection made each visit feel like starting again, and the account-saving copy gave customers little reason to opt in.","images":[{"id":"bajaj-1","alt":"Audit of the existing homepage, provider selection and account setup"}]}],"hasContent":true},{"name":"Design","text":null,"images":[],"heading":"Designing for the next bill","blocks":[{"heading":"Make saving a biller worth it","text":"During the first payment, an optional save makes the benefit explicit. Next month, the customer can return to the same biller without entering the consumer number again.","images":[{"id":"bajaj-2","alt":"Proposed features for first-time payment, consent, return and bill insights"},{"id":"bajaj-3","alt":"First-time electricity payment beside the returning bill-ready screen"}]},{"heading":"Explain what changed","text":"The bill-ready view puts the amount and due date together. A month-over-month comparison opens a short breakdown and keeps Continue to Pay within reach.","images":[{"id":"bajaj-4","alt":"Understand Your Bill screen with usage comparison and a payment action"}]},{"heading":"Match the next step to the billing state","text":"A small Bill Due marker helps returning customers find the bill. When the provider has yet to issue it, the screen shows the last payment and offers Check Again.","images":[{"id":"bajaj-5","alt":"Bill-not-ready and homepage Bill Due states"},{"id":"bajaj-6","alt":"Next-cycle journey from the saved biller to bill-ready, bill-not-ready and payment states"}]}],"video":null,"hasContent":true},{"name":"Outcome","text":"The goal was to bring more first-time electricity bill payers back to Bajaj for their second payment. The proposed A/B test compares second-cycle payment rates while protecting first-payment completion, with an illustrative target of 10% relative uplift.","images":[],"heading":"Increase user retention across billing cycles","blocks":[],"hasContent":true}],"actions":[{"kind":"live","label":"Live website","url":"https://ishsinghdes.github.io/BajajUXimprovement/"}],"cardTitle":"Bajaj Finserv","domains":["Fintech","Bill payments"]},{"title":"Money.me","slug":"personal-finance-ai","icon":"💸","type":"Personal finance prototype","role":"Product Designer","date":null,"summary":"A working prototype for exploring spending, subscriptions and recurring expenses.","skills":["Dashboard Design","Prototyping"],"tools":[],"media":[{"id":"finance-0","alt":"Money.me desktop showcase with the Home screen and interactive honeycomb"},{"id":"finance-1","alt":"Money.me Insights showing recurring payments due before payday"},{"id":"finance-2","alt":"Money.me Forecast with a dated three-month cash projection"},{"id":"finance-3","alt":"Money.me Profile and control settings"},{"id":"finance-4","alt":"Money.me Home with a selected subscription"}],"headline":"Making recurring spending easier to understand","question":"What would change if subscriptions and recurring expenses were visible in one place?","metrics":[],"documented":[],"preview":null,"chapters":[{"name":"Brief","text":"Money.me brings recurring payments, everyday expenses and projected cash into one mobile-first workspace.","images":[{"id":"finance-0","alt":"Money.me desktop showcase with the Home screen and interactive honeycomb"}],"heading":"Make recurring spending and future cash easier to see","hasContent":true},{"name":"Research","text":"The concept follows Rahul, a fictional salaried professional in Bengaluru. Rent, subscriptions, annual renewals and investments land on different days, making it hard to tell how much money is actually available.","images":[],"heading":"Designing for a regular payday and irregular expenses","hasContent":true},{"name":"Design","text":null,"images":[],"heading":"From recognition to a spending decision","blocks":[{"heading":"A visual home for recurring commitments","text":"The honeycomb groups services into recognisable tiles. Selecting one opens its contextual card, and people can add, edit or pause services without leaving the flow.","images":[{"id":"finance-4","alt":"Money.me Home with the honeycomb and a selected subscription"}]},{"heading":"Insights before the next payment","text":"Insights surfaces commitments due before payday. A ranked list and interactive spending chart help people see where the month’s money is going.","images":[{"id":"finance-1","alt":"Money.me Insights with five payments due before payday"}]},{"heading":"Forecast around actual payment dates","text":"The forecast models when income, rent, renewals and annual charges land. Adjusting a monthly reduction lets people see how a spending change would affect future cash.","images":[{"id":"finance-2","alt":"Money.me Forecast showing available cash across three months"}]},{"heading":"Keep control close","text":"The Profile view gathers linked-account settings, tracked subscriptions, permissions and alerts. Changes stay within the prototype.","images":[{"id":"finance-3","alt":"Money.me Profile with subscriptions, permissions and reminders"}]}],"video":null,"hasContent":true},{"name":"Outcome","text":"The prototype demonstrates how editing a recurring commitment changes the forecast. It uses simulated financial records and browser-local settings.","images":[],"heading":"An interactive planning prototype","blocks":[],"hasContent":true}],"actions":[{"kind":"live","label":"Live website","url":"https://ishsinghdes.github.io/money.me/"}],"cardTitle":"Money.me","domains":["Fintech","Personal finance"]},{"title":"Aspataal","slug":"aspataal","icon":"🏥","type":"Hospital management system","role":"","date":null,"summary":"An interactive hospital operations prototype for patient care, beds, rooms and ward activity.","skills":[],"tools":[],"media":[{"id":"aspataal-0","alt":"Desktop floor plan showing care teams, rooms, pharmacy and ward status"},{"id":"aspataal-1","alt":"Hospital floor plan with Room 104’s nurse-call and care details open"},{"id":"aspataal-2","alt":"Medicine room inventory showing stock alerts and remaining quantities"},{"id":"aspataal-3","alt":"Hospital reports showing bed capacity, patient flow and pharmacy readiness"},{"id":"aspataal-4","alt":"Mobile hospital floor plan from the prototype’s responsive gallery"},{"id":"aspataal-5","alt":"Desktop patient register listing admissions and room assignments"},{"id":"aspataal-6","alt":"Beds and rooms register with availability by room"}],"headline":"Connecting the floor plan to hospital operations","question":"How can a hospital team move from a ward overview to the task at hand?","metrics":[],"documented":[],"preview":["aspataal-0","aspataal-4","aspataal-6"],"chapters":[{"name":"Brief","text":"Aspataal gives care coordinators and hospital operations teams a shared view of wards, rooms, beds and pharmacy stock within a single hospital management prototype.","images":[{"id":"aspataal-0","alt":"Desktop floor plan showing care teams, rooms, pharmacy and ward status"}],"heading":"A hospital management system built around the floor plan","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"From floor overview to care and operations","blocks":[{"heading":"Find the room behind the alert","text":"The interactive floor plan shows occupied rooms, available beds and active nurse calls. Selecting a room opens its care card alongside the floor plan, preserving the location context.","images":[{"id":"aspataal-1","alt":"Hospital floor plan with Room 104’s nurse-call and care details open"}]},{"heading":"Check pharmacy stock in context","text":"Selecting a medicine room opens its inventory, with low-stock indicators beside remaining quantities. The floor plan keeps the pharmacy’s ward location in view.","images":[{"id":"aspataal-2","alt":"Medicine room inventory showing stock alerts and remaining quantities"}]},{"heading":"Move from a patient to bed capacity","text":"The patient register groups current admissions and their care details. The beds and rooms view supports an operational scan of occupancy, availability and cleaning states.","images":[{"id":"aspataal-5","alt":"Desktop patient register listing admissions and room assignments"},{"id":"aspataal-6","alt":"Beds and rooms register with availability by room"}]},{"heading":"See how the shift is running","text":"Reports bring bed capacity, check-ins and check-outs, pharmacy readiness and care team coverage into one view. Floor filters help narrow the review.","images":[{"id":"aspataal-3","alt":"Hospital reports showing bed capacity, patient flow and pharmacy readiness"}]},{"heading":"Keep the floor plan available on mobile","text":"The mobile view retains the spatial plan and room access in a narrower layout.","images":[{"id":"aspataal-4","alt":"Mobile hospital floor plan from the prototype’s responsive gallery"}]}],"video":null,"hasContent":true},{"name":"Outcome","text":"The working demo links the floor plan, room-level care, patient and bed records, pharmacy inventory and reporting using simulated hospital data.","images":[],"heading":"One connected prototype for day-to-day operations","blocks":[],"hasContent":true}],"actions":[{"kind":"live","label":"Live website","url":"https://ishsinghdes.github.io/hospital-management-system/"}],"cardTitle":"Aspataal","domains":["Healthcare","Hospital dashboard","KPIs"]},{"title":"Car Analytics","slug":"car-analytics","icon":"🚗","type":"Automotive analytics","role":"","date":null,"summary":"Interactive dashboards and key metrics make vehicle data easier to understand.","skills":[],"tools":[],"media":[{"id":"car-0","alt":"Vehicle diagnostics workshop photograph"},{"id":"car-1","alt":"Fuel and exhaust dashboard with current readings, charts and performance context"},{"id":"car-2","alt":"Dashboard settings with layout and appearance choices"},{"id":"car-3","alt":"Range Rover profile with ownership, registration and service history"},{"id":"car-4","alt":"Vehicle analytics cards with an explanation for the selected metric"},{"id":"car-5","alt":"Car Analytics portfolio visual · image 6"},{"id":"car-6","alt":"Cabin cool-down chart showing minutes to target"}],"headline":"Car Analytics","question":null,"metrics":[],"documented":["Impact"],"preview":["car-0","car-1","car-3","car-4"],"chapters":[{"name":"Brief","text":"This Range Rover prototype helps drivers and vehicle owners see trends, review vehicle details and understand what individual sensor readings mean.","images":[{"id":"car-0","alt":"Vehicle diagnostics workshop photograph"}],"heading":"Turn vehicle telemetry into readable dashboards","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"Make the numbers easier to interpret","blocks":[{"heading":"Group current readings and trends","text":"Fuel and exhaust metrics share a view so visitors can scan individual readings and compare them with recent trends.","images":[{"id":"car-1","alt":"Fuel and exhaust dashboard with current readings, charts and performance context"}]},{"heading":"Explain the selected metric","text":"A short explanation appears when someone selects a chart. The cabin cool-down example pairs an elapsed time with a trend line.","images":[{"id":"car-4","alt":"Vehicle analytics cards with an explanation for the selected metric"},{"id":"car-6","alt":"Cabin cool-down chart showing minutes to target"}]},{"heading":"Keep vehicle history close to analytics","text":"The profile brings ownership, vehicle details and service history together. Display controls let visitors change the grid and theme.","images":[{"id":"car-3","alt":"Range Rover profile with ownership, registration and service history"},{"id":"car-2","alt":"Dashboard settings with layout and appearance choices"}]}],"video":null,"hasContent":true},{"name":"Outcome","text":"The demo connects vehicle data, interactive charts and contextual explanations using simulated telemetry.","images":[],"heading":"An explorable vehicle analytics prototype","blocks":[],"hasContent":true}],"actions":[{"kind":"live","label":"Live website","url":"https://ishsinghdes.github.io/car-dashboard/"}],"cardTitle":"Car Analytics","domains":["Automotive","Analytics"]},{"title":"Bharat Crypto","slug":"bharat-crypto","icon":"🪙","type":"Crypto product exploration","role":"","date":null,"summary":"A learning-first crypto experience bringing Indian markets, explainers and tools together.","skills":[],"tools":[],"media":[{"id":"bharat-0","alt":"Bharat Crypto landing page shown on a desktop monitor"},{"id":"bharat-1","alt":"Interactive Bitcoin coin on the Bharat Crypto landing page"},{"id":"bharat-2","alt":"Bharat Crypto portfolio visual · image 3"},{"id":"bharat-3","alt":"Crypto news stories displayed in an editorial grid"},{"id":"bharat-4","alt":"Crypto market chart with range selectors and sample summary figures"},{"id":"bharat-5","alt":"Crypto FAQ page covering common beginner questions"},{"id":"bharat-6","alt":"Creator recommendations for further crypto learning"}],"headline":"Bharat Crypto","question":null,"metrics":[],"documented":[],"preview":["bharat-0","bharat-1","bharat-3","bharat-2"],"chapters":[{"name":"Brief","text":"Bharat Crypto brings market examples, explainers, FAQs and Indian and international creators into a learning-first website.","images":[{"id":"bharat-0","alt":"Bharat Crypto landing page shown on a desktop monitor"}],"heading":"Make crypto easier to explore for Indian newcomers","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"From curiosity to market context","blocks":[{"heading":"Give the landing page a hands-on moment","text":"Visitors can spin the Bitcoin coin before moving into the editorial content.","images":[{"id":"bharat-1","alt":"Interactive Bitcoin coin on the Bharat Crypto landing page"}]},{"heading":"Pair the news with an explorable market view","text":"The news grid groups stories by topic. An interactive chart lets visitors explore sample market movements across time ranges.","images":[{"id":"bharat-3","alt":"Crypto news stories displayed in an editorial grid"},{"id":"bharat-4","alt":"Crypto market chart with range selectors and sample summary figures"}]},{"heading":"Offer a starting point for common questions","text":"FAQs cover basic terminology and risks, with creator recommendations for people who want to keep learning.","images":[{"id":"bharat-5","alt":"Crypto FAQ page covering common beginner questions"},{"id":"bharat-6","alt":"Creator recommendations for further crypto learning"}]}],"video":null,"hasContent":true},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[{"kind":"live","label":"Live website","url":"https://ishsinghdes.github.io/cryptodesign/"}],"cardTitle":"Bharat Crypto","domains":["Fintech","Crypto"]},{"title":"Audio Visualizer","slug":"audio-visualizer","icon":"🎛️","type":"Audio-reactive prototype","role":"","date":null,"summary":"A 444 Records site showcasing UDNH, their music and creative work through an immersive audio visualizer.","skills":[],"tools":[],"media":[{"id":"audio-0","alt":"444 Records 3D visualizer with Ear Candy artwork"},{"id":"audio-1","alt":"Blue visualizer scene and release artwork for Yudee and Yoki"},{"id":"audio-2","alt":"444 Records release catalogue and artist filters"},{"id":"audio-3","alt":"444 Records newsletter signup"},{"id":"audio-4","alt":"Audio Visualizer portfolio visual · image 5"}],"headline":"Audio Visualizer","question":null,"metrics":[],"documented":[],"preview":["audio-0","audio-1","audio-3"],"chapters":[{"name":"Brief","text":"A listening and discovery experience for 444 Records pairs artist releases with dimensional artwork, playback and a browsable catalogue.","images":[{"id":"audio-0","alt":"444 Records 3D visualizer with Ear Candy artwork"}],"heading":"Give 444 Records releases a visual identity online","hasContent":true},{"name":"Research","text":null,"images":[],"heading":"Understanding the problem","hasContent":false},{"name":"Design","text":null,"images":[],"heading":"Build the visuals around the release","blocks":[{"heading":"Make the selected track the focus","text":"Artwork, colour and a dimensional visual change from release to release. The scene accompanies playback with rhythmic motion.","images":[{"id":"audio-1","alt":"Blue visualizer scene and release artwork for Yudee and Yoki"}]},{"heading":"Let listeners keep exploring","text":"The catalogue gives people a way to browse more releases by artist, with track information and playback links.","images":[{"id":"audio-2","alt":"444 Records release catalogue and artist filters"}]},{"heading":"Give returning listeners a way to follow releases","text":"A newsletter signup sits beyond the listening experience, so the music remains the main focus of each release.","images":[{"id":"audio-3","alt":"444 Records newsletter signup"}]}],"video":null,"hasContent":true},{"name":"Outcome","text":null,"images":[],"heading":"What the work delivered","hasContent":false}],"actions":[{"kind":"live","label":"Live website","url":"https://ishsinghdes.github.io/444label/"}],"cardTitle":"Audio Visualizer","domains":["Audio","Visualisation"]}],"usage":[["2 billion","Lifetime tokens"],["349 million","Peak tokens"],["31","Agents deployed"]],"tools":["Figma","Claude Opus","Claude Code","ChatGPT Codex","AI agents"]}};
const workBase=location.protocol==='file:'?null:siteRoot+'work/';
const workRoutes=new Map();
const wallMemory=new Map();
let chapterGalleryTimer=0,restoringWork=false,routeRetry=0,currentCase=null,stepCaseSection=null;
for(const exhibition of Object.values(exhibitions)){
 workRoutes.set(exhibition.slug,{exhibition,project:null});
 for(const project of exhibition.projects)workRoutes.set(project.slug,{exhibition,project});
}
function workPath(slug){
 return (workBase||'/work/')+slug+'/';
}
function routeForLocation(){
 if(!workBase||!location.pathname.startsWith(workBase))return null;
 const slug=location.pathname.slice(workBase.length).match(/^([a-z0-9-]+)(?:\/index\.html|\/)?$/)?.[1];
 return workRoutes.get(slug)||null;
}
function visitWork(exhibition,project=null,replace=false){
 if(restoringWork||!workBase)return;
 const path=exhibition?workPath(project?.slug||exhibition.slug):siteRoot;
 if(location.pathname+location.hash!==path){
  if(replace)history.replaceState(null,'',path);
  else history.pushState(null,'',path);
 }
 document.title=exhibition?(project?.title||exhibition.title)+' · Ish Singh':'Ish Singh';
}
function stopWorkGallery(){
 clearInterval(chapterGalleryTimer);chapterGalleryTimer=0;
}
function rememberWork(){
 if(!expanded||currentCase)return;
 const chapter=chapters[Number(expanded.button.dataset.index)];
 const state=wallMemory.get(chapter.id);
 if(state)state.scroll=$('detailBody').scrollTop;
}
function restoreWorkRoute(){
 if(closing){clearTimeout(routeRetry);routeRetry=setTimeout(restoreWorkRoute,110);return;}
 const route=routeForLocation();
 restoringWork=true;
 try{
  const active=expanded?chapters[Number(expanded.button.dataset.index)].id:null;
  if(!route){
   if(expanded)closeChapter();
   document.title='Ish Singh';
   return;
  }
  const id=route.exhibition.id,index=chapters.findIndex(chapter=>chapter.id===id);
  if(id!==active){
   if(expanded){switchChapter(chipClosest(index));}
   else{
    document.querySelector('.stage').classList.remove('is-arriving');
    if(!segment)layoutRail();
    const button=copies[2].children[index].firstElementChild;
    openChapter(chapters[index],button,false);
   }
  }
  if(route.project&&currentCase?.slug!==route.project.slug)openCase(route.exhibition,route.project);
  if(!route.project&&currentCase){
   showOverview(chapters[index]);
   $('detailBody').querySelector('.ex-feature-link,.ex-project-row,.ex-chapter-media')?.focus({preventScroll:true});
  }
  document.title=(route.project?.title||route.exhibition.title)+' · Ish Singh';
 }finally{restoringWork=false;}
}
window.addEventListener('popstate',restoreWorkRoute);
function projectImage(asset,eager=false,placeholder=null){
 const image=new Image();
 image.alt=asset.alt;image.decoding='async';
 image.loading=eager?'eager':'lazy';image.draggable=false;
 const source=asset.url||images[asset.id];
 if(placeholder){
  image.classList.add('loading-image');
  placeholder.dataset.mediaState=source?'loading':'error';
  image.addEventListener('load',()=>{
   const showImage=()=>{
    if(image.parentElement===placeholder)placeholder.dataset.mediaState='ready';
   };
   if(image.decode)image.decode().then(showImage,showImage);
   else showImage();
  },{once:true});
  image.addEventListener('error',()=>{
   if(image.parentElement===placeholder)placeholder.dataset.mediaState='error';
  },{once:true});
 }
 if(source)image.src=source;
 return image;
}
function openArtwork(asset,trigger){
 if(document.querySelector('.artwork-dialog[open]'))return;
 const modal=chapterElement('dialog','artwork-dialog');
 modal.setAttribute('aria-label','Project image');
 const close=chapterElement('button','artwork-close','×');
 close.type='button';close.autofocus=true;close.setAttribute('aria-label','Close image');
 const frame=chapterElement('figure','artwork-frame');
 const media=chapterElement('div','artwork-media');
 media.dataset.state='loading';
 const preview=trigger.querySelector('img');
 if(preview?.naturalWidth&&preview.naturalHeight)media.style.aspectRatio=preview.naturalWidth+'/'+preview.naturalHeight;
 const status=chapterElement('span','artwork-status sr','Loading image');
 status.setAttribute('role','status');
 const image=projectImage(asset,true);
 image.setAttribute('aria-hidden','true');
 const caption=chapterElement('figcaption','',asset.alt);
 media.append(status,image);frame.append(media,caption);
 modal.append(frame,close);document.body.append(modal);
 let closeTimer;
 function dismiss(){
  if(modal.hasAttribute('data-closing'))return;
  if(reduced.matches){modal.close();return;}
  modal.setAttribute('data-closing','');
  closeTimer=setTimeout(()=>modal.close(),240);
 }
 function finishLoading(){
  if(media.dataset.state!=='loading')return;
  if(image.naturalWidth){
   media.dataset.state='ready';
   image.removeAttribute('aria-hidden');
   status.textContent='';
  }else{
   media.dataset.state='error';status.classList.remove('sr');status.textContent='Image couldn’t load.';
  }
 }
 modal.addEventListener('close',()=>{
  clearTimeout(closeTimer);modal.remove();
  if(trigger.isConnected)trigger.focus({preventScroll:true});
 },{once:true});
 close.addEventListener('click',dismiss);
 modal.addEventListener('cancel',event=>{event.preventDefault();dismiss();});
 modal.addEventListener('click',event=>{if(event.target===modal)dismiss();});
 modal.showModal();
 if(image.decode)image.decode().then(finishLoading,()=>{
  if(image.complete)finishLoading();
  else image.addEventListener('load',finishLoading,{once:true});
 });
 else if(image.complete)finishLoading();
 else image.addEventListener('load',finishLoading,{once:true});
 image.addEventListener('error',finishLoading,{once:true});
}
function updateOverviewFooter(exhibition){
 const footer=detail.querySelector('.ex-overview-footer');
 footer.hidden=!exhibition?.behance;
 footer.replaceChildren();
 if(footer.hidden)return;
 const link=chapterLink(exhibition.behanceLabel||'View all on Behance',exhibition.behance,'ex-overview-behance');
 const arrow=chapterElement('span','','↗');arrow.setAttribute('aria-hidden','true');link.append(arrow);
 link.target='_blank';link.rel='noopener';
 link.addEventListener('click',event=>{if(performance.now()-lastChapterSwipe<280)event.preventDefault();});
 footer.replaceChildren(link);
}
function getWallState(id){
 if(!wallMemory.has(id))wallMemory.set(id,{scroll:0,matrixOpen:false,matrixProject:0});
 return wallMemory.get(id);
}
function selectOverviewProject(exhibition,slug,focusTabs){
 const project=exhibition.projects.find(entry=>entry.slug===slug);
 if(!project)return;
 rememberWork();visitWork(exhibition,project);openCase(exhibition,project,focusTabs);
}
function playOverviewGallery(gallery){
 stopWorkGallery();
 if(gallery&&!reduced.matches)chapterGalleryTimer=setInterval(()=>{
  if(!document.hidden&&!menu.open&&!document.querySelector('.artwork-dialog[open]'))gallery.cycle();
 },3800);
}
function buildMosaicOverview(content,exhibition){
 const state=getWallState(exhibition.id);
 let deck;
 if(exhibition.featured){
  const project=exhibition.projects.find(item=>item.slug===exhibition.featured);
  const openProject=(slug,focus)=>selectOverviewProject(exhibition,slug,focus);
  deck=buildChapterGallery([project],openProject);
  if(deck)content.append(deck.section);
  const feature=chapterElement('section','ex-feature');
  const heading=chapterElement('h3','','SIO');
  const description=chapterElement('p','',exhibition.featuredLabel);
  const link=chapterLink('View',workPath(project.slug),'ex-feature-link');
  const arrow=chapterElement('span','','→');arrow.setAttribute('aria-hidden','true');link.append(arrow);
  link.setAttribute('aria-label','View SIO case study');
  link.dataset.project=project.slug;
  link.addEventListener('click',event=>{
   if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   if(!closing&&performance.now()-lastChapterSwipe>=280)openProject(project.slug,event.detail===0);
  });
  feature.append(heading,description,link);content.append(feature);
 }
 const gallery=chapterElement('section','ex-work-mosaic');
 gallery.setAttribute('aria-label',exhibition.title+' gallery');
 for(const {layout,artworks} of exhibition.mosaic){
  const row=chapterElement('div','ex-mosaic-row');row.dataset.layout=layout;
  for(const art of artworks){
   const tile=chapterElement('figure','ex-mosaic-tile');
   const button=chapterElement('button');button.type='button';button.setAttribute('aria-label','View image: '+art.alt);
   const preview={...art,id:art.id+'-thumb'};
   button.append(projectImage(preview,layout==='wide',button));tile.append(button);
   button.addEventListener('click',()=>{if(performance.now()-lastChapterSwipe>=280)openArtwork(art,button);});
   if(art.title){
    const caption=chapterElement('figcaption');
    caption.append(chapterElement('strong','',art.title),chapterElement('span','',art.description));
    tile.append(caption);
   }
   row.append(tile);
  }
  gallery.append(row);
 }
 content.append(gallery);
 content.scrollTop=state.scroll;
 const updateFade=()=>content.toggleAttribute('data-overview-scrolled',content.scrollTop>1);
 content.onscroll=updateFade;updateFade();
 playOverviewGallery(deck);
}
function buildChapterGallery(projects,openProject){
 const entries=[];
 const count=Math.max(0,...projects.map(project=>project.media.length));
 for(let i=0;i<count;i++){
  for(const project of projects){
   const asset=project.media[i];
   if(asset)entries.push({project,asset});
  }
 }
 if(!entries.length)return null;
 const section=chapterElement('section','ex-chapter-gallery');
 section.setAttribute('aria-label','Project gallery');
 const trigger=chapterElement('button','ex-chapter-media');trigger.type='button';
 const caption=chapterElement('span','ex-gallery-caption');
 trigger.append(caption);section.append(trigger);
 const size=Math.min(3,entries.length);
 const cards=new Map();
 const wrap=index=>(index+entries.length)%entries.length;
 let index=0,visibleIndex=0,revision=0,lastWheel=0;
 function cardFor(position){
  if(cards.has(position))return cards.get(position);
  const {asset}=entries[position];
  const card=chapterElement('span','ex-gallery-card');
  card.setAttribute('aria-hidden','true');
  const image=projectImage(asset,true,card);
  if(asset.position)image.style.objectPosition=asset.position;
  card.append(image);
  const item={card,image};
  cards.set(position,item);
  return item;
 }
 async function render(direction=1){
  const current=++revision, selected=index;
  const positions=Array.from({length:size},(_,depth)=>wrap(selected+depth*direction));
  const next=positions.map(cardFor);
  // Give callers a chance to attach the gallery before laying out the stack.
  await Promise.resolve();
  if(current!==revision||!section.isConnected)return;
  const previous=trigger.querySelector('.ex-gallery-card[data-depth="0"]');
  const front=next[0].card;
  trigger.querySelectorAll('.ex-gallery-card.is-leaving').forEach(card=>card.remove());
  for(const [depth,item] of next.entries()){
   item.card.classList.remove('is-leaving');
   item.card.dataset.depth=depth;
   if(!item.card.isConnected)trigger.prepend(item.card);
   if(current===1&&section.dataset.arriving&&!reduced.matches){
    const x=depth%2===0?-1:1;
    item.card.animate([
     {translate:(x*(9+depth*8))+'px '+(8+depth*3)+'px',rotate:(x*(3+depth*2))+'deg',opacity:.2},
     {translate:'0 0',rotate:'0deg',opacity:1},
    ],{delay:335+depth*30,duration:230,easing:'cubic-bezier(.42,0,.58,1)',fill:'backwards'});
   }
   const oldVideo=item.card.querySelector('video');
   if(depth||reduced.matches)oldVideo?.remove();
  }
  const {project,asset}=entries[selected];
  const videoSrc=images[asset.id+'-video'];
  if(videoSrc&&!reduced.matches&&!front.querySelector('video')){
   const video=chapterElement('video');
   video.src=videoSrc;video.poster=images[asset.id];video.muted=true;
   video.playsInline=true;video.loop=true;video.preload='metadata';
   front.append(video);video.play().catch(()=>video.remove());
  }
  if(previous&&previous!==front&&previous.dataset.mediaState==='ready'&&!reduced.matches){
   const leaving=previous.cloneNode(false);
   const still=cards.get(visibleIndex).image.cloneNode();
   leaving.append(still);leaving.classList.add('is-leaving');trigger.prepend(leaving);
   const flick=leaving.animate([
    {transform:'translateX(0) rotate(0)',opacity:1},
    {transform:'translateX('+(-direction*42)+'%) rotate('+(-direction*13)+'deg)',opacity:0},
   ],{duration:480,easing:'cubic-bezier(.24,.68,.3,1)',fill:'forwards'});
   flick.finished.then(()=>leaving.remove(),()=>leaving.remove());
  }
  for(const [position,item] of cards){
   if(positions.includes(position))continue;
   item.card.remove();cards.delete(position);
  }
  visibleIndex=selected;
  caption.textContent=project.title;
  trigger.setAttribute('aria-label','Open project: '+project.title);
 }
 function next(direction){
  if(entries.length<2)return;
  index=wrap(index+direction);
  render(direction);
 }
 trigger.addEventListener('click',event=>{
  if(performance.now()-lastChapterSwipe>=280)openProject(entries[visibleIndex].project.slug,event.detail===0);
 });
 section.addEventListener('gallery-step',event=>next(event.detail));
 section.addEventListener('wheel',event=>{
  const horizontal=event.shiftKey&&!event.deltaX?event.deltaY:event.deltaX;
  if(entries.length<2||Math.abs(horizontal)<8||(!event.shiftKey&&Math.abs(horizontal)<=Math.abs(event.deltaY)))return;
  event.preventDefault();
  const now=performance.now();
  if(now-lastWheel>430){lastWheel=now;next(Math.sign(horizontal));}
 },{passive:false});
 trigger.addEventListener('keydown',event=>{
  if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
  event.preventDefault();event.stopPropagation();next(event.key==='ArrowRight'?1:-1);
 });
 render();
 return {section,cycle(){
  if(reduced.matches||entries.length<2||section.matches(':active'))return;
  const box=section.getBoundingClientRect(),clip=section.parentElement.getBoundingClientRect();
  if(box.bottom>clip.top&&box.top<clip.bottom)next(1);
 }};
}
function projectMetadata(project){
 return [project.date,project.type,project.role].filter(Boolean).join(' · ');
}
function projectEvidence(project){
 const [brief,research,design,outcome]=project.chapters;
 return [research.text,brief.text,design.text,project.skills.join(' · '),outcome.text];
}
const matrixColumns=['Research','Strategy','Design','System','Impact'];
const matrixIcons=[
 '<circle cx="10" cy="10" r="4"/><path d="m13 13 4 4"/>',
 '<path d="m10 3 7 4-7 4-7-4 7-4Zm-7 7 7 4 7-4m-14 3 7 4 7-4"/>',
 '<rect x="4" y="4" width="12" height="12" rx="2"/><path d="M4 9h12m-7 0v7"/>',
 '<rect x="3" y="3" width="5" height="5" rx="1"/><rect x="12" y="3" width="5" height="5" rx="1"/><rect x="3" y="12" width="5" height="5" rx="1"/><rect x="12" y="12" width="5" height="5" rx="1"/>',
 '<path d="M4 15v-3m6 3V8m6 7V4M3 17h14"/>'
];
function matrixDot(project,index){
 const column=matrixColumns[index];
 const documented=project.documented.includes(column);
 const dot=chapterElement('i','ex-heat '+(documented?'is-documented':'is-led'));
 dot.title=column+' · '+(documented?'Documented':'Led');
 return dot;
}
function renderMatrixBreakdown(breakdown,project){
 for(const [i,text] of projectEvidence(project).entries()){
  const row=chapterElement('section','ex-evidence-row');
  const icon=chapterElement('span','ex-evidence-icon');icon.setAttribute('aria-hidden','true');
  icon.innerHTML='<svg viewBox="0 0 20 20">'+matrixIcons[i]+'</svg>';
  const labels=chapterElement('div');
  labels.append(chapterElement('h4','',matrixColumns[i]));
  if(text)labels.append(chapterElement('p','',text));
  const mark=matrixDot(project,i);
  mark.setAttribute('role','img');mark.setAttribute('aria-label',mark.title);
  row.append(icon,labels,mark);breakdown.append(row);
 }
 if(project.metrics.length)breakdown.append(renderStoryMetrics(project.metrics));
}
function buildProjectMatrix(exhibition,state){
 const wrapper=chapterElement('div','ex-matrix-wrap');
 if(exhibition.projects.length===1){
  const matrix=chapterElement('section','ex-matrix ex-matrix-static');
  const title=chapterElement('h3','ex-matrix-bar','Project Matrix');
  title.id='singleMatrixTitle';matrix.setAttribute('aria-labelledby',title.id);
  const breakdown=chapterElement('div','ex-matrix-breakdown');
  renderMatrixBreakdown(breakdown,exhibition.projects[0]);
  matrix.append(title,breakdown);wrapper.append(matrix);
  return wrapper;
 }
 const matrix=chapterElement('details','ex-matrix');
 matrix.open=state.matrixOpen;
 const summary=chapterElement('summary','ex-matrix-heading');
 summary.addEventListener('mousedown',event=>event.preventDefault());
 const label=chapterElement('span','ex-matrix-bar');
 label.append(chapterElement('strong','','Project Matrix'),
  chapterElement('small','',exhibition.projects.length+' projects'),
  chapterElement('span','ex-matrix-arrow'));
 const preview=chapterElement('span','ex-matrix-preview');
 preview.setAttribute('aria-hidden','true');
 for(const project of exhibition.projects.slice(0,2)){
  const row=chapterElement('span','ex-heat-preview');
  row.append(chapterElement('span','ex-preview-name',project.title));
  const dots=chapterElement('span','ex-preview-dots');
  for(const [index] of matrixColumns.entries())dots.append(matrixDot(project,index));
  row.append(dots);
  preview.append(row);
 }
 summary.append(label,preview);
 const body=chapterElement('div','ex-matrix-body');
 const tabFrame=chapterElement('div','ex-matrix-tab-frame');
 const tabs=chapterElement('div','ex-matrix-tabs');tabs.setAttribute('aria-label','Projects in the matrix');
 function updateTabEdges(){
  tabFrame.toggleAttribute('data-hidden-left',tabs.scrollLeft>1);
  tabFrame.toggleAttribute('data-hidden-right',tabs.scrollWidth-tabs.clientWidth-tabs.scrollLeft>1);
 }
 tabs.addEventListener('scroll',updateTabEdges,{passive:true});
 tabFrame.append(tabs);
 const indicator=chapterElement('span','ex-matrix-indicator');
 indicator.setAttribute('aria-hidden','true');tabs.append(indicator);
 const breakdown=chapterElement('div','ex-matrix-breakdown');
 const rowButtons=exhibition.projects.map((project,index)=>{
  const button=chapterElement('button','ex-matrix-pick',project.title);button.type='button';
  button.addEventListener('mousedown',event=>event.preventDefault());
  button.addEventListener('click',()=>{if(performance.now()-lastChapterSwipe>=280)select(index);});
  tabs.append(button);return button;
 });
 function select(index){
  const changed=state.matrixProject!==index;
  state.matrixProject=index;
  const project=exhibition.projects[index];
  rowButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  const button=rowButtons[index];
  if(matrix.open){
   indicator.style.translate=button.offsetLeft+'px';
   indicator.style.width=button.offsetWidth+'px';
   const left=button.offsetLeft-(tabs.clientWidth-button.offsetWidth)/2;
   tabs.scrollTo({left,behavior:changed&&!reduced.matches?'smooth':'instant'});
   updateTabEdges();
  }
  breakdown.replaceChildren();
  renderMatrixBreakdown(breakdown,project);
  if(changed&&!reduced.matches){
   breakdown.getAnimations().forEach(animation=>animation.cancel());
   breakdown.animate([{opacity:.45},{opacity:1}],{duration:230,easing:'ease-in-out'});
  }
 }
 const legend=chapterElement('ul','ex-matrix-key');
 for(const [className,text] of [[' is-led','Led'],[' is-documented','Documented']]){
  const item=chapterElement('li'),dot=chapterElement('i','ex-heat'+className);
  dot.setAttribute('aria-hidden','true');item.append(dot,chapterElement('span','',text));legend.append(item);
 }
 body.append(tabFrame,breakdown);
 body.addEventListener('matrix-step',event=>select(clamp(state.matrixProject+event.detail,0,exhibition.projects.length-1)));
 tabs.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();event.stopPropagation();
  select(clamp(state.matrixProject+(event.key==='ArrowRight'?1:-1),0,rowButtons.length-1));
  rowButtons[state.matrixProject].focus({preventScroll:true});
 });
 matrix.append(summary,body);wrapper.append(matrix,legend);select(state.matrixProject);
 requestAnimationFrame(()=>{if(matrix.isConnected&&matrix.open)select(state.matrixProject);});
 let transition;
 summary.addEventListener('click',event=>{
  if(reduced.matches)return;
  event.preventDefault();
  const from=matrix.getBoundingClientRect().height;
  transition?.cancel();
  body.getAnimations().forEach(animation=>animation.cancel());
  const next=!state.matrixOpen;
  matrix.open=next;
  const to=matrix.getBoundingClientRect().height;
  matrix.open=true;
  state.matrixOpen=next;
  if(next)select(state.matrixProject);
  const easing='cubic-bezier(.42,0,.58,1)';
  body.animate(next?[{opacity:0},{opacity:1}]:[{opacity:1},{opacity:0}],{duration:310,easing,fill:'both'});
  transition=matrix.animate([{height:from+'px',overflow:'hidden'},{height:to+'px',overflow:'hidden'}],{duration:340,easing});
  const current=transition;
  current.finished.then(()=>{
   if(transition!==current)return;
   matrix.open=next;
   body.getAnimations().forEach(animation=>animation.cancel());
   if(next){
    select(state.matrixProject);
    const scroller=matrix.closest('.detail-body');
    const offset=matrix.getBoundingClientRect().top-scroller.getBoundingClientRect().top;
    if(offset>scroller.clientHeight*.33)scroller.scrollTo({top:scroller.scrollTop+offset-9,behavior:'smooth'});
   }else preview.animate([{opacity:.4},{opacity:1}],{duration:160,easing:'ease-in-out'});
  },()=>{});
 });
 matrix.addEventListener('toggle',()=>{
  if(transition?.playState==='running')return;
  state.matrixOpen=matrix.open;
  if(matrix.open)select(state.matrixProject);
 });
 return wrapper;
}
function buildExhibition(container,exhibition){
 const state=getWallState(exhibition.id);
 const selectProject=(slug,focusTabs)=>selectOverviewProject(exhibition,slug,focusTabs);
 const freelance=exhibition.id==='ai';
 if(freelance)appendFreelanceFacts(container,exhibition);
 const gallery=buildChapterGallery(exhibition.projects,selectProject);
 if(gallery)container.append(gallery.section);
 if(!freelance)container.append(buildProjectMatrix(exhibition,state));
 playOverviewGallery(gallery);
 if(exhibition.id==='siemens'){
  container.scrollTop=state.scroll;
  return;
 }
 const wallTitle=exhibition.projects.length===1?'View project':'All projects';
 const wall=chapterElement('section','ex-wall'+(freelance?' ex-freelance-grid':''));wall.setAttribute('aria-label',wallTitle);
 wall.append(chapterElement('h3','ex-wall-heading',wallTitle));
 for(const project of exhibition.projects){
  const row=chapterLink('',workPath(project.slug),'ex-project-row'+(freelance?' ex-freelance-tile':''));
  row.dataset.project=project.slug;
  const thumb=chapterElement('span','ex-row-thumb');
  if(project.media.length)thumb.append(projectImage(project.media[0],false,thumb));
  else thumb.append(chapterElement('span','',project.icon));
  thumb.setAttribute('aria-hidden','true');
  const text=chapterElement('span','ex-row-label');
  text.append(chapterElement('strong','',project.cardTitle||project.title));
  if(freelance){
   const domains=chapterElement('span','ex-freelance-tags');
   for(const domain of project.domains)domains.append(chapterElement('small','',domain));
   text.append(domains);
  }else text.append(chapterElement('small','',projectMetadata(project)));
  row.append(thumb,text);wall.append(row);
  row.addEventListener('click',event=>{
   if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   if(!closing&&performance.now()-lastChapterSwipe>=280)selectProject(project.slug,event.detail===0);
  });
 }
 container.append(wall);
 container.scrollTop=state.scroll;
}
function appendFreelanceFacts(container,exhibition){
 const usage=chapterElement('section','ex-freelance-summary');
 const usageHeading=chapterElement('h3','','AI Usage');
 const tools=chapterElement('section','ex-freelance-summary');
 const toolList=chapterElement('ul','ex-freelance-tags');
 for(const tool of exhibition.tools)toolList.append(chapterElement('li','',tool));
 usage.append(usageHeading,renderStoryMetrics(exhibition.usage));
 tools.append(chapterElement('h3','','Tools Used'),toolList);
 container.append(usage,tools);
}
function projectActions(project){
 if(project.actions.length||!workBase)return project.actions;
 return [{label:'Open standalone case study',url:workPath(project.slug)+'#story',external:true}];
}
function projectAction(entry){
 const action=chapterLink('',entry.url,'ex-project-link');
 if(entry.kind==='github'){
  action.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z"/></svg>';
 }else if(entry.kind==='behance')action.textContent='Bē';
 else action.innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h5v5m0-5-7 7m7 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3"/></svg>';
 if(entry.external){action.target='_blank';action.rel='noopener';}
 action.title=entry.label;action.setAttribute('aria-label',entry.label);
 action.addEventListener('click',event=>{if(performance.now()-lastChapterSwipe<280)event.preventDefault();});
 return action;
}
function returnToProjects(exhibition,project){
 visitWork(exhibition,null,true);showOverview(chapters.find(chapter=>chapter.id===exhibition.id));
 ($('detailBody').querySelector('[data-project="'+project.slug+'"]')||$('detailBody').querySelector('.ex-chapter-media'))?.focus({preventScroll:true});
}
function backToProjects(exhibition,project){
 const back=chapterLink('←',workPath(exhibition.slug),'ex-project-link');
 back.title='Back to '+exhibition.title;back.setAttribute('aria-label',back.title);
 back.addEventListener('click',event=>{
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  returnToProjects(exhibition,project);
 });
 return back;
}
function renderStoryMetrics(metrics){
 const list=chapterElement('dl','ex-story-metrics');
 for(const [value,label] of metrics){
  const metric=chapterElement('div');
  metric.append(chapterElement('dt','',value),chapterElement('dd','',label));list.append(metric);
 }
 return list;
}
function skillChips(project){
 const list=chapterElement('ul','ex-skills');list.setAttribute('aria-label','Skills and tools');
 for(const label of [...project.skills,...project.tools])list.append(chapterElement('li','',label));
 return list;
}
function projectArtwork(asset,caption=false){
 const figure=chapterElement('figure','ex-case-art');
 const button=chapterElement('button');
 button.type='button';button.setAttribute('aria-label','View image: '+asset.alt);
 button.append(projectImage(asset,!caption,button));figure.append(button);
 button.addEventListener('click',()=>{
  if(performance.now()-lastChapterSwipe>=280)openArtwork(asset,button);
 });
 if(caption)figure.append(chapterElement('figcaption','',asset.alt));
 return figure;
}
function storyBlock(block){
 const part=chapterElement('div','ex-story-block');
 if(block.heading)part.append(chapterElement('h4','',block.heading));
 if(block.text)part.append(chapterElement('p','ex-story-copy',block.text));
 if(block.metrics)part.append(renderStoryMetrics(block.metrics));
 if(block.images){
  const gallery=chapterElement('div','ex-study-slides'+(block.paired?' is-paired':''));
  gallery.append(...block.images.map(asset=>projectArtwork(asset,true)));part.append(gallery);
 }
 if(block.note)part.append(chapterElement('p','ex-story-note',block.note));
 if(block.links){
  const sources=chapterElement('ul','ex-story-sources');
  for(const {label,url} of block.links){
   const item=chapterElement('li'),link=chapterLink(label,url);
   link.target='_blank';link.rel='noopener';item.append(link);sources.append(item);
  }
  part.append(sources);
 }
 return part;
}
function showProjectFrame(project){
 stopWorkGallery();currentCase=project;stepCaseSection=null;
 $('chapterTitle').textContent=project.title;
 const content=$('detailBody');content.replaceChildren();content.onscroll=null;content.scrollTop=0;
 const tabs=$('caseTabs');tabs.hidden=true;tabs.replaceChildren();
 const footer=detail.querySelector('.ex-case-footer');footer.replaceChildren();footer.hidden=false;
 detail.classList.add('showing-case');
 return {content,tabs,footer};
}
function openCase(exhibition,project,focusTabs=false){
 const {content,tabs,footer}=showProjectFrame(project);
 $('chapterAvatar').setAttribute('aria-label','Back to '+exhibition.title);
 tabs.hidden=false;
 const indicator=chapterElement('span','ex-tab-indicator');indicator.setAttribute('aria-hidden','true');tabs.append(indicator);
 const view=chapterElement('article','ex-case ex-story');
 const scroll=chapterElement('div','ex-story-scroll');scroll.tabIndex=-1;view.append(scroll);
 const sections=[],buttons=[];
 let active=0,tabScrollTop=null;
 function highlight(index){
  active=index;tabs.style.setProperty('--selected-tab',index);
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
 }
 function jump(index){
  const top=sections[index].getBoundingClientRect().top-scroll.getBoundingClientRect().top;
  scroll.scrollTo({top:index===0?0:scroll.scrollTop+top-12,behavior:'instant'});
  tabScrollTop=scroll.scrollTop;
  highlight(index);
 }
 const visibleChapters=project.chapters.filter(chapter=>chapter.hasContent);
 tabs.style.setProperty('--case-sections',visibleChapters.length);
 for(const [index,chapter] of visibleChapters.entries()){
  const section=chapterElement('section','ex-story-section ex-story-'+chapter.name.toLowerCase());
  section.id='story-'+chapter.name.toLowerCase();
  const button=chapterElement('button','',chapter.name);
  button.type='button';button.setAttribute('aria-controls',section.id);
  button.addEventListener('click',()=>{if(performance.now()-lastChapterSwipe>=280)jump(index);});tabs.append(button);buttons.push(button);
  const label=chapterElement('p','ex-story-kicker',chapter.name);
  section.append(label,chapterElement('h3',chapter.quietHeading?'ex-quiet-heading':'',chapter.heading));
  if(chapter.text)section.append(chapterElement('p','ex-story-copy',chapter.text));
  if(chapter.name==='Brief'){
   const facts=chapterElement('dl','ex-story-facts');
   for(const [term,value] of (chapter.facts||[['Role',project.role],['Scope',project.type],['Year',project.date]])){
    if(!value)continue;
    const fact=chapterElement('div');
    fact.append(chapterElement('dt','',term),chapterElement('dd','',value));facts.append(fact);
   }
   if(facts.childElementCount)section.append(facts);
  }
  if(chapter.name==='Outcome'&&project.metrics.length&&!chapter.blocks)section.append(renderStoryMetrics(project.metrics));
  if(chapter.blocks)section.append(...chapter.blocks.map(storyBlock));
  const assets=chapter.images;
  if(assets.length){
   const gallery=chapterElement('div','ex-story-gallery');
   for(const asset of assets)gallery.append(projectArtwork(asset));
   section.append(gallery);
  }
  if(chapter.video&&images[chapter.video+'-video']){
   const video=chapterElement('video','ex-case-video');video.src=images[chapter.video+'-video'];
   video.controls=true;video.playsInline=true;video.preload='none';video.poster=images[chapter.video];section.append(video);
  }
  if(chapter.name==='Design'&&(project.skills.length||project.tools.length))section.append(skillChips(project));
  scroll.append(section);sections.push(section);
 }
 content.append(view);highlight(0);
 if(!reduced.matches)scroll.animate([{opacity:.65},{opacity:1}],{duration:220});
 scroll.onscroll=()=>{
  view.toggleAttribute('data-scrolled',scroll.scrollTop>0);
  if(scroll.scrollTop===tabScrollTop)return;
  tabScrollTop=null;
  const line=scroll.getBoundingClientRect().top+13;
  let index=0;
  for(const [i,section] of sections.entries())if(section.getBoundingClientRect().top<=line)index=i;
  if(scroll.scrollHeight-scroll.clientHeight-scroll.scrollTop<2)index=sections.length-1;
  if(index!==active)highlight(index);
 };
 stepCaseSection=direction=>jump(clamp(active+direction,0,sections.length-1));
 footer.className='ex-case-footer ex-story-footer';
 footer.append(backToProjects(exhibition,project),chapterElement('strong','ex-footer-title',project.title));
 footer.append(...projectActions(project).map(projectAction));
 if(!restoringWork)(focusTabs?buttons[0]:scroll).focus({preventScroll:true});
}

const musicTracks=[
  {
    "title": "444",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d7/70/50/d77050c9-d473-0b6e-48d6-fbffef93645a/mzaf_2529173578286011877.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/20/60/d4/2060d4e5-e4ab-749c-0b5b-d24ccac8b6c2/26UMGIM86102.rgb.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/444/6787359619?i=6787360047&uo=4"
  },
  {
    "title": "Baarish",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/20/be/76/20be7670-1188-8a50-218e-3ddbb48b4ee6/mzaf_14835813294792687507.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/84/eb/1f/84eb1fc6-a058-46d8-9709-73cc9cd74054/26UM1IM06478.rgb.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/baarish/6802046547?i=6802046649&uo=4"
  },
  {
    "title": "Raazi",
    "artist": "ccx, Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/97/62/23/97622351-d5f6-78fe-9a77-8d55eccceda2/mzaf_18400186858809851256.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0b/41/7b/0b417b3d-92cb-8bc1-c1a5-eddf523422da/8447721993174.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/raazi/6811851877?i=6811851878&uo=4"
  },
  {
    "title": "Madam Ji",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/49/8e/4d/498e4db2-7b2e-bc1a-815b-cbb786b56a55/mzaf_549543519613853920.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ab/87/ea/ab87ea57-27d3-13d4-932f-2ed5981db76b/26UMGIM63246.rgb.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/madam-ji/6769131434?i=6769131560&uo=4"
  },
  {
    "title": "AAJA VE",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5a/2b/6b/5a2b6b64-5c65-1c47-f4b8-f99719fedcca/mzaf_12330872896248430665.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a8/bb/ca/a8bbcaa7-df29-0e93-7ad3-085670d8629a/8721215577867_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/aaja-ve/6784691112?i=6784691387&uo=4"
  },
  {
    "title": "Back 2 U",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/94/24/e7/9424e7e2-b8ab-c861-00e2-4dba17d23994/mzaf_17200960686618740129.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a8/bb/ca/a8bbcaa7-df29-0e93-7ad3-085670d8629a/8721215577867_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/back-2-u/6784691112?i=6784691116&uo=4"
  },
  {
    "title": "banko mei (feat. Yudee)",
    "artist": "Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6f/db/1b/6fdb1b77-56b5-676c-9517-0a61f43afba0/mzaf_3438766009564620265.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/84/07/7e/84077e98-231d-47e9-cfe7-cd3fc1739d72/8721253592563.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/banko-mei-feat-yudee/1881474305?i=1881474308&uo=4"
  },
  {
    "title": "Blue Label",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/ec/62/7e/ec627e9b-aff7-2b13-8dd8-d8e7a0e8fa96/mzaf_6357350597295418603.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/69/85/5b/69855b73-3491-c725-e01a-f261057cfd4b/8721215122128_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/blue-label/6778353007?i=6778353190&uo=4"
  },
  {
    "title": "cruising",
    "artist": "Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b6/de/ec/b6deecda-4e06-fe24-73f0-e2c24d792ff6/mzaf_4764403321234204131.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/84/07/7e/84077e98-231d-47e9-cfe7-cd3fc1739d72/8721253592563.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/cruising/1881474305?i=1881474306&uo=4"
  },
  {
    "title": "daawat lazeez (feat. Nv)",
    "artist": "Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ee/a9/0b/eea90b33-9861-4d00-c953-d94a15170a69/mzaf_796951148788650849.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/84/07/7e/84077e98-231d-47e9-cfe7-cd3fc1739d72/8721253592563.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/daawat-lazeez-feat-nv/1881474305?i=1881474309&uo=4"
  },
  {
    "title": "Darjeeling",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2e/7b/9a/2e7b9a69-5fc1-d198-d469-e46086aafb89/mzaf_9927418183759940568.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/7b/97/70/7b97702c-a603-a061-d926-a50e7a446db0/8721465046748_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/darjeeling/6778353103?i=6778353105&uo=4"
  },
  {
    "title": "Gaddiya Kaaliya",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b8/db/d6/b8dbd6e6-67f6-c9a0-dac2-dcaa558f3dca/mzaf_11933471797899648690.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/34/bc/cd/34bccdf1-6ef7-3dfe-ea28-ae28e8aadc5a/8721215437598_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/gaddiya-kaaliya/6782067013?i=6782067287&uo=4"
  },
  {
    "title": "grass (feat. CCX)",
    "artist": "Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/49/65/d0/4965d0c3-5ceb-ec24-17ef-351cc807653f/mzaf_7855602738446502209.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/84/07/7e/84077e98-231d-47e9-cfe7-cd3fc1739d72/8721253592563.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/grass-feat-ccx/1881474305?i=1881474310&uo=4"
  },
  {
    "title": "HAULE HAULE",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/27/1e/64/271e6432-b897-0710-f2ba-677f6375f248/mzaf_14281811561778579773.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e8/de/b6/e8deb6bb-2cfc-024f-f39f-44f951441411/8721215708377_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/haule-haule/6778353468?i=6778353475&uo=4"
  },
  {
    "title": "Instant Crush",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/db/07/c0/db07c071-d94a-5c2b-a6a3-6a9fe23d2296/mzaf_13246027763622345332.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/88/ab/f4/88abf407-f9b8-fecb-2b25-26400bd25644/8902358416453_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/instant-crush/6782776809?i=6782776810&uo=4"
  },
  {
    "title": "MSND",
    "artist": "Yudee, Samr8 & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9b/c2/22/9bc22219-0560-fa98-aefa-f8bb50d79cd4/mzaf_13991768121698720235.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/a8/bb/ca/a8bbcaa7-df29-0e93-7ad3-085670d8629a/8721215577867_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/msnd/6784691112?i=6784691135&uo=4"
  },
  {
    "title": "Orange Juice",
    "artist": "ccx, Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/74/84/0a/74840a07-e6e2-fbab-d0f8-06ae2b15ee0a/mzaf_3241603135379082073.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0e/71/8b/0e718b8d-bb0d-0a4b-cde4-a435431342a5/8447536982431.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/orange-juice/1864326021?i=1864326022&uo=4"
  },
  {
    "title": "PRICELESS",
    "artist": "Yudee, Hazaar & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6e/f6/6a/6ef66a19-6dd1-81ae-27d5-4cca62ab69ca/mzaf_10100883543423322981.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/cf/97/d9/cf97d99e-3f27-e3e5-9403-17ac06e7dae2/8721215247906_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/priceless/6782067229?i=6782067232&uo=4"
  },
  {
    "title": "RAATA NU",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4e/2d/4f/4e2d4f3b-143f-9d4d-fcf2-f776a865152d/mzaf_17272267871683651336.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fe/6a/87/fe6a87f2-97a9-87f4-b0d8-3cad39dd866e/8721215685166_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/raata-nu/6782069630?i=6782069634&uo=4"
  },
  {
    "title": "thamm ja (feat. Yudee)",
    "artist": "Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a1/d6/16/a1d61672-2e00-2210-984a-3823e9113185/mzaf_12801244726951618852.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/84/07/7e/84077e98-231d-47e9-cfe7-cd3fc1739d72/8721253592563.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/thamm-ja-feat-yudee/1881474305?i=1881474307&uo=4"
  },
  {
    "title": "Who Else",
    "artist": "Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/81/97/448197bd-ec33-76e9-e33a-a788de51f9d6/mzaf_8292900649844308562.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/33/e5/38/33e5386a-1ad9-a649-d5ad-43942740496e/8721416611520_cover.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/who-else/6778353394?i=6778353641&uo=4"
  },
  {
    "title": "Zidd",
    "artist": "musa, Yudee & Ish Singh",
    "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/73/d5/17/73d51757-80a5-e3c9-b5b9-beb723ac6fc8/mzaf_15972694973250925232.plus.aac.p.m4a",
    "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ca/7e/b6/ca7eb655-559b-28fe-bf47-710f104754fd/199806332580.jpg/100x100bb.jpg",
    "url": "https://music.apple.com/in/album/zidd/1851983390?i=1851983392&uo=4"
  }
];
const trackVideos={
 '444':'https://www.youtube.com/watch?v=2TkjMkNgcHM',
 'Madam Ji':'https://www.youtube.com/watch?v=s7tSwhKaTsM'
};
let disposeMusic=null;
function buildMusic(container){
 const wrap=chapterElement('section','music-player');
 const deck=chapterElement('div','turntable-stage');
 deck.tabIndex=0;deck.setAttribute('role','group');
 deck.setAttribute('aria-label','Turntable. Drag or use arrow keys to rotate. Home resets the view.');
 deck.innerHTML='<div class="turntable-shadow"></div><div class="turntable-lift" aria-hidden="true"><div class="turntable-model"><div class="turntable-base"></div><div class="turntable-front"><span>33⅓</span><i></i></div><div class="turntable-side"></div><div class="turntable-left"></div><div class="turntable-rear"></div><div class="turntable-plinth"></div><div class="turntable-lid"></div><div class="turntable-platter"><span class="turntable-record"><i></i></span></div><span class="turntable-arm"><i></i></span><span class="turntable-power"></span></div></div>';
 let yaw=-20,pitch=54,rotationFrame=0,drag=null;
 function orient(){
  deck.style.setProperty('--turntable-yaw',yaw+'deg');
  deck.style.setProperty('--turntable-pitch',pitch+'deg');
 }
 deck.addEventListener('pointerdown',event=>{
  if(event.button!==0||drag)return;
  event.stopPropagation();
  cancelAnimationFrame(rotationFrame);
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,time:performance.now(),velocity:0};
  deck.classList.add('is-rotating');deck.setPointerCapture(event.pointerId);
 });
 deck.addEventListener('pointermove',event=>{
  if(drag?.id!==event.pointerId)return;
  const now=performance.now(),deltaX=event.clientX-drag.x;
  const delta=deltaX*.8;
  yaw=(yaw+delta)%360;
  pitch=clamp(pitch-(event.clientY-drag.y)*.55,29,76);
  drag={id:drag.id,x:event.clientX,y:event.clientY,time:now,velocity:clamp(delta/Math.max(8,now-drag.time),-1.15,1.15)};
  orient();
 });
 function release(event){
  if(drag?.id!==event.pointerId)return;
  const velocity=performance.now()-drag.time<85?drag.velocity:0;
  drag=null;deck.classList.remove('is-rotating');
  if(reduced.matches||Math.abs(velocity)<.04)return;
  const start=performance.now(),origin=yaw;
  function coast(now){
   const elapsed=now-start;
   yaw=(origin+velocity*145*(1-Math.exp(-elapsed/145)))%360;orient();
   if(elapsed<650)rotationFrame=requestAnimationFrame(coast);
  }
  rotationFrame=requestAnimationFrame(coast);
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])deck.addEventListener(event,release);
 deck.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(event.key))return;
  event.preventDefault();event.stopPropagation();cancelAnimationFrame(rotationFrame);
  if(event.key==='Home'){yaw=-20;pitch=54;}
  else if(event.key==='ArrowLeft'||event.key==='ArrowRight')yaw=(yaw+(event.key==='ArrowLeft'?-14:14))%360;
  else pitch=clamp(pitch+(event.key==='ArrowUp'?8:-8),29,76);
  orient();
 });
 const track=chapterElement('div','music-track');
 const artwork=chapterElement('span','music-artwork');
 const labels=chapterElement('div','music-track-labels');
 const title=chapterLink('',profileLinks.spotify,'music-track-title'),artist=chapterElement('small');
 labels.append(title,artist);
 const controls=chapterElement('div','music-controls');
 const transport=(text,label)=>{
  const button=chapterElement('button','',text);
  button.type='button';button.setAttribute('aria-label',label);
  return button;
 };
 const glyphs={
  previous:'<path d="M5 5h2v14H5zM19 5l-11 7 11 7z"/>',
  next:'<path d="M17 5h2v14h-2zM5 5l11 7-11 7z"/>',
  play:'<path d="M8 5v14l12-7z"/>',
  pause:'<path d="M7 5h4v14H7zM14 5h4v14h-4z"/>'
 };
 function setIcon(button,name){
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+glyphs[name]+'</svg>';
 }
 const back=transport('','Previous track'),play=transport('','Play preview'),next=transport('','Next track');
 setIcon(back,'previous');setIcon(play,'play');setIcon(next,'next');
 play.className='music-play';controls.append(back,play,next);
 track.append(artwork,labels,controls);
 const bar=chapterElement('div','music-playback-bar');
 const timeline=chapterElement('div','music-timeline');
 const elapsed=chapterElement('span','','0:00'),length=chapterElement('span','','–:––');
 const seek=chapterElement('input','music-seek');
 seek.type='range';seek.min='0';seek.max='1';seek.step='.1';seek.value='0';seek.disabled=true;
 seek.setAttribute('aria-label','Preview playback position');
 timeline.append(elapsed,seek,length);bar.append(track,timeline);
 const picker=chapterElement('section','music-picker');
 const pickerHeader=chapterElement('header','music-picker-header');
 pickerHeader.append(chapterElement('h3','','Tracks'),chapterElement('span','music-picker-count',String(musicTracks.length)));
 const playlist=chapterElement('ol','music-playlist');
 playlist.setAttribute('aria-label','Tracks');
 const trackButtons=musicTracks.map((entry,trackIndex)=>{
  const listItem=chapterElement('li');
  const button=transport('','Select '+entry.title);
  const number=chapterElement('span','music-track-number',String(trackIndex+1).padStart(2,'0'));
  number.setAttribute('aria-hidden','true');
  button.append(number,chapterElement('span','',entry.title));
  button.addEventListener('click',()=>{if(trackIndex!==index)select(trackIndex);});
  listItem.append(button);playlist.append(listItem);
  return button;
 });
 picker.append(pickerHeader,playlist);
 const status=chapterElement('p','music-status');status.setAttribute('role','status');status.hidden=true;
 const platforms=chapterElement('div','music-platforms');
 for(const [name,key] of [['Spotify','spotify'],['YouTube','youtube'],['Apple Music','apple']]){
  const link=chapterLink('',profileLinks[key],'music-platform '+key);
  link.append(platformMark(key),chapterElement('span','',name));platforms.append(link);
 }
 const audio=new Audio();
 audio.preload='none';audio.volume=.65;
 wrap.append(deck,bar,picker,status,platforms);
 container.append(wrap);
 let index=0,active=true,wantsPlayback=false,trackMotion=[];
 function renderTrack(direction=0){
  const song=musicTracks[index];
  title.textContent=song.title;artist.textContent=song.artist;
  artwork.replaceChildren(projectImage({alt:'',url:song.cover},true,artwork));
  title.href=trackVideos[song.title]||'https://open.spotify.com/search/'+encodeURIComponent(song.title+' '+song.artist);
  title.setAttribute('aria-label',song.title+(trackVideos[song.title]?' on YouTube':' on Spotify'));
  trackButtons.forEach((button,i)=>button.setAttribute('aria-current',String(i===index)));
  trackMotion.forEach(animation=>animation.cancel());
  if(direction&&!reduced.matches){
   trackMotion=[artwork,labels].map(element=>element.animate([
    {opacity:.42,transform:'translateX('+direction*5+'px)'},{opacity:1,transform:'none'}
   ],{duration:245,easing:'cubic-bezier(.22,.78,.22,1)'}));
  }
  const selected=trackButtons[index];
  const row=selected.getBoundingClientRect(),list=playlist.getBoundingClientRect();
  if(row.bottom>list.bottom||row.top<list.top){
   playlist.scrollTo({
    top:playlist.scrollTop+row.top-list.top-(list.height-row.height)/2,
    behavior:direction&&!reduced.matches?'smooth':'instant'
   });
  }
  audio.src=song.preview;status.hidden=true;syncTimeline();
 }
 function syncPlayback(){
  const playing=!audio.paused&&!audio.ended;
  wrap.classList.toggle('is-playing',playing);
  setIcon(play,playing?'pause':'play');
  play.setAttribute('aria-label',playing?'Pause preview':'Play preview');
 }
 function syncTimeline(){
  const duration=Number.isFinite(audio.duration)?audio.duration:0;
  const position=Math.min(audio.currentTime,duration);
  const timestamp=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds)%60).padStart(2,'0');
  seek.disabled=!duration;seek.max=duration||1;seek.value=position;
  seek.setAttribute('aria-valuetext',timestamp(position));
  seek.style.setProperty('--played',duration?(position/duration*100)+'%':'0%');
  elapsed.textContent=timestamp(position);length.textContent=duration?timestamp(duration):'–:––';
 }
 for(const event of ['loadedmetadata','timeupdate','emptied'])audio.addEventListener(event,syncTimeline);
 seek.addEventListener('input',()=>{if(!seek.disabled){audio.currentTime=Number(seek.value);syncTimeline();}});
 seek.addEventListener('pointerdown',event=>event.stopPropagation());
 seek.addEventListener('keydown',event=>{if(event.key.startsWith('Arrow'))event.stopPropagation();});
 function start(){
  audio.play().catch(error=>{
   if(!active||error.name==='AbortError')return;
   wantsPlayback=false;syncPlayback();
   status.textContent='Preview unavailable. Tap the track title to listen.';
   status.hidden=false;
  });
 }
 function select(nextIndex){
  const direction=Math.sign(nextIndex-index);
  audio.pause();index=(nextIndex+musicTracks.length)%musicTracks.length;
  renderTrack(direction);
  if(wantsPlayback)start();
 }
 play.addEventListener('click',()=>{
  wantsPlayback=!wantsPlayback;
  if(wantsPlayback)start();else audio.pause();
 });
 for(const event of ['playing','pause'])audio.addEventListener(event,syncPlayback);
 audio.addEventListener('ended',()=>{wantsPlayback=false;syncPlayback();});
 back.addEventListener('click',()=>select(index-1));next.addEventListener('click',()=>select(index+1));
 renderTrack();
 disposeMusic=()=>{
  active=false;wantsPlayback=false;cancelAnimationFrame(rotationFrame);audio.pause();audio.removeAttribute('src');audio.load();
  disposeMusic=null;
 };
}

function showOverview(chapter){
 currentCase=null;stepCaseSection=null;
 const tabs=$('caseTabs');tabs.hidden=true;tabs.replaceChildren();
 const footer=detail.querySelector('.ex-case-footer');
 footer.hidden=true;footer.replaceChildren();detail.classList.remove('showing-case');
 $('chapterAvatar').setAttribute('aria-label','Collapse chapter');
 detail.dataset.chapter=chapter.id;
 const exhibition=exhibitions[chapter.id];
 $('chapterTitle').textContent=exhibition?.overviewTitle||chapter.title||chapter.name;
 const content=$('detailBody');content.replaceChildren();content.scrollTop=0;
 content.onscroll=null;content.removeAttribute('data-overview-scrolled');
 const educationMeta=detail.querySelector('.ex-education-meta');
 educationMeta.hidden=!exhibition?.mosaic;
 updateOverviewFooter(exhibition);
 if(!educationMeta.hidden){
  const school=chapterElement('div');
  school.append(chapterElement('strong','',exhibition.organization),chapterElement('small','',(exhibition.degree||exhibition.role)+' – '+exhibition.duration));
  educationMeta.replaceChildren(school,chapterElement('span','',exhibition.location));
 }
 if(exhibition?.mosaic){
  buildMosaicOverview(content,exhibition);
  return;
 }
 if(exhibition?.location){
  const facts=chapterElement('dl','ex-overview-facts');
  for(const [label,value] of [['Role',exhibition.role],['Location',exhibition.location],['Duration',exhibition.duration]]){
   const fact=chapterElement('div');
   const data=chapterElement('dd','',value);
   if(chapter.id==='siemens'){
    const lineBreak={Role:' ',Location:', ',Duration:'–'}[label];
    const [first,second]=value.split(lineBreak);
    data.replaceChildren(first+(label==='Duration'?' –':label==='Location'?',':''),chapterElement('br'),second);
   }
   fact.append(chapterElement('dt','',label),data);
   facts.append(fact);
  }
  content.append(facts);
 }else if(exhibition&&chapter.id!=='ai'){
  const intro=chapterElement('div','ex-experience-meta');
  intro.append(chapterElement('p','ex-meta',[exhibition.role,exhibition.duration].filter(Boolean).join(' · ')));
  content.append(intro);
 }else addChapterFacts(content,chapter);
 if(chapter.intro&&!exhibition)content.append(chapterElement('p','intro',chapter.intro));
 if(exhibition)buildExhibition(content,exhibition);
 else if(chapter.id==='music')buildMusic(content);
 else if(chapter.id==='socials')buildSocials(content);
 else buildContact(content);
}
const chapterBody=detail.querySelector('.detail-body');
const chapterAvatar=detail.querySelector('.chapter-avatar');
let chapterFade=null;
function fadeChapterBody(keyframes,options){
 chapterFade?.cancel();
 chapterFade=chapterBody.animate(keyframes,options);
}
function clearChapterFade(){
 chapterFade?.cancel();
 chapterFade=null;
}
function chapterSize(state){
 const railBounds=rail.getBoundingClientRect();
 const mastElement=document.querySelector('.mast');
 const mast=mastElement.getBoundingClientRect();
 const availableWidth=rail.clientWidth-2*(mast.left-railBounds.left);
 const width=desktopRail.matches?mast.width:Math.max(state.width,availableWidth);
 const above=mast.bottom+12;
 const below=railBounds.bottom-clamp(railBounds.height*.085,30,76);
 const diameter=parseFloat(getComputedStyle(rail).getPropertyValue('--ball-diameter'));
 const height=Math.max(state.height,desktopRail.matches?Math.min(500+6*diameter,below-above):below-above);
 const top=above+Math.max(0,below-above-height)/2;
 return {width,height,y:top-track.getBoundingClientRect().top};
}
function cardAtPill(card,pill){
 return {
  translate:(pill.left-card.left)+'px '+(pill.top-card.top)+'px',
  clipPath:'inset(0 '+Math.max(0,card.width-pill.width)+'px '+Math.max(0,card.height-pill.height)+'px 0 round '+pill.height/2+'px)'
 };
}
function collapsedChapter(button){
 const rect=button.getBoundingClientRect();
 return {button,slot:button.parentElement,width:rect.width,height:rect.height,y:0,borderRadius:rect.height/2+'px',animation:null};
}
function slotFrame({width,height,y}){
 return {width:width+'px',height:height+'px',translate:'0 '+y+'px'};
}
function setChapterFrame(state,frame){
 Object.assign(state.slot.style,slotFrame(frame),{borderRadius:state.borderRadius});
}
function resetChapterSlot({slot,button}){
 for(const prop of ['width','height','translate','border-radius'])slot.style.removeProperty(prop);
 slot.classList.remove('is-expanded');
 button.setAttribute('aria-expanded','false');button.removeAttribute('aria-controls');
}
function mountChapter(state,chapter){
 clearChapterFade();
 const {button,slot}=state;
 detail.style.setProperty('--chip-light',button.style.getPropertyValue('--chosen'));
 detail.style.setProperty('--chip-night',button.style.getPropertyValue('--night-chosen'));
 chapterAvatar.replaceChildren(button.querySelector('.chapter-glyph').cloneNode(true));
 currentGroup(slot.parentElement,Number(button.dataset.index));
 button.setAttribute('aria-expanded','true');button.setAttribute('aria-controls','detail');
 slot.classList.add('is-expanded');slot.append(detail);detail.hidden=false;
 showOverview(chapter);
}
const chartEase='cubic-bezier(.2,.75,.26,1)';
function openChapter(chapter,button,animate=true){
 if(expanded||closing)return;
 stopRailMotion();stopRailWheel();
 const state=collapsedChapter(button);expanded=state;
 rail.scrollLeft=anchorOffset(button);
 rail.classList.add('is-expanded');
 mountChapter(state,chapter);
 visitWork(exhibitions[chapter.id]);
 const target=chapterSize(state);
 setChapterFrame(state,target);
 rail.scrollTop=0;
 rail.scrollLeft=anchorOffset(state.slot);
 if(!animate)return;
 if(!reduced.matches){
  state.animation=state.slot.animate([slotFrame(state),slotFrame(target)],{duration:480,easing:chartEase});
  fadeChapterBody([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{delay:65,duration:260,fill:'backwards',easing:chartEase});
 }
 $('closeDetail').focus({preventScroll:true});
 centerDuring(state.slot,490);
}
function currentChapterFrame(state){
 const rect=state.slot.getBoundingClientRect();
 return {width:rect.width,height:rect.height,y:rect.top-track.getBoundingClientRect().top};
}
function closeChapter(){
 finishChapterSwitch?.(true);
 if(!expanded||closing)return;
 const state=expanded,from=currentChapterFrame(state);
 rememberWork();visitWork(null);
 state.animation?.cancel();stopCentering();stopWorkGallery();disposeMusic?.();closing=true;
 const done=()=>{
  stopCentering();
  detail.hidden=true;clearChapterFade();detail.remove();
  resetChapterSlot(state);rail.classList.remove('is-expanded');
  expanded=null;closing=false;
  segment=copies[0].getBoundingClientRect().width;
  rail.scrollLeft=anchorOffset(state.button);
  state.button.focus({preventScroll:true});updatePreview();
 };
 if(reduced.matches){done();return;}
 const currentOpacity=Number(getComputedStyle(chapterBody).opacity);
 fadeChapterBody([{opacity:currentOpacity,translate:'0 0'},{opacity:0,translate:'0 5px'}],{duration:160,fill:'both',easing:'ease-in'});
 const duration=390;
 const collapse=state.slot.animate([slotFrame(from),slotFrame(state)],
  {duration,easing:'cubic-bezier(.38,.04,.24,1)',fill:'forwards'});
 centerDuring(state.slot,duration);
 collapse.finished.then(()=>{done();collapse.cancel();},done);
}
function adjacentChapter(direction){
 const slot=expanded.slot;
 return (direction>0?(slot.nextElementSibling||slot.parentElement.nextElementSibling?.firstElementChild):
  (slot.previousElementSibling||slot.parentElement.previousElementSibling?.lastElementChild))?.firstElementChild;
}
let finishChapterSwitch=null,pendingChapterSwitch=null;
function switchChapter(button,direction=0){
 if(!expanded)return;
 if(finishChapterSwitch){
  pendingChapterSwitch={button,direction};
  return;
 }
 if(closing)return;
 const nextButton=button||adjacentChapter(direction);
 if(!nextButton||nextButton===expanded.button)return;
 const old=expanded;
 const stage=rail.closest('.stage');
 const bounds=detail.getBoundingClientRect(),stageBounds=stage.getBoundingClientRect();
 const incomingPill=nextButton.getBoundingClientRect();
 const nextIndex=Number(nextButton.dataset.index);
 if(Number(old.button.dataset.index)===nextIndex)return;
 const nextChapter=chapters[nextIndex];
 const targetButton=copies[2].children[nextIndex].firstElementChild;
 const focused=detail.contains(document.activeElement)?document.activeElement:null;
 const canAnimate=!reduced.matches&&!restoringWork;
 if(canAnimate)focused?.blur();
 rememberWork();
 old.animation?.cancel();stopCentering();stopWorkGallery();disposeMusic?.();
 const outgoing=canAnimate?detail.cloneNode(true):null;
 const overlay=outgoing?chapterElement('div','chapter-transition-layer'):null;
 if(outgoing){
  outgoing.removeAttribute('id');
  outgoing.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
  outgoing.classList.add('chapter-outgoing');
  outgoing.inert=true;outgoing.setAttribute('aria-hidden','true');
  outgoing.querySelectorAll('video').forEach(video=>{video.removeAttribute('autoplay');video.pause();});
  Object.assign(outgoing.style,{left:bounds.left-stageBounds.left+'px',top:bounds.top-stageBounds.top+'px',width:bounds.width+'px',height:bounds.height+'px',borderRadius:old.borderRadius});
  overlay.append(outgoing);stage.append(overlay);
  const scroll=chapterBody.querySelector('.ex-story-scroll')||chapterBody;
  const outgoingScroll=outgoing.querySelector('.ex-story-scroll')||outgoing.querySelector('.detail-body');
  outgoingScroll.scrollTop=scroll.scrollTop;
 }
 closing=true;
 resetChapterSlot(old);
 releaseBlurb();preview?.classList.remove('preview','attached');preview=targetButton;preview.classList.add('preview');
 expanded=collapsedChapter(targetButton);
 mountChapter(expanded,nextChapter);
 visitWork(exhibitions[nextChapter.id]);
 setChapterFrame(expanded,chapterSize(expanded));
 rail.scrollTop=0;
 rail.scrollLeft=anchorOffset(expanded.slot);
 if(!outgoing){
  closing=false;alignExpandedChapter();
  if(focused?.isConnected)focused.focus({preventScroll:true});
  return;
 }
 const slot=expanded.slot;
 const incoming=slot.getBoundingClientRect();
 const outgoingPill=chipClosest(Number(old.button.dataset.index));
 const outgoingDestination=outgoingPill.getBoundingClientRect();
 const slide={duration:360,easing:'cubic-bezier(.42,0,.58,1)',fill:'both'};
 const reveal={delay:slide.duration,duration:120,easing:'ease-out',fill:'both'};
 const full=radius=>({translate:'0 0',clipPath:'inset(0 round '+radius+')'});
 slot.classList.add('is-sliding');
 outgoingPill.classList.add('chapter-morph-destination');
 const gallery=detail.querySelector('.ex-chapter-gallery');
 if(gallery)gallery.dataset.arriving='true';
 const animations=[
  outgoing.animate([full(old.borderRadius),cardAtPill(bounds,outgoingDestination)],slide),
  detail.animate([cardAtPill(incoming,incomingPill),full(expanded.borderRadius)],slide),
 ];
 const clearOutgoing=()=>{
  overlay.remove();
  outgoingPill.classList.remove('chapter-morph-destination');
 };
 animations[0].finished.then(clearOutgoing,()=>{});
 for(const content of outgoing.children){
  if(!content.hidden)animations.push(content.animate([{opacity:1},{opacity:0}],{duration:100,easing:'ease-in',fill:'both'}));
 }
 for(const content of detail.children){
  if(!content.hidden)animations.push(content.animate([{opacity:0},{opacity:1}],reveal));
 }
 const finish=(interrupt=false)=>{
  if(finishChapterSwitch!==finish)return;
  finishChapterSwitch=null;
  clearTimeout(fallback);
  animations.forEach(animation=>animation.cancel());clearOutgoing();
  slot.classList.remove('is-sliding');
  closing=false;
  alignExpandedChapter();
  if(!interrupt&&focused?.isConnected)focused.focus({preventScroll:true});
  const pending=pendingChapterSwitch;
  pendingChapterSwitch=null;
  if(!interrupt&&pending)switchChapter(pending.button,pending.direction);
 };
 const fallback=setTimeout(finish,Math.max(slide.duration,reveal.delay+reveal.duration)+60);
 finishChapterSwitch=finish;
 Promise.allSettled(animations.map(animation=>animation.finished)).then(()=>finish());
}
detail.querySelector('.close-icon').addEventListener('click',closeChapter);
chapterAvatar.addEventListener('click',()=>{
 if(performance.now()-lastChapterSwipe<280)return;
 if(currentCase)returnToProjects(exhibitions[detail.dataset.chapter],currentCase);
 else closeChapter();
});
for(const button of detail.querySelectorAll('[data-chapter-step]')){
 button.addEventListener('click',()=>{if(performance.now()-lastChapterSwipe>=280)switchChapter(null,Number(button.dataset.chapterStep));});
}
let detailGesture=null,lastChapterSwipe=-1000;
document.addEventListener('pointerdown',event=>{
 if(!expanded||event.button!==0)return;
 const inCard=Boolean(event.target.closest('.chapter-detail'));
 detailGesture={id:event.pointerId,x:event.clientX,y:event.clientY,inCard,gallery:event.target.closest('.project-gallery,.ex-chapter-gallery'),matrix:event.target.closest('.ex-matrix-body')};
});
document.addEventListener('pointerup',event=>{
 const gesture=detailGesture;
 if(!gesture||event.pointerId!==gesture.id)return;
 detailGesture=null;
 const dx=gesture.x-event.clientX,dy=gesture.y-event.clientY;
 if(Math.hypot(dx,dy)>12)lastChapterSwipe=performance.now();
 if(!gesture.inCard||Math.abs(dx)<27||Math.abs(dx)<Math.abs(dy)*1.2)return;
 if(gesture.matrix)gesture.matrix.dispatchEvent(new CustomEvent('matrix-step',{detail:Math.sign(dx)}));
 else if(stepCaseSection)stepCaseSection(Math.sign(dx));
 else if(gesture.gallery)gesture.gallery.dispatchEvent(new CustomEvent('gallery-step',{detail:Math.sign(dx)}));
 else switchChapter(null,Math.sign(dx));
});
document.addEventListener('pointercancel',()=>{detailGesture=null;});
document.addEventListener('click',event=>{
 if(!expanded||closing||menu.open||performance.now()-lastChapterSwipe<280)return;
 const inside=event.composedPath().some(node=>node.matches?.('.chapter-detail,.chapter,.mast,.artwork-dialog'));
 if(!inside)closeChapter();
});
rail.addEventListener('keydown',event=>{
 if(!expanded)return;
 if(event.key==='Escape'){event.preventDefault();closeChapter();}
 else if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
  if(event.target.closest('.project-gallery,.ex-chapter-gallery'))return;
  event.preventDefault();
  const direction=event.key==='ArrowRight'?1:-1;
  if(stepCaseSection)stepCaseSection(direction);
  else switchChapter(null,direction);
 }
});
let horizontalWheel=0,wheelDirection=0,wheelLast=0,wheelHandled=false;
rail.addEventListener('wheel',event=>{
 if(!expanded||menu.open||event.defaultPrevented||event.ctrlKey)return;
 if(event.target.closest('.project-gallery,.ex-chapter-gallery,.ex-matrix-tabs'))return;
 const horizontal=event.shiftKey&&!event.deltaX?event.deltaY:event.deltaX;
 if(!horizontal||(!event.shiftKey&&Math.abs(horizontal)<=Math.abs(event.deltaY)))return;
 event.preventDefault();
 const now=performance.now(),direction=Math.sign(horizontal);
 if(now-wheelLast>180||direction!==wheelDirection){
  horizontalWheel=0;wheelHandled=false;wheelDirection=direction;
 }
 wheelLast=now;
 if(wheelHandled)return;
 horizontalWheel+=Math.abs(horizontal)*(event.deltaMode===1?16:event.deltaMode===2?innerWidth:1);
 if(horizontalWheel<24)return;
 wheelHandled=true;
 if(stepCaseSection)stepCaseSection(direction);
 else{
  lastChapterSwipe=now;
  switchChapter(null,direction);
 }
},{passive:false});
function alignExpandedChapter(){
 if(!expanded)return;
 // The hidden rail can still scroll when a browser reveals a focused descendant.
 if(rail.scrollTop)rail.scrollTop=0;
 if((closing&&!finishChapterSwitch)||centerFrame||menu.open)return;
 const expected=anchorOffset(expanded.slot);
 if(Math.abs(rail.scrollLeft-expected)>1)rail.scrollLeft=expected;
}
rail.addEventListener('scroll',alignExpandedChapter,{passive:true});
function resizeExpandedChapter(){
 finishChapterSwitch?.(true);
 if(!expanded||closing)return;
 expanded.animation?.cancel();stopCentering();
 setChapterFrame(expanded,chapterSize(expanded));alignExpandedChapter();
}
window.addEventListener('resize',resizeExpandedChapter);
window.visualViewport?.addEventListener('resize',resizeExpandedChapter);


const menuBallLayer=$('menuBallLayer');
const menuBalls=[];
let menuBallFrame=0,menuBallTime=0,menuTapCount=0,menuLastTap=0;
const menuSections=$('menuSections'),menuScroll=$('menuScroll'),experienceToggle=$('menuExperienceToggle'),experienceList=$('menuExperience');
function alignMenuToChips(){
 const stage=rail.closest('.stage');
 const panel=menu.getBoundingClientRect();
 const rowHeight=experienceToggle.offsetHeight;
 const headerBottom=menu.querySelector('.menu-header').getBoundingClientRect().bottom-panel.top;
 const railPosition=parseFloat(getComputedStyle(stage).getPropertyValue('--rail-y'))/100;
 const desired=stage.getBoundingClientRect().top+stage.clientHeight*railPosition-panel.top-rowHeight/2;
 const bottomPadding=parseFloat(getComputedStyle(menuSections.parentElement).paddingBottom);
 const minimum=headerBottom+12,maximum=Math.max(minimum,panel.height-rowHeight*3-24-bottomPadding);
 menuSections.style.setProperty('--menu-row-top',clamp(desired,minimum,maximum)+'px');
}
experienceToggle.addEventListener('click',()=>{
 const open=experienceList.hidden;
 openMenuSection(open?experienceToggle:null);
});
function makeMenuBall(x,y,vx,vy,dropping=false){
 const button=document.createElement('button');button.type='button';button.className='menu-ball';
 button.style.setProperty('--menu-ball-size',ballRadius*2+'px');
 const first=menuBalls.length===0;
 if(first)button.setAttribute('aria-label','Smiley, tap three times to add more');
 else{button.tabIndex=-1;button.setAttribute('aria-hidden','true');button.disabled=true;}
 const texture=document.createElement('canvas');texture.width=texture.height=128;
 texture.getContext('2d').drawImage(ballTexture,0,0,128,128);button.append(texture);menuBallLayer.append(button);
 const ball={button,x,y,vx,vy,dropping};
 menuBalls.push(ball);positionMenuBall(ball);
 if(first)button.addEventListener('click',()=>{
  const now=performance.now();
  if(menuBalls.length!==1)return;
  menuTapCount=now-menuLastTap<1500?menuTapCount+1:1;
  menuLastTap=now;
  if(menuTapCount!==3)return;
  const directions=[[-150,-135],[170,-92],[56,186]];
  directions.forEach(([dx,dy],i)=>{
   const area=menuBallLayer.getBoundingClientRect(),size=button.offsetWidth;
   const spotX=reduced.matches?area.width/2+(i-1)*size*1.05:ball.x+(i-1)*size*.35;
   const spotY=reduced.matches?area.height-size*.6:ball.y+(i===1?-1:1)*size*.23;
   makeMenuBall(spotX,spotY,dx,dy);
  });
 }); 
}
function menuBallFloor(area,x,radius){
 const corner=Math.max(radius,parseFloat(getComputedStyle(menu).borderBottomLeftRadius));
 const curve=Math.max(0,corner-radius);
 const offset=Math.max(0,corner-Math.min(x,area.width-x));
 return Math.max(radius,area.height-corner+Math.sqrt(Math.max(0,curve*curve-offset*offset)));
}
function positionMenuBall(ball){
 const size=ball.button.offsetWidth,area=menuBallLayer.getBoundingClientRect();
 const low=size/2,highX=Math.max(low,area.width-low);
 ball.x=clamp(ball.x,low,highX);ball.y=clamp(ball.y,low,menuBallFloor(area,ball.x,low));
 ball.button.style.transform='translate3d('+(ball.x-low)+'px,'+(ball.y-low)+'px,0)';
}
function animateMenuBalls(now){
 menuBallFrame=0;
 if(!menu.open||document.hidden||reduced.matches)return;
 const dt=Math.min(.04,(now-menuBallTime)/1000);menuBallTime=now;
 const area=menuBallLayer.getBoundingClientRect();
 for(const ball of menuBalls){
  const radius=ball.button.offsetWidth/2;
  if(ball.dropping)ball.vy+=770*dt;
  ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
  if(ball.x<=radius||ball.x>=area.width-radius)ball.vx=(ball.x<=radius?1:-1)*Math.max(65,Math.abs(ball.vx));
  const floor=menuBallFloor(area,clamp(ball.x,radius,area.width-radius),radius);
  if(ball.y>=floor){
   ball.vy=-Math.min(185,Math.max(105,Math.abs(ball.vy)*.48));
   if(ball.dropping)ball.vx=(ball.x>area.width*.5?-1:1)*157;
   ball.dropping=false;
  }else if(ball.y<=radius){ball.vy=Math.abs(ball.vy);}
  positionMenuBall(ball);
 }
 menuBallFrame=requestAnimationFrame(animateMenuBalls);
}
function startMenuBall(){
 cancelAnimationFrame(menuBallFrame);
 menuBalls.length=0;menuBallLayer.replaceChildren();menuTapCount=0;menuLastTap=0;
 const icon=$('closeMenu').getBoundingClientRect(),area=menuBallLayer.getBoundingClientRect();
 if(reduced.matches){makeMenuBall(area.width/2,area.height-ballRadius,0,0);return;}
 makeMenuBall(icon.left+icon.width/2-area.left,icon.top+icon.height/2-area.top,-46,50,true);
 menuBallTime=performance.now();
 menuBallFrame=requestAnimationFrame(animateMenuBalls);
}
window.addEventListener('resize',()=>{if(menu.open){alignMenuToChips();menuBalls.forEach(positionMenuBall);}});
document.addEventListener('visibilitychange',()=>{
 if(menu.open&&!document.hidden&&!reduced.matches&&!menuBallFrame){menuBallTime=performance.now();menuBallFrame=requestAnimationFrame(animateMenuBalls);}
});
reduced.addEventListener('change',()=>{if(menu.open)startMenuBall();});
const menuTrigger=$('hamburger'),closeMenu=$('closeMenu');
let menuMotion=null,menuClips=null;
menuTrigger.addEventListener('click',event=>{
 if(menu.open)return;
 stopRailMotion();
 menuClips=revealCircle(menuTrigger,event);
 menu.toggleAttribute('data-pointer-open',event.detail>0);
 menu.showModal();menuScroll.scrollTop=0;alignMenuToChips();startMenuBall();
 closeMenu.focus({preventScroll:true});
 if(reduced.matches)return;
 menuMotion=menu.animate({clipPath:menuClips},{duration:710,easing:'cubic-bezier(.2,.75,.25,1)'});
 [...menu.querySelectorAll('.menu-summary, .menu-sections summary')].forEach((heading,index)=>{
  heading.animate([{opacity:0,transform:'translateY(-13px)'},{opacity:1,transform:'translateY(0)'}],
   {delay:260+index*54,duration:320,fill:'backwards',easing:'cubic-bezier(.2,.7,.25,1)'});
 });
});
function dismissMenu(){
 if(!menu.open||menu.classList.contains('is-closing'))return;
 if(reduced.matches){menu.close();return;}
 const currentClip=getComputedStyle(menu).clipPath;
 menuMotion?.cancel();
 menu.classList.add('is-closing');
 menuMotion=menu.animate({clipPath:[currentClip==='none'?menuClips[1]:currentClip,menuClips[0]]},
  {duration:290,easing:'cubic-bezier(.5,0,.74,.42)',fill:'forwards'});
 menuMotion.finished.then(()=>menu.close(),()=>{});
}
menu.addEventListener('cancel',event=>{event.preventDefault();dismissMenu();});
menu.addEventListener('click',event=>{
 if(event.target===menu&&event.clientY>menu.getBoundingClientRect().bottom)dismissMenu();
});
const menuDisclosures=[...menuScroll.querySelectorAll(':scope > details')];
function setResumeCard(card,open){
 card.classList.toggle('is-open',open);
 card.querySelector('.resume-card-trigger').setAttribute('aria-expanded',String(open));
 card.querySelector('.resume-card-copy').hidden=!open;
 for(const sibling of card.parentElement.children)sibling.hidden=open&&sibling!==card;
}
function openMenuSection(section){
 for(const card of menu.querySelectorAll('.resume-card.is-open'))setResumeCard(card,false);
 experienceList.hidden=section!==experienceToggle;
 experienceToggle.setAttribute('aria-expanded',String(!experienceList.hidden));
 for(const disclosure of menuDisclosures)disclosure.open=disclosure===section;
 menuScroll.scrollTop=0;
 if(section&&section!==experienceToggle){
  const top=section.getBoundingClientRect().top-menuScroll.getBoundingClientRect().top;
  if(top>menuScroll.clientHeight*.45)menuScroll.scrollTop=top;
 }
}
menuScroll.addEventListener('click',event=>{
 const heading=event.target.closest('summary');
 if(heading&&menuDisclosures.includes(heading.parentElement)){
  event.preventDefault();
  const section=heading.parentElement;
  openMenuSection(section.open?null:section);
  return;
 }
 const trigger=event.target.closest('.resume-card-trigger');
 if(!trigger)return;
 const card=trigger.closest('.resume-card');
 const open=!card.classList.contains('is-open');
 setResumeCard(card,open);
 if(open&&card.getBoundingClientRect().top>menuScroll.getBoundingClientRect().top+20){
  menuScroll.scrollTop+=card.getBoundingClientRect().top-menuScroll.getBoundingClientRect().top;
 }
 if(!reduced.matches&&open){
  card.querySelector('.resume-card-copy').animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],
   {duration:190,easing:'ease-out'});
 }
});
menu.addEventListener('keydown',event=>{if(event.key==='Tab')menu.removeAttribute('data-pointer-open');});
closeMenu.addEventListener('click',dismissMenu);
menu.addEventListener('close',()=>{menuMotion?.cancel();menuMotion=null;menu.classList.remove('is-closing');cancelAnimationFrame(menuBallFrame);menuBallFrame=0;menuBalls.length=0;menuBallLayer.replaceChildren();(expanded?$('closeDetail'):$('hamburger')).focus({preventScroll:true});wakeBalls();});
const ballCanvas=$('balls'),ballContext=ballCanvas.getContext('2d');
const ballInput=$('ballInput');
const balls=[], sparks=[];
let fieldW=0,fieldH=0,ballRadius=0,ballTarget=0,ballRaf=0,ballLast=0,ballPointer=null,ballTexture=null,settleUntil=0,introRain=null;
function makeBallTexture(){
 const texture=document.createElement('canvas');
 texture.width=texture.height=160;
 const context=texture.getContext('2d');
 context.scale(1.25,1.25);
 const disk=(x,y,radius,fill)=>{
  context.beginPath();context.arc(x,y,radius,0,Math.PI*2);context.fillStyle=fill;context.fill();
 };
 const shadow=context.createRadialGradient(66,70,51,66,70,62);
 shadow.addColorStop(0,'#35180069');shadow.addColorStop(.83,'#512a063d');shadow.addColorStop(1,'#512a0600');
 disk(66,70,62,shadow);
 const sphere=context.createRadialGradient(42,28,2,64,64,71);
 sphere.addColorStop(0,'#fff8c1');sphere.addColorStop(.30,'#ffe46d');
 sphere.addColorStop(.58,'#ffcc12');sphere.addColorStop(.80,'#f3ac00');
 sphere.addColorStop(.93,'#c97705');sphere.addColorStop(1,'#854907');
 disk(64,62,59,sphere);
 const rim=context.createRadialGradient(55,49,33,64,62,60);
 rim.addColorStop(0,'#73300000');rim.addColorStop(.84,'#73300000');rim.addColorStop(1,'#62300062');
 disk(64,62,59,rim);
 const shine=context.createRadialGradient(40,25,1,41,26,20);
 shine.addColorStop(0,'#fffcedf0');shine.addColorStop(.42,'#fffad07c');shine.addColorStop(1,'#fff5ba00');
 context.fillStyle=shine;context.beginPath();context.ellipse(41,26,22,12,-.48,0,Math.PI*2);context.fill();
 context.fillStyle='#382315';
 for(const x of [45,81]){context.beginPath();context.ellipse(x,57,5,9,0,0,Math.PI*2);context.fill();}
 context.strokeStyle='#402608';context.lineWidth=4;context.lineCap='round';
 context.beginPath();context.arc(63,66,25,.17,Math.PI-.17);context.stroke();
 return texture;
}
function measureBalls(){
 const {width,height}=ballCanvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2);
 if(width===fieldW&&height===fieldH&&ballCanvas.width===Math.round(width*dpr))return;
 const fresh=!fieldW;
 const r=parseFloat(getComputedStyle(ballCanvas).getPropertyValue('--ball-diameter'))/2;
 for(const b of balls){
  b.x=b.x/(fieldW||width)*width;b.y=height-(fieldH-b.y)/(fieldH||height)*height;
 }
 fieldW=width;fieldH=height;ballRadius=r;
 ballCanvas.width=Math.round(width*dpr);ballCanvas.height=Math.round(height*dpr);
 ballContext.setTransform(dpr,0,0,dpr,0,0);
 const columns=Math.max(3,Math.floor(fieldW/(ballRadius*1.93)));
 const rows=clamp(Math.round(fieldH*.34/(ballRadius*1.72)),3,9);
 if(fresh||!introRain||reduced.matches)ballTarget=columns*rows;
 ballTexture??=makeBallTexture();
 if(!fresh&&introRain&&!reduced.matches){drawBalls();return;}
 staticBalls();
 if(fresh&&!reduced.matches){
  const fallCount=Math.max(2,Math.floor(columns*.38));
  const base=balls.length;
  const extra=Math.max(1,Math.round((base+fallCount)*.10));
  ballTarget=base+fallCount+extra;
  balls.length=0;
  for(let index=0;index<4;index++){
   const x=fieldW*(.33+index*.114),y=-ballRadius*(.30+index*.79);
   balls.push({x,y,vx:(index-1.5)*12,vy:94+index*13,angle:Math.sin(index*5)*.32});
  }
  introRain={left:Math.max(0,ballTarget-4),index:0,carry:0,lead:.18};
 }else{
  const extra=Math.max(1,Math.round(balls.length*.10));
  for(let index=0;index<extra;index++){
   const r=ballRadius,x=(index+.55)*fieldW/extra;
   balls.push({x,y:Math.max(r,Math.min(...balls.filter(ball=>Math.abs(ball.x-x)<r*1.3).map(ball=>ball.y),fieldH-r)-r*1.8),vx:0,vy:0,angle:Math.sin(index)*.32});
  }
  ballTarget=balls.length;
 }
 drawBalls();
}
function staticBalls(){
 balls.length=0;
 const r=ballRadius, step=r*1.93, cols=Math.max(3,Math.floor(fieldW/step));
 const offset=(fieldW-(cols-1)*step)/2;
 const rows=Math.round(ballTarget/cols);
 for(let row=0;row<rows;row++)for(let col=0;col<cols-row%2;col++){
  if(row===rows-1&&Math.sin(col*14.71+1.6)>.30)continue;
  const y=fieldH-r-row*r*1.68;
  balls.push({x:offset+(col+row%2*.5)*step,y:y+Math.sin(col*6+row*8)*r*.055,vx:0,vy:0,angle:Math.sin(col*5+row*3)*.54});
 }
}
function drawBalls(){
 if(!fieldW||!ballTexture)return;
 ballContext.clearRect(0,0,fieldW,fieldH);
 for(const b of balls){
  if(b.y<-ballRadius||b.y>fieldH+ballRadius)continue;
  ballContext.save();ballContext.translate(b.x,b.y);ballContext.rotate(b.angle);
  const tapAge=performance.now()-(b.tapAt||-2000);
  const squeeze=tapAge<155?.09*Math.sin(Math.PI*tapAge/155):0;
  const scale=1+(b.entryScale||0);
  ballContext.scale(scale*(1+squeeze*.45),scale*(1-squeeze));
  ballContext.drawImage(ballTexture,-ballRadius,-ballRadius,ballRadius*2,ballRadius*2);
  ballContext.restore();
 }
 for(const p of sparks){
   ballContext.globalAlpha=clamp(p.life*2,0,1);
   ballContext.fillStyle=p.color;
   ballContext.beginPath();ballContext.arc(p.x,p.y,p.size,0,Math.PI*2);ballContext.fill();
 }
 ballContext.globalAlpha=1;
}
function spawnBall(preferredX){
 const r=ballRadius+1;
 const index=balls.length;
 const x=preferredX==null?r+((index*.6180339)%1)*(fieldW-2*r):clamp(preferredX,r,fieldW-r);
 balls.push({x,y:-r-(index%5)*34,vx:(Math.random()-.5)*110,vy:65+Math.random()*105,angle:(Math.random()-.5)*.6});
}
function stepBalls(dt){
 const r=ballRadius*.965,gap=r*2;
 for(const b of balls){
   if(ballPointer?.ball===b)continue;
   if(b.entryScale)b.entryScale=Math.max(0,b.entryScale-dt*2.4);
   b.vy+=(1120+sensorY)*dt;b.vx+=sensorX*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=Math.exp(-.34*dt);b.angle=clamp(b.angle+b.vx*dt*.023,-.8,.8);
 }
 for(let pass=0;pass<3;pass++){
   const grid=new Map();
   for(const b of balls){
    const ix=Math.floor(b.x/gap),iy=Math.floor(b.y/gap);
    for(let x=ix-1;x<=ix+1;x++)for(let y=iy-1;y<=iy+1;y++)for(const a of grid.get(x+':'+y)||[]){
      const dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;
      if(d2>=gap*gap)continue;
      const d=Math.sqrt(d2)||.001,nx=d2?dx/d:1,ny=dy/d;
      const aw=ballPointer?.ball===a?0:ballPointer?.ball===b?1:.5,bw=1-aw;
      const push=(gap-d)*.88;
      a.x-=nx*push*aw;a.y-=ny*push*aw;b.x+=nx*push*bw;b.y+=ny*push*bw;
      const vad=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
      if(vad<0){const impulse=vad*(vad<-45?1.231:1);a.vx+=nx*impulse*aw;a.vy+=ny*impulse*aw;b.vx-=nx*impulse*bw;b.vy-=ny*impulse*bw;}
    }
    const key=ix+':'+iy;if(!grid.has(key))grid.set(key,[]);grid.get(key).push(b);
   }
   for(const b of balls){
    if(b===ballPointer?.ball)continue;
    if(b.x<r){b.x=r;b.vx=Math.abs(b.vx)*.5;}
    if(b.x>fieldW-r){b.x=fieldW-r;b.vx=-Math.abs(b.vx)*.5;}
    if(b.fromEntry&&b.y<r){b.y=r;b.vy=Math.abs(b.vy)*.5;}
    if(b.y>fieldH-r){b.y=fieldH-r;b.vy=b.vy>45?-b.vy*.3675:0;b.vx*=.78;}
   }
 }
}
function animateBalls(now){
 ballRaf=0;
 if(document.hidden||reduced.matches)return;
 const dt=clamp((now-(ballLast||now))/1000,0,.034);ballLast=now;
 stepSparks(dt);
 if(introRain){
  introRain.lead-=dt;
  if(introRain.lead<=0)introRain.carry+=dt*Math.max(18,(ballTarget-4)/1.51);
  while(introRain.carry>=1&&introRain.left>0){
   introRain.carry-=1;introRain.left--;
   const index=introRain.index++;
   const q=(index*.6180339+.24)%1,centered=q*2-1;
   const spread=index%6===0?q:.5+.5*Math.sign(centered)*Math.abs(centered)**2.15;
   spawnBall(ballRadius+spread*(fieldW-2*ballRadius));
   const falling=balls[balls.length-1];falling.y=-ballRadius-(index%3)*14;
   falling.vx=(Math.random()-.5)*34;falling.vy=150+(index%5)*20;
  }
  if(!introRain.left){introRain=null;settleUntil=Math.max(settleUntil,now+2350);}
 }
 stepBalls(dt*.5);stepBalls(dt*.5);drawBalls();
 showEntryWhenRainSettles?.(now);
 if(ballPointer||introRain||sparks.length||now<settleUntil)ballRaf=requestAnimationFrame(animateBalls);
}
function wakeBalls(){
 if(!fieldW||reduced.matches||document.hidden)return;
 settleUntil=performance.now()+3700;
 if(!ballRaf){ballLast=0;ballRaf=requestAnimationFrame(animateBalls);}
}
function stepSparks(dt){
 for(let i=sparks.length-1;i>=0;i--){
   const p=sparks[i];p.life-=dt;
   if(p.life<=0){sparks.splice(i,1);continue;}
   p.vy+=440*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
 }
}
function burstBall(ball,sparkCount=24,pushNeighbors=true){
 const index=balls.indexOf(ball);if(index<0)return false;
 balls.splice(index,1);
 const {x,y}=ball,r=ballRadius;
 const colors=['#fff2a4','#ffda37','#f1a600','#ac6d07'];
 for(let i=0;i<sparkCount;i++){
   const a=(i/sparkCount+Math.random()*.03)*Math.PI*2;
   const force=110+Math.random()*260;
   sparks.push({x:x+Math.cos(a)*r*.4,y:y+Math.sin(a)*r*.4,vx:Math.cos(a)*force,vy:Math.sin(a)*force-48,
    life:.32+Math.random()*.34,size:1.2+Math.random()*r*.11,color:colors[i%colors.length]});
 }
 if(pushNeighbors)for(const other of balls){
   const dx=other.x-x,dy=other.y-y,d=Math.hypot(dx,dy);
   if(d<1||d>r*7)continue;
   const impulse=460*(1-d/(r*7))**1.35;
   other.vx+=impulse*dx/d;other.vy+=impulse*dy/d-impulse*.52;
 }
 return true;
}
function popBall(ball){
 if(!burstBall(ball))return;
 const {x}=ball,r=ballRadius;
 const refill=2+Math.floor(Math.random()*2);
 if(balls.length+refill>ballTarget+12){
   // Let the bottom row absorb excess balls after repeated bursts.
   const excess=balls.length+refill-ballTarget-12;
   for(const lowest of balls.slice().sort((a,b)=>b.y-a.y).slice(0,excess))balls.splice(balls.indexOf(lowest),1);
 }
 for(let i=0;i<refill;i++)spawnBall(x+(i-(refill-1)/2)*r*2.8);
 wakeBalls();
}
ballInput.addEventListener('pointerdown',e=>{
 if(reduced.matches||ballPointer||(e.pointerType==='mouse'&&e.button!==0))return;
 const bounds=ballCanvas.getBoundingClientRect(),x=e.clientX-bounds.left,y=e.clientY-bounds.top;
 const hit=balls.reduce((nearest,b)=>Math.hypot(x-b.x,y-b.y)<(nearest?Math.hypot(x-nearest.x,y-nearest.y):ballRadius*1.35)?b:nearest,null);
 if(e.pointerType==='touch'){lastSweep={x,y,id:e.pointerId,time:e.timeStamp};ballInput.setPointerCapture(e.pointerId);}
 if(!hit)return;
 ballInput.setPointerCapture(e.pointerId);ballPointer={id:e.pointerId,ball:hit,x,y,startX:x,startY:y,started:e.timeStamp,clientX:e.clientX,clientY:e.clientY,travel:0,time:e.timeStamp};hit.vx=hit.vy=0;ballInput.style.cursor='grabbing';wakeBalls();
});
ballInput.addEventListener('pointermove',e=>{
 const grip=ballPointer;
 if(!grip||grip.id!==e.pointerId){sweepSmileys(e);return;}
 if(e.pointerType==='touch'){
  if(Math.hypot(e.clientX-grip.clientX,e.clientY-grip.clientY)<6)return;
  ballPointer=null;sweepSmileys(e);return;
 }
 const bounds=ballCanvas.getBoundingClientRect(),x=clamp(e.clientX-bounds.left,ballRadius,fieldW-ballRadius),y=clamp(e.clientY-bounds.top,ballRadius,fieldH-ballRadius);
 const dt=Math.max(10,e.timeStamp-grip.time)/1000;
 grip.ball.x=x;grip.ball.y=y;grip.ball.vx=clamp((x-grip.x)/dt,-1400,1400);grip.ball.vy=clamp((y-grip.y)/dt,-1100,1000);
 grip.travel=Math.max(grip.travel,Math.hypot(x-grip.startX,y-grip.startY));
 grip.x=x;grip.y=y;grip.time=e.timeStamp;
});
for(const name of ['pointerup','pointercancel','lostpointercapture'])ballInput.addEventListener(name,e=>{
 if(e.pointerId!==ballPointer?.id)return;
 const grip=ballPointer,ball=grip.ball;
 if(e.timeStamp-grip.time>95)ball.vx=ball.vy=0;
 ballPointer=null;ballInput.style.cursor='pointer';
 if(name==='pointerup'&&grip.travel<8&&e.timeStamp-grip.started<350){
   ball.taps=performance.now()-(ball.tapAt||-2000)<850?(ball.taps||0)+1:1;
   ball.tapAt=performance.now();
   if(ball.taps>=4)popBall(ball);
 }
 wakeBalls();
});
let lastSweep=null, lastSweepImpulse=0;
function sweepSmileys(event){
 const bounds=ballCanvas.getBoundingClientRect();
 const x=event.clientX-bounds.left,y=event.clientY-bounds.top;
 const directHit=balls.some(ball=>Math.hypot(ball.x-x,ball.y-y)<=ballRadius);
 if(event.pointerType==='mouse'&&!ballPointer)ballInput.style.cursor=directHit?'pointer':'default';
 if(reduced.matches||ballPointer||menu.open)return;
 const prior=lastSweep?.id===event.pointerId?lastSweep:null;
 lastSweep={x,y,id:event.pointerId,time:event.timeStamp};
 if(!prior||event.timeStamp-lastSweepImpulse<15)return;
 const dx=x-prior.x,dy=y-prior.y,travel=Math.hypot(dx,dy);
 if(travel<1)return;
 lastSweepImpulse=event.timeStamp;
 let moved=false;
 const touch=event.pointerType==='touch';
 const reach=ballRadius*(touch?3.3:2.55);
 const speed=travel/Math.max(8,event.timeStamp-prior.time);
 const flick=touch?clamp(speed*340,150,820):clamp(58+travel*2.8,65,215);
 for(const ball of balls){
  if(ball.y<0)continue;
  const progress=clamp(((ball.x-prior.x)*dx+(ball.y-prior.y)*dy)/(travel*travel),0,1);
  const ox=ball.x-prior.x-dx*progress,oy=ball.y-prior.y-dy*progress;
  const distance=Math.hypot(ox,oy);
  if(distance>reach)continue;
  const strength=(1-distance/reach)*flick;
  const directionX=distance>.5?ox/distance:0;
  const directionY=distance>.5?oy/distance:0;
  ball.vx=clamp(ball.vx+strength*(directionX*.68+dx/travel*(touch?.66:.26)),-1120,1120);
  ball.vy=clamp(ball.vy+strength*(directionY*.54+dy/travel*(touch?.48:.18)-(touch?.77:.44)),-1040,560);
  moved=true;
 }
 if(moved)wakeBalls();
}
ballInput.addEventListener('pointerleave',()=>{lastSweep=null;ballInput.style.cursor='default';});
function popcornSmileys(){
 if(reduced.matches||document.hidden||menu.open||introRain||ballPointer)return;
 const settled=balls.filter(ball=>ball.y>fieldH*.53&&ball.y<fieldH-ballRadius*1.4);
 if(!settled.length)return;
 const seed=settled[Math.floor(Math.random()*settled.length)];
 const count=Math.random()<.72?1+Math.floor(Math.random()*3):(Math.random()<.5?6:8);
 const burst=settled.filter(ball=>Math.hypot(ball.x-seed.x,ball.y-seed.y)<ballRadius*7)
  .sort((a,b)=>Math.hypot(a.x-seed.x,a.y-seed.y)-Math.hypot(b.x-seed.x,b.y-seed.y))
  .slice(0,count);
 const refill=burst.length+(burst.length===1&&Math.random()<.5?1:2);
 for(const ball of burst)burstBall(ball,burst.length>3?9:18);
 const overflow=Math.max(0,balls.length+refill-ballTarget-Math.max(4,Math.min(12,Math.round(ballTarget*.08))));
 const lowest=balls.slice().sort((a,b)=>b.y-a.y).slice(0,overflow);
 for(const ball of lowest)burstBall(ball,7,false);
 for(let i=0;i<refill;i++)spawnBall(seed.x+(i-(refill-1)/2)*ballRadius*2);
 wakeBalls();
}
function schedulePopcorn(){
 setTimeout(()=>{
  popcornSmileys();
  schedulePopcorn();
 },4800+Math.random()*4300);
}
let gravitySample=null,lastSensorSample=null,sensorX=0,sensorY=0,lastSensorWake=0,lastShake=0;
function onDeviceMotion(event){
 if(reduced.matches||document.hidden)return;
 const raw=event.accelerationIncludingGravity,linear=event.acceleration;
 const hasGravity=Number.isFinite(raw?.x)&&Number.isFinite(raw?.y);
 const hasLinear=Number.isFinite(linear?.x)&&Number.isFinite(linear?.y);
 if(!hasGravity&&!hasLinear)return;
 const rotation = (screen.orientation?.angle ?? window.orientation ?? 0)*Math.PI/180;
 const c=Math.cos(rotation),s=Math.sin(rotation),now=performance.now();
 let shakeX=hasLinear?linear.x:0,shakeY=hasLinear?linear.y:0,tiltChange=0;
 if(hasGravity){
  const x=raw.x,y=raw.y;
  if(gravitySample){
   tiltChange=Math.hypot(x-gravitySample.x,y-gravitySample.y);
   if(!hasLinear){shakeX=x-gravitySample.x;shakeY=y-gravitySample.y;}
   gravitySample.x+=(x-gravitySample.x)*.14;
   gravitySample.y+=(y-gravitySample.y)*.14;
  }else gravitySample={x,y};
  sensorX=clamp((gravitySample.x*c-gravitySample.y*s)*44,-430,430);
  sensorY=clamp(-(gravitySample.x*s+gravitySample.y*c)*19,-200,200);
  if(lastSensorSample===null&&Math.abs(sensorX)>12)wakeBalls();
 }
 lastSensorSample=now;
 const strength=Math.hypot(shakeX,shakeY,hasLinear&&Number.isFinite(linear.z)?linear.z:0);
 if(strength>2.8&&now-lastShake>145){
  lastShake=now;
  const sideways=clamp((shakeX*c-shakeY*s)*24,-370,370);
  const lift=clamp(strength*21,80,405);
  for(const ball of balls){
   if(ball===ballPointer?.ball||ball.y<0)continue;
   ball.vx=clamp(ball.vx+sideways+(Math.random()-.5)*lift*.72,-640,640);
   ball.vy=clamp(ball.vy-lift*(.37+Math.random()*.65),-690,460);
  }
  wakeBalls();
 }else if(tiltChange>.23&&now-lastSensorWake>190){
  lastSensorWake=now;wakeBalls();
 }
}
if('DeviceMotionEvent' in window&&typeof window.DeviceMotionEvent.requestPermission!=='function'){
 window.addEventListener('devicemotion',onDeviceMotion,{passive:true});
}
const collaborator=$('ishCollaborator'),stage=document.querySelector('.stage');
const demoModes=['throw','logo','burst','areas'];
const demoDuration=6000,demoRest=4000;
let collaboratorTimer=0,collaboratorFrame=0,collaboratorFlight=null,lastActivity=performance.now(),nextDemo=0;
function scheduleCollaborator(delay=demoRest){
 clearTimeout(collaboratorTimer);
 if(reduced.matches||document.hidden)return;
 collaboratorTimer=setTimeout(()=>{
  if(menu.open||expanded||drag?.active||railMotion||touching||ballPointer||performance.now()-lastActivity<2300||stage.classList.contains('is-arriving')){
   scheduleCollaborator(1600);return;
  }
  const mode=demoModes[nextDemo++%demoModes.length];
  const fromLeft=nextDemo%2===1,x=fromLeft?-42:fieldW+26;
  const options=balls.filter(ball=>ball.y>fieldH*.55&&ball.y<fieldH-ballRadius*1.8&&ball.x>ballRadius*2&&ball.x<fieldW-ballRadius*2&&Math.abs(ball.vy)<120);
  options.sort((a,b)=>a.y-b.y);
  const ball=options[Math.floor(Math.random()*Math.min(9,options.length))];
  const point=target=>{
   const r=target?.getBoundingClientRect(),base=stage.getBoundingClientRect();
   return {x:r?clamp(r.left+r.width*.48-base.left,14,fieldW-20):fieldW*.42,y:r?r.top+r.height*.55-base.top:fieldH*.39};
  };
  const ballMode=(mode==='throw'||mode==='burst')&&ball;
  const targets=ballMode?[]:mode==='logo'?[$('home'),preview||rail]:[preview||rail,$('hamburger'),$('home')];
  collaboratorFlight={started:performance.now(),mode:ballMode?mode:'guide',ball:ballMode?ball:null,
   targets,points:targets.map(point),hits:new Set(),sign:ball?.x<fieldW/2?1:-1,picked:false,thrown:false,
   entryX:x,entryY:ballMode?Math.max(fieldH*.51,ball.y-ballRadius*2.5):fieldH*.17,lastX:x,lastY:0};
  collaborator.classList.add('is-visible');
  collaboratorFrame=requestAnimationFrame(moveCollaborator);
 },delay);
}
function stopCollaborator(reschedule=true){
 cancelAnimationFrame(collaboratorFrame);collaboratorFrame=0;
 if(ballPointer?.id===-1){ballPointer=null;wakeBalls();}
 collaboratorFlight=null;collaborator.classList.remove('is-visible','is-holding');
 if(reschedule)scheduleCollaborator();
}
function demoPulse(target){
 if(!collaborator.classList.contains('is-visible'))return;
 collaborator.querySelector('.ish-click-pulse').animate([
  {opacity:.95,transform:'scale(.4)'},{opacity:0,transform:'scale(2.2)'}
 ],{duration:440,easing:'ease-out'});
 if(target)target.animate([
  {outline:'0px solid #ffda2d',outlineOffset:'1px'},
  {outline:'1px solid #ffda2d',outlineOffset:'4px',offset:.45},
  {outline:'1px solid #ffda2d00',outlineOffset:'8px'}
 ],{duration:720,easing:'ease-out'});
}
function moveCollaborator(now){
 const flight=collaboratorFlight;
 if(!flight||menu.open||expanded||document.hidden||railMotion||drag?.active){stopCollaborator();return;}
 const {ball,sign}=flight,age=now-flight.started;
 const curve=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
 const mix=(a,b,p)=>a+(b-a)*p;
 let x=flight.lastX,y=flight.lastY;
 if(flight.mode==='guide'){
  const beats=flight.points.length===2?[1350,3350]:[1150,2650,4100];
  const points=[{x:flight.entryX,y:flight.entryY},...flight.points];
  let i=beats.findIndex(at=>age<=at+580);
  if(i<0)i=beats.length-1;
  const from=points[i],to=points[i+1],start=i?beats[i-1]+580:0;
  const progress=curve((age-start)/(beats[i]-start));
  x=mix(from.x,to.x,progress);y=mix(from.y,to.y,progress);
  if(age>=beats[i]&&!flight.hits.has(i)){
   flight.hits.add(i);demoPulse(flight.targets[i]);
  }
 }else if(age<1250&&balls.includes(ball)){
  const p=curve(age/1250);
  x=mix(flight.entryX,ball.x,p);y=mix(flight.entryY,ball.y,p);
 }else if(flight.mode==='throw'&&balls.includes(ball)){
  if(age<3410){
   if(!flight.picked){
    if(ballPointer){stopCollaborator();return;}
    flight.picked=true;flight.pickX=ball.x;flight.pickY=ball.y;
    ball.vx=ball.vy=0;ballPointer={id:-1,ball};
    collaborator.classList.add('is-holding');demoPulse();wakeBalls();
   }
   const p=curve((age-1250)/2160);
   x=clamp(flight.pickX+sign*Math.min(145,fieldW*.24)*p,ballRadius,fieldW-ballRadius);
   y=flight.pickY-ballRadius*(1.7*p+2.6*Math.sin(Math.PI*p*.78));
   ball.x=x;ball.y=y;
  }else{
   if(!flight.thrown){
    flight.thrown=true;flight.throwX=ball.x;flight.throwY=ball.y;
    ballPointer=null;ball.vx=sign*(320+Math.random()*120);ball.vy=-540-Math.random()*130;
    collaborator.classList.remove('is-holding');demoPulse();wakeBalls();
   }
   const p=curve((age-3410)/1250);
   x=mix(flight.throwX,clamp(flight.throwX+sign*69,20,fieldW-38),p);
   y=mix(flight.throwY,flight.throwY-ballRadius*2,p);
  }
 }else if(flight.mode==='burst'&&balls.includes(ball)){
  x=ball.x;y=ball.y;
  [1590,2040,2490,2940].forEach((at,i)=>{
   if(age<at||flight.hits.has(i))return;
   flight.hits.add(i);ball.tapAt=now;demoPulse();wakeBalls();
   if(i===3)popBall(ball);
  });
 }
 if(age>=4900){
  flight.exitX??=x;flight.exitY??=y;
  const p=curve((age-4900)/(demoDuration-4900));
  x=mix(flight.exitX,flight.entryX<0?fieldW+45:-36,p);
  y=mix(flight.exitY,flight.exitY-Math.min(135,fieldH*.17),p);
 }
 if(age>=demoDuration){stopCollaborator();return;}
 flight.lastX=x;flight.lastY=y;
 collaborator.style.transform='translate3d('+x+'px,'+y+'px,0)';
 collaboratorFrame=requestAnimationFrame(moveCollaborator);
}
for(const type of ['pointerdown','wheel','keydown'])document.addEventListener(type,()=>{
 lastActivity=performance.now();
 if(collaboratorFlight)stopCollaborator();
},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(collaboratorTimer);stopCollaborator(false);}else scheduleCollaborator();});
reduced.addEventListener('change',()=>{if(reduced.matches){clearTimeout(collaboratorTimer);stopCollaborator(false);}else scheduleCollaborator();});
scheduleCollaborator(4100);

let showEntryWhenRainSettles=null;

function startChapterIntro(){
 if(location.pathname!==siteRoot&&location.pathname!==siteRoot+'index.html'&&location.protocol!=='file:')return;

 const stage=rail.closest('.stage');
 const mast=stage.querySelector('.mast');
 const intro=$('entryIntro'),smiley=$('entrySmiley'),art=smiley.querySelector('canvas');
 art.width=ballTexture.width;
 art.height=ballTexture.height;
 art.getContext('2d').drawImage(ballTexture,0,0);
 stage.dataset.intro='waiting';
 mast.inert=rail.inert=true;
 let rainFinishedAt=null;
 const showEntry=()=>{
  intro.hidden=false;
  showEntryWhenRainSettles=null;
 };
 if(reduced.matches)showEntry();
 else{
  reduced.addEventListener('change',event=>{
   if(event.matches&&showEntryWhenRainSettles)showEntry();
  });
  showEntryWhenRainSettles=now=>{
   if(!introRain)rainFinishedAt??=now;
   const arrived=balls.filter(ball=>ball.y>=fieldH*.56).length;
   if(arrived>=Math.ceil(ballTarget*.86)||rainFinishedAt!==null&&now-rainFinishedAt>=750)showEntry();
  };
 }
 let grab=null;

 function reveal(vx,vy,moveFocus){
  if(stage.dataset.intro!=='waiting')return;
  const destination=copies[2].children[defaultChapter].firstElementChild;
  const finish=()=>{
   intro.hidden=true;
   delete stage.dataset.intro;
   mast.inert=rail.inert=false;
   if(moveFocus)destination.focus({preventScroll:true});
  };

  stopRailMotion();
  rail.scrollLeft=anchorOffset(destination);
  requestSnap(destination);
  stage.classList.remove('is-arriving');
  stage.dataset.intro='leaving';

  if(reduced.matches){finish();return;}
  const face=art.getBoundingClientRect(),field=ballCanvas.getBoundingClientRect();
  const tilt=new DOMMatrixReadOnly(getComputedStyle(art).transform);
  balls.push({
   x:clamp(face.left+face.width/2-field.left,ballRadius,fieldW-ballRadius),
   y:clamp(face.top+face.height/2-field.top,ballRadius,fieldH-ballRadius),
   vx,vy,angle:Math.atan2(tilt.b,tilt.a),fromEntry:true,
   entryScale:Math.max(0,art.offsetWidth/(ballRadius*2)-1)
  });
  smiley.hidden=true;
  drawBalls();
  wakeBalls();
  setTimeout(finish,1080);
 }

 function resetGrab(){
  grab=null;
  smiley.removeAttribute('data-grabbed');
  smiley.style.removeProperty('--entry-x');
  smiley.style.removeProperty('--entry-y');
 }

 smiley.addEventListener('pointerdown',event=>{
  if(grab||event.button!==0)return;
  grab={id:event.pointerId,x:event.clientX,y:event.clientY,samples:[event]};
  smiley.setPointerCapture(event.pointerId);
  if(!reduced.matches)smiley.setAttribute('data-grabbed','');
 });
 smiley.addEventListener('pointermove',event=>{
  if(grab?.id!==event.pointerId)return;
  grab.samples=grab.samples.filter(sample=>event.timeStamp-sample.timeStamp<=110);
  grab.samples.push(event);
  if(reduced.matches)return;
  const dx=event.clientX-grab.x,dy=event.clientY-grab.y;
  smiley.style.setProperty('--entry-x',dx*.8+'px');
  smiley.style.setProperty('--entry-y',dy*.8+'px');
 });
 smiley.addEventListener('pointerup',event=>{
  if(grab?.id!==event.pointerId)return;
  const dx=event.clientX-grab.x,dy=event.clientY-grab.y;
  const sample=grab.samples.find(point=>event.timeStamp-point.timeStamp<=110&&event.timeStamp>point.timeStamp);
  const elapsed=sample?Math.max(16,event.timeStamp-sample.timeStamp):0;
  const flicked=Math.hypot(dx,dy)>=8;
  const vx=elapsed?(event.clientX-sample.clientX)*1000/elapsed:0;
  const vy=elapsed?(event.clientY-sample.clientY)*1000/elapsed:0;
  const scale=Math.min(1,1600/(Math.hypot(vx,vy)||1));
  const moving=Math.hypot(vx,vy)>=60;
  reveal(flicked?(moving?vx*scale:dx*3):135,flicked?(moving?vy*scale:dy*3):-80,false);
  resetGrab();
 });
 smiley.addEventListener('lostpointercapture',resetGrab);
 smiley.addEventListener('click',event=>reveal(135,-80,event.detail===0));
}

const preRenderedWork=$('work-static');
if(preRenderedWork){
 document.documentElement.classList.remove('work-prerender');
 preRenderedWork.hidden=true;
 if(routeForLocation())restoreWorkRoute();
}else layoutRail();
measureBalls();
startChapterIntro();
wakeBalls();
schedulePopcorn();
const revealLanding=()=>document.querySelector('.stage').classList.remove('is-arriving');
if(reduced.matches)revealLanding();else setTimeout(revealLanding,1350);
new ResizeObserver(()=>{measureBalls();wakeBalls();}).observe(ballCanvas);
document.addEventListener('visibilitychange',wakeBalls);
reduced.addEventListener('change',()=>{introRain=null;staticBalls();drawBalls();wakeBalls();});
