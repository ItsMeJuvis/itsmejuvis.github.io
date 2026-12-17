// Cada ilustração é articulada em SVG. A linha de apoio fica em y = 0.
const monsters = (()=>{
  const models={
    campanhas:['right','kiwi'],filmes:['left','polvo'],
    pdv:['right','azul'],'redes-sociais':['left','amora']
  }
  const arms=new Map()
  const clamp=t=>Math.max(0,Math.min(1,t))
  function ramp(a,b,t){
    const u=clamp((t-a)/(b-a))
    return u*u*(3-2*u)
  }
  const path=(node,d)=>node.setAttribute('d',d)
  const move=(node,transform)=>node.setAttribute('transform',transform)
  const range=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')

  function paw(){
    return `
      <g class="knuckles">${range(3,i=>`
        <g transform="translate(${(i-1)*38} 0)">
          <g class="digit">
            <path fill="var(--claw)" d="M-11 38C-11 18 -6 0 6 0C11 0 5 9 10 18Q15 28 11 39Z"/>
            <path fill="var(--nail)" d="M-11 32Q-9 10 3 2Q-4 18 2 32Z"/>
            <path d="M-18 59Q-23 32 -13 24Q-1 16 11 23Q20 28 17 58Z"/>
            <path fill="var(--light)" d="M-14 40Q-15 25 -4 25Q-1 26 -6 31L-11 41Z"/>
          </g>
        </g>`).trim()}
      </g>
      <g class="thumb">
        <path fill="var(--claw)" d="M49 51Q56 24 78 22Q82 22 78 27Q72 32 68 51Z"/>
        <path d="M26 73Q40 52 50 42C65 27 81 44 69 62Q50 96 24 91Z"/>
        <path fill="var(--shade)" d="M43 83Q70 63 71 50Q79 67 43 90Z"/>
      </g>
      <path d="M-46 41Q-5 30 47 39Q65 67 47 87L53 88Q44 100 19 105L24 111Q7 113 -17 104Q-44 97 -48 84L-63 87L-53 72Q-66 69 -68 61L-53 62L-61 47L-50 51Z"/>
      <path fill="var(--shade)" d="M-58 72L-44 66L-49 77Q-35 92 -8 97L-15 101L10 106L6 102Q32 101 49 90Q42 102 19 105L24 111Q9 113 -17 106Q-39 99 -49 83L-63 87L-53 72Z"/>
      <path fill="var(--light)" d="M-40 57Q-36 39 -5 40Q18 37 33 53L40 52L35 60Q43 89 6 94L-4 99L-7 93Q-40 93 -36 66L-46 61Z"/>
      <g class="expression">
        <g fill="#282045" class="eyes-open">
          <ellipse cx="-17" cy="64" rx="5.6" ry="8.5"/><ellipse cx="16" cy="64" rx="5.6" ry="8.5"/>
          <g fill="#fff"><circle cx="-18" cy="61" r="2"/><circle cx="15" cy="61" r="2"/></g>
        </g>
        <path class="eyes-shut" fill="none" stroke="#282045" stroke-linecap="round" stroke-width="4" d="M-23 60L-13 65L-24 68M22 60L12 65L23 68"/>
        <g fill="#ff827a"><ellipse cx="-26" cy="73" rx="6" ry="3.5"/><ellipse cx="25" cy="73" rx="6" ry="3.5"/></g>
        <path fill="#282045" d="M-11 74Q-1 79 11 74C11 88 -10 89 -11 74Z"/>
        <path fill="#fff" d="M1 76L7 75L5 81Z"/>
      </g>`
  }

  function zombie(){
    return `
      <g class="thumb">
        <path stroke="#f8c56d" stroke-width="12" d="M54 55L73 33"/>
        <path fill="#ffe5a7" d="M51 47L65 32C59 15 79 13 78 26C92 24 86 43 73 38L59 54Z"/>
        <path d="M23 70L56 39L72 55L36 92Z"/>
      </g>
      ${range(4,i=>`
        <g transform="translate(${(i-1.5)*27} 0)">
          <g class="digit">
            ${i===0?'<path fill="#ffe5a7" d="M-12 21H1L8 45H-4Z"/><path d="M-17 24L-21 7Q-21 1 -12 0H-6Q1 0 1 11L2 20ZM-9 35L10 30L15 69L-5 69Z"/>':
              '<path d="M-11 71L-14 25L-12 8Q-12 0 -3 0H4Q13 0 12 12L9 29L13 66Z"/><path fill="var(--light)" d="M-14 25L-12 8Q-12 3 -6 1L-7 25L-4 61L-11 62Z"/><path fill="var(--shade)" d="M-2 23L7 21L6 25L-1 26Z"/>'}
          </g>
        </g>`)
      }
      <path d="M-44 57L-32 49L4 53L50 49L46 84L17 111L17 122L-32 115L-30 104L-45 87Z"/>
      <path fill="var(--light)" d="M-45 56L-35 57L-34 84L-17 105L-26 114L-30 104L-45 87Z"/>
      <path fill="var(--shade)" d="M48 72L46 85L17 111L17 122L3 121L8 103Z"/>
      <g fill="var(--light)">
        <ellipse cx="-14" cy="72" rx="12" ry="15"/>
        <ellipse cx="8" cy="65" rx="6" ry="8"/>
        <ellipse cx="15" cy="85" rx="10" ry="13"/>
        <circle cx="-4" cy="93" r="5"/>
      </g>
      <g transform="rotate(-13 0 81)">
        <path stroke="#193357" stroke-width="3" fill="none" stroke-linecap="round" d="M-14 83Q-6 92 3 83"/>
        <g fill="#193357" class="eyes-open"><ellipse cx="-14" cy="71" rx="4" ry="6"/><ellipse cx="8" cy="70" rx="4" ry="6"/></g>
        <path class="eyes-shut" d="M-19 71Q-14 65 -9 71M3 70Q8 64 13 70" fill="none" stroke="#193357" stroke-width="3.6" stroke-linecap="round"/>
      </g>`
  }

  // A curva do tentáculo se abre para apoiar a divisória.
  function tentacle(){
    return `
      <g class="spines" fill="#e94646">${range(7,()=>'<path d="M-10 5Q-4 -14 2 -16Q6 -16 11 5Z"/>')}</g>
      <path class="tentacle-body"/>
      <path class="underside" fill="var(--light)"/>
      <g class="cups">${range(10,()=>'<g><circle r="10" fill="#ffcf39"/><ellipse cy="2" rx="6.8" ry="5.5" fill="#f6971c"/><ellipse cy="3" rx="4.3" ry="3.4" fill="#fff098"/></g>')}</g>
      <g class="freckles" fill="#ec6432">${range(5,()=>'<circle r="4.7"/>')}</g>`
  }

  // Amostra a linha central de um membro e a normal de cada ponto.
  // Assim, marcas, espinhos e ventosas giram junto com a curva.
  function curve(points,width,steps=24){
    const [a,b,c,d]=points, samples=[]
    for(let i=0;i<=steps;i++){
      const t=i/steps,u=1-t
      const coord=j=>a[j]*u**3+3*b[j]*u*u*t+3*c[j]*u*t*t+d[j]*t**3
      const tangent=j=>(b[j]-a[j])*u*u+2*(c[j]-b[j])*u*t+(d[j]-c[j])*t*t
      const angle=Math.atan2(tangent(1),tangent(0))
      const x=coord(0),y=coord(1),r=width(t)
      samples.push({
        point:k=>[x-Math.sin(angle)*r*k,y+Math.cos(angle)*r*k],
        place:(k,s=1)=>`translate(${x-Math.sin(angle)*r*k} ${y+Math.cos(angle)*r*k}) rotate(${angle*180/Math.PI}) scale(${s})`
      })
    }
    return samples
  }
  function ribbon(points,a,b,press=0){
    const edge=k=>points.map(p=>{
      let [x,y]=p.point(k)
      if(press && y<32)y=Math.max(0,y-press*5*(1-ramp(14,32,y)))
      return x.toFixed(1)+','+y.toFixed(1)
    })
    return 'M'+edge(a).join('L')+'L'+edge(b).reverse().join('L')+'Z'
  }
  function bendTentacle(arm,root,stretch,pressure,gap,leave){
    const crest=150+7*stretch
    const base=curve([[-40,root],[53,root+64*(1-stretch)],[64,20+gap],[crest,20+gap]],
      t=>20+14*(1-ramp(0,.84,t)),32)
    const curl=curve([[crest,20+gap],[193+18*pressure,20+gap],[202+16*pressure,41+gap],[201+13*pressure,62+gap]],
      t=>20-8*t*t,14)
    const tip=curve([[201+13*pressure,62+gap],[198+10*pressure,98+gap],[147-12*leave,91+gap],[173-24*leave,57+gap+16*pressure]],
      t=>12-11.1*t,16)
    const points=[...base,...curl.slice(1),...tip.slice(1)]
    path(arm.skin,ribbon(points,-1,1,pressure))
    path(arm.shade,ribbon(points,.43,1.02))
    arm.spines.forEach((el,i)=>{
      const p=points[[4,8,12,16,20,44,51][i]]
      move(el,p.place(-.95,i>4 ? .55 : .74))
    })
    arm.cups.forEach((el,i)=>{
      const p=points[[9,13,17,21,25,29,33,38,44,51][i]]
      move(el,p.place(1.02,1.05-.058*i))
    })
    arm.dots.forEach((el,i)=>move(el,points[[9,12,22,25,41][i]].place(i%2?-.18:-.44,i%2?.62:1)))
  }

  function bendPaw(arm,root,stretch,pressure,gap,leave,brace){
    const blue=arm.tone==='azul'
    const angle=(1-pressure)*(18*(1-leave)-22*leave)
    const a=angle*Math.PI/180
    const sx=1+.09*brace-.04*stretch,sy=.98-.17*brace+.09*stretch
    const cx=141,dx=-13*sx,dy=(blue?90:78)*sy
    const wrist=[cx+dx*Math.cos(a)-dy*Math.sin(a),gap+dy*Math.cos(a)+dx*Math.sin(a)]
    const elbow=146-24*stretch+7*brace
    const spine=curve([[-40,root],[43,root+32*(1-stretch)],[74,elbow],wrist],
      t=>blue?30-9*t:36-7*t+3*Math.sin(t*7))
    path(arm.skin,ribbon(spine,-1,1))
    path(arm.shade,ribbon(spine,.57,1.01))
    move(arm.mark,spine[12].place(-.08,blue ? .8 : 1))
    move(arm.palm,`translate(${cx} ${gap}) rotate(${angle}) scale(${sx} ${sy})`)
    move(arm.thumb,`rotate(${(1-pressure)*(24-45*leave)-7*brace} 39 70)`)
    arm.fingers.forEach((finger,i)=>{
      const tilt=(i-(blue?1.5:1))*(1-pressure)*(14+10*leave)
      const flex=(1-pressure)*(.13+.12*Math.sin(i+leave*3))
      move(finger,`translate(0 53) rotate(${tilt}) scale(1 ${1-flex}) translate(0 -53)`)
    })
    arm.palm.classList.toggle('effort',brace>.62)
  }

  function attach(section){
    const model=models[section.id]
    if(!model)return
    const [side,tone]=model,octopus=tone==='polvo'
    const strip=document.createElement('div')
    strip.className='lift '+side+' '+tone
    strip.setAttribute('aria-hidden','true')
    strip.innerHTML=`
      <svg class="divider"><path/><path class="contact-line"/></svg>
      <svg class="monster" viewBox="0 0 240 220">
        ${octopus?tentacle():`
          <path class="forearm"/>
          <path class="underside" fill="var(--shade)"/>
          <g class="mark">
            <ellipse cx="-5" cy="-7" rx="14" ry="12" fill="var(--patch)"/>
            <g fill="var(--shade)"><ellipse cx="15" cy="7" rx="8" ry="6"/><circle cx="-11" cy="13" r="4.3"/></g>
            <path fill="none" stroke="var(--claw)" stroke-width="4" stroke-linecap="round" d="M-11 -10L-7 -4M-4 -12L0 -6"/>
          </g>
          <g class="palm">${tone==='azul'?zombie():paw()}</g>`}
        <g class="splash" fill="none" stroke-linecap="round" stroke-width="6">
          <path d="M106 -15L92 -28M143 -22L146 -42M178 -14L193 -26"/>
        </g>
      </svg>`
    section.append(strip)
    const get=s=>strip.querySelector(s),many=s=>Array.from(strip.querySelectorAll(s))
    arms.set(section,{
      strip,side,tone,section,title:section.querySelector('h2'),
      line:get('.divider path'),accent:get('.contact-line'),drawing:get('.monster'),
      skin:get('.tentacle-body,.forearm'),shade:get('.underside'),splash:get('.splash'),
      mark:get('.mark'),palm:get('.palm'),thumb:get('.thumb'),fingers:many('.digit'),
      spines:many('.spines path'),cups:many('.cups g'),dots:many('.freckles circle')
    })
  }
  function resize(work){
    const {left,width}=work.getBoundingClientRect()
    for(const arm of arms.values()){
      const available=width+left-arm.title.offsetWidth-5
      const space=arm.section.querySelector('.grid').offsetTop
      const size=Math.max(0,Math.floor(Math.min(252,Math.max(108,innerWidth*.138),available,space*1.22)))
      arm.size=size
      arm.edge=left
      arm.end=left+width
      arm.above=arm.section.previousElementSibling.querySelector('.grid')
      arm.strip.style.setProperty('--size',size+'px')
      arm.strip.style.insetInline=-left+'px'
    }
  }
  function reset(arm){
    if(!arm.active)return
    arm.active=false
    arm.section.classList.remove('pushing')
    arm.title.style.translate=''
    arm.above.style.translate=''
  }
  function draw(arm,p,span){
    if(p<=0 || p>=1 || !arm.size)return reset(arm)
    if(!arm.active){
      arm.active=true
      arm.section.classList.add('pushing')
    }
    const {edge,size,side}=arm,unit=size/240
    const leave=ramp(.72,.97,p),reach=ramp(.015,.205,p)*(1-ramp(.795,.985,p))
    const pressure=ramp(.16,.27,p)*(1-ramp(.735,.855,p))
    // Durante o impulso a extremidade do braço fica fixa na tela.
    // A mão permanece na divisória, e o cotovelo abre pela distância rolada.
    const distance=(p-.51)*span/unit
    const travel=Math.min(115,span*.31/unit)
    const anchor=clamp(.5+distance/travel)
    const extension=ramp(.36,.66,p)
    const stretch=.42*anchor+.58*extension
    const brace=ramp(.25,.34,p)*(1-ramp(.34,.52,p))
    const lift=pressure*(3-10*brace+30*extension)
    const gap=(1-pressure)*(42+8*leave)
    const root=42+travel*anchor+lift+(22-24*leave)*(1-pressure)
    const rise=unit*lift
    const left=edge-Math.max(0,edge-size*.28)*reach
    const flat=size*.89
    path(arm.line,pressure?`M${left} ${-rise}H${flat}C${size*1.15} ${-rise} ${size*1.23} 0 ${size*1.63} 0H${arm.end}`:`M${left} 0H${arm.end}`)
    path(arm.accent,`M${size*.34} ${-rise}H${flat}`)
    arm.accent.style.opacity=pressure
    arm.drawing.style.transform=`translate(${(reach-1)*size}px,${-rise}px)`
    const shift=side==='left'?Math.max(0,reach*size-edge):0
    arm.title.style.translate=`${shift}px ${-rise*.48}px`
    arm.above.style.translate=`0 ${-rise}px`
    if(arm.tone==='polvo')bendTentacle(arm,root,stretch,pressure,gap,leave)
    else bendPaw(arm,root,stretch,pressure,gap,leave,brace)
    const pop=Math.max(1-Math.abs(p-.29)/.076,1-Math.abs(p-.60)/.112,0)
    arm.splash.style.opacity=pop
    move(arm.splash,`translate(143 0) scale(${.62+.38*pop}) translate(-143 0)`)
  }
  function update(sections,tops,offset,enabled){
    const span=Math.max(1,innerHeight-offset)
    sections.forEach((section,i)=>{
      const arm=arms.get(section)
      if(arm)draw(arm,enabled?(innerHeight-tops[i])/span:0,span)
    })
  }
  return {attach,resize,update,clear:()=>arms.clear()}
})()
