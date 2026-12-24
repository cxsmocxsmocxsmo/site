const $=selector=>document.querySelector(selector),modal=$('#modal'),gallery=$('#gallery'),nav=$('nav'),work=$('nav .active')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const motion=(el,frames,duration=500,delay=0)=>{if(!reduced.matches)return el.animate(frames,{duration,delay,easing:'cubic-bezier(.18,.84,.2,1)',fill:'backwards'})}
const splash=$('#splash')
if(reduced.matches||location.hash)splash.remove()
else{
 const paint=splash.querySelector('img')
 const controls=new AbortController()
 let timer
 function finishIntro(){
  clearTimeout(timer)
  controls.abort()
  splash.remove()
 }
 splash.addEventListener('animationend',e=>{
  if(e.animationName==='pinkBloom'||(e.target===splash&&e.animationName==='pinkDissolve'))finishIntro()
 },{signal:controls.signal})
 function dismissIntro(event){
  if(!splash.isConnected||splash.classList.contains('skip'))return
  if(event){
   splash.classList.add('skip')
   gallery.querySelectorAll('.tile').forEach(tile=>tile.getAnimations().forEach(a=>a.finish()))
  }else splash.classList.add('done')
  clearTimeout(timer)
  timer=setTimeout(finishIntro,event?650:2000)
 }
 function schedule(){
  if(!splash.classList.contains('skip')){
   clearTimeout(timer)
   timer=setTimeout(dismissIntro,2280)
  }
 }
 timer=setTimeout(dismissIntro,3650)
 if(paint.complete)paint.naturalWidth?schedule():dismissIntro()
 else{paint.onload=schedule;paint.onerror=dismissIntro}
 for(const name of ['pointerdown','wheel','keydown','hashchange'])window.addEventListener(name,dismissIntro,{signal:controls.signal,passive:true})
}
const labels=[['republic.webp','Republic Records'],['atlantic.webp','Atlantic Records'],['records.svg','RECORDS'],['columbia.webp','Columbia Records'],['g59.gif','G59 Records'],['interscope.svg','Interscope Records'],['rca.webp','RCA Records'],['island.webp','Island Records'],['pulse.webp','PULSE Records'],['empire.jpg','EMPIRE'],['galactic.png','Galactic Records']]
const group=labels.map(([file,name])=>`<span><img loading="lazy" src="${file}" alt="${name}" draggable="false"></span>`).join('')
$('#track').innerHTML='<div class="group">'+group+'</div><div class="group" aria-hidden="true">'+group+'</div>'
$('#pause').onclick=e=>{let paused=$('#track').classList.toggle('still');e.currentTarget.classList.toggle('paused',paused);e.currentTarget.setAttribute('aria-label',paused?'Play logos':'Pause logos')}

