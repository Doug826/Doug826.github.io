(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
const site=document.body.hasAttribute('data-site')
const editing=!site||location.hash==='#edit-portrait'
const original=editing&&$('.pick')?document.documentElement.outerHTML:null
root.classList.add('enabled')
try{root.classList.toggle('light',localStorage.getItem('dc-mode')==='light')}catch{}
const phone=$('.mobile'),head=$('header'),dlg=$('dialog'),query=dlg.querySelector('input');
function menu(show){head.classList.toggle('open',show);phone.setAttribute('aria-expanded',show)}
phone.onclick=()=>menu(!head.classList.contains('open'));
document.addEventListener('click',e=>{if(!phone.contains(e.target))menu(false)})
$('.theme').onclick=()=>{root.classList.toggle('light');try{localStorage.setItem('dc-mode',root.classList.contains('light')?'light':'dark')}catch{};paint()}
$('.jump').onclick=()=>{dlg.showModal();query.value='';query.oninput();query.focus()}
$('.close').onclick=()=>dlg.close();
query.oninput=()=>all('dialog a').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(query.value.toLowerCase()))
dlg.onclick=e=>{if(e.target.closest('a')||e.target===dlg)dlg.close()}
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dlg.open)dlg.close();else $('.jump').click()}
 if(e.key==='Escape')menu(false)
 if(e.key==='Enter'&&e.target===query)$('dialog a:not([hidden])')?.click()
})
const motion=$('.motion');let paused=reduce.matches
function motionUI(){root.classList.toggle('paused',paused);motion.textContent=paused?'▷':'Ⅱ';motion.setAttribute('aria-label',paused?'Resume motion':'Pause motion');scrollUI()}
motion.onclick=()=>{paused=!paused;motionUI()}
reduce.onchange=()=>{paused=reduce.matches;motionUI()}
const names=['Physics Graduate','Controls Engineer','Robotics Builder'],role=$('#role');let n=0
setInterval(()=>{if(paused||scrollY>innerHeight||document.hidden)return;n=(n+1)%names.length;role.textContent=names[n];role.animate([{opacity:0,filter:'blur(6px)',transform:'translateY(6px)'},{opacity:1,filter:'none',transform:'none'}],{duration:470,easing:'ease-out'})},4100)
const topSection=$('#home'),letters=$('#letters'),lc=letters.getContext('2d')
let chars=[],pointer=[-500,-500],size=15
function setup(){
 const w=letters.clientWidth,h=letters.clientHeight,d=Math.min(devicePixelRatio,2)
 letters.width=w*d;letters.height=h*d;lc.scale(d,d);chars=[]
 for(let y=5;y<h+size;y+=size)for(let x=4;x<w;x+=size)chars.push([x,y,Math.random(),Math.random()])
 paint()
}
const glyphs='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ:;*=+.'
function paint(vary=false){
 if(document.hidden||scrollY>topSection.offsetHeight)return;
 lc.clearRect(0,0,letters.width,letters.height);lc.font='11px monospace'
 const light=root.classList.contains('light')
 lc.fillStyle=light?'#0b1325':'#a9cdbe'
 for(let c of chars){
 let [x,y,k,a]=c
 let dist=Math.max(0,1-Math.hypot(pointer[0]-x,pointer[1]-y)/140)
 if(vary&&Math.random()<.004+dist*.12)c[2]=Math.random()
 lc.globalAlpha=(.02+.132*a**3+dist*.61)*(light?.82:1)
 lc.fillText(glyphs[Math.floor(k*glyphs.length)],x,y)
 }
}
topSection.onpointermove=e=>{let r=letters.getBoundingClientRect();pointer=[e.clientX-r.left,e.clientY-r.top]}
topSection.onpointerleave=()=>pointer=[-500,-500]
new ResizeObserver(setup).observe(letters)
setInterval(()=>{if(!paused)paint(true)},145)
const box=$('.portrait'),photo=$('.photo'),canvas=$('#ascii'),ctx=canvas.getContext('2d'),guide=$('.guide'),pick=$('.pick input')
let x=.5,y=.48,locked=false,armed=false
function raster(){
 if(!photo.naturalWidth||!box.clientWidth)return
 const w=box.clientWidth,h=box.clientHeight,cols=Math.round(w/3.1),rows=Math.round(h/4.9),cw=w/cols,ch=h/rows
 const ratio=getComputedStyle(photo).objectFit==='contain'?Math.min(w/photo.naturalWidth,h/photo.naturalHeight):Math.max(w/photo.naturalWidth,h/photo.naturalHeight)
 // shrink in halves first so the small sample keeps fine detail instead of aliasing
 let src=photo,sw0=photo.naturalWidth,sh0=photo.naturalHeight
 while(sw0*ratio/cw/2>cols*1.1&&sw0>64){const half=document.createElement('canvas');half.width=Math.round(sw0/2);half.height=Math.round(sh0/2);half.getContext('2d').drawImage(src,0,0,half.width,half.height);src=half;sw0=half.width;sh0=half.height}
 const sample=document.createElement('canvas');sample.width=cols;sample.height=rows
 const sc=sample.getContext('2d');sc.imageSmoothingQuality='high'
 const sw=ratio*photo.naturalWidth/cw,sh=ratio*photo.naturalHeight/ch
 sc.drawImage(src,(cols-sw)/2,(rows-sh)/2,sw,sh)
 const pixels=sc.getImageData(0,0,cols,rows).data
 canvas.width=w*3;canvas.height=h*3;ctx.scale(3,3);ctx.fillStyle='#070d1a';ctx.fillRect(0,0,w,h);ctx.font='bold '+(cw*1.75)+'px monospace';ctx.textAlign='center';ctx.textBaseline='middle'
 const ramp=" .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$"
 for(let i=0;i<cols*rows;i++){
 const r=pixels[4*i],g=pixels[4*i+1],b=pixels[4*i+2],v=(r*.299+g*.587+b*.114)/255
 const lum=Math.min(1,Math.pow(Math.max(0,(v-.08)/.8),1.1))
 // the photo's own colour, lifted so dark tones still read on the black ground
 const k=(.45+.75*lum)/Math.max(v,.06),sat=1.35,col=[r,g,b].map(c=>{const grey=v*255;return Math.round(Math.min(255,(grey+(c-grey)*sat)*k))})
 ctx.fillStyle='rgb('+col.join(',')+')'
 ctx.fillText(ramp[Math.min(ramp.length-1,Math.floor(lum*ramp.length))],(i%cols+.5)*cw,(Math.floor(i/cols)+.53)*ch)
 }
 box.style.setProperty('--d',w*.53+'px')
}
new ResizeObserver(raster).observe(box);photo.onload=raster;raster()
function show(on){
 armed=on;box.classList.toggle('inspect',on)
 box.style.setProperty('--x',x*100+'%');box.style.setProperty('--y',y*100+'%')
 box.style.transform=on&&!paused?'rotateY('+(x-.5)*8+'deg) rotateX('+(y-.5)*-8+'deg)':''
 box.setAttribute('aria-pressed',locked)
 guide.firstElementChild.textContent=locked?'ASCII locked':on?'ASCII reveal':matchMedia('(hover: hover)').matches?'Hover for ASCII':'Touch for ASCII'
 guide.lastElementChild.textContent=locked?'Reset':'Click to lock'
}
const clamp=v=>Math.max(0,Math.min(1,v))
function locate(e){const r=box.getBoundingClientRect();x=clamp((e.clientX-r.left)/r.width);y=clamp((e.clientY-r.top)/r.height);show(true)}
box.onpointermove=e=>{if(!locked)locate(e)}
box.onpointerdown=e=>{if(!locked)locate(e)}
box.onpointerleave=()=>{if(!locked)show(false)}
box.onpointercancel=()=>{if(!locked)show(false)}
box.onclick=e=>{if(!locked&&e.detail)locate(e);locked=!locked;show(locked)}
box.onkeydown=e=>{
 if(['Enter',' '].includes(e.key)){e.preventDefault();box.click()}
 if(e.key==='Escape'){locked=false;show(false)}
 if(e.key.startsWith('Arrow')){e.preventDefault();x=clamp(x+(e.key==='ArrowLeft'?-.06:e.key==='ArrowRight'?.06:0));y=clamp(y+(e.key==='ArrowUp'?-.06:e.key==='ArrowDown'?.06:0));show(true)}
}
box.onblur=()=>{if(!locked)show(false)}
if(!editing&&pick){
 pick.parentElement.remove()
}
if(pick&&editing)pick.onchange=()=>{
 let f=pick.files[0];if(!f)return;let reader=new FileReader()
 reader.onload=()=>{photo.classList.remove('placeholder');$('.save').hidden=false;photo.style.objectFit='cover';photo.style.mixBlendMode='normal';photo.src=reader.result;photo.alt='Selected portrait';$('.mark span:last-child').textContent='00 · Portrait';pick.parentElement.hidden=true;locked=false;show(false)}
 reader.readAsDataURL(f)
}
if(original)$('.save').onclick=()=>{
 const copy=new DOMParser().parseFromString(original,'text/html')
 const img=copy.querySelector('.photo')
 img.src=photo.src;img.alt='Doug Christopher';img.classList.remove('placeholder')
 copy.querySelectorAll('.pick').forEach(e=>e.remove())
 copy.querySelector('.mark span:last-child').textContent='00 · Portrait'
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['<!DOCTYPE html>',copy.documentElement.outerHTML],{type:'text/html;charset=utf-8'}))
 a.download=site?'index.html':'Doug-Christopher-Portrait.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
