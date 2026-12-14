var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=`That didn't go through. Nothing was saved. Please try again.`,r=`We didn't hear back, so this may not have gone through. Please try again.`,i=15e3,a=e=>{try{return new URL(e).protocol===`https:`?e:null}catch{return null}};function o(e,t,{label:o,thanks:s},c){let l=e.querySelector(`[type=submit]`),u=e.querySelector(`[role=status]`),d=a(t);if(!d)return;e.querySelector(`fieldset`).disabled=!1,e.querySelector(`.soon`)?.remove(),l.disabled=!1,l.textContent=o;let f=!1;e.addEventListener(`submit`,async t=>{if(t.preventDefault(),f||!e.reportValidity())return;f=!0,u.textContent=`Sending…`;let a=new AbortController,o,l=new Promise((e,t)=>{o=setTimeout(()=>{t(a),a.abort()},i)}),p=JSON.stringify(Object.fromEntries(new FormData(e)));try{let t=await Promise.race([l,c(d,{method:`POST`,headers:{"Content-Type":`application/json`},body:p,signal:a.signal})]);if(!t.ok)throw Error(`Form destination answered ${t.status}`);e.reset(),u.textContent=s}catch(e){u.textContent=e===a?r:n}finally{clearTimeout(o),f=!1}})}function s(e,{donateUrl:t,amounts:n}){let r=e.querySelector(`#donate`),i=e.querySelector(`#amounts`),o=a(t),s=n[Math.floor(n.length/2)];if(i.replaceChildren(...[...n,`other`].map(e=>{let t=document.createElement(`label`),n=document.createElement(`input`),r=document.createElement(`span`);return Object.assign(n,{type:`radio`,name:`amount`,value:String(e),defaultChecked:e===s}),r.textContent=e===`other`?`Other`:`$${e}`,t.append(n,r),t})),!o)return;let c=()=>{let t=e.querySelector(`[name=amount]:checked`).value,n=e.querySelector(`[name=frequency]:checked`).value===`monthly`?`a month`:`once`;r.textContent=t===`other`?`Choose an amount to give ${n===`once`?`once`:`monthly`}`:`Give $${t} ${n}`};r.disabled=!1,e.querySelector(`#giving`).addEventListener(`change`,c),r.addEventListener(`click`,()=>window.open(o,`_blank`,`noopener`)),c()}function c(e,t){let n=e.querySelector(`#share`),r=e.querySelector(`#share-status`);n.hidden=!1,n.addEventListener(`click`,async()=>{let e=a(t)??location.href.split(`#`)[0];try{navigator.share?await navigator.share({title:`NarcanNet`,text:`It starts with one prescription.`,url:e}):(await navigator.clipboard.writeText(e),r.textContent=`Link copied.`)}catch(t){t.name!==`AbortError`&&(r.textContent=`Copy this link to share: ${e}`)}})}function l(e,t,n=(...e)=>fetch(...e)){s(e,t),o(e.querySelector(`#nurse-form`),t.nurseFormUrl,{label:`Join the N.U.R.S.E. list`,thanks:`You're on the list. We'll write when training and signups open.`},n),o(e.querySelector(`#bracelet-form`),t.braceletFormUrl,{label:`Join the bracelet waitlist`,thanks:`You're on the waitlist. We'll write when bracelets are ready.`},n),c(e,t.siteUrl)}var u=[[-.5,0],[-.29,0],[-.19,.64],[-.06,-.64],[.06,1],[.16,-.36],[.23,0],[.5,0]],d=300,f=110,p=90,m=e=>{let t=Math.sin(e*127.1+3.7)*43758.5453;return(t-Math.floor(t))*2-1};function h({width:e,height:t,seconds:n,strength:r,irregular:i}){let a=t/2,o=n*p,s=[[0,a]];for(let t=Math.floor((-o-d)/d);t*d+o<e+d;t++){let n=t*d+o+i*m(t)*190*.45,c=r*(1-i*.5*Math.abs(m(t+50)));for(let[t,r]of u){let i=n+t*f;i>0&&i<e&&s.push([i,a-r*c*a*.95])}}return s.push([e,a]),s}var g=e=>{let t=Math.sin(e*91.7+1.3)*43758.5453;return t-Math.floor(t)},_={width:1.5,depth:1.7,height:3.3,gap:.05},v=2.7;function y({across:e=7,down:t=8}={}){let n=3*_.width+2*_.gap,r=2*_.depth+_.gap,i=n+v,a=r+v,o=[],s=[],c=[];for(let c=0;c<t;c++)for(let l=0;l<e;l++){let u=(l-(e-1)/2)*i,d=(c-(t-1)/2)*a;s.push({x:u,z:d,w:n,d:r});let f=c*e+l,p=g(f+3)>.5?Math.floor(g(f*5+1)*3*2):-1;for(let e=0;e<6;e++){let t=e%3,n=Math.floor(e/3);o.push({x:u+(t-1)*(_.width+_.gap),z:d+(n-.5)*(_.depth+_.gap),col:l*3+t,row:c*2+n,variant:Math.floor(g(f*7+e*3)*4),beacon:e===p})}}for(let n=0;n<=e;n++)c.push({along:`z`,at:(n-e/2)*i,length:t*a});for(let n=0;n<=t;n++)c.push({along:`x`,at:(n-t/2)*a,length:e*i});return{homes:o,blocks:s,streets:c}}function b({x:e,z:t},n){let r=.1+.42*Math.min(1,Math.hypot(e,t)/18)+.14*g(e*3.1+t*7.7),i=Math.min(1,Math.max(0,(n-r)/.34));return i*i*(3-2*i)}var x=(e,t,n)=>Math.min(1,Math.max(0,(n-e)/(.8*Math.min(t,n))));function S({code:e,metaKey:t,altKey:n,ctrlKey:r,shiftKey:i}){return r||i||t===n?null:e===`KeyO`?`raise`:e===`KeyJ`?`sink`:null}var C=.1;function w({x0:e,x1:t,z0:n,z1:r},i,a,o=!1){let s=t-e-2*i,c=r-n-2*i,l=Math.PI*i/2,u=2*(s+c)+4*l,d=[[e+i,n,s],[t,n+i,c],[t-i,r,s],[e,r-i,c]],f=(a%1+1)%1,p=(o?1-f:f)*u;for(let e=0;e<4;e++){let t=e*Math.PI/2,[n,r,a]=d[e],s=o?Math.PI:0;if(p<=a)return{x:n+Math.cos(t)*p,z:r+Math.sin(t)*p,angle:t+s};if(p-=a,p<=l||e===3){let e=Math.min(p,l)/i,o=n+Math.cos(t)*a-Math.sin(t)*i,c=r+Math.sin(t)*a+Math.cos(t)*i;return{x:o+Math.sin(t+e)*i,z:c-Math.cos(t+e)*i,angle:t+e+s}}p-=l}}var T=.55,E=[{kind:`police`,x:[2,4],z:[3,5],from:0,back:!1},{kind:`police`,x:[3,5],z:[4,6],from:.2,back:!0},{kind:`police`,x:[3,5],z:[2,4],from:.4,back:!1},{kind:`hooptie`,paint:`#6B1FB0`,rim:`#E9EDF2`,x:[3,5],z:[3,5],from:.6,back:!1},{kind:`hooptie`,paint:`#0B8F3A`,rim:`#FFC94A`,x:[2,4],z:[4,6],from:.8,back:!0},{kind:`hooptie`,paint:`#E0A400`,rim:`#E9EDF2`,x:[2,4],z:[2,4],from:.68,back:!0},{kind:`hooptie`,paint:`#0E6FD6`,rim:`#FFC94A`,x:[4,6],z:[3,5],from:.6,back:!0},{kind:`hooptie`,paint:`#C4122F`,rim:`#E9EDF2`,x:[1,3],z:[4,6],from:.68,back:!1}];function D({streets:e},t,n){let r=e.filter(e=>e.along===`z`).map(e=>e.at),i=e.filter(e=>e.along===`x`).map(e=>e.at),a=t.back?-.55:T;return w({x0:r[t.x[0]]+a,x1:r[t.x[1]]-a,z0:i[t.z[0]]+a,z1:i[t.z[1]]-a},t.back?1.2:.5,t.from+n/56,t.back)}function O({blocks:e}){let t=[];return e.forEach((e,n)=>{if(Math.hypot(e.x,e.z)>15)return;let r=g(n*3+2)>.68,i=r?2:3;for(let a=0;a<i;a++)t.push({block:e,standing:r,from:(a+.15+.5*g(n*11+a))/i,back:g(n+5)>.5,stoop:r?.75+.35*g(n+a*7):.12+.3*g(n*5+a),shade:g(n*13+a*29)})}),t}function k({block:e,from:t,back:n,standing:r},i){let a=.14;return w({x0:e.x-e.w/2-a,x1:e.x+e.w/2+a,z0:e.z-e.d/2-a,z1:e.z+e.d/2+a},.1,t+(r?0:i/75),n)}function A(e){let t=(e%1+1)%1;return Math.exp(-(((t-.18)/.11)**2))+.32*Math.exp(-(((t-.5)/.09)**2))}function j({width:e,height:t,seconds:n,bpm:r=72,pulseWidth:i=140}){let a=n*r/60,o=[];for(let n=0;n<=e;n+=3){let e=A(n/i+a);o.push([n,t*.85-e*t*.65])}return o}function M(e,t){return Number.isFinite(t)?e===`bpm`?t<50?`Low`:t>120?`High`:`Normal`:t<90?`Low`:`Normal`:`No reading`}var N={idle:{alert:`alerted`},alerted:{press:`scanning`,fallback:`verified`},scanning:{release:`alerted`,held:`verified`},verified:{}};function P(e,t){return t===`reset`?`idle`:N[e]?.[t]??e}var F={points:[[34,168],[134,168],[134,92],[262,92]],steps:[{text:`Head east on Tasker St`,miles:.3},{text:`Turn left onto S 9th St`,miles:.25},{text:`Turn right onto Wharton St`,miles:.35}],arrive:`Arrive: Wharton St & S 7th St`,seconds:240},I=e=>e.slice(1).map(([t,n],r)=>Math.hypot(t-e[r][0],n-e[r][1]));function ee(e,t){let n=I(e),r=n.reduce((e,t)=>e+t,0),i=Math.min(1,Math.max(0,t))*r;for(let t=0;t<n.length;t++){if(i<=n[t]||t===n.length-1){let r=n[t]?Math.min(1,i/n[t]):0,[a,o]=e[t],[s,c]=e[t+1];return{at:[a+(s-a)*r,o+(c-o)*r],step:t,angle:Math.atan2(c-o,s-a)*180/Math.PI}}i-=n[t]}return{at:e[0],step:0,angle:0}}function te(e,t){return e<=0?`Arrived`:`${e<60?`Under 1 min`:`${Math.ceil(e/60)} min`} · ${t.toFixed(1)} mi`}function ne(e,t,n){return e.slice(t).reduce((e,t,r)=>e+(r===0?t.miles*(1-n):t.miles),0)}var re=[[/narcan|naloxone|spray|dose/i,`Call 911 first. Lay them on their back, tilt the head, and spray one dose into one nostril. No response in 2 to 3 minutes? Give a second dose in the other nostril with a new device.`],[/breath|breathing|rescue/i,`If they are not breathing, call 911 and give Narcan. Then give rescue breaths if you are trained. Stay with them.`],[/side|recovery|position/i,`Once they are breathing, roll them onto their side, top knee bent, so they cannot choke. Stay until help arrives.`],[/where|route|direction|eta|far/i,`Your route is in the panel beside this one. Follow the next turn at the top.`]],L=e=>re.find(([t])=>t.test(e))?.[1]??`This is a demo: when ANON is live it will answer here. In an emergency, call 911.`,ie=[[`none`,`None`],[`mesh`,`Perforated mesh`],[`brushed`,`Brushed metal`],[`carbon`,`Carbon fibre`],[`weave`,`Fabric weave`],[`denim`,`Denim twill`],[`diamond`,`Diamond plate`],[`stripes`,`Pinstripe`],[`grain`,`Grain`]],R={c1:`#1A1A7A`,c2:`#1E1E28`,split:`solid`,angle:90,position:50,size:30,soft:10,material:`none`,strength:50,scale:12,dot:30},z=(e,t,n)=>Math.min(n,Math.max(t,Number.isFinite(+e)?+e:t)),B=(e,t)=>`rgb(${e} / ${Math.round(z(t,0,1)*1e3)/1e3})`;function ae({c1:e,c2:t,split:n,angle:r,position:i,size:a,soft:o}){let s=z(i,0,100),c=z(a,0,100),l=z(o,0,100)/2;if(n===`two-tone`)return`linear-gradient(${r}deg, ${e} ${z(s-l,0,100)}%, ${t} ${z(s+l,0,100)}%)`;if(n===`center`){let n=z(s-c/2,0,100),i=z(s+c/2,0,100);return`linear-gradient(${r}deg, ${e} ${z(n-l,0,100)}%, ${t} ${n}%, ${t} ${i}%, ${e} ${z(i+l,0,100)}%)`}return n===`spot`?`radial-gradient(circle at ${s}% 50%, ${t} ${c}%, ${e} ${z(c+l*2,0,100)}%)`:`linear-gradient(${e}, ${e})`}function V({material:e,strength:t,scale:n,dot:r=30}){let i=z(t,0,100)/100,a=Math.round(z(n,2,200)),o=e=>`${Math.max(1,Math.round(e))}px`;switch(e){case`mesh`:return[[`radial-gradient(circle, ${B(`0 0 0`,i)} ${z(r,1,90)}%, transparent ${z(r,1,90)+4}%)`,`${o(a)} ${o(a)}`]];case`brushed`:return[[`repeating-linear-gradient(90deg, ${B(`255 255 255`,i*.35)} 0 1px, ${B(`0 0 0`,i*.25)} 1px 2px, transparent 2px 3px)`,`auto`]];case`carbon`:return[[`linear-gradient(45deg, ${B(`0 0 0`,i)} 25%, transparent 25% 75%, ${B(`0 0 0`,i)} 75%)`,`${o(a)} ${o(a)}`],[`linear-gradient(45deg, ${B(`255 255 255`,i*.18)} 25%, transparent 25% 75%, ${B(`255 255 255`,i*.18)} 75%)`,`${o(a)} ${o(a)}`]];case`weave`:return[[`repeating-linear-gradient(0deg, ${B(`255 255 255`,i*.22)} 0 ${o(a/4)}, transparent ${o(a/4)} ${o(a/2)})`,`auto`],[`repeating-linear-gradient(90deg, ${B(`0 0 0`,i*.3)} 0 ${o(a/4)}, transparent ${o(a/4)} ${o(a/2)})`,`auto`]];case`denim`:return[[`repeating-linear-gradient(45deg, ${B(`255 255 255`,i*.25)} 0 1px, transparent 1px ${o(a/3)})`,`auto`],[`repeating-linear-gradient(-45deg, ${B(`0 0 0`,i*.3)} 0 1px, transparent 1px ${o(a/2)})`,`auto`]];case`diamond`:return[[`linear-gradient(135deg, ${B(`255 255 255`,i*.4)} 25%, transparent 25%)`,`${o(a)} ${o(a/2)}`],[`linear-gradient(225deg, ${B(`0 0 0`,i*.4)} 25%, transparent 25%)`,`${o(a)} ${o(a/2)}`]];case`stripes`:return[[`repeating-linear-gradient(90deg, ${B(`255 255 255`,i*.35)} 0 1px, transparent 1px ${o(a)})`,`auto`]];case`grain`:return[[`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${(1.2/Math.max(1,a/8)).toFixed(3)}' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${i.toFixed(2)} 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>`.replace(/</g,`%3C`).replace(/>/g,`%3E`).replace(/"/g,`'`)}")`,`160px 160px`]];default:return[]}}function oe(e){let t={...R,...e},n=[...V(t),[ae(t),`auto`]];return{image:n.map(e=>e[0]).join(`, `),size:n.map(e=>e[1]).join(`, `)}}var se=[[`brick`,`Brick`],[`painted`,`Painted brick`],[`long`,`Long thin brick`],[`stone`,`Stone block`],[`siding`,`Siding`],[`stucco`,`Stucco`]],H=[[`matte`,`Matte membrane`],[`tar`,`Tar paper rolls`],[`gravel`,`Gravel`],[`pavers`,`Pavers`],[`metal`,`Metal seams`]],U=[[`answer`,`ANON says`],[`bpm`,`Heart rate`],[`spo2`,`Oxygen`],[`ask`,`Talk to ANON`],[`ready`,`READY2RESPOND`],[`route`,`Route`],[`block`,`City`]],ce={walls:{color:`#833228`,texture:`brick`},roofs:{color:`#141315`,texture:`matte`},lamps:{color:`#FF984B`,level:1},streets:{color:`#FF9042`,level:1}},le={material:`mesh`,color:`#1E1E1E`,strength:32,scale:12,dot:30},ue={w:150,h:120},W=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):r,de=(e,t)=>/^#[0-9a-f]{6}$/i.test(e)?e.toUpperCase():t,fe=(e,t,n)=>e.some(([e])=>e===t)?t:n,pe=e=>Math.round(e*1e3)/1e3;function G(e){let t=e?.city??{},n={},r={};for(let t of[`all`,...U.map(([e])=>e)]){let r=e?.boxes?.[t];r&&t!==`block`&&(n[t]={material:fe(ie,r.material,le.material),color:de(r.color,le.color),strength:W(r.strength,0,100,le.strength),scale:W(r.scale,4,80,le.scale),dot:W(r.dot,4,66,le.dot)})}for(let[t]of U){let n=e?.layout?.[t];if(n&&[`x`,`y`,`w`,`h`].every(e=>Number.isFinite(n[e]))){let e=W(n.w,.05,1,1);r[t]={x:pe(W(n.x,0,1-e,0)),y:Math.round(W(n.y,0,6e3,0)),w:pe(e),h:Math.round(W(n.h,ue.h,3e3,ue.h))}}}return{city:{walls:{color:de(t.walls?.color,ce.walls.color),texture:fe(se,t.walls?.texture,ce.walls.texture)},roofs:{color:de(t.roofs?.color,ce.roofs.color),texture:fe(H,t.roofs?.texture,ce.roofs.texture)},lamps:{color:de(t.lamps?.color,ce.lamps.color),level:W(t.lamps?.level,0,3,1)},streets:{color:de(t.streets?.color,ce.streets.color),level:W(t.streets?.level,0,3,1)}},boxes:n,layout:U.every(([e])=>r[e])?r:{}}}function me({boxes:e={},layout:t={}}){let n=[];for(let t of[`all`,...U.map(([e])=>e)]){let r=e[t];if(!r)continue;let i=V(r);n.push(`#console .console .panel${t===`all`?`:not(.block)`:`.${t}.${t}`} { background-color: ${r.color}; background-image: ${i.map(e=>e[0]).join(`, `)||`none`}; background-size: ${i.map(e=>e[1]).join(`, `)||`auto`}; }`)}let r=Object.entries(t);if(r.length){let e=Math.max(...r.map(([,e])=>e.y+e.h)),t=e=>`${pe(e*100)}%`;n.push(`@media (min-width: 1181px) {
#console .console { display: block; position: relative; height: ${e}px; }
#console .console .panel { position: absolute; z-index: 1; box-sizing: border-box; min-height: 0; aspect-ratio: auto; overflow: auto; }
#console .console .panel.block { z-index: 0; overflow: hidden; }
#console .console .panel-head { flex-wrap: wrap; }
#console .console .vital-trace { flex: 1 1 64px; min-height: 24px; height: 0; }
${r.map(([e,n])=>`#console .console .panel.${e} { left: ${t(n.x)}; top: ${n.y}px; width: ${t(n.w)}; height: ${n.h}px; }`).join(`
`)}
}`)}return n.join(`
`)}var he={city:{walls:{color:`#170707`,texture:`stone`},roofs:{color:`#FF8652`,texture:`metal`},lamps:{color:`#FF5900`,level:.3},streets:{color:`#FF4000`,level:1.85}},boxes:{all:{material:`grain`,color:`#FFFFFF`,strength:100,scale:14,dot:66}},layout:{answer:{x:0,y:588,w:.168,h:737},bpm:{x:0,y:294,w:.168,h:294},spo2:{x:0,y:0,w:.168,h:294},ask:{x:.168,y:796,w:.255,h:529},ready:{x:.423,y:796,w:.251,h:529},route:{x:.674,y:796,w:.326,h:529},block:{x:.168,y:0,w:.832,h:796}}},ge=t({startStreet:()=>xe}),K=[[39.92985,-75.16318],[39.92932,-75.15999],[39.93315,-75.15922],[39.9338,-75.15595]],_e=`AIzaSyBDsZZOwcQL7s2EN6C0dXnofp6IPyoxgs4`,q=()=>!!_e,J=null;function ve(){return window.google?.maps?.StreetViewService?Promise.resolve(window.google.maps):(J??=new Promise((e,t)=>{window.__narcanMaps=()=>e(window.google.maps);let n=document.createElement(`script`);n.src=`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(_e)}&v=weekly&libraries=geometry&loading=async&callback=__narcanMaps`,n.async=!0,n.onerror=()=>t(Error(`Google Maps did not load`)),document.head.append(n)}),J)}function ye([e,t],[n,r]){let i=Math.PI/180,a=Math.sin((r-t)*i)*Math.cos(n*i),o=Math.cos(e*i)*Math.sin(n*i)-Math.sin(e*i)*Math.cos(n*i)*Math.cos((r-t)*i);return(Math.atan2(a,o)/i+360)%360}var be=(e,t)=>Math.abs(((e-t)%360+540)%360-180);async function xe(e,{stepMs:t=1100,onArrive:n}={}){let r=await ve(),i=([e,t])=>new r.LatLng(e,t);e.innerHTML=`<div class="street-view"></div><div class="street-mini"></div>`;let{data:a}=await new r.StreetViewService().getPanorama({location:i(K[0]),radius:80,source:r.StreetViewSource.OUTDOOR}),o=new r.StreetViewPanorama(e.querySelector(`.street-view`),{pano:a.location.pano,pov:{heading:ye(K[0],K[1]),pitch:-4},zoom:.6,addressControl:!1,linksControl:!1,panControl:!1,zoomControl:!1,fullscreenControl:!1,motionTracking:!1,motionTrackingControl:!1,showRoadLabels:!0,clickToGo:!1,disableDefaultUI:!0}),s=new r.Map(e.querySelector(`.street-mini`),{center:i(K[1]),zoom:16,disableDefaultUI:!0,gestureHandling:`none`,keyboardShortcuts:!1});new r.Polyline({map:s,path:K.map(i),strokeColor:`#2A8DED`,strokeWeight:5}),new r.Marker({map:s,position:i(K.at(-1)),icon:{path:r.SymbolPath.CIRCLE,scale:7,fillColor:`#FF4F00`,fillOpacity:1,strokeColor:`#fff`,strokeWeight:2}});let c=new r.Marker({map:s,position:a.location.latLng,icon:{path:r.SymbolPath.FORWARD_CLOSED_ARROW,scale:5,fillColor:`#2A8DED`,fillOpacity:1,strokeColor:`#fff`,strokeWeight:2,rotation:0}}),l=1,u=0,d=!1,f=(e,t)=>r.geometry.spherical.computeDistanceBetween(e,t),p=()=>{if(d)return;let e=o.getPosition();if(e&&f(e,i(K[l]))<22&&l++,l>=K.length){n?.();return}let r=ye([e.lat(),e.lng()],K[l]),a=(o.getLinks()??[]).reduce((e,t)=>!e||be(t.heading,r)<be(e.heading,r)?t:e,null);a&&be(a.heading,r)<75?(o.setPano(a.pano),o.setPov({heading:a.heading,pitch:-4}),c.setIcon({...c.getIcon(),rotation:a.heading})):o.setPov({heading:r,pitch:-4}),u=setTimeout(p,t)};return o.addListener(`position_changed`,()=>{let e=o.getPosition();e&&(c.setPosition(e),s.panTo(e))}),u=setTimeout(p,t),{stop(){d=!0,clearTimeout(u),e.innerHTML=``}}}var Se=`modulepreload`,Ce=function(e,t){return new URL(e,t).href},we={},Te={},Ee=function(e){return e.pathname.endsWith(`.css`)},De=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Oe=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ce(t,n);let r=s(t),i=Ee(r);return De(we,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Te[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Se,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Te[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Te[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ke=1e3,Ae=24e3,je=`How do I give the Narcan?`,Me={idle:{bpm:72,spo2:97},alert:{bpm:42,spo2:84},better:{bpm:66,spo2:94}},Ne=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim();function Pe(e){let t=e.getBoundingClientRect(),n=Math.min(2,window.devicePixelRatio||1),r=Math.max(1,Math.round(t.width)),i=Math.max(1,Math.round(t.height));(e.width!==Math.round(r*n)||e.height!==Math.round(i*n))&&(e.width=Math.round(r*n),e.height=Math.round(i*n));let a=e.getContext(`2d`);return a?.setTransform(n,0,0,n,0,0),a&&{ctx:a,w:r,h:i}}function Fe(e,t){e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.stroke()}var{homes:Ie}=y(),Le=(e,t)=>Ie.reduce((n,r)=>Math.hypot(r.x-e,r.z-t)<Math.hypot(n.x-e,n.z-t)?r:n),Re=Le(-5.5,3.5),ze=Le(5.5,-2.5),Be=4;function Ve(e,t,n,r){let i=Pe(e);if(!i)return;let{ctx:a,w:o,h:s}=i;a.clearRect(0,0,o,s),a.lineWidth=2.5,a.lineJoin=`round`,a.lineCap=`round`,a.strokeStyle=getComputedStyle(e).getPropertyValue(`--mint`).trim()||`#89CFF0`,t===`bpm`?(a.shadowColor=a.strokeStyle,a.shadowBlur=8,Fe(a,h({width:o*2.4,height:s,seconds:r/72*n,strength:.85,irregular:r<50?.4:0}).map(([e,t])=>[e/2.4,t]))):(a.shadowColor=a.strokeStyle,a.shadowBlur=8,Fe(a,j({width:o,height:s,seconds:n,bpm:72,pulseWidth:Math.max(80,o/2.2)}).map(([e,t])=>[e,t*(r<90?.6:1)+(r<90?s*.3:0)])))}function He(e,{quiet:t}){let n=e?.querySelector(`.console`);if(!n)return{stop(){}};let r=e=>n.querySelector(e),i=r(`.thumb`),a=r(`.ready-status`),o=r(`.ready-alert`),s=r(`.ready-fallback`),c=r(`.ready-reset`),l=r(`.thumb-label`),u=r(`.route-next`),d=r(`.route-eta-value`),f=r(`.route-steps`),p=r(`.route-car`),m=r(`.answer-log`),h=r(`.ask`),g=r(`#ask-text`),_=r(`.mic`),v=r(`.ask-wave`),y=r(`.philly`),b=[`bpm`,`spo2`].map(e=>({kind:e,el:r(`.${e}`),shown:Me.idle[e],target:Me.idle[e]})),w=null,T=`idle`,E=0,D=null,O=!1,k=0,A=0,j=!1,N=new Set,re=(e,t)=>{let n=setTimeout(()=>{N.delete(n),e()},t);return N.add(n),n};f.innerHTML=``;for(let e of[...F.steps.map(e=>e.text),F.arrive]){let t=document.createElement(`li`);t.textContent=e,f.append(t)}function ie(e,{headline:n=``,you:r=!1}={}){let i=document.createElement(`p`);if(r){i.className=`you`,i.textContent=e,m.append(i),m.scrollTop=m.scrollHeight;return}if(n){let e=document.createElement(`p`);e.className=`said`,e.textContent=n,m.append(e)}if(m.append(i),t.matches){i.textContent=e,m.scrollTop=m.scrollHeight;return}let a=0,o=()=>{a=Math.min(e.length,a+2),i.textContent=e.slice(0,a),m.scrollTop=m.scrollHeight,a<e.length&&re(o,22)};o()}function R(e){let f=T;if(T=P(T,e),T!==f||e===`release`){if(n.dataset.ready=T,i.disabled=T!==`alerted`&&T!==`scanning`,o.hidden=T!==`idle`,s.hidden=T!==`alerted`&&T!==`scanning`,c.hidden=T===`idle`,T===`idle`)a.textContent=`On call. Not alerted.`,l.textContent=`Hold`,b.forEach(e=>{e.target=Me.idle[e.kind]}),D=null,O=!1,V(0),w?.stop(),w=null,r(`.route-street`)?.remove(),u.textContent=`Waiting for an alert.`,d.textContent=`--`,m.innerHTML=``;else if(T===`alerted`)l.textContent=`Hold`,f===`idle`?(a.textContent=`Overdose reported 0.9 mi away.`,b.forEach(e=>{e.target=Me.alert[e.kind]}),u.textContent=`Confirm you have Narcan to get the route.`,ie(`The bracelet reads a heart rate of 42 and oxygen at 84. The wearer did not answer. 911 has been called. You are one of the two closest volunteers.`,{headline:`Overdose alert`}),i.focus({preventScroll:!0})):a.textContent=`Hold a little longer: one full second.`;else if(T===`scanning`)a.textContent=`Reading your thumbprint…`,l.textContent=`Reading`;else if(T===`verified`){if(a.textContent=`Narcan confirmed. You are responding.`,l.textContent=`Ready`,ie(`Narcan confirmed. Your route is ready. Drive safely; 911 is on the way too.`,{headline:`You are responding`}),D=performance.now(),t.matches&&oe(),q()){let e=document.createElement(`div`);e.className=`route-street`,r(`.route-map`).append(e),Oe(async()=>{let{startStreet:e}=await Promise.resolve().then(()=>ge);return{startStreet:e}},void 0,import.meta.url).then(({startStreet:n})=>n(e,{stepMs:t.matches?2500:1100})).then(e=>{T===`verified`?w=e:e.stop()}).catch(t=>{console.warn(`Street View is not available, so the drawn map stays.`,t),e.remove()})}Ce()}}}let z=()=>{T===`alerted`&&(R(`press`),E=re(()=>R(`held`),ke))},B=()=>{T===`scanning`&&(clearTimeout(E),N.delete(E),R(`release`))};i.addEventListener(`pointerdown`,e=>{e.preventDefault(),i.setPointerCapture?.(e.pointerId),z()}),i.addEventListener(`pointerup`,B),i.addEventListener(`pointercancel`,B),i.addEventListener(`keydown`,e=>{e.key!==` `&&e.key!==`Enter`||e.repeat||(e.preventDefault(),z())}),i.addEventListener(`keyup`,e=>{(e.key===` `||e.key===`Enter`)&&B()}),i.addEventListener(`click`,e=>e.preventDefault()),o.addEventListener(`click`,()=>R(`alert`)),s.addEventListener(`click`,()=>R(`fallback`)),c.addEventListener(`click`,()=>{R(`reset`),o.focus()});let ae=I(F.points).reduce((e,t)=>e+t,0);function V(e){let{at:[t,n],step:r,angle:i}=ee(F.points,e);p.setAttribute(`transform`,`translate(${t.toFixed(1)} ${n.toFixed(1)}) rotate(${i.toFixed(0)})`);let a=e>=1,o=I(F.points).slice(0,r).reduce((e,t)=>e+t,0),s=Math.min(1,(e*ae-o)/I(F.points)[r]);if([...f.children].forEach((e,t)=>{e.classList.toggle(`done`,a?t<F.steps.length:t<r),e.classList.toggle(`now`,a?t===F.steps.length:t===r)}),T!==`verified`)return;let c=F.seconds*(1-e);d.textContent=te(c,ne(F.steps,r,s));let l=a?F.arrive:F.steps[r].text;u.textContent!==l&&(u.textContent=l),a&&!O&&(O=!0,ie(`You have arrived. Spray one dose into one nostril. No response in 2 to 3 minutes? Give the second dose. Stay with them until 911 arrives.`,{headline:`On scene`}),re(()=>{b.forEach(e=>{e.target=Me.better[e.kind]}),ie(`Breathing is coming back: oxygen is rising. Roll them onto their side and stay with them.`,{headline:`Breathing`})},4e3))}function oe(){[...I(F.points).map((e,t,n)=>n.slice(0,t+1).reduce((e,t)=>e+t,0)/ae)].forEach((e,t)=>re(()=>T===`verified`&&V(e),(t+1)*3e3)),V(0)}function se(){k=0,_.setAttribute(`aria-pressed`,`false`),_.setAttribute(`aria-label`,`Speak to ANON`)}_.addEventListener(`click`,()=>{k?se():(k=performance.now(),_.setAttribute(`aria-pressed`,`true`),_.setAttribute(`aria-label`,`Stop listening`),Ce(),g.value=``,[...je].forEach((e,t)=>re(()=>{k&&(g.value+=e)},300+t*45)),re(()=>{k&&(se(),H(g.value))},1925))});function H(e){let n=e.trim();n&&(ie(n,{you:!0}),g.value=``,re(()=>{(window.narcanAsk?window.narcanAsk(n):Promise.resolve(null)).then(a=>ie(a||L(n)),()=>ie(L(n)))},t.matches?0:400))}h.addEventListener(`submit`,e=>{e.preventDefault(),H(g.value)});let U=null,ce=0,le=0,ue=``,W=!1,de=null,fe=G(he),pe=document.createElement(`style`);document.head.append(pe);function K(e){fe=e,pe.textContent=me(fe),U?.set(fe.city),ue=``,Ce()}function _e(e){de=e===`raise`?1:C,j||y.scrollIntoView({block:`center`,behavior:t.matches?`auto`:`smooth`}),Ce()}let J=e=>{let t=S(e);!t||e.altKey&&e.target.closest?.(`input, textarea, select, [contenteditable]`)||(e.preventDefault(),e.repeat||_e(t))};window.addEventListener(`keydown`,J);let ve=[[r(`.tag-you`),Re],[r(`.tag-od`),ze]];function ye(e){if(!U)return;let n=y.getBoundingClientRect(),i=t.matches,a=de??(i?1:x(n.top,n.height,window.innerHeight)),o=Math.min(.1,(e-le)/1e3)/Be;if(le=e,ce=i?a:ce+Math.max(-o*2,Math.min(o,a-ce)),n.bottom<0||n.top>window.innerHeight)return;let s=`${i}${ce}${n.width}x${n.height}`;i&&s===ue||U.render(i?0:e/1e3,ce),ue=s,y.dataset.built=ce.toFixed(2);for(let[e,t]of ve){let[n,r]=U.roofOf(t);e.style.transform=`translate(${n.toFixed(1)}px, ${r.toFixed(1)}px)`,e.classList.toggle(`up`,ce>.97&&(t===Re||T!==`idle`))}r(`.tag-you small`).textContent=T===`verified`?`Narcan confirmed`:`On call`}let be=new IntersectionObserver(([e])=>{e.isIntersecting&&(be.disconnect(),Oe(async()=>{let{startCity:e}=await import(`./city-Cj_Js5Qh.js`);return{startCity:e}},[],import.meta.url).then(({startCity:e})=>{W||(U=e(y,{rich:window.innerWidth>=700&&!window.matchMedia(`(pointer: coarse)`).matches}),U.set(fe.city),Ce())}).catch(()=>y.closest(`.block`).classList.add(`no-city`)))},{rootMargin:`100% 0px`});be.observe(n);function xe(e){let n=t.matches?0:e/1e3;for(let e of b){e.shown+=(e.target-e.shown)*(t.matches?1:.02),Math.abs(e.target-e.shown)<.05&&(e.shown=e.target);let r=Math.round(e.shown),i=M(e.kind,r);e.el.querySelector(`.vital-num`).textContent=r,e.el.querySelector(`.vital-state`).textContent=i,e.el.classList.toggle(`out`,i!==`Normal`),e.el.querySelector(`.vital-trace`).setAttribute(`aria-label`,`${e.kind===`bpm`?`Heart rate`:`Oxygen`} ${r}${e.kind===`bpm`?` BPM`:` percent`}, ${i.toLowerCase()}`),Ve(e.el.querySelector(`.vital-trace`),e.kind,n,r)}ye(e),D!=null&&!t.matches&&V(Math.min(1,(e-D)/Ae));let r=Pe(v);if(r){let{ctx:n,w:i,h:a}=r;n.clearRect(0,0,i,a),n.fillStyle=k?Ne(`--orange`)||`#FF4F00`:`rgb(218 241 202 / 0.25)`;for(let r=2,o=0;r<i;r+=7,o++){let i=k&&!t.matches?.25+.75*Math.abs(Math.sin(e/140+o*.7)*Math.sin(e/410+o*.23)):.08,s=Math.max(2,i*a);n.fillRect(r,(a-s)/2,3,s)}}}let Se=e=>{xe(e),A=j&&!t.matches?requestAnimationFrame(Se):0};function Ce(){A||=requestAnimationFrame(Se)}let we=new IntersectionObserver(([e])=>{j&&!e.isIntersecting&&(de=null),j=e.isIntersecting,j&&Ce()});we.observe(n);let Te=new ResizeObserver(()=>Ce());Te.observe(n);let Ee=()=>Ce();t.addEventListener(`change`,Ee);let De=setInterval(()=>{t.matches&&j&&xe(performance.now())},500);return document.fonts?.ready.then(Ce),V(0),K(fe),{lift:_e,setLook:K,look:()=>fe,hiddenAt(e,t){let n=y.getBoundingClientRect();return U?.hiddenAt(e-n.left,t-n.top,Re)??null},stop(){cancelAnimationFrame(A),clearInterval(De),N.forEach(clearTimeout),N.clear(),W=!0,U?.dispose(),w?.stop(),we.disconnect(),be.disconnect(),Te.disconnect(),t.removeEventListener(`change`,Ee),window.removeEventListener(`keydown`,J),pe.remove()}}}var Ue={relay:`relay`,hub:`hub`};function We(e,{quiet:t=!1}={}){let n=[...e.querySelectorAll(`.figure[data-figure]`)];if(!n.length)return()=>{};let r=[],i=!1;return Oe(()=>import(`./dist-BMkF9KZe.js`).then(e=>{if(!i)for(let i of n){let n=e[Ue[i.dataset.figure]];n&&r.push(n(i,{play:!t,intensity:.7,theme:i.closest(`#what`)?`light`:`dark`,label:i.dataset.label}))}}),[],import.meta.url),()=>{i=!0;for(let e of r)e.destroy();r=[]}}var Ge=new URL(`aftermath-D465fqCb.svg`,import.meta.url).href,Ke=new URL(`athlete-Dx4ZrVKp.svg`,import.meta.url).href,qe=new URL(`dentist-DyXcMBig.svg`,import.meta.url).href,Je=new URL(`drop-ULZ6L1Fb.svg`,import.meta.url).href,Ye=new URL(`refills-llvFrz9z.svg`,import.meta.url).href,Xe=[.25,.42,.58,.75,.9],Ze=.04,Qe=e=>Math.min(1,Math.max(0,e)),Y=(e,t,n)=>Qe((e-t)/(n-t)),$e=e=>e<=0||e>=1?0:Math.exp(-5*e)*Math.sin(6*Math.PI*e)*(1-e);function et(e,t){if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++){let[r,i]=t[n];if(e<=r){let[a,o]=t[n-1];return o+(i-o)*Y(e,a,r)}}return t.at(-1)[1]}function tt(e){let t=Qe(e),n=Xe.filter(e=>t>=e).length,r=Xe[n];return{wordmark:1-Y(t,.008,.03),sink:Y(t,.05,.1),squeeze:Y(t,.1,.135),fall:Y(t,.135,.15),impact:Y(t,.15,.2),flood:Y(t,.2,.25),chapter:n,morph:n>=1&&n<=4?Y(t,r-Ze,r):0,distortion:et(t,[[.2,.4],[.25,0],[.42,.3],[.58,.65],[.75,.75],[.9,0]]),pulse:{strength:et(t,[[.15,1],[.25,.85],[.42,.55],[.58,.3],[.75,.2],[.9,.6],[.96,1]]),irregular:et(t,[[.15,0],[.25,0],[.42,.4],[.58,.8],[.75,1],[.9,0]])},reform:Y(t,.9,.96)}}var nt={orange:[1,.31,0],rust:[.835,.278,.082],ember:[.541,.102,.031],white:[1,.957,.878]},rt=.15,it={1:{smoke:.62,soot:.25},2:{smoke:.68,soot:.5},3:{smoke:.8,soot:.62},4:{smoke:.86,soot:.97},5:{smoke:.45,soot:.3}},at=[.25,.42,.58,.75,.9];function ot(e){let t=Math.max(0,at.findLastIndex(t=>e>=t)),n=it[t+1],r=it[Math.min(5,t+2)],i=t<4?Y(e,at[t+1]-.04,at[t+1]):0;return{smoke:n.smoke+(r.smoke-n.smoke)*i,soot:n.soot+(r.soot-n.soot)*i}}it[1].smoke;function st(e){let t=Y(e,.25,.27),n=ot(e);return{opacity:e<.15?0:1-(1-n.smoke)*t,veil:Y(e,.17,.2)*(1-t),soot:.15+(n.soot-.15)*t,running:e>=rt}}function ct(e,{width:t,height:n},r){let i=.31+.07*r,a=.47+.05*r,o=r*2.1,s=r*1.3+.7,c=t*(.5+.45*Math.sin(i*e+o)),l=n*(.5+.42*Math.sin(a*e+s)),u=t*.45*i*Math.cos(i*e+o)/60,d=n*.42*a*Math.cos(a*e+s)/60;return{x:c,y:l,dx:u*2.4,dy:d*2.4}}var lt=e=>{let t=Math.sin((e+1)*12.9898)*43758.5453;return t-Math.floor(t)};function ut({x:e,y:t},n,r){let i=Math.min(n.width,n.height),a=[nt.orange,nt.rust,nt.ember];return Array.from({length:r},(n,o)=>{let s=o<3,c=s?.4+.1*o:(o-3+.5)/(r-3),l=Math.PI*(1.08+.84*c)+(lt(o)-.5)*.18,u=i*(s?.02:.05+.08*lt(o+20)),d=s?500+300*lt(o+40):1600+1600*lt(o+40);return{x:e+Math.cos(l)*u,y:t+Math.sin(l)*u,dx:Math.cos(l)*d,dy:Math.min(-60,Math.sin(l)*d),radius:i*(s?.06:.07+.06*lt(o+60)),color:s?nt.white:a[(o-3)%a.length],strength:s?.45:1}})}var dt={full:{sim:128,dye:1024,bloom:!0},light:{sim:64,dye:512,bloom:!1}},ft={DENSITY_DISSIPATION:.3,VELOCITY_DISSIPATION:.2,PRESSURE:.8,PRESSURE_ITERATIONS:20,CURL:30,SPLAT_FORCE:6e3,BURST_STRENGTH:.8,STIR_STRENGTH:.15,ROOM_STRENGTH:.32,BLOOM_ITERATIONS:4,BLOOM_RESOLUTION:256,BLOOM_INTENSITY:.25,BLOOM_THRESHOLD:.75,BLOOM_SOFT_KNEE:.7},pt=`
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
  }`,mt=`
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; uniform sampler2D uTexture;
  void main () { gl_FragColor = texture2D(uTexture, vUv); }`,ht=`
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; uniform sampler2D uTexture; uniform float value;
  void main () { gl_FragColor = value * texture2D(uTexture, vUv); }`,gt=`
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
    // Black smoke: the thin wisps burn out to black first, the dense cores keep their fire.
    // Black has no brightness of its own, so the smoke is given cover to darken what is behind it.
    float wisp = 1.0 - smoothstep(0.12, 0.6, a);
    // At full soot even the cores go dark, so the darkest rooms read as black smoke lit from inside.
    c *= 1.0 - soot * mix(0.3 + 0.7 * wisp, 1.0, soot * soot * 0.85);
    a = min(1.0, a * (1.0 + 1.6 * soot));
    gl_FragColor = vec4(c, a);
  }`,_t=`
  precision mediump float; precision mediump sampler2D;
  varying vec2 vUv; uniform sampler2D uTexture; uniform vec3 curve; uniform float threshold;
  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    float br = max(c.r, max(c.g, c.b));
    float rq = clamp(br - curve.x, 0.0, curve.y);
    rq = curve.z * rq * rq;
    c *= max(rq, br - threshold) / max(br, 0.0001);
    gl_FragColor = vec4(c, 0.0);
  }`,vt=`
  precision mediump float; precision mediump sampler2D;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB; uniform sampler2D uTexture;
  void main () {
    vec4 sum = texture2D(uTexture, vL) + texture2D(uTexture, vR) + texture2D(uTexture, vT) + texture2D(uTexture, vB);
    gl_FragColor = sum * 0.25;
  }`,yt=`
  precision mediump float; precision mediump sampler2D;
  varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
  uniform sampler2D uTexture; uniform float intensity;
  void main () {
    vec4 sum = texture2D(uTexture, vL) + texture2D(uTexture, vR) + texture2D(uTexture, vT) + texture2D(uTexture, vB);
    gl_FragColor = sum * 0.25 * intensity;
  }`,bt=`
  precision highp float; precision highp sampler2D;
  varying vec2 vUv; uniform sampler2D uTarget; uniform float aspectRatio;
  uniform vec3 color; uniform vec2 point; uniform float radius;
  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }`,xt=`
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
  }`,St=`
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
  }`,Ct=`
  precision mediump float; precision mediump sampler2D;
  varying highp vec2 vUv; varying highp vec2 vL; varying highp vec2 vR; varying highp vec2 vT; varying highp vec2 vB;
  uniform sampler2D uVelocity;
  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    gl_FragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
  }`,wt=`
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
  }`,Tt=`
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
  }`,Et=`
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
  }`;function Dt(e){let t={alpha:!0,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!0},n=e.getContext(`webgl2`,t),r=!!n;if(n||=e.getContext(`webgl`,t),!n)throw Error(`No WebGL for the fluid.`);let i,a;if(r)n.getExtension(`EXT_color_buffer_float`),a=n.getExtension(`OES_texture_float_linear`);else if(i=n.getExtension(`OES_texture_half_float`),a=n.getExtension(`OES_texture_half_float_linear`),!i)throw Error(`No half-float textures for the fluid.`);let o=r?n.HALF_FLOAT:i.HALF_FLOAT_OES,s=(e,t)=>{let r=n.createTexture();n.bindTexture(n.TEXTURE_2D,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST),n.texImage2D(n.TEXTURE_2D,0,e,4,4,0,t,o,null);let i=n.createFramebuffer();n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0);let a=n.checkFramebufferStatus(n.FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;return n.deleteFramebuffer(i),n.deleteTexture(r),a},c=(e,t)=>s(e,t)?{internal:e,format:t}:r&&e===n.R16F?c(n.RG16F,n.RG):r&&e===n.RG16F?c(n.RGBA16F,n.RGBA):null,l=c(r?n.RGBA16F:n.RGBA,n.RGBA),u=r?c(n.RG16F,n.RG):c(n.RGBA,n.RGBA),d=r?c(n.R16F,n.RED):c(n.RGBA,n.RGBA);if(!l||!u||!d)throw Error(`The fluid cannot render to half-float textures here.`);return{gl:n,ext:{rgba:l,rg:u,r:d,type:o,linear:!!a}}}async function Ot(e,{quality:t=`full`,fade:n=ft.DENSITY_DISSIPATION,swirl:r=ft.CURL}={}){let i=dt[t]??dt.full,{gl:a,ext:o}=Dt(e),s=i.bloom&&o.linear,c=o.linear?i.dye:Math.min(i.dye,512),l=[],u=(e,t,n=[])=>{let r=a.createShader(e);return a.shaderSource(r,n.map(e=>`#define ${e}\n`).join(``)+t),a.compileShader(r),a.getShaderParameter(r,a.COMPILE_STATUS)||l.push(a.getShaderInfoLog(r)),r},d=u(a.VERTEX_SHADER,pt),f=(e,t)=>{let n=a.createProgram();a.attachShader(n,d),a.attachShader(n,u(a.FRAGMENT_SHADER,e,t)),a.bindAttribLocation(n,0,`aPosition`),a.linkProgram(n),a.getProgramParameter(n,a.LINK_STATUS)||l.push(a.getProgramInfoLog(n));let r={},i=a.getProgramParameter(n,a.ACTIVE_UNIFORMS)||0;for(let e=0;e<i;e++){let t=a.getActiveUniform(n,e).name;r[t]=a.getUniformLocation(n,t)}return{uniforms:r,bind:()=>a.useProgram(n)}};f(mt);let p=f(ht),m=f(bt),h=f(xt,o.linear?[]:[`MANUAL_FILTERING`]),g=f(St),_=f(Ct),v=f(wt),y=f(Tt),b=f(Et),x=f(_t),S=f(vt),C=f(yt),w=f(gt,s?[`BLOOM`]:[]);if(l.length)throw Error(`The fluid shaders did not compile: ${l[0]}`);a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),a.STATIC_DRAW),a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),a.STATIC_DRAW),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0),a.enableVertexAttribArray(0);let T=(e,t=!1)=>{e?(a.viewport(0,0,e.width,e.height),a.bindFramebuffer(a.FRAMEBUFFER,e.fbo)):(a.viewport(0,0,a.drawingBufferWidth,a.drawingBufferHeight),a.bindFramebuffer(a.FRAMEBUFFER,null)),t&&(a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT)),a.drawElements(a.TRIANGLES,6,a.UNSIGNED_SHORT,0)},E=[],D=[],O=(e,t,{internal:n,format:r},i)=>{a.activeTexture(a.TEXTURE0);let s=a.createTexture();a.bindTexture(a.TEXTURE_2D,s),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,n,e,t,0,r,o.type,null);let c=a.createFramebuffer();return a.bindFramebuffer(a.FRAMEBUFFER,c),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,s,0),a.viewport(0,0,e,t),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),E.push(s),D.push(c),{fbo:c,width:e,height:t,texelX:1/e,texelY:1/t,attach(e){return a.activeTexture(a.TEXTURE0+e),a.bindTexture(a.TEXTURE_2D,s),e}}},k=(e,t,n,r)=>{let i=O(e,t,n,r),a=O(e,t,n,r);return{width:e,height:t,texelX:1/e,texelY:1/t,get read(){return i},get write(){return a},swap(){[i,a]=[a,i]}}},A=()=>{E.splice(0).forEach(e=>a.deleteTexture(e)),D.splice(0).forEach(e=>a.deleteFramebuffer(e))},j=(()=>{let e=new Uint8Array(12288),t=1;for(let n=0;n<e.length;n++)t=t*16807%0x7fffffff,e[n]=t&255;let n=a.createTexture();return a.bindTexture(a.TEXTURE_2D,n),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.REPEAT),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.REPEAT),a.pixelStorei(a.UNPACK_ALIGNMENT,1),a.texImage2D(a.TEXTURE_2D,0,a.RGB,64,64,0,a.RGB,a.UNSIGNED_BYTE,e),{size:64,attach(e){return a.activeTexture(a.TEXTURE0+e),a.bindTexture(a.TEXTURE_2D,n),e},texture:n}})(),M,N,P,F,I,ee,te=[],ne={width:1,height:1},re=e=>{let t=a.drawingBufferWidth/a.drawingBufferHeight;t<1&&(t=1/t);let n=Math.round(e),r=Math.round(e*t);return a.drawingBufferWidth>a.drawingBufferHeight?{width:r,height:n}:{width:n,height:r}};function L(){A();let e=re(i.sim),t=re(c),n=o.linear?a.LINEAR:a.NEAREST;if(a.disable(a.BLEND),M=k(t.width,t.height,o.rgba,n),N=k(e.width,e.height,o.rg,n),P=O(e.width,e.height,o.r,a.NEAREST),F=O(e.width,e.height,o.r,a.NEAREST),I=k(e.width,e.height,o.r,a.NEAREST),te=[],s){let e=re(ft.BLOOM_RESOLUTION);ee=O(e.width,e.height,o.rgba,n);for(let t=0;t<ft.BLOOM_ITERATIONS;t++){let r=e.width>>t+1,i=e.height>>t+1;if(r<2||i<2)break;te.push(O(r,i,o.rgba,n))}}}function ie(t,n,r,i,o,s){m.bind(),a.uniform1i(m.uniforms.uTarget,N.read.attach(0)),a.uniform1f(m.uniforms.aspectRatio,e.width/e.height),a.uniform2f(m.uniforms.point,t,n),a.uniform3f(m.uniforms.color,r,i,0),a.uniform1f(m.uniforms.radius,s),T(N.write),N.swap(),a.uniform1i(m.uniforms.uTarget,M.read.attach(0)),a.uniform3f(m.uniforms.color,...o),T(M.write),M.swap()}function R(e){a.disable(a.BLEND),_.bind(),a.uniform2f(_.uniforms.texelSize,N.texelX,N.texelY),a.uniform1i(_.uniforms.uVelocity,N.read.attach(0)),T(F),v.bind(),a.uniform2f(v.uniforms.texelSize,N.texelX,N.texelY),a.uniform1i(v.uniforms.uVelocity,N.read.attach(0)),a.uniform1i(v.uniforms.uCurl,F.attach(1)),a.uniform1f(v.uniforms.curl,r),a.uniform1f(v.uniforms.dt,e),T(N.write),N.swap(),g.bind(),a.uniform2f(g.uniforms.texelSize,N.texelX,N.texelY),a.uniform1i(g.uniforms.uVelocity,N.read.attach(0)),T(P),p.bind(),a.uniform1i(p.uniforms.uTexture,I.read.attach(0)),a.uniform1f(p.uniforms.value,ft.PRESSURE),T(I.write),I.swap(),y.bind(),a.uniform2f(y.uniforms.texelSize,N.texelX,N.texelY),a.uniform1i(y.uniforms.uDivergence,P.attach(0));for(let e=0;e<ft.PRESSURE_ITERATIONS;e++)a.uniform1i(y.uniforms.uPressure,I.read.attach(1)),T(I.write),I.swap();b.bind(),a.uniform2f(b.uniforms.texelSize,N.texelX,N.texelY),a.uniform1i(b.uniforms.uPressure,I.read.attach(0)),a.uniform1i(b.uniforms.uVelocity,N.read.attach(1)),T(N.write),N.swap(),h.bind(),a.uniform2f(h.uniforms.texelSize,N.texelX,N.texelY),o.linear||a.uniform2f(h.uniforms.dyeTexelSize,N.texelX,N.texelY);let t=N.read.attach(0);a.uniform1i(h.uniforms.uVelocity,t),a.uniform1i(h.uniforms.uSource,t),a.uniform1f(h.uniforms.dt,e),a.uniform1f(h.uniforms.dissipation,ft.VELOCITY_DISSIPATION),T(N.write),N.swap(),o.linear||a.uniform2f(h.uniforms.dyeTexelSize,M.texelX,M.texelY),a.uniform1i(h.uniforms.uVelocity,N.read.attach(0)),a.uniform1i(h.uniforms.uSource,M.read.attach(1)),a.uniform1f(h.uniforms.dissipation,n),T(M.write),M.swap()}function z(){if(te.length<2)return;let e=ee;a.disable(a.BLEND),x.bind();let t=ft.BLOOM_THRESHOLD*ft.BLOOM_SOFT_KNEE+1e-4;a.uniform3f(x.uniforms.curve,ft.BLOOM_THRESHOLD-t,t*2,.25/t),a.uniform1f(x.uniforms.threshold,ft.BLOOM_THRESHOLD),a.uniform1i(x.uniforms.uTexture,M.read.attach(0)),T(e),S.bind();for(let t of te)a.uniform2f(S.uniforms.texelSize,e.texelX,e.texelY),a.uniform1i(S.uniforms.uTexture,e.attach(0)),T(t),e=t;a.blendFunc(a.ONE,a.ONE),a.enable(a.BLEND);for(let t=te.length-2;t>=0;t--)a.uniform2f(S.uniforms.texelSize,e.texelX,e.texelY),a.uniform1i(S.uniforms.uTexture,e.attach(0)),T(te[t]),e=te[t];a.disable(a.BLEND),C.bind(),a.uniform2f(C.uniforms.texelSize,e.texelX,e.texelY),a.uniform1i(C.uniforms.uTexture,e.attach(0)),a.uniform1f(C.uniforms.intensity,ft.BLOOM_INTENSITY),T(ee)}function B(){s&&z(),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,a.drawingBufferWidth,a.drawingBufferHeight),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.enable(a.BLEND),w.bind(),a.uniform2f(w.uniforms.texelSize,1/a.drawingBufferWidth,1/a.drawingBufferHeight),a.uniform1i(w.uniforms.uTexture,M.read.attach(0)),a.uniform1f(w.uniforms.soot,se),s&&(a.uniform1i(w.uniforms.uBloom,ee.attach(1)),a.uniform1i(w.uniforms.uDithering,j.attach(2)),a.uniform2f(w.uniforms.ditherScale,a.drawingBufferWidth/j.size,a.drawingBufferHeight/j.size)),T(null)}let ae=(e,t)=>[e/ne.width,1-t/ne.height],V=e=>(e/ne.height)**2,oe=0,se=0,H=[nt.orange,nt.rust,nt.ember],U={resize(t){ne={width:Math.max(1,t.width),height:Math.max(1,t.height)};let n=Math.round(ne.width),r=Math.round(ne.height);e.width===n&&e.height===r&&M||(e.width=n,e.height=r,L(),B())},burst(e){for(let t of e){let[e,n]=ae(t.x,t.y);ie(e,n,t.dx,-t.dy,t.color.map(e=>e*ft.BURST_STRENGTH*(t.strength??1)),V(t.radius))}B()},stir(e,t,n,r,{room:i=!1}={}){let[a,o]=ae(e,t),s=H[oe++%H.length].map(e=>e*(i?ft.ROOM_STRENGTH:ft.STIR_STRENGTH)),c=ft.SPLAT_FORCE;ie(a,o,n/ne.width*c,-r/ne.height*c,s,V(Math.min(ne.width,ne.height)*.05))},smoke(e){se=Math.min(1,Math.max(0,e))},step(e){R(Math.min(Math.max(e,0),1/60)),B()},clear(){for(let e of[M.read,M.write,N.read,N.write,I.read,I.write])a.bindFramebuffer(a.FRAMEBUFFER,e.fbo),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT);B()},dispose(){A(),a.deleteTexture(j.texture),a.getExtension(`WEBGL_lose_context`)?.loseContext()}};return U.resize({width:e.clientWidth||1,height:e.clientHeight||1}),U}var kt=1e3,At=1001,jt=1002,Mt=1003,Nt=1004,Pt=1005,Ft=1006,It=1007,Lt=1008,Rt=1009,zt=1010,Bt=1011,Vt=1012,Ht=1013,Ut=1014,Wt=1015,Gt=1016,Kt=1017,qt=1018,Jt=1020,Yt=35902,Xt=35899,Zt=1021,Qt=1022,$t=1023,en=1026,tn=1027,nn=1028,rn=1029,an=1030,on=1031,sn=1033,cn=33776,ln=33777,un=33778,dn=33779,fn=35840,pn=35841,mn=35842,hn=35843,gn=36196,_n=37492,vn=37496,yn=37488,bn=37489,xn=37490,Sn=37491,Cn=37808,wn=37809,Tn=37810,En=37811,Dn=37812,On=37813,kn=37814,An=37815,jn=37816,Mn=37817,Nn=37818,Pn=37819,Fn=37820,In=37821,Ln=36492,Rn=36494,zn=36495,Bn=36283,Vn=36284,Hn=36285,Un=36286,Wn=2300,Gn=2301,Kn=2302,qn=2303,Jn=2400,Yn=2401,Xn=2402,Zn=3200,Qn=3201,$n=`srgb`,er=`srgb-linear`,tr=`linear`,nr=`srgb`,rr=7680,ir=35044,ar=35048,or=`300 es`,sr=2e3;function cr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function lr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ur(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function dr(){let e=ur(`canvas`);return e.style.display=`block`,e}var fr={};function pr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function X(...e){e=mr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function hr(...e){e=mr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function gr(...e){let t=e.join(` `);t in fr||(fr[t]=!0,X(...e))}function _r(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var vr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},br=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xr=Math.PI/180,Sr=180/Math.PI;function Cr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(br[e&255]+br[e>>8&255]+br[e>>16&255]+br[e>>24&255]+`-`+br[t&255]+br[t>>8&255]+`-`+br[t>>16&15|64]+br[t>>24&255]+`-`+br[n&63|128]+br[n>>8&255]+`-`+br[n>>16&255]+br[n>>24&255]+br[r&255]+br[r>>8&255]+br[r>>16&255]+br[r>>24&255]).toLowerCase()}function wr(e,t,n){return Math.max(t,Math.min(n,e))}function Tr(e,t){return(e%t+t)%t}function Er(e,t,n){return(1-n)*e+n*t}function Dr(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Or(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kr(e,t){if(t.constructor===Float32Array)return e;let n=Or(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ar(e,t){if(t.constructor===Float32Array)return e;let n=Or(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var jr=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wr(this.x,e.x,t.x),this.y=wr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wr(this.x,e,t),this.y=wr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:X(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wr(this.x,e.x,t.x),this.y=wr(this.y,e.y,t.y),this.z=wr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wr(this.x,e,t),this.y=wr(this.y,e,t),this.z=wr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nr.copy(this).projectOnVector(e),this.sub(Nr)}reflect(e){return this.sub(Nr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nr=new Z,Pr=new Mr,Fr=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return gr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ir.makeScale(e,t)),this}rotate(e){return gr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ir.makeRotation(-e)),this}translate(e,t){return gr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ir.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ir=new Fr,Lr=new Fr().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rr=new Fr().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zr(){let e={enabled:!0,workingColorSpace:er,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Vr(e.r),e.g=Vr(e.g),e.b=Vr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Hr(e.r),e.g=Hr(e.g),e.b=Hr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[er]:{primaries:t,whitePoint:r,transfer:tr,toXYZ:Lr,fromXYZ:Rr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:r,transfer:nr,toXYZ:Lr,fromXYZ:Rr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),e}var Br=zr();function Vr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Hr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ur,Wr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=ur(`canvas`)),Ur.width=e.width,Ur.height=e.height;let t=Ur.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ur(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Vr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Vr(t[e]/255)*255):t[e]=Vr(t[e]);return{data:t,width:e.width,height:e.height}}return X(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Gr=0,Kr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gr++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(qr(r[t].image)):e.push(qr(r[t]))}else e=qr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function qr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Wr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(X(`Texture: Unable to serialize Texture.`),{})}var Jr=0,Yr=new Z,Xr=class e extends yr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=At,i=At,a=Ft,o=Lt,s=$t,c=Rt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jr++}),this.uuid=Cr(),this.name=``,this.source=new Kr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new jr(0,0),this.repeat=new jr(1,1),this.center=new jr(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fr,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yr).x}get height(){return this.source.getSize(Yr).y}get depth(){return this.source.getSize(Yr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){X(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?X(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kt:e.x-=Math.floor(e.x);break;case At:e.x=e.x<0?0:1;break;case jt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case kt:e.y-=Math.floor(e.y);break;case At:e.y=e.y<0?0:1;break;case jt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xr.DEFAULT_IMAGE=null,Xr.DEFAULT_MAPPING=300,Xr.DEFAULT_ANISOTROPY=1;var Zr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wr(this.x,e.x,t.x),this.y=wr(this.y,e.y,t.y),this.z=wr(this.z,e.z,t.z),this.w=wr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wr(this.x,e,t),this.y=wr(this.y,e,t),this.z=wr(this.z,e,t),this.w=wr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qr=class extends yr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zr(0,0,e,t),this.scissorTest=!1,this.viewport=new Zr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Xr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Kr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},$r=class extends Qr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ei=class extends Xr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=At,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ti=class extends Xr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=At,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ni=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ri.setFromMatrixColumn(e,0).length(),i=1/ri.setFromMatrixColumn(e,1).length(),a=1/ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ai,e,oi)}lookAt(e,t,n){let r=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),si.crossVectors(n,li),si.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),si.crossVectors(n,li)),si.normalize(),ci.crossVectors(li,si),r[0]=si.x,r[4]=ci.x,r[8]=li.x,r[1]=si.y,r[5]=ci.y,r[9]=li.y,r[2]=si.z,r[6]=ci.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ri.set(r[0],r[1],r[2]).length(),o=ri.set(r[4],r[5],r[6]).length(),s=ri.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ii.copy(this);let c=1/a,l=1/o,u=1/s;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=l,ii.elements[5]*=l,ii.elements[6]*=l,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=sr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=sr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ri=new Z,ii=new ni,ai=new Z(0,0,0),oi=new Z(1,1,1),si=new Z,ci=new Z,li=new Z,ui=new ni,di=new Mr,fi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:X(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ui.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ui,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return di.setFromEuler(this),this.setFromQuaternion(di,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER=`XYZ`;var pi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mi=0,hi=new Z,gi=new Mr,_i=new ni,vi=new Z,yi=new Z,bi=new Z,xi=new Mr,Si=new Z(1,0,0),Ci=new Z(0,1,0),wi=new Z(0,0,1),Ti={type:`added`},Ei={type:`removed`},Di={type:`childadded`,child:null},Oi={type:`childremoved`,child:null},ki=class e extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mi++}),this.uuid=Cr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new fi,r=new Mr,i=new Z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ni},normalMatrix:{value:new Fr}}),this.matrix=new ni,this.matrixWorld=new ni,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.multiply(gi),this}rotateOnWorldAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.premultiply(gi),this}rotateX(e){return this.rotateOnAxis(Si,e)}rotateY(e){return this.rotateOnAxis(Ci,e)}rotateZ(e){return this.rotateOnAxis(wi,e)}translateOnAxis(e,t){return hi.copy(e).applyQuaternion(this.quaternion),this.position.add(hi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Si,e)}translateY(e){return this.translateOnAxis(Ci,e)}translateZ(e){return this.translateOnAxis(wi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vi.copy(e):vi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(yi,vi,this.up):_i.lookAt(vi,yi,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),gi.setFromRotationMatrix(_i),this.quaternion.premultiply(gi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(hr(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ti),Di.child=e,this.dispatchEvent(Di),Di.child=null):hr(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ei),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ti),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yi,e,bi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yi,xi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ki.DEFAULT_UP=new Z(0,1,0),ki.DEFAULT_MATRIX_AUTO_UPDATE=!0,ki.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=class extends ki{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ji={type:`move`},Mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ji)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ni={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Pi={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function Ii(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Li=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Br.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Br.workingColorSpace){return this.r=e,this.g=t,this.b=n,Br.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Br.workingColorSpace){if(e=Tr(e,1),t=wr(t,0,1),n=wr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ii(i,r,e+1/3),this.g=Ii(i,r,e),this.b=Ii(i,r,e-1/3)}return Br.colorSpaceToWorking(this,r),this}setStyle(e,t=$n){function n(t){t!==void 0&&parseFloat(t)<1&&X(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:X(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);X(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$n){let n=Ni[e.toLowerCase()];return n===void 0?X(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return Br.workingToColorSpace(Ri.copy(this),e),Math.round(wr(Ri.r*255,0,255))*65536+Math.round(wr(Ri.g*255,0,255))*256+Math.round(wr(Ri.b*255,0,255))}getHexString(e=$n){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Br.workingColorSpace){Br.workingToColorSpace(Ri.copy(this),t);let n=Ri.r,r=Ri.g,i=Ri.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Br.workingColorSpace){return Br.workingToColorSpace(Ri.copy(this),t),e.r=Ri.r,e.g=Ri.g,e.b=Ri.b,e}getStyle(e=$n){Br.workingToColorSpace(Ri.copy(this),e);let t=Ri.r,n=Ri.g,r=Ri.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Fi);let n=Er(Pi.h,Fi.h,t),r=Er(Pi.s,Fi.s,t),i=Er(Pi.l,Fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ri=new Li;Li.NAMES=Ni;var zi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Li(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bi=class extends ki{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=new Z,Hi=new Z,Ui=new Z,Wi=new Z,Gi=new Z,Ki=new Z,qi=new Z,Ji=new Z,Yi=new Z,Xi=new Z,Zi=new Zr,Qi=new Zr,$i=new Zr,ea=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Vi.subVectors(e,t),r.cross(Vi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Vi.subVectors(r,t),Hi.subVectors(n,t),Ui.subVectors(e,t);let a=Vi.dot(Vi),o=Vi.dot(Hi),s=Vi.dot(Ui),c=Hi.dot(Hi),l=Hi.dot(Ui),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Wi)!==null&&Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Wi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Wi.x),s.addScaledVector(a,Wi.y),s.addScaledVector(o,Wi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Zi.setScalar(0),Qi.setScalar(0),$i.setScalar(0),Zi.fromBufferAttribute(e,t),Qi.fromBufferAttribute(e,n),$i.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Zi,i.x),a.addScaledVector(Qi,i.y),a.addScaledVector($i,i.z),a}static isFrontFacing(e,t,n,r){return Vi.subVectors(n,t),Hi.subVectors(e,t),Vi.cross(Hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),Vi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Gi.subVectors(r,n),Ki.subVectors(i,n),Ji.subVectors(e,n);let s=Gi.dot(Ji),c=Ki.dot(Ji);if(s<=0&&c<=0)return t.copy(n);Yi.subVectors(e,r);let l=Gi.dot(Yi),u=Ki.dot(Yi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Gi,a);Xi.subVectors(e,i);let f=Gi.dot(Xi),p=Ki.dot(Xi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ki,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return qi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(qi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Gi,a).addScaledVector(Ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ta=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ra.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ra.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ra.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ra):ra.fromBufferAttribute(r,t),ra.applyMatrix4(e.matrixWorld),this.expandByPoint(ra);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ra),ra.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),fa.subVectors(this.max,da),aa.subVectors(e.a,da),oa.subVectors(e.b,da),sa.subVectors(e.c,da),ca.subVectors(oa,aa),la.subVectors(sa,oa),ua.subVectors(aa,sa);let t=[0,-ca.z,ca.y,0,-la.z,la.y,0,-ua.z,ua.y,ca.z,0,-ca.x,la.z,0,-la.x,ua.z,0,-ua.x,-ca.y,ca.x,0,-la.y,la.x,0,-ua.y,ua.x,0];return!ha(t,aa,oa,sa,fa)||(t=[1,0,0,0,1,0,0,0,1],!ha(t,aa,oa,sa,fa))?!1:(pa.crossVectors(ca,la),t=[pa.x,pa.y,pa.z],ha(t,aa,oa,sa,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ra).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ra).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},na=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ra=new Z,ia=new ta,aa=new Z,oa=new Z,sa=new Z,ca=new Z,la=new Z,ua=new Z,da=new Z,fa=new Z,pa=new Z,ma=new Z;function ha(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ma.fromArray(e,a);let o=i.x*Math.abs(ma.x)+i.y*Math.abs(ma.y)+i.z*Math.abs(ma.z),s=t.dot(ma),c=n.dot(ma),l=r.dot(ma);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ga=_a();function _a(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function va(e){Math.abs(e)>65504&&X(`DataUtils.toHalfFloat(): Value out of range.`),e=wr(e,-65504,65504),ga.floatView[0]=e;let t=ga.uint32View[0],n=t>>23&511;return ga.baseTable[n]+((t&8388607)>>ga.shiftTable[n])}function ya(e){let t=e>>10;return ga.uint32View[0]=ga.mantissaTable[ga.offsetTable[t]+(e&1023)]+ga.exponentTable[t],ga.floatView[0]}var ba=class{static toHalfFloat(e){return va(e)}static fromHalfFloat(e){return ya(e)}},xa=new Z,Sa=new jr,Ca=0,wa=class extends yr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ir,this.updateRanges=[],this.gpuType=Wt,this.version=0,this._normalizationScale=e===void 0?void 0:Or(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?kr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ar(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Da=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Oa=new ta,ka=new Z,Aa=new Z,ja=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Oa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ka,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(Aa)),this.expandByPoint(ka.copy(e.center).sub(Aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ma=0,Na=new ni,Pa=new ki,Fa=new Z,Ia=new ta,La=new ta,Ra=new Z,za=class e extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ma++}),this.uuid=Cr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(cr(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Fr().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Na.makeRotationFromQuaternion(e),this.applyMatrix4(Na),this}rotateX(e){return Na.makeRotationX(e),this.applyMatrix4(Na),this}rotateY(e){return Na.makeRotationY(e),this.applyMatrix4(Na),this}rotateZ(e){return Na.makeRotationZ(e),this.applyMatrix4(Na),this}translate(e,t,n){return Na.makeTranslation(e,t,n),this.applyMatrix4(Na),this}scale(e,t,n){return Na.makeScale(e,t,n),this.applyMatrix4(Na),this}lookAt(e){return Pa.lookAt(e),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Da(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&X(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)hr(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ia.setFromBufferAttribute(n),this.morphTargetsRelative?(Ra.addVectors(this.boundingBox.min,Ia.min),this.boundingBox.expandByPoint(Ra),Ra.addVectors(this.boundingBox.max,Ia.max),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(Ia.min),this.boundingBox.expandByPoint(Ia.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&hr(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ja);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)hr(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(Ia.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];La.setFromBufferAttribute(n),this.morphTargetsRelative?(Ra.addVectors(Ia.min,La.min),Ia.expandByPoint(Ra),Ra.addVectors(Ia.max,La.max),Ia.expandByPoint(Ra)):(Ia.expandByPoint(La.min),Ia.expandByPoint(La.max))}Ia.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ra.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ra));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ra.fromBufferAttribute(a,t),o&&(Fa.fromBufferAttribute(e,t),Ra.add(Fa)),r=Math.max(r,n.distanceToSquared(Ra))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&hr(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){hr(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let l=new Z,u=new Z,d=new Z,f=new jr,p=new jr,m=new jr,h=new Z,g=new Z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Z,b=new Z,x=new Z,S=new Z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ra.fromBufferAttribute(e,t),Ra.normalize(),e.setXYZ(t,Ra.x,Ra.y,Ra.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return X(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ba=new Z,Va=new Z,Ha=new Fr,Ua=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ba.subVectors(n,t).cross(Va.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ba),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ha.getNormalMatrix(e),r=this.coplanarPoint(Ba).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wa=0,Ga=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wa++}),this.uuid=Cr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Li(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){X(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?X(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Li().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ua().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new jr().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jr().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ka=new Z,qa=new Z,Ja=new Z,Ya=new Z,Xa=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ka)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ka.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ka.copy(this.origin).addScaledVector(this.direction,t),Ka.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){qa.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),Ya.copy(this.origin).sub(qa);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ja),o=Ya.dot(this.direction),s=-Ya.dot(Ja),c=Ya.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(qa).addScaledVector(Ja,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ka.subVectors(e.center,this.origin);let n=Ka.dot(this.direction),r=Ka.dot(Ka)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ka)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,L=j-P*N,ie=M-F*N,R=L*re-ie*ne,z=ee*ie-te*L,B=ne*te-re*ee;if(r){if(R<0||z<0||B<0)return null}else if((R<0||z<0||B<0)&&(R>0||z>0||B>0))return null;let ae=R+z+B;if(ae===0)return null;let V=I*(R*D+z*A+B*N);return(ae>0?V<0:V>0)?null:this.at(V/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Za=class extends Ga{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Li(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qa=new ni,$a=new Xa,eo=new ja,to=new Z,no=new Z,ro=new Z,io=new Z,ao=new Z,oo=new Z,so=new Z,co=new Z,lo=class extends ki{constructor(e=new za,t=new Za){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){oo.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ao.fromBufferAttribute(s,e),a?oo.addScaledVector(ao,r):oo.addScaledVector(ao.sub(t),r))}t.add(oo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),$a.copy(e.ray).recast(e.near),eo.containsPoint($a.origin)===!1&&($a.intersectSphere(eo,to)===null||$a.origin.distanceToSquared(to)>(e.far-e.near)**2)||(Qa.copy(i).invert(),$a.copy(e.ray).applyMatrix4(Qa),(n.boundingBox===null||$a.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,$a)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=fo(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=fo(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=fo(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=fo(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function uo(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;co.copy(s),co.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(co);return l<n.near||l>n.far?null:{distance:l,point:co.clone(),object:e}}function fo(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,no),e.getVertexPosition(c,ro),e.getVertexPosition(l,io);let u=uo(e,t,n,r,no,ro,io,so);if(u){let e=new Z;ea.getBarycoord(so,no,ro,io,e),i&&(u.uv=ea.getInterpolatedAttribute(i,s,c,l,e,new jr)),a&&(u.uv1=ea.getInterpolatedAttribute(a,s,c,l,e,new jr)),o&&(u.normal=ea.getInterpolatedAttribute(o,s,c,l,e,new Z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Z,materialIndex:0};ea.getNormal(no,ro,io,t.normal),u.face=t,u.barycoord=e}return u}var po=class extends Xr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Mt,l=Mt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mo=class extends wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ho=new ni,go=new ni,_o=[],vo=new ta,yo=new ni,bo=new lo,xo=new ja,So=class extends lo{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,yo)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ta),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ho),vo.copy(e.boundingBox).applyMatrix4(ho),this.boundingBox.union(vo)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ja),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ho),xo.copy(e.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ho),go.multiplyMatrices(n,ho),bo.matrixWorld=go,bo.raycast(e,_o);for(let e=0,n=_o.length;e<n;e++){let n=_o[e];n.instanceId=i,n.object=this,t.push(n)}_o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new po(new Float32Array(r*this.count),r,this.count,nn,Wt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Co=new ja,wo=new jr(.5,.5),To=new Z,Eo=class{constructor(e=new Ua,t=new Ua,n=new Ua,r=new Ua,i=new Ua,a=new Ua){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Co.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Co.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Co)}intersectsSprite(e){return Co.center.set(0,0,0),Co.radius=.7071067811865476+wo.distanceTo(e.center),Co.applyMatrix4(e.matrixWorld),this.intersectsSphere(Co)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(To.x=r.normal.x>0?e.max.x:e.min.x,To.y=r.normal.y>0?e.max.y:e.min.y,To.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Do=new ni,Oo=class e{constructor(){this.coordinateSystem=sr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Do.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Eo),n[e].setFromProjectionMatrix(Do,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Eo),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ko=class extends Ga{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Li(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ao=new Z,jo=new Z,Mo=new ni,No=new Xa,Po=new ja,Fo=new Z,Io=new Z,Lo=class extends ki{constructor(e=new za,t=new ko){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ao.fromBufferAttribute(t,e-1),jo.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ao.distanceTo(jo);e.setAttribute(`lineDistance`,new Da(n,1))}else X(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Po.radius+=i,e.ray.intersectsSphere(Po)===!1)return;Mo.copy(r).invert(),No.copy(e.ray).applyMatrix4(Mo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ro(this,e,No,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ro(this,e,No,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ro(this,e,No,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ro(this,e,No,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ro(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ao.fromBufferAttribute(s,i),jo.fromBufferAttribute(s,a),n.distanceSqToSegment(Ao,jo,Fo,Io)>r)return;Fo.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Fo);if(!(c<t.near||c>t.far))return{distance:c,point:Io.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var zo=new Z,Bo=new Z,Vo=class extends Lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)zo.fromBufferAttribute(t,e),Bo.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+zo.distanceTo(Bo);e.setAttribute(`lineDistance`,new Da(n,1))}else X(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ho=class extends Xr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uo=class extends Xr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wo=class extends Xr{constructor(e,t,n=Ut,r,i,a,o=Mt,s=Mt,c,l=en,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Go=class extends Wo{constructor(e,t=Ut,n=301,r,i,a=Mt,o=Mt,s,c=en){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ko=class extends Xr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qo=class e extends za{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Da(c,3)),this.setAttribute(`normal`,new Da(l,3)),this.setAttribute(`uv`,new Da(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Jo=class e extends za{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Da(u,3)),this.setAttribute(`normal`,new Da(d,3)),this.setAttribute(`uv`,new Da(f,2));function _(){let a=new Z,_=new Z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new jr,m=new Z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yo=new Z,Xo=new Z,Zo=new Z,Qo=new ea,$o=class extends za{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(xr*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Qo;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Qo.getNormal(Zo),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Qo[c[e]],o=Qo[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Zo.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Zo.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Yo.fromBufferAttribute(a,t),Xo.fromBufferAttribute(a,n),d.push(Yo.x,Yo.y,Yo.z),d.push(Xo.x,Xo.y,Xo.z)}this.setAttribute(`position`,new Da(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},es=class e extends za{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Da(p,3)),this.setAttribute(`normal`,new Da(m,3)),this.setAttribute(`uv`,new Da(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ts=class e extends za{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Z,d=new Z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Da(p,3)),this.setAttribute(`normal`,new Da(m,3)),this.setAttribute(`uv`,new Da(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ns=class e extends za{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new Z,f=new Z,p=new Z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Da(c,3)),this.setAttribute(`normal`,new Da(l,3)),this.setAttribute(`uv`,new Da(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rs(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(as(i))i.isRenderTargetTexture?(X(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(as(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function is(e){let t={};for(let n=0;n<e.length;n++){let r=rs(e[n]);for(let e in r)t[e]=r[e]}return t}function as(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function os(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ss(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Br.workingColorSpace}var cs={clone:rs,merge:is},ls=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,us=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ds=class extends Ga{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ls,this.fragmentShader=us,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=os(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Li().setHex(r.value);break;case`v2`:this.uniforms[n].value=new jr().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Zr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Fr().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ni().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fs=class extends ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ps=class extends Ga{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Li(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Li(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new jr(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ms=class extends Ga{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Zn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hs=class extends Ga{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _s(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var vs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ys=class extends vs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jn,endingEnd:Jn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yn:i=e,o=2*t-n;break;case Xn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Yn:a=e,s=2*n-t;break;case Xn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},bs=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},xs=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ss=class extends vs{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ts(n,t,g,y,r);i[p]=Cs(x,o,_,b,m)}return i}};function Cs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ws(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ts(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Cs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ws(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Es=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_s(e.settings)&&(n.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ys(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ss(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wn:t=this.InterpolantFactoryMethodDiscrete;break;case Gn:t=this.InterpolantFactoryMethodLinear;break;case Kn:t=this.InterpolantFactoryMethodSmooth;break;case qn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return X(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wn;case this.InterpolantFactoryMethodLinear:return Gn;case this.InterpolantFactoryMethodSmooth:return Kn;case this.InterpolantFactoryMethodBezier:return qn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_s(this.settings)&&(Ds(this.settings.inTangents,e),Ds(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_s(this.settings)&&(Os(this.settings.inTangents,e),Os(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(hr(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(hr(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){hr(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){hr(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&lr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){hr(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Kn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,_s(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ds(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Os(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Es.prototype.ValueTypeName=``,Es.prototype.TimeBufferType=Float32Array,Es.prototype.ValueBufferType=Float32Array,Es.prototype.DefaultInterpolation=Gn;var ks=class extends Es{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName=`bool`,ks.prototype.ValueBufferType=Array,ks.prototype.DefaultInterpolation=Wn,ks.prototype.InterpolantFactoryMethodLinear=void 0,ks.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Es{constructor(e,t,n,r){super(e,t,n,r)}};As.prototype.ValueTypeName=`color`;var js=class extends Es{constructor(e,t,n,r){super(e,t,n,r)}};js.prototype.ValueTypeName=`number`;var Ms=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Mr.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ns=class extends Es{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ms(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName=`quaternion`,Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Es{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName=`string`,Ps.prototype.ValueBufferType=Array,Ps.prototype.DefaultInterpolation=Wn,Ps.prototype.InterpolantFactoryMethodLinear=void 0,Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends Es{constructor(e,t,n,r){super(e,t,n,r)}};Fs.prototype.ValueTypeName=`vector`;var Is=class extends ki{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Li(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ls=class extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ki.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Li(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rs=new ni,zs=new Z,Bs=new Z,Vs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jr(512,512),this.mapType=Rt,this.map=null,this.mapPass=null,this.matrix=new ni,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new jr(1,1),this._viewportCount=1,this._viewports=[new Zr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zs.setFromMatrixPosition(e.matrixWorld),t.position.copy(zs),Bs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Rs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Rs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Rs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hs=new Z,Us=new Mr,Ws=new Z,Gs=class extends ki{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ni,this.projectionMatrix=new ni,this.projectionMatrixInverse=new ni,this.coordinateSystem=sr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hs,Us,Ws),Ws.x===1&&Ws.y===1&&Ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hs,Us,Ws.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hs,Us,Ws),Ws.x===1&&Ws.y===1&&Ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hs,Us,Ws.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ks=new Z,qs=new jr,Js=new jr,Ys=class extends Gs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z),Ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ks.x,Ks.y).multiplyScalar(-e/Ks.z)}getViewSize(e,t){return this.getViewBounds(e,qs,Js),t.subVectors(Js,qs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=class extends Gs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zs=class extends Vs{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ki.DEFAULT_UP),this.updateMatrix(),this.target=new ki,this.shadow=new Zs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},$s=-90,ec=1,tc=class extends ki{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ys($s,ec,e,t);r.layers=this.layers,this.add(r);let i=new Ys($s,ec,e,t);i.layers=this.layers,this.add(i);let a=new Ys($s,ec,e,t);a.layers=this.layers,this.add(a);let o=new Ys($s,ec,e,t);o.layers=this.layers,this.add(o);let s=new Ys($s,ec,e,t);s.layers=this.layers,this.add(s);let c=new Ys($s,ec,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nc=class extends Ys{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ic.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ic(){this._document.hidden===!1&&this.reset()}var ac=`\\[\\]\\.:\\/`,oc=RegExp(`[\\[\\]\\.:\\/]`,`g`),sc=`[^\\[\\]\\.:\\/]`,cc=`[^`+ac.replace(`\\.`,``)+`]`,lc=`((?:WC+[\\/:])*)`.replace(`WC`,sc),uc=`(WCOD+)?`.replace(`WCOD`,cc),dc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sc),fc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sc),pc=RegExp(`^`+lc+uc+dc+fc+`$`),mc=[`material`,`materials`,`bones`,`map`],hc=class{constructor(e,t,n){let r=n||gc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(oc,``)}static parseTrackName(e){let t=pc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){X(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){hr(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){hr(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){hr(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){hr(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){hr(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){hr(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){hr(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){hr(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){hr(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){hr(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gc.Composite=hc,gc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gc.prototype.GetterByBindingType=[gc.prototype._getValue_direct,gc.prototype._getValue_array,gc.prototype._getValue_arrayElement,gc.prototype._getValue_toArray],gc.prototype.SetterByBindingTypeAndVersioning=[[gc.prototype._setValue_direct,gc.prototype._setValue_direct_setNeedsUpdate,gc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gc.prototype._setValue_array,gc.prototype._setValue_array_setNeedsUpdate,gc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gc.prototype._setValue_arrayElement,gc.prototype._setValue_arrayElement_setNeedsUpdate,gc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gc.prototype._setValue_fromArray,gc.prototype._setValue_fromArray_setNeedsUpdate,gc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _c=new ni,vc=class{constructor(e,t,n=0,r=1/0){this.ray=new Xa(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new pi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):hr(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return _c.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_c),this}intersectObject(e,t=!0,n=[]){return bc(e,this,n,t),n.sort(yc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)bc(e[r],this,n,t);return n.sort(yc),n}};function yc(e,t){return e.distance-t.distance}function bc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)bc(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function xc(e,t,n,r){let i=Sc(r);switch(n){case Zt:return e*t;case nn:case rn:return e*t/i.components*i.byteLength;case an:case on:return e*t*2/i.components*i.byteLength;case Qt:return e*t*3/i.components*i.byteLength;case $t:case sn:return e*t*4/i.components*i.byteLength;case cn:case ln:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case un:case dn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pn:case hn:return Math.max(e,16)*Math.max(t,8)/4;case fn:case mn:return Math.max(e,8)*Math.max(t,8)/2;case gn:case _n:case yn:case bn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vn:case xn:case Sn:case Cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Tn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case En:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Dn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case On:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case kn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case An:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case jn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Mn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Nn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Pn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Fn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case In:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ln:case Rn:case zn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Bn:case Vn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Hn:case Un:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Sc(e){switch(e){case Rt:case zt:return{byteLength:1,components:1};case Vt:case Bt:case Gt:return{byteLength:2,components:1};case Kt:case qt:return{byteLength:2,components:4};case Ut:case Ht:case Wt:return{byteLength:4,components:1};case Yt:case Xt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?X(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Cc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function wc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Tc={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Q={common:{diffuse:{value:new Li(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fr},alphaMap:{value:null},alphaMapTransform:{value:new Fr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fr}},envmap:{envMap:{value:null},envMapRotation:{value:new Fr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fr},normalScale:{value:new jr(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Li(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Li(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fr},alphaTest:{value:0},uvTransform:{value:new Fr}},sprite:{diffuse:{value:new Li(0xffffff)},opacity:{value:1},center:{value:new jr(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fr},alphaMap:{value:null},alphaMapTransform:{value:new Fr},alphaTest:{value:0}}},Ec={basic:{uniforms:is([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Tc.meshbasic_vert,fragmentShader:Tc.meshbasic_frag},lambert:{uniforms:is([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Li(0)},envMapIntensity:{value:1}}]),vertexShader:Tc.meshlambert_vert,fragmentShader:Tc.meshlambert_frag},phong:{uniforms:is([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Li(0)},specular:{value:new Li(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tc.meshphong_vert,fragmentShader:Tc.meshphong_frag},standard:{uniforms:is([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Li(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tc.meshphysical_vert,fragmentShader:Tc.meshphysical_frag},toon:{uniforms:is([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Li(0)}}]),vertexShader:Tc.meshtoon_vert,fragmentShader:Tc.meshtoon_frag},matcap:{uniforms:is([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Tc.meshmatcap_vert,fragmentShader:Tc.meshmatcap_frag},points:{uniforms:is([Q.points,Q.fog]),vertexShader:Tc.points_vert,fragmentShader:Tc.points_frag},dashed:{uniforms:is([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tc.linedashed_vert,fragmentShader:Tc.linedashed_frag},depth:{uniforms:is([Q.common,Q.displacementmap]),vertexShader:Tc.depth_vert,fragmentShader:Tc.depth_frag},normal:{uniforms:is([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Tc.meshnormal_vert,fragmentShader:Tc.meshnormal_frag},sprite:{uniforms:is([Q.sprite,Q.fog]),vertexShader:Tc.sprite_vert,fragmentShader:Tc.sprite_frag},background:{uniforms:{uvTransform:{value:new Fr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tc.background_vert,fragmentShader:Tc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fr}},vertexShader:Tc.backgroundCube_vert,fragmentShader:Tc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tc.cube_vert,fragmentShader:Tc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tc.equirect_vert,fragmentShader:Tc.equirect_frag},distance:{uniforms:is([Q.common,Q.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tc.distance_vert,fragmentShader:Tc.distance_frag},shadow:{uniforms:is([Q.lights,Q.fog,{color:{value:new Li(0)},opacity:{value:1}}]),vertexShader:Tc.shadow_vert,fragmentShader:Tc.shadow_frag}};Ec.physical={uniforms:is([Ec.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fr},clearcoatNormalScale:{value:new jr(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fr},sheen:{value:0},sheenColor:{value:new Li(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fr},transmissionSamplerSize:{value:new jr},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fr},attenuationDistance:{value:0},attenuationColor:{value:new Li(0)},specularColor:{value:new Li(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fr},anisotropyVector:{value:new jr},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fr}}]),vertexShader:Tc.meshphysical_vert,fragmentShader:Tc.meshphysical_frag};var Dc={r:0,b:0,g:0},Oc=new ni,kc=new Fr;kc.set(-1,0,0,0,1,0,0,0,1);function Ac(e,t,n,r,i,a){let o=new Li(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new lo(new qo(1,1,1),new ds({name:`BackgroundCubeMaterial`,uniforms:rs(Ec.backgroundCube.uniforms),vertexShader:Ec.backgroundCube.vertexShader,fragmentShader:Ec.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Oc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kc),l.material.toneMapped=Br.getTransfer(i.colorSpace)!==nr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new lo(new es(2,2),new ds({name:`BackgroundMaterial`,uniforms:rs(Ec.background.uniforms),vertexShader:Ec.background.vertexShader,fragmentShader:Ec.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Br.getTransfer(i.colorSpace)!==nr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Dc,ss(e)),n.buffers.color.setClear(Dc.r,Dc.g,Dc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function jc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Mc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Nc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(X(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&X(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&X(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Pc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ua,s=new Fr,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Fc=class extends $r{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ho(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qo(5,5,5),i=new ds({name:`CubemapFromEquirect`,uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new lo(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ft),new tc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ic=256,Lc=3,Rc=20,zc=256,Bc=16,Vc=3,Hc=new Z,Uc=new Li,Wc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tc(1,10,null),this._boxMesh=new lo(new qo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Hc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Uc));let h=new tc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ic,Dr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ic:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gc(e,!1,!1),n=Math.log2(e)-Lc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qc(),this._integrationMaterial=Jc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Bc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Vc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(zc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Yc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Gc(e,t,n){return new Fc(e,{minFilter:Lt,generateMipmaps:t,type:Gt,colorSpace:er,depthBuffer:n})}function Kc(e,t,n){return new ds({name:e,uniforms:t,vertexShader:Tc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function qc(){return Kc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zc}u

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
	`)}function Jc(){return Kc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bc}},`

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
	`)}function Yc(){return Kc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rc}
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
	`)}function Xc(){return Kc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Zc(){return Kc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Fc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Wc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Wc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function $c(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&gr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function el(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function tl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:hr(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function rl(e,t,n){let r=new WeakMap,i=new Zr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ei(h,p,m,u);g.type=Wt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new jr(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function il(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var al={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ol(e,t,n,r,i,a){let o=new $r(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new za;u.setAttribute(`position`,new Da([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Da([0,2,0,0,2,0],2));let d=new fs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new lo(u,d),p=new Xs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new $r(t,n,{type:Gt,depthBuffer:!1,stencilBuffer:!1}),c=new $r(t,n,{type:Gt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Wo(t,n),a===!0&&(l.format=tn,l.type=Jt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Br.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=al[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var sl=new Xr,cl=new Wo(1,1),ll=new Go(1),ul=new ei,dl=new ti,fl=new Ho,pl=[],ml=[],hl=new Float32Array(16),gl=new Float32Array(9),_l=new Float32Array(4);function vl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=pl[i];if(a===void 0&&(a=new Float32Array(i),pl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function yl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function bl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xl(e,t){let n=ml[t];n===void 0&&(n=new Int32Array(t),ml[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yl(n,t))return;e.uniform2fv(this.addr,t),bl(n,t)}}function wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yl(n,t))return;e.uniform3fv(this.addr,t),bl(n,t)}}function Tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yl(n,t))return;e.uniform4fv(this.addr,t),bl(n,t)}}function El(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bl(n,t)}else{if(yl(n,r))return;_l.set(r),e.uniformMatrix2fv(this.addr,!1,_l),bl(n,r)}}function Dl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bl(n,t)}else{if(yl(n,r))return;gl.set(r),e.uniformMatrix3fv(this.addr,!1,gl),bl(n,r)}}function Ol(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bl(n,t)}else{if(yl(n,r))return;hl.set(r),e.uniformMatrix4fv(this.addr,!1,hl),bl(n,r)}}function kl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yl(n,t))return;e.uniform2iv(this.addr,t),bl(n,t)}}function jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yl(n,t))return;e.uniform3iv(this.addr,t),bl(n,t)}}function Ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yl(n,t))return;e.uniform4iv(this.addr,t),bl(n,t)}}function Nl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Pl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yl(n,t))return;e.uniform2uiv(this.addr,t),bl(n,t)}}function Fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yl(n,t))return;e.uniform3uiv(this.addr,t),bl(n,t)}}function Il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yl(n,t))return;e.uniform4uiv(this.addr,t),bl(n,t)}}function Ll(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Ll(cl):sl,n.setTexture2D(t||a,i)}function zl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||dl,i)}function Bl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Ll(ll):fl,n.setTextureCube(t||a,i)}function Vl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ul,i)}function Hl(e){switch(e){case 5126:return Sl;case 35664:return Cl;case 35665:return wl;case 35666:return Tl;case 35674:return El;case 35675:return Dl;case 35676:return Ol;case 5124:case 35670:return kl;case 35667:case 35671:return Al;case 35668:case 35672:return jl;case 35669:case 35673:return Ml;case 5125:return Nl;case 36294:return Pl;case 36295:return Fl;case 36296:return Il;case 35678:case 36198:case 36298:case 36306:case 35682:return Rl;case 35679:case 36299:case 36307:return zl;case 35680:case 36300:case 36308:case 36293:return Bl;case 36289:case 36303:case 36311:case 36292:return Vl}}function Ul(e,t){e.uniform1fv(this.addr,t)}function Wl(e,t){let n=vl(t,this.size,2);e.uniform2fv(this.addr,n)}function Gl(e,t){let n=vl(t,this.size,3);e.uniform3fv(this.addr,n)}function Kl(e,t){let n=vl(t,this.size,4);e.uniform4fv(this.addr,n)}function ql(e,t){let n=vl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Jl(e,t){let n=vl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Yl(e,t){let n=vl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Xl(e,t){e.uniform1iv(this.addr,t)}function Zl(e,t){e.uniform2iv(this.addr,t)}function Ql(e,t){e.uniform3iv(this.addr,t)}function $l(e,t){e.uniform4iv(this.addr,t)}function eu(e,t){e.uniform1uiv(this.addr,t)}function tu(e,t){e.uniform2uiv(this.addr,t)}function nu(e,t){e.uniform3uiv(this.addr,t)}function ru(e,t){e.uniform4uiv(this.addr,t)}function iu(e,t,n){let r=this.cache,i=t.length,a=xl(n,i);yl(r,a)||(e.uniform1iv(this.addr,a),bl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ll(cl):sl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function au(e,t,n){let r=this.cache,i=t.length,a=xl(n,i);yl(r,a)||(e.uniform1iv(this.addr,a),bl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||dl,a[e])}function ou(e,t,n){let r=this.cache,i=t.length,a=xl(n,i);yl(r,a)||(e.uniform1iv(this.addr,a),bl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Ll(ll):fl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function su(e,t,n){let r=this.cache,i=t.length,a=xl(n,i);yl(r,a)||(e.uniform1iv(this.addr,a),bl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ul,a[e])}function cu(e){switch(e){case 5126:return Ul;case 35664:return Wl;case 35665:return Gl;case 35666:return Kl;case 35674:return ql;case 35675:return Jl;case 35676:return Yl;case 5124:case 35670:return Xl;case 35667:case 35671:return Zl;case 35668:case 35672:return Ql;case 35669:case 35673:return $l;case 5125:return eu;case 36294:return tu;case 36295:return nu;case 36296:return ru;case 35678:case 36198:case 36298:case 36306:case 35682:return iu;case 35679:case 36299:case 36307:return au;case 35680:case 36300:case 36308:case 36293:return ou;case 36289:case 36303:case 36311:case 36292:return su}}var lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hl(t.type)}},uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cu(t.type)}},du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function pu(e,t){e.seq.push(t),e.map[t.id]=t}function mu(e,t,n){let r=e.name,i=r.length;for(fu.lastIndex=0;;){let a=fu.exec(r),o=fu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){pu(n,l===void 0?new lu(s,e,t):new uu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new du(s),pu(n,e)),n=e}}}var hu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);mu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function gu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var _u=37297,vu=0;function yu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var bu=new Fr;function xu(e){Br._getMatrix(bu,Br.workingColorSpace,e);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(Br.getTransfer(e)){case tr:return[t,`LinearTransferOETF`];case nr:return[t,`sRGBTransferOETF`];default:return X(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Su(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+yu(e.getShaderSource(t),r)}return i}function Cu(e,t){let n=xu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var wu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Tu(e,t){let n=wu[t];return n===void 0?(X(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Eu=new Z;function Du(){return Br.getLuminanceCoefficients(Eu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Eu.x.toFixed(4)}, ${Eu.y.toFixed(4)}, ${Eu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ou(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ju).join(`
`)}function ku(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Au(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ju(e){return e!==``}function Mu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(e){return e.replace(Pu,Iu)}function Iu(e,t){let n=Tc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Fu(n)}var Lu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(e){return e.replace(Lu,zu)}function zu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Bu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Vu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Hu(e){return Vu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Uu={302:`ENVMAP_MODE_REFRACTION`};function Wu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Uu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Gu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ku(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Gu[e.combine]||`ENVMAP_BLENDING_NONE`}function qu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Hu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Wu(n),d=Ku(n),f=Ou(n),p=ku(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ju).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ju).join(`
`),g.length>0&&(g+=`
`)):(h=[Bu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ju).join(`
`),g=[Bu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Tc.tonemapping_pars_fragment,n.toneMapping===0?``:Tu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Tc.colorspace_pars_fragment,Cu(`linearToOutputTexel`,n.outputColorSpace),Du(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ju).join(`
`)),o=Fu(o),o=Mu(o,n),o=Nu(o,n),s=Fu(s),s=Mu(s,n),s=Nu(s,n),o=Ru(o),s=Ru(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=gu(i,i.VERTEX_SHADER,v),x=gu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Su(i,b,`vertex`),n=Su(i,x,`fragment`);hr(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):X(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new hu(i,m),w=Au(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,_u)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ju=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xu(e),t.set(e,n)),n}},Xu=class{constructor(e){this.id=Ju++,this.code=e,this.usedTimes=0}};function Zu(e){return e===1030||e===37490||e===36285}function Qu(e,t,n,r,i,a){let o=new pi,s=new Yu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&X(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ec[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ie=!!i.displacementMap,R=!!i.emissiveMap,z=!!i.metalnessMap,B=!!i.roughnessMap,ae=i.anisotropy>0,V=i.clearcoat>0,oe=i.diffuseRoughness>0,se=i.dispersion>0,H=i.retroreflectivity>0,U=i.iridescence>0,ce=i.sheen>0,le=i.transmission>0,ue=ae&&!!i.anisotropyMap,W=V&&!!i.clearcoatMap,de=V&&!!i.clearcoatNormalMap,fe=V&&!!i.clearcoatRoughnessMap,pe=oe&&!!i.diffuseRoughnessMap,G=U&&!!i.iridescenceMap,me=U&&!!i.iridescenceThicknessMap,he=ce&&!!i.sheenColorMap,ge=ce&&!!i.sheenRoughnessMap,K=!!i.specularMap,_e=!!i.specularColorMap,q=!!i.specularIntensityMap,J=le&&!!i.transmissionMap,ve=le&&!!i.thicknessMap,ye=!!i.gradientMap,be=!!i.alphaMap,xe=i.alphaTest>0,Se=!!i.alphaHash,Ce=!!i.extensions,we=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(we=e.toneMapping);let Te=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ee={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Br.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?Te.length-1:null,envMapSize:ee?Te[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:L,displacementMap:ie,emissiveMap:R,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&Zu(i.normalMap.format),metalnessMap:z,roughnessMap:B,anisotropy:ae,anisotropyMap:ue,clearcoat:V,clearcoatMap:W,clearcoatNormalMap:de,clearcoatRoughnessMap:fe,diffuseRoughness:oe,diffuseRoughnessMap:pe,dispersion:se,retroreflection:H,iridescence:U,iridescenceMap:G,iridescenceThicknessMap:me,sheen:ce,sheenColorMap:he,sheenRoughnessMap:ge,specularMap:K,specularColorMap:_e,specularIntensityMap:q,transmission:le,transmissionMap:J,thicknessMap:ve,gradientMap:ye,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:be,alphaTest:xe,alphaHash:Se,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:R&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:B&&p(i.roughnessMap.channel),anisotropyMapUv:ue&&p(i.anisotropyMap.channel),clearcoatMapUv:W&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:de&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:G&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ge&&p(i.sheenRoughnessMap.channel),specularMapUv:K&&p(i.specularMap.channel),specularColorMapUv:_e&&p(i.specularColorMap.channel),specularIntensityMapUv:q&&p(i.specularIntensityMap.channel),transmissionMapUv:J&&p(i.transmissionMap.channel),thicknessMapUv:ve&&p(i.thicknessMap.channel),alphaMapUv:be&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(L||ae),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||be),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:we,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Br.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&Br.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ce&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ce&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ec[t];n=cs.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new qu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function $u(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ed(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function td(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ed),r.length>1&&r.sort(t||td),i.length>1&&i.sort(t||td)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function rd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new nd,e.set(t,[i])):n>=r.length?(i=new nd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function id(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new Li};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new Li,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new Li,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new Li,groundColor:new Li};break;case`RectAreaLight`:n={color:new Li,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}function ad(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jr};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jr,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var od=0;function sd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cd(e){let t=new id,n=ad(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Z);let i=new Z,a=new ni,o=new ni;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(sd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=od++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ld(e){let t=new cd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function ud(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ld(e),t.set(n,[a])):r>=i.length?(a=new ld(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var dd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fd=`uniform sampler2D shadow_pass;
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
}`,pd=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],md=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],hd=new ni,gd=new Z,_d=new Z;function vd(e,t,n){let r=new Eo,i=new jr,a=new jr,o=new Zr,s=new ms,c=new hs,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jr},radius:{value:4}},vertexShader:dd,fragmentShader:fd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new za;m.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new lo(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(X(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){X(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){X(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new $r(i.x,i.y,{format:an,type:Gt,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Wo(i.x,i.y,Wt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=en,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Mt,d.map.depthTexture.magFilter=Mt}else l.isPointLight?(d.map=new Fc(i.x),d.map.depthTexture=new Go(i.x,Ut)):(d.map=new $r(i.x,i.y),d.map.depthTexture=new Wo(i.x,i.y,Ut)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=en,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ft,d.map.depthTexture.magFilter=Ft):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Mt,d.map.depthTexture.magFilter=Mt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gd.setFromMatrixPosition(l.matrixWorld),e.position.copy(gd),_d.copy(e.position),_d.add(pd[t]),e.up.copy(md[t]),e.lookAt(_d),e.updateMatrixWorld(),n.makeTranslation(-gd.x,-gd.y,-gd.z),hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(hd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new $r(i.x,i.y,{format:an,type:Gt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yd(e,t){function n(){let t=!1,n=new Zr,r=null,i=new Zr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Li(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Zr().fromArray(te),L=new Zr().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),z(e.DEPTH_TEST),o.setFunc(3),le(!1),ue(1),z(e.CULL_FACE),U(0);function z(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function B(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ae(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function V(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function oe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let H={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function U(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(B(e.BLEND),g=!1);else if(g===!1&&(z(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:hr(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:hr(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:hr(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:hr(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(se[n],se[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(H[r],H[i],H[o],H[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ce(t,n){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let r=t.side===1;n&&(r=!r),le(r),t.blending===1&&t.transparent===!1?U(0):U(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)}function le(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ue(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function W(t){t!==k&&(N&&e.lineWidth(t),k=t)}function de(t,n,r){t?(z(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):B(e.POLYGON_OFFSET_FILL)}function fe(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)}function pe(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function G(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)}function me(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function he(){try{e.compressedTexImage2D(...arguments)}catch(e){hr(`WebGLState:`,e)}}function ge(){try{e.compressedTexImage3D(...arguments)}catch(e){hr(`WebGLState:`,e)}}function K(){try{e.texSubImage2D(...arguments)}catch(e){hr(`WebGLState:`,e)}}function _e(){try{e.texSubImage3D(...arguments)}catch(e){hr(`WebGLState:`,e)}}function q(){try{e.compressedTexSubImage2D(...arguments)}catch(e){hr(`WebGLState:`,e)}}function J(){try{e.compressedTexSubImage3D(...arguments)}catch(e){hr(`WebGLState:`,e)}}function ve(){try{e.texStorage2D(...arguments)}catch(e){hr(`WebGLState:`,e)}}function ye(){try{e.texStorage3D(...arguments)}catch(e){hr(`WebGLState:`,e)}}function be(){try{e.texImage2D(...arguments)}catch(e){hr(`WebGLState:`,e)}}function xe(){try{e.texImage3D(...arguments)}catch(e){hr(`WebGLState:`,e)}}function Se(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ce(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function we(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Te(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))}function Ee(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function De(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Li(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:z,disable:B,bindFramebuffer:ae,drawBuffers:V,useProgram:oe,setBlending:U,setMaterial:ce,setFlipSided:le,setCullFace:ue,setLineWidth:W,setPolygonOffset:de,setScissorTest:fe,activeTexture:pe,bindTexture:G,unbindTexture:me,compressedTexImage2D:he,compressedTexImage3D:ge,texImage2D:be,texImage3D:xe,pixelStorei:Ce,getParameter:Se,updateUBOMapping:Ee,uniformBlockBinding:De,texStorage2D:ve,texStorage3D:ye,texSubImage2D:K,texSubImage3D:_e,compressedTexSubImage2D:q,compressedTexSubImage3D:J,scissor:we,viewport:Te,reset:Oe}}function bd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new jr,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ur(`canvas`)}function v(e,t,n){let r=1,i=de(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),X(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&X(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];X(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||X(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tr:Br.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,X(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&ue(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)X(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)X(`WebGLRenderer: Texture marked for update but image is incomplete`);else{B(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[kt]:e.REPEAT,[At]:e.CLAMP_TO_EDGE,[jt]:e.MIRRORED_REPEAT},ne={[Mt]:e.NEAREST,[Nt]:e.NEAREST_MIPMAP_NEAREST,[Pt]:e.NEAREST_MIPMAP_LINEAR,[Ft]:e.LINEAR,[It]:e.LINEAR_MIPMAP_NEAREST,[Lt]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&X(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function z(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=R(n.start,r.width,4),c=R(t.start,r.width,4);n.start<=i+1&&a===c&&R(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function B(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Br.getPrimaries(Br.workingColorSpace),r=o.colorSpace===``?null:Br.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=W(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);L(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===tn,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&z(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=xc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else X(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?X(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=xc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=de(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=de(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Br.getPrimaries(Br.workingColorSpace),r=o.colorSpace===``?null:Br.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=W(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);L(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===tn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?X(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=de(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function V(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),le(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;le(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);le(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)le(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)le(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function H(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let U=[];function ce(e){return Math.min(i.maxSamples,e.samples)}function le(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ue(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function W(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Br.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&X(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):hr(`WebGLTextures: Unsupported texture color space:`,n)),t}function de(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&X(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?B(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?B(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&V(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&H(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&le(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)V(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else V(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),L(c,a),V(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),L(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)V(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else V(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&H(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(le(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(U.length=0,U.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&U.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,U))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=V,this.useMultisampledRTT=le,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function xd(e,t){function n(n,r=``){let i,a=Br.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Sd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cd=`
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

}`,wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ds({vertexShader:Sd,fragmentShader:Cd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lo(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Td=class extends yr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new wd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new jr,C=null,w=null,T=new Ys;T.viewport=new Zr;let E=new Ys;E.viewport=new Zr;let D=[T,E],O=new nc,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Mi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Mi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Mi,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&X(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&X(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?tn:en,a=_.stencil?Jt:Ut);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new $r(d.textureWidth,d.textureHeight,{format:$t,type:Rt,depthTexture:new Wo(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $r(f.framebufferWidth,f.framebufferHeight,{format:$t,type:Rt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Sr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function ee(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ys,o.layers.enable(n),o.viewport=new Zr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ko,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let te=new Cc;te.setAnimationLoop(ee),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Ed=new ni,Dd=new Fr;Dd.set(-1,0,0,0,1,0,0,0,1);function Od(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ss(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ed.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Dd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function kd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?X(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):X(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ad=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jd=null;function Md(){return jd===null&&(jd=new po(Ad,16,16,an,Gt),jd.name=`DFG_LUT`,jd.minFilter=Ft,jd.magFilter=Ft,jd.wrapS=At,jd.wrapT=At,jd.generateMipmaps=!1,jd.needsUpdate=!0),jd}var Nd=class{constructor(e={}){let{canvas:t=dr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Rt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([sn,on,rn]),g=new Set([Rt,Ut,Vt,Jt,Kt,qt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=$n;let j=0,M=0,N=null,P=-1,F=null,I=new Zr,ee=new Zr,te=null,ne=new Li(0),re=0,L=t.width,ie=t.height,R=1,z=null,B=null,ae=new Zr(0,0,L,ie),V=new Zr(0,0,L,ie),oe=!1,se=new Eo,H=new Oo,U=!1,ce=!1,le=new ni,ue=new Z,W=new Zr,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function pe(){return N===null?R:1}let G=n;function me(e,n){return t.getContext(e,n)}let he,ge,K,_e,q,J,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Le,!1),t.addEventListener(`webglcontextrestored`,Re,!1),t.addEventListener(`webglcontextcreationerror`,ze,!1),G===null){let t=`webgl2`;if(G=me(t,e),G===null)throw me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Fe()}catch(e){throw t.removeEventListener(`webglcontextlost`,Le,!1),t.removeEventListener(`webglcontextrestored`,Re,!1),t.removeEventListener(`webglcontextcreationerror`,ze,!1),hr(`WebGLRenderer: `+e.message),e}function Fe(){he=new $c(G),he.init(),Me=new xd(G,he),ge=new Nc(G,he,e,Me),K=new yd(G,he),ge.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),O=G.createFramebuffer(),k=G.createFramebuffer(),A=G.createFramebuffer(),_e=new nl(G),q=new $u,J=new bd(G,he,K,q,ge,Me,_e),ve=new Qc(T),ye=new wc(G),Ne=new jc(G,ye),be=new el(G,ye,_e,Ne),xe=new il(G,be,ye,Ne,_e),ke=new rl(G,ge,J),Ee=new Pc(q),Se=new Qu(T,ve,he,ge,Ne,Ee),Ce=new Od(T,q),we=new rd,Te=new ud(he),Oe=new Ac(T,ve,K,xe,p,s),De=new vd(T,xe,ge),Pe=new kd(G,_e,ge,K),Ae=new Mc(G,he,_e),je=new tl(G,he,_e),_e.programs=Se.programs,T.capabilities=ge,T.extensions=he,T.properties=q,T.renderLists=we,T.shadowMap=De,T.state=K,T.info=_e}m!==1009&&(w=new ol(m,t.width,t.height,o,r,i));let Ie=new Td(T,G);this.xr=Ie,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let e=he.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=he.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(e){e!==void 0&&(R=e,this.setSize(L,ie,!1))},this.getSize=function(e){return e.set(L,ie)},this.setSize=function(e,n,r=!0){Ie.isPresenting?X(`WebGLRenderer: Can't change size while VR device is presenting.`):(L=e,ie=n,t.width=Math.floor(e*R),t.height=Math.floor(n*R),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(L*R,ie*R).floor()},this.setDrawingBufferSize=function(e,n,r){L=e,ie=n,R=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)hr(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){X(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),K.viewport(I.copy(ae).multiplyScalar(pe()).round())},this.getScissor=function(e){return e.copy(V)},this.setScissor=function(e,t,n,r){e.isVector4?V.set(e.x,e.y,e.z,e.w):V.set(e,t,n,r),K.scissor(ee.copy(V).multiplyScalar(pe()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(e){K.setScissorTest(oe=e)},this.setOpaqueSort=function(e){z=e},this.setTransparentSort=function(e){B=e},this.getClearColor=function(e){return e.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Oe.getClearColor(),r=Oe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,G.clearBufferuiv(G.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,G.clearBufferiv(G.COLOR,0,v))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Le,!1),t.removeEventListener(`webglcontextrestored`,Re,!1),t.removeEventListener(`webglcontextcreationerror`,ze,!1),Oe.dispose(),we.dispose(),Te.dispose(),J.dispose(),q.dispose(),ve.dispose(),xe.dispose(),be.dispose(),Ne.dispose(),Pe.dispose(),Se.dispose(),Ie.dispose(),Ie.removeEventListener(`sessionstart`,Ke),Ie.removeEventListener(`sessionend`,qe),Je.stop()};function Le(e){e.preventDefault(),pr(`WebGLRenderer: Context Lost.`),E=!0}function Re(){pr(`WebGLRenderer: Context Restored.`),E=!1;let e=_e.autoReset,t=De.enabled,n=De.autoUpdate,r=De.needsUpdate,i=De.type;Fe(),_e.autoReset=e,De.enabled=t,De.autoUpdate=n,De.needsUpdate=r,De.type=i}function ze(e){hr(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Be(e){let t=e.target;t.removeEventListener(`dispose`,Be),Ve(t)}function Ve(e){He(e),q.remove(e)}function He(e){let t=q.get(e).programs;t!==void 0&&(t.forEach(function(e){Se.releaseProgram(e)}),e.isShaderMaterial&&Se.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=de);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=it(e,t,n,r,i);K.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ne.setup(i,r,s,n,c);let h,g=Ae;if(c!==null&&(h=ye.get(c),g=je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(K.setLineWidth(r.wireframeLinewidth*pe()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),K.setLineWidth(e*pe()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(he.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ye.get(c).bytesPerElement:1,o=q.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(G,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ue(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),U===!0&&Ee.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,et(e,t,r),e.side=0,e.needsUpdate=!0,et(e,t,r),e.side=2):et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Te.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ce=this.localClippingEnabled,U=Ee.init(this.clippingPlanes,ce),U===!0&&Ee.setGlobalState(this.clippingPlanes,t),D!==null&&De.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ue(o,n,t,e),r.add(o)}else Ue(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=q.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}he.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let We=null;function Ge(e){We&&We(e)}function Ke(){Je.stop()}function qe(){Je.start()}let Je=new Cc;Je.setAnimationLoop(Ge),typeof self<`u`&&Je.setContext(self),this.setAnimationLoop=function(e){We=e,Ie.setAnimationLoop(e),e===null?Je.stop():Je.start()},Ie.addEventListener(`sessionstart`,Ke),Ie.addEventListener(`sessionend`,qe),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){hr(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Ie.enabled===!0&&Ie.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(t),t=Ie.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Te.get(e,C.length),x.init(t),x.state.textureUnits=J.getTextureUnits(),C.push(x),le.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?H.setFromArrayCamera(t):se.setFromProjectionMatrix(le,sr,t.reversedDepth),ce=this.localClippingEnabled,U=Ee.init(this.clippingPlanes,ce),b=we.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Ye(e,t,-1/0,T.sortObjects)}Ye(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(z,B),fe=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,fe&&Oe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),U===!0&&Ee.beginShadows();let i=x.state.shadowsArray;if(De.render(i,e,t),U===!0&&Ee.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ze(n,r,e,i[t]);fe&&Oe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Xe(b,e,n,n.viewport)}}else r.length>0&&Ze(n,r,e,t),fe&&Oe.render(e),Xe(b,e,t)}N!==null&&M===0&&(J.updateMultisampleRenderTarget(N),J.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ne.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],J.setTextureUnits(x.state.textureUnits),U===!0&&Ee.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Ye(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?H:se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&W.setFromMatrixPosition(e.matrixWorld).applyMatrix4(le);let i=xe.update(e),a=e.material;a.visible&&b.push(e,i,a,n,W.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?H:se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),W.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),W.copy(e.boundingSphere.center)),W.applyMatrix4(e.matrixWorld).applyMatrix4(le)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,W.z,s,t)}}else a.visible&&b.push(e,i,a,n,W.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ye(i[e],t,n,r)}function Xe(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),U===!0&&Ee.setGlobalState(T.clippingPlanes,n),r&&K.viewport(I.copy(r)),i.length>0&&Qe(i,t,n),a.length>0&&Qe(a,t,n),o.length>0&&Qe(o,t,n),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ze(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=he.has(`EXT_color_buffer_half_float`)||he.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new $r(1,1,{generateMipmaps:!0,type:e?Gt:Rt,minFilter:Lt,samples:Math.max(4,ge.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Br.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),re=T.getClearAlpha(),re<1&&T.setClearColor(0xffffff,.5),T.clear(),fe&&Oe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),U===!0&&Ee.setGlobalState(T.clippingPlanes,r),Qe(e,n,r),J.updateMultisampleRenderTarget(a),J.updateRenderTargetMipmap(a),he.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Y(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(J.updateMultisampleRenderTarget(a),J.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Qe(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Y(o,t,n,s,l,c)}}function Y(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function $e(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function et(e,t,n){t.isScene!==!0&&(t=de);let r=q.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Se.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Se.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Be),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rt(e,s),d}else s.uniforms=Se.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Se.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ee.uniform),rt(e,s),r.needsLights=ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=$e(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tt(e,t,n,r,i){let a=q.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=hu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rt(e,t){let n=q.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function it(e,t,n,r,i){t.isScene!==!0&&(t=de),J.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Br.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=q.get(r),b=x.state.lights;if(U===!0&&(ce===!0||e!==F)){let t=e===F&&r.id===P;Ee.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ee.numPlanes||v.numIntersection!==Ee.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===$e(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?tt(r,t,i,s,h):et(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(K.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){K.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(G,`projectionMatrix`,e.projectionMatrix),A.setValue(G,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(G,ue.setFromMatrixPosition(e.matrixWorld)),ge.logarithmicDepthBuffer&&A.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(G,`sunShadowMap`,b.state.sunShadowMap,J),b.state.directionalShadowMap.length>0&&A.setValue(G,`directionalShadowMap`,b.state.directionalShadowMap,J),b.state.spotShadowMap.length>0&&A.setValue(G,`spotShadowMap`,b.state.spotShadowMap,J),b.state.pointShadowMap.length>0&&A.setValue(G,`pointShadowMap`,b.state.pointShadowMap,J)),i.isSkinnedMesh){A.setOptional(G,i,`bindMatrix`),A.setOptional(G,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(G,`boneTexture`,e.boneTexture,J))}i.isBatchedMesh&&(A.setOptional(G,i,`batchingTexture`),A.setValue(G,`batchingTexture`,i._matricesTexture,J),A.setOptional(G,i,`batchingIdTexture`),A.setValue(G,`batchingIdTexture`,i._indirectTexture,J),A.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(G,`batchingColorTexture`,i._colorsTexture,J));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ke.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Md()),O){if(A.setValue(G,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&at(j,k),a&&r.fog===!0&&Ce.refreshFogUniforms(j,a),Ce.refreshMaterialUniforms(j,r,R,ie,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}hu.upload(G,nt(v),j,J)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(hu.upload(G,nt(v),j,J),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(G,`center`,i.center),A.setValue(G,`modelViewMatrix`,i.modelViewMatrix),A.setValue(G,`normalMatrix`,i.normalMatrix),A.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Pe.update(n,w),Pe.bind(n,w)}}return w}function at(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=q.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),q.get(e.texture).__webglTexture=t,q.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=q.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=q.get(e);if(o.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest,K.viewport(I),K.scissor(ee),K.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)J.setupRenderTarget(e);else if(o.__hasExternalTextures)J.rebindTextures(e,q.get(e.texture).__webglTexture,q.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&q.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);J.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=q.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&J.useMultisampledRTT(e)===!1?q.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest}else I.copy(ae).multiplyScalar(R).floor(),ee.copy(V).multiplyScalar(R).floor(),te=oe;if(n!==0&&(r=O),K.bindFramebuffer(G.FRAMEBUFFER,r)&&K.drawBuffers(e,r),K.viewport(I),K.scissor(ee),K.setScissorTest(te),i){let r=q.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=q.get(e.textures[t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=q.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t.__webglTexture,n)}P=-1};function st(e){let t=q.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ge.textureFormatReadable(e.format),t.__typeReadable=ge.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){hr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){K.bindFramebuffer(G.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let u=st(o);if(u.__formatReadable===!1){hr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){hr(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&G.readPixels(t,n,r,i,Me.convert(c),Me.convert(l),a)}finally{let e=N===null?null:q.get(N).__webglFramebuffer;K.bindFramebuffer(G.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){K.bindFramebuffer(G.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let d=st(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.bufferData(G.PIXEL_PACK_BUFFER,a.byteLength,G.STREAM_READ),G.readPixels(t,n,r,i,Me.convert(l),Me.convert(u),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let p=N===null?null:q.get(N).__webglFramebuffer;K.bindFramebuffer(G.FRAMEBUFFER,p);let m=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await _r(G,m,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,a),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(f),G.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;J.setTexture2D(e,0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),K.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Me.convert(t.format),_=Me.convert(t.type),v;t.isData3DTexture?(J.setTexture3D(t,0),v=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(J.setTexture2DArray(t,0),v=G.TEXTURE_2D_ARRAY):(J.setTexture2D(t,0),v=G.TEXTURE_2D),K.activeTexture(G.TEXTURE0),K.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),K.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),K.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);let y=K.getParameter(G.UNPACK_ROW_LENGTH),b=K.getParameter(G.UNPACK_IMAGE_HEIGHT),x=K.getParameter(G.UNPACK_SKIP_PIXELS),S=K.getParameter(G.UNPACK_SKIP_ROWS),C=K.getParameter(G.UNPACK_SKIP_IMAGES);K.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),K.pixelStorei(G.UNPACK_SKIP_PIXELS,l),K.pixelStorei(G.UNPACK_SKIP_ROWS,u),K.pixelStorei(G.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=q.get(e),r=q.get(t),h=q.get(n.__renderTarget),g=q.get(r.__renderTarget);K.bindFramebuffer(G.READ_FRAMEBUFFER,h.__webglFramebuffer),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(e).__webglTexture,i,d+n),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(t).__webglTexture,a,m+n)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||q.has(e)){let n=q.get(e),r=q.get(t);K.bindFramebuffer(G.READ_FRAMEBUFFER,k),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,n.__webglTexture,i),T?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,r.__webglTexture,a),i===0?T?G.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):G.copyTexSubImage2D(v,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h);K.pixelStorei(G.UNPACK_ROW_LENGTH,y),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b),K.pixelStorei(G.UNPACK_SKIP_PIXELS,x),K.pixelStorei(G.UNPACK_SKIP_ROWS,S),K.pixelStorei(G.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(v),K.unbindTexture()},this.initRenderTarget=function(e){q.get(e).__webglFramebuffer===void 0&&J.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?J.setTextureCube(e,0):e.isData3DTexture?J.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?J.setTexture2DArray(e,0):J.setTexture2D(e,0),K.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,K.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Br._getDrawingBufferColorSpace(e),t.unpackColorSpace=Br._getUnpackColorSpace()}},Pd=1e12;function Fd(e,t,n,r,i,a,o){for(let a=0;a<r;a++)i[a]=e[t+a*n];let s=0;a[0]=0,o[0]=-1/0,o[1]=1/0;for(let e=1;e<r;e++){let t;do{let n=a[s];t=(i[e]-i[n]+e*e-n*n)/(2*(e-n))}while(t<=o[s]&&--s>-1);s++,a[s]=e,o[s]=t,o[s+1]=1/0}for(let s=0,c=0;s<r;s++){for(;o[c+1]<s;)c++;e[t+s*n]=(s-a[c])**2+i[a[c]]}}function Id(e,t,n){let r=Math.max(t,n),i=new Float64Array(r),a=new Int32Array(r),o=new Float64Array(r+1);for(let r=0;r<t;r++)Fd(e,r,t,n,i,a,o);for(let r=0;r<n;r++)Fd(e,r*t,1,t,i,a,o)}function Ld(e,t,n){let r=new Float64Array(t*n),i=new Float64Array(t*n);for(let t=0;t<e.length;t++){let n=e[t]>127;r[t]=n?0:Pd,i[t]=n?Pd:0}return Id(r,t,n),Id(i,t,n),Float32Array.from(r,(e,t)=>Math.sqrt(e)-Math.sqrt(i[t]))}var Rd={x:280,y:280,r:150},zd={y:308,r:78},Bd=700,Vd=(e,t,n)=>e+(t-e)*n,Hd=e=>e*e*(3-2*e);function Ud({width:e,height:t},n=0){if(e<Bd){let r=(.62*t-84-.213*e)/295,i=Math.min(.88*e/360,.46*t/360,Math.max(r,.2))*Vd(1,.62,n);return{scale:i,x:e/2-Rd.x*i,y:t*Vd(.38,.24,n)-Rd.y*i}}let r=Math.min(.88*e/1500,.8*t/560)*Vd(1,.62,n);return{scale:r,x:e/2-750*r,y:t*Vd(.5,.27,n)-Rd.y*r}}function Wd(e,t){let{chapter:n}=tt(e);if(n>=4)return Ud(t,1);let r=Ud(t),i=Hd(Y(e,.02,.05));if(i===0)return r;let a=Math.min(.22*t.height,.3*t.width)/Rd.r,o={scale:a,x:t.width/2-Rd.x*a,y:t.height*.33-Rd.y*a};return{scale:Vd(r.scale,o.scale,i),x:Vd(r.x,o.x,i),y:Vd(r.y,o.y,i)}}function Gd({width:e,height:t}){return e<Bd?{x:e/2,y:t*.65,size:Math.min(e*1.05,t*.58)}:{x:e*.69,y:t*.5,size:Math.min(e*.56,t*.86)}}var Kd=(()=>{let e=0x4e41524e,t=()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};return Array.from({length:24},(e,n)=>({side:(n%2?1:-1)*(.12+.88*t()),lift:.45+.55*t(),size:.13+.3*t()**2}))})(),qd=(e,t,{width:n,height:r})=>Math.hypot(Math.max(e,n-e),Math.max(t,r-t));function Jd(e,t,n=24){let r=tt(e),i=Wd(e,t),a=zd.r*i.scale,o={x:i.x+Rd.x*i.scale,y:i.y+Rd.y*i.scale,r:Rd.r*i.scale},s=Gd(t);if(r.chapter>=4){let e=Hd(r.reform);o.r=Vd(qd(o.x,o.y,t)*1.15,o.r,e),s.x=Vd(s.x,o.x,e),s.y=Vd(s.y,o.y,e),s.size=Vd(s.size,400*i.scale,e)}let c=o.y+o.r,l=i.y+zd.y*i.scale,u=c-a,d=Math.min(c+2.1*a,t.height-1.3*a),f=Math.sin(Math.PI*r.squeeze),p=Math.sin(Math.PI*r.fall),m=Y(e,.15,.156),h=$e(Y(e,.154,.215)),g=a*(1+.34*f+.22*p)*Vd(1,.36,Hd(m))*(1+1.1*h),_=a*a/g,v=Vd(l,u,Hd(r.sink));r.squeeze>0&&(v=Vd(u,d,r.squeeze**1.5)),r.fall>0&&(v=Vd(d,t.height-a,r.fall**2)),r.impact>0&&(v=t.height-g);let y=r.squeeze>0&&r.squeeze<1?{x0:o.x,y0:c-a*.4,x1:o.x,y1:v,r:a*.5*(1-r.squeeze)**1.2+.5}:null,b=r.impact,x=Kd.slice(0,n).map(e=>{let n=a*e.size*Math.min(1,b*8)*(1+.5*$e(Y(b,.1,1))),r=Math.min(t.width*.48,t.height*.95),i=o.x+e.side*r*(1-(1-b)**2),s=t.height-n*.6-t.height*.62*e.lift*(1-Math.abs(e.side)*.45)*4*b*(1-b),c=(1-Hd(Y(b,.08,.5)))*.92;return{x:i,y:s,r:n,tx:Vd(i,o.x+e.side*_*.8,c),ty:Vd(s,t.height,c)}}),S=qd(o.x,t.height,t)*1.2;return{disc:o,drop:{x:o.x,y:v,rx:_,ry:g},dropShape:1-Hd(Y(e,.085,.112)),skin:Vd(.16,-1.1,Hd(Y(r.squeeze,.25,.8)))*a,pinch:{y:c,amount:.5*f},rim:$e(Y(e,.135,.175)),neck:y,beads:x,flood:{x:o.x,y:t.height,r:S*r.flood**1.4,hole:S*.92*Y(r.flood,.3,1)**1.6},figure:s,blend:a*Vd(.35,.6,m)}}function Yd(){let e=[];return{poke(t,n,r){e=[...e,{x:t,y:n,strength:r,age:0}].slice(-8)},step(t){e=e.map(e=>({...e,age:e.age+t})).filter(e=>e.age<1.5999990000000002)},dents(){return e.map(({x:e,y:t,strength:n,age:r})=>({x:e,y:t,age:r,amount:n*Math.exp(-4*r)*Math.cos(14*r)}))}}}var Xd={orange:`#FF4F00`,ember:`#D54715`,lime:`#DAF1CA`,ink:`#0A0A0A`,ground:`#1E1E1E`,flame:`#FFF4E0`,drop:`#FF7A1F`},Zd=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),Qd=Object.entries(Xd).map(([e,t])=>`const vec3 ${e.toUpperCase()} = vec3(${Zd(t).map(e=>e.toFixed(5)).join(`, `)});`).join(`
`),$d=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,ef=`
precision highp float;
precision highp sampler2D;

uniform vec2 uView;
uniform float uPixelRatio, uTime, uGloss, uHalo, uSplit;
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

${Qd}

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
  vec2 uv = (p - uFigure.xy) / uFigure.z + 0.5;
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
`,tf={full:{pixelRatio:2,beads:24,split:1},light:{pixelRatio:1.25,beads:10,split:0}},nf=256,rf=nf*2;async function af(e){e.setAttribute(`width`,rf),e.setAttribute(`height`,rf);let t=new Image;t.src=`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`,await t.decode();let n=document.createElement(`canvas`);n.width=n.height=rf;let r=n.getContext(`2d`,{willReadFrequently:!0});return r.drawImage(t,0,0,rf,rf),r.getImageData(0,0,rf,rf).data}async function of(e,t){let n=e.cloneNode(!0);for(let e of[`figure`,`props`,`paint`])e!==t&&n.querySelector(`#${e}`)?.remove();if(!n.querySelector(`#${t}`))return null;let r=await af(n),i=new Uint8ClampedArray(rf*rf);for(let e=0;e<i.length;e++)i[e]=r[e*4+3];return Ld(i,rf,rf)}function sf(e){let t=new Float32Array(nf*nf);for(let n=0;n<nf;n++)for(let r=0;r<nf;r++){let i=n*2*rf+r*2;t[n*nf+r]=(e[i]+e[i+1]+e[i+rf]+e[i+rf+1])/4/rf}for(let e of[1,nf,1,nf]){let n=t;t=n.map((t,r)=>((n[r-e]??t)+2*t+(n[r+e]??t))/4)}return t}async function cf(e){let t=new Uint8Array(4),n=1;if(e?.querySelector(`#paint`)){let r=e.cloneNode(!0);r.querySelector(`#props`)?.remove(),(r.querySelector(`defs`)??r.insertBefore(document.createElementNS(r.namespaceURI,`defs`),r.firstChild)).append(r.querySelector(`#figure`)),t=new Uint8Array(await af(r));for(let e=0;e<t.length;e+=4)for(let n=0;n<3;n++)t[e+n]=Math.round(t[e+n]*t[e+3]/255);n=rf}let r=new po(t,n,n,$t);return r.minFilter=r.magFilter=Ft,r.needsUpdate=!0,r}async function lf(e){let t=new Uint16Array(nf*nf*2).fill(ba.toHalfFloat(4)),n=null;if(e){let r=await fetch(e,{signal:AbortSignal.timeout(15e3)});if(!r.ok)throw Error(`Artwork did not load: ${e}`);n=new DOMParser().parseFromString(await r.text(),`image/svg+xml`).documentElement,[await of(n,`figure`),await of(n,`props`)].forEach((e,n)=>{e&&sf(e).forEach((e,r)=>{t[r*2+n]=ba.toHalfFloat(e)})})}let r=new po(t,nf,nf,an,Gt);return r.minFilter=r.magFilter=Ft,r.needsUpdate=!0,[r,await cf(n)]}async function uf(e,{quality:t=`full`,shapes:n,onLost:r,adaptive:i=!0,splatter:a=!0}){let o=tf[t],s=await Promise.all([`drop`,`dentist`,`aftermath`,`refills`,`athlete`].map(e=>lf(n[e]))),c=s.map(([e])=>e),l=s.map(([,e])=>e),u=new Nd({canvas:e,antialias:!1,alpha:!1,powerPreference:`high-performance`}),d=e=>{e.preventDefault(),r?.()};e.addEventListener(`webglcontextlost`,d);let f=e=>({value:e}),p={uView:f(new jr),uPixelRatio:f(1),uTime:f(0),uGloss:f(0),uHalo:f(0),uSplit:f(o.split),uDisc:f(new Z),uDrop:f(new Zr),uDropShape:f(1),uSkin:f(0),uRim:f(0),uBlend:f(1),uUnit:f(1),uOpening:f(1),uPinch:f(new jr),uNeck:f(new Zr),uNeckR:f(0),uBeads:f(Array.from({length:24},()=>new Z)),uTails:f(Array.from({length:24},()=>new jr)),uBeadCount:f(0),uFlood:f(new Zr),uFigure:f(new Z),uChapter:f(0),uMorph:f(0),uDistortion:f(0),uDents:f(Array.from({length:8},()=>new Zr)),uDentCount:f(0),tDrop:f(c[0]),tOne:f(c[1]),tTwo:f(c[2]),tThree:f(c[3]),tFour:f(c[4]),pOne:f(l[1]),pTwo:f(l[2]),pThree:f(l[3]),pFour:f(l[4])},m=new fs({glslVersion:or,uniforms:p,vertexShader:`in vec3 position;\n${$d}`,fragmentShader:ef,depthTest:!1}),h=new es(2,2),g=new lo(h,m);g.frustumCulled=!1;let _=new Bi().add(g),v=new Xs,y={width:1,height:1},b=1,x=null,S=0,C=0;function w(){let t=Math.min(window.devicePixelRatio||1,o.pixelRatio)*b;u.setPixelRatio(t),u.setSize(y.width,y.height,!1),p.uPixelRatio.value=e.height/y.height,p.uView.value.set(y.width,y.height)}function T(){let e=performance.now(),t=x===null?0:e-x;x=e,t<=0||t>200||(C+=t,++S<45||(C/S>24&&b>.6&&(b=Math.max(.6,b*.8),w()),S=C=0))}let E=!1;u.debug.onShaderError=()=>{E=!0};let D={resize(e){y={...e},w()},render(e,t,n=[]){let r=tt(e),s=Jd(e,y,o.beads),c=p,{scale:l}=Wd(e,y);c.uTime.value=t,c.uGloss.value=r.chapter===5?1-r.reform:Y(e,.015,.07),c.uHalo.value=(150+120*r.wordmark)*l,c.uDisc.value.set(s.disc.x,s.disc.y,s.disc.r),c.uDrop.value.set(s.drop.x,!a&&e>=.15?-1e4:s.drop.y,s.drop.rx,s.drop.ry),c.uDropShape.value=s.dropShape,c.uSkin.value=e>.085?s.skin-(1-Y(e,.085,.105))*78*l:-1e4,c.uRim.value=s.rim,c.uBlend.value=s.blend,c.uUnit.value=78*l,c.uOpening.value=+(e<.25),c.uPinch.value.set(s.pinch.y,s.pinch.amount),c.uNeckR.value=s.neck?s.neck.r:0,s.neck&&c.uNeck.value.set(s.neck.x0,s.neck.y0,s.neck.x1,s.neck.y1),c.uBeadCount.value=a&&r.impact>0?s.beads.length:0,s.beads.forEach((e,t)=>{c.uBeads.value[t].set(e.x,e.y,e.r),c.uTails.value[t].set(e.tx,e.ty)}),c.uFlood.value.set(s.flood.x,s.flood.y,s.flood.r,s.flood.hole),c.uFigure.value.set(s.figure.x,s.figure.y,s.figure.size),c.uChapter.value=r.chapter,c.uMorph.value=r.morph,c.uDistortion.value=r.distortion,c.uDentCount.value=n.length,n.forEach((e,t)=>c.uDents.value[t].set(e.x,e.y,e.amount,e.age)),u.render(_,v),i&&T()},dispose(){e.removeEventListener(`webglcontextlost`,d),[...c,...l].forEach(e=>e.dispose()),h.dispose(),m.dispose(),u.dispose(),u.forceContextLoss()}};if(D.render(0,0),E)throw D.dispose(),Error(`The gel shader did not compile on this device.`);return x=null,D}function df(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function ff(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var pf={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},mf={duration:.5,overwrite:!1,delay:0},hf,gf,_f,vf=1e8,yf=1/vf,bf=Math.PI*2,xf=bf/4,Sf=0,Cf=Math.sqrt,wf=Math.cos,Tf=Math.sin,Ef=function(e){return typeof e==`string`},Df=function(e){return typeof e==`function`},Of=function(e){return typeof e==`number`},kf=function(e){return e===void 0},Af=function(e){return typeof e==`object`},jf=function(e){return e!==!1},Mf=function(){return typeof window<`u`},Nf=function(e){return Df(e)||Ef(e)},Pf=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},Ff=Array.isArray,If=/random\([^)]+\)/g,Lf=/,\s*/g,Rf=/(?:-?\.?\d|\.)+/gi,zf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Bf=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Vf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Hf=/[+-]=-?[.\d]+/,Uf=/[^,'"\[\]\s]+/gi,Wf=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Gf,Kf,qf,Jf,Yf={},Xf={},Zf,Qf=function(e){return(Xf=Ap(e,Yf))&&Yh},$f=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},ep=function(e,t){return!t&&console.warn(e)},tp=function(e,t){return e&&(Yf[e]=t)&&Xf&&(Xf[e]=t)||Yf},np=function(){return 0},rp={suppressEvents:!0,isStart:!0,kill:!1},ip={suppressEvents:!0,kill:!1},ap={suppressEvents:!0},op={},sp=[],cp={},lp,up={},dp={},fp=30,pp=[],mp=``,hp=function(e){var t=e[0],n,r;if(Af(t)||Df(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=pp.length;r--&&!pp[r].targetTest(t););n=pp[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new ah(e[r],n)))||e.splice(r,1);return e},gp=function(e){return e._gsap||hp(pm(e))[0]._gsap},_p=function(e,t,n){return(n=e[t])&&Df(n)?e[t]():kf(n)&&e.getAttribute&&e.getAttribute(t)||n},vp=function(e,t){return(e=e.split(`,`)).forEach(t)||e},yp=function(e){return Math.round(e*1e5)/1e5||0},bp=function(e){return Math.round(e*1e7)/1e7||0},xp=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Sp=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Cp=function(){var e=sp.length,t=sp.slice(0),n,r;for(cp={},sp.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},wp=function(e){return!!(e._initted||e._startAt||e.add)},Tp=function(e,t,n,r){sp.length&&!gf&&Cp(),e.render(t,n,r||!!(gf&&t<0&&wp(e))),sp.length&&!gf&&Cp()},Ep=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(Uf).length<2?t:Ef(e)?e.trim():e},Dp=function(e){return e},Op=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},kp=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Ap=function(e,t){for(var n in t)e[n]=t[n];return e},jp=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=Af(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},Mp=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Np=function(e){var t=e.parent||Gf,n=e.keyframes?kp(Ff(e.keyframes)):Op;if(jf(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Pp=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Fp=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Ip=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Lp=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Rp=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},zp=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Bp=function(e,t,n,r){return e._startAt&&(gf?e._startAt.revert(ip):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Vp=function e(t){return!t||t._ts&&e(t.parent)},Hp=function(e){return e._repeat?Up(e._tTime,e=e.duration()+e._rDelay)*e:0},Up=function(e,t){var n=Math.floor(e=bp(e/t));return e&&n===e?n-1:n},Wp=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Gp=function(e){return e._end=bp(e._start+(e._tDur/Math.abs(e._ts||e._rts||yf)||0))},Kp=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=bp(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Gp(e),n._dirty||Rp(n,e)),e},qp=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Wp(e.rawTime(),t),(!t._dur||sm(0,t.totalDuration(),n)-t._tTime>yf)&&t.render(n,!0)),Rp(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-yf}},Jp=function(e,t,n,r){return t.parent&&Lp(t),t._start=bp((Of(n)?n:!n&&Qp(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Gf?im(e,n,t):e._time)+t._delay),t._end=bp(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Fp(e,t,`_first`,`_last`,e._sort?`_start`:0),Qp(t)||(e._recent=t),r||qp(e,t),e._ts<0&&Kp(e,e._tTime),e},Yp=function(e,t){return(Yf.ScrollTrigger||$f(`scrollTrigger`,t))&&Yf.ScrollTrigger.create(t,e)},Xp=function(e,t,n,r,i){if(mh(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!gf&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&lp!==Gm.frame)return sp.push(e),e._lazy=[i,r],1},Zp=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Qp=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},$p=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&Zp(e)&&(e._initted||!Qp(e))||(e._ts<0||e._dp._ts<0)&&!Qp(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=sm(0,e._tDur,t),l=Up(s,o),e._yoyo&&l&1&&(a=1-a),l!==Up(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||gf||r||e._zTime===yf||!t&&e._zTime){if(!e._initted&&Xp(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?yf:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Bp(e,t,n,!0),e._onUpdate&&!n&&Am(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Am(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Lp(e,1),!n&&!gf&&(Am(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},em=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},tm=function(e,t,n,r){var i=e._repeat,a=bp(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:bp(a*(i+1)+e._rDelay*i):a,o>0&&!r&&Kp(e,e._tTime=e._tDur*o),e.parent&&Gp(e),n||Rp(e.parent,e),e},nm=function(e){return e instanceof sh?Rp(e):tm(e,e._dur)},rm={_start:0,endTime:np,totalDuration:np},im=function e(t,n,r){var i=t.labels,a=t._recent||rm,o=t.duration()>=vf?a.endTime(!1):t._dur,s,c,l;return Ef(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(Ff(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},am=function(e,t,n){var r=Of(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=jf(s.vars.inherit)&&s.parent;a.immediateRender=jf(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new xh(t[0],a,t[i+1])},om=function(e,t){return e||e===0?t(e):t},sm=function(e,t,n){return n<e?e:n>t?t:n},cm=function(e,t){return!Ef(e)||!(t=Wf.exec(e))?``:t[1]},lm=function(e,t,n){return om(n,function(n){return sm(e,t,n)})},um=[].slice,dm=function(e,t){return e&&Af(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&Af(e[0]))&&!e.nodeType&&e!==Kf},fm=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return Ef(e)&&!t||dm(e,1)?(r=n).push.apply(r,pm(e)):n.push(e)})||n},pm=function(e,t,n){return _f&&!t&&_f.selector?_f.selector(e):Ef(e)&&!n&&(qf||!Km())?um.call((t||Jf).querySelectorAll(e),0):Ff(e)?fm(e,n):dm(e)?um.call(e,0):e?[e]:[]},mm=function(e){return e=pm(e)[0]||ep(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return pm(t,n.querySelectorAll?n:n===e?ep(`Invalid scope`)||Jf.createElement(`div`):e)}},hm=function(e){return e.sort(function(){return .5-Math.random()})},gm=function(e){if(Df(e))return e;var t=Af(e)?e:{each:e},n=eh(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return Ef(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,vf])[1],!S){for(b=-vf;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===vf?0:s?f*u/S-.5:r/S|0,b=0,x=vf,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):Cf(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&hm(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=cm(t.amount||t.each)||0,n=n&&f<0?$m(n):n}return f=(p[e]-p.min)/p.max||0,bp(p.b+(n?n(f):f)*p.v)+p.u}},_m=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=bp(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Of(n)?0:cm(n))}},vm=function(e,t){var n=Ff(e),r,i;return!n&&Af(e)&&(r=n=e.radius||vf,e.values?(e=pm(e.values),(i=!Of(e[0]))&&(r*=r)):e=_m(e.increment)),om(t,n?Df(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=vf,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Of(t)?s:s+cm(t)}:_m(e))},ym=function(e,t,n,r){return om(Ff(e)?!t:n===!0?!!(n=0):!r,function(){return Ff(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},bm=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},xm=function(e,t){return function(n){return e(parseFloat(n))+(t||cm(n))}},Sm=function(e,t,n){return Dm(e,t,0,1,n)},Cm=function(e,t,n){return om(n,function(n){return e[~~t(n)]})},wm=function e(t,n,r){var i=n-t;return Ff(t)?Cm(t,e(0,t.length),n):om(r,function(e){return(i+(e-t)%i)%i+t})},Tm=function e(t,n,r){var i=n-t,a=i*2;return Ff(t)?Cm(t,e(0,t.length-1),n):om(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Em=function(e){return e.replace(If,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(Lf);return ym(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Dm=function(e,t,n,r,i){var a=t-e,o=r-n;return om(i,function(t){return n+((t-e)/a*o||0)})},Om=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=Ef(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(Ff(t)&&!Ff(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Ap(Ff(t)?[]:{},t));if(!u){for(c in n)lh.call(s,t,c,`get`,n[c]);a=function(e){return Ah(e,s)||(o?t.p:t)}}}return om(r,a)},km=function(e,t,n){var r=e.labels,i=vf,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Am=function(e,t,n){var r=e.vars,i=r[t],a=_f,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&sp.length&&Cp(),o&&(_f=o),l=s?i.apply(c,s):i.call(c),_f=a,l},jm=function(e){return Lp(e),e.scrollTrigger&&e.scrollTrigger.kill(!!gf),e.progress()<1&&Am(e,`onInterrupt`),e},Mm,Nm=[],Pm=function(e){if(e){if(e=!e.name&&e.default||e,Mf()||e.headless){var t=e.name,n=Df(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:np,render:Ah,add:lh,kill:Mh,modifier:jh,rawVars:0},a={targetTest:0,get:0,getSetter:Eh,aliases:{},register:0};if(Km(),e!==r){if(up[t])return;Op(r,Op(Mp(e,i),a)),Ap(r.prototype,Ap(i,Mp(e,a))),up[r.prop=t]=r,e.targetTest&&(pp.push(r),op[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}tp(t,r),e.register&&e.register(Yh,r,Fh)}else Nm.push(e)}},Fm=255,Im={aqua:[0,Fm,Fm],lime:[0,Fm,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Fm],navy:[0,0,128],white:[Fm,Fm,Fm],olive:[128,128,0],yellow:[Fm,Fm,0],orange:[Fm,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Fm,0,0],pink:[Fm,192,203],cyan:[0,Fm,Fm],transparent:[Fm,Fm,Fm,0]},Lm=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Fm+.5|0},Rm=function(e,t,n){var r=e?Of(e)?[e>>16,e>>8&Fm,e&Fm]:0:Im.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Im[e])r=Im[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Fm,r&Fm,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Fm,e&Fm]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(Rf),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Lm(s+1/3,i,a),r[1]=Lm(s,i,a),r[2]=Lm(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(zf),n&&r.length<4&&(r[3]=1),r}else r=e.match(Rf)||Im.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Fm,a=r[1]/Fm,o=r[2]/Fm,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},zm=function(e){var t=[],n=[],r=-1;return e.split(Vm).forEach(function(e){var i=e.match(Bf)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Bm=function(e,t,n){var r=``,i=(e+r).match(Vm),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Rm(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=zm(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(Vm,`1`).split(Bf),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(Vm),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},Vm=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Im)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),Hm=/hsl[a]?\(/,Um=function(e){var t=e.join(` `),n;if(Vm.lastIndex=0,Vm.test(t))return n=Hm.test(t),e[1]=Bm(e[1],n),e[0]=Bm(e[0],n,zm(e[1])),!0},Wm,Gm=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){Zf&&(!qf&&Mf()&&(Kf=qf=window,Jf=Kf.document||{},Yf.gsap=Yh,(Kf.gsapVersions||(Kf.gsapVersions=[])).push(Yh.version),Qf(Xf||Kf.GreenSockGlobals||!Kf.gsap&&Kf||{}),Nm.forEach(Pm)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},Wm=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Wm=0,l=np},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),Km(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),Km=function(){return!Wm&&Gm.wake()},qm={},Jm=/^[\d.\-M][\d.\-,\s]/,Ym=/["']/g,Xm=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(Ym,``).trim():+c,r=s.substr(o+1).trim();return t},Zm=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},Qm=function(e){var t=(e+``).split(`(`),n=qm[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[Xm(t[1])]:Zm(e).split(`,`).map(Ep)):qm._CE&&Jm.test(e)?qm._CE(``,e):n},$m=function(e){return function(t){return 1-e(1-t)}},eh=function(e,t){return e&&(Df(e)?e:qm[e]||Qm(e))||t},th=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return vp(e,function(e){for(var t in qm[e]=Yf[e]=i,qm[a=e.toLowerCase()]=n,i)qm[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=qm[e+`.`+t]=i[t]}),i},nh=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},rh=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/bf*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*Tf((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:nh(s);return a=bf/a,c.config=function(n,r){return e(t,n,r)},c},ih=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:nh(r);return i.config=function(n){return e(t,n)},i};vp(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;th(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),qm.Linear.easeNone=qm.none=qm.Linear.easeIn,th(`Elastic`,rh(`in`),rh(`out`),rh()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};th(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),th(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),th(`Circ`,function(e){return-(Cf(1-e*e)-1)}),th(`Sine`,function(e){return e===1?1:-wf(e*xf)+1}),th(`Back`,ih(`in`),ih(`out`),ih()),qm.SteppedEase=qm.steps=Yf.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-yf;return function(e){return((r*sm(0,a,e)|0)+i)*n}}},mf.ease=qm[`quad.out`],vp(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return mp+=e+`,`+e+`Params,`});var ah=function(e,t){this.id=Sf++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:_p,this.set=t?t.getSetter:Eh},oh=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,tm(this,+e.duration,1,1),this.data=e.data,_f&&(this._ctx=_f,_f.data.push(this)),Wm||Gm.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,tm(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(Km(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(Kp(this,e),!n._dp||n.parent||qp(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&Jp(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===yf||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Tp(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+Hp(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+Hp(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?Up(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-yf?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Wp(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-yf?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(sm(-Math.abs(this._delay),i,n),t!==!1),Gp(this),zp(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Km(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==yf,r;if(n)for(this._tTime-=yf,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+yf){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=bp(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&Jp(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(jf(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Wp(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=ap);var t=gf;return gf=e,wp(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),gf=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,nm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,nm(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(im(this,e),jf(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,jf(t)),this._dur||(this._zTime=-yf),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-yf:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-yf,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-yf)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=Df(e)?e:Dp,a=function(){var e=t.then;t.then=null,n&&n(),Df(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){jm(this)},e}();Op(oh.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-yf,_prom:0,_ps:!1,_rts:1});var sh=function(e){ff(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=jf(t.sortChildren),Gf&&Jp(t.parent||Gf,df(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Yp(df(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return am(0,arguments,this),this},n.from=function(e,t,n){return am(1,arguments,this),this},n.fromTo=function(e,t,n,r){return am(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Np(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new xh(e,t,im(this,n),1),this},n.call=function(e,t,n){return Jp(this,xh.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new xh(e,n,im(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Np(n).immediateRender=jf(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Np(r).immediateRender=jf(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:bp(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==Gf&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=bp(o%f),o===i?(d=this._repeat,c=a):(_=bp(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=Up(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:bp(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Am(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=em(this,bp(r),bp(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Am(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-yf);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||gf&&wp(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-yf:yf);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-yf)._zTime=c>=r?1:-1,this._ts))return this._start=g,Gp(this),this.render(e,t,n);this._onUpdate&&!t&&Am(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Lp(this,1),t||e<0&&!r||!o&&!r&&i||(Am(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Of(t)||(t=im(this,t,e)),!(e instanceof oh)){if(Ff(e))return e.forEach(function(e){return n.add(e,t)}),this;if(Ef(e))return this.addLabel(e,t);if(Df(e))e=xh.delayedCall(0,e);else return this}return this===e?this:Jp(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-vf);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof xh?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return Ef(e)?this.removeLabel(e):Df(e)?this.killTweensOf(e):(e.parent===this&&Ip(this,e),e===this._recent&&(this._recent=this._last),Rp(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=bp(Gm.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=im(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=xh.delayedCall(0,t||np,n);return r.data=`isPause`,this._hasPause=1,Jp(this,r,im(this,e))},n.removePause=function(e){var t=this._first;for(e=im(this,e);t;)t._start===e&&t.data===`isPause`&&Lp(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)fh!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=pm(e),i=this._first,a=Of(t),o;i;)i instanceof xh?Sp(i._targets,r)&&(a?(!fh||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=im(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=xh.to(n,Op({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||yf,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&tm(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Op({startAt:{time:im(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),km(this,im(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),km(this,im(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+yf)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=bp(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Rp(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Rp(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=vf,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,Jp(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=bp(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;tm(n,n===Gf&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(Gf._ts&&(Tp(Gf,Wp(e,Gf)),lp=Gm.frame),Gm.frame>=fp){fp+=pf.autoSleep||120;var t=Gf._first;if((!t||!t._ts)&&pf.autoSleep&&Gm._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||Gm.sleep()}}},t}(oh);Op(sh.prototype,{_lock:0,_hasPause:0,_forcing:0});var ch=function(e,t,n,r,i,a,o){var s=new Fh(this._pt,e,t,0,1,kh,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Em(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(Vf)||[];u=Vf.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?xp(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=Vf.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(Hf.test(r)||g)&&(s.e=0),this._pt=s,s},lh=function(e,t,n,r,i,a,o,s,c,l){Df(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?Df(u)?c?e[t.indexOf(`set`)||!Df(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=Df(u)?c?wh:Ch:Sh,p;if(Ef(r)&&(~r.indexOf(`random(`)&&(r=Em(r)),r.charAt(1)===`=`&&(p=xp(d,r)+(cm(d)||0),(p||p===0)&&(r=p))),!l||d!==r||ph)return!isNaN(d*r)&&r!==``?(p=new Fh(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Oh:Dh,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&$f(t,r),ch.call(this,e,t,d,r,f,s||pf.stringFilter,c))},uh=function(e,t,n,r,i){if(Df(e)&&(e=vh(e,i,t,n,r)),!Af(e)||e.style&&e.nodeType||Ff(e)||Pf(e))return Ef(e)?vh(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=vh(e[o],i,t,n,r);return a},dh=function(e,t,n,r,i,a){var o,s,c,l;if(up[e]&&(o=new up[e]).init(i,o.rawVars?t[e]:uh(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Fh(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Mm))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},fh,ph,mh=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!hf,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,P;if(!b||f&&a||(a=`none`),t._ease=eh(a,mf.ease),t._rEase=x&&(eh(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?gp(g[0]).harness:0,N=k&&i[k.prop],S=Mp(i,op),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?ip:rp),h._lazy=0),o){if(Lp(t._startAt=xh.set(g,Op({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&jf(c),startAt:null,delay:0,onUpdate:l&&function(){return Am(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(gf||!s&&!p)&&t._startAt.revert(ip),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=Op({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&jf(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),Lp(t._startAt=xh.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(gf?t._startAt.revert(ip):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,yf,yf);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&jf(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||hp(g)[C]._gsap,t._ptLookup[C]=j={},cp[O.id]&&sp.length&&Cp(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new Fh(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)up[w]&&(A=dh(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=lh.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(fh=t,Gf.killTweensOf(E,j,t.globalTime(n)),P=!t.parent,fh=0),t._pt&&c&&(cp[O.id]=1)}D&&Ph(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,f&&n<=0&&b.render(vf,!0,!0)},hh=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return ph=1,e.vars[t]=`+=0`,mh(e,o),ph=0,s?ep(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=yp(n)+cm(u.e)),u.b&&(u.b=l.s+cm(u.b))},gh=function(e,t){var n=e[0]?gp(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Ap({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},_h=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(Ff(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},vh=function(e,t,n,r,i){return Df(e)?e.call(t,n,r,i):Ef(e)&&~e.indexOf(`random(`)?Em(e):e},yh=mp+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,bh={};vp(yh+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return bh[e]=1}),yh=yh.split(`,`);var xh=function(e){ff(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Np(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||Gf,g=(Ff(t)||Pf(t)?Of(t[0]):`length`in n)?[t]:pm(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?hp(g):ep(`GSAP target `+t+` not found. https://gsap.com`,!pf.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||Nf(s)||Nf(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new sh({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=df(a),_._start=0,u||Nf(s)||Nf(c)){if(b=g.length,C=u&&gm(u),Af(u))for(x in u)~yh.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=Mp(n,bh),y.stagger=0,T&&(y.easeReverse=T),w&&Ap(y,w),S=g[v],y.duration=+vh(s,df(a),v,S,g),y.delay=(+vh(c,df(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=qm.none;_.duration()?s=c=0:a.timeline=0}else if(f){Np(Op(_.vars.defaults,{ease:`none`})),_._ease=eh(f.ease||n.ease||`none`);var E=0,D,O,k;if(Ff(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||_h(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!hf&&(fh=df(a),Gf.killTweensOf(g),fh=0),Jp(h,df(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===bp(h._time)&&jf(l)&&Vp(df(a))&&h.data!==`nested`)&&(a._tTime=-yf,a.render(Math.max(0,-c)||0)),m&&Yp(df(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-yf&&!o?i:e<yf?0:e,c,l,u,d,f,p,m,h;if(!a)$p(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=bp(s%d),s===i?(u=this._repeat,c=a):(f=bp(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=Up(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(bp(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(Xp(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Am(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Bp(this,e,t,n),Am(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Am(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&Bp(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Lp(this,1),!t&&(!o||r)&&(s||r||p)&&(Am(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){Wm||Gm.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||mh(this,a),o=this._ease(a/this._dur),hh(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(Kp(this,0),this.parent||Fp(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?jm(this):this.scrollTrigger&&this.scrollTrigger.kill(!!gf),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,fh&&fh.vars.overwrite!==!0)._first||jm(this),this.parent&&n!==this.timeline.totalDuration()&&tm(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?pm(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Pp(r,i))return t===`all`&&(this._pt=0),jm(this);for(s=this._op=this._op||[],t!==`all`&&(Ef(t)&&(d={},vp(t,function(e){return d[e]=1}),t=d),t=gh(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||Ip(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&jm(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return am(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return am(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return Gf.killTweensOf(e,t,n)},t}(oh);Op(xh.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),vp(`staggerTo,staggerFrom,staggerFromTo`,function(e){xh[e]=function(){var t=new sh,n=um.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var Sh=function(e,t,n){return e[t]=n},Ch=function(e,t,n){return e[t](n)},wh=function(e,t,n,r){return e[t](r.fp,n)},Th=function(e,t,n){return e.setAttribute(t,n)},Eh=function(e,t){return Df(e[t])?Ch:kf(e[t])&&e.setAttribute?Th:Sh},Dh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Oh=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},kh=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Ah=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},jh=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},Mh=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Ip(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Nh=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Ph=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Fh=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Dh,this.d=o||this,this.set=s||Sh,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Nh,this.m=e,this.mt=n,this.tween=t},e}();vp(mp+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return op[e]=1}),Yf.TweenMax=Yf.TweenLite=xh,Yf.TimelineLite=Yf.TimelineMax=sh,Gf=new sh({sortChildren:!1,defaults:mf,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),pf.stringFilter=Um;var Ih=[],Lh={},Rh=[],zh=0,Bh=0,Vh=function(e){return(Lh[e]||Rh).map(function(e){return e()})},Hh=function(){var e=Date.now(),t=[];e-zh>2&&(Vh(`matchMediaInit`),Ih.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=Kf.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),Vh(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),zh=e,Vh(`matchMedia`))},Uh=function(){function e(e,t){this.selector=t&&mm(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Bh++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){Df(e)&&(n=t,t=e,e=Df);var r=this,i=function(){var e=_f,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=mm(n)),_f=r,a=t.apply(r,arguments),Df(a)&&r._r.push(a),_f=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===Df?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=_f;_f=null,e(this),_f=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof xh&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof sh?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof xh)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=Ih.length;r--;)Ih[r].id===this.id&&Ih.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(Hh):e.removeEventListener(`change`,Hh)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),Wh=function(){function e(e){this.contexts=[],this.scope=e,_f&&_f.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){Af(e)||(e={matches:e});var r=new Uh(0,n||this.scope),i=r.conditions={},a,o,s;for(o in _f&&!r.selector&&(r.selector=_f.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=Kf.matchMedia(e[o]),a&&(Ih.indexOf(r)<0&&Ih.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(Hh):a.addEventListener(`change`,Hh),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),Gh={registerPlugin:function(){[...arguments].forEach(function(e){return Pm(e)})},timeline:function(e){return new sh(e)},getTweensOf:function(e,t){return Gf.getTweensOf(e,t)},getProperty:function(e,t,n,r){Ef(e)&&(e=pm(e)[0]);var i=gp(e||{}).get,a=n?Dp:Ep;return n===`native`&&(n=``),e&&(t?a((up[t]&&up[t].get||i)(e,t,n,r)):function(t,n,r){return a((up[t]&&up[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=pm(e),e.length>1){var r=e.map(function(e){return Yh.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=up[t],o=gp(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Mm._pt=0,r.init(e,n?t+n:t,Mm,0,[e]),r.render(1,r),Mm._pt&&Ah(1,Mm)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=Yh.to(e,Op((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return Gf.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=eh(e.ease,mf.ease)),jp(mf,e||{})},config:function(e){return jp(pf,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!up[e]&&!Yf[e]&&ep(t+` effect requires `+e+` plugin.`)}),dp[t]=function(e,t,r){return n(pm(e),Op(t||{},i),r)},a&&(sh.prototype[t]=function(e,n,r){return this.add(dp[t](e,Af(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){qm[e]=eh(t)},parseEase:function(e,t){return arguments.length?eh(e,t):qm},getById:function(e){return Gf.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new sh(e),r,i;for(n.smoothChildTiming=jf(e.smoothChildTiming),Gf.remove(n),n._dp=0,n._time=n._tTime=Gf._time,r=Gf._first;r;)i=r._next,(t||!(!r._dur&&r instanceof xh&&r.vars.onComplete===r._targets[0]))&&Jp(n,r,r._start-r._delay),r=i;return Jp(Gf,n,0),n},context:function(e,t){return e?new Uh(e,t):_f},matchMedia:function(e){return new Wh(e)},matchMediaRefresh:function(){return Ih.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Hh()},addEventListener:function(e,t){var n=Lh[e]||(Lh[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Lh[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:wm,wrapYoyo:Tm,distribute:gm,random:ym,snap:vm,normalize:Sm,getUnit:cm,clamp:lm,splitColor:Rm,toArray:pm,selector:mm,mapRange:Dm,pipe:bm,unitize:xm,interpolate:Om,shuffle:hm},install:Qf,effects:dp,ticker:Gm,updateRoot:sh.updateRoot,plugins:up,globalTimeline:Gf,core:{PropTween:Fh,globals:tp,Tween:xh,Timeline:sh,Animation:oh,getCache:gp,_removeLinkedListItem:Ip,reverting:function(){return gf},context:function(e){return e&&_f&&(_f.data.push(e),e._ctx=_f),_f},suppressOverwrites:function(e){return hf=e}}};vp(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return Gh[e]=xh[e]}),Gm.add(sh.updateRoot),Mm=Gh.to({},{duration:0});var Kh=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},qh=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=Kh(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},Jh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(Ef(n)&&(r={},vp(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}qh(e,n)}}}},Yh=Gh.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)gf?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Jh(`roundProps`,_m),Jh(`modifiers`),Jh(`snap`,vm))||Gh;xh.version=sh.version=Yh.version=`3.15.1`,Zf=1,Mf()&&Km(),qm.Power0,qm.Power1,qm.Power2,qm.Power3,qm.Power4,qm.Linear,qm.Quad,qm.Cubic,qm.Quart,qm.Quint,qm.Strong,qm.Elastic,qm.Back,qm.SteppedEase,qm.Bounce,qm.Sine,qm.Expo,qm.Circ;var Xh,Zh,Qh,$h,eg,tg,ng,rg=function(){return typeof window<`u`},ig={},ag=180/Math.PI,og=Math.PI/180,sg=Math.atan2,cg=1e8,lg=/([A-Z])/g,ug=/(left|right|width|margin|padding|x)/i,dg=/[\s,\(]\S/,fg={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},pg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},mg=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},hg=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},gg=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},_g=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},vg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},yg=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},bg=function(e,t,n){return e.style[t]=n},xg=function(e,t,n){return e.style.setProperty(t,n)},Sg=function(e,t,n){return e._gsap[t]=n},Cg=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},wg=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},Tg=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Eg=`transform`,Dg=Eg+`Origin`,Og=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in ig&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=fg[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=qg(i,e)}):this.tfm[t]=o.x?o[t]:qg(i,t),t===Dg&&(this.tfm.zOrigin=o.zOrigin);else return fg.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Eg)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Dg,n,``)),t=Eg}(a||n)&&this.props.push(t,n,a[t])},kg=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Ag=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(lg,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=ng(),i&&i.isStart||n[Eg]||(kg(n),r.zOrigin&&n[Dg]&&(n[Dg]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},jg=function(e,t){var n={target:e,props:[],revert:Ag,save:Og};return e._gsap||Yh.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Mg,Ng=function(e,t){var n=Zh.createElementNS?Zh.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Zh.createElement(e);return n&&n.style?n:Zh.createElement(e)},Pg=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(lg,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Ig(n)||n,1)||``},Fg=`O,Moz,ms,Ms,Webkit`.split(`,`),Ig=function(e,t,n){var r=(t||eg).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Fg[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Fg[i]:``)+e},Lg=function(){rg()&&window.document&&(Xh=window,Zh=Xh.document,Qh=Zh.documentElement,eg=Ng(`div`)||{style:{}},Ng(`div`),Eg=Ig(Eg),Dg=Eg+`Origin`,eg.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Mg=!!Ig(`perspective`),ng=Yh.core.reverting,$h=1)},Rg=function(e){var t=e.ownerSVGElement,n=Ng(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),Qh.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Qh.removeChild(n),i},zg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Bg=function(e){var t,n;try{t=e.getBBox()}catch{t=Rg(e),n=1}return t&&(t.width||t.height)||n||(t=Rg(e)),t&&!t.width&&!t.x&&!t.y?{x:+zg(e,[`x`,`cx`,`x1`])||0,y:+zg(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},Vg=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!Bg(e))},Hg=function(e,t){if(t){var n=e.style,r;t in ig&&t!==Dg&&(t=Eg),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(lg,`-$1`).toLowerCase())):n.removeAttribute(t)}},Ug=function(e,t,n,r,i,a){var o=new Fh(e._pt,t,n,0,1,a?yg:vg);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},Wg={deg:1,rad:1,turn:1},Gg={grid:1,flex:1},Kg=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=eg.style,c=ug.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||Wg[i]||Wg[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&Vg(t),(p||o===`%`)&&(ig[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],yp(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==Zh&&h.appendChild||(h=Zh.body),g=h._gsap,g&&p&&g.width&&c&&g.time===Gm.time&&!g.uncache)return yp(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:Hg(t,n)}else(p||o===`%`)&&!Gg[Pg(h,`display`)]&&(s.position=Pg(t,`position`)),h===t&&(s.position=`static`),h.appendChild(eg),m=eg[u],h.removeChild(eg),s.position=`absolute`;return c&&p&&(g=gp(h),g.time=Gm.time,g.width=h[u]),yp(f?m*a/d:m&&a?d/m*a:0)},qg=function(e,t,n,r){var i;return $h||Lg(),t in fg&&t!==`transform`&&(t=fg[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),ig[t]&&t!==`transform`?(i=a_(e,r),i=t===`transformOrigin`?i.svg?i.origin:o_(Pg(e,Dg))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=Qg[t]&&Qg[t](e,t,n)||Pg(e,t)||_p(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?Kg(e,t,i,n)+n:i},Jg=function(e,t,n,r){if(!n||n===`none`){var i=Ig(t,e,1),a=i&&Pg(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Pg(e,`borderTopColor`))}var o=new Fh(this._pt,e.style,t,0,1,kh),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Pg(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Pg(e,t)||r,m?e.style[t]=m:Hg(e,t)),l=[n,r],Um(l),n=l[0],r=l[1],d=n.match(Bf)||[],b=r.match(Bf)||[],b.length){for(;u=Bf.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=xp(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=Bf.lastIndex-v.length,v||(v=v||pf.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=Kg(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?yg:vg;return Hf.test(r)&&(o.e=0),this._pt=o,o},Yg={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Xg=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Yg[n]||n,t[1]=Yg[r]||r,t.join(` `)},Zg=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],ig[o]&&(s=1,o=o===`transformOrigin`?Dg:Eg),Hg(n,o);s&&(Hg(n,Eg),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,a_(n,1),a.uncache=1,kg(r)))}},Qg={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Fh(e._pt,t,n,0,0,Zg);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},$g=[1,0,0,1,0,0],e_={},t_=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},n_=function(e){var t=Pg(e,Eg);return t_(t)?$g:t.substr(7).match(zf).map(yp)},r_=function(e,t){var n=e._gsap||gp(e),r=e.style,i=n_(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?$g:i):(i===$g&&!e.offsetParent&&e!==Qh&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,Qh.appendChild(e)),i=n_(e),s?r.display=s:Hg(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Qh.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},i_=function(e,t,n,r,i,a){var o=e._gsap,s=i||r_(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==$g&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=Bg(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Dg]=`0px 0px`,a&&(Ug(a,o,`xOrigin`,c,y),Ug(a,o,`yOrigin`,l,b),Ug(a,o,`xOffset`,u,o.xOffset),Ug(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},a_=function(e,t){var n=e._gsap||new ah(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Pg(e,Dg)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,ee,te,ne,re;return n.svg=!!(e.getCTM&&Vg(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[Eg]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[Eg]===`none`?``:s[Eg])),r.scale=r.rotate=r.translate=`none`),S=r_(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),i_(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==$g&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?sg(D,E)*ag:0,_=O||k?sg(O,k)*ag+m:0,_&&(p*=Math.abs(Math.cos(_*og))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(re=S[6],te=S[7],F=S[8],I=S[9],ee=S[10],ne=S[11],l=S[12],u=S[13],d=S[14],C=sg(re,ee),h=C*ag,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+F*T,N=j*w+I*T,P=re*w+ee*T,F=A*-T+F*w,I=j*-T+I*w,ee=re*-T+ee*w,ne=te*-T+ne*w,A=M,j=N,re=P),C=sg(-O,ee),g=C*ag,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-F*T,N=D*w-I*T,P=O*w-ee*T,ne=k*T+ne*w,E=M,D=N,O=P),C=sg(D,E),m=C*ag,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=yp(Math.sqrt(E*E+D*D+O*O)),p=yp(Math.sqrt(j*j+re*re)),C=sg(A,j),_=Math.abs(C)>2e-4?C*ag:0,y=ne?1/(ne<0?-ne:ne):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!t_(Pg(e,Eg)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=yp(f),n.scaleY=yp(p),n.rotation=yp(m)+o,n.rotationX=yp(h)+o,n.rotationY=yp(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Dg]=o_(c)),n.xOffset=n.yOffset=0,n.force3D=pf.force3D,n.renderTransform=n.svg?p_:Mg?f_:c_,n.uncache=0,n},o_=function(e){return(e=e.split(` `))[0]+` `+e[1]},s_=function(e,t,n){var r=cm(t);return yp(parseFloat(t)+parseFloat(Kg(e,`x`,n+`px`,r)))+r},c_=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,f_(e,t)},l_=`0deg`,u_=`0px`,d_=`) `,f_=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==l_||l!==l_)){var x=parseFloat(l)*og,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*og,w=Math.cos(x),a=s_(_,a,S*w*-v),o=s_(_,o,-Math.sin(x)*-v),s=s_(_,s,C*w*-v+v)}h!==u_&&(y+=`perspective(`+h+d_),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==u_||o!==u_||s!==u_)&&(y+=s!==u_||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+d_),c!==l_&&(y+=`rotate(`+c+d_),l!==l_&&(y+=`rotateY(`+l+d_),u!==l_&&(y+=`rotateX(`+u+d_),(d!==l_||f!==l_)&&(y+=`skew(`+d+`, `+f+d_),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+d_),_.style[Eg]=y||`translate(0, 0)`},p_=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=og,c*=og,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=og,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=yp(b),x=yp(x),S=yp(S),C=yp(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=Kg(f,`x`,a,`px`),y=Kg(f,`y`,o,`px`)),(p||m||h||g)&&(v=yp(v+p-(p*b+m*S)+h),y=yp(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=yp(v+r/100*w.width),y=yp(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Eg]=w)},m_=function(e,t,n,r,i){var a=360,o=Ef(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?ag:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*cg)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*cg)%a-~~(s/a)*a)),e._pt=u=new Fh(e._pt,t,n,r,s,mg),u.e=c,u.u=`deg`,e._props.push(n),u},h_=function(e,t){for(var n in t)e[n]=t[n];return e},g_=function(e,t,n){var r=h_({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Eg]=t,o=a_(n,1),Hg(n,Eg),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Eg],a[Eg]=t,o=a_(n,1),a[Eg]=c),ig)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=cm(c),p=cm(l),u=f===p?parseFloat(c):Kg(n,s,c,p),d=parseFloat(l),e._pt=new Fh(e._pt,o,s,u,d-u,pg),e._pt.u=p||0,e._props.push(s));h_(o,r)};vp(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});Qg[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return qg(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var __={name:`css`,register:Lg,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in $h||Lg(),this.styles=this.styles||jg(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(up[m]&&dh(m,t,n,r,e,i)))){if(f=typeof l,p=Qg[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Em(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,Vm.lastIndex=0,Vm.test(c)||(h=cm(c),g=cm(l),g?h!==g&&(c=Kg(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],Ef(c)&&~c.indexOf(`random(`)&&(c=Em(c)),cm(c+``)||c===`auto`||(c+=pf.units[m]||cm(qg(e,m))||``),(c+``).charAt(1)===`=`&&(c=qg(e,m))):c=qg(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in fg&&(m===`autoAlpha`&&(d===1&&qg(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),Ug(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=fg[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in ig,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Pg(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=Pg(e,`perspective`),T?e.style.perspective=T:Hg(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||a_(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Fh(this._pt,o,Eg,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Fh(this._pt,b,`scaleY`,b.scaleY,(_?xp(b.scaleY,_+u):u)-b.scaleY||0,pg),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Dg,0,o[Dg]),l=Xg(l),b.svg?i_(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&Ug(this,b,`zOrigin`,b.zOrigin,g),Ug(this,o,m,o_(c),o_(l)));continue}else if(m===`svgOrigin`){i_(e,l,1,x,0,this);continue}else if(m in e_){m_(this,b,m,d,_?xp(d,_+l):l);continue}else if(m===`smoothOrigin`){Ug(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){g_(this,l,e);continue}}else m in o||(m=Ig(m)||m);if(v||(u||u===0)&&(d||d===0)&&!dg.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=cm(l)||(m in pf.units?pf.units[m]:h),h!==g&&(d=Kg(e,m,c,g)),this._pt=new Fh(this._pt,v?b:o,m,d,(_?xp(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?_g:pg),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=gg):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=hg);else if(m in o)Jg.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){$f(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&Ph(this)},render:function(e,t){if(t.tween._time||!ng())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:qg,aliases:fg,getSetter:function(e,t,n){var r=fg[t];return r&&r.indexOf(`,`)<0&&(t=r),t in ig&&t!==Dg&&(e._gsap.x||qg(e,`x`))?n&&tg===n?t===`scale`?Cg:Sg:(tg=n||{})&&(t===`scale`?wg:Tg):e.style&&!kf(e.style[t])?bg:~t.indexOf(`-`)?xg:Eh(e,t)},core:{_removeProperty:Hg,_getMatrix:r_}};Yh.utils.checkPrefix=Ig,Yh.core.getStyleSaver=jg,(function(e,t,n,r){var i=vp(e+`,`+t+`,`+n,function(e){ig[e]=1});vp(t,function(e){pf.units[e]=`deg`,e_[e]=1}),fg[i[13]]=e+`,`+t,vp(r,function(e){var t=e.split(`:`);fg[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),vp(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){pf.units[e]=`px`}),Yh.registerPlugin(__);var v_=Yh.registerPlugin(__)||Yh;v_.core.Tween;function y_(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function b_(e,t,n){return t&&y_(e.prototype,t),n&&y_(e,n),e}var x_,S_,C_,w_,T_,E_,D_,O_,k_,A_,j_,M_,N_,P_=function(){return x_||typeof window<`u`&&(x_=window.gsap)&&x_.registerPlugin&&x_},F_=1,I_=[],L_=[],R_=[],z_=Date.now,B_=function(e,t){return t},V_=function(){var e=k_.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,L_),r.push.apply(r,R_),L_=n,R_=r,B_=function(e,n){return t[e](n)}},H_=function(e,t){return~R_.indexOf(e)&&R_[R_.indexOf(e)+1][t]},U_=function(e){return!!~A_.indexOf(e)},W_=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},G_=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},K_=`scrollLeft`,q_=`scrollTop`,J_=function(){return j_&&j_.isPressed||L_.cache++},Y_=function(e,t){var n=function n(r){if(r||r===0){F_&&C_.history.scrollRestoration!==`manual`&&(C_.history.scrollRestoration=`manual`);var i=j_&&j_.isPressed;r=n.v=Math.round(r)||(j_&&j_.iOS?1:0),e(r),n.cacheID=L_.cache,i&&B_(`ss`,r)}else(t||L_.cache!==n.cacheID||B_(`ref`))&&(n.cacheID=L_.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},X_={s:K_,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:Y_(function(e){return arguments.length?C_.scrollTo(e,Z_.sc()):C_.pageXOffset||w_[K_]||T_[K_]||E_[K_]||0})},Z_={s:q_,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:X_,sc:Y_(function(e){return arguments.length?C_.scrollTo(X_.sc(),e):C_.pageYOffset||w_[q_]||T_[q_]||E_[q_]||0})},Q_=function(e,t){return(t&&t._ctx&&t._ctx.selector||x_.utils.toArray)(e)[0]||(typeof e==`string`&&x_.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},$_=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},e1=function(e,t){var n=t.s,r=t.sc;U_(e)&&(e=w_.scrollingElement||T_);var i=L_.indexOf(e),a=r===Z_.sc?1:2;!~i&&(i=L_.push(e)-1),L_[i+a]||W_(e,`scroll`,J_);var o=L_[i+a],s=o||(L_[i+a]=Y_(H_(e,n),!0)||(U_(e)?r:Y_(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=x_.getProperty(e,`scrollBehavior`)===`smooth`),s},t1=function(e,t,n){var r=e,i=e,a=z_(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=z_();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=z_();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},n1=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},r1=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},i1=function(){k_=x_.core.globals().ScrollTrigger,k_&&k_.core&&V_()},a1=function(e){return x_=e||P_(),!S_&&x_&&typeof document<`u`&&document.body&&(C_=window,w_=document,T_=w_.documentElement,E_=w_.body,A_=[C_,w_,T_,E_],x_.utils.clamp,N_=x_.core.context||function(){},O_=`onpointerenter`in E_?`pointer`:`mouse`,D_=o1.isTouch=C_.matchMedia&&C_.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in C_||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,M_=o1.eventTypes=(`ontouchstart`in T_?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in T_?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return F_=0},500),S_=1),k_||i1(),S_};X_.op=Z_,L_.cache=0;var o1=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){S_||a1(x_)||console.warn(`Please gsap.registerPlugin(Observer)`),k_||i1();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,F=e.onEnable,I=e.onDisable,ee=e.onClick,te=e.scrollSpeed,ne=e.capture,re=e.allowClicks,L=e.lockAxis,ie=e.onLockAxis;this.target=i=Q_(i)||T_,this.vars=e,u&&=x_.utils.toArray(u),t||=1e-9,n||=0,d||=1,te||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(C_.getComputedStyle(E_).lineHeight)||22;var R,z,B,ae,V,oe,se,H=this,U=0,ce=0,le=e.passive||!s&&e.passive!==!1,ue=e1(i,X_),W=e1(i,Z_),de=ue(),fe=W(),pe=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&M_[0]===`pointerdown`,G=U_(i),me=i.ownerDocument||w_,he=[0,0,0],ge=[0,0,0],K=0,_e=function(){return K=z_()},q=function(e,t){return(H.event=e)&&u&&$_(e.target,u)||t&&pe&&e.pointerType!==`touch`||A&&A(e,t)},J=function(){H._vx.reset(),H._vy.reset(),z.pause(),c&&c(H)},ve=function(){var e=H.deltaX=r1(he),n=H.deltaY=r1(ge),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(H,e,n,he,ge),r&&(v&&H.deltaX>0&&v(H),y&&H.deltaX<0&&y(H),S&&S(H),T&&H.deltaX<0!=U<0&&T(H),U=H.deltaX,he[0]=he[1]=he[2]=0),i&&(x&&H.deltaY>0&&x(H),b&&H.deltaY<0&&b(H),C&&C(H),E&&H.deltaY<0!=ce<0&&E(H),ce=H.deltaY,ge[0]=ge[1]=ge[2]=0),(ae||B)&&(k&&k(H),B&&=(p&&B===1&&p(H),h&&h(H),0),ae=!1),oe&&!(oe=!1)&&ie&&ie(H),V&&=(P(H),!1),R=0},ye=function(e,t,n){he[n]+=e,ge[n]+=t,H._vx.update(e),H._vy.update(t),o?R||=requestAnimationFrame(ve):ve()},be=function(e,t){L&&!se&&(H.axis=se=Math.abs(e)>Math.abs(t)?`x`:`y`,oe=!0),se!==`y`&&(he[2]+=e,H._vx.update(e,!0)),se!==`x`&&(ge[2]+=t,H._vy.update(t,!0)),o?R||=requestAnimationFrame(ve):ve()},xe=function(e){if(!q(e,1)){e=n1(e,s);var t=e.clientX,r=e.clientY,i=t-H.x,a=r-H.y,o=H.isDragging;H.x=t,H.y=r,(o||(i||a)&&(Math.abs(H.startX-t)>=n||Math.abs(H.startY-r)>=n))&&(B||=o?2:1,o||(H.isDragging=!0),be(i,a))}},Se=H.onPress=function(e){q(e,1)||e&&e.button||(H.axis=se=null,z.pause(),H.isPressed=!0,e=n1(e),U=ce=0,H.startX=H.x=e.clientX,H.startY=H.y=e.clientY,H._vx.reset(),H._vy.reset(),W_(j?i:me,M_[1],xe,le,!0),H.deltaX=H.deltaY=0,g&&g(H))},Ce=H.onRelease=function(e){if(!q(e,1)){G_(j?i:me,M_[1],xe,!0);var t=!isNaN(H.y-H.startY),n=H.isDragging,r=n&&(Math.abs(H.x-H.startX)>3||Math.abs(H.y-H.startY)>3),a=n1(e);!r&&t&&(H._vx.reset(),H._vy.reset(),s&&re&&x_.delayedCall(.08,function(){if(z_()-K>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(me.createEvent){var t=me.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,C_,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),H.isDragging=H.isGesturing=H.isPressed=!1,c&&n&&!j&&z.restart(!0),B&&ve(),m&&n&&m(H),_&&_(H,r)}},we=function(e){return e.touches&&e.touches.length>1&&(H.isGesturing=!0)&&M(e,H.isDragging)},Te=function(){return(H.isGesturing=!1)||N(H)},Ee=function(e){if(!q(e)){var t=ue(),n=W();ye((t-de)*te,(n-fe)*te,1),de=t,fe=n,c&&z.restart(!0)}},De=function(e){if(!q(e)){e=n1(e,s),P&&(V=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?C_.innerHeight:1)*d;ye(e.deltaX*t,e.deltaY*t,0),c&&!j&&z.restart(!0)}},Oe=function(e){if(!q(e)){var t=e.clientX,n=e.clientY,r=t-H.x,i=n-H.y;H.x=t,H.y=n,ae=!0,c&&z.restart(!0),(r||i)&&be(r,i)}},ke=function(e){H.event=e,D(H)},Ae=function(e){H.event=e,O(H)},je=function(e){return q(e)||n1(e,s)&&ee(H)};z=H._dc=x_.delayedCall(l||.25,J).pause(),H.deltaX=H.deltaY=0,H._vx=t1(0,50,!0),H._vy=t1(0,50,!0),H.scrollX=ue,H.scrollY=W,H.isDragging=H.isGesturing=H.isPressed=!1,N_(this),H.enable=function(e){return H.isEnabled||(W_(G?me:i,`scroll`,J_),r.indexOf(`scroll`)>=0&&W_(G?me:i,`scroll`,Ee,le,ne),r.indexOf(`wheel`)>=0&&W_(i,`wheel`,De,le,ne),(r.indexOf(`touch`)>=0&&D_||r.indexOf(`pointer`)>=0)&&(W_(i,M_[0],Se,le,ne),W_(me,M_[2],Ce),W_(me,M_[3],Ce),re&&W_(i,`click`,_e,!0,!0),ee&&W_(i,`click`,je),M&&W_(me,`gesturestart`,we),N&&W_(me,`gestureend`,Te),D&&W_(i,O_+`enter`,ke),O&&W_(i,O_+`leave`,Ae),k&&W_(i,O_+`move`,Oe)),H.isEnabled=!0,H.isDragging=H.isGesturing=H.isPressed=ae=B=!1,H._vx.reset(),H._vy.reset(),de=ue(),fe=W(),e&&e.type&&Se(e),F&&F(H)),H},H.disable=function(){H.isEnabled&&(I_.filter(function(e){return e!==H&&U_(e.target)}).length||G_(G?me:i,`scroll`,J_),H.isPressed&&(H._vx.reset(),H._vy.reset(),G_(j?i:me,M_[1],xe,!0)),G_(G?me:i,`scroll`,Ee,ne),G_(i,`wheel`,De,ne),G_(i,M_[0],Se,ne),G_(me,M_[2],Ce),G_(me,M_[3],Ce),G_(i,`click`,_e,!0),G_(i,`click`,je),G_(me,`gesturestart`,we),G_(me,`gestureend`,Te),G_(i,O_+`enter`,ke),G_(i,O_+`leave`,Ae),G_(i,O_+`move`,Oe),H.isEnabled=H.isPressed=H.isDragging=!1,I&&I(H))},H.kill=H.revert=function(){H.disable();var e=I_.indexOf(H);e>=0&&I_.splice(e,1),j_===H&&(j_=0)},I_.push(H),j&&U_(i)&&(j_=H),H.enable(f)},b_(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();o1.version=`3.15.1`,o1.create=function(e){return new o1(e)},o1.register=a1,o1.getAll=function(){return I_.slice()},o1.getById=function(e){return I_.filter(function(t){return t.vars.id===e})[0]},P_()&&x_.registerPlugin(o1);var $,s1,c1,l1,u1,d1,f1,p1,m1,h1,g1,_1,v1,y1,b1,x1,S1,C1,w1,T1,E1,D1,O1,k1,A1,j1,M1,N1,P1,F1,I1,L1,R1,z1,B1=1,V1=Date.now,H1=V1(),U1=0,W1=0,G1=function(e,t,n){var r=s0(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},K1=function(e,t){return t&&(!s0(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},q1=function e(){return W1&&requestAnimationFrame(e)},J1=function(){return y1=1},Y1=function(){return y1=0},X1=function(e){return e},Z1=function(e){return Math.round(e*1e5)/1e5||0},Q1=function(){return typeof window<`u`},$1=function(){return $||Q1()&&($=window.gsap)&&$.registerPlugin&&$},e0=function(e){return!!~f1.indexOf(e)},t0=function(e){return(e===`Height`?I1:c1[`inner`+e])||u1[`client`+e]||d1[`client`+e]},n0=function(e){return H_(e,`getBoundingClientRect`)||(e0(e)?function(){return kv.width=c1.innerWidth,kv.height=I1,kv}:function(){return M0(e)})},r0=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=H_(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?t0(i):e[`client`+i])||0}},i0=function(e,t){return!t||~R_.indexOf(e)?n0(e):function(){return kv}},a0=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=H_(e,n))?a()-n0(e)()[i]:e0(e)?(u1[n]||d1[n])-t0(r):e[n]-e[`offset`+r])},o0=function(e,t){for(var n=0;n<w1.length;n+=3)(!t||~t.indexOf(w1[n+1]))&&e(w1[n],w1[n+1],w1[n+2])},s0=function(e){return typeof e==`string`},c0=function(e){return typeof e==`function`},l0=function(e){return typeof e==`number`},u0=function(e){return typeof e==`object`},d0=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},f0=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},p0=Math.abs,m0=`left`,h0=`top`,g0=`right`,_0=`bottom`,v0=`width`,y0=`height`,b0=`Right`,x0=`Left`,S0=`Top`,C0=`Bottom`,w0=`padding`,T0=`margin`,E0=`Width`,D0=`Height`,O0=`px`,k0=function(e){return c1.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},A0=function(e){var t=k0(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},j0=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},M0=function(e,t){var n=t&&k0(e)[b1]!==`matrix(1, 0, 0, 1, 0, 0)`&&$.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},N0=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},P0=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},F0=function(e){return function(t){return $.utils.snap(P0(e),t)}},I0=function(e){var t=$.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},L0=function(e){return function(t,n){return I0(P0(e))(t,n.direction)}},R0=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},z0=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},B0=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},V0=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},H0={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},U0={toggleActions:`play`,anticipatePin:0},W0={top:0,left:0,center:.5,bottom:1,right:1},G0=function(e,t){if(s0(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in W0?W0[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},K0=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=l1.createElement(`div`),m=e0(n)||H_(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?d1:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===Z_?g0:_0)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],q0(p,0,r,_),p},q0=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+E0]=1,i[`border`+o+E0]=0,i[n.p]=t+`px`,$.set(e,i)},J0=[],Y0={},X0,Z0=function(){return V1()-U1>34&&(X0||=requestAnimationFrame(bv))},Q0=function(){(!O1||!O1.isPressed||O1.startX>d1.clientWidth)&&(L_.cache++,O1?X0||=requestAnimationFrame(bv):bv(),U1||iv(`scrollStart`),U1=V1())},$0=function(){j1=c1.innerWidth,A1=c1.innerHeight},ev=function(e){L_.cache++,(e===!0||!v1&&!D1&&!l1.fullscreenElement&&!l1.webkitFullscreenElement&&(!k1||j1!==c1.innerWidth||Math.abs(c1.innerHeight-A1)>c1.innerHeight*.25))&&p1.restart(!0)},tv={},nv=[],rv=function e(){return B0(Iv,`scrollEnd`,e)||gv(!0)},iv=function(e){return tv[e]&&tv[e].map(function(e){return e()})||nv},av=[],ov=function(e){for(var t=0;t<av.length;t+=5)(!e||av[t+4]&&av[t+4].query===e)&&(av[t].style.cssText=av[t+1],av[t].getBBox&&av[t].setAttribute(`transform`,av[t+2]||``),av[t+3].uncache=1)},sv=function(){L_.cache++,L_.forEach(function(e){return c0(e)&&(e.rec=e())})},cv=function(e,t){var n;for(x1=0;x1<J0.length;x1++)n=J0[x1],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));L1=!0,t&&ov(t),t||iv(`revert`)},lv=function(e,t){L_.cache++,(t||!uv)&&L_.forEach(function(e){return c0(e)&&e.cacheID++&&(e.rec=0)}),s0(e)&&(P1=e,c1.history.scrollRestoration!==e&&(c1.history.scrollRestoration=e))},uv,dv=0,fv,pv=function(){if(fv!==dv){var e=fv=dv;requestAnimationFrame(function(){return e===dv&&gv(!0)})}},mv=function(){d1.appendChild(F1),I1=!O1&&F1.offsetHeight||c1.innerHeight,d1.removeChild(F1)},hv=function(e){return m1(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},gv=function(e,t){if(u1=l1.documentElement,d1=l1.body,f1=[c1,l1,u1,d1],U1&&!e&&!L1)z0(Iv,`scrollEnd`,rv);else{mv(),uv=Iv.isRefreshing=!0,L1||sv();var n=iv(`refreshInit`);T1&&Iv.sort(),t||cv(),L_.forEach(function(e){c0(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),J0.slice(0).forEach(function(e){return e.refresh()}),L1=!1,J0.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),R1=1,hv(!0),J0.forEach(function(e){var t=a0(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),hv(!1),R1=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),L_.forEach(function(e){c0(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),lv(P1,1),p1.pause(),dv++,uv=2,bv(2),J0.forEach(function(e){return c0(e.vars.onRefresh)&&e.vars.onRefresh(e)}),uv=Iv.isRefreshing=!1,iv(`refresh`)}},_v=0,vv=1,yv,bv=function(e){if(e===2||!uv&&!L1){Iv.isUpdating=!0,yv&&yv.update(0);var t=J0.length,n=V1(),r=n-H1>=50,i=t&&J0[0].scroll();if(vv=_v>i?-1:1,uv||(_v=i),r&&(U1&&!y1&&n-U1>200&&(U1=0,iv(`scrollEnd`)),g1=H1,H1=n),vv<0){for(x1=t;x1-->0;)J0[x1]&&J0[x1].update(0,r);vv=1}else for(x1=0;x1<t;x1++)J0[x1]&&J0[x1].update(0,r);Iv.isUpdating=!1}X0=0},xv=[m0,h0,_0,g0,T0+C0,T0+b0,T0+S0,T0+x0,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],Sv=xv.concat([v0,y0,`boxSizing`,`max`+E0,`max`+D0,`position`,T0,w0,w0+S0,w0+b0,w0+C0,w0+x0]),Cv=function(e,t,n){Ev(n);var r=e._gsap;if(r.spacerIsNative)Ev(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},wv=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=xv.length,a=t.style,o=e.style,s;i--;)s=xv[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[_0]=o[g0]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[v0]=N0(e,X_)+O0,a[y0]=N0(e,Z_)+O0,a[w0]=o[T0]=o[h0]=o[m0]=`0`,Ev(r),o[v0]=o[`max`+E0]=n[v0],o[y0]=o[`max`+D0]=n[y0],o[w0]=n[w0],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Tv=/([A-Z])/g,Ev=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||$.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(Tv,`-$1`).toLowerCase())}},Dv=function(e){for(var t=Sv.length,n=e.style,r=[],i=0;i<t;i++)r.push(Sv[i],n[Sv[i]]);return r.t=e,r},Ov=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},kv={left:0,top:0},Av=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){c0(e)&&(e=e(s)),s0(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?G0(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),l0(e))f&&(e=$.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&q0(o,n,r,!0);else{c0(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=Q_(t,s)||d1,y=M0(_)||{},y&&(y.left||y.top)||k0(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=M0(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=G0(v[0],y[r.d]),x=G0(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&q0(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,q0(a,C,r,w&&C>20||!w&&(u?Math.max(d1[h],u1[h]):a.parentNode[h])<=C+1),u&&(c=M0(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+O0))}return f&&_&&(h=M0(_),f.seek(d),g=M0(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},jv=/(webkit|moz|length|cssText|inset)/i,Mv=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===d1){for(a in e._stOrig=i.cssText,o=k0(e),o)!+a&&!jv.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;$.core.getCache(e).uncache=1,t.appendChild(e)}},Nv=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t),r}},Pv=function(e,t,n){var r={};r[t.p]=`+=`+n,$.set(e,r)},Fv=function(e,t){var n=e1(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=Nv(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){L_.cache++,t.tween&&bv()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=$.to(e,a),l};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},z0(e,`wheel`,n.wheelHandler),Iv.isTouch&&z0(e,`touchmove`,n.wheelHandler),i},Iv=function(){function e(t,n){s1||e.register($)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),N1(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!W1)this.update=this.refresh=this.kill=X1;else{t=j0(s0(t)||l0(t)||t.nodeType?{trigger:t}:t,U0);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?X_:Z_,T=!l&&l!==0,E=Q_(t.scroller||c1),D=$.core.getCache(E),O=e0(E),k=(`pinType`in t?t.pinType:H_(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:U0.markers,N=O?0:parseFloat(k0(E)[`border`+w.p2+E0])||0,P=this,F=t.onRefreshInit&&function(){return t.onRefreshInit(P)},I=r0(E,O,w),ee=i0(E,O),te=0,ne=0,re=0,L=e1(E,w),ie,R,z,B,ae,V,oe,se,H,U,ce,le,ue,W,de,fe,pe,G,me,he,ge,K,_e,q,J,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):L,B=L(),L1&&L.rec==null&&(L.rec=B),P.vars=t,n||=t.animation,`refreshPriority`in t&&(T1=1,t.refreshPriority===-9999&&(yv=P)),D.tweenScroll=D.tweenScroll||{top:Fv(E,Z_),left:Fv(E,X_)},P.tweenTo=ie=D.tweenScroll[w.p],P.scrubDuration=function(e){Te=l0(e)&&e,Te?we?we.duration(e):we=$.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:Te,paused:!0,onComplete:function(){return h&&h(P)}}):(we&&we.progress(1).kill(),we=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),Se=0,o||=n.vars.id),v&&((!u0(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in d1.style&&$.set(O?[d1,u1]:E,{scrollBehavior:`auto`}),L_.forEach(function(e){return c0(e)&&e.target===(O?l1.scrollingElement||u1:E)&&(e.smooth=!1)}),z=c0(v.snapTo)?v.snapTo:v.snapTo===`labels`?F0(n):v.snapTo===`labelsDirectional`?L0(n):v.directional===!1?$.utils.snap(v.snapTo):function(e,t){return I0(v.snapTo)(e,V1()-ne<500?0:t.direction)},Ee=v.duration||{min:.1,max:2},Ee=u0(Ee)?h1(Ee.min,Ee.max):h1(Ee,Ee),De=$.delayedCall(v.delay||Te/2||.1,function(){var e=L(),t=V1()-ne<500,r=ie.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!y1&&te!==e){var i=(e-V)/W,a=n&&!T?n.totalProgress():i,o=t?0:(a-Ce)/(V1()-g1)*1e3||0,s=$.utils.clamp(-i,1-i,p0(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=z(c,P),l0(l)||(l=c),u=Math.max(0,Math.round(V+l*W)),e<=oe&&e>=V&&u!==e){if(r&&!r._initted&&r.data<=p0(u-e))return;v.inertia===!1&&(s=l-i),ie(u,{duration:Ee(p0(Math.max(p0(c-a),p0(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:p0(u-e),onInterrupt:function(){return De.restart(!0)&&p&&f0(P,p)},onComplete:function(){P.update(),te=L(),n&&!T&&(we?we.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),Se=Ce=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&f0(P,m)}},e,s*W,u-e-s*W),f&&f0(P,f,ie.tween)}}else P.isActive&&te!==e&&De.restart(!0)}).pause()),o&&(Y0[o]=P),u=P.trigger=Q_(u||d!==!0&&d),je=u&&u._gsap&&u._gsap.stRevert,je&&=je(P),d=d===!0?u:Q_(d),s0(a)&&(a={targets:u,className:a}),d&&(f===!1||f===T0||(f=!f&&d.parentNode&&d.parentNode.style&&k0(d.parentNode).display===`flex`?!1:w0),P.pin=d,R=$.core.getCache(d),R.spacer?de=R.pinState:(b&&(b=Q_(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),R.spacerIsNative=!!b,b&&(R.spacerState=Dv(b))),R.spacer=G=b||l1.createElement(`div`),G.classList.add(`pin-spacer`),o&&G.classList.add(`pin-spacer-`+o),R.pinState=de=Dv(d)),t.force3D!==!1&&$.set(d,{force3D:!0}),P.spacer=G=R.spacer,xe=k0(d),q=xe[f+w.os2],he=$.getProperty(d),ge=$.quickSetter(d,w.a,O0),wv(d,G,xe),pe=Dv(d)),M){le=u0(M)?j0(M,H0):H0,U=K0(`scroller-start`,o,E,w,le,0),ce=K0(`scroller-end`,o,E,w,le,0,U),me=U[`offset`+w.op.d2];var Me=Q_(H_(E,`content`)||E);se=this.markerStart=K0(`start`,o,Me,w,le,me,0,x),H=this.markerEnd=K0(`end`,o,Me,w,le,me,0,x),x&&(Ae=$.quickSetter([se,H],w.a,O0)),!k&&!(R_.length&&H_(E,`fixedMarkers`)===!0)&&(A0(O?d1:E),$.set([U,ce],{force3D:!0}),ve=$.quickSetter(U,w.a,O0),be=$.quickSetter(ce,w.a,O0))}if(x){var Ne=x.vars.onUpdate,Pe=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),Ne&&Ne.apply(x,Pe||[])})}if(P.previous=function(){return J0[J0.indexOf(P)-1]},P.next=function(){return J0[J0.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=v1;r!==P.isReverted&&(r&&(Oe=Math.max(L(),P.scroll.rec||0),re=P.progress,ke=n&&n.progress()),se&&[se,H,U,ce].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(v1=P,P.update(r)),!d||y&&P.isActive||(r?Cv(d,G,de):wv(d,G,k0(d),J)),r||P.update(r),v1=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!v1&&P.enabled||i){if(d&&r&&U1)z0(e,`scrollEnd`,rv);else{!uv&&F&&F(P),v1=P,ie.tween&&!a&&(ie.tween.kill(),ie.tween=0),we&&we.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=I(),l=ee(),m=x?x.duration():a0(E,w),h=W<=.01||!W,g=0,_=o||0,v=u0(a)?a.end:t.end,b=t.endTrigger||u,S=u0(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&Q_(t.pinnedContainer,P),D=u&&Math.max(0,J0.indexOf(P))||0,A=D,j,R,z,le,me,ge,q,ve,be,xe,Se,Ce,Te;for(M&&u0(a)&&(Ce=$.getProperty(U,w.p),Te=$.getProperty(ce,w.p));A-->0;)ge=J0[A],ge.end||ge.refresh(0,1)||(v1=P),q=ge.pin,q&&(q===u||q===d||q===C)&&!ge.isReverted&&(xe||=[],xe.unshift(ge),ge.revert(!0,!0)),ge!==J0[A]&&(D--,A--);for(c0(S)&&(S=S(P)),S=G1(S,`start`,P),V=Av(S,u,s,w,L(),se,U,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),c0(v)&&(v=v(P)),s0(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(s0(S)?S.split(` `)[0]:``)+v:(g=G0(v.substr(2),s),v=s0(S)?S:(x?$.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,V):V)+g,b=u)),v=G1(v,`end`,P),oe=Math.max(V,Av(v||(b?`100% 0`:m),b,s,w,L()+g,H,ce,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)ge=J0[A]||{},q=ge.pin,q&&ge.start-ge._pinPush<=V&&!x&&ge.end>0&&(j=ge.end-(P._startClamp?Math.max(0,ge.start):ge.start),(q===u&&ge.start-ge._pinPush<V||q===C)&&isNaN(S)&&(g+=j*(1-ge.progress)),q===d&&(_+=j));if(V+=g,oe+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!uv&&(P._endClamp=oe||-.001,oe=Math.min(oe,a0(E,w))),W=oe-V||(V-=.01)&&.001,h&&(re=$.utils.clamp(0,1,$.utils.normalize(V,oe,Oe))),P._pinPush=_,se&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+L()),$.set([se,H],j)),d&&!(R1&&P.end>=a0(E,w)))j=k0(d),le=w===Z_,z=L(),K=parseFloat(he(w.a))+_,!m&&oe>1&&(Se=(O?l1.scrollingElement||u1:E).style,Se={style:Se,value:Se[`overflow`+w.a.toUpperCase()]},O&&k0(d1)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(Se.style[`overflow`+w.a.toUpperCase()]=`scroll`)),wv(d,G,j),pe=Dv(d),R=M0(d,!0),ve=k&&e1(E,le?X_:Z_)(),f?(J=[f+w.os2,W+_+O0],J.t=G,A=f===w0?N0(d,w)+W+_:0,A&&(J.push(w.d,A+O0),G.style.flexBasis!==`auto`&&(G.style.flexBasis=A+O0)),Ev(J),C&&J0.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&L(Oe)):(A=N0(d,w),A&&G.style.flexBasis!==`auto`&&(G.style.flexBasis=A+O0)),k&&(me={top:R.top+(le?z-V:ve)+O0,left:R.left+(le?ve:z-V)+O0,boxSizing:`border-box`,position:`fixed`},me[v0]=me[`max`+E0]=Math.ceil(R.width)+O0,me[y0]=me[`max`+D0]=Math.ceil(R.height)+O0,me[T0]=me[T0+S0]=me[T0+b0]=me[T0+C0]=me[T0+x0]=`0`,me[w0]=j[w0],me[w0+S0]=j[w0+S0],me[w0+b0]=j[w0+b0],me[w0+C0]=j[w0+C0],me[w0+x0]=j[w0+x0],fe=Ov(de,me,y),uv&&L(0)),n?(be=n._initted,E1(1),n.render(n.duration(),!0,!0),_e=he(w.a)-K+W+_,ye=Math.abs(W-_e)>1,k&&ye&&fe.splice(fe.length-2,2),n.render(0,!0,!0),be||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),E1(0)):_e=W,Se&&(Se.value?Se.style[`overflow`+w.a.toUpperCase()]=Se.value:Se.style.removeProperty(`overflow-`+w.a));else if(u&&L()&&!x)for(R=u.parentNode;R&&R!==d1;)R._pinOffset&&(V-=R._pinOffset,oe-=R._pinOffset),R=R.parentNode;xe&&xe.forEach(function(e){return e.revert(!1,!0)}),P.start=V,P.end=oe,B=ae=uv?Oe:L(),x||uv||L1||(B<Oe&&L(Oe),P.scroll.rec=0),P.revert(!1,!0),ne=V1(),De&&(te=-1,De.restart(!0)),v1=0,n&&T&&(n._initted||ke)&&n.progress()!==ke&&n.progress(ke||0,!0).render(n.time(),!0,!0),(h||re!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||re||n.vars.immediateRender!==!1)&&n.totalProgress(x&&V<-.001&&!re?$.utils.normalize(V,oe,0):re,!0),P.progress=h||(B-V)/W===re?0:re),d&&f&&(G._pinOffset=Math.round(P.progress*_e)),we&&we.invalidate(),isNaN(Ce)||(Ce-=$.getProperty(U,w.p),Te-=$.getProperty(ce,w.p),Pv(U,w,Ce),Pv(se,w,Ce-(o||0)),Pv(ce,w,Te),Pv(H,w,Te-(o||0))),h&&!uv&&P.update(),c&&!uv&&!ue&&(ue=!0,c(P),ue=!1)}}},P.getVelocity=function(){return(L()-ae)/(V1()-g1)*1e3||0},P.endAnimation=function(){d0(P.callbackAnimation),n&&(we?we.progress(1):n.paused()?T||d0(n,P.direction<0,1):d0(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(V||P.refresh()||V)+n.labels[e]/n.duration()*W||0},P.getTrailing=function(e){var t=J0.indexOf(P),n=P.direction>0?J0.slice(0,t).reverse():J0.slice(t+1);return(s0(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=V:e.start>=oe})},P.update=function(e,t,r){if(!x||r||e){var o=uv===!0?Oe:P.scroll(),c=e?0:(o-V)/W,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,F;if(t&&(ae=B,B=x?L():o,v&&(Ce=Se,Se=n&&!T?n.totalProgress():u)),m&&d&&!v1&&!B1&&U1&&(!u&&V<o+(o-ae)/(V1()-g1)*m?u=1e-4:u===1&&oe>o+(o-ae)/(V1()-g1)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!v1&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],F=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||F)&&(F||l||!n)&&(c0(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(we&&!v1&&!B1?(we._dp._time-we._start!==we._time&&we.render(we._dp._time-we._start),we.resetTo?we.resetTo(`totalProgress`,u,n._tTime/n._tDur):(we.vars.totalProgress=u,we.invalidate().restart())):n&&n.totalProgress(u,!!(v1&&(ne||e)))),d){if(e&&f&&(G.style[f+w.os2]=q),!k)ge(Z1(K+_e*u));else if(O){if(N=!e&&u>p&&oe+1>o&&o+1>=a0(E,w),y){if(!e&&(h||N)){var I=M0(d,!0),ee=o-V;Mv(d,d1,I.top+(w===Z_?ee:0)+O0,I.left+(w===Z_?0:ee)+O0)}else Mv(d,G)}Ev(h||N?fe:pe),ye&&u<1&&h||ge(K+(u===1&&!N?_e:0))}}v&&!ie.tween&&!v1&&!B1&&De.restart(!0),a&&(M||_&&u&&(u<1||!z1))&&m1(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!v1?(T&&(F&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!z1)&&(s&&M&&f0(P,s),A[b]&&f0(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&f0(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>(l0(S)?S:2500)&&(d0(P.callbackAnimation),we?we.progress(1):d0(n,D===`reverse`?1:!u,1))):T&&i&&!v1&&i(P)}if(be){var te=x?o/x.duration()*(x._caScrollDist||0):o;ve(te+ +!!U._isFlipped),be(te)}Ae&&Ae(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,z0(E,`resize`,ev),O||z0(E,`scroll`,Q0),F&&z0(e,`refreshInit`,F),t!==!1&&(P.progress=re=0,B=ae=te=L()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&ie?ie.tween:we},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:K1(e,n&&!!P._startClamp),end:K1(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(J&&e){var t=J.indexOf(w.d)+1;J[t]=parseFloat(J[t])+e+O0,J[1]=parseFloat(J[1])+e+O0,Ev(J)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||we&&we.pause(),Oe=0,R&&(R.uncache=1),F&&B0(e,`refreshInit`,F),De&&(De.pause(),ie.tween&&ie.tween.kill()&&(ie.tween=0)),!O)){for(var r=J0.length;r--;)if(J0[r].scroller===E&&J0[r]!==P)return;B0(E,`resize`,ev),O||B0(E,`scroll`,Q0)}},P.kill=function(e,r){P.disable(e,r),we&&!r&&we.kill(),o&&delete Y0[o];var i=J0.indexOf(P);i>=0&&J0.splice(i,1),i===x1&&vv>0&&x1--,i=0,J0.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||uv||L1||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),se&&[se,H,U,ce].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),yv===P&&(yv=0),d&&(R&&(R.uncache=1),i=0,J0.forEach(function(e){return e.pin===d&&i++}),i||(R.spacer=0)),t.onKill&&t.onKill(P)},J0.push(P),P.enable(!1,!1),je&&je(P),n&&n.add&&!W){var Fe=P.update;P.update=function(){P.update=Fe,L_.cache++,V||oe||P.refresh()},$.delayedCall(.01,P.update),W=.01,V=oe=0}else P.refresh();d&&pv()}},e.register=function(t){return s1||=($=t||$1(),Q1()&&window.document&&e.enable(),W1),s1},e.defaults=function(e){if(e)for(var t in e)U0[t]=e[t];return U0},e.disable=function(e,t){W1=0,J0.forEach(function(n){return n[t?`kill`:`disable`](e)}),B0(c1,`wheel`,Q0),B0(l1,`scroll`,Q0),clearInterval(_1),B0(l1,`touchcancel`,X1),B0(d1,`touchstart`,X1),R0(B0,l1,`pointerdown,touchstart,mousedown`,J1),R0(B0,l1,`pointerup,touchend,mouseup`,Y1),p1.kill(),o0(B0);for(var n=0;n<L_.length;n+=3)V0(B0,L_[n],L_[n+1]),V0(B0,L_[n],L_[n+2])},e.enable=function(){if(c1=window,l1=document,u1=l1.documentElement,d1=l1.body,$){if(m1=$.utils.toArray,h1=$.utils.clamp,N1=$.core.context||X1,E1=$.core.suppressOverwrites||X1,P1=c1.history.scrollRestoration||`auto`,_v=c1.pageYOffset||0,$.core.globals(`ScrollTrigger`,e),d1){W1=1,F1=document.createElement(`div`),F1.style.height=`100vh`,F1.style.position=`absolute`,mv(),q1(),o1.register($),e.isTouch=o1.isTouch,M1=o1.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),k1=o1.isTouch===1,z0(c1,`wheel`,Q0),f1=[c1,l1,u1,d1],$.matchMedia?(e.matchMedia=function(e){var t=$.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},$.addEventListener(`matchMediaInit`,function(){sv(),cv()}),$.addEventListener(`matchMediaRevert`,function(){return ov()}),$.addEventListener(`matchMedia`,function(){gv(0,1),iv(`matchMedia`)}),$.matchMedia().add(`(orientation: portrait)`,function(){return $0(),$0})):console.warn(`Requires GSAP 3.11.0 or later`),$0(),z0(l1,`scroll`,Q0);var t=d1.hasAttribute(`style`),n=d1.style,r=n.borderTopStyle,i=$.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=M0(d1),Z_.m=Math.round(a.top+Z_.sc())||0,X_.m=Math.round(a.left+X_.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(d1.setAttribute(`style`,``),d1.removeAttribute(`style`)),_1=setInterval(Z0,250),$.delayedCall(.5,function(){return B1=0}),z0(l1,`touchcancel`,X1),z0(d1,`touchstart`,X1),R0(z0,l1,`pointerdown,touchstart,mousedown`,J1),R0(z0,l1,`pointerup,touchend,mouseup`,Y1),b1=$.utils.checkPrefix(`transform`),Sv.push(b1),s1=V1(),p1=$.delayedCall(.2,gv).pause(),w1=[l1,`visibilitychange`,function(){var e=c1.innerWidth,t=c1.innerHeight;l1.hidden?(S1=e,C1=t):(S1!==e||C1!==t)&&ev()},l1,`DOMContentLoaded`,gv,c1,`load`,gv,c1,`resize`,ev],o0(z0),J0.forEach(function(e){return e.enable(0,1)}),o=0;o<L_.length;o+=3)V0(B0,L_[o],L_[o+1]),V0(B0,L_[o],L_[o+2])}else l1&&l1.addEventListener(`DOMContentLoaded`,function t(){e.enable(),l1.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(z1=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(_1)||(_1=n)&&setInterval(Z0,n),`ignoreMobileResize`in t&&(k1=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(o0(B0)||o0(z0,t.autoRefreshEvents||`none`),D1=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=Q_(e),r=L_.indexOf(n),i=e0(n);~r&&L_.splice(r,i?6:2),t&&(i?R_.unshift(c1,t,d1,t,u1,t):R_.unshift(n,t))},e.clearMatchMedia=function(e){J0.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(s0(e)?Q_(e):e).getBoundingClientRect(),i=r[n?v0:y0]*t||0;return n?r.right-i>0&&r.left+i<c1.innerWidth:r.bottom-i>0&&r.top+i<c1.innerHeight},e.positionInViewport=function(e,t,n){s0(e)&&(e=Q_(e));var r=e.getBoundingClientRect(),i=r[n?v0:y0],a=t==null?i/2:t in W0?W0[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/c1.innerWidth:(r.top+a)/c1.innerHeight},e.killAll=function(e){if(J0.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=tv.killAll||[];tv={},t.forEach(function(e){return e()})}},e}();Iv.version=`3.15.1`,Iv.saveStyles=function(e){return e?m1(e).forEach(function(e){if(e&&e.style){var t=av.indexOf(e);t>=0&&av.splice(t,5),av.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),$.core.getCache(e),N1())}}):av},Iv.revert=function(e,t){return cv(!e,t)},Iv.create=function(e,t){return new Iv(e,t)},Iv.refresh=function(e){return e?ev(!0):(s1||Iv.register())&&gv(!0)},Iv.update=function(e){return++L_.cache&&bv(e===!0?2:0)},Iv.clearScrollMemory=lv,Iv.maxScroll=function(e,t){return a0(e,t?X_:Z_)},Iv.getScrollFunc=function(e,t){return e1(Q_(e),t?X_:Z_)},Iv.getById=function(e){return Y0[e]},Iv.getAll=function(){return J0.filter(function(e){return e.vars.id!==`ScrollSmoother`})},Iv.isScrolling=function(){return!!U1},Iv.snapDirectional=I0,Iv.addEventListener=function(e,t){var n=tv[e]||(tv[e]=[]);~n.indexOf(t)||n.push(t)},Iv.removeEventListener=function(e,t){var n=tv[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},Iv.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=$.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&c0(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return c0(a)&&(a=a(),z0(Iv,`refresh`,function(){return a=t.batchMax()})),m1(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(Iv.create(t))}),n};var Lv=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Rv=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(o1.isTouch?` pinch-zoom`:``):`none`,t===u1&&e(d1,n)},zv={auto:1,scroll:1},Bv=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||$.core.getCache(i),o=V1(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==d1&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(zv[(s=k0(i)).overflowY]||zv[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!e0(i)&&(zv[(s=k0(i)).overflowY]||zv[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},Vv=function(e,t,n,r){return o1.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=Bv,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&z0(l1,o1.eventTypes[0],Wv,!1,!0)},onDisable:function(){return B0(l1,o1.eventTypes[0],Wv,!0)}})},Hv=/(input|label|select|textarea)/i,Uv,Wv=function(e){var t=Hv.test(e.target.tagName);(t||Uv)&&(e._gsapAllow=!0,Uv=t)},Gv=function(e){u0(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=Q_(e.target)||u1,l=$.core.globals().ScrollSmoother,u=l&&l.get(),d=M1&&(e.content&&Q_(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=e1(c,Z_),p=e1(c,X_),m=1,h=(o1.isTouch&&c1.visualViewport?c1.visualViewport.scale*c1.visualViewport.width:c1.outerWidth)/c1.innerWidth,g=0,_=c0(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=Vv(c,e.type,!0,i),x=function(){return y=!1},S=X1,C=X1,w=function(){s=a0(c,Z_),C=h1(+!!M1,s),n&&(S=h1(0,a0(c,X_))),v=dv},T=function(){d._gsap.y=Z1(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=Z1(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=Z1((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=L_.cache,bv()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&$.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return M1&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=Z1((c1.visualViewport&&c1.visualViewport.scale||1)/h),D.pause(),e!==m&&Rv(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=dv},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{L_.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=Lv(p,i,o,a0(c,X_)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=Lv(f,i,o,a0(c,Z_)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(M1&&D.vars.scrollY>=s||i>=s-1)&&$.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),V1()-g>1e3&&(v=0,g=V1())},e.onChange=function(e,t,r,i,a){if(dv!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&bv()},e.onEnable=function(){Rv(c,!n&&`x`),Iv.addEventListener(`refresh`,j),z0(c1,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){Rv(c,!0),B0(c1,`resize`,j),Iv.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new o1(e),o.iOS=M1,M1&&!f()&&f(1),M1&&$.ticker.add(X1),A=o._dc,D=$.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:Nv(f,f(),function(){return D.pause()})},onUpdate:bv,onComplete:A.vars.onComplete}),o};Iv.sort=function(e){if(c0(e))return J0.sort(e);var t=c1.pageYOffset||0;return Iv.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+c1.innerHeight}),J0.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},Iv.observe=function(e){return new o1(e)},Iv.normalizeScroll=function(e){if(e===void 0)return O1;if(e===!0&&O1)return O1.enable();if(e===!1)O1&&O1.kill(),O1=e;else{var t=e instanceof o1?e:Gv(e);return O1&&O1.target===t.target&&O1.kill(),e0(t.target)&&(O1=t),t}},Iv.core={_getVelocityProp:t1,_inputObserver:Vv,_scrollers:L_,_proxies:R_,bridge:{ss:function(){U1||iv(`scrollStart`),U1=V1()},ref:function(){return v1}}},$1()&&$.registerPlugin(Iv),v_.registerPlugin(Iv),Iv.config({ignoreMobileResize:!0});var Kv=`narcannet-place`;function qv(){try{return JSON.parse(sessionStorage.getItem(Kv))}catch{return null}}function Jv(e){try{sessionStorage.setItem(Kv,JSON.stringify(e))}catch{}}function Yv({element:e,at:t,returning:n,onProgress:r}){let i=Iv.create({trigger:e,start:`top top`,end:`bottom bottom`,onUpdate:e=>r(e.progress),onRefresh:e=>r(e.progress)}),a=()=>`${window.innerWidth} ${e.offsetHeight}`,o=()=>window.scrollY>i.end?{past:window.scrollY-i.end}:{p:(window.scrollY-i.start)/(i.end-i.start)},s=a(),c=o(),l=e=>{Iv.refresh(),window.scrollTo(0,e.past===void 0?i.start+e.p*(i.end-i.start):i.end+e.past),Iv.update(),s=a(),c=o()},u=()=>{a()===s&&(c=o())},d=()=>{a()!==s&&l(c)},f=()=>Jv(o());window.addEventListener(`scroll`,u,{passive:!0}),window.addEventListener(`resize`,d),window.addEventListener(`pagehide`,f);let p=n?qv():null;return p?l(p):t!==void 0&&l({p:t}),r(i.progress),{restored:!!p,goTo:e=>l({p:e}),stop(){i.kill(),window.removeEventListener(`scroll`,u),window.removeEventListener(`resize`,d),window.removeEventListener(`pagehide`,f)}}}var Xv=e=>Math.min(1,Math.max(0,e)),Zv=e=>e.toLocaleString(`en-US`),Qv=.8;function $v(e,t){let n=Xv(e/Qv)*t.length,r=t.map((e,t)=>Xv(n-t)),i=Math.round(t.reduce((e,t,n)=>e+t.deaths*r[n],0));return{years:Math.floor(n),running:i,growth:r}}var ey=[16849,17415,19394,23518,25785,27424,29813,34425,36010,36450,37004,38329,41340,41502,43982,47055,52404,63632,70237,67367,70630,91799,106699,107941,105007,81313,69973].map((e,t)=>({year:1999+t,deaths:e,provisional:1999+t>=2024})),ty=[`John C. Pooh Bear`,`Jeff S.`,`Vince M.`,`Dave E.`,`Jason S.`,`Danny S.`,`Bear (the one and only)`,`Billy B. & Nick B.`,`Billy lil cousin`,`JJ Coleman`],ny=.25,ry=.04;function iy(e){return{intro:Y(e,0,.2),names:ty.map((t,n)=>Y(e,ny+n*ry,ny+(n+1)*ry)),more:Y(e,.68,.74),family:Y(e,.78,.92)}}v_.registerPlugin(Iv);function ay(e,t){let n=n=>{e.dataset.progress=n.toFixed(4),t(n)},r=Iv.create({trigger:e.querySelector(`.scrub`),start:`top top`,end:`bottom bottom`,onUpdate:e=>n(e.progress),onRefresh:e=>n(e.progress)});return n(r.progress),{stop(){r.kill(),e.dataset.progress=`0`}}}var oy=160;function sy(e){let t=[...e.querySelectorAll(`rect.bar`)],n=[...e.querySelectorAll(`.callout`)],r=e.querySelector(`.tally-number`),i=e.querySelector(`.count-end`),a=e.querySelector(`.chart`),o=0,s=``,c=e=>e.replace(/\d(?=(?:,?\d){0,2}$)/g,()=>String(Math.floor(Math.random()*10))),l=ay(e,e=>{let{running:l,growth:u}=$v(e,ey);t.forEach((e,t)=>{e.style.transform=`scaleY(${u[t]})`});for(let e of n)e.style.opacity=u[ey.findIndex(t=>t.year===+e.dataset.for)];s=Zv(l);let d=l===0||e>=.8;r.textContent=d?s:c(s),clearTimeout(o),d||(o=setTimeout(()=>{r.textContent=s},oy));let f=Y(e,.8,.88);i.style.opacity=f,i.classList.toggle(`shown`,f>.5),a.style.opacity=1-.85*f});return{stop(){l.stop(),clearTimeout(o);for(let e of[...t,...n,i,a])e.removeAttribute(`style`);i.classList.remove(`shown`),r.textContent=Zv(ey.reduce((e,t)=>e+t.deaths,0))}}}var cy=(e,t)=>{e.style.opacity=t,e.style.transform=`translateY(${((1-t)*.5).toFixed(3)}em)`};function ly(e){let t=[...e.querySelectorAll(`.names li`)],n=e.querySelector(`.losses`),r=e.querySelector(`.more`),i=e.querySelector(`.family`),a=ay(e,e=>{let a=iy(e);n.style.opacity=1-a.family,t.forEach((e,t)=>cy(e,a.names[t])),cy(r,a.more),cy(i,a.family)});return{stop(){a.stop();for(let e of[...t,n,r,i])e.removeAttribute(`style`)}}}function uy(e=document){let t=[sy(e.querySelector(`#count`)),ly(e.querySelector(`#why`))];return Iv.refresh(),{stop(){t.forEach(e=>e.stop())}}}var dy=e=>Math.min(1,Math.max(0,e)),fy=(e,t)=>Array.from({length:t},(n,r)=>dy(e*t-r));function py(e){let t=e.querySelectorAll(`.word`);if(t.length)return[...t];let n=[],r=e.ownerDocument.createTreeWalker(e,4);for(;r.nextNode();)n.push(r.currentNode);for(let t of n){let n=t.data.split(/(\s+)/).filter(Boolean).map(t=>{if(/^\s+$/.test(t))return e.ownerDocument.createTextNode(t);let n=e.ownerDocument.createElement(`span`);return n.className=`word`,n.textContent=t,n});t.replaceWith(...n)}return[...e.querySelectorAll(`.word`)]}var my={1:[.25,.42],2:[.42,.58],3:[.58,.75],4:[.75,.9]},hy=44,gy=(e,t,n)=>e+(t-e)*n,_y=e=>e.map(([e,t])=>`${e.toFixed(1)},${t.toFixed(1)}`).join(` `),vy=(e,t)=>{if(e===5)return Y(t,.945,.97);let[n,r]=my[e];return Y(t,n+.004,n+.022)*(1-Y(t,r-.04,r-.024))};function yy(e){let t=t=>e.querySelector(t),n=t(`#logo`),r=t(`#icon`),i=t(`#trim`),a=t(`#beat`),o=t(`#wordmark`),s=t(`#pulse`),c=t(`#pulse .done`),l=t(`#pulse .ahead`),u=t(`.cue`),d=[...e.querySelectorAll(`[data-chapter-copy]`)].map(e=>[Number(e.dataset.chapterCopy),e]),f=d.filter(([e])=>my[e]).map(([e,t])=>[e,py(t.querySelector(`h2`))]),p=a.getAttribute(`points`).split(` `).map(e=>e.split(`,`).map(Number)),m=n.getAttribute(`viewBox`);n.removeAttribute(`viewBox`);function g(e,t,n){let r=Ud(n,e),{scale:i,x:a,y:s}=r;n.width<700&&(i=.88*n.width/910,a=n.width/2-945*i,s=r.y+(e?440:575)*r.scale-190*i),o.setAttribute(`transform`,`translate(${a-(1-t)*40},${s}) scale(${i})`),o.style.opacity=t}return{update(t,n,o,m=0){e.dataset.chapter=t.chapter,e.dataset.progress=n.toFixed(4);let _=t.chapter===5,v=Wd(n,o),y=Y(n,.955,.975);r.setAttribute(`transform`,`translate(${v.x},${v.y}) scale(${v.scale})`),i.style.opacity=_?y:t.wordmark,g(+!!_,_?y:t.wordmark,o),u.style.opacity=1-Y(n,.004,.02);let b=s.getBoundingClientRect().top-e.querySelector(`.stage`).getBoundingClientRect().top,x=_?0:Y(n,.05,.1),S=x*x*(3-2*x),C=1+.05*Math.max(0,Math.sin(m*5))**6*(1-x);a.setAttribute(`points`,_y(p.map(([e,t],n)=>[gy(v.x+(280+(e-280)*C)*v.scale,n/(p.length-1)*o.width,S),gy(v.y+(314+(t-314)*C)*v.scale,b+hy/2+(t-314)*.4,S)]))),a.setAttribute(`stroke-width`,gy(10*v.scale,3,S)),a.style.stroke=`color-mix(in srgb, var(--lime) ${S*100}%, var(--ink))`,a.style.opacity=_?y:1-Y(n,.095,.105);let w=_y(h({width:o.width,height:hy,seconds:m,...t.pulse}));l.setAttribute(`points`,w),c.setAttribute(`points`,w),c.style.clipPath=`inset(-10px ${(1-n)*100}% -10px 0)`,s.style.opacity=Y(n,.09,.1);let T=t.morph>.5?t.chapter+1:t.chapter;s.style.color=T===1||_&&t.reform<.5?`var(--ink)`:`var(--lime)`;for(let[e,t]of d){let r=vy(e,n);t.style.opacity=r,t.classList.toggle(`shown`,r>.5)}for(let[e,t]of f){let[r,i]=my[e];fy(Y(n,r,r+.4*(i-r)),t.length).forEach((e,n)=>{t[n].style.opacity=e;let r=1-e;t[n].style.transform=`translateX(${(-r*1.4).toFixed(3)}em) skewX(${(-r*28).toFixed(1)}deg) scaleX(${(1+r*.5).toFixed(3)})`})}},release(){n.setAttribute(`viewBox`,m),a.setAttribute(`points`,_y(p)),a.setAttribute(`stroke-width`,10);for(let[,e]of d)e.classList.remove(`shown`);for(let[,e]of f)for(let t of e)t.removeAttribute(`style`);for(let e of[r,o])e.removeAttribute(`transform`);for(let e of[i,a,o,u,s,c,...d.map(e=>e[1])])e.removeAttribute(`style`)}}}var by=document.documentElement,xy={1:.33,2:.5,3:.66,4:.82,5:.98},Sy=.5;function Cy(e,t,n){let r=e.querySelector(`#fluid`),i=`idle`,a=0,o=0,s=0,c=0,l={width:1,height:1},u=()=>{e.dataset.splash=i,e.dataset.bursts=a};return u(),t?{resize(e){l=e,t.resize(e)},update(e,d){s=e;let f=st(e);if(f.opacity>0&&i!==`burst`){let e=Jd(rt,l,0).drop;t.clear(),t.burst(ut({x:l.width/2,y:e.y+e.ry},l,n===`light`?8:14)),i=`burst`,a++,o=0,u()}else e<.15&&i===`burst`&&(i=`drained`,o=Sy,u());if(o>0&&(o=Math.max(0,o-d),o===0&&t.clear()),r.style.opacity=Math.max(f.opacity,o/Sy),r.style.backgroundColor=`rgb(30 30 30 / ${f.veil})`,t.smoke(f.soot),e>.2&&i===`burst`){c+=Math.min(d,.1);for(let e=0;e<3;e++){let n=ct(c,l,e);t.stir(n.x,n.y,n.dx,n.dy,{room:!0})}}if(e>.25){let e=Gd(l);r.style.maskImage=r.style.webkitMaskImage=`radial-gradient(circle at ${e.x.toFixed(0)}px ${e.y.toFixed(0)}px, rgb(0 0 0 / 0.28) ${(e.size*.3).toFixed(0)}px, #000 ${(e.size*.62).toFixed(0)}px)`}else r.style.maskImage=r.style.webkitMaskImage=``;(f.running||o>0)&&t.step(d)},stir(e,n,r,a){i===`burst`&&st(s).opacity>0&&t.stir(e,n,r,a)}}:{resize(){},update(){},stir(){}}}var wy=()=>document.readyState===`complete`?Promise.resolve():new Promise(e=>window.addEventListener(`load`,()=>setTimeout(e),{once:!0}));function Ty(){let e=window.innerHeight/2;return[...document.querySelectorAll(`.opening, .chapter, main > section:not(#story), footer`)].find(t=>{let n=t.getBoundingClientRect();return n.top<=e&&n.bottom>e})}function Ey(e,t,n,r,i,a){let o=e.querySelector(`.stage`),s=window.scrollY>0?Ty():null,c=s?.getBoundingClientRect().top,l=()=>({width:o.clientWidth,height:o.clientHeight}),u=0,d=!0,f=!0,p=performance.now(),m=()=>{};i.push(()=>m()),by.classList.add(`live`),i.push(()=>by.classList.remove(`live`,`gel-ready`));let h=yy(e);i.push(()=>h.release());let g=Yv({element:e,returning:a,at:xy[s?.dataset.chapterCopy],onProgress:e=>{u=e}});i.push(()=>g.stop());let _=uy(document);i.push(()=>_.stop()),!g.restored&&s&&!e.contains(s)&&window.scrollBy(0,s.getBoundingClientRect().top-c);let v=l();t.resize(v);let y=Cy(o,n,r);y.resize(v),i.push(()=>{delete o.dataset.splash,delete o.dataset.bursts});let b=Yd(),x=e=>{let n=Math.max(0,e-p)/1e3;b.step(n),p=e,h.update(tt(u),u,v,e/1e3),t.render(u,e/1e3,b.dents()),y.update(u,n)},S=e=>{f&&(d&&x(e),requestAnimationFrame(S))};i.push(()=>{f=!1});let C=new ResizeObserver(()=>{v=l(),t.resize(v),y.resize(v)});C.observe(o),i.push(()=>C.disconnect());let w=new IntersectionObserver(([e])=>{d=e.isIntersecting});w.observe(e),i.push(()=>w.disconnect());let T=new AbortController,E={passive:!0,signal:T.signal};i.push(()=>T.abort());let D=(e,t)=>{d&&b.poke(e.clientX,e.clientY-o.getBoundingClientRect().top,t)};window.addEventListener(`pointermove`,e=>{let t=Math.hypot(e.movementX,e.movementY);t>2&&D(e,Math.min(1,t/40)),t>0&&d&&y.stir(e.clientX,e.clientY-o.getBoundingClientRect().top,e.movementX,e.movementY)},E),window.addEventListener(`pointerdown`,e=>D(e,1),E),e.querySelector(`.ending`).addEventListener(`focusin`,()=>{u<.97&&g.goTo(xy[5])},E),i.push(()=>{let t=e.getBoundingClientRect().bottom>window.innerHeight/2,n=t?e.querySelector(`[data-chapter-copy="${tt(u).chapter}"]`):Ty(),r=t?0:n?.getBoundingClientRect().top;m=()=>{n?window.scrollBy(0,n.getBoundingClientRect().top-r):window.scrollTo(0,0)}}),x(performance.now()),by.classList.add(`gel-ready`),requestAnimationFrame(S)}function Dy(e,{returning:t=!1}={}){let n=document.querySelector(`#story`),r=n.querySelector(`#gel`).cloneNode(),i=[];n.querySelector(`#gel`).replaceWith(r);let a=n.querySelector(`#fluid`).cloneNode();n.querySelector(`#fluid`).replaceWith(a);let o=new URLSearchParams(location.search).get(`fluid`)===`off`,s=!1,c=()=>{if(!s)for(s=!0;i.length;)i.pop()()};return(async()=>{let l=o?null:await Ot(a,{quality:e}).catch(e=>(console.warn(`The fire burst could not start, so the jelly splatter is shown.`,e),null));l&&i.push(()=>l.dispose());let u=await uf(r,{quality:e,shapes:{drop:Je,aftermath:Ge,refills:Ye,dentist:qe,athlete:Ke},onLost:c,splatter:!l});i.push(()=>u.dispose()),await wy(),s?(u.dispose(),l?.dispose()):Ey(n,u,l,e,i,t)})().catch(e=>{console.warn(`The moving version could not start, so the still one is shown.`,e),c()}),c}var Oy=new URL(`americas-GUxIeOy6.json`,import.meta.url).href,ky=new URL(`places-us-BXrYYmB8.json`,import.meta.url).href,Ay=new URL(`world-8xqD9CKW.json`,import.meta.url).href,jy=`255 79 0`;function My(e){let t=e.getBoundingClientRect(),n=Math.min(2,window.devicePixelRatio||1),r=Math.max(1,Math.round(t.width)),i=Math.max(1,Math.round(t.height));(e.width!==Math.round(r*n)||e.height!==Math.round(i*n))&&(e.width=Math.round(r*n),e.height=Math.round(i*n));let a=e.getContext(`2d`);return a.setTransform(n,0,0,n,0,0),{ctx:a,width:r,height:i}}function Ny(e,t){let n=new Float32Array(e.length);for(let r=0;r<e.length;r+=2){let[i,a]=t(e[r],e[r+1]);n[r]=i,n[r+1]=a}return n}var Py=(e,t)=>e.map(e=>Ny(e.flat(),t));function Fy(e,t=.6){let n=(e,t)=>`${Math.round(e*10)},${Math.round(t*10)}`,r=new Set;for(let t=0;t<e.length;t+=2)r.add(n(e[t],e[t+1]));let i=new Uint8Array(e.length/2);for(let a=0;a<e.length;a+=2){let o=e[a],s=e[a+1];i[a/2]=+!![[t,0],[-t,0],[0,t],[0,-t]].some(([e,t])=>!r.has(n(o+e,s+t)))}return i}function Iy(e,t,n,r,i,{radius:a,inland:o,coast:s}){for(let[c,l]of[[0,o],[1,s]]){e.fillStyle=l,e.beginPath();for(let o=0,s=0;o<t.length;o+=2,s++){if(n[s]!==c)continue;let l=t[o]*r.k+r.x,u=t[o+1]*r.k+r.y;l<-a||u<-a||l>i.width+a||u>i.height+a||(e.moveTo(l+a,u),e.arc(l,u,a,0,Math.PI*2))}e.fill()}}function Ly(e,t,n,{colour:r,width:i}){e.strokeStyle=r,e.lineWidth=i,e.lineJoin=`round`,e.beginPath();for(let r of t)for(let t=0;t<r.length;t+=2){let i=r[t]*n.k+n.x,a=r[t+1]*n.k+n.y;t===0?e.moveTo(i,a):e.lineTo(i,a)}e.stroke()}function Ry(e,[t,n],[r,i],a){let o=(t+r)/2-(i-n)*.12,s=(n+i)/2+(r-t)*.12;if(e.moveTo(t,n),a>=1){e.quadraticCurveTo(o,s,r,i);return}let c=Math.max(2,Math.ceil(24*a));for(let l=1;l<=c;l++){let u=l/c*a,d=1-u;e.lineTo(d*d*t+2*d*u*o+u*u*r,d*d*n+2*d*u*s+u*u*i)}}function zy(e,{nodes:t,links:n},r,i){let a=e=>{let[t,n]=r[e];return[t*i.k+i.x,n*i.k+i.y]},o=Math.min(2.2,1+Math.log2(i.k)*.25);e.save(),e.globalCompositeOperation=`lighter`,e.lineCap=`round`;for(let[t,r]of[[6*o,.12],[1.6*o,.9]]){e.lineWidth=t,e.strokeStyle=`rgb(${jy} / ${r})`,e.beginPath();for(let t of n)t.drawn>0&&Ry(e,a(t.from),a(t.to),t.drawn);e.stroke()}for(let n of t){if(n.on<=0)continue;let[t,r]=a(n.name),i=n.name===`Philadelphia`,s=(i?7:4)*o*n.on,c=e.createRadialGradient(t,r,0,t,r,s*4);c.addColorStop(0,`rgb(${jy} / ${.55*n.on})`),c.addColorStop(1,`rgb(${jy} / 0)`),e.fillStyle=c,e.fillRect(t-s*4,r-s*4,s*8,s*8),e.fillStyle=`rgb(${jy} / ${n.on})`,e.beginPath(),e.arc(t,r,s,0,Math.PI*2),e.fill(),i&&(e.fillStyle=`rgb(255 244 224 / ${n.on})`,e.beginPath(),e.arc(t,r,s*.5,0,Math.PI*2),e.fill())}e.restore()}function By(e,t){e.textBaseline=`middle`,e.lineJoin=`round`;for(let n of t){let t=n.name===`Philadelphia`;e.font=`${t||n.rank<=2?700:400} ${n.size}px 'Atkinson Hyperlegible', sans-serif`,e.textAlign=n.align,e.lineWidth=3,e.strokeStyle=`rgb(10 10 10 / 0.85)`,e.strokeText(n.name,n.tx,n.ty),e.fillStyle=t?`#FFF4E0`:n.rank>=20?`rgb(200 220 255 / 0.75)`:`rgb(225 235 255 / 0.92)`,e.fillText(n.name,n.tx,n.ty)}}var Vy=20;function Hy(e,t){let n=(e,[t,n,r])=>e.name===t&&Math.abs(e.lon-n)<.15&&Math.abs(e.lat-r)<.15,r=t.filter(t=>!e.some(e=>n(e,t))).map(([e,t,n])=>({name:e,lon:t,lat:n,rank:Vy}));return[...e,...r]}var Uy=e=>e>=24?Vy:e>=16?10:e>=8?8:e>=3?5:2,Wy=e=>e.name===`Philadelphia`?16:e.rank<=1?15:e.rank<=4?13:e.rank<=8?12:11,Gy=6;function Ky(e,t,n,r){let i=r*.6;return[{align:`left`,tx:e+Gy,ty:t,box:[e+Gy,t-i,e+Gy+n,t+i]},{align:`right`,tx:e-Gy,ty:t,box:[e-Gy-n,t-i,e-Gy,t+i]},{align:`center`,tx:e,ty:t-Gy-i,box:[e-n/2,t-Gy-2*i,e+n/2,t-Gy]},{align:`center`,tx:e,ty:t+Gy+i,box:[e-n/2,t+Gy,e+n/2,t+Gy+2*i]}]}var qy=(e,t,n)=>e[0]<t[2]+n&&t[0]<e[2]+n&&e[1]<t[3]+n&&t[1]<e[3]+n;function Jy(e,t,n,r){let i=Uy(t.k),a=[],o=[...e.filter(e=>e.name===`Philadelphia`&&e.rank<=2),...e.filter(e=>!(e.name===`Philadelphia`&&e.rank<=2))];for(let e of o){if(e.rank>i)continue;let[o,s]=r(e.lon,e.lat),c=o*t.k+t.x,l=s*t.k+t.y;if(c<0||l<0||c>n.width||l>n.height)continue;let u=Wy(e),d=Ky(c,l,e.name.length*u*.56,u).find(({box:t})=>t[0]>=0&&t[1]>=0&&t[2]<=n.width&&t[3]<=n.height&&!a.some(n=>qy(n.box,t,e.rank>=Vy?5:0)));d&&a.push({name:e.name,x:c,y:l,size:u,rank:e.rank,...d})}return a}function Yy({width:e,height:t,bounds:n,bits:r}){let i=atob(r),a=new Uint8Array(i.length);for(let e=0;e<i.length;e++)a[e]=i.charCodeAt(e);let[[o,s],[c,l]]=n;return{width:e,height:t,west:o,north:l,cell:(c-o)/e,bytes:a,rows:(l-s)/((c-o)/e)}}var Xy=(e,t,n)=>{if(t<0||n<0||t>=e.width||n>=e.height)return!1;let r=n*e.width+t;return(e.bytes[r>>3]>>(r&7)&1)==1},Zy=.05,Qy=2.2,$y=-40;function e2(e,{width:t,height:n}){let[[r,i],[a,o]]=e,s=n>t*.6,c=s?n*.78/(o-i):Math.min(t/(a-r),n/(o-i)),l=s?Math.min(0,Math.max(t-(a-r)*c,t/2-($y-r)*c)):(t-(a-r)*c)/2,u=(n-(o-i)*c)/2;return{project:(e,t)=>[l+(e-r)*c,u+(o-t)*c],rect:[l,u,l+(a-r)*c,u+(o-i)*c],scale:c}}var t2=(e,t,n)=>Math.sin(e*.045+n*.07)*1.7+Math.cos(t*.06-n*.05)*1.4+Math.sin((e+t)*.021+n*.03)*2.1;function n2(e){let t=[],n=new Set;return e.forEach((r,i)=>{e.map((e,t)=>[t,Math.hypot((r[0]-e[0])*Math.cos(r[1]*Math.PI/180),r[1]-e[1])]).filter(([e,t])=>e!==i&&t<28).sort((e,t)=>e[1]-t[1]).slice(0,2).forEach(([e])=>{let r=i<e?`${i}-${e}`:`${e}-${i}`;n.has(r)||(n.add(r),t.push([i,e]))})}),t}function r2(e,t,n,{count:r=9e3}={}){let i=Yy(n.mask),a=[];for(let e=0;e<i.height;e++)for(let t=0;t<i.width;t++)Xy(i,t,e)&&a.push(t,e);let o=n2(n.hubs),s=new Float32Array(r*3),c=1,l=()=>(c=c*16807%0x7fffffff,(c-1)/0x7ffffffe),u=e=>{let t=Math.floor(l()*(a.length/2))*2;s[e*3]=i.west+(a[t]+l())*i.cell,s[e*3+1]=i.north-(a[t+1]+l())*i.cell,s[e*3+2]=2+l()*6};for(let e=0;e<r;e++)u(e);let d=null,f={width:1,height:1},p=1,m=0,h=()=>[e,t].map(e=>{let t=e.getContext(`2d`);return t.setTransform(p,0,0,p,0,0),t});function g(){let r=e.getBoundingClientRect();p=Math.min(2,window.devicePixelRatio||1),f={width:Math.max(1,Math.round(r.width)),height:Math.max(1,Math.round(r.height))};for(let n of[e,t])n.width=Math.round(f.width*p),n.height=Math.round(f.height*p);d=e2(n.mask.bounds,f);let[i]=h();return i.fillStyle=`#000`,i.fillRect(0,0,f.width,f.height),d}function _(e,t){m+=t;let n=Qy*t;for(let[a,o]of[[.22,0],[.55,1]]){e.strokeStyle=`rgb(185 205 235 / ${a})`,e.beginPath();for(let a=o;a<r;a+=o?3:1){if(!o&&a%3==1)continue;let r=s[a*3],c=s[a*3+1],l=t2(r,c,m),f=r+Math.cos(l)*n/Math.max(.35,Math.cos(c*Math.PI/180)),p=c+Math.sin(l)*n;s[a*3+2]-=t;let h=Math.floor((f-i.west)/i.cell),g=Math.floor((i.north-p)/i.cell);if(s[a*3+2]<=0||!Xy(i,h,g)){u(a);continue}let[_,v]=d.project(r,c),[y,b]=d.project(f,p);e.moveTo(_,v),e.lineTo(y,b),s[a*3]=f,s[a*3+1]=p}e.stroke()}}function v(e,t){e.clearRect(0,0,f.width,f.height);let r=n.hubs.map(([e,t])=>d.project(e,t));e.lineWidth=.7,o.forEach(([n,i],a)=>{e.strokeStyle=`rgb(235 242 255 / ${(.1+.32*(.5+.5*Math.sin(t*.7+a*2.3))).toFixed(3)})`,e.beginPath(),e.moveTo(...r[n]),e.lineTo(...r[i]),e.stroke()}),r.forEach(([n,r],i)=>{e.fillStyle=`rgb(245 248 255 / ${(.25+.75*Math.max(0,Math.sin(t*1.3+i*4.1))).toFixed(3)})`,e.fillRect(n-.9,r-.9,1.8,1.8)})}function y(e,t){if(!d)return;let[n,r]=h();n.globalCompositeOperation=`source-over`,n.fillStyle=`rgb(0 0 0 / ${Zy})`,n.fillRect(0,0,f.width,f.height),n.globalCompositeOperation=`lighter`,n.lineWidth=.8,_(n,Math.min(e,.05)),v(r,t)}function b(){for(let e=0;e<90;e++)y(1/30,0)}return{resize:g,frame:y,settle:b,redrawLines:e=>d&&v(h()[1],e),get fit(){return d}}}function i2(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function a2(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function o2(e){let t,n,r;e.length===2?(t=e===i2||e===a2?e:s2,n=e,r=e):(t=i2,n=(t,n)=>i2(e(t),n),r=(t,n)=>e(t)-n);function i(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<0?i=t+1:a=t}while(i<a)}return i}function a(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<=0?i=t+1:a=t}while(i<a)}return i}function o(e,t,n=0,a=e.length){let o=i(e,t,n,a-1);return o>n&&r(e[o-1],t)>-r(e[o],t)?o-1:o}return{left:i,center:o,right:a}}function s2(){return 0}function c2(e){return e===null?NaN:+e}var l2=o2(i2);l2.right,l2.left,o2(c2).center;var u2=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,n=0;for(let r=0;r<this._n&&r<32;r++){let i=t[r],a=e+i,o=Math.abs(e)<Math.abs(i)?e-(a-i):i-(a-e);o&&(t[n++]=o),e=a}return t[n]=e,this._n=n+1,this}valueOf(){let e=this._partials,t=this._n,n,r,i,a=0;if(t>0){for(a=e[--t];t>0&&(n=a,r=e[--t],a=n+r,i=r-(a-n),!i););t>0&&(i<0&&e[t-1]<0||i>0&&e[t-1]>0)&&(r=i*2,n=a+r,r==n-a&&(a=n))}return a}};Array.prototype.slice;function*d2(e){for(let t of e)yield*t}function f2(e){return Array.from(d2(e))}var p2=1e-6,m2=1e-12,h2=Math.PI,g2=h2/2,_2=h2/4,v2=h2*2,y2=180/h2,b2=h2/180,x2=Math.abs,S2=Math.atan,C2=Math.atan2,w2=Math.cos,T2=Math.exp,E2=Math.log,D2=Math.sin,O2=Math.sign||function(e){return e>0?1:e<0?-1:0},k2=Math.sqrt,A2=Math.tan;function j2(e){return e>1?0:e<-1?h2:Math.acos(e)}function M2(e){return e>1?g2:e<-1?-g2:Math.asin(e)}function N2(){}function P2(e,t){e&&I2.hasOwnProperty(e.type)&&I2[e.type](e,t)}var F2={Feature:function(e,t){P2(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)P2(n[r].geometry,t)}},I2={Sphere:function(e,t){t.sphere()},Point:function(e,t){e=e.coordinates,t.point(e[0],e[1],e[2])},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)e=n[r],t.point(e[0],e[1],e[2])},LineString:function(e,t){L2(e.coordinates,t,0)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)L2(n[r],t,0)},Polygon:function(e,t){R2(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)R2(n[r],t)},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)P2(n[r],t)}};function L2(e,t,n){var r=-1,i=e.length-n,a;for(t.lineStart();++r<i;)a=e[r],t.point(a[0],a[1],a[2]);t.lineEnd()}function R2(e,t){var n=-1,r=e.length;for(t.polygonStart();++n<r;)L2(e[n],t,1);t.polygonEnd()}function z2(e,t){e&&F2.hasOwnProperty(e.type)?F2[e.type](e,t):P2(e,t)}new u2,new u2;function B2(e){return[C2(e[1],e[0]),M2(e[2])]}function V2(e){var t=e[0],n=e[1],r=w2(n);return[r*w2(t),r*D2(t),D2(n)]}function H2(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function U2(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function W2(e,t){e[0]+=t[0],e[1]+=t[1],e[2]+=t[2]}function G2(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function K2(e){var t=k2(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);e[0]/=t,e[1]/=t,e[2]/=t}function q2(e,t){function n(n,r){return n=e(n,r),t(n[0],n[1])}return e.invert&&t.invert&&(n.invert=function(n,r){return n=t.invert(n,r),n&&e.invert(n[0],n[1])}),n}function J2(e,t){return x2(e)>h2&&(e-=Math.round(e/v2)*v2),[e,t]}J2.invert=J2;function Y2(e,t,n){return(e%=v2)?t||n?q2(Z2(e),Q2(t,n)):Z2(e):t||n?Q2(t,n):J2}function X2(e){return function(t,n){return t+=e,x2(t)>h2&&(t-=Math.round(t/v2)*v2),[t,n]}}function Z2(e){var t=X2(e);return t.invert=X2(-e),t}function Q2(e,t){var n=w2(e),r=D2(e),i=w2(t),a=D2(t);function o(e,t){var o=w2(t),s=w2(e)*o,c=D2(e)*o,l=D2(t),u=l*n+s*r;return[C2(c*i-u*a,s*n-l*r),M2(u*i+c*a)]}return o.invert=function(e,t){var o=w2(t),s=w2(e)*o,c=D2(e)*o,l=D2(t),u=l*i-c*a;return[C2(c*i+l*a,s*n+u*r),M2(u*n-s*r)]},o}function $2(e){e=Y2(e[0]*b2,e[1]*b2,e.length>2?e[2]*b2:0);function t(t){return t=e(t[0]*b2,t[1]*b2),t[0]*=y2,t[1]*=y2,t}return t.invert=function(t){return t=e.invert(t[0]*b2,t[1]*b2),t[0]*=y2,t[1]*=y2,t},t}function e4(e,t,n,r,i,a){if(n){var o=w2(t),s=D2(t),c=r*n;i==null?(i=t+r*v2,a=t-c/2):(i=t4(o,i),a=t4(o,a),(r>0?i<a:i>a)&&(i+=r*v2));for(var l,u=i;r>0?u>a:u<a;u-=c)l=B2([o,-s*w2(u),-s*D2(u)]),e.point(l[0],l[1])}}function t4(e,t){t=V2(t),t[0]-=e,K2(t);var n=j2(-t[1]);return((-t[2]<0?-n:n)+v2-p2)%v2}function n4(){var e=[],t;return{point:function(e,n,r){t.push([e,n,r])},lineStart:function(){e.push(t=[])},lineEnd:N2,rejoin:function(){e.length>1&&e.push(e.pop().concat(e.shift()))},result:function(){var n=e;return e=[],t=null,n}}}function r4(e,t){return x2(e[0]-t[0])<p2&&x2(e[1]-t[1])<p2}function i4(e,t,n,r){this.x=e,this.z=t,this.o=n,this.e=r,this.v=!1,this.n=this.p=null}function a4(e,t,n,r,i){var a=[],o=[],s,c;if(e.forEach(function(e){if(!((t=e.length-1)<=0)){var t,n=e[0],r=e[t],c;if(r4(n,r)){if(!n[2]&&!r[2]){for(i.lineStart(),s=0;s<t;++s)i.point((n=e[s])[0],n[1]);i.lineEnd();return}r[0]+=2*p2}a.push(c=new i4(n,e,null,!0)),o.push(c.o=new i4(n,null,c,!1)),a.push(c=new i4(r,e,null,!1)),o.push(c.o=new i4(r,null,c,!0))}}),a.length){for(o.sort(t),o4(a),o4(o),s=0,c=o.length;s<c;++s)o[s].e=n=!n;for(var l=a[0],u,d;;){for(var f=l,p=!0;f.v;)if((f=f.n)===l)return;u=f.z,i.lineStart();do{if(f.v=f.o.v=!0,f.e){if(p)for(s=0,c=u.length;s<c;++s)i.point((d=u[s])[0],d[1]);else r(f.x,f.n.x,1,i);f=f.n}else{if(p)for(u=f.p.z,s=u.length-1;s>=0;--s)i.point((d=u[s])[0],d[1]);else r(f.x,f.p.x,-1,i);f=f.p}f=f.o,u=f.z,p=!p}while(!f.v);i.lineEnd()}}}function o4(e){if(t=e.length){for(var t,n=0,r=e[0],i;++n<t;)r.n=i=e[n],i.p=r,r=i;r.n=i=e[0],i.p=r}}function s4(e){return x2(e[0])<=h2?e[0]:O2(e[0])*((x2(e[0])+h2)%v2-h2)}function c4(e,t){var n=s4(t),r=t[1],i=D2(r),a=[D2(n),-w2(n),0],o=0,s=0,c=new u2;i===1?r=g2+p2:i===-1&&(r=-g2-p2);for(var l=0,u=e.length;l<u;++l)if(f=(d=e[l]).length)for(var d,f,p=d[f-1],m=s4(p),h=p[1]/2+_2,g=D2(h),_=w2(h),v=0;v<f;++v,m=b,g=S,_=C,p=y){var y=d[v],b=s4(y),x=y[1]/2+_2,S=D2(x),C=w2(x),w=b-m,T=w>=0?1:-1,E=T*w,D=E>h2,O=g*S;if(c.add(C2(O*T*D2(E),_*C+O*w2(E))),o+=D?w+T*v2:w,D^m>=n^b>=n){var k=U2(V2(p),V2(y));K2(k);var A=U2(a,k);K2(A);var j=(D^w>=0?-1:1)*M2(A[2]);(r>j||r===j&&(k[0]||k[1]))&&(s+=D^w>=0?1:-1)}}return(o<-p2||o<p2&&c<-m2)^s&1}function l4(e,t,n,r){return function(i){var a=t(i),o=n4(),s=t(o),c=!1,l,u,d,f={point:p,lineStart:h,lineEnd:g,polygonStart:function(){f.point=_,f.lineStart=v,f.lineEnd=y,u=[],l=[]},polygonEnd:function(){f.point=p,f.lineStart=h,f.lineEnd=g,u=f2(u);var e=c4(l,r);u.length?(c||=(i.polygonStart(),!0),a4(u,d4,e,n,i)):e&&(c||=(i.polygonStart(),!0),i.lineStart(),n(null,null,1,i),i.lineEnd()),c&&=(i.polygonEnd(),!1),u=l=null},sphere:function(){i.polygonStart(),i.lineStart(),n(null,null,1,i),i.lineEnd(),i.polygonEnd()}};function p(t,n){e(t,n)&&i.point(t,n)}function m(e,t){a.point(e,t)}function h(){f.point=m,a.lineStart()}function g(){f.point=p,a.lineEnd()}function _(e,t){d.push([e,t]),s.point(e,t)}function v(){s.lineStart(),d=[]}function y(){_(d[0][0],d[0][1]),s.lineEnd();var e=s.clean(),t=o.result(),n,r=t.length,a,f,p;if(d.pop(),l.push(d),d=null,r){if(e&1){if(f=t[0],(a=f.length-1)>0){for(c||=(i.polygonStart(),!0),i.lineStart(),n=0;n<a;++n)i.point((p=f[n])[0],p[1]);i.lineEnd()}}else r>1&&e&2&&t.push(t.pop().concat(t.shift())),u.push(t.filter(u4))}}return f}}function u4(e){return e.length>1}function d4(e,t){return((e=e.x)[0]<0?e[1]-g2-p2:g2-e[1])-((t=t.x)[0]<0?t[1]-g2-p2:g2-t[1])}var f4=l4(function(){return!0},p4,h4,[-h2,-g2]);function p4(e){var t=NaN,n=NaN,r=NaN,i;return{lineStart:function(){e.lineStart(),i=1},point:function(a,o){var s=a>0?h2:-h2,c=x2(a-t);x2(c-h2)<p2?(e.point(t,n=(n+o)/2>0?g2:-g2),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),e.point(a,n),i=0):r!==s&&c>=h2&&(x2(t-r)<p2&&(t-=r*p2),x2(a-s)<p2&&(a-=s*p2),n=m4(t,n,a,o),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),i=0),e.point(t=a,n=o),r=s},lineEnd:function(){e.lineEnd(),t=n=NaN},clean:function(){return 2-i}}}function m4(e,t,n,r){var i,a,o=D2(e-n);return x2(o)>p2?S2((D2(t)*(a=w2(r))*D2(n)-D2(r)*(i=w2(t))*D2(e))/(i*a*o)):(t+r)/2}function h4(e,t,n,r){var i;if(e==null)i=n*g2,r.point(-h2,i),r.point(0,i),r.point(h2,i),r.point(h2,0),r.point(h2,-i),r.point(0,-i),r.point(-h2,-i),r.point(-h2,0),r.point(-h2,i);else if(x2(e[0]-t[0])>p2){var a=e[0]<t[0]?h2:-h2;i=n*a/2,r.point(-a,i),r.point(0,i),r.point(a,i)}else r.point(t[0],t[1])}function g4(e){var t=w2(e),n=2*b2,r=t>0,i=x2(t)>p2;function a(t,r,i,a){e4(a,e,n,i,t,r)}function o(e,n){return w2(e)*w2(n)>t}function s(e){var t,n,a,s,u;return{lineStart:function(){s=a=!1,u=1},point:function(d,f){var p=[d,f],m,h=o(d,f),g=r?h?0:l(d,f):h?l(d+(d<0?h2:-h2),f):0;if(!t&&(s=a=h)&&e.lineStart(),h!==a&&(m=c(t,p),(!m||r4(t,m)||r4(p,m))&&(p[2]=1)),h!==a)u=0,h?(e.lineStart(),m=c(p,t),e.point(m[0],m[1])):(m=c(t,p),e.point(m[0],m[1],2),e.lineEnd()),t=m;else if(i&&t&&r^h){var _;!(g&n)&&(_=c(p,t,!0))&&(u=0,r?(e.lineStart(),e.point(_[0][0],_[0][1]),e.point(_[1][0],_[1][1]),e.lineEnd()):(e.point(_[1][0],_[1][1]),e.lineEnd(),e.lineStart(),e.point(_[0][0],_[0][1],3)))}!h||t&&r4(t,p)||e.point(p[0],p[1]),t=p,a=h,n=g},lineEnd:function(){a&&e.lineEnd(),t=null},clean:function(){return u|(s&&a)<<1}}}function c(e,n,r){var i=V2(e),a=V2(n),o=[1,0,0],s=U2(i,a),c=H2(s,s),l=s[0],u=c-l*l;if(!u)return!r&&e;var d=t*c/u,f=-t*l/u,p=U2(o,s),m=G2(o,d);W2(m,G2(s,f));var h=p,g=H2(m,h),_=H2(h,h),v=g*g-_*(H2(m,m)-1);if(!(v<0)){var y=k2(v),b=G2(h,(-g-y)/_);if(W2(b,m),b=B2(b),!r)return b;var x=e[0],S=n[0],C=e[1],w=n[1],T;S<x&&(T=x,x=S,S=T);var E=S-x,D=x2(E-h2)<p2,O=D||E<p2;if(!D&&w<C&&(T=C,C=w,w=T),O?D?C+w>0^b[1]<(x2(b[0]-x)<p2?C:w):C<=b[1]&&b[1]<=w:E>h2^(x<=b[0]&&b[0]<=S)){var k=G2(h,(-g+y)/_);return W2(k,m),[b,B2(k)]}}}function l(t,n){var i=r?e:h2-e,a=0;return t<-i?a|=1:t>i&&(a|=2),n<-i?a|=4:n>i&&(a|=8),a}return l4(o,s,a,r?[0,-e]:[-h2,e-h2])}function _4(e,t,n,r,i,a){var o=e[0],s=e[1],c=t[0],l=t[1],u=0,d=1,f=c-o,p=l-s,m=n-o;if(!(!f&&m>0)){if(m/=f,f<0){if(m<u)return;m<d&&(d=m)}else if(f>0){if(m>d)return;m>u&&(u=m)}if(m=i-o,!(!f&&m<0)){if(m/=f,f<0){if(m>d)return;m>u&&(u=m)}else if(f>0){if(m<u)return;m<d&&(d=m)}if(m=r-s,!(!p&&m>0)){if(m/=p,p<0){if(m<u)return;m<d&&(d=m)}else if(p>0){if(m>d)return;m>u&&(u=m)}if(m=a-s,!(!p&&m<0)){if(m/=p,p<0){if(m>d)return;m>u&&(u=m)}else if(p>0){if(m<u)return;m<d&&(d=m)}return u>0&&(e[0]=o+u*f,e[1]=s+u*p),d<1&&(t[0]=o+d*f,t[1]=s+d*p),!0}}}}}var v4=1e9,y4=-v4;function b4(e,t,n,r){function i(i,a){return e<=i&&i<=n&&t<=a&&a<=r}function a(i,a,s,l){var u=0,d=0;if(i==null||(u=o(i,s))!==(d=o(a,s))||c(i,a)<0^s>0)do l.point(u===0||u===3?e:n,u>1?r:t);while((u=(u+s+4)%4)!==d);else l.point(a[0],a[1])}function o(r,i){return x2(r[0]-e)<p2?i>0?0:3:x2(r[0]-n)<p2?i>0?2:1:x2(r[1]-t)<p2?+(i>0):i>0?3:2}function s(e,t){return c(e.x,t.x)}function c(e,t){var n=o(e,1),r=o(t,1);return n===r?n===0?t[1]-e[1]:n===1?e[0]-t[0]:n===2?e[1]-t[1]:t[0]-e[0]:n-r}return function(o){var c=o,l=n4(),u,d,f,p,m,h,g,_,v,y,b,x={point:S,lineStart:E,lineEnd:D,polygonStart:w,polygonEnd:T};function S(e,t){i(e,t)&&c.point(e,t)}function C(){for(var t=0,n=0,i=d.length;n<i;++n)for(var a=d[n],o=1,s=a.length,c=a[0],l,u,f=c[0],p=c[1];o<s;++o)l=f,u=p,c=a[o],f=c[0],p=c[1],u<=r?p>r&&(f-l)*(r-u)>(p-u)*(e-l)&&++t:p<=r&&(f-l)*(r-u)<(p-u)*(e-l)&&--t;return t}function w(){c=l,u=[],d=[],b=!0}function T(){var e=C(),t=b&&e,n=(u=f2(u)).length;(t||n)&&(o.polygonStart(),t&&(o.lineStart(),a(null,null,1,o),o.lineEnd()),n&&a4(u,s,e,a,o),o.polygonEnd()),c=o,u=d=f=null}function E(){x.point=O,d&&d.push(f=[]),y=!0,v=!1,g=_=NaN}function D(){u&&(O(p,m),h&&v&&l.rejoin(),u.push(l.result())),x.point=S,v&&c.lineEnd()}function O(a,o){var s=i(a,o);if(d&&f.push([a,o]),y)p=a,m=o,h=s,y=!1,s&&(c.lineStart(),c.point(a,o));else if(s&&v)c.point(a,o);else{var l=[g=Math.max(y4,Math.min(v4,g)),_=Math.max(y4,Math.min(v4,_))],u=[a=Math.max(y4,Math.min(v4,a)),o=Math.max(y4,Math.min(v4,o))];_4(l,u,e,t,n,r)?(v||(c.lineStart(),c.point(l[0],l[1])),c.point(u[0],u[1]),s||c.lineEnd(),b=!1):s&&(c.lineStart(),c.point(a,o),b=!1)}g=a,_=o,v=s}return x}}var x4=e=>e;new u2,new u2;var S4=1/0,C4=S4,w4=-S4,T4=w4,E4={point:D4,lineStart:N2,lineEnd:N2,polygonStart:N2,polygonEnd:N2,result:function(){var e=[[S4,C4],[w4,T4]];return w4=T4=-(C4=S4=1/0),e}};function D4(e,t){e<S4&&(S4=e),e>w4&&(w4=e),t<C4&&(C4=t),t>T4&&(T4=t)}new u2;function O4(e){return function(t){var n=new k4;for(var r in e)n[r]=e[r];return n.stream=t,n}}function k4(){}k4.prototype={constructor:k4,point:function(e,t){this.stream.point(e,t)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function A4(e,t,n){var r=e.clipExtent&&e.clipExtent();return e.scale(150).translate([0,0]),r!=null&&e.clipExtent(null),z2(n,e.stream(E4)),t(E4.result()),r!=null&&e.clipExtent(r),e}function j4(e,t,n){return A4(e,function(n){var r=t[1][0]-t[0][0],i=t[1][1]-t[0][1],a=Math.min(r/(n[1][0]-n[0][0]),i/(n[1][1]-n[0][1])),o=+t[0][0]+(r-a*(n[1][0]+n[0][0]))/2,s=+t[0][1]+(i-a*(n[1][1]+n[0][1]))/2;e.scale(150*a).translate([o,s])},n)}function M4(e,t,n){return j4(e,[[0,0],t],n)}function N4(e,t,n){return A4(e,function(n){var r=+t,i=r/(n[1][0]-n[0][0]),a=(r-i*(n[1][0]+n[0][0]))/2,o=-i*n[0][1];e.scale(150*i).translate([a,o])},n)}function P4(e,t,n){return A4(e,function(n){var r=+t,i=r/(n[1][1]-n[0][1]),a=-i*n[0][0],o=(r-i*(n[1][1]+n[0][1]))/2;e.scale(150*i).translate([a,o])},n)}var F4=16,I4=w2(30*b2);function L4(e,t){return+t?z4(e,t):R4(e)}function R4(e){return O4({point:function(t,n){t=e(t,n),this.stream.point(t[0],t[1])}})}function z4(e,t){function n(r,i,a,o,s,c,l,u,d,f,p,m,h,g){var _=l-r,v=u-i,y=_*_+v*v;if(y>4*t&&h--){var b=o+f,x=s+p,S=c+m,C=k2(b*b+x*x+S*S),w=M2(S/=C),T=x2(x2(S)-1)<p2||x2(a-d)<p2?(a+d)/2:C2(x,b),E=e(T,w),D=E[0],O=E[1],k=D-r,A=O-i,j=v*k-_*A;(j*j/y>t||x2((_*k+v*A)/y-.5)>.3||o*f+s*p+c*m<I4)&&(n(r,i,a,o,s,c,D,O,T,b/=C,x/=C,S,h,g),g.point(D,O),n(D,O,T,b,x,S,l,u,d,f,p,m,h,g))}}return function(t){var r,i,a,o,s,c,l,u,d,f,p,m,h={point:g,lineStart:_,lineEnd:y,polygonStart:function(){t.polygonStart(),h.lineStart=b},polygonEnd:function(){t.polygonEnd(),h.lineStart=_}};function g(n,r){n=e(n,r),t.point(n[0],n[1])}function _(){u=NaN,h.point=v,t.lineStart()}function v(r,i){var a=V2([r,i]),o=e(r,i);n(u,d,l,f,p,m,u=o[0],d=o[1],l=r,f=a[0],p=a[1],m=a[2],F4,t),t.point(u,d)}function y(){h.point=g,t.lineEnd()}function b(){_(),h.point=x,h.lineEnd=S}function x(e,t){v(r=e,t),i=u,a=d,o=f,s=p,c=m,h.point=v}function S(){n(u,d,l,f,p,m,i,a,r,o,s,c,F4,t),h.lineEnd=y,y()}return h}}var B4=O4({point:function(e,t){this.stream.point(e*b2,t*b2)}});function V4(e){return O4({point:function(t,n){var r=e(t,n);return this.stream.point(r[0],r[1])}})}function H4(e,t,n,r,i){function a(a,o){return a*=r,o*=i,[t+e*a,n-e*o]}return a.invert=function(a,o){return[(a-t)/e*r,(n-o)/e*i]},a}function U4(e,t,n,r,i,a){if(!a)return H4(e,t,n,r,i);var o=w2(a),s=D2(a),c=o*e,l=s*e,u=o/e,d=s/e,f=(s*n-o*t)/e,p=(s*t+o*n)/e;function m(e,a){return e*=r,a*=i,[c*e-l*a+t,n-l*e-c*a]}return m.invert=function(e,t){return[r*(u*e-d*t+f),i*(p-d*e-u*t)]},m}function W4(e){return G4(function(){return e})()}function G4(e){var t,n=150,r=480,i=250,a=0,o=0,s=0,c=0,l=0,u,d=0,f=1,p=1,m=null,h=f4,g=null,_,v,y,b=x4,x=.5,S,C,w,T,E;function D(e){return w(e[0]*b2,e[1]*b2)}function O(e){return e=w.invert(e[0],e[1]),e&&[e[0]*y2,e[1]*y2]}D.stream=function(e){return T&&E===e?T:T=B4(V4(u)(h(S(b(E=e)))))},D.preclip=function(e){return arguments.length?(h=e,m=void 0,A()):h},D.postclip=function(e){return arguments.length?(b=e,g=_=v=y=null,A()):b},D.clipAngle=function(e){return arguments.length?(h=+e?g4(m=e*b2):(m=null,f4),A()):m*y2},D.clipExtent=function(e){return arguments.length?(b=e==null?(g=_=v=y=null,x4):b4(g=+e[0][0],_=+e[0][1],v=+e[1][0],y=+e[1][1]),A()):g==null?null:[[g,_],[v,y]]},D.scale=function(e){return arguments.length?(n=+e,k()):n},D.translate=function(e){return arguments.length?(r=+e[0],i=+e[1],k()):[r,i]},D.center=function(e){return arguments.length?(a=e[0]%360*b2,o=e[1]%360*b2,k()):[a*y2,o*y2]},D.rotate=function(e){return arguments.length?(s=e[0]%360*b2,c=e[1]%360*b2,l=e.length>2?e[2]%360*b2:0,k()):[s*y2,c*y2,l*y2]},D.angle=function(e){return arguments.length?(d=e%360*b2,k()):d*y2},D.reflectX=function(e){return arguments.length?(f=e?-1:1,k()):f<0},D.reflectY=function(e){return arguments.length?(p=e?-1:1,k()):p<0},D.precision=function(e){return arguments.length?(S=L4(C,x=e*e),A()):k2(x)},D.fitExtent=function(e,t){return j4(D,e,t)},D.fitSize=function(e,t){return M4(D,e,t)},D.fitWidth=function(e,t){return N4(D,e,t)},D.fitHeight=function(e,t){return P4(D,e,t)};function k(){var e=U4(n,0,0,f,p,d).apply(null,t(a,o)),m=U4(n,r-e[0],i-e[1],f,p,d);return u=Y2(s,c,l),C=q2(t,m),w=q2(u,C),S=L4(C,x),A()}function A(){return T=E=null,D}return function(){return t=e.apply(this,arguments),D.invert=t.invert&&O,k()}}function K4(e){return function(t,n){var r=w2(t),i=w2(n),a=e(r*i);return a===1/0?[2,0]:[a*i*D2(t),a*D2(n)]}}function q4(e){return function(t,n){var r=k2(t*t+n*n),i=e(r),a=D2(i),o=w2(i);return[C2(t*a,r*o),M2(r&&n*a/r)]}}var J4=K4(function(e){return k2(2/(1+e))});J4.invert=q4(function(e){return 2*M2(e/2)});var Y4=K4(function(e){return(e=j2(e))&&e/D2(e)});Y4.invert=q4(function(e){return e});function X4(e,t){return[e,E2(A2((g2+t)/2))]}X4.invert=function(e,t){return[e,2*S2(T2(t))-g2]};function Z4(){return Q4(X4).scale(961/v2)}function Q4(e){var t=W4(e),n=t.center,r=t.scale,i=t.translate,a=t.clipExtent,o=null,s,c,l;t.scale=function(e){return arguments.length?(r(e),u()):r()},t.translate=function(e){return arguments.length?(i(e),u()):i()},t.center=function(e){return arguments.length?(n(e),u()):n()},t.clipExtent=function(e){return arguments.length?(e==null?o=s=c=l=null:(o=+e[0][0],s=+e[0][1],c=+e[1][0],l=+e[1][1]),u()):o==null?null:[[o,s],[c,l]]};function u(){var n=h2*r(),i=t($2(t.rotate()).invert([0,0]));return a(o==null?[[i[0]-n,i[1]-n],[i[0]+n,i[1]+n]]:e===X4?[[Math.max(i[0]-n,o),s],[Math.min(i[0]+n,c),l]]:[[o,Math.max(i[1]-n,s)],[c,Math.min(i[1]+n,l)]])}return u()}function $4(e,t){return[e,t]}$4.invert=$4,k2(3)/2;function e3([[e,t],[n,r]],{width:i,height:a},{fit:o=`contain`,focus:s}={}){let c=Z4().scale(1).translate([0,0]),[l,u]=c([e,r]),[d,f]=c([n,t]),p=d-l,m=f-u,h=o===`cover`?Math.max(i/p,a/m):Math.min(i/p,a/m),g=(i-(l+d)*h)/2,_=(a-(u+f)*h)/2;if(o===`cover`&&s){let[e,t]=c(s);g=Math.min(-l*h,Math.max(i-d*h,i/2-e*h)),_=Math.min(-u*h,Math.max(a-f*h,a/2-t*h))}let v=Z4().scale(h).translate([g,_]);return{project:(e,t)=>v(Array.isArray(e)?e:[e,t]),invert:e=>v.invert(e),rect:[l*h+g,u*h+_,d*h+g,f*h+_],scale:h}}var t3=1,n3=9,r3=60,i3=10,a3=6,o3=11,s3=8,c3=6,l3=4e3;function u3(e,t,n=s3,r=c3){let i=Math.max(e.left-t.left-n,r),a=Math.max(e.top-t.top-n,r),o=Math.min(e.left+e.width-t.left+n,t.width-r),s=Math.min(e.top+e.height-t.top+n,t.height-r);return{x:i,y:a,width:o-i,height:s-a}}function d3(e,{x:t,y:n,width:r,height:i}){let a=(e-Math.floor(e))*2*(r+i);return a<=r?[t+a,n]:(a-=r,a<=i?[t+r,n+a]:(a-=i,a<=r?[t+r-a,n+i]:(a-=r,[t,n+i-a])))}function f3(e,t,n,r=n3){let i=2*(n.width+n.height),a=Math.abs(t-e)*i,o=Math.min(r3,Math.floor(a/r+1e-9)),s=Math.sign(t-e)*.5/i,c=[nt.white,nt.orange,nt.orange,nt.rust];return Array.from({length:o},(r,i)=>{let a=e+(t-e)*(i+1)/o,[l,u]=d3(a,n),[d,f]=d3(a-s,n),p=Math.hypot(l-d,u-f)||1;return{x:l,y:u,dx:(l-d)/p*i3,dy:(u-f)/p*i3-a3,radius:o3,color:c[i%c.length],strength:i%4==0?.6:1.2}})}function p3({section:e,stage:t,map:n,fire:r,makeFluid:i}){let a=document.documentElement,o=matchMedia(`(prefers-reduced-motion: reduce)`),s=null,c=!1,l=!1,u=!1,d=!1,f=0,p=0,m=0,h=null,g=()=>a.classList.contains(`live`)&&a.classList.contains(`gel-ready`)&&!o.matches,_=t=>{e.dataset.flames=t},v=()=>{let e=t.getBoundingClientRect();return{width:e.width,height:e.height}},y=()=>u3(n.getBoundingClientRect(),t.getBoundingClientRect()),b=()=>+(e.dataset.progress||0)*t3;function x(t){if(!u)return;let n=Math.min(.05,(t-p)/1e3);p=t;let i=b();h??=i,i!==h&&(s.burst(f3(h,i,y())),h=i,m=t,r.style.opacity=1,_(`burning`)),s.step(n),t-m>l3?(u=!1,e.dataset.flames===`burning`&&_(`resting`)):f=requestAnimationFrame(x)}function S(){!d&&!u&&s&&l&&g()&&(u=!0,p=m=performance.now(),f=requestAnimationFrame(x))}function C(){d||(g()?(!s&&!c&&(c=!0,_(`waiting`),i(r).then(e=>{d||!g()?(e.dispose(),c=!1):(s=e,s.resize(v()),r.dataset.fire=`on`,S())},e=>{r.dataset.fire=`none`,_(`none`),console.warn(`The fire round the map could not start.`,e)})),l?S():(u=!1,cancelAnimationFrame(f),e.dataset.flames===`burning`&&_(`resting`))):(u=!1,cancelAnimationFrame(f),s?.dispose(),s=null,c=!1,h=null,r.style.opacity=0,_(`still`)))}let w=new MutationObserver(C);w.observe(a,{attributes:!0,attributeFilter:[`class`]}),o.addEventListener(`change`,C);let T=new IntersectionObserver(([e])=>{l=e.isIntersecting,C()});T.observe(t);let E=new ResizeObserver(()=>s?.resize(v()));E.observe(t);let D=new AbortController;return window.addEventListener(`scroll`,S,{passive:!0,signal:D.signal}),_(g()?`waiting`:`still`),{stop(){d=!0,u=!1,cancelAnimationFrame(f),w.disconnect(),T.disconnect(),E.disconnect(),D.abort(),o.removeEventListener(`change`,C),s?.dispose()}}}var m3=`###.......###`,h3=`#`.repeat(13),g3=`.###########.`,_3=`..#########..`,v3=`.....###.....`,y3=`.#######.`,b3=`#########`,x3=`###...###`,S3=(...e)=>e.flatMap(([e,t=1])=>Array(t).fill(e)),C3=(...e)=>{let t=S3(...e);return[...Array(13-t.length).fill(`.`.repeat(t[0].length)),...t]},w3={A:S3([_3],[g3],[h3],[m3,3],[h3,3],[m3,4]),N:[`####......###`,`#####.....###`,`######....###`,`#######...###`,`###.####..###`,`###.####..###`,`###..####.###`,`###..####.###`,`###...#######`,`###....######`,`###.....#####`,`###......####`,`###......####`],O:S3([_3],[g3],[h3],[m3,7],[h3],[g3],[_3]),Y:S3([m3,4],[h3],[g3],[_3],[v3,6]),M:[`###.......###`,`####.....####`,`#####...#####`,`######.######`,`#############`,`###.#####.###`,`###..###..###`,...S3([m3,6])],U:S3([m3,10],[h3],[g3],[_3]),S:[`..###########`,`.############`,h3,`###..........`,`###..........`,`############.`,h3,`.############`,`..........###`,`..........###`,h3,`############.`,`###########..`],e:C3([y3],[b3,2],[x3],[b3,3],[`###......`],[b3,2],[`.########`]),o:C3([y3],[b3,2],[x3,5],[b3,2],[y3]),r:C3([`###.####`],[`########`,2],[`###.....`,8]),s:C3([`.########`],[b3,2],[`###......`],[`########.`],[b3],[`.########`],[`......###`],[b3,2],[`########.`]),u:C3([x3,8],[b3,2],[y3]),w:C3([`###..###..###`,7],[h3,2],[g3],[`..###...###..`]),f:S3([`...#####`],[`..######`,2],[`..###...`],[`########`,3],[`..###...`,6]),k:S3([`###.......`,3],[`###....###`],[`###...####`],[`###..####.`],[`########..`],[`#######...`],[`########..`],[`###..####.`],[`###...####`],[`###....###`,2]),t:S3([`..###...`,2],[`########`,3],[`..###...`,5],[`..######`,2],[`...#####`]),"’":S3([`####`,3],[`.###`],[`###.`],[`....`,8]),"=":S3([`.........`,2],[`#########`,3],[`.........`,3],[`#########`,3],[`.........`,2])},T3=e=>w3[e].flatMap((e,t)=>[...e].flatMap((e,n)=>e===`#`?[[n,t]]:[])),E3=[...`ANONYMOUS`,`=`,...`ANON`,...`etwork`,`f`,...`urse’s`],D3=[...[,,,,,,].fill(11),12,...[,,,,,,].fill(13)],O3={one:`#3DEBC4`,two:`#FFFFFF`,share:50},k3=(e,t)=>/^#[0-9a-f]{6}$/i.test(e)?e.toUpperCase():t;function A3(e){return{letters:E3.map((t,n)=>{let r=e?.letters?.[n]??e?.letters?.[D3[n-14]];return{one:k3(r?.one,O3.one),two:k3(r?.two,O3.two),share:Number.isFinite(r?.share)?Math.round(Math.min(100,Math.max(0,r.share))):O3.share}})}}var j3=({one:e,two:t,share:n},r)=>r*.6180339887%1<n/100?e:t,M3={letters:[{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48},{one:`#24FFD3`,two:`#FFFFFF`,share:48}]},N3=[`N`,`u`,`r`,`s1`,`e`,`ap`,`s2`],P3=[`u`,`s1`,`e`,`r`,`ap`,`s2`],F3={N:`N`,u:`u`,r:`r`,s1:`s`,e:`e`,ap:`’`,s2:`s`},I3=6,L3=2.6,R3=.6;function z3(e,t){let n={},r=0;for(let i of e)n[i]=r,r+=t[i];return{x:n,width:r}}function B3(e=1){let t=e=>w3[e][0].length+2,n=[],r=0,i=14;[`A`,`Network`,`Of`].forEach((e,a)=>{[...e].forEach((e,o)=>{n.push({char:e,letter:o?i++:10+a,line:0,x:r,to:r,nurse:1,user:1}),r+=t(e)}),r+=I3-2});let a=e>1?0:r,o=e-1,s=Object.fromEntries(N3.map(e=>[e,t(F3[e])])),c=z3(N3,s),l=z3(P3,{...s,u:t(`U`)});N3.forEach((e,t)=>n.push({char:F3[e],letter:t?i+t-1:13,line:o,x:a+c.x[e],to:a+(l.x[e]??0),nurse:1,user:e===`N`||e===`u`?0:1})),n.push({char:`U`,letter:13,line:o,x:a+c.x.u,to:a,nurse:0,user:1});let u=a+Math.max(c.width,l.width)-2;return{letters:n,widths:e>1?[r-I3,u]:[u]}}var V3=({letters:e})=>e.flatMap(e=>T3(e.char).map(([t,n],r)=>({x:t+.5,y:n+.5,n:r,letter:e.letter,part:e,late:!0})));function H3(e){let t=Math.floor(e/L3);if(t<1)return 0;let n=Y(e-t*L3,0,R3),r=n*n*(3-2*n);return t%2?r:1-r}var U3=({x:e,to:t,nurse:n,user:r},i)=>({x:e+(t-e)*i,shown:n+(r-n)*i}),W3=`@$*%#&<>[]{};:/+=~^0123456789`,G3=48,K3=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},q3=(e,t,n)=>W3[Math.floor(K3(e+n*31,Math.floor(t*G3))*29)];function J3(e,t,n=0){return[...e].map((e,r)=>{if(e===` `)return` `;let i=.02+.48*K3(r,n),a=i+.15+.35*K3(r,n+7);return t<i?` `:t>=a?e:q3(r,t,n)}).join(``)}function Y3(e,t,n,r=0){return e.map(([e,i],a)=>{let o=.6*K3(a,r),s=o+.3;return{x:e,y:i,shown:Y(n,o,o+.1),char:n>=s?t[a%t.length]:q3(a,n,r)}})}var X3=`ANONYMOUS`,Z3=`ANONYMOUSANETWORKOFNURSES`,Q3=1.8,$3=3.4000000000000004,e6=5.000000000000001,t6=e=>e*13+(e-1)*2,n6=t6(4),r6=t6(9),i6=n6+6+w3[`=`][0].length,a6=.9,o6=.46,s6=30,c6=96,l6=6,u6=5,d6=2.2,f6=.035,p6=`@$*%#&<>[]{};:/\\+=~^0123456789`,m6=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function h6(e=B3()){let t=i6+o6*13,n=t+a6*e.widths.reduce((e,t)=>e+t),r=(e,t,r,i)=>T3(e).map(([e,a],o)=>({x:t+e+.5,y:a+.5,u:(t+e+.5)/n,letter:r,n:o,...i}));return[...[...X3].flatMap((e,t)=>r(e,t*15,t,t<4?{}:{tail:!0})),...r(`=`,n6+6,9,{late:!0}),...V3(e).map(r=>({...r,u:(t+a6*((r.part.line?e.widths[0]:0)+r.part.x+r.x))/n}))]}var g6=e=>1-Y(e,$3,4.300000000000001);function _6(e,t,n,{still:r=!1,sweep:i=!0}={}){let a=Y(n,4.300000000000001,5.000000000000001);if(r)return e.map(({x:e,y:n,tail:r},i)=>({x:e,y:n,char:t[i%t.length],shown:+!r}));let o=g6(n),s=o<1,c=Math.floor(n*16),l=Y3(e.map(e=>[e.x,e.y]),t,Y(n,0,Q3),3).map((t,n)=>e[n].late?{...t,shown:a}:!e[n].tail||!s?t:{...t,shown:t.shown*Y(o,m6(n,5)*.6,m6(n,5)*.6+.4),char:p6[Math.floor(m6(n,c+7)*30)]}),u=(n-Q3)%u6;if(!i||n<1.8||u>d6)return l;let d=-.1+u/d6*1.2,f=Math.floor(n*16);return l.map((t,n)=>!e[n].tail&&Math.abs(e[n].u-d)<f6?{...t,char:p6[Math.floor(m6(n,f)*30)]}:t)}var v6=`700 100px 'Noto Sans', monospace`,y6=.714;function b6(e,t,n,r=0,i=0){let a={},o=t*1.24;return e.font=v6,e.textAlign=`center`,e.textBaseline=`alphabetic`,(s,c,l,u,d=1)=>{a[s]??=e.measureText(s).width;let f=o/100,p=Math.min(1.5*f,t*.98/a[s]);e.setTransform(p*n,0,0,f*n,(r+c*t)*n,(i+l*t+y6*o/2)*n),e.globalAlpha=d,e.fillStyle=u,e.fillText(s,0,0)}}function x6(e,{quiet:t,button:n}){let r=e.closest(`.anon-head`),i=e.parentElement,a=B3(),o=h6(a),s={left:0,top:0,step:0,down:0},c=A3(M3),l=0,u=0,d=1,f=0,p=null,m=null,h=!1,g=!1,_=0,v=!1;function y(){let t=e.getContext(`2d`),n=getComputedStyle(r),c=r.clientWidth-parseFloat(n.paddingLeft)-parseFloat(n.paddingRight);if(!t||c<1)return;f=r.clientWidth,d=Math.min(3,Math.max(1,window.devicePixelRatio||1)),r.classList.add(`built`);let p=i6/13,m=B3(),h=(c-2)/(p+o6+m.widths[0]*a6/13),g=h>=s6;a=g?m:B3(2),o=h6(a),l=Math.min(c6,g?h:c/p),u=Math.min(l,c*13/r6);let _=Math.min(a6*l/13,(c-2)/Math.max(...a.widths)),v=_*13;s=g?{left:(p+o6)*l,top:l-v,step:_,down:0}:{left:0,top:l*1.2,step:_,down:v*1.22};let y=Math.max(p*l,u*r6/13,s.left+_*Math.max(...a.widths)),b=s.top+v+s.down;Object.assign(i.style,{width:`${Math.min(c,y)}px`,height:`${b}px`}),e.width=Math.ceil((y+12)*d),e.height=Math.ceil((b+12)*d),Object.assign(e.style,{width:`${e.width/d}px`,height:`${e.height/d}px`,left:`-6px`,top:`-6px`}),w()}let b=()=>p==null?0:((m??performance.now())-p)/1e3;function x(e){let n=t.matches?1:1-g6(e);return u+(l-u)*n*n*(3-2*n)}let S=e=>t.matches?0:H3(e-e6),C=e=>e>5.000000000000001&&(e-1.8)%u6>d6&&S(e)%1==0;function w(){let n=e.getContext(`2d`);if(!n||!l)return;n.setTransform(1,0,0,1,0,0),n.globalAlpha=1,n.clearRect(0,0,e.width,e.height);let r=b(),i=x(r),u=b6(n,i/13,d,l6,l6+(l-i)/2),f=b6(n,s.step,d,l6+s.left,l6+s.top),p=S(r),m=new Map(a.letters.map(e=>[e,U3(e,p)]));_6(o,Z3,r,{still:t.matches}).forEach((e,t)=>{let{part:n,letter:r,n:i}=o[t],a=m.get(n),l=e.shown*(a?.shown??1);if(l<=0)return;let d=j3(c.letters[r],i);n?f(e.char,a.x+e.x,e.y+n.line*s.down/s.step,d,l):u(e.char,e.x,e.y,d,l)})}let T=()=>{if(v||!g||m!=null||t.matches){_=0;return}let e=C(b());e&&h||w(),h=e,_=requestAnimationFrame(T)},E=()=>{h=!1,g&&!_&&(_=requestAnimationFrame(T))};function D(e){e!==(m!=null)&&(e?m=performance.now():(p!=null&&(p+=performance.now()-m),m=null),n.dataset.paused=String(e),n.querySelector(`span`).textContent=e?`Play letters`:`Pause letters`,w(),E())}let O=()=>D(m==null);n.addEventListener(`click`,O);let k=new IntersectionObserver(([e])=>{g=e.isIntersecting,g&&p==null&&(p=m??performance.now()),w(),E()});k.observe(e);let A=new ResizeObserver(()=>{r.clientWidth!==f&&y()});A.observe(r),document.fonts?.ready.then(()=>!v&&w());let j=()=>{w(),E()};return t.addEventListener(`change`,j),{look:()=>c,setLook(e){c=A3(e),w()},letterAt(n,r){let i=e.getBoundingClientRect(),o=b(),c=x(o)/13,u=n-i.left-l6,d=r-i.top-l6,f=u/c,p=!t.matches&&g6(o)>0,m=Math.floor(f/15);if(u>=0&&d>=-6&&d<=l+l6){if(m<(p?9:4))return m;if(!p&&f<i6)return 9}if(p)return-1;let h=S(o),g=(u-s.left)/s.step;return a.letters.find(e=>{let t=U3(e,h),n=(d-s.top-e.line*s.down)/s.step;return t.shown>.5&&n>=0&&n<=13&&g>=t.x&&g<=t.x+w3[e.char][0].length})?.letter??-1},replay(){t.matches||(D(!1),p=performance.now(),w(),E())},stop(){v=!0,cancelAnimationFrame(_),k.disconnect(),A.disconnect(),t.removeEventListener(`change`,j),n.removeEventListener(`click`,O)}}}var S6=[[`Philadelphia`,`PA`,-75.165,39.953,`east`],[`Camden`,`NJ`,-75.12,39.926,`east`],[`Wilmington`,`DE`,-75.547,39.746,`east`],[`Trenton`,`NJ`,-74.743,40.217,`east`],[`New York`,`NY`,-73.982,40.752,`east`],[`Newark`,`NJ`,-74.172,40.736,`east`],[`Baltimore`,`MD`,-76.612,39.29,`east`],[`Washington`,`DC`,-77.037,38.907,`east`],[`Boston`,`MA`,-71.058,42.36,`east`],[`Providence`,`RI`,-71.413,41.824,`east`],[`Hartford`,`CT`,-72.685,41.764,`east`],[`Pittsburgh`,`PA`,-79.996,40.441,`east`],[`Richmond`,`VA`,-77.436,37.541,`east`],[`Norfolk`,`VA`,-76.285,36.851,`east`],[`Charlotte`,`NC`,-80.843,35.227,`east`],[`Atlanta`,`GA`,-84.388,33.749,`east`],[`Jacksonville`,`FL`,-81.656,30.332,`east`],[`Orlando`,`FL`,-81.379,28.538,`east`],[`Tampa`,`FL`,-82.458,27.951,`east`],[`Miami`,`FL`,-80.192,25.762,`east`],[`Los Angeles`,`CA`,-118.244,34.052,`west`],[`San Diego`,`CA`,-117.161,32.716,`west`],[`San Francisco`,`CA`,-122.419,37.775,`west`],[`Oakland`,`CA`,-122.271,37.804,`west`],[`Sacramento`,`CA`,-121.494,38.582,`west`],[`Portland`,`OR`,-122.676,45.523,`west`],[`Seattle`,`WA`,-122.332,47.606,`west`],[`Las Vegas`,`NV`,-115.14,36.17,`west`],[`Phoenix`,`AZ`,-112.074,33.448,`west`],[`Chicago`,`IL`,-87.63,41.878,`middle`],[`Detroit`,`MI`,-83.046,42.331,`middle`],[`Columbus`,`OH`,-82.999,39.961,`middle`],[`Cleveland`,`OH`,-81.694,41.499,`middle`],[`Cincinnati`,`OH`,-84.512,39.103,`middle`],[`Louisville`,`KY`,-85.759,38.253,`middle`],[`Nashville`,`TN`,-86.781,36.163,`middle`],[`St. Louis`,`MO`,-90.199,38.627,`middle`],[`Indianapolis`,`IN`,-86.158,39.768,`middle`],[`Kansas City`,`MO`,-94.578,39.1,`middle`],[`Minneapolis`,`MN`,-93.265,44.978,`middle`],[`Denver`,`CO`,-104.99,39.739,`middle`],[`Albuquerque`,`NM`,-106.65,35.084,`middle`],[`Dallas`,`TX`,-96.797,32.777,`middle`],[`Houston`,`TX`,-95.369,29.76,`middle`]],C6=S6.map(([e])=>e),w6=Object.fromEntries(S6.map(([e,t,n,r,i])=>[e,{state:t,at:[n,r],region:i}])),T6=.02,E6=.08,D6=.008,O6=.03,k6=([e,t],[n,r])=>Math.hypot((e-n)*Math.cos((t+r)/2*Math.PI/180),t-r),A6=C6.map((e,t)=>t===0?T6:E6+(t-1)/(C6.length-2)*.77),j6=C6.slice(1).flatMap((e,t)=>{let n=t+1,r=w6[e].at;return C6.slice(0,n).sort((e,t)=>k6(w6[e].at,r)-k6(w6[t].at,r)).slice(0,w6[e].region===`east`?2:1).map(t=>({from:t,to:e,at:A6[n]}))});function M6(e){return{nodes:C6.map((t,n)=>({name:t,at:w6[t].at,region:w6[t].region,on:n===0?Y(e,0,T6):Y(e,A6[n],A6[n]+D6)})),links:j6.map(({from:t,to:n,at:r})=>({from:t,to:n,drawn:Y(e,r-O6,r)}))}}var N6=e=>Math.min(64,Math.max(1,e));function P6(e,t,n,r,i){let a=(n-t)*r;return a<=i?(i-a)/2-t*r:Math.min(-t*r,Math.max(i-n*r,e))}function F6(e,t){let[n,r,i,a]=t.rect??[0,0,t.width,t.height],o=N6(e.k);return{k:o,x:P6(e.x,n,i,o,t.width),y:P6(e.y,r,a,o,t.height)}}function I6(e,t,[n,r],i){let a=N6(e.k*t),o=a/e.k;return F6({k:a,x:n-(n-e.x)*o,y:r-(r-e.y)*o},i)}var L6=(e,t,n,r)=>F6({k:e.k,x:e.x+t,y:e.y+n},r),R6=([e,t],n,r)=>F6({k:n,x:r.width/2-e*n,y:r.height/2-t*n},r),z6=[-96,38],B6=80,V6=2,H6=24,U6=30,W6=3,G6=.5,K6=e=>e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?400:1),q6=e=>1-(1-e)**3;function J6(e,{from:t,to:n},r){if(r)return 1;let i=Y(e,t,t+.14);return n==null?i:Math.min(i,1-Y(e,n,n+.08))}function Y6(e){let t=document.documentElement,n=e.querySelector(`.anon-map`),[r,i,a]=[`.anon-liquid`,`.anon-lines`,`.anon-net`].map(e=>n.querySelector(e)),o=e.querySelector(`[data-action="explore"]`),s=[...e.querySelectorAll(`.stack`)].map((e,t)=>({element:e,text:e.dataset.text,from:+e.dataset.from,to:e.dataset.to?+e.dataset.to:null,lines:Array.from({length:+(e.dataset.lines||4)},()=>e.appendChild(document.createElement(`span`))),seed:t*13+5})),c=matchMedia(`(prefers-reduced-motion: reduce)`),l=new AbortController,u={signal:l.signal},d=null,f=null,p=!1,m=!1,h=!1,g=null,_=1,v=null,y=`world`,b=0,x=0,S=!1,C={k:1,x:0,y:0},w=null,T=null,E=null,D=!0,O=()=>t.classList.contains(`live`);function k(){let e=!O();for(let t of s){let n=J6(_,t,e);t.lines.forEach((e,r)=>{e.textContent=J3(t.text,Math.max(0,Math.min(1,n*1.35-r*.12)),t.seed+r)}),t.element.style.opacity=+(n>0)}c.matches&&g&&g.redrawLines(0)}let A=()=>{O()&&!v&&(v=ay(e,e=>{_=e,k()})),!O()&&v&&(v.stop(),v=null),O()||(_=1),k()},j=new MutationObserver(A);j.observe(t,{attributes:!0,attributeFilter:[`class`]});let M=x6(e.querySelector(`.anon-title`),{quiet:c,button:e.querySelector(`.anon-pause`)}),N=p3({section:e,stage:e.querySelector(`.network-stage`),map:n,fire:e.querySelector(`.anon-fire`),makeFluid:e=>Ot(e,{quality:`light`,fade:1,swirl:0})}),P=()=>{w&&(a.dataset.zoom=String(+C.k.toFixed(3)),a.dataset.view=JSON.stringify({k:C.k,x:C.x,y:C.y,rect:w.rect,width:w.width,height:w.height}))},F=()=>{e.dataset.lit=y===`network`?M6(x).nodes.filter(e=>e.on>G6).length:0};function I(){if(!d)return;let e=a.getBoundingClientRect();if(e.width<2||e.height<2)return;let t=T&&w?T.invert([(w.width/2-C.x)/C.k,(w.height/2-C.y)/C.k]):null,n={width:Math.round(e.width),height:Math.round(e.height)};T=e3(d.projection.bounds,n,{fit:`cover`,focus:z6}),w={...n,rect:T.rect},E={dots:Ny(d.dots,T.project),coast:Py(d.coast,T.project),states:Py(d.states,T.project),at:Object.fromEntries(Object.entries(w6).map(([e,t])=>[e,T.project(t.at)]))},C=t?R6(T.project(t),C.k,w):F6({k:1,x:0,y:0},w),P(),D=!0}function ee(){let{ctx:e,width:t,height:n}=My(a);e.fillStyle=`#000`,e.fillRect(0,0,t,n);let r=T.scale*.6*Math.PI/180*C.k;Iy(e,E.dots,d.coastal,C,w,{radius:Math.min(2.4,Math.max(.6,r*.24)),inland:`rgb(120 140 175 / 0.32)`,coast:`rgb(150 170 205 / 0.6)`}),Ly(e,E.coast,C,{colour:`rgb(150 170 205 / ${Math.min(.6,.12+C.k*.04).toFixed(3)})`,width:.8}),C.k>=2&&Ly(e,E.states,C,{colour:`rgb(150 170 205 / ${Math.min(.4,.06+C.k*.02).toFixed(3)})`,width:.6}),zy(e,M6(x),E.at,C),C.k>=H6&&!p&&te(),By(e,Jy(f??d.cities,C,w,T.project))}async function te(){p=!0;try{f=Hy(d.cities,await(await fetch(ky)).json()),D=!0}catch(e){console.warn(`Town names could not load; the map shows cities only.`,e)}}function ne(t){y!==t&&(y=t,e.dataset.state=t,t===`network`?(b=performance.now(),x=+!!c.matches,I(),w&&w.height>w.width*.9&&(C=R6(T.project([-92,37]),2.4,w),P())):(ue(!1),C=w?F6({k:1,x:0,y:0},w):C,P(),g?.resize(),c.matches&&g?.settle(),k()),F(),D=!0)}let re=()=>ne(`network`),L=0,ie=performance.now(),R=e=>{m||(h&&y===`world`&&g&&!c.matches&&e-L>=1e3/U6&&(g.frame((e-ie)/1e3,e/1e3),ie=L=e),y===`network`&&x<1&&(x=q6(Math.min(1,(e-b)/1e3/W6)),F(),D=!0),h&&y===`network`&&d&&w&&D&&(D=!1,ee()),requestAnimationFrame(R))};requestAnimationFrame(R);let z=new IntersectionObserver(([e])=>{h=e.isIntersecting,h&&(D=!0,ie=performance.now())},{rootMargin:`200px`});z.observe(e);let B=new ResizeObserver(()=>{g&&(g.resize(),c.matches&&g.settle(),k()),I()});B.observe(n);let ae=e=>{C=e,P(),D=!0},V=()=>[w.width/2,w.height/2],oe=(e,t=V())=>{y===`world`?re():w&&ae(I6(C,e,t,w))},se=e=>{let t=a.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]};n.addEventListener(`wheel`,e=>{(e.ctrlKey||e.metaKey||S)&&(e.preventDefault(),oe(Math.exp(-K6(e)*.0025),se(e)))},{passive:!1,signal:l.signal});let H=new Map,U=null,ce=()=>{let[e,t]=[...H.values()];return{distance:Math.hypot(e[0]-t[0],e[1]-t[1]),middle:[(e[0]+t[0])/2,(e[1]+t[1])/2]}};n.addEventListener(`pointerdown`,e=>{if(!e.target.closest(`button`)){if(H.set(e.pointerId,se(e)),H.size===2){re();for(let e of H.keys())try{n.setPointerCapture(e)}catch{}U={type:`pinch`,...ce()}}else H.size===1&&S&&(n.setPointerCapture(e.pointerId),U={type:`drag`,at:se(e)})}},u),n.addEventListener(`pointermove`,e=>{if(H.has(e.pointerId)&&w&&y===`network`){if(H.set(e.pointerId,se(e)),U?.type===`pinch`&&H.size===2){let e=ce(),t=I6(C,e.distance/U.distance,e.middle,w);t=L6(t,e.middle[0]-U.middle[0],e.middle[1]-U.middle[1],w),U={type:`pinch`,...e},ae(t)}else if(U?.type===`drag`){let t=se(e);ae(L6(C,t[0]-U.at[0],t[1]-U.at[1],w)),U.at=t}}},u);let le=e=>{H.delete(e.pointerId),H.size<2&&U?.type===`pinch`&&(U=null),H.size||(U=null)};n.addEventListener(`pointerup`,le,u),n.addEventListener(`pointercancel`,le,u);function ue(e){S=e,o.setAttribute(`aria-pressed`,String(e)),n.classList.toggle(`exploring`,e),a.tabIndex=e?0:-1}let W=(t,n)=>e.querySelector(`[data-action="${t}"]`).addEventListener(`click`,n,u);return W(`show`,re),W(`in`,()=>oe(V6)),W(`out`,()=>oe(1/V6)),W(`reset`,()=>w&&ae(F6({k:1,x:0,y:0},w))),W(`world`,()=>{ne(`world`),e.querySelector(`[data-action="show"]`).focus()}),W(`explore`,()=>{re(),ue(!S)}),n.addEventListener(`keydown`,e=>{if(!S||!w)return;let t={ArrowLeft:[B6,0],ArrowRight:[-80,0],ArrowUp:[0,B6],ArrowDown:[0,-80]};t[e.key]?(e.preventDefault(),ae(L6(C,...t[e.key],w))):e.key===`+`||e.key===`=`?(e.preventDefault(),oe(V6)):e.key===`-`?(e.preventDefault(),oe(1/V6)):e.key===`Escape`&&(e.preventDefault(),ue(!1),o.focus())},u),e.dataset.state=y,F(),A(),Promise.all([Ay,Oy].map(e=>fetch(e).then(e=>e.json()))).then(([t,n])=>{m||(g=r2(r,i,t,{count:matchMedia(`(max-width: 700px)`).matches?4e3:9e3}),g.resize(),c.matches&&g.settle(),k(),d={...n,coastal:Fy(n.dots)},I(),e.dataset.ready=`true`)}).catch(e=>console.warn(`The map data could not load.`,e)),{title:M,stop(){m=!0,j.disconnect(),z.disconnect(),B.disconnect(),l.abort(),v?.stop(),M.stop(),N.stop()}}}function X6({reducedMotion:e,webgl2:t,coarsePointer:n,width:r}){return e||!t?`still`:n||r<700?`light`:`full`}var Z6=()=>window.matchMedia(`(prefers-reduced-motion: reduce)`);function Q6(){let e=document.createElement(`canvas`).getContext(`webgl2`);return e?.getExtension(`WEBGL_lose_context`)?.loseContext(),{reducedMotion:Z6().matches,webgl2:!!e,coarsePointer:window.matchMedia(`(pointer: coarse)`).matches,width:window.innerWidth}}var $6=(e,t)=>{for(let n of[...e.style])t.some(e=>n===e||n.startsWith(`${e}-`))&&e.style.removeProperty(n)},eb=(e,t)=>e.forEach(e=>e.style.setProperty(`color`,t,`important`));function tb(e=document){let t=e.querySelector(`.r2r-link`);t&&t.querySelectorAll(`.se-x`).forEach(e=>$6(e,[`color`,`background`]));let n=e.querySelector(`.ending h2.redo`);n&&[n,...n.querySelectorAll(`.se-x`)].forEach(e=>$6(e,[`color`,`background`])),e.querySelectorAll(`.anon-hand`).forEach(e=>eb([e,...e.querySelectorAll(`*`)],`#FFFFFF`))}var nb=[`pointerdown`,`pointerup`,`touchstart`,`touchend`,`click`,`keydown`];async function rb(e,t,n=fetch,{autoplay:r=!1}={}){let i=t=>{e.setAttribute(`aria-pressed`,String(t)),e.setAttribute(`aria-label`,t?`Pause music`:`Play music`)},a=()=>(i(!0),Promise.resolve(t.play()).then(()=>!0,()=>(i(!1),!1))),o=new AbortController,s=()=>o.abort(),c=n=>{e.contains(n.target)||(t.paused?a().then(e=>{e&&s()}):s())};e.addEventListener(`click`,()=>{s(),t.paused?a():(t.pause(),i(!1))}),t.addEventListener(`error`,()=>{e.hidden=!0,s()}),t.addEventListener(`play`,()=>i(!0)),t.addEventListener(`pause`,()=>i(!1));let l=r?a():Promise.resolve(!1);try{let r=await n(t.src,{method:`HEAD`});e.hidden=!(r.ok&&(r.headers.get(`content-type`)||``).startsWith(`audio/`))}catch{e.hidden=!0}if(e.hidden)s(),t.paused||t.pause();else if(r&&!await l&&t.paused)for(let e of nb)document.addEventListener(e,c,{capture:!0,signal:o.signal})}var ib=null,ab=!1;function ob(e,t){if(!e)return;if(e.dataset.level=String(t),ib){ib.gain.value=t;return}if(e.volume=t,Math.abs(e.volume-t)<.01||ab)return;let n=window.AudioContext||window.webkitAudioContext;if(n){ab=!0;try{let t=new n;Promise.resolve(t.resume()).then(()=>{if(t.state!==`running`){ab=!1;return}let n=t.createGain();t.createMediaElementSource(e).connect(n).connect(t.destination),n.gain.value=Number(e.dataset.level),ib=n}).catch(()=>{ab=!1})}catch{ab=!1}}}var sb={donateUrl:null,nurseFormUrl:null,braceletFormUrl:null,amounts:[10,25,50],siteUrl:null,founderName:null,...(window.NARCANNET_CONFIG||{})},cb=(e,t)=>{let n=Math.sin(e*91.7+t*47.3+1.3)*43758.5453;return n-Math.floor(n)},lb=26,ub=120,db=42,fb=22,pb=40,mb=170,hb=150;function gb(e){let t=[],n=-22;return e.forEach((r,i)=>{i&&(n+=pb+(/[.,!?;:\u2026]$/.test(e[i-1])?mb:0));for(let e=0;e<[...r].length;e++)t.push(n+=fb)}),t}var _b=(e,t)=>e?Math.max(0,e.firedAt+e.length-t):0;function vb(e,t,n=0){if(t===`gun`){let t=[],r=0,i=0,a=0;for(let o=0;o<e;o++)i===0?(i=3+Math.floor(cb(a,n)*3),o>0&&(r+=ub),a++):r+=lb,t.push(r),i--;return t}let r=Array.from({length:e},(e,t)=>t).sort((e,t)=>cb(e,n)-cb(t,n)),i=Array(e);return r.forEach((e,t)=>{i[e]=Math.round(t*db+cb(e,n+9)*18)}),i}function yb(e){let t=e.querySelectorAll(`.ch`);if(t.length)return[...t];let n=e.textContent.replace(/\s+/g,` `).trim(),r=e.ownerDocument,i=r.createElement(`span`);i.className=`hidden-text`,i.textContent=n;let a=r.createElement(`span`);return a.setAttribute(`aria-hidden`,`true`),a.className=`tm`,n.split(` `).forEach((e,t)=>{t&&a.append(` `);let n=r.createElement(`span`);n.className=`tw`,n.style.setProperty(`--phase`,`${(-t*.7).toFixed(2)}s`);for(let t of e){let e=r.createElement(`span`);e.className=`ch`,e.textContent=t,n.append(e)}a.append(n)}),e.replaceChildren(i,a),[...e.querySelectorAll(`.ch`)]}function bb(e=document){let t=e.documentElement??e.ownerDocument.documentElement;if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||!(`IntersectionObserver`in window))return()=>{};let n=[...e.querySelectorAll(`[data-type-motion]`)],r=new Map,i=new Map;n.forEach((e,t)=>{let n=e.dataset.typeMotion,r=yb(e).length,a=n===`write`?gb([...e.querySelectorAll(`.tw`)].map(e=>e.textContent)):vb(r,n,t+1);i.set(e,(a.at(-1)??0)+hb),a.forEach((n,r,i)=>{let a=e.querySelectorAll(`.ch`)[r];a.style.setProperty(`--d`,`${n}ms`),a.style.setProperty(`--tilt`,`${((cb(r,t)-.5)*50).toFixed(1)}deg`),r===i.length-1&&e.style.setProperty(`--settle`,`${n+400}ms`)})}),t.classList.add(`type-armed`);let a=new IntersectionObserver(t=>{t.sort((e,t)=>e.target.compareDocumentPosition(t.target)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);for(let{target:n,isIntersecting:a,intersectionRatio:o}of t)if(a&&o>=.4&&!n.classList.contains(`fired`)){if(n.dataset.typeMotion===`write`){let t=performance.now(),a=e.getElementById?.(n.dataset.writeAfter)??null,o=_b(a?.classList.contains(`fired`)?r.get(a):null,t);n.style.setProperty(`--after`,`${Math.round(o)}ms`),r.set(n,{firedAt:t,length:o+i.get(n)})}n.classList.add(`fired`)}else a||n.classList.remove(`fired`)},{threshold:[0,.4]});return n.forEach(e=>a.observe(e)),()=>{a.disconnect(),t.classList.remove(`type-armed`)}}var xb=JSON.parse(`[{"kind":"part","id":"emxgmigi40","key":"3.0.0.0.0.1","label":"“NarcanNET” (ANON, short for anonymous)","paths":[[3,0,0,0,0,1]],"paint":"#FFFFFF","font":"","bg":null},{"kind":"part","id":"emxgmiuy51","key":"3.0.0.0.0.0.6.0","label":"Shape (ANON, short for anonymous)","paths":[[3,0,0,0,0,0,6,0]],"paint":"#12A89A","font":"","bg":null},{"kind":"part","id":"emxgmizey2","key":"3.0.0.0.0.0.3","label":"Circle (ANON, short for anonymous)","paths":[[3,0,0,0,0,0,3]],"paint":"#FFFFFF","font":"","bg":null},{"kind":"part","id":"emxgmj2we3","key":"3.0.0.0.0.0.2","label":"Circle (ANON, short for anonymous)","paths":[[3,0,0,0,0,0,2]],"paint":"#4A4A4A","font":"","bg":null},{"kind":"part","id":"emxgmj5k84","key":"3.0.0.0.0.0.1","label":"Circle (ANON, short for anonymous)","paths":[[3,0,0,0,0,0,1]],"paint":"#FFFFFF","font":"","bg":null},{"kind":"text","id":"emxgmkurv5","pieces":[{"path":[3,0,0,0,4],"from":0,"to":63}],"paint":"#A0C8F5","font":"","bg":null},{"kind":"part","id":"emxgmmqw66","key":"3.0.0.0.3.3.4","label":"“Privacy is paramount%r>{[cy…” (ANON, short for anonymous)","paths":[[3,0,0,0,3,3,4]],"paint":"#A0C8F5","font":"","bg":null},{"kind":"text","id":"emxgmnol97","pieces":[{"path":[3,0,1,0],"from":0,"to":1},{"path":[3,0,1,0],"from":1,"to":2},{"path":[3,0,1,0],"from":2,"to":3},{"path":[3,0,1,0],"from":3,"to":4},{"path":[3,0,1,0],"from":4,"to":5},{"path":[3,0,1,0],"from":5,"to":6},{"path":[3,0,1,0],"from":6,"to":7},{"path":[3,0,1,0],"from":8,"to":9},{"path":[3,0,1,0],"from":9,"to":10},{"path":[3,0,1,0],"from":10,"to":11},{"path":[3,0,1,0],"from":12,"to":13},{"path":[3,0,1,0],"from":13,"to":14},{"path":[3,0,1,0],"from":14,"to":15},{"path":[3,0,1,0],"from":15,"to":16},{"path":[3,0,1,0],"from":16,"to":17},{"path":[3,0,1,0],"from":17,"to":18},{"path":[3,0,1,0],"from":18,"to":19},{"path":[3,0,1,0],"from":19,"to":20},{"path":[3,0,1,0],"from":20,"to":21},{"path":[3,0,1,0],"from":22,"to":23},{"path":[3,0,1,0],"from":23,"to":24},{"path":[3,0,1,0],"from":24,"to":25},{"path":[3,0,1,0],"from":25,"to":26},{"path":[3,0,1,0],"from":27,"to":28},{"path":[3,0,1,0],"from":28,"to":29},{"path":[3,0,1,0],"from":29,"to":30},{"path":[3,0,1,0],"from":30,"to":31},{"path":[3,0,1,0],"from":31,"to":32},{"path":[3,0,1,0],"from":32,"to":33}],"paint":"#8A000B","font":"Sedgwick Ave Display","bg":null},{"kind":"text","id":"emxgmot2va","pieces":[{"path":[3,0,1,1,0,0],"from":0,"to":4}],"paint":"#70FFCF","font":"","bg":null},{"kind":"text","id":"emxgmp75tb","pieces":[{"path":[3,0,1,1,0,0],"from":7,"to":31}],"paint":"#A5D0F8","font":"","bg":null},{"kind":"text","id":"emxgmpmtkc","pieces":[{"path":[3,0,1,1,0,0],"from":0,"to":4}],"paint":"#5AA6EE","font":"","bg":null},{"kind":"text","id":"emxgmqxm5e","pieces":[{"path":[3,0,1,1,0],"from":35,"to":48}],"paint":"#A0C8F5","font":"","bg":null},{"kind":"text","id":"emxgmr4c0f","pieces":[{"path":[3,0,1,1,0],"from":47,"to":48},{"path":[3,0,1,1,0],"from":48,"to":49}],"paint":"#FFFFFF","font":"","bg":null},{"kind":"text","id":"emxgmrmyml","pieces":[{"path":[3,0,1,1,0],"from":51,"to":91}],"paint":"#A0C8F5","font":"","bg":null},{"kind":"text","id":"emxgmrwafo","pieces":[{"path":[3,0,1,1,0],"from":92,"to":93},{"path":[3,0,1,1,0],"from":93,"to":95},{"path":[3,0,1,1,0],"from":95,"to":96}],"paint":"#A0FFF5","font":"","bg":null},{"kind":"text","id":"emxgms1t4p","pieces":[{"path":[3,0,1,1,0],"from":115,"to":124}],"paint":"#A0FFF5","font":"","bg":null},{"kind":"text","id":"emxgms75kq","pieces":[{"path":[3,0,1,3,0],"from":0,"to":29}],"paint":"#A0FFF5","font":"","bg":null},{"kind":"text","id":"emxgnrpfh0","pieces":[{"path":[3,2,1,0,2,19],"from":0,"to":3},{"path":[3,2,1,0,2,20],"from":0,"to":3},{"path":[3,2,1,0,2,21],"from":0,"to":15},{"path":[3,2,1,0,2,22],"from":0,"to":5},{"path":[3,2,1,0,2,23],"from":0,"to":4},{"path":[3,2,1,0,2,24],"from":0,"to":2},{"path":[3,2,1,0,2,25],"from":0,"to":7},{"path":[3,2,1,0,2,26],"from":0,"to":2},{"path":[3,2,1,0,2,27],"from":0,"to":4},{"path":[3,2,1,0,2,28],"from":0,"to":5},{"path":[3,2,1,0,2,29],"from":0,"to":5},{"path":[3,2,1,0,2,30],"from":0,"to":2},{"path":[3,2,1,0,2,31],"from":0,"to":5},{"path":[3,2,1,0,2,32],"from":0,"to":2},{"path":[3,2,1,0,2,33],"from":0,"to":3},{"path":[3,2,1,0,2,34],"from":0,"to":5},{"path":[3,2,1,0,2,35],"from":0,"to":7},{"path":[3,2,1,0,2,36],"from":0,"to":2},{"path":[3,2,1,0,2,37],"from":0,"to":3},{"path":[3,2,1,0,2,38],"from":0,"to":9},{"path":[3,2,1,0,2,39],"from":0,"to":4},{"path":[3,2,1,0,2,40],"from":0,"to":7},{"path":[3,2,1,0,2,41],"from":0,"to":6},{"path":[3,2,1,0,2,42],"from":0,"to":2},{"path":[3,2,1,0,2,43],"from":0,"to":6},{"path":[3,2,1,0,2,44],"from":0,"to":6},{"path":[3,2,1,0,2,45],"from":0,"to":2},{"path":[3,2,1,0,2,46],"from":0,"to":3},{"path":[3,2,1,0,2,47],"from":0,"to":5},{"path":[3,2,1,0,2,48],"from":0,"to":2},{"path":[3,2,1,0,2,49],"from":0,"to":3},{"path":[3,2,1,0,2,50],"from":0,"to":5},{"path":[3,2,1,0,2,51],"from":0,"to":5},{"path":[3,2,1,0,2,52],"from":0,"to":4},{"path":[3,2,1,0,2,53],"from":0,"to":7},{"path":[3,2,1,0,2,54],"from":0,"to":5},{"path":[3,2,1,0,2,55],"from":0,"to":2},{"path":[3,2,1,0,2,56],"from":0,"to":7},{"path":[3,2,1,0,2,57],"from":0,"to":3},{"path":[3,2,1,0,2,58],"from":0,"to":4},{"path":[3,2,1,0,2,59],"from":0,"to":5},{"path":[3,2,1,0,2,60],"from":0,"to":3},{"path":[3,2,1,0,2,61],"from":0,"to":4},{"path":[3,2,1,0,2,62],"from":0,"to":2},{"path":[3,2,1,0,2,63],"from":0,"to":7},{"path":[3,2,1,0,2,64],"from":0,"to":2},{"path":[3,2,1,0,2,65],"from":0,"to":4},{"path":[3,2,1,0,2,66],"from":0,"to":9},{"path":[3,2,1,0,2,67],"from":0,"to":5},{"path":[3,2,1,0,2,68],"from":0,"to":4},{"path":[3,2,1,0,2,69],"from":0,"to":4},{"path":[3,2,1,0,2,70],"from":0,"to":4},{"path":[3,2,1,0,2,71],"from":0,"to":8},{"path":[3,2,1,0,2,72],"from":0,"to":2},{"path":[3,2,1,0,2,73],"from":0,"to":6},{"path":[3,2,1,0,3,0],"from":0,"to":4},{"path":[3,2,1,0,3,1],"from":0,"to":2},{"path":[3,2,1,0,3,2],"from":0,"to":3},{"path":[3,2,1,0,3,3],"from":0,"to":5},{"path":[3,2,1,0,3,4],"from":0,"to":5},{"path":[3,2,1,0,3,5],"from":0,"to":3},{"path":[3,2,1,0,3,6],"from":0,"to":3},{"path":[3,2,1,0,3,7],"from":0,"to":4},{"path":[3,2,1,0,3,8],"from":0,"to":6},{"path":[3,2,1,0,3,9],"from":0,"to":11},{"path":[3,2,1,0,3,10],"from":0,"to":3},{"path":[3,2,1,0,3,11],"from":0,"to":8},{"path":[3,2,1,0,3,12],"from":0,"to":3},{"path":[3,2,1,0,3,13],"from":0,"to":8},{"path":[3,2,1,0,3,14],"from":0,"to":4},{"path":[3,2,1,0,3,15],"from":0,"to":3},{"path":[3,2,1,0,3,16],"from":0,"to":8},{"path":[3,2,1,0,3,17],"from":0,"to":6},{"path":[3,2,1,0,3,18],"from":0,"to":3},{"path":[3,2,1,0,3,19],"from":0,"to":7},{"path":[3,2,1,0,3,20],"from":0,"to":5}],"paint":"#9A9A9A","font":"","bg":null},{"kind":"text","id":"emxgnrw001","pieces":[{"path":[3,2,1,0,1,0],"from":0,"to":2},{"path":[3,2,1,0,1,1],"from":0,"to":6},{"path":[3,2,1,0,1,2],"from":0,"to":3},{"path":[3,2,1,0,1,3],"from":0,"to":11},{"path":[3,2,1,0,1,4],"from":0,"to":3},{"path":[3,2,1,0,1,5],"from":0,"to":8},{"path":[3,2,1,0,1,6],"from":0,"to":6},{"path":[3,2,1,0,1,7],"from":0,"to":3},{"path":[3,2,1,0,1,8],"from":0,"to":2},{"path":[3,2,1,0,1,9],"from":0,"to":5},{"path":[3,2,1,0,1,10],"from":0,"to":2},{"path":[3,2,1,0,1,11],"from":0,"to":5},{"path":[3,2,1,0,1,12],"from":0,"to":3},{"path":[3,2,1,0,1,13],"from":0,"to":4},{"path":[3,2,1,0,1,14],"from":0,"to":6},{"path":[3,2,1,0,1,15],"from":0,"to":4},{"path":[3,2,1,0,1,16],"from":0,"to":2},{"path":[3,2,1,0,1,17],"from":0,"to":6},{"path":[3,2,1,0,1,18],"from":0,"to":3},{"path":[3,2,1,0,1,19],"from":0,"to":2},{"path":[3,2,1,0,1,20],"from":0,"to":6},{"path":[3,2,1,0,1,21],"from":0,"to":4},{"path":[3,2,1,0,1,22],"from":0,"to":5},{"path":[3,2,1,0,1,23],"from":0,"to":3},{"path":[3,2,1,0,1,24],"from":0,"to":6},{"path":[3,2,1,0,1,25],"from":0,"to":4},{"path":[3,2,1,0,1,26],"from":0,"to":12},{"path":[3,2,1,0,1,27],"from":0,"to":3},{"path":[3,2,1,0,1,28],"from":0,"to":2},{"path":[3,2,1,0,1,29],"from":0,"to":6},{"path":[3,2,1,0,1,30],"from":0,"to":8},{"path":[3,2,1,0,1,31],"from":0,"to":3},{"path":[3,2,1,0,1,32],"from":0,"to":3},{"path":[3,2,1,0,1,33],"from":0,"to":4},{"path":[3,2,1,0,1,34],"from":0,"to":3},{"path":[3,2,1,0,1,35],"from":0,"to":3},{"path":[3,2,1,0,1,36],"from":0,"to":6},{"path":[3,2,1,0,1,37],"from":0,"to":8},{"path":[3,2,1,0,1,38],"from":0,"to":6},{"path":[3,2,1,0,1,39],"from":0,"to":1},{"path":[3,2,1,0,1,40],"from":0,"to":6},{"path":[3,2,1,0,1,41],"from":0,"to":3},{"path":[3,2,1,0,1,42],"from":0,"to":4},{"path":[3,2,1,0,1,43],"from":0,"to":4},{"path":[3,2,1,0,1,44],"from":0,"to":4},{"path":[3,2,1,0,1,45],"from":0,"to":8},{"path":[3,2,1,0,1,46],"from":0,"to":3},{"path":[3,2,1,0,1,47],"from":0,"to":5},{"path":[3,2,1,0,1,48],"from":0,"to":2},{"path":[3,2,1,0,1,49],"from":0,"to":5},{"path":[3,2,1,0,1,50],"from":0,"to":7},{"path":[3,2,1,0,2,0],"from":0,"to":2},{"path":[3,2,1,0,2,1],"from":0,"to":6},{"path":[3,2,1,0,2,2],"from":0,"to":6},{"path":[3,2,1,0,2,3],"from":0,"to":4},{"path":[3,2,1,0,2,4],"from":0,"to":4},{"path":[3,2,1,0,2,5],"from":0,"to":4},{"path":[3,2,1,0,2,6],"from":0,"to":5},{"path":[3,2,1,0,2,7],"from":0,"to":4},{"path":[3,2,1,0,2,8],"from":0,"to":1},{"path":[3,2,1,0,2,9],"from":0,"to":6},{"path":[3,2,1,0,2,10],"from":0,"to":2},{"path":[3,2,1,0,2,11],"from":0,"to":5},{"path":[3,2,1,0,2,12],"from":0,"to":3},{"path":[3,2,1,0,2,13],"from":0,"to":3},{"path":[3,2,1,0,2,14],"from":0,"to":5},{"path":[3,2,1,0,2,15],"from":0,"to":2},{"path":[3,2,1,0,2,16],"from":0,"to":5},{"path":[3,2,1,0,2,17],"from":0,"to":7},{"path":[3,2,1,0,2,18],"from":0,"to":5}],"paint":"#12A89A","font":"","bg":null},{"kind":"text","id":"emxgns1zi3","pieces":[{"path":[3,2,1,0,0,0],"from":0,"to":9},{"path":[3,2,1,0,0,1],"from":0,"to":5},{"path":[3,2,1,0,0,2],"from":0,"to":1},{"path":[3,2,1,0,0,2],"from":1,"to":4},{"path":[3,2,1,0,0,3],"from":0,"to":5},{"path":[3,2,1,0,0,4],"from":0,"to":8},{"path":[3,2,1,0,0,5],"from":0,"to":3},{"path":[3,2,1,0,0,6],"from":0,"to":1},{"path":[3,2,1,0,0,7],"from":0,"to":3},{"path":[3,2,1,0,0,7],"from":3,"to":8},{"path":[3,2,1,0,0,8],"from":0,"to":10},{"path":[3,2,1,0,0,9],"from":0,"to":3},{"path":[3,2,1,0,0,10],"from":0,"to":2},{"path":[3,2,1,0,0,11],"from":0,"to":3},{"path":[3,2,1,0,0,12],"from":0,"to":6},{"path":[3,2,1,0,0,12],"from":6,"to":8},{"path":[3,2,1,0,0,13],"from":0,"to":6},{"path":[3,2,1,0,0,14],"from":0,"to":7},{"path":[3,2,1,0,0,15],"from":0,"to":2},{"path":[3,2,1,0,0,16],"from":0,"to":6},{"path":[3,2,1,0,0,16],"from":6,"to":8},{"path":[3,2,1,0,0,17],"from":0,"to":1},{"path":[3,2,1,0,0,18],"from":0,"to":4},{"path":[3,2,1,0,0,19],"from":0,"to":7},{"path":[3,2,1,0,0,20],"from":0,"to":4},{"path":[3,2,1,0,0,21],"from":0,"to":5},{"path":[3,2,1,0,0,22],"from":0,"to":4},{"path":[3,2,1,0,0,23],"from":0,"to":3},{"path":[3,2,1,0,0,24],"from":0,"to":7},{"path":[3,2,1,0,0,25],"from":0,"to":3},{"path":[3,2,1,0,0,26],"from":0,"to":3},{"path":[3,2,1,0,0,27],"from":0,"to":1},{"path":[3,2,1,0,0,27],"from":1,"to":4},{"path":[3,2,1,0,0,28],"from":0,"to":10},{"path":[3,2,1,0,0,29],"from":0,"to":4},{"path":[3,2,1,0,0,30],"from":0,"to":5},{"path":[3,2,1,0,0,31],"from":0,"to":4},{"path":[3,2,1,0,0,32],"from":0,"to":2},{"path":[3,2,1,0,0,32],"from":2,"to":3},{"path":[3,2,1,0,0,33],"from":0,"to":5},{"path":[3,2,1,0,0,34],"from":0,"to":4},{"path":[3,2,1,0,0,35],"from":0,"to":5},{"path":[3,2,1,0,0,36],"from":0,"to":2},{"path":[3,2,1,0,0,37],"from":0,"to":1},{"path":[3,2,1,0,0,38],"from":0,"to":3},{"path":[3,2,1,0,0,39],"from":0,"to":2},{"path":[3,2,1,0,0,40],"from":0,"to":1},{"path":[3,2,1,0,0,40],"from":1,"to":3},{"path":[3,2,1,0,0,41],"from":0,"to":9},{"path":[3,2,1,0,0,42],"from":0,"to":3},{"path":[3,2,1,0,0,43],"from":0,"to":4},{"path":[3,2,1,0,0,44],"from":0,"to":1},{"path":[3,2,1,0,0,45],"from":0,"to":4},{"path":[3,2,1,0,0,46],"from":0,"to":5}],"paint":"#FFFFFF","font":"","bg":null},{"kind":"text","id":"emxgns80y4","pieces":[{"path":[3,2,1,0,2,0],"from":0,"to":2},{"path":[3,2,1,0,2,1],"from":0,"to":6},{"path":[3,2,1,0,2,2],"from":0,"to":6},{"path":[3,2,1,0,2,3],"from":0,"to":4},{"path":[3,2,1,0,2,4],"from":0,"to":4},{"path":[3,2,1,0,2,5],"from":0,"to":4},{"path":[3,2,1,0,2,6],"from":0,"to":5},{"path":[3,2,1,0,2,7],"from":0,"to":4},{"path":[3,2,1,0,2,8],"from":0,"to":1},{"path":[3,2,1,0,2,9],"from":0,"to":6},{"path":[3,2,1,0,2,10],"from":0,"to":2},{"path":[3,2,1,0,2,11],"from":0,"to":5},{"path":[3,2,1,0,2,12],"from":0,"to":3},{"path":[3,2,1,0,2,13],"from":0,"to":3},{"path":[3,2,1,0,2,14],"from":0,"to":5},{"path":[3,2,1,0,2,15],"from":0,"to":2},{"path":[3,2,1,0,2,16],"from":0,"to":5},{"path":[3,2,1,0,2,17],"from":0,"to":7},{"path":[3,2,1,0,2,18],"from":0,"to":5}],"paint":"#9A9A9A","font":"","bg":null},{"kind":"text","id":"emxgnshzl5","pieces":[{"path":[3,2,1,0,2,18],"from":3,"to":5},{"path":[3,2,1,0,2,23],"from":0,"to":4},{"path":[3,2,1,0,2,23],"from":4,"to":5},{"path":[3,2,1,0,2,29],"from":4,"to":5},{"path":[3,2,1,0,2,30],"from":0,"to":2},{"path":[3,2,1,0,2,30],"from":2,"to":3},{"path":[3,2,1,0,2,37],"from":0,"to":3},{"path":[3,2,1,0,2,42],"from":0,"to":2},{"path":[3,2,1,0,2,49],"from":0,"to":3},{"path":[3,2,1,0,2,49],"from":3,"to":4},{"path":[3,2,1,0,2,54],"from":4,"to":5},{"path":[3,2,1,0,2,55],"from":0,"to":2},{"path":[3,2,1,0,2,61],"from":1,"to":4},{"path":[3,2,1,0,2,67],"from":1,"to":5},{"path":[3,2,1,0,2,67],"from":5,"to":6},{"path":[3,2,1,0,2,73],"from":3,"to":6},{"path":[3,2,1,0,3,6],"from":1,"to":3}],"paint":"#9A9A9A","font":"","bg":null},{"kind":"text","id":"emxgnt7w09","pieces":[{"path":[3,2,0,0,3,1,0,0],"from":0,"to":10},{"path":[3,2,0,0,3,1,0,1],"from":0,"to":5},{"path":[3,2,0,0,3,1,0,2],"from":0,"to":4},{"path":[3,2,0,0,3,1,0,3],"from":0,"to":5},{"path":[3,2,0,0,3,1,0,4],"from":0,"to":8},{"path":[3,2,0,0,3,1,0,5],"from":0,"to":3},{"path":[3,2,0,0,3,1,0,6],"from":0,"to":1},{"path":[3,2,0,0,3,1,0,7],"from":0,"to":8},{"path":[3,2,0,0,3,1,0,8],"from":0,"to":10},{"path":[3,2,0,0,3,1,0,9],"from":0,"to":3},{"path":[3,2,0,0,3,1,0,10],"from":0,"to":2},{"path":[3,2,0,0,3,1,0,11],"from":0,"to":3},{"path":[3,2,0,0,3,1,0,12],"from":0,"to":8},{"path":[3,2,0,0,3,1,0,13],"from":0,"to":6},{"path":[3,2,0,0,3,1,0,14],"from":0,"to":6},{"path":[3,2,0,0,3,1,0,14],"from":6,"to":7},{"path":[3,2,0,0,3,1,0,15],"from":0,"to":2},{"path":[3,2,0,0,3,1,0,16],"from":0,"to":8},{"path":[3,2,0,0,3,1,0,17],"from":0,"to":2},{"path":[3,2,0,0,3,1,0,18],"from":0,"to":1},{"path":[3,2,0,0,3,1,0,19],"from":0,"to":3},{"path":[3,2,0,0,3,1,0,20],"from":0,"to":1},{"path":[3,2,0,0,3,1,0,21],"from":0,"to":4},{"path":[3,2,0,0,3,1,0,22],"from":0,"to":3},{"path":[3,2,0,0,3,1,0,22],"from":3,"to":6}],"paint":"#B4B4BE","font":"","bg":null},{"kind":"text","id":"emxgntrhxd","pieces":[{"path":[3,2,1,0,2,0],"from":0,"to":2},{"path":[3,2,1,0,2,1],"from":0,"to":6},{"path":[3,2,1,0,2,2],"from":0,"to":6},{"path":[3,2,1,0,2,3],"from":0,"to":4},{"path":[3,2,1,0,2,4],"from":0,"to":4},{"path":[3,2,1,0,2,5],"from":0,"to":4},{"path":[3,2,1,0,2,6],"from":0,"to":5},{"path":[3,2,1,0,2,7],"from":0,"to":4},{"path":[3,2,1,0,2,8],"from":0,"to":1},{"path":[3,2,1,0,2,9],"from":0,"to":6},{"path":[3,2,1,0,2,10],"from":0,"to":2},{"path":[3,2,1,0,2,11],"from":0,"to":5},{"path":[3,2,1,0,2,12],"from":0,"to":3},{"path":[3,2,1,0,2,13],"from":0,"to":3},{"path":[3,2,1,0,2,14],"from":0,"to":5},{"path":[3,2,1,0,2,15],"from":0,"to":2},{"path":[3,2,1,0,2,16],"from":0,"to":5},{"path":[3,2,1,0,2,17],"from":0,"to":2},{"path":[3,2,1,0,2,17],"from":2,"to":7},{"path":[3,2,1,0,2,18],"from":0,"to":3},{"path":[3,2,1,0,2,18],"from":3,"to":5},{"path":[3,2,1,0,2,19],"from":0,"to":3},{"path":[3,2,1,0,2,20],"from":0,"to":3},{"path":[3,2,1,0,2,21],"from":0,"to":13},{"path":[3,2,1,0,2,21],"from":13,"to":15},{"path":[3,2,1,0,2,22],"from":0,"to":5},{"path":[3,2,1,0,2,23],"from":0,"to":4},{"path":[3,2,1,0,2,23],"from":4,"to":5},{"path":[3,2,1,0,2,24],"from":0,"to":2},{"path":[3,2,1,0,2,25],"from":0,"to":7},{"path":[3,2,1,0,2,26],"from":0,"to":2},{"path":[3,2,1,0,2,27],"from":0,"to":4},{"path":[3,2,1,0,2,28],"from":0,"to":2},{"path":[3,2,1,0,2,28],"from":2,"to":5},{"path":[3,2,1,0,2,29],"from":0,"to":4},{"path":[3,2,1,0,2,29],"from":4,"to":5},{"path":[3,2,1,0,2,30],"from":0,"to":2},{"path":[3,2,1,0,2,30],"from":2,"to":3},{"path":[3,2,1,0,2,31],"from":0,"to":5},{"path":[3,2,1,0,2,32],"from":0,"to":2},{"path":[3,2,1,0,2,33],"from":0,"to":3},{"path":[3,2,1,0,2,34],"from":0,"to":5},{"path":[3,2,1,0,2,35],"from":0,"to":1},{"path":[3,2,1,0,2,35],"from":1,"to":7},{"path":[3,2,1,0,2,36],"from":0,"to":2},{"path":[3,2,1,0,2,37],"from":0,"to":3},{"path":[3,2,1,0,2,38],"from":0,"to":9},{"path":[3,2,1,0,2,39],"from":0,"to":4},{"path":[3,2,1,0,2,40],"from":0,"to":6},{"path":[3,2,1,0,2,40],"from":6,"to":7},{"path":[3,2,1,0,2,41],"from":0,"to":6},{"path":[3,2,1,0,2,42],"from":0,"to":2},{"path":[3,2,1,0,2,43],"from":0,"to":6},{"path":[3,2,1,0,2,44],"from":0,"to":6},{"path":[3,2,1,0,2,45],"from":0,"to":2},{"path":[3,2,1,0,2,46],"from":0,"to":3},{"path":[3,2,1,0,2,47],"from":0,"to":5},{"path":[3,2,1,0,2,48],"from":0,"to":2},{"path":[3,2,1,0,2,49],"from":0,"to":3},{"path":[3,2,1,0,2,49],"from":3,"to":4},{"path":[3,2,1,0,2,50],"from":0,"to":5},{"path":[3,2,1,0,2,51],"from":0,"to":5},{"path":[3,2,1,0,2,52],"from":0,"to":4},{"path":[3,2,1,0,2,53],"from":0,"to":3},{"path":[3,2,1,0,2,53],"from":3,"to":7},{"path":[3,2,1,0,2,54],"from":0,"to":4},{"path":[3,2,1,0,2,54],"from":4,"to":5},{"path":[3,2,1,0,2,55],"from":0,"to":2},{"path":[3,2,1,0,2,56],"from":0,"to":7},{"path":[3,2,1,0,2,57],"from":0,"to":3},{"path":[3,2,1,0,2,58],"from":0,"to":4},{"path":[3,2,1,0,2,59],"from":0,"to":2},{"path":[3,2,1,0,2,59],"from":2,"to":5},{"path":[3,2,1,0,2,60],"from":0,"to":3},{"path":[3,2,1,0,2,61],"from":0,"to":1},{"path":[3,2,1,0,2,61],"from":1,"to":4},{"path":[3,2,1,0,2,62],"from":0,"to":2},{"path":[3,2,1,0,2,63],"from":0,"to":7},{"path":[3,2,1,0,2,64],"from":0,"to":2},{"path":[3,2,1,0,2,65],"from":0,"to":4},{"path":[3,2,1,0,2,66],"from":0,"to":2},{"path":[3,2,1,0,2,66],"from":2,"to":9},{"path":[3,2,1,0,2,67],"from":0,"to":1},{"path":[3,2,1,0,2,67],"from":1,"to":5},{"path":[3,2,1,0,2,67],"from":5,"to":6},{"path":[3,2,1,0,2,68],"from":0,"to":4},{"path":[3,2,1,0,2,69],"from":0,"to":4},{"path":[3,2,1,0,2,70],"from":0,"to":4},{"path":[3,2,1,0,2,71],"from":0,"to":5},{"path":[3,2,1,0,2,71],"from":5,"to":8},{"path":[3,2,1,0,2,72],"from":0,"to":2},{"path":[3,2,1,0,2,73],"from":0,"to":3},{"path":[3,2,1,0,2,73],"from":3,"to":6},{"path":[3,2,1,0,3,0],"from":0,"to":4},{"path":[3,2,1,0,3,1],"from":0,"to":2},{"path":[3,2,1,0,3,2],"from":0,"to":3},{"path":[3,2,1,0,3,3],"from":0,"to":5},{"path":[3,2,1,0,3,4],"from":0,"to":2},{"path":[3,2,1,0,3,4],"from":2,"to":5},{"path":[3,2,1,0,3,5],"from":0,"to":3},{"path":[3,2,1,0,3,6],"from":0,"to":1},{"path":[3,2,1,0,3,6],"from":1,"to":3},{"path":[3,2,1,0,3,7],"from":0,"to":4},{"path":[3,2,1,0,3,8],"from":0,"to":6},{"path":[3,2,1,0,3,9],"from":0,"to":8},{"path":[3,2,1,0,3,9],"from":8,"to":11},{"path":[3,2,1,0,3,10],"from":0,"to":3},{"path":[3,2,1,0,3,11],"from":0,"to":8},{"path":[3,2,1,0,3,12],"from":0,"to":3},{"path":[3,2,1,0,3,13],"from":0,"to":8},{"path":[3,2,1,0,3,14],"from":0,"to":4},{"path":[3,2,1,0,3,15],"from":0,"to":3},{"path":[3,2,1,0,3,16],"from":0,"to":8},{"path":[3,2,1,0,3,17],"from":0,"to":6},{"path":[3,2,1,0,3,18],"from":0,"to":3},{"path":[3,2,1,0,3,19],"from":0,"to":1},{"path":[3,2,1,0,3,19],"from":1,"to":7},{"path":[3,2,1,0,3,20],"from":0,"to":5}],"paint":"#B4B4BE","font":"","bg":null},{"kind":"text","id":"emxgnu2d4e","pieces":[{"path":[3,2,1,0,1,16],"from":1,"to":2},{"path":[3,2,1,0,1,22],"from":2,"to":5},{"path":[3,2,1,0,1,22],"from":5,"to":6},{"path":[3,2,1,0,1,27],"from":0,"to":3},{"path":[3,2,1,0,1,27],"from":3,"to":4},{"path":[3,2,1,0,1,33],"from":2,"to":4},{"path":[3,2,1,0,1,38],"from":4,"to":6},{"path":[3,2,1,0,1,39],"from":0,"to":1},{"path":[3,2,1,0,1,39],"from":1,"to":2}],"paint":"#12A89A","font":"","bg":null},{"kind":"part","id":"emxgnudlrg","key":"3.3.0.0.2.0","label":"Some of the people I lost (Why I started NarcanNet)","paths":[[3,3,0,0,2,0]],"paint":"#55F5F0","font":"","bg":null},{"kind":"text","id":"emxgnux6ti","pieces":[{"path":[3,3,0,0,0,1],"from":0,"to":1},{"path":[3,3,0,0,0,1],"from":1,"to":2},{"path":[3,3,0,0,0,1],"from":2,"to":3},{"path":[3,3,0,0,0,1],"from":4,"to":5},{"path":[3,3,0,0,0,1],"from":6,"to":7},{"path":[3,3,0,0,0,1],"from":7,"to":8},{"path":[3,3,0,0,0,1],"from":8,"to":9},{"path":[3,3,0,0,0,1],"from":9,"to":10},{"path":[3,3,0,0,0,1],"from":10,"to":11},{"path":[3,3,0,0,0,1],"from":11,"to":12},{"path":[3,3,0,0,0,1],"from":12,"to":13},{"path":[3,3,0,0,0,1],"from":14,"to":15},{"path":[3,3,0,0,0,1],"from":15,"to":16},{"path":[3,3,0,0,0,1],"from":16,"to":17},{"path":[3,3,0,0,0,1],"from":17,"to":18},{"path":[3,3,0,0,0,1],"from":18,"to":19},{"path":[3,3,0,0,0,1],"from":19,"to":20},{"path":[3,3,0,0,0,1],"from":20,"to":21},{"path":[3,3,0,0,0,1],"from":21,"to":22},{"path":[3,3,0,0,0,1],"from":22,"to":23}],"paint":"#ECE383","font":"","bg":null},{"kind":"text","id":"emxgnvcw3j","pieces":[{"path":[3,3,0,0,0,0],"from":0,"to":1},{"path":[3,3,0,0,0,0],"from":1,"to":2},{"path":[3,3,0,0,0,0],"from":3,"to":4},{"path":[3,3,0,0,0,0],"from":4,"to":5},{"path":[3,3,0,0,0,0],"from":6,"to":7},{"path":[3,3,0,0,0,0],"from":7,"to":8},{"path":[3,3,0,0,0,0],"from":8,"to":9},{"path":[3,3,0,0,0,0],"from":10,"to":11},{"path":[3,3,0,0,0,0],"from":11,"to":12},{"path":[3,3,0,0,0,0],"from":12,"to":13},{"path":[3,3,0,0,0,0],"from":13,"to":14},{"path":[3,3,0,0,0,0],"from":14,"to":15}],"paint":"#FFEA00","font":"","bg":null},{"kind":"text","id":"emxgnvmjak","pieces":[{"path":[3,3,0,0,1,0],"from":34,"to":35},{"path":[3,3,0,0,1,0],"from":35,"to":36},{"path":[3,3,0,0,1,0],"from":36,"to":37},{"path":[3,3,0,0,1,0],"from":37,"to":38},{"path":[3,3,0,0,1,0],"from":38,"to":39},{"path":[3,3,0,0,1,0],"from":39,"to":40},{"path":[3,3,0,0,1,0],"from":40,"to":41},{"path":[3,3,0,0,1,0],"from":42,"to":43},{"path":[3,3,0,0,1,0],"from":43,"to":44},{"path":[3,3,0,0,1,0],"from":44,"to":45},{"path":[3,3,0,0,1,0],"from":46,"to":47},{"path":[3,3,0,0,1,0],"from":47,"to":48},{"path":[3,3,0,0,1,0],"from":48,"to":49},{"path":[3,3,0,0,1,0],"from":49,"to":50},{"path":[3,3,0,0,1,0],"from":50,"to":51},{"path":[3,3,0,0,1,0],"from":51,"to":52},{"path":[3,3,0,0,1,0],"from":53,"to":54},{"path":[3,3,0,0,1,0],"from":54,"to":55},{"path":[3,3,0,0,1,0],"from":55,"to":56},{"path":[3,3,0,0,1,0],"from":56,"to":57},{"path":[3,3,0,0,1,0],"from":58,"to":59},{"path":[3,3,0,0,1,0],"from":59,"to":60},{"path":[3,3,0,0,1,0],"from":61,"to":62},{"path":[3,3,0,0,1,0],"from":62,"to":63},{"path":[3,3,0,0,1,0],"from":63,"to":64},{"path":[3,3,0,0,1,0],"from":64,"to":65},{"path":[3,3,0,0,1,0],"from":65,"to":66},{"path":[3,3,0,0,1,0],"from":66,"to":67},{"path":[3,3,0,0,1,0],"from":67,"to":68},{"path":[3,3,0,0,1,0],"from":68,"to":69},{"path":[3,3,0,0,1,0],"from":69,"to":70},{"path":[3,3,0,0,1,0],"from":70,"to":71},{"path":[3,3,0,0,1,0],"from":72,"to":73},{"path":[3,3,0,0,1,0],"from":73,"to":74},{"path":[3,3,0,0,1,0],"from":74,"to":75},{"path":[3,3,0,0,1,0],"from":75,"to":76},{"path":[3,3,0,0,1,0],"from":76,"to":77},{"path":[3,3,0,0,1,0],"from":78,"to":79},{"path":[3,3,0,0,1,0],"from":79,"to":80},{"path":[3,3,0,0,1,0],"from":80,"to":81},{"path":[3,3,0,0,1,0],"from":81,"to":82},{"path":[3,3,0,0,1,0],"from":82,"to":83},{"path":[3,3,0,0,1,0],"from":84,"to":85},{"path":[3,3,0,0,1,0],"from":85,"to":86},{"path":[3,3,0,0,1,0],"from":86,"to":87},{"path":[3,3,0,0,1,0],"from":87,"to":88},{"path":[3,3,0,0,1,0],"from":89,"to":90},{"path":[3,3,0,0,1,0],"from":90,"to":91},{"path":[3,3,0,0,1,0],"from":91,"to":92},{"path":[3,3,0,0,1,0],"from":92,"to":93},{"path":[3,3,0,0,1,0],"from":94,"to":95},{"path":[3,3,0,0,1,0],"from":95,"to":96},{"path":[3,3,0,0,1,0],"from":96,"to":97},{"path":[3,3,0,0,1,0],"from":98,"to":99},{"path":[3,3,0,0,1,0],"from":99,"to":100},{"path":[3,3,0,0,1,0],"from":100,"to":101},{"path":[3,3,0,0,1,0],"from":101,"to":102},{"path":[3,3,0,0,1,0],"from":103,"to":104},{"path":[3,3,0,0,1,0],"from":104,"to":105},{"path":[3,3,0,0,1,0],"from":106,"to":107},{"path":[3,3,0,0,1,0],"from":107,"to":108},{"path":[3,3,0,0,1,0],"from":109,"to":110},{"path":[3,3,0,0,1,0],"from":110,"to":111},{"path":[3,3,0,0,1,0],"from":111,"to":112},{"path":[3,3,0,0,1,0],"from":112,"to":113},{"path":[3,3,0,0,1,0],"from":113,"to":114},{"path":[3,3,0,0,1,0],"from":115,"to":116},{"path":[3,3,0,0,1,0],"from":116,"to":117},{"path":[3,3,0,0,1,0],"from":117,"to":118},{"path":[3,3,0,0,1,0],"from":118,"to":119},{"path":[3,3,0,0,1,0],"from":119,"to":120},{"path":[3,3,0,0,1,0],"from":120,"to":121},{"path":[3,3,0,0,1,0],"from":122,"to":123},{"path":[3,3,0,0,1,0],"from":123,"to":124},{"path":[3,3,0,0,1,0],"from":125,"to":126},{"path":[3,3,0,0,1,0],"from":126,"to":127},{"path":[3,3,0,0,1,0],"from":127,"to":128},{"path":[3,3,0,0,1,0],"from":128,"to":129},{"path":[3,3,0,0,1,0],"from":129,"to":130},{"path":[3,3,0,0,1,0],"from":130,"to":131},{"path":[3,3,0,0,1,0],"from":131,"to":132},{"path":[3,3,0,0,1,0],"from":133,"to":134},{"path":[3,3,0,0,1,0],"from":134,"to":135},{"path":[3,3,0,0,1,0],"from":135,"to":136},{"path":[3,3,0,0,1,0],"from":137,"to":138},{"path":[3,3,0,0,1,0],"from":138,"to":139},{"path":[3,3,0,0,1,0],"from":139,"to":140},{"path":[3,3,0,0,1,0],"from":140,"to":141},{"path":[3,3,0,0,1,0],"from":142,"to":143},{"path":[3,3,0,0,1,0],"from":143,"to":144},{"path":[3,3,0,0,1,0],"from":145,"to":146},{"path":[3,3,0,0,1,0],"from":146,"to":147},{"path":[3,3,0,0,1,0],"from":147,"to":148},{"path":[3,3,0,0,1,0],"from":148,"to":149},{"path":[3,3,0,0,1,0],"from":150,"to":151},{"path":[3,3,0,0,1,0],"from":151,"to":152},{"path":[3,3,0,0,3,0],"from":0,"to":48},{"path":[3,3,0,0,3,0],"from":49,"to":105},{"path":[3,3,0,0,3,0],"from":106,"to":161},{"path":[3,3,0,0,3,0],"from":162,"to":204}],"paint":"#12A89A","font":"","bg":null},{"kind":"text","id":"emxgnvw8fm","pieces":[{"path":[3,3,0,0,1,0],"from":153,"to":154},{"path":[3,3,0,0,1,0],"from":154,"to":155},{"path":[3,3,0,0,1,0],"from":155,"to":156},{"path":[3,3,0,0,1,0],"from":156,"to":157},{"path":[3,3,0,0,1,0],"from":157,"to":158},{"path":[3,3,0,0,1,0],"from":158,"to":159},{"path":[3,3,0,0,1,0],"from":159,"to":160},{"path":[3,3,0,0,1,0],"from":160,"to":161},{"path":[3,3,0,0,1,0],"from":162,"to":163},{"path":[3,3,0,0,1,0],"from":163,"to":164},{"path":[3,3,0,0,1,0],"from":165,"to":166},{"path":[3,3,0,0,1,0],"from":166,"to":167},{"path":[3,3,0,0,1,0],"from":167,"to":168},{"path":[3,3,0,0,1,0],"from":168,"to":169},{"path":[3,3,0,0,1,0],"from":170,"to":171},{"path":[3,3,0,0,1,0],"from":171,"to":172},{"path":[3,3,0,0,1,0],"from":172,"to":173},{"path":[3,3,0,0,1,0],"from":173,"to":174},{"path":[3,3,0,0,1,0],"from":174,"to":175},{"path":[3,3,0,0,3,1],"from":0,"to":18},{"path":[3,3,0,0,3,1],"from":18,"to":38},{"path":[3,3,0,0,3,1],"from":39,"to":47}],"paint":"#D54715","font":"","bg":null},{"kind":"text","id":"emxgnw3lbn","pieces":[{"path":[3,3,1,0],"from":0,"to":93},{"path":[3,3,1,0],"from":94,"to":187},{"path":[3,3,1,0],"from":188,"to":284},{"path":[3,3,1,0],"from":285,"to":373},{"path":[3,3,1,0],"from":374,"to":409},{"path":[3,3,1,1],"from":0,"to":89},{"path":[3,3,1,1],"from":90,"to":178},{"path":[3,3,1,1],"from":179,"to":280},{"path":[3,3,1,1],"from":281,"to":320},{"path":[3,3,1,2],"from":0,"to":73},{"path":[3,3,1,2,0],"from":0,"to":18}],"paint":"#12A89A","font":"","bg":null},{"kind":"text","id":"emxgnwlgvo","pieces":[{"path":[3,6,0,1,0],"from":0,"to":7},{"path":[3,6,0,1],"from":7,"to":9}],"paint":"#12A89A","font":"","bg":null},{"kind":"text","id":"emxgnwp4np","pieces":[{"path":[3,6,0,1],"from":7,"to":9},{"path":[3,6,0,1],"from":9,"to":35},{"path":[3,6,0,1],"from":99,"to":118}],"paint":"#37E1D0","font":"","bg":null},{"kind":"text","id":"emxgnwu6xq","pieces":[{"path":[3,6,0,1],"from":7,"to":9},{"path":[3,6,0,1],"from":9,"to":35},{"path":[3,6,0,1],"from":35,"to":84},{"path":[3,6,0,1],"from":98,"to":99},{"path":[3,6,0,1],"from":99,"to":118}],"paint":"#32ECD9","font":"","bg":null},{"kind":"text","id":"emxgnwyp7r","pieces":[{"path":[3,6,0,1],"from":85,"to":98},{"path":[3,6,0,1],"from":98,"to":99},{"path":[3,6,0,1],"from":99,"to":118}],"paint":"#1DEDD8","font":"","bg":null},{"kind":"text","id":"emxgswkfv0","pieces":[{"path":[4,0,0,0,0,1],"from":0,"to":9}],"paint":"#2F8FE8","font":"","bg":{"c1":"#FFFFFF","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxgswkg31","key":"4.0.0.0.0.0.1","label":"Circle (ANON, short for anonymous)","paths":[[4,0,0,0,0,0,1]],"paint":"#55F5F0","font":"","bg":{"c1":"#D9D0BF","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxgswkg32","key":"4.0.0.0.0.0.2","label":"Circle (ANON, short for anonymous)","paths":[[4,0,0,0,0,0,2]],"paint":"#9A9A9A","font":"","bg":{"c1":"#FFF4E0","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxgswkg33","key":"4.0.0.0.0.0.3","label":"Circle (ANON, short for anonymous)","paths":[[4,0,0,0,0,0,3]],"paint":"#55F5F0","font":"","bg":{"c1":"#9A9A9A","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxgswkg34","key":"4.0.0.0.0.0.6.0","label":"Shape (ANON, short for anonymous)","paths":[[4,0,0,0,0,0,6,0]],"paint":"#FFFFFF","font":"","bg":{"c1":"#9A9A9A","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxgswkg35","key":"4.0.0.0.0.0.6.1","label":"Line (ANON, short for anonymous)","paths":[[4,0,0,0,0,0,6,1]],"paint":"#468FD2","font":"","bg":{"c1":"#FFFFFF","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"text","id":"emxgsx4cs7","pieces":[{"path":[4,0,0,0,0,1],"from":0,"to":2}],"paint":"","font":"","bg":{"c1":"#4A4A4A","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxgt0fhtj","key":"4.1.0.2.1","label":"Drawing: Logo (NarcanNet. One spray at a time.)","paths":[[4,1,0,2,1]],"paint":"#9A9A9A","font":"","bg":null},{"kind":"part","id":"emxgt0s95k","key":"4.1.0.2.1.1.1.1.0","label":"Circle (NarcanNet. One spray at a time.)","paths":[[4,1,0,2,1,1,1,1,0]],"paint":"#55F5F0","font":"","bg":{"c1":"#1A3A6A","c2":"#1EC8E0","split":"spot","angle":135,"position":50,"size":30,"soft":100,"material":"weave","strength":60,"scale":12,"dot":30}},{"kind":"part","id":"emxgt1grdl","key":"4.1.0.2.1.1.1.1.1","label":"Circle (NarcanNet. One spray at a time.)","paths":[[4,1,0,2,1,1,1,1,1]],"paint":"#55F5F0","font":"","bg":null},{"kind":"part","id":"emxgt1jt4m","key":"4.1.0.2.1.1.1.1.2","label":"Circle (NarcanNet. One spray at a time.)","paths":[[4,1,0,2,1,1,1,1,2]],"paint":"#55F5F0","font":"","bg":null},{"kind":"part","id":"emxgt1mc9n","key":"4.1.0.2.1.1.1.1.3","label":"Circle (NarcanNet. One spray at a time.)","paths":[[4,1,0,2,1,1,1,1,3]],"paint":"#55F5F0","font":"","bg":null},{"kind":"part","id":"emxgt1ws1p","key":"4.1.0.4.1.2","label":"“Looking back, the Percocets…” (One story, from the start)","paths":[[4,1,0,4,1,2]],"paint":"#4A4A4A","font":"","bg":{"c1":"#9A9A9A","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxgt2cewq","key":"4.0.0.0.0.1","label":"“NarcanNET” (ANON, short for anonymous)","paths":[[4,0,0,0,0,1]],"paint":"#55F5F0","font":"","bg":{"c1":"#9A9A9A","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"none","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxgt5m7mr","key":"4.0.0.0.3.3.4","label":"“Privacy is paramountPrivacy…” (ANON, short for anonymous)","paths":[[4,0,0,0,3,3,4]],"paint":"#468FD2","font":"","bg":null},{"kind":"text","id":"emxgt609at","pieces":[{"path":[4,0,1,0],"from":0,"to":1},{"path":[4,0,1,0],"from":1,"to":2},{"path":[4,0,1,0],"from":2,"to":3},{"path":[4,0,1,0],"from":3,"to":4},{"path":[4,0,1,0],"from":4,"to":5},{"path":[4,0,1,0],"from":5,"to":6},{"path":[4,0,1,0],"from":6,"to":7},{"path":[4,0,1,0],"from":8,"to":9},{"path":[4,0,1,0],"from":9,"to":10},{"path":[4,0,1,0],"from":10,"to":11},{"path":[4,0,1,0],"from":12,"to":13},{"path":[4,0,1,0],"from":13,"to":14},{"path":[4,0,1,0],"from":14,"to":15},{"path":[4,0,1,0],"from":15,"to":16},{"path":[4,0,1,0],"from":16,"to":17},{"path":[4,0,1,0],"from":17,"to":18},{"path":[4,0,1,0],"from":18,"to":19},{"path":[4,0,1,0],"from":19,"to":20},{"path":[4,0,1,0],"from":20,"to":21},{"path":[4,0,1,0],"from":22,"to":23},{"path":[4,0,1,0],"from":23,"to":24},{"path":[4,0,1,0],"from":24,"to":25},{"path":[4,0,1,0],"from":25,"to":26},{"path":[4,0,1,0],"from":27,"to":28},{"path":[4,0,1,0],"from":28,"to":29},{"path":[4,0,1,0],"from":29,"to":30},{"path":[4,0,1,0],"from":30,"to":31},{"path":[4,0,1,0],"from":31,"to":32},{"path":[4,0,1,0],"from":32,"to":33},{"path":[4,0,1,1,0,0],"from":0,"to":31}],"paint":"#5D8CC6","font":"","bg":null},{"kind":"text","id":"emxgt6ivnw","pieces":[{"path":[4,0,1,1,0],"from":36,"to":47}],"paint":"#E26FB2","font":"","bg":null},{"kind":"text","id":"emxgt6qf9x","pieces":[{"path":[4,0,1,1,0],"from":52,"to":90}],"paint":"#E372B4","font":"","bg":null},{"kind":"text","id":"emxgt74otz","pieces":[{"path":[4,0,1,1,2],"from":9,"to":38}],"paint":"#E77EBB","font":"","bg":null},{"kind":"part","id":"emxgt7lnw11","key":"4.1.0.4.1.1","label":"“OxyContin hit the streets o…” (One story, from the start)","paths":[[4,1,0,4,1,1]],"paint":"#0A0A0A","font":"","bg":null},{"kind":"part","id":"emxgta7mi16","key":"4.1.0.7.0.0","label":"“It doesn't start on the str…” (One story, from the start)","paths":[[4,1,0,7,0,0]],"paint":"#2F8FE8","font":"","bg":{"c1":"#1C2C20","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"mesh","strength":50,"scale":12,"dot":30}},{"kind":"part","id":"emxgtemhn17","key":"4.1.0.2.1.2","label":"Line: Beat (NarcanNet. One spray at a time.)","paths":[[4,1,0,2,1,2]],"paint":"#2F8FE8","font":"","bg":null},{"kind":"part","id":"emxgteyjw18","key":"4.1.0.2.1.3.0","label":"Words “NARCANNET” (NarcanNet. One spray at a time.)","paths":[[4,1,0,2,1,3,0]],"paint":"#2F8FE8","font":"","bg":null},{"kind":"text","id":"emxgtguy31a","pieces":[{"path":[4,1,0,3,1,1,6],"from":0,"to":9},{"path":[4,1,0,3,1,1,7],"from":0,"to":3},{"path":[4,1,0,3,1,1,7],"from":3,"to":6},{"path":[4,1,0,3,1,2,0],"from":0,"to":27},{"path":[4,1,0,3,1,2,0],"from":28,"to":56},{"path":[4,1,0,3,1,2,0],"from":57,"to":94},{"path":[4,1,0,3,1,2,0],"from":95,"to":107},{"path":[4,1,0,4,1,3,0],"from":0,"to":56},{"path":[4,1,0,4,1,3,0],"from":56,"to":85},{"path":[4,1,0,4,1,3,0],"from":86,"to":147},{"path":[4,1,0,4,1,3,0],"from":147,"to":185},{"path":[4,1,0,4,1,3,0],"from":186,"to":241},{"path":[4,1,0,4,1,3,0],"from":241,"to":277},{"path":[4,1,0,4,1,3,0],"from":278,"to":336},{"path":[4,1,0,4,1,3,0],"from":336,"to":372},{"path":[4,1,0,4,1,3,0],"from":373,"to":428},{"path":[4,1,0,4,1,3,0],"from":428,"to":433},{"path":[4,1,0,4,1,3,1,0],"from":0,"to":40},{"path":[4,1,0,4,1,4,0],"from":0,"to":50},{"path":[4,1,0,4,1,4,0],"from":51,"to":100},{"path":[4,1,0,4,1,4,0],"from":101,"to":152},{"path":[4,1,0,4,1,4,0],"from":153,"to":204},{"path":[4,1,0,4,1,4,0],"from":205,"to":256},{"path":[4,1,0,4,1,4,0],"from":257,"to":300},{"path":[4,1,0,5,1,1,5],"from":2,"to":7},{"path":[4,1,0,5,1,1,6],"from":0,"to":6},{"path":[4,1,0,5,1,2],"from":0,"to":39},{"path":[4,1,0,5,1,2],"from":39,"to":41},{"path":[4,1,0,5,1,3,0],"from":0,"to":54},{"path":[4,1,0,5,1,3,0],"from":54,"to":93},{"path":[4,1,0,5,1,3,0],"from":95,"to":152},{"path":[4,1,0,5,1,3,0],"from":152,"to":189},{"path":[4,1,0,5,1,3,0],"from":190,"to":243},{"path":[4,1,0,5,1,3,0],"from":243,"to":281},{"path":[4,1,0,5,1,3,0],"from":282,"to":338},{"path":[4,1,0,5,1,3,0],"from":338,"to":350},{"path":[4,1,0,5,1,3,1,0],"from":0,"to":56},{"path":[4,1,0,5,1,3,1,0],"from":56,"to":60},{"path":[4,1,0,6,1,2],"from":0,"to":38},{"path":[4,1,0,6,1,2],"from":38,"to":40},{"path":[4,1,0,6,1,2],"from":41,"to":59},{"path":[4,1,0,6,1,3,0],"from":0,"to":56},{"path":[4,1,0,6,1,3,0],"from":56,"to":94},{"path":[4,1,0,6,1,3,0],"from":95,"to":153},{"path":[4,1,0,6,1,3,0],"from":153,"to":191},{"path":[4,1,0,6,1,3,0],"from":192,"to":250},{"path":[4,1,0,6,1,3,0],"from":250,"to":286},{"path":[4,1,0,6,1,3,0],"from":287,"to":307},{"path":[4,1,0,6,1,3,1],"from":0,"to":57},{"path":[4,1,0,6,1,3,1],"from":57,"to":96},{"path":[4,1,0,6,1,3,1],"from":97,"to":157},{"path":[4,1,0,6,1,3,1],"from":157,"to":193},{"path":[4,1,0,6,1,3,2,0],"from":0,"to":31},{"path":[4,1,0,7,0,0],"from":0,"to":11},{"path":[4,1,0,7,0,0],"from":20,"to":32},{"path":[4,1,0,7,0,0],"from":42,"to":43},{"path":[4,1,0,7,0,0],"from":43,"to":54},{"path":[4,1,0,7,0,2],"from":0,"to":11}],"paint":"#A1FE95","font":"","bg":null},{"kind":"part","id":"emxgtguyk1b","key":"4.1.0.2.1.3.1","label":"Box (NarcanNet. One spray at a time.)","paths":[[4,1,0,2,1,3,1]],"paint":"#A1FE95","font":"","bg":null},{"kind":"text","id":"emxgti2o31d","pieces":[{"path":[4,1,0,4,1,0],"from":0,"to":11}],"paint":"#E2DD5A","font":"","bg":null},{"kind":"text","id":"emxgtiuxq1g","pieces":[{"path":[4,1,0,3,1,1,1],"from":0,"to":1},{"path":[4,1,0,3,1,1,2],"from":0,"to":10},{"path":[4,1,0,3,1,1,3],"from":0,"to":5},{"path":[4,1,0,3,1,1,4],"from":0,"to":8},{"path":[4,1,0,3,1,1,5],"from":0,"to":2},{"path":[4,1,0,4,1,2],"from":0,"to":41},{"path":[4,1,0,4,1,2],"from":42,"to":50},{"path":[4,1,0,5,1,1,3],"from":1,"to":3},{"path":[4,1,0,5,1,1,4],"from":0,"to":9},{"path":[4,1,0,6,1,1,7],"from":2,"to":3},{"path":[4,1,0,6,1,1,8],"from":1,"to":9},{"path":[4,1,0,6,1,1,9],"from":0,"to":6}],"paint":"#0A0A0A","font":"","bg":{"c1":"#FF4F00","c2":"#1E1E28","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"grain","strength":50,"scale":12,"dot":30}},{"kind":"text","id":"emxgtjwad1h","pieces":[{"path":[4,1,0,3,1,1,3],"from":0,"to":5},{"path":[4,1,0,3,1,1,4],"from":0,"to":8},{"path":[4,1,0,3,1,1,5],"from":0,"to":2},{"path":[4,1,0,4,1,2],"from":0,"to":41},{"path":[4,1,0,4,1,2],"from":42,"to":50},{"path":[4,1,0,5,1,1,3],"from":2,"to":3},{"path":[4,1,0,5,1,1,4],"from":0,"to":9},{"path":[4,1,0,6,1,1,8],"from":2,"to":9},{"path":[4,1,0,6,1,1,9],"from":0,"to":6}],"paint":"","font":"","bg":{"c1":"#FFE36A","c2":"#B8860B","split":"two-tone","angle":135,"position":50,"size":30,"soft":100,"material":"brushed","strength":60,"scale":12,"dot":30}},{"kind":"text","id":"emxgtnds21l","pieces":[{"path":[4,2,0,0,3,1,0,0],"from":0,"to":10},{"path":[4,2,0,0,3,1,0,1],"from":0,"to":5},{"path":[4,2,0,0,3,1,0,2],"from":0,"to":1},{"path":[4,2,0,0,3,1,0,2],"from":1,"to":4},{"path":[4,2,0,0,3,1,0,3],"from":0,"to":5},{"path":[4,2,0,0,3,1,0,4],"from":0,"to":8},{"path":[4,2,0,0,3,1,0,5],"from":0,"to":3},{"path":[4,2,0,0,3,1,0,6],"from":0,"to":1},{"path":[4,2,0,0,3,1,0,7],"from":0,"to":4},{"path":[4,2,0,0,3,1,0,7],"from":4,"to":8},{"path":[4,2,0,0,3,1,0,8],"from":0,"to":10},{"path":[4,2,0,0,3,1,0,9],"from":0,"to":3},{"path":[4,2,0,0,3,1,0,10],"from":0,"to":2},{"path":[4,2,0,0,3,1,0,11],"from":0,"to":3},{"path":[4,2,0,0,3,1,0,12],"from":0,"to":8},{"path":[4,2,0,0,3,1,0,13],"from":0,"to":6},{"path":[4,2,0,0,3,1,0,14],"from":0,"to":7},{"path":[4,2,0,0,3,1,0,15],"from":0,"to":2},{"path":[4,2,0,0,3,1,0,16],"from":0,"to":8},{"path":[4,2,0,0,3,1,0,17],"from":0,"to":2},{"path":[4,2,0,0,3,1,0,18],"from":0,"to":1},{"path":[4,2,0,0,3,1,0,19],"from":0,"to":3},{"path":[4,2,0,0,3,1,0,20],"from":0,"to":1},{"path":[4,2,0,0,3,1,0,21],"from":0,"to":4},{"path":[4,2,0,0,3,1,0,22],"from":0,"to":6},{"path":[4,2,0,0,3,1,1],"from":0,"to":2},{"path":[4,2,0,0,3,1,1,0],"from":0,"to":33},{"path":[4,2,0,0,3,1,1],"from":35,"to":37},{"path":[4,2,0,0,3,1,1,1],"from":0,"to":17}],"paint":"#7A4A1A","font":"","bg":{"c1":"#1C2C20","c2":"#7A4A1A","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"mesh","strength":50,"scale":12,"dot":30}},{"kind":"text","id":"emxgtnxln1p","pieces":[{"path":[0],"from":0,"to":13},{"path":[1],"from":0,"to":14},{"path":[4,2,1,0,0,0],"from":0,"to":9},{"path":[4,2,1,0,0,1],"from":0,"to":5},{"path":[4,2,1,0,0,2],"from":0,"to":4},{"path":[4,2,1,0,0,3],"from":0,"to":5},{"path":[4,2,1,0,0,4],"from":0,"to":8},{"path":[4,2,1,0,0,5],"from":0,"to":3},{"path":[4,2,1,0,0,6],"from":0,"to":1},{"path":[4,2,1,0,0,7],"from":0,"to":8},{"path":[4,2,1,0,0,8],"from":0,"to":10},{"path":[4,2,1,0,0,9],"from":0,"to":3},{"path":[4,2,1,0,0,10],"from":0,"to":2},{"path":[4,2,1,0,0,11],"from":0,"to":3},{"path":[4,2,1,0,0,12],"from":0,"to":8},{"path":[4,2,1,0,0,13],"from":0,"to":6},{"path":[4,2,1,0,0,14],"from":0,"to":7},{"path":[4,2,1,0,0,15],"from":0,"to":2},{"path":[4,2,1,0,0,16],"from":0,"to":8},{"path":[4,2,1,0,0,17],"from":0,"to":1},{"path":[4,2,1,0,0,18],"from":0,"to":4},{"path":[4,2,1,0,0,19],"from":0,"to":7},{"path":[4,2,1,0,0,20],"from":0,"to":4},{"path":[4,2,1,0,0,21],"from":0,"to":5},{"path":[4,2,1,0,0,22],"from":0,"to":4},{"path":[4,2,1,0,0,23],"from":0,"to":3},{"path":[4,2,1,0,0,24],"from":0,"to":7},{"path":[4,2,1,0,0,25],"from":0,"to":3},{"path":[4,2,1,0,0,26],"from":0,"to":3},{"path":[4,2,1,0,0,27],"from":0,"to":4},{"path":[4,2,1,0,0,28],"from":0,"to":10},{"path":[4,2,1,0,0,29],"from":0,"to":4},{"path":[4,2,1,0,0,30],"from":0,"to":5},{"path":[4,2,1,0,0,31],"from":0,"to":4},{"path":[4,2,1,0,0,32],"from":0,"to":3},{"path":[4,2,1,0,0,33],"from":0,"to":5},{"path":[4,2,1,0,0,34],"from":0,"to":4},{"path":[4,2,1,0,0,35],"from":0,"to":5},{"path":[4,2,1,0,0,36],"from":0,"to":2},{"path":[4,2,1,0,0,37],"from":0,"to":1},{"path":[4,2,1,0,0,38],"from":0,"to":3},{"path":[4,2,1,0,0,39],"from":0,"to":2},{"path":[4,2,1,0,0,40],"from":0,"to":3},{"path":[4,2,1,0,0,41],"from":0,"to":9},{"path":[4,2,1,0,0,42],"from":0,"to":3},{"path":[4,2,1,0,0,43],"from":0,"to":4},{"path":[4,2,1,0,0,44],"from":0,"to":1},{"path":[4,2,1,0,0,45],"from":0,"to":4},{"path":[4,2,1,0,0,46],"from":0,"to":5},{"path":[4,2,1,0,1,0],"from":0,"to":2},{"path":[4,2,1,0,1,1],"from":0,"to":6},{"path":[4,2,1,0,1,2],"from":0,"to":3},{"path":[4,2,1,0,1,3],"from":0,"to":11},{"path":[4,2,1,0,1,4],"from":0,"to":3},{"path":[4,2,1,0,1,5],"from":0,"to":8},{"path":[4,2,1,0,1,6],"from":0,"to":6},{"path":[4,2,1,0,1,7],"from":0,"to":3},{"path":[4,2,1,0,1,8],"from":0,"to":2},{"path":[4,2,1,0,1,9],"from":0,"to":5},{"path":[4,2,1,0,1,10],"from":0,"to":2},{"path":[4,2,1,0,1,11],"from":0,"to":5},{"path":[4,2,1,0,1,12],"from":0,"to":3},{"path":[4,2,1,0,1,13],"from":0,"to":4},{"path":[4,2,1,0,1,14],"from":0,"to":6},{"path":[4,2,1,0,1,15],"from":0,"to":4},{"path":[4,2,1,0,1,16],"from":0,"to":2},{"path":[4,2,1,0,1,17],"from":0,"to":6},{"path":[4,2,1,0,1,18],"from":0,"to":3},{"path":[4,2,1,0,1,19],"from":0,"to":2},{"path":[4,2,1,0,1,20],"from":0,"to":6},{"path":[4,2,1,0,1,21],"from":0,"to":4},{"path":[4,2,1,0,1,22],"from":0,"to":6},{"path":[4,2,1,0,1,23],"from":0,"to":3},{"path":[4,2,1,0,1,24],"from":0,"to":6},{"path":[4,2,1,0,1,25],"from":0,"to":4},{"path":[4,2,1,0,1,26],"from":0,"to":12},{"path":[4,2,1,0,1,27],"from":0,"to":4},{"path":[4,2,1,0,1,28],"from":0,"to":2},{"path":[4,2,1,0,1,29],"from":0,"to":6},{"path":[4,2,1,0,1,30],"from":0,"to":8},{"path":[4,2,1,0,1,31],"from":0,"to":3},{"path":[4,2,1,0,1,32],"from":0,"to":3},{"path":[4,2,1,0,1,33],"from":0,"to":4},{"path":[4,2,1,0,1,34],"from":0,"to":3},{"path":[4,2,1,0,1,35],"from":0,"to":3},{"path":[4,2,1,0,1,36],"from":0,"to":6},{"path":[4,2,1,0,1,37],"from":0,"to":8},{"path":[4,2,1,0,1,38],"from":0,"to":6},{"path":[4,2,1,0,1,39],"from":0,"to":2},{"path":[4,2,1,0,1,40],"from":0,"to":6},{"path":[4,2,1,0,1,41],"from":0,"to":3},{"path":[4,2,1,0,1,42],"from":0,"to":4},{"path":[4,2,1,0,1,43],"from":0,"to":4},{"path":[4,2,1,0,1,44],"from":0,"to":4}],"paint":"#9A9A9A","font":"","bg":null},{"kind":"text","id":"emxgto8jh1r","pieces":[{"path":[4,2,1,0,1,45],"from":0,"to":8},{"path":[4,2,1,0,1,46],"from":0,"to":3},{"path":[4,2,1,0,1,47],"from":0,"to":5},{"path":[4,2,1,0,1,48],"from":0,"to":2},{"path":[4,2,1,0,1,49],"from":0,"to":5},{"path":[4,2,1,0,1,50],"from":0,"to":7}],"paint":"#9A9A9A","font":"","bg":null},{"kind":"text","id":"emxgtof2i1s","pieces":[{"path":[0],"from":0,"to":7},{"path":[4,2,1,0,2,0],"from":0,"to":2},{"path":[4,2,1,0,2,1],"from":0,"to":6},{"path":[4,2,1,0,2,2],"from":0,"to":6},{"path":[4,2,1,0,2,3],"from":0,"to":4},{"path":[4,2,1,0,2,4],"from":0,"to":4},{"path":[4,2,1,0,2,5],"from":0,"to":4},{"path":[4,2,1,0,2,6],"from":0,"to":5},{"path":[4,2,1,0,2,7],"from":0,"to":4},{"path":[4,2,1,0,2,8],"from":0,"to":1},{"path":[4,2,1,0,2,9],"from":0,"to":6},{"path":[4,2,1,0,2,10],"from":0,"to":2},{"path":[4,2,1,0,2,11],"from":0,"to":5},{"path":[4,2,1,0,2,12],"from":0,"to":3},{"path":[4,2,1,0,2,13],"from":0,"to":3},{"path":[4,2,1,0,2,14],"from":0,"to":5},{"path":[4,2,1,0,2,15],"from":0,"to":2},{"path":[4,2,1,0,2,16],"from":0,"to":5},{"path":[4,2,1,0,2,17],"from":0,"to":7},{"path":[4,2,1,0,2,18],"from":0,"to":5},{"path":[4,2,1,0,2,19],"from":0,"to":3},{"path":[4,2,1,0,2,20],"from":0,"to":3},{"path":[4,2,1,0,2,21],"from":0,"to":15},{"path":[4,2,1,0,2,22],"from":0,"to":5},{"path":[4,2,1,0,2,23],"from":0,"to":5},{"path":[4,2,1,0,2,24],"from":0,"to":2},{"path":[4,2,1,0,2,25],"from":0,"to":7},{"path":[4,2,1,0,2,26],"from":0,"to":2},{"path":[4,2,1,0,2,27],"from":0,"to":4},{"path":[4,2,1,0,2,28],"from":0,"to":5},{"path":[4,2,1,0,2,29],"from":0,"to":5},{"path":[4,2,1,0,2,30],"from":0,"to":3},{"path":[4,2,1,0,2,31],"from":0,"to":5},{"path":[4,2,1,0,2,32],"from":0,"to":2},{"path":[4,2,1,0,2,33],"from":0,"to":3},{"path":[4,2,1,0,2,34],"from":0,"to":5},{"path":[4,2,1,0,2,35],"from":0,"to":7},{"path":[4,2,1,0,2,36],"from":0,"to":2},{"path":[4,2,1,0,2,37],"from":0,"to":3},{"path":[4,2,1,0,2,38],"from":0,"to":9},{"path":[4,2,1,0,2,39],"from":0,"to":4},{"path":[4,2,1,0,2,40],"from":0,"to":7},{"path":[4,2,1,0,2,41],"from":0,"to":6},{"path":[4,2,1,0,2,42],"from":0,"to":2},{"path":[4,2,1,0,2,43],"from":0,"to":6},{"path":[4,2,1,0,2,44],"from":0,"to":6},{"path":[4,2,1,0,2,45],"from":0,"to":2},{"path":[4,2,1,0,2,46],"from":0,"to":3},{"path":[4,2,1,0,2,47],"from":0,"to":5},{"path":[4,2,1,0,2,48],"from":0,"to":2},{"path":[4,2,1,0,2,49],"from":0,"to":4},{"path":[4,2,1,0,2,50],"from":0,"to":5},{"path":[4,2,1,0,2,51],"from":0,"to":5},{"path":[4,2,1,0,2,52],"from":0,"to":4},{"path":[4,2,1,0,2,53],"from":0,"to":7},{"path":[4,2,1,0,2,54],"from":0,"to":5},{"path":[4,2,1,0,2,55],"from":0,"to":2},{"path":[4,2,1,0,2,56],"from":0,"to":7},{"path":[4,2,1,0,2,57],"from":0,"to":3},{"path":[4,2,1,0,2,58],"from":0,"to":4},{"path":[4,2,1,0,2,59],"from":0,"to":5},{"path":[4,2,1,0,2,60],"from":0,"to":3},{"path":[4,2,1,0,2,61],"from":0,"to":4},{"path":[4,2,1,0,2,62],"from":0,"to":2},{"path":[4,2,1,0,2,63],"from":0,"to":7},{"path":[4,2,1,0,2,64],"from":0,"to":2},{"path":[4,2,1,0,2,65],"from":0,"to":4},{"path":[4,2,1,0,2,66],"from":0,"to":9},{"path":[4,2,1,0,2,67],"from":0,"to":6},{"path":[4,2,1,0,2,68],"from":0,"to":4},{"path":[4,2,1,0,2,69],"from":0,"to":4},{"path":[4,2,1,0,2,70],"from":0,"to":4},{"path":[4,2,1,0,2,71],"from":0,"to":8},{"path":[4,2,1,0,2,72],"from":0,"to":2},{"path":[4,2,1,0,2,73],"from":0,"to":6},{"path":[4,2,1,0,3,0],"from":0,"to":4},{"path":[4,2,1,0,3,1],"from":0,"to":2},{"path":[4,2,1,0,3,2],"from":0,"to":3},{"path":[4,2,1,0,3,3],"from":0,"to":5},{"path":[4,2,1,0,3,4],"from":0,"to":5},{"path":[4,2,1,0,3,5],"from":0,"to":3},{"path":[4,2,1,0,3,6],"from":0,"to":3},{"path":[4,2,1,0,3,7],"from":0,"to":4},{"path":[4,2,1,0,3,8],"from":0,"to":6},{"path":[4,2,1,0,3,9],"from":0,"to":11},{"path":[4,2,1,0,3,10],"from":0,"to":3},{"path":[4,2,1,0,3,11],"from":0,"to":8},{"path":[4,2,1,0,3,12],"from":0,"to":3},{"path":[4,2,1,0,3,13],"from":0,"to":8},{"path":[4,2,1,0,3,14],"from":0,"to":4},{"path":[4,2,1,0,3,15],"from":0,"to":3},{"path":[4,2,1,0,3,16],"from":0,"to":8},{"path":[4,2,1,0,3,17],"from":0,"to":6},{"path":[4,2,1,0,3,18],"from":0,"to":3},{"path":[4,2,1,0,3,19],"from":0,"to":7},{"path":[4,2,1,0,3,20],"from":0,"to":5}],"paint":"#F5A888","font":"","bg":null},{"kind":"text","id":"emxgton9y1t","pieces":[{"path":[4,2,1,0,0,0],"from":0,"to":9},{"path":[4,2,1,0,0,1],"from":0,"to":5},{"path":[4,2,1,0,0,2],"from":0,"to":4},{"path":[4,2,1,0,0,3],"from":0,"to":5},{"path":[4,2,1,0,0,4],"from":0,"to":8},{"path":[4,2,1,0,0,5],"from":0,"to":3},{"path":[4,2,1,0,0,6],"from":0,"to":1},{"path":[4,2,1,0,0,7],"from":0,"to":8},{"path":[4,2,1,0,0,8],"from":0,"to":10},{"path":[4,2,1,0,0,9],"from":0,"to":3},{"path":[4,2,1,0,0,10],"from":0,"to":2},{"path":[4,2,1,0,0,11],"from":0,"to":3},{"path":[4,2,1,0,0,12],"from":0,"to":8},{"path":[4,2,1,0,0,13],"from":0,"to":6},{"path":[4,2,1,0,0,14],"from":0,"to":7},{"path":[4,2,1,0,0,15],"from":0,"to":2},{"path":[4,2,1,0,0,16],"from":0,"to":8},{"path":[4,2,1,0,0,17],"from":0,"to":1},{"path":[4,2,1,0,0,18],"from":0,"to":4},{"path":[4,2,1,0,0,19],"from":0,"to":7},{"path":[4,2,1,0,0,20],"from":0,"to":4},{"path":[4,2,1,0,0,21],"from":0,"to":5},{"path":[4,2,1,0,0,22],"from":0,"to":4},{"path":[4,2,1,0,0,23],"from":0,"to":3},{"path":[4,2,1,0,0,24],"from":0,"to":7},{"path":[4,2,1,0,0,25],"from":0,"to":3},{"path":[4,2,1,0,0,26],"from":0,"to":3},{"path":[4,2,1,0,0,27],"from":0,"to":4},{"path":[4,2,1,0,0,28],"from":0,"to":10},{"path":[4,2,1,0,0,29],"from":0,"to":4},{"path":[4,2,1,0,0,30],"from":0,"to":5},{"path":[4,2,1,0,0,31],"from":0,"to":4},{"path":[4,2,1,0,0,32],"from":0,"to":3},{"path":[4,2,1,0,0,33],"from":0,"to":5},{"path":[4,2,1,0,0,34],"from":0,"to":4},{"path":[4,2,1,0,0,35],"from":0,"to":5},{"path":[4,2,1,0,0,36],"from":0,"to":2},{"path":[4,2,1,0,0,37],"from":0,"to":1},{"path":[4,2,1,0,0,38],"from":0,"to":3},{"path":[4,2,1,0,0,39],"from":0,"to":2},{"path":[4,2,1,0,0,40],"from":0,"to":3},{"path":[4,2,1,0,0,41],"from":0,"to":9},{"path":[4,2,1,0,0,42],"from":0,"to":3},{"path":[4,2,1,0,0,43],"from":0,"to":4},{"path":[4,2,1,0,0,44],"from":0,"to":1},{"path":[4,2,1,0,0,45],"from":0,"to":4},{"path":[4,2,1,0,0,46],"from":0,"to":5}],"paint":"#F5A888","font":"","bg":null},{"kind":"text","id":"emxgtov4p1u","pieces":[{"path":[4,2,1,1],"from":0,"to":1},{"path":[4,2,1,1],"from":1,"to":2},{"path":[4,2,1,1],"from":2,"to":3},{"path":[4,2,1,1],"from":3,"to":4},{"path":[4,2,1,1],"from":4,"to":5},{"path":[4,2,1,1],"from":6,"to":7},{"path":[4,2,1,1],"from":7,"to":8},{"path":[4,2,1,1],"from":8,"to":9},{"path":[4,2,1,1],"from":9,"to":10},{"path":[4,2,1,1],"from":10,"to":11},{"path":[4,2,1,1],"from":11,"to":12},{"path":[4,2,1,1],"from":13,"to":14},{"path":[4,2,1,1],"from":14,"to":15},{"path":[4,2,1,1],"from":15,"to":16},{"path":[4,2,1,1],"from":16,"to":17},{"path":[4,2,1,1],"from":18,"to":19},{"path":[4,2,1,1],"from":19,"to":20},{"path":[4,2,1,1],"from":21,"to":22},{"path":[4,2,1,1],"from":23,"to":24},{"path":[4,2,1,1],"from":24,"to":25},{"path":[4,2,1,1],"from":25,"to":26},{"path":[4,2,1,1],"from":26,"to":27},{"path":[4,2,1,1],"from":27,"to":28},{"path":[4,2,1,1],"from":28,"to":29},{"path":[4,2,1,1],"from":29,"to":30},{"path":[4,2,1,1],"from":30,"to":31}],"paint":"#2ED67A","font":"","bg":null},{"kind":"text","id":"emxgtp03t1v","pieces":[{"path":[4,2,1,3,1,1,8,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,8,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,9,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,9,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,10,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,10,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,11,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,11,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,12,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,12,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,13,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,13,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,14,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,14,1],"from":0,"to":6},{"path":[4,3,0,0,0,1],"from":0,"to":1},{"path":[4,3,0,0,0,1],"from":1,"to":2},{"path":[4,3,0,0,0,1],"from":2,"to":3},{"path":[4,3,0,0,0,1],"from":4,"to":5},{"path":[4,3,0,0,0,1],"from":6,"to":7},{"path":[4,3,0,0,0,1],"from":7,"to":8},{"path":[4,3,0,0,0,1],"from":8,"to":9},{"path":[4,3,0,0,0,1],"from":9,"to":10},{"path":[4,3,0,0,0,1],"from":10,"to":11},{"path":[4,3,0,0,0,1],"from":11,"to":12},{"path":[4,3,0,0,0,1],"from":12,"to":13},{"path":[4,3,0,0,0,1],"from":14,"to":15},{"path":[4,3,0,0,0,1],"from":15,"to":16},{"path":[4,3,0,0,0,1],"from":16,"to":17},{"path":[4,3,0,0,0,1],"from":17,"to":18},{"path":[4,3,0,0,0,1],"from":18,"to":19},{"path":[4,3,0,0,0,1],"from":19,"to":20},{"path":[4,3,0,0,0,1],"from":20,"to":21},{"path":[4,3,0,0,0,1],"from":21,"to":22},{"path":[4,3,0,0,0,1],"from":22,"to":23},{"path":[4,3,0,0,2,0,0],"from":0,"to":3},{"path":[4,3,0,0,2,0,1],"from":0,"to":3},{"path":[4,3,0,0,2,0,2],"from":0,"to":3},{"path":[4,3,0,0,2,0,3],"from":0,"to":3},{"path":[4,3,0,0,2,0,4],"from":0,"to":3}],"paint":"#5AA6EE","font":"","bg":null},{"kind":"text","id":"emxgtpass1w","pieces":[{"path":[4,2,1,3,1,1,19,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,19,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,20,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,20,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,21,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,21,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,22,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,22,1],"from":0,"to":7},{"path":[4,2,1,3,1,1,23,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,23,1],"from":0,"to":7},{"path":[4,3,0,0,1,0],"from":0,"to":1},{"path":[4,3,0,0,1,0],"from":2,"to":3},{"path":[4,3,0,0,1,0],"from":3,"to":4},{"path":[4,3,0,0,1,0],"from":4,"to":5},{"path":[4,3,0,0,1,0],"from":5,"to":6},{"path":[4,3,0,0,1,0],"from":7,"to":8},{"path":[4,3,0,0,1,0],"from":8,"to":9},{"path":[4,3,0,0,1,0],"from":10,"to":11},{"path":[4,3,0,0,1,0],"from":11,"to":12},{"path":[4,3,0,0,1,0],"from":12,"to":13},{"path":[4,3,0,0,1,0],"from":13,"to":14},{"path":[4,3,0,0,1,0],"from":14,"to":15},{"path":[4,3,0,0,1,0],"from":15,"to":16},{"path":[4,3,0,0,1,0],"from":16,"to":17},{"path":[4,3,0,0,1,0],"from":18,"to":19},{"path":[4,3,0,0,1,0],"from":19,"to":20},{"path":[4,3,0,0,1,0],"from":20,"to":21},{"path":[4,3,0,0,1,0],"from":22,"to":23},{"path":[4,3,0,0,1,0],"from":24,"to":25},{"path":[4,3,0,0,1,0],"from":25,"to":26},{"path":[4,3,0,0,1,0],"from":27,"to":28},{"path":[4,3,0,0,1,0],"from":29,"to":30},{"path":[4,3,0,0,1,0],"from":30,"to":31},{"path":[4,3,0,0,1,0],"from":31,"to":32},{"path":[4,3,0,0,1,0],"from":32,"to":33},{"path":[4,3,0,0,1,0],"from":34,"to":35},{"path":[4,3,0,0,1,0],"from":35,"to":36},{"path":[4,3,0,0,1,0],"from":36,"to":37},{"path":[4,3,0,0,1,0],"from":37,"to":38},{"path":[4,3,0,0,1,0],"from":38,"to":39},{"path":[4,3,0,0,1,0],"from":39,"to":40},{"path":[4,3,0,0,1,0],"from":40,"to":41},{"path":[4,3,0,0,1,0],"from":42,"to":43},{"path":[4,3,0,0,1,0],"from":43,"to":44},{"path":[4,3,0,0,1,0],"from":44,"to":45},{"path":[4,3,0,0,1,0],"from":46,"to":47},{"path":[4,3,0,0,1,0],"from":47,"to":48},{"path":[4,3,0,0,1,0],"from":48,"to":49},{"path":[4,3,0,0,1,0],"from":49,"to":50},{"path":[4,3,0,0,1,0],"from":50,"to":51},{"path":[4,3,0,0,1,0],"from":51,"to":52},{"path":[4,3,0,0,1,0],"from":53,"to":54},{"path":[4,3,0,0,1,0],"from":54,"to":55},{"path":[4,3,0,0,1,0],"from":55,"to":56},{"path":[4,3,0,0,1,0],"from":56,"to":57},{"path":[4,3,0,0,1,0],"from":58,"to":59},{"path":[4,3,0,0,1,0],"from":59,"to":60},{"path":[4,3,0,0,1,0],"from":61,"to":62},{"path":[4,3,0,0,1,0],"from":62,"to":63},{"path":[4,3,0,0,1,0],"from":63,"to":64},{"path":[4,3,0,0,1,0],"from":64,"to":65},{"path":[4,3,0,0,1,0],"from":65,"to":66},{"path":[4,3,0,0,1,0],"from":66,"to":67},{"path":[4,3,0,0,1,0],"from":67,"to":68},{"path":[4,3,0,0,1,0],"from":68,"to":69},{"path":[4,3,0,0,1,0],"from":69,"to":70},{"path":[4,3,0,0,1,0],"from":70,"to":71},{"path":[4,3,0,0,1,0],"from":72,"to":73},{"path":[4,3,0,0,1,0],"from":73,"to":74},{"path":[4,3,0,0,1,0],"from":74,"to":75},{"path":[4,3,0,0,1,0],"from":75,"to":76},{"path":[4,3,0,0,1,0],"from":76,"to":77},{"path":[4,3,0,0,1,0],"from":78,"to":79},{"path":[4,3,0,0,1,0],"from":79,"to":80},{"path":[4,3,0,0,1,0],"from":80,"to":81},{"path":[4,3,0,0,1,0],"from":81,"to":82},{"path":[4,3,0,0,1,0],"from":82,"to":83},{"path":[4,3,0,0,1,0],"from":84,"to":85},{"path":[4,3,0,0,1,0],"from":85,"to":86},{"path":[4,3,0,0,1,0],"from":86,"to":87},{"path":[4,3,0,0,1,0],"from":87,"to":88},{"path":[4,3,0,0,1,0],"from":89,"to":90},{"path":[4,3,0,0,1,0],"from":90,"to":91},{"path":[4,3,0,0,1,0],"from":91,"to":92},{"path":[4,3,0,0,1,0],"from":92,"to":93},{"path":[4,3,0,0,1,0],"from":94,"to":95},{"path":[4,3,0,0,1,0],"from":95,"to":96},{"path":[4,3,0,0,1,0],"from":96,"to":97},{"path":[4,3,0,0,1,0],"from":98,"to":99},{"path":[4,3,0,0,1,0],"from":99,"to":100},{"path":[4,3,0,0,1,0],"from":100,"to":101},{"path":[4,3,0,0,1,0],"from":101,"to":102},{"path":[4,3,0,0,1,0],"from":103,"to":104},{"path":[4,3,0,0,1,0],"from":104,"to":105},{"path":[4,3,0,0,1,0],"from":106,"to":107},{"path":[4,3,0,0,1,0],"from":107,"to":108},{"path":[4,3,0,0,1,0],"from":109,"to":110},{"path":[4,3,0,0,1,0],"from":110,"to":111},{"path":[4,3,0,0,1,0],"from":111,"to":112},{"path":[4,3,0,0,1,0],"from":112,"to":113},{"path":[4,3,0,0,1,0],"from":113,"to":114},{"path":[4,3,0,0,1,0],"from":115,"to":116},{"path":[4,3,0,0,1,0],"from":116,"to":117},{"path":[4,3,0,0,1,0],"from":117,"to":118},{"path":[4,3,0,0,1,0],"from":118,"to":119},{"path":[4,3,0,0,1,0],"from":119,"to":120},{"path":[4,3,0,0,1,0],"from":120,"to":121},{"path":[4,3,0,0,1,0],"from":122,"to":123},{"path":[4,3,0,0,1,0],"from":123,"to":124},{"path":[4,3,0,0,1,0],"from":125,"to":126},{"path":[4,3,0,0,1,0],"from":126,"to":127},{"path":[4,3,0,0,1,0],"from":127,"to":128},{"path":[4,3,0,0,1,0],"from":128,"to":129},{"path":[4,3,0,0,1,0],"from":129,"to":130},{"path":[4,3,0,0,1,0],"from":130,"to":131},{"path":[4,3,0,0,1,0],"from":131,"to":132},{"path":[4,3,0,0,1,0],"from":133,"to":134},{"path":[4,3,0,0,1,0],"from":134,"to":135},{"path":[4,3,0,0,1,0],"from":135,"to":136},{"path":[4,3,0,0,1,0],"from":137,"to":138},{"path":[4,3,0,0,1,0],"from":138,"to":139},{"path":[4,3,0,0,1,0],"from":139,"to":140},{"path":[4,3,0,0,1,0],"from":140,"to":141},{"path":[4,3,0,0,1,0],"from":142,"to":143},{"path":[4,3,0,0,1,0],"from":143,"to":144},{"path":[4,3,0,0,1,0],"from":145,"to":146},{"path":[4,3,0,0,1,0],"from":146,"to":147},{"path":[4,3,0,0,1,0],"from":147,"to":148},{"path":[4,3,0,0,1,0],"from":148,"to":149},{"path":[4,3,0,0,1,0],"from":150,"to":151},{"path":[4,3,0,0,1,0],"from":151,"to":152},{"path":[4,3,0,0,1,0],"from":153,"to":154},{"path":[4,3,0,0,1,0],"from":154,"to":155},{"path":[4,3,0,0,1,0],"from":155,"to":156},{"path":[4,3,0,0,1,0],"from":156,"to":157},{"path":[4,3,0,0,1,0],"from":157,"to":158},{"path":[4,3,0,0,1,0],"from":158,"to":159},{"path":[4,3,0,0,1,0],"from":159,"to":160},{"path":[4,3,0,0,1,0],"from":160,"to":161},{"path":[4,3,0,0,1,0],"from":162,"to":163},{"path":[4,3,0,0,1,0],"from":163,"to":164},{"path":[4,3,0,0,1,0],"from":165,"to":166},{"path":[4,3,0,0,1,0],"from":166,"to":167},{"path":[4,3,0,0,1,0],"from":167,"to":168},{"path":[4,3,0,0,1,0],"from":168,"to":169},{"path":[4,3,0,0,1,0],"from":170,"to":171},{"path":[4,3,0,0,1,0],"from":171,"to":172},{"path":[4,3,0,0,1,0],"from":172,"to":173},{"path":[4,3,0,0,1,0],"from":173,"to":174},{"path":[4,3,0,0,1,0],"from":174,"to":175},{"path":[4,3,0,0,3,0],"from":0,"to":42},{"path":[4,3,0,0,3,0],"from":50,"to":94},{"path":[4,3,0,0,3,0],"from":107,"to":151},{"path":[4,3,0,0,3,0],"from":163,"to":204},{"path":[4,3,0,0,3,1],"from":0,"to":33}],"paint":"","font":"","bg":{"c1":"#FFC15A","c2":"#7A4A1A","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"stripes","strength":0,"scale":55,"dot":30}},{"kind":"text","id":"emxgtqahr1z","pieces":[{"path":[4,2,1,3,1,1,18,0],"from":0,"to":4},{"path":[4,2,1,3,1,1,18,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,19,0],"from":0,"to":1},{"path":[4,2,1,3,1,1,19,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,19,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,20,0],"from":0,"to":1},{"path":[4,2,1,3,1,1,20,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,20,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,21,0],"from":0,"to":1},{"path":[4,2,1,3,1,1,21,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,21,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,22,0],"from":0,"to":1},{"path":[4,2,1,3,1,1,22,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,22,1],"from":0,"to":7},{"path":[4,2,1,3,1,1,23,0],"from":0,"to":1},{"path":[4,2,1,3,1,1,23,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,23,1],"from":0,"to":7},{"path":[4,3,0,0,1,0],"from":0,"to":1},{"path":[4,3,0,0,1,0],"from":2,"to":3},{"path":[4,3,0,0,1,0],"from":3,"to":4},{"path":[4,3,0,0,1,0],"from":4,"to":5},{"path":[4,3,0,0,1,0],"from":5,"to":6},{"path":[4,3,0,0,1,0],"from":7,"to":8},{"path":[4,3,0,0,1,0],"from":8,"to":9},{"path":[4,3,0,0,1,0],"from":10,"to":11},{"path":[4,3,0,0,1,0],"from":11,"to":12},{"path":[4,3,0,0,1,0],"from":12,"to":13},{"path":[4,3,0,0,1,0],"from":13,"to":14},{"path":[4,3,0,0,1,0],"from":14,"to":15},{"path":[4,3,0,0,1,0],"from":15,"to":16},{"path":[4,3,0,0,1,0],"from":16,"to":17},{"path":[4,3,0,0,1,0],"from":18,"to":19},{"path":[4,3,0,0,1,0],"from":19,"to":20},{"path":[4,3,0,0,1,0],"from":20,"to":21},{"path":[4,3,0,0,1,0],"from":22,"to":23},{"path":[4,3,0,0,1,0],"from":24,"to":25},{"path":[4,3,0,0,1,0],"from":25,"to":26},{"path":[4,3,0,0,1,0],"from":27,"to":28},{"path":[4,3,0,0,1,0],"from":29,"to":30},{"path":[4,3,0,0,1,0],"from":30,"to":31},{"path":[4,3,0,0,1,0],"from":31,"to":32},{"path":[4,3,0,0,1,0],"from":32,"to":33},{"path":[4,3,0,0,1,0],"from":34,"to":35},{"path":[4,3,0,0,1,0],"from":35,"to":36},{"path":[4,3,0,0,1,0],"from":36,"to":37},{"path":[4,3,0,0,1,0],"from":37,"to":38},{"path":[4,3,0,0,1,0],"from":38,"to":39},{"path":[4,3,0,0,1,0],"from":39,"to":40},{"path":[4,3,0,0,1,0],"from":40,"to":41},{"path":[4,3,0,0,1,0],"from":42,"to":43},{"path":[4,3,0,0,1,0],"from":43,"to":44},{"path":[4,3,0,0,1,0],"from":44,"to":45},{"path":[4,3,0,0,1,0],"from":46,"to":47},{"path":[4,3,0,0,1,0],"from":47,"to":48},{"path":[4,3,0,0,1,0],"from":48,"to":49},{"path":[4,3,0,0,1,0],"from":49,"to":50},{"path":[4,3,0,0,1,0],"from":50,"to":51},{"path":[4,3,0,0,1,0],"from":51,"to":52},{"path":[4,3,0,0,1,0],"from":53,"to":54},{"path":[4,3,0,0,1,0],"from":54,"to":55},{"path":[4,3,0,0,1,0],"from":55,"to":56},{"path":[4,3,0,0,1,0],"from":56,"to":57},{"path":[4,3,0,0,1,0],"from":58,"to":59},{"path":[4,3,0,0,1,0],"from":59,"to":60},{"path":[4,3,0,0,1,0],"from":61,"to":62},{"path":[4,3,0,0,1,0],"from":62,"to":63},{"path":[4,3,0,0,1,0],"from":63,"to":64},{"path":[4,3,0,0,1,0],"from":64,"to":65},{"path":[4,3,0,0,1,0],"from":65,"to":66},{"path":[4,3,0,0,1,0],"from":66,"to":67},{"path":[4,3,0,0,1,0],"from":67,"to":68},{"path":[4,3,0,0,1,0],"from":68,"to":69},{"path":[4,3,0,0,1,0],"from":69,"to":70},{"path":[4,3,0,0,1,0],"from":70,"to":71},{"path":[4,3,0,0,1,0],"from":72,"to":73},{"path":[4,3,0,0,1,0],"from":73,"to":74},{"path":[4,3,0,0,1,0],"from":74,"to":75},{"path":[4,3,0,0,1,0],"from":75,"to":76},{"path":[4,3,0,0,1,0],"from":76,"to":77},{"path":[4,3,0,0,1,0],"from":78,"to":79},{"path":[4,3,0,0,1,0],"from":79,"to":80},{"path":[4,3,0,0,1,0],"from":80,"to":81},{"path":[4,3,0,0,1,0],"from":81,"to":82},{"path":[4,3,0,0,1,0],"from":82,"to":83},{"path":[4,3,0,0,1,0],"from":84,"to":85},{"path":[4,3,0,0,1,0],"from":85,"to":86},{"path":[4,3,0,0,1,0],"from":86,"to":87},{"path":[4,3,0,0,1,0],"from":87,"to":88},{"path":[4,3,0,0,1,0],"from":89,"to":90},{"path":[4,3,0,0,1,0],"from":90,"to":91},{"path":[4,3,0,0,1,0],"from":91,"to":92},{"path":[4,3,0,0,1,0],"from":92,"to":93},{"path":[4,3,0,0,1,0],"from":94,"to":95},{"path":[4,3,0,0,1,0],"from":95,"to":96},{"path":[4,3,0,0,1,0],"from":96,"to":97},{"path":[4,3,0,0,1,0],"from":98,"to":99},{"path":[4,3,0,0,1,0],"from":99,"to":100},{"path":[4,3,0,0,1,0],"from":100,"to":101},{"path":[4,3,0,0,1,0],"from":101,"to":102},{"path":[4,3,0,0,1,0],"from":103,"to":104},{"path":[4,3,0,0,1,0],"from":104,"to":105},{"path":[4,3,0,0,1,0],"from":106,"to":107},{"path":[4,3,0,0,1,0],"from":107,"to":108},{"path":[4,3,0,0,1,0],"from":109,"to":110},{"path":[4,3,0,0,1,0],"from":110,"to":111},{"path":[4,3,0,0,1,0],"from":111,"to":112},{"path":[4,3,0,0,1,0],"from":112,"to":113},{"path":[4,3,0,0,1,0],"from":113,"to":114},{"path":[4,3,0,0,1,0],"from":115,"to":116},{"path":[4,3,0,0,1,0],"from":116,"to":117},{"path":[4,3,0,0,1,0],"from":117,"to":118},{"path":[4,3,0,0,1,0],"from":118,"to":119},{"path":[4,3,0,0,1,0],"from":119,"to":120},{"path":[4,3,0,0,1,0],"from":120,"to":121},{"path":[4,3,0,0,1,0],"from":122,"to":123},{"path":[4,3,0,0,1,0],"from":123,"to":124},{"path":[4,3,0,0,1,0],"from":125,"to":126},{"path":[4,3,0,0,1,0],"from":126,"to":127},{"path":[4,3,0,0,1,0],"from":127,"to":128},{"path":[4,3,0,0,1,0],"from":128,"to":129},{"path":[4,3,0,0,1,0],"from":129,"to":130},{"path":[4,3,0,0,1,0],"from":130,"to":131},{"path":[4,3,0,0,1,0],"from":131,"to":132},{"path":[4,3,0,0,1,0],"from":133,"to":134},{"path":[4,3,0,0,1,0],"from":134,"to":135},{"path":[4,3,0,0,1,0],"from":135,"to":136},{"path":[4,3,0,0,1,0],"from":137,"to":138},{"path":[4,3,0,0,1,0],"from":138,"to":139},{"path":[4,3,0,0,1,0],"from":139,"to":140},{"path":[4,3,0,0,1,0],"from":140,"to":141},{"path":[4,3,0,0,1,0],"from":142,"to":143},{"path":[4,3,0,0,1,0],"from":143,"to":144},{"path":[4,3,0,0,1,0],"from":145,"to":146},{"path":[4,3,0,0,1,0],"from":146,"to":147},{"path":[4,3,0,0,1,0],"from":147,"to":148},{"path":[4,3,0,0,1,0],"from":148,"to":149},{"path":[4,3,0,0,1,0],"from":150,"to":151},{"path":[4,3,0,0,1,0],"from":151,"to":152},{"path":[4,3,0,0,1,0],"from":153,"to":154},{"path":[4,3,0,0,1,0],"from":154,"to":155},{"path":[4,3,0,0,1,0],"from":155,"to":156},{"path":[4,3,0,0,1,0],"from":156,"to":157},{"path":[4,3,0,0,1,0],"from":157,"to":158},{"path":[4,3,0,0,1,0],"from":158,"to":159},{"path":[4,3,0,0,1,0],"from":159,"to":160},{"path":[4,3,0,0,1,0],"from":160,"to":161},{"path":[4,3,0,0,1,0],"from":162,"to":163},{"path":[4,3,0,0,1,0],"from":163,"to":164},{"path":[4,3,0,0,1,0],"from":165,"to":166},{"path":[4,3,0,0,1,0],"from":166,"to":167},{"path":[4,3,0,0,1,0],"from":167,"to":168},{"path":[4,3,0,0,1,0],"from":168,"to":169},{"path":[4,3,0,0,1,0],"from":170,"to":171},{"path":[4,3,0,0,1,0],"from":171,"to":172},{"path":[4,3,0,0,1,0],"from":172,"to":173},{"path":[4,3,0,0,1,0],"from":173,"to":174},{"path":[4,3,0,0,1,0],"from":174,"to":175},{"path":[4,3,0,0,3,0],"from":0,"to":42},{"path":[4,3,0,0,3,0],"from":49,"to":50},{"path":[4,3,0,0,3,0],"from":50,"to":94},{"path":[4,3,0,0,3,0],"from":106,"to":107},{"path":[4,3,0,0,3,0],"from":107,"to":151},{"path":[4,3,0,0,3,0],"from":162,"to":163},{"path":[4,3,0,0,3,0],"from":163,"to":204},{"path":[4,3,0,0,3,1],"from":0,"to":33}],"paint":"","font":"","bg":{"c1":"#F07038","c2":"#7A4A1A","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"stripes","strength":0,"scale":55,"dot":30}},{"kind":"part","id":"emxgtqi3n21","key":"4.3.0.0.2.0.5","label":"“Danny S.” (Why I started NarcanNet)","paths":[[4,3,0,0,2,0,5]],"paint":"","font":"","bg":{"c1":"#F07038","c2":"#0F1A55","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"stripes","strength":0,"scale":55,"dot":30}},{"kind":"text","id":"emxgtqpg922","pieces":[{"path":[4,2,1,3,1,1,19,0],"from":0,"to":1},{"path":[4,2,1,3,1,1,19,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,19,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,20,0],"from":0,"to":1},{"path":[4,2,1,3,1,1,20,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,20,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,21,0],"from":0,"to":1},{"path":[4,2,1,3,1,1,21,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,21,1],"from":0,"to":6},{"path":[4,2,1,3,1,1,22,0],"from":0,"to":1},{"path":[4,2,1,3,1,1,22,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,22,1],"from":0,"to":7},{"path":[4,2,1,3,1,1,23,0],"from":0,"to":1},{"path":[4,2,1,3,1,1,23,0],"from":1,"to":4},{"path":[4,2,1,3,1,1,23,1],"from":0,"to":7},{"path":[4,3,0,0,1,0],"from":0,"to":1},{"path":[4,3,0,0,1,0],"from":2,"to":3},{"path":[4,3,0,0,1,0],"from":3,"to":4},{"path":[4,3,0,0,1,0],"from":4,"to":5},{"path":[4,3,0,0,1,0],"from":5,"to":6},{"path":[4,3,0,0,1,0],"from":7,"to":8},{"path":[4,3,0,0,1,0],"from":8,"to":9},{"path":[4,3,0,0,1,0],"from":10,"to":11},{"path":[4,3,0,0,1,0],"from":11,"to":12},{"path":[4,3,0,0,1,0],"from":12,"to":13},{"path":[4,3,0,0,1,0],"from":13,"to":14},{"path":[4,3,0,0,1,0],"from":14,"to":15},{"path":[4,3,0,0,1,0],"from":15,"to":16},{"path":[4,3,0,0,1,0],"from":16,"to":17},{"path":[4,3,0,0,1,0],"from":18,"to":19},{"path":[4,3,0,0,1,0],"from":19,"to":20},{"path":[4,3,0,0,1,0],"from":20,"to":21},{"path":[4,3,0,0,1,0],"from":22,"to":23},{"path":[4,3,0,0,1,0],"from":24,"to":25},{"path":[4,3,0,0,1,0],"from":25,"to":26},{"path":[4,3,0,0,1,0],"from":27,"to":28},{"path":[4,3,0,0,1,0],"from":29,"to":30},{"path":[4,3,0,0,1,0],"from":30,"to":31},{"path":[4,3,0,0,1,0],"from":31,"to":32},{"path":[4,3,0,0,1,0],"from":32,"to":33},{"path":[4,3,0,0,1,0],"from":34,"to":35},{"path":[4,3,0,0,1,0],"from":35,"to":36},{"path":[4,3,0,0,1,0],"from":36,"to":37},{"path":[4,3,0,0,1,0],"from":37,"to":38},{"path":[4,3,0,0,1,0],"from":38,"to":39},{"path":[4,3,0,0,1,0],"from":39,"to":40},{"path":[4,3,0,0,1,0],"from":40,"to":41},{"path":[4,3,0,0,1,0],"from":42,"to":43},{"path":[4,3,0,0,1,0],"from":43,"to":44},{"path":[4,3,0,0,1,0],"from":44,"to":45},{"path":[4,3,0,0,1,0],"from":46,"to":47},{"path":[4,3,0,0,1,0],"from":47,"to":48},{"path":[4,3,0,0,1,0],"from":48,"to":49},{"path":[4,3,0,0,1,0],"from":49,"to":50},{"path":[4,3,0,0,1,0],"from":50,"to":51},{"path":[4,3,0,0,1,0],"from":51,"to":52},{"path":[4,3,0,0,1,0],"from":53,"to":54},{"path":[4,3,0,0,1,0],"from":54,"to":55},{"path":[4,3,0,0,1,0],"from":55,"to":56},{"path":[4,3,0,0,1,0],"from":56,"to":57},{"path":[4,3,0,0,1,0],"from":58,"to":59},{"path":[4,3,0,0,1,0],"from":59,"to":60},{"path":[4,3,0,0,1,0],"from":61,"to":62},{"path":[4,3,0,0,1,0],"from":62,"to":63},{"path":[4,3,0,0,1,0],"from":63,"to":64},{"path":[4,3,0,0,1,0],"from":64,"to":65},{"path":[4,3,0,0,1,0],"from":65,"to":66},{"path":[4,3,0,0,1,0],"from":66,"to":67},{"path":[4,3,0,0,1,0],"from":67,"to":68},{"path":[4,3,0,0,1,0],"from":68,"to":69},{"path":[4,3,0,0,1,0],"from":69,"to":70},{"path":[4,3,0,0,1,0],"from":70,"to":71},{"path":[4,3,0,0,1,0],"from":72,"to":73},{"path":[4,3,0,0,1,0],"from":73,"to":74},{"path":[4,3,0,0,1,0],"from":74,"to":75},{"path":[4,3,0,0,1,0],"from":75,"to":76},{"path":[4,3,0,0,1,0],"from":76,"to":77},{"path":[4,3,0,0,1,0],"from":78,"to":79},{"path":[4,3,0,0,1,0],"from":79,"to":80},{"path":[4,3,0,0,1,0],"from":80,"to":81},{"path":[4,3,0,0,1,0],"from":81,"to":82},{"path":[4,3,0,0,1,0],"from":82,"to":83},{"path":[4,3,0,0,1,0],"from":84,"to":85},{"path":[4,3,0,0,1,0],"from":85,"to":86},{"path":[4,3,0,0,1,0],"from":86,"to":87},{"path":[4,3,0,0,1,0],"from":87,"to":88},{"path":[4,3,0,0,1,0],"from":89,"to":90},{"path":[4,3,0,0,1,0],"from":90,"to":91},{"path":[4,3,0,0,1,0],"from":91,"to":92},{"path":[4,3,0,0,1,0],"from":92,"to":93},{"path":[4,3,0,0,1,0],"from":94,"to":95},{"path":[4,3,0,0,1,0],"from":95,"to":96},{"path":[4,3,0,0,1,0],"from":96,"to":97},{"path":[4,3,0,0,1,0],"from":98,"to":99},{"path":[4,3,0,0,1,0],"from":99,"to":100},{"path":[4,3,0,0,1,0],"from":100,"to":101},{"path":[4,3,0,0,1,0],"from":101,"to":102},{"path":[4,3,0,0,1,0],"from":103,"to":104},{"path":[4,3,0,0,1,0],"from":104,"to":105},{"path":[4,3,0,0,1,0],"from":106,"to":107},{"path":[4,3,0,0,1,0],"from":107,"to":108},{"path":[4,3,0,0,1,0],"from":109,"to":110},{"path":[4,3,0,0,1,0],"from":110,"to":111},{"path":[4,3,0,0,1,0],"from":111,"to":112},{"path":[4,3,0,0,1,0],"from":112,"to":113},{"path":[4,3,0,0,1,0],"from":113,"to":114},{"path":[4,3,0,0,1,0],"from":115,"to":116},{"path":[4,3,0,0,1,0],"from":116,"to":117},{"path":[4,3,0,0,1,0],"from":117,"to":118},{"path":[4,3,0,0,1,0],"from":118,"to":119},{"path":[4,3,0,0,1,0],"from":119,"to":120},{"path":[4,3,0,0,1,0],"from":120,"to":121},{"path":[4,3,0,0,1,0],"from":122,"to":123},{"path":[4,3,0,0,1,0],"from":123,"to":124},{"path":[4,3,0,0,1,0],"from":125,"to":126},{"path":[4,3,0,0,1,0],"from":126,"to":127},{"path":[4,3,0,0,1,0],"from":127,"to":128},{"path":[4,3,0,0,1,0],"from":128,"to":129},{"path":[4,3,0,0,1,0],"from":129,"to":130},{"path":[4,3,0,0,1,0],"from":130,"to":131},{"path":[4,3,0,0,1,0],"from":131,"to":132},{"path":[4,3,0,0,1,0],"from":133,"to":134},{"path":[4,3,0,0,1,0],"from":134,"to":135},{"path":[4,3,0,0,1,0],"from":135,"to":136},{"path":[4,3,0,0,1,0],"from":137,"to":138},{"path":[4,3,0,0,1,0],"from":138,"to":139},{"path":[4,3,0,0,1,0],"from":139,"to":140},{"path":[4,3,0,0,1,0],"from":140,"to":141},{"path":[4,3,0,0,1,0],"from":142,"to":143},{"path":[4,3,0,0,1,0],"from":143,"to":144},{"path":[4,3,0,0,1,0],"from":145,"to":146},{"path":[4,3,0,0,1,0],"from":146,"to":147},{"path":[4,3,0,0,1,0],"from":147,"to":148},{"path":[4,3,0,0,1,0],"from":148,"to":149},{"path":[4,3,0,0,1,0],"from":150,"to":151},{"path":[4,3,0,0,1,0],"from":151,"to":152},{"path":[4,3,0,0,1,0],"from":153,"to":154},{"path":[4,3,0,0,1,0],"from":154,"to":155},{"path":[4,3,0,0,1,0],"from":155,"to":156},{"path":[4,3,0,0,1,0],"from":156,"to":157},{"path":[4,3,0,0,1,0],"from":157,"to":158},{"path":[4,3,0,0,1,0],"from":158,"to":159},{"path":[4,3,0,0,1,0],"from":159,"to":160},{"path":[4,3,0,0,1,0],"from":160,"to":161},{"path":[4,3,0,0,1,0],"from":162,"to":163},{"path":[4,3,0,0,1,0],"from":163,"to":164},{"path":[4,3,0,0,1,0],"from":165,"to":166},{"path":[4,3,0,0,1,0],"from":166,"to":167},{"path":[4,3,0,0,1,0],"from":167,"to":168},{"path":[4,3,0,0,1,0],"from":168,"to":169},{"path":[4,3,0,0,1,0],"from":170,"to":171},{"path":[4,3,0,0,1,0],"from":171,"to":172},{"path":[4,3,0,0,1,0],"from":172,"to":173},{"path":[4,3,0,0,1,0],"from":173,"to":174},{"path":[4,3,0,0,1,0],"from":174,"to":175},{"path":[4,3,0,0,3,0],"from":0,"to":42},{"path":[4,3,0,0,3,0],"from":42,"to":43},{"path":[4,3,0,0,3,0],"from":49,"to":50},{"path":[4,3,0,0,3,0],"from":50,"to":94},{"path":[4,3,0,0,3,0],"from":94,"to":95},{"path":[4,3,0,0,3,0],"from":106,"to":107},{"path":[4,3,0,0,3,0],"from":107,"to":151},{"path":[4,3,0,0,3,0],"from":151,"to":152},{"path":[4,3,0,0,3,0],"from":162,"to":163},{"path":[4,3,0,0,3,0],"from":163,"to":204},{"path":[4,3,0,0,3,1],"from":0,"to":33}],"paint":"","font":"","bg":{"c1":"#2F8FE8","c2":"#2F8FE8","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"stripes","strength":0,"scale":55,"dot":30}},{"kind":"text","id":"emxgtr4y925","pieces":[{"path":[4,3,1,0],"from":0,"to":93},{"path":[4,3,1,0],"from":94,"to":187},{"path":[4,3,1,0],"from":188,"to":283},{"path":[4,3,1,0],"from":285,"to":373},{"path":[4,3,1,0],"from":374,"to":409},{"path":[4,3,1,1],"from":0,"to":89},{"path":[4,3,1,1],"from":90,"to":178},{"path":[4,3,1,1],"from":179,"to":279},{"path":[4,3,1,1],"from":281,"to":320},{"path":[4,3,1,2],"from":0,"to":73},{"path":[4,3,1,2,0],"from":0,"to":18}],"paint":"#C8401B","font":"","bg":{"c1":"#A0C8F5","c2":"#2F8FE8","split":"solid","angle":90,"position":50,"size":30,"soft":10,"material":"stripes","strength":0,"scale":55,"dot":30}},{"id":"emxgtubiv1","kind":"part","key":"4.0.0.0.4","label":"“Planned: how the network co…” (ANON, short for anonymous)","paths":[[4,0,0,0,4]],"paint":"#FF0015","font":"","bg":null},{"id":"emxgtutcw2","kind":"part","key":"4.6.0.2.0.0.0","label":"“READY2RESPOND” (Header)","paths":[[4,6,0,2,0,0,0]],"paint":"#FF0015","font":"","bg":null},{"id":"emxgtv82u3","kind":"part","key":"4.6.0.2.1.2.1","label":"“Confirm READY2RESPOND to se…” (The responder console)","paths":[[4,6,0,2,1,2,1]],"paint":"#FF0015","font":"","bg":null}]`);l(document,sb);for(let e of document.querySelectorAll(`.dashes p:not(.attribution)`))e.innerHTML=e.innerHTML.replace(/(^|\s)([^\s<]+)/g,`$1<span class="dw">$2</span>`);Y6(document.querySelector(`#network`)),He(document.querySelector(`#console`),{quiet:Z6()}),We(document,{quiet:Z6()}),bb(document),xb.length&&Oe(async()=>{let{restoreEdits:e}=await import(`./style-editor-BRmctSn8.js`);return{restoreEdits:e}},[],import.meta.url).then(({restoreEdits:e})=>{e(xb),tb()}),rb(document.querySelector(`.music`),document.querySelector(`.song`),fetch,{autoplay:!0});var Sb=document.querySelector(`.read-more`),Cb=document.querySelector(`#count-truth`);Sb&&Cb&&Sb.addEventListener(`click`,e=>{e.preventDefault();let t=Cb.hidden;Cb.hidden=!t,Sb.setAttribute(`aria-expanded`,String(t)),window.dispatchEvent(new Event(`resize`)),t&&(Cb.focus({preventScroll:!0}),Cb.scrollIntoView({behavior:Z6().matches?`auto`:`smooth`,block:`start`}))});var wb=null;function Tb(e){wb?.();let t=X6(Q6());wb=t===`still`?null:Dy(t,e)}Z6().addEventListener(`change`,()=>Tb()),Tb({returning:[`reload`,`back_forward`].includes(performance.getEntriesByType(`navigation`)[0]?.type)});var Eb=document.querySelector(`.help-link`);new IntersectionObserver(([e])=>Eb.classList.toggle(`arrived`,e.isIntersecting),{rootMargin:`0px 0px -50% 0px`}).observe(document.querySelector(`#help`));var Db=document.querySelector(`.r2r-link`),Ob=document.querySelector(`#console .console`);if(Db&&Ob){let e=()=>Db.style.setProperty(`--r2r-right`,`${Eb.offsetWidth+28}px`);e(),document.fonts?.ready.then(e),window.addEventListener(`resize`,e);let t=!1,n=0,r=document.querySelector(`.song`),i=.25,a=()=>{if(document.querySelector(`.r2r-frame`))return;ob(r,i);let e=document.createElement(`div`);e.className=`r2r-frame`,e.innerHTML=`<iframe src="ready2respond.html" title="Ready2Respond" allow="autoplay; fullscreen"></iframe><button type="button" class="r2r-close" aria-label="Close Ready2Respond">&times;</button>`;let t=()=>{e.remove(),document.documentElement.classList.remove(`r2r-open`),ob(r,1),Db.focus({preventScroll:!0})};e.querySelector(`.r2r-close`).addEventListener(`click`,t),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&t()}),document.body.append(e),document.documentElement.classList.add(`r2r-open`),e.querySelector(`iframe`).focus()};new MutationObserver(()=>{let e=Ob.dataset.ready;Db.classList.toggle(`alerted`,e===`alerted`||e===`scanning`),clearTimeout(n),t&&e===`verified`&&(n=setTimeout(a,3500)),(e===`scanning`||e===`verified`)&&ob(r,i),e===`idle`&&(t=!1,ob(r,1))}).observe(Ob,{attributes:!0,attributeFilter:[`data-ready`]});let o=()=>{t=!0,Ob.querySelector(`.panel.ready`).scrollIntoView({behavior:Z6().matches?`auto`:`smooth`,block:`center`}),Ob.dataset.ready===`idle`&&Ob.querySelector(`.ready-alert`).click(),Ob.dataset.ready===`verified`&&a()};Db.addEventListener(`click`,e=>{e.preventDefault(),o()});let s=document.querySelector(`footer`)??document.querySelector(`main`)?.lastElementChild;if(s){let e=new IntersectionObserver(([t])=>{t.isIntersecting&&(e.disconnect(),o())});e.observe(s)}}export{D as $,es as A,ts as B,ni as C,ps as D,ms as E,kt as F,Z as G,ns as H,$n as I,oe as J,$r as K,nr as L,Qn as M,fs as N,Xs as O,vc as P,C as Q,Bi as R,Vo as S,Za as T,cs as U,rc as V,jr as W,_ as X,E as Y,v as Z,Gt as _,za as a,So as b,Br as c,ar as d,y as et,$o as f,Ai as g,zi as h,wa as i,b as it,Mr as j,Ys as k,Jo as l,Da as m,ta as n,O as nt,Uo as o,fi as p,ce as q,qo as r,k as rt,Li as s,Nd as t,g as tt,Qs as u,Ls as v,lo as w,ko as x,mo as y,ds as z};