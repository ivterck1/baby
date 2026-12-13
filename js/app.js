const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const root=document.documentElement, film=$('#film'), reduced=matchMedia('(prefers-reduced-motion:reduce)')
const wa='https://wa.me/525531148654', url=msg=>wa+'?text='+encodeURIComponent(msg)
const names=['servicio-babyshower','servicio-revelacion','servicio-cumple','servicio-bautizo','servicio-despedida','galeria-01','galeria-02','galeria-03','galeria-04','retrato-1','retrato-2','retrato-3','fondo-fiesta','animacion']
const resource=name=>'img/'+name+'.webp'
const asset=i=>resource(theme+'-'+names[i<5?order[i]:i])
let t,plans,menu=false
const msg=(key,data)=>url(t[key].replace(/\{(\w+)\}/g,(_,k)=>data[k]))
const money=i=>t.from+' $'+config.prices[i].toLocaleString('en-US')+' MXN'
const pauseButton=$('#pauseFilm')
let paused=false, inHero=true
function syncFilm(){
 const active=theme==='cine'
 pauseButton.hidden=!active
 const manual=reduced.matches || navigator.connection?.saveData
 const play=active&&inHero&&!paused&&(!manual||film.dataset.optin)
 pauseButton.ariaLabel=play?t.pause:t.play
 pauseButton.classList.toggle('playing',!!play)
 if(play){
  if(!film.src)film.src='video/fiesta.mp4'
  film.muted=true
  film.play().catch(()=>{if(theme==='cine'&&inHero&&film.paused){paused=true;pauseButton.ariaLabel=t.play;pauseButton.classList.remove('playing')}})
 }else film.pause()
}
pauseButton.onclick=()=>{paused=!film.paused;film.dataset.optin='1';syncFilm()}
function media(){
 root.dataset.theme=theme
 all('[data-skin]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.skin===theme))
 all('[data-img]').forEach(img=>img.src=asset(img.dataset.img))
 $('#cover').src=resource('hero-'+theme)
 $('meta[name=theme-color]').content=palettes[theme]
 $('.hero p').textContent=({vibrante:t.bear,cine:t.movie,papel:t.paper})[theme]||t.slogan
 $('.hero .tag span').textContent=theme==='vibrante'?t.city:t.agency
 const kids=theme==='kids', pop=theme==='vibrante'
 const titles=kids?[t.kidOne,t.kidTwo]:pop?['Baby','Shower']: [t.first,t.second]
 all('h1 span').forEach((span,i)=>span.textContent=titles[i])
 if(pop||kids){
  $('.hero .tag span').textContent=kids?t.kidTop:t.djTop
  $('.hero p').textContent=kids?t.kidBody:t.djIntro
 }
 $('.kidsMore').textContent=t.kidLink
 $('.hero .btn span').textContent=kids?t.kidInfo:pop?t.djCTA:t.quote
 $('#bar [data-wa] span').textContent=kids?t.kidShort:t.short
 $('#call h2').textContent=kids?t.kidParty:t.party
 all('.hero [data-wa],#call [data-wa],#bar [data-wa]').forEach(el=>el.href=kids?url(t.kidText):pop?url(t.djText):wa)
 if(theme==='cine')film.poster=$('#cover').src
 syncFilm()
 scrollUI()
 requestAnimationFrame(dots)
}
reduced.onchange=()=>{delete film.dataset.optin;media()}
all('[data-skin]').forEach(b=>b.onclick=()=>{
 const previous=theme
 theme=b.dataset.skin
 if(previous==='kids'||theme==='kids'){
  all('select').forEach(el=>{if(el.dataset.manual!=='yes')el.selectedIndex=theme==='kids'?4:0})
  estimate()
 }
 pref('hom-theme-v3',theme)
 if(document.startViewTransition&&!reduced.matches)document.startViewTransition(media)
 else media()
})
all('#langs button').forEach(b=>b.onclick=()=>{lang=b.textContent.toLowerCase();pref('hom-lang',lang);render()})
function toggle(on){
 menu=on
 $('#menu').inert=!menu
 root.classList.toggle('opened',menu)
 $('#burger').setAttribute('aria-expanded',menu)
 $('#burger').ariaLabel=menu?t.close:t.open
 all('main,footer').forEach(e=>e.inert=menu)
}
$('#burger').onclick=()=>toggle(!menu)
$('#menu').onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu){toggle(false);$('#burger').focus()}})
const track=$('#track')
function slide(i){track.scrollTo({left:track.children[i].offsetLeft,behavior:reduced.matches?'instant':'smooth'})}
function dots(){
 if(!track.children.length)return
 const n=Math.max(1,Math.round((track.scrollWidth-track.clientWidth)/track.children[1].offsetLeft)+1)
 let pos=Math.round(track.scrollLeft/track.children[1].offsetLeft)
 all('#dots button').forEach((b,i)=>{b.hidden=i>=n;b.classList.toggle('active',i===pos)})
 $('#prev').disabled=pos===0;$('#next').disabled=pos>=n-1
}
track.onscroll=dots;window.addEventListener('resize',dots)
$('#prev').onclick=()=>track.scrollBy({left:-track.children[1].offsetLeft})
$('#next').onclick=()=>track.scrollBy({left:track.children[1].offsetLeft})
function estimate(){
 let n=+$('#range').value,i=n<=config.limits[0]?0:n<=config.limits[1]?1:2
 if([1,2].includes(order[$('#kind').selectedIndex]))i=Math.max(1,i)
 $('#count').value=n
 $('#result').textContent=plans[i]+' · '+money(i)
 $('#ask').href=msg('estimate',{event:t.phrases[$('#kind').selectedIndex],n,plan:plans[i]})
}
$('#range').oninput=$('#kind').onchange=estimate
$('form').onsubmit=e=>{
 e.preventDefault()
 const f=new FormData(e.currentTarget)
 const date=new Intl.DateTimeFormat(lang==='es'?'es-MX':lang,{dateStyle:'long'}).format(new Date(f.get('date')+'T12:00:00'))
 const text=t.request.replace(/\{(\w+)\}/g,(_,k)=>({name:f.get('customer').trim(),event:t.phrases[$('#event').selectedIndex],date,n:f.get('guests')})[k])
 window.open(url((text+' '+f.get('note')).trim()),'_blank','noopener')
}
const dialog=$('dialog')
dialog.onclick=e=>{if(e.target.tagName!=='IMG')dialog.close()}
$('footer').prepend($('.brand').cloneNode(true))
all('[data-wa]').forEach(a=>a.href=wa)
$('#social').innerHTML=Object.entries(config.social).map(([n,u])=>'<a href="'+u+'">'+n+' <svg class="arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20 20 4M5 4h15v15" stroke="currentColor" stroke-width="2.6" fill="none"/></svg></a>').join(' ')
function render(){
 t=dict[lang];root.lang=lang;plans=[t.basic,'Premium','VIP']
 document.title='Baby Shower HOM | '+t.agency
 $('meta[name=description]').content=t.slogan+' '+t.city+' · '+t.services.join(', ')
 all('[data-t]').forEach(el=>el.textContent=t[el.dataset.t])
 all('#langs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent.toLowerCase()===lang))
 const ids=['inicio','eventos','galeria','paquetes','faq','contacto','ubicacion']
 all('nav').forEach(nav=>nav.innerHTML=ids.map((id,i)=>'<a href="#'+id+'">'+[t.home,t.events,t.gallery,t.plans,'FAQ',t.contact,t.place][i]+'</a>').join(''))
 $('#burger').ariaLabel=menu?t.close:t.open
 $('#up').ariaLabel=t.top;$('#prev').ariaLabel=t.previous;$('#next').ariaLabel=t.next
 $('#float [data-wa]').ariaLabel='WhatsApp';$('#float [href^=tel]').ariaLabel=t.dial
 $('dialog button').ariaLabel=t.close
 $('.band div').innerHTML=Array(4).fill('<span>'+t.ticker.map(n=>n+' <b></b> ').join('')+'</span>').join('')
 track.innerHTML=t.services.map((s,i)=>`<article><img loading="lazy" data-img="${i}" alt="${s}"><h3>${s}</h3><p>${t.desc[i]}</p><a class="btn" href="${msg('hello',{event:t.phrases[i]})}">${t.want} <svg class="arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20 20 4M5 4h15v15" stroke="currentColor" stroke-width="2.6" fill="none"/></svg></a></article>`).join('')
 $('#dots').innerHTML=t.services.map((s,i)=>`<button aria-label="${s}"></button>`).join('')
 all('#dots button').forEach((b,i)=>b.onclick=()=>slide(i))
 $('#photos').innerHTML=t.pics.map((s,i)=>`<button><img loading="lazy" data-img="${5+i}" alt="${s}"></button>`).join('')
 all('#photos button').forEach(b=>b.onclick=()=>{$('dialog img').src=b.firstChild.src;$('dialog img').alt=b.firstChild.alt;dialog.showModal()})
 $('#cards').innerHTML=plans.map((p,i)=>`<div class="card"><div class="inner"><button class="front">${i===1?'<em>'+t.fav+'</em>':''}<img loading="lazy" data-img="${[6,5,8][i]}" alt=""><strong>${p}</strong><b>${money(i)}</b><span>${t.flip}</span></button><div class="back" inert><button>${t.back}</button><h3>${p}</h3><ul>${t['inc'+i].map(v=>'<li>'+v+'</li>').join('')}</ul><a class="btn" href="${msg('reserve',{plan:p})}">${t.book} <svg class="arrow" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20 20 4M5 4h15v15" stroke="currentColor" stroke-width="2.6" fill="none"/></svg></a></div></div></div>`).join('')
 all('.card').forEach(c=>c.onclick=e=>{
  if(e.target.closest('a'))return
  const flipped=c.classList.toggle('flipped')
  c.querySelector('.front').inert=flipped;c.querySelector('.back').inert=!flipped
  c.querySelector(flipped?'.back button':'.front').focus({preventScroll:true})
 })
 all('select').forEach(el=>{let i=el.selectedIndex;el.innerHTML=t.services.map(s=>'<option>'+s+'</option>').join('');el.selectedIndex=i<0&&theme==='kids'?4:Math.max(i,0)})
 $('#steps').innerHTML=t.steps.map((v,i)=>`<h3><strong>${i+1}</strong>${v}</h3>`).join('')
 // DATO DEMO — reemplazar
 $('#reviews').innerHTML=t.stories.map((v,i)=>`<blockquote><img loading="lazy" data-img="${9+i}" alt="">“${v}”<b>${['Nadia · Coyoacán','Marisol · Tlalpan','Fer · Naucalpan'][i]}</b></blockquote>`).join('')
 $('#questions').innerHTML=t.questions.map((q,i)=>`<div><button aria-expanded="false" aria-controls="q${i}">${q}</button><div id="q${i}" inert><div><p>${t.answers[i]}</p></div></div></div>`).join('')
 all('#questions button').forEach(b=>b.onclick=()=>{b.nextElementSibling.inert=!b.nextElementSibling.inert;b.setAttribute('aria-expanded',!b.nextElementSibling.inert)})
 all('.address').forEach(p=>p.textContent=config.address)
 $('iframe').title=t.where
 $('iframe').src='https://maps.google.com/maps?q='+encodeURIComponent(config.address)+'&hl='+lang+'&z=16&output=embed'
 $('small').textContent='© '+new Date().getFullYear()+' Baby Shower HOM. '+t.rights
 media();estimate();dots()
}
all('select').forEach(el=>el.addEventListener('change',()=>el.dataset.manual='yes'))
render()
function reveal(){ $('#load').classList.add('out') }
film.onplaying=()=>{film.style.visibility='visible';reveal()};setTimeout(reveal,reduced.matches?0:850)
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}))
all('main .wrap').forEach(el=>{el.classList.add('enter');observer.observe(el)})
function scrollUI(){
 $('#up').classList.toggle('show',scrollY>400)
 const speed=reduced.matches?0:({vibrante:.05,neon:.09,papel:.16})[theme]||0
 $('.scene').style.translate='0 '+Math.min(scrollY,innerHeight)*speed+'px'
 document.querySelector('.scene').style.setProperty('--cloudShift',(-Math.min(scrollY,innerHeight)*speed*.65)+'px')
 const gallery=$('#photos')
 const y=gallery.getBoundingClientRect().top
 gallery.style.setProperty('--depth',(speed?Math.max(-18,Math.min(18,(innerHeight/2-y)*.048)):0)+'px')
}
addEventListener('scroll',scrollUI,{passive:true});scrollUI()
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 let last=0
 addEventListener('pointermove',e=>{
  if(reduced.matches||e.timeStamp-last<65)return
  last=e.timeStamp
  const s=document.createElement('span');s.className='spark'
  s.style.left=e.clientX+8+'px';s.style.top=e.clientY+6+'px';document.body.append(s)
  setTimeout(()=>s.remove(),550)
 })
}
// DATO DEMO — reemplazar los identificadores vacíos en text.js antes de publicar.
function script(src){let s=document.createElement('script');s.src=src;s.async=true;document.head.append(s)}
if(config.ga){
 window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)}
 gtag('js',new Date());gtag('config',config.ga);script('https://www.googletagmanager.com/gtag/js?id='+config.ga)
}
if(config.pixel){
 const f=window.fbq=window._fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments)}
 f.queue=[];f.push=f;f.loaded=true;f.version='2.0'
 script('https://connect.facebook.net/en_US/fbevents.js');f('init',config.pixel);f('track','PageView')
}
document.addEventListener('click',e=>{if(e.target.closest('a[href^="https://wa.me"],a[href^="tel:"],form .btn') && !e.target.closest('form')){window.fbq?.('track','Contact');window.gtag?.('event','contact')}})
$('form').addEventListener('submit',()=>{window.fbq?.('track','Contact');window.gtag?.('event','contact')})
new IntersectionObserver(([e])=>{inHero=e.isIntersecting;syncFilm()}).observe($('#inicio'))
all('header .brand,#up').forEach(a=>a.addEventListener('click',()=>toggle(false)))