function highlight(a){
 nav.querySelectorAll('a').forEach(el=>el.classList.toggle('active',el===a))
 const glass=$('nav i')
 glass.style.width=a.offsetWidth+'px'
 glass.style.transform='translateX('+a.offsetLeft+'px)'
}
nav.querySelectorAll('a').forEach(a=>{a.onpointerenter=a.onfocus=()=>highlight(a)})
nav.onpointerleave=nav.onfocusout=()=>highlight(work)
highlight(work)
let scrollFrame=0
function scrollArt(){
 scrollFrame=0
 const height=document.documentElement.scrollHeight-innerHeight
 $('.tools').style.setProperty('--read',height>0?Math.min(1,Math.max(0,scrollY/height)):0)
}
window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(scrollArt)},{passive:true})
const opening=[1,4,5,3,2,11,7,6,12]
const roles=$('.roles'),unit=roles.firstElementChild
function repeatRoles(){
 const count=Math.ceil(roles.clientWidth/Math.max(1,unit.offsetWidth))+1
 while(roles.children.length<count){
  const copy=unit.cloneNode(true);copy.setAttribute('aria-hidden','true');roles.append(copy)
 }
}
new ResizeObserver(repeatRoles).observe(roles)
repeatRoles()
const archive=[...opening.map(i=>projects[i]).filter(Boolean),...projects.slice(1).filter(p=>p&&!opening.includes(p.id))]
const scrub=$('.scrub'),range=$('.scrub input'),visible=archive
if(typeof catalog!=='undefined'){
 const clean=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 for(const p of catalog.added) projects.push({...p,title:clean(p.title),type:clean(p.type),credit:clean(p.description),path:'film-'+p.id,clips:[p.url],cover:p.coverFile||'covers/'+p.id})
 const byId=new Map(projects.slice(1).filter(Boolean).map(p=>[p.id,p]))
 archive.splice(0,archive.length,...catalog.order.map(id=>byId.get(id)).filter(Boolean))
}
if(!archive.some(p=>p.path==='reel'))$('nav a[href="#reel"]').hidden=true
if(!archive.length)$('.display').hidden=true
let mode='grid',infoButton=null
const pad=x=>String(x).padStart(2,'0')
const reveal=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue
  reveal.unobserve(entry.target)
  const delay=$('#splash:not(.skip)')?Math.max(0,2370-performance.now()):0
  const index=Number(entry.target.dataset.pos)
  motion(entry.target,[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],560,delay+(index%3)*47)
 }
},{rootMargin:'0px 0px 18px 0px'})
function tile(p,i){
 const number=pad(archive.indexOf(p)+1)
 return `<article class="tile" data-pos="${i}">
 <a class="picture" href="#${p.path}" aria-label="Play ${p.title}"><img loading="${i<9?'eager':'lazy'}" src="${p.cover||p.id+'.webp'}" alt=""></a>
 <div class="caption">
 <a href="#${p.path}"><span class="num">[${number}]</span><b>${p.title}</b></a>
 <span class="kind">${p.type}</span>
 <button class="toggle" aria-label="Credits for ${p.title}" title="PROJECT CREDITS" aria-expanded="false" aria-controls="credits-${p.id}">+</button>
 </div>
 <div class="notes" id="credits-${p.id}" hidden><small>${p.type}</small><p>${p.credit}</p><a href="#${p.path}">Play project</a></div>
 </article>`
}
function notes(button){
 if(infoButton){
  const old=infoButton
  infoButton=null
  old.setAttribute('aria-expanded','false')
  old.closest('article').querySelector('.notes').hidden=true
  if(old===button)return
 }
 if(!button)return
 infoButton=button
 button.setAttribute('aria-expanded','true')
 const card=button.closest('article').querySelector('.notes')
 card.hidden=false
 motion(card,[{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],320)
}
gallery.onclick=e=>{
 const button=e.target.closest('.toggle')
 if(button)notes(button)
}
// Only a live finger can activate a touch preview.
let touched=null,finger=null,touchFrame=0
function highlightTouch(tile){
 if(tile===touched)return
 touched?.classList.remove('touch-color')
 touched?.querySelector('.fringe')?.remove()
 touched=tile
 if(tile){
  tile.classList.add('touch-color')
  tile.dispatchEvent(new Event('touchpreview'))
 }
}
function previewFinger(){
 touchFrame=0
 if(!finger||modal.open)return highlightTouch(null)
 const tile=document.elementFromPoint(finger.clientX,finger.clientY)?.closest('.tile')
 highlightTouch(tile&&gallery.contains(tile)?tile:null)
}
function trackTouch(){
 if(finger&&!touchFrame)touchFrame=requestAnimationFrame(previewFinger)
}
function endTouch(){
 finger=null
 cancelAnimationFrame(touchFrame)
 touchFrame=0
 highlightTouch(null)
}
function moveTouch(e){
 if(e.touches.length!==1||modal.open)return endTouch()
 finger=e.touches[0]
 if(e.type==='touchstart')previewFinger()
 else trackTouch()
}
for(const name of ['touchstart','touchmove'])document.addEventListener(name,moveTouch,{passive:true,capture:true})
for(const name of ['touchend','touchcancel','visibilitychange'])document.addEventListener(name,endTouch,true)
window.addEventListener('blur',endTouch)
window.addEventListener('pagehide',endTouch)
document.addEventListener('scroll',trackTouch,{passive:true,capture:true})
function render(){
 notes(null)
 reveal.disconnect()
 gallery.innerHTML=visible.map(tile).join('')
 gallery.scrollLeft=0
 for(const item of gallery.children){
  reveal.observe(item)
  const image=item.querySelector('.picture img')
  function split(){
   if(reduced.matches||image.nextElementSibling)return
   const layer=image.cloneNode()
   layer.className='fringe'
   layer.loading='eager'
   image.after(layer)
   layer.addEventListener('animationend',()=>layer.remove(),{once:true})
   setTimeout(()=>layer.remove(),520)
  }
  item.addEventListener('touchpreview',split)
  item.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')split()})
  item.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))split()})
 }
 scrollArt()
 syncStrip()
}
function syncStrip(){
 const max=gallery.scrollWidth-gallery.clientWidth
 scrub.hidden=mode!=='strip'||max<2
 if(!scrub.hidden){
  range.value=Math.round(1000*gallery.scrollLeft/max)
  $('#stepBack').disabled=gallery.scrollLeft<1
  $('#stepAhead').disabled=gallery.scrollLeft>=max-1
 }
}
function advance(step){
 if(!gallery.firstElementChild)return
 hold()
 const extent=gallery.firstElementChild.offsetWidth+3
 const target=step>0?Math.floor((gallery.scrollLeft+2)/extent)+1:Math.ceil((gallery.scrollLeft-2)/extent)-1
 gallery.scrollTo({left:target*extent,behavior:reduced.matches?'instant':'smooth'})
}
gallery.addEventListener('scroll',syncStrip,{passive:true})
gallery.addEventListener('wheel',event=>{
 if(mode!=='strip'||event.ctrlKey||event.shiftKey||Math.abs(event.deltaY)<=Math.abs(event.deltaX))return
 const max=gallery.scrollWidth-gallery.clientWidth
 if((event.deltaY<0&&gallery.scrollLeft<=0)||(event.deltaY>0&&gallery.scrollLeft>=max-1))return
 event.preventDefault()
 gallery.scrollLeft+=event.deltaY*(event.deltaMode===1?24:1)
},{passive:false})
range.oninput=()=>{gallery.scrollLeft=(gallery.scrollWidth-gallery.clientWidth)*Number(range.value)/1000}
$('#stepBack').onclick=()=>advance(-1)
$('#stepAhead').onclick=()=>advance(1)
window.addEventListener('resize',()=>{highlight(work);syncStrip();scrollArt()})
for(const button of document.querySelectorAll('.display button')){
 button.onclick=()=>{
  if(mode===button.id)return
  notes(null)
  const top=$('#work').getBoundingClientRect().top
  const origin=Array.from(gallery.children).find(a=>{
   const r=a.getBoundingClientRect()
   return r.bottom>80&&r.right>10
  })||gallery.firstElementChild
  const before=Array.from(gallery.children,a=>a.getBoundingClientRect())
  mode=button.id
  gallery.className=mode
  for(const b of document.querySelectorAll('.display button'))b.setAttribute('aria-pressed',b===button)
  gallery.scrollLeft=mode==='strip'?origin.offsetLeft-gallery.firstElementChild.offsetLeft:0
  if(top<0)window.scrollBy({top:origin.getBoundingClientRect().top-$('.tools').offsetHeight,behavior:'instant'})
  const after=Array.from(gallery.children,a=>a.getBoundingClientRect())
  Array.from(gallery.children).forEach((el,i)=>{
   const a=after[i],b=before[i]
   if(a.top>innerHeight||a.bottom<0||a.left>innerWidth||a.right<0)return
   reveal.unobserve(el)
   if(b.top>innerHeight||b.right<0||b.left>innerWidth||b.bottom<0)motion(el,[{opacity:0},{opacity:1}],470)
   else if(mode==='list'||b.width===gallery.clientWidth)motion(el,[{opacity:.2,transform:'translateY(8px)'},{opacity:1,transform:'none'}],380)
   else motion(el.querySelector('.picture'),[{transformOrigin:'top left',transform:`translate(${b.left-a.left}px,${b.top-a.top}px) scale(${b.width/a.width})`,opacity:.72},{transformOrigin:'top left',transform:'none',opacity:1}],500)
  })
  syncStrip();scrollArt()
 }
}
render()
function embed(p,n){
 if(p.urls)return p.urls[n]
 if(p.url)return p.url
 const key=p.clips[n],short=key.slice(1)
 if(p.id===1)return 'https://www.youtube-nocookie.com/embed/'+key+'?color=white&loop=1&modestbranding=1&playlist='+key+'&rel=0'
 if(p.id===4)return 'https://www.instagram.com/'+(key[0]==='r'?'reel':'p')+'/'+short+'/embed/'
 if(key.length>20)return 'https://drive.google.com/file/d/'+key+'/preview'
 if(key.length===12)return 'https://www-ccv.adobe.io/v1/player/ccv/'+short+'/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View'
 return 'https://www.youtube.com/embed/'+key+'?rel=0'
}
let ytApi=null,ytPlayer=null
function loadYT(){
 if(window.YT?.Player)return Promise.resolve(window.YT)
 if(!ytApi)ytApi=new Promise((resolve,reject)=>{
  window.onYouTubeIframeAPIReady=()=>resolve(window.YT)
  const script=document.createElement('script')
  script.src='https://www.youtube.com/iframe_api'
  script.onerror=()=>{ytApi=null;reject(Error('YouTube API unavailable'))}
  document.head.append(script)
 })
 return ytApi
}
let clearControls
function playbackBar(screen,video){
 const bar=document.createElement('div')
 bar.className='playbar'
 bar.innerHTML='<button>Play</button><input aria-label="Seek video" type="range" min="0" max="100" step="1" value="0"><button>Mute</button><button>Expand</button>'
 const [play,seek,sound,expand]=bar.children
 screen.append(bar)
 let idle,dragging=false,muted
 function wake(){
  clearTimeout(idle)
  bar.classList.remove('idle')
  if(video.getPlayerState()===1&&!video.isMuted())idle=setTimeout(()=>bar.classList.add('idle'),2000)
 }
 function sync(){
  play.textContent=video.getPlayerState()===1?'Pause':'Play'
  if(muted!==video.isMuted()){muted=video.isMuted();sound.textContent=muted?'Unmute':'Mute';wake()}
  expand.textContent=document.fullscreenElement===screen||screen.classList.contains('expanded')?'Exit':'Expand'
  if(!dragging){
   seek.max=Math.ceil(video.getDuration()||0)
   seek.value=video.getCurrentTime()||0
  }
 }
 play.onclick=()=>video.getPlayerState()===1?video.pauseVideo():video.playVideo()
 sound.onclick=()=>{if(video.isMuted())video.unMute();else video.mute()}
 seek.oninput=()=>{dragging=true}
 seek.onchange=()=>{dragging=false;video.seekTo(Number(seek.value),true)}
 seek.onblur=()=>{dragging=false}
 expand.onclick=async()=>{
  if(document.fullscreenElement===screen)await document.exitFullscreen()
  else if(screen.classList.contains('expanded'))screen.classList.remove('expanded')
  else try{await screen.requestFullscreen()}catch{screen.classList.add('expanded')}
  sync();wake()
 }
 const events=['pointermove','pointerdown','focusin','keydown']
 events.forEach(name=>screen.addEventListener(name,wake))
 screen.onfullscreenchange=()=>{sync();wake()}
 const timer=setInterval(sync,500)
 clearControls=()=>{
  clearInterval(timer);clearTimeout(idle)
  events.forEach(name=>screen.removeEventListener(name,wake))
  screen.onfullscreenchange=null
  screen.classList.remove('expanded')
  if(document.fullscreenElement===screen)document.exitFullscreen().catch(()=>{})
  bar.remove()
 }
 sync();wake()
 return ()=>{sync();wake()}
}
function releasePlayer(){
 clearControls?.();clearControls=null
 if(ytPlayer){const prior=ytPlayer;ytPlayer=null;prior.destroy()}
}
function player(p,n){
 releasePlayer()
 const screen=$('#screen'),url=new URL(embed(p,n)),youtube=['www.youtube.com','www.youtube-nocookie.com'].includes(url.hostname)
 document.querySelectorAll('.clips button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===n);b.onclick=()=>player(p,i)})
 function help(local){
  screen.innerHTML=local?'<div class="playbackHelp"><b>Open the Mac preview for YouTube playback</b>Unzip CXSMO-source.zip and double-click “Preview CXSMO.command”. A local file can’t send the website address YouTube requires.</div>':'<div class="playbackHelp"><b>YouTube couldn’t identify this page</b>Check whether your browser is blocking the site referrer for YouTube.<button class="glass">Retry player</button></div>'
  if(!local)screen.querySelector('button').onclick=()=>player(p,n)
 }
 if(youtube){
  if(!/^https?:$/.test(location.protocol)){
   help(true)
   const still=new Image()
   still.alt=p.title
   still.className='localFrame'
   still.src=`${p.id}.webp`
   screen.prepend(still)
   return
  }
  url.searchParams.set('origin',location.origin)
  url.searchParams.set('enablejsapi','1')
  url.searchParams.set('playsinline','1')
  url.searchParams.set('autoplay','1')
  url.searchParams.set('controls','0')
 }
 const frame=document.createElement('iframe')
 frame.title=p.title;frame.className=url.hostname==='www.instagram.com'?'insta':''
 frame.referrerPolicy='strict-origin-when-cross-origin'
 frame.allow='autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write; accelerometer; gyroscope; web-share'
 frame.allowFullscreen=true;frame.src=url.href
 screen.replaceChildren(frame)
 if(!youtube)return
 let ready=false,refresh
 function fallback(){
  if(ready||!frame.isConnected)return
  const native=frame.cloneNode(false)
  url.searchParams.set('controls','1')
  url.searchParams.delete('enablejsapi')
  native.src=url.href
  releasePlayer()
  screen.replaceChildren(native)
 }
 const timeout=setTimeout(fallback,10000)
 loadYT().then(api=>{
  if(!frame.isConnected)return
  let retried=false,started=false
  ytPlayer=new api.Player(frame,{events:{
   onReady:event=>{
    if(!frame.isConnected)return
    clearTimeout(timeout)
    refresh=playbackBar(screen,event.target)
    ready=true
   },
   onStateChange:event=>{if(event.data===1)started=true;if(frame.isConnected)refresh?.()},
   onAutoplayBlocked:event=>{
    if(!frame.isConnected||retried||started)return
    retried=true
    event.target.mute()
    event.target.playVideo()
   },
   onError:event=>{
   if(event.data===153&&frame.isConnected){releasePlayer();help(false)}
  }}})
 }).catch(fallback)
}
let current=null,previous='',direction=0
function adjacent(step){
 if(!current)return
 const items=visible.includes(current)&&visible.length>1?visible:archive
 direction=step
 location.replace('#'+items[(items.indexOf(current)+step+items.length)%items.length].path)
}
function route(){
 endTouch()
 const hash=location.hash.slice(1),p=archive.find(p=>p.path===hash)
 releasePlayer()
 current=p
 const detail=$('#detail')
 if(!p&&hash!=='contact'){
  previous=hash==='work'||hash==='top'?'#'+hash:''
  modal.close()
  detail.replaceChildren()
  return
 }
 if(!modal.open){modal.showModal();motion(modal,[{opacity:0},{opacity:1}],310)}
 modal.scrollTop=0
 motion(detail,[{opacity:0,transform:'translateX('+direction*54+'px) scale(.974)'},{opacity:1,transform:'none'}],440)
 direction=0
 if(!p){
  detail.innerHTML='<section class="contact"><h2 id="heading">Contact</h2><a class="email" href="mailto:work@cxsmo.xyz">work@cxsmo.xyz</a><div class="actions"><button class="glass" id="copy">Copy email</button></div></section>'
  $('.contact').append($('header aside').cloneNode(true))
  $('#copy').onclick=async()=>{
   const btn=$('#copy')
   try{await navigator.clipboard.writeText('work@cxsmo.xyz');btn.textContent='Copied'}
   catch{getSelection().selectAllChildren($('.email'));btn.textContent='Email selected'}
  }
  return
 }
 detail.innerHTML=`<div id="screen"></div><div class="clips">${p.clips.length>1?p.clips.map((_,i)=>`<button class="glass" aria-label="Clip ${i+1}">${pad(i+1)}</button>`).join(''):''}</div><small>[${pad(archive.indexOf(p)+1)}] &nbsp; ${p.type}</small><h2 id="heading">${p.title}</h2><p>${p.credit}</p><div class="actions"><button class="glass" id="back">Previous</button><button class="glass" id="forward">Next project</button></div>`
 player(p,0)
 $('#back').onclick=()=>adjacent(-1)
 $('#forward').onclick=()=>adjacent(1)
}
function dismiss(){history.replaceState(null,'',location.pathname+location.search+previous);route()}
$('#close').onclick=dismiss
modal.onclick=e=>{if(e.target===modal)dismiss()}
modal.oncancel=e=>{e.preventDefault();dismiss()}
window.onkeydown=e=>{
 if(e.altKey||e.metaKey||e.target instanceof HTMLInputElement||document.fullscreenElement||$('#screen.expanded'))return
 if(e.key==='Escape'&&!modal.open)notes(null)
 const step=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
 if(step){
  if(modal.open)adjacent(step)
  else if(mode==='strip')advance(step)
 }
}
window.onhashchange=route
route()
let until=0,last=0,drift=1,fraction=0,running=!reduced.matches
function hold(){until=performance.now()+2100;fraction=0}
for(const el of [gallery,scrub])for(const event of ['pointerdown','touchmove','wheel','input','keydown'])el.addEventListener(event,hold,{passive:true})
const auto=$('#autoplay')
function setAuto(state){running=state;auto.textContent=running?'Pause':'Play';until=0}
setAuto(running)
auto.onclick=()=>setAuto(!running)
reduced.onchange=()=>setAuto(!reduced.matches)
function travel(now){
 const dt=Math.min(65,now-last);last=now
 if(mode==='strip'&&running&&now>until&&!modal.open&&!infoButton&&!gallery.matches(':active')&&!range.matches(':active')){
  const max=gallery.scrollWidth-gallery.clientWidth,x=gallery.scrollLeft
  if(x>=max-1)drift=-1
  if(x<=1)drift=1
  fraction+=dt*.065
  const pixels=Math.floor(fraction)
  fraction-=pixels
  if(pixels)gallery.scrollLeft=x+drift*pixels
 }
 requestAnimationFrame(travel)
}
requestAnimationFrame(travel)
// Only composite the patch beneath the moving pointer, including live text.
const lens=document.createElement('div')
lens.className='refraction'
lens.setAttribute('aria-hidden','true')
let px,py,paint=0,rest
function fade(){
 cancelAnimationFrame(paint);paint=0
 clearTimeout(rest)
 lens.classList.remove('moving')
}
function refract(){
 paint=0
 const host=modal.open?modal:document.body
 if(lens.parentNode!==host)host.append(lens)
 const y=py+(modal.open?modal.scrollTop:0)
 lens.style.transform='translate3d('+Math.round(px-124)+'px,'+Math.round(y-124)+'px,0)'
 lens.classList.add('moving')
 clearTimeout(rest)
 rest=setTimeout(fade,95)
}
document.addEventListener('pointermove',event=>{
 if(event.pointerType!=='mouse'||reduced.matches||!matchMedia('(hover:hover)').matches)return
 px=event.clientX;py=event.clientY
 if(!paint)paint=requestAnimationFrame(refract)
},{passive:true})
document.documentElement.addEventListener('pointerleave',fade)
window.addEventListener('blur',fade)
modal.addEventListener('close',fade)
lens.addEventListener('transitionend',()=>{
 if(!lens.classList.contains('moving'))lens.remove()
})
const clock=$('time.counter')
const eastern=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'long',day:'numeric',weekday:'long',hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit',timeZoneName:'short'})
function tick(){
 const now=new Date()
 const parts=Object.fromEntries(eastern.formatToParts(now).map(part=>[part.type,part.value]))
 clock.dateTime=now.toISOString()
 clock.firstElementChild.textContent=parts.month+' '+parts.day+', '+parts.weekday+','
 clock.lastElementChild.textContent=parts.hour+':'+parts.minute+':'+parts.second+'['+parts.timeZoneName+']'
 setTimeout(tick,1005-now.getMilliseconds())
}
tick()