const cards=all('.projects article'),projects=$('.projects')
function selectCard(c){
 cards.forEach(a=>a.classList.toggle('selected',a===c))
 if(c&&projects.classList.contains('list'))projects.style.setProperty('--shift',Math.max(0,Math.min(c.offsetTop,projects.clientHeight-c.querySelector('.art').offsetHeight))+'px')
}
cards.forEach(c=>{c.onpointerenter=c.onfocusin=()=>selectCard(c)})
for(let kind of ['filters','modes']){
 const buttons=all('.'+kind+' button')
 buttons.forEach((button,i)=>button.onclick=()=>{
 buttons.forEach(b=>b.setAttribute('aria-pressed',b===button))
 if(kind==='modes')projects.classList.toggle('list',i===1)
 else{projects.classList.toggle('filtered',i!==0);cards.forEach(c=>c.hidden=!!i&&Number(c.dataset.kind)!==i)}
 selectCard(cards.find(c=>!c.hidden))
 })
}
const vids=all('video');function stop(except){vids.forEach(v=>{if(v!==except)v.pause()})}
vids.forEach(v=>{
 const button=v.nextElementSibling
 button.onclick=()=>v.play().catch(()=>{button.hidden=true;v.closest('figure').querySelector('a').focus()})
 v.onplay=()=>{button.hidden=true;stop(v)}
 v.onpause=v.onended=()=>button.hidden=false
})
for(const tile of all('.projects article,.tools>div')){
 tile.addEventListener('pointermove',e=>{
 if(paused||e.pointerType!=='mouse'||tile.closest('.list'))return
 const r=tile.getBoundingClientRect(),xx=(e.clientX-r.left)/r.width,yy=(e.clientY-r.top)/r.height
 tile.style.transform='perspective(1200px) rotateX('+(0.5-yy)*5+'deg) rotateY('+(xx-.5)*5+'deg)'
 tile.style.setProperty('--spot',xx*100+'% '+yy*100+'%')
 })
 tile.onpointerleave=()=>tile.style.transform=''
}
const reels=$('.reels')
window.addEventListener('hashchange',()=>{stop();if($('.detail:target'))window.scrollTo(0,0);scrollUI()})
const nav=all('nav a'),opener=$('.opener'),progress=$('#progress')
function scrollUI(){
 const y=scrollY
 const rr=reels.getBoundingClientRect()
 reels.style.setProperty('--parallax',paused||innerWidth<900?'0px':(clamp((innerHeight-rr.top)/(innerHeight+rr.height))-.5)*-145+'px')
 progress.style.transform='scaleX('+clamp(y/Math.max(1,root.scrollHeight-innerHeight))+')'
 root.classList.toggle('scrolled',y>innerHeight*.8)
 let k=paused?0:clamp(y/Math.max(1,topSection.offsetHeight))
 opener.style.transform='translateY('+(-76*k)+'px) scale('+(1-.06*k)+')';opener.style.opacity=1-k;opener.style.filter=k?'blur('+k*6+'px)':'none'
 letters.style.transform='translateY('+k*20+'%)'
 let active=nav.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.39).pop()
 nav.forEach(a=>a.classList.toggle('active',a===active))
}
let raf;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{scrollUI();raf=null})},{passive:true})
motionUI();show(false)
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){if(!paused)e.target.classList.add('reveal');observer.unobserve(e.target)}}))
all('section.wrap h2,.tools>div,article,.metrics a,.award,.cert,.reels figure').forEach(e=>observer.observe(e))
})()
