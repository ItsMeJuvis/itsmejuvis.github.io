const $ = s => document.querySelector(s)
const icon = (id,style='') => '<svg aria-hidden="true" class="icon '+style+'"><use href="#'+id+'"/></svg>'
const cover = id => 'capas/'+id+'.webp'
const isFilm = id => typeof id === 'string'
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  .replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
// Siglas como MAM só devem bater com o início de uma palavra.
const matches = (terms,words) => words.every(word=>
  word.length<=3 ? (' '+terms).includes(' '+word) : terms.includes(word)
)
const pad = n => String(n).padStart(2,'0')
const work = $('#work')
const categories = $('#categories')
const bar = $('.bar')
const tabs = $('.tabs')
const buddy = $('.buddy')
const input = $('#search input')
const searchButton = $('.search-icon')
const dialog = $('dialog')
const stage = $('#stage')
const thumbs = $('#thumbs')
const enlarge = $('#enlarge')
let selected, position, currentArea, sections
const groups = areas.map(area => ({
  ...area,
  projects:area.projetos.map(([brand,name,media,description,bg,duration]) => {
    const aliases = {
      'Pipicat':'Kelco','Keldog':'Kelco','Kelcat':'Kelco','Maguary':'Britvic','Bardo & Quitutes':'Bardos',
      'Protechtor':'Supertec','Comtec':'Protechtor Supertec','Protechtor & Comtec':'Supertec','São Luiz':'Kopke'
    }
    const labels = media.flatMap(id=>[legendas[id],termosAlternativos[id]])
    const terms = fold([brand,aliases[brand],name,description,area.nome,area.titulo,duration?'vídeos':'',...labels].join(' '))
    return {area,brand,name,media,description,bg,duration,terms}
  })
}))
const features = {
  id:'destaques',nome:'Destaques',
  projects:['catalogos','embalagens','filmes'].map(id=>groups.find(group=>group.id===id).projects[0])
}
const hover=matchMedia('(hover: hover) and (pointer: fine)')
let cancelPreview = ()=>{}
function previewOnHover(button,art,project,first){
  if(!project.duration && (project.media.length===1 || first===68))return
  let stop=()=>{}
  button.addEventListener('pointerenter',e=>{
    if(reduce.matches||!hover.matches||e.pointerType!=='mouse'||dialog.open)return
    cancelPreview()
    let node
    const timer=setTimeout(()=>{
      if(project.duration){
        node=document.createElement('video')
        node.muted=true
        node.playsInline=true
        node.src='trechos/'+first+'.mp4'
        node.onplaying=()=>node.classList.add('visible')
        node.onended=()=>node.classList.remove('visible')
        node.play().catch(()=>{})
      }else{
        node=new Image()
        node.alt=''
        node.onload=()=>node.classList.add('visible')
        node.src=cover(project.media.find(id=>id!==first))
      }
      node.classList.add('preview')
      art.querySelector('img').after(node)
    },320)
    cancelPreview=stop=()=>{
      clearTimeout(timer)
      if(node?.tagName==='VIDEO')node.pause()
      node?.remove()
    }
  })
  button.addEventListener('pointerleave',()=>stop())
}
const all = [features,...groups]
for(const area of all){
  const link=document.createElement('a')
  link.href='#'+area.id
  link.textContent=area.nome
  link.addEventListener('click',()=>{ if(!$('#search').hidden) closeSearch(false) })
  categories.append(link)
}

function card(project,featured){
  const {brand,name,area,media,duration,bg}=project
  const first=media[0]
  const el=document.createElement('button')
  el.className='card'
  const art=document.createElement('span')
  art.className='art'
  art.dataset.key=first
  if(bg)art.style.backgroundColor=bg
  if(bg || first===86)art.classList.add('fit')
  if(first===92)art.classList.add('tall')
  if(first===68)art.classList.add('duo')
  if(first==='verao')art.classList.add('summer')
  const sources = first===68 ? [68,69] : [first===42 && !featured ? 43 : first]
  for(const key of sources){
    const img=new Image()
    img.alt=''
    img.src=cover(key)
    img.loading=featured?'eager':'lazy'
    img.decoding='async'
    art.append(img)
  }
  if(duration){
    art.insertAdjacentHTML('beforeend','<span class="play">'+icon('play')+'</span><span class="tag">'+duration+'</span>')
  }else if(media.length>1){
    art.insertAdjacentHTML('beforeend','<span class="tag">'+icon('stack')+media.length+'</span>')
  }
  const caption=document.createElement('span')
  caption.className='caption'
  caption.innerHTML='<strong>'+brand+'</strong><span>'+(featured?area.nome:name)+'</span>'+icon('arrow','ne')
  el.append(art,caption)
  if(!featured){
    const summary=document.createElement('span')
    summary.className='summary'
    summary.id='texto-'+first
    summary.textContent=project.description
    el.append(summary)
    const detail=duration||(media.length>1 ? media.length+' peças' : '')
    el.setAttribute('aria-label',[brand,name,area.nome,detail].filter(Boolean).join(' · '))
    el.setAttribute('aria-describedby',summary.id)
  }
  previewOnHover(el,art,project,sources[0])
  el.addEventListener('click',()=>{
    const coverKey=sources[0]
    // O catálogo da Kelco usa uma capa diferente na seleção da página inicial.
    const ordered=first===coverKey ? media : [coverKey,...media.filter(key=>key!==coverKey)]
    openProject({...project,media:ordered})
  })
  return el
}

