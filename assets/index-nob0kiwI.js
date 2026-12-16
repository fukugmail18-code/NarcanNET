var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=[`#3EE6CF`,`#89CFF0`,`#FFD43B`,`#FF7A1F`,`#FF4FA8`];function r(e,t,{quiet:r}){let i=document.createElement(`div`);i.className=`r2r-boxes`,i.innerHTML=`
    <div class="r2r-side r2r-left">
      <section class="r2r-box r2r-vital" data-kind="spo2"><span class="r2r-lens"></span><h3>Oxygen <small>SpO₂ %</small></h3><p class="r2r-num">--</p><canvas></canvas><p class="r2r-state"></p></section>
      <section class="r2r-box r2r-vital" data-kind="bpm"><span class="r2r-lens"></span><h3>Heart rate <small>BPM</small></h3><p class="r2r-num">--</p><canvas></canvas><p class="r2r-state"></p></section>
    </div>
    <div class="r2r-side r2r-right">
      <section class="r2r-box r2r-voices"><span class="r2r-lens"></span><h3>AI voice</h3><div class="r2r-rows"></div></section>
      <section class="r2r-box r2r-steps"><span class="r2r-lens"></span><h3>Nurse · step by step</h3><ol></ol></section>
    </div>`,e.append(i);let a=[...i.querySelectorAll(`.r2r-vital`)].map(e=>({el:e,from:t.querySelector(`.vital.${e.dataset.kind}`)})),o=i.querySelector(`.r2r-rows`),s=i.querySelector(`.r2r-steps ol`);function c(){for(let{el:e,from:t}of a){if(!t)continue;e.querySelector(`.r2r-num`).textContent=t.querySelector(`.vital-num`)?.textContent??`--`,e.querySelector(`.r2r-state`).textContent=t.querySelector(`.vital-state`)?.textContent??``,e.classList.toggle(`out`,t.classList.contains(`out`));let n=t.querySelector(`.vital-trace`),r=e.querySelector(`canvas`);if(!n?.width)continue;let i=r.clientWidth,a=r.clientHeight;r.width!==Math.round(i*2)&&(r.width=Math.round(i*2),r.height=Math.round(a*2));let o=r.getContext(`2d`);o.clearRect(0,0,r.width,r.height),o.drawImage(n,0,0,r.width,r.height)}let e=[...t.querySelectorAll(`.ai-row`)].map(e=>[e.className,e.querySelector(`strong`)?.textContent,e.querySelector(`.ai-said`)?.textContent]).map(([e,t,n])=>`<p class="${e}"><strong>${t}</strong>${n??``}</p>`).join(``);o.innerHTML!==e&&(o.innerHTML=e);let r=[...t.querySelectorAll(`.route-steps li`)].map((e,t)=>`<li class="${e.className}" style="--step:${n[t%n.length]}">${e.textContent}</li>`).join(``);s.innerHTML!==r&&(s.innerHTML=r)}let l=0,u=0,d=()=>{c(),l=requestAnimationFrame(d)};return r?(c(),u=setInterval(c,500)):d(),()=>{cancelAnimationFrame(l),clearInterval(u),i.remove()}}var i=`That didn't go through. Nothing was saved. Please try again.`,a=`We didn't hear back, so this may not have gone through. Please try again.`,o=15e3,s=e=>{try{return new URL(e).protocol===`https:`?e:null}catch{return null}};function c(e,t,{label:n,thanks:r},c){let l=e.querySelector(`[type=submit]`),u=e.querySelector(`[role=status]`),d=s(t);if(!d)return;e.querySelector(`fieldset`).disabled=!1,e.querySelector(`.soon`)?.remove(),l.disabled=!1,l.textContent=n;let f=!1;e.addEventListener(`submit`,async t=>{if(t.preventDefault(),f||!e.reportValidity())return;f=!0,u.textContent=`Sending…`;let n=new AbortController,s,l=new Promise((e,t)=>{s=setTimeout(()=>{t(n),n.abort()},o)}),p=JSON.stringify(Object.fromEntries(new FormData(e)));try{let t=await Promise.race([l,c(d,{method:`POST`,headers:{"Content-Type":`application/json`},body:p,signal:n.signal})]);if(!t.ok)throw Error(`Form destination answered ${t.status}`);e.reset(),u.textContent=r}catch(e){u.textContent=e===n?a:i}finally{clearTimeout(s),f=!1}})}function l(e,{donateUrl:t,amounts:n}){let r=e.querySelector(`#donate`),i=e.querySelector(`#amounts`),a=s(t),o=n[Math.floor(n.length/2)];if(i.replaceChildren(...[...n,`other`].map(e=>{let t=document.createElement(`label`),n=document.createElement(`input`),r=document.createElement(`span`);return Object.assign(n,{type:`radio`,name:`amount`,value:String(e),defaultChecked:e===o}),r.textContent=e===`other`?`Other`:`$${e}`,t.append(n,r),e===50&&(t.classList.add(`crossed`),r.insertAdjacentHTML(`beforeend`,`<svg class="strike" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M4 27 C 22 21, 40 24, 58 17 S 88 12, 97 9"/><path d="M8 30 C 30 25, 55 23, 94 14"/></svg>`),t.insertAdjacentHTML(`beforeend`,`<span class="deal" aria-hidden="true">$.99</span>`),r.setAttribute(`aria-label`,`$50, now $.99`)),t})),!a)return;let c=()=>{let t=e.querySelector(`[name=amount]:checked`).value,n=e.querySelector(`[name=frequency]:checked`).value===`monthly`?`a month`:`once`;r.textContent=t===`other`?`Choose an amount to give ${n===`once`?`once`:`monthly`}`:`Give $${t} ${n}`};r.disabled=!1,e.querySelector(`#giving`).addEventListener(`change`,c),r.addEventListener(`click`,()=>window.open(a,`_blank`,`noopener`)),c()}function u(e,t){let n=e.querySelector(`#share`),r=e.querySelector(`#share-status`);n.hidden=!1,n.addEventListener(`click`,async()=>{let e=s(t)??location.href.split(`#`)[0];try{navigator.share?await navigator.share({title:`NarcanNet`,text:`It starts with one prescription.`,url:e}):(await navigator.clipboard.writeText(e),r.textContent=`Link copied.`)}catch(t){t.name!==`AbortError`&&(r.textContent=`Copy this link to share: ${e}`)}})}function d(e,t,n=(...e)=>fetch(...e)){l(e,t),c(e.querySelector(`#nurse-form`),t.nurseFormUrl,{label:`Join the N.U.R.S.E. list`,thanks:`You're on the list. We'll write when training and signups open.`},n),c(e.querySelector(`#bracelet-form`),t.braceletFormUrl,{label:`Join the bracelet waitlist`,thanks:`You're on the waitlist. We'll write when bracelets are ready.`},n),u(e,t.siteUrl)}var f=[{id:`claude`,name:`CLAUDE`,colour:`#FF7A1F`},{id:`gpt`,name:`GPT`,colour:`#22C55E`},{id:`neon`,name:`NEON`,colour:`#3B82F6`}],p=(e,t={},...n)=>{let r=document.createElement(e);for(let[e,n]of Object.entries(t))r.setAttribute(e,n);return r.append(...n),r};function m(e,{quiet:t}){let n=t=>e.querySelector(t),r=new Set,i=(e,t)=>{let n=setTimeout(()=>{r.delete(n),e()},t);r.add(n)},a=n(`.answer`),o=0,s=f.map((e,t)=>{let n=p(`button`,{type:`button`,class:`ai-pill ai-${e.id}`,style:`--ai:${e.colour}`,"aria-pressed":String(t===o)},e.name);return n.addEventListener(`click`,()=>{o=t,s.forEach((e,n)=>e.setAttribute(`aria-pressed`,String(n===t)))}),n}),c=f.map((e,t)=>p(`div`,{class:`ai-row ai-${e.id}`,style:`--ai:${e.colour}`},s[t],p(`p`,{class:`ai-said`},`Standing by.`)));a?.append(p(`div`,{class:`ai-head`,"aria-hidden":`true`},p(`span`,{class:`ai-brand`},`NarcanNET`),p(`span`,{class:`ai-dot`})),p(`div`,{class:`ai-rows`,role:`group`,"aria-label":`Which AI answers`,"aria-live":`polite`},...c),p(`div`,{class:`ai-slide`,"aria-hidden":`true`},p(`span`,{class:`ai-knob`}),p(`span`,{class:`ai-arrows`},`◂ ▸ ▸`)));let l=null;e.addEventListener(`console-say`,({detail:{text:e,you:n}})=>{if(n||!e)return;let r=o,a=c[r].querySelector(`.ai-said`);s.forEach((e,t)=>e.classList.toggle(`speaking`,t===r)),c.forEach((e,t)=>e.classList.toggle(`speaking`,t===r));let u=()=>{s[r].classList.remove(`speaking`),c[r].classList.remove(`speaking`)},d=l={};if(t.matches){a.textContent=e,i(u,1800);return}let f=0,p=()=>{l===d&&(f=Math.min(e.length,f+2),a.textContent=e.slice(0,f),f<e.length?i(p,22):i(u,900))};p()});let u=p(`span`,{class:`who-eta`},`--`),d=p(`span`,{class:`who-eta`},`0.9 mi`);n(`.route`)?.append(p(`div`,{class:`who`,role:`group`,"aria-label":`Nurse and overdose`},p(`div`,{class:`who-spot who-nurse`},p(`span`,{class:`who-ball`,"aria-hidden":`true`},`RN`),p(`span`,{class:`who-name`},`Nurse`),u),p(`div`,{class:`who-spot who-od`},p(`span`,{class:`who-ball`,"aria-hidden":`true`},`OD`),p(`span`,{class:`who-name`},`O.D.`),d)));let m=n(`.route-eta-value`),h=()=>{u.textContent=m?.textContent?.trim()&&m.textContent.trim()!==`--`?m.textContent.trim():`On call`};m&&new MutationObserver(h).observe(m,{childList:!0,characterData:!0,subtree:!0}),h();let g=(e,t,n={})=>p(`button`,{type:`button`,role:`switch`,class:`glass-switch`,"aria-checked":String(t),...n},p(`span`,{class:`switch-name`},e),p(`span`,{class:`switch-track`,"aria-hidden":`true`},p(`span`,{class:`switch-knob`}))),_=g(`Narcan doses`,!0),v=g(`Ready2Respond`,!1,{"aria-disabled":`true`,title:`Turns green once your thumbprint is read`});_.addEventListener(`click`,()=>_.setAttribute(`aria-checked`,String(_.getAttribute(`aria-checked`)!==`true`))),n(`.ready-body`)?.append(p(`div`,{class:`switches`},_,v));let y=()=>v.setAttribute(`aria-checked`,String(e.dataset.ready===`verified`));return new MutationObserver(y).observe(e,{attributes:!0,attributeFilter:[`data-ready`]}),y(),{stop(){r.forEach(clearTimeout)}}}var h=[[`Kensington`,`North Philly`],[`Fishtown`,`River Wards`],[`Port Richmond`,`River Wards`],[`Frankford`,`Northeast`],[`Germantown`,`Northwest`],[`Manayunk`,`Northwest`],[`Strawberry Mansion`,`North Philly`],[`Upper Darby`,`Delco`],[`Chester`,`Delco`],[`Media`,`Delco`],[`Darby`,`Delco`],[`Norwood`,`Delco`],[`Havertown`,`Delco`],[`Drexel Hill`,`Delco`],[`Center City`,`Downtown`],[`Point Breeze`,`South Philly`],[`Grays Ferry`,`South Philly`],[`West Philly`,`University City`],[`Hunting Park`,`North Philly`],[`Tioga`,`North Philly`],[`Olney`,`North Philly`],[`Ridley`,`Delco`],[`Folcroft`,`Delco`],[`Sharon Hill`,`Delco`],[`Lansdowne`,`Delco`],[`Yeadon`,`Delco`],[`Mayfair`,`Northeast`],[`Bridesburg`,`River Wards`],[`Roxborough`,`Northwest`],[`Brewerytown`,`North Philly`],[`Nicetown`,`North Philly`],[`Glenolden`,`Delco`],[`Collingdale`,`Delco`],[`Prospect Park`,`Delco`]],g=7,_=3,v=12,y={col:5,row:1},b=[[.9,10.2],[2.6,9.9]],x=[[2.6,9],[2.6,8],[1.6,8],[3.6,6],[3.6,5],[3.6,4],[4.6,4],[5,1]],S=2e3,C=360,w=250,T=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},E=`<svg viewBox="0 0 120 150" class="anon-figure" aria-hidden="true">
  <defs><linearGradient id="anon-fig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FE3FF"/><stop offset="1" stop-color="#3B82F6"/></linearGradient></defs>
  <g fill="none" stroke="url(#anon-fig)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M60 14c-12 0-20 9-20 22 0 9 3 16 8 21 3 3 7 5 12 5s9-2 12-5c5-5 8-12 8-21 0-13-8-22-20-22z"/>
    <path d="M50 60v10c0 3-2 5-5 6L26 83c-9 3-14 10-15 19l-3 40"/><path d="M70 60v10c0 3 2 5 5 6l19 7c9 3 14 10 15 19l3 40"/>
    <path d="M30 104l2 38M90 104l-2 38M42 92c6 5 12 7 18 7s12-2 18-7"/><path d="M34 128h52" stroke-dasharray="3 5" opacity=".6"/>
  </g>
  <g stroke="#9FE3FF" stroke-width="1" opacity=".55"><path d="M8 40h18M94 40h18M60 2v8"/><circle cx="60" cy="36" r="30" fill="none" stroke-dasharray="2 6"/></g>
</svg>`,D=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 10a6 6 0 0 1 12 0v3"/><path d="M9 10a3 3 0 0 1 6 0v4a6 6 0 0 1-1.5 4"/><path d="M12 10v5a7 7 0 0 1-2 4.5"/><path d="M6 13.5a9 9 0 0 0 1 4.5"/><path d="M18 16a8 8 0 0 1-1 3"/></svg>`;function O(e,{quiet:t,onFound:n,press:r,letGo:i}){let a=e.querySelector(`.block`),o=e.querySelector(`.philly`),s=document.createElement(`div`);s.className=`sentry`,s.innerHTML=`
    <p class="sentry-title" aria-hidden="true"><span class="sentry-dot"></span>AI Sentry Mode<small>Scanning every camera in Philadelphia and Delaware County</small></p>
    <div class="sentry-view"><div class="sentry-track"></div></div>
    <p class="sentry-status" role="status"></p>`,a.append(s);let c=s.querySelector(`.sentry-view`),l=s.querySelector(`.sentry-track`),u=s.querySelector(`.sentry-status`),d=`waiting`,f=[],p=null,m=null,O=new Set,k=new Set,A=()=>t.matches,j=(e,t)=>{let n=setTimeout(()=>{k.delete(n),e()},A()?0:t);k.add(n)},M=(e,t,n)=>{if(A())return Object.assign(e.style,t.at(-1)),null;let r=e.animate(t,{fill:`forwards`,...n});return O.add(r),r.finished.then(()=>O.delete(r),()=>O.delete(r)),r};function N(){let e=c.clientWidth,t=c.clientHeight,n=e<700,r=n?e*.72:Math.min(500,e*.36),i=r*.64,a=Math.max(14,r*.06);return{w:e,h:t,tw:r,th:i,gap:a,width:g*r+6*a,height:v*i+11*a,phone:n}}function P(e,t,n){let{tw:r,th:i,gap:a}=m;Object.assign(e.style,{left:`${t*(r+a)}px`,top:`${n*(i+a)}px`,width:`${r}px`,height:`${i}px`})}function F(e){let{tw:t,th:n,gap:r,w:i,h:a}=m,o=Math.max(-2,Math.min(2,(e.col*(t+r)+t/2-z.x)/(i*.6))),s=Math.max(-2,Math.min(2,(e.row*(n+r)+n/2-z.y)/(a*.75)));return`translateZ(${(-(Math.abs(o)**1.6)*t*.55-Math.abs(s)**1.6*n*.4).toFixed(1)}px) rotateY(${(-o*16).toFixed(2)}deg) rotateX(${(s*9).toFixed(2)}deg)`}function I(){l.style.transform=`translate3d(${(m.w/2-z.x).toFixed(1)}px, ${(m.h/2-z.y).toFixed(1)}px, 0)`;for(let e of f)e.tile.style.transform=F(e)}function L(e){return h.map((t,n)=>[T(n*7.3+e*31.1),t]).sort((e,t)=>e[0]-t[0]).map(e=>e[1])}function R(){m=N(),Object.assign(l.style,{width:`${m.width}px`,height:`${m.height}px`});let e=[];for(let t=0;t<_;t++){let n=L(t+1).filter(e=>e[0]!==`Kensington`&&e[0]!==`Fishtown`);if(t===0){let e=y.row*g+y.col;n.splice(e,0,[`Kensington`,`North Philly`]),n.splice(e+g,0,[`Fishtown`,`River Wards`])}e.push(...n.slice(0,28))}f=e.map(([e,t],n)=>{let r=n%g,i=Math.floor(n/g),a=String(n+1).padStart(2,`0`),o=document.createElement(`div`);return o.className=`sentry-tile`,o.style.setProperty(`--scan-delay`,`${(-T(n)*3.2).toFixed(2)}s`),o.style.setProperty(`--scan-time`,`${(2.4+T(n+9)*1.6).toFixed(2)}s`),o.innerHTML=`<canvas class="sentry-feed"></canvas><span class="sentry-glass"></span><span class="sentry-scan"></span>
        <span class="sentry-code">CAM-${a}<span class="sentry-long"> &nbsp;${t.toUpperCase()}</span></span><span class="sentry-live"><span class="sentry-long">AI SENTRY · </span>LIVE</span>
        <span class="sentry-name">${e}</span><span class="sentry-sub">${T(n+3)>.5?`No alerts`:`Clear`} · ${Math.round(2+T(n+5)*40)} people in view</span>`,P(o,r,i),l.append(o),{tile:o,col:r,row:i,name:e,feed:o.querySelector(`.sentry-feed`),fx:.12+T(n*3+1)*.76,fy:.15+T(n*3+2)*.7,zoom:.2+T(n*3+4)*.22}})}let z={x:0,y:0},ee=0,B=(e,t,n=1)=>`translate3d(${(m.w/2-e*n).toFixed(1)}px, ${(m.h/2-t*n).toFixed(1)}px, 0) scale(${n})`;function te(){d=`scanning`,R(),s.classList.add(`on`),u.textContent=`AI Sentry Mode: scanning every camera in Philadelphia and Delaware County.`;let{tw:e,th:t,gap:n}=m,r=f.find(e=>e.col===y.col&&e.row===y.row),i=([r,i])=>({x:r*(e+n)+e/2,y:i*(t+n)+t/2}),a=i([y.col,y.row]);if(A()){z=a,I(),V(r);return}let o=[i(b[1]),...x.slice(0,-1).map(i),a],l=performance.now(),p=S+o.length*610-w,h=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,g={...i(b[0])},_={x:0,y:0},v=n=>{let s=n-l,u;if(s<S){let e=i(b[0]),n=o[0],r=s/S;u={x:e.x+(n.x-e.x)*r,y:e.y+(n.y-e.y)*r+Math.sin(s/170)*t*.03}}else{let n=s-S,r=Math.min(o.length-1,Math.floor(n/610)),i=n-r*610,a=r===0?o[0]:o[r-1],c=r===0?o[0]:o[r],l=h(Math.min(1,i/C)),d=Math.sin(Math.min(1,i/610)*Math.PI)*.06*(1-l*.5),f=r===o.length-1&&i>C?0:1;u={x:a.x+(c.x-a.x)*(l+d)+Math.sin(s/97)*e*.012*f,y:a.y+(c.y-a.y)*(l+d)+Math.cos(s/113)*t*.015*f}}let d=(u.x-g.x)/e,f=(u.y-g.y)/t;_={x:_.x*.8+Math.max(-4,Math.min(4,d*60))*.2,y:_.y*.8+Math.max(-4,Math.min(4,f*60))*.2},c.style.transform=`rotateY(${_.x.toFixed(2)}deg) rotateX(${(-_.y).toFixed(2)}deg)`,g=u,z=u,I(),s<p+200?ee=requestAnimationFrame(v):(z=a,I(),c.style.transform=``,ee=0,V(r))};ee=requestAnimationFrame(v)}function V(e){d=`found`,u.textContent=`Overdose detected in Kensington.`,e.tile.classList.add(`alarm`),j(()=>ne(e),1900)}function ne(e){let t=f.find(t=>t.col===e.col&&t.row===e.row+1),{tw:a,th:o,gap:h}=m;M(e.tile,[{transform:e.tile.style.transform},{transform:`${e.tile.style.transform} translateY(${h/2}px)`}],{duration:420,easing:`cubic-bezier(.6,0,.4,1)`}),M(t.tile,[{transform:t.tile.style.transform},{transform:`${t.tile.style.transform} translateY(${-h/2}px)`}],{duration:420,easing:`cubic-bezier(.6,0,.4,1)`}),j(()=>{p=document.createElement(`div`),p.className=`sentry-merged`,p.innerHTML=`
        <section class="merged-anon">
          <header><span class="merged-tag">ANON USER</span><span class="merged-live">KENSINGTON · LIVE</span></header>
          <div class="merged-person">${E}
            <dl><div><dt>Age</dt><dd>34</dd></div><div><dt>DOB</dt><dd>10/10/1991</dd></div>
            <div><dt>Location</dt><dd>Kensington Ave &amp; E Allegheny Ave</dd></div>
            <div><dt>State</dt><dd class="merged-unresp">Unresponsive</dd></div></dl>
          </div>
        </section>
        <section class="merged-nurse">
          <header><span class="merged-tag nurse">NURSE · NaughtyNurse</span><span class="merged-live">NEAREST</span></header>
          <dl><div><dt>Narcan</dt><dd class="merged-doses">2 doses</dd></div><div><dt>Location</dt><dd>Tasker St &amp; S 9th St</dd></div>
          <div><dt>From O.D.</dt><dd>0.9 mi</dd></div><div><dt>Fingerprint</dt><dd class="merged-print-state">Not validated</dd></div></dl>
          <button type="button" class="merged-print" aria-label="Hold for one second to validate your fingerprint">${D}<span>Hold</span></button>
        </section>`;let g=m.phone?Math.max(a,m.w*.9):a;Object.assign(p.style,{left:`${parseFloat(e.tile.style.left)+(a-g)/2}px`,top:e.tile.style.top,width:`${g}px`,[m.phone?`minHeight`:`height`]:`${o*2+h}px`,transform:e.tile.style.transform}),p.classList.toggle(`phone`,m.phone),l.append(p),e.tile.classList.add(`gone`),t.tile.classList.add(`gone`),M(p,[{opacity:0,filter:`brightness(2)`},{opacity:1,filter:`none`}],{duration:450});let _=p.querySelector(`.merged-print`);_.addEventListener(`pointerdown`,e=>{e.preventDefault(),_.setPointerCapture?.(e.pointerId),r()}),_.addEventListener(`pointerup`,i),_.addEventListener(`pointercancel`,i),_.addEventListener(`keydown`,e=>{e.key!==` `&&e.key!==`Enter`||e.repeat||(e.preventDefault(),r())}),_.addEventListener(`keyup`,e=>{(e.key===` `||e.key===`Enter`)&&i()}),re(),n(),f.filter(n=>n!==e&&n!==t).forEach((e,t)=>M(e.tile,[{opacity:1},{opacity:0,transform:`${e.tile.style.transform} translateY(${60+T(t)*80}px) scale(.9)`}],{duration:700,delay:500+T(t+50)*500,easing:`cubic-bezier(.5,0,.75,0)`}));let v=c.getBoundingClientRect(),y=p.offsetWidth||a,b=p.offsetHeight||o*2,x=Math.min(1.25,v.height*.88/b,m.phone?v.width*.94/y:9),S=parseFloat(p.style.left)+y/2,C=parseFloat(p.style.top)+b/2,w=m.phone?S:S-m.w*.3/x;M(l,[{transform:getComputedStyle(l).transform},{transform:B(w,C,x)}],{duration:1400,delay:600,easing:`cubic-bezier(.3,.9,.3,1)`}),s.classList.add(`merged`),d=`merged`,u.textContent=`Overdose in Kensington. Nearest nurse: 0.9 miles away. Hold the fingerprint pad to respond.`},440)}function re(){if(!p)return;let t=e.querySelector(`.glass-switch`)?.getAttribute(`aria-checked`)!==`false`;p.querySelector(`.merged-doses`).textContent=t?`2 doses`:`None`;let n=e.dataset.ready||`idle`,r=n===`verified`;p.querySelector(`.merged-print-state`).textContent=r?`Validated`:n===`scanning`?`Reading…`:`Not validated`,p.classList.toggle(`verified`,r),p.querySelector(`.merged-print span`).textContent=r?`Ready`:n===`scanning`?`Reading`:`Hold`}let ie=new MutationObserver(re);ie.observe(e,{attributes:!0,attributeFilter:[`data-ready`,`aria-checked`],subtree:!0});let H=0;function U(){if(!f.length||!o.width)return;let e=o.width,t=o.height,{tw:n,th:r,gap:i,w:a,h:s}=m,c=f.filter(e=>!e.tile.classList.contains(`gone`)&&Math.abs(e.col*(n+i)+n/2-z.x)<a/2+n&&Math.abs(e.row*(r+i)+r/2-z.y)<s/2+r);if(!c.length)return;let l=A()?c.length:Math.min(c.length,10);for(let n=0;n<l;n++){let r=c[(H+n)%c.length],i=r.feed,a=i.clientWidth,s=i.clientHeight;if(!a||!s)continue;let l=Math.min(2,window.devicePixelRatio||1);i.width!==Math.round(a*l)&&(i.width=Math.round(a*l),i.height=Math.round(s*l));let u=e*r.zoom,d=s/a*u,f=Math.max(0,Math.min(e-u,r.fx*e-u/2)),p=Math.max(0,Math.min(t-d,r.fy*t-d/2));i.getContext(`2d`).drawImage(o,f,p,u,d,0,0,i.width,i.height)}H+=l}return{update(e,t){d===`waiting`&&t>=.095&&te(),d!==`waiting`&&U()},get mode(){return d},stop(){cancelAnimationFrame(ee),O.forEach(e=>e.cancel()),k.forEach(clearTimeout),ie.disconnect(),s.remove()}}}var k=[[-.5,0],[-.29,0],[-.19,.64],[-.06,-.64],[.06,1],[.16,-.36],[.23,0],[.5,0]],A=300,j=110,M=90,N=e=>{let t=Math.sin(e*127.1+3.7)*43758.5453;return(t-Math.floor(t))*2-1};function P({width:e,height:t,seconds:n,strength:r,irregular:i}){let a=t/2,o=n*M,s=[[0,a]];for(let t=Math.floor((-o-A)/A);t*A+o<e+A;t++){let n=t*A+o+i*N(t)*190*.45,c=r*(1-i*.5*Math.abs(N(t+50)));for(let[t,r]of k){let i=n+t*j;i>0&&i<e&&s.push([i,a-r*c*a*.95])}}return s.push([e,a]),s}var F=e=>{let t=Math.sin(e*91.7+1.3)*43758.5453;return t-Math.floor(t)},I={width:1.5,depth:1.7,height:3.3,gap:.05},L=2.7;function R({across:e=7,down:t=8}={}){let n=3*I.width+2*I.gap,r=2*I.depth+I.gap,i=n+L,a=r+L,o=[],s=[],c=[];for(let c=0;c<t;c++)for(let l=0;l<e;l++){let u=(l-(e-1)/2)*i,d=(c-(t-1)/2)*a;s.push({x:u,z:d,w:n,d:r});let f=c*e+l,p=F(f+3)>.5?Math.floor(F(f*5+1)*3*2):-1;for(let e=0;e<6;e++){let t=e%3,n=Math.floor(e/3);o.push({x:u+(t-1)*(I.width+I.gap),z:d+(n-.5)*(I.depth+I.gap),col:l*3+t,row:c*2+n,variant:Math.floor(F(f*7+e*3)*4),beacon:e===p})}}for(let n=0;n<=e;n++)c.push({along:`z`,at:(n-e/2)*i,length:t*a});for(let n=0;n<=t;n++)c.push({along:`x`,at:(n-t/2)*a,length:e*i});return{homes:o,blocks:s,streets:c}}function z({x:e,z:t},n){let r=.1+.42*Math.min(1,Math.hypot(e,t)/18)+.14*F(e*3.1+t*7.7),i=Math.min(1,Math.max(0,(n-r)/.34));return i*i*(3-2*i)}var ee=(e,t,n)=>Math.min(1,Math.max(0,(n-e)/(.8*Math.min(t,n))));function B({code:e,metaKey:t,altKey:n,ctrlKey:r,shiftKey:i}){return r||i||t===n?null:e===`KeyO`?`raise`:e===`KeyJ`?`sink`:null}var te=.1;function V({x0:e,x1:t,z0:n,z1:r},i,a,o=!1){let s=t-e-2*i,c=r-n-2*i,l=Math.PI*i/2,u=2*(s+c)+4*l,d=[[e+i,n,s],[t,n+i,c],[t-i,r,s],[e,r-i,c]],f=(a%1+1)%1,p=(o?1-f:f)*u;for(let e=0;e<4;e++){let t=e*Math.PI/2,[n,r,a]=d[e],s=o?Math.PI:0;if(p<=a)return{x:n+Math.cos(t)*p,z:r+Math.sin(t)*p,angle:t+s};if(p-=a,p<=l||e===3){let e=Math.min(p,l)/i,o=n+Math.cos(t)*a-Math.sin(t)*i,c=r+Math.sin(t)*a+Math.cos(t)*i;return{x:o+Math.sin(t+e)*i,z:c-Math.cos(t+e)*i,angle:t+e+s}}p-=l}}var ne=.55,re=[{kind:`police`,x:[2,4],z:[3,5],from:0,back:!1},{kind:`police`,x:[3,5],z:[4,6],from:.2,back:!0},{kind:`police`,x:[3,5],z:[2,4],from:.4,back:!1},{kind:`hooptie`,paint:`#6B1FB0`,rim:`#E9EDF2`,x:[3,5],z:[3,5],from:.6,back:!1},{kind:`hooptie`,paint:`#0B8F3A`,rim:`#FFC94A`,x:[2,4],z:[4,6],from:.8,back:!0},{kind:`hooptie`,paint:`#E0A400`,rim:`#E9EDF2`,x:[2,4],z:[2,4],from:.68,back:!0},{kind:`hooptie`,paint:`#0E6FD6`,rim:`#FFC94A`,x:[4,6],z:[3,5],from:.6,back:!0},{kind:`hooptie`,paint:`#C4122F`,rim:`#E9EDF2`,x:[1,3],z:[4,6],from:.68,back:!1}];function ie({streets:e},t,n){let r=e.filter(e=>e.along===`z`).map(e=>e.at),i=e.filter(e=>e.along===`x`).map(e=>e.at),a=t.back?-.55:ne;return V({x0:r[t.x[0]]+a,x1:r[t.x[1]]-a,z0:i[t.z[0]]+a,z1:i[t.z[1]]-a},t.back?1.2:.5,t.from+n/56,t.back)}function H({blocks:e}){let t=[];return e.forEach((e,n)=>{if(Math.hypot(e.x,e.z)>15)return;let r=F(n*3+2)>.68,i=r?2:3;for(let a=0;a<i;a++)t.push({block:e,standing:r,from:(a+.15+.5*F(n*11+a))/i,back:F(n+5)>.5,stoop:r?.75+.35*F(n+a*7):.12+.3*F(n*5+a),shade:F(n*13+a*29)})}),t}function U({block:e,from:t,back:n,standing:r},i){let a=.14;return V({x0:e.x-e.w/2-a,x1:e.x+e.w/2+a,z0:e.z-e.d/2-a,z1:e.z+e.d/2+a},.1,t+(r?0:i/75),n)}function ae(e){let t=(e%1+1)%1;return Math.exp(-(((t-.18)/.11)**2))+.32*Math.exp(-(((t-.5)/.09)**2))}function W({width:e,height:t,seconds:n,bpm:r=72,pulseWidth:i=140}){let a=n*r/60,o=[];for(let n=0;n<=e;n+=3){let e=ae(n/i+a);o.push([n,t*.85-e*t*.65])}return o}function oe(e,t){return Number.isFinite(t)?e===`bpm`?t<50?`Low`:t>120?`High`:`Normal`:t<90?`Hypoxemia`:t<95?`Low`:`Normal`:`No reading`}var G={idle:{alert:`alerted`},alerted:{press:`scanning`,fallback:`verified`},scanning:{release:`alerted`,held:`verified`},verified:{}};function se(e,t){return t===`reset`?`idle`:G[e]?.[t]??e}var ce={points:[[34,168],[134,168],[134,92],[262,92]],steps:[{text:`Head east on Tasker St`,miles:.3},{text:`Turn left onto S 9th St`,miles:.25},{text:`Turn right onto Wharton St`,miles:.35}],arrive:`Arrive: Wharton St & S 7th St`,seconds:240},le=e=>e.slice(1).map(([t,n],r)=>Math.hypot(t-e[r][0],n-e[r][1]));function ue(e,t){let n=le(e),r=n.reduce((e,t)=>e+t,0),i=Math.min(1,Math.max(0,t))*r;for(let t=0;t<n.length;t++){if(i<=n[t]||t===n.length-1){let r=n[t]?Math.min(1,i/n[t]):0,[a,o]=e[t],[s,c]=e[t+1];return{at:[a+(s-a)*r,o+(c-o)*r],step:t,angle:Math.atan2(c-o,s-a)*180/Math.PI}}i-=n[t]}return{at:e[0],step:0,angle:0}}function de(e,t){return e<=0?`Arrived`:`${e<60?`Under 1 min`:`${Math.ceil(e/60)} min`} · ${t.toFixed(1)} mi`}function fe(e,t,n){return e.slice(t).reduce((e,t,r)=>e+(r===0?t.miles*(1-n):t.miles),0)}var K=[[/narcan|naloxone|spray|dose/i,`Call 911 first. Lay them on their back, tilt the head, and spray one dose into one nostril. No response in 2 to 3 minutes? Give a second dose in the other nostril with a new device.`],[/breath|breathing|rescue/i,`If they are not breathing, call 911 and give Narcan. Then give rescue breaths if you are trained. Stay with them.`],[/side|recovery|position/i,`Once they are breathing, roll them onto their side, top knee bent, so they cannot choke. Stay until help arrives.`],[/where|route|direction|eta|far/i,`Your route is in the panel beside this one. Follow the next turn at the top.`]],pe=e=>K.find(([t])=>t.test(e))?.[1]??`This is a demo: when ANON is live it will answer here. In an emergency, call 911.`,me=[[`none`,`None`],[`mesh`,`Perforated mesh`],[`brushed`,`Brushed metal`],[`carbon`,`Carbon fibre`],[`weave`,`Fabric weave`],[`denim`,`Denim twill`],[`diamond`,`Diamond plate`],[`stripes`,`Pinstripe`],[`grain`,`Grain`],[`glass`,`Liquid glass`]],he={c1:`#1A1A7A`,c2:`#1E1E28`,split:`solid`,angle:90,position:50,size:30,soft:10,material:`none`,strength:50,scale:12,dot:30},q=(e,t,n)=>Math.min(n,Math.max(t,Number.isFinite(+e)?+e:t)),ge=(e,t)=>`rgb(${e} / ${Math.round(q(t,0,1)*1e3)/1e3})`;function J({c1:e,c2:t,split:n,angle:r,position:i,size:a,soft:o}){let s=q(i,0,100),c=q(a,0,100),l=q(o,0,100)/2;if(n===`two-tone`)return`linear-gradient(${r}deg, ${e} ${q(s-l,0,100)}%, ${t} ${q(s+l,0,100)}%)`;if(n===`center`){let n=q(s-c/2,0,100),i=q(s+c/2,0,100);return`linear-gradient(${r}deg, ${e} ${q(n-l,0,100)}%, ${t} ${n}%, ${t} ${i}%, ${e} ${q(i+l,0,100)}%)`}return n===`spot`?`radial-gradient(circle at ${s}% 50%, ${t} ${c}%, ${e} ${q(c+l*2,0,100)}%)`:`linear-gradient(${e}, ${e})`}function Y({material:e,strength:t,scale:n,dot:r=30}){let i=q(t,0,100)/100,a=Math.round(q(n,2,200)),o=e=>`${Math.max(1,Math.round(e))}px`;switch(e){case`glass`:return[[`linear-gradient(180deg, ${ge(`255 255 255`,.1+i*.12)} 0%, ${ge(`255 255 255`,.04)} 26%, transparent 70%, ${ge(`255 255 255`,.03+i*.06)} 100%)`,`auto`]];case`mesh`:return[[`radial-gradient(circle, ${ge(`0 0 0`,i)} ${q(r,1,90)}%, transparent ${q(r,1,90)+4}%)`,`${o(a)} ${o(a)}`]];case`brushed`:return[[`repeating-linear-gradient(90deg, ${ge(`255 255 255`,i*.35)} 0 1px, ${ge(`0 0 0`,i*.25)} 1px 2px, transparent 2px 3px)`,`auto`]];case`carbon`:return[[`linear-gradient(45deg, ${ge(`0 0 0`,i)} 25%, transparent 25% 75%, ${ge(`0 0 0`,i)} 75%)`,`${o(a)} ${o(a)}`],[`linear-gradient(45deg, ${ge(`255 255 255`,i*.18)} 25%, transparent 25% 75%, ${ge(`255 255 255`,i*.18)} 75%)`,`${o(a)} ${o(a)}`]];case`weave`:return[[`repeating-linear-gradient(0deg, ${ge(`255 255 255`,i*.22)} 0 ${o(a/4)}, transparent ${o(a/4)} ${o(a/2)})`,`auto`],[`repeating-linear-gradient(90deg, ${ge(`0 0 0`,i*.3)} 0 ${o(a/4)}, transparent ${o(a/4)} ${o(a/2)})`,`auto`]];case`denim`:return[[`repeating-linear-gradient(45deg, ${ge(`255 255 255`,i*.25)} 0 1px, transparent 1px ${o(a/3)})`,`auto`],[`repeating-linear-gradient(-45deg, ${ge(`0 0 0`,i*.3)} 0 1px, transparent 1px ${o(a/2)})`,`auto`]];case`diamond`:return[[`linear-gradient(135deg, ${ge(`255 255 255`,i*.4)} 25%, transparent 25%)`,`${o(a)} ${o(a/2)}`],[`linear-gradient(225deg, ${ge(`0 0 0`,i*.4)} 25%, transparent 25%)`,`${o(a)} ${o(a/2)}`]];case`stripes`:return[[`repeating-linear-gradient(90deg, ${ge(`255 255 255`,i*.35)} 0 1px, transparent 1px ${o(a)})`,`auto`]];case`grain`:return[[`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${(1.2/Math.max(1,a/8)).toFixed(3)}' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${i.toFixed(2)} 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>`.replace(/</g,`%3C`).replace(/>/g,`%3E`).replace(/"/g,`'`)}")`,`160px 160px`]];default:return[]}}function _e(e){let t={...he,...e},n=[...Y(t),[J(t),`auto`]];return{image:n.map(e=>e[0]).join(`, `),size:n.map(e=>e[1]).join(`, `)}}var ve=[[`brick`,`Brick`],[`painted`,`Painted brick`],[`long`,`Long thin brick`],[`stone`,`Stone block`],[`siding`,`Siding`],[`stucco`,`Stucco`]],ye=[[`matte`,`Matte membrane`],[`tar`,`Tar paper rolls`],[`gravel`,`Gravel`],[`pavers`,`Pavers`],[`metal`,`Metal seams`]],be=[[`answer`,`ANON says`],[`bpm`,`Heart rate`],[`spo2`,`Oxygen`],[`ask`,`Talk to ANON`],[`ready`,`READY2RESPOND`],[`route`,`Route`],[`block`,`City`]],xe={walls:{color:`#833228`,texture:`brick`},roofs:{color:`#141315`,texture:`matte`},lamps:{color:`#FF984B`,level:1},streets:{color:`#FF9042`,level:1}},Se={material:`mesh`,color:`#1E1E1E`,strength:32,scale:12,dot:30},Ce={w:150,h:120},we=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):r,Te=(e,t)=>/^#[0-9a-f]{6}$/i.test(e)?e.toUpperCase():t,Ee=(e,t,n)=>e.some(([e])=>e===t)?t:n,De=e=>Math.round(e*1e3)/1e3;function Oe(e){let t=e?.city??{},n={},r={};for(let t of[`all`,...be.map(([e])=>e)]){let r=e?.boxes?.[t];r&&t!==`block`&&(n[t]={material:Ee(me,r.material,Se.material),color:Te(r.color,Se.color),strength:we(r.strength,0,100,Se.strength),scale:we(r.scale,4,80,Se.scale),dot:we(r.dot,4,66,Se.dot)})}for(let[t]of be){let n=e?.layout?.[t];if(n&&[`x`,`y`,`w`,`h`].every(e=>Number.isFinite(n[e]))){let e=we(n.w,.05,1,1);r[t]={x:De(we(n.x,0,1-e,0)),y:Math.round(we(n.y,0,6e3,0)),w:De(e),h:Math.round(we(n.h,Ce.h,3e3,Ce.h))}}}return{city:{walls:{color:Te(t.walls?.color,xe.walls.color),texture:Ee(ve,t.walls?.texture,xe.walls.texture)},roofs:{color:Te(t.roofs?.color,xe.roofs.color),texture:Ee(ye,t.roofs?.texture,xe.roofs.texture)},lamps:{color:Te(t.lamps?.color,xe.lamps.color),level:we(t.lamps?.level,0,3,1)},streets:{color:Te(t.streets?.color,xe.streets.color),level:we(t.streets?.level,0,3,1)}},boxes:n,layout:be.every(([e])=>r[e])?r:{}}}function ke({boxes:e={},layout:t={}}){let n=[];for(let t of[`all`,...be.map(([e])=>e)]){let r=e[t];if(!r)continue;let i=Y(r),a=r.material===`glass`?`rgb(${[1,3,5].map(e=>parseInt(r.color.slice(e,e+2),16)).join(` `)} / 0.28)`:r.color;n.push(`#console .console .panel${t===`all`?`:not(.block)`:`.${t}.${t}`} { background-color: ${a}; background-image: ${i.map(e=>e[0]).join(`, `)||`none`}; background-size: ${i.map(e=>e[1]).join(`, `)||`auto`}; }`)}let r=Object.entries(t);if(r.length){let e=Math.max(...r.map(([,e])=>e.y+e.h)),t=e=>`${De(e*100)}%`;n.push(`@media (min-width: 1181px) {
#console .console { display: block; position: relative; height: ${e}px; }
#console .console .panel { position: absolute; z-index: 1; box-sizing: border-box; min-height: 0; aspect-ratio: auto; overflow: auto; }
#console .console .panel.block { z-index: 0; overflow: hidden; }
#console .console .panel-head { flex-wrap: wrap; }
#console .console .vital-trace { flex: 1 1 64px; min-height: 24px; height: 0; }
${r.map(([e,n])=>`#console .console .panel.${e} { left: ${t(n.x)}; top: ${n.y}px; width: ${t(n.w)}; height: ${n.h}px; }`).join(`
`)}
}`)}return n.join(`
`)}var Ae={city:{walls:{color:`#640C0C`,texture:`stone`},roofs:{color:`#251D1D`,texture:`pavers`},lamps:{color:`#FF6600`,level:1.4},streets:{color:`#FFFFFF`,level:3}},boxes:{all:{material:`none`,color:`#1F0B00`,strength:100,scale:80,dot:66}},layout:{answer:{x:.333,y:90,w:.327,h:443},bpm:{x:.68,y:90,w:.32,h:400},spo2:{x:0,y:90,w:.32,h:400},ask:{x:.34,y:490,w:.32,h:330},ready:{x:.68,y:490,w:.32,h:330},route:{x:0,y:490,w:.32,h:330},block:{x:0,y:870,w:1,h:1143}}},je=t({startStreet:()=>ze}),Me=[[39.92985,-75.16318],[39.92932,-75.15999],[39.93315,-75.15922],[39.9338,-75.15595]],Ne=`AIzaSyBDsZZOwcQL7s2EN6C0dXnofp6IPyoxgs4`,Pe=()=>!!Ne,Fe=null;function Ie(){return window.google?.maps?.StreetViewService?Promise.resolve(window.google.maps):(Fe??=new Promise((e,t)=>{window.__narcanMaps=()=>e(window.google.maps);let n=document.createElement(`script`);n.src=`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(Ne)}&v=weekly&libraries=geometry&loading=async&callback=__narcanMaps`,n.async=!0,n.onerror=()=>t(Error(`Google Maps did not load`)),document.head.append(n)}),Fe)}function Le([e,t],[n,r]){let i=Math.PI/180,a=Math.sin((r-t)*i)*Math.cos(n*i),o=Math.cos(e*i)*Math.sin(n*i)-Math.sin(e*i)*Math.cos(n*i)*Math.cos((r-t)*i);return(Math.atan2(a,o)/i+360)%360}var Re=(e,t)=>Math.abs(((e-t)%360+540)%360-180);async function ze(e,{stepMs:t=1100,onArrive:n}={}){let r=await Ie(),i=([e,t])=>new r.LatLng(e,t);e.innerHTML=`<div class="street-view"></div><div class="street-mini"></div>`;let{data:a}=await new r.StreetViewService().getPanorama({location:i(Me[0]),radius:80,source:r.StreetViewSource.OUTDOOR}),o=new r.StreetViewPanorama(e.querySelector(`.street-view`),{pano:a.location.pano,pov:{heading:Le(Me[0],Me[1]),pitch:-4},zoom:.6,addressControl:!1,linksControl:!1,panControl:!1,zoomControl:!1,fullscreenControl:!1,motionTracking:!1,motionTrackingControl:!1,showRoadLabels:!0,clickToGo:!1,disableDefaultUI:!0}),s=new r.Map(e.querySelector(`.street-mini`),{center:i(Me[1]),zoom:16,disableDefaultUI:!0,gestureHandling:`none`,keyboardShortcuts:!1});new r.Polyline({map:s,path:Me.map(i),strokeColor:`#2A8DED`,strokeWeight:5}),new r.Marker({map:s,position:i(Me.at(-1)),icon:{path:r.SymbolPath.CIRCLE,scale:7,fillColor:`#FF4F00`,fillOpacity:1,strokeColor:`#fff`,strokeWeight:2}});let c=new r.Marker({map:s,position:a.location.latLng,icon:{path:r.SymbolPath.FORWARD_CLOSED_ARROW,scale:5,fillColor:`#2A8DED`,fillOpacity:1,strokeColor:`#fff`,strokeWeight:2,rotation:0}}),l=1,u=0,d=!1,f=(e,t)=>r.geometry.spherical.computeDistanceBetween(e,t),p=()=>{if(d)return;let e=o.getPosition();if(!e){u=setTimeout(p,t);return}if(f(e,i(Me[l]))<22&&l++,l>=Me.length){n?.();return}let r=Le([e.lat(),e.lng()],Me[l]),a=(o.getLinks()??[]).reduce((e,t)=>!e||Re(t.heading,r)<Re(e.heading,r)?t:e,null);a&&Re(a.heading,r)<75?(o.setPano(a.pano),o.setPov({heading:a.heading,pitch:-4}),c.setIcon({...c.getIcon(),rotation:a.heading})):o.setPov({heading:r,pitch:-4}),u=setTimeout(p,t)};return o.addListener(`position_changed`,()=>{let e=o.getPosition();e&&(c.setPosition(e),s.panTo(e))}),u=setTimeout(p,t),{stop(){d=!0,clearTimeout(u),e.innerHTML=``}}}var Be=`modulepreload`,Ve=function(e,t){return new URL(e,t).href},He={},Ue={},We=function(e){return e.pathname.endsWith(`.css`)},Ge=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Ke=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ve(t,n);let r=s(t),i=We(r);return Ge(He,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Ue[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Be,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Ue[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Ue[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},qe=1e3,Je=24e3,Ye=`How do I give the Narcan?`,Xe={idle:{bpm:72,spo2:97},alert:{bpm:42,spo2:84},better:{bpm:66,spo2:94}},Ze=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function Qe(e){let t=e.getBoundingClientRect(),n=Math.min(2,window.devicePixelRatio||1),r=Math.max(1,Math.round(t.width)),i=Math.max(1,Math.round(t.height));(e.width!==Math.round(r*n)||e.height!==Math.round(i*n))&&(e.width=Math.round(r*n),e.height=Math.round(i*n));let a=e.getContext(`2d`);return a?.setTransform(n,0,0,n,0,0),a&&{ctx:a,w:r,h:i}}function $e(e,t){e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.stroke()}var{homes:et}=R(),tt=(e,t)=>et.reduce((n,r)=>Math.hypot(r.x-e,r.z-t)<Math.hypot(n.x-e,n.z-t)?r:n),nt=tt(-5.5,3.5),rt=tt(5.5,-2.5),it=4;function at(e,t,n,r){let i=Qe(e);if(!i)return;let{ctx:a,w:o,h:s}=i;a.clearRect(0,0,o,s);let c=getComputedStyle(e).getPropertyValue(`--mint`).trim()||`#89CFF0`;a.save(),a.strokeStyle=`rgb(255 255 255 / 0.06)`,a.lineWidth=1;for(let e=0;e<=o;e+=16)a.beginPath(),a.moveTo(e+.5,0),a.lineTo(e+.5,s),a.stroke();for(let e=0;e<=s;e+=16)a.beginPath(),a.moveTo(0,e+.5),a.lineTo(o,e+.5),a.stroke();a.restore();let l=n%4/4*o,u=Math.floor(n/4)*4,d=t===`bpm`?P({width:o*2.4,height:s,seconds:r/72*u,strength:.85,irregular:r<50?.4:0}).map(([e,t])=>[e/2.4,t]):W({width:o,height:s,seconds:u,bpm:72,pulseWidth:Math.max(80,o/2.2)}).map(([e,t])=>[e,t*(r<90?.6:1)+(r<90?s*.3:0)]),f=Math.max(18,o*.06);a.lineWidth=2.5,a.lineJoin=`round`,a.lineCap=`round`,a.shadowColor=c,a.shadowBlur=10,a.strokeStyle=c,a.globalAlpha=.45,$e(a,d.filter(([e])=>e<=l)),a.globalAlpha=1,$e(a,d.filter(([e])=>e<=l&&e>=l-o*.35)),a.globalAlpha=.25,$e(a,d.filter(([e])=>e>=l+f)),a.globalAlpha=1;let p=d.reduce((e,t)=>Math.abs(t[0]-l)<Math.abs(e[0]-l)?t:e,d[0]);p&&(a.fillStyle=`#FFF`,a.shadowBlur=16,a.beginPath(),a.arc(p[0],p[1],3.2,0,Math.PI*2),a.fill()),a.shadowBlur=0}function ot(e,{quiet:t}){let n=e?.querySelector(`.console`);if(!n)return{stop(){}};let r=e=>n.querySelector(e),i=r(`.thumb`),a=r(`.ready-status`),o=r(`.ready-alert`),s=r(`.ready-fallback`),c=r(`.ready-reset`),l=r(`.thumb-label`),u=r(`.route-next`),d=r(`.route-eta-value`),f=r(`.route-steps`),p=r(`.route-car`),h=r(`.answer-log`),g=r(`.ask`),_=r(`#ask-text`),v=r(`.mic`),y=r(`.ask-wave`),b=r(`.philly`),x=[`bpm`,`spo2`].map(e=>({kind:e,el:r(`.${e}`),shown:Xe.idle[e],target:Xe.idle[e]})),S=null,C=`idle`,w=0,T=null,E=!1,D=0,k=0,A=!1,j=new Set,M=(e,t)=>{let n=setTimeout(()=>{j.delete(n),e()},t);return j.add(n),n},N=m(n,{quiet:t}),P=O(n,{quiet:t,onFound(){n.dispatchEvent(new CustomEvent(`sentry-found`)),C===`idle`&&I(`alert`),ge(`raise`)},press:()=>L(),letGo:()=>R()});h.removeAttribute(`aria-live`),h.setAttribute(`aria-hidden`,`true`),f.innerHTML=``;for(let e of[...ce.steps.map(e=>e.text),ce.arrive]){let t=document.createElement(`li`);t.textContent=e,f.append(t)}function F(e,{headline:r=``,you:i=!1}={}){n.dispatchEvent(new CustomEvent(`console-say`,{detail:{text:e,you:i,headline:r}}));let a=document.createElement(`p`);if(i){a.className=`you`,a.textContent=e,h.append(a),h.scrollTop=h.scrollHeight;return}if(r){let e=document.createElement(`p`);e.className=`said`,e.textContent=r,h.append(e)}if(h.append(a),t.matches){a.textContent=e,h.scrollTop=h.scrollHeight;return}let o=0,s=()=>{o=Math.min(e.length,o+2),a.textContent=e.slice(0,o),h.scrollTop=h.scrollHeight,o<e.length&&M(s,22)};s()}function I(e){let f=C;if(C=se(C,e),C!==f||e===`release`){if(n.dataset.ready=C,i.disabled=C!==`alerted`&&C!==`scanning`,o.hidden=C!==`idle`,s.hidden=C!==`alerted`&&C!==`scanning`,c.hidden=C===`idle`,C===`idle`)a.textContent=`On call. Not alerted.`,l.textContent=`Hold`,x.forEach(e=>{e.target=Xe.idle[e.kind]}),T=null,E=!1,V(0),S?.stop(),S=null,r(`.route-street`)?.remove(),u.textContent=`Waiting for an alert.`,d.textContent=`--`,h.innerHTML=``;else if(C===`alerted`)l.textContent=`Hold`,f===`idle`?(a.textContent=`Overdose reported 0.9 mi away.`,x.forEach(e=>{e.target=Xe.alert[e.kind]}),u.textContent=`Confirm you have Narcan to get the route.`,F(`The bracelet reads a heart rate of 42 and oxygen at 84. The wearer did not answer. 911 has been called. You are one of the two closest volunteers.`,{headline:`Overdose alert`}),i.focus({preventScroll:!0})):a.textContent=`Hold a little longer: one full second.`;else if(C===`scanning`)a.textContent=`Reading your thumbprint…`,l.textContent=`Reading`;else if(C===`verified`){if(a.textContent=`Narcan confirmed. You are responding.`,l.textContent=`Ready`,F(`Narcan confirmed. Your route is ready. Drive safely; 911 is on the way too.`,{headline:`You are responding`}),T=performance.now(),t.matches&&ne(),Pe()){let e=document.createElement(`div`);e.className=`route-street`,r(`.route-map`).append(e),Ke(async()=>{let{startStreet:e}=await Promise.resolve().then(()=>je);return{startStreet:e}},void 0,import.meta.url).then(({startStreet:n})=>n(e,{stepMs:t.matches?2500:1100})).then(e=>{C===`verified`?S=e:e.stop()}).catch(t=>{console.warn(`Street View is not available, so the drawn map stays.`,t),e.remove()})}xe()}}}let L=()=>{C===`alerted`&&(I(`press`),w=M(()=>I(`held`),qe))},R=()=>{C===`scanning`&&(clearTimeout(w),j.delete(w),I(`release`))};i.addEventListener(`pointerdown`,e=>{e.preventDefault(),i.setPointerCapture?.(e.pointerId),L()}),i.addEventListener(`pointerup`,R),i.addEventListener(`pointercancel`,R),i.addEventListener(`keydown`,e=>{e.key!==` `&&e.key!==`Enter`||e.repeat||(e.preventDefault(),L())}),i.addEventListener(`keyup`,e=>{(e.key===` `||e.key===`Enter`)&&R()}),i.addEventListener(`click`,e=>e.preventDefault()),o.addEventListener(`click`,()=>I(`alert`)),s.addEventListener(`click`,()=>I(`fallback`)),c.addEventListener(`click`,()=>{I(`reset`),o.focus()});let z=le(ce.points).reduce((e,t)=>e+t,0);function V(e){let{at:[t,n],step:r,angle:i}=ue(ce.points,e);p.setAttribute(`transform`,`translate(${t.toFixed(1)} ${n.toFixed(1)}) rotate(${i.toFixed(0)})`);let a=e>=1,o=le(ce.points).slice(0,r).reduce((e,t)=>e+t,0),s=Math.min(1,(e*z-o)/le(ce.points)[r]);if([...f.children].forEach((e,t)=>{e.classList.toggle(`done`,a?t<ce.steps.length:t<r),e.classList.toggle(`now`,a?t===ce.steps.length:t===r)}),C!==`verified`)return;let c=ce.seconds*(1-e);d.textContent=de(c,fe(ce.steps,r,s));let l=a?ce.arrive:ce.steps[r].text;u.textContent!==l&&(u.textContent=l),a&&!E&&(E=!0,F(`You have arrived. Spray one dose into one nostril. No response in 2 to 3 minutes? Give the second dose. Stay with them until 911 arrives.`,{headline:`On scene`}),M(()=>{x.forEach(e=>{e.target=Xe.better[e.kind]}),F(`Breathing is coming back: oxygen is rising. Roll them onto their side and stay with them.`,{headline:`Breathing`})},4e3))}function ne(){[...le(ce.points).map((e,t,n)=>n.slice(0,t+1).reduce((e,t)=>e+t,0)/z)].forEach((e,t)=>M(()=>C===`verified`&&V(e),(t+1)*3e3)),V(0)}function re(){D=0,v.setAttribute(`aria-pressed`,`false`),v.setAttribute(`aria-label`,`Speak to ANON`)}v.addEventListener(`click`,()=>{D?re():(D=performance.now(),v.setAttribute(`aria-pressed`,`true`),v.setAttribute(`aria-label`,`Stop listening`),xe(),_.value=``,[...Ye].forEach((e,t)=>M(()=>{D&&(_.value+=e)},300+t*45)),M(()=>{D&&(re(),ie(_.value))},1925))});function ie(e){let n=e.trim();n&&(F(n,{you:!0}),_.value=``,M(()=>{(window.narcanAsk?window.narcanAsk(n):Promise.resolve(null)).then(e=>F(e||pe(n)),()=>F(pe(n)))},t.matches?0:400))}g.addEventListener(`submit`,e=>{e.preventDefault(),ie(_.value)});let H=null,U=0,ae=0,W=``,G=!1,K=null,me=Oe(Ae),he=document.createElement(`style`);document.head.append(he);function q(e){me=e,he.textContent=ke(me),H?.set(me.city),W=``,xe()}function ge(e){K=e===`raise`?1:te,A||b.scrollIntoView({block:`center`,behavior:t.matches?`auto`:`smooth`}),xe()}let J=e=>{let t=B(e);!t||e.altKey&&e.target.closest?.(`input, textarea, select, [contenteditable]`)||(e.preventDefault(),e.repeat||ge(t))};window.addEventListener(`keydown`,J);let Y=[[r(`.tag-you`),nt],[r(`.tag-od`),rt]];function _e(e){if(!H)return;let n=b.getBoundingClientRect(),i=t.matches,a=K??(i?.1:Math.min(.1,ee(n.top,n.height,window.innerHeight))),o=Math.min(.1,(e-ae)/1e3)/it;if(ae=e,U=i?a:U+Math.max(-o*2,Math.min(o,a-U)),n.bottom<0||n.top>window.innerHeight)return;let s=`${i}${U}${n.width}x${n.height}`;i&&s===W||H.render(i?0:e/1e3,U),W=s,b.dataset.built=U.toFixed(2),P.update(H,U);for(let[e,t]of Y){let[n,r]=H.roofOf(t);e.style.transform=`translate(${n.toFixed(1)}px, ${r.toFixed(1)}px)`,e.classList.toggle(`up`,U>.97&&(t===nt||C!==`idle`))}r(`.tag-you small`).textContent=C===`verified`?`Narcan confirmed`:`On call`}let ve=new IntersectionObserver(([e])=>{e.isIntersecting&&(ve.disconnect(),Ke(async()=>{let{startCity:e}=await import(`./city-NyVp4kET.js`);return{startCity:e}},[],import.meta.url).then(({startCity:e})=>{G||(H=e(b,{rich:window.innerWidth>=700&&!window.matchMedia(`(pointer: coarse)`).matches}),H.set(me.city),xe())}).catch(()=>b.closest(`.block`).classList.add(`no-city`)))},{rootMargin:`100% 0px`});ve.observe(n);function ye(e){let n=t.matches?0:e/1e3;for(let e of x){e.shown+=(e.target-e.shown)*(t.matches?1:.02),Math.abs(e.target-e.shown)<.05&&(e.shown=e.target);let r=Math.round(e.shown),i=oe(e.kind,r);e.el.querySelector(`.vital-num`).textContent=r,e.el.querySelector(`.vital-state`).textContent=i,e.el.classList.toggle(`out`,i!==`Normal`),e.el.querySelector(`.vital-trace`).setAttribute(`aria-label`,`${e.kind===`bpm`?`Heart rate`:`Oxygen`} ${r}${e.kind===`bpm`?` BPM`:` percent`}, ${i.toLowerCase()}`),at(e.el.querySelector(`.vital-trace`),e.kind,n,r)}_e(e),T!=null&&!t.matches&&V(Math.min(1,(e-T)/Je));let r=Qe(y);if(r){let{ctx:n,w:i,h:a}=r;n.clearRect(0,0,i,a),n.fillStyle=D?Ze(`--orange`)||`#FF4F00`:`rgb(218 241 202 / 0.25)`;for(let r=2,o=0;r<i;r+=7,o++){let i=D&&!t.matches?.25+.75*Math.abs(Math.sin(e/140+o*.7)*Math.sin(e/410+o*.23)):.08,s=Math.max(2,i*a);n.fillRect(r,(a-s)/2,3,s)}}}let be=e=>{ye(e),k=A&&!t.matches?requestAnimationFrame(be):0};function xe(){k||=requestAnimationFrame(be)}let Se=new IntersectionObserver(([e])=>{A&&!e.isIntersecting&&P.mode===`waiting`&&(K=null),A=e.isIntersecting,A&&xe()});Se.observe(n);let Ce=new ResizeObserver(()=>xe());Ce.observe(n);let we=()=>xe();t.addEventListener(`change`,we);let Te=setInterval(()=>{t.matches&&A&&ye(performance.now())},500);return document.fonts?.ready.then(xe),V(0),q(me),{lift:ge,setLook:q,look:()=>me,hiddenAt(e,t){let n=b.getBoundingClientRect();return H?.hiddenAt(e-n.left,t-n.top,nt)??null},stop(){cancelAnimationFrame(k),clearInterval(Te),j.forEach(clearTimeout),j.clear(),G=!0,H?.dispose(),S?.stop(),N.stop(),P.stop(),Se.disconnect(),ve.disconnect(),Ce.disconnect(),t.removeEventListener(`change`,we),window.removeEventListener(`keydown`,J),he.remove()}}}var st={relay:`relay`,hub:`hub`};function ct(e,{quiet:t=!1}={}){let n=[...e.querySelectorAll(`.figure[data-figure]`)];if(!n.length)return()=>{};let r=[],i=!1;return Ke(()=>import(`./dist-BMkF9KZe.js`).then(e=>{if(!i)for(let i of n){let n=e[st[i.dataset.figure]];n&&r.push(n(i,{play:!t,intensity:.7,theme:i.closest(`#what`)?`light`:`dark`,label:i.dataset.label}))}}),[],import.meta.url),()=>{i=!0;for(let e of r)e.destroy();r=[]}}var lt=new URL(`aftermath-hVgI_P4W.svg`,import.meta.url).href,ut=new URL(`athlete--mNQWj0f.svg`,import.meta.url).href,dt=new URL(`dentist-DkgZ1y3z.svg`,import.meta.url).href,ft=new URL(`drop-ULZ6L1Fb.svg`,import.meta.url).href,pt=new URL(`refills-llu4SXnw.svg`,import.meta.url).href,mt=[.25,.42,.58,.75,.9],ht=.04,gt=e=>Math.min(1,Math.max(0,e)),_t=(e,t,n)=>gt((e-t)/(n-t)),vt=e=>e<=0||e>=1?0:Math.exp(-5*e)*Math.sin(6*Math.PI*e)*(1-e);function yt(e,t){if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++){let[r,i]=t[n];if(e<=r){let[a,o]=t[n-1];return o+(i-o)*_t(e,a,r)}}return t.at(-1)[1]}function bt(e){let t=gt(e),n=mt.filter(e=>t>=e).length,r=mt[n];return{wordmark:1-_t(t,.008,.03),sink:_t(t,.05,.1),squeeze:_t(t,.1,.135),fall:_t(t,.135,.15),impact:_t(t,.15,.2),flood:_t(t,.2,.25),chapter:n,morph:n>=1&&n<=4?_t(t,r-ht,r):0,distortion:yt(t,[[.2,.4],[.25,0],[.42,.3],[.58,.65],[.75,.75],[.9,0]]),pulse:{strength:yt(t,[[.15,1],[.25,.85],[.42,.55],[.58,.3],[.75,.2],[.9,.6],[.96,1]]),irregular:yt(t,[[.15,0],[.25,0],[.42,.4],[.58,.8],[.75,1],[.9,0]])},reform:_t(t,.9,.96)}}var xt={orange:[1,.31,0],rust:[.835,.278,.082],ember:[.541,.102,.031],white:[1,.957,.878]},St=.15,Ct=.55,wt={1:{smoke:.66,soot:.46},2:{smoke:.68,soot:.5},3:{smoke:.8,soot:.62},4:{smoke:.86,soot:.97},5:{smoke:.45,soot:.3}},Tt=[.25,.42,.58,.75,.9];function Et(e){let t=Math.max(0,Tt.findLastIndex(t=>e>=t)),n=wt[t+1],r=wt[Math.min(5,t+2)],i=t<4?_t(e,Tt[t+1]-.04,Tt[t+1]):0;return{smoke:n.smoke+(r.smoke-n.smoke)*i,soot:n.soot+(r.soot-n.soot)*i}}wt[1].smoke;function Dt(e){let t=_t(e,.25,.27),n=Et(e);return{opacity:e<.15?0:1-(1-n.smoke)*t,veil:_t(e,.17,.2)*(1-t),soot:Ct+(n.soot-Ct)*t,running:e>=St}}function Ot(e,{width:t,height:n},r){let i=.31+.07*r,a=.47+.05*r,o=r*2.1,s=r*1.3+.7,c=t*(.5+.45*Math.sin(i*e+o)),l=n*(.5+.42*Math.sin(a*e+s)),u=t*.45*i*Math.cos(i*e+o)/60,d=n*.42*a*Math.cos(a*e+s)/60;return{x:c,y:l,dx:u*2.4,dy:d*2.4}}var kt=e=>{let t=Math.sin((e+1)*12.9898)*43758.5453;return t-Math.floor(t)};function At({x:e,y:t},n,r){let i=Math.min(n.width,n.height),a=[xt.orange,xt.rust,xt.ember];return Array.from({length:r},(n,o)=>{let s=o<3,c=s?.4+.1*o:(o-3+.5)/(r-3),l=Math.PI*(1.08+.84*c)+(kt(o)-.5)*.18,u=i*(s?.02:.05+.08*kt(o+20)),d=s?500+300*kt(o+40):1600+1600*kt(o+40);return{x:e+Math.cos(l)*u,y:t+Math.sin(l)*u,dx:Math.cos(l)*d,dy:Math.min(-60,Math.sin(l)*d),radius:i*(s?.06:.07+.06*kt(o+60)),color:s?xt.white:a[(o-3)%a.length],strength:s?.45:1}})}var jt={full:{sim:128,dye:1024,bloom:!0},light:{sim:64,dye:512,bloom:!1}},Mt={DENSITY_DISSIPATION:.3,VELOCITY_DISSIPATION:.2,PRESSURE:.8,PRESSURE_ITERATIONS:20,CURL:30,SPLAT_FORCE:6e3,BURST_STRENGTH:.8,STIR_STRENGTH:.15,ROOM_STRENGTH:.32,BLOOM_ITERATIONS:4,BLOOM_RESOLUTION:256,BLOOM_INTENSITY:.25,BLOOM_THRESHOLD:.75,BLOOM_SOFT_KNEE:.7},Nt=`
  precision highp float;
  attribute vec2 aPosition;
  varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform vec2 texelSize;
  void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }`,Pt=`
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; uniform sampler2D uTexture;
  void main () { gl_FragColor = texture2D(uTexture, vUv); }`,Ft=`
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; uniform sampler2D uTexture; uniform float value;
  void main () { gl_FragColor = value * texture2D(uTexture, vUv); }`,It=`
  precision highp float; precision highp sampler2D;
  varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uTexture; uniform sampler2D uBloom; uniform sampler2D uDithering;
  uniform vec2 ditherScale; uniform vec2 texelSize; uniform float soot;
  vec3 linearToGamma (vec3 color) {
    color = max(color, vec3(0));
    return max(1.055 * pow(color, vec3(0.416666667)) - 0.055, vec3(0));
  }
  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    vec3 lc = texture2D(uTexture, vL).rgb;
    vec3 rc = texture2D(uTexture, vR).rgb;
    vec3 tc = texture2D(uTexture, vT).rgb;
    vec3 bc = texture2D(uTexture, vB).rgb;
    float dx = length(rc) - length(lc);
    float dy = length(tc) - length(bc);
    vec3 n = normalize(vec3(dx, dy, length(texelSize)));
    float diffuse = clamp(dot(n, vec3(0.0, 0.0, 1.0)) + 0.7, 0.7, 1.0);
    c *= diffuse;
  #ifdef BLOOM
    vec3 bloom = texture2D(uBloom, vUv).rgb;
    float noise = texture2D(uDithering, vUv * ditherScale).r * 2.0 - 1.0;
    bloom += noise / 255.0;
    c += linearToGamma(bloom);
  #endif
    // Keep the hue when splats pile up, so overlapping orange stays orange instead of turning white.
    float peak = max(c.r, max(c.g, c.b));
    if (peak > 1.0) c /= peak;
    float a = max(c.r, max(c.g, c.b));
    // Where the fire is thickest it burns from deep orange to amber, so the blaze has depth instead of one flat colour.
    float heat = smoothstep(0.7, 3.2, peak);
    float crease = clamp(1.0 - (length(lc + rc + tc + bc) * 0.25 - length(texture2D(uTexture, vUv).rgb)) * 5.0, 0.6, 1.25);
    c = mix(c, mix(vec3(1.0, 0.30, 0.0), vec3(1.0, 0.56, 0.04), heat) * a * crease, min(1.0, soot * 1.8) * 0.8);
    // Black smoke: the thin wisps burn out to black first, the dense cores keep their fire.
    // Black has no brightness of its own, so the smoke is given cover to darken what is behind it.
    float wisp = 1.0 - smoothstep(0.12, 0.6, a);
    // At full soot even the cores go dark, so the darkest rooms read as black smoke lit from inside.
    c *= 1.0 - soot * mix(0.3 + 0.7 * wisp, 1.0, soot * soot * 0.85);
    // The hot cores burn a brighter orange against it, except where a room is nearly all smoke.
    float core = smoothstep(0.45, 0.95, a);
    c += vec3(0.42, 0.13, 0.0) * core * soot * (1.0 - smoothstep(0.6, 0.9, soot));
    a = min(1.0, a * (1.0 + 1.6 * soot));
  #ifdef BLOOM
    // A wide black smoke round the blaze.
    a = max(a, min(0.85, length(bloom) * 2.6) * soot);
  #endif
    c = min(c, vec3(a));
    gl_FragColor = vec4(c, a);
  }`,Lt=`
  precision mediump float; precision mediump sampler2D;
  varying vec2 vUv; uniform sampler2D uTexture; uniform vec3 curve; uniform float threshold;
  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    float br = max(c.r, max(c.g, c.b));
    float rq = clamp(br - curve.x, 0.0, curve.y);
    rq = curve.z * rq * rq;
    c *= max(rq, br - threshold) / max(br, 0.0001);
    gl_FragColor = vec4(c, 0.0);
  }`,Rt=`
  precision mediump float; precision mediump sampler2D;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB; uniform sampler2D uTexture;
  void main () {
    vec4 sum = texture2D(uTexture, vL) + texture2D(uTexture, vR) + texture2D(uTexture, vT) + texture2D(uTexture, vB);
    gl_FragColor = sum * 0.25;
  }`,zt=`
  precision mediump float; precision mediump sampler2D;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uTexture; uniform float intensity;
  void main () {
    vec4 sum = texture2D(uTexture, vL) + texture2D(uTexture, vR) + texture2D(uTexture, vT) + texture2D(uTexture, vB);
    gl_FragColor = sum * 0.25 * intensity;
  }`,Bt=`
  precision highp float; precision highp sampler2D;
  varying vec2 vUv; uniform sampler2D uTarget; uniform float aspectRatio;
  uniform vec3 color; uniform vec2 point; uniform float radius;
  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }`,Vt=`
  precision highp float; precision highp sampler2D;
  varying vec2 vUv; uniform sampler2D uVelocity; uniform sampler2D uSource;
  uniform vec2 texelSize; uniform vec2 dyeTexelSize; uniform float dt; uniform float dissipation;
  vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
    vec2 st = uv / tsize - 0.5;
    vec2 iuv = floor(st);
    vec2 fuv = fract(st);
    vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
    vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
    vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
    vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
    return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
  }
  void main () {
  #ifdef MANUAL_FILTERING
    vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
    vec4 result = bilerp(uSource, coord, dyeTexelSize);
  #else
    vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
    vec4 result = texture2D(uSource, coord);
  #endif
    gl_FragColor = result / (1.0 + dissipation * dt);
  }`,Ht=`
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; varying highp vec2 vL; varying highp vec2 vR; varying highp vec2 vT; varying highp vec2 vB;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;
    vec2 C = texture2D(uVelocity, vUv).xy;
    if (vL.x < 0.0) { L = -C.x; }
    if (vR.x > 1.0) { R = -C.x; }
    if (vT.y > 1.0) { T = -C.y; }
    if (vB.y < 0.0) { B = -C.y; }
    gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
  }`,Ut=`
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; varying highp vec2 vL; varying highp vec2 vR; varying highp vec2 vT; varying highp vec2 vB;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    gl_FragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
  }`,Wt=`
  precision highp float; precision highp sampler2D;
  varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
  void main () {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;
    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;
    vec2 velocity = texture2D(uVelocity, vUv).xy + force * dt;
    velocity = min(max(velocity, -1000.0), 1000.0);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }`,Gt=`
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; varying highp vec2 vL; varying highp vec2 vR; varying highp vec2 vT; varying highp vec2 vB;
  uniform sampler2D uPressure; uniform sampler2D uDivergence;
  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float divergence = texture2D(uDivergence, vUv).x;
    gl_FragColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);
  }`,Kt=`
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; varying highp vec2 vL; varying highp vec2 vR; varying highp vec2 vT; varying highp vec2 vB;
  uniform sampler2D uPressure; uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy - vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }`;function qt(e){let t={alpha:!0,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!0},n=e.getContext(`webgl2`,t),r=!!n;if(n||=e.getContext(`webgl`,t),!n)throw Error(`No WebGL for the fluid.`);let i,a;if(r)n.getExtension(`EXT_color_buffer_float`),a=n.getExtension(`OES_texture_float_linear`);else if(i=n.getExtension(`OES_texture_half_float`),a=n.getExtension(`OES_texture_half_float_linear`),!i)throw Error(`No half-float textures for the fluid.`);let o=r?n.HALF_FLOAT:i.HALF_FLOAT_OES,s=(e,t)=>{let r=n.createTexture();n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texImage2D(n.TEXTURE_2D,0,e,4,4,0,t,o,null);let i=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0);let a=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;return n.deleteFramebuffer(i),n.deleteTexture(r),a},c=(e,t)=>s(e,t)?{internal:e,format:t}:r&&e===n.R16F?c(n.RG16F,n.RG):r&&e===n.RG16F?c(n.RGBA16F,n.RGBA):null,l=c(r?n.RGBA16F:n.RGBA,n.RGBA),u=r?c(n.RG16F,n.RG):c(n.RGBA,n.RGBA),d=r?c(n.R16F,n.RED):c(n.RGBA,n.RGBA);if(!l||!u||!d)throw Error(`The fluid cannot render to half-float textures here.`);return{gl:n,ext:{rgba:l,rg:u,r:d,type:o,linear:!!a}}}async function Jt(e,{quality:t=`full`,fade:n=Mt.DENSITY_DISSIPATION,swirl:r=Mt.CURL}={}){let i=jt[t]??jt.full,{gl:a,ext:o}=qt(e),s=i.bloom&&o.linear,c=o.linear?i.dye:Math.min(i.dye,512),l=[],u=(e,t,n=[])=>{let r=a.createShader(e);return a.shaderSource(r,n.map(e=>`#define ${e}\n`).join(``)+t),a.compileShader(r),a.getShaderParameter(r,a.COMPILE_STATUS)||l.push(a.getShaderInfoLog(r)),r},d=u(a.VERTEX_SHADER,Nt),f=(e,t)=>{let n=a.createProgram();a.attachShader(n,d),a.attachShader(n,u(a.FRAGMENT_SHADER,e,t)),a.bindAttribLocation(n,0,`aPosition`),a.linkProgram(n),a.getProgramParameter(n,a.LINK_STATUS)||l.push(a.getProgramInfoLog(n));let r={},i=a.getProgramParameter(n,a.ACTIVE_UNIFORMS)||0;for(let e=0;e<i;e++){let t=a.getActiveUniform(n,e).name;r[t]=a.getUniformLocation(n,t)}return{uniforms:r,bind:()=>a.useProgram(n)}};f(Pt);let p=f(Ft),m=f(Bt),h=f(Vt,o.linear?[]:[`MANUAL_FILTERING`]),g=f(Ht),_=f(Ut),v=f(Wt),y=f(Gt),b=f(Kt),x=f(Lt),S=f(Rt),C=f(zt),w=f(It,s?[`BLOOM`]:[]);if(l.length)throw Error(`The fluid shaders did not compile: ${l[0]}`);a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),a.STATIC_DRAW),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),a.STATIC_DRAW),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.enableVertexAttribArray(0);let T=(e,t=!1)=>{e?(a.viewport(0,0,e.width,e.height),a.bindFramebuffer(a.FRAMEBUFFER,e.fbo)):(a.viewport(0,0,a.drawingBufferWidth,a.drawingBufferHeight),a.bindFramebuffer(a.FRAMEBUFFER,null)),t&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),a.drawElements(a.TRIANGLES,6,a.UNSIGNED_SHORT,0)},E=[],D=[],O=(e,t,{internal:n,format:r},i)=>{a.activeTexture(a.TEXTURE0);let s=a.createTexture();a.bindTexture(a.TEXTURE_2D,s),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,n,e,t,0,r,o.type,null);let c=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,c),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,s,0),a.viewport(0,0,e,t),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),E.push(s),D.push(c),{fbo:c,width:e,height:t,texelX:1/e,texelY:1/t,attach(e){return a.activeTexture(a.TEXTURE0+e),a.bindTexture(a.TEXTURE_2D,s),e}}},k=(e,t,n,r)=>{let i=O(e,t,n,r),a=O(e,t,n,r);return{width:e,height:t,texelX:1/e,texelY:1/t,get read(){return i},get write(){return a},swap(){[i,a]=[a,i]}}},A=()=>{E.splice(0).forEach(e=>a.deleteTexture(e)),D.splice(0).forEach(e=>a.deleteFramebuffer(e))},j=(()=>{let e=new Uint8Array(12288),t=1;for(let n=0;n<e.length;n++)t=t*16807%0x7fffffff,e[n]=t&255;let n=a.createTexture();return a.bindTexture(a.TEXTURE_2D,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.REPEAT),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.REPEAT),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.texImage2D(a.TEXTURE_2D,0,a.RGB,64,64,0,a.RGB,a.UNSIGNED_BYTE,e),{size:64,attach(e){return a.activeTexture(a.TEXTURE0+e),a.bindTexture(a.TEXTURE_2D,n),e},texture:n}})(),M,N,P,F,I,L,R=[],z={width:1,height:1},ee=e=>{let t=a.drawingBufferWidth/a.drawingBufferHeight;t<1&&(t=1/t);let n=Math.round(e),r=Math.round(e*t);return a.drawingBufferWidth>a.drawingBufferHeight?{width:r,height:n}:{width:n,height:r}};function B(){A();let e=ee(i.sim),t=ee(c),n=o.linear?a.LINEAR:a.NEAREST;if(a.disable(a.BLEND),M=k(t.width,t.height,o.rgba,n),N=k(e.width,e.height,o.rg,n),P=O(e.width,e.height,o.r,a.NEAREST),F=O(e.width,e.height,o.r,a.NEAREST),I=k(e.width,e.height,o.r,a.NEAREST),R=[],s){let e=ee(Mt.BLOOM_RESOLUTION);L=O(e.width,e.height,o.rgba,n);for(let t=0;t<Mt.BLOOM_ITERATIONS;t++){let r=e.width>>t+1,i=e.height>>t+1;if(r<2||i<2)break;R.push(O(r,i,o.rgba,n))}}}function te(t,n,r,i,o,s){m.bind(),a.uniform1i(m.uniforms.uTarget,N.read.attach(0)),a.uniform1f(m.uniforms.aspectRatio,e.width/e.height),a.uniform2f(m.uniforms.point,t,n),a.uniform3f(m.uniforms.color,r,i,0),a.uniform1f(m.uniforms.radius,s),T(N.write),N.swap(),a.uniform1i(m.uniforms.uTarget,M.read.attach(0)),a.uniform3f(m.uniforms.color,...o),T(M.write),M.swap()}function V(e){a.disable(a.BLEND),_.bind(),a.uniform2f(_.uniforms.texelSize,N.texelX,N.texelY),a.uniform1i(_.uniforms.uVelocity,N.read.attach(0)),T(F),v.bind(),a.uniform2f(v.uniforms.texelSize,N.texelX,N.texelY),a.uniform1i(v.uniforms.uVelocity,N.read.attach(0)),a.uniform1i(v.uniforms.uCurl,F.attach(1)),a.uniform1f(v.uniforms.curl,r),a.uniform1f(v.uniforms.dt,e),T(N.write),N.swap(),g.bind(),a.uniform2f(g.uniforms.texelSize,N.texelX,N.texelY),a.uniform1i(g.uniforms.uVelocity,N.read.attach(0)),T(P),p.bind(),a.uniform1i(p.uniforms.uTexture,I.read.attach(0)),a.uniform1f(p.uniforms.value,Mt.PRESSURE),T(I.write),I.swap(),y.bind(),a.uniform2f(y.uniforms.texelSize,N.texelX,N.texelY),a.uniform1i(y.uniforms.uDivergence,P.attach(0));for(let e=0;e<Mt.PRESSURE_ITERATIONS;e++)a.uniform1i(y.uniforms.uPressure,I.read.attach(1)),T(I.write),I.swap();b.bind(),a.uniform2f(b.uniforms.texelSize,N.texelX,N.texelY),a.uniform1i(b.uniforms.uPressure,I.read.attach(0)),a.uniform1i(b.uniforms.uVelocity,N.read.attach(1)),T(N.write),N.swap(),h.bind(),a.uniform2f(h.uniforms.texelSize,N.texelX,N.texelY),o.linear||a.uniform2f(h.uniforms.dyeTexelSize,N.texelX,N.texelY);let t=N.read.attach(0);a.uniform1i(h.uniforms.uVelocity,t),a.uniform1i(h.uniforms.uSource,t),a.uniform1f(h.uniforms.dt,e),a.uniform1f(h.uniforms.dissipation,Mt.VELOCITY_DISSIPATION),T(N.write),N.swap(),o.linear||a.uniform2f(h.uniforms.dyeTexelSize,M.texelX,M.texelY),a.uniform1i(h.uniforms.uVelocity,N.read.attach(0)),a.uniform1i(h.uniforms.uSource,M.read.attach(1)),a.uniform1f(h.uniforms.dissipation,n),T(M.write),M.swap()}function ne(){if(R.length<2)return;let e=L;a.disable(a.BLEND),x.bind();let t=Mt.BLOOM_THRESHOLD*Mt.BLOOM_SOFT_KNEE+1e-4;a.uniform3f(x.uniforms.curve,Mt.BLOOM_THRESHOLD-t,t*2,.25/t),a.uniform1f(x.uniforms.threshold,Mt.BLOOM_THRESHOLD),a.uniform1i(x.uniforms.uTexture,M.read.attach(0)),T(e),S.bind();for(let t of R)a.uniform2f(S.uniforms.texelSize,e.texelX,e.texelY),a.uniform1i(S.uniforms.uTexture,e.attach(0)),T(t),e=t;a.blendFunc(a.ONE,a.ONE),a.enable(a.BLEND);for(let t=R.length-2;t>=0;t--)a.uniform2f(S.uniforms.texelSize,e.texelX,e.texelY),a.uniform1i(S.uniforms.uTexture,e.attach(0)),T(R[t]),e=R[t];a.disable(a.BLEND),C.bind(),a.uniform2f(C.uniforms.texelSize,e.texelX,e.texelY),a.uniform1i(C.uniforms.uTexture,e.attach(0)),a.uniform1f(C.uniforms.intensity,Mt.BLOOM_INTENSITY),T(L)}function re(){s&&ne(),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,a.drawingBufferWidth,a.drawingBufferHeight),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.enable(a.BLEND),w.bind(),a.uniform2f(w.uniforms.texelSize,1/a.drawingBufferWidth,1/a.drawingBufferHeight),a.uniform1i(w.uniforms.uTexture,M.read.attach(0)),a.uniform1f(w.uniforms.soot,ae),s&&(a.uniform1i(w.uniforms.uBloom,L.attach(1)),a.uniform1i(w.uniforms.uDithering,j.attach(2)),a.uniform2f(w.uniforms.ditherScale,a.drawingBufferWidth/j.size,a.drawingBufferHeight/j.size)),T(null)}let ie=(e,t)=>[e/z.width,1-t/z.height],H=e=>(e/z.height)**2,U=0,ae=0,W=[xt.orange,xt.rust,xt.ember],oe={resize(t){z={width:Math.max(1,t.width),height:Math.max(1,t.height)};let n=Math.round(z.width),r=Math.round(z.height);e.width===n&&e.height===r&&M||(e.width=n,e.height=r,B(),re())},burst(e){for(let t of e){let[e,n]=ie(t.x,t.y);te(e,n,t.dx,-t.dy,t.color.map(e=>e*Mt.BURST_STRENGTH*(t.strength??1)),H(t.radius))}re()},stir(e,t,n,r,{room:i=!1}={}){let[a,o]=ie(e,t),s=W[U++%W.length].map(e=>e*(i?Mt.ROOM_STRENGTH:Mt.STIR_STRENGTH)),c=Mt.SPLAT_FORCE;te(a,o,n/z.width*c,-r/z.height*c,s,H(Math.min(z.width,z.height)*.05))},smoke(e){ae=Math.min(1,Math.max(0,e))},step(e){V(Math.min(Math.max(e,0),1/60)),re()},clear(){for(let e of[M.read,M.write,N.read,N.write,I.read,I.write])a.bindFramebuffer(a.FRAMEBUFFER,e.fbo),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT);re()},dispose(){A(),a.deleteTexture(j.texture),a.getExtension(`WEBGL_lose_context`)?.loseContext()}};return oe.resize({width:e.clientWidth||1,height:e.clientHeight||1}),oe}var Yt=1e3,Xt=1001,Zt=1002,Qt=1003,$t=1004,en=1005,tn=1006,nn=1007,rn=1008,an=1009,on=1010,sn=1011,cn=1012,ln=1013,un=1014,dn=1015,fn=1016,pn=1017,mn=1018,hn=1020,gn=35902,_n=35899,vn=1021,yn=1022,bn=1023,xn=1026,Sn=1027,Cn=1028,wn=1029,Tn=1030,En=1031,Dn=1033,On=33776,kn=33777,An=33778,jn=33779,Mn=35840,Nn=35841,Pn=35842,Fn=35843,In=36196,Ln=37492,Rn=37496,zn=37488,Bn=37489,Vn=37490,Hn=37491,Un=37808,Wn=37809,Gn=37810,Kn=37811,qn=37812,Jn=37813,Yn=37814,Xn=37815,Zn=37816,Qn=37817,$n=37818,er=37819,tr=37820,nr=37821,rr=36492,ir=36494,ar=36495,or=36283,sr=36284,cr=36285,lr=36286,ur=2300,dr=2301,fr=2302,pr=2303,mr=2400,hr=2401,gr=2402,_r=3200,vr=3201,yr=`srgb`,br=`srgb-linear`,xr=`linear`,Sr=`srgb`,Cr=7680,wr=35044,Tr=35048,Er=`300 es`,Dr=2e3;function Or(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function kr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ar(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function jr(){let e=Ar(`canvas`);return e.style.display=`block`,e}var Mr={};function Nr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Pr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function X(...e){e=Pr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Fr(...e){e=Pr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ir(...e){let t=e.join(` `);t in Mr||(Mr[t]=!0,X(...e))}function Lr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Rr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},zr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Br=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Vr=Math.PI/180,Hr=180/Math.PI;function Ur(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Br[e&255]+Br[e>>8&255]+Br[e>>16&255]+Br[e>>24&255]+`-`+Br[t&255]+Br[t>>8&255]+`-`+Br[t>>16&15|64]+Br[t>>24&255]+`-`+Br[n&63|128]+Br[n>>8&255]+`-`+Br[n>>16&255]+Br[n>>24&255]+Br[r&255]+Br[r>>8&255]+Br[r>>16&255]+Br[r>>24&255]).toLowerCase()}function Wr(e,t,n){return Math.max(t,Math.min(n,e))}function Gr(e,t){return(e%t+t)%t}function Kr(e,t,n){return(1-n)*e+n*t}function qr(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Jr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yr(e,t){if(t.constructor===Float32Array)return e;let n=Jr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Xr(e,t){if(t.constructor===Float32Array)return e;let n=Jr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Zr=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Wr(this.x,e.x,t.x),this.y=Wr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Wr(this.x,e,t),this.y=Wr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:X(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ei.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ei.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Wr(this.x,e.x,t.x),this.y=Wr(this.y,e.y,t.y),this.z=Wr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Wr(this.x,e,t),this.y=Wr(this.y,e,t),this.z=Wr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $r.copy(this).projectOnVector(e),this.sub($r)}reflect(e){return this.sub($r.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Wr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$r=new Z,ei=new Qr,ti=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ir(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ni.makeScale(e,t)),this}rotate(e){return Ir(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ni.makeRotation(-e)),this}translate(e,t){return Ir(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ni.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ni=new ti,ri=new ti().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ii=new ti().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ai(){let e={enabled:!0,workingColorSpace:br,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=si(e.r),e.g=si(e.g),e.b=si(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ci(e.r),e.g=ci(e.g),e.b=ci(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[br]:{primaries:t,whitePoint:r,transfer:xr,toXYZ:ri,fromXYZ:ii,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yr},outputColorSpaceConfig:{drawingBufferColorSpace:yr}},[yr]:{primaries:t,whitePoint:r,transfer:Sr,toXYZ:ri,fromXYZ:ii,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yr}}}),e}var oi=ai();function si(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ci(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var li,ui=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{li===void 0&&(li=Ar(`canvas`)),li.width=e.width,li.height=e.height;let t=li.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ar(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=si(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(si(t[e]/255)*255):t[e]=si(t[e]);return{data:t,width:e.width,height:e.height}}return X(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},di=0,fi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pi(r[t].image)):e.push(pi(r[t]))}else e=pi(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pi(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ui.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(X(`Texture: Unable to serialize Texture.`),{})}var mi=0,hi=new Z,gi=class e extends zr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Xt,i=Xt,a=tn,o=rn,s=bn,c=an,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mi++}),this.uuid=Ur(),this.name=``,this.source=new fi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Zr(0,0),this.repeat=new Zr(1,1),this.center=new Zr(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ti,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hi).x}get height(){return this.source.getSize(hi).y}get depth(){return this.source.getSize(hi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){X(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?X(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yt:e.x-=Math.floor(e.x);break;case Xt:e.x=e.x<0?0:1;break;case Zt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Yt:e.y-=Math.floor(e.y);break;case Xt:e.y=e.y<0?0:1;break;case Zt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null,gi.DEFAULT_MAPPING=300,gi.DEFAULT_ANISOTROPY=1;var _i=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Wr(this.x,e.x,t.x),this.y=Wr(this.y,e.y,t.y),this.z=Wr(this.z,e.z,t.z),this.w=Wr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Wr(this.x,e,t),this.y=Wr(this.y,e,t),this.z=Wr(this.z,e,t),this.w=Wr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vi=class extends zr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _i(0,0,e,t),this.scissorTest=!1,this.viewport=new _i(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gi({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},yi=class extends vi{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bi=class extends gi{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xi=class extends gi{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Si=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ci.setFromMatrixColumn(e,0).length(),i=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ti,e,Ei)}lookAt(e,t,n){let r=this.elements;return ki.subVectors(e,t),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),Di.crossVectors(n,ki),Di.lengthSq()===0&&(Math.abs(n.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),Di.crossVectors(n,ki)),Di.normalize(),Oi.crossVectors(ki,Di),r[0]=Di.x,r[4]=Oi.x,r[8]=ki.x,r[1]=Di.y,r[5]=Oi.y,r[9]=ki.y,r[2]=Di.z,r[6]=Oi.z,r[10]=ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ci.set(r[0],r[1],r[2]).length(),o=Ci.set(r[4],r[5],r[6]).length(),s=Ci.set(r[8],r[9],r[10]).length();i<0&&(a=-a),wi.copy(this);let c=1/a,l=1/o,u=1/s;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=l,wi.elements[5]*=l,wi.elements[6]*=l,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Dr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Dr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ci=new Z,wi=new Si,Ti=new Z(0,0,0),Ei=new Z(1,1,1),Di=new Z,Oi=new Z,ki=new Z,Ai=new Si,ji=new Qr,Mi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Wr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Wr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Wr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Wr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Wr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Wr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:X(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ai.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ai,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ji.setFromEuler(this),this.setFromQuaternion(ji,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER=`XYZ`;var Ni=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Pi=0,Fi=new Z,Ii=new Qr,Li=new Si,Ri=new Z,zi=new Z,Bi=new Z,Vi=new Qr,Hi=new Z(1,0,0),Ui=new Z(0,1,0),Wi=new Z(0,0,1),Gi={type:`added`},Ki={type:`removed`},qi={type:`childadded`,child:null},Ji={type:`childremoved`,child:null},Yi=class e extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pi++}),this.uuid=Ur(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new Mi,r=new Qr,i=new Z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Si},normalMatrix:{value:new ti}}),this.matrix=new Si,this.matrixWorld=new Si,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ni,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(Hi,e)}rotateY(e){return this.rotateOnAxis(Ui,e)}rotateZ(e){return this.rotateOnAxis(Wi,e)}translateOnAxis(e,t){return Fi.copy(e).applyQuaternion(this.quaternion),this.position.add(Fi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hi,e)}translateY(e){return this.translateOnAxis(Ui,e)}translateZ(e){return this.translateOnAxis(Wi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ri.copy(e):Ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(zi,Ri,this.up):Li.lookAt(Ri,zi,this.up),this.quaternion.setFromRotationMatrix(Li),r&&(Li.extractRotation(r.matrixWorld),Ii.setFromRotationMatrix(Li),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Fr(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gi),qi.child=e,this.dispatchEvent(qi),qi.child=null):Fr(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ki),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gi),qi.child=e,this.dispatchEvent(qi),qi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,e,Bi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,Vi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Yi.DEFAULT_UP=new Z(0,1,0),Yi.DEFAULT_MATRIX_AUTO_UPDATE=!0,Yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=class extends Yi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Zi={type:`move`},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$i={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ea={h:0,s:0,l:0},ta={h:0,s:0,l:0};function na(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ra=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,oi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=oi.workingColorSpace){return this.r=e,this.g=t,this.b=n,oi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=oi.workingColorSpace){if(e=Gr(e,1),t=Wr(t,0,1),n=Wr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=na(i,r,e+1/3),this.g=na(i,r,e),this.b=na(i,r,e-1/3)}return oi.colorSpaceToWorking(this,r),this}setStyle(e,t=yr){function n(t){t!==void 0&&parseFloat(t)<1&&X(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:X(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);X(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yr){let n=$i[e.toLowerCase()];return n===void 0?X(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yr){return oi.workingToColorSpace(ia.copy(this),e),Math.round(Wr(ia.r*255,0,255))*65536+Math.round(Wr(ia.g*255,0,255))*256+Math.round(Wr(ia.b*255,0,255))}getHexString(e=yr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=oi.workingColorSpace){oi.workingToColorSpace(ia.copy(this),t);let n=ia.r,r=ia.g,i=ia.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=oi.workingColorSpace){return oi.workingToColorSpace(ia.copy(this),t),e.r=ia.r,e.g=ia.g,e.b=ia.b,e}getStyle(e=yr){oi.workingToColorSpace(ia.copy(this),e);let t=ia.r,n=ia.g,r=ia.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ea),this.setHSL(ea.h+e,ea.s+t,ea.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ea),e.getHSL(ta);let n=Kr(ea.h,ta.h,t),r=Kr(ea.s,ta.s,t),i=Kr(ea.l,ta.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ia=new ra;ra.NAMES=$i;var aa=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new ra(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oa=class extends Yi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sa=new Z,ca=new Z,la=new Z,ua=new Z,da=new Z,fa=new Z,pa=new Z,ma=new Z,ha=new Z,ga=new Z,_a=new _i,va=new _i,ya=new _i,ba=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sa.subVectors(e,t),r.cross(sa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){sa.subVectors(r,t),ca.subVectors(n,t),la.subVectors(e,t);let a=sa.dot(sa),o=sa.dot(ca),s=sa.dot(la),c=ca.dot(ca),l=ca.dot(la),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ua)!==null&&ua.x>=0&&ua.y>=0&&ua.x+ua.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ua)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ua.x),s.addScaledVector(a,ua.y),s.addScaledVector(o,ua.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return _a.setScalar(0),va.setScalar(0),ya.setScalar(0),_a.fromBufferAttribute(e,t),va.fromBufferAttribute(e,n),ya.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_a,i.x),a.addScaledVector(va,i.y),a.addScaledVector(ya,i.z),a}static isFrontFacing(e,t,n,r){return sa.subVectors(n,t),ca.subVectors(e,t),sa.cross(ca).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sa.subVectors(this.c,this.b),ca.subVectors(this.a,this.b),sa.cross(ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;da.subVectors(r,n),fa.subVectors(i,n),ma.subVectors(e,n);let s=da.dot(ma),c=fa.dot(ma);if(s<=0&&c<=0)return t.copy(n);ha.subVectors(e,r);let l=da.dot(ha),u=fa.dot(ha);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(da,a);ga.subVectors(e,i);let f=da.dot(ga),p=fa.dot(ga);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return pa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(pa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(da,a).addScaledVector(fa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xa=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ca):Ca.fromBufferAttribute(r,t),Ca.applyMatrix4(e.matrixWorld),this.expandByPoint(Ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ca),Ca.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ja),Ma.subVectors(this.max,ja),Ta.subVectors(e.a,ja),Ea.subVectors(e.b,ja),Da.subVectors(e.c,ja),Oa.subVectors(Ea,Ta),ka.subVectors(Da,Ea),Aa.subVectors(Ta,Da);let t=[0,-Oa.z,Oa.y,0,-ka.z,ka.y,0,-Aa.z,Aa.y,Oa.z,0,-Oa.x,ka.z,0,-ka.x,Aa.z,0,-Aa.x,-Oa.y,Oa.x,0,-ka.y,ka.x,0,-Aa.y,Aa.x,0];return!Fa(t,Ta,Ea,Da,Ma)||(t=[1,0,0,0,1,0,0,0,1],!Fa(t,Ta,Ea,Da,Ma))?!1:(Na.crossVectors(Oa,ka),t=[Na.x,Na.y,Na.z],Fa(t,Ta,Ea,Da,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sa=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ca=new Z,wa=new xa,Ta=new Z,Ea=new Z,Da=new Z,Oa=new Z,ka=new Z,Aa=new Z,ja=new Z,Ma=new Z,Na=new Z,Pa=new Z;function Fa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Pa.fromArray(e,a);let o=i.x*Math.abs(Pa.x)+i.y*Math.abs(Pa.y)+i.z*Math.abs(Pa.z),s=t.dot(Pa),c=n.dot(Pa),l=r.dot(Pa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ia=La();function La(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Ra(e){Math.abs(e)>65504&&X(`DataUtils.toHalfFloat(): Value out of range.`),e=Wr(e,-65504,65504),Ia.floatView[0]=e;let t=Ia.uint32View[0],n=t>>23&511;return Ia.baseTable[n]+((t&8388607)>>Ia.shiftTable[n])}function za(e){let t=e>>10;return Ia.uint32View[0]=Ia.mantissaTable[Ia.offsetTable[t]+(e&1023)]+Ia.exponentTable[t],Ia.floatView[0]}var Ba=class{static toHalfFloat(e){return Ra(e)}static fromHalfFloat(e){return za(e)}},Va=new Z,Ha=new Zr,Ua=0,Wa=class extends zr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ua++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wr,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e===void 0?void 0:Jr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXYZ(t,Va.x,Va.y,Va.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix4(e),this.setXYZ(t,Va.x,Va.y,Va.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyNormalMatrix(e),this.setXYZ(t,Va.x,Va.y,Va.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.transformDirection(e),this.setXYZ(t,Va.x,Va.y,Va.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Yr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Xr(e,this.array):Math.round(e*t)}},Ga=class extends Wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ka=class extends Wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},qa=class extends Wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ja=new xa,Ya=new Z,Xa=new Z,Za=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ja.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);let t=Ya.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ya,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(Xa)),this.expandByPoint(Ya.copy(e.center).sub(Xa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qa=0,$a=new Si,eo=new Yi,to=new Z,no=new xa,ro=new xa,io=new Z,ao=class e extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qa++}),this.uuid=Ur(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Or(e)?Ka:Ga)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new ti().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $a.makeRotationFromQuaternion(e),this.applyMatrix4($a),this}rotateX(e){return $a.makeRotationX(e),this.applyMatrix4($a),this}rotateY(e){return $a.makeRotationY(e),this.applyMatrix4($a),this}rotateZ(e){return $a.makeRotationZ(e),this.applyMatrix4($a),this}translate(e,t,n){return $a.makeTranslation(e,t,n),this.applyMatrix4($a),this}scale(e,t,n){return $a.makeScale(e,t,n),this.applyMatrix4($a),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new qa(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&X(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Fr(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];no.setFromBufferAttribute(n),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,no.min),this.boundingBox.expandByPoint(io),io.addVectors(this.boundingBox.max,no.max),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(no.min),this.boundingBox.expandByPoint(no.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fr(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Za);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Fr(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(no.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ro.setFromBufferAttribute(n),this.morphTargetsRelative?(io.addVectors(no.min,ro.min),no.expandByPoint(io),io.addVectors(no.max,ro.max),no.expandByPoint(io)):(no.expandByPoint(ro.min),no.expandByPoint(ro.max))}no.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)io.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(io));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)io.fromBufferAttribute(a,t),o&&(to.fromBufferAttribute(e,t),io.add(to)),r=Math.max(r,n.distanceToSquared(io))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Fr(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fr(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let l=new Z,u=new Z,d=new Z,f=new Zr,p=new Zr,m=new Zr,h=new Z,g=new Z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Z,b=new Z,x=new Z,S=new Z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)io.fromBufferAttribute(e,t),io.normalize(),e.setXYZ(t,io.x,io.y,io.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Wa(a,r,i)}if(this.index===null)return X(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},oo=new Z,so=new Z,co=new ti,lo=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=oo.subVectors(n,t).cross(so.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(oo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||co.getNormalMatrix(e),r=this.coplanarPoint(oo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},uo=0,fo=class extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=Ur(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ra(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){X(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?X(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ra().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new lo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Zr().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zr().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},po=new Z,mo=new Z,ho=new Z,go=new Z,_o=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,po)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=po.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(po.copy(this.origin).addScaledVector(this.direction,t),po.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mo.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),go.copy(this.origin).sub(mo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=go.dot(this.direction),s=-go.dot(ho),c=go.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mo).addScaledVector(ho,d),f}intersectSphere(e,t){if(e.radius<0)return null;po.subVectors(e.center,this.origin);let n=po.dot(this.direction),r=po.dot(po)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,po)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,ee=k-F*A,B=j-P*N,te=M-F*N,V=B*ee-te*z,ne=L*te-R*B,re=z*R-ee*L;if(r){if(V<0||ne<0||re<0)return null}else if((V<0||ne<0||re<0)&&(V>0||ne>0||re>0))return null;let ie=V+ne+re;if(ie===0)return null;let H=I*(V*D+ne*A+re*N);return(ie>0?H<0:H>0)?null:this.at(H/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vo=class extends fo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new ra(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yo=new Si,bo=new _o,xo=new Za,So=new Z,Co=new Z,wo=new Z,To=new Z,Eo=new Z,Do=new Z,Oo=new Z,ko=new Z,Ao=class extends Yi{constructor(e=new ao,t=new vo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Do.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Eo.fromBufferAttribute(s,e),a?Do.addScaledVector(Eo,r):Do.addScaledVector(Eo.sub(t),r))}t.add(Do)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(i),bo.copy(e.ray).recast(e.near),xo.containsPoint(bo.origin)===!1&&(bo.intersectSphere(xo,So)===null||bo.origin.distanceToSquared(So)>(e.far-e.near)**2)||(yo.copy(i).invert(),bo.copy(e.ray).applyMatrix4(yo),(n.boundingBox===null||bo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Mo(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Mo(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Mo(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Mo(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function jo(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ko.copy(s),ko.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ko);return l<n.near||l>n.far?null:{distance:l,point:ko.clone(),object:e}}function Mo(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Co),e.getVertexPosition(c,wo),e.getVertexPosition(l,To);let u=jo(e,t,n,r,Co,wo,To,Oo);if(u){let e=new Z;ba.getBarycoord(Oo,Co,wo,To,e),i&&(u.uv=ba.getInterpolatedAttribute(i,s,c,l,e,new Zr)),a&&(u.uv1=ba.getInterpolatedAttribute(a,s,c,l,e,new Zr)),o&&(u.normal=ba.getInterpolatedAttribute(o,s,c,l,e,new Z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Z,materialIndex:0};ba.getNormal(Co,wo,To,t.normal),u.face=t,u.barycoord=e}return u}var No=class extends gi{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Qt,l=Qt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Po=class extends Wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fo=new Si,Io=new Si,Lo=[],Ro=new xa,zo=new Si,Bo=new Ao,Vo=new Za,Ho=class extends Ao{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Po(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,zo)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fo),Ro.copy(e.boundingBox).applyMatrix4(Fo),this.boundingBox.union(Ro)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Za),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fo),Vo.copy(e.boundingSphere).applyMatrix4(Fo),this.boundingSphere.union(Vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),e.ray.intersectsSphere(Vo)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Fo),Io.multiplyMatrices(n,Fo),Bo.matrixWorld=Io,Bo.raycast(e,Lo);for(let e=0,n=Lo.length;e<n;e++){let n=Lo[e];n.instanceId=i,n.object=this,t.push(n)}Lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new No(new Float32Array(r*this.count),r,this.count,Cn,dn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uo=new Za,Wo=new Zr(.5,.5),Go=new Z,Ko=class{constructor(e=new lo,t=new lo,n=new lo,r=new lo,i=new lo,a=new lo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Uo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Uo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Uo)}intersectsSprite(e){return Uo.center.set(0,0,0),Uo.radius=.7071067811865476+Wo.distanceTo(e.center),Uo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Uo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Go.x=r.normal.x>0?e.max.x:e.min.x,Go.y=r.normal.y>0?e.max.y:e.min.y,Go.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qo=new Si,Jo=class e{constructor(){this.coordinateSystem=Dr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];qo.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ko),n[e].setFromProjectionMatrix(qo,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ko),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Yo=class extends fo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new ra(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xo=new Z,Zo=new Z,Qo=new Si,$o=new _o,es=new Za,ts=new Z,ns=new Z,rs=class extends Yi{constructor(e=new ao,t=new Yo){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Xo.fromBufferAttribute(t,e-1),Zo.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Xo.distanceTo(Zo);e.setAttribute(`lineDistance`,new qa(n,1))}else X(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere),es.applyMatrix4(r),es.radius+=i,e.ray.intersectsSphere(es)===!1)return;Qo.copy(r).invert(),$o.copy(e.ray).applyMatrix4(Qo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=is(this,e,$o,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=is(this,e,$o,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=is(this,e,$o,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=is(this,e,$o,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function is(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Xo.fromBufferAttribute(s,i),Zo.fromBufferAttribute(s,a),n.distanceSqToSegment(Xo,Zo,ts,ns)>r)return;ts.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ts);if(!(c<t.near||c>t.far))return{distance:c,point:ns.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var as=new Z,os=new Z,ss=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)as.fromBufferAttribute(t,e),os.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+as.distanceTo(os);e.setAttribute(`lineDistance`,new qa(n,1))}else X(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},cs=class extends gi{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ls=class extends gi{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},us=class extends gi{constructor(e,t,n=un,r,i,a,o=Qt,s=Qt,c,l=xn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ds=class extends us{constructor(e,t=un,n=301,r,i,a=Qt,o=Qt,s,c=xn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fs=class extends gi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ps=class e extends ao{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new qa(c,3)),this.setAttribute(`normal`,new qa(l,3)),this.setAttribute(`uv`,new qa(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ms=class e extends ao{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new qa(u,3)),this.setAttribute(`normal`,new qa(d,3)),this.setAttribute(`uv`,new qa(f,2));function _(){let a=new Z,_=new Z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new Zr,m=new Z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hs=new Z,gs=new Z,_s=new Z,vs=new ba,ys=class extends ao{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(Vr*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=vs;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),vs.getNormal(_s),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=vs[c[e]],o=vs[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(_s.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:_s.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;hs.fromBufferAttribute(a,t),gs.fromBufferAttribute(a,n),d.push(hs.x,hs.y,hs.z),d.push(gs.x,gs.y,gs.z)}this.setAttribute(`position`,new qa(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},bs=class e extends ao{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new qa(p,3)),this.setAttribute(`normal`,new qa(m,3)),this.setAttribute(`uv`,new qa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xs=class e extends ao{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Z,d=new Z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new qa(p,3)),this.setAttribute(`normal`,new qa(m,3)),this.setAttribute(`uv`,new qa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ss=class e extends ao{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new Z,f=new Z,p=new Z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new qa(c,3)),this.setAttribute(`normal`,new qa(l,3)),this.setAttribute(`uv`,new qa(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Cs(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ts(i))i.isRenderTargetTexture?(X(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ts(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ws(e){let t={};for(let n=0;n<e.length;n++){let r=Cs(e[n]);for(let e in r)t[e]=r[e]}return t}function Ts(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Es(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ds(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oi.workingColorSpace}var Os={clone:Cs,merge:ws},ks=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,As=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,js=class extends fo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ks,this.fragmentShader=As,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Es(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new ra().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Zr().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _i().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new ti().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Si().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ms=class extends js{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ns=class extends fo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new ra(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ra(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Zr(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ps=class extends fo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_r,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fs=class extends fo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ls(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Rs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},zs=class extends Rs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mr,endingEnd:mr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case hr:i=e,o=2*t-n;break;case gr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case hr:a=e,s=2*n-t;break;case gr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Bs=class extends Rs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Vs=class extends Rs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hs=class extends Rs{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Gs(n,t,g,y,r);i[p]=Us(x,o,_,b,m)}return i}};function Us(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ws(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Gs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Us(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ws(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ks=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ls(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case dr:t=this.InterpolantFactoryMethodLinear;break;case fr:t=this.InterpolantFactoryMethodSmooth;break;case pr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return X(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return fr;case this.InterpolantFactoryMethodBezier:return pr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ls(this.settings)&&(qs(this.settings.inTangents,e),qs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ls(this.settings)&&(Js(this.settings.inTangents,e),Js(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fr(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Fr(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Fr(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Fr(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&kr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Fr(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===fr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ls(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function qs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Js(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ks.prototype.ValueTypeName=``,Ks.prototype.TimeBufferType=Float32Array,Ks.prototype.ValueBufferType=Float32Array,Ks.prototype.DefaultInterpolation=dr;var Ys=class extends Ks{constructor(e,t,n){super(e,t,n)}};Ys.prototype.ValueTypeName=`bool`,Ys.prototype.ValueBufferType=Array,Ys.prototype.DefaultInterpolation=ur,Ys.prototype.InterpolantFactoryMethodLinear=void 0,Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends Ks{constructor(e,t,n,r){super(e,t,n,r)}};Xs.prototype.ValueTypeName=`color`;var Zs=class extends Ks{constructor(e,t,n,r){super(e,t,n,r)}};Zs.prototype.ValueTypeName=`number`;var Qs=class extends Rs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Qr.slerpFlat(i,0,a,c-o,a,c,s);return i}},$s=class extends Ks{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Qs(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName=`quaternion`,$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Ks{constructor(e,t,n){super(e,t,n)}};ec.prototype.ValueTypeName=`string`,ec.prototype.ValueBufferType=Array,ec.prototype.DefaultInterpolation=ur,ec.prototype.InterpolantFactoryMethodLinear=void 0,ec.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Ks{constructor(e,t,n,r){super(e,t,n,r)}};tc.prototype.ValueTypeName=`vector`;var nc=class extends Yi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new ra(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rc=class extends nc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ra(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ic=new Si,ac=new Z,oc=new Z,sc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zr(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new Si,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new Zr(1,1),this._viewportCount=1,this._viewports=[new _i(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ac.setFromMatrixPosition(e.matrixWorld),t.position.copy(ac),oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ic,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cc=new Z,lc=new Qr,uc=new Z,dc=class extends Yi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Si,this.projectionMatrix=new Si,this.projectionMatrixInverse=new Si,this.coordinateSystem=Dr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cc,lc,uc),uc.x===1&&uc.y===1&&uc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,lc,uc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(cc,lc,uc),uc.x===1&&uc.y===1&&uc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,lc,uc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fc=new Z,pc=new Zr,mc=new Zr,hc=class extends dc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fc.x,fc.y).multiplyScalar(-e/fc.z),fc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fc.x,fc.y).multiplyScalar(-e/fc.z)}getViewSize(e,t){return this.getViewBounds(e,pc,mc),t.subVectors(mc,pc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gc=class extends dc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_c=class extends sc{constructor(){super(new gc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vc=class extends nc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Yi.DEFAULT_UP),this.updateMatrix(),this.target=new Yi,this.shadow=new _c}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yc=-90,bc=1,xc=class extends Yi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hc(yc,bc,e,t);r.layers=this.layers,this.add(r);let i=new hc(yc,bc,e,t);i.layers=this.layers,this.add(i);let a=new hc(yc,bc,e,t);a.layers=this.layers,this.add(a);let o=new hc(yc,bc,e,t);o.layers=this.layers,this.add(o);let s=new hc(yc,bc,e,t);s.layers=this.layers,this.add(s);let c=new hc(yc,bc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sc=class extends hc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=wc.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wc(){this._document.hidden===!1&&this.reset()}var Tc=`\\[\\]\\.:\\/`,Ec=RegExp(`[\\[\\]\\.:\\/]`,`g`),Dc=`[^\\[\\]\\.:\\/]`,Oc=`[^`+Tc.replace(`\\.`,``)+`]`,kc=`((?:WC+[\\/:])*)`.replace(`WC`,Dc),Ac=`(WCOD+)?`.replace(`WCOD`,Oc),jc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Dc),Mc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Dc),Nc=RegExp(`^`+kc+Ac+jc+Mc+`$`),Pc=[`material`,`materials`,`bones`,`map`],Fc=class{constructor(e,t,n){let r=n||Ic.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ic=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ec,``)}static parseTrackName(e){let t=Nc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Pc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){X(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Fr(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Fr(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Fr(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Fr(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Fr(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Fr(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Fr(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Fr(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Fr(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Fr(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ic.Composite=Fc,Ic.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ic.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ic.prototype.GetterByBindingType=[Ic.prototype._getValue_direct,Ic.prototype._getValue_array,Ic.prototype._getValue_arrayElement,Ic.prototype._getValue_toArray],Ic.prototype.SetterByBindingTypeAndVersioning=[[Ic.prototype._setValue_direct,Ic.prototype._setValue_direct_setNeedsUpdate,Ic.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ic.prototype._setValue_array,Ic.prototype._setValue_array_setNeedsUpdate,Ic.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ic.prototype._setValue_arrayElement,Ic.prototype._setValue_arrayElement_setNeedsUpdate,Ic.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ic.prototype._setValue_fromArray,Ic.prototype._setValue_fromArray_setNeedsUpdate,Ic.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lc=new Si,Rc=class{constructor(e,t,n=0,r=1/0){this.ray=new _o(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ni,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fr(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Lc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lc),this}intersectObject(e,t=!0,n=[]){return Bc(e,this,n,t),n.sort(zc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Bc(e[r],this,n,t);return n.sort(zc),n}};function zc(e,t){return e.distance-t.distance}function Bc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Bc(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Vc(e,t,n,r){let i=Hc(r);switch(n){case vn:return e*t;case Cn:case wn:return e*t/i.components*i.byteLength;case Tn:case En:return e*t*2/i.components*i.byteLength;case yn:return e*t*3/i.components*i.byteLength;case bn:case Dn:return e*t*4/i.components*i.byteLength;case On:case kn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case An:case jn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Nn:case Fn:return Math.max(e,16)*Math.max(t,8)/4;case Mn:case Pn:return Math.max(e,8)*Math.max(t,8)/2;case In:case Ln:case zn:case Bn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Rn:case Vn:case Hn:case Un:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Wn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Gn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Kn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case qn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Jn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Yn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Xn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Zn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Qn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $n:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case er:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rr:case ir:case ar:return Math.ceil(e/4)*Math.ceil(t/4)*16;case or:case sr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case cr:case lr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Hc(e){switch(e){case an:case on:return{byteLength:1,components:1};case cn:case sn:case fn:return{byteLength:2,components:1};case pn:case mn:return{byteLength:2,components:4};case un:case ln:case dn:return{byteLength:4,components:1};case gn:case _n:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?X(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Uc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Wc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Gc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new ra(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new ti},alphaMap:{value:null},alphaMapTransform:{value:new ti},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ti}},envmap:{envMap:{value:null},envMapRotation:{value:new ti},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ti}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ti}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ti},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ti},normalScale:{value:new Zr(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ti},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ti}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ti}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ti}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ra(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ra(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ti},alphaTest:{value:0},uvTransform:{value:new ti}},sprite:{diffuse:{value:new ra(0xffffff)},opacity:{value:1},center:{value:new Zr(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ti},alphaMap:{value:null},alphaMapTransform:{value:new ti},alphaTest:{value:0}}},Kc={basic:{uniforms:ws([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Gc.meshbasic_vert,fragmentShader:Gc.meshbasic_frag},lambert:{uniforms:ws([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new ra(0)},envMapIntensity:{value:1}}]),vertexShader:Gc.meshlambert_vert,fragmentShader:Gc.meshlambert_frag},phong:{uniforms:ws([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new ra(0)},specular:{value:new ra(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gc.meshphong_vert,fragmentShader:Gc.meshphong_frag},standard:{uniforms:ws([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new ra(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gc.meshphysical_vert,fragmentShader:Gc.meshphysical_frag},toon:{uniforms:ws([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new ra(0)}}]),vertexShader:Gc.meshtoon_vert,fragmentShader:Gc.meshtoon_frag},matcap:{uniforms:ws([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Gc.meshmatcap_vert,fragmentShader:Gc.meshmatcap_frag},points:{uniforms:ws([Q.points,Q.fog]),vertexShader:Gc.points_vert,fragmentShader:Gc.points_frag},dashed:{uniforms:ws([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gc.linedashed_vert,fragmentShader:Gc.linedashed_frag},depth:{uniforms:ws([Q.common,Q.displacementmap]),vertexShader:Gc.depth_vert,fragmentShader:Gc.depth_frag},normal:{uniforms:ws([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Gc.meshnormal_vert,fragmentShader:Gc.meshnormal_frag},sprite:{uniforms:ws([Q.sprite,Q.fog]),vertexShader:Gc.sprite_vert,fragmentShader:Gc.sprite_frag},background:{uniforms:{uvTransform:{value:new ti},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gc.background_vert,fragmentShader:Gc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ti}},vertexShader:Gc.backgroundCube_vert,fragmentShader:Gc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gc.cube_vert,fragmentShader:Gc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gc.equirect_vert,fragmentShader:Gc.equirect_frag},distance:{uniforms:ws([Q.common,Q.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gc.distance_vert,fragmentShader:Gc.distance_frag},shadow:{uniforms:ws([Q.lights,Q.fog,{color:{value:new ra(0)},opacity:{value:1}}]),vertexShader:Gc.shadow_vert,fragmentShader:Gc.shadow_frag}};Kc.physical={uniforms:ws([Kc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ti},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ti},clearcoatNormalScale:{value:new Zr(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ti},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ti},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ti},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ti},sheen:{value:0},sheenColor:{value:new ra(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ti},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ti},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ti},transmissionSamplerSize:{value:new Zr},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ti},attenuationDistance:{value:0},attenuationColor:{value:new ra(0)},specularColor:{value:new ra(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ti},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ti},anisotropyVector:{value:new Zr},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ti}}]),vertexShader:Gc.meshphysical_vert,fragmentShader:Gc.meshphysical_frag};var qc={r:0,b:0,g:0},Jc=new Si,Yc=new ti;Yc.set(-1,0,0,0,1,0,0,0,1);function Xc(e,t,n,r,i,a){let o=new ra(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ao(new ps(1,1,1),new js({name:`BackgroundCubeMaterial`,uniforms:Cs(Kc.backgroundCube.uniforms),vertexShader:Kc.backgroundCube.vertexShader,fragmentShader:Kc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yc),l.material.toneMapped=oi.getTransfer(i.colorSpace)!==Sr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ao(new bs(2,2),new js({name:`BackgroundMaterial`,uniforms:Cs(Kc.background.uniforms),vertexShader:Kc.background.vertexShader,fragmentShader:Kc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=oi.getTransfer(i.colorSpace)!==Sr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(qc,Ds(e)),n.buffers.color.setClear(qc.r,qc.g,qc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Zc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Qc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function $c(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(X(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&X(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&X(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function el(e){let t=this,n=null,r=0,i=!1,a=!1,o=new lo,s=new ti,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tl=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ps(5,5,5),i=new js({name:`CubemapFromEquirect`,uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ao(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=tn),new xc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},nl=256,rl=3,il=20,al=256,ol=16,sl=3,cl=new Z,ll=new ra,ul=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xc(1,10,null),this._boxMesh=new Ao(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ll));let h=new xc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nl,qr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?nl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dl(e,!1,!1),n=Math.log2(e)-rl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pl(),this._integrationMaterial=ml());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ol);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(al*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function dl(e,t,n){return new tl(e,{minFilter:rn,generateMipmaps:t,type:fn,colorSpace:br,depthBuffer:n})}function fl(e,t,n){return new js({name:e,uniforms:t,vertexShader:Gc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pl(){return fl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${al}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ml(){return fl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ol}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hl(){return fl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${il}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gl(){return fl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _l(){return fl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new tl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ul(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ul(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function yl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ir(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ka:Ga)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function xl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Fr(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Cl(e,t,n){let r=new WeakMap,i=new _i;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new bi(h,p,m,u);g.type=dn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Zr(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function wl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Tl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function El(e,t,n,r,i,a){let o=new yi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ao;u.setAttribute(`position`,new qa([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new qa([0,2,0,0,2,0],2));let d=new Ms({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ao(u,d),p=new gc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new yi(t,n,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new yi(t,n,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new us(t,n),a===!0&&(l.format=Sn,l.type=hn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},oi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Tl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Dl=new gi,Ol=new us(1,1),kl=new ds(1),Al=new bi,jl=new xi,Ml=new cs,Nl=[],Pl=[],Fl=new Float32Array(16),Il=new Float32Array(9),Ll=new Float32Array(4);function Rl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Nl[i];if(a===void 0&&(a=new Float32Array(i),Nl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function zl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Bl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Vl(e,t){let n=Pl[t];n===void 0&&(n=new Int32Array(t),Pl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Hl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zl(n,t))return;e.uniform2fv(this.addr,t),Bl(n,t)}}function Wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(zl(n,t))return;e.uniform3fv(this.addr,t),Bl(n,t)}}function Gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zl(n,t))return;e.uniform4fv(this.addr,t),Bl(n,t)}}function Kl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bl(n,t)}else{if(zl(n,r))return;Ll.set(r),e.uniformMatrix2fv(this.addr,!1,Ll),Bl(n,r)}}function ql(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bl(n,t)}else{if(zl(n,r))return;Il.set(r),e.uniformMatrix3fv(this.addr,!1,Il),Bl(n,r)}}function Jl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bl(n,t)}else{if(zl(n,r))return;Fl.set(r),e.uniformMatrix4fv(this.addr,!1,Fl),Bl(n,r)}}function Yl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zl(n,t))return;e.uniform2iv(this.addr,t),Bl(n,t)}}function Zl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zl(n,t))return;e.uniform3iv(this.addr,t),Bl(n,t)}}function Ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zl(n,t))return;e.uniform4iv(this.addr,t),Bl(n,t)}}function $l(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zl(n,t))return;e.uniform2uiv(this.addr,t),Bl(n,t)}}function tu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zl(n,t))return;e.uniform3uiv(this.addr,t),Bl(n,t)}}function nu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zl(n,t))return;e.uniform4uiv(this.addr,t),Bl(n,t)}}function ru(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function iu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ru(Ol):Dl,n.setTexture2D(t||a,i)}function au(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||jl,i)}function ou(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ru(kl):Ml,n.setTextureCube(t||a,i)}function su(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Al,i)}function cu(e){switch(e){case 5126:return Hl;case 35664:return Ul;case 35665:return Wl;case 35666:return Gl;case 35674:return Kl;case 35675:return ql;case 35676:return Jl;case 5124:case 35670:return Yl;case 35667:case 35671:return Xl;case 35668:case 35672:return Zl;case 35669:case 35673:return Ql;case 5125:return $l;case 36294:return eu;case 36295:return tu;case 36296:return nu;case 35678:case 36198:case 36298:case 36306:case 35682:return iu;case 35679:case 36299:case 36307:return au;case 35680:case 36300:case 36308:case 36293:return ou;case 36289:case 36303:case 36311:case 36292:return su}}function lu(e,t){e.uniform1fv(this.addr,t)}function uu(e,t){let n=Rl(t,this.size,2);e.uniform2fv(this.addr,n)}function du(e,t){let n=Rl(t,this.size,3);e.uniform3fv(this.addr,n)}function fu(e,t){let n=Rl(t,this.size,4);e.uniform4fv(this.addr,n)}function pu(e,t){let n=Rl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function mu(e,t){let n=Rl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hu(e,t){let n=Rl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gu(e,t){e.uniform1iv(this.addr,t)}function _u(e,t){e.uniform2iv(this.addr,t)}function vu(e,t){e.uniform3iv(this.addr,t)}function yu(e,t){e.uniform4iv(this.addr,t)}function bu(e,t){e.uniform1uiv(this.addr,t)}function xu(e,t){e.uniform2uiv(this.addr,t)}function Su(e,t){e.uniform3uiv(this.addr,t)}function Cu(e,t){e.uniform4uiv(this.addr,t)}function wu(e,t,n){let r=this.cache,i=t.length,a=Vl(n,i);zl(r,a)||(e.uniform1iv(this.addr,a),Bl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ru(Ol):Dl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tu(e,t,n){let r=this.cache,i=t.length,a=Vl(n,i);zl(r,a)||(e.uniform1iv(this.addr,a),Bl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||jl,a[e])}function Eu(e,t,n){let r=this.cache,i=t.length,a=Vl(n,i);zl(r,a)||(e.uniform1iv(this.addr,a),Bl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ru(kl):Ml;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Du(e,t,n){let r=this.cache,i=t.length,a=Vl(n,i);zl(r,a)||(e.uniform1iv(this.addr,a),Bl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Al,a[e])}function Ou(e){switch(e){case 5126:return lu;case 35664:return uu;case 35665:return du;case 35666:return fu;case 35674:return pu;case 35675:return mu;case 35676:return hu;case 5124:case 35670:return gu;case 35667:case 35671:return _u;case 35668:case 35672:return vu;case 35669:case 35673:return yu;case 5125:return bu;case 36294:return xu;case 36295:return Su;case 36296:return Cu;case 35678:case 36198:case 36298:case 36306:case 35682:return wu;case 35679:case 36299:case 36307:return Tu;case 35680:case 36300:case 36308:case 36293:return Eu;case 36289:case 36303:case 36311:case 36292:return Du}}var ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cu(t.type)}},Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ou(t.type)}},ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function Nu(e,t){e.seq.push(t),e.map[t.id]=t}function Pu(e,t,n){let r=e.name,i=r.length;for(Mu.lastIndex=0;;){let a=Mu.exec(r),o=Mu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Nu(n,l===void 0?new ku(s,e,t):new Au(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ju(s),Nu(n,e)),n=e}}}var Fu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Pu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Iu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Lu=37297,Ru=0;function zu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Bu=new ti;function Vu(e){oi._getMatrix(Bu,oi.workingColorSpace,e);let t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(oi.getTransfer(e)){case xr:return[t,`LinearTransferOETF`];case Sr:return[t,`sRGBTransferOETF`];default:return X(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Hu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+zu(e.getShaderSource(t),r)}return i}function Uu(e,t){let n=Vu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Wu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Gu(e,t){let n=Wu[t];return n===void 0?(X(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ku=new Z;function qu(){return oi.getLuminanceCoefficients(Ku),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ku.x.toFixed(4)}, ${Ku.y.toFixed(4)}, ${Ku.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ju(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Zu).join(`
`)}function Yu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Xu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zu(e){return e!==``}function Qu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $u(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ed=/^[ \t]*#include +<([\w\d./]+)>/gm;function td(e){return e.replace(ed,nd)}function nd(e,t){let n=Gc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return td(n)}var rd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(e){return e.replace(rd,ad)}function ad(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function od(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var sd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function cd(e){return sd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ld={302:`ENVMAP_MODE_REFRACTION`};function ud(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ld[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var dd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:dd[e.combine]||`ENVMAP_BLENDING_NONE`}function pd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=cd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ud(n),d=fd(n),f=Ju(n),p=Yu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zu).join(`
`),g.length>0&&(g+=`
`)):(h=[od(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Zu).join(`
`),g=[od(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Gc.tonemapping_pars_fragment,n.toneMapping===0?``:Gu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Gc.colorspace_pars_fragment,Uu(`linearToOutputTexel`,n.outputColorSpace),qu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Zu).join(`
`)),o=td(o),o=Qu(o,n),o=$u(o,n),s=td(s),s=Qu(s,n),s=$u(s,n),o=id(o),s=id(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Iu(i,i.VERTEX_SHADER,v),x=Iu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Hu(i,b,`vertex`),n=Hu(i,x,`fragment`);Fr(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):X(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Fu(i,m),w=Xu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Lu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ru++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var md=0,hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gd(e),t.set(e,n)),n}},gd=class{constructor(e){this.id=md++,this.code=e,this.usedTimes=0}};function _d(e){return e===1030||e===37490||e===36285}function vd(e,t,n,r,i,a){let o=new Ni,s=new hd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&X(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Kc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,R=!!i.aoMap,z=!!i.lightMap,ee=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,te=!!i.displacementMap,V=!!i.emissiveMap,ne=!!i.metalnessMap,re=!!i.roughnessMap,ie=i.anisotropy>0,H=i.clearcoat>0,U=i.diffuseRoughness>0,ae=i.dispersion>0,W=i.retroreflectivity>0,oe=i.iridescence>0,G=i.sheen>0,se=i.transmission>0,ce=ie&&!!i.anisotropyMap,le=H&&!!i.clearcoatMap,ue=H&&!!i.clearcoatNormalMap,de=H&&!!i.clearcoatRoughnessMap,fe=U&&!!i.diffuseRoughnessMap,K=oe&&!!i.iridescenceMap,pe=oe&&!!i.iridescenceThicknessMap,me=G&&!!i.sheenColorMap,he=G&&!!i.sheenRoughnessMap,q=!!i.specularMap,ge=!!i.specularColorMap,J=!!i.specularIntensityMap,Y=se&&!!i.transmissionMap,_e=se&&!!i.thicknessMap,ve=!!i.gradientMap,ye=!!i.alphaMap,be=i.alphaTest>0,xe=!!i.alphaHash,Se=!!i.extensions,Ce=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ce=e.toneMapping);let we=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Te={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:oi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?we.length-1:null,envMapSize:L?we[0].width:null,aoMap:R,lightMap:z,bumpMap:ee,normalMap:B,displacementMap:te,emissiveMap:V,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&_d(i.normalMap.format),metalnessMap:ne,roughnessMap:re,anisotropy:ie,anisotropyMap:ce,clearcoat:H,clearcoatMap:le,clearcoatNormalMap:ue,clearcoatRoughnessMap:de,diffuseRoughness:U,diffuseRoughnessMap:fe,dispersion:ae,retroreflection:W,iridescence:oe,iridescenceMap:K,iridescenceThicknessMap:pe,sheen:G,sheenColorMap:me,sheenRoughnessMap:he,specularMap:q,specularColorMap:ge,specularIntensityMap:J,transmission:se,transmissionMap:Y,thicknessMap:_e,gradientMap:ve,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ye,alphaTest:be,alphaHash:xe,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:z&&p(i.lightMap.channel),bumpMapUv:ee&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:te&&p(i.displacementMap.channel),emissiveMapUv:V&&p(i.emissiveMap.channel),metalnessMapUv:ne&&p(i.metalnessMap.channel),roughnessMapUv:re&&p(i.roughnessMap.channel),anisotropyMapUv:ce&&p(i.anisotropyMap.channel),clearcoatMapUv:le&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ue&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:he&&p(i.sheenRoughnessMap.channel),specularMapUv:q&&p(i.specularMap.channel),specularColorMapUv:ge&&p(i.specularColorMap.channel),specularIntensityMapUv:J&&p(i.specularIntensityMap.channel),transmissionMapUv:Y&&p(i.transmissionMap.channel),thicknessMapUv:_e&&p(i.thicknessMap.channel),alphaMapUv:ye&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(B||ie),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||ye),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ce,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&oi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:V&&i.emissiveMap.isVideoTexture===!0&&oi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Se&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Se&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Kc[t];n=Os.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new pd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function yd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function bd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||bd),r.length>1&&r.sort(t||xd),i.length>1&&i.sort(t||xd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Cd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Sd,e.set(t,[i])):n>=r.length?(i=new Sd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function wd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new ra};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new ra,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new ra,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new ra,groundColor:new ra};break;case`RectAreaLight`:n={color:new ra,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}function Td(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zr};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zr,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ed=0;function Dd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Od(e){let t=new wd,n=Td(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Z);let i=new Z,a=new Si,o=new Si;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Dd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ed++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function kd(e){let t=new Od(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ad(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new kd(e),t.set(n,[a])):r>=i.length?(a=new kd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var jd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Md=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Nd=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Pd=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Fd=new Si,Id=new Z,Ld=new Z;function Rd(e,t,n){let r=new Ko,i=new Zr,a=new Zr,o=new _i,s=new Ps,c=new Fs,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new js({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zr},radius:{value:4}},vertexShader:jd,fragmentShader:Md}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ao;m.setAttribute(`position`,new Wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ao(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(X(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){X(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){X(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yi(i.x,i.y,{format:Tn,type:fn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new us(i.x,i.y,dn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=xn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Qt,d.map.depthTexture.magFilter=Qt}else l.isPointLight?(d.map=new tl(i.x),d.map.depthTexture=new ds(i.x,un)):(d.map=new yi(i.x,i.y),d.map.depthTexture=new us(i.x,i.y,un)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=xn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=tn,d.map.depthTexture.magFilter=tn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Qt,d.map.depthTexture.magFilter=Qt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Id.setFromMatrixPosition(l.matrixWorld),e.position.copy(Id),Ld.copy(e.position),Ld.add(Nd[t]),e.up.copy(Pd[t]),e.lookAt(Ld),e.updateMatrixWorld(),n.makeTranslation(-Id.x,-Id.y,-Id.z),Fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Fd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new yi(i.x,i.y,{format:Tn,type:fn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function zd(e,t){function n(){let t=!1,n=new _i,r=null,i=new _i(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Rr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new ra(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},R=e.getParameter(e.SCISSOR_BOX),z=e.getParameter(e.VIEWPORT),ee=new _i().fromArray(R),B=new _i().fromArray(z);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let V={};V[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),V[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),V[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ne(e.DEPTH_TEST),o.setFunc(3),se(!1),ce(1),ne(e.CULL_FACE),oe(0);function ne(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function re(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ie(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function H(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function U(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let W={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(re(e.BLEND),g=!1);else if(g===!1&&(ne(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Fr(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Fr(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Fr(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Fr(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ae[n],ae[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(W[r],W[i],W[o],W[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function G(t,n){t.side===2?re(e.CULL_FACE):ne(e.CULL_FACE);let r=t.side===1;n&&(r=!r),se(r),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)}function se(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ce(t){t===0?re(e.CULL_FACE):(ne(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function le(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ue(t,n,r){t?(ne(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):re(e.POLYGON_OFFSET_FILL)}function de(t){t?ne(e.SCISSOR_TEST):re(e.SCISSOR_TEST)}function fe(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function K(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||V[t]),i.type=t,i.texture=n)}function pe(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function me(){try{e.compressedTexImage2D(...arguments)}catch(e){Fr(`WebGLState:`,e)}}function he(){try{e.compressedTexImage3D(...arguments)}catch(e){Fr(`WebGLState:`,e)}}function q(){try{e.texSubImage2D(...arguments)}catch(e){Fr(`WebGLState:`,e)}}function ge(){try{e.texSubImage3D(...arguments)}catch(e){Fr(`WebGLState:`,e)}}function J(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Fr(`WebGLState:`,e)}}function Y(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Fr(`WebGLState:`,e)}}function _e(){try{e.texStorage2D(...arguments)}catch(e){Fr(`WebGLState:`,e)}}function ve(){try{e.texStorage3D(...arguments)}catch(e){Fr(`WebGLState:`,e)}}function ye(){try{e.texImage2D(...arguments)}catch(e){Fr(`WebGLState:`,e)}}function be(){try{e.texImage3D(...arguments)}catch(e){Fr(`WebGLState:`,e)}}function xe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Se(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ce(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))}function we(t){B.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),B.copy(t))}function Te(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ee(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function De(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new ra(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee.set(0,0,e.canvas.width,e.canvas.height),B.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ne,disable:re,bindFramebuffer:ie,drawBuffers:H,useProgram:U,setBlending:oe,setMaterial:G,setFlipSided:se,setCullFace:ce,setLineWidth:le,setPolygonOffset:ue,setScissorTest:de,activeTexture:fe,bindTexture:K,unbindTexture:pe,compressedTexImage2D:me,compressedTexImage3D:he,texImage2D:ye,texImage3D:be,pixelStorei:Se,getParameter:xe,updateUBOMapping:Te,uniformBlockBinding:Ee,texStorage2D:_e,texStorage3D:ve,texSubImage2D:q,texSubImage3D:ge,compressedTexSubImage2D:J,compressedTexSubImage3D:Y,scissor:Ce,viewport:we,reset:De}}function Bd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Zr,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Ar(`canvas`)}function v(e,t,n){let r=1,i=ue(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),X(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&X(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];X(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||X(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xr:oi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,X(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&ce(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)X(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)X(`WebGLRenderer: Texture marked for update but image is incomplete`);else{re(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let R={[Yt]:e.REPEAT,[Xt]:e.CLAMP_TO_EDGE,[Zt]:e.MIRRORED_REPEAT},z={[Qt]:e.NEAREST,[$t]:e.NEAREST_MIPMAP_NEAREST,[en]:e.NEAREST_MIPMAP_LINEAR,[tn]:e.LINEAR,[nn]:e.LINEAR_MIPMAP_NEAREST,[rn]:e.LINEAR_MIPMAP_LINEAR},ee={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function B(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&X(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,R[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,z[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,z[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ee[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function te(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function V(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ne(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=V(n.start,r.width,4),c=V(t.start,r.width,4);n.start<=i+1&&a===c&&V(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function re(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=te(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=oi.getPrimaries(oi.workingColorSpace),r=o.colorSpace===``?null:oi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=le(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);B(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Sn,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ne(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Vc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else X(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?X(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Vc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ue(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ue(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ie(t,o,s){if(o.image.length!==6)return;let c=te(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=oi.getPrimaries(oi.workingColorSpace),r=o.colorSpace===``?null:oi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=le(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);B(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Sn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?X(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ue(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function H(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,G(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function U(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,G(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,G(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,G(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,G(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ae(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=G(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function W(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ae(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ae(i.__webglFramebuffer[0],t,0):ae(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),U(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),U(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let oe=[];function G(e){return Math.min(i.maxSamples,e.samples)}function se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ce(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(oi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&X(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Fr(`WebGLTextures: Unsupported texture color space:`,n)),t}function ue(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&X(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&H(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&W(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=G(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),U(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),B(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)H(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else H(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),B(c,a),H(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),B(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)H(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else H(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&W(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(oe.length=0,oe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&oe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,oe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=H,this.useMultisampledRTT=se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Vd(e,t){function n(n,r=``){let i,a=oi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Hd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ud=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new js({vertexShader:Hd,fragmentShader:Ud,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ao(new bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gd=class extends zr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Wd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Zr,C=null,w=null,T=new hc;T.viewport=new _i;let E=new hc;E.viewport=new _i;let D=[T,E],O=new Sc,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Qi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Qi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Qi,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,R.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&X(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&X(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Sn:xn,a=_.stencil?hn:un);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yi(d.textureWidth,d.textureHeight,{format:bn,type:an,depthTexture:new us(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yi(f.framebufferWidth,f.framebufferHeight,{format:bn,type:an,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),R.setContext(r),R.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Hr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function L(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new hc,o.layers.enable(n),o.viewport=new _i,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new fs,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let R=new Uc;R.setAnimationLoop(L),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Kd=new Si,qd=new ti;qd.set(-1,0,0,0,1,0,0,0,1);function Jd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ds(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Kd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(qd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Yd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?X(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):X(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Xd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zd=null;function Qd(){return Zd===null&&(Zd=new No(Xd,16,16,Tn,fn),Zd.name=`DFG_LUT`,Zd.minFilter=tn,Zd.magFilter=tn,Zd.wrapS=Xt,Zd.wrapT=Xt,Zd.generateMipmaps=!1,Zd.needsUpdate=!0),Zd}var $d=class{constructor(e={}){let{canvas:t=jr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=an}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Dn,En,wn]),g=new Set([an,un,cn,hn,pn,mn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=yr;let j=0,M=0,N=null,P=-1,F=null,I=new _i,L=new _i,R=null,z=new ra(0),ee=0,B=t.width,te=t.height,V=1,ne=null,re=null,ie=new _i(0,0,B,te),H=new _i(0,0,B,te),U=!1,ae=new Ko,W=new Jo,oe=!1,G=!1,se=new Si,ce=new Z,le=new _i,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function fe(){return N===null?V:1}let K=n;function pe(e,n){return t.getContext(e,n)}let me,he,q,ge,J,Y,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ie,!1),t.addEventListener(`webglcontextrestored`,Le,!1),t.addEventListener(`webglcontextcreationerror`,Re,!1),K===null){let t=`webgl2`;if(K=pe(t,e),K===null)throw pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Pe()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ie,!1),t.removeEventListener(`webglcontextrestored`,Le,!1),t.removeEventListener(`webglcontextcreationerror`,Re,!1),Fr(`WebGLRenderer: `+e.message),e}function Pe(){me=new yl(K),me.init(),je=new Vd(K,me),he=new $c(K,me,e,je),q=new zd(K,me),he.reversedDepthBuffer&&d&&q.buffers.depth.setReversed(!0),O=K.createFramebuffer(),k=K.createFramebuffer(),A=K.createFramebuffer(),ge=new Sl(K),J=new yd,Y=new Bd(K,me,q,J,he,je,ge),_e=new vl(T),ve=new Wc(K),Me=new Zc(K,ve),ye=new bl(K,ve,ge,Me),be=new wl(K,ye,ve,Me,ge),Oe=new Cl(K,he,Y),Te=new el(J),xe=new vd(T,_e,me,he,Me,Te),Se=new Jd(T,J),Ce=new Cd,we=new Ad(me),De=new Xc(T,_e,q,be,p,s),Ee=new Rd(T,be,he),Ne=new Yd(K,ge,he,q),ke=new Qc(K,me,ge),Ae=new xl(K,me,ge),ge.programs=xe.programs,T.capabilities=he,T.extensions=me,T.properties=J,T.renderLists=Ce,T.shadowMap=Ee,T.state=q,T.info=ge}m!==1009&&(w=new El(m,t.width,t.height,o,r,i));let Fe=new Gd(T,K);this.xr=Fe,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let e=me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(e){e!==void 0&&(V=e,this.setSize(B,te,!1))},this.getSize=function(e){return e.set(B,te)},this.setSize=function(e,n,r=!0){Fe.isPresenting?X(`WebGLRenderer: Can't change size while VR device is presenting.`):(B=e,te=n,t.width=Math.floor(e*V),t.height=Math.floor(n*V),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(B*V,te*V).floor()},this.setDrawingBufferSize=function(e,n,r){B=e,te=n,V=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Fr(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){X(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ie)},this.setViewport=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),q.viewport(I.copy(ie).multiplyScalar(fe()).round())},this.getScissor=function(e){return e.copy(H)},this.setScissor=function(e,t,n,r){e.isVector4?H.set(e.x,e.y,e.z,e.w):H.set(e,t,n,r),q.scissor(L.copy(H).multiplyScalar(fe()).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(e){q.setScissorTest(U=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){re=e},this.getClearColor=function(e){return e.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=De.getClearColor(),r=De.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,K.clearBufferuiv(K.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,K.clearBufferiv(K.COLOR,0,v))}else r|=K.COLOR_BUFFER_BIT}t&&(r|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&K.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ie,!1),t.removeEventListener(`webglcontextrestored`,Le,!1),t.removeEventListener(`webglcontextcreationerror`,Re,!1),De.dispose(),Ce.dispose(),we.dispose(),Y.dispose(),J.dispose(),_e.dispose(),be.dispose(),ye.dispose(),Me.dispose(),Ne.dispose(),xe.dispose(),Fe.dispose(),Fe.removeEventListener(`sessionstart`,Ge),Fe.removeEventListener(`sessionend`,Ke),qe.stop()};function Ie(e){e.preventDefault(),Nr(`WebGLRenderer: Context Lost.`),E=!0}function Le(){Nr(`WebGLRenderer: Context Restored.`),E=!1;let e=ge.autoReset,t=Ee.enabled,n=Ee.autoUpdate,r=Ee.needsUpdate,i=Ee.type;Pe(),ge.autoReset=e,Ee.enabled=t,Ee.autoUpdate=n,Ee.needsUpdate=r,Ee.type=i}function Re(e){Fr(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ze(e){let t=e.target;t.removeEventListener(`dispose`,ze),Be(t)}function Be(e){Ve(e),J.remove(e)}function Ve(e){let t=J.get(e).programs;t!==void 0&&(t.forEach(function(e){xe.releaseProgram(e)}),e.isShaderMaterial&&xe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ue);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=it(e,t,n,r,i);q.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ye.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Me.setup(i,r,s,n,c);let h,g=ke;if(c!==null&&(h=ve.get(c),g=Ae,g.setIndex(h)),i.isMesh)r.wireframe===!0?(q.setLineWidth(r.wireframeLinewidth*fe()),g.setMode(K.LINES)):g.setMode(K.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),q.setLineWidth(e*fe()),i.isLineSegments?g.setMode(K.LINES):i.isLineLoop?g.setMode(K.LINE_LOOP):g.setMode(K.LINE_STRIP)}else i.isPoints?g.setMode(K.POINTS):i.isSprite&&g.setMode(K.TRIANGLES);if(i.isBatchedMesh){if(me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ve.get(c).bytesPerElement:1,o=J.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(K,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function He(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),oe===!0&&Te.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,et(e,t,r),e.side=0,e.needsUpdate=!0,et(e,t,r),e.side=2):et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=we.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),G=this.localClippingEnabled,oe=Te.init(this.clippingPlanes,G),oe===!0&&Te.setGlobalState(this.clippingPlanes,t),D!==null&&Ee.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];He(o,n,t,e),r.add(o)}else He(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=J.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ue=null;function We(e){Ue&&Ue(e)}function Ge(){qe.stop()}function Ke(){qe.start()}let qe=new Uc;qe.setAnimationLoop(We),typeof self<`u`&&qe.setContext(self),this.setAnimationLoop=function(e){Ue=e,Fe.setAnimationLoop(e),e===null?qe.stop():qe.start()},Fe.addEventListener(`sessionstart`,Ge),Fe.addEventListener(`sessionend`,Ke),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Fr(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Fe.enabled===!0&&Fe.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(t),t=Fe.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=we.get(e,C.length),x.init(t),x.state.textureUnits=Y.getTextureUnits(),C.push(x),se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?W.setFromArrayCamera(t):ae.setFromProjectionMatrix(se,Dr,t.reversedDepth),G=this.localClippingEnabled,oe=Te.init(this.clippingPlanes,G),b=Ce.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Fe.enabled===!0&&Fe.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Je(e,t,-1/0,T.sortObjects)}Je(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ne,re),de=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,de&&De.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Te.beginShadows();let i=x.state.shadowsArray;if(Ee.render(i,e,t),oe===!0&&Te.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Xe(n,r,e,i[t]);de&&De.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ye(b,e,n,n.viewport)}}else r.length>0&&Xe(n,r,e,t),de&&De.render(e),Ye(b,e,t)}N!==null&&M===0&&(Y.updateMultisampleRenderTarget(N),Y.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Me.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],Y.setTextureUnits(x.state.textureUnits),oe===!0&&Te.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Je(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?W:ae;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&le.setFromMatrixPosition(e.matrixWorld).applyMatrix4(se);let i=be.update(e),a=e.material;a.visible&&b.push(e,i,a,n,le.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?W:ae;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),le.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),le.copy(e.boundingSphere.center)),le.applyMatrix4(e.matrixWorld).applyMatrix4(se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,le.z,s,t)}}else a.visible&&b.push(e,i,a,n,le.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Je(i[e],t,n,r)}function Ye(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),oe===!0&&Te.setGlobalState(T.clippingPlanes,n),r&&q.viewport(I.copy(r)),i.length>0&&Ze(i,t,n),a.length>0&&Ze(a,t,n),o.length>0&&Ze(o,t,n),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Xe(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=me.has(`EXT_color_buffer_half_float`)||me.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new yi(1,1,{generateMipmaps:!0,type:e?fn:an,minFilter:rn,samples:Math.max(4,he.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(z),ee=T.getClearAlpha(),ee<1&&T.setClearColor(0xffffff,.5),T.clear(),de&&De.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),oe===!0&&Te.setGlobalState(T.clippingPlanes,r),Ze(e,n,r),Y.updateMultisampleRenderTarget(a),Y.updateRenderTargetMipmap(a),me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Qe(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Y.updateMultisampleRenderTarget(a),Y.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(z,ee),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Ze(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Qe(o,t,n,s,l,c)}}function Qe(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function $e(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function et(e,t,n){t.isScene!==!0&&(t=ue);let r=J.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=xe.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=xe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_e.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ze),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rt(e,s),d}else s.uniforms=xe.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=xe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Te.uniform),rt(e,s),r.needsLights=ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=$e(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tt(e,t,n,r,i){let a=J.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Fu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rt(e,t){let n=J.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function it(e,t,n,r,i){t.isScene!==!0&&(t=ue),Y.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:oi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_e.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=J.get(r),b=x.state.lights;if(oe===!0&&(G===!0||e!==F)){let t=e===F&&r.id===P;Te.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Te.numPlanes||v.numIntersection!==Te.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===$e(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?tt(r,t,i,s,h):et(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(q.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){q.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(K,`projectionMatrix`,e.projectionMatrix),A.setValue(K,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(K,ce.setFromMatrixPosition(e.matrixWorld)),he.logarithmicDepthBuffer&&A.setValue(K,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(K,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(K,`sunShadowMap`,b.state.sunShadowMap,Y),b.state.directionalShadowMap.length>0&&A.setValue(K,`directionalShadowMap`,b.state.directionalShadowMap,Y),b.state.spotShadowMap.length>0&&A.setValue(K,`spotShadowMap`,b.state.spotShadowMap,Y),b.state.pointShadowMap.length>0&&A.setValue(K,`pointShadowMap`,b.state.pointShadowMap,Y)),i.isSkinnedMesh){A.setOptional(K,i,`bindMatrix`),A.setOptional(K,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(K,`boneTexture`,e.boneTexture,Y))}i.isBatchedMesh&&(A.setOptional(K,i,`batchingTexture`),A.setValue(K,`batchingTexture`,i._matricesTexture,Y),A.setOptional(K,i,`batchingIdTexture`),A.setValue(K,`batchingIdTexture`,i._indirectTexture,Y),A.setOptional(K,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(K,`batchingColorTexture`,i._colorsTexture,Y));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Oe.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(K,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Qd()),O){if(A.setValue(K,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&at(j,k),a&&r.fog===!0&&Se.refreshFogUniforms(j,a),Se.refreshMaterialUniforms(j,r,V,te,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Fu.upload(K,nt(v),j,Y)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Fu.upload(K,nt(v),j,Y),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(K,`center`,i.center),A.setValue(K,`modelViewMatrix`,i.modelViewMatrix),A.setValue(K,`normalMatrix`,i.normalMatrix),A.setValue(K,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ne.update(n,w),Ne.bind(n,w)}}return w}function at(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=J.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),J.get(e.texture).__webglTexture=t,J.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=J.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=J.get(e);if(o.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(K.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest,q.viewport(I),q.scissor(L),q.setScissorTest(R),P=-1;return}if(o.__webglFramebuffer===void 0)Y.setupRenderTarget(e);else if(o.__hasExternalTextures)Y.rebindTextures(e,J.get(e.texture).__webglTexture,J.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&J.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Y.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=J.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Y.useMultisampledRTT(e)===!1?J.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest}else I.copy(ie).multiplyScalar(V).floor(),L.copy(H).multiplyScalar(V).floor(),R=U;if(n!==0&&(r=O),q.bindFramebuffer(K.FRAMEBUFFER,r)&&q.drawBuffers(e,r),q.viewport(I),q.scissor(L),q.setScissorTest(R),i){let r=J.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=J.get(e.textures[t]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=J.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,t.__webglTexture,n)}P=-1};function st(e){let t=J.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=he.textureFormatReadable(e.format),t.__typeReadable=he.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Fr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){q.bindFramebuffer(K.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let u=st(o);if(u.__formatReadable===!1){Fr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Fr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&K.readPixels(t,n,r,i,je.convert(c),je.convert(l),a)}finally{let e=N===null?null:J.get(N).__webglFramebuffer;q.bindFramebuffer(K.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){q.bindFramebuffer(K.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let d=st(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,f),K.bufferData(K.PIXEL_PACK_BUFFER,a.byteLength,K.STREAM_READ),K.readPixels(t,n,r,i,je.convert(l),je.convert(u),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let p=N===null?null:J.get(N).__webglFramebuffer;q.bindFramebuffer(K.FRAMEBUFFER,p);let m=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Lr(K,m,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,f),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,a),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(f),K.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Y.setTexture2D(e,0),K.copyTexSubImage2D(K.TEXTURE_2D,n,0,0,o,s,i,a),q.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=je.convert(t.format),_=je.convert(t.type),v;t.isData3DTexture?(Y.setTexture3D(t,0),v=K.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Y.setTexture2DArray(t,0),v=K.TEXTURE_2D_ARRAY):(Y.setTexture2D(t,0),v=K.TEXTURE_2D),q.activeTexture(K.TEXTURE0),q.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,t.flipY),q.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),q.pixelStorei(K.UNPACK_ALIGNMENT,t.unpackAlignment);let y=q.getParameter(K.UNPACK_ROW_LENGTH),b=q.getParameter(K.UNPACK_IMAGE_HEIGHT),x=q.getParameter(K.UNPACK_SKIP_PIXELS),S=q.getParameter(K.UNPACK_SKIP_ROWS),C=q.getParameter(K.UNPACK_SKIP_IMAGES);q.pixelStorei(K.UNPACK_ROW_LENGTH,h.width),q.pixelStorei(K.UNPACK_IMAGE_HEIGHT,h.height),q.pixelStorei(K.UNPACK_SKIP_PIXELS,l),q.pixelStorei(K.UNPACK_SKIP_ROWS,u),q.pixelStorei(K.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=J.get(e),r=J.get(t),h=J.get(n.__renderTarget),g=J.get(r.__renderTarget);q.bindFramebuffer(K.READ_FRAMEBUFFER,h.__webglFramebuffer),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,J.get(e).__webglTexture,i,d+n),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,J.get(t).__webglTexture,a,m+n)),K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.DEPTH_BUFFER_BIT,K.NEAREST);q.bindFramebuffer(K.READ_FRAMEBUFFER,null),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||J.has(e)){let n=J.get(e),r=J.get(t);q.bindFramebuffer(K.READ_FRAMEBUFFER,k),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,n.__webglTexture,i),T?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,r.__webglTexture,a),i===0?T?K.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):K.copyTexSubImage2D(v,a,f,p,l,u,o,s):K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.COLOR_BUFFER_BIT,K.NEAREST);q.bindFramebuffer(K.READ_FRAMEBUFFER,null),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?K.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h);q.pixelStorei(K.UNPACK_ROW_LENGTH,y),q.pixelStorei(K.UNPACK_IMAGE_HEIGHT,b),q.pixelStorei(K.UNPACK_SKIP_PIXELS,x),q.pixelStorei(K.UNPACK_SKIP_ROWS,S),q.pixelStorei(K.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&K.generateMipmap(v),q.unbindTexture()},this.initRenderTarget=function(e){J.get(e).__webglFramebuffer===void 0&&Y.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Y.setTextureCube(e,0):e.isData3DTexture?Y.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Y.setTexture2DArray(e,0):Y.setTexture2D(e,0),q.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,q.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=oi._getDrawingBufferColorSpace(e),t.unpackColorSpace=oi._getUnpackColorSpace()}},ef=1e12;function tf(e,t,n,r,i,a,o){for(let a=0;a<r;a++)i[a]=e[t+a*n];let s=0;a[0]=0,o[0]=-1/0,o[1]=1/0;for(let e=1;e<r;e++){let t;do{let n=a[s];t=(i[e]-i[n]+e*e-n*n)/(2*(e-n))}while(t<=o[s]&&--s>-1);s++,a[s]=e,o[s]=t,o[s+1]=1/0}for(let s=0,c=0;s<r;s++){for(;o[c+1]<s;)c++;e[t+s*n]=(s-a[c])**2+i[a[c]]}}function nf(e,t,n){let r=Math.max(t,n),i=new Float64Array(r),a=new Int32Array(r),o=new Float64Array(r+1);for(let r=0;r<t;r++)tf(e,r,t,n,i,a,o);for(let r=0;r<n;r++)tf(e,r*t,1,t,i,a,o)}function rf(e,t,n){let r=new Float64Array(t*n),i=new Float64Array(t*n);for(let t=0;t<e.length;t++){let n=e[t]>127;r[t]=n?0:ef,i[t]=n?ef:0}return nf(r,t,n),nf(i,t,n),Float32Array.from(r,(e,t)=>Math.sqrt(e)-Math.sqrt(i[t]))}var af={x:280,y:280,r:150},of={y:308,r:78},sf=700,cf=(e,t,n)=>e+(t-e)*n,lf=e=>e*e*(3-2*e);function uf({width:e,height:t},n=0){if(e<sf){let r=(.62*t-84-.213*e)/295,i=Math.min(.88*e/360,.46*t/360,Math.max(r,.2))*cf(1,.62,n);return{scale:i,x:e/2-af.x*i,y:t*cf(.38,.24,n)-af.y*i}}let r=Math.min(.88*e/1500,.8*t/560)*cf(1,.62,n);return{scale:r,x:e/2-750*r,y:t*cf(.5,.27,n)-af.y*r}}function df(e,t){let{chapter:n}=bt(e);if(n>=4)return uf(t,1);let r=uf(t),i=lf(_t(e,.02,.05));if(i===0)return r;let a=Math.min(.22*t.height,.3*t.width)/af.r,o={scale:a,x:t.width/2-af.x*a,y:t.height*.33-af.y*a};return{scale:cf(r.scale,o.scale,i),x:cf(r.x,o.x,i),y:cf(r.y,o.y,i)}}function ff({width:e,height:t}){return e<sf?{x:e/2,y:t*.65,size:Math.min(e*1.05,t*.58)}:{x:e*.69,y:t*.5,size:Math.min(e*.56,t*.86)}}var pf=(()=>{let e=0x4e41524e,t=()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};return Array.from({length:24},(e,n)=>({side:(n%2?1:-1)*(.12+.88*t()),lift:.45+.55*t(),size:.13+.3*t()**2}))})(),mf=(e,t,{width:n,height:r})=>Math.hypot(Math.max(e,n-e),Math.max(t,r-t));function hf(e,t,n=24){let r=bt(e),i=df(e,t),a=of.r*i.scale,o={x:i.x+af.x*i.scale,y:i.y+af.y*i.scale,r:af.r*i.scale},s=ff(t);if(r.chapter>=4){let e=lf(r.reform);o.r=cf(mf(o.x,o.y,t)*1.15,o.r,e),s.x=cf(s.x,o.x,e),s.y=cf(s.y,o.y,e),s.size=cf(s.size,400*i.scale,e)}let c=o.y+o.r,l=i.y+of.y*i.scale,u=c-a,d=Math.min(c+2.1*a,t.height-1.3*a),f=Math.sin(Math.PI*r.squeeze),p=Math.sin(Math.PI*r.fall),m=_t(e,.15,.156),h=vt(_t(e,.154,.215)),g=a*(1+.34*f+.22*p)*cf(1,.36,lf(m))*(1+1.1*h),_=a*a/g,v=cf(l,u,lf(r.sink));r.squeeze>0&&(v=cf(u,d,r.squeeze**1.5)),r.fall>0&&(v=cf(d,t.height-a,r.fall**2)),r.impact>0&&(v=t.height-g);let y=r.squeeze>0&&r.squeeze<1?{x0:o.x,y0:c-a*.4,x1:o.x,y1:v,r:a*.5*(1-r.squeeze)**1.2+.5}:null,b=r.impact,x=pf.slice(0,n).map(e=>{let n=a*e.size*Math.min(1,b*8)*(1+.5*vt(_t(b,.1,1))),r=Math.min(t.width*.48,t.height*.95),i=o.x+e.side*r*(1-(1-b)**2),s=t.height-n*.6-t.height*.62*e.lift*(1-Math.abs(e.side)*.45)*4*b*(1-b),c=(1-lf(_t(b,.08,.5)))*.92;return{x:i,y:s,r:n,tx:cf(i,o.x+e.side*_*.8,c),ty:cf(s,t.height,c)}}),S=mf(o.x,t.height,t)*1.2;return{disc:o,drop:{x:o.x,y:v,rx:_,ry:g},dropShape:1-lf(_t(e,.085,.112)),skin:cf(.16,-1.1,lf(_t(r.squeeze,.25,.8)))*a,pinch:{y:c,amount:.5*f},rim:vt(_t(e,.135,.175)),neck:y,beads:x,flood:{x:o.x,y:t.height,r:S*r.flood**1.4,hole:S*.92*_t(r.flood,.3,1)**1.6},figure:s,blend:a*cf(.35,.6,m)}}function gf(){let e=[];return{poke(t,n,r){e=[...e,{x:t,y:n,strength:r,age:0}].slice(-8)},step(t){e=e.map(e=>({...e,age:e.age+t})).filter(e=>e.age<1.5999990000000002)},dents(){return e.map(({x:e,y:t,strength:n,age:r})=>({x:e,y:t,age:r,amount:n*Math.exp(-4*r)*Math.cos(14*r)}))}}}var _f={orange:`#FF4F00`,ember:`#D54715`,lime:`#DAF1CA`,ink:`#0A0A0A`,ground:`#1E1E1E`,flame:`#FFF4E0`,drop:`#FF7A1F`},vf=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),yf=Object.entries(_f).map(([e,t])=>`const vec3 ${e.toUpperCase()} = vec3(${vf(t).map(e=>e.toFixed(5)).join(`, `)});`).join(`
`),bf=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,xf=`
precision highp float;
precision highp sampler2D;

uniform vec2 uView;
uniform float uPixelRatio, uTime, uGloss, uHalo, uSplit, uMove;
uniform vec3 uDisc;
uniform vec4 uDrop;
uniform float uDropShape, uSkin, uRim, uBlend, uUnit, uOpening;
uniform vec2 uPinch;
uniform vec4 uNeck;
uniform float uNeckR;
uniform vec3 uBeads[24];
uniform vec2 uTails[24];
uniform int uBeadCount;
uniform vec4 uFlood;
uniform vec3 uFigure;
uniform int uChapter;
uniform float uMorph, uDistortion;
uniform vec4 uDents[8];
uniform int uDentCount;
uniform sampler2D tDrop, tOne, tTwo, tThree, tFour, pOne, pTwo, pThree, pFour;

out vec4 outColor;

${yf}

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

// ---------- shapes ----------

/* x: figure, y: props. Distances in texture-box widths. */
vec2 texShape(sampler2D t, vec2 p, vec3 box) {
  vec2 uv = (p - box.xy) / box.z + 0.5;
  vec2 c = clamp(uv, 0.004, 0.996);
  return (texture(t, c).rg + length(uv - c)) * box.z;
}

/* Turns the part of the picture near 'part' about the joint 'pivot' by angle a, fading out by 'reach'. */
vec2 swing(vec2 uv, vec2 pivot, vec2 part, float reach, float a) {
  float w = 1.0 - smoothstep(reach * 0.55, reach, length(uv - part));
  float s = sin(a * w), k = cos(a * w);
  vec2 d = uv - pivot;
  return pivot + vec2(k * d.x + s * d.y, -s * d.x + k * d.y);
}

/* The people are never quite still: each one breathes, and moves the way their moment asks. */
vec2 alive(int c, vec2 uv) {
  if (uMove < 0.5 || c > 4) return uv;
  float t = uTime;
  if (c <= 1) {
    // Laid back in the chair: breathing, a foot keeping time, fingers drumming on the knee.
    uv.y += 0.005 * sin(t * 1.4) * (1.0 - smoothstep(0.06, 0.13, length(uv - vec2(0.39, 0.61))));
    uv = swing(uv, vec2(0.83, 0.73), vec2(0.9, 0.71), 0.11, 0.13 * sin(t * 2.3));
    uv = swing(uv, vec2(0.55, 0.53), vec2(0.6, 0.52), 0.07, 0.06 * sin(t * 4.0));
    uv = swing(uv, vec2(0.27, 0.53), vec2(0.21, 0.45), 0.12, 0.035 * sin(t * 0.9));
  } else if (c == 2) {
    // Nodding off against the wall, the hand hanging loose.
    uv = swing(uv, vec2(0.43, 0.53), vec2(0.49, 0.46), 0.14, 0.06 * sin(t * 0.6) - 0.02);
    uv = swing(uv, vec2(0.7, 0.665), vec2(0.73, 0.7), 0.075, 0.14 * sin(t * 1.2));
    uv.x += 0.004 * sin(t * 1.3) * (1.0 - smoothstep(0.08, 0.15, length(uv - vec2(0.31, 0.68))));
  } else if (c == 3) {
    // Rocking on the bench, head in hand, a heel bouncing.
    uv = swing(uv, vec2(0.4, 0.66), vec2(0.5, 0.45), 0.3, 0.025 * sin(t * 1.1));
    uv = swing(uv, vec2(0.7, 0.92), vec2(0.6, 0.89), 0.075, 0.06 * max(0.0, sin(t * 3.2)));
  } else {
    // Running: arms and legs swing against each other, the body bobs.
    float r = sin(t * 4.6);
    uv = swing(uv, vec2(0.59, 0.285), vec2(0.74, 0.33), 0.17, 0.1 * r);
    uv = swing(uv, vec2(0.54, 0.29), vec2(0.37, 0.4), 0.16, 0.1 * r);
    uv = swing(uv, vec2(0.5, 0.53), vec2(0.68, 0.74), 0.22, 0.05 * r);
    uv = swing(uv, vec2(0.49, 0.53), vec2(0.24, 0.7), 0.25, -0.04 * r);
    uv.y += 0.006 * abs(sin(t * 4.6)) * (1.0 - smoothstep(0.3, 0.45, length(uv - vec2(0.55, 0.35))));
  }
  return uv;
}

/* How far the person has moved at this pixel, worked out once and used for the shape and the clothes alike. */
vec2 gMove = vec2(0.0);

vec2 chapterShape(int c, vec2 p) {
  vec2 d;
  if (c <= 1) d = texShape(tOne, p, uFigure);
  else if (c == 2) d = texShape(tTwo, p, uFigure);
  else if (c == 3) d = texShape(tThree, p, uFigure);
  else if (c == 4) d = texShape(tFour, p, uFigure);
  else d = texShape(tDrop, p, uFigure);
  return d;
}

/* The clothes of chapter c's figure at p: premultiplied colour, and how much of the body they cover. */
vec4 paintAt(int c, vec2 p) {
  vec2 uv = (p + gMove - uFigure.xy) / uFigure.z + 0.5;
  if (c > 4 || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec4(0.0);
  vec4 t;
  if (c <= 1) t = texture(pOne, uv);
  else if (c == 2) t = texture(pTwo, uv);
  else if (c == 3) t = texture(pThree, uv);
  else t = texture(pFour, uv);
  // Clothes are lit like the room: dim in the dark street, full in the bright ones.
  float light = c == 2 ? 0.62 : c == 3 ? 0.85 : 1.0;
  return vec4(t.rgb * light, t.a);
}

float ellipse(vec2 p, vec2 r) {
  float a = length(p / r), b = length(p / (r * r));
  return b < 1e-6 ? -min(r.x, r.y) : a * (a - 1.0) / b;
}

float dentAt(vec2 p) {
  float h = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= uDentCount) break;
    vec4 d = uDents[i];
    float r = length(p - d.xy), spread = 34.0 + 190.0 * d.w;
    h += d.z * exp(-r * r / (2.0 * spread * spread)) * cos(r / 22.0 - d.w * 5.0);
  }
  return h;
}

float dropField(vec2 p) {
  // The rim grips the gel as it passes, giving it a waist.
  float grip = uPinch.y * exp(-pow((p.y - uPinch.x) / (uUnit * 0.42), 2.0));
  vec2 q = vec2((p.x - uDrop.x) / (1.0 - grip), p.y - uDrop.y);
  float d = ellipse(q, uDrop.zw) * (1.0 - grip * 0.6);
  if (uDropShape > 0.0) {
    // The logo artwork's box is centered 28 logo units above the drop's bulb.
    float size = uUnit * 400.0 / 78.0;
    float logo = texShape(tDrop, p, vec3(uDrop.x, uDrop.y - uUnit * 28.0 / 78.0, size)).x;
    d = mix(d, logo, uDropShape);
  }
  return d;
}

float limeField(vec2 p) {
  float d = dropField(p);
  if (uNeckR > 0.0) {
    vec2 a = p - uNeck.xy, b = uNeck.zw - uNeck.xy;
    float h = clamp(dot(a, b) / max(dot(b, b), 1.0), 0.0, 1.0);
    float thin = uNeckR * (1.0 - 0.45 * sin(3.14159 * h));
    d = smin(d, length(a - b * h) - thin, uBlend * 0.6);
  }
  for (int i = 0; i < 24; i++) {
    if (i >= uBeadCount) break;
    if (uBeads[i].z > 0.5) {
      vec2 a = p - uBeads[i].xy, b = uTails[i] - uBeads[i].xy;
      float h = clamp(dot(a, b) / max(dot(b, b), 1.0), 0.0, 1.0);
      // Only a strand clearly longer than its bead gets a thin middle.
      float strung = smoothstep(1.0, 3.5, length(b) / uBeads[i].z);
      float r = uBeads[i].z * mix(1.0, mix(1.0, 0.3, smoothstep(0.0, 0.5, h)) * (1.0 + 1.6 * h * h * h), strung);
      d = smin(d, length(a - b * h) - r, uBlend);
    }
  }
  if (uFlood.z > 0.0) {
    vec2 q = p - uFlood.xy;
    float r = length(q), a = atan(q.x, -q.y);
    float shape = 0.075 * sin(a * 5.0 + 1.0) + 0.03 * sin(a * 9.0 + 0.4);
    float lobes = shape * min(uFlood.z, uView.y * 0.6);
    float front = r - uFlood.z - lobes;
    d = smin(d, front, uBlend * 1.6);
    if (uFlood.w > 0.0) d = max(d, uFlood.w + shape * 1.2 * min(uFlood.w, uView.y * 0.6) - r);
  }
  return d + dentAt(p) * 9.0;
}

float discField(vec2 p) {
  vec2 q = p - uDisc.xy;
  float r = length(q);
  float low = pow(max(q.y / max(r, 1.0), 0.0), 10.0);
  float d = r - uDisc.z - low * uRim * uUnit * 0.5;
  if (uSkin > -uUnit) d = smin(d, dropField(p) - uSkin, uUnit * 0.45);
  return d + dentAt(p) * 5.0 * uGloss;
}

// ---------- light ----------

vec3 gel(vec3 base, vec3 edge, float d, vec2 grad, float bevel, vec2 p, float gloss) {
  float t = clamp(-d / bevel, 0.0, 1.0);
  float slope = (1.0 - t) * (1.0 - t);
  vec2 e = vec2(1.5, 0.0);
  float h = dentAt(p);
  vec2 dent = vec2(dentAt(p + e.xy) - h, dentAt(p + e.yx) - h) / e.x;
  vec3 n = normalize(vec3(grad * slope * 1.5 + dent * 14.0, 1.0));
  vec3 key = normalize(vec3(-0.45, -0.75, 0.62)), back = normalize(vec3(0.6, 0.7, 0.35));
  float lit = dot(n, key);
  // Color deepens where light travels along the edge, as it does in jelly.
  vec3 deep = base * mix(base, vec3(1.0), 0.25) * vec3(0.86, 0.95, 0.70);
  vec3 c = mix(deep, base, smoothstep(0.0, 0.85, t)) * (0.82 + 0.30 * lit);
  // Light scattered inside: brighter where the gel is thin, on the side away from the key.
  c += edge * pow(max(dot(n, back), 0.0), 2.0) * slope * 0.42;
  float spec = pow(max(reflect(-key, n).z, 0.0), 46.0);
  float sheen = pow(max(reflect(-back, n).z, 0.0), 22.0) * 0.25;
  c += vec3(1.0, 1.0, 0.96) * (spec * 0.95 + sheen) * min(1.0, slope * 3.0 + length(dent) * 8.0);
  return mix(base, c, gloss);
}

float cover(float d) { return clamp(0.5 - d * uPixelRatio, 0.0, 1.0); }

vec3 grain(vec3 c, vec2 p, float amount) {
  vec2 cell = floor(p);
  float a = hash(cell), b = hash(cell + 71.7);
  c *= 1.0 - amount * 0.55 * a * a;
  return c + amount * 0.30 * b * b * b;
}

vec3 ground(vec2 p) {
  vec2 uv = p / uView;
  vec3 c = GROUND * mix(1.75, 1.05, (uv.x + uv.y) * 0.5);
  return grain(c, p, 0.5);
}

// ---------- the world inside the splatter ----------

void palette(int c, out vec3 back, out vec3 figure, out vec3 prop) {
  // 1 the dentist: a bright orange room and a white figure. 2 the street. 3 fentanyl. The clothes come from paintAt.
  if (c <= 1)      { back = mix(ORANGE, FLAME, 0.12);    figure = vec3(1.0, 0.98, 0.94); prop = mix(EMBER, INK, 0.28); }
  else if (c == 2) { back = mix(INK, GROUND, 0.45);      figure = mix(LIME, INK, 0.42);  prop = mix(EMBER, INK, 0.35); }
  else if (c == 3) { back = mix(INK, EMBER, 0.24);       figure = LIME;                  prop = ORANGE; }
  else if (c == 4) { back = ORANGE;                      figure = LIME;                  prop = EMBER; }
  else             { back = mix(ORANGE, EMBER, 0.35);    figure = LIME;                  prop = EMBER; }
}

vec3 backdrop(int c, vec3 back, vec2 p) {
  float glow = exp(-pow(length((p - uFigure.xy) / uFigure.z), 2.0) * 3.2);
  if (c <= 1) return mix(back * 0.9, vec3(1.0, 0.62, 0.22), glow);
  if (c == 2) return back + LIME * glow * 0.10;
  if (c == 3) return back + EMBER * glow * 0.34;
  if (c == 4) return mix(back, vec3(1.0, 0.46, 0.10), glow * 0.55);
  vec2 q = (p - uDisc.xy) / uDisc.z;
  return mix(ORANGE, EMBER, clamp((q.x + q.y) * 0.25 + 0.5, 0.0, 1.0));
}

vec2 worldField(vec2 p) {
  int c = clamp(uChapter, 1, 5);
  // The person moves; the warp fades out a little way from each moving part, so the room barely does.
  p += gMove;
  vec2 d;
  if (uMorph <= 0.0) {
    d = chapterShape(c, p);
  } else {
    // Strands are pulled upward, like film running backward.
    float pull = sin(3.14159 * uMorph);
    float strand = noise(vec2(p.x / uFigure.z * 5.0, float(c) * 7.0));
    vec2 q = p + vec2(0.0, pull * uFigure.z * (0.05 + 0.34 * strand));
    vec2 r = p - vec2(0.0, (1.0 - uMorph) * pull * uFigure.z * 0.2 * strand);
    vec2 from = chapterShape(c, q), to = chapterShape(c + 1, r);
    d.x = mix(from.x, to.x, smoothstep(0.0, 1.0, uMorph)) - pull * uFigure.z * 0.045;
    // Props melt away before the next ones swell up; blending them would leave shards.
    d.y = min(from.y + uFigure.z * 0.36 * smoothstep(0.0, 0.5, uMorph), to.y + uFigure.z * 0.36 * smoothstep(1.0, 0.5, uMorph));
  }
  return d + dentAt(p) * 6.0;
}

vec3 world(vec2 p) {
  int c = max(uChapter, 1), next = min(c + 1, 5);
  vec2 uv = (p - uFigure.xy) / uFigure.z + 0.5;
  gMove = (alive(c, uv) - uv) * uFigure.z;
  vec3 b0, f0, p0, b1, f1, p1;
  palette(c, b0, f0, p0);
  vec3 back = backdrop(c, b0, p), edge = ORANGE;
  if (c == 4) back = mix(back, backdrop(5, b0, p), smoothstep(0.0, 1.0, uMorph));

  if (uMorph > 0.0 && c < 4) {
    palette(next, b1, f1, p1);
    // The next world rises as a liquid front.
    float wave = (noise(vec2(p.x / uView.x * 5.0, uMorph * 2.0)) - 0.5) * 0.3 + 0.03 * sin(p.x / uView.x * 21.0);
    float front = (p.y / uView.y - mix(1.25, -0.25, uMorph) - wave) * uView.y;
    float k = smoothstep(-1.0, 1.0, front);
    back = mix(back, backdrop(next, b1, p), k);
    back += ORANGE * 0.35 * exp(-abs(front) / 16.0);
    f0 = mix(f0, f1, k);
    p0 = mix(p0, p1, k);
  }

  // The clothes ride on the figure, so they are pulled along with it while one room becomes the next.
  vec4 clothes = paintAt(c, p);
  if (uMorph > 0.0) {
    float pull = sin(3.14159 * uMorph);
    float strand = noise(vec2(p.x / uFigure.z * 5.0, float(c) * 7.0));
    vec2 q = p + vec2(0.0, pull * uFigure.z * (0.05 + 0.34 * strand));
    vec2 r = p - vec2(0.0, (1.0 - uMorph) * pull * uFigure.z * 0.2 * strand);
    clothes = mix(paintAt(c, q), paintAt(c + 1, r), smoothstep(0.3, 0.7, uMorph));
  }
  f0 = f0 * (1.0 - clothes.a) + clothes.rgb;

  float o = max(2.5, uFigure.z / 190.0);
  vec2 d = worldField(p), dx = worldField(p + vec2(o, 0)), dy = worldField(p + vec2(0, o));
  float bevel = uFigure.z * 0.035;
  float gloss = uChapter == 5 ? uGloss : 1.0;

  vec3 col = back;
  if (d.y < 2.0) col = mix(col, gel(p0, vec3(1.0, 0.62, 0.25), d.y, vec2(dx.y - d.y, dy.y - d.y) / o, bevel * 0.5, p, 0.8), cover(d.y));
  float shade = exp(-max(d.x, 0.0) / (uFigure.z * 0.03)) * 0.22 * gloss;
  col *= 1.0 - shade * step(0.0, d.x);
  if (d.x < 2.0) col = mix(col, gel(f0, edge, d.x, vec2(dx.x - d.x, dy.x - d.x) / o, bevel, p, gloss), cover(d.x));
  return col;
}

vec3 worldView(vec2 p) {
  float w = uDistortion, s = min(uView.x, uView.y);
  vec2 q = p / s * 2.6;
  vec2 warp = vec2(noise(q + vec2(0.0, uTime * 0.16)), noise(q + vec2(9.2, -uTime * 0.13))) - 0.5;
  vec2 at = p + warp * s * 0.07 * w;
  vec3 c = world(at);
  if (uSplit * w > 0.001) {
    float shift = s * 0.005 * w * uSplit;
    c.r = world(at + vec2(shift, 0.0)).r;
    c.b = world(at - vec2(shift, 0.0)).b;
  }
  float grey = dot(c, vec3(0.3, 0.59, 0.11));
  return mix(c, vec3(grey), 0.45 * w * w);
}

// ---------- everything ----------

void main() {
  vec2 p = vec2(gl_FragCoord.x, 0.0) / uPixelRatio;
  p.y = uView.y - gl_FragCoord.y / uPixelRatio;
  vec3 col;

  if (uOpening > 0.5) {
    col = ground(p);
    float halo = length(p - uDisc.xy) - uHalo;
    col = mix(col, grain(vec3(1.0, 0.353, 0.0), p, 0.62), cover(halo) * step(uDisc.z + 1.0, uHalo));

    float o = 2.0;
    float d = discField(p);
    if (d < 2.0) {
      vec2 g = vec2(discField(p + vec2(o, 0)) - d, discField(p + vec2(0, o)) - d) / o;
      vec2 q = (p - uDisc.xy) / uDisc.z;
      vec3 base = mix(ORANGE, EMBER, clamp((q.x + q.y) * 0.25 + 0.5, 0.0, 1.0));
      col = mix(col, gel(base, vec3(1.0, 0.75, 0.4), d, g, uUnit * 0.34, p, uGloss), cover(d));
    }

    d = limeField(p);
    vec2 g = vec2(limeField(p + vec2(o, 0)) - d, limeField(p + vec2(0, o)) - d) / o;
    float bevel = uUnit * 0.7;
    if (uFlood.w > 0.0) {
      // Looking through the opening; the gel's inner edge bends the view.
      float inside = length(p - uFlood.xy) - uFlood.w;
      if (inside < uUnit) {
        float lens = exp(-max(d, 0.0) / (uUnit * 1.6));
        vec3 seen = worldView(p + g * lens * uUnit * 1.1);
        col = mix(col, seen, smoothstep(uUnit, 0.0, inside));
      }
    }
    if (d < 2.0) {
      float t = clamp(-d / bevel, 0.0, 1.0);
      // The drop is fire orange, a shade hotter than the disc, with an ember rim.
      vec3 body = gel(DROP, EMBER, d, g, bevel, p, uGloss);
      // Slightly see-through where it is thin.
      body = mix(body, body * (0.45 + 0.9 * col), (0.18 + 0.42 * (1.0 - t)) * uGloss);
      // A soft pool of light gathers low in the body.
      body += FLAME * 0.16 * smoothstep(0.2, 0.9, g.y) * t * (1.0 - t) * 4.0 * uGloss;
      col = mix(col, body, cover(d));
    }
  } else if (uChapter == 5) {
    float d = length(p - uDisc.xy) - uDisc.z;
    col = ground(p);
    if (d < 2.0) {
      vec3 inner = world(p);
      float rim = exp(d / (uUnit * 0.12)) * uGloss;
      col = mix(col, inner + vec3(1.0, 0.7, 0.4) * rim * 0.3, cover(d));
    }
  } else {
    col = worldView(p);
  }

  col = grain(col, p + 13.0, uOpening > 0.5 ? 0.03 : 0.10);
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,Sf={full:{pixelRatio:2,beads:24,split:1},light:{pixelRatio:1.25,beads:10,split:0}},Cf=384,wf=Cf*2,Tf=1024;async function Ef(e,t=wf){e.setAttribute(`width`,t),e.setAttribute(`height`,t);let n=new Image;n.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`,await n.decode();let r=document.createElement(`canvas`);r.width=r.height=t;let i=r.getContext(`2d`,{willReadFrequently:!0});return i.drawImage(n,0,0,t,t),i.getImageData(0,0,t,t).data}async function Df(e,t){let n=e.cloneNode(!0);for(let e of[`figure`,`props`,`paint`])e!==t&&n.querySelector(`#${e}`)?.remove();if(!n.querySelector(`#${t}`))return null;let r=await Ef(n),i=new Uint8ClampedArray(wf*wf);for(let e=0;e<i.length;e++)i[e]=r[e*4+3];return rf(i,wf,wf)}function Of(e){let t=new Float32Array(Cf*Cf);for(let n=0;n<Cf;n++)for(let r=0;r<Cf;r++){let i=n*2*wf+r*2;t[n*Cf+r]=(e[i]+e[i+1]+e[i+wf]+e[i+wf+1])/4/wf}for(let e of[1,Cf,1,Cf]){let n=t;t=n.map((t,r)=>((n[r-e]??t)+2*t+(n[r+e]??t))/4)}return t}async function kf(e){let t=new Uint8Array(4),n=1;if(e?.querySelector(`#paint`)){let r=e.cloneNode(!0);r.querySelector(`#props`)?.remove(),(r.querySelector(`defs`)??r.insertBefore(document.createElementNS(r.namespaceURI,`defs`),r.firstChild)).append(r.querySelector(`#figure`)),t=new Uint8Array(await Ef(r,Tf));for(let e=0;e<t.length;e+=4)for(let n=0;n<3;n++)t[e+n]=Math.round(t[e+n]*t[e+3]/255);n=Tf}let r=new No(t,n,n,bn);return r.minFilter=r.magFilter=tn,r.needsUpdate=!0,r}async function Af(e){let t=new Uint16Array(Cf*Cf*2).fill(Ba.toHalfFloat(4)),n=null;if(e){let r=await fetch(e,{signal:AbortSignal.timeout(15e3)});if(!r.ok)throw Error(`Artwork did not load: ${e}`);n=new DOMParser().parseFromString(await r.text(),`image/svg+xml`).documentElement,[await Df(n,`figure`),await Df(n,`props`)].forEach((e,n)=>{e&&Of(e).forEach((e,r)=>{t[r*2+n]=Ba.toHalfFloat(e)})})}let r=new No(t,Cf,Cf,Tn,fn);return r.minFilter=r.magFilter=tn,r.needsUpdate=!0,[r,await kf(n)]}async function jf(e,{quality:t=`full`,shapes:n,onLost:r,adaptive:i=!0,splatter:a=!0,moving:o=!matchMedia(`(prefers-reduced-motion: reduce)`).matches}){let s=Sf[t],c=await Promise.all([`drop`,`dentist`,`aftermath`,`refills`,`athlete`].map(e=>Af(n[e]))),l=c.map(([e])=>e),u=c.map(([,e])=>e),d=new $d({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`}),f=e=>{e.preventDefault(),r?.()};e.addEventListener(`webglcontextlost`,f);let p=e=>({value:e}),m={uView:p(new Zr),uPixelRatio:p(1),uTime:p(0),uGloss:p(0),uHalo:p(0),uSplit:p(s.split),uDisc:p(new Z),uDrop:p(new _i),uDropShape:p(1),uMove:p(+!!o),uSkin:p(0),uRim:p(0),uBlend:p(1),uUnit:p(1),uOpening:p(1),uPinch:p(new Zr),uNeck:p(new _i),uNeckR:p(0),uBeads:p(Array.from({length:24},()=>new Z)),uTails:p(Array.from({length:24},()=>new Zr)),uBeadCount:p(0),uFlood:p(new _i),uFigure:p(new Z),uChapter:p(0),uMorph:p(0),uDistortion:p(0),uDents:p(Array.from({length:8},()=>new _i)),uDentCount:p(0),tDrop:p(l[0]),tOne:p(l[1]),tTwo:p(l[2]),tThree:p(l[3]),tFour:p(l[4]),pOne:p(u[1]),pTwo:p(u[2]),pThree:p(u[3]),pFour:p(u[4])},h=new Ms({glslVersion:Er,uniforms:m,vertexShader:`in vec3 position;\n${bf}`,fragmentShader:xf,depthTest:!1}),g=new bs(2,2),_=new Ao(g,h);_.frustumCulled=!1;let v=new oa().add(_),y=new gc,b={width:1,height:1},x=1,S=null,C=0,w=0;function T(){let t=Math.min(window.devicePixelRatio||1,s.pixelRatio)*x;d.setPixelRatio(t),d.setSize(b.width,b.height,!1),m.uPixelRatio.value=e.height/b.height,m.uView.value.set(b.width,b.height)}function E(){let e=performance.now(),t=S===null?0:e-S;S=e,t<=0||t>200||(w+=t,++C<45||(w/C>24&&x>.6&&(x=Math.max(.6,x*.8),T()),C=w=0))}let D=!1;d.debug.onShaderError=()=>{D=!0};let O={resize(e){b={...e},T()},render(e,t,n=[]){let r=bt(e),o=hf(e,b,s.beads),c=m,{scale:l}=df(e,b);c.uTime.value=t,c.uGloss.value=r.chapter===5?1-r.reform:_t(e,.015,.07),c.uHalo.value=(150+120*r.wordmark)*l,c.uDisc.value.set(o.disc.x,o.disc.y,o.disc.r),c.uDrop.value.set(o.drop.x,!a&&e>=.15?-1e4:o.drop.y,o.drop.rx,o.drop.ry),c.uDropShape.value=o.dropShape,c.uSkin.value=e>.085?o.skin-(1-_t(e,.085,.105))*78*l:-1e4,c.uRim.value=o.rim,c.uBlend.value=o.blend,c.uUnit.value=78*l,c.uOpening.value=+(e<.25),c.uPinch.value.set(o.pinch.y,o.pinch.amount),c.uNeckR.value=o.neck?o.neck.r:0,o.neck&&c.uNeck.value.set(o.neck.x0,o.neck.y0,o.neck.x1,o.neck.y1),c.uBeadCount.value=a&&r.impact>0?o.beads.length:0,o.beads.forEach((e,t)=>{c.uBeads.value[t].set(e.x,e.y,e.r),c.uTails.value[t].set(e.tx,e.ty)}),c.uFlood.value.set(o.flood.x,o.flood.y,o.flood.r,o.flood.hole),c.uFigure.value.set(o.figure.x,o.figure.y,o.figure.size),c.uChapter.value=r.chapter,c.uMorph.value=r.morph,c.uDistortion.value=r.distortion,c.uDentCount.value=n.length,n.forEach((e,t)=>c.uDents.value[t].set(e.x,e.y,e.amount,e.age)),d.render(v,y),i&&E()},dispose(){e.removeEventListener(`webglcontextlost`,f),[...l,...u].forEach(e=>e.dispose()),g.dispose(),h.dispose(),d.dispose(),d.forceContextLoss()}};if(O.render(0,0),D)throw O.dispose(),Error(`The gel shader did not compile on this device.`);return S=null,O}function Mf(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function Nf(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var Pf={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},Ff={duration:.5,overwrite:!1,delay:0},If,Lf,Rf,zf=1e8,Bf=1/zf,Vf=Math.PI*2,Hf=Vf/4,Uf=0,Wf=Math.sqrt,Gf=Math.cos,Kf=Math.sin,qf=function(e){return typeof e==`string`},Jf=function(e){return typeof e==`function`},Yf=function(e){return typeof e==`number`},Xf=function(e){return e===void 0},Zf=function(e){return typeof e==`object`},Qf=function(e){return e!==!1},$f=function(){return typeof window<`u`},ep=function(e){return Jf(e)||qf(e)},tp=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},np=Array.isArray,rp=/random\([^)]+\)/g,ip=/,\s*/g,ap=/(?:-?\.?\d|\.)+/gi,op=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,sp=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,cp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,lp=/[+-]=-?[.\d]+/,up=/[^,'"\[\]\s]+/gi,dp=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,fp,pp,mp,hp,gp={},_p={},vp,yp=function(e){return(_p=Zp(e,gp))&&gg},bp=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},xp=function(e,t){return!t&&console.warn(e)},Sp=function(e,t){return e&&(gp[e]=t)&&_p&&(_p[e]=t)||gp},Cp=function(){return 0},wp={suppressEvents:!0,isStart:!0,kill:!1},Tp={suppressEvents:!0,kill:!1},Ep={suppressEvents:!0},Dp={},Op=[],kp={},Ap,jp={},Mp={},Np=30,Pp=[],Fp=``,Ip=function(e){var t=e[0],n,r;if(Zf(t)||Jf(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Pp.length;r--&&!Pp[r].targetTest(t););n=Pp[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Eh(e[r],n)))||e.splice(r,1);return e},Lp=function(e){return e._gsap||Ip(Pm(e))[0]._gsap},Rp=function(e,t,n){return(n=e[t])&&Jf(n)?e[t]():Xf(n)&&e.getAttribute&&e.getAttribute(t)||n},zp=function(e,t){return(e=e.split(`,`)).forEach(t)||e},Bp=function(e){return Math.round(e*1e5)/1e5||0},Vp=function(e){return Math.round(e*1e7)/1e7||0},Hp=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Up=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Wp=function(){var e=Op.length,t=Op.slice(0),n,r;for(kp={},Op.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Gp=function(e){return!!(e._initted||e._startAt||e.add)},Kp=function(e,t,n,r){Op.length&&!Lf&&Wp(),e.render(t,n,r||!!(Lf&&t<0&&Gp(e))),Op.length&&!Lf&&Wp()},qp=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(up).length<2?t:qf(e)?e.trim():e},Jp=function(e){return e},Yp=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Xp=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Zp=function(e,t){for(var n in t)e[n]=t[n];return e},Qp=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Zf(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},$p=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},em=function(e){var t=e.parent||fp,n=e.keyframes?Xp(np(e.keyframes)):Yp;if(Qf(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},tm=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},nm=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},rm=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},im=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},am=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},om=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},sm=function(e,t,n,r){return e._startAt&&(Lf?e._startAt.revert(Tp):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},cm=function e(t){return!t||t._ts&&e(t.parent)},lm=function(e){return e._repeat?um(e._tTime,e=e.duration()+e._rDelay)*e:0},um=function(e,t){var n=Math.floor(e=Vp(e/t));return e&&n===e?n-1:n},dm=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},fm=function(e){return e._end=Vp(e._start+(e._tDur/Math.abs(e._ts||e._rts||Bf)||0))},pm=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Vp(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),fm(e),n._dirty||am(n,e)),e},mm=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=dm(e.rawTime(),t),(!t._dur||Om(0,t.totalDuration(),n)-t._tTime>Bf)&&t.render(n,!0)),am(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Bf}},hm=function(e,t,n,r){return t.parent&&im(t),t._start=Vp((Yf(n)?n:!n&&ym(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==fp?Tm(e,n,t):e._time)+t._delay),t._end=Vp(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),nm(e,t,`_first`,`_last`,e._sort?`_start`:0),ym(t)||(e._recent=t),r||mm(e,t),e._ts<0&&pm(e,e._tTime),e},gm=function(e,t){return(gp.ScrollTrigger||bp(`scrollTrigger`,t))&&gp.ScrollTrigger.create(t,e)},_m=function(e,t,n,r,i){if(Fh(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!Lf&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Ap!==fh.frame)return Op.push(e),e._lazy=[i,r],1},vm=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},ym=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},bm=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&vm(e)&&(e._initted||!ym(e))||(e._ts<0||e._dp._ts<0)&&!ym(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=Om(0,e._tDur,t),l=um(s,o),e._yoyo&&l&1&&(a=1-a),l!==um(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||Lf||r||e._zTime===Bf||!t&&e._zTime){if(!e._initted&&_m(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?Bf:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&sm(e,t,n,!0),e._onUpdate&&!n&&Zm(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Zm(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&im(e,1),!n&&!Lf&&(Zm(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},xm=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},Sm=function(e,t,n,r){var i=e._repeat,a=Vp(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Vp(a*(i+1)+e._rDelay*i):a,o>0&&!r&&pm(e,e._tTime=e._tDur*o),e.parent&&fm(e),n||am(e.parent,e),e},Cm=function(e){return e instanceof Oh?am(e):Sm(e,e._dur)},wm={_start:0,endTime:Cp,totalDuration:Cp},Tm=function e(t,n,r){var i=t.labels,a=t._recent||wm,o=t.duration()>=zf?a.endTime(!1):t._dur,s,c,l;return qf(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(np(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},Em=function(e,t,n){var r=Yf(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=Qf(s.vars.inherit)&&s.parent;a.immediateRender=Qf(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Hh(t[0],a,t[i+1])},Dm=function(e,t){return e||e===0?t(e):t},Om=function(e,t,n){return n<e?e:n>t?t:n},km=function(e,t){return!qf(e)||!(t=dp.exec(e))?``:t[1]},Am=function(e,t,n){return Dm(n,function(n){return Om(e,t,n)})},jm=[].slice,Mm=function(e,t){return e&&Zf(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Zf(e[0]))&&!e.nodeType&&e!==pp},Nm=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return qf(e)&&!t||Mm(e,1)?(r=n).push.apply(r,Pm(e)):n.push(e)})||n},Pm=function(e,t,n){return Rf&&!t&&Rf.selector?Rf.selector(e):qf(e)&&!n&&(mp||!ph())?jm.call((t||hp).querySelectorAll(e),0):np(e)?Nm(e,n):Mm(e)?jm.call(e,0):e?[e]:[]},Fm=function(e){return e=Pm(e)[0]||xp(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return Pm(t,n.querySelectorAll?n:n===e?xp(`Invalid scope`)||hp.createElement(`div`):e)}},Im=function(e){return e.sort(function(){return .5-Math.random()})},Lm=function(e){if(Jf(e))return e;var t=Zf(e)?e:{each:e},n=xh(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return qf(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,zf])[1],!S){for(b=-zf;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===zf?0:s?f*u/S-.5:r/S|0,b=0,x=zf,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):Wf(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&Im(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=km(t.amount||t.each)||0,n=n&&f<0?bh(n):n}return f=(p[e]-p.min)/p.max||0,Vp(p.b+(n?n(f):f)*p.v)+p.u}},Rm=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=Vp(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Yf(n)?0:km(n))}},zm=function(e,t){var n=np(e),r,i;return!n&&Zf(e)&&(r=n=e.radius||zf,e.values?(e=Pm(e.values),(i=!Yf(e[0]))&&(r*=r)):e=Rm(e.increment)),Dm(t,n?Jf(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=zf,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Yf(t)?s:s+km(t)}:Rm(e))},Bm=function(e,t,n,r){return Dm(np(e)?!t:n===!0?!!(n=0):!r,function(){return np(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Vm=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},Hm=function(e,t){return function(n){return e(parseFloat(n))+(t||km(n))}},Um=function(e,t,n){return Jm(e,t,0,1,n)},Wm=function(e,t,n){return Dm(n,function(n){return e[~~t(n)]})},Gm=function e(t,n,r){var i=n-t;return np(t)?Wm(t,e(0,t.length),n):Dm(r,function(e){return(i+(e-t)%i)%i+t})},Km=function e(t,n,r){var i=n-t,a=i*2;return np(t)?Wm(t,e(0,t.length-1),n):Dm(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},qm=function(e){return e.replace(rp,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(ip);return Bm(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Jm=function(e,t,n,r,i){var a=t-e,o=r-n;return Dm(i,function(t){return n+((t-e)/a*o||0)})},Ym=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=qf(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(np(t)&&!np(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Zp(np(t)?[]:{},t));if(!u){for(c in n)Ah.call(s,t,c,`get`,n[c]);a=function(e){return Zh(e,s)||(o?t.p:t)}}}return Dm(r,a)},Xm=function(e,t,n){var r=e.labels,i=zf,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Zm=function(e,t,n){var r=e.vars,i=r[t],a=Rf,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&Op.length&&Wp(),o&&(Rf=o),l=s?i.apply(c,s):i.call(c),Rf=a,l},Qm=function(e){return im(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Lf),e.progress()<1&&Zm(e,`onInterrupt`),e},$m,eh=[],th=function(e){if(e){if(e=!e.name&&e.default||e,$f()||e.headless){var t=e.name,n=Jf(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:Cp,render:Zh,add:Ah,kill:$h,modifier:Qh,rawVars:0},a={targetTest:0,get:0,getSetter:qh,aliases:{},register:0};if(ph(),e!==r){if(jp[t])return;Yp(r,Yp($p(e,i),a)),Zp(r.prototype,Zp(i,$p(e,a))),jp[r.prop=t]=r,e.targetTest&&(Pp.push(r),Dp[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}Sp(t,r),e.register&&e.register(gg,r,ng)}else eh.push(e)}},nh=255,rh={aqua:[0,nh,nh],lime:[0,nh,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,nh],navy:[0,0,128],white:[nh,nh,nh],olive:[128,128,0],yellow:[nh,nh,0],orange:[nh,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[nh,0,0],pink:[nh,192,203],cyan:[0,nh,nh],transparent:[nh,nh,nh,0]},ih=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*nh+.5|0},ah=function(e,t,n){var r=e?Yf(e)?[e>>16,e>>8&nh,e&nh]:0:rh.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),rh[e])r=rh[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&nh,r&nh,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&nh,e&nh]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(ap),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=ih(s+1/3,i,a),r[1]=ih(s,i,a),r[2]=ih(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(op),n&&r.length<4&&(r[3]=1),r}else r=e.match(ap)||rh.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/nh,a=r[1]/nh,o=r[2]/nh,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},oh=function(e){var t=[],n=[],r=-1;return e.split(ch).forEach(function(e){var i=e.match(sp)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},sh=function(e,t,n){var r=``,i=(e+r).match(ch),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=ah(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=oh(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(ch,`1`).split(sp),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(ch),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},ch=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in rh)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),lh=/hsl[a]?\(/,uh=function(e){var t=e.join(` `),n;if(ch.lastIndex=0,ch.test(t))return n=lh.test(t),e[1]=sh(e[1],n),e[0]=sh(e[0],n,oh(e[1])),!0},dh,fh=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){vp&&(!mp&&$f()&&(pp=mp=window,hp=pp.document||{},gp.gsap=gg,(pp.gsapVersions||(pp.gsapVersions=[])).push(gg.version),yp(_p||pp.GreenSockGlobals||!pp.gsap&&pp||{}),eh.forEach(th)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},dh=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),dh=0,l=Cp},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),ph(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),ph=function(){return!dh&&fh.wake()},mh={},hh=/^[\d.\-M][\d.\-,\s]/,gh=/["']/g,_h=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(gh,``).trim():+c,r=s.substr(o+1).trim();return t},vh=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},yh=function(e){var t=(e+``).split(`(`),n=mh[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[_h(t[1])]:vh(e).split(`,`).map(qp)):mh._CE&&hh.test(e)?mh._CE(``,e):n},bh=function(e){return function(t){return 1-e(1-t)}},xh=function(e,t){return e&&(Jf(e)?e:mh[e]||yh(e))||t},Sh=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return zp(e,function(e){for(var t in mh[e]=gp[e]=i,mh[a=e.toLowerCase()]=n,i)mh[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=mh[e+`.`+t]=i[t]}),i},Ch=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},wh=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/Vf*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*Kf((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Ch(s);return a=Vf/a,c.config=function(n,r){return e(t,n,r)},c},Th=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Ch(r);return i.config=function(n){return e(t,n)},i};zp(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Sh(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),mh.Linear.easeNone=mh.none=mh.Linear.easeIn,Sh(`Elastic`,wh(`in`),wh(`out`),wh()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Sh(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Sh(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Sh(`Circ`,function(e){return-(Wf(1-e*e)-1)}),Sh(`Sine`,function(e){return e===1?1:-Gf(e*Hf)+1}),Sh(`Back`,Th(`in`),Th(`out`),Th()),mh.SteppedEase=mh.steps=gp.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-Bf;return function(e){return((r*Om(0,a,e)|0)+i)*n}}},Ff.ease=mh[`quad.out`],zp(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return Fp+=e+`,`+e+`Params,`});var Eh=function(e,t){this.id=Uf++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Rp,this.set=t?t.getSetter:qh},Dh=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Sm(this,+e.duration,1,1),this.data=e.data,Rf&&(this._ctx=Rf,Rf.data.push(this)),dh||fh.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Sm(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(ph(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(pm(this,e),!n._dp||n.parent||mm(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&hm(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===Bf||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Kp(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+lm(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+lm(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?um(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-Bf?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?dm(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-Bf?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(Om(-Math.abs(this._delay),i,n),t!==!1),fm(this),om(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ph(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==Bf,r;if(n)for(this._tTime-=Bf,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+Bf){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=Vp(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&hm(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(Qf(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?dm(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=Ep);var t=Lf;return Lf=e,Gp(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),Lf=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Cm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Cm(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(Tm(this,e),Qf(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,Qf(t)),this._dur||(this._zTime=-Bf),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-Bf:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Bf,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-Bf)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=Jf(e)?e:Jp,a=function(){var e=t.then;t.then=null,n&&n(),Jf(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Qm(this)},e}();Yp(Dh.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Bf,_prom:0,_ps:!1,_rts:1});var Oh=function(e){Nf(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=Qf(t.sortChildren),fp&&hm(t.parent||fp,Mf(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&gm(Mf(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return Em(0,arguments,this),this},n.from=function(e,t,n){return Em(1,arguments,this),this},n.fromTo=function(e,t,n,r){return Em(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,em(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Hh(e,t,Tm(this,n),1),this},n.call=function(e,t,n){return hm(this,Hh.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Hh(e,n,Tm(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,em(n).immediateRender=Qf(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,em(r).immediateRender=Qf(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:Vp(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==fp&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=Vp(o%f),o===i?(d=this._repeat,c=a):(_=Vp(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=um(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:Vp(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Zm(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=xm(this,Vp(r),Vp(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Zm(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-Bf);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||Lf&&Gp(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-Bf:Bf);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-Bf)._zTime=c>=r?1:-1,this._ts))return this._start=g,fm(this),this.render(e,t,n);this._onUpdate&&!t&&Zm(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&im(this,1),t||e<0&&!r||!o&&!r&&i||(Zm(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Yf(t)||(t=Tm(this,t,e)),!(e instanceof Dh)){if(np(e))return e.forEach(function(e){return n.add(e,t)}),this;if(qf(e))return this.addLabel(e,t);if(Jf(e))e=Hh.delayedCall(0,e);else return this}return this===e?this:hm(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-zf);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Hh?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return qf(e)?this.removeLabel(e):Jf(e)?this.killTweensOf(e):(e.parent===this&&rm(this,e),e===this._recent&&(this._recent=this._last),am(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Vp(fh.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=Tm(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Hh.delayedCall(0,t||Cp,n);return r.data=`isPause`,this._hasPause=1,hm(this,r,Tm(this,e))},n.removePause=function(e){var t=this._first;for(e=Tm(this,e);t;)t._start===e&&t.data===`isPause`&&im(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)Nh!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=Pm(e),i=this._first,a=Yf(t),o;i;)i instanceof Hh?Up(i._targets,r)&&(a?(!Nh||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=Tm(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Hh.to(n,Yp({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||Bf,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&Sm(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Yp({startAt:{time:Tm(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Xm(this,Tm(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Xm(this,Tm(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+Bf)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=Vp(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return am(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),am(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=zf,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,hm(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=Vp(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;Sm(n,n===fp&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(fp._ts&&(Kp(fp,dm(e,fp)),Ap=fh.frame),fh.frame>=Np){Np+=Pf.autoSleep||120;var t=fp._first;if((!t||!t._ts)&&Pf.autoSleep&&fh._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||fh.sleep()}}},t}(Dh);Yp(Oh.prototype,{_lock:0,_hasPause:0,_forcing:0});var kh=function(e,t,n,r,i,a,o){var s=new ng(this._pt,e,t,0,1,Xh,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=qm(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(cp)||[];u=cp.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?Hp(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=cp.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(lp.test(r)||g)&&(s.e=0),this._pt=s,s},Ah=function(e,t,n,r,i,a,o,s,c,l){Jf(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?Jf(u)?c?e[t.indexOf(`set`)||!Jf(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=Jf(u)?c?Gh:Wh:Uh,p;if(qf(r)&&(~r.indexOf(`random(`)&&(r=qm(r)),r.charAt(1)===`=`&&(p=Hp(d,r)+(km(d)||0),(p||p===0)&&(r=p))),!l||d!==r||Ph)return!isNaN(d*r)&&r!==``?(p=new ng(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Yh:Jh,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&bp(t,r),kh.call(this,e,t,d,r,f,s||Pf.stringFilter,c))},jh=function(e,t,n,r,i){if(Jf(e)&&(e=zh(e,i,t,n,r)),!Zf(e)||e.style&&e.nodeType||np(e)||tp(e))return qf(e)?zh(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=zh(e[o],i,t,n,r);return a},Mh=function(e,t,n,r,i,a){var o,s,c,l;if(jp[e]&&(o=new jp[e]).init(i,o.rawVars?t[e]:jh(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new ng(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==$m))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},Nh,Ph,Fh=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!If,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,P;if(!b||f&&a||(a=`none`),t._ease=xh(a,Ff.ease),t._rEase=x&&(xh(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?Lp(g[0]).harness:0,N=k&&i[k.prop],S=$p(i,Dp),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?Tp:wp),h._lazy=0),o){if(im(t._startAt=Hh.set(g,Yp({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&Qf(c),startAt:null,delay:0,onUpdate:l&&function(){return Zm(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Lf||!s&&!p)&&t._startAt.revert(Tp),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=Yp({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&Qf(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),im(t._startAt=Hh.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Lf?t._startAt.revert(Tp):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,Bf,Bf);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&Qf(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||Ip(g)[C]._gsap,t._ptLookup[C]=j={},kp[O.id]&&Op.length&&Wp(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new ng(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)jp[w]&&(A=Mh(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=Ah.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(Nh=t,fp.killTweensOf(E,j,t.globalTime(n)),P=!t.parent,Nh=0),t._pt&&c&&(kp[O.id]=1)}D&&tg(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,f&&n<=0&&b.render(zf,!0,!0)},Ih=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return Ph=1,e.vars[t]=`+=0`,Fh(e,o),Ph=0,s?xp(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=Bp(n)+km(u.e)),u.b&&(u.b=l.s+km(u.b))},Lh=function(e,t){var n=e[0]?Lp(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Zp({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},Rh=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(np(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},zh=function(e,t,n,r,i){return Jf(e)?e.call(t,n,r,i):qf(e)&&~e.indexOf(`random(`)?qm(e):e},Bh=Fp+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,Vh={};zp(Bh+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return Vh[e]=1}),Bh=Bh.split(`,`);var Hh=function(e){Nf(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:em(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||fp,g=(np(t)||tp(t)?Yf(t[0]):`length`in n)?[t]:Pm(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?Ip(g):xp(`GSAP target `+t+` not found. https://gsap.com`,!Pf.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||ep(s)||ep(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new Oh({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=Mf(a),_._start=0,u||ep(s)||ep(c)){if(b=g.length,C=u&&Lm(u),Zf(u))for(x in u)~Bh.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=$p(n,Vh),y.stagger=0,T&&(y.easeReverse=T),w&&Zp(y,w),S=g[v],y.duration=+zh(s,Mf(a),v,S,g),y.delay=(+zh(c,Mf(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=mh.none;_.duration()?s=c=0:a.timeline=0}else if(f){em(Yp(_.vars.defaults,{ease:`none`})),_._ease=xh(f.ease||n.ease||`none`);var E=0,D,O,k;if(np(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||Rh(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!If&&(Nh=Mf(a),fp.killTweensOf(g),Nh=0),hm(h,Mf(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===Vp(h._time)&&Qf(l)&&cm(Mf(a))&&h.data!==`nested`)&&(a._tTime=-Bf,a.render(Math.max(0,-c)||0)),m&&gm(Mf(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-Bf&&!o?i:e<Bf?0:e,c,l,u,d,f,p,m,h;if(!a)bm(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=Vp(s%d),s===i?(u=this._repeat,c=a):(f=Vp(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=um(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(Vp(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(_m(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Zm(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&sm(this,e,t,n),Zm(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Zm(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&sm(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&im(this,1),!t&&(!o||r)&&(s||r||p)&&(Zm(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){dh||fh.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||Fh(this,a),o=this._ease(a/this._dur),Ih(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(pm(this,0),this.parent||nm(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Qm(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Lf),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,Nh&&Nh.vars.overwrite!==!0)._first||Qm(this),this.parent&&n!==this.timeline.totalDuration()&&Sm(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?Pm(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&tm(r,i))return t===`all`&&(this._pt=0),Qm(this);for(s=this._op=this._op||[],t!==`all`&&(qf(t)&&(d={},zp(t,function(e){return d[e]=1}),t=d),t=Lh(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||rm(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Qm(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return Em(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return Em(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return fp.killTweensOf(e,t,n)},t}(Dh);Yp(Hh.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),zp(`staggerTo,staggerFrom,staggerFromTo`,function(e){Hh[e]=function(){var t=new Oh,n=jm.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var Uh=function(e,t,n){return e[t]=n},Wh=function(e,t,n){return e[t](n)},Gh=function(e,t,n,r){return e[t](r.fp,n)},Kh=function(e,t,n){return e.setAttribute(t,n)},qh=function(e,t){return Jf(e[t])?Wh:Xf(e[t])&&e.setAttribute?Kh:Uh},Jh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Yh=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Xh=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Zh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Qh=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},$h=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?rm(this,t,`_pt`):t.dep||(n=1),t=r;return!n},eg=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},tg=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},ng=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Jh,this.d=o||this,this.set=s||Uh,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=eg,this.m=e,this.mt=n,this.tween=t},e}();zp(Fp+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return Dp[e]=1}),gp.TweenMax=gp.TweenLite=Hh,gp.TimelineLite=gp.TimelineMax=Oh,fp=new Oh({sortChildren:!1,defaults:Ff,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),Pf.stringFilter=uh;var rg=[],ig={},ag=[],og=0,sg=0,cg=function(e){return(ig[e]||ag).map(function(e){return e()})},lg=function(){var e=Date.now(),t=[];e-og>2&&(cg(`matchMediaInit`),rg.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=pp.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),cg(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),og=e,cg(`matchMedia`))},ug=function(){function e(e,t){this.selector=t&&Fm(t),this.data=[],this._r=[],this.isReverted=!1,this.id=sg++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){Jf(e)&&(n=t,t=e,e=Jf);var r=this,i=function(){var e=Rf,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=Fm(n)),Rf=r,a=t.apply(r,arguments),Jf(a)&&r._r.push(a),Rf=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===Jf?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=Rf;Rf=null,e(this),Rf=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Hh&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof Oh?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Hh)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=rg.length;r--;)rg[r].id===this.id&&rg.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(lg):e.removeEventListener(`change`,lg)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),dg=function(){function e(e){this.contexts=[],this.scope=e,Rf&&Rf.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Zf(e)||(e={matches:e});var r=new ug(0,n||this.scope),i=r.conditions={},a,o,s;for(o in Rf&&!r.selector&&(r.selector=Rf.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=pp.matchMedia(e[o]),a&&(rg.indexOf(r)<0&&rg.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(lg):a.addEventListener(`change`,lg),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),fg={registerPlugin:function(){[...arguments].forEach(function(e){return th(e)})},timeline:function(e){return new Oh(e)},getTweensOf:function(e,t){return fp.getTweensOf(e,t)},getProperty:function(e,t,n,r){qf(e)&&(e=Pm(e)[0]);var i=Lp(e||{}).get,a=n?Jp:qp;return n===`native`&&(n=``),e&&(t?a((jp[t]&&jp[t].get||i)(e,t,n,r)):function(t,n,r){return a((jp[t]&&jp[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=Pm(e),e.length>1){var r=e.map(function(e){return gg.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=jp[t],o=Lp(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;$m._pt=0,r.init(e,n?t+n:t,$m,0,[e]),r.render(1,r),$m._pt&&Zh(1,$m)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=gg.to(e,Yp((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return fp.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=xh(e.ease,Ff.ease)),Qp(Ff,e||{})},config:function(e){return Qp(Pf,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!jp[e]&&!gp[e]&&xp(t+` effect requires `+e+` plugin.`)}),Mp[t]=function(e,t,r){return n(Pm(e),Yp(t||{},i),r)},a&&(Oh.prototype[t]=function(e,n,r){return this.add(Mp[t](e,Zf(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){mh[e]=xh(t)},parseEase:function(e,t){return arguments.length?xh(e,t):mh},getById:function(e){return fp.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Oh(e),r,i;for(n.smoothChildTiming=Qf(e.smoothChildTiming),fp.remove(n),n._dp=0,n._time=n._tTime=fp._time,r=fp._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Hh&&r.vars.onComplete===r._targets[0]))&&hm(n,r,r._start-r._delay),r=i;return hm(fp,n,0),n},context:function(e,t){return e?new ug(e,t):Rf},matchMedia:function(e){return new dg(e)},matchMediaRefresh:function(){return rg.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||lg()},addEventListener:function(e,t){var n=ig[e]||(ig[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ig[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Gm,wrapYoyo:Km,distribute:Lm,random:Bm,snap:zm,normalize:Um,getUnit:km,clamp:Am,splitColor:ah,toArray:Pm,selector:Fm,mapRange:Jm,pipe:Vm,unitize:Hm,interpolate:Ym,shuffle:Im},install:yp,effects:Mp,ticker:fh,updateRoot:Oh.updateRoot,plugins:jp,globalTimeline:fp,core:{PropTween:ng,globals:Sp,Tween:Hh,Timeline:Oh,Animation:Dh,getCache:Lp,_removeLinkedListItem:rm,reverting:function(){return Lf},context:function(e){return e&&Rf&&(Rf.data.push(e),e._ctx=Rf),Rf},suppressOverwrites:function(e){return If=e}}};zp(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return fg[e]=Hh[e]}),fh.add(Oh.updateRoot),$m=fg.to({},{duration:0});var pg=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},mg=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=pg(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},hg=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(qf(n)&&(r={},zp(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}mg(e,n)}}}},gg=fg.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Lf?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},hg(`roundProps`,Rm),hg(`modifiers`),hg(`snap`,zm))||fg;Hh.version=Oh.version=gg.version=`3.15.1`,vp=1,$f()&&ph(),mh.Power0,mh.Power1,mh.Power2,mh.Power3,mh.Power4,mh.Linear,mh.Quad,mh.Cubic,mh.Quart,mh.Quint,mh.Strong,mh.Elastic,mh.Back,mh.SteppedEase,mh.Bounce,mh.Sine,mh.Expo,mh.Circ;var _g,vg,yg,bg,xg,Sg,Cg,wg=function(){return typeof window<`u`},Tg={},Eg=180/Math.PI,Dg=Math.PI/180,Og=Math.atan2,kg=1e8,Ag=/([A-Z])/g,jg=/(left|right|width|margin|padding|x)/i,Mg=/[\s,\(]\S/,Ng={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},Pg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Fg=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Ig=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Lg=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Rg=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},zg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Bg=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},Vg=function(e,t,n){return e.style[t]=n},Hg=function(e,t,n){return e.style.setProperty(t,n)},Ug=function(e,t,n){return e._gsap[t]=n},Wg=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Gg=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},Kg=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},qg=`transform`,Jg=qg+`Origin`,Yg=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in Tg&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=Ng[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=m_(i,e)}):this.tfm[t]=o.x?o[t]:m_(i,t),t===Jg&&(this.tfm.zOrigin=o.zOrigin);else return Ng.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(qg)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Jg,n,``)),t=qg}(a||n)&&this.props.push(t,n,a[t])},Xg=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Zg=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(Ag,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Cg(),i&&i.isStart||n[qg]||(Xg(n),r.zOrigin&&n[Jg]&&(n[Jg]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Qg=function(e,t){var n={target:e,props:[],revert:Zg,save:Yg};return e._gsap||gg.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},$g,e_=function(e,t){var n=vg.createElementNS?vg.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):vg.createElement(e);return n&&n.style?n:vg.createElement(e)},t_=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(Ag,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,r_(n)||n,1)||``},n_=`O,Moz,ms,Ms,Webkit`.split(`,`),r_=function(e,t,n){var r=(t||xg).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(n_[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?n_[i]:``)+e},i_=function(){wg()&&window.document&&(_g=window,vg=_g.document,yg=vg.documentElement,xg=e_(`div`)||{style:{}},e_(`div`),qg=r_(qg),Jg=qg+`Origin`,xg.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,$g=!!r_(`perspective`),Cg=gg.core.reverting,bg=1)},a_=function(e){var t=e.ownerSVGElement,n=e_(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),yg.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),yg.removeChild(n),i},o_=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},s_=function(e){var t,n;try{t=e.getBBox()}catch{t=a_(e),n=1}return t&&(t.width||t.height)||n||(t=a_(e)),t&&!t.width&&!t.x&&!t.y?{x:+o_(e,[`x`,`cx`,`x1`])||0,y:+o_(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},c_=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!s_(e))},l_=function(e,t){if(t){var n=e.style,r;t in Tg&&t!==Jg&&(t=qg),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(Ag,`-$1`).toLowerCase())):n.removeAttribute(t)}},u_=function(e,t,n,r,i,a){var o=new ng(e._pt,t,n,0,1,a?Bg:zg);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},d_={deg:1,rad:1,turn:1},f_={grid:1,flex:1},p_=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=xg.style,c=jg.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||d_[i]||d_[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&c_(t),(p||o===`%`)&&(Tg[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],Bp(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==vg&&h.appendChild||(h=vg.body),g=h._gsap,g&&p&&g.width&&c&&g.time===fh.time&&!g.uncache)return Bp(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:l_(t,n)}else(p||o===`%`)&&!f_[t_(h,`display`)]&&(s.position=t_(t,`position`)),h===t&&(s.position=`static`),h.appendChild(xg),m=xg[u],h.removeChild(xg),s.position=`absolute`;return c&&p&&(g=Lp(h),g.time=fh.time,g.width=h[u]),Bp(f?m*a/d:m&&a?d/m*a:0)},m_=function(e,t,n,r){var i;return bg||i_(),t in Ng&&t!==`transform`&&(t=Ng[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),Tg[t]&&t!==`transform`?(i=E_(e,r),i=t===`transformOrigin`?i.svg?i.origin:D_(t_(e,Jg))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=y_[t]&&y_[t](e,t,n)||t_(e,t)||Rp(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?p_(e,t,i,n)+n:i},h_=function(e,t,n,r){if(!n||n===`none`){var i=r_(t,e,1),a=i&&t_(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=t_(e,`borderTopColor`))}var o=new ng(this._pt,e.style,t,0,1,Xh),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=t_(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=t_(e,t)||r,m?e.style[t]=m:l_(e,t)),l=[n,r],uh(l),n=l[0],r=l[1],d=n.match(sp)||[],b=r.match(sp)||[],b.length){for(;u=sp.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=Hp(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=sp.lastIndex-v.length,v||(v=v||Pf.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=p_(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?Bg:zg;return lp.test(r)&&(o.e=0),this._pt=o,o},g_={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},__=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=g_[n]||n,t[1]=g_[r]||r,t.join(` `)},v_=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],Tg[o]&&(s=1,o=o===`transformOrigin`?Jg:qg),l_(n,o);s&&(l_(n,qg),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,E_(n,1),a.uncache=1,Xg(r)))}},y_={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new ng(e._pt,t,n,0,0,v_);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},b_=[1,0,0,1,0,0],x_={},S_=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},C_=function(e){var t=t_(e,qg);return S_(t)?b_:t.substr(7).match(op).map(Bp)},w_=function(e,t){var n=e._gsap||Lp(e),r=e.style,i=C_(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?b_:i):(i===b_&&!e.offsetParent&&e!==yg&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,yg.appendChild(e)),i=C_(e),s?r.display=s:l_(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):yg.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},T_=function(e,t,n,r,i,a){var o=e._gsap,s=i||w_(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==b_&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=s_(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Jg]=`0px 0px`,a&&(u_(a,o,`xOrigin`,c,y),u_(a,o,`yOrigin`,l,b),u_(a,o,`xOffset`,u,o.xOffset),u_(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},E_=function(e,t){var n=e._gsap||new Eh(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=t_(e,Jg)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,ee;return n.svg=!!(e.getCTM&&c_(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[qg]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[qg]===`none`?``:s[qg])),r.scale=r.rotate=r.translate=`none`),S=w_(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),T_(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==b_&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?Og(D,E)*Eg:0,_=O||k?Og(O,k)*Eg+m:0,_&&(p*=Math.abs(Math.cos(_*Dg))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(ee=S[6],R=S[7],F=S[8],I=S[9],L=S[10],z=S[11],l=S[12],u=S[13],d=S[14],C=Og(ee,L),h=C*Eg,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+F*T,N=j*w+I*T,P=ee*w+L*T,F=A*-T+F*w,I=j*-T+I*w,L=ee*-T+L*w,z=R*-T+z*w,A=M,j=N,ee=P),C=Og(-O,L),g=C*Eg,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-F*T,N=D*w-I*T,P=O*w-L*T,z=k*T+z*w,E=M,D=N,O=P),C=Og(D,E),m=C*Eg,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=Bp(Math.sqrt(E*E+D*D+O*O)),p=Bp(Math.sqrt(j*j+ee*ee)),C=Og(A,j),_=Math.abs(C)>2e-4?C*Eg:0,y=z?1/(z<0?-z:z):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!S_(t_(e,qg)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Bp(f),n.scaleY=Bp(p),n.rotation=Bp(m)+o,n.rotationX=Bp(h)+o,n.rotationY=Bp(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Jg]=D_(c)),n.xOffset=n.yOffset=0,n.force3D=Pf.force3D,n.renderTransform=n.svg?P_:$g?N_:k_,n.uncache=0,n},D_=function(e){return(e=e.split(` `))[0]+` `+e[1]},O_=function(e,t,n){var r=km(t);return Bp(parseFloat(t)+parseFloat(p_(e,`x`,n+`px`,r)))+r},k_=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,N_(e,t)},A_=`0deg`,j_=`0px`,M_=`) `,N_=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==A_||l!==A_)){var x=parseFloat(l)*Dg,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*Dg,w=Math.cos(x),a=O_(_,a,S*w*-v),o=O_(_,o,-Math.sin(x)*-v),s=O_(_,s,C*w*-v+v)}h!==j_&&(y+=`perspective(`+h+M_),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==j_||o!==j_||s!==j_)&&(y+=s!==j_||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+M_),c!==A_&&(y+=`rotate(`+c+M_),l!==A_&&(y+=`rotateY(`+l+M_),u!==A_&&(y+=`rotateX(`+u+M_),(d!==A_||f!==A_)&&(y+=`skew(`+d+`, `+f+M_),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+M_),_.style[qg]=y||`translate(0, 0)`},P_=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=Dg,c*=Dg,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=Dg,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=Bp(b),x=Bp(x),S=Bp(S),C=Bp(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=p_(f,`x`,a,`px`),y=p_(f,`y`,o,`px`)),(p||m||h||g)&&(v=Bp(v+p-(p*b+m*S)+h),y=Bp(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=Bp(v+r/100*w.width),y=Bp(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[qg]=w)},F_=function(e,t,n,r,i){var a=360,o=qf(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?Eg:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*kg)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*kg)%a-~~(s/a)*a)),e._pt=u=new ng(e._pt,t,n,r,s,Fg),u.e=c,u.u=`deg`,e._props.push(n),u},I_=function(e,t){for(var n in t)e[n]=t[n];return e},L_=function(e,t,n){var r=I_({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[qg]=t,o=E_(n,1),l_(n,qg),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[qg],a[qg]=t,o=E_(n,1),a[qg]=c),Tg)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=km(c),p=km(l),u=f===p?parseFloat(c):p_(n,s,c,p),d=parseFloat(l),e._pt=new ng(e._pt,o,s,u,d-u,Pg),e._pt.u=p||0,e._props.push(s));I_(o,r)};zp(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});y_[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return m_(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var R_={name:`css`,register:i_,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in bg||i_(),this.styles=this.styles||Qg(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(jp[m]&&Mh(m,t,n,r,e,i)))){if(f=typeof l,p=y_[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=qm(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,ch.lastIndex=0,ch.test(c)||(h=km(c),g=km(l),g?h!==g&&(c=p_(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],qf(c)&&~c.indexOf(`random(`)&&(c=qm(c)),km(c+``)||c===`auto`||(c+=Pf.units[m]||km(m_(e,m))||``),(c+``).charAt(1)===`=`&&(c=m_(e,m))):c=m_(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in Ng&&(m===`autoAlpha`&&(d===1&&m_(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),u_(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=Ng[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in Tg,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=t_(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=t_(e,`perspective`),T?e.style.perspective=T:l_(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||E_(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new ng(this._pt,o,qg,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new ng(this._pt,b,`scaleY`,b.scaleY,(_?Hp(b.scaleY,_+u):u)-b.scaleY||0,Pg),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Jg,0,o[Jg]),l=__(l),b.svg?T_(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&u_(this,b,`zOrigin`,b.zOrigin,g),u_(this,o,m,D_(c),D_(l)));continue}else if(m===`svgOrigin`){T_(e,l,1,x,0,this);continue}else if(m in x_){F_(this,b,m,d,_?Hp(d,_+l):l);continue}else if(m===`smoothOrigin`){u_(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){L_(this,l,e);continue}}else m in o||(m=r_(m)||m);if(v||(u||u===0)&&(d||d===0)&&!Mg.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=km(l)||(m in Pf.units?Pf.units[m]:h),h!==g&&(d=p_(e,m,c,g)),this._pt=new ng(this._pt,v?b:o,m,d,(_?Hp(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?Rg:Pg),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=Lg):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=Ig);else if(m in o)h_.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){bp(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&tg(this)},render:function(e,t){if(t.tween._time||!Cg())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:m_,aliases:Ng,getSetter:function(e,t,n){var r=Ng[t];return r&&r.indexOf(`,`)<0&&(t=r),t in Tg&&t!==Jg&&(e._gsap.x||m_(e,`x`))?n&&Sg===n?t===`scale`?Wg:Ug:(Sg=n||{})&&(t===`scale`?Gg:Kg):e.style&&!Xf(e.style[t])?Vg:~t.indexOf(`-`)?Hg:qh(e,t)},core:{_removeProperty:l_,_getMatrix:w_}};gg.utils.checkPrefix=r_,gg.core.getStyleSaver=Qg,(function(e,t,n,r){var i=zp(e+`,`+t+`,`+n,function(e){Tg[e]=1});zp(t,function(e){Pf.units[e]=`deg`,x_[e]=1}),Ng[i[13]]=e+`,`+t,zp(r,function(e){var t=e.split(`:`);Ng[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),zp(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){Pf.units[e]=`px`}),gg.registerPlugin(R_);var z_=gg.registerPlugin(R_)||gg;z_.core.Tween;function B_(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function V_(e,t,n){return t&&B_(e.prototype,t),n&&B_(e,n),e}var H_,U_,W_,G_,K_,q_,J_,Y_,X_,Z_,Q_,$_,e1,t1=function(){return H_||typeof window<`u`&&(H_=window.gsap)&&H_.registerPlugin&&H_},n1=1,r1=[],i1=[],a1=[],o1=Date.now,s1=function(e,t){return t},c1=function(){var e=X_.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,i1),r.push.apply(r,a1),i1=n,a1=r,s1=function(e,n){return t[e](n)}},l1=function(e,t){return~a1.indexOf(e)&&a1[a1.indexOf(e)+1][t]},u1=function(e){return!!~Z_.indexOf(e)},d1=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},f1=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},p1=`scrollLeft`,m1=`scrollTop`,h1=function(){return Q_&&Q_.isPressed||i1.cache++},g1=function(e,t){var n=function n(r){if(r||r===0){n1&&W_.history.scrollRestoration!==`manual`&&(W_.history.scrollRestoration=`manual`);var i=Q_&&Q_.isPressed;r=n.v=Math.round(r)||(Q_&&Q_.iOS?1:0),e(r),n.cacheID=i1.cache,i&&s1(`ss`,r)}else(t||i1.cache!==n.cacheID||s1(`ref`))&&(n.cacheID=i1.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},_1={s:p1,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:g1(function(e){return arguments.length?W_.scrollTo(e,v1.sc()):W_.pageXOffset||G_[p1]||K_[p1]||q_[p1]||0})},v1={s:m1,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:_1,sc:g1(function(e){return arguments.length?W_.scrollTo(_1.sc(),e):W_.pageYOffset||G_[m1]||K_[m1]||q_[m1]||0})},y1=function(e,t){return(t&&t._ctx&&t._ctx.selector||H_.utils.toArray)(e)[0]||(typeof e==`string`&&H_.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},b1=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},x1=function(e,t){var n=t.s,r=t.sc;u1(e)&&(e=G_.scrollingElement||K_);var i=i1.indexOf(e),a=r===v1.sc?1:2;!~i&&(i=i1.push(e)-1),i1[i+a]||d1(e,`scroll`,h1);var o=i1[i+a],s=o||(i1[i+a]=g1(l1(e,n),!0)||(u1(e)?r:g1(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=H_.getProperty(e,`scrollBehavior`)===`smooth`),s},S1=function(e,t,n){var r=e,i=e,a=o1(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=o1();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=o1();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},C1=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},w1=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},T1=function(){X_=H_.core.globals().ScrollTrigger,X_&&X_.core&&c1()},E1=function(e){return H_=e||t1(),!U_&&H_&&typeof document<`u`&&document.body&&(W_=window,G_=document,K_=G_.documentElement,q_=G_.body,Z_=[W_,G_,K_,q_],H_.utils.clamp,e1=H_.core.context||function(){},Y_=`onpointerenter`in q_?`pointer`:`mouse`,J_=D1.isTouch=W_.matchMedia&&W_.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in W_||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,$_=D1.eventTypes=(`ontouchstart`in K_?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in K_?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return n1=0},500),U_=1),X_||T1(),U_};_1.op=v1,i1.cache=0;var D1=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){U_||E1(H_)||console.warn(`Please gsap.registerPlugin(Observer)`),X_||T1();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,F=e.onEnable,I=e.onDisable,L=e.onClick,R=e.scrollSpeed,z=e.capture,ee=e.allowClicks,B=e.lockAxis,te=e.onLockAxis;this.target=i=y1(i)||K_,this.vars=e,u&&=H_.utils.toArray(u),t||=1e-9,n||=0,d||=1,R||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(W_.getComputedStyle(q_).lineHeight)||22;var V,ne,re,ie,H,U,ae,W=this,oe=0,G=0,se=e.passive||!s&&e.passive!==!1,ce=x1(i,_1),le=x1(i,v1),ue=ce(),de=le(),fe=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&$_[0]===`pointerdown`,K=u1(i),pe=i.ownerDocument||G_,me=[0,0,0],he=[0,0,0],q=0,ge=function(){return q=o1()},J=function(e,t){return(W.event=e)&&u&&b1(e.target,u)||t&&fe&&e.pointerType!==`touch`||A&&A(e,t)},Y=function(){W._vx.reset(),W._vy.reset(),ne.pause(),c&&c(W)},_e=function(){var e=W.deltaX=w1(me),n=W.deltaY=w1(he),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(W,e,n,me,he),r&&(v&&W.deltaX>0&&v(W),y&&W.deltaX<0&&y(W),S&&S(W),T&&W.deltaX<0!=oe<0&&T(W),oe=W.deltaX,me[0]=me[1]=me[2]=0),i&&(x&&W.deltaY>0&&x(W),b&&W.deltaY<0&&b(W),C&&C(W),E&&W.deltaY<0!=G<0&&E(W),G=W.deltaY,he[0]=he[1]=he[2]=0),(ie||re)&&(k&&k(W),re&&=(p&&re===1&&p(W),h&&h(W),0),ie=!1),U&&!(U=!1)&&te&&te(W),H&&=(P(W),!1),V=0},ve=function(e,t,n){me[n]+=e,he[n]+=t,W._vx.update(e),W._vy.update(t),o?V||=requestAnimationFrame(_e):_e()},ye=function(e,t){B&&!ae&&(W.axis=ae=Math.abs(e)>Math.abs(t)?`x`:`y`,U=!0),ae!==`y`&&(me[2]+=e,W._vx.update(e,!0)),ae!==`x`&&(he[2]+=t,W._vy.update(t,!0)),o?V||=requestAnimationFrame(_e):_e()},be=function(e){if(!J(e,1)){e=C1(e,s);var t=e.clientX,r=e.clientY,i=t-W.x,a=r-W.y,o=W.isDragging;W.x=t,W.y=r,(o||(i||a)&&(Math.abs(W.startX-t)>=n||Math.abs(W.startY-r)>=n))&&(re||=o?2:1,o||(W.isDragging=!0),ye(i,a))}},xe=W.onPress=function(e){J(e,1)||e&&e.button||(W.axis=ae=null,ne.pause(),W.isPressed=!0,e=C1(e),oe=G=0,W.startX=W.x=e.clientX,W.startY=W.y=e.clientY,W._vx.reset(),W._vy.reset(),d1(j?i:pe,$_[1],be,se,!0),W.deltaX=W.deltaY=0,g&&g(W))},Se=W.onRelease=function(e){if(!J(e,1)){f1(j?i:pe,$_[1],be,!0);var t=!isNaN(W.y-W.startY),n=W.isDragging,r=n&&(Math.abs(W.x-W.startX)>3||Math.abs(W.y-W.startY)>3),a=C1(e);!r&&t&&(W._vx.reset(),W._vy.reset(),s&&ee&&H_.delayedCall(.08,function(){if(o1()-q>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(pe.createEvent){var t=pe.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,W_,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),W.isDragging=W.isGesturing=W.isPressed=!1,c&&n&&!j&&ne.restart(!0),re&&_e(),m&&n&&m(W),_&&_(W,r)}},Ce=function(e){return e.touches&&e.touches.length>1&&(W.isGesturing=!0)&&M(e,W.isDragging)},we=function(){return(W.isGesturing=!1)||N(W)},Te=function(e){if(!J(e)){var t=ce(),n=le();ve((t-ue)*R,(n-de)*R,1),ue=t,de=n,c&&ne.restart(!0)}},Ee=function(e){if(!J(e)){e=C1(e,s),P&&(H=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?W_.innerHeight:1)*d;ve(e.deltaX*t,e.deltaY*t,0),c&&!j&&ne.restart(!0)}},De=function(e){if(!J(e)){var t=e.clientX,n=e.clientY,r=t-W.x,i=n-W.y;W.x=t,W.y=n,ie=!0,c&&ne.restart(!0),(r||i)&&ye(r,i)}},Oe=function(e){W.event=e,D(W)},ke=function(e){W.event=e,O(W)},Ae=function(e){return J(e)||C1(e,s)&&L(W)};ne=W._dc=H_.delayedCall(l||.25,Y).pause(),W.deltaX=W.deltaY=0,W._vx=S1(0,50,!0),W._vy=S1(0,50,!0),W.scrollX=ce,W.scrollY=le,W.isDragging=W.isGesturing=W.isPressed=!1,e1(this),W.enable=function(e){return W.isEnabled||(d1(K?pe:i,`scroll`,h1),r.indexOf(`scroll`)>=0&&d1(K?pe:i,`scroll`,Te,se,z),r.indexOf(`wheel`)>=0&&d1(i,`wheel`,Ee,se,z),(r.indexOf(`touch`)>=0&&J_||r.indexOf(`pointer`)>=0)&&(d1(i,$_[0],xe,se,z),d1(pe,$_[2],Se),d1(pe,$_[3],Se),ee&&d1(i,`click`,ge,!0,!0),L&&d1(i,`click`,Ae),M&&d1(pe,`gesturestart`,Ce),N&&d1(pe,`gestureend`,we),D&&d1(i,Y_+`enter`,Oe),O&&d1(i,Y_+`leave`,ke),k&&d1(i,Y_+`move`,De)),W.isEnabled=!0,W.isDragging=W.isGesturing=W.isPressed=ie=re=!1,W._vx.reset(),W._vy.reset(),ue=ce(),de=le(),e&&e.type&&xe(e),F&&F(W)),W},W.disable=function(){W.isEnabled&&(r1.filter(function(e){return e!==W&&u1(e.target)}).length||f1(K?pe:i,`scroll`,h1),W.isPressed&&(W._vx.reset(),W._vy.reset(),f1(j?i:pe,$_[1],be,!0)),f1(K?pe:i,`scroll`,Te,z),f1(i,`wheel`,Ee,z),f1(i,$_[0],xe,z),f1(pe,$_[2],Se),f1(pe,$_[3],Se),f1(i,`click`,ge,!0),f1(i,`click`,Ae),f1(pe,`gesturestart`,Ce),f1(pe,`gestureend`,we),f1(i,Y_+`enter`,Oe),f1(i,Y_+`leave`,ke),f1(i,Y_+`move`,De),W.isEnabled=W.isPressed=W.isDragging=!1,I&&I(W))},W.kill=W.revert=function(){W.disable();var e=r1.indexOf(W);e>=0&&r1.splice(e,1),Q_===W&&(Q_=0)},r1.push(W),j&&u1(i)&&(Q_=W),W.enable(f)},V_(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();D1.version=`3.15.1`,D1.create=function(e){return new D1(e)},D1.register=E1,D1.getAll=function(){return r1.slice()},D1.getById=function(e){return r1.filter(function(t){return t.vars.id===e})[0]},t1()&&H_.registerPlugin(D1);var $,O1,k1,A1,j1,M1,N1,P1,F1,I1,L1,R1,z1,B1,V1,H1,U1,W1,G1,K1,q1,J1,Y1,X1,Z1,Q1,$1,e0,t0,n0,r0,i0,a0,o0,s0=1,c0=Date.now,l0=c0(),u0=0,d0=0,f0=function(e,t,n){var r=O0(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},p0=function(e,t){return t&&(!O0(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},m0=function e(){return d0&&requestAnimationFrame(e)},h0=function(){return B1=1},g0=function(){return B1=0},_0=function(e){return e},v0=function(e){return Math.round(e*1e5)/1e5||0},y0=function(){return typeof window<`u`},b0=function(){return $||y0()&&($=window.gsap)&&$.registerPlugin&&$},x0=function(e){return!!~N1.indexOf(e)},S0=function(e){return(e===`Height`?r0:k1[`inner`+e])||j1[`client`+e]||M1[`client`+e]},C0=function(e){return l1(e,`getBoundingClientRect`)||(x0(e)?function(){return Xv.width=k1.innerWidth,Xv.height=r0,Xv}:function(){return $0(e)})},w0=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=l1(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?S0(i):e[`client`+i])||0}},T0=function(e,t){return!t||~a1.indexOf(e)?C0(e):function(){return Xv}},E0=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=l1(e,n))?a()-C0(e)()[i]:x0(e)?(j1[n]||M1[n])-S0(r):e[n]-e[`offset`+r])},D0=function(e,t){for(var n=0;n<G1.length;n+=3)(!t||~t.indexOf(G1[n+1]))&&e(G1[n],G1[n+1],G1[n+2])},O0=function(e){return typeof e==`string`},k0=function(e){return typeof e==`function`},A0=function(e){return typeof e==`number`},j0=function(e){return typeof e==`object`},M0=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},N0=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},P0=Math.abs,F0=`left`,I0=`top`,L0=`right`,R0=`bottom`,z0=`width`,B0=`height`,V0=`Right`,H0=`Left`,U0=`Top`,W0=`Bottom`,G0=`padding`,K0=`margin`,q0=`Width`,J0=`Height`,Y0=`px`,X0=function(e){return k1.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Z0=function(e){var t=X0(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},Q0=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},$0=function(e,t){var n=t&&X0(e)[V1]!==`matrix(1, 0, 0, 1, 0, 0)`&&$.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},ev=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},tv=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},nv=function(e){return function(t){return $.utils.snap(tv(e),t)}},rv=function(e){var t=$.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},iv=function(e){return function(t,n){return rv(tv(e))(t,n.direction)}},av=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},ov=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},sv=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},cv=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},lv={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},uv={toggleActions:`play`,anticipatePin:0},dv={top:0,left:0,center:.5,bottom:1,right:1},fv=function(e,t){if(O0(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in dv?dv[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},pv=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=A1.createElement(`div`),m=x0(n)||l1(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?M1:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===v1?L0:R0)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],mv(p,0,r,_),p},mv=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+q0]=1,i[`border`+o+q0]=0,i[n.p]=t+`px`,$.set(e,i)},hv=[],gv={},_v,vv=function(){return c0()-u0>34&&(_v||=requestAnimationFrame(Vv))},yv=function(){(!Y1||!Y1.isPressed||Y1.startX>M1.clientWidth)&&(i1.cache++,Y1?_v||=requestAnimationFrame(Vv):Vv(),u0||Tv(`scrollStart`),u0=c0())},bv=function(){Q1=k1.innerWidth,Z1=k1.innerHeight},xv=function(e){i1.cache++,(e===!0||!z1&&!J1&&!A1.fullscreenElement&&!A1.webkitFullscreenElement&&(!X1||Q1!==k1.innerWidth||Math.abs(k1.innerHeight-Z1)>k1.innerHeight*.25))&&P1.restart(!0)},Sv={},Cv=[],wv=function e(){return sv(ry,`scrollEnd`,e)||Lv(!0)},Tv=function(e){return Sv[e]&&Sv[e].map(function(e){return e()})||Cv},Ev=[],Dv=function(e){for(var t=0;t<Ev.length;t+=5)(!e||Ev[t+4]&&Ev[t+4].query===e)&&(Ev[t].style.cssText=Ev[t+1],Ev[t].getBBox&&Ev[t].setAttribute(`transform`,Ev[t+2]||``),Ev[t+3].uncache=1)},Ov=function(){i1.cache++,i1.forEach(function(e){return k0(e)&&(e.rec=e())})},kv=function(e,t){var n;for(H1=0;H1<hv.length;H1++)n=hv[H1],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));i0=!0,t&&Dv(t),t||Tv(`revert`)},Av=function(e,t){i1.cache++,(t||!jv)&&i1.forEach(function(e){return k0(e)&&e.cacheID++&&(e.rec=0)}),O0(e)&&(t0=e,k1.history.scrollRestoration!==e&&(k1.history.scrollRestoration=e))},jv,Mv=0,Nv,Pv=function(){if(Nv!==Mv){var e=Nv=Mv;requestAnimationFrame(function(){return e===Mv&&Lv(!0)})}},Fv=function(){M1.appendChild(n0),r0=!Y1&&n0.offsetHeight||k1.innerHeight,M1.removeChild(n0)},Iv=function(e){return F1(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},Lv=function(e,t){if(j1=A1.documentElement,M1=A1.body,N1=[k1,A1,j1,M1],u0&&!e&&!i0)ov(ry,`scrollEnd`,wv);else{Fv(),jv=ry.isRefreshing=!0,i0||Ov();var n=Tv(`refreshInit`);K1&&ry.sort(),t||kv(),i1.forEach(function(e){k0(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),hv.slice(0).forEach(function(e){return e.refresh()}),i0=!1,hv.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),a0=1,Iv(!0),hv.forEach(function(e){var t=E0(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),Iv(!1),a0=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),i1.forEach(function(e){k0(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),Av(t0,1),P1.pause(),Mv++,jv=2,Vv(2),hv.forEach(function(e){return k0(e.vars.onRefresh)&&e.vars.onRefresh(e)}),jv=ry.isRefreshing=!1,Tv(`refresh`)}},Rv=0,zv=1,Bv,Vv=function(e){if(e===2||!jv&&!i0){ry.isUpdating=!0,Bv&&Bv.update(0);var t=hv.length,n=c0(),r=n-l0>=50,i=t&&hv[0].scroll();if(zv=Rv>i?-1:1,jv||(Rv=i),r&&(u0&&!B1&&n-u0>200&&(u0=0,Tv(`scrollEnd`)),L1=l0,l0=n),zv<0){for(H1=t;H1-->0;)hv[H1]&&hv[H1].update(0,r);zv=1}else for(H1=0;H1<t;H1++)hv[H1]&&hv[H1].update(0,r);ry.isUpdating=!1}_v=0},Hv=[F0,I0,R0,L0,K0+W0,K0+V0,K0+U0,K0+H0,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],Uv=Hv.concat([z0,B0,`boxSizing`,`max`+q0,`max`+J0,`position`,K0,G0,G0+U0,G0+V0,G0+W0,G0+H0]),Wv=function(e,t,n){qv(n);var r=e._gsap;if(r.spacerIsNative)qv(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},Gv=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=Hv.length,a=t.style,o=e.style,s;i--;)s=Hv[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[R0]=o[L0]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[z0]=ev(e,_1)+Y0,a[B0]=ev(e,v1)+Y0,a[G0]=o[K0]=o[I0]=o[F0]=`0`,qv(r),o[z0]=o[`max`+q0]=n[z0],o[B0]=o[`max`+J0]=n[B0],o[G0]=n[G0],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Kv=/([A-Z])/g,qv=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||$.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(Kv,`-$1`).toLowerCase())}},Jv=function(e){for(var t=Uv.length,n=e.style,r=[],i=0;i<t;i++)r.push(Uv[i],n[Uv[i]]);return r.t=e,r},Yv=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},Xv={left:0,top:0},Zv=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){k0(e)&&(e=e(s)),O0(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?fv(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),A0(e))f&&(e=$.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&mv(o,n,r,!0);else{k0(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=y1(t,s)||M1,y=$0(_)||{},y&&(y.left||y.top)||X0(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=$0(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=fv(v[0],y[r.d]),x=fv(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&mv(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,mv(a,C,r,w&&C>20||!w&&(u?Math.max(M1[h],j1[h]):a.parentNode[h])<=C+1),u&&(c=$0(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+Y0))}return f&&_&&(h=$0(_),f.seek(d),g=$0(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},Qv=/(webkit|moz|length|cssText|inset)/i,$v=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===M1){for(a in e._stOrig=i.cssText,o=X0(e),o)!+a&&!Qv.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;$.core.getCache(e).uncache=1,t.appendChild(e)}},ey=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t),r}},ty=function(e,t,n){var r={};r[t.p]=`+=`+n,$.set(e,r)},ny=function(e,t){var n=x1(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=ey(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){i1.cache++,t.tween&&Vv()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=$.to(e,a),l};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},ov(e,`wheel`,n.wheelHandler),ry.isTouch&&ov(e,`touchmove`,n.wheelHandler),i},ry=function(){function e(t,n){O1||e.register($)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),e0(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!d0)this.update=this.refresh=this.kill=_0;else{t=Q0(O0(t)||A0(t)||t.nodeType?{trigger:t}:t,uv);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?_1:v1,T=!l&&l!==0,E=y1(t.scroller||k1),D=$.core.getCache(E),O=x0(E),k=(`pinType`in t?t.pinType:l1(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:uv.markers,N=O?0:parseFloat(X0(E)[`border`+w.p2+q0])||0,P=this,F=t.onRefreshInit&&function(){return t.onRefreshInit(P)},I=w0(E,O,w),L=T0(E,O),R=0,z=0,ee=0,B=x1(E,w),te,V,ne,re,ie,H,U,ae,W,oe,G,se,ce,le,ue,de,fe,K,pe,me,he,q,ge,J,Y,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):B,re=B(),i0&&B.rec==null&&(B.rec=re),P.vars=t,n||=t.animation,`refreshPriority`in t&&(K1=1,t.refreshPriority===-9999&&(Bv=P)),D.tweenScroll=D.tweenScroll||{top:ny(E,v1),left:ny(E,_1)},P.tweenTo=te=D.tweenScroll[w.p],P.scrubDuration=function(e){we=A0(e)&&e,we?Ce?Ce.duration(e):Ce=$.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:we,paused:!0,onComplete:function(){return h&&h(P)}}):(Ce&&Ce.progress(1).kill(),Ce=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),xe=0,o||=n.vars.id),v&&((!j0(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in M1.style&&$.set(O?[M1,j1]:E,{scrollBehavior:`auto`}),i1.forEach(function(e){return k0(e)&&e.target===(O?A1.scrollingElement||j1:E)&&(e.smooth=!1)}),ne=k0(v.snapTo)?v.snapTo:v.snapTo===`labels`?nv(n):v.snapTo===`labelsDirectional`?iv(n):v.directional===!1?$.utils.snap(v.snapTo):function(e,t){return rv(v.snapTo)(e,c0()-z<500?0:t.direction)},Te=v.duration||{min:.1,max:2},Te=j0(Te)?I1(Te.min,Te.max):I1(Te,Te),Ee=$.delayedCall(v.delay||we/2||.1,function(){var e=B(),t=c0()-z<500,r=te.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!B1&&R!==e){var i=(e-H)/le,a=n&&!T?n.totalProgress():i,o=t?0:(a-Se)/(c0()-L1)*1e3||0,s=$.utils.clamp(-i,1-i,P0(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=ne(c,P),A0(l)||(l=c),u=Math.max(0,Math.round(H+l*le)),e<=U&&e>=H&&u!==e){if(r&&!r._initted&&r.data<=P0(u-e))return;v.inertia===!1&&(s=l-i),te(u,{duration:Te(P0(Math.max(P0(c-a),P0(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:P0(u-e),onInterrupt:function(){return Ee.restart(!0)&&p&&N0(P,p)},onComplete:function(){P.update(),R=B(),n&&!T&&(Ce?Ce.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),xe=Se=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&N0(P,m)}},e,s*le,u-e-s*le),f&&N0(P,f,te.tween)}}else P.isActive&&R!==e&&Ee.restart(!0)}).pause()),o&&(gv[o]=P),u=P.trigger=y1(u||d!==!0&&d),Ae=u&&u._gsap&&u._gsap.stRevert,Ae&&=Ae(P),d=d===!0?u:y1(d),O0(a)&&(a={targets:u,className:a}),d&&(f===!1||f===K0||(f=!f&&d.parentNode&&d.parentNode.style&&X0(d.parentNode).display===`flex`?!1:G0),P.pin=d,V=$.core.getCache(d),V.spacer?ue=V.pinState:(b&&(b=y1(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),V.spacerIsNative=!!b,b&&(V.spacerState=Jv(b))),V.spacer=K=b||A1.createElement(`div`),K.classList.add(`pin-spacer`),o&&K.classList.add(`pin-spacer-`+o),V.pinState=ue=Jv(d)),t.force3D!==!1&&$.set(d,{force3D:!0}),P.spacer=K=V.spacer,be=X0(d),J=be[f+w.os2],me=$.getProperty(d),he=$.quickSetter(d,w.a,Y0),Gv(d,K,be),fe=Jv(d)),M){se=j0(M)?Q0(M,lv):lv,oe=pv(`scroller-start`,o,E,w,se,0),G=pv(`scroller-end`,o,E,w,se,0,oe),pe=oe[`offset`+w.op.d2];var je=y1(l1(E,`content`)||E);ae=this.markerStart=pv(`start`,o,je,w,se,pe,0,x),W=this.markerEnd=pv(`end`,o,je,w,se,pe,0,x),x&&(ke=$.quickSetter([ae,W],w.a,Y0)),!k&&!(a1.length&&l1(E,`fixedMarkers`)===!0)&&(Z0(O?M1:E),$.set([oe,G],{force3D:!0}),_e=$.quickSetter(oe,w.a,Y0),ye=$.quickSetter(G,w.a,Y0))}if(x){var Me=x.vars.onUpdate,Ne=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),Me&&Me.apply(x,Ne||[])})}if(P.previous=function(){return hv[hv.indexOf(P)-1]},P.next=function(){return hv[hv.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=z1;r!==P.isReverted&&(r&&(De=Math.max(B(),P.scroll.rec||0),ee=P.progress,Oe=n&&n.progress()),ae&&[ae,W,oe,G].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(z1=P,P.update(r)),!d||y&&P.isActive||(r?Wv(d,K,ue):Gv(d,K,X0(d),Y)),r||P.update(r),z1=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!z1&&P.enabled||i){if(d&&r&&u0)ov(e,`scrollEnd`,wv);else{!jv&&F&&F(P),z1=P,te.tween&&!a&&(te.tween.kill(),te.tween=0),Ce&&Ce.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=I(),l=L(),m=x?x.duration():E0(E,w),h=le<=.01||!le,g=0,_=o||0,v=j0(a)?a.end:t.end,b=t.endTrigger||u,S=j0(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&y1(t.pinnedContainer,P),D=u&&Math.max(0,hv.indexOf(P))||0,A=D,j,V,ne,se,pe,he,J,_e,ye,be,xe,Se,we;for(M&&j0(a)&&(Se=$.getProperty(oe,w.p),we=$.getProperty(G,w.p));A-->0;)he=hv[A],he.end||he.refresh(0,1)||(z1=P),J=he.pin,J&&(J===u||J===d||J===C)&&!he.isReverted&&(be||=[],be.unshift(he),he.revert(!0,!0)),he!==hv[A]&&(D--,A--);for(k0(S)&&(S=S(P)),S=f0(S,`start`,P),H=Zv(S,u,s,w,B(),ae,oe,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),k0(v)&&(v=v(P)),O0(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(O0(S)?S.split(` `)[0]:``)+v:(g=fv(v.substr(2),s),v=O0(S)?S:(x?$.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,H):H)+g,b=u)),v=f0(v,`end`,P),U=Math.max(H,Zv(v||(b?`100% 0`:m),b,s,w,B()+g,W,G,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)he=hv[A]||{},J=he.pin,J&&he.start-he._pinPush<=H&&!x&&he.end>0&&(j=he.end-(P._startClamp?Math.max(0,he.start):he.start),(J===u&&he.start-he._pinPush<H||J===C)&&isNaN(S)&&(g+=j*(1-he.progress)),J===d&&(_+=j));if(H+=g,U+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!jv&&(P._endClamp=U||-.001,U=Math.min(U,E0(E,w))),le=U-H||(H-=.01)&&.001,h&&(ee=$.utils.clamp(0,1,$.utils.normalize(H,U,De))),P._pinPush=_,ae&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+B()),$.set([ae,W],j)),d&&!(a0&&P.end>=E0(E,w)))j=X0(d),se=w===v1,ne=B(),q=parseFloat(me(w.a))+_,!m&&U>1&&(xe=(O?A1.scrollingElement||j1:E).style,xe={style:xe,value:xe[`overflow`+w.a.toUpperCase()]},O&&X0(M1)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(xe.style[`overflow`+w.a.toUpperCase()]=`scroll`)),Gv(d,K,j),fe=Jv(d),V=$0(d,!0),_e=k&&x1(E,se?_1:v1)(),f?(Y=[f+w.os2,le+_+Y0],Y.t=K,A=f===G0?ev(d,w)+le+_:0,A&&(Y.push(w.d,A+Y0),K.style.flexBasis!==`auto`&&(K.style.flexBasis=A+Y0)),qv(Y),C&&hv.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&B(De)):(A=ev(d,w),A&&K.style.flexBasis!==`auto`&&(K.style.flexBasis=A+Y0)),k&&(pe={top:V.top+(se?ne-H:_e)+Y0,left:V.left+(se?_e:ne-H)+Y0,boxSizing:`border-box`,position:`fixed`},pe[z0]=pe[`max`+q0]=Math.ceil(V.width)+Y0,pe[B0]=pe[`max`+J0]=Math.ceil(V.height)+Y0,pe[K0]=pe[K0+U0]=pe[K0+V0]=pe[K0+W0]=pe[K0+H0]=`0`,pe[G0]=j[G0],pe[G0+U0]=j[G0+U0],pe[G0+V0]=j[G0+V0],pe[G0+W0]=j[G0+W0],pe[G0+H0]=j[G0+H0],de=Yv(ue,pe,y),jv&&B(0)),n?(ye=n._initted,q1(1),n.render(n.duration(),!0,!0),ge=me(w.a)-q+le+_,ve=Math.abs(le-ge)>1,k&&ve&&de.splice(de.length-2,2),n.render(0,!0,!0),ye||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),q1(0)):ge=le,xe&&(xe.value?xe.style[`overflow`+w.a.toUpperCase()]=xe.value:xe.style.removeProperty(`overflow-`+w.a));else if(u&&B()&&!x)for(V=u.parentNode;V&&V!==M1;)V._pinOffset&&(H-=V._pinOffset,U-=V._pinOffset),V=V.parentNode;be&&be.forEach(function(e){return e.revert(!1,!0)}),P.start=H,P.end=U,re=ie=jv?De:B(),x||jv||i0||(re<De&&B(De),P.scroll.rec=0),P.revert(!1,!0),z=c0(),Ee&&(R=-1,Ee.restart(!0)),z1=0,n&&T&&(n._initted||Oe)&&n.progress()!==Oe&&n.progress(Oe||0,!0).render(n.time(),!0,!0),(h||ee!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||ee||n.vars.immediateRender!==!1)&&n.totalProgress(x&&H<-.001&&!ee?$.utils.normalize(H,U,0):ee,!0),P.progress=h||(re-H)/le===ee?0:ee),d&&f&&(K._pinOffset=Math.round(P.progress*ge)),Ce&&Ce.invalidate(),isNaN(Se)||(Se-=$.getProperty(oe,w.p),we-=$.getProperty(G,w.p),ty(oe,w,Se),ty(ae,w,Se-(o||0)),ty(G,w,we),ty(W,w,we-(o||0))),h&&!jv&&P.update(),c&&!jv&&!ce&&(ce=!0,c(P),ce=!1)}}},P.getVelocity=function(){return(B()-ie)/(c0()-L1)*1e3||0},P.endAnimation=function(){M0(P.callbackAnimation),n&&(Ce?Ce.progress(1):n.paused()?T||M0(n,P.direction<0,1):M0(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(H||P.refresh()||H)+n.labels[e]/n.duration()*le||0},P.getTrailing=function(e){var t=hv.indexOf(P),n=P.direction>0?hv.slice(0,t).reverse():hv.slice(t+1);return(O0(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=H:e.start>=U})},P.update=function(e,t,r){if(!x||r||e){var o=jv===!0?De:P.scroll(),c=e?0:(o-H)/le,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,F;if(t&&(ie=re,re=x?B():o,v&&(Se=xe,xe=n&&!T?n.totalProgress():u)),m&&d&&!z1&&!s0&&u0&&(!u&&H<o+(o-ie)/(c0()-L1)*m?u=1e-4:u===1&&U>o+(o-ie)/(c0()-L1)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!z1&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],F=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||F)&&(F||l||!n)&&(k0(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(Ce&&!z1&&!s0?(Ce._dp._time-Ce._start!==Ce._time&&Ce.render(Ce._dp._time-Ce._start),Ce.resetTo?Ce.resetTo(`totalProgress`,u,n._tTime/n._tDur):(Ce.vars.totalProgress=u,Ce.invalidate().restart())):n&&n.totalProgress(u,!!(z1&&(z||e)))),d){if(e&&f&&(K.style[f+w.os2]=J),!k)he(v0(q+ge*u));else if(O){if(N=!e&&u>p&&U+1>o&&o+1>=E0(E,w),y){if(!e&&(h||N)){var I=$0(d,!0),L=o-H;$v(d,M1,I.top+(w===v1?L:0)+Y0,I.left+(w===v1?0:L)+Y0)}else $v(d,K)}qv(h||N?de:fe),ve&&u<1&&h||he(q+(u===1&&!N?ge:0))}}v&&!te.tween&&!z1&&!s0&&Ee.restart(!0),a&&(M||_&&u&&(u<1||!o0))&&F1(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!z1?(T&&(F&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!o0)&&(s&&M&&N0(P,s),A[b]&&N0(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&N0(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>(A0(S)?S:2500)&&(M0(P.callbackAnimation),Ce?Ce.progress(1):M0(n,D===`reverse`?1:!u,1))):T&&i&&!z1&&i(P)}if(ye){var R=x?o/x.duration()*(x._caScrollDist||0):o;_e(R+ +!!oe._isFlipped),ye(R)}ke&&ke(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,ov(E,`resize`,xv),O||ov(E,`scroll`,yv),F&&ov(e,`refreshInit`,F),t!==!1&&(P.progress=ee=0,re=ie=R=B()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&te?te.tween:Ce},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:p0(e,n&&!!P._startClamp),end:p0(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(Y&&e){var t=Y.indexOf(w.d)+1;Y[t]=parseFloat(Y[t])+e+Y0,Y[1]=parseFloat(Y[1])+e+Y0,qv(Y)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||Ce&&Ce.pause(),De=0,V&&(V.uncache=1),F&&sv(e,`refreshInit`,F),Ee&&(Ee.pause(),te.tween&&te.tween.kill()&&(te.tween=0)),!O)){for(var r=hv.length;r--;)if(hv[r].scroller===E&&hv[r]!==P)return;sv(E,`resize`,xv),O||sv(E,`scroll`,yv)}},P.kill=function(e,r){P.disable(e,r),Ce&&!r&&Ce.kill(),o&&delete gv[o];var i=hv.indexOf(P);i>=0&&hv.splice(i,1),i===H1&&zv>0&&H1--,i=0,hv.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||jv||i0||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),ae&&[ae,W,oe,G].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),Bv===P&&(Bv=0),d&&(V&&(V.uncache=1),i=0,hv.forEach(function(e){return e.pin===d&&i++}),i||(V.spacer=0)),t.onKill&&t.onKill(P)},hv.push(P),P.enable(!1,!1),Ae&&Ae(P),n&&n.add&&!le){var Pe=P.update;P.update=function(){P.update=Pe,i1.cache++,H||U||P.refresh()},$.delayedCall(.01,P.update),le=.01,H=U=0}else P.refresh();d&&Pv()}},e.register=function(t){return O1||=($=t||b0(),y0()&&window.document&&e.enable(),d0),O1},e.defaults=function(e){if(e)for(var t in e)uv[t]=e[t];return uv},e.disable=function(e,t){d0=0,hv.forEach(function(n){return n[t?`kill`:`disable`](e)}),sv(k1,`wheel`,yv),sv(A1,`scroll`,yv),clearInterval(R1),sv(A1,`touchcancel`,_0),sv(M1,`touchstart`,_0),av(sv,A1,`pointerdown,touchstart,mousedown`,h0),av(sv,A1,`pointerup,touchend,mouseup`,g0),P1.kill(),D0(sv);for(var n=0;n<i1.length;n+=3)cv(sv,i1[n],i1[n+1]),cv(sv,i1[n],i1[n+2])},e.enable=function(){if(k1=window,A1=document,j1=A1.documentElement,M1=A1.body,$){if(F1=$.utils.toArray,I1=$.utils.clamp,e0=$.core.context||_0,q1=$.core.suppressOverwrites||_0,t0=k1.history.scrollRestoration||`auto`,Rv=k1.pageYOffset||0,$.core.globals(`ScrollTrigger`,e),M1){d0=1,n0=document.createElement(`div`),n0.style.height=`100vh`,n0.style.position=`absolute`,Fv(),m0(),D1.register($),e.isTouch=D1.isTouch,$1=D1.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),X1=D1.isTouch===1,ov(k1,`wheel`,yv),N1=[k1,A1,j1,M1],$.matchMedia?(e.matchMedia=function(e){var t=$.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},$.addEventListener(`matchMediaInit`,function(){Ov(),kv()}),$.addEventListener(`matchMediaRevert`,function(){return Dv()}),$.addEventListener(`matchMedia`,function(){Lv(0,1),Tv(`matchMedia`)}),$.matchMedia().add(`(orientation: portrait)`,function(){return bv(),bv})):console.warn(`Requires GSAP 3.11.0 or later`),bv(),ov(A1,`scroll`,yv);var t=M1.hasAttribute(`style`),n=M1.style,r=n.borderTopStyle,i=$.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=$0(M1),v1.m=Math.round(a.top+v1.sc())||0,_1.m=Math.round(a.left+_1.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(M1.setAttribute(`style`,``),M1.removeAttribute(`style`)),R1=setInterval(vv,250),$.delayedCall(.5,function(){return s0=0}),ov(A1,`touchcancel`,_0),ov(M1,`touchstart`,_0),av(ov,A1,`pointerdown,touchstart,mousedown`,h0),av(ov,A1,`pointerup,touchend,mouseup`,g0),V1=$.utils.checkPrefix(`transform`),Uv.push(V1),O1=c0(),P1=$.delayedCall(.2,Lv).pause(),G1=[A1,`visibilitychange`,function(){var e=k1.innerWidth,t=k1.innerHeight;A1.hidden?(U1=e,W1=t):(U1!==e||W1!==t)&&xv()},A1,`DOMContentLoaded`,Lv,k1,`load`,Lv,k1,`resize`,xv],D0(ov),hv.forEach(function(e){return e.enable(0,1)}),o=0;o<i1.length;o+=3)cv(sv,i1[o],i1[o+1]),cv(sv,i1[o],i1[o+2])}else A1&&A1.addEventListener(`DOMContentLoaded`,function t(){e.enable(),A1.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(o0=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(R1)||(R1=n)&&setInterval(vv,n),`ignoreMobileResize`in t&&(X1=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(D0(sv)||D0(ov,t.autoRefreshEvents||`none`),J1=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=y1(e),r=i1.indexOf(n),i=x0(n);~r&&i1.splice(r,i?6:2),t&&(i?a1.unshift(k1,t,M1,t,j1,t):a1.unshift(n,t))},e.clearMatchMedia=function(e){hv.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(O0(e)?y1(e):e).getBoundingClientRect(),i=r[n?z0:B0]*t||0;return n?r.right-i>0&&r.left+i<k1.innerWidth:r.bottom-i>0&&r.top+i<k1.innerHeight},e.positionInViewport=function(e,t,n){O0(e)&&(e=y1(e));var r=e.getBoundingClientRect(),i=r[n?z0:B0],a=t==null?i/2:t in dv?dv[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/k1.innerWidth:(r.top+a)/k1.innerHeight},e.killAll=function(e){if(hv.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=Sv.killAll||[];Sv={},t.forEach(function(e){return e()})}},e}();ry.version=`3.15.1`,ry.saveStyles=function(e){return e?F1(e).forEach(function(e){if(e&&e.style){var t=Ev.indexOf(e);t>=0&&Ev.splice(t,5),Ev.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),$.core.getCache(e),e0())}}):Ev},ry.revert=function(e,t){return kv(!e,t)},ry.create=function(e,t){return new ry(e,t)},ry.refresh=function(e){return e?xv(!0):(O1||ry.register())&&Lv(!0)},ry.update=function(e){return++i1.cache&&Vv(e===!0?2:0)},ry.clearScrollMemory=Av,ry.maxScroll=function(e,t){return E0(e,t?_1:v1)},ry.getScrollFunc=function(e,t){return x1(y1(e),t?_1:v1)},ry.getById=function(e){return gv[e]},ry.getAll=function(){return hv.filter(function(e){return e.vars.id!==`ScrollSmoother`})},ry.isScrolling=function(){return!!u0},ry.snapDirectional=rv,ry.addEventListener=function(e,t){var n=Sv[e]||(Sv[e]=[]);~n.indexOf(t)||n.push(t)},ry.removeEventListener=function(e,t){var n=Sv[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},ry.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=$.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&k0(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return k0(a)&&(a=a(),ov(ry,`refresh`,function(){return a=t.batchMax()})),F1(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(ry.create(t))}),n};var iy=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},ay=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(D1.isTouch?` pinch-zoom`:``):`none`,t===j1&&e(M1,n)},oy={auto:1,scroll:1},sy=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||$.core.getCache(i),o=c0(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==M1&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(oy[(s=X0(i)).overflowY]||oy[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!x0(i)&&(oy[(s=X0(i)).overflowY]||oy[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},cy=function(e,t,n,r){return D1.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=sy,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&ov(A1,D1.eventTypes[0],dy,!1,!0)},onDisable:function(){return sv(A1,D1.eventTypes[0],dy,!0)}})},ly=/(input|label|select|textarea)/i,uy,dy=function(e){var t=ly.test(e.target.tagName);(t||uy)&&(e._gsapAllow=!0,uy=t)},fy=function(e){j0(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=y1(e.target)||j1,l=$.core.globals().ScrollSmoother,u=l&&l.get(),d=$1&&(e.content&&y1(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=x1(c,v1),p=x1(c,_1),m=1,h=(D1.isTouch&&k1.visualViewport?k1.visualViewport.scale*k1.visualViewport.width:k1.outerWidth)/k1.innerWidth,g=0,_=k0(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=cy(c,e.type,!0,i),x=function(){return y=!1},S=_0,C=_0,w=function(){s=E0(c,v1),C=I1(+!!$1,s),n&&(S=I1(0,E0(c,_1))),v=Mv},T=function(){d._gsap.y=v0(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=v0(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=v0((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=i1.cache,Vv()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&$.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return $1&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=v0((k1.visualViewport&&k1.visualViewport.scale||1)/h),D.pause(),e!==m&&ay(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=Mv},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{i1.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=iy(p,i,o,E0(c,_1)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=iy(f,i,o,E0(c,v1)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),($1&&D.vars.scrollY>=s||i>=s-1)&&$.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),c0()-g>1e3&&(v=0,g=c0())},e.onChange=function(e,t,r,i,a){if(Mv!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&Vv()},e.onEnable=function(){ay(c,!n&&`x`),ry.addEventListener(`refresh`,j),ov(k1,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){ay(c,!0),sv(k1,`resize`,j),ry.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new D1(e),o.iOS=$1,$1&&!f()&&f(1),$1&&$.ticker.add(_0),A=o._dc,D=$.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:ey(f,f(),function(){return D.pause()})},onUpdate:Vv,onComplete:A.vars.onComplete}),o};ry.sort=function(e){if(k0(e))return hv.sort(e);var t=k1.pageYOffset||0;return ry.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+k1.innerHeight}),hv.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},ry.observe=function(e){return new D1(e)},ry.normalizeScroll=function(e){if(e===void 0)return Y1;if(e===!0&&Y1)return Y1.enable();if(e===!1)Y1&&Y1.kill(),Y1=e;else{var t=e instanceof D1?e:fy(e);return Y1&&Y1.target===t.target&&Y1.kill(),x0(t.target)&&(Y1=t),t}},ry.core={_getVelocityProp:S1,_inputObserver:cy,_scrollers:i1,_proxies:a1,bridge:{ss:function(){u0||Tv(`scrollStart`),u0=c0()},ref:function(){return z1}}},b0()&&$.registerPlugin(ry),z_.registerPlugin(ry),ry.config({ignoreMobileResize:!0});var py=`narcannet-place`;function my(){try{return JSON.parse(sessionStorage.getItem(py))}catch{return null}}function hy(e){try{sessionStorage.setItem(py,JSON.stringify(e))}catch{}}function gy({element:e,at:t,returning:n,onProgress:r}){let i=ry.create({trigger:e,start:`top top`,end:`bottom bottom`,onUpdate:e=>r(e.progress),onRefresh:e=>r(e.progress)}),a=()=>`${window.innerWidth} ${e.offsetHeight}`,o=()=>window.scrollY>i.end?{past:window.scrollY-i.end}:{p:(window.scrollY-i.start)/(i.end-i.start)},s=a(),c=o(),l=e=>{ry.refresh(),window.scrollTo(0,e.past===void 0?i.start+e.p*(i.end-i.start):i.end+e.past),ry.update(),s=a(),c=o()},u=()=>{a()===s&&(c=o())},d=()=>{a()!==s&&l(c)},f=()=>hy(o());window.addEventListener(`scroll`,u,{passive:!0}),window.addEventListener(`resize`,d),window.addEventListener(`pagehide`,f);let p=n?my():null;return p?l(p):t!==void 0&&l({p:t}),r(i.progress),{restored:!!p,goTo:e=>l({p:e}),yAt:e=>i.start+e*(i.end-i.start),stop(){i.kill(),window.removeEventListener(`scroll`,u),window.removeEventListener(`resize`,d),window.removeEventListener(`pagehide`,f)}}}var _y=e=>Math.min(1,Math.max(0,e)),vy=e=>e.toLocaleString(`en-US`),yy=.8;function by(e,t){let n=_y(e/yy)*t.length,r=t.map((e,t)=>_y(n-t)),i=Math.round(t.reduce((e,t,n)=>e+t.deaths*r[n],0));return{years:Math.floor(n),running:i,growth:r}}var xy=[16849,17415,19394,23518,25785,27424,29813,34425,36010,36450,37004,38329,41340,41502,43982,47055,52404,63632,70237,67367,70630,91799,106699,107941,105007,81313,69973].map((e,t)=>({year:1999+t,deaths:e,provisional:1999+t>=2024})),Sy=[`John C. Pooh Bear`,`Jeff S.`,`Vince M.`,`Dave E.`,`Jason S.`,`Danny S.`,`Bear (the one and only)`,`Billy B. & Nick B.`,`Billy lil cousin`,`JJ Coleman`],Cy=.25,wy=.04;function Ty(e){return{intro:_t(e,0,.2),names:Sy.map((t,n)=>_t(e,Cy+n*wy,Cy+(n+1)*wy)),more:_t(e,.68,.74),family:_t(e,.78,.92)}}z_.registerPlugin(ry);function Ey(e,t){let n=n=>{e.dataset.progress=n.toFixed(4),t(n)},r=ry.create({trigger:e.querySelector(`.scrub`),start:`top top`,end:`bottom bottom`,onUpdate:e=>n(e.progress),onRefresh:e=>n(e.progress)});return n(r.progress),{stop(){r.kill(),e.dataset.progress=`0`}}}var Dy=160;function Oy(e){let t=[...e.querySelectorAll(`rect.bar`)],n=[...e.querySelectorAll(`.callout`)],r=e.querySelector(`.tally-number`),i=e.querySelector(`.count-end`),a=e.querySelector(`.chart`),o=0,s=``,c=e=>e.replace(/\d(?=(?:,?\d){0,2}$)/g,()=>String(Math.floor(Math.random()*10))),l=Ey(e,e=>{let{running:l,growth:u}=by(e,xy);t.forEach((e,t)=>{e.style.transform=`scaleY(${u[t]})`});for(let e of n)e.style.opacity=u[xy.findIndex(t=>t.year===+e.dataset.for)];s=vy(l);let d=l===0||e>=.8;r.textContent=d?s:c(s),clearTimeout(o),d||(o=setTimeout(()=>{r.textContent=s},Dy));let f=_t(e,.8,.88);i.style.opacity=f,i.classList.toggle(`shown`,f>.5),a.style.opacity=1-.85*f,a.style.setProperty(`--closing`,f)});return{stop(){l.stop(),clearTimeout(o);for(let e of[...t,...n,i,a])e.removeAttribute(`style`);i.classList.remove(`shown`),r.textContent=vy(xy.reduce((e,t)=>e+t.deaths,0))}}}var ky=(e,t)=>{e.style.opacity=t,e.style.transform=`translateY(${((1-t)*.5).toFixed(3)}em)`};function Ay(e){let t=[...e.querySelectorAll(`.names li`)],n=e.querySelector(`.losses`),r=e.querySelector(`.more`),i=e.querySelector(`.family`),a=Ey(e,e=>{let a=Ty(e);n.style.opacity=1-a.family,t.forEach((e,t)=>ky(e,a.names[t])),ky(r,a.more),ky(i,a.family)});return{stop(){a.stop();for(let e of[...t,n,r,i])e.removeAttribute(`style`)}}}function jy(e=document){let t=[Oy(e.querySelector(`#count`)),Ay(e.querySelector(`#why`))];return ry.refresh(),{stop(){t.forEach(e=>e.stop())}}}var My=e=>Math.min(1,Math.max(0,e)),Ny=(e,t)=>Array.from({length:t},(n,r)=>My(e*t-r));function Py(e){let t=e.querySelectorAll(`.word`);if(t.length)return[...t];let n=[],r=e.ownerDocument.createTreeWalker(e,4);for(;r.nextNode();)n.push(r.currentNode);for(let t of n){let n=t.data.split(/(\s+)/).filter(Boolean).map(t=>{if(/^\s+$/.test(t))return e.ownerDocument.createTextNode(t);let n=e.ownerDocument.createElement(`span`);return n.className=`word`,n.textContent=t,n});t.replaceWith(...n)}return[...e.querySelectorAll(`.word`)]}var Fy={1:[.25,.42],2:[.42,.58],3:[.58,.75],4:[.75,.9]},Iy=44,Ly=(e,t,n)=>e+(t-e)*n,Ry=e=>e.map(([e,t])=>`${e.toFixed(1)},${t.toFixed(1)}`).join(` `),zy=(e,t)=>{if(e===5)return _t(t,.945,.97);let[n,r]=Fy[e];return _t(t,n+.004,n+.022)*(1-_t(t,r-.04,r-.024))};function By(e){let t=t=>e.querySelector(t),n=t(`#logo`),r=t(`#icon`),i=t(`#trim`),a=t(`#beat`),o=t(`#wordmark`),s=t(`#pulse`),c=t(`#pulse .done`),l=t(`#pulse .ahead`),u=t(`.cue`),d=[...e.querySelectorAll(`[data-chapter-copy]`)].map(e=>[Number(e.dataset.chapterCopy),e]),f=d.filter(([e])=>Fy[e]).map(([e,t])=>[e,Py(t.querySelector(`h2`))]),p=a.getAttribute(`points`).split(` `).map(e=>e.split(`,`).map(Number)),m=n.getAttribute(`viewBox`);n.removeAttribute(`viewBox`);function h(e,t,n){let r=uf(n,e),{scale:i,x:a,y:s}=r;n.width<700&&(i=.88*n.width/910,a=n.width/2-945*i,s=r.y+(e?440:575)*r.scale-190*i),o.setAttribute(`transform`,`translate(${a-(1-t)*40},${s}) scale(${i})`),o.style.opacity=t}return{update(t,n,o,m=0){e.dataset.chapter=t.chapter,e.dataset.progress=n.toFixed(4);let g=t.chapter===5,_=df(n,o),v=_t(n,.955,.975);r.setAttribute(`transform`,`translate(${_.x},${_.y}) scale(${_.scale})`),i.style.opacity=g?v:t.wordmark,h(+!!g,g?v:t.wordmark,o),u.style.opacity=1-_t(n,.004,.02);let y=s.getBoundingClientRect().top-e.querySelector(`.stage`).getBoundingClientRect().top,b=g?0:_t(n,.05,.1),x=b*b*(3-2*b),S=1+.05*Math.max(0,Math.sin(m*5))**6*(1-b);a.setAttribute(`points`,Ry(p.map(([e,t],n)=>[Ly(_.x+(280+(e-280)*S)*_.scale,n/(p.length-1)*o.width,x),Ly(_.y+(314+(t-314)*S)*_.scale,y+Iy/2+(t-314)*.4,x)]))),a.setAttribute(`stroke-width`,Ly(10*_.scale,3,x)),a.style.stroke=`color-mix(in srgb, var(--lime) ${x*100}%, var(--ink))`,a.style.opacity=g?v:1-_t(n,.095,.105);let C=Ry(P({width:o.width,height:Iy,seconds:m,...t.pulse}));l.setAttribute(`points`,C),c.setAttribute(`points`,C),c.style.clipPath=`inset(-10px ${(1-n)*100}% -10px 0)`,s.style.opacity=_t(n,.09,.1);let w=t.morph>.5?t.chapter+1:t.chapter;s.style.color=w===1||g&&t.reform<.5?`var(--ink)`:`var(--lime)`;for(let[e,t]of d){let r=zy(e,n);t.style.opacity=r,t.classList.toggle(`shown`,r>.5)}for(let[e,t]of f){let[r,i]=Fy[e];Ny(_t(n,r,r+.4*(i-r)),t.length).forEach((e,n)=>{t[n].style.opacity=e;let r=1-e;t[n].style.transform=`translateX(${(-r*1.4).toFixed(3)}em) skewX(${(-r*28).toFixed(1)}deg) scaleX(${(1+r*.5).toFixed(3)})`})}},release(){n.setAttribute(`viewBox`,m),a.setAttribute(`points`,Ry(p)),a.setAttribute(`stroke-width`,10);for(let[,e]of d)e.classList.remove(`shown`);for(let[,e]of f)for(let t of e)t.removeAttribute(`style`);for(let e of[r,o])e.removeAttribute(`transform`);for(let e of[i,a,o,u,s,c,...d.map(e=>e[1])])e.removeAttribute(`style`)}}}var Vy=[.33,.5,.66,.82,.98],Hy=e=>e*e*(3-2*e),Uy=new Set([`ArrowUp`,`ArrowDown`,`PageUp`,`PageDown`,`Home`,`End`,` `]);function Wy(e){let t=(e?.textContent??``).trim().split(/\s+/).filter(Boolean).length;return Math.min(24,3+t/4)}function Gy(e,{progress:t,yAt:n,onStart:r=()=>{},onEnd:i=()=>{}}){let a=Vy.map((t,n)=>e.querySelector(`[data-chapter-copy="${n+1}"]`)),o=[{to:.15,s:2.6},{to:.2,s:1.4},{build:1.5},{to:.27,s:1.6},{to:Vy[0],s:1.2}];for(let e=1;e<Vy.length;e++)o.push({wait:Wy(a[e-1])},{to:Vy[e],s:2.6});let s=[],c=null,l=!1,u=!1,d=0,f=null,p=!1,m=0,h=new AbortController,g={passive:!0,signal:h.signal},_=e=>{e?.target?.closest?.(`.tour-timer`)||(c=null,s=[],f=null,d=performance.now()+(l?5e3:700))};window.addEventListener(`wheel`,_,g),window.addEventListener(`touchstart`,_,g),window.addEventListener(`keydown`,e=>{Uy.has(e.key)&&_()},g),window.addEventListener(`scroll`,()=>{f!==null&&Math.abs(window.scrollY-f)>40&&_()},g);let v=e=>{let t=o.findIndex(t=>t.to!==void 0&&t.to>e+.01);if(t<0)return[];if(t===0)return o.slice();let n=Vy.findIndex(t=>Math.abs(t-e)<.03);return[{wait:n>=0?Wy(a[n])*.8:2.5},...o.slice(t)]};return{step(e){let t=m?e-m:0;return m=e,p&&c&&(c.until===void 0?c.start+=t:c.until+=t),this.advance(e)},advance(e){let a=t();if(a<=0){l=u=!1,c=null,s=[],f=null;return}if(a>=.975&&!(c&&c.to!==void 0&&c.to>=.975))return l&&(u=!0),c=null,s=[],f=null,null;if(e<d)return;if(!c&&!s.length){if(u)return;if(!l){if(a>.12)return;l=!0,r()}if(s=v(a),!s.length){u=!0;return}}if(!c){let t=s.shift();c=t.build===void 0?t.wait===void 0?{from:a,to:t.to,start:e,ms:t.s*1e3}:{until:e+t.wait*1e3,total:t.wait}:{until:e+t.build*1e3,building:!0}}if(c.until!==void 0)return e>=c.until?(c=null,null):c.building?null:{left:(c.until-e)/1e3,total:c.total};if(p)return null;let o=Math.min(1,(e-c.start)/c.ms),m=c.from+(c.to-c.from)*Hy(o);f=Math.round(n(m)),window.scrollTo({top:f,behavior:`instant`}),o>=1&&(c=null,s.length||(u=!0,f=null,i()))},hold(e){p=e},stop(){h.abort()}}}var Ky=`narcannet-from-respond`;function qy(){try{new URLSearchParams(location.search).get(`from`)===`respond`&&sessionStorage.setItem(Ky,`1`)}catch{}return!0}function Jy(e){document.querySelector(`.tour-banner`)?.remove();let t=document.createElement(`p`);t.className=`tour-banner`,t.setAttribute(`role`,`status`),t.textContent=e,document.body.append(t),t.addEventListener(`animationend`,e=>{e.animationName===`tour-banner-out`&&t.remove()})}var Yy=3;function Xy(e){let t=document.createElement(`button`);t.type=`button`,t.className=`tour-timer`,t.innerHTML=`<span class="tour-timer-fill" aria-hidden="true"></span><span class="tour-timer-label">Reading time</span>`;let n=t.querySelector(`.tour-timer-fill`),r=t.querySelector(`.tour-timer-label`);document.body.append(t);let i=!1,a=n=>{i!==n&&(i=n,t.classList.toggle(`held`,n),e(n))};t.addEventListener(`pointerdown`,e=>{e.preventDefault(),t.setPointerCapture?.(e.pointerId),a(!0)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(e,()=>a(!1));t.addEventListener(`contextmenu`,e=>e.preventDefault()),t.addEventListener(`keydown`,e=>{(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),a(!0))}),t.addEventListener(`keyup`,e=>{(e.key===` `||e.key===`Enter`)&&a(!1)});let o=``;return{show(e){let a=!!e||i;if(t.classList.toggle(`on`,a),!e)return;n.style.transform=`scaleX(${Math.min(1,Math.max(0,1-e.left/e.total)).toFixed(4)})`;let s=i?`Holding. Let go to go on`:e.left<=Yy?`Need more time, hold until finished`:`Reading time`;s!==o&&(o=s,r.textContent=s),t.classList.toggle(`last-call`,e.left<=Yy&&!i)},remove(){a(!1),t.remove()}}}var Zy=document.documentElement,Qy={1:.33,2:.5,3:.66,4:.82,5:.98},$y=.5;function e2(e,t,n){let r=e.querySelector(`#fluid`),i=`idle`,a=0,o=0,s=0,c=0,l={width:1,height:1},u=()=>{e.dataset.splash=i,e.dataset.bursts=a};return u(),t?{resize(e){l=e,t.resize(e)},update(e,d){s=e;let f=Dt(e);if(f.opacity>0&&i!==`burst`){let e=hf(St,l,0).drop;t.clear(),t.burst(At({x:l.width/2,y:e.y+e.ry},l,n===`light`?8:14)),i=`burst`,a++,o=0,u()}else e<.15&&i===`burst`&&(i=`drained`,o=$y,u());if(o>0&&(o=Math.max(0,o-d),o===0&&t.clear()),r.style.opacity=Math.max(f.opacity,o/$y),r.style.backgroundColor=`rgb(30 30 30 / ${f.veil})`,t.smoke(f.soot),e>.2&&i===`burst`){c+=Math.min(d,.1);for(let e=0;e<3;e++){let n=Ot(c,l,e);t.stir(n.x,n.y,n.dx,n.dy,{room:!0})}}if(e>.15+.02&&e<.25&&i===`burst`){c+=Math.min(d,.1);for(let e=0;e<3;e++){let n=Math.sin(c*(1.7+e*.4)+e*2)*.12;t.stir(l.width*(.18+.32*e+n),l.height*.97,n*60,-l.height*.022,{room:!0})}}if(e>.25){let e=ff(l);r.style.maskImage=r.style.webkitMaskImage=`radial-gradient(circle at ${e.x.toFixed(0)}px ${e.y.toFixed(0)}px, rgb(0 0 0 / 0.28) ${(e.size*.3).toFixed(0)}px, #000 ${(e.size*.62).toFixed(0)}px)`}else r.style.maskImage=r.style.webkitMaskImage=``;(f.running||o>0)&&t.step(d)},stir(e,n,r,a){i===`burst`&&Dt(s).opacity>0&&t.stir(e,n,r,a)}}:{resize(){},update(){},stir(){}}}var t2=()=>document.readyState===`complete`?Promise.resolve():new Promise(e=>window.addEventListener(`load`,()=>setTimeout(e),{once:!0}));function n2(){let e=window.innerHeight/2;return[...document.querySelectorAll(`.opening, .chapter, main > section:not(#story), footer`)].find(t=>{let n=t.getBoundingClientRect();return n.top<=e&&n.bottom>e})}function r2(e,t,n,r,i,a){let o=e.querySelector(`.stage`),s=window.scrollY>0?n2():null,c=s?.getBoundingClientRect().top,l=()=>({width:o.clientWidth,height:o.clientHeight}),u=0,d=!0,f=!0,p=performance.now(),m=()=>{};i.push(()=>m()),Zy.classList.add(`live`),i.push(()=>Zy.classList.remove(`live`,`gel-ready`));let h=By(e);i.push(()=>h.release());let g=gy({element:e,returning:a,at:Qy[s?.dataset.chapterCopy],onProgress:e=>{u=e}});i.push(()=>g.stop());let _=qy(),v=Gy(e,{progress:()=>u,yAt:g.yAt,onStart:()=>{_&&Jy(`Autoscroll activated, stop scrolling`)},onEnd:()=>{_&&Jy(`Start scrolling`)}}),y=_?Xy(e=>v.hold(e)):null;y&&i.push(()=>y.remove()),i.push(()=>v.stop());let b=jy(document);i.push(()=>b.stop()),!g.restored&&s&&!e.contains(s)&&window.scrollBy(0,s.getBoundingClientRect().top-c);let x=l();t.resize(x);let S=e2(o,n,r);S.resize(x),i.push(()=>{delete o.dataset.splash,delete o.dataset.bursts});let C=gf(),w=e=>{let n=Math.max(0,e-p)/1e3;C.step(n),p=e,h.update(bt(u),u,x,e/1e3),t.render(u,e/1e3,C.dents()),S.update(u,n)},T=e=>{if(!f)return;d&&w(e);let t=v.step(e);y?.show(t),requestAnimationFrame(T)};i.push(()=>{f=!1});let E=new ResizeObserver(()=>{x=l(),t.resize(x),S.resize(x)});E.observe(o),i.push(()=>E.disconnect());let D=new IntersectionObserver(([e])=>{d=e.isIntersecting});D.observe(e),i.push(()=>D.disconnect());let O=new AbortController,k={passive:!0,signal:O.signal};i.push(()=>O.abort());let A=(e,t)=>{d&&C.poke(e.clientX,e.clientY-o.getBoundingClientRect().top,t)};window.addEventListener(`pointermove`,e=>{let t=Math.hypot(e.movementX,e.movementY);t>2&&A(e,Math.min(1,t/40)),t>0&&d&&S.stir(e.clientX,e.clientY-o.getBoundingClientRect().top,e.movementX,e.movementY)},k),window.addEventListener(`pointerdown`,e=>A(e,1),k),e.querySelector(`.ending`).addEventListener(`focusin`,()=>{u<.97&&g.goTo(Qy[5])},k),i.push(()=>{let t=e.getBoundingClientRect().bottom>window.innerHeight/2,n=t?e.querySelector(`[data-chapter-copy="${bt(u).chapter}"]`):n2(),r=t?0:n?.getBoundingClientRect().top;m=()=>{n?window.scrollBy(0,n.getBoundingClientRect().top-r):window.scrollTo(0,0)}}),w(performance.now()),Zy.classList.add(`gel-ready`),requestAnimationFrame(T)}function i2(e,{returning:t=!1}={}){let n=document.querySelector(`#story`),r=n.querySelector(`#gel`).cloneNode(),i=[];n.querySelector(`#gel`).replaceWith(r);let a=n.querySelector(`#fluid`).cloneNode();n.querySelector(`#fluid`).replaceWith(a);let o=new URLSearchParams(location.search).get(`fluid`)===`off`,s=!1,c=()=>{if(!s)for(s=!0;i.length;)i.pop()()};return(async()=>{let l=o?null:await Jt(a,{quality:e}).catch(e=>(console.warn(`The fire burst could not start, so the jelly splatter is shown.`,e),null));l&&i.push(()=>l.dispose());let u=await jf(r,{quality:e,shapes:{drop:ft,aftermath:lt,refills:pt,dentist:dt,athlete:ut},onLost:c,splatter:!l});i.push(()=>u.dispose()),await t2(),s?(u.dispose(),l?.dispose()):r2(n,u,l,e,i,t)})().catch(e=>{console.warn(`The moving version could not start, so the still one is shown.`,e),c()}),c}var a2=new URL(`americas-GUxIeOy6.json`,import.meta.url).href,o2=new URL(`places-us-BXrYYmB8.json`,import.meta.url).href,s2=new URL(`world-8xqD9CKW.json`,import.meta.url).href,c2=`255 79 0`;function l2(e){let t=e.getBoundingClientRect(),n=Math.min(2,window.devicePixelRatio||1),r=Math.max(1,Math.round(t.width)),i=Math.max(1,Math.round(t.height));(e.width!==Math.round(r*n)||e.height!==Math.round(i*n))&&(e.width=Math.round(r*n),e.height=Math.round(i*n));let a=e.getContext(`2d`);return a.setTransform(n,0,0,n,0,0),{ctx:a,width:r,height:i}}function u2(e,t){let n=new Float32Array(e.length);for(let r=0;r<e.length;r+=2){let[i,a]=t(e[r],e[r+1]);n[r]=i,n[r+1]=a}return n}var d2=(e,t)=>e.map(e=>u2(e.flat(),t));function f2(e,t=.6){let n=(e,t)=>`${Math.round(e*10)},${Math.round(t*10)}`,r=new Set;for(let t=0;t<e.length;t+=2)r.add(n(e[t],e[t+1]));let i=new Uint8Array(e.length/2);for(let a=0;a<e.length;a+=2){let o=e[a],s=e[a+1];i[a/2]=+!![[t,0],[-t,0],[0,t],[0,-t]].some(([e,t])=>!r.has(n(o+e,s+t)))}return i}function p2(e,t,n,r,i,{radius:a,inland:o,coast:s}){for(let[c,l]of[[0,o],[1,s]]){e.fillStyle=l,e.beginPath();for(let o=0,s=0;o<t.length;o+=2,s++){if(n[s]!==c)continue;let l=t[o]*r.k+r.x,u=t[o+1]*r.k+r.y;l<-a||u<-a||l>i.width+a||u>i.height+a||(e.moveTo(l+a,u),e.arc(l,u,a,0,Math.PI*2))}e.fill()}}function m2(e,t,n,{colour:r,width:i}){e.strokeStyle=r,e.lineWidth=i,e.lineJoin=`round`,e.beginPath();for(let r of t)for(let t=0;t<r.length;t+=2){let i=r[t]*n.k+n.x,a=r[t+1]*n.k+n.y;t===0?e.moveTo(i,a):e.lineTo(i,a)}e.stroke()}function h2(e,[t,n],[r,i],a){let o=(t+r)/2-(i-n)*.12,s=(n+i)/2+(r-t)*.12;if(e.moveTo(t,n),a>=1){e.quadraticCurveTo(o,s,r,i);return}let c=Math.max(2,Math.ceil(24*a));for(let l=1;l<=c;l++){let u=l/c*a,d=1-u;e.lineTo(d*d*t+2*d*u*o+u*u*r,d*d*n+2*d*u*s+u*u*i)}}function g2(e,{nodes:t,links:n},r,i){let a=e=>{let[t,n]=r[e];return[t*i.k+i.x,n*i.k+i.y]},o=Math.min(2.2,1+Math.log2(i.k)*.25);e.save(),e.globalCompositeOperation=`lighter`,e.lineCap=`round`;for(let[t,r]of[[6*o,.12],[1.6*o,.9]]){e.lineWidth=t,e.strokeStyle=`rgb(${c2} / ${r})`,e.beginPath();for(let t of n)t.drawn>0&&h2(e,a(t.from),a(t.to),t.drawn);e.stroke()}for(let n of t){if(n.on<=0)continue;let[t,r]=a(n.name),i=n.name===`Philadelphia`,s=(i?7:4)*o*n.on,c=e.createRadialGradient(t,r,0,t,r,s*4);c.addColorStop(0,`rgb(${c2} / ${.55*n.on})`),c.addColorStop(1,`rgb(${c2} / 0)`),e.fillStyle=c,e.fillRect(t-s*4,r-s*4,s*8,s*8),e.fillStyle=`rgb(${c2} / ${n.on})`,e.beginPath(),e.arc(t,r,s,0,Math.PI*2),e.fill(),i&&(e.fillStyle=`rgb(255 244 224 / ${n.on})`,e.beginPath(),e.arc(t,r,s*.5,0,Math.PI*2),e.fill())}e.restore()}function _2(e,t){e.textBaseline=`middle`,e.lineJoin=`round`;for(let n of t){let t=n.name===`Philadelphia`;e.font=`${t||n.rank<=2?700:400} ${n.size}px 'Atkinson Hyperlegible', sans-serif`,e.textAlign=n.align,e.lineWidth=3,e.strokeStyle=`rgb(10 10 10 / 0.85)`,e.strokeText(n.name,n.tx,n.ty),e.fillStyle=t?`#FFF4E0`:n.rank>=20?`rgb(200 220 255 / 0.75)`:`rgb(225 235 255 / 0.92)`,e.fillText(n.name,n.tx,n.ty)}}var v2=20;function y2(e,t){let n=(e,[t,n,r])=>e.name===t&&Math.abs(e.lon-n)<.15&&Math.abs(e.lat-r)<.15,r=t.filter(t=>!e.some(e=>n(e,t))).map(([e,t,n])=>({name:e,lon:t,lat:n,rank:v2}));return[...e,...r]}var b2=e=>e>=24?v2:e>=16?10:e>=8?8:e>=3?5:2,x2=e=>e.name===`Philadelphia`?16:e.rank<=1?15:e.rank<=4?13:e.rank<=8?12:11,S2=6;function C2(e,t,n,r){let i=r*.6;return[{align:`left`,tx:e+S2,ty:t,box:[e+S2,t-i,e+S2+n,t+i]},{align:`right`,tx:e-S2,ty:t,box:[e-S2-n,t-i,e-S2,t+i]},{align:`center`,tx:e,ty:t-S2-i,box:[e-n/2,t-S2-2*i,e+n/2,t-S2]},{align:`center`,tx:e,ty:t+S2+i,box:[e-n/2,t+S2,e+n/2,t+S2+2*i]}]}var w2=(e,t,n)=>e[0]<t[2]+n&&t[0]<e[2]+n&&e[1]<t[3]+n&&t[1]<e[3]+n;function T2(e,t,n,r){let i=b2(t.k),a=[],o=[...e.filter(e=>e.name===`Philadelphia`&&e.rank<=2),...e.filter(e=>!(e.name===`Philadelphia`&&e.rank<=2))];for(let e of o){if(e.rank>i)continue;let[o,s]=r(e.lon,e.lat),c=o*t.k+t.x,l=s*t.k+t.y;if(c<0||l<0||c>n.width||l>n.height)continue;let u=x2(e),d=C2(c,l,e.name.length*u*.56,u).find(({box:t})=>t[0]>=0&&t[1]>=0&&t[2]<=n.width&&t[3]<=n.height&&!a.some(n=>w2(n.box,t,e.rank>=v2?5:0)));d&&a.push({name:e.name,x:c,y:l,size:u,rank:e.rank,...d})}return a}function E2({width:e,height:t,bounds:n,bits:r}){let i=atob(r),a=new Uint8Array(i.length);for(let e=0;e<i.length;e++)a[e]=i.charCodeAt(e);let[[o,s],[c,l]]=n;return{width:e,height:t,west:o,north:l,cell:(c-o)/e,bytes:a,rows:(l-s)/((c-o)/e)}}var D2=(e,t,n)=>{if(t<0||n<0||t>=e.width||n>=e.height)return!1;let r=n*e.width+t;return(e.bytes[r>>3]>>(r&7)&1)==1},O2=.05,k2=2.2,A2=[-75.16,39.95],j2=-40;function M2(e,{width:t,height:n}){let[[r,i],[a,o]]=e,s=n>t*.6,c=s?n*.78/(o-i):Math.min(t/(a-r),n/(o-i)),l=s?Math.min(0,Math.max(t-(a-r)*c,t/2-(j2-r)*c)):(t-(a-r)*c)/2,u=(n-(o-i)*c)/2;return{project:(e,t)=>[l+(e-r)*c,u+(o-t)*c],rect:[l,u,l+(a-r)*c,u+(o-i)*c],scale:c}}var N2=(e,t,n)=>Math.sin(e*.045+n*.07)*1.7+Math.cos(t*.06-n*.05)*1.4+Math.sin((e+t)*.021+n*.03)*2.1;function P2(e){let t=[],n=new Set;return e.forEach((r,i)=>{e.map((e,t)=>[t,Math.hypot((r[0]-e[0])*Math.cos(r[1]*Math.PI/180),r[1]-e[1])]).filter(([e,t])=>e!==i&&t<28).sort((e,t)=>e[1]-t[1]).slice(0,2).forEach(([e])=>{let r=i<e?`${i}-${e}`:`${e}-${i}`;n.has(r)||(n.add(r),t.push([i,e]))})}),t}function F2(e,t,n,{count:r=9e3}={}){let i=E2(n.mask),a=[];for(let e=0;e<i.height;e++)for(let t=0;t<i.width;t++)D2(i,t,e)&&a.push(t,e);let o=P2(n.hubs),s=new Float32Array(r*3),c=1,l=()=>(c=c*16807%0x7fffffff,(c-1)/0x7ffffffe),u=e=>{let t=Math.floor(l()*(a.length/2))*2;s[e*3]=i.west+(a[t]+l())*i.cell,s[e*3+1]=i.north-(a[t+1]+l())*i.cell,s[e*3+2]=2+l()*6};for(let e=0;e<r;e++)u(e);let d=null,f={width:1,height:1},p=1,m=0,h=()=>[e,t].map(e=>{let t=e.getContext(`2d`);return t.setTransform(p,0,0,p,0,0),t});function g(){let r={width:e.clientWidth,height:e.clientHeight};p=Math.min(2,window.devicePixelRatio||1),f={width:Math.max(1,Math.round(r.width)),height:Math.max(1,Math.round(r.height))};for(let n of[e,t])n.width=Math.round(f.width*p),n.height=Math.round(f.height*p);d=M2(n.mask.bounds,f);let[i]=h();return i.fillStyle=`#000`,i.fillRect(0,0,f.width,f.height),d}let _={rings:{on:!0,color:`#3DEBC4`,width:1,speed:1},orange:{color:`#FF6A1A`,amount:0,south:0}},v=e=>`${parseInt(e.slice(1,3),16)} ${parseInt(e.slice(3,5),16)} ${parseInt(e.slice(5,7),16)}`,y=Array.from({length:5},()=>[]),b=(e,t,n)=>{let r=+(e%3==1),{rings:i,orange:a}=_;if(a.amount>0&&t<-50&&n>14&&Math.hypot((t+92)*.7,n-15)<a.amount*80||a.south>0&&t<-30&&t>-95&&n<=14&&Math.hypot((t+79)*.8,n-9)<a.south*72)return 2+r;if(i.on){let e=Math.hypot((t-A2[0])*.76,n-A2[1]);if(e<260){let r=Math.sin(e*.16-m*1.5*i.speed),a=Math.sin(Math.atan2(n-A2[1],t-A2[0])*9+e*.05);if(r>1-.06*i.width&&a>-.35)return 4}}return r};function x(e,t){m+=t;let n=k2*t;for(let e of y)e.length=0;for(let e=0;e<r;e++){let r=s[e*3],a=s[e*3+1],o=N2(r,a,m),c=r+Math.cos(o)*n/Math.max(.35,Math.cos(a*Math.PI/180)),l=a+Math.sin(o)*n;s[e*3+2]-=t;let f=Math.floor((c-i.west)/i.cell),p=Math.floor((i.north-l)/i.cell);if(s[e*3+2]<=0||!D2(i,f,p)){u(e);continue}let[h,g]=d.project(r,a),[_,v]=d.project(c,l);y[b(e,c,l)].push(h,g,_,v),s[e*3]=c,s[e*3+1]=l}let a=`185 205 235`,o=v(_.orange.color),c=v(_.rings.color);[[a,.22,.8],[a,.55,.8],[o,.6,1.1],[o,.95,1.1],[c,.85,.8+_.rings.width*.5]].forEach(([t,n,r],i)=>{let a=y[i];if(a.length){e.strokeStyle=`rgb(${t} / ${n})`,e.lineWidth=r,e.beginPath();for(let t=0;t<a.length;t+=4)e.moveTo(a[t],a[t+1]),e.lineTo(a[t+2],a[t+3]);e.stroke()}})}function S(e,t){e.clearRect(0,0,f.width,f.height);let r=n.hubs.map(([e,t])=>d.project(e,t));e.lineWidth=.7,o.forEach(([n,i],a)=>{e.strokeStyle=`rgb(235 242 255 / ${(.1+.32*(.5+.5*Math.sin(t*.7+a*2.3))).toFixed(3)})`,e.beginPath(),e.moveTo(...r[n]),e.lineTo(...r[i]),e.stroke()}),r.forEach(([n,r],i)=>{e.fillStyle=`rgb(245 248 255 / ${(.25+.75*Math.max(0,Math.sin(t*1.3+i*4.1))).toFixed(3)})`,e.fillRect(n-.9,r-.9,1.8,1.8)})}function C(e,t){if(!d)return;let[n,r]=h();n.globalCompositeOperation=`source-over`,n.fillStyle=`rgb(0 0 0 / ${O2})`,n.fillRect(0,0,f.width,f.height),n.globalCompositeOperation=`lighter`,n.lineWidth=.8,x(n,Math.min(e,.05)),S(r,t)}function w(){for(let e=0;e<90;e++)C(1/30,0)}return{resize:g,frame:C,settle:w,redrawLines:e=>d&&S(h()[1],e),paint:_,get fit(){return d}}}function I2(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function L2(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function R2(e){let t,n,r;e.length===2?(t=e===I2||e===L2?e:z2,n=e,r=e):(t=I2,n=(t,n)=>I2(e(t),n),r=(t,n)=>e(t)-n);function i(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<0?i=t+1:a=t}while(i<a)}return i}function a(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<=0?i=t+1:a=t}while(i<a)}return i}function o(e,t,n=0,a=e.length){let o=i(e,t,n,a-1);return o>n&&r(e[o-1],t)>-r(e[o],t)?o-1:o}return{left:i,center:o,right:a}}function z2(){return 0}function B2(e){return e===null?NaN:+e}var V2=R2(I2);V2.right,V2.left,R2(B2).center;var H2=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,n=0;for(let r=0;r<this._n&&r<32;r++){let i=t[r],a=e+i,o=Math.abs(e)<Math.abs(i)?e-(a-i):i-(a-e);o&&(t[n++]=o),e=a}return t[n]=e,this._n=n+1,this}valueOf(){let e=this._partials,t=this._n,n,r,i,a=0;if(t>0){for(a=e[--t];t>0&&(n=a,r=e[--t],a=n+r,i=r-(a-n),!i););t>0&&(i<0&&e[t-1]<0||i>0&&e[t-1]>0)&&(r=i*2,n=a+r,r==n-a&&(a=n))}return a}};Array.prototype.slice;function*U2(e){for(let t of e)yield*t}function W2(e){return Array.from(U2(e))}var G2=1e-6,K2=1e-12,q2=Math.PI,J2=q2/2,Y2=q2/4,X2=q2*2,Z2=180/q2,Q2=q2/180,$2=Math.abs,e4=Math.atan,t4=Math.atan2,n4=Math.cos,r4=Math.exp,i4=Math.log,a4=Math.sin,o4=Math.sign||function(e){return e>0?1:e<0?-1:0},s4=Math.sqrt,c4=Math.tan;function l4(e){return e>1?0:e<-1?q2:Math.acos(e)}function u4(e){return e>1?J2:e<-1?-J2:Math.asin(e)}function d4(){}function f4(e,t){e&&m4.hasOwnProperty(e.type)&&m4[e.type](e,t)}var p4={Feature:function(e,t){f4(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)f4(n[r].geometry,t)}},m4={Sphere:function(e,t){t.sphere()},Point:function(e,t){e=e.coordinates,t.point(e[0],e[1],e[2])},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)e=n[r],t.point(e[0],e[1],e[2])},LineString:function(e,t){h4(e.coordinates,t,0)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)h4(n[r],t,0)},Polygon:function(e,t){g4(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)g4(n[r],t)},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)f4(n[r],t)}};function h4(e,t,n){var r=-1,i=e.length-n,a;for(t.lineStart();++r<i;)a=e[r],t.point(a[0],a[1],a[2]);t.lineEnd()}function g4(e,t){var n=-1,r=e.length;for(t.polygonStart();++n<r;)h4(e[n],t,1);t.polygonEnd()}function _4(e,t){e&&p4.hasOwnProperty(e.type)?p4[e.type](e,t):f4(e,t)}new H2,new H2;function v4(e){return[t4(e[1],e[0]),u4(e[2])]}function y4(e){var t=e[0],n=e[1],r=n4(n);return[r*n4(t),r*a4(t),a4(n)]}function b4(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function x4(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function S4(e,t){e[0]+=t[0],e[1]+=t[1],e[2]+=t[2]}function C4(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function w4(e){var t=s4(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);e[0]/=t,e[1]/=t,e[2]/=t}function T4(e,t){function n(n,r){return n=e(n,r),t(n[0],n[1])}return e.invert&&t.invert&&(n.invert=function(n,r){return n=t.invert(n,r),n&&e.invert(n[0],n[1])}),n}function E4(e,t){return $2(e)>q2&&(e-=Math.round(e/X2)*X2),[e,t]}E4.invert=E4;function D4(e,t,n){return(e%=X2)?t||n?T4(k4(e),A4(t,n)):k4(e):t||n?A4(t,n):E4}function O4(e){return function(t,n){return t+=e,$2(t)>q2&&(t-=Math.round(t/X2)*X2),[t,n]}}function k4(e){var t=O4(e);return t.invert=O4(-e),t}function A4(e,t){var n=n4(e),r=a4(e),i=n4(t),a=a4(t);function o(e,t){var o=n4(t),s=n4(e)*o,c=a4(e)*o,l=a4(t),u=l*n+s*r;return[t4(c*i-u*a,s*n-l*r),u4(u*i+c*a)]}return o.invert=function(e,t){var o=n4(t),s=n4(e)*o,c=a4(e)*o,l=a4(t),u=l*i-c*a;return[t4(c*i+l*a,s*n+u*r),u4(u*n-s*r)]},o}function j4(e){e=D4(e[0]*Q2,e[1]*Q2,e.length>2?e[2]*Q2:0);function t(t){return t=e(t[0]*Q2,t[1]*Q2),t[0]*=Z2,t[1]*=Z2,t}return t.invert=function(t){return t=e.invert(t[0]*Q2,t[1]*Q2),t[0]*=Z2,t[1]*=Z2,t},t}function M4(e,t,n,r,i,a){if(n){var o=n4(t),s=a4(t),c=r*n;i==null?(i=t+r*X2,a=t-c/2):(i=N4(o,i),a=N4(o,a),(r>0?i<a:i>a)&&(i+=r*X2));for(var l,u=i;r>0?u>a:u<a;u-=c)l=v4([o,-s*n4(u),-s*a4(u)]),e.point(l[0],l[1])}}function N4(e,t){t=y4(t),t[0]-=e,w4(t);var n=l4(-t[1]);return((-t[2]<0?-n:n)+X2-G2)%X2}function P4(){var e=[],t;return{point:function(e,n,r){t.push([e,n,r])},lineStart:function(){e.push(t=[])},lineEnd:d4,rejoin:function(){e.length>1&&e.push(e.pop().concat(e.shift()))},result:function(){var n=e;return e=[],t=null,n}}}function F4(e,t){return $2(e[0]-t[0])<G2&&$2(e[1]-t[1])<G2}function I4(e,t,n,r){this.x=e,this.z=t,this.o=n,this.e=r,this.v=!1,this.n=this.p=null}function L4(e,t,n,r,i){var a=[],o=[],s,c;if(e.forEach(function(e){if(!((t=e.length-1)<=0)){var t,n=e[0],r=e[t],c;if(F4(n,r)){if(!n[2]&&!r[2]){for(i.lineStart(),s=0;s<t;++s)i.point((n=e[s])[0],n[1]);i.lineEnd();return}r[0]+=2*G2}a.push(c=new I4(n,e,null,!0)),o.push(c.o=new I4(n,null,c,!1)),a.push(c=new I4(r,e,null,!1)),o.push(c.o=new I4(r,null,c,!0))}}),a.length){for(o.sort(t),R4(a),R4(o),s=0,c=o.length;s<c;++s)o[s].e=n=!n;for(var l=a[0],u,d;;){for(var f=l,p=!0;f.v;)if((f=f.n)===l)return;u=f.z,i.lineStart();do{if(f.v=f.o.v=!0,f.e){if(p)for(s=0,c=u.length;s<c;++s)i.point((d=u[s])[0],d[1]);else r(f.x,f.n.x,1,i);f=f.n}else{if(p)for(u=f.p.z,s=u.length-1;s>=0;--s)i.point((d=u[s])[0],d[1]);else r(f.x,f.p.x,-1,i);f=f.p}f=f.o,u=f.z,p=!p}while(!f.v);i.lineEnd()}}}function R4(e){if(t=e.length){for(var t,n=0,r=e[0],i;++n<t;)r.n=i=e[n],i.p=r,r=i;r.n=i=e[0],i.p=r}}function z4(e){return $2(e[0])<=q2?e[0]:o4(e[0])*(($2(e[0])+q2)%X2-q2)}function B4(e,t){var n=z4(t),r=t[1],i=a4(r),a=[a4(n),-n4(n),0],o=0,s=0,c=new H2;i===1?r=J2+G2:i===-1&&(r=-J2-G2);for(var l=0,u=e.length;l<u;++l)if(f=(d=e[l]).length)for(var d,f,p=d[f-1],m=z4(p),h=p[1]/2+Y2,g=a4(h),_=n4(h),v=0;v<f;++v,m=b,g=S,_=C,p=y){var y=d[v],b=z4(y),x=y[1]/2+Y2,S=a4(x),C=n4(x),w=b-m,T=w>=0?1:-1,E=T*w,D=E>q2,O=g*S;if(c.add(t4(O*T*a4(E),_*C+O*n4(E))),o+=D?w+T*X2:w,D^m>=n^b>=n){var k=x4(y4(p),y4(y));w4(k);var A=x4(a,k);w4(A);var j=(D^w>=0?-1:1)*u4(A[2]);(r>j||r===j&&(k[0]||k[1]))&&(s+=D^w>=0?1:-1)}}return(o<-G2||o<G2&&c<-K2)^s&1}function V4(e,t,n,r){return function(i){var a=t(i),o=P4(),s=t(o),c=!1,l,u,d,f={point:p,lineStart:h,lineEnd:g,polygonStart:function(){f.point=_,f.lineStart=v,f.lineEnd=y,u=[],l=[]},polygonEnd:function(){f.point=p,f.lineStart=h,f.lineEnd=g,u=W2(u);var e=B4(l,r);u.length?(c||=(i.polygonStart(),!0),L4(u,U4,e,n,i)):e&&(c||=(i.polygonStart(),!0),i.lineStart(),n(null,null,1,i),i.lineEnd()),c&&=(i.polygonEnd(),!1),u=l=null},sphere:function(){i.polygonStart(),i.lineStart(),n(null,null,1,i),i.lineEnd(),i.polygonEnd()}};function p(t,n){e(t,n)&&i.point(t,n)}function m(e,t){a.point(e,t)}function h(){f.point=m,a.lineStart()}function g(){f.point=p,a.lineEnd()}function _(e,t){d.push([e,t]),s.point(e,t)}function v(){s.lineStart(),d=[]}function y(){_(d[0][0],d[0][1]),s.lineEnd();var e=s.clean(),t=o.result(),n,r=t.length,a,f,p;if(d.pop(),l.push(d),d=null,r){if(e&1){if(f=t[0],(a=f.length-1)>0){for(c||=(i.polygonStart(),!0),i.lineStart(),n=0;n<a;++n)i.point((p=f[n])[0],p[1]);i.lineEnd()}}else r>1&&e&2&&t.push(t.pop().concat(t.shift())),u.push(t.filter(H4))}}return f}}function H4(e){return e.length>1}function U4(e,t){return((e=e.x)[0]<0?e[1]-J2-G2:J2-e[1])-((t=t.x)[0]<0?t[1]-J2-G2:J2-t[1])}var W4=V4(function(){return!0},G4,q4,[-q2,-J2]);function G4(e){var t=NaN,n=NaN,r=NaN,i;return{lineStart:function(){e.lineStart(),i=1},point:function(a,o){var s=a>0?q2:-q2,c=$2(a-t);$2(c-q2)<G2?(e.point(t,n=(n+o)/2>0?J2:-J2),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),e.point(a,n),i=0):r!==s&&c>=q2&&($2(t-r)<G2&&(t-=r*G2),$2(a-s)<G2&&(a-=s*G2),n=K4(t,n,a,o),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),i=0),e.point(t=a,n=o),r=s},lineEnd:function(){e.lineEnd(),t=n=NaN},clean:function(){return 2-i}}}function K4(e,t,n,r){var i,a,o=a4(e-n);return $2(o)>G2?e4((a4(t)*(a=n4(r))*a4(n)-a4(r)*(i=n4(t))*a4(e))/(i*a*o)):(t+r)/2}function q4(e,t,n,r){var i;if(e==null)i=n*J2,r.point(-q2,i),r.point(0,i),r.point(q2,i),r.point(q2,0),r.point(q2,-i),r.point(0,-i),r.point(-q2,-i),r.point(-q2,0),r.point(-q2,i);else if($2(e[0]-t[0])>G2){var a=e[0]<t[0]?q2:-q2;i=n*a/2,r.point(-a,i),r.point(0,i),r.point(a,i)}else r.point(t[0],t[1])}function J4(e){var t=n4(e),n=2*Q2,r=t>0,i=$2(t)>G2;function a(t,r,i,a){M4(a,e,n,i,t,r)}function o(e,n){return n4(e)*n4(n)>t}function s(e){var t,n,a,s,u;return{lineStart:function(){s=a=!1,u=1},point:function(d,f){var p=[d,f],m,h=o(d,f),g=r?h?0:l(d,f):h?l(d+(d<0?q2:-q2),f):0;if(!t&&(s=a=h)&&e.lineStart(),h!==a&&(m=c(t,p),(!m||F4(t,m)||F4(p,m))&&(p[2]=1)),h!==a)u=0,h?(e.lineStart(),m=c(p,t),e.point(m[0],m[1])):(m=c(t,p),e.point(m[0],m[1],2),e.lineEnd()),t=m;else if(i&&t&&r^h){var _;!(g&n)&&(_=c(p,t,!0))&&(u=0,r?(e.lineStart(),e.point(_[0][0],_[0][1]),e.point(_[1][0],_[1][1]),e.lineEnd()):(e.point(_[1][0],_[1][1]),e.lineEnd(),e.lineStart(),e.point(_[0][0],_[0][1],3)))}!h||t&&F4(t,p)||e.point(p[0],p[1]),t=p,a=h,n=g},lineEnd:function(){a&&e.lineEnd(),t=null},clean:function(){return u|(s&&a)<<1}}}function c(e,n,r){var i=y4(e),a=y4(n),o=[1,0,0],s=x4(i,a),c=b4(s,s),l=s[0],u=c-l*l;if(!u)return!r&&e;var d=t*c/u,f=-t*l/u,p=x4(o,s),m=C4(o,d);S4(m,C4(s,f));var h=p,g=b4(m,h),_=b4(h,h),v=g*g-_*(b4(m,m)-1);if(!(v<0)){var y=s4(v),b=C4(h,(-g-y)/_);if(S4(b,m),b=v4(b),!r)return b;var x=e[0],S=n[0],C=e[1],w=n[1],T;S<x&&(T=x,x=S,S=T);var E=S-x,D=$2(E-q2)<G2,O=D||E<G2;if(!D&&w<C&&(T=C,C=w,w=T),O?D?C+w>0^b[1]<($2(b[0]-x)<G2?C:w):C<=b[1]&&b[1]<=w:E>q2^(x<=b[0]&&b[0]<=S)){var k=C4(h,(-g+y)/_);return S4(k,m),[b,v4(k)]}}}function l(t,n){var i=r?e:q2-e,a=0;return t<-i?a|=1:t>i&&(a|=2),n<-i?a|=4:n>i&&(a|=8),a}return V4(o,s,a,r?[0,-e]:[-q2,e-q2])}function Y4(e,t,n,r,i,a){var o=e[0],s=e[1],c=t[0],l=t[1],u=0,d=1,f=c-o,p=l-s,m=n-o;if(!(!f&&m>0)){if(m/=f,f<0){if(m<u)return;m<d&&(d=m)}else if(f>0){if(m>d)return;m>u&&(u=m)}if(m=i-o,!(!f&&m<0)){if(m/=f,f<0){if(m>d)return;m>u&&(u=m)}else if(f>0){if(m<u)return;m<d&&(d=m)}if(m=r-s,!(!p&&m>0)){if(m/=p,p<0){if(m<u)return;m<d&&(d=m)}else if(p>0){if(m>d)return;m>u&&(u=m)}if(m=a-s,!(!p&&m<0)){if(m/=p,p<0){if(m>d)return;m>u&&(u=m)}else if(p>0){if(m<u)return;m<d&&(d=m)}return u>0&&(e[0]=o+u*f,e[1]=s+u*p),d<1&&(t[0]=o+d*f,t[1]=s+d*p),!0}}}}}var X4=1e9,Z4=-X4;function Q4(e,t,n,r){function i(i,a){return e<=i&&i<=n&&t<=a&&a<=r}function a(i,a,s,l){var u=0,d=0;if(i==null||(u=o(i,s))!==(d=o(a,s))||c(i,a)<0^s>0)do l.point(u===0||u===3?e:n,u>1?r:t);while((u=(u+s+4)%4)!==d);else l.point(a[0],a[1])}function o(r,i){return $2(r[0]-e)<G2?i>0?0:3:$2(r[0]-n)<G2?i>0?2:1:$2(r[1]-t)<G2?+(i>0):i>0?3:2}function s(e,t){return c(e.x,t.x)}function c(e,t){var n=o(e,1),r=o(t,1);return n===r?n===0?t[1]-e[1]:n===1?e[0]-t[0]:n===2?e[1]-t[1]:t[0]-e[0]:n-r}return function(o){var c=o,l=P4(),u,d,f,p,m,h,g,_,v,y,b,x={point:S,lineStart:E,lineEnd:D,polygonStart:w,polygonEnd:T};function S(e,t){i(e,t)&&c.point(e,t)}function C(){for(var t=0,n=0,i=d.length;n<i;++n)for(var a=d[n],o=1,s=a.length,c=a[0],l,u,f=c[0],p=c[1];o<s;++o)l=f,u=p,c=a[o],f=c[0],p=c[1],u<=r?p>r&&(f-l)*(r-u)>(p-u)*(e-l)&&++t:p<=r&&(f-l)*(r-u)<(p-u)*(e-l)&&--t;return t}function w(){c=l,u=[],d=[],b=!0}function T(){var e=C(),t=b&&e,n=(u=W2(u)).length;(t||n)&&(o.polygonStart(),t&&(o.lineStart(),a(null,null,1,o),o.lineEnd()),n&&L4(u,s,e,a,o),o.polygonEnd()),c=o,u=d=f=null}function E(){x.point=O,d&&d.push(f=[]),y=!0,v=!1,g=_=NaN}function D(){u&&(O(p,m),h&&v&&l.rejoin(),u.push(l.result())),x.point=S,v&&c.lineEnd()}function O(a,o){var s=i(a,o);if(d&&f.push([a,o]),y)p=a,m=o,h=s,y=!1,s&&(c.lineStart(),c.point(a,o));else if(s&&v)c.point(a,o);else{var l=[g=Math.max(Z4,Math.min(X4,g)),_=Math.max(Z4,Math.min(X4,_))],u=[a=Math.max(Z4,Math.min(X4,a)),o=Math.max(Z4,Math.min(X4,o))];Y4(l,u,e,t,n,r)?(v||(c.lineStart(),c.point(l[0],l[1])),c.point(u[0],u[1]),s||c.lineEnd(),b=!1):s&&(c.lineStart(),c.point(a,o),b=!1)}g=a,_=o,v=s}return x}}var $4=e=>e;new H2,new H2;var e3=1/0,t3=e3,n3=-e3,r3=n3,i3={point:a3,lineStart:d4,lineEnd:d4,polygonStart:d4,polygonEnd:d4,result:function(){var e=[[e3,t3],[n3,r3]];return n3=r3=-(t3=e3=1/0),e}};function a3(e,t){e<e3&&(e3=e),e>n3&&(n3=e),t<t3&&(t3=t),t>r3&&(r3=t)}new H2;function o3(e){return function(t){var n=new s3;for(var r in e)n[r]=e[r];return n.stream=t,n}}function s3(){}s3.prototype={constructor:s3,point:function(e,t){this.stream.point(e,t)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function c3(e,t,n){var r=e.clipExtent&&e.clipExtent();return e.scale(150).translate([0,0]),r!=null&&e.clipExtent(null),_4(n,e.stream(i3)),t(i3.result()),r!=null&&e.clipExtent(r),e}function l3(e,t,n){return c3(e,function(n){var r=t[1][0]-t[0][0],i=t[1][1]-t[0][1],a=Math.min(r/(n[1][0]-n[0][0]),i/(n[1][1]-n[0][1])),o=+t[0][0]+(r-a*(n[1][0]+n[0][0]))/2,s=+t[0][1]+(i-a*(n[1][1]+n[0][1]))/2;e.scale(150*a).translate([o,s])},n)}function u3(e,t,n){return l3(e,[[0,0],t],n)}function d3(e,t,n){return c3(e,function(n){var r=+t,i=r/(n[1][0]-n[0][0]),a=(r-i*(n[1][0]+n[0][0]))/2,o=-i*n[0][1];e.scale(150*i).translate([a,o])},n)}function f3(e,t,n){return c3(e,function(n){var r=+t,i=r/(n[1][1]-n[0][1]),a=-i*n[0][0],o=(r-i*(n[1][1]+n[0][1]))/2;e.scale(150*i).translate([a,o])},n)}var p3=16,m3=n4(30*Q2);function h3(e,t){return+t?_3(e,t):g3(e)}function g3(e){return o3({point:function(t,n){t=e(t,n),this.stream.point(t[0],t[1])}})}function _3(e,t){function n(r,i,a,o,s,c,l,u,d,f,p,m,h,g){var _=l-r,v=u-i,y=_*_+v*v;if(y>4*t&&h--){var b=o+f,x=s+p,S=c+m,C=s4(b*b+x*x+S*S),w=u4(S/=C),T=$2($2(S)-1)<G2||$2(a-d)<G2?(a+d)/2:t4(x,b),E=e(T,w),D=E[0],O=E[1],k=D-r,A=O-i,j=v*k-_*A;(j*j/y>t||$2((_*k+v*A)/y-.5)>.3||o*f+s*p+c*m<m3)&&(n(r,i,a,o,s,c,D,O,T,b/=C,x/=C,S,h,g),g.point(D,O),n(D,O,T,b,x,S,l,u,d,f,p,m,h,g))}}return function(t){var r,i,a,o,s,c,l,u,d,f,p,m,h={point:g,lineStart:_,lineEnd:y,polygonStart:function(){t.polygonStart(),h.lineStart=b},polygonEnd:function(){t.polygonEnd(),h.lineStart=_}};function g(n,r){n=e(n,r),t.point(n[0],n[1])}function _(){u=NaN,h.point=v,t.lineStart()}function v(r,i){var a=y4([r,i]),o=e(r,i);n(u,d,l,f,p,m,u=o[0],d=o[1],l=r,f=a[0],p=a[1],m=a[2],p3,t),t.point(u,d)}function y(){h.point=g,t.lineEnd()}function b(){_(),h.point=x,h.lineEnd=S}function x(e,t){v(r=e,t),i=u,a=d,o=f,s=p,c=m,h.point=v}function S(){n(u,d,l,f,p,m,i,a,r,o,s,c,p3,t),h.lineEnd=y,y()}return h}}var v3=o3({point:function(e,t){this.stream.point(e*Q2,t*Q2)}});function y3(e){return o3({point:function(t,n){var r=e(t,n);return this.stream.point(r[0],r[1])}})}function b3(e,t,n,r,i){function a(a,o){return a*=r,o*=i,[t+e*a,n-e*o]}return a.invert=function(a,o){return[(a-t)/e*r,(n-o)/e*i]},a}function x3(e,t,n,r,i,a){if(!a)return b3(e,t,n,r,i);var o=n4(a),s=a4(a),c=o*e,l=s*e,u=o/e,d=s/e,f=(s*n-o*t)/e,p=(s*t+o*n)/e;function m(e,a){return e*=r,a*=i,[c*e-l*a+t,n-l*e-c*a]}return m.invert=function(e,t){return[r*(u*e-d*t+f),i*(p-d*e-u*t)]},m}function S3(e){return C3(function(){return e})()}function C3(e){var t,n=150,r=480,i=250,a=0,o=0,s=0,c=0,l=0,u,d=0,f=1,p=1,m=null,h=W4,g=null,_,v,y,b=$4,x=.5,S,C,w,T,E;function D(e){return w(e[0]*Q2,e[1]*Q2)}function O(e){return e=w.invert(e[0],e[1]),e&&[e[0]*Z2,e[1]*Z2]}D.stream=function(e){return T&&E===e?T:T=v3(y3(u)(h(S(b(E=e)))))},D.preclip=function(e){return arguments.length?(h=e,m=void 0,A()):h},D.postclip=function(e){return arguments.length?(b=e,g=_=v=y=null,A()):b},D.clipAngle=function(e){return arguments.length?(h=+e?J4(m=e*Q2):(m=null,W4),A()):m*Z2},D.clipExtent=function(e){return arguments.length?(b=e==null?(g=_=v=y=null,$4):Q4(g=+e[0][0],_=+e[0][1],v=+e[1][0],y=+e[1][1]),A()):g==null?null:[[g,_],[v,y]]},D.scale=function(e){return arguments.length?(n=+e,k()):n},D.translate=function(e){return arguments.length?(r=+e[0],i=+e[1],k()):[r,i]},D.center=function(e){return arguments.length?(a=e[0]%360*Q2,o=e[1]%360*Q2,k()):[a*Z2,o*Z2]},D.rotate=function(e){return arguments.length?(s=e[0]%360*Q2,c=e[1]%360*Q2,l=e.length>2?e[2]%360*Q2:0,k()):[s*Z2,c*Z2,l*Z2]},D.angle=function(e){return arguments.length?(d=e%360*Q2,k()):d*Z2},D.reflectX=function(e){return arguments.length?(f=e?-1:1,k()):f<0},D.reflectY=function(e){return arguments.length?(p=e?-1:1,k()):p<0},D.precision=function(e){return arguments.length?(S=h3(C,x=e*e),A()):s4(x)},D.fitExtent=function(e,t){return l3(D,e,t)},D.fitSize=function(e,t){return u3(D,e,t)},D.fitWidth=function(e,t){return d3(D,e,t)},D.fitHeight=function(e,t){return f3(D,e,t)};function k(){var e=x3(n,0,0,f,p,d).apply(null,t(a,o)),m=x3(n,r-e[0],i-e[1],f,p,d);return u=D4(s,c,l),C=T4(t,m),w=T4(u,C),S=h3(C,x),A()}function A(){return T=E=null,D}return function(){return t=e.apply(this,arguments),D.invert=t.invert&&O,k()}}function w3(e){return function(t,n){var r=n4(t),i=n4(n),a=e(r*i);return a===1/0?[2,0]:[a*i*a4(t),a*a4(n)]}}function T3(e){return function(t,n){var r=s4(t*t+n*n),i=e(r),a=a4(i),o=n4(i);return[t4(t*a,r*o),u4(r&&n*a/r)]}}var E3=w3(function(e){return s4(2/(1+e))});E3.invert=T3(function(e){return 2*u4(e/2)});var D3=w3(function(e){return(e=l4(e))&&e/a4(e)});D3.invert=T3(function(e){return e});function O3(e,t){return[e,i4(c4((J2+t)/2))]}O3.invert=function(e,t){return[e,2*e4(r4(t))-J2]};function k3(){return A3(O3).scale(961/X2)}function A3(e){var t=S3(e),n=t.center,r=t.scale,i=t.translate,a=t.clipExtent,o=null,s,c,l;t.scale=function(e){return arguments.length?(r(e),u()):r()},t.translate=function(e){return arguments.length?(i(e),u()):i()},t.center=function(e){return arguments.length?(n(e),u()):n()},t.clipExtent=function(e){return arguments.length?(e==null?o=s=c=l=null:(o=+e[0][0],s=+e[0][1],c=+e[1][0],l=+e[1][1]),u()):o==null?null:[[o,s],[c,l]]};function u(){var n=q2*r(),i=t(j4(t.rotate()).invert([0,0]));return a(o==null?[[i[0]-n,i[1]-n],[i[0]+n,i[1]+n]]:e===O3?[[Math.max(i[0]-n,o),s],[Math.min(i[0]+n,c),l]]:[[o,Math.max(i[1]-n,s)],[c,Math.min(i[1]+n,l)]])}return u()}function j3(e,t){return[e,t]}j3.invert=j3,s4(3)/2;function M3([[e,t],[n,r]],{width:i,height:a},{fit:o=`contain`,focus:s}={}){let c=k3().scale(1).translate([0,0]),[l,u]=c([e,r]),[d,f]=c([n,t]),p=d-l,m=f-u,h=o===`cover`?Math.max(i/p,a/m):Math.min(i/p,a/m),g=(i-(l+d)*h)/2,_=(a-(u+f)*h)/2;if(o===`cover`&&s){let[e,t]=c(s);g=Math.min(-l*h,Math.max(i-d*h,i/2-e*h)),_=Math.min(-u*h,Math.max(a-f*h,a/2-t*h))}let v=k3().scale(h).translate([g,_]);return{project:(e,t)=>v(Array.isArray(e)?e:[e,t]),invert:e=>v.invert(e),rect:[l*h+g,u*h+_,d*h+g,f*h+_],scale:h}}var N3=1,P3=9,F3=60,I3=10,L3=6,R3=11,z3=8,B3=6,V3=4e3;function H3(e,t,n=z3,r=B3){let i=Math.max(e.left-t.left-n,r),a=Math.max(e.top-t.top-n,r),o=Math.min(e.left+e.width-t.left+n,t.width-r),s=Math.min(e.top+e.height-t.top+n,t.height-r);return{x:i,y:a,width:o-i,height:s-a}}function U3(e,{x:t,y:n,width:r,height:i}){let a=(e-Math.floor(e))*2*(r+i);return a<=r?[t+a,n]:(a-=r,a<=i?[t+r,n+a]:(a-=i,a<=r?[t+r-a,n+i]:(a-=r,[t,n+i-a])))}function W3(e,t,n,r=P3){let i=2*(n.width+n.height),a=Math.abs(t-e)*i,o=Math.min(F3,Math.floor(a/r+1e-9)),s=Math.sign(t-e)*.5/i,c=[xt.white,xt.orange,xt.orange,xt.rust];return Array.from({length:o},(r,i)=>{let a=e+(t-e)*(i+1)/o,[l,u]=U3(a,n),[d,f]=U3(a-s,n),p=Math.hypot(l-d,u-f)||1;return{x:l,y:u,dx:(l-d)/p*I3,dy:(u-f)/p*I3-L3,radius:R3,color:c[i%c.length],strength:i%4==0?.6:1.2}})}function G3({section:e,stage:t,map:n,fire:r,makeFluid:i}){let a=document.documentElement,o=matchMedia(`(prefers-reduced-motion: reduce)`),s=null,c=!1,l=!1,u=!1,d=!1,f=0,p=0,m=0,h=null,g=()=>a.classList.contains(`live`)&&a.classList.contains(`gel-ready`)&&!o.matches,_=t=>{e.dataset.flames=t},v=()=>{let e=t.getBoundingClientRect();return{width:e.width,height:e.height}},y=()=>H3(n.getBoundingClientRect(),t.getBoundingClientRect()),b=()=>+(e.dataset.progress||0)*N3;function x(t){if(!u)return;let n=Math.min(.05,(t-p)/1e3);p=t;let i=b();h??=i,i!==h&&(s.burst(W3(h,i,y())),h=i,m=t,r.style.opacity=1,_(`burning`)),s.step(n),t-m>V3?(u=!1,e.dataset.flames===`burning`&&_(`resting`)):f=requestAnimationFrame(x)}function S(){!d&&!u&&s&&l&&g()&&(u=!0,p=m=performance.now(),f=requestAnimationFrame(x))}function C(){d||(g()?(!s&&!c&&(c=!0,_(`waiting`),i(r).then(e=>{d||!g()?(e.dispose(),c=!1):(s=e,s.resize(v()),r.dataset.fire=`on`,S())},e=>{r.dataset.fire=`none`,_(`none`),console.warn(`The fire round the map could not start.`,e)})),l?S():(u=!1,cancelAnimationFrame(f),e.dataset.flames===`burning`&&_(`resting`))):(u=!1,cancelAnimationFrame(f),s?.dispose(),s=null,c=!1,h=null,r.style.opacity=0,_(`still`)))}let w=new MutationObserver(C);w.observe(a,{attributes:!0,attributeFilter:[`class`]}),o.addEventListener(`change`,C);let T=new IntersectionObserver(([e])=>{l=e.isIntersecting,C()});T.observe(t);let E=new ResizeObserver(()=>s?.resize(v()));E.observe(t);let D=new AbortController;return window.addEventListener(`scroll`,S,{passive:!0,signal:D.signal}),_(g()?`waiting`:`still`),{stop(){d=!0,u=!1,cancelAnimationFrame(f),w.disconnect(),T.disconnect(),E.disconnect(),D.abort(),o.removeEventListener(`change`,C),s?.dispose()}}}var K3=`###.......###`,q3=`#`.repeat(13),J3=`.###########.`,Y3=`..#########..`,X3=`.....###.....`,Z3=`.#######.`,Q3=`#########`,$3=`###...###`,e6=(...e)=>e.flatMap(([e,t=1])=>Array(t).fill(e)),t6=(...e)=>{let t=e6(...e);return[...Array(13-t.length).fill(`.`.repeat(t[0].length)),...t]},n6={A:e6([Y3],[J3],[q3],[K3,3],[q3,3],[K3,4]),N:[`####......###`,`#####.....###`,`######....###`,`#######...###`,`###.####..###`,`###.####..###`,`###..####.###`,`###..####.###`,`###...#######`,`###....######`,`###.....#####`,`###......####`,`###......####`],O:e6([Y3],[J3],[q3],[K3,7],[q3],[J3],[Y3]),Y:e6([K3,4],[q3],[J3],[Y3],[X3,6]),M:[`###.......###`,`####.....####`,`#####...#####`,`######.######`,`#############`,`###.#####.###`,`###..###..###`,...e6([K3,6])],U:e6([K3,10],[q3],[J3],[Y3]),S:[`..###########`,`.############`,q3,`###..........`,`###..........`,`############.`,q3,`.############`,`..........###`,`..........###`,q3,`############.`,`###########..`],e:t6([Z3],[Q3,2],[$3],[Q3,3],[`###......`],[Q3,2],[`.########`]),o:t6([Z3],[Q3,2],[$3,5],[Q3,2],[Z3]),r:t6([`###.####`],[`########`,2],[`###.....`,8]),s:t6([`.########`],[Q3,2],[`###......`],[`########.`],[Q3],[`.########`],[`......###`],[Q3,2],[`########.`]),u:t6([$3,8],[Q3,2],[Z3]),w:t6([`###..###..###`,7],[q3,2],[J3],[`..###...###..`]),f:e6([`...#####`],[`..######`,2],[`..###...`],[`########`,3],[`..###...`,6]),k:e6([`###.......`,3],[`###....###`],[`###...####`],[`###..####.`],[`########..`],[`#######...`],[`########..`],[`###..####.`],[`###...####`],[`###....###`,2]),t:e6([`..###...`,2],[`########`,3],[`..###...`,5],[`..######`,2],[`...#####`]),"’":e6([`####`,3],[`.###`],[`###.`],[`....`,8]),"=":e6([`.........`,2],[`#########`,3],[`.........`,3],[`#########`,3],[`.........`,2])},r6=e=>n6[e].flatMap((e,t)=>[...e].flatMap((e,n)=>e===`#`?[[n,t]]:[])),i6=[...`ANONYMOUS`,`=`,...`ANON`,...`etwork`,`f`,...`urse’s`],a6=[...[,,,,,,].fill(11),12,...[,,,,,,].fill(13)],o6={one:`#3DEBC4`,two:`#FFFFFF`,share:50},s6=(e,t)=>/^#[0-9a-f]{6}$/i.test(e)?e.toUpperCase():t;function c6(e){return{letters:i6.map((t,n)=>{let r=e?.letters?.[n]??e?.letters?.[a6[n-14]];return{one:s6(r?.one,o6.one),two:s6(r?.two,o6.two),share:Number.isFinite(r?.share)?Math.round(Math.min(100,Math.max(0,r.share))):o6.share}})}}var l6=({one:e,two:t,share:n},r)=>r*.6180339887%1<n/100?e:t,u6={letters:[{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60},{one:`#FF955C`,two:`#FFFFFF`,share:60}]},d6=[`N`,`u`,`r`,`s1`,`e`,`ap`,`s2`],f6=[`u`,`s1`,`e`,`r`,`ap`,`s2`],p6={N:`N`,u:`u`,r:`r`,s1:`s`,e:`e`,ap:`’`,s2:`s`},m6=6,h6=2.6,g6=.6;function _6(e,t){let n={},r=0;for(let i of e)n[i]=r,r+=t[i];return{x:n,width:r}}function v6(e=1){let t=e=>n6[e][0].length+2,n=[],r=0,i=14;[`A`,`Network`,`Of`].forEach((e,a)=>{[...e].forEach((e,o)=>{n.push({char:e,letter:o?i++:10+a,line:0,x:r,to:r,nurse:1,user:1}),r+=t(e)}),r+=m6-2});let a=e>1?0:r,o=e-1,s=Object.fromEntries(d6.map(e=>[e,t(p6[e])])),c=_6(d6,s),l=_6(f6,{...s,u:t(`U`)});d6.forEach((e,t)=>n.push({char:p6[e],letter:t?i+t-1:13,line:o,x:a+c.x[e],to:a+(l.x[e]??0),nurse:1,user:e===`N`||e===`u`?0:1})),n.push({char:`U`,letter:13,line:o,x:a+c.x.u,to:a,nurse:0,user:1});let u=a+Math.max(c.width,l.width)-2;return{letters:n,widths:e>1?[r-m6,u]:[u]}}var y6=({letters:e})=>e.flatMap(e=>r6(e.char).map(([t,n],r)=>({x:t+.5,y:n+.5,n:r,letter:e.letter,part:e,late:!0})));function b6(e){let t=Math.floor(e/h6);if(t<1)return 0;let n=_t(e-t*h6,0,g6),r=n*n*(3-2*n);return t%2?r:1-r}var x6=({x:e,to:t,nurse:n,user:r},i)=>({x:e+(t-e)*i,shown:n+(r-n)*i}),S6=`@$*%#&<>[]{};:/+=~^0123456789`,C6=48,w6=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},T6=(e,t,n)=>S6[Math.floor(w6(e+n*31,Math.floor(t*C6))*29)];function E6(e,t,n=0){return[...e].map((e,r)=>{if(e===` `)return` `;let i=.02+.48*w6(r,n),a=i+.15+.35*w6(r,n+7);return t<i?` `:t>=a?e:T6(r,t,n)}).join(``)}function D6(e,t,n,r=0){return e.map(([e,i],a)=>{let o=.6*w6(a,r),s=o+.3;return{x:e,y:i,shown:_t(n,o,o+.1),char:n>=s?t[a%t.length]:T6(a,n,r)}})}var O6=`ANONYMOUS`,k6=`ANONYMOUSANETWORKOFNURSES`,A6=1.8,j6=3.4000000000000004,M6=5.000000000000001,N6=e=>e*13+(e-1)*2,P6=N6(4),F6=N6(9),I6=P6+6+n6[`=`][0].length,L6=.9,R6=.46,z6=30,B6=96,V6=6,H6=5,U6=2.2,W6=.035,G6=`@$*%#&<>[]{};:/\\+=~^0123456789`,K6=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function q6(e=v6()){let t=I6+R6*13,n=t+L6*e.widths.reduce((e,t)=>e+t),r=(e,t,r,i)=>r6(e).map(([e,a],o)=>({x:t+e+.5,y:a+.5,u:(t+e+.5)/n,letter:r,n:o,...i}));return[...[...O6].flatMap((e,t)=>r(e,t*15,t,t<4?{}:{tail:!0})),...r(`=`,P6+6,9,{late:!0}),...y6(e).map(r=>({...r,u:(t+L6*((r.part.line?e.widths[0]:0)+r.part.x+r.x))/n}))]}var J6=e=>1-_t(e,j6,4.300000000000001);function Y6(e,t,n,{still:r=!1,sweep:i=!0}={}){let a=_t(n,4.300000000000001,5.000000000000001);if(r)return e.map(({x:e,y:n,tail:r},i)=>({x:e,y:n,char:t[i%t.length],shown:+!r}));let o=J6(n),s=o<1,c=Math.floor(n*16),l=D6(e.map(e=>[e.x,e.y]),t,_t(n,0,A6),3).map((t,n)=>e[n].late?{...t,shown:a}:!e[n].tail||!s?t:{...t,shown:t.shown*_t(o,K6(n,5)*.6,K6(n,5)*.6+.4),char:G6[Math.floor(K6(n,c+7)*30)]}),u=(n-A6)%H6;if(!i||n<1.8||u>U6)return l;let d=-.1+u/U6*1.2,f=Math.floor(n*16);return l.map((t,n)=>!e[n].tail&&Math.abs(e[n].u-d)<W6?{...t,char:G6[Math.floor(K6(n,f)*30)]}:t)}var X6=`700 100px 'Noto Sans', monospace`,Z6=.714;function Q6(e,t,n,r=0,i=0){let a={},o=t*1.24;return e.font=X6,e.textAlign=`center`,e.textBaseline=`alphabetic`,(s,c,l,u,d=1)=>{a[s]??=e.measureText(s).width;let f=o/100,p=Math.min(1.5*f,t*.98/a[s]);e.setTransform(p*n,0,0,f*n,(r+c*t)*n,(i+l*t+Z6*o/2)*n),e.globalAlpha=d,e.fillStyle=u,e.fillText(s,0,0)}}function $6(e,{quiet:t,button:n}){let r=e.closest(`.anon-head`),i=e.parentElement,a=v6(),o=q6(a),s={left:0,top:0,step:0,down:0},c=c6(u6),l=0,u=0,d=1,f=0,p=null,m=null,h=!1,g=!1,_=0,v=!1;function y(){let t=e.getContext(`2d`),n=getComputedStyle(r),c=r.clientWidth-parseFloat(n.paddingLeft)-parseFloat(n.paddingRight);if(!t||c<1)return;f=r.clientWidth,d=Math.min(3,Math.max(1,window.devicePixelRatio||1)),r.classList.add(`built`);let p=I6/13,m=v6(),h=(c-2)/(p+R6+m.widths[0]*L6/13),g=h>=z6;a=g?m:v6(2),o=q6(a),l=Math.min(B6,g?h:c/p),u=Math.min(l,c*13/F6);let _=Math.min(L6*l/13,(c-2)/Math.max(...a.widths)),v=_*13;s=g?{left:(p+R6)*l,top:l-v,step:_,down:0}:{left:0,top:l*1.2,step:_,down:v*1.22};let y=Math.max(p*l,u*F6/13,s.left+_*Math.max(...a.widths)),b=s.top+v+s.down;Object.assign(i.style,{width:`${Math.min(c,y)}px`,height:`${b}px`}),e.width=Math.ceil((y+12)*d),e.height=Math.ceil((b+12)*d),Object.assign(e.style,{width:`${e.width/d}px`,height:`${e.height/d}px`,left:`-6px`,top:`-6px`}),w()}let b=()=>p==null?0:((m??performance.now())-p)/1e3;function x(e){let n=t.matches?1:1-J6(e);return u+(l-u)*n*n*(3-2*n)}let S=e=>t.matches?0:b6(e-M6),C=e=>e>5.000000000000001&&(e-1.8)%H6>U6&&S(e)%1==0;function w(){let n=e.getContext(`2d`);if(!n||!l)return;n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.clearRect(0,0,e.width,e.height);let r=b(),i=x(r),u=Q6(n,i/13,d,V6,V6+(l-i)/2),f=Q6(n,s.step,d,V6+s.left,V6+s.top),p=S(r),m=new Map(a.letters.map(e=>[e,x6(e,p)]));Y6(o,k6,r,{still:t.matches}).forEach((e,t)=>{let{part:n,letter:r,n:i}=o[t],a=m.get(n),l=e.shown*(a?.shown??1);if(l<=0)return;let d=l6(c.letters[r],i);n?f(e.char,a.x+e.x,e.y+n.line*s.down/s.step,d,l):u(e.char,e.x,e.y,d,l)})}let T=()=>{if(v||!g||m!=null||t.matches){_=0;return}let e=C(b());e&&h||w(),h=e,_=requestAnimationFrame(T)},E=()=>{h=!1,g&&!_&&(_=requestAnimationFrame(T))};function D(e){e!==(m!=null)&&(e?m=performance.now():(p!=null&&(p+=performance.now()-m),m=null),n.dataset.paused=String(e),n.querySelector(`span`).textContent=e?`Play letters`:`Pause letters`,w(),E())}let O=()=>D(m==null);n.addEventListener(`click`,O);let k=new IntersectionObserver(([e])=>{g=e.isIntersecting,g&&p==null&&(p=m??performance.now()),w(),E()});k.observe(e);let A=new ResizeObserver(()=>{r.clientWidth!==f&&y()});A.observe(r),document.fonts?.ready.then(()=>!v&&w());let j=()=>{w(),E()};return t.addEventListener(`change`,j),{look:()=>c,setLook(e){c=c6(e),w()},letterAt(n,r){let i=e.getBoundingClientRect(),o=b(),c=x(o)/13,u=n-i.left-V6,d=r-i.top-V6,f=u/c,p=!t.matches&&J6(o)>0,m=Math.floor(f/15);if(u>=0&&d>=-6&&d<=l+V6){if(m<(p?9:4))return m;if(!p&&f<I6)return 9}if(p)return-1;let h=S(o),g=(u-s.left)/s.step;return a.letters.find(e=>{let t=x6(e,h),n=(d-s.top-e.line*s.down)/s.step;return t.shown>.5&&n>=0&&n<=13&&g>=t.x&&g<=t.x+n6[e.char][0].length})?.letter??-1},replay(){t.matches||(D(!1),p=performance.now(),w(),E())},stop(){v=!0,cancelAnimationFrame(_),k.disconnect(),A.disconnect(),t.removeEventListener(`change`,j),n.removeEventListener(`click`,O)}}}var eb=`pictures`;function tb(){return new Promise((e,t)=>{let n=indexedDB.open(`narcannet-planets`,1);n.onupgradeneeded=()=>n.result.createObjectStore(eb),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function nb(e,t){let n=await tb();try{return await new Promise((r,i)=>{let a=t(n.transaction(eb,e).objectStore(eb));a.onsuccess=()=>r(a.result),a.onerror=()=>i(a.error)})}finally{n.close()}}var rb=async e=>nb(`readonly`,t=>t.get(e)),ib=async(e,t)=>nb(`readwrite`,n=>t?n.put(t,e):n.delete(e)),ab=`narcannet-planets`,ob=[`CLAUDE`,`GPT`,`NEON`],sb=[{id:`glass`,name:`Clear glass`,a:`#FFFFFF`,b:`#9FD8FF`,clear:!0},{id:`teal-night`,name:`Teal and night`,a:`#3DEBC4`,b:`#06231F`},{id:`orange-ember`,name:`Orange and ember`,a:`#FF7A1F`,b:`#3A1004`},{id:`silver`,name:`Silver and black`,a:`#AAB2C2`,b:`#15181D`},{id:`baby-blue`,name:`Baby blue and navy`,a:`#89CFF0`,b:`#0A1C3D`},{id:`clay-cream`,name:`Cream and clay`,a:`#FFE9D6`,b:`#C15F3C`},{id:`green-white`,name:`White and green`,a:`#FFFFFF`,b:`#0E8F6E`},{id:`neon-pink`,name:`Neon pink and violet`,a:`#FF4FD8`,b:`#2A0A5E`},{id:`lime-black`,name:`Lime and black`,a:`#B6FF3B`,b:`#0C1406`},{id:`gold-wine`,name:`Gold and wine`,a:`#FFC15A`,b:`#4A0D22`},{id:`red-royal`,name:`Red and royal`,a:`#FF3B4E`,b:`#0B2E8A`},{id:`ice-steel`,name:`Ice and steel`,a:`#E6F7FF`,b:`#37546B`},{id:`lava`,name:`Lava and coal`,a:`#FFD23F`,b:`#8A1A08`},{id:`mint-plum`,name:`Mint and plum`,a:`#89E0B5`,b:`#3C1650`},{id:`cyan-magenta`,name:`Cyan and magenta`,a:`#55F5F0`,b:`#8E1163`},{id:`eagles`,name:`Silver and Eagles green`,a:`#C9D1D6`,b:`#004C54`},{id:`sixers`,name:`White and Sixers blue`,a:`#FFFFFF`,b:`#006BB6`},{id:`phillies`,name:`Cream and Phillies red`,a:`#FFF4E0`,b:`#B5122B`},{id:`flyers`,name:`Orange and black`,a:`#FF4F00`,b:`#0A0A0A`},{id:`sunset`,name:`Peach and purple`,a:`#FFB59E`,b:`#5B1F8A`}],cb=e=>sb.find(t=>t.id===e)??sb[0],lb=[{name:`Kidazoo`,css:`Kidazoo`},{name:`Kremlin`,css:`Kremlin Premier`},{name:`Misakishevik`,css:`Misakishevik`},{name:`Typewriter`,css:`Truetypewriter PolyGlott`},{name:`Plain`,css:`Atkinson Hyperlegible`}],ub=[{name:`Super fast`,turn:26},{name:`Fast`,turn:9},{name:`Slow`,turn:2.2},{name:`Super slow`,turn:.5}],db=[{id:`stars`,name:`Star pointers`},{id:`classic`,name:`Classic rings`},{id:`twin`,name:`Twin rings`}],fb=[{id:`dashes`,name:`Dashes`},{id:`smooth`,name:`Smooth`},{id:`dots`,name:`Dots`},{id:`beads`,name:`Beads`},{id:`glow`,name:`Glow`},{id:`ribbon`,name:`Ribbon`}],pb=[{id:`glass`,name:`Glass`},{id:`matte`,name:`Matte`},{id:`metal`,name:`Metal`},{id:`velvet`,name:`Velvet`},{id:`marble`,name:`Marble`}],mb=[{id:`teal`,name:`Teal`,line:`61 235 196`,edge:`0 0 0`,node:`85 245 240`},{id:`glass`,name:`Clear glass`,line:`255 255 255`,edge:`200 230 255`,node:`255 255 255`,glass:!0},{id:`black`,name:`Black glass`,line:`14 16 20`,edge:`170 178 194`,node:`30 32 38`},{id:`grey`,name:`Grey`,line:`150 156 168`,edge:`10 10 12`,node:`200 205 214`},{id:`white`,name:`White`,line:`246 246 246`,edge:`0 0 0`,node:`255 255 255`},{id:`baby-blue`,name:`Baby blue`,line:`137 207 240`,edge:`0 0 0`,node:`85 245 240`},{id:`orange`,name:`Orange`,line:`255 122 31`,edge:`0 0 0`,node:`255 210 160`},{id:`pink`,name:`Pink`,line:`255 79 168`,edge:`0 0 0`,node:`255 200 230`},{id:`gold`,name:`Gold`,line:`255 193 90`,edge:`40 20 0`,node:`255 236 190`},{id:`chrome`,name:`Chrome`,line:`226 232 242`,edge:`52 58 72`,node:`255 255 255`},{id:`rose-gold`,name:`Rose gold`,line:`240 168 150`,edge:`60 24 20`,node:`255 222 210`},{id:`neon-green`,name:`Neon green`,line:`57 255 120`,edge:`0 0 0`,node:`200 255 220`},{id:`red`,name:`Red`,line:`255 46 64`,edge:`0 0 0`,node:`255 190 196`},{id:`purple`,name:`Purple`,line:`168 92 255`,edge:`0 0 0`,node:`226 200 255`}],hb=[{id:`solid`,name:`Solid`},{id:`dashes`,name:`Dashes`},{id:`beads`,name:`Beads`},{id:`rope`,name:`Rope`},{id:`chain`,name:`Chain`},{id:`double`,name:`Double rail`},{id:`glow`,name:`Glow`}],gb=[{id:`circle`,name:`Circles`},{id:`diamond`,name:`Diamonds`},{id:`square`,name:`Squares`},{id:`star`,name:`Stars`},{id:`hex`,name:`Hexagons`}],_b=[{id:`dot`,name:`Dots`},{id:`star`,name:`Stars`},{id:`diamond`,name:`Diamonds`},{id:`dash`,name:`Streaks`}],vb=[{id:`beads`,name:`Beads`},{id:`silk`,name:`Silk`},{id:`grain`,name:`Grain`},{id:`mesh`,name:`Mesh`}],yb=/^#[0-9a-f]{6}$/i,bb=(e,t,n)=>Number.isFinite(e)&&e>=t&&e<=n,xb=(e,t,n)=>({pair:e,ring:t,style:n,texture:`dashes`,ringSize:1,words:!0,face:0,hold:!1,ringHex:`#89CFF0`,ringWidth:1,skin:`glass`,inside:null,outside:null}),Sb={rings:!1,size:1,speed:1,locks:!1,font:0,cage:`teal`,cageLine:`solid`,cageWidth:1,cageBright:1,cageExtra:!1,nodeShape:`circle`,lightShape:`dot`,lightColor:`#FFFFFF`,lightBright:1,carpet:{on:!0,speed:1,bumps:1,color:null,texture:`beads`},landRings:{on:!0,color:`#3DEBC4`,width:1,speed:1},takeover:`#FF6A1A`,triFill:{mode:`rainbow`,top:`#FF2BD6`,bottom:`#FFC23D`},planets:[xb(`clay-cream`,`match`,`stars`),xb(`green-white`,`match`,`classic`),xb(`neon-pink`,`cyan-magenta`,`stars`)]};function Cb(e){let t=structuredClone(Sb);if(!e||typeof e!=`object`)return t;e.size>=.3&&e.size<=10&&(t.size=e.size),ub[e.speed]&&(t.speed=e.speed),lb[e.font]&&(t.font=e.font),t.locks=e.locks===!0,mb.some(t=>t.id===e.cage)&&(t.cage=e.cage),hb.some(t=>t.id===e.cageLine)&&(t.cageLine=e.cageLine),bb(e.cageWidth,.3,4)&&(t.cageWidth=e.cageWidth),bb(e.cageBright,.2,2.5)&&(t.cageBright=e.cageBright),t.cageExtra=e.cageExtra===!0,gb.some(t=>t.id===e.nodeShape)&&(t.nodeShape=e.nodeShape),_b.some(t=>t.id===e.lightShape)&&(t.lightShape=e.lightShape),yb.test(e.lightColor??``)&&(t.lightColor=e.lightColor),bb(e.lightBright,.2,2.5)&&(t.lightBright=e.lightBright);let n=e.carpet;n&&typeof n==`object`&&(typeof n.on==`boolean`&&(t.carpet.on=n.on),bb(n.speed,.1,4)&&(t.carpet.speed=n.speed),bb(n.bumps,.25,4)&&(t.carpet.bumps=n.bumps),yb.test(n.color??``)&&(t.carpet.color=n.color),vb.some(e=>e.id===n.texture)&&(t.carpet.texture=n.texture));let r=e.landRings;r&&typeof r==`object`&&(typeof r.on==`boolean`&&(t.landRings.on=r.on),yb.test(r.color??``)&&(t.landRings.color=r.color),bb(r.width,.3,5)&&(t.landRings.width=r.width),bb(r.speed,.1,5)&&(t.landRings.speed=r.speed)),yb.test(e.takeover??``)&&(t.takeover=e.takeover);let i=e.triFill;return i&&typeof i==`object`&&((i.mode===`rainbow`||i.mode===`pair`)&&(t.triFill.mode=i.mode),yb.test(i.top??``)&&(t.triFill.top=i.top),yb.test(i.bottom??``)&&(t.triFill.bottom=i.bottom)),t.planets.forEach((t,n)=>{let r=e.planets?.[n];sb.some(e=>e.id===r?.pair)&&(t.pair=r.pair),yb.test(r?.ringHex??``)&&(t.ringHex=r.ringHex),(r?.ring===`match`||r?.ring===`custom`&&yb.test(r?.ringHex??``)||sb.some(e=>e.id===r?.ring))&&(t.ring=r.ring),bb(r?.ringWidth,.3,5)&&(t.ringWidth=r.ringWidth),pb.some(e=>e.id===r?.skin)&&(t.skin=r.skin),t.inside=yb.test(r?.inside??``)?r.inside:null,t.outside=yb.test(r?.outside??``)?r.outside:null,db.some(e=>e.id===r?.style)&&(t.style=r.style),fb.some(e=>e.id===r?.texture)&&(t.texture=r.texture),r?.ringSize>=.5&&r?.ringSize<=2.5&&(t.ringSize=r.ringSize),typeof r?.words==`boolean`&&(t.words=r.words),Number.isFinite(r?.face)&&(t.face=r.face),t.hold=r?.hold===!0}),t}var wb=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),Tb=(e,t)=>`rgb(${wb(e).join(` `)} / ${t})`,Eb=(e,t,n)=>`rgb(${wb(e).map((e,r)=>Math.round(e+(wb(t)[r]-e)*n)).join(` `)})`;function Db(e,t=1024){let n=Math.min(e.width,e.height),r=document.createElement(`canvas`);r.width=r.height=t;let i=r.getContext(`2d`);return i.imageSmoothingQuality=`high`,i.drawImage(e,(e.width-n)/2,(e.height-n)/2,n,n,0,0,t,t),r}function Ob(e,{onChange:t=()=>{}}={}){let n=Cb((()=>{try{return JSON.parse(localStorage.getItem(ab))}catch{return null}})()),r=ob.map(()=>null),i=new Map,a=()=>{try{localStorage.setItem(ab,JSON.stringify(n))}catch{}},o=()=>`'${lb[n.font].css}', 'Atkinson Hyperlegible', sans-serif`,s=()=>document.fonts?.load(`40px '${lb[n.font].css}'`,ob.join(``)).then(()=>i.clear(),()=>{}),c=e=>{let r=n.font;e(n),i.clear(),n.font!==r&&s(),a(),t()};s();async function l(e,t){let n=t?await createImageBitmap(t):null;r[e]=n?Db(n):null,n?.close()}async function u(e,t){await l(e,t),await ib(e,t).catch(()=>{})}ob.forEach((e,t)=>rb(t).then(e=>e&&!r[t]&&l(t,e)).catch(()=>{}));function d(e,t){let n=`${e}${t}`;if(i.has(n))return i.get(n);let r=document.createElement(`canvas`),a=ob[e];r.width=1024,r.height=160;let s=r.getContext(`2d`);s.font=`120px ${o()}`;let c=Math.min(1.3,340/s.measureText(a).width);return s.textAlign=`center`,s.textBaseline=`middle`,s.lineJoin=`round`,s.save(),s.translate(512,80),s.scale(c,Math.min(1,Math.max(c,.8))),s.lineWidth=16,s.strokeStyle=`rgb(0 0 0 / 0.6)`,s.strokeText(a,0,0),s.fillStyle=t,s.fillText(a,0,0),s.restore(),i.set(n,r),r}let f=(e,t,n,r)=>{e.beginPath();for(let i=0;i<8;i++){let a=i*Math.PI/4,o=i%2?r*.26:r;e.lineTo(t+Math.cos(a)*o,n+Math.sin(a)*o)}e.closePath(),e.fill()};function p(e,t,n,r){let i=t.texture;e.lineWidth=r*t.ringWidth*(i===`dots`?1.8:i===`beads`?2.6:i===`ribbon`?3.4:1),e.setLineDash(i===`dashes`?[n*.5,n*.25]:i===`dots`?[.1,n*.13]:i===`beads`?[.1,n*.3]:[]),e.shadowColor=i===`glow`?e.strokeStyle:`transparent`,e.shadowBlur=i===`glow`?Math.max(6,r*5):0,i===`ribbon`&&(e.globalAlpha=Math.min(e.globalAlpha,.55))}function m(e,t,n,r,i=0){e.beginPath();let a=!1;for(let i=0;i<=72;i++){let o=i/72*Math.PI*2;if(Math.sin(o)>0!==r){a=!1;continue}let s=Math.cos(o)*t,c=Math.sin(o)*n;a?e.lineTo(s,c):e.moveTo(s,c),a=!0}e.lineDashOffset=i,e.stroke()}function h(e,t,n,r,i,a,o){let{r:s}=t,c=a.ringSize,l=a.ring===`match`,u=e=>l?e===1?[255,79,0]:[170,178,194]:wb(e===1?i.b:i.a);for(let n=+!!o;n<3;n++){let i=u(n).join(` `),l=(1.4+n)*Math.max(1,s/40);e.save(),e.rotate([-.42,.34,-.1][n]+(o?.4:0)),e.strokeStyle=`rgb(${i} / ${r?.55+n*.12:.22})`,p(e,a,s,l),m(e,s*c*(1.25+n*.2),s*c*(.36+n*.07),r,-t.orbit*s*(.6+n*.25)*(n%2?-1:1)),e.restore()}e.setLineDash([])}function g(e,t,n,r,i){let{r:a}=t,o=i.ringSize;for(let s=0;s<2;s++){let c=a*o*(1.24+s*.17),l=a*o*(.3+s*.1),u=t.orbit*(s?-.7:1),d=1.35;e.save(),e.rotate(s?-.9:.75),e.strokeStyle=s?n?Eb(r.b,r.a,.45):Tb(r.a,.2):Tb(r.a,n?.8:.28),p(e,i,a*.25,Math.max(1.2,a*.022)),i.texture===`dashes`&&e.setLineDash([]);for(let t=0;t<3;t++){let i=u+t*Math.PI*2/3,o=i+d,s=!1;e.beginPath();for(let t=0;t<=18;t++){let r=i+t/18*d;if(Math.sin(r)>0!==n){s=!1;continue}let a=Math.cos(r)*c,o=Math.sin(r)*l;s?e.lineTo(a,o):e.moveTo(a,o),s=!0}e.stroke(),Math.sin(o)>0===n&&(e.fillStyle=Tb(r.a,n?1:.4),f(e,Math.cos(o)*c,Math.sin(o)*l,Math.max(3,a*(n?.1:.06))))}e.restore()}e.setLineDash([])}function _(e,t,r,i){let{r:a}=t,s=n.planets[r],c=s.ring===`custom`?{a:s.ringHex,b:s.ringHex}:cb(s.ring===`match`?s.pair:s.ring);if(e.save(),e.translate(t.x,t.y),e.rotate([-.3,.26,-.18][r]),e.lineCap=`round`,s.style===`stars`?g(e,t,i,c,s):h(e,t,r,i,c,s,s.style===`twin`),s.words){let n=[...`\u2726${ob[r]}\u2726`],l=[...n,...n],u=s.ringSize,d=s.ring===`match`&&s.style!==`stars`?`#E6EAF2`:c.a;e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,l.forEach((r,s)=>{let c=Math.PI*(s<n.length?1:2)+t.orbit*.6-s%n.length*.235,l=Math.sin(c);if(l>0!==i)return;let p=a*(.27+.09*l);e.save(),e.translate(Math.cos(c)*a*1.62*u,l*a*.74*u),e.rotate(-Math.cos(c)*.5*Math.sign(l)),e.scale(Math.max(.35,Math.abs(l)**.45),1),e.fillStyle=Tb(d,i?1:.38),r===`✦`?f(e,0,0,p*.5):(e.font=`${p.toFixed(1)}px ${o()}`,e.lineWidth=p*.18,e.strokeStyle=`rgb(0 0 0 / ${i?.8:.3})`,e.strokeText(r,0,0),e.fillText(r,0,0)),e.restore()})}e.restore()}function v(e,t,n,r,i,a){let o=Math.min(220,Math.max(48,Math.round(r*1.6))),s=i.width,c=i.height;e.imageSmoothingQuality=`high`;for(let l=0;l<o;l++){let u=-1+2*l/o,d=-1+2*(l+1)/o,f=(u+d)/2,p=e=>(((e-a)/Math.PI+.5)%1+1)%1,m=p(Math.asin(u)),h=p(Math.asin(d));if(h<m)continue;let g=r*Math.sqrt(Math.max(0,1-f*f));e.drawImage(i,m*s,0,Math.max(1,(h-m)*s),c,t+u*r,n-g,2*r/o+.7,g*2)}}function y(t,i,a){let{x:o,y:s,r:c}=i,l=cb(n.planets[a].pair),u=r[a],f=l.clear||u,p=[o-c,s-c,c*2,c*2];if(t.save(),t.beginPath(),t.arc(o,s,c,0,7),t.clip(),f){let e=t.createRadialGradient(o,s,c*.2,o,s,c);e.addColorStop(0,`rgb(190 225 255 / 0.07)`),e.addColorStop(.75,`rgb(150 205 255 / 0.12)`),e.addColorStop(1,`rgb(215 240 255 / 0.5)`),t.fillStyle=`rgb(4 10 16 / 0.35)`,t.fillRect(...p),t.fillStyle=e,t.fillRect(...p)}else{let e=t.createRadialGradient(o-c*.4,s-c*.45,c*.05,o,s,c*1.05);e.addColorStop(0,Eb(l.b,`#FFFFFF`,.28)),e.addColorStop(.45,l.b),e.addColorStop(1,Eb(l.b,`#000000`,.78)),t.fillStyle=e,t.fillRect(...p)}if(u){let r=n.planets[a];if(v(t,o,s,c,u,r.face+(r.hold?0:i.slow??0)),r.hold){let n=Math.cos(.38),r=Math.sin(.38),a=Math.max(1,c/62);t.fillStyle=`rgb(255 255 255 / 0.22)`;for(let[l,u]of e){let e=l+i.rot,d=Math.cos(u);if(Math.sin(u)*r+d*Math.cos(e)*n<=.2)continue;let f=d*Math.sin(e),p=Math.sin(u)*n-d*Math.cos(e)*r,m=1.4*a;t.fillRect(o+f*c-m/2,s-p*c-m/2,m,m)}}}else{let n=Math.cos(.38),r=Math.sin(.38),u=Math.max(1,c/62),f=wb(l.a).join(` `);for(let[a,d]of e){let e=a+i.rot,p=Math.cos(d),m=Math.sin(d)*r+p*Math.cos(e)*n;if(m<=(l.clear?-1:0))continue;let h=p*Math.sin(e),g=Math.sin(d)*n-p*Math.cos(e)*r,_=(1.2+Math.max(0,m)*1.1)*u;t.fillStyle=`rgb(${f} / ${(m<0?.1:(l.clear?.15:.2)+.55*m).toFixed(2)})`,t.fillRect(o+h*c-_/2,s-g*c-_/2,_,_)}let p=d(a,l.clear?`#FFFFFF`:Eb(l.a,`#FFFFFF`,.35)),m=c*.66,h=Math.min(160,Math.max(40,Math.round(c)));for(let e=0;e<h;e++){let n=-1+2*e/h,r=-1+2*(e+1)/h,a=Math.PI*2,l=((Math.asin(n)/a+.5-Math.sin(i.name)*.42/a)%1+1)%1*p.width,u=(Math.asin(r)-Math.asin(n))/a*p.width;t.globalAlpha=i.alpha*Math.sqrt(Math.max(0,1-(n+1/h)**2)),l+u<=p.width&&t.drawImage(p,l,0,u,p.height,o+n*c,s-m/2,2*c/h+.6,m)}t.globalAlpha=i.alpha}let m=n.planets[a],h=m.skin;if(h===`metal`){let e=t.createLinearGradient(o,s-c,o,s+c);[[0,.35],[.18,.02],[.32,.42],[.5,.05],[.62,.3],[.8,0],[1,.2]].forEach(([t,n])=>e.addColorStop(t,`rgb(255 255 255 / ${n})`)),t.globalCompositeOperation=`overlay`,t.fillStyle=e,t.fillRect(...p),t.globalCompositeOperation=`source-over`}else if(h===`marble`){t.lineWidth=Math.max(1,c*.025),t.strokeStyle=`rgb(255 255 255 / 0.32)`;for(let e=0;e<6;e++){t.beginPath();for(let n=0;n<=30;n++){let r=n/30,a=o-c+r*2*c,l=s-c*.8+e*c*.32+Math.sin(r*7+e*1.9+(i.rot??0)*.6)*c*.12;n?t.lineTo(a,l):t.moveTo(a,l)}t.stroke()}}else if(h===`velvet`){let e=t.createRadialGradient(o,s,c*.55,o,s,c);e.addColorStop(0,`rgb(0 0 0 / 0.25)`),e.addColorStop(1,Tb(l.a,.6)),t.fillStyle=e,t.fillRect(...p)}if(m.inside){t.globalCompositeOperation=`lighter`;let e=t.createRadialGradient(o,s,0,o,s,c);e.addColorStop(0,Tb(m.inside,.9)),e.addColorStop(.45,Tb(m.inside,.4)),e.addColorStop(1,Tb(m.inside,.05)),t.fillStyle=e,t.fillRect(...p),t.globalCompositeOperation=`source-over`}if(m.outside){t.globalCompositeOperation=`lighter`;let e=t.createRadialGradient(o-c*.75,s-c*.75,0,o-c*.4,s-c*.4,c*1.3);e.addColorStop(0,Tb(m.outside,.75)),e.addColorStop(.5,Tb(m.outside,.25)),e.addColorStop(1,Tb(m.outside,0)),t.fillStyle=e,t.fillRect(...p),t.fillStyle=Tb(m.outside,.95),t.beginPath(),t.ellipse(o-c*.45,s-c*.48,c*.13,c*.08,-.6,0,7),t.fill(),t.globalCompositeOperation=`source-over`}let g=t.createRadialGradient(o-c*.3,s-c*.4,c*.5,o,s,c*1.02);g.addColorStop(0,`rgb(0 0 0 / 0)`),g.addColorStop(1,`rgb(0 0 0 / ${f?.3:.5})`),t.fillStyle=g,t.fillRect(...p),t.globalCompositeOperation=`lighter`;let _=t.createRadialGradient(o+c*.25,s+c*.85,0,o+c*.25,s+c*.85,c*.75);_.addColorStop(0,Tb(l.a,f?.45:.32)),_.addColorStop(1,Tb(l.a,0)),t.fillStyle=_,t.fillRect(...p);let y=t.createRadialGradient(o,s,c*.8,o,s,c);y.addColorStop(0,Tb(l.a,0)),y.addColorStop(1,Tb(l.a,f?.55:.4)),t.fillStyle=y,t.fillRect(...p),t.globalCompositeOperation=`source-over`;let b=t.createLinearGradient(o,s-c*.92,o,s-c*.2),x=h===`matte`||h===`velvet`?0:h===`metal`?.7:f?.62:.4;b.addColorStop(0,`rgb(255 255 255 / ${x})`),b.addColorStop(1,`rgb(255 255 255 / 0)`),t.fillStyle=b,t.beginPath(),t.ellipse(o-c*.16,s-c*.56,c*.56,c*.34,-.3,0,7),t.fill(),t.restore(),t.lineWidth=Math.max(1.2,c*.02),t.lineCap=`round`,t.strokeStyle=`rgb(255 255 255 / 0.75)`,t.beginPath(),t.arc(o,s,c*.955,Math.PI*1.08,Math.PI*1.52),t.stroke(),t.strokeStyle=Tb(l.a,.8),t.beginPath(),t.arc(o,s,c*.965,Math.PI*.12,Math.PI*.42),t.stroke()}return{look:n,change:c,setPicture:u,get turn(){return ub[n.speed].turn},hasPicture:e=>!!r[e],turnPicture(e,t){n.planets[e].face=(n.planets[e].face+t)%(Math.PI*2)},keep:a,draw(e,t,r,i){t.alpha=i,e.globalAlpha=i,n.rings&&_(e,t,r,!1),y(e,t,r),n.rings&&_(e,t,r,!0)}}}function kb(e,t,n){t/=100,n/=100;let r=t=>(t+e/30)%12,i=t*Math.min(n,1-n),a=e=>Math.round(255*(n-i*Math.max(-1,Math.min(r(e)-3,9-r(e),1))));return`#${[a(0),a(8),a(4)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`}function Ab(e,t){let n=Math.min(1,Math.hypot(e,t));return kb((Math.atan2(t,e)*180/Math.PI+90+360)%360,100,100-50*n)}var jb=(e,t={},...n)=>{let r=document.createElement(e);for(let[e,n]of Object.entries(t))e.startsWith(`on`)?r.addEventListener(e.slice(2),n):r.setAttribute(e,n);return r.append(...n),r};function Mb(e,t){let n=0,r=!1,i=jb(`button`,{type:`button`,class:`planet-button glass`,"aria-expanded":`false`,"aria-controls":`planet-panel`,onclick:()=>m()},`Planets`),a=jb(`div`,{id:`planet-panel`,class:`planet-panel glass`,role:`dialog`,"aria-label":`Planets`,hidden:``});e.append(i,a);let o=(e,t,n,r={})=>jb(`button`,{type:`button`,class:`planet-choice`,"aria-pressed":String(t),...r,onclick:n},e),s=(e,...t)=>{for(let n of t)n.classList?.contains(`planet-choice`)&&!n.hasAttribute(`aria-label`)&&n.setAttribute(`aria-label`,`${e}: ${n.textContent}`);return jb(`div`,{class:`planet-row`,role:`group`,"aria-label":e},jb(`strong`,{},e),jb(`div`,{class:`planet-items`},...t))},c=0,l=(e,t,n)=>{let r=jb(`button`,{type:`button`,class:`color-pie`,title:e,"aria-label":`${e}${t?`: ${t}`:``}`,"aria-pressed":String(!!t),style:`--now:${t||`transparent`}`});return r.addEventListener(`click`,e=>{if(e.detail===0){c=(c+30)%360,n(kb(c,100,55));return}let t=r.getBoundingClientRect();n(Ab((e.clientX-t.left-t.width/2)/(t.width/2),(e.clientY-t.top-t.height/2)/(t.height/2)))}),r},u=(e,t,n,r,i,a)=>jb(`input`,{type:`range`,min:String(t),max:String(n),step:String(r),value:String(i),"aria-label":e,oninput:e=>a(Number(e.target.value))}),d=e=>jb(`h3`,{class:`planet-heading`},e),f=(e,t,n)=>jb(`button`,{type:`button`,class:`planet-swatch`,title:e.name,"aria-label":e.name,"aria-pressed":String(t),style:`--a:${e.a};--b:${e.b}`,onclick:n});function p(){if(!r||document.activeElement?.type===`range`&&a.contains(document.activeElement))return;let e=t.look,i=e.planets[n],c=e=>t.change(e),h=[...a.querySelectorAll(`button, input`)].indexOf(document.activeElement),g=a.scrollTop,_=jb(`p`,{class:`planet-say`,role:`status`}),v=jb(`input`,{type:`file`,accept:`image/*`,class:`hidden-text`,tabindex:`-1`,"aria-label":`Picture for ${ob[n]}`,onchange:async e=>{let r=e.target.files[0],i=n;if(r)try{await t.setPicture(i,r),p()}catch{_.textContent=`That picture would not open. Try a JPG or PNG.`}}}),y=jb(`input`,{type:`range`,min:`0.5`,max:`2.5`,step:`0.05`,value:String(i.ringSize),"aria-label":`Star pointer size`,oninput:e=>c(t=>{t.planets[n].ringSize=Number(e.target.value)})}),b=jb(`input`,{type:`range`,min:`0`,max:String(Math.PI*2),step:`0.01`,value:String((i.face%(Math.PI*2)+Math.PI*2)%(Math.PI*2)),"aria-label":`Turn the picture`,oninput:e=>c(t=>{t.planets[n].face=Number(e.target.value)})}),x=jb(`input`,{type:`range`,min:`0.3`,max:`10`,step:`0.1`,value:String(e.size),"aria-label":`Planet size`,oninput:e=>c(t=>{t.size=Number(e.target.value)})});a.replaceChildren(jb(`div`,{class:`planet-top`},...ob.map((e,t)=>o(e,t===n,()=>{n=t,p()})),jb(`button`,{type:`button`,class:`planet-close`,"aria-label":`Close`,onclick:()=>m(!1)},`×`)),s(`Rings`,o(`Off`,!e.rings,()=>c(e=>{e.rings=!1})),o(`On`,e.rings,()=>c(e=>{e.rings=!0}))),s(`Planet colors`,...sb.map(e=>f(e,e.id===i.pair,()=>c(t=>{t.planets[n].pair=e.id})))),s(`Planet fabric`,...pb.map(e=>o(e.name,e.id===i.skin,()=>c(t=>{t.planets[n].skin=e.id})))),s(`Light inside`,o(`Off`,!i.inside,()=>c(e=>{e.planets[n].inside=null})),l(`Light inside colour`,i.inside,e=>c(t=>{t.planets[n].inside=e}))),s(`Light outside, shining on it`,o(`Off`,!i.outside,()=>c(e=>{e.planets[n].outside=null})),l(`Light outside colour`,i.outside,e=>c(t=>{t.planets[n].outside=e}))),s(`Star pointer colors`,o(`Match`,i.ring===`match`,()=>c(e=>{e.planets[n].ring=`match`})),...sb.map(e=>f(e,e.id===i.ring,()=>c(t=>{t.planets[n].ring=e.id}))),l(`Any ring colour`,i.ring===`custom`?i.ringHex:null,e=>c(t=>{t.planets[n].ring=`custom`,t.planets[n].ringHex=e}))),s(`Ring thickness`,u(`Ring thickness`,.3,5,.1,i.ringWidth,e=>c(t=>{t.planets[n].ringWidth=e}))),s(`Star pointer style`,...db.map(e=>o(e.name,e.id===i.style,()=>c(t=>{t.planets[n].style=e.id})))),s(`Star pointer texture`,...fb.map(e=>o(e.name,e.id===i.texture,()=>c(t=>{t.planets[n].texture=e.id})))),s(`Star pointer size`,y),s(`Writing on the rings`,o(`Showing`,i.words,()=>c(e=>{e.planets[n].words=!0})),o(`Hidden`,!i.words,()=>c(e=>{e.planets[n].words=!1}))),s(`Picture inside`,o(t.hasPicture(n)?`Change picture`:`Add picture`,!1,()=>v.click()),...t.hasPicture(n)?[o(`Remove`,!1,async()=>{await t.setPicture(n,null),p()})]:[],v,_),...t.hasPicture(n)?[s(`Picture`,o(`Turns with the planet`,!i.hold,()=>c(e=>{e.planets[n].hold=!1})),o(`Locked facing you`,i.hold,()=>c(e=>{e.planets[n].hold=!0}))),s(`What faces forward`,b)]:[],s(`Lettering`,...lb.map((t,n)=>o(t.name,n===e.font,()=>c(e=>{e.font=n}),{style:`font-family:'${t.css}',sans-serif`}))),s(`Size`,x),s(`Spin`,...ub.map((t,n)=>o(t.name,n===e.speed,()=>c(e=>{e.speed=n})))),d(`Cage`),s(`Cage material`,...mb.map(t=>jb(`button`,{type:`button`,class:`planet-swatch cage-swatch`,title:t.name,"aria-label":`Cage: ${t.name}`,"aria-pressed":String(t.id===e.cage),style:`--a:rgb(${t.line});--b:rgb(${t.edge})`,"data-glass":String(!!t.glass),onclick:()=>c(e=>{e.cage=t.id})}))),s(`Cage lines`,...hb.map(t=>o(t.name,t.id===e.cageLine,()=>c(e=>{e.cageLine=t.id})))),s(`More cage lines`,o(`Fewer`,!e.cageExtra,()=>c(e=>{e.cageExtra=!1})),o(`More`,e.cageExtra,()=>c(e=>{e.cageExtra=!0}))),s(`Cage thickness`,u(`Cage thickness`,.3,4,.1,e.cageWidth,e=>c(t=>{t.cageWidth=e}))),s(`Cage brightness`,u(`Cage brightness`,.2,2.5,.05,e.cageBright,e=>c(t=>{t.cageBright=e}))),s(`Joints`,...gb.map(t=>o(t.name,t.id===e.nodeShape,()=>c(e=>{e.nodeShape=t.id})))),s(`Running lights`,..._b.map(t=>o(t.name,t.id===e.lightShape,()=>c(e=>{e.lightShape=t.id}))),l(`Running light colour`,e.lightColor,e=>c(t=>{t.lightColor=e})),o(`White`,e.lightColor===`#FFFFFF`,()=>c(e=>{e.lightColor=`#FFFFFF`}))),s(`Running light brightness`,u(`Running light brightness`,.2,2.5,.05,e.lightBright,e=>c(t=>{t.lightBright=e}))),d(`The triangle`),s(`Light inside the triangle`,o(`Rainbow`,e.triFill.mode===`rainbow`,()=>c(e=>{e.triFill.mode=`rainbow`})),o(`My colours`,e.triFill.mode===`pair`,()=>c(e=>{e.triFill.mode=`pair`}))),s(`Top colour`,l(`Triangle top colour`,e.triFill.mode===`pair`?e.triFill.top:null,e=>c(t=>{t.triFill.mode=`pair`,t.triFill.top=e}))),s(`Bottom colour`,l(`Triangle bottom colour`,e.triFill.mode===`pair`?e.triFill.bottom:null,e=>c(t=>{t.triFill.mode=`pair`,t.triFill.bottom=e}))),d(`The map`),s(`Rings of light on the land`,o(`Showing`,e.landRings.on,()=>c(e=>{e.landRings.on=!0})),o(`Hidden`,!e.landRings.on,()=>c(e=>{e.landRings.on=!1})),l(`Ring light colour`,e.landRings.color,e=>c(t=>{t.landRings.color=e})),o(`Teal`,e.landRings.color===`#3DEBC4`,()=>c(e=>{e.landRings.color=`#3DEBC4`}))),s(`Ring light thickness`,u(`Ring light thickness`,.3,5,.1,e.landRings.width,e=>c(t=>{t.landRings.width=e}))),s(`Ring light speed`,u(`Ring light speed`,.1,5,.05,e.landRings.speed,e=>c(t=>{t.landRings.speed=e}))),s(`North America turns`,l(`North America colour`,e.takeover,e=>c(t=>{t.takeover=e})),o(`Orange`,e.takeover===`#FF6A1A`,()=>c(e=>{e.takeover=`#FF6A1A`}))),d(`Moving carpet`),s(`Carpet`,o(`Showing`,e.carpet.on,()=>c(e=>{e.carpet.on=!0})),o(`Hidden`,!e.carpet.on,()=>c(e=>{e.carpet.on=!1}))),s(`Carpet speed`,u(`Carpet speed`,.1,4,.05,e.carpet.speed,e=>c(t=>{t.carpet.speed=e}))),s(`Bump size, very small to large`,u(`Bump size`,.25,4,.05,e.carpet.bumps,e=>c(t=>{t.carpet.bumps=e}))),s(`Carpet colour`,o(`Natural`,!e.carpet.color,()=>c(e=>{e.carpet.color=null})),l(`Carpet colour`,e.carpet.color,e=>c(t=>{t.carpet.color=e}))),s(`Carpet texture`,...vb.map(t=>o(t.name,t.id===e.carpet.texture,()=>c(e=>{e.carpet.texture=t.id})))),s(`Padlocks`,o(`Hidden`,!e.locks,()=>c(e=>{e.locks=!1})),o(`Showing`,e.locks,()=>c(e=>{e.locks=!0})))),a.scrollTop=g,h>=0&&a.querySelectorAll(`button, input`)[h]?.focus({preventScroll:!0})}function m(e=!r){let t=a.contains(document.activeElement);r=e,a.hidden=!e,i.setAttribute(`aria-expanded`,String(e)),e?p():t&&i.focus()}a.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),m(!1))});for(let e of[i,a])for(let t of[`pointerdown`,`wheel`])e.addEventListener(t,e=>e.stopPropagation(),{passive:!0});return{refresh:p,close:()=>m(!1),stop(){i.remove(),a.remove()}}}var Nb=Math.PI/180,Pb=[[-97,72],[-128,30],[-70,24]],Fb=[[`story`,`Our story`],[`count`,`The Count`],[`why`,`Why I started NarcanNet`],[`what`,`What it is`],[`how`,`How it works`],[`console`,`Ready2Respond`],[`help`,`Help us launch`],[`nurse`,`Become a N.U.R.S.E.`]],Ib=4,Lb=5,Rb=48,zb=e=>Math.min(1,Math.max(0,e)),Bb=(e,t)=>`rgb(${parseInt(e.slice(1,3),16)} ${parseInt(e.slice(3,5),16)} ${parseInt(e.slice(5,7),16)} / ${t})`;function Vb(e){let t=[e.reduce((e,t)=>e+t[0],0)/e.length,e.reduce((e,t)=>e+t[1],0)/e.length];return e.map((t,n)=>[t,e[(n+1)%e.length]]).map(([e,n])=>{let r=[n[1]-e[1],e[0]-n[0]],i=Math.hypot(...r);return r=[r[0]/i,r[1]/i],(t[0]-e[0])*r[0]+(t[1]-e[1])*r[1]<0&&(r=[-r[0],-r[1]]),{p:e,q:n,n:r}})}function Hb(e,t,n){e.x+=e.vx*n,e.y+=e.vy*n;let r=[];return t.forEach((t,n)=>{let i=(e.x-t.p[0])*t.n[0]+(e.y-t.p[1])*t.n[1],a=e.vx*t.n[0]+e.vy*t.n[1];i<e.r&&a<0&&(e.vx-=2*a*t.n[0],e.vy-=2*a*t.n[1],e.x+=(e.r-i)*t.n[0],e.y+=(e.r-i)*t.n[1],r.push({wall:n,x:e.x-t.n[0]*e.r,y:e.y-t.n[1]*e.r}))}),r}function Ub(e,[t,n,r]){let i=(n[1]-r[1])*(t[0]-r[0])+(r[0]-n[0])*(t[1]-r[1]),a=((n[1]-r[1])*(e[0]-r[0])+(r[0]-n[0])*(e[1]-r[1]))/i,o=((r[1]-t[1])*(e[0]-r[0])+(t[0]-r[0])*(e[1]-r[1]))/i;return[a,o,1-a-o]}var Wb=(e,[t,n,r])=>[e[0]*t[0]+e[1]*n[0]+e[2]*r[0],e[0]*t[1]+e[1]*n[1]+e[2]*r[1]],Gb=[523.25,587.33,659.25,783.99,880].flatMap(e=>[e,e*2,e*4]).sort((e,t)=>e-t);function Kb(e,t,n,r){let i=e.currentTime;for(let[a,o,s]of[[1,1,.45],[2,.18,.2],[3.01,.06,.12]]){let c=e.createOscillator(),l=e.createGain();c.type=`sine`,c.frequency.value=n*a,l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(.11*r*o,i+.004),l.gain.exponentialRampToValueAtTime(1e-4,i+s),c.connect(l).connect(t),c.start(i),c.stop(i+s+.05)}}function qb(e,t){if(t<=0)return e;let[n,r,i]=e;return[n,r,i,[i[0],i[1]-t*(i[1]-n[1])]]}function Jb(e,t,{quiet:n,fit:r,paint:i=()=>null}){let a=document.createElement(`canvas`);a.className=`anon-tri`,a.setAttribute(`aria-hidden`,`true`);let o=document.createElement(`canvas`);o.className=`anon-na`,o.setAttribute(`aria-hidden`,`true`);let s=document.createElement(`div`);s.className=`tri-tilt`;let c=document.createElement(`div`);c.className=`tri-layer`,c.innerHTML=`
    <nav class="tri-nubs" aria-label="Go to">${Fb.map(([e,t])=>`<a class="tri-nub" href="#${e}"><span>${t}</span></a>`).join(``)}
      <button type="button" class="tri-nub tri-nub-edit"><span>Edit ANON letters</span></button></nav>
    <button type="button" class="tri-tip" aria-label="Planets: change the globes" aria-expanded="false"></button>
    <button type="button" class="tri-bells" aria-pressed="true" aria-label="Bells">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a5 5 0 0 0-5 5v4l-2 3h14l-2-3V8a5 5 0 0 0-5-5z"/><path d="M10 18a2 2 0 0 0 4 0"/></svg></button>`;let l=[...c.querySelectorAll(`.tri-nub`)],u=c.querySelector(`.tri-nub-edit`),d=c.querySelector(`.tri-tip`),f=c.querySelector(`.tri-bells`);e.append(o,s,c),s.append(a,c.querySelector(`.tri-nubs`),d);let p=E2(t.mask),m=[];for(let e=0;e<p.height;e+=4)for(let t=0;t<p.width;t+=4)D2(p,t,e)&&m.push([(p.west+(t+.5)*p.cell)*Nb,(p.north-(e+.5)*p.cell)*Nb]);let h=null,g=Ob(m,{onChange:()=>h?.refresh()});h=Mb(c,g);let _=c.querySelector(`.planet-button`),v=c.querySelector(`.planet-panel`);d.addEventListener(`click`,()=>{_.click(),d.setAttribute(`aria-expanded`,String(!v.hidden))}),new MutationObserver(()=>d.setAttribute(`aria-expanded`,String(!v.hidden))).observe(v,{attributes:!0,attributeFilter:[`hidden`]}),u.addEventListener(`click`,()=>document.querySelector(`#network .ae-open`)?.click());let y=null,b=null,x=!0,S=()=>{if(!(y||n.matches))try{y=new AudioContext,b=y.createGain(),b.gain.value=.5;let e=y.createDelay(),t=y.createGain();e.delayTime.value=.18,t.gain.value=.22,b.connect(y.destination),b.connect(e),e.connect(t),t.connect(e),t.connect(y.destination)}catch{y=null}};for(let e of[`pointerdown`,`keydown`])window.addEventListener(e,S,{once:!1,passive:!0});f.addEventListener(`click`,()=>{x=!x,f.setAttribute(`aria-pressed`,String(x)),S()});let C=[0,1,2].map(e=>({x:0,y:0,vx:0,vy:0,r:10,scale:1,rot:e*2,spin:0,orbit:0,name:0,slow:0,alpha:1,rang:0,path:[],small:[],drag:null})),w=`bounce`,T=0,E=0,D=null,O=0,k=0,A=0,j=0,M=`north`,N=0,P=0,F=0,I=1,L=1,R=1,z=null,ee=null,B=[0,0],te=0,V=!1,ne=!1,re=0,ie=0,H=document.createElement(`canvas`),U=null,ae=0,W=0,oe=0,G=0;function se(e=!1){let t=e?U:null;e||(H.width=I,H.height=L),oe=Math.ceil(I/Ib),U=new Uint8Array(oe*Math.ceil(L/Ib)),ae=0,W=0,G=0;let n=(z[1][1]-z[0][1])*.17;for(let e=0;e<U.length;e++){let r=(e%oe+.5)*Ib,i=(Math.floor(e/oe)+.5)*Ib;!(E<1?i<z[0][1]+n:Math.hypot(r-z[0][0],i-z[0][1])<n)&&ee.every(e=>(r-e.p[0])*e.n[0]+(i-e.p[1])*e.n[1]>0)&&(U[e]=t?.[e]===2?2:1,ae++,U[e]===2&&W++)}}let ce=e=>300-zb((e-z[0][1])/(z[1][1]-z[0][1]))*245,le=document.createElement(`canvas`);function ue(){(le.width!==H.width||le.height!==H.height)&&(le.width=H.width,le.height=H.height);let e=le.getContext(`2d`),t=g.look.triFill;e.globalCompositeOperation=`source-over`,e.clearRect(0,0,le.width,le.height),e.drawImage(H,0,0),e.globalCompositeOperation=`source-in`;let n=e.createLinearGradient(0,z[0][1],0,z[1][1]);if(t.mode===`pair`)n.addColorStop(0,t.top),n.addColorStop(1,t.bottom);else for(let e=0;e<=6;e++)n.addColorStop(e/6,`hsl(${ce(z[0][1]+e/6*(z[1][1]-z[0][1]))} 100% 55%)`);return e.fillStyle=n,e.fillRect(0,0,le.width,le.height),le}function de([e,t],[n,r]){if(!U)return;let i=W/ae>.93?Lb*2.4:Lb,a=H.getContext(`2d`);a.strokeStyle=`#FFFFFF`,a.lineWidth=i*2,a.lineCap=`round`,a.beginPath(),a.moveTo(e,t),a.lineTo(n,r),a.stroke();let o=n-e,s=r-t,c=o*o+s*s||1,l=Math.max(0,Math.floor((Math.min(e,n)-i)/Ib)),u=Math.min(oe-1,Math.floor((Math.max(e,n)+i)/Ib)),d=Math.max(0,Math.floor((Math.min(t,r)-i)/Ib)),f=Math.floor((Math.max(t,r)+i)/Ib);for(let n=d;n<=f;n++)for(let r=l;r<=u;r++){let a=n*oe+r;if(U[a]!==1)continue;let l=(r+.5)*Ib,u=(n+.5)*Ib,d=zb(((l-e)*o+(u-t)*s)/c);Math.hypot(l-e-d*o,u-t-d*s)<=i&&(U[a]=2,W++)}}function fe(){let t=e.getBoundingClientRect();R=Math.min(2,devicePixelRatio||1),I=Math.max(1,Math.round(t.width)),L=Math.max(1,Math.round(t.height));for(let e of[a,o])e.width=Math.round(I*R),e.height=Math.round(L*R);let n=L*(I<700?.5:.74),r=Math.min(n*.72,I*(I<700?.34:.2)),i=I*(I<700?.03:.025),s=L*.96;z=[[i+r*.24,s-n],[i,s],[i+r,s]],D=qb(z,E),ee=Vb(D),B=[(z[0][0]+z[1][0]+z[2][0])/3,(z[0][1]+z[1][1]+z[2][1])/3];let c=r*.105;C.forEach((e,t)=>{if(e.r=c*e.scale*g.look.size**.5,!V){let n=[[.62,.2,.18],[.3,.2,.5],[.12,.66,.22]][t];[e.x,e.y]=Wb(n,z);let i=[.9,2.4,4.1][t],a=r*.55;e.vx=Math.cos(i)*a,e.vy=Math.sin(i)*a}e.speed=r*.55}),V=!0,H.width===I&&H.height===L&&U||(E&&_e(),se()),pe()}let K=([e,t])=>{let n=Math.cos(te),r=Math.sin(te),i=e-B[0],a=t-B[1];return[B[0]+i*n-a*r,B[1]+i*r+a*n]};function pe(){u.hidden=!document.querySelector(`#network .ae-open`);let[e,t]=[z[0],z[1]];l.forEach((n,r)=>{let i=.2+r/(l.length-1)*.7,[a,o]=K([e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i]);n.style.transform=`translate(${a.toFixed(1)}px, ${o.toFixed(1)}px) rotate(${te.toFixed(3)}rad)`});let[n,r]=K([z[0][0],z[0][1]+(z[1][1]-z[0][1])*.09]);d.style.transform=`translate(${n.toFixed(1)}px, ${r.toFixed(1)}px)`;let[i,a]=K([z[2][0],z[2][1]]);f.style.transform=`translate(${(i+10).toFixed(1)}px, ${(a-40).toFixed(1)}px)`}let me=()=>{let e=r();return e?Pb.map(([t,n])=>e.project(t,n)):null},he={north:[[-166,72],[-56,16]],south:[[-80,9],[-37,-50]]},q=()=>{let e=r();return e?he[M].map(([t,n])=>e.project(t,n)):null};function ge([e,n]){let i=r();if(!i)return!1;let[[a],[,o]]=t.mask.bounds,s=a+(e-i.rect[0])/i.scale,c=o-(n-i.rect[1])/i.scale;return D2(p,Math.floor((s-p.west)/p.cell),Math.floor((p.north-c)/p.cell))}function J([e,t],n){let r=Wb(Ub([e,t],z),n);if(!E)return r;let[[i,a],[o,s]]=q(),c=D.map(e=>e[0]),l=D.map(e=>e[1]),u=zb((e-Math.min(...c))/(Math.max(...c)-Math.min(...c))),d=zb((t-Math.min(...l))/(Math.max(...l)-Math.min(...l))),f=[i+u*(o-i),a+d*(s-a)];return[r[0]+(f[0]-r[0])*E,r[1]+(f[1]-r[1])*E]}let Y=e=>z[0][0]+(z[1][0]-z[0][0])*(e-z[0][1])/(z[1][1]-z[0][1]);function _e(){w=`bounce`,E=0,k=0,j=0,M=`north`,P=0,D=z,ee=Vb(D),C.forEach((e,t)=>{[e.x,e.y]=Wb([[.62,.2,.18],[.3,.2,.5],[.12,.66,.22]][t],z);let n=[.9,2.4,4.1][t];e.vx=Math.cos(n)*e.speed,e.vy=Math.sin(n)*e.speed,e.path.length=0})}function ve(e,t){if(!y||!x||n.matches||document.hidden)return;y.state===`suspended`&&y.resume();let r=ae?W/ae:0,i=Math.floor(r*9)+e*2+t;Kb(y,b,Gb[Math.min(Gb.length-1,i)],1)}function ye(e,t){te=n.matches?0:Math.sin(t/1e3*.22)*.1;let r=me(),a=i();if(O+=(k-O)*Math.min(1,e*(k?.35:1.2)),A+=(j-A)*Math.min(1,e*(j?.35:1.2)),a&&(Object.assign(a.rings,g.look.landRings),a.orange.color=g.look.takeover,a.orange.amount=O,a.orange.south=A),w===`gather`||w===`rise`)be(e,t,r);else{C.forEach((n,i)=>{let a=g.turn,o=Math.abs(n.spin),s=Math.sign(n.spin)||(i===1?-1:1);if(n.spin=o>a?s*Math.max(a,o*Math.exp(-e*.9)):s*Math.min(a,o+e*.8),n.rot+=n.spin*e,n.orbit+=.4*e,n.name+=.3*e,n.slow+=.2*e,n.drag)return;let c=Math.hypot(n.vx,n.vy)||1,l=1+(n.speed*(.85+i*.15)/c-1)*Math.min(1,e*.8);n.vx*=l,n.vy*=l;for(let a of Hb(n,ee,e))if(n.path.length&&!G&&de(n.path.at(-1),[a.x,a.y]),n.path.push([a.x,a.y]),n.path.length>24&&n.path.shift(),t-n.rang>90&&(ve(i,a.wall),n.rang=t),r){let e=J([a.x,a.y],r);(!E||ge(e))&&(n.small.push(e),n.small.length>Rb&&n.small.shift())}});for(let e=0;e<3;e++)for(let t=e+1;t<3;t++){let n=C[e],r=C[t],i=r.x-n.x,a=r.y-n.y,o=Math.hypot(i,a),s=n.r+r.r;if(o>0&&o<s){let e=i/o,t=a/o,c=(s-o)/2;n.drag||(n.x-=e*c,n.y-=t*c),r.drag||(r.x+=e*c,r.y+=t*c);let l=(r.vx-n.vx)*e+(r.vy-n.vy)*t;l<0&&(n.vx+=l*e,n.vy+=l*t,r.vx-=l*e,r.vy-=l*t)}}!E&&ae&&W/ae>=.65&&(w=`gather`,T=t,C.forEach(e=>{e.from=[e.x,e.y]})),E===1&&M===`north`&&ae&&W/ae>=.85&&(M=`south`,j=1,C.forEach(e=>{e.small.length=0})),E&&!G&&ae&&W/ae>=.99&&(G=t),G&&t-G>5e3&&(_e(),se()),C.every(e=>e.small.length>=Rb)&&!ie&&(ie=t),ie&&t-ie>9e3&&(C.forEach(e=>{e.small.length=0}),ie=0)}}function be(e,t,n){C.forEach(t=>{t.rot+=t.spin*e,t.orbit+=.4*e,t.name+=.3*e,t.slow+=.2*e,t.drag=null});let r=Math.max(...C.map(e=>e.r)),i=z[1][1]-r-6,a=z[0][1]+r+4,o=i;if(w===`gather`){let e=zb((t-T)/1300),n=e*e*(3-2*e),a=xe(i,r);C.forEach((e,t)=>{e.x=e.from[0]+(a[t][0]-e.from[0])*n,e.y=e.from[1]+(a[t][1]-e.from[1])*n}),e>=1&&(w=`rise`,T=t,k=1);return}let s=zb((t-T)/4200),c=s*s*(3-2*s);o=i+(a-i)*c,xe(o,r).forEach(([e,t],n)=>{C[n].x=e,C[n].y=t}),E=zb((z[2][1]-(o-r))/(z[2][1]-z[0][1])),s>=1&&(E=1),D=qb(z,E),ee=Vb(D),s>=1&&(w=`bounce`,se(!0),P=1,C.forEach((e,t)=>{let n=[-1.1,-2,-.5][t];e.vx=Math.cos(n)*e.speed,e.vy=Math.sin(n)*e.speed,e.path=[[e.x,e.y]]})),n&&Math.random()<e*6&&C.forEach(e=>{let t=J([e.x,e.y],n);ge(t)&&(e.small.push(t),e.small.length>Rb&&e.small.shift())})}function xe(e,t){let n=Y(e)+t+4,r=z[2][0]-t;return C.map((t,i)=>[n+(r-n)*(i/2),e])}function Se(e){let t=a.getContext(`2d`);if(t.setTransform(R,0,0,R,0,0),t.clearRect(0,0,I,L),!z)return;let n=ie?zb(1-(e-ie-7e3)/2e3):1,r=o.getContext(`2d`);r.setTransform(R,0,0,R,0,0),r.clearRect(0,0,I,L);let i=me();i&&(r.lineCap=`round`,r.lineJoin=`round`,C.forEach((e,t)=>{let a=cb(g.look.planets[t].pair),o=a.clear?`#9FE8FF`:a.a;if(e.small.length>1){r.strokeStyle=Bb(o,.38*n),r.lineWidth=.9,r.shadowColor=Bb(o,.7),r.shadowBlur=5,r.beginPath(),e.small.forEach(([e,t],n)=>n?r.lineTo(e,t):r.moveTo(e,t)),r.stroke(),r.shadowBlur=0,r.fillStyle=Bb(`#FFFFFF`,.85*n);for(let[t,n]of e.small)r.beginPath(),r.arc(t,n,1.3,0,7),r.fill()}let[s,c]=J([e.x,e.y],i);e.small.length&&(r.strokeStyle=Bb(o,.5),r.lineWidth=1,r.beginPath(),r.moveTo(...e.small.at(-1)),r.lineTo(s,c),r.stroke());let l=Math.max(3,e.r/4),u=r.createRadialGradient(s-l*.35,c-l*.4,l*.1,s,c,l);u.addColorStop(0,`#FFFFFF`),u.addColorStop(.35,o),u.addColorStop(1,Bb(a.b,1)),r.fillStyle=u,r.shadowColor=o,r.shadowBlur=10,r.beginPath(),r.arc(s,c,l,0,7),r.fill(),r.shadowBlur=0})),t.save(),t.translate(B[0],B[1]),t.rotate(te),t.translate(-B[0],-B[1]);let s=()=>{t.beginPath(),D.forEach((e,n)=>n?t.lineTo(...e):t.moveTo(...e)),t.closePath()};s(),t.fillStyle=`rgb(8 12 18 / 0.42)`,t.fill(),t.save(),s(),t.clip();let c=(z[1][1]-z[0][1])*.17,l=(Math.sin(e/900)+1)/2,u=t.createLinearGradient(z[0][0],z[0][1],z[0][0],z[0][1]+c);u.addColorStop(0,`rgb(255 196 90 / ${.5+l*.2})`),u.addColorStop(.6,`rgb(61 235 196 / 0.28)`),u.addColorStop(1,`rgb(61 235 196 / 0)`),t.fillStyle=u,t.fillRect(z[1][0],z[0][1],z[2][0]-z[1][0],c*(E?.5:1));let d=ae?W/ae:0,f=G?zb(1-(e-G-3500)/1500):1;t.globalAlpha=(.35+d*.45)*f,t.drawImage(ue(),0,0,I,L),t.globalAlpha=1,C.forEach((e,n)=>{let r=cb(g.look.planets[n].pair),i=r.clear?`#7FE3FF`:r.a;t.lineWidth=1.2,t.lineCap=`round`;for(let n=1;n<e.path.length;n++)t.strokeStyle=Bb(i,.08+.6*(n/e.path.length)),t.beginPath(),t.moveTo(...e.path[n-1]),t.lineTo(...e.path[n]),t.stroke();e.path.length&&(t.strokeStyle=Bb(i,.7),t.beginPath(),t.moveTo(...e.path.at(-1)),t.lineTo(e.x,e.y),t.stroke())}),t.restore(),s(),t.lineJoin=`round`,t.lineWidth=9,t.strokeStyle=`rgb(70 78 90 / 0.95)`,t.stroke(),t.lineWidth=4,t.strokeStyle=`rgb(176 186 200 / 0.9)`,t.stroke(),t.lineWidth=1.2,t.strokeStyle=`rgb(255 255 255 / 0.85)`,t.stroke();let p=Math.max(13,Math.min(22,(z[2][0]-z[1][0])*.07)),m=z[0][0]>p*3.6,h=m?z[0][0]-12:z[0][0]-4,_=m?z[0][1]+p*.6:z[0][1]-p*2.2;t.textAlign=m?`right`:`left`,t.textBaseline=`alphabetic`,t.font=`700 ${p*.6}px system-ui, sans-serif`,t.fillStyle=`rgb(255 255 255 / 0.7)`,t.fillText(`LIT`,h,_),t.font=`800 ${p}px system-ui, sans-serif`,t.fillStyle=G?`#FFE08A`:`#F5C96B`,t.shadowColor=`rgb(0 0 0 / 0.8)`,t.shadowBlur=4,t.fillText(`${(Math.min(d,1)*100).toFixed(1)}%`,h,_+p*1.1),t.shadowBlur=0,C.forEach((e,n)=>g.draw(t,e,n,1)),t.restore()}function Ce(t){F+=((P-N)*14-F*4.2)*t,N=Math.max(0,N+F*t),N>1.04&&(N=1.04,F=-Math.abs(F)*.3);let n=[(z[1][0]+z[2][0])/2,z[1][1]];s.style.transformOrigin=`${n[0].toFixed(1)}px ${n[1].toFixed(1)}px`,s.style.transform=N>.001?`perspective(${Math.round(L*1.6)}px) rotateX(${(N*72).toFixed(2)}deg)`:``;let i=r(),a=i?i.project(-98,42):[I/2,L/2];e.style.setProperty(`--zoom`,(1+.28*zb(N)).toFixed(4)),e.style.setProperty(`--zx`,`${a[0].toFixed(1)}px`),e.style.setProperty(`--zy`,`${a[1].toFixed(1)}px`)}let we=e=>{if(!ne)return;let t=Math.min(.05,(e-(re||e))/1e3);re=e,n.matches||(ye(t,e),Ce(t)),pe(),Se(e),requestAnimationFrame(we)},Te=e=>{e!==ne&&(ne=e,re=0,ne&&requestAnimationFrame(we))},Ee=new IntersectionObserver(([e])=>Te(e.isIntersecting&&!n.matches));Ee.observe(e);let De=new ResizeObserver(()=>{fe(),n.matches&&Se(0)});De.observe(e),fe(),n.matches&&Se(0);let Oe=t=>{let n=e.getBoundingClientRect(),r=Math.cos(-te),i=Math.sin(-te),a=t.clientX-n.left-B[0],o=t.clientY-n.top-B[1];return[B[0]+a*r-o*i,B[1]+a*i+o*r]},ke=e=>{let[t,n]=Oe(e);return C.find(e=>Math.hypot(e.x-t,e.y-n)<e.r*1.1)},Ae={signal:(e.__tri=new AbortController).signal};e.addEventListener(`pointerdown`,t=>{let n=ke(t);if(!n||N>.05||t.target.closest(`button, a, .planet-panel`))return;t.preventDefault(),e.setPointerCapture(t.pointerId);let[r,i]=Oe(t);n.drag={id:t.pointerId,dx:n.x-r,dy:n.y-i,at:[r,i],t:performance.now(),v:[0,0]}},Ae),e.addEventListener(`pointermove`,t=>{let n=C.find(e=>e.drag?.id===t.pointerId);if(!n){a.style.cursor=``,e.style.cursor=ke(t)?`grab`:``;return}let[r,i]=Oe(t),o=performance.now(),s=Math.max(1,o-n.drag.t)/1e3;n.drag.v=[(r-n.drag.at[0])/s,(i-n.drag.at[1])/s],n.spin+=(r-n.drag.at[0])*.02,n.drag.at=[r,i],n.drag.t=o,n.x=r+n.drag.dx,n.y=i+n.drag.dy;for(let e of ee){let t=(n.x-e.p[0])*e.n[0]+(n.y-e.p[1])*e.n[1];t<n.r&&(n.x+=(n.r-t)*e.n[0],n.y+=(n.r-t)*e.n[1])}},Ae);let je=e=>{let t=C.find(t=>t.drag?.id===e.pointerId);if(!t)return;let[n,r]=t.drag.v,i=Math.hypot(n,r),a=t.speed*4;if(i>20){let e=Math.min(1,a/i);t.vx=n*e,t.vy=r*e}t.drag=null};return e.addEventListener(`pointerup`,je,Ae),e.addEventListener(`pointercancel`,je,Ae),e.addEventListener(`wheel`,e=>{let t=ke(e);t&&(e.preventDefault(),t.scale=Math.min(1.9,Math.max(.5,t.scale*Math.exp(-e.deltaY*.0015))),fe())},{passive:!1,signal:Ae.signal}),e.addEventListener(`dblclick`,e=>{let t=ke(e);if(!t)return;let n=C.indexOf(t);g.change(e=>{let t=sb.findIndex(t=>t.id===e.planets[n].pair);e.planets[n].pair=sb[(t+1)%sb.length].id})},Ae),{names:ob,stop(){Te(!1),Ee.disconnect(),De.disconnect(),e.__tri.abort();for(let e of[`pointerdown`,`keydown`])window.removeEventListener(e,S);y?.close(),o.remove(),s.remove(),c.remove()}}}function Yb(e,{quiet:t}){let n=document.createElement(`video`);Object.assign(n,{className:`map-motion`,muted:!0,loop:!0,playsInline:!0,preload:`none`,poster:`/motion/wave.jpg`});for(let[e,t]of[[`muted`,``],[`playsinline`,``],[`aria-hidden`,`true`],[`tabindex`,`-1`],[`disablepictureinpicture`,``]])n.setAttribute(e,t);n.src=`/motion/wave.mp4`,e.append(n);let r=()=>t.matches||navigator.connection?.saveData,i=!1,a=()=>{i&&!r()?n.play()?.catch(()=>{}):n.pause()},o=new IntersectionObserver(([e])=>{i=e.isIntersecting,a()},{rootMargin:`100px`});return o.observe(e),t.addEventListener(`change`,a),{stop(){o.disconnect(),t.removeEventListener(`change`,a),n.remove()}}}var Xb=[[`Philadelphia`,`PA`,-75.165,39.953,`east`],[`Camden`,`NJ`,-75.12,39.926,`east`],[`Wilmington`,`DE`,-75.547,39.746,`east`],[`Trenton`,`NJ`,-74.743,40.217,`east`],[`New York`,`NY`,-73.982,40.752,`east`],[`Newark`,`NJ`,-74.172,40.736,`east`],[`Baltimore`,`MD`,-76.612,39.29,`east`],[`Washington`,`DC`,-77.037,38.907,`east`],[`Boston`,`MA`,-71.058,42.36,`east`],[`Providence`,`RI`,-71.413,41.824,`east`],[`Hartford`,`CT`,-72.685,41.764,`east`],[`Pittsburgh`,`PA`,-79.996,40.441,`east`],[`Richmond`,`VA`,-77.436,37.541,`east`],[`Norfolk`,`VA`,-76.285,36.851,`east`],[`Charlotte`,`NC`,-80.843,35.227,`east`],[`Atlanta`,`GA`,-84.388,33.749,`east`],[`Jacksonville`,`FL`,-81.656,30.332,`east`],[`Orlando`,`FL`,-81.379,28.538,`east`],[`Tampa`,`FL`,-82.458,27.951,`east`],[`Miami`,`FL`,-80.192,25.762,`east`],[`Los Angeles`,`CA`,-118.244,34.052,`west`],[`San Diego`,`CA`,-117.161,32.716,`west`],[`San Francisco`,`CA`,-122.419,37.775,`west`],[`Oakland`,`CA`,-122.271,37.804,`west`],[`Sacramento`,`CA`,-121.494,38.582,`west`],[`Portland`,`OR`,-122.676,45.523,`west`],[`Seattle`,`WA`,-122.332,47.606,`west`],[`Las Vegas`,`NV`,-115.14,36.17,`west`],[`Phoenix`,`AZ`,-112.074,33.448,`west`],[`Chicago`,`IL`,-87.63,41.878,`middle`],[`Detroit`,`MI`,-83.046,42.331,`middle`],[`Columbus`,`OH`,-82.999,39.961,`middle`],[`Cleveland`,`OH`,-81.694,41.499,`middle`],[`Cincinnati`,`OH`,-84.512,39.103,`middle`],[`Louisville`,`KY`,-85.759,38.253,`middle`],[`Nashville`,`TN`,-86.781,36.163,`middle`],[`St. Louis`,`MO`,-90.199,38.627,`middle`],[`Indianapolis`,`IN`,-86.158,39.768,`middle`],[`Kansas City`,`MO`,-94.578,39.1,`middle`],[`Minneapolis`,`MN`,-93.265,44.978,`middle`],[`Denver`,`CO`,-104.99,39.739,`middle`],[`Albuquerque`,`NM`,-106.65,35.084,`middle`],[`Dallas`,`TX`,-96.797,32.777,`middle`],[`Houston`,`TX`,-95.369,29.76,`middle`]],Zb=Xb.map(([e])=>e),Qb=Object.fromEntries(Xb.map(([e,t,n,r,i])=>[e,{state:t,at:[n,r],region:i}])),$b=.02,e8=.08,t8=.008,n8=.03,r8=([e,t],[n,r])=>Math.hypot((e-n)*Math.cos((t+r)/2*Math.PI/180),t-r),i8=Zb.map((e,t)=>t===0?$b:e8+(t-1)/(Zb.length-2)*.77),a8=Zb.slice(1).flatMap((e,t)=>{let n=t+1,r=Qb[e].at;return Zb.slice(0,n).sort((e,t)=>r8(Qb[e].at,r)-r8(Qb[t].at,r)).slice(0,Qb[e].region===`east`?2:1).map(t=>({from:t,to:e,at:i8[n]}))});function o8(e){return{nodes:Zb.map((t,n)=>({name:t,at:Qb[t].at,region:Qb[t].region,on:n===0?_t(e,0,$b):_t(e,i8[n],i8[n]+t8)})),links:a8.map(({from:t,to:n,at:r})=>({from:t,to:n,drawn:_t(e,r-n8,r)}))}}var s8=e=>Math.min(64,Math.max(1,e));function c8(e,t,n,r,i){let a=(n-t)*r;return a<=i?(i-a)/2-t*r:Math.min(-t*r,Math.max(i-n*r,e))}function l8(e,t){let[n,r,i,a]=t.rect??[0,0,t.width,t.height],o=s8(e.k);return{k:o,x:c8(e.x,n,i,o,t.width),y:c8(e.y,r,a,o,t.height)}}function u8(e,t,[n,r],i){let a=s8(e.k*t),o=a/e.k;return l8({k:a,x:n-(n-e.x)*o,y:r-(r-e.y)*o},i)}var d8=(e,t,n,r)=>l8({k:e.k,x:e.x+t,y:e.y+n},r),f8=([e,t],n,r)=>l8({k:n,x:r.width/2-e*n,y:r.height/2-t*n},r),p8=[-96,38],m8=80,h8=2,g8=24,_8=30,v8=3,y8=.5,b8=e=>e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?400:1),x8=e=>1-(1-e)**3;function S8(e,{from:t,to:n},r){if(r)return 1;let i=_t(e,t,t+.14);return n==null?i:Math.min(i,1-_t(e,n,n+.08))}function C8(e){let t=document.documentElement,n=e.querySelector(`.anon-map`),[r,i,a]=[`.anon-liquid`,`.anon-lines`,`.anon-net`].map(e=>n.querySelector(e)),o=e.querySelector(`[data-action="explore"]`),s=[...e.querySelectorAll(`.stack`)].map((e,t)=>({element:e,text:e.dataset.text,from:+e.dataset.from,to:e.dataset.to?+e.dataset.to:null,lines:Array.from({length:+(e.dataset.lines||4)},()=>e.appendChild(document.createElement(`span`))),seed:t*13+5})),c=matchMedia(`(prefers-reduced-motion: reduce)`),l=new AbortController,u={signal:l.signal},d=null,f=null,p=!1,m=!1,h=!1,g=null,_=1,v=null,y=null,b=`world`,x=0,S=0,C=!1,w={k:1,x:0,y:0},T=null,E=null,D=null,O=!0,k=()=>t.classList.contains(`live`);function A(){let e=!k();for(let t of s){let n=S8(_,t,e);t.lines.forEach((e,r)=>{e.textContent=E6(t.text,Math.max(0,Math.min(1,n*1.35-r*.12)),t.seed+r)}),t.element.style.opacity=+(n>0)}c.matches&&g&&g.redrawLines(0)}let j=()=>{k()&&!v&&(v=Ey(e,e=>{_=e,A()})),!k()&&v&&(v.stop(),v=null),k()||(_=1),A()},M=new MutationObserver(j);M.observe(t,{attributes:!0,attributeFilter:[`class`]});let N=Yb(n,{quiet:c}),P=$6(e.querySelector(`.anon-title`),{quiet:c,button:e.querySelector(`.anon-pause`)}),F=G3({section:e,stage:e.querySelector(`.network-stage`),map:n,fire:e.querySelector(`.anon-fire`),makeFluid:e=>Jt(e,{quality:`light`,fade:1,swirl:0})}),I=()=>{T&&(a.dataset.zoom=String(+w.k.toFixed(3)),a.dataset.view=JSON.stringify({k:w.k,x:w.x,y:w.y,rect:T.rect,width:T.width,height:T.height}))},L=()=>{e.dataset.lit=b===`network`?o8(S).nodes.filter(e=>e.on>y8).length:0};function R(){if(!d)return;let e=a.getBoundingClientRect();if(e.width<2||e.height<2)return;let t=E&&T?E.invert([(T.width/2-w.x)/w.k,(T.height/2-w.y)/w.k]):null,n={width:Math.round(e.width),height:Math.round(e.height)};E=M3(d.projection.bounds,n,{fit:`cover`,focus:p8}),T={...n,rect:E.rect},D={dots:u2(d.dots,E.project),coast:d2(d.coast,E.project),states:d2(d.states,E.project),at:Object.fromEntries(Object.entries(Qb).map(([e,t])=>[e,E.project(t.at)]))},w=t?f8(E.project(t),w.k,T):l8({k:1,x:0,y:0},T),I(),O=!0}function z(){let{ctx:e,width:t,height:n}=l2(a);e.clearRect(0,0,t,n);let r=E.scale*.6*Math.PI/180*w.k;p2(e,D.dots,d.coastal,w,T,{radius:Math.min(2.4,Math.max(.6,r*.24)),inland:`rgb(120 140 175 / 0.32)`,coast:`rgb(150 170 205 / 0.6)`}),m2(e,D.coast,w,{colour:`rgb(150 170 205 / ${Math.min(.6,.12+w.k*.04).toFixed(3)})`,width:.8}),w.k>=2&&m2(e,D.states,w,{colour:`rgb(150 170 205 / ${Math.min(.4,.06+w.k*.02).toFixed(3)})`,width:.6}),b!==`explode`&&g2(e,o8(S),D.at,w),w.k>=g8&&!p&&ee();let i=T2(f??d.cities,w,T,E.project);if(b===`explode`){let[r,a]=E.project([-77.4,12.8]),o=r*w.k+w.x,s=a*w.k+w.y;e.clearRect(o,s,t,n),i.filter(e=>e.ty<s-6||e.tx<o-60)}else _2(e,i)}async function ee(){p=!0;try{f=y2(d.cities,await(await fetch(o2)).json()),O=!0}catch(e){console.warn(`Town names could not load; the map shows cities only.`,e)}}function B(){x=performance.now(),S=+!!c.matches,R(),T&&(w=T.height>T.width*.9?f8(E.project([-92,37]),2.4,T):l8({k:1,x:0,y:0},T),I(),O=!0)}function te(t){b!==t&&(b=t,e.dataset.state=t,t===`explode`?(ue(!1),B(),L()):(t===`network`?B():(ue(!1),w=T?l8({k:1,x:0,y:0},T):w,I(),g?.resize(),c.matches&&g?.settle(),A()),L(),O=!0))}let V=0,ne=performance.now(),re=e=>{if(m)return;h&&b===`world`&&g&&!c.matches&&e-V>=1e3/_8&&(g.frame((e-ne)/1e3,e/1e3),ne=V=e);let t=b===`network`||b===`explode`;t&&S<1&&(S=x8(Math.min(1,(e-x)/1e3/v8)),L(),O=!0),h&&t&&d&&T&&O&&(O=!1,z()),requestAnimationFrame(re)};requestAnimationFrame(re);let ie=new IntersectionObserver(([e])=>{h=e.isIntersecting,h&&(O=!0,ne=performance.now())},{rootMargin:`200px`});ie.observe(e);let H=new ResizeObserver(()=>{g&&(g.resize(),c.matches&&g.settle(),A()),R()});H.observe(n);let U=e=>{w=e,I(),O=!0},ae=()=>[T.width/2,T.height/2],W=(e,t=ae())=>{b!==`world`&&T&&U(u8(w,e,t,T))},oe=e=>{let t=a.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]};n.addEventListener(`wheel`,e=>{b!==`world`&&(e.ctrlKey||e.metaKey||C)&&(e.preventDefault(),W(Math.exp(-b8(e)*.0025),oe(e)))},{passive:!1,signal:l.signal});let G=new Map,se=null,ce=()=>{let[e,t]=[...G.values()];return{distance:Math.hypot(e[0]-t[0],e[1]-t[1]),middle:[(e[0]+t[0])/2,(e[1]+t[1])/2]}};n.addEventListener(`pointerdown`,e=>{if(!e.target.closest(`button`)){if(G.set(e.pointerId,oe(e)),G.size===2){for(let e of G.keys())try{n.setPointerCapture(e)}catch{}se={type:`pinch`,...ce()}}else G.size===1&&C&&(n.setPointerCapture(e.pointerId),se={type:`drag`,at:oe(e)})}},u),n.addEventListener(`pointermove`,e=>{if(G.has(e.pointerId)&&T&&b===`network`){if(G.set(e.pointerId,oe(e)),se?.type===`pinch`&&G.size===2){let e=ce(),t=u8(w,e.distance/se.distance,e.middle,T);t=d8(t,e.middle[0]-se.middle[0],e.middle[1]-se.middle[1],T),se={type:`pinch`,...e},U(t)}else if(se?.type===`drag`){let t=oe(e);U(d8(w,t[0]-se.at[0],t[1]-se.at[1],T)),se.at=t}}},u);let le=e=>{G.delete(e.pointerId),G.size<2&&se?.type===`pinch`&&(se=null),G.size||(se=null)};n.addEventListener(`pointerup`,le,u),n.addEventListener(`pointercancel`,le,u);function ue(e){C=e,o.setAttribute(`aria-pressed`,String(e)),n.classList.toggle(`exploring`,e),a.tabIndex=e?0:-1}let de=(t,n)=>e.querySelector(`[data-action="${t}"]`).addEventListener(`click`,n,u);return de(`show`,()=>te(`explode`)),de(`in`,()=>W(h8)),de(`out`,()=>W(1/h8)),de(`reset`,()=>T&&U(l8({k:1,x:0,y:0},T))),de(`world`,()=>{te(`world`),e.querySelector(`[data-action="show"]`).focus()}),de(`explore`,()=>{ue(!C)}),n.addEventListener(`keydown`,e=>{if(!C||!T)return;let t={ArrowLeft:[m8,0],ArrowRight:[-80,0],ArrowUp:[0,m8],ArrowDown:[0,-80]};t[e.key]?(e.preventDefault(),U(d8(w,...t[e.key],T))):e.key===`+`||e.key===`=`?(e.preventDefault(),W(h8)):e.key===`-`?(e.preventDefault(),W(1/h8)):e.key===`Escape`&&(e.preventDefault(),ue(!1),o.focus())},u),e.dataset.state=b,L(),j(),Promise.all([s2,a2].map(e=>fetch(e).then(e=>e.json()))).then(([t,a])=>{m||(g=F2(r,i,t),g.resize(),c.matches&&g.settle(),A(),y=Jb(n,t,{quiet:c,fit:()=>g?.fit??null,paint:()=>g?.paint??null}),d={...a,coastal:f2(a.dots)},R(),e.dataset.ready=`true`)}).catch(e=>console.warn(`The map data could not load.`,e)),{title:P,stop(){m=!0,M.disconnect(),ie.disconnect(),H.disconnect(),l.abort(),v?.stop(),P.stop(),F.stop(),N.stop(),y?.stop()}}}function w8({reducedMotion:e,webgl2:t,coarsePointer:n,width:r}){return e||!t?`still`:n||r<700?`light`:`full`}var T8=()=>window.matchMedia(`(prefers-reduced-motion: reduce)`);function E8(){let e=document.createElement(`canvas`).getContext(`webgl2`);return e?.getExtension(`WEBGL_lose_context`)?.loseContext(),{reducedMotion:T8().matches,webgl2:!!e,coarsePointer:window.matchMedia(`(pointer: coarse)`).matches,width:window.innerWidth}}var D8=(e,t)=>{for(let n of[...e.style])t.some(e=>n===e||n.startsWith(`${e}-`))&&e.style.removeProperty(n)},O8=(e,t)=>e.forEach(e=>e.style.setProperty(`color`,t,`important`));function k8(e=document){let t=e.querySelector(`.r2r-link`);t&&t.querySelectorAll(`.se-x`).forEach(e=>D8(e,[`color`,`background`]));let n=e.querySelector(`.ending h2.redo`);n&&[n,...n.querySelectorAll(`.se-x`)].forEach(e=>D8(e,[`color`,`background`])),e.querySelectorAll(`.anon-brand, .anon-brand .se-x`).forEach(e=>D8(e,[`background`])),e.querySelectorAll(`.anon-hand`).forEach(e=>O8([e,...e.querySelectorAll(`*`)],`#FFFFFF`))}var A8=`.glass, .help-link, .r2r-link, .anon-brand, .map-button, .anon-pause, .planet-button, #console .panel`;function j8(){let e=document.querySelector(`.anon-head`),t=e?.closest(`.network-stage`);if(e&&t){let n=()=>e.style.setProperty(`--band-top`,`${Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top+4)}px`);new ResizeObserver(n).observe(t),n()}if(matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let n=null;addEventListener(`pointermove`,e=>{let t=e.target instanceof Element&&e.target.closest(A8);t&&!n&&(n=requestAnimationFrame(()=>{n=null;let r=t.getBoundingClientRect();t.style.setProperty(`--gx`,`${((e.clientX-r.left)/r.width*100).toFixed(1)}%`),t.style.setProperty(`--gy`,`${((e.clientY-r.top)/r.height*100).toFixed(1)}%`)}))},{passive:!0})}var M8=`.promises > li, .steps > li, .what-side > *, .give > div, .join > section, .free-forever, .final-word > p:not([data-type-motion]), footer .wrap > *, .count-notes > *`;function N8(e=document,{quiet:t}={}){let n=[];return t||n.push(P8(e)),n.push(F8(e,{quiet:t})),()=>n.forEach(e=>e())}function P8(e){let t=e=>e.getBoundingClientRect().top>innerHeight,n=[...e.querySelectorAll(M8)].filter(e=>!e.closest(`[data-type-motion]`)&&!e.hasAttribute(`data-type-motion`)&&t(e));for(let e of n){let t=[...e.parentElement.children].filter(e=>n.includes(e));e.style.setProperty(`--bf-delay`,`${.04+Math.min(t.indexOf(e),5)*.09}s`),e.classList.add(`bf`)}let r=0,i=()=>{r=0;let e=innerHeight-50;n=n.filter(t=>t.getBoundingClientRect().top>e||(t.classList.add(`bf-in`),!1)),n.length||removeEventListener(`scroll`,a)},a=()=>{r||=requestAnimationFrame(i)};return addEventListener(`scroll`,a,{passive:!0}),addEventListener(`resize`,a,{passive:!0}),i(),()=>{removeEventListener(`scroll`,a),removeEventListener(`resize`,a);for(let t of e.querySelectorAll(`.bf`))t.classList.add(`bf-in`)}}function F8(e,{quiet:t}){let n=e.documentElement,r=e.querySelector(`.r2r-link`),i=scrollY,a=0,o=()=>{a=0;let t=scrollY,o=t-i;if(Math.abs(o)<6)return;let s=o>0&&t>240&&!r?.classList.contains(`alerted`)&&!e.querySelector(`.r2r-frame`);n.classList.toggle(`pills-tucked`,s),i=t},s=()=>{a||=requestAnimationFrame(o)},c=e=>{e.target.closest?.(`.r2r-link, .help-link, .music`)&&n.classList.remove(`pills-tucked`)};return addEventListener(`scroll`,s,{passive:!0}),e.addEventListener(`focusin`,c),n.classList.toggle(`pills-quiet`,!!t),()=>{removeEventListener(`scroll`,s),e.removeEventListener(`focusin`,c),n.classList.remove(`pills-tucked`)}}var I8=[`pointerdown`,`pointerup`,`touchstart`,`touchend`,`click`,`keydown`];async function L8(e,t,n=fetch,{autoplay:r=!1}={}){let i=t=>{e.setAttribute(`aria-pressed`,String(t)),e.setAttribute(`aria-label`,t?`Pause music`:`Play music`)},a=()=>(i(!0),Promise.resolve(t.play()).then(()=>!0,()=>(i(!1),!1))),o=new AbortController,s=()=>o.abort(),c=n=>{e.contains(n.target)||(t.paused?a().then(e=>{e&&s()}):s())};e.addEventListener(`click`,()=>{s(),t.paused?a():(t.pause(),i(!1))}),t.addEventListener(`error`,()=>{e.hidden=!0,s()}),t.addEventListener(`play`,()=>i(!0)),t.addEventListener(`pause`,()=>i(!1));let l=r?a():Promise.resolve(!1);try{let r=await n(t.src,{method:`HEAD`});e.hidden=!(r.ok&&(r.headers.get(`content-type`)||``).startsWith(`audio/`))}catch{e.hidden=!0}if(e.hidden)s(),t.paused||t.pause();else if(r&&!await l&&t.paused)for(let e of I8)document.addEventListener(e,c,{capture:!0,signal:o.signal})}var R8=null,z8=!1,B8=1;function V8(e,t){if(!e)return;let n=t*B8;if(e.dataset.level=String(n),R8){R8.gain.value=n;return}if(e.volume=n,Math.abs(e.volume-n)<.01||z8)return;let r=window.AudioContext||window.webkitAudioContext;if(r){z8=!0;try{let t=new r;Promise.resolve(t.resume()).then(()=>{if(t.state!==`running`){z8=!1;return}let n=t.createGain();t.createMediaElementSource(e).connect(n).connect(t.destination),n.gain.value=Number(e.dataset.level),R8=n}).catch(()=>{z8=!1})}catch{z8=!1}}}var H8={donateUrl:null,nurseFormUrl:null,braceletFormUrl:null,amounts:[10,25,50],siteUrl:null,founderName:null,...typeof window<`u`&&window.NARCANNET_CONFIG||{}},U8=(e,t)=>{let n=Math.sin(e*91.7+t*47.3+1.3)*43758.5453;return n-Math.floor(n)},W8=26,G8=120,K8=42,q8=22,J8=40,Y8=170,X8=150;function Z8(e){let t=[],n=-22;return e.forEach((r,i)=>{i&&(n+=J8+(/[.,!?;:\u2026]$/.test(e[i-1])?Y8:0));for(let e=0;e<[...r].length;e++)t.push(n+=q8)}),t}var Q8=(e,t)=>e?Math.max(0,e.firedAt+e.length-t):0;function $8(e,t,n=0){if(t===`gun`){let t=[],r=0,i=0,a=0;for(let o=0;o<e;o++)i===0?(i=3+Math.floor(U8(a,n)*3),o>0&&(r+=G8),a++):r+=W8,t.push(r),i--;return t}let r=Array.from({length:e},(e,t)=>t).sort((e,t)=>U8(e,n)-U8(t,n)),i=Array(e);return r.forEach((e,t)=>{i[e]=Math.round(t*K8+U8(e,n+9)*18)}),i}function ex(e){let t=e.querySelectorAll(`.ch`);if(t.length)return[...t];let n=e.textContent.replace(/\s+/g,` `).trim(),r=e.ownerDocument,i=r.createElement(`span`);i.className=`hidden-text`,i.textContent=n;let a=r.createElement(`span`);return a.setAttribute(`aria-hidden`,`true`),a.className=`tm`,n.split(` `).forEach((e,t)=>{t&&a.append(` `);let n=r.createElement(`span`);n.className=`tw`,n.style.setProperty(`--phase`,`${(-t*.7).toFixed(2)}s`);for(let t of e){let e=r.createElement(`span`);e.className=`ch`,e.textContent=t,n.append(e)}a.append(n)}),e.replaceChildren(i,a),[...e.querySelectorAll(`.ch`)]}function tx(e=document){let t=e.documentElement??e.ownerDocument.documentElement;if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||!(`IntersectionObserver`in window))return()=>{};let n=[...e.querySelectorAll(`[data-type-motion]`)],r=new Map,i=new Map;n.forEach((e,t)=>{let n=e.dataset.typeMotion,r=ex(e).length,a=n===`write`?Z8([...e.querySelectorAll(`.tw`)].map(e=>e.textContent)):$8(r,n,t+1);i.set(e,(a.at(-1)??0)+X8),a.forEach((n,r,i)=>{let a=e.querySelectorAll(`.ch`)[r];a.style.setProperty(`--d`,`${n}ms`),a.style.setProperty(`--tilt`,`${((U8(r,t)-.5)*50).toFixed(1)}deg`),r===i.length-1&&e.style.setProperty(`--settle`,`${n+400}ms`)})}),t.classList.add(`type-armed`);let a=new IntersectionObserver(t=>{t.sort((e,t)=>e.target.compareDocumentPosition(t.target)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);for(let{target:n,isIntersecting:a,intersectionRatio:o}of t)if(a&&o>=.4&&!n.classList.contains(`fired`)){if(n.dataset.typeMotion===`write`){let t=performance.now(),a=e.getElementById?.(n.dataset.writeAfter)??null,o=Q8(a?.classList.contains(`fired`)?r.get(a):null,t);n.style.setProperty(`--after`,`${Math.round(o)}ms`),r.set(n,{firedAt:t,length:o+i.get(n)})}n.classList.add(`fired`)}else a||n.classList.remove(`fired`)},{threshold:[0,.4]});return n.forEach(e=>a.observe(e)),()=>{a.disconnect(),t.classList.remove(`type-armed`)}}var nx=JSON.parse(`[{"kind":"part","id":"emxlskyxc5","key":"4.0.0.0.0.0.6.0","label":"Shape (ANON, short for anonymous)","paths":[[4,0,0,0,0,0,6,0]],"paint":"#F9F3F1","font":"","bg":null},{"kind":"text","id":"emxlslaqr7","pieces":[{"path":[4,0,0,0,0,1],"from":0,"to":9}],"paint":"#F9F3F1","font":"","bg":{"c1":"#363636","c2":"#BE6741","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxlsneel8","key":"4.0.0.0.0.1","label":"“NarcanNET” (ANON, short for anonymous)","paths":[[4,0,0,0,0,1]],"paint":"#FF4F00","font":"","bg":{"c1":"#FFFFFF","c2":"#FFFFFF","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"text","id":"emxlso5ola","pieces":[{"path":[4,0,0,0,0,1],"from":0,"to":9}],"paint":"#FF4F00","font":"","bg":null},{"kind":"text","id":"emxm4yx2m0","pieces":[{"path":[0],"from":0,"to":13},{"path":[1],"from":0,"to":14}],"paint":"#E80A0A","font":"","bg":null},{"kind":"text","id":"emxm4zna01","pieces":[{"path":[0],"from":0,"to":13},{"path":[1],"from":0,"to":14}],"paint":"#FF4F00","font":"","bg":null},{"kind":"text","id":"emxm5018d4","pieces":[{"path":[0],"from":0,"to":13},{"path":[1],"from":0,"to":14}],"paint":"","font":"Big Shoulders Stencil Display","bg":null},{"kind":"text","id":"emxmgvg4h0","pieces":[{"path":[4,0,1,1,0,0],"from":0,"to":9},{"path":[4,0,1,1,0],"from":9,"to":78},{"path":[4,0,1,1,0],"from":79,"to":159},{"path":[4,0,1,1,0],"from":160,"to":238},{"path":[4,0,1,1,0],"from":239,"to":315},{"path":[4,0,1,1,0],"from":316,"to":393},{"path":[4,0,1,1,0],"from":394,"to":477},{"path":[4,0,1,1,0],"from":478,"to":519},{"path":[4,0,1,1,1,0],"from":0,"to":31},{"path":[4,0,1,1,1],"from":31,"to":106},{"path":[4,0,1,1,1],"from":107,"to":114},{"path":[4,0,1,1,1],"from":114,"to":191},{"path":[4,0,1,1,1],"from":192,"to":205},{"path":[4,0,1,1,2,0],"from":0,"to":75},{"path":[4,0,1,1,2,0],"from":76,"to":97},{"path":[4,0,1,1,2,0],"from":97,"to":170},{"path":[4,0,1,1,2,0],"from":171,"to":252},{"path":[4,0,1,1,2,0],"from":253,"to":331},{"path":[4,0,1,1,2,0],"from":332,"to":413},{"path":[4,0,1,1,2,0],"from":414,"to":437},{"path":[4,0,1,1,2],"from":437,"to":490},{"path":[4,0,1,1,2],"from":491,"to":564},{"path":[4,0,1,1,2],"from":565,"to":591}],"paint":"#5AA6EE","font":"","bg":null},{"kind":"part","id":"emxmgvjbb2","key":"4.0","label":"Whole section: ANON, short for anonymous (ANON, short for anonymous)","paths":[[4,0]],"paint":"#4A4A4A","font":"","bg":null},{"kind":"text","id":"emxmgwu0da","pieces":[{"path":[4,0,0,0,3,3,2,0],"from":0,"to":21},{"path":[4,0,0,0,3,3,2,1],"from":0,"to":21},{"path":[4,0,0,0,3,3,2,2],"from":0,"to":21},{"path":[4,0,0,0,3,3,2,3],"from":0,"to":21}],"paint":"#1E9A2A","font":"","bg":null},{"kind":"text","id":"emxmgx1h0b","pieces":[{"path":[4,0,0,0,3,3,3,0],"from":0,"to":20},{"path":[4,0,0,0,3,3,3,1],"from":0,"to":20},{"path":[4,0,0,0,3,3,3,2],"from":0,"to":20},{"path":[4,0,0,0,3,3,3,3],"from":0,"to":20}],"paint":"#4A4A4A","font":"","bg":null},{"kind":"text","id":"emxmgyo8nc","pieces":[{"path":[4,2,0,0,3,0,0],"from":0,"to":13},{"path":[4,2,0,0,3,0],"from":13,"to":36},{"path":[4,2,0,0,3,1,0,0],"from":0,"to":10},{"path":[4,2,0,0,3,1,0,1],"from":0,"to":5},{"path":[4,2,0,0,3,1,0,2],"from":0,"to":4},{"path":[4,2,0,0,3,1,0,3],"from":0,"to":5},{"path":[4,2,0,0,3,1,0,4],"from":0,"to":8},{"path":[4,2,0,0,3,1,0,5],"from":0,"to":3},{"path":[4,2,0,0,3,1,0,6],"from":0,"to":1},{"path":[4,2,0,0,3,1,0,7],"from":0,"to":8},{"path":[4,2,0,0,3,1,0,8],"from":0,"to":10},{"path":[4,2,0,0,3,1,0,9],"from":0,"to":3},{"path":[4,2,0,0,3,1,0,10],"from":0,"to":2},{"path":[4,2,0,0,3,1,0,11],"from":0,"to":3},{"path":[4,2,0,0,3,1,0,12],"from":0,"to":8},{"path":[4,2,0,0,3,1,0,13],"from":0,"to":6},{"path":[4,2,0,0,3,1,0,14],"from":0,"to":7},{"path":[4,2,0,0,3,1,0,15],"from":0,"to":2},{"path":[4,2,0,0,3,1,0,16],"from":0,"to":8},{"path":[4,2,0,0,3,1,0,17],"from":0,"to":2},{"path":[4,2,0,0,3,1,0,18],"from":0,"to":1},{"path":[4,2,0,0,3,1,0,19],"from":0,"to":3},{"path":[4,2,0,0,3,1,0,20],"from":0,"to":1},{"path":[4,2,0,0,3,1,0,21],"from":0,"to":4},{"path":[4,2,0,0,3,1,0,22],"from":0,"to":6},{"path":[4,2,0,0,3,1,1],"from":0,"to":2},{"path":[4,2,0,0,3,1,1,0],"from":0,"to":33},{"path":[4,2,0,0,3,1,1],"from":35,"to":37},{"path":[4,2,0,0,3,1,1,1],"from":0,"to":17}],"paint":"#9A9A9A","font":"","bg":null},{"kind":"part","id":"emxmgyo8xd","key":"4.2.0.0.2.0.35","label":"Words “107,941” (The Count)","paths":[[4,2,0,0,2,0,35]],"paint":"#9A9A9A","font":"","bg":null},{"kind":"text","id":"emxmgywf4e","pieces":[{"path":[4,2,1,1],"from":0,"to":1},{"path":[4,2,1,1],"from":1,"to":2},{"path":[4,2,1,1],"from":2,"to":3},{"path":[4,2,1,1],"from":3,"to":4},{"path":[4,2,1,1],"from":4,"to":5},{"path":[4,2,1,1],"from":6,"to":7},{"path":[4,2,1,1],"from":7,"to":8},{"path":[4,2,1,1],"from":8,"to":9},{"path":[4,2,1,1],"from":9,"to":10},{"path":[4,2,1,1],"from":10,"to":11},{"path":[4,2,1,1],"from":11,"to":12},{"path":[4,2,1,1],"from":13,"to":14},{"path":[4,2,1,1],"from":14,"to":15},{"path":[4,2,1,1],"from":15,"to":16},{"path":[4,2,1,1],"from":16,"to":17},{"path":[4,2,1,1],"from":18,"to":19},{"path":[4,2,1,1],"from":19,"to":20},{"path":[4,2,1,1],"from":21,"to":22},{"path":[4,2,1,1],"from":23,"to":24},{"path":[4,2,1,1],"from":24,"to":25},{"path":[4,2,1,1],"from":25,"to":26},{"path":[4,2,1,1],"from":26,"to":27},{"path":[4,2,1,1],"from":27,"to":28},{"path":[4,2,1,1],"from":28,"to":29},{"path":[4,2,1,1],"from":29,"to":30},{"path":[4,2,1,1],"from":30,"to":31},{"path":[4,2,1,2,0],"from":0,"to":81},{"path":[4,2,1,2,0],"from":82,"to":94},{"path":[4,2,1,2,1],"from":0,"to":82},{"path":[4,2,1,2,2],"from":0,"to":77},{"path":[4,2,1,3,0],"from":0,"to":14},{"path":[4,2,1,3,1,0,0,0],"from":0,"to":4},{"path":[4,2,1,3,1,0,0,1],"from":0,"to":15},{"path":[4,2,1,3,1,1,0,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,0,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,1,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,1,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,2,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,2,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,3,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,3,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,4,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,4,1],"from":0,"to":6},{"path":[4,2,1,4],"from":0,"to":7},{"path":[4,2,1,5,0,0],"from":0,"to":91},{"path":[4,2,1,5,1,0],"from":0,"to":77},{"path":[4,2,1,5,2,0],"from":0,"to":87},{"path":[4,2,1,5,3,0],"from":0,"to":49},{"path":[12,1],"from":0,"to":12}],"paint":"#E01AE8","font":"","bg":null},{"kind":"text","id":"emxmgz8x7h","pieces":[{"path":[4,2,1,3,1,1,15,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,15,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,16,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,16,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,17,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,17,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,18,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,18,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,19,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,19,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,20,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,20,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,21,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,21,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,22,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,22,1],"from":0,"to":7},{"path":[4,3,0,0,1,0],"from":0,"to":1},{"path":[4,3,0,0,1,0],"from":2,"to":3},{"path":[4,3,0,0,1,0],"from":3,"to":4},{"path":[4,3,0,0,1,0],"from":4,"to":5},{"path":[4,3,0,0,1,0],"from":5,"to":6},{"path":[4,3,0,0,1,0],"from":7,"to":8},{"path":[4,3,0,0,1,0],"from":8,"to":9},{"path":[4,3,0,0,1,0],"from":10,"to":11},{"path":[4,3,0,0,1,0],"from":11,"to":12},{"path":[4,3,0,0,1,0],"from":12,"to":13},{"path":[4,3,0,0,1,0],"from":13,"to":14},{"path":[4,3,0,0,1,0],"from":14,"to":15},{"path":[4,3,0,0,1,0],"from":15,"to":16},{"path":[4,3,0,0,1,0],"from":16,"to":17},{"path":[4,3,0,0,1,0],"from":18,"to":19},{"path":[4,3,0,0,1,0],"from":19,"to":20},{"path":[4,3,0,0,1,0],"from":20,"to":21},{"path":[4,3,0,0,1,0],"from":22,"to":23},{"path":[4,3,0,0,1,0],"from":24,"to":25},{"path":[4,3,0,0,1,0],"from":25,"to":26},{"path":[4,3,0,0,1,0],"from":27,"to":28},{"path":[4,3,0,0,1,0],"from":29,"to":30},{"path":[4,3,0,0,1,0],"from":30,"to":31},{"path":[4,3,0,0,1,0],"from":31,"to":32},{"path":[4,3,0,0,1,0],"from":32,"to":33},{"path":[4,3,0,0,1,0],"from":34,"to":35},{"path":[4,3,0,0,1,0],"from":35,"to":36},{"path":[4,3,0,0,1,0],"from":36,"to":37},{"path":[4,3,0,0,1,0],"from":37,"to":38},{"path":[4,3,0,0,1,0],"from":38,"to":39},{"path":[4,3,0,0,1,0],"from":39,"to":40},{"path":[4,3,0,0,1,0],"from":40,"to":41},{"path":[4,3,0,0,1,0],"from":42,"to":43},{"path":[4,3,0,0,1,0],"from":43,"to":44},{"path":[4,3,0,0,1,0],"from":44,"to":45},{"path":[4,3,0,0,1,0],"from":46,"to":47},{"path":[4,3,0,0,1,0],"from":47,"to":48},{"path":[4,3,0,0,1,0],"from":48,"to":49},{"path":[4,3,0,0,1,0],"from":49,"to":50},{"path":[4,3,0,0,1,0],"from":50,"to":51},{"path":[4,3,0,0,1,0],"from":51,"to":52},{"path":[4,3,0,0,1,0],"from":53,"to":54},{"path":[4,3,0,0,1,0],"from":54,"to":55},{"path":[4,3,0,0,1,0],"from":55,"to":56},{"path":[4,3,0,0,1,0],"from":56,"to":57},{"path":[4,3,0,0,1,0],"from":58,"to":59},{"path":[4,3,0,0,1,0],"from":59,"to":60},{"path":[4,3,0,0,1,0],"from":61,"to":62},{"path":[4,3,0,0,1,0],"from":62,"to":63},{"path":[4,3,0,0,1,0],"from":63,"to":64},{"path":[4,3,0,0,1,0],"from":64,"to":65},{"path":[4,3,0,0,1,0],"from":65,"to":66},{"path":[4,3,0,0,1,0],"from":66,"to":67},{"path":[4,3,0,0,1,0],"from":67,"to":68},{"path":[4,3,0,0,1,0],"from":68,"to":69},{"path":[4,3,0,0,1,0],"from":69,"to":70},{"path":[4,3,0,0,1,0],"from":70,"to":71},{"path":[4,3,0,0,1,0],"from":72,"to":73},{"path":[4,3,0,0,1,0],"from":73,"to":74},{"path":[4,3,0,0,1,0],"from":74,"to":75},{"path":[4,3,0,0,1,0],"from":75,"to":76},{"path":[4,3,0,0,1,0],"from":76,"to":77},{"path":[4,3,0,0,1,0],"from":78,"to":79},{"path":[4,3,0,0,1,0],"from":79,"to":80},{"path":[4,3,0,0,1,0],"from":80,"to":81},{"path":[4,3,0,0,1,0],"from":81,"to":82},{"path":[4,3,0,0,1,0],"from":82,"to":83},{"path":[4,3,0,0,1,0],"from":84,"to":85},{"path":[4,3,0,0,1,0],"from":85,"to":86},{"path":[4,3,0,0,1,0],"from":86,"to":87},{"path":[4,3,0,0,1,0],"from":87,"to":88},{"path":[4,3,0,0,1,0],"from":89,"to":90},{"path":[4,3,0,0,1,0],"from":90,"to":91},{"path":[4,3,0,0,1,0],"from":91,"to":92},{"path":[4,3,0,0,1,0],"from":92,"to":93},{"path":[4,3,0,0,1,0],"from":94,"to":95},{"path":[4,3,0,0,1,0],"from":95,"to":96},{"path":[4,3,0,0,1,0],"from":96,"to":97},{"path":[4,3,0,0,1,0],"from":98,"to":99},{"path":[4,3,0,0,1,0],"from":99,"to":100},{"path":[4,3,0,0,1,0],"from":100,"to":101},{"path":[4,3,0,0,1,0],"from":101,"to":102},{"path":[4,3,0,0,1,0],"from":103,"to":104},{"path":[4,3,0,0,1,0],"from":104,"to":105},{"path":[4,3,0,0,1,0],"from":106,"to":107},{"path":[4,3,0,0,1,0],"from":107,"to":108},{"path":[4,3,0,0,1,0],"from":109,"to":110},{"path":[4,3,0,0,1,0],"from":110,"to":111},{"path":[4,3,0,0,1,0],"from":111,"to":112},{"path":[4,3,0,0,1,0],"from":112,"to":113},{"path":[4,3,0,0,1,0],"from":113,"to":114},{"path":[4,3,0,0,1,0],"from":115,"to":116},{"path":[4,3,0,0,1,0],"from":116,"to":117},{"path":[4,3,0,0,1,0],"from":117,"to":118},{"path":[4,3,0,0,1,0],"from":118,"to":119},{"path":[4,3,0,0,1,0],"from":119,"to":120},{"path":[4,3,0,0,1,0],"from":120,"to":121},{"path":[4,3,0,0,1,0],"from":122,"to":123},{"path":[4,3,0,0,1,0],"from":123,"to":124},{"path":[4,3,0,0,1,0],"from":125,"to":126},{"path":[4,3,0,0,1,0],"from":126,"to":127},{"path":[4,3,0,0,1,0],"from":127,"to":128},{"path":[4,3,0,0,1,0],"from":128,"to":129},{"path":[4,3,0,0,1,0],"from":129,"to":130},{"path":[4,3,0,0,1,0],"from":130,"to":131},{"path":[4,3,0,0,1,0],"from":131,"to":132},{"path":[4,3,0,0,1,0],"from":133,"to":134},{"path":[4,3,0,0,1,0],"from":134,"to":135},{"path":[4,3,0,0,1,0],"from":135,"to":136},{"path":[4,3,0,0,1,0],"from":137,"to":138},{"path":[4,3,0,0,1,0],"from":138,"to":139},{"path":[4,3,0,0,1,0],"from":139,"to":140},{"path":[4,3,0,0,1,0],"from":140,"to":141},{"path":[4,3,0,0,1,0],"from":142,"to":143},{"path":[4,3,0,0,1,0],"from":143,"to":144},{"path":[4,3,0,0,1,0],"from":145,"to":146},{"path":[4,3,0,0,1,0],"from":146,"to":147},{"path":[4,3,0,0,1,0],"from":147,"to":148},{"path":[4,3,0,0,1,0],"from":148,"to":149},{"path":[4,3,0,0,1,0],"from":150,"to":151},{"path":[4,3,0,0,1,0],"from":151,"to":152},{"path":[4,3,0,0,1,0],"from":153,"to":154},{"path":[4,3,0,0,1,0],"from":154,"to":155},{"path":[4,3,0,0,1,0],"from":155,"to":156},{"path":[4,3,0,0,1,0],"from":156,"to":157},{"path":[4,3,0,0,1,0],"from":157,"to":158},{"path":[4,3,0,0,1,0],"from":158,"to":159},{"path":[4,3,0,0,1,0],"from":159,"to":160},{"path":[4,3,0,0,1,0],"from":160,"to":161},{"path":[4,3,0,0,1,0],"from":162,"to":163},{"path":[4,3,0,0,1,0],"from":163,"to":164},{"path":[4,3,0,0,1,0],"from":165,"to":166},{"path":[4,3,0,0,1,0],"from":166,"to":167},{"path":[4,3,0,0,1,0],"from":167,"to":168},{"path":[4,3,0,0,1,0],"from":168,"to":169},{"path":[4,3,0,0,1,0],"from":170,"to":171},{"path":[4,3,0,0,1,0],"from":171,"to":172},{"path":[4,3,0,0,1,0],"from":172,"to":173},{"path":[4,3,0,0,1,0],"from":173,"to":174},{"path":[4,3,0,0,1,0],"from":174,"to":175},{"path":[4,3,0,0,3,0],"from":0,"to":48},{"path":[4,3,0,0,3,0],"from":49,"to":99},{"path":[4,3,0,0,3,0],"from":100,"to":150},{"path":[4,3,0,0,3,0],"from":151,"to":202}],"paint":"","font":"","bg":{"c1":"#33FFF0","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"text","id":"emxmgzh70i","pieces":[{"path":[4,2,1,3,1,1,10,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,10,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,11,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,11,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,12,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,12,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,13,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,13,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,14,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,14,1],"from":0,"to":6},{"path":[4,3,0,0,0,1],"from":0,"to":1},{"path":[4,3,0,0,0,1],"from":1,"to":2},{"path":[4,3,0,0,0,1],"from":2,"to":3},{"path":[4,3,0,0,0,1],"from":4,"to":5},{"path":[4,3,0,0,0,1],"from":6,"to":7},{"path":[4,3,0,0,0,1],"from":7,"to":8},{"path":[4,3,0,0,0,1],"from":8,"to":9},{"path":[4,3,0,0,0,1],"from":9,"to":10},{"path":[4,3,0,0,0,1],"from":10,"to":11},{"path":[4,3,0,0,0,1],"from":11,"to":12},{"path":[4,3,0,0,0,1],"from":12,"to":13},{"path":[4,3,0,0,0,1],"from":14,"to":15},{"path":[4,3,0,0,0,1],"from":15,"to":16},{"path":[4,3,0,0,0,1],"from":16,"to":17},{"path":[4,3,0,0,0,1],"from":17,"to":18},{"path":[4,3,0,0,0,1],"from":18,"to":19},{"path":[4,3,0,0,0,1],"from":19,"to":20},{"path":[4,3,0,0,0,1],"from":20,"to":21},{"path":[4,3,0,0,0,1],"from":21,"to":22},{"path":[4,3,0,0,0,1],"from":22,"to":23}],"paint":"","font":"","bg":{"c1":"#2F8FE8","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"text","id":"emxmgzy1xk","pieces":[{"path":[4,3,0,0,2,0,0],"from":0,"to":17},{"path":[4,3,0,0,2,0,1],"from":0,"to":7},{"path":[4,3,0,0,2,0,2],"from":0,"to":8},{"path":[4,3,0,0,2,0,3],"from":0,"to":7},{"path":[4,3,0,0,2,0,4],"from":0,"to":8},{"path":[4,3,0,0,2,0,5],"from":0,"to":8},{"path":[4,3,0,0,2,0,6],"from":0,"to":5},{"path":[4,3,0,0,2,0,6,0],"from":0,"to":18},{"path":[4,3,0,0,2,0,7],"from":0,"to":18},{"path":[4,3,0,0,2,0,8],"from":0,"to":16},{"path":[4,3,0,0,2,0,9],"from":0,"to":10},{"path":[4,3,0,0,2,1],"from":0,"to":1},{"path":[4,3,0,0,2,1],"from":1,"to":2},{"path":[4,3,0,0,2,1],"from":2,"to":3},{"path":[4,3,0,0,2,1],"from":4,"to":5},{"path":[4,3,0,0,2,1],"from":5,"to":6},{"path":[4,3,0,0,2,1],"from":6,"to":7},{"path":[4,3,0,0,2,1],"from":8,"to":9},{"path":[4,3,0,0,2,1],"from":9,"to":10},{"path":[4,3,0,0,2,1],"from":10,"to":11},{"path":[4,3,0,0,2,1],"from":11,"to":12},{"path":[4,3,0,0,2,1],"from":13,"to":14},{"path":[4,3,0,0,2,1],"from":14,"to":15},{"path":[4,3,0,0,2,1],"from":15,"to":16},{"path":[4,3,0,0,2,1],"from":16,"to":17},{"path":[4,3,0,0,2,1],"from":18,"to":19},{"path":[4,3,0,0,2,1],"from":19,"to":20},{"path":[4,3,0,0,2,1],"from":21,"to":22},{"path":[4,3,0,0,2,1],"from":22,"to":23},{"path":[4,3,0,0,2,1],"from":23,"to":24},{"path":[4,3,0,0,2,1],"from":25,"to":26},{"path":[4,3,0,0,2,1],"from":26,"to":27},{"path":[4,3,0,0,2,1],"from":27,"to":28},{"path":[12,1],"from":5,"to":12}],"paint":"#2ED67A","font":"","bg":{"c1":"#0A0A0A","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxmngvbff","key":"4.1.0.2.1.3.1","label":"Box (NarcanNet. One spray at a time.)","paths":[[4,1,0,2,1,3,1]],"paint":"#0A0A0A","font":"Faster One","bg":{"c1":"#FFFFFF","c2":"#281010","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"text","id":"emxmngxu6g","pieces":[{"path":[4,1,0,3,1,2,0],"from":0,"to":27},{"path":[4,1,0,3,1,2,0],"from":28,"to":56},{"path":[4,1,0,3,1,2,0],"from":57,"to":90},{"path":[4,1,0,4,1,3,0],"from":0,"to":85},{"path":[4,1,0,4,1,3,0],"from":86,"to":176},{"path":[4,1,0,4,1,3,0],"from":177,"to":263},{"path":[4,1,0,4,1,3,0],"from":264,"to":433},{"path":[4,1,0,4,1,3,1,0],"from":0,"to":40},{"path":[4,1,0,5,1,3,0],"from":0,"to":82},{"path":[4,1,0,5,1,3,0],"from":83,"to":164},{"path":[4,1,0,5,1,3,0],"from":165,"to":250},{"path":[4,1,0,5,1,3,0],"from":251,"to":336},{"path":[4,1,0,5,1,3,0],"from":337,"to":350},{"path":[4,1,0,6,1,3,0],"from":0,"to":87},{"path":[4,1,0,6,1,3,0],"from":88,"to":175},{"path":[4,1,0,6,1,3,0],"from":176,"to":259},{"path":[4,1,0,6,1,3,0],"from":260,"to":307},{"path":[4,1,0,6,1,3,1],"from":0,"to":89},{"path":[4,1,0,7,0,0],"from":70,"to":105},{"path":[4,1,0,7,0,0],"from":105,"to":108},{"path":[4,1,0,7,0,0],"from":138,"to":174},{"path":[4,1,0,7,0,0],"from":174,"to":177},{"path":[4,1,0,7,0,0],"from":208,"to":242},{"path":[4,1,0,7,0,0],"from":242,"to":244},{"path":[4,1,0,7,0,0],"from":278,"to":312},{"path":[4,1,0,7,0,0],"from":312,"to":315}],"paint":"#A0C8F5","font":"","bg":null},{"kind":"text","id":"emxmnh7kqh","pieces":[{"path":[4,1,0,3,1,0],"from":0,"to":14},{"path":[4,1,0,3,1,1,0],"from":0,"to":10},{"path":[4,1,0,3,1,1,1],"from":0,"to":1},{"path":[4,1,0,3,1,1,2],"from":0,"to":10},{"path":[4,1,0,3,1,1,3],"from":0,"to":5},{"path":[4,1,0,3,1,1,4],"from":0,"to":8},{"path":[4,1,0,3,1,1,5],"from":0,"to":2},{"path":[4,1,0,4,1,0],"from":0,"to":11},{"path":[4,1,0,4,1,1,0],"from":0,"to":9},{"path":[4,1,0,4,1,1,1],"from":0,"to":3},{"path":[4,1,0,4,1,1,2],"from":0,"to":3},{"path":[4,1,0,4,1,1,3],"from":0,"to":7},{"path":[4,1,0,4,1,1,4],"from":0,"to":2},{"path":[4,1,0,4,1,1,5],"from":0,"to":7},{"path":[4,1,0,4,1,2],"from":0,"to":41},{"path":[4,1,0,5,1,0],"from":0,"to":4},{"path":[4,1,0,5,1,1,0],"from":1,"to":8},{"path":[4,1,0,5,1,1,1],"from":0,"to":4},{"path":[4,1,0,5,1,1,2],"from":0,"to":7},{"path":[4,1,0,5,1,1,3],"from":1,"to":3},{"path":[4,1,0,5,1,1,4],"from":0,"to":9},{"path":[4,1,0,5,1,1,5],"from":1,"to":7},{"path":[4,1,0,5,1,1,6],"from":0,"to":6},{"path":[4,1,0,6,1,0],"from":0,"to":10},{"path":[4,1,0,6,1,1,0],"from":2,"to":9},{"path":[4,1,0,6,1,1,1],"from":0,"to":5},{"path":[4,1,0,6,1,1,2],"from":0,"to":2},{"path":[4,1,0,6,1,1,3],"from":1,"to":6},{"path":[4,1,0,6,1,1,4],"from":0,"to":3},{"path":[4,1,0,6,1,1,5],"from":0,"to":6},{"path":[4,1,0,6,1,1,6],"from":0,"to":4},{"path":[4,1,0,6,1,1,7],"from":1,"to":3},{"path":[4,1,0,6,1,1,8],"from":0,"to":9},{"path":[4,1,0,6,1,1,9],"from":0,"to":7},{"path":[4,1,0,6,1,2],"from":0,"to":40}],"paint":"#5AA6EE","font":"","bg":null},{"kind":"text","id":"emxmnhczyi","pieces":[{"path":[4,1,0,3,1,1,3],"from":0,"to":5},{"path":[4,1,0,3,1,1,4],"from":0,"to":8},{"path":[4,1,0,3,1,1,5],"from":0,"to":2},{"path":[4,1,0,3,1,1,6],"from":0,"to":9},{"path":[4,1,0,3,1,1,7],"from":0,"to":6},{"path":[4,1,0,3,1,2,0],"from":0,"to":27},{"path":[4,1,0,3,1,2,0],"from":28,"to":56},{"path":[4,1,0,3,1,2,0],"from":57,"to":90},{"path":[4,1,0,3,1,2,0],"from":91,"to":107},{"path":[4,1,0,4,1,2],"from":0,"to":41},{"path":[4,1,0,4,1,2],"from":42,"to":50},{"path":[4,1,0,4,1,3,0],"from":0,"to":85},{"path":[4,1,0,4,1,3,0],"from":86,"to":176},{"path":[4,1,0,4,1,3,0],"from":177,"to":263},{"path":[4,1,0,4,1,3,0],"from":264,"to":433},{"path":[4,1,0,4,1,3,1,0],"from":0,"to":40},{"path":[4,1,0,5,1,1,5],"from":1,"to":7},{"path":[4,1,0,5,1,1,6],"from":0,"to":6},{"path":[4,1,0,5,1,2],"from":0,"to":41},{"path":[4,1,0,5,1,3,0],"from":0,"to":82},{"path":[4,1,0,5,1,3,0],"from":83,"to":164},{"path":[4,1,0,5,1,3,0],"from":165,"to":250},{"path":[4,1,0,5,1,3,0],"from":251,"to":336},{"path":[4,1,0,5,1,3,0],"from":337,"to":350},{"path":[4,1,0,6,1,2],"from":0,"to":40},{"path":[4,1,0,6,1,2],"from":41,"to":59},{"path":[4,1,0,6,1,3,0],"from":0,"to":87},{"path":[4,1,0,6,1,3,0],"from":88,"to":175},{"path":[4,1,0,6,1,3,0],"from":176,"to":259},{"path":[4,1,0,6,1,3,0],"from":260,"to":307},{"path":[4,1,0,6,1,3,1],"from":0,"to":89},{"path":[4,1,0,6,1,3,1],"from":90,"to":179},{"path":[4,1,0,7,0,0],"from":0,"to":34},{"path":[4,1,0,7,0,0],"from":70,"to":105},{"path":[4,1,0,7,0,0],"from":138,"to":174},{"path":[4,1,0,7,0,0],"from":208,"to":242},{"path":[4,1,0,7,0,0],"from":278,"to":312},{"path":[4,1,0,7,0,0,0],"from":42,"to":54},{"path":[4,1,0,7,0,0,0],"from":54,"to":55}],"paint":"#0A0A0A","font":"Faster One","bg":null},{"id":"emxnhb3y81","kind":"part","key":"4.1.0.7.0","label":"“So was it bad luck? Do drug…” (One story, from the start)","paths":[[4,1,0,7,0]],"paint":"#FFFFFF","font":"","bg":{"c1":"#FFFFFF","c2":"#FFFFFF","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"id":"emxnhc4zw2","kind":"part","key":"4.1.0.2.1.3.0","label":"Words “NARCANNET” (NarcanNet. One spray at a time.)","paths":[[4,1,0,2,1,3,0]],"paint":"","font":"","bg":{"c1":"#7E2A2A","c2":"#281010","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"id":"emxnhh097a","kind":"text","pieces":[{"path":[4,7,3,4],"from":0,"to":44},{"path":[4,7,3,4],"from":44,"to":48},{"path":[4,7,3,4],"from":49,"to":61},{"path":[4,7,3,4],"from":61,"to":86},{"path":[4,7,3,4],"from":86,"to":95},{"path":[4,7,3,4],"from":95,"to":99},{"path":[4,7,3,4],"from":100,"to":112},{"path":[4,7,3,4],"from":112,"to":134}],"paint":"#2F8FE8","font":"","bg":null},{"id":"emxnhhdxyb","kind":"text","pieces":[{"path":[4,7,3,2],"from":0,"to":42},{"path":[4,7,3,2],"from":43,"to":87},{"path":[4,7,3,2],"from":88,"to":134}],"paint":"#2F8FE8","font":"","bg":null},{"id":"emxnhhlnjc","kind":"text","pieces":[{"path":[5,0,0],"from":0,"to":49},{"path":[5,0,1,0,0],"from":0,"to":47},{"path":[5,0,1,1,0],"from":0,"to":40},{"path":[5,0,2,0],"from":0,"to":16},{"path":[5,0,3],"from":0,"to":21},{"path":[12,1],"from":0,"to":12}],"paint":"#9A9A9A","font":"","bg":null}]`);d(document,H8);for(let e of document.querySelectorAll(`.dashes p:not(.attribution)`))e.innerHTML=e.innerHTML.replace(/(^|\s)([^\s<]+)/g,`$1<span class="dw">$2</span>`);C8(document.querySelector(`#network`)),ot(document.querySelector(`#console`),{quiet:T8()}),ct(document,{quiet:T8()}),tx(document),j8(),N8(document,{quiet:T8().matches});var rx=Promise.resolve();nx.length&&(rx=Ke(async()=>{let{restoreEdits:e}=await import(`./style-editor-B1ulNH0k.js`);return{restoreEdits:e}},[],import.meta.url).then(({restoreEdits:e})=>{e(nx),k8()})),Promise.allSettled([rx,document.fonts?.ready]).then(()=>new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)))).then(()=>document.documentElement.classList.remove(`dressing`)),L8(document.querySelector(`.music`),document.querySelector(`.song`),fetch,{autoplay:!1});var ix=document.querySelector(`.read-more`),ax=document.querySelector(`#count-truth`);ix&&ax&&ix.addEventListener(`click`,e=>{e.preventDefault();let t=ax.hidden;ax.hidden=!t,ix.setAttribute(`aria-expanded`,String(t)),window.dispatchEvent(new Event(`resize`)),t&&(ax.focus({preventScroll:!0}),ax.scrollIntoView({behavior:T8().matches?`auto`:`smooth`,block:`start`}))});var ox=null;function sx(e){ox?.();let t=w8(E8());ox=t===`still`?null:i2(t,e)}T8().addEventListener(`change`,()=>sx()),sx({returning:[`reload`,`back_forward`].includes(performance.getEntriesByType(`navigation`)[0]?.type)});var cx=document.querySelector(`.help-link`);new IntersectionObserver(([e])=>cx.classList.toggle(`arrived`,e.isIntersecting),{rootMargin:`0px 0px -50% 0px`}).observe(document.querySelector(`#help`));var lx=document.querySelector(`.r2r-link`),ux=document.querySelector(`#console .console`);if(lx&&ux){let e=()=>lx.style.setProperty(`--r2r-right`,`${cx.offsetWidth+48}px`);e(),new ResizeObserver(e).observe(cx),document.fonts?.ready.then(e),window.addEventListener(`resize`,e);let t=!1,n=0,i=document.querySelector(`.song`),a=.25,o=()=>{if(document.querySelector(`.r2r-frame`))return;V8(i,a);let e=document.createElement(`div`);e.className=`r2r-frame`,e.innerHTML=`<iframe src="ready2respond.html" title="Ready2Respond" allow="autoplay; fullscreen"></iframe><button type="button" class="r2r-close" aria-label="Close Ready2Respond">&times;</button>`;let t=r(e,ux,{quiet:T8().matches}),n=()=>{t(),e.remove(),document.documentElement.classList.remove(`r2r-open`),V8(i,1),lx.focus({preventScroll:!0})};e.querySelector(`.r2r-close`).addEventListener(`click`,n),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&n()}),document.body.append(e),document.documentElement.classList.add(`r2r-open`),e.querySelector(`iframe`).focus()};new MutationObserver(()=>{let e=ux.dataset.ready;lx.classList.toggle(`alerted`,e===`alerted`||e===`scanning`),clearTimeout(n),t&&e===`verified`&&(n=setTimeout(o,3500)),(e===`scanning`||e===`verified`)&&V8(i,a),e===`idle`&&(t=!1,V8(i,1))}).observe(ux,{attributes:!0,attributeFilter:[`data-ready`]}),ux.addEventListener(`sentry-found`,()=>{t=!0});let s=()=>{t=!0,ux.querySelector(`.panel.ready`).scrollIntoView({behavior:T8().matches?`auto`:`smooth`,block:`center`}),ux.dataset.ready===`idle`&&ux.querySelector(`.ready-alert`).click(),ux.dataset.ready===`verified`&&o()};lx.addEventListener(`click`,e=>{e.preventDefault(),s()});let c=document.querySelector(`footer`)??document.querySelector(`main`)?.lastElementChild;if(c){let e=new IntersectionObserver(([t])=>{t.isIntersecting&&(e.disconnect(),s())});e.observe(c)}}export{ie as $,bs as A,xs as B,Si as C,Ns as D,Ps as E,Yt as F,Z as G,Ss as H,yr as I,_e as J,yi as K,Sr as L,vr as M,Ms as N,gc as O,Rc as P,te as Q,oa as R,ss as S,vo as T,Os as U,Cc as V,Zr as W,I as X,re as Y,L as Z,fn as _,ao as a,Ho as b,oi as c,Tr as d,R as et,ys as f,Xi as g,aa as h,Wa as i,z as it,Qr as j,hc as k,ms as l,qa as m,xa as n,H as nt,ls as o,Mi as p,xe as q,ps as r,U as rt,ra as s,$d as t,F as tt,vc as u,rc as v,Ao as w,Yo as x,Po as y,js as z};