// Revela cada trabalho uma vez, com um pequeno intervalo entre colunas.
const entrances = new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue
    const el=entry.target
    entrances.unobserve(el)
    if(reduce.matches)continue
    if(el.classList.contains('card')){
      const delay=Math.round(entry.boundingClientRect.left / innerWidth * 155)
      el.style.setProperty('--delay',delay+'ms')
    }
    el.classList.add('arrived')
  }
})
function watchEntrances(){
  entrances.disconnect()
  if(reduce.matches)return
  for(const el of document.querySelectorAll('.area h2,.area:not(#destaques) .card,.portrait,.story,.partners,footer h2')){
    if(!el.classList.contains('arrived'))entrances.observe(el)
  }
}

function render(query=''){
  cancelPreview()
  monsters.clear()
  const keyword=fold(query)
  const words=keyword.split(' ')
  const fragment=document.createDocumentFragment()
  let total=0
  for(const area of keyword?groups:all){
    const list=area.projects.filter(p=>matches(p.terms,words))
    if(!list.length)continue
    const section=document.createElement('section')
    section.id=area.id
    section.className='area'
    section.setAttribute('aria-label',area.titulo||area.nome)
    if(area!==features){
      total+=list.length
      section.innerHTML='<h2>'+(area.titulo||area.nome)+' <sup>'+pad(list.length)+'</sup></h2>'
      if(!keyword)monsters.attach(section)
    }
    const grid=document.createElement('div')
    grid.className='grid'
    for(const project of list)grid.append(card(project,area===features))
    section.append(grid)
    fragment.append(section)
  }
  work.replaceChildren(fragment)
  if(!total)work.innerHTML='<p class="empty">Nenhum projeto encontrado. Experimente uma marca como Ajinomoto ou uma peça como display.</p>'
  $('#search span').textContent=total+(total===1?' projeto':' projetos')
  sections=[...work.querySelectorAll('section')]
  currentArea=null
  if(keyword)entrances.disconnect()
  else watchEntrances()
  resize()
}

function highlight(){
  const y=bar.offsetHeight
  const tops=sections.map(s=>s.getBoundingClientRect().top)
  const id=sections[tops.findLastIndex(top=>top<=y+55)]?.id||sections[0]?.id
  if(!reduce.matches){
    const bounds=work.getBoundingClientRect()
    const progress=Math.min(1,Math.max(0,(y-bounds.top)/Math.max(1,bounds.height+y-innerHeight)))
    tabs.style.setProperty('--read',progress)
    buddy.style.rotate=Math.min(80,Math.max(0,scrollY*.3))+'deg'
  }
  const animate=!reduce.matches && $('#search').hidden
  monsters.update(sections,tops,y,animate)
  if(currentArea===id)return
  currentArea=id
  for(const a of categories.children) {
    if(a.hash==='#'+id)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  }
}
function resize(){
  document.documentElement.style.setProperty('--offset',bar.offsetHeight+'px')
  monsters.resize(work)
  highlight()
}
function openSearch(query=''){
  $('#search').hidden=false
  searchButton.setAttribute('aria-expanded','true')
  input.value=query
  if(query)render(query)
  resize()
  window.scrollTo({top:work.offsetTop-bar.offsetHeight,behavior:'instant'})
  input.focus({preventScroll:true})
}
function closeSearch(focus=true){
  $('#search').hidden=true
  searchButton.setAttribute('aria-expanded','false')
  if(input.value)render()
  input.value=''
  resize()
  if(focus){searchButton.focus({preventScroll:true});work.scrollIntoView({behavior:'instant'})}
}
searchButton.onclick=()=>$('#search').hidden?openSearch():closeSearch()
$('#search button').onclick=()=>closeSearch()
input.oninput=()=>{render(input.value);work.scrollIntoView({behavior:'instant'})}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!dialog.open&&!$('#search').hidden)closeSearch()
})
for(const [brand,id] of parceiros){
  const button=document.createElement('button')
  button.title='Ver projetos de '+brand
  button.innerHTML='<img loading="lazy" src="'+cover(id)+'" alt="'+brand+'">'
  button.onclick=()=>openSearch(brand)
  $('.partners').append(button)
}
for(const a of document.querySelectorAll('header a,footer a[href="#topo"]')){
  a.addEventListener('click',()=>{if(!$('#search').hidden)closeSearch(false)})
}

function openProject(p){
  cancelPreview()
  selected=p
  $('#heading').textContent=p.brand+' — '+p.name
  $('#kind').textContent=p.area.titulo||p.area.nome
  $('#description').textContent=p.description
  const single=p.media.length===1
  for(const selector of ['.back','.forward','#counter','#thumbs'])$(selector).hidden=single
  thumbs.replaceChildren()
  thumbs.classList.toggle('long',p.media.length>6)
  thumbs.style.setProperty('--items',p.media.length)
  if(!single)p.media.forEach((key,i)=>{
    const button=document.createElement('button')
    const label=legendas[key]
    button.setAttribute('aria-label','Ver '+(isFilm(key)?'filme':'imagem')+' '+(i+1)+(label?' · '+label:''))
    if(label)button.title=label
    button.innerHTML='<img src="'+cover(key)+'" alt="">'
    if(isFilm(key))button.insertAdjacentHTML('beforeend',icon('play'))
    button.onclick=()=>show(i)
    thumbs.append(button)
  })
  dialog.showModal()
  show(0)
}

function zoom(on){
  stage.classList.toggle('zoomed',on)
  enlarge.setAttribute('aria-label',on?'Reduzir imagem':'Ampliar imagem')
  enlarge.setAttribute('aria-pressed',String(on))
  if(on){
    stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2
    stage.scrollTop=selected.media[position]===92?0:(stage.scrollHeight-stage.clientHeight)/2
  }
}
function show(index){
  const {media,bg,brand,name}=selected
  position=(index+media.length)%media.length
  const key=media[position]
  const label=legendas[key]
  $('#piece').textContent=label||''
  stage.dataset.key=key
  stage.replaceChildren()
  zoom(false)
  stage.style.background=bg||''
  enlarge.hidden=isFilm(key)
  if(isFilm(key)){
    const video=document.createElement('video')
    video.controls=true
    video.playsInline=true
    video.poster=cover(key)
    video.src='filmes/'+key+'.mp4'
    stage.append(video)
    video.play().catch(()=>{})
  }else{
    const img=new Image()
    img.src='arte/'+key+'.webp'
    img.alt=brand+' — '+(label||name)+' · '+(position+1)
    img.onclick=()=>zoom(!stage.classList.contains('zoomed'))
    stage.append(img)
  }
  $('#counter').textContent=pad(position+1)+' / '+pad(media.length)
  Array.from(thumbs.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===position)))
}
$('.back').onclick=()=>show(position-1)
$('.forward').onclick=()=>show(position+1)
$('#dismiss').onclick=()=>dialog.close()
enlarge.onclick=()=>zoom(!stage.classList.contains('zoomed'))
dialog.onclose=()=>stage.replaceChildren()
dialog.onkeydown=e=>{
  if(e.target.tagName==='VIDEO'||selected.media.length<2||stage.classList.contains('zoomed'))return
  if(e.key==='ArrowRight')show(position+1)
  if(e.key==='ArrowLeft')show(position-1)
}
let touch
stage.ontouchstart=e=>{
  touch=e.touches.length===1 && !stage.classList.contains('zoomed') && e.target.tagName==='IMG' ? e.touches[0] : null
}
stage.ontouchend=e=>{
  if(!touch||selected.media.length===1)return
  const dx=e.changedTouches[0].clientX-touch.clientX
  if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-touch.clientY))show(position+(dx<0?1:-1))
}

const portrait=$('.portrait video')
const toggle=$('.toggle')
let stopped=reduce.matches
function setPlaying(playing){
  if(playing)portrait.play().catch(()=>setPlaying(false))
  else portrait.pause()
  toggle.textContent=playing?'Ⅱ':'▶'
  toggle.setAttribute('aria-label',playing?'Pausar animação':'Reproduzir animação')
}
toggle.onclick=()=>{stopped=!portrait.paused;setPlaying(!stopped)}
const movieObserver=new IntersectionObserver(([entry])=>setPlaying(entry.isIntersecting&&!stopped))
movieObserver.observe(portrait)
reduce.addEventListener('change',()=>{
  stopped=reduce.matches
  movieObserver.disconnect()
  movieObserver.observe(portrait)
  buddy.style.rotate=''
  eyes.style.translate=''
  watchEntrances()
  highlight()
})
$('.petals').innerHTML=Array.from({length:12},(_,i)=>'<ellipse cx="70" cy="33" rx="17.5" ry="31.5" transform="rotate('+i*30+' 70 70)"/>').join('')
const eyes=$('.eyes')
document.addEventListener('pointermove',e=>{
  if(reduce.matches||scrollY>500)return
  const rect=buddy.getBoundingClientRect()
  const x=e.clientX-rect.x-rect.width/2,y=e.clientY-rect.y-rect.height/2
  const d=Math.max(100,Math.hypot(x,y))
  eyes.style.translate=(6*x/d)+'px '+(6*y/d)+'px'
})
render()
const layoutObserver=new ResizeObserver(resize)
layoutObserver.observe(bar)
layoutObserver.observe(work)
layoutObserver.observe($('main'))
window.addEventListener('resize',resize)
let frame
window.addEventListener('scroll',()=>{
  if(!frame)frame=requestAnimationFrame(()=>{
    frame=null
    highlight()
  })
},{passive:true})
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
