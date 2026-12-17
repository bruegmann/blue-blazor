var ng=Object.create;var Zi=Object.defineProperty;var ig=Object.getOwnPropertyDescriptor;var sg=Object.getOwnPropertyNames;var ag=Object.getPrototypeOf,lg=Object.prototype.hasOwnProperty;var wt=(t,e)=>()=>(t&&(e=t(t=0)),e);var _e=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports),ql=(t,e)=>{for(var r in e)Zi(t,r,{get:e[r],enumerable:!0})},cg=(t,e,r,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of sg(e))!lg.call(t,n)&&n!==r&&Zi(t,n,{get:()=>e[n],enumerable:!(o=ig(e,n))||o.enumerable});return t};var ug=(t,e,r)=>(r=t!=null?ng(ag(t)):{},cg(e||!t||!t.__esModule?Zi(r,"default",{value:t,enumerable:!0}):r,t));function ot(t,e,r,o){return t.addEventListener(e,r,o),()=>t.removeEventListener(e,r,o)}function Nr(t){let e="nativeEvent"in t?t.nativeEvent:t;return e.isComposing===!0||e.keyCode===229}var Jt=wt(()=>{});function In(){return St&&(/iP(hone|ad|od)/.test(navigator.platform)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}function Fn(t){return!!t&&St&&getComputedStyle(t).direction==="rtl"}var St,he=wt(()=>{St=typeof window<"u"&&typeof document<"u"});function Ve(t,e,r){let o=t.style.getPropertyValue(e),n=t.style.getPropertyPriority(e);t.style.setProperty(e,r);let i=t.style.getPropertyValue(e);return()=>{t.style.getPropertyValue(e)===i&&(o?t.style.setProperty(e,o,n):t.style.removeProperty(e))}}function Gs(t){if(!(typeof CSS>"u"||!CSS.registerProperty)){for(let e of t)if(!Kd.has(e)){Kd.add(e);try{CSS.registerProperty({name:e,syntax:"*",inherits:!1})}catch{}}}}function Xd(t){if(Ys.has(t))return Ys.get(t);let e;for(let o=t;o&&!e;o=o.defaultView?.frameElement?.ownerDocument)e=o.head?.querySelector('meta[property="csp-nonce"]');let r=e?e.nonce||e.getAttribute("nonce")||"":null;return Ys.set(t,r),r}function ne(t,e,r){if(!t.head)return;let o=t.defaultView;Xd(t)===""&&o&&"adoptedStyleSheets"in t?rv(t,o,e,r):ev(t,e,r)}function ev(t,e,r){let o=t.getElementById(e);if(o){if(Xs.get(o)===r)return;o.textContent!==r&&(o.textContent=r),Xs.set(o,r);return}let n=t.createElement("style");n.id=e;let i=Xd(t);i&&(n.nonce=i),n.textContent=r,Xs.set(n,r);let s=t.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');s.length?s[s.length-1].after(n):t.head.prepend(n)}function rv(t,e,r,o){let n=Yd().get(t);n||Yd().set(t,n=new Map);let i=n.get(r);i||n.set(r,i={sheet:new e.CSSStyleSheet,css:""}),i.css!==o&&(i.sheet.replaceSync(o),i.css=o),t.adoptedStyleSheets.includes(i.sheet)||(t.adoptedStyleSheets=[...t.adoptedStyleSheets,i.sheet])}function Wn(t){ne(t,"ui-sdk-hidden",'@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }')}function Hr(t){typeof window>"u"||(performance.getEntriesByType("paint").length?Lo?Lo.push(t):(Lo=[t],(window.requestIdleCallback??setTimeout)(()=>{let e=Lo;Lo=void 0,e.forEach(r=>r())})):t())}function Gd(t){let e,r=requestAnimationFrame(()=>{e=setTimeout(t)});return()=>{cancelAnimationFrame(r),clearTimeout(e)}}var Kd,Yd,Ys,Xs,Lo,Ae=wt(()=>{Kd=new Set;Yd=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,Ys=new WeakMap;Xs=new WeakMap});function $o(t,e=!1){return t==="start"?e?"right":"left":t==="end"?e?"left":"right":t}var ni,ii=wt(()=>{ni={top:"bottom",bottom:"top",left:"right",right:"left"}});function ci(t){return t.towardMore?!t.atLargest&&t.expandOnScroll?"sheet":"scroll":t.scrollAtStart?"sheet":"scroll"}var xa=wt(()=>{});function fb(t,e){return t*e/(1-e)}function Ca(t){let{extent:e,velocity:r,candidates:o}=t;if(Math.abs(r)<t.minFlingVelocity)return Me(o,e);let n=e+fb(r,t.rate),i=hb(o,e,Math.sign(r)),s=Me(o,n);return(r>0?o[s]<=e+.5:o[s]>=e-.5)&&i!==-1&&(s=i),!t.skipSnapPoints&&i!==-1&&(s=r>0?Math.min(s,i):Math.max(s,i)),s}function Me(t,e){let r=0;for(let o=1;o<t.length;o++)Math.abs(t[o]-e)<Math.abs(t[r]-e)&&(r=o);return r}function hb(t,e,r){if(r>0)return t.findIndex(o=>o>e+.5);for(let o=t.length-1;o>=0;o--)if(t[o]<e-.5)return o;return-1}var ui=wt(()=>{});function ka(t,e,r=Sa){return t<=0?0:(1-1/(t*r/e+1))*e}function di(t,e,r=Sa){return t<=0?0:(1/(1-Math.min(t/e,.999999))-1)*e/r}function mh(t,e,r=Sa){if(t<=0)return 1;let o=t*r/e+1;return r/(o*o)}var Sa,gh=wt(()=>{Sa=.55});function Yr(t,e,r,o){let n=2*Math.PI/(t*1e3),i=e;return Math.abs(i-1)<1e-6?mb(n,r,o):i<1?pb(n,i,r,o):gb(n,i,r,o)}function pb(t,e,r,o){let n=e*t,i=t*Math.sqrt(1-e*e),s=(o+n*r)/i;return{position:a=>Math.exp(-n*a)*(r*Math.cos(i*a)+s*Math.sin(i*a)),velocity:a=>{let l=Math.cos(i*a),c=Math.sin(i*a);return Math.exp(-n*a)*((s*i-n*r)*l-(r*i+n*s)*c)}}}function mb(t,e,r){let o=r+t*e;return{position:n=>Math.exp(-t*n)*(e+o*n),velocity:n=>Math.exp(-t*n)*(o-t*(e+o*n))}}function gb(t,e,r,o){let n=Math.sqrt(e*e-1),i=-t*(e+n),s=-t*(e-n),a=(o-i*r)/(s-i),l=r-a;return{position:c=>a*Math.exp(s*c)+l*Math.exp(i*c),velocity:c=>a*s*Math.exp(s*c)+l*i*Math.exp(i*c)}}function fi(t,{positionTolerance:e=.5,velocityTolerance:r=.02,step:o=1,limit:n=1e4}={}){for(let i=0;i<=n;i+=o)if(Math.abs(t.position(i))<=e&&Math.abs(t.velocity(i))<=r)return i;return n}function hi(t,e,r,o,n=1e3/120){let i=r-e;if(Math.abs(i)<1e-6)return"linear";let s=[];for(let a=0;a<o;a+=n)s.push(vb(1+t.position(a)/i));return s.push("1"),`linear(${s.join(", ")})`}function vb(t){return String(Math.round(t*1e4)/1e4)}var pi=wt(()=>{});function It(t,e){return{phase:"idle",extent:t,restingIndex:e}}function mi(t,e,r){switch(e.type){case"down":return wb(t,e,r);case"move":return yb(t,e,r);case"up":return Sb(t,e,r);case"settled":return kb(t);case"rest":return Eb(t,e,r);case"snap-to":return Ab(t,e,r);case"nudge":return Lb(t,e,r);case"close":return fr(t,r,{targetIndex:-1,motion:Ea(t,e.time),time:e.time,reason:"imperative",outcome:{type:"dismiss",reason:"imperative"}})}}function Ea(t,e){if(t.phase!=="settling")return{extent:t.extent,velocity:0};let r=Yr(t.response,t.dampingRatio,t.from-t.to,t.velocity),o=Math.max(0,e-t.startTime);return{extent:t.to+r.position(o),velocity:r.velocity(o)}}function wb(t,e,r){let o=e.pointer==="mouse"?r.physics.mouseSlop:r.physics.touchSlop;if(t.phase==="idle"&&t.restingIndex>=0)return{state:{...t,phase:"pending",originX:e.x,originY:e.y,slop:o},effects:te};if(t.phase!=="settling")return{state:t,effects:te};let{extent:n}=Ea(t,e.time);return{state:{phase:"dragging",extent:n,restingIndex:t.restingIndex,anchorY:e.y,anchorExtent:Mb(n,r),lastY:e.y,isScrollingContent:!1},effects:[{type:"move",extent:n}]}}function yb(t,e,r){return t.phase==="pending"?xb(t,e,r):t.phase==="scrolling"&&r.contentScroll?r.contentScroll.move(t,e):t.phase==="dragging"?Cb(t,e,r):{state:t,effects:te}}function xb(t,e,r){let o=e.x-t.originX,n=e.y-t.originY;if(Math.max(Math.abs(o),Math.abs(n))<t.slop)return{state:t,effects:te};if(Math.abs(o)>Math.abs(n))return{state:It(t.extent,t.restingIndex),effects:te};let i=r.contentScroll?.claim(t,e,n<0,r);if(i)return{state:i,effects:te};let s={...Aa(t,t.originY+Math.sign(n)*t.slop),lastY:e.y},a=vh(s.anchorExtent+(s.anchorY-e.y),r);return{state:{...s,extent:a},effects:[{type:"move",extent:a}]}}function Aa(t,e){return{phase:"dragging",extent:t.extent,restingIndex:t.restingIndex,anchorY:e,anchorExtent:t.extent,lastY:e,isScrollingContent:!1}}function Cb(t,e,r){let o=t.lastY-e.y,n=t.isScrollingContent?{anchorY:t.lastY,anchorExtent:t.extent}:t,i=n.anchorExtent+(n.anchorY-e.y),s=r.contentScroll?.drag(t,e,o,i,r);if(s)return s;let a=vh(i,r);return{state:{...t,anchorY:n.anchorY,anchorExtent:n.anchorExtent,extent:a,lastY:e.y,isScrollingContent:!1},effects:[{type:"move",extent:a}]}}function Sb(t,e,r){if(t.phase==="pending"||t.phase==="scrolling")return{state:It(t.extent,t.restingIndex),effects:te};if(t.phase!=="dragging")return{state:t,effects:te};let o=r.contentScroll?.release(t,e,r);if(o)return o;let n=-e.velocity*Pb(t.extent,r),i=[0,...bh(r)],s=r.physics,a={candidates:i,rate:s.projectionRate,minFlingVelocity:s.minFlingVelocity,skipSnapPoints:s.skipSnapPoints},l=Ca({...a,extent:t.extent,velocity:n}),c={motion:{extent:t.extent,velocity:n},time:e.time,reason:"swipe"};if(r.dismissible)return l>0?fr(t,r,{...c,targetIndex:l-1}):fr(t,r,{...c,targetIndex:-1,outcome:{type:"dismiss",reason:"swipe"}});let f=t.anchorExtent+(t.anchorY-t.lastY),p=Ca({...a,extent:f,velocity:-e.velocity})===0,u=Math.max(0,l-1);return p?fr(t,r,{...c,targetIndex:0,outcome:{type:"attempt-dismiss",reason:"swipe"}}):fr(t,r,{...c,targetIndex:u})}function kb(t){return t.phase!=="settling"?{state:t,effects:te}:{state:It(t.to,t.targetIndex),effects:te}}function Eb(t,e,r){if(e.extent<1&&r.dismissible)return{state:It(0,-1),effects:[{type:"dismiss",reason:"swipe"}]};let o=Me(bh(r),e.extent),n=o===t.restingIndex?[]:[{type:"snap",id:r.snapPoints[o].id,reason:"swipe"}];return{state:It(e.extent,o),effects:n}}function Ab(t,e,r){let o=r.snapPoints.findIndex(n=>n.id===e.id);return o===-1||t.phase==="dragging"?{state:t,effects:te}:fr(t,r,{targetIndex:o,motion:Ea(t,e.time),time:e.time,reason:e.reason})}function Lb(t,e,r){return t.phase!=="idle"||t.restingIndex<0?{state:t,effects:te}:fr(t,r,{targetIndex:t.restingIndex,motion:{extent:t.extent,velocity:-bb},time:e.time,reason:"imperative"})}function fr(t,e,r){let{targetIndex:o,motion:n,time:i,reason:s}=r,a=e.physics,l=o<0?0:e.snapPoints[o].extent,f=Math.abs(n.velocity)>=a.minFlingVelocity?a.momentumDampingRatio:a.dampingRatio,p={phase:"settling",extent:n.extent,restingIndex:t.restingIndex,targetIndex:o,from:n.extent,to:l,velocity:n.velocity,response:a.response,dampingRatio:f,startTime:i},u=[{type:"settle",from:n.extent,to:l,velocity:n.velocity,response:a.response,dampingRatio:f}];return o>=0&&o!==t.restingIndex&&u.push({type:"snap",id:e.snapPoints[o].id,reason:s}),r.outcome&&u.push(r.outcome),{state:p,effects:u}}function vh(t,e){let r=Xr(e),{coefficient:o,dimension:n}=La(e);if(t>r)return r+ka(t-r,n,o);if(e.dismissible)return Math.max(0,t);let i=e.snapPoints[0].extent;return t<i?i-ka(i-t,n,o):t}function Mb(t,e){let r=Xr(e),{coefficient:o,dimension:n}=La(e);if(t>r)return r+di(t-r,n,o);let i=e.snapPoints[0].extent;return!e.dismissible&&t<i?i-di(i-t,n,o):t}function La(t){return{coefficient:t.physics.rubberBand,dimension:t.physics.rubberBandDimension??t.dimension}}function Pb(t,e){let{coefficient:r,dimension:o}=La(e),n=Xr(e),i=e.snapPoints[0].extent,s=t>n?t-n:!e.dismissible&&t<i?i-t:0;return s<=0?1:mh(di(s,o,r),o,r)}function Xr(t){return t.snapPoints[t.snapPoints.length-1].extent}function bh(t){return t.snapPoints.map(e=>e.extent)}var te,bb,gi=wt(()=>{ui();gh();pi();te=[],bb=1});var wh,yh,xh=wt(()=>{xa();gi();wh=[],yh={claim(t,e,r,o){if(!(!e.scroll||ci({towardMore:r,scrollAtStart:e.scroll.atStart,atLargest:t.extent>=Xr(o)-.5,expandOnScroll:o.expandOnScroll})!=="scroll"))return{phase:"scrolling",extent:t.extent,restingIndex:t.restingIndex,lastY:e.y}},move(t,e){return e.y>t.lastY&&e.scroll?.atStart?{state:Aa(t,e.y),effects:wh}:{state:{...t,lastY:e.y},effects:wh}},drag(t,e,r,o,n){let i=e.scroll;if(!i)return;if(t.isScrollingContent&&(r>0?!i.atEnd:!i.atStart)){let c=[{type:"scroll",delta:r}];return{state:{...t,lastY:e.y},effects:c}}let s=Xr(n);if(!(r>0&&o>s&&t.extent<=s&&!i.atEnd))return;let a=[{type:"scroll",delta:o-s}];return t.extent!==s&&a.unshift({type:"move",extent:s}),{state:{...t,extent:s,anchorY:e.y,anchorExtent:s,lastY:e.y,isScrollingContent:!0},effects:a}},release(t,e,r){if(!t.isScrollingContent)return;let o=r.snapPoints.length-1,n=[{type:"fling-scroll",velocity:-e.velocity}];return t.restingIndex!==o&&n.push({type:"snap",id:r.snapPoints[o].id,reason:"swipe"}),{state:It(t.extent,o),effects:n}}}});var vi,Ch=wt(()=>{vi={ios:{response:.34,dampingRatio:1,momentumDampingRatio:.88,projectionRate:.99,minFlingVelocity:.5,skipSnapPoints:!0,rubberBand:1.9,rubberBandDimension:24,touchSlop:8,mouseSlop:4,dim:.2,velocityHorizon:70}}});function $b(t){return String(t)}function Tb(t,e){if(typeof t=="number")return t<=1?t*e.container:t;if(t==="content")return e.content;let r=parseFloat(t);return t.endsWith("rem")?r*e.rootFontSize:t.endsWith("%")?r/100*e.container:t.endsWith("px")?r:NaN}function Sh(t,e){let r=t.map((n,i)=>({value:n,index:i,extent:Math.min(Tb(n,e),e.content)})).filter(n=>n.extent>0).sort((n,i)=>n.extent-i.extent||n.index-i.index),o=[];for(let n of r){let i=$b(n.value),s=o[o.length-1];if(s&&n.extent-s.extent<1){s.ids.push(i),n.index>s.index&&Object.assign(s,{id:i,value:n.value,index:n.index}),s.extent=Math.max(s.extent,n.extent);continue}o.push({id:i,value:n.value,extent:Math.round(n.extent*100)/100,ids:[i],index:n.index})}return o.map(({index:n,...i})=>i)}function hr(t,e){if(e==null)return-1;let r=String(e);return t.findIndex(o=>o.ids.includes(r))}function kh(t,e,r){let o=hr(t,r),n=hr(t,e);return o>=0&&n>=0&&n<=o}var Eh=wt(()=>{});function Ob(t,e,r){let o=Math.max(0,e.layoutHeight-e.offsetTop-e.height);return Math.abs(e.height-e.layoutHeight)<=1&&Ah.set(t,e.scale),r>0?Math.round(Math.min(r,o)):e.scale>(Ah.get(t)??1)+.01?0:Math.round(o)}function wi(t,e){let r=t.ownerDocument.defaultView,o=r?.visualViewport;if(!r||!o)return()=>{};let n=null,i=l=>{let c=Ob(r,l,0),f=n!==null&&c!==n;n=c,f&&e?.before(),t.style.setProperty("--keyboard-inset",`${c}px`),t.style.setProperty("--visual-viewport-height",`${Math.round(l.height)}px`),c>0?t.setAttribute("data-keyboard",""):t.removeAttribute("data-keyboard"),f&&e?.after()},s=bi.get(r);i(s&&s.layoutHeight-s.offsetTop-s.height<=1?s:Pa(r,o));let a=Db(r,o,i);return()=>{a(),t.style.removeProperty("--keyboard-inset"),t.style.removeProperty("--visual-viewport-height"),t.removeAttribute("data-keyboard")}}function Pa(t,e){return{width:e.width,layoutHeight:t.innerHeight,height:e.height,offsetTop:e.offsetTop,scale:e.scale}}function _b(t,e){let r=new Set,o=s=>{let a=Pa(t,e);for(let l of r)l(a,s)};e.addEventListener("resize",o),e.addEventListener("scroll",o);let i={followers:r,stop:()=>{e.removeEventListener("resize",o),e.removeEventListener("scroll",o),Ma.delete(e)}};return Ma.set(e,i),i}function Db(t,e,r){let{followers:o,stop:n}=Ma.get(e)??_b(t,e);return o.add(r),()=>{o.delete(r)&&!o.size&&n()}}function Lh(t){let e=t?.visualViewport;!t||!e||bi.has(t)||(bi.set(t,Pa(t,e)),setTimeout(()=>bi.delete(t)))}var Ah,Ma,bi,yi=wt(()=>{Ah=new WeakMap;Ma=new WeakMap;bi=new WeakMap});function $a(t,e){return $o(t,t==="start"||t==="end"?Fn(e):!1)}function pr(t,e,r,o){let n=Pe(t);return o.y=(n?r:e)*Mh(t),o.x=n?e:r,o}function _o(t,e){let r=`${Math.round(e*Mh(t)*100)/100}px`;return Pe(t)?`0 ${r}`:`${r} 0`}function Ph(t,e){return Pe(e)?t.offsetHeight:t.offsetWidth}function $h(t,e,r){let o=Ta(t,e,r);if(!o)return null;let{start:n,end:i}=Rb(o,r);return{atStart:n,atEnd:i,area:o}}function Ta(t,e,r){let o=e.ownerDocument.defaultView;if(!o||!(t instanceof Element)||!e.contains(t))return null;let n=Pe(r);for(let i=t;i&&i!==e.parentElement;i=i.parentElement){if(!(n?i.scrollHeight>i.clientHeight+1:i.scrollWidth>i.clientWidth+1)||!(i instanceof HTMLElement))continue;let a=n?o.getComputedStyle(i).overflowY:o.getComputedStyle(i).overflowX;if(/auto|scroll/.test(a))return i}return null}function zb(t,e){if(Pe(e)){let i=t.scrollHeight-t.clientHeight;return{position:e==="bottom"?t.scrollTop:i-t.scrollTop,max:i}}let r=t.scrollWidth-t.clientWidth,o=Math.abs(t.scrollLeft),n=Fn(t)?r-o:o;return{position:e==="right"?n:r-n,max:r}}function Rb(t,e){let{position:r,max:o}=zb(t,e);return{start:r<=.5,end:r>=o-1}}function Oa(t,e,r){if(Pe(e))t.scrollTop+=e==="bottom"?r:-r;else{let o=e==="right"?r:-r;t.scrollLeft+=Fn(t)?-o:o}}var Pe,Mh,_a=wt(()=>{he();ii();Pe=t=>t==="bottom"||t==="top",Mh=t=>t==="bottom"||t==="right"?1:-1});function Ci(t,e){t.requestAnimationFrame(()=>t.requestAnimationFrame(e))}function Si(t){return t==="bottom"?-Ke:-32}function ki(t,e){let r=[];for(let o=0;o<t.duration;o+=1e3/60)r.push(e(t.extentAt(o)));return r.push(e(t.extentAt(t.duration))),r}function mr(t,e){let r=Object.entries(e).map(([o,n])=>Ve(t,o,n));return()=>r.forEach(o=>o())}var xi,Ke,Th,Oh,Ei=wt(()=>{Ae();xi=1e3;Ke=120;Th=200,Oh=150});function _h(t,e,r=-1){let o=r<0?0:e[r],n=r<0?e[0]:e[r+1];return n===void 0||n<=o?t>o?1:0:Da((t-o)/(n-o))}function Dh(t,e){let r=e[e.length-1],o=e.length>1?e[e.length-2]:0;return r<=o?t>=r?1:0:Da((t-o)/(r-o))}function zh(t,e){let r=e[e.length-1];return r>0?Da(t/r):0}var Da,Rh=wt(()=>{Da=t=>Math.max(0,Math.min(1,t))});function Vh(t){let e=t.defaultView?.CSS;if(!(Ra.has(t)||!e?.registerProperty)){Ra.add(t);for(let r of za)try{e.registerProperty({name:r,syntax:"<number>",inherits:!1,initialValue:"0"})}catch{}}}function Hh(){typeof document<"u"&&!Ra.has(document)&&Hr(()=>Vh(document))}function Wh(t){Vh(t.sheet.ownerDocument);let e=[1],r=-1,o=[],n=new Map,i={dim:0,progress:0,expand:0},s;function a(y){e=y.snapExtents.length?y.snapExtents:[1],r=y.undimmedIndex}function l(y,M=i){return M.dim=Ai(_h(y,e,r)),M.progress=Ai(zh(y,e)),M.expand=Ai(Dh(y,e)),M}let c=!1;function f(y,{rest:M=!1}={}){if(!c){S(),l(y),p(i.dim),g(t.sheet,i),h(i.progress);for(let $ of t.outlets())g($.el,i),$.keyframes&&d($,i.expand,M);M&&t.themeColor?.(i.dim)}}function p(y){let M=t.backdrop();M&&(M.style.opacity=String(y));let $=u();$&&($.currentTime=y*1e3)}function u(){return!t.dimmed||s||(s=t.dimmed.animate({opacity:[0,1]},{...Fh,duration:1e3,fill:"both"}),s.pause(),s.currentTime=0),s}function h(y){let M=t.ancestors();for(let $=0;$<M.length;$++)M[$].style.setProperty("--drawer-stack",String($+y))}function g(y,{dim:M,progress:$,expand:V}){y.style.setProperty("--drawer-progress",String($)),y.style.setProperty("--drawer-dim",String(M)),y.style.setProperty("--drawer-expand",String(V))}function d(y,M,$){let V=n.get(y.el);V||(V=y.el.animate(Nh(y.keyframes),{duration:1e3,fill:"both"}),V.pause(),n.set(y.el,V)),V.currentTime=M*1e3,$&&(V.commitStyles?.(),V.cancel(),n.delete(y.el))}function w(y){if(c)return;if(S(),_(),!Do())return f(y.type==="settle"?y.extentAt(y.duration):0,{rest:!0});let M=x(y);u();let $=y.type==="settle"?{duration:Math.max(1,y.duration),fill:"both"}:{timeline:y.timeline,fill:"both"},V=(tt,D,A,T)=>{let L=tt.animate(D,{...$,...T,easing:Ib(A)});y.type==="settle"&&(L.startTime=y.startTime),o.push(L)},q=t.backdrop();q&&V(q,{opacity:[0,1]},M.dim),t.dimmed&&V(t.dimmed,{opacity:[0,1]},M.dim,Fh),m(t.sheet,M,V),t.ancestors().forEach((tt,D)=>V(tt,{"--drawer-stack":[D,D+1]},M.progress));for(let tt of t.outlets())m(tt.el,M,V),tt.keyframes&&V(tt.el,Nh(tt.keyframes),M.expand);if(y.type!=="settle")return;let Q=y.extentAt(y.duration);v(Q);let X=o;X[0]&&(X[0].onfinish=()=>o===X&&S())}function m(y,M,$){$(y,{"--drawer-progress":[0,1]},M.progress),$(y,{"--drawer-dim":[0,1]},M.dim),$(y,{"--drawer-expand":[0,1]},M.expand)}function v(y){let M=l(y,{dim:0,progress:0,expand:0});p(M.dim),g(t.sheet,M),h(M.progress);for(let $ of t.outlets())if(g($.el,M),!!$.keyframes)for(let[V,q]of Object.entries($.keyframes)){let Q=q[M.expand>=.5?q.length-1:0];$.el.style.setProperty(Bh(V),String(Q))}t.themeColor?.(M.dim)}function x(y){let M={dim:[],progress:[],expand:[]},$={dim:0,progress:0,expand:0},V=y.type==="settle"?Math.max(2,Math.ceil(y.duration/Ih)+1):61;for(let q=0;q<V;q++){let Q=q/(V-1),X=y.type==="settle"?y.extentAt(Math.min(y.duration,q*Ih)):y.extentAt(Q);l(X,$),M.dim.push($.dim),M.progress.push($.progress),M.expand.push($.expand)}return M}function b(y){for(let M of o)M.startTime=y}function S(){if(o.length){for(let y of o)y.cancel();o=[]}}function _(){for(let y of n.values())y.cancel();n.clear()}function I(){c=!0,S(),_(),t.backdrop()?.style.removeProperty("opacity"),s?.cancel();for(let y of za.slice(0,3))t.sheet.style.removeProperty(y);for(let y of t.outlets()){for(let M of za.slice(0,3))y.el.style.removeProperty(M);for(let M of Object.keys(y.keyframes??{}))y.el.style.removeProperty(Bh(M))}}return{configure:a,compute:l,apply:f,play:w,sync:b,follow:w,stop:S,destroy:I}}function Ib(t){return`linear(${t.map(Ai).join(", ")})`}function Bh(t){return t.startsWith("--")?t:t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}var Ih,za,Ra,Do,Ai,Fh,Nh,zo=wt(()=>{Rh();Ae();Ih=1e3/60,za=["--drawer-progress","--drawer-dim","--drawer-expand","--drawer-stack"],Ra=new WeakSet;Do=()=>typeof CSS<"u"&&CSS.supports("animation-timing-function","linear(0, 1)"),Ai=t=>Math.round(t*1e4)/1e4;Fh={pseudoElement:"::backdrop"};Nh=t=>t});function Nb(t,e,r=0,o=t.length){let n=o-r;if(n<2)return 0;let i=t[o-1];if(n<4)return qh(t,e,r,o);let s=0,a=0,l=0,c=0,f=0,p=0,u=0,h=0;for(let w=r;w<o;w++){let m=t[w]-i,v=e[w],x=m*m;s+=1,a+=m,l+=x,c+=x*m,f+=x*x,p+=v,u+=v*m,h+=v*x}let g=s*(l*f-c*c)-a*(a*f-c*l)+l*(a*c-l*l);return Math.abs(g)<1e-9?qh(t,e,r,o):(s*(u*f-c*h)-p*(a*f-c*l)+l*(a*h-u*l))/g}function qh(t,e,r,o){let n=0,i=0,s=o-r;for(let c=r;c<o;c++)n+=t[c]/s,i+=e[c]/s;let a=0,l=0;for(let c=r;c<o;c++){let f=t[c]-n;a+=f*(e[c]-i),l+=f*f}return l>0?a/l:0}function jh(t={}){let{horizon:e,staleAfter:r,maxSpeed:o,capacity:n}={...Fb,...t},i=new Float64Array(n),s=new Float64Array(n),a=new Float64Array(n),l=new Float64Array(n),c=0,f=-1;function p(g,d){c>0&&g<=i[f]||(f=(f+1)%n,i[f]=g,s[f]=d,c=Math.min(c+1,n))}function u(g){if(c<2)return 0;let d=i[f];if(g-d>r)return 0;let w=0;for(let v=c-1;v>=0;v--){let x=(f-v+n)%n;d-i[x]>e||(a[w]=i[x],l[w]=s[x],w++)}let m=Nb(a,l,0,w);return Math.max(-o,Math.min(o,m))}function h(){c=0,f=-1}return{add:p,velocity:u,reset:h}}var Fb,Uh=wt(()=>{Fb={horizon:70,staleAfter:40,maxSpeed:8,capacity:20}});function Kh(t,e=!1,r){let o=t.defaultView??window,n=c=>r===void 0||!("pointerId"in c)||c.pointerId===r,i=c=>{n(c)&&(c.preventDefault(),c.stopPropagation(),t.removeEventListener("click",i,!0))},s=()=>{t.removeEventListener("click",i,!0),t.removeEventListener("pointerdown",a,!0),t.removeEventListener("pointerup",l,!0),t.removeEventListener("pointercancel",l,!0)},a=c=>n(c)&&s(),l=c=>n(c)&&o.setTimeout(s);if(t.addEventListener("click",i,!0),t.addEventListener("pointerdown",a,!0),!e)return o.setTimeout(s);t.addEventListener("pointerup",l,!0),t.addEventListener("pointercancel",l,!0)}var Bb,Li,Yh=wt(()=>{Bb=new WeakSet,Li=t=>Bb.has(t)});function Xh(t){let{sheet:e}=t,r=e.ownerDocument,o=r.defaultView??window,n=It(0,-1),i=0,s=null,a=0,l=0,c=null,f=null,p=null,u=null,h=null,g=null,d=null,w=!1,m=!1,v=null,x=null,b=null,S={x:0,y:0},_=jh({horizon:t.config().physics.velocityHorizon}),I=[ot(r,"touchstart",Z,{capture:!0,passive:!0}),ot(r,"touchmove",J,{capture:!0,passive:!1}),ot(r,"touchend",pt,{capture:!0,passive:!0}),ot(r,"touchcancel",pt,{capture:!0,passive:!0}),ot(e,"pointerdown",E)],y=!1;function M(P){y||(e.style.translate=_o(t.side(),t.size()-P),i=P)}function $(P,N){if(y)return;let W=mi(n,P,t.config());n=W.state;let G="time"in P?P.time:performance.now();for(let K of W.effects)V(K,G,N);let Y=n.phase==="dragging";Y!==w&&(w=Y,t.onDragChange(w))}function V(P,N,W){switch(P.type){case"move":c?(tt(),M(P.extent),t.onFrame(P.extent)):(s=P.extent,A());return;case"settle":return q(P,N);case"scroll":return a+=P.delta,A();case"fling-scroll":return h&&(u={velocity:P.velocity,startTime:N,startScroll:0,area:h}),A();case"snap":return x=P.id,t.onSnap(P.id,P.reason,W);case"dismiss":return P.reason!=="swipe"?void 0:(p="swipe",t.onDismiss(W));case"attempt-dismiss":return t.onDismissAttempt(W)}}function q(P,N){tt(),s=null;let W=t.closedExtent(),G=P.from<=0?W:P.from,Y=P.to<=0?W:P.to,K=t.reducedMotion()&&(G===W||Y===W),et=t.reducedMotion()?X(G,Y,K):Q(G,Y,P);if(M(K?Math.max(Y,0):Y),Math.abs(Y-G)<.5&&P.velocity===0||et.duration===0)return D();let lt=t.size(),rt=t.side();c=K?e.animate({opacity:G===W?[0,1]:[1,0]},{duration:et.duration,fill:"both"}):Math.abs(Y-G)<1||!Do()?e.animate({translate:ki(et,gt=>_o(rt,lt-gt))},{duration:et.duration,fill:"backwards"}):e.animate({translate:[_o(rt,lt-G),_o(rt,lt-Y)]},{duration:et.duration,easing:et.easing,fill:"backwards"}),K&&(f=c);let $t=c;c.onfinish=()=>{c===$t&&D()},c.startTime=N,t.onMotion({type:"settle",extentAt:et.extentAt,startTime:N,duration:et.duration})}function Q(P,N,W){let G=Yr(W.response,W.dampingRatio,P-N,W.velocity),Y=fi(G);return{duration:Y,easing:hi(G,P,N,Y),extentAt:K=>N+G.position(K)}}function X(P,N,W){let G=W?Oh:Th,Y=K=>1-(1-K)**3;return{duration:G,easing:"cubic-bezier(0.33, 1, 0.68, 1)",extentAt:K=>P+(N-P)*Y(Math.min(1,K/G))}}function tt(){c?.cancel(),c=null,f&&(f.cancel(),f=null)}function D(){if(tt(),$({type:"settled"}),n.phase==="idle"){if(n.restingIndex<0)return p=null,x=null,t.onRest(null);x=t.config().snapPoints[n.restingIndex].id,t.onRest(x)}}function A(){l||=o.requestAnimationFrame(T)}function T(P){l=0,a&&h&&(Oa(h,t.side(),a),a=0),u&&L(P),s!==null&&(M(s),s=null,t.onFrame(i))}function L(P){if(!u)return;let N=Math.max(0,P-u.startTime),W=u.velocity*(Ia**N-1)/Math.log(Ia);Oa(u.area,t.side(),W-u.startScroll),u.startScroll=W,Math.abs(u.velocity*Ia**N)<.01?u=null:A()}function z(P){return P instanceof Element&&P.closest(Vb)!==null}function B(P){let N=$h(P,e,t.side());return h=N?.area??null,N&&{atStart:N.atStart,atEnd:N.atEnd}}function Z(P){let N=v!==null&&Li(v);if(v=null,g||P.touches.length>1||p||N||!t.owns(P.target)||z(P.target))return;let W=P.changedTouches[0];g={id:W.identifier,originX:W.clientX,originY:W.clientY},u=null,_.reset(),pr(t.side(),W.clientX,W.clientY,S),_.add(P.timeStamp,S.y),$({type:"down",time:P.timeStamp,x:S.x,y:S.y,pointer:"touch"},P)}function J(P){let N=C(P.changedTouches);if(!N)return;pr(t.side(),N.clientX,N.clientY,S),_.add(P.timeStamp,S.y);let W=n.phase==="dragging",G=B(P.target);if($({type:"move",time:P.timeStamp,x:S.x,y:S.y,scroll:G},P),n.phase==="pending")return it(P,N,G);n.phase==="dragging"&&(P.cancelable?P.preventDefault():!W&&h&&(h.style.overscrollBehavior="none"))}function it(P,N,W){if(!P.cancelable||!g)return;let G=pr(t.side(),g.originX,g.originY,{x:0,y:0});if(Math.abs(S.y-G.y)<Math.abs(S.x-G.x))return;let Y=t.config().snapPoints.at(-1)?.extent??0;(W?ci({towardMore:S.y<G.y,scrollAtStart:W.atStart,atLargest:i>=Y-.5,expandOnScroll:t.config().expandOnScroll}):"sheet")==="sheet"&&P.preventDefault()}function pt(P){if(!C(P.changedTouches))return;g=null,h&&h.style.removeProperty("overscroll-behavior");let N=P.type==="touchcancel"?0:_.velocity(P.timeStamp);$({type:"up",time:P.timeStamp,velocity:N},P)}function C(P){if(!g)return null;for(let N=0;N<P.length;N++)if(P[N].identifier===g.id)return P[N];return null}function E(P){if(v=P,P.pointerType==="touch"||P.button!==0||d!==null||p)return;let N=P.target;if(!t.owns(N)||z(N)||!(N instanceof Element)||!t.canMouseDrag(N))return;d=P.pointerId,m=!1,b=n.phase==="settling"&&n.targetIndex>=0?x:null,u=null,_.reset(),pr(t.side(),P.clientX,P.clientY,S),_.add(P.timeStamp,S.y),R=[ot(r,"pointermove",F,{capture:!0}),ot(r,"pointerup",j,{capture:!0}),ot(r,"pointercancel",j,{capture:!0})];let W=P.pointerType==="pen"?"pen":"mouse";$({type:"down",time:P.timeStamp,x:S.x,y:S.y,pointer:W},P)}let R=[];function F(P){if(P.pointerId!==d)return;if(v&&Li(v))return U(P,0,b);let N=P.getCoalescedEvents?.();for(let W of N?.length?N:[P])_.add(W.timeStamp,pr(t.side(),W.clientX,W.clientY,S).y);if(pr(t.side(),P.clientX,P.clientY,S),$({type:"move",time:P.timeStamp,x:S.x,y:S.y,scroll:B(P.target)},P),!(n.phase!=="dragging"||m)){m=!0,r.getSelection()?.removeAllRanges(),e.style.userSelect="none";try{e.setPointerCapture(P.pointerId)}catch{}}}function j(P){if(P.pointerId===d){if(v&&Li(v))return U(P,0,b);U(P,P.type==="pointercancel"?0:_.velocity(P.timeStamp))}}function U(P,N,W=null){d=null,v=null,R.forEach(K=>K()),R=[],e.style.removeProperty("user-select");let G=P.timeStamp,Y=t.config().snapPoints.findIndex(K=>K.id===W);W!==null&&Y>=0?(n=It(n.extent,Y),$({type:"snap-to",time:G,id:W,reason:"imperative"})):$({type:"up",time:G,velocity:N},P),m&&Kh(r)}return{open(P,N){p=null,x=P,tt();let W=t.config().snapPoints.findIndex(Y=>Y.id===P);if(!N&&W>=0)return n=It(t.config().snapPoints[W].extent,W),M(n.extent),t.onRest(P);n=It(0,-1),M(t.closedExtent()),$({type:"snap-to",time:performance.now()+xi,id:P,reason:"imperative"});let G=c;G&&Ci(o,Y=>{c!==G||n.phase!=="settling"||(G.startTime=Y,n={...n,startTime:Y},t.onMotionStart(Y))})},close(){let P=p;p="close",P||$({type:"close",time:performance.now()})},snapTo(P,N){p!=="close"&&(p=null,$({type:"snap-to",time:performance.now(),id:P,reason:N}))},nudge(){!p&&!t.reducedMotion()&&$({type:"nudge",time:performance.now()})},relayout(P,N){let W=t.config().snapPoints;if(p||x===null||n.phase==="dragging"||n.phase==="pending")return M(i);let G=W.findIndex(rt=>rt.id===x),Y=W.findIndex(rt=>rt.id===N),K=G>=0?G:Y>=0?Y:Me(W.map(rt=>rt.extent),i),{id:et,extent:lt}=W[K];if(n.phase==="idle"&&(n=It(i,G),P||Math.abs(lt-i)<.5))return n=It(lt,K),M(lt),P?(et!==x&&V({type:"snap",id:et,reason:"content-resize"},performance.now()),t.onRest(et)):void 0;$({type:"snap-to",time:performance.now(),id:et,reason:"content-resize"})},target:()=>p?null:x,isMoving:()=>n.phase!=="idle",destroy(){y=!0,tt(),l&&o.cancelAnimationFrame(l),I.forEach(P=>P()),R.forEach(P=>P()),w&&t.onDragChange(!1);for(let P of["translate","user-select","opacity"])e.style.removeProperty(P)}}}var Ia,Vb,Gh=wt(()=>{xa();gi();ui();pi();Uh();Jt();Yh();_a();Ei();zo();Ia=.998,Vb='input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-drawer-no-drag]'});function Zh(t){let{sheet:e,host:r}=t,o=e.ownerDocument,n=o.defaultView??window,i=It(0,-1),s=0,a=[],l=null,c=!1,f=!1,p=!1,u=null,h=0,g=0,d=null,w=new Map,m=null,v=mr(r,{inset:`0 0 calc(var(--keyboard-inset, 0px) - ${Ke}px) 0`,display:"block","overflow-y":"scroll","overflow-x":"hidden","scroll-snap-type":"y mandatory","scrollbar-width":"none","overscroll-behavior":"contain","pointer-events":"auto"}),x=mr(e,{position:"absolute",left:"0",right:"0"}),b="onscrollend"in r,S=n.ScrollTimeline,_=[ot(r,"scroll",X,{passive:!0}),...b?[ot(r,"scrollend",T)]:[],ot(r,"touchstart",()=>{c=!0,f=!1,l&&!u&&z()},{passive:!0}),ot(r,"touchend",D,{passive:!0}),ot(r,"touchcancel",D,{passive:!0})],I=new IntersectionObserver(L,{root:r,rootMargin:"0px 0px -1px 0px",threshold:0});I.observe(e);let y=()=>t.config().dimension,M=()=>t.config().snapPoints.at(-1)?.extent??0,$=()=>M()+Hb-s,V=()=>Math.min(r.scrollTop+s,M());function q(){let E=t.config();s=E.dismissible?-Ke:E.snapPoints[0].extent,e.style.top=`${y()-s}px`;for(let j of a)j.remove();let R=E.snapPoints.map(j=>j.extent);a=(E.dismissible?[s,...R]:R).map(j=>Q(j-s,"start")),a.push(Q($()+r.clientHeight-1,"none")),r.append(...a);for(let j of w.keys())e.contains(j)||w.delete(j);for(let j of Wb(e))w.has(j)||w.set(j,[j.style.getPropertyValue("overflow-y"),j.style.getPropertyPriority("overflow-y")])}function Q(E,R){let F=o.createElement("div");return F.setAttribute("aria-hidden","true"),F.style.cssText=`position:absolute;left:0;width:1px;height:1px;top:${E}px;scroll-snap-align:${R};pointer-events:none`,F}function X(){l||u||(m&&c&&Math.abs(r.scrollTop-m.offsetTop)>1&&B(),c&&!p&&A(!0),S||(g||=n.requestAnimationFrame(tt)),n.clearTimeout(h),!b&&!c&&(h=n.setTimeout(T,Qh)))}function tt(){g=0,t.onFrame(V())}function D(){if(c=!1,A(!1),m){B();let E=t.config().snapPoints,R=Me(E.map(F=>F.extent),V());return C(E[R].id,"swipe")}!t.config().dismissible&&r.scrollTop<-2&&t.onDismissAttempt(),(f||!b)&&(h=n.setTimeout(T,Qh)),f=!1}function A(E){p!==E&&(p=E,t.onDragChange(E))}function T(){if(c){f=!0;return}if(l||u)return;let E=t.config(),R=mi(i,{type:"rest",extent:V()},E);i=R.state;for(let F of R.effects)F.type==="snap"&&(d=F.id,t.onSnap(F.id,F.reason));i.restingIndex>=0&&it(E.snapPoints[i.restingIndex].id)}function L(E){E[E.length-1].isIntersecting||l||u||d===null||!t.config().dismissible||(u="swipe",d=null,t.onDismiss())}function z(){if(!l)return;let E=Math.max(0,l.extentAt(performance.now()-l.startTime)-s);J(),m=Q(E,"start"),r.append(m),r.scrollTop=E,tt(),pt()}function B(){m?.remove(),m=null}function Z(E,R,F,j){J();let U=t.config().physics,P=Yr(U.response,U.dampingRatio,R-E,0),N=Math.max(1,fi(P)),W=Math.max(s,E);r.scrollTop=W-s;let G=lt=>E+P.position(Math.max(0,lt)),Y=Math.abs(E-R)<.5,K=!Y&&!Do(),et=e.animate({translate:K?ki({duration:N,extentAt:G},lt=>`0 ${W-lt}px`):[`0 ${W-R}px`,`0 ${W-E}px`]},{duration:N,easing:Y||K?"linear":hi(P,R,E,N),fill:"both"});et.startTime=F,l={animation:et,to:E,extentAt:G,startTime:F},t.onMotion({type:"settle",extentAt:G,startTime:F,duration:N}),et.onfinish=()=>{l?.animation===et&&(l=null,j(),et.cancel())}}function J(){l?.animation.cancel(),l=null}function it(E){let R=t.config(),F=R.snapPoints.findIndex(U=>U.id===E);i=It(R.snapPoints[F].extent,F),d=E,r.style.pointerEvents=t.isInteractive(E)?"none":"auto";let j=F===R.snapPoints.length-1;for(let[U,[P,N]]of w)j?U.style.setProperty("overflow-y",P,N):U.style.overflowY="hidden";t.onRest(E),pt()}function pt(){if(!S)return;let E=$(),R=new S({source:r,axis:"block"});t.onMotion({type:"timeline",timeline:R,extentAt:F=>Math.min(M(),F*E+s)})}function C(E,R){let F=t.config().snapPoints.find(U=>U.id===E);if(!F||u==="close")return;u=null,E!==d&&(d=E,t.onSnap(E,R));let j=l?l.extentAt(performance.now()-l.startTime):V();Z(F.extent,j,performance.now(),()=>it(E))}return{open(E,R){u=null,d=E,q();let F=t.config().snapPoints.find(U=>U.id===E);if(!F)return;if(!R)return r.scrollTop=F.extent-s,it(E);Z(F.extent,-Ke,performance.now()+xi,()=>it(E));let j=l;Ci(n,U=>{!j||l!==j||(j.animation.startTime=U,j.startTime=U,t.onMotionStart(U))})},close(){let E=u;if(u="close",E)return;d=null;let R=l?l.extentAt(performance.now()-l.startTime):V();Z(-Ke,R,performance.now(),()=>t.onRest(null))},snapTo:C,nudge(){if(u||t.reducedMotion()||d===null)return;let E=t.config().snapPoints.find(R=>R.id===d);E&&Z(E.extent,E.extent-20,performance.now(),()=>it(E.id))},relayout(E,R){if(u||c)return;let F=t.config().snapPoints,j=F.findIndex(G=>G.id===d),U=F.findIndex(G=>G.id===R),P=j>=0?j:U>=0?U:Me(F.map(G=>G.extent),V()),N=s;q();let W=F[P];if(W.id!==d&&(d=W.id,t.onSnap(W.id,"content-resize")),l){let G=l,Y=performance.now();(G.to!==W.extent||s!==N)&&(Z(W.extent,G.extentAt(Y-G.startTime),Math.max(Y,G.startTime),()=>it(W.id)),l=Object.assign(G,l));return}r.scrollTop=W.extent-s,it(W.id)},target:()=>u?null:d,isMoving:()=>!!l||p,destroy(){J(),B(),n.clearTimeout(h),g&&n.cancelAnimationFrame(g),I.disconnect(),_.forEach(E=>E());for(let E of a)E.remove();for(let[E,[R,F]]of w)E.style.setProperty("overflow-y",R,F);p&&t.onDragChange(!1),e.style.removeProperty("top"),x(),v()}}}function Wb(t){let e=t.ownerDocument.defaultView??window;return Array.from(t.querySelectorAll("*")).filter(r=>/auto|scroll/.test(e.getComputedStyle(r).overflowY))}var Qh,Hb,Jh=wt(()=>{gi();ui();pi();Jt();Ei();zo();Qh=120,Hb=24});function qb(t){let e=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(t);return e?[e[1],e[2],e[3]].map(Number):null}function tp(t,e){let r=Array.from(t.querySelectorAll('meta[name="theme-color"]')),o=r.map(l=>l.content),n=o.map(l=>qb(jb(t,l))),i=-1;function s(l){let c=Math.round(l*e*100)/100;c!==i&&(i=c,r.forEach((f,p)=>{let u=n[p];u&&(f.content=c?`rgb(${u.map(h=>Math.round(h*(1-c))).join(" ")})`:o[p])}))}function a(){r.forEach((l,c)=>l.content=o[c]),i=-1}return{write:s,restore:a}}function jb(t,e){let r=t.createElement("span");r.style.color=e,r.style.display="none",t.body.append(r);let o=t.defaultView?.getComputedStyle(r).color??e;return r.remove(),o}var ep=wt(()=>{});function Yb(t){return{side:()=>"bottom",snapPoints:()=>["content"],snapPoint:()=>null,dismissible:()=>!0,modalAbove:()=>{},driver:()=>"auto",expandOnScroll:()=>!0,physics:()=>{},backdrop:()=>{},hostBackdrop:!1,outlets:()=>[],parent:()=>{},themeColor:()=>!1,preventEdgeSwipe:()=>!1,canMouseDrag:Kb,onSnap:Ro,onRest:Ro,onDismissAttempt:Ro,onDragChange:Ro,onLayout:Ro,...Xb(t)}}function Xb(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function np(t){for(let e=t.parent;e;e=e.parent){let r=Mi.get(e);if(r)return r}}function Gb(t){for(let e=t instanceof Element?t:null;e;){if(Fa.has(e))return e;let r=e.getRootNode();e=e.parentElement??(r instanceof ShadowRoot?r.host:null)}return null}function Qb(t,e){let r=e.driver();return r!=="auto"?r==="scroll-snap":e.modalAbove()===void 0&&e.expandOnScroll()&&!!t.matchMedia?.("(hover: none) and (pointer: coarse)").matches}function ip(t,e){let r=Yb(e),{host:o}=r,n=t.ownerDocument,i=n.defaultView??window,s=i.matchMedia?.("(prefers-reduced-motion: reduce)"),a=$a(r.side(),t),l=[],c=0,f,p=vi.ios,u,h,g={snapPoints:[],dimension:0,dismissible:!0,expandOnScroll:!0,physics:p,contentScroll:yh},d=a==="bottom"&&Qb(i,r);Fa.add(t);let w=[op(o,a,t),Jb(t)],m=[],v=Wh({sheet:t,backdrop:r.backdrop,dimmed:r.hostBackdrop?o:void 0,outlets:r.outlets,ancestors:()=>m,themeColor:C=>u?.write(C)});function x(){let C=r.physics();return C!==f&&(f=C,p=C?{...vi.ios,...C}:vi.ios),g.physics=p,g.dismissible=r.dismissible(),g.expandOnScroll=r.expandOnScroll(),g}function b(){let C=$a(r.side(),t);C!==a&&(a=C,w[0](),w[0]=op(o,a,t));let E=(Pe(a)?o.clientHeight:o.clientWidth)-(d?Ke:0);c=Ph(t,a);let R=parseFloat(i.getComputedStyle(n.documentElement).fontSize)||16,F=Sh(r.snapPoints(),{container:E,content:c,rootFontSize:R});F.length||F.push({id:"content",value:"content",extent:c,ids:["content"]});let j=E!==g.dimension||F.length!==l.length||F.some((U,P)=>U.id!==l[P].id||Math.abs(U.extent-l[P].extent)>=.5);return l=F,g.dimension=E,g.snapPoints=l.map(({id:U,extent:P})=>({id:U,extent:P})),v.configure({snapExtents:g.snapPoints.map(U=>U.extent),undimmedIndex:hr(l,r.modalAbove())}),j&&M(),j}let S=!1,_=C=>C===null?null:l.find(E=>E.id===C)?.value??null,I={sheet:t,host:o,side:()=>a,config:x,size:()=>c,closedExtent:()=>Si(a),reducedMotion:()=>!!s?.matches,owns:C=>Gb(C)===t,canMouseDrag:r.canMouseDrag,onSnap:(C,E,R)=>{let F=_(C);F!==null&&r.onSnap(F,E,R)},onRest(C){if(S)return;let E=l.find(R=>R.id===C);v.apply(E?.extent??Si(a),{rest:!0}),r.onRest(_(C)),z&&C!==null&&Z(),z=!1},onDismiss:r.onDismiss,onDismissAttempt:r.onDismissAttempt,onDragChange:r.onDragChange,isInteractive:C=>pt.isInteractiveAt(_(C)),onFrame:C=>S||v.apply(C),onMotion:C=>S||v.play(C),onMotionStart:C=>S||v.sync(C)},y=!0;function M(){if(!y)return r.onLayout({side:a,snapPoints:l});queueMicrotask(()=>S||r.onLayout({side:a,snapPoints:l}))}b(),x();let $=d?Zh(I):Xh(I);t.setAttribute("data-driver",d?"scroll-snap":"pointer"),y=!1;let V=new ResizeObserver(()=>{J(!1)});V.observe(t),V.observe(o);let q=0,Q=i.visualViewport?.height,X=null,D=[wi(o,{before:()=>q=t.getBoundingClientRect().top,after:A}),...r.preventEdgeSwipe()?[ot(n,"touchstart",T,{capture:!0,passive:!1})]:[],...In()?[ot(n,"touchend",L,{capture:!0,passive:!1})]:[],ot(t,"focusin",B)];function A(){J(!0),Z();let C=i.visualViewport?.height;if(C===Q)return;Q=C,X?.cancel(),X=null;let E=q-t.getBoundingClientRect().top;Math.abs(E)<1||s?.matches||(X=o.animate({translate:[`0 ${E}px`,"0 0"]},Zb))}function T(C){if(!C.cancelable)return;let E=C.touches[0];if(!E||E.clientX>rp&&E.clientX<i.innerWidth-rp)return;let R=C.target;R&&(o.contains(R)||r.backdrop()?.contains(R))&&C.preventDefault()}function L(C){let E=C.target;(E instanceof HTMLInputElement||E instanceof HTMLTextAreaElement)&&(!t.contains(E)||E===n.activeElement||$.isMoving()||!C.cancelable||(C.preventDefault(),E.focus({preventScroll:!0})))}let z=!1;function B(){$.isMoving()?z=!0:Z()}function Z(){let C=n.activeElement;if(!(C instanceof HTMLElement)||!t.contains(C)||C===t)return;let E=Ta(C,t,"bottom");if(!E)return;let R=i.visualViewport,F=Math.min(E.getBoundingClientRect().bottom,R?R.offsetTop+R.height:i.innerHeight),{top:j,bottom:U}=C.getBoundingClientRect(),P=16,N=E.getBoundingClientRect().top,W=U+P>F?U+P-F:j-P<N?j-P-N:0;W&&E.scrollBy({top:W,behavior:s?.matches?"instant":"smooth"})}function J(C){b()&&$.relayout(C,l[hr(l,r.snapPoint())]?.id)}function it(C){let E=hr(l,C);return l[E>=0?E:0]?.id}let pt={element:t,parent:r.parent,open(C){if(S)return;m=[];for(let R=r.parent();R;R=R.parent())m.push(R.element);b(),x(),r.themeColor()&&(u??=tp(n,p.dim)),C&&v.apply(Si(a)),h?.();let E=r.backdrop();h=E&&mr(E,{"will-change":"opacity"}),$.open(it(r.snapPoint()),C)},close:()=>S||$.close(),snapTo(C,E){let R=hr(l,C);R>=0&&l[R].id!==$.target()&&$.snapTo(l[R].id,E)},nudge:()=>$.nudge(),snapPoints:()=>l,target:()=>_($.target()),isInteractiveAt:C=>kh(l,C,r.modalAbove()),refresh(){J(!1)},destroy(){S=!0,V.disconnect(),X?.cancel(),D.forEach(C=>C()),$.destroy(),v.destroy(),h?.(),u?.restore(),w.forEach(C=>C()),t.removeAttribute("data-driver"),Fa.delete(t)}};return pt}function op(t,e,r){let o=Pe(e),n=r.ownerDocument.defaultView?.getComputedStyle(t).direction==="rtl";return mr(t,{position:"fixed",inset:"0 0 var(--keyboard-inset, 0px) 0",width:"auto",height:"auto","max-width":"none","max-height":"none",margin:"0",padding:"0",border:"0",background:"transparent",color:"inherit",overflow:"visible",display:"flex","flex-direction":o?"column":"row","justify-content":e==="bottom"||e==="right"!==n?"flex-end":"flex-start","pointer-events":"none"})}function Jb(t){return mr(t,{"pointer-events":"auto","overscroll-behavior":"contain","will-change":"translate"})}var Ub,Kb,Ro,Fa,Mi,rp,Zb,sp=wt(()=>{xh();Ch();Eh();Jt();yi();he();_a();Ei();zo();Gh();Jh();ep();Ub='a[href], button, label, summary, [role="button"], [role="link"], [role="slider"], [tabindex]:not([tabindex="-1"])',Kb=t=>!t.closest(Ub),Ro=()=>{};Fa=new WeakSet,Mi=new WeakMap;rp=24;Zb={duration:250,easing:"cubic-bezier(0.38, 0.7, 0.125, 1)"}});var ap={};ql(ap,{prepareVariables:()=>Hh,presentSheet:()=>o1});function t1(t){let e=t.getAttribute("data-slot");e&&ne(t.ownerDocument,`ui-sdk-sheet-${e}`,`@layer ui-sdk { :where([data-slot="${e}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`)}function e1(t,e){let r=[],o=n=>{for(let i of Array.from(n.children))e.includes(i)||(e.some(s=>s&&i.contains(s))?o(i):i instanceof HTMLElement&&r.push(Ve(i,"display","none")))};return o(t),()=>r.forEach(n=>n())}function r1(t,e,r){let o,n=e.bind(t,{...r,position:void 0,inline:!0,onShow(){let[i,s]=r.drillIn();return i&&(o=e1(i,[t,s])),()=>o?.()},onClose(){o?.(),o=Ve(t,"display","none")}});return()=>{n(),o?.()}}function o1(t,e,r){if(r.drillIn)return r1(t,e,r);let o=t.parentElement;if(!o)return;t1(o);let n;return e.bind(t,{...r,position:void 0,host:()=>o,onShow(i){let s=n1(t,o,e,r,i);return n=s.sheet,()=>{s.hide(),n=void 0}},onClose:()=>n?.close()})}function n1(t,e,r,o,n){let i=null,s=np(n),a=!o.backdrop?.(),l=ip(t,{host:e,snapPoints:()=>o.snapPoints??["content"],snapPoint:()=>i,backdrop:o.backdrop,hostBackdrop:a,dismissible:o.dismissible,onDismissAttempt:o.onDismissAttempt,parent:()=>s?.(),onSnap:p=>i=p,onDismiss(p){r.requestClose("swipe",p),requestAnimationFrame(()=>{let u=i??l.snapPoints()[0]?.value;n.active()&&u!==void 0&&l.snapTo(u,"imperative")})}});Mi.set(n,()=>l),o.onSheet?.(l);let c=ot(t,"focusin",p=>{let u=l.snapPoints().at(-1);u&&l.snapPoints().length>1&&p.target.matches("input, textarea")&&l.snapTo(u.value,"imperative")}),f=a?getComputedStyle(t).getPropertyValue("--sheet-backdrop"):"transparent";return f&&e.style.setProperty("--sheet-backdrop",f),n.active()&&l.open(r.opener()!=="initial"),{sheet:l,hide(){c(),Mi.delete(n),l.destroy(),o.onSheet?.(void 0),e.style.removeProperty("--sheet-backdrop")}}}var lp=wt(()=>{Jt();Ae();sp();zo()});var Np={};ql(Np,{announce:()=>k1,prepareAnnouncements:()=>S1,setAnnouncer:()=>C1});function C1(t){Fi=t}function Ya(t,e){let r=Ip.get(t);r||Ip.set(t,r={});let o=r[e];if(o?.isConnected)return o;let n=t.createElement("div");return n.setAttribute("role",e==="assertive"?"alert":"status"),n.setAttribute("aria-live",e),n.setAttribute("aria-atomic","true"),n.setAttribute("data-ui-sdk-announcer",e==="assertive"?"assertive":""),n.style.cssText="position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap",t.body.append(n),r[e]=n,n}function S1(t){Fi||!t.body||(Ya(t,"polite"),Ya(t,"assertive"))}function k1(t,{priority:e="polite",doc:r=typeof document>"u"?void 0:document}={}){if(!t)return;if(Fi)return Fi(t,e);if(!r?.body)return;let o=Ya(r,e);o.textContent="",clearTimeout(Fp[e]),Fp[e]=setTimeout(()=>{o.textContent=t},100)}var Ip,Fi,Fp,Bp=wt(()=>{Ip=new WeakMap,Fp={}});var Qm=_e((Ll,Ml)=>{(function(t,e){typeof Ll=="object"&&typeof Ml<"u"?Ml.exports=e():typeof define=="function"&&define.amd?define(e):(t=typeof globalThis<"u"?globalThis:t||self,t.Data=e())})(Ll,function(){"use strict";let t=new Map;return{set(r,o,n){t.has(r)||t.set(r,new Map);let i=t.get(r);if(!i.has(o)&&i.size!==0){console.error(`Bootstrap doesn't allow more than one instance per element. Bound instance: ${Array.from(i.keys())[0]}.`);return}i.set(o,n)},get(r,o){return t.has(r)&&t.get(r).get(o)||null},remove(r,o){if(!t.has(r))return;let n=t.get(r);n.delete(o),n.size===0&&t.delete(r)}}})});var eo=_e((Xi,Zm)=>{(function(t,e){typeof Xi=="object"&&typeof Zm<"u"?e(Xi):typeof define=="function"&&define.amd?define(["exports"],e):(t=typeof globalThis<"u"?globalThis:t||self,e(t.Index={}))})(Xi,function(t){"use strict";let o="transitionend",n=y=>(y&&window.CSS&&window.CSS.escape&&(y=y.replace(/#([^\s"#']+)/g,(M,$)=>`#${CSS.escape($)}`)),y),i=y=>y==null?`${y}`:Object.prototype.toString.call(y).match(/\s([a-z]+)/i)[1].toLowerCase(),s=y=>{do y+=Math.floor(Math.random()*1e6);while(document.getElementById(y));return y},a=y=>{if(!y)return 0;let{transitionDuration:M,transitionDelay:$}=window.getComputedStyle(y),V=Number.parseFloat(M),q=Number.parseFloat($);return!V&&!q?0:(M=M.split(",")[0],$=$.split(",")[0],(Number.parseFloat(M)+Number.parseFloat($))*1e3)},l=y=>{y.dispatchEvent(new Event(o))},c=y=>!y||typeof y!="object"?!1:(typeof y.jquery<"u"&&(y=y[0]),typeof y.nodeType<"u"),f=y=>c(y)?y.jquery?y[0]:y:typeof y=="string"&&y.length>0?document.querySelector(n(y)):null,p=y=>{if(!c(y)||y.getClientRects().length===0)return!1;let M=getComputedStyle(y).getPropertyValue("visibility")==="visible",$=y.closest("details:not([open])");if(!$)return M;if($!==y){let V=y.closest("summary");if(V&&V.parentNode!==$||V===null)return!1}return M},u=y=>!y||y.nodeType!==Node.ELEMENT_NODE||y.classList.contains("disabled")?!0:typeof y.disabled<"u"?y.disabled:y.hasAttribute("disabled")&&y.getAttribute("disabled")!=="false",h=y=>{if(!document.documentElement.attachShadow)return null;if(typeof y.getRootNode=="function"){let M=y.getRootNode();return M instanceof ShadowRoot?M:null}return y instanceof ShadowRoot?y:y.parentNode?h(y.parentNode):null},g=()=>{},d=y=>{y.offsetHeight},w=()=>window.jQuery&&!document.body.hasAttribute("data-bs-no-jquery")?window.jQuery:null,m=[],v=y=>{document.readyState==="loading"?(m.length||document.addEventListener("DOMContentLoaded",()=>{for(let M of m)M()}),m.push(y)):y()},x=()=>document.documentElement.dir==="rtl",b=y=>{v(()=>{let M=w();if(M){let $=y.NAME,V=M.fn[$];M.fn[$]=y.jQueryInterface,M.fn[$].Constructor=y,M.fn[$].noConflict=()=>(M.fn[$]=V,y.jQueryInterface)}})},S=(y,M=[],$=y)=>typeof y=="function"?y.call(...M):$,_=(y,M,$=!0)=>{if(!$){S(y);return}let q=a(M)+5,Q=!1,X=({target:tt})=>{tt===M&&(Q=!0,M.removeEventListener(o,X),S(y))};M.addEventListener(o,X),setTimeout(()=>{Q||l(M)},q)},I=(y,M,$,V)=>{let q=y.length,Q=y.indexOf(M);return Q===-1?!$&&V?y[q-1]:y[0]:(Q+=$?1:-1,V&&(Q=(Q+q)%q),y[Math.max(0,Math.min(Q,q-1))])};t.defineJQueryPlugin=b,t.execute=S,t.executeAfterTransition=_,t.findShadowRoot=h,t.getElement=f,t.getNextActiveElement=I,t.getTransitionDurationFromElement=a,t.getUID=s,t.getjQuery=w,t.isDisabled=u,t.isElement=c,t.isRTL=x,t.isVisible=p,t.noop=g,t.onDOMContentLoaded=v,t.parseSelector=n,t.reflow=d,t.toType=i,t.triggerTransitionEnd=l,Object.defineProperty(t,Symbol.toStringTag,{value:"Module"})})});var Tl=_e((Pl,$l)=>{(function(t,e){typeof Pl=="object"&&typeof $l<"u"?$l.exports=e(eo()):typeof define=="function"&&define.amd?define(["../util/index"],e):(t=typeof globalThis<"u"?globalThis:t||self,t.EventHandler=e(t.Index))})(Pl,function(t){"use strict";let e=/[^.]*(?=\..*)\.|.*/,r=/\..*/,o=/::\d+$/,n={},i=1,s={mouseenter:"mouseover",mouseleave:"mouseout"},a=new Set(["click","dblclick","mouseup","mousedown","contextmenu","mousewheel","DOMMouseScroll","mouseover","mouseout","mousemove","selectstart","selectend","keydown","keypress","keyup","orientationchange","touchstart","touchmove","touchend","touchcancel","pointerdown","pointermove","pointerup","pointerleave","pointercancel","gesturestart","gesturechange","gestureend","focus","blur","change","reset","select","submit","focusin","focusout","load","unload","beforeunload","resize","move","DOMContentLoaded","readystatechange","error","abort","scroll"]);function l(b,S){return S&&`${S}::${i++}`||b.uidEvent||i++}function c(b){let S=l(b);return b.uidEvent=S,n[S]=n[S]||{},n[S]}function f(b,S){return function _(I){return x(I,{delegateTarget:b}),_.oneOff&&v.off(b,I.type,S),S.apply(b,[I])}}function p(b,S,_){return function I(y){let M=b.querySelectorAll(S);for(let{target:$}=y;$&&$!==this;$=$.parentNode)for(let V of M)if(V===$)return x(y,{delegateTarget:$}),I.oneOff&&v.off(b,y.type,S,_),_.apply($,[y])}}function u(b,S,_=null){return Object.values(b).find(I=>I.callable===S&&I.delegationSelector===_)}function h(b,S,_){let I=typeof S=="string",y=I?_:S||_,M=m(b);return a.has(M)||(M=b),[I,y,M]}function g(b,S,_,I,y){if(typeof S!="string"||!b)return;let[M,$,V]=h(S,_,I);S in s&&($=(T=>function(L){if(!L.relatedTarget||L.relatedTarget!==L.delegateTarget&&!L.delegateTarget.contains(L.relatedTarget))return T.call(this,L)})($));let q=c(b),Q=q[V]||(q[V]={}),X=u(Q,$,M?_:null);if(X){X.oneOff=X.oneOff&&y;return}let tt=l($,S.replace(e,"")),D=M?p(b,_,$):f(b,$);D.delegationSelector=M?_:null,D.callable=$,D.oneOff=y,D.uidEvent=tt,Q[tt]=D,b.addEventListener(V,D,M)}function d(b,S,_,I,y){let M=u(S[_],I,y);M&&(b.removeEventListener(_,M,!!y),delete S[_][M.uidEvent])}function w(b,S,_,I){let y=S[_]||{};for(let[M,$]of Object.entries(y))M.includes(I)&&d(b,S,_,$.callable,$.delegationSelector)}function m(b){return b=b.replace(r,""),s[b]||b}let v={on(b,S,_,I){g(b,S,_,I,!1)},one(b,S,_,I){g(b,S,_,I,!0)},off(b,S,_,I){if(typeof S!="string"||!b)return;let[y,M,$]=h(S,_,I),V=$!==S,q=c(b),Q=q[$]||{},X=S.startsWith(".");if(typeof M<"u"){if(!Object.keys(Q).length)return;d(b,q,$,M,y?_:null);return}if(X)for(let tt of Object.keys(q))w(b,q,tt,S.slice(1));for(let[tt,D]of Object.entries(Q)){let A=tt.replace(o,"");(!V||S.includes(A))&&d(b,q,$,D.callable,D.delegationSelector)}},trigger(b,S,_){if(typeof S!="string"||!b)return null;let I=t.getjQuery(),y=m(S),M=S!==y,$=null,V=!0,q=!0,Q=!1;M&&I&&($=I.Event(S,_),I(b).trigger($),V=!$.isPropagationStopped(),q=!$.isImmediatePropagationStopped(),Q=$.isDefaultPrevented());let X=x(new Event(S,{bubbles:V,cancelable:!0}),_);return Q&&X.preventDefault(),q&&b.dispatchEvent(X),X.defaultPrevented&&$&&$.preventDefault(),X}};function x(b,S={}){for(let[_,I]of Object.entries(S))try{b[_]=I}catch{Object.defineProperty(b,_,{configurable:!0,get(){return I}})}return b}return v})});var Jm=_e((Ol,_l)=>{(function(t,e){typeof Ol=="object"&&typeof _l<"u"?_l.exports=e():typeof define=="function"&&define.amd?define(e):(t=typeof globalThis<"u"?globalThis:t||self,t.Manipulator=e())})(Ol,function(){"use strict";function t(o){if(o==="true")return!0;if(o==="false")return!1;if(o===Number(o).toString())return Number(o);if(o===""||o==="null")return null;if(typeof o!="string")return o;try{return JSON.parse(decodeURIComponent(o))}catch{return o}}function e(o){return o.replace(/[A-Z]/g,n=>`-${n.toLowerCase()}`)}return{setDataAttribute(o,n,i){o.setAttribute(`data-bs-${e(n)}`,i)},removeDataAttribute(o,n){o.removeAttribute(`data-bs-${e(n)}`)},getDataAttributes(o){if(!o)return{};let n={},i=Object.keys(o.dataset).filter(s=>s.startsWith("bs")&&!s.startsWith("bsConfig"));for(let s of i){let a=s.replace(/^bs/,"");a=a.charAt(0).toLowerCase()+a.slice(1),n[a]=t(o.dataset[s])}return n},getDataAttribute(o,n){return t(o.getAttribute(`data-bs-${e(n)}`))}}})});var tg=_e((Dl,zl)=>{(function(t,e){typeof Dl=="object"&&typeof zl<"u"?zl.exports=e(Jm(),eo()):typeof define=="function"&&define.amd?define(["../dom/manipulator","./index"],e):(t=typeof globalThis<"u"?globalThis:t||self,t.Config=e(t.Manipulator,t.Index))})(Dl,function(t,e){"use strict";class r{static get Default(){return{}}static get DefaultType(){return{}}static get NAME(){throw new Error('You have to implement the static method "NAME", for each component!')}_getConfig(n){return n=this._mergeConfigObj(n),n=this._configAfterMerge(n),this._typeCheckConfig(n),n}_configAfterMerge(n){return n}_mergeConfigObj(n,i){let s=e.isElement(i)?t.getDataAttribute(i,"config"):{};return{...this.constructor.Default,...typeof s=="object"?s:{},...e.isElement(i)?t.getDataAttributes(i):{},...typeof n=="object"?n:{}}}_typeCheckConfig(n,i=this.constructor.DefaultType){for(let[s,a]of Object.entries(i)){let l=n[s],c=e.isElement(l)?"element":e.toType(l);if(!new RegExp(a).test(c))throw new TypeError(`${this.constructor.NAME.toUpperCase()}: Option "${s}" provided type "${c}" but expected type "${a}".`)}}}return r})});var eg=_e((Rl,Il)=>{(function(t,e){typeof Rl=="object"&&typeof Il<"u"?Il.exports=e(Qm(),Tl(),tg(),eo()):typeof define=="function"&&define.amd?define(["./dom/data","./dom/event-handler","./util/config","./util/index"],e):(t=typeof globalThis<"u"?globalThis:t||self,t.BaseComponent=e(t.Data,t.EventHandler,t.Config,t.Index))})(Rl,function(t,e,r,o){"use strict";let n="5.3.9";class i extends r{constructor(a,l){super(),a=o.getElement(a),a&&(this._element=a,this._config=this._getConfig(l),t.set(this._element,this.constructor.DATA_KEY,this))}dispose(){t.remove(this._element,this.constructor.DATA_KEY),e.off(this._element,this.constructor.EVENT_KEY);for(let a of Object.getOwnPropertyNames(this))this[a]=null}_queueCallback(a,l,c=!0){o.executeAfterTransition(a,l,c)}_getConfig(a){return a=this._mergeConfigObj(a,this._element),a=this._configAfterMerge(a),this._typeCheckConfig(a),a}static getInstance(a){return t.get(o.getElement(a),this.DATA_KEY)}static getOrCreateInstance(a,l={}){return this.getInstance(a)||new this(a,typeof l=="object"?l:null)}static get VERSION(){return n}static get DATA_KEY(){return`bs.${this.NAME}`}static get EVENT_KEY(){return`.${this.DATA_KEY}`}static eventName(a){return`${a}${this.EVENT_KEY}`}}return i})});var rg=_e((Fl,Nl)=>{(function(t,e){typeof Fl=="object"&&typeof Nl<"u"?Nl.exports=e(eo()):typeof define=="function"&&define.amd?define(["../util/index"],e):(t=typeof globalThis<"u"?globalThis:t||self,t.SelectorEngine=e(t.Index))})(Fl,function(t){"use strict";let e=o=>{let n=o.getAttribute("data-bs-target");if(!n||n==="#"){let i=o.getAttribute("href");if(!i||!i.includes("#")&&!i.startsWith("."))return null;i.includes("#")&&!i.startsWith("#")&&(i=`#${i.split("#")[1]}`),n=i&&i!=="#"?i.trim():null}return n?n.split(",").map(i=>t.parseSelector(i)).join(","):null},r={find(o,n=document.documentElement){return[].concat(...Element.prototype.querySelectorAll.call(n,o))},findOne(o,n=document.documentElement){return Element.prototype.querySelector.call(n,o)},children(o,n){return[].concat(...o.children).filter(i=>i.matches(n))},parents(o,n){let i=[],s=o.parentNode.closest(n);for(;s;)i.push(s),s=s.parentNode.closest(n);return i},prev(o,n){let i=o.previousElementSibling;for(;i;){if(i.matches(n))return[i];i=i.previousElementSibling}return[]},next(o,n){let i=o.nextElementSibling;for(;i;){if(i.matches(n))return[i];i=i.nextElementSibling}return[]},focusableChildren(o){let n=["a","button","input","textarea","select","details","[tabindex]",'[contenteditable="true"]'].map(i=>`${i}:not([tabindex^="-"])`).join(",");return this.find(n,o).filter(i=>!t.isDisabled(i)&&t.isVisible(i))},getSelectorFromElement(o){let n=e(o);return n&&r.findOne(n)?n:null},getElementFromSelector(o){let n=e(o);return n?r.findOne(n):null},getMultipleElementsFromSelector(o){let n=e(o);return n?r.find(n):[]}};return r})});var og=_e((Bl,Vl)=>{(function(t,e){typeof Bl=="object"&&typeof Vl<"u"?Vl.exports=e(eg(),Tl(),rg(),eo()):typeof define=="function"&&define.amd?define(["./base-component","./dom/event-handler","./dom/selector-engine","./util/index"],e):(t=typeof globalThis<"u"?globalThis:t||self,t.Tab=e(t.BaseComponent,t.EventHandler,t.SelectorEngine,t.Index))})(Bl,function(t,e,r,o){"use strict";let n="tab",s=".bs.tab",a=`hide${s}`,l=`hidden${s}`,c=`show${s}`,f=`shown${s}`,p=`click${s}`,u=`keydown${s}`,h=`load${s}`,g="ArrowLeft",d="ArrowRight",w="ArrowUp",m="ArrowDown",v="Home",x="End",b="active",S="fade",_="show",I="dropdown",y=".dropdown-toggle",M=".dropdown-menu",$=`:not(${y})`,V='.list-group, .nav, [role="tablist"]',q=".nav-item, .list-group-item",Q=`.nav-link${$}, .list-group-item${$}, [role="tab"]${$}`,X='[data-bs-toggle="tab"], [data-bs-toggle="pill"], [data-bs-toggle="list"]',tt=`${Q}, ${X}`,D=`.${b}[data-bs-toggle="tab"], .${b}[data-bs-toggle="pill"], .${b}[data-bs-toggle="list"]`;class A extends t{constructor(L){super(L),this._parent=this._element.closest(V),this._parent&&(this._setInitialAttributes(this._parent,this._getChildren()),e.on(this._element,u,z=>this._keydown(z)))}static get NAME(){return n}show(){let L=this._element;if(this._elemIsActive(L))return;let z=this._getActiveElem(),B=z?e.trigger(z,a,{relatedTarget:L}):null;e.trigger(L,c,{relatedTarget:z}).defaultPrevented||B&&B.defaultPrevented||(this._deactivate(z,L),this._activate(L,z))}_activate(L,z){if(!L)return;L.classList.add(b),this._activate(r.getElementFromSelector(L));let B=()=>{if(L.getAttribute("role")!=="tab"){L.classList.add(_);return}L.removeAttribute("tabindex"),L.setAttribute("aria-selected",!0),this._toggleDropDown(L,!0),e.trigger(L,f,{relatedTarget:z})};this._queueCallback(B,L,L.classList.contains(S))}_deactivate(L,z){if(!L)return;L.classList.remove(b),L.blur(),this._deactivate(r.getElementFromSelector(L));let B=()=>{if(L.getAttribute("role")!=="tab"){L.classList.remove(_);return}L.setAttribute("aria-selected",!1),L.setAttribute("tabindex","-1"),this._toggleDropDown(L,!1),e.trigger(L,l,{relatedTarget:z})};this._queueCallback(B,L,L.classList.contains(S))}_keydown(L){if(![g,d,w,m,v,x].includes(L.key))return;L.stopPropagation(),L.preventDefault();let z=this._getChildren().filter(Z=>!o.isDisabled(Z)),B;if([v,x].includes(L.key))B=z[L.key===v?0:z.length-1];else{let Z=[d,m].includes(L.key);B=o.getNextActiveElement(z,L.target,Z,!0)}B&&(B.focus({preventScroll:!0}),A.getOrCreateInstance(B).show())}_getChildren(){return r.find(tt,this._parent)}_getActiveElem(){return this._getChildren().find(L=>this._elemIsActive(L))||null}_setInitialAttributes(L,z){this._setAttributeIfNotExists(L,"role","tablist");for(let B of z)this._setInitialAttributesOnChild(B)}_setInitialAttributesOnChild(L){L=this._getInnerElement(L);let z=this._elemIsActive(L),B=this._getOuterElement(L);L.setAttribute("aria-selected",z),B!==L&&this._setAttributeIfNotExists(B,"role","presentation"),z||L.setAttribute("tabindex","-1"),this._setAttributeIfNotExists(L,"role","tab"),this._setInitialAttributesOnTargetPanel(L)}_setInitialAttributesOnTargetPanel(L){let z=r.getElementFromSelector(L);z&&(this._setAttributeIfNotExists(z,"role","tabpanel"),L.id&&this._setAttributeIfNotExists(z,"aria-labelledby",`${L.id}`))}_toggleDropDown(L,z){let B=this._getOuterElement(L);if(!B.classList.contains(I))return;let Z=(J,it)=>{let pt=r.findOne(J,B);pt&&pt.classList.toggle(it,z)};Z(y,b),Z(M,_),B.setAttribute("aria-expanded",z)}_setAttributeIfNotExists(L,z,B){L.hasAttribute(z)||L.setAttribute(z,B)}_elemIsActive(L){return L.classList.contains(b)}_getInnerElement(L){return L.matches(tt)?L:r.findOne(tt,L)}_getOuterElement(L){return L.closest(q)||L}static jQueryInterface(L){return this.each(function(){let z=A.getOrCreateInstance(this);if(typeof L=="string"){if(z[L]===void 0||L.startsWith("_")||L==="constructor")throw new TypeError(`No method named "${L}"`);z[L]()}})}}return e.on(document,p,X,function(T){["A","AREA"].includes(this.tagName)&&T.preventDefault(),!o.isDisabled(this)&&A.getOrCreateInstance(this).show()}),e.on(window,h,()=>{for(let T of r.find(D))A.getOrCreateInstance(T)}),o.defineJQueryPlugin(A),A})});var Cr=new Map,Yo=class extends HTMLElement{static observedAttributes=["src"];src=null;attributeChangedCallback(e,r,o){e==="src"&&(this.src=o,this.unregisterPageScriptElement(r),this.registerPageScriptElement(o))}disconnectedCallback(){this.unregisterPageScriptElement(this.src)}registerPageScriptElement(e){if(!e)throw new Error('Must provide a non-empty value for the "src" attribute.');let r=Cr.get(e);r?r.referenceCount++:(r={referenceCount:1,module:null},Cr.set(e,r),this.initializePageScriptModule(e,r))}unregisterPageScriptElement(e){if(!e)return;let r=Cr.get(e);r&&r.referenceCount--}async initializePageScriptModule(e,r){e.startsWith("./")&&(e=new URL(e.substring(2),document.baseURI).toString());let o=await import(e);r.referenceCount<=0||(r.module=o,o.onLoad?.(),o.onUpdate?.())}};function jl(){for(let[t,{module:e,referenceCount:r}]of Cr)r<=0&&(e?.onDispose?.(),Cr.delete(t));for(let{module:t}of Cr.values())t?.onUpdate?.()}var Xo=globalThis,Go=Xo.ShadowRoot&&(Xo.ShadyCSS===void 0||Xo.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ji=Symbol(),Ul=new WeakMap,ro=class{constructor(e,r,o){if(this._$cssResult$=!0,o!==Ji)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=r}get styleSheet(){let e=this.o,r=this.t;if(Go&&e===void 0){let o=r!==void 0&&r.length===1;o&&(e=Ul.get(r)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&Ul.set(r,e))}return e}toString(){return this.cssText}},Kl=t=>new ro(typeof t=="string"?t:t+"",void 0,Ji),mt=(t,...e)=>{let r=t.length===1?t[0]:e.reduce((o,n,i)=>o+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+t[i+1],t[0]);return new ro(r,t,Ji)},Yl=(t,e)=>{if(Go)t.adoptedStyleSheets=e.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of e){let o=document.createElement("style"),n=Xo.litNonce;n!==void 0&&o.setAttribute("nonce",n),o.textContent=r.cssText,t.appendChild(o)}},ts=Go?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let r="";for(let o of e.cssRules)r+=o.cssText;return Kl(r)})(t):t;var{is:dg,defineProperty:fg,getOwnPropertyDescriptor:hg,getOwnPropertyNames:pg,getOwnPropertySymbols:mg,getPrototypeOf:gg}=Object,Qo=globalThis,Xl=Qo.trustedTypes,vg=Xl?Xl.emptyScript:"",bg=Qo.reactiveElementPolyfillSupport,oo=(t,e)=>t,no={toAttribute(t,e){switch(e){case Boolean:t=t?vg:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let r=t;switch(e){case Boolean:r=t!==null;break;case Number:r=t===null?null:Number(t);break;case Object:case Array:try{r=JSON.parse(t)}catch{r=null}}return r}},Zo=(t,e)=>!dg(t,e),Gl={attribute:!0,type:String,converter:no,reflect:!1,useDefault:!1,hasChanged:Zo};Symbol.metadata??=Symbol("metadata"),Qo.litPropertyMetadata??=new WeakMap;var be=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,r=Gl){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(e,r),!r.noAccessor){let o=Symbol(),n=this.getPropertyDescriptor(e,o,r);n!==void 0&&fg(this.prototype,e,n)}}static getPropertyDescriptor(e,r,o){let{get:n,set:i}=hg(this.prototype,e)??{get(){return this[r]},set(s){this[r]=s}};return{get:n,set(s){let a=n?.call(this);i?.call(this,s),this.requestUpdate(e,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Gl}static _$Ei(){if(this.hasOwnProperty(oo("elementProperties")))return;let e=gg(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(oo("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(oo("properties"))){let r=this.properties,o=[...pg(r),...mg(r)];for(let n of o)this.createProperty(n,r[n])}let e=this[Symbol.metadata];if(e!==null){let r=litPropertyMetadata.get(e);if(r!==void 0)for(let[o,n]of r)this.elementProperties.set(o,n)}this._$Eh=new Map;for(let[r,o]of this.elementProperties){let n=this._$Eu(r,o);n!==void 0&&this._$Eh.set(n,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let r=[];if(Array.isArray(e)){let o=new Set(e.flat(1/0).reverse());for(let n of o)r.unshift(ts(n))}else e!==void 0&&r.push(ts(e));return r}static _$Eu(e,r){let o=r.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,r=this.constructor.elementProperties;for(let o of r.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Yl(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,r,o){this._$AK(e,o)}_$ET(e,r){let o=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,o);if(n!==void 0&&o.reflect===!0){let i=(o.converter?.toAttribute!==void 0?o.converter:no).toAttribute(r,o.type);this._$Em=e,i==null?this.removeAttribute(n):this.setAttribute(n,i),this._$Em=null}}_$AK(e,r){let o=this.constructor,n=o._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let i=o.getPropertyOptions(n),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:no;this._$Em=n;let a=s.fromAttribute(r,i.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(e,r,o,n=!1,i){if(e!==void 0){let s=this.constructor;if(n===!1&&(i=this[e]),o??=s.getPropertyOptions(e),!((o.hasChanged??Zo)(i,r)||o.useDefault&&o.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,o))))return;this.C(e,r,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,r,{useDefault:o,reflect:n,wrapped:i},s){o&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??r??this[e]),i!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(r=void 0),this._$AL.set(e,r)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,i]of this._$Ep)this[n]=i;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[n,i]of o){let{wrapped:s}=i,a=this[n];s!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,i,a)}}let e=!1,r=this._$AL;try{e=this.shouldUpdate(r),e?(this.willUpdate(r),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(r)):this._$EM()}catch(o){throw e=!1,this._$EM(),o}e&&this._$AE(r)}willUpdate(e){}_$AE(e){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(r=>this._$ET(r,this[r])),this._$EM()}updated(e){}firstUpdated(e){}};be.elementStyles=[],be.shadowRootOptions={mode:"open"},be[oo("elementProperties")]=new Map,be[oo("finalized")]=new Map,bg?.({ReactiveElement:be}),(Qo.reactiveElementVersions??=[]).push("2.1.2");var rs=globalThis,Ql=t=>t,Jo=rs.trustedTypes,Zl=Jo?Jo.createPolicy("lit-html",{createHTML:t=>t}):void 0,os="$lit$",we=`lit$${Math.random().toFixed(9).slice(2)}$`,ns="?"+we,wg=`<${ns}>`,Qe=document,so=()=>Qe.createComment(""),ao=t=>t===null||typeof t!="object"&&typeof t!="function",is=Array.isArray,nc=t=>is(t)||typeof t?.[Symbol.iterator]=="function",es=`[ 	
\f\r]`,io=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Jl=/-->/g,tc=/>/g,Xe=RegExp(`>|${es}(?:([^\\s"'>=/]+)(${es}*=${es}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ec=/'/g,rc=/"/g,ic=/^(?:script|style|textarea|title)$/i,ss=t=>(e,...r)=>({_$litType$:t,strings:e,values:r}),ft=ss(1),sc=ss(2),ac=ss(3),xt=Symbol.for("lit-noChange"),ht=Symbol.for("lit-nothing"),oc=new WeakMap,Ge=Qe.createTreeWalker(Qe,129);function lc(t,e){if(!is(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Zl!==void 0?Zl.createHTML(e):e}var cc=(t,e)=>{let r=t.length-1,o=[],n,i=e===2?"<svg>":e===3?"<math>":"",s=io;for(let a=0;a<r;a++){let l=t[a],c,f,p=-1,u=0;for(;u<l.length&&(s.lastIndex=u,f=s.exec(l),f!==null);)u=s.lastIndex,s===io?f[1]==="!--"?s=Jl:f[1]!==void 0?s=tc:f[2]!==void 0?(ic.test(f[2])&&(n=RegExp("</"+f[2],"g")),s=Xe):f[3]!==void 0&&(s=Xe):s===Xe?f[0]===">"?(s=n??io,p=-1):f[1]===void 0?p=-2:(p=s.lastIndex-f[2].length,c=f[1],s=f[3]===void 0?Xe:f[3]==='"'?rc:ec):s===rc||s===ec?s=Xe:s===Jl||s===tc?s=io:(s=Xe,n=void 0);let h=s===Xe&&t[a+1].startsWith("/>")?" ":"";i+=s===io?l+wg:p>=0?(o.push(c),l.slice(0,p)+os+l.slice(p)+we+h):l+we+(p===-2?a:h)}return[lc(t,i+(t[r]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]},lo=class t{constructor({strings:e,_$litType$:r},o){let n;this.parts=[];let i=0,s=0,a=e.length-1,l=this.parts,[c,f]=cc(e,r);if(this.el=t.createElement(c,o),Ge.currentNode=this.el.content,r===2||r===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=Ge.nextNode())!==null&&l.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(let p of n.getAttributeNames())if(p.endsWith(os)){let u=f[s++],h=n.getAttribute(p).split(we),g=/([.?@])?(.*)/.exec(u);l.push({type:1,index:i,name:g[2],strings:h,ctor:g[1]==="."?en:g[1]==="?"?rn:g[1]==="@"?on:Je}),n.removeAttribute(p)}else p.startsWith(we)&&(l.push({type:6,index:i}),n.removeAttribute(p));if(ic.test(n.tagName)){let p=n.textContent.split(we),u=p.length-1;if(u>0){n.textContent=Jo?Jo.emptyScript:"";for(let h=0;h<u;h++)n.append(p[h],so()),Ge.nextNode(),l.push({type:2,index:++i});n.append(p[u],so())}}}else if(n.nodeType===8)if(n.data===ns)l.push({type:2,index:i});else{let p=-1;for(;(p=n.data.indexOf(we,p+1))!==-1;)l.push({type:7,index:i}),p+=we.length-1}i++}}static createElement(e,r){let o=Qe.createElement("template");return o.innerHTML=e,o}};function Ze(t,e,r=t,o){if(e===xt)return e;let n=o!==void 0?r._$Co?.[o]:r._$Cl,i=ao(e)?void 0:e._$litDirective$;return n?.constructor!==i&&(n?._$AO?.(!1),i===void 0?n=void 0:(n=new i(t),n._$AT(t,r,o)),o!==void 0?(r._$Co??=[])[o]=n:r._$Cl=n),n!==void 0&&(e=Ze(t,n._$AS(t,e.values),n,o)),e}var tn=class{constructor(e,r){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:r},parts:o}=this._$AD,n=(e?.creationScope??Qe).importNode(r,!0);Ge.currentNode=n;let i=Ge.nextNode(),s=0,a=0,l=o[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new Sr(i,i.nextSibling,this,e):l.type===1?c=new l.ctor(i,l.name,l.strings,this,e):l.type===6&&(c=new nn(i,this,e)),this._$AV.push(c),l=o[++a]}s!==l?.index&&(i=Ge.nextNode(),s++)}return Ge.currentNode=Qe,n}p(e){let r=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,r),r+=o.strings.length-2):o._$AI(e[r])),r++}},Sr=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,r,o,n){this.type=2,this._$AH=ht,this._$AN=void 0,this._$AA=e,this._$AB=r,this._$AM=o,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,r=this._$AM;return r!==void 0&&e?.nodeType===11&&(e=r.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,r=this){e=Ze(this,e,r),ao(e)?e===ht||e==null||e===""?(this._$AH!==ht&&this._$AR(),this._$AH=ht):e!==this._$AH&&e!==xt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):nc(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==ht&&ao(this._$AH)?this._$AA.nextSibling.data=e:this.T(Qe.createTextNode(e)),this._$AH=e}$(e){let{values:r,_$litType$:o}=e,n=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=lo.createElement(lc(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===n)this._$AH.p(r);else{let i=new tn(n,this),s=i.u(this.options);i.p(r),this.T(s),this._$AH=i}}_$AC(e){let r=oc.get(e.strings);return r===void 0&&oc.set(e.strings,r=new lo(e)),r}k(e){is(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,o,n=0;for(let i of e)n===r.length?r.push(o=new t(this.O(so()),this.O(so()),this,this.options)):o=r[n],o._$AI(i),n++;n<r.length&&(this._$AR(o&&o._$AB.nextSibling,n),r.length=n)}_$AR(e=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);e!==this._$AB;){let o=Ql(e).nextSibling;Ql(e).remove(),e=o}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Je=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,r,o,n,i){this.type=1,this._$AH=ht,this._$AN=void 0,this.element=e,this.name=r,this._$AM=n,this.options=i,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=ht}_$AI(e,r=this,o,n){let i=this.strings,s=!1;if(i===void 0)e=Ze(this,e,r,0),s=!ao(e)||e!==this._$AH&&e!==xt,s&&(this._$AH=e);else{let a=e,l,c;for(e=i[0],l=0;l<i.length-1;l++)c=Ze(this,a[o+l],r,l),c===xt&&(c=this._$AH[l]),s||=!ao(c)||c!==this._$AH[l],c===ht?e=ht:e!==ht&&(e+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!n&&this.j(e)}j(e){e===ht?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},en=class extends Je{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===ht?void 0:e}},rn=class extends Je{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==ht)}},on=class extends Je{constructor(e,r,o,n,i){super(e,r,o,n,i),this.type=5}_$AI(e,r=this){if((e=Ze(this,e,r,0)??ht)===xt)return;let o=this._$AH,n=e===ht&&o!==ht||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,i=e!==ht&&(o===ht||n);n&&this.element.removeEventListener(this.name,this,o),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},nn=class{constructor(e,r,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=r,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){Ze(this,e)}},uc={M:os,P:we,A:ns,C:1,L:cc,R:tn,D:nc,V:Ze,I:Sr,H:Je,N:rn,U:on,B:en,F:nn},yg=rs.litHtmlPolyfillSupport;yg?.(lo,Sr),(rs.litHtmlVersions??=[]).push("3.3.3");var dc=(t,e,r)=>{let o=r?.renderBefore??e,n=o._$litPart$;if(n===void 0){let i=r?.renderBefore??null;o._$litPart$=n=new Sr(e.insertBefore(so(),i),i,void 0,r??{})}return n._$AI(t),n};var as=globalThis,se=class extends be{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=dc(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return xt}};se._$litElement$=!0,se.finalized=!0,as.litElementHydrateSupport?.({LitElement:se});var xg=as.litElementPolyfillSupport;xg?.({LitElement:se});(as.litElementVersions??=[]).push("4.2.2");var fc=mt`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
  }

  canvas {
    width: 100%;
    height: 100%;
    /* We force a near-instant transition so we can listen for transitionend when the color changes */
    transition: color 1ms;
  }

  span {
    /* We force a near-instant transition so we can listen for transitionend when the color changes */
    transition: color 1ms;
  }
`;var Cg=Object.defineProperty,Sg=Object.getOwnPropertyDescriptor,hc=t=>{throw TypeError(t)},k=(t,e,r,o)=>{for(var n=o>1?void 0:o?Sg(e,r):e,i=t.length-1,s;i>=0;i--)(s=t[i])&&(n=(o?s(e,r,n):s(n))||n);return o&&n&&Cg(e,r,n),n},pc=(t,e,r)=>e.has(t)||hc("Cannot "+r),mc=(t,e,r)=>(pc(t,e,"read from private field"),r?r.call(t):e.get(t)),gc=(t,e,r)=>e.has(t)?hc("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,r),vc=(t,e,r,o)=>(pc(t,e,"write to private field"),o?o.call(t,r):e.set(t,r),r);var Tt=t=>(e,r)=>{r!==void 0?r.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};var kg={attribute:!0,type:String,converter:no,reflect:!1,hasChanged:Zo},Eg=(t=kg,e,r)=>{let{kind:o,metadata:n}=r,i=globalThis.litPropertyMetadata.get(n);if(i===void 0&&globalThis.litPropertyMetadata.set(n,i=new Map),o==="setter"&&((t=Object.create(t)).wrapped=!0),i.set(r.name,t),o==="accessor"){let{name:s}=r;return{set(a){let l=e.get.call(this);e.set.call(this,a),this.requestUpdate(s,l,t,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,t,a),a}}}if(o==="setter"){let{name:s}=r;return function(a){let l=this[s];e.call(this,a),this.requestUpdate(s,l,t,!0,a)}}throw Error("Unsupported decorator location: "+o)};function O(t){return(e,r)=>typeof r=="object"?Eg(t,e,r):((o,n,i)=>{let s=n.hasOwnProperty(i);return n.constructor.createProperty(i,o),s?Object.getOwnPropertyDescriptor(n,i):void 0})(t,e,r)}function yt(t){return O({...t,state:!0,attribute:!1})}function bc(t){return(e,r)=>{let o=typeof e=="function"?e:e[r];Object.assign(o,t)}}var tr=(t,e,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,r),r);function bt(t,e){return(r,o,n)=>{let i=s=>s.renderRoot?.querySelector(t)??null;if(e){let{get:s,set:a}=typeof o=="object"?r:n??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return tr(r,o,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return tr(r,o,{get(){return i(this)}})}}var Ag=mt`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden],
  :host([hidden]) {
    display: none !important;
  }
`,Lg=/;\s+$/;function Mg(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function wc(t){let{property:e,value:r,element:o}=t;if(r){let n=o.getAttribute("style")||"";n&&(n.match(Lg)||(n+=";"),n+=" ");let i=`${e}: ${r}`;return n.includes(i)?void 0:`${n}${i};`}return null}var sn,Dt=class extends se{constructor(){super(),gc(this,sn,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,r)=>{if(this.internals?.states)try{r?this.internals.states.add(e):this.internals.states.delete(e)}catch(o){if(String(o).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw o}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,r]of t.elementProperties)r.default==="inherit"&&r.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${r.initial}`,!0)}static get styles(){let t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Ag,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,r){mc(this,sn)||(this.constructor.elementProperties.forEach((o,n)=>{o.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),vc(this,sn,!0)),super.attributeChangedCallback(t,e,r)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,r)=>{t.has(r)&&this[r]==null&&(this[r]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){let r=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});r.error=e,this.dispatchEvent(r)}throw e}}setStyle(t,e){if(!this.style){let r=wc({property:Mg(t),value:e,element:this});r&&this.setAttribute("style",r);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){let r=wc({property:t,value:e,element:this});r&&this.setAttribute("style",r);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};sn=new WeakMap;k([O()],Dt.prototype,"dir",2);k([O()],Dt.prototype,"lang",2);k([O({type:Boolean,reflect:!0,attribute:"did-ssr"})],Dt.prototype,"didSSR",2);var yc=function(t,e,r){},an=class{static render(e,r,o){yc(e,r,o)}};(function(t){function e(u,h,g,d){var w=t(g,h);w.addData(u),w.make(),d=d||0;var m=w.getModuleCount(),v=w.getModuleCount()+2*d;function x(b,S){return b-=d,S-=d,b<0||b>=m||S<0||S>=m?!1:w.isDark(b,S)}return{text:u,level:h,version:g,moduleCount:v,isDark:x}}function r(u,h,g,d,w){g=Math.max(1,g||1),d=Math.min(40,d||40);for(var m=g;m<=d;m+=1)try{return e(u,h,m,w)}catch{}}function o(u,h,g){g.background&&(h.fillStyle=g.background,h.fillRect(g.left,g.top,g.size,g.size))}function n(u,h,g,d,w,m,v,x,b,S){v?u.moveTo(h+m,g):u.moveTo(h,g);function _(I,y,M,$,V,q,Q){I?(u.lineTo(y+q,M+Q),u.arcTo(y,M,$,V,m)):u.lineTo(y,M)}_(x,d,g,d,w,-m,0),_(b,d,w,h,w,0,-m),_(S,h,w,h,g,m,0),_(v,h,g,d,g,0,m)}function i(u,h,g,d,w,m,v,x,b,S){function _(I,y,M,$){u.moveTo(I+M,y),u.lineTo(I,y),u.lineTo(I,y+$),u.arcTo(I,y,I+M,y,m)}v&&_(h,g,m,m),x&&_(d,g,-m,m),b&&_(d,w,-m,-m),S&&_(h,w,m,-m)}function s(u,h,g,d,w,m,v,x){var b=u.isDark,S=d+m,_=w+m,I=v-1,y=v+1,M=x-1,$=x+1,V=Math.floor(Math.min(.5,Math.max(0,g.radius))*m),q=b(v,x),Q=b(I,M),X=b(I,x),tt=b(I,$),D=b(v,$),A=b(y,$),T=b(y,x),L=b(y,M),z=b(v,M);d=Math.round(d),w=Math.round(w),S=Math.round(S),_=Math.round(_),q?n(h,d,w,S,_,V,!X&&!z,!X&&!D,!T&&!D,!T&&!z):i(h,d,w,S,_,V,X&&z&&Q,X&&D&&tt,T&&D&&A,T&&z&&L)}function a(u,h,g,d){var w=u.moduleCount,m=g.size/w,v=0,x=0;h.beginPath();let b=7+g.quiet;for(v=0;v<w;v+=1)for(x=0;x<w;x+=1)if((x<b&&v<b||x>=w-b&&v<b||x<b&&v>=w-b)===d){var S=g.left+x*m,_=g.top+v*m,I=m;s(u,h,g,S,_,I,v,x)}l(h,g,d),h.fill()}function l(u,h,g){let d=g&&h.cornerFill||h.fill;if(typeof d=="string"){u.fillStyle=d;return}let w=d.type,m=d.position,v=d.colorStops,x;if(w==="linear-gradient"){let b=m.slice(0,4).map(S=>Math.round(S*h.size));x=u.createLinearGradient.apply(u,b)}else if(w==="radial-gradient"){let b=m.slice(0,6).map(S=>Math.round(S*h.size));x=u.createRadialGradient.apply(u,b)}else throw new Error("Unsupported fill");v.forEach(([b,S])=>{x.addColorStop(b,S)}),u.fillStyle=x}function c(u,h,g){if(u=r(g.text,g.ecLevel,g.minVersion,g.maxVersion,g.quiet),!u)return null;var d=h.getContext("2d");return d&&(o(u,d,g),a(u,d,g,!0),a(u,d,g,!1)),h}function f(u,h){var g=document.createElement("canvas");return g.width=h.size,g.height=h.size,c(u,g,h)}var p={minVersion:1,maxVersion:40,ecLevel:"L",left:0,top:0,size:200,fill:"#000",cornerFill:null,background:null,text:"no text",radius:.5,quiet:0,image:null,imageEcCover:.5};yc=function(u,h,g){var d=Object.assign({},p,u);d.minVersion=d.minVersion,d.maxVersion=d.maxVersion,d.ecLevel=d.ecLevel,d.left=d.left,d.top=d.top,d.size=d.size,d.fill=d.fill,d.background=d.background,d.text=d.text,d.radius=d.radius,d.quiet=d.quiet,d.cornerFill=d.cornerFill||d.fill,d.image=d.image,d.imageBackground=d.imageBackground,d.imageEcCover=d.imageEcCover,d.imagePadding=d.imagePadding;var w=r(d.text,d.ecLevel,d.minVersion,d.maxVersion,d.quiet);if(!w)return;g=g||function(){};let m=function(){var v=h;if(h instanceof HTMLCanvasElement){(h.width!==d.size||h.height!==d.size)&&(h.width=d.size,h.height=d.size);let x=h.getContext("2d");x&&x.clearRect(0,0,h.width,h.height),c(w,h,d)}else if(w){let x=f(w,d);x&&(v=x,h.appendChild(v))}return v};if(d.image){let v=new Image;v.onload=function(){if(!w)return;let x=d.imageEcCover??p.imageEcCover,b=w.moduleCount-d.quiet*2,S=d.size/b,_=v.naturalWidth/v.naturalHeight,I=d.size*x;I=Math.min(I,I*_);let y=d.size*x;y=Math.min(y,y/_);let M=b*b-(49*3+25),$={L:.07,M:.15,Q:.25,H:.3}[d.ecLevel]*x*M|0;var V=Math.min(b,Math.sqrt($*_)|0,I),q=V/_|0;q>b&&(q=b,V=q*_|0),q=Math.min(q,y);let Q=w.moduleCount/2-V/2|0,X=w.moduleCount/2-q/2|0,tt=w.isDark;w.isDark=function(C,E){return Q<=E&&E<Q+V&&X<=C&&C<X+q?!1:tt(C,E)};let D=Math.min(V,q*_)-d.quiet,A=Math.min(q,V/_)-d.quiet,T=Q+(V-D)/2-d.quiet,L=X+(q-A)/2-d.quiet,z=T*S,B=L*S,Z=D*S,J=A*S;var it=m();let pt=it.getContext("2d");pt&&(pt.fillStyle=d.imageBackground||"transparent",pt.fillRect(z-4,B-4,Z+8,J+8),pt.drawImage(v,z,B,Z,J)),g()},v.onerror=()=>{m(),g()},v.src=d.image}else m(),g()}})(function(){var t=function(){function e(p,u){var h=236,g=17,d=p,w=o[u],m=null,v=0,x=null,b=new Array,S={},_=function(D,A){v=d*4+17,m=function(T){for(var L=new Array(T),z=0;z<T;z+=1){L[z]=new Array(T);for(var B=0;B<T;B+=1)L[z][B]=null}return L}(v),I(0,0),I(v-7,0),I(0,v-7),$(),M(),q(D,A),d>=7&&V(D),x==null&&(x=tt(d,w,b)),Q(x,A)},I=function(D,A){if(m!=null){for(var T=-1;T<=7;T+=1)if(!(D+T<=-1||v<=D+T))for(var L=-1;L<=7;L+=1)A+L<=-1||v<=A+L||(0<=T&&T<=6&&(L==0||L==6)||0<=L&&L<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=L&&L<=4?m[D+T][A+L]=!0:m[D+T][A+L]=!1)}},y=function(){for(var D=0,A=0,T=0;T<8;T+=1){_(!0,T);var L=i.getLostPoint(S);(T==0||D>L)&&(D=L,A=T)}return A},M=function(){if(m){for(var D=8;D<v-8;D+=1)m[D][6]==null&&(m[D][6]=D%2==0);for(var A=8;A<v-8;A+=1)m[6][A]==null&&(m[6][A]=A%2==0)}},$=function(){if(m)for(var D=i.getPatternPosition(d),A=0;A<D.length;A+=1)for(var T=0;T<D.length;T+=1){var L=D[A],z=D[T];if(m[L][z]==null)for(var B=-2;B<=2;B+=1)for(var Z=-2;Z<=2;Z+=1)m[L+B][z+Z]=B==-2||B==2||Z==-2||Z==2||B==0&&Z==0}},V=function(D){if(m){for(var A=i.getBCHTypeNumber(d),T=0;T<18;T+=1){var L=!D&&(A>>T&1)==1;m[Math.floor(T/3)][T%3+v-8-3]=L}for(var T=0;T<18;T+=1){var L=!D&&(A>>T&1)==1;m[T%3+v-8-3][Math.floor(T/3)]=L}}},q=function(D,A){var T=w<<3|A,L=i.getBCHTypeInfo(T);if(m){for(var z=0;z<15;z+=1){let B=!D&&(L>>z&1)==1;m[z<6?z:z<8?z+1:v-15+z][8]=B,m[8][z<8?v-z-1:z<9?15-z:14-z]=B}m[v-8][8]=!D}},Q=function(D,A){for(var T=-1,L=v-1,z=7,B=0,Z=i.getMaskFunction(A),J=v-1;J>0;J-=2)for(J==6&&(J-=1);;){for(var it=0;it<2;it+=1)if(m&&m[L][J-it]==null){var pt=!1;B<D.length&&(pt=(D[B]>>>z&1)==1);var C=Z(L,J-it);C&&(pt=!pt),m[L][J-it]=pt,z-=1,z==-1&&(B+=1,z=7)}if(L+=T,L<0||v<=L){L-=T,T=-T;break}}},X=function(D,A){for(var T=0,L=0,z=0,B=new Array(A.length),Z=new Array(A.length),J=0;J<A.length;J+=1){var it=A[J].dataCount,pt=A[J].totalCount-it;L=Math.max(L,it),z=Math.max(z,pt),B[J]=new Array(it);for(var C=0;C<B[J].length;C+=1)B[J][C]=255&D.getBuffer()[C+T];T+=it;var E=i.getErrorCorrectPolynomial(pt),R=a(B[J],E.getLength()-1),F=R.mod(E);Z[J]=new Array(E.getLength()-1);for(var C=0;C<Z[J].length;C+=1){var j=C+F.getLength()-Z[J].length;Z[J][C]=j>=0?F.getAt(j):0}}for(var U=0,C=0;C<A.length;C+=1)U+=A[C].totalCount;for(var P=new Array(U),N=0,C=0;C<L;C+=1)for(var J=0;J<A.length;J+=1)C<B[J].length&&(P[N]=B[J][C],N+=1);for(var C=0;C<z;C+=1)for(var J=0;J<A.length;J+=1)C<Z[J].length&&(P[N]=Z[J][C],N+=1);return P},tt=function(D,A,T){for(var L=l.getRSBlocks(D,A),z=c(),B=0;B<T.length;B+=1){var Z=T[B];z.put(Z.getMode(),4),z.put(Z.getLength(),i.getLengthInBits(Z.getMode(),D)),Z.write(z)}for(var J=0,B=0;B<L.length;B+=1)J+=L[B].dataCount;if(z.getLengthInBits()>J*8)throw new Error("code length overflow. ("+z.getLengthInBits()+">"+J*8+")");for(z.getLengthInBits()+4<=J*8&&z.put(0,4);z.getLengthInBits()%8!=0;)z.putBit(!1);for(;!(z.getLengthInBits()>=J*8||(z.put(h,8),z.getLengthInBits()>=J*8));)z.put(g,8);return X(z,L)};return S.addData=function(D){var A=f(D);b.push(A),x=null},S.isDark=function(D,A){if(!m)throw new Error("_modules is null");if(D<0||v<=D||A<0||v<=A)throw new Error(D+","+A);return m[D][A]},S.getModuleCount=function(){return v},S.make=function(){_(!1,y())},S}e.stringToBytes=function(p){return new TextEncoder().encode(p)};var r={MODE_8BIT_BYTE:4},o={L:1,M:0,Q:3,H:2},n={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=function(){var p=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],u=1335,h=7973,g=21522,d={},w=function(m){for(var v=0;m!=0;)v+=1,m>>>=1;return v};return d.getBCHTypeInfo=function(m){for(var v=m<<10;w(v)-w(u)>=0;)v^=u<<w(v)-w(u);return(m<<10|v)^g},d.getBCHTypeNumber=function(m){for(var v=m<<12;w(v)-w(h)>=0;)v^=h<<w(v)-w(h);return m<<12|v},d.getPatternPosition=function(m){return p[m-1]},d.getMaskFunction=function(m){switch(m){case n.PATTERN000:return function(v,x){return(v+x)%2==0};case n.PATTERN001:return function(v,x){return v%2==0};case n.PATTERN010:return function(v,x){return x%3==0};case n.PATTERN011:return function(v,x){return(v+x)%3==0};case n.PATTERN100:return function(v,x){return(Math.floor(v/2)+Math.floor(x/3))%2==0};case n.PATTERN101:return function(v,x){return v*x%2+v*x%3==0};case n.PATTERN110:return function(v,x){return(v*x%2+v*x%3)%2==0};case n.PATTERN111:return function(v,x){return(v*x%3+(v+x)%2)%2==0};default:throw new Error("bad maskPattern:"+m)}},d.getErrorCorrectPolynomial=function(m){for(var v=a([1],0),x=0;x<m;x+=1)v=v.multiply(a([1,s.gexp(x)],0));return v},d.getLengthInBits=function(m,v){if(m!=r.MODE_8BIT_BYTE||v<1||v>40)throw new Error("mode: "+m+"; type: "+v);return v<10?8:16},d.getLostPoint=function(m){for(var v=m.getModuleCount(),x=0,b=0;b<v;b+=1)for(var S=0;S<v;S+=1){for(var _=0,I=m.isDark(b,S),y=-1;y<=1;y+=1)if(!(b+y<0||v<=b+y))for(var M=-1;M<=1;M+=1)S+M<0||v<=S+M||y==0&&M==0||I==m.isDark(b+y,S+M)&&(_+=1);_>5&&(x+=3+_-5)}for(var b=0;b<v-1;b+=1)for(var S=0;S<v-1;S+=1){var $=0;m.isDark(b,S)&&($+=1),m.isDark(b+1,S)&&($+=1),m.isDark(b,S+1)&&($+=1),m.isDark(b+1,S+1)&&($+=1),($==0||$==4)&&(x+=3)}for(var b=0;b<v;b+=1)for(var S=0;S<v-6;S+=1)m.isDark(b,S)&&!m.isDark(b,S+1)&&m.isDark(b,S+2)&&m.isDark(b,S+3)&&m.isDark(b,S+4)&&!m.isDark(b,S+5)&&m.isDark(b,S+6)&&(x+=40);for(var S=0;S<v;S+=1)for(var b=0;b<v-6;b+=1)m.isDark(b,S)&&!m.isDark(b+1,S)&&m.isDark(b+2,S)&&m.isDark(b+3,S)&&m.isDark(b+4,S)&&!m.isDark(b+5,S)&&m.isDark(b+6,S)&&(x+=40);for(var V=0,S=0;S<v;S+=1)for(var b=0;b<v;b+=1)m.isDark(b,S)&&(V+=1);var q=Math.abs(100*V/v/v-50)/5;return x+=q*10,x},d}(),s=function(){for(var p=new Array(256),u=new Array(256),h=0;h<8;h+=1)u[h]=1<<h;for(var h=8;h<256;h+=1)u[h]=u[h-4]^u[h-5]^u[h-6]^u[h-8];for(var h=0;h<255;h+=1)p[u[h]]=h;var g={};return g.glog=function(d){if(d<1)throw new Error("glog("+d+")");return p[d]},g.gexp=function(d){for(;d<0;)d+=255;for(;d>=256;)d-=255;return u[d]},g}();function a(p,u){if(typeof p.length>"u")throw new Error(p.length+"/"+u);var h=function(){for(var d=0;d<p.length&&p[d]==0;)d+=1;for(var w=new Array(p.length-d+u),m=0;m<p.length-d;m+=1)w[m]=p[m+d];return w}(),g={};return g.getAt=function(d){return h[d]},g.getLength=function(){return h.length},g.multiply=function(d){for(var w=new Array(g.getLength()+d.getLength()-1),m=0;m<g.getLength();m+=1)for(var v=0;v<d.getLength();v+=1)w[m+v]^=s.gexp(s.glog(g.getAt(m))+s.glog(d.getAt(v)));return a(w,0)},g.mod=function(d){if(g.getLength()-d.getLength()<0)return g;for(var w=s.glog(g.getAt(0))-s.glog(d.getAt(0)),m=new Array(g.getLength()),v=0;v<g.getLength();v+=1)m[v]=g.getAt(v);for(var v=0;v<d.getLength();v+=1)m[v]^=s.gexp(s.glog(d.getAt(v))+w);return a(m,0).mod(d)},g}var l=function(){var p=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],u=function(d,w){var m={};return m.totalCount=d,m.dataCount=w,m},h={},g=function(d,w){switch(w){case o.L:return p[(d-1)*4+0];case o.M:return p[(d-1)*4+1];case o.Q:return p[(d-1)*4+2];case o.H:return p[(d-1)*4+3];default:return}};return h.getRSBlocks=function(d,w){var m=g(d,w);if(typeof m>"u")throw new Error("bad rs block @ typeNumber:"+d+"/errorCorrectLevel:"+w);for(var v=m.length/3,x=new Array,b=0;b<v;b+=1)for(var S=m[b*3+0],_=m[b*3+1],I=m[b*3+2],y=0;y<S;y+=1)x.push(u(_,I));return x},h}(),c=function(){var p=new Array,u=0,h={};return h.getBuffer=function(){return p},h.getAt=function(g){var d=Math.floor(g/8);return(p[d]>>>7-g%8&1)==1},h.put=function(g,d){for(var w=0;w<d;w+=1)h.putBit((g>>>d-w-1&1)==1)},h.getLengthInBits=function(){return u},h.putBit=function(g){var d=Math.floor(u/8);p.length<=d&&p.push(0),g&&(p[d]|=128>>>u%8),u+=1},h},f=function(p){var u=r.MODE_8BIT_BYTE,h=e.stringToBytes(p),g={};return g.getMode=function(){return u},g.getLength=function(d){return h.length},g.write=function(d){for(var w=0;w<h.length;w+=1)d.put(h[w],8)},g};return e}();return t}());var zt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Rt=t=>(...e)=>({_$litDirective$:t,values:e}),Wt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,r,o){this._$Ct=e,this._$AM=r,this._$Ci=o}_$AS(e,r){return this.update(e,r)}update(e,r){return this.render(...r)}};var xc="important",Pg=" !"+xc,Xt=Rt(class extends Wt{constructor(t){if(super(t),t.type!==zt.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,r)=>{let o=t[r];return o==null?e:e+`${r=r.includes("-")?r:r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(t,[e]){let{style:r}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let o of this.ft)e[o]==null&&(this.ft.delete(o),o.includes("-")?r.removeProperty(o):r[o]=null);for(let o in e){let n=e[o];if(n!=null){this.ft.add(o);let i=typeof n=="string"&&n.endsWith(Pg);o.includes("-")||i?r.setProperty(o,i?n.slice(0,-11):n,i?xc:""):r[o]=n}}return xt}});var Ft=class extends Dt{constructor(){super(...arguments),this.value="",this.label="",this.size=128,this.fill="",this.background="",this.radius=0,this.errorCorrection="H",this.image=null,this.imageBackground=null,this.imageCoverage=null,this.imagePadding=null,this.computedStyle=null}updated(t){super.updated(t),this.generate()}generate(){if(!this.hasUpdated)return;this.canvas.style.maxWidth=`${this.size}px`,this.canvas.style.maxHeight=`${this.size}px`,this.computedStyle||(this.computedStyle=getComputedStyle(this));let t=this.computedStyle,e=this.shadowRoot?.querySelector("span");e&&(this.spanComputedStyle||(this.spanComputedStyle=getComputedStyle(e))),an.render({text:this.value,radius:this.radius,ecLevel:this.errorCorrection,fill:this.fill||t.color,background:this.background||null,size:this.size*2,image:this.image,imageEcCover:this.imageCoverage,imagePadding:this.imagePadding,imageBackground:this.imageBackground||this.background,cornerFill:this.spanComputedStyle?.color},this.canvas)}render(){return ft`
      <canvas
        part="base qr-code"
        class="qr-code"
        role="img"
        aria-label=${this.label?.length>0?this.label:this.value}
        style=${Xt({maxWidth:`${this.size}px`,maxHeight:`${this.size}px`,minWidth:`${this.size}px`,minHeight:`${this.size}px`})}
        @transitionend=${t=>{t.propertyName==="color"&&this.generate()}}
      >
        <span style="color: var(--corner-color);"></span>
      </canvas>
    `}};Ft.css=fc;k([bt("canvas")],Ft.prototype,"canvas",2);k([O()],Ft.prototype,"value",2);k([O()],Ft.prototype,"label",2);k([O({type:Number})],Ft.prototype,"size",2);k([O()],Ft.prototype,"fill",2);k([O()],Ft.prototype,"background",2);k([O({type:Number})],Ft.prototype,"radius",2);k([O({attribute:"error-correction"})],Ft.prototype,"errorCorrection",2);k([O()],Ft.prototype,"image",2);k([O({attribute:"image-background"})],Ft.prototype,"imageBackground",2);k([O({attribute:"image-coverage",type:Number})],Ft.prototype,"imageCoverage",2);k([O({attribute:"image-padding",type:Number})],Ft.prototype,"imagePadding",2);Ft=k([Tt("wa-qr-code")],Ft);var Cc=mt`
  :host {
    --max-width: 30ch;

    /** These styles are added so we don't interfere in the DOM. */
    display: inline-block;
    position: absolute;

    /** Defaults for inherited CSS properties */
    color: var(--wa-tooltip-content-color);
    font-size: var(--wa-tooltip-font-size);
    line-height: var(--wa-tooltip-line-height);
    text-align: start;
    white-space: normal;
  }

  .tooltip {
    --arrow-size: var(--wa-tooltip-arrow-size);
    --arrow-color: var(--wa-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: 1000;
  }

  .tooltip[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .tooltip[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .tooltip[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .tooltip[placement^='right']::part(popup) {
    transform-origin: left;
  }

  .body {
    display: block;
    width: max-content;
    max-width: var(--max-width);
    border-radius: var(--wa-tooltip-border-radius);
    background-color: var(--wa-tooltip-background-color);
    border: var(--wa-tooltip-border-width) var(--wa-tooltip-border-style) var(--wa-tooltip-border-color);
    padding: 0.25em 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  .tooltip {
    --popup-border-width: var(--wa-tooltip-border-width);

    /* Inset box-shadow, not a border: Safari seams a clip-path edge that runs along a border. */
    &::part(arrow) {
      box-shadow: inset calc(-1 * var(--wa-tooltip-border-width)) calc(-1 * var(--wa-tooltip-border-width)) 0 0
        var(--wa-tooltip-border-color);
    }
  }
`;var Sc=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};var kc=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};var Ec=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};var Ac=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};var Lc=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};var Mc=mt`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`;var ls=new Set,kr=new Map,ye,cs="ltr",us="en",Pc=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Pc){let t=new MutationObserver($c);cs=document.documentElement.dir||"ltr",us=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function co(...t){t.map(e=>{let r=e.$code.toLowerCase();kr.has(r)?kr.set(r,Object.assign(Object.assign({},kr.get(r)),e)):kr.set(r,e),ye||(ye=e)}),$c()}function $c(){Pc&&(cs=document.documentElement.dir||"ltr",us=document.documentElement.lang||navigator.language),[...ls.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var ln=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){ls.add(this.host)}hostDisconnected(){ls.delete(this.host)}dir(){return`${this.host.dir||cs}`.toLowerCase()}lang(){let e=`${this.host.lang||us}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return ye?ye.$code.toLowerCase():"en"}}getTranslationData(e){var r,o;let n;try{n=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=n.language.toLowerCase(),s=(o=(r=n.region)===null||r===void 0?void 0:r.toLowerCase())!==null&&o!==void 0?o:"",a=kr.get(`${i}-${s}`),l=kr.get(i);return{locale:n,language:i,region:s,primary:a,secondary:l}}exists(e,r){var o;let{primary:n,secondary:i}=this.getTranslationData((o=r.lang)!==null&&o!==void 0?o:this.lang());return r=Object.assign({includeFallback:!1},r),!!(n&&n[e]||i&&i[e]||r.includeFallback&&ye&&ye[e])}term(e,...r){let{primary:o,secondary:n}=this.getTranslationData(this.lang()),i;if(o&&o[e])i=o[e];else if(n&&n[e])i=n[e];else if(ye&&ye[e])i=ye[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof i=="function"?i(...r):i}date(e,r){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),r).format(e)}number(e,r){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),r).format(e)}relativeTime(e,r,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(e,r)}};var Tc={$code:"en",$name:"English",$dir:"ltr",am:"AM",autosizeColumn:"Autosize column",captions:"Captions",carousel:"Carousel",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",collapseRow:"Collapse row",columnMenu:"Column options",columnMovedToPosition:(t,e,r)=>`${t} moved to position ${e} of ${r}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deselectAllRows:"Deselect all rows",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",empty:"Empty",endDate:"End date",enterFullscreen:"Enter fullscreen",error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",hour:"Hour",incompleteDate:"Enter a valid date.",increment:"Increment",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,lastPage:"Last page",loading:"Loading",minute:"Minute",month:"Month",moreOptions:"More Options",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noData:"No data",noResults:"No matching results",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",remove:"Remove",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,r)=>`${t}\u2013${e} of ${r}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",startDate:"Start date",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",today:"Today",toggleColorFormat:"Toggle color format",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",videoPlayer:"Video player",volume:"Volume",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};co(Tc);var Oc=Tc;var le=class extends ln{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};co(Oc);var ce=Math.min,Vt=Math.max,fo=Math.round,ho=Math.floor,re=t=>({x:t,y:t}),$g={left:"right",right:"left",bottom:"top",top:"bottom"};function un(t,e,r){return Vt(t,ce(e,r))}function er(t,e){return typeof t=="function"?t(e):t}function xe(t){return t.split("-")[0]}function rr(t){return t.split("-")[1]}function ds(t){return t==="x"?"y":"x"}function dn(t){return t==="y"?"height":"width"}function ue(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function fn(t){return ds(ue(t))}function zc(t,e,r){r===void 0&&(r=!1);let o=rr(t),n=fn(t),i=dn(n),s=n==="x"?o===(r?"end":"start")?"right":"left":o==="start"?"bottom":"top";return e.reference[i]>e.floating[i]&&(s=uo(s)),[s,uo(s)]}function Rc(t){let e=uo(t);return[cn(t),e,cn(e)]}function cn(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var _c=["left","right"],Dc=["right","left"],Tg=["top","bottom"],Og=["bottom","top"];function _g(t,e,r){switch(t){case"top":case"bottom":return r?e?Dc:_c:e?_c:Dc;case"left":case"right":return e?Tg:Og;default:return[]}}function Ic(t,e,r,o){let n=rr(t),i=_g(xe(t),r==="start",o);return n&&(i=i.map(s=>s+"-"+n),e&&(i=i.concat(i.map(cn)))),i}function uo(t){let e=xe(t);return $g[e]+t.slice(e.length)}function Dg(t){return{top:0,right:0,bottom:0,left:0,...t}}function fs(t){return typeof t!="number"?Dg(t):{top:t,right:t,bottom:t,left:t}}function or(t){let{x:e,y:r,width:o,height:n}=t;return{width:o,height:n,top:r,left:e,right:e+o,bottom:r+n,x:e,y:r}}function Fc(t,e,r){let{reference:o,floating:n}=t,i=ue(e),s=fn(e),a=dn(s),l=xe(e),c=i==="y",f=o.x+o.width/2-n.width/2,p=o.y+o.height/2-n.height/2,u=o[a]/2-n[a]/2,h;switch(l){case"top":h={x:f,y:o.y-n.height};break;case"bottom":h={x:f,y:o.y+o.height};break;case"right":h={x:o.x+o.width,y:p};break;case"left":h={x:o.x-n.width,y:p};break;default:h={x:o.x,y:o.y}}switch(rr(e)){case"start":h[s]-=u*(r&&c?-1:1);break;case"end":h[s]+=u*(r&&c?-1:1);break}return h}async function Nc(t,e){var r;e===void 0&&(e={});let{x:o,y:n,platform:i,rects:s,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:f="viewport",elementContext:p="floating",altBoundary:u=!1,padding:h=0}=er(e,t),g=fs(h),w=a[u?p==="floating"?"reference":"floating":p],m=or(await i.getClippingRect({element:(r=await(i.isElement==null?void 0:i.isElement(w)))==null||r?w:w.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:f,strategy:l})),v=p==="floating"?{x:o,y:n,width:s.floating.width,height:s.floating.height}:s.reference,x=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),b=await(i.isElement==null?void 0:i.isElement(x))?await(i.getScale==null?void 0:i.getScale(x))||{x:1,y:1}:{x:1,y:1},S=or(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:v,offsetParent:x,strategy:l}):v);return{top:(m.top-S.top+g.top)/b.y,bottom:(S.bottom-m.bottom+g.bottom)/b.y,left:(m.left-S.left+g.left)/b.x,right:(S.right-m.right+g.right)/b.x}}var zg=50,Bc=async(t,e,r)=>{let{placement:o="bottom",strategy:n="absolute",middleware:i=[],platform:s}=r,a=s.detectOverflow?s:{...s,detectOverflow:Nc},l=await(s.isRTL==null?void 0:s.isRTL(e)),c=await s.getElementRects({reference:t,floating:e,strategy:n}),{x:f,y:p}=Fc(c,o,l),u=o,h=0,g={};for(let d=0;d<i.length;d++){let w=i[d];if(!w)continue;let{name:m,fn:v}=w,{x,y:b,data:S,reset:_}=await v({x:f,y:p,initialPlacement:o,placement:u,strategy:n,middlewareData:g,rects:c,platform:a,elements:{reference:t,floating:e}});f=x??f,p=b??p,g[m]={...g[m],...S},_&&h<zg&&(h++,typeof _=="object"&&(_.placement&&(u=_.placement),_.rects&&(c=_.rects===!0?await s.getElementRects({reference:t,floating:e,strategy:n}):_.rects),{x:f,y:p}=Fc(c,u,l)),d=-1)}return{x:f,y:p,placement:u,strategy:n,middlewareData:g}},Vc=t=>({name:"arrow",options:t,async fn(e){let{x:r,y:o,placement:n,rects:i,platform:s,elements:a,middlewareData:l}=e,{element:c,padding:f=0}=er(t,e)||{};if(c==null)return{};let p=fs(f),u={x:r,y:o},h=fn(n),g=dn(h),d=await s.getDimensions(c),w=h==="y",m=w?"top":"left",v=w?"bottom":"right",x=w?"clientHeight":"clientWidth",b=i.reference[g]+i.reference[h]-u[h]-i.floating[g],S=u[h]-i.reference[h],_=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),I=_?_[x]:0;(!I||!await(s.isElement==null?void 0:s.isElement(_)))&&(I=a.floating[x]||i.floating[g]);let y=b/2-S/2,M=I/2-d[g]/2-1,$=ce(p[m],M),V=ce(p[v],M),q=$,Q=I-d[g]-V,X=I/2-d[g]/2+y,tt=un(q,X,Q),D=!l.arrow&&rr(n)!=null&&X!==tt&&i.reference[g]/2-(X<q?$:V)-d[g]/2<0,A=D?X<q?X-q:X-Q:0;return{[h]:u[h]+A,data:{[h]:tt,centerOffset:X-tt-A,...D&&{alignmentOffset:A}},reset:D}}});var Hc=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var r,o;let{placement:n,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:f=!0,crossAxis:p=!0,fallbackPlacements:u,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:d=!0,...w}=er(t,e);if((r=i.arrow)!=null&&r.alignmentOffset)return{};let m=xe(n),v=ue(a),x=xe(a)===a,b=await(l.isRTL==null?void 0:l.isRTL(c.floating)),S=u||(x||!d?[uo(a)]:Rc(a)),_=g!=="none";!u&&_&&S.push(...Ic(a,d,g,b));let I=[a,...S],y=await l.detectOverflow(e,w),M=[],$=((o=i.flip)==null?void 0:o.overflows)||[];if(f&&M.push(y[m]),p){let X=zc(n,s,b);M.push(y[X[0]],y[X[1]])}if($=[...$,{placement:n,overflows:M}],!M.every(X=>X<=0)){var V,q;let X=(((V=i.flip)==null?void 0:V.index)||0)+1,tt=I[X];if(tt&&(!(p==="alignment"?v!==ue(tt):!1)||$.every(T=>ue(T.placement)===v?T.overflows[0]>0:!0)))return{data:{index:X,overflows:$},reset:{placement:tt}};let D=(q=$.filter(A=>A.overflows[0]<=0).sort((A,T)=>A.overflows[1]-T.overflows[1])[0])==null?void 0:q.placement;if(!D)switch(h){case"bestFit":{var Q;let A=(Q=$.filter(T=>{if(_){let L=ue(T.placement);return L===v||L==="y"}return!0}).map(T=>[T.placement,T.overflows.filter(L=>L>0).reduce((L,z)=>L+z,0)]).sort((T,L)=>T[1]-L[1])[0])==null?void 0:Q[0];A&&(D=A);break}case"initialPlacement":D=a;break}if(n!==D)return{reset:{placement:D}}}return{}}}};var Rg=new Set(["left","top"]);async function Ig(t,e){let{placement:r,platform:o,elements:n}=t,i=await(o.isRTL==null?void 0:o.isRTL(n.floating)),s=xe(r),a=rr(r),l=ue(r)==="y",c=Rg.has(s)?-1:1,f=i&&l?-1:1,p=er(e,t),{mainAxis:u,crossAxis:h,alignmentAxis:g}=typeof p=="number"?{mainAxis:p,crossAxis:0,alignmentAxis:null}:{mainAxis:p.mainAxis||0,crossAxis:p.crossAxis||0,alignmentAxis:p.alignmentAxis};return a&&typeof g=="number"&&(h=a==="end"?g*-1:g),l?{x:h*f,y:u*c}:{x:u*c,y:h*f}}var Wc=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var r,o;let{x:n,y:i,placement:s,middlewareData:a}=e,l=await Ig(e,t);return s===((r=a.offset)==null?void 0:r.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:n+l.x,y:i+l.y,data:{...l,placement:s}}}}},qc=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:r,y:o,placement:n,platform:i}=e,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:m=>{let{x:v,y:x}=m;return{x:v,y:x}}},...c}=er(t,e),f={x:r,y:o},p=await i.detectOverflow(e,c),u=ue(xe(n)),h=ds(u),g=f[h],d=f[u];if(s){let m=h==="y"?"top":"left",v=h==="y"?"bottom":"right",x=g+p[m],b=g-p[v];g=un(x,g,b)}if(a){let m=u==="y"?"top":"left",v=u==="y"?"bottom":"right",x=d+p[m],b=d-p[v];d=un(x,d,b)}let w=l.fn({...e,[h]:g,[u]:d});return{...w,data:{x:w.x-r,y:w.y-o,enabled:{[h]:s,[u]:a}}}}}};var jc=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){var r,o;let{placement:n,rects:i,platform:s,elements:a}=e,{apply:l=()=>{},...c}=er(t,e),f=await s.detectOverflow(e,c),p=xe(n),u=rr(n),h=ue(n)==="y",{width:g,height:d}=i.floating,w,m;p==="top"||p==="bottom"?(w=p,m=u===(await(s.isRTL==null?void 0:s.isRTL(a.floating))?"start":"end")?"left":"right"):(m=p,w=u==="end"?"top":"bottom");let v=d-f.top-f.bottom,x=g-f.left-f.right,b=ce(d-f[w],v),S=ce(g-f[m],x),_=!e.middlewareData.shift,I=b,y=S;if((r=e.middlewareData.shift)!=null&&r.enabled.x&&(y=x),(o=e.middlewareData.shift)!=null&&o.enabled.y&&(I=v),_&&!u){let $=Vt(f.left,0),V=Vt(f.right,0),q=Vt(f.top,0),Q=Vt(f.bottom,0);h?y=g-2*($!==0||V!==0?$+V:Vt(f.left,f.right)):I=d-2*(q!==0||Q!==0?q+Q:Vt(f.top,f.bottom))}await l({...e,availableWidth:y,availableHeight:I});let M=await s.getDimensions(a.floating);return g!==M.width||d!==M.height?{reset:{rects:!0}}:{}}}};function hn(){return typeof window<"u"}function ir(t){return Kc(t)?(t.nodeName||"").toLowerCase():"#document"}function qt(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function oe(t){var e;return(e=(Kc(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function Kc(t){return hn()?t instanceof Node||t instanceof qt(t).Node:!1}function Gt(t){return hn()?t instanceof Element||t instanceof qt(t).Element:!1}function de(t){return hn()?t instanceof HTMLElement||t instanceof qt(t).HTMLElement:!1}function Uc(t){return!hn()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof qt(t).ShadowRoot}function Er(t){let{overflow:e,overflowX:r,overflowY:o,display:n}=Qt(t);return/auto|scroll|overlay|hidden|clip/.test(e+o+r)&&n!=="inline"&&n!=="contents"}function Yc(t){return/^(table|td|th)$/.test(ir(t))}function po(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var Fg=/transform|translate|scale|rotate|perspective|filter/,Ng=/paint|layout|strict|content/,nr=t=>!!t&&t!=="none",hs;function Ar(t){let e=Gt(t)?Qt(t):t;return nr(e.transform)||nr(e.translate)||nr(e.scale)||nr(e.rotate)||nr(e.perspective)||!pn()&&(nr(e.backdropFilter)||nr(e.filter))||Fg.test(e.willChange||"")||Ng.test(e.contain||"")}function Xc(t){let e=Ce(t);for(;de(e)&&!sr(e);){if(Ar(e))return e;if(po(e))return null;e=Ce(e)}return null}function pn(){return hs==null&&(hs=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),hs}function sr(t){return/^(html|body|#document)$/.test(ir(t))}function Qt(t){return qt(t).getComputedStyle(t)}function mo(t){return Gt(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function Ce(t){if(ir(t)==="html")return t;let e=t.assignedSlot||t.parentNode||Uc(t)&&t.host||oe(t);return Uc(e)?e.host:e}function Gc(t){let e=Ce(t);return sr(e)?t.ownerDocument?t.ownerDocument.body:t.body:de(e)&&Er(e)?e:Gc(e)}function Se(t,e,r){var o;e===void 0&&(e=[]),r===void 0&&(r=!0);let n=Gc(t),i=n===((o=t.ownerDocument)==null?void 0:o.body),s=qt(n);if(i){let a=mn(s);return e.concat(s,s.visualViewport||[],Er(n)?n:[],a&&r?Se(a):[])}else return e.concat(n,Se(n,[],r))}function mn(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function tu(t){let e=Qt(t),r=parseFloat(e.width)||0,o=parseFloat(e.height)||0,n=de(t),i=n?t.offsetWidth:r,s=n?t.offsetHeight:o,a=fo(r)!==i||fo(o)!==s;return a&&(r=i,o=s),{width:r,height:o,$:a}}function ms(t){return Gt(t)?t:t.contextElement}function Lr(t){let e=ms(t);if(!de(e))return re(1);let r=e.getBoundingClientRect(),{width:o,height:n,$:i}=tu(e),s=(i?fo(r.width):r.width)/o,a=(i?fo(r.height):r.height)/n;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Bg=re(0);function eu(t){let e=qt(t);return!pn()||!e.visualViewport?Bg:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function Vg(t,e,r){return e===void 0&&(e=!1),!r||e&&r!==qt(t)?!1:e}function ar(t,e,r,o){e===void 0&&(e=!1),r===void 0&&(r=!1);let n=t.getBoundingClientRect(),i=ms(t),s=re(1);e&&(o?Gt(o)&&(s=Lr(o)):s=Lr(t));let a=Vg(i,r,o)?eu(i):re(0),l=(n.left+a.x)/s.x,c=(n.top+a.y)/s.y,f=n.width/s.x,p=n.height/s.y;if(i){let u=qt(i),h=o&&Gt(o)?qt(o):o,g=u,d=mn(g);for(;d&&o&&h!==g;){let w=Lr(d),m=d.getBoundingClientRect(),v=Qt(d),x=m.left+(d.clientLeft+parseFloat(v.paddingLeft))*w.x,b=m.top+(d.clientTop+parseFloat(v.paddingTop))*w.y;l*=w.x,c*=w.y,f*=w.x,p*=w.y,l+=x,c+=b,g=qt(d),d=mn(g)}}return or({width:f,height:p,x:l,y:c})}function gn(t,e){let r=mo(t).scrollLeft;return e?e.left+r:ar(oe(t)).left+r}function ru(t,e){let r=t.getBoundingClientRect(),o=r.left+e.scrollLeft-gn(t,r),n=r.top+e.scrollTop;return{x:o,y:n}}function Hg(t){let{elements:e,rect:r,offsetParent:o,strategy:n}=t,i=n==="fixed",s=oe(o),a=e?po(e.floating):!1;if(o===s||a&&i)return r;let l={scrollLeft:0,scrollTop:0},c=re(1),f=re(0),p=de(o);if((p||!p&&!i)&&((ir(o)!=="body"||Er(s))&&(l=mo(o)),p)){let h=ar(o);c=Lr(o),f.x=h.x+o.clientLeft,f.y=h.y+o.clientTop}let u=s&&!p&&!i?ru(s,l):re(0);return{width:r.width*c.x,height:r.height*c.y,x:r.x*c.x-l.scrollLeft*c.x+f.x+u.x,y:r.y*c.y-l.scrollTop*c.y+f.y+u.y}}function Wg(t){return Array.from(t.getClientRects())}function qg(t){let e=oe(t),r=mo(t),o=t.ownerDocument.body,n=Vt(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),i=Vt(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),s=-r.scrollLeft+gn(t),a=-r.scrollTop;return Qt(o).direction==="rtl"&&(s+=Vt(e.clientWidth,o.clientWidth)-n),{width:n,height:i,x:s,y:a}}var Qc=25;function jg(t,e){let r=qt(t),o=oe(t),n=r.visualViewport,i=o.clientWidth,s=o.clientHeight,a=0,l=0;if(n){i=n.width,s=n.height;let f=pn();(!f||f&&e==="fixed")&&(a=n.offsetLeft,l=n.offsetTop)}let c=gn(o);if(c<=0){let f=o.ownerDocument,p=f.body,u=getComputedStyle(p),h=f.compatMode==="CSS1Compat"&&parseFloat(u.marginLeft)+parseFloat(u.marginRight)||0,g=Math.abs(o.clientWidth-p.clientWidth-h);g<=Qc&&(i-=g)}else c<=Qc&&(i+=c);return{width:i,height:s,x:a,y:l}}function Ug(t,e){let r=ar(t,!0,e==="fixed"),o=r.top+t.clientTop,n=r.left+t.clientLeft,i=de(t)?Lr(t):re(1),s=t.clientWidth*i.x,a=t.clientHeight*i.y,l=n*i.x,c=o*i.y;return{width:s,height:a,x:l,y:c}}function Zc(t,e,r){let o;if(e==="viewport")o=jg(t,r);else if(e==="document")o=qg(oe(t));else if(Gt(e))o=Ug(e,r);else{let n=eu(t);o={x:e.x-n.x,y:e.y-n.y,width:e.width,height:e.height}}return or(o)}function ou(t,e){let r=Ce(t);return r===e||!Gt(r)||sr(r)?!1:Qt(r).position==="fixed"||ou(r,e)}function Kg(t,e){let r=e.get(t);if(r)return r;let o=Se(t,[],!1).filter(a=>Gt(a)&&ir(a)!=="body"),n=null,i=Qt(t).position==="fixed",s=i?Ce(t):t;for(;Gt(s)&&!sr(s);){let a=Qt(s),l=Ar(s);!l&&a.position==="fixed"&&(n=null),(i?!l&&!n:!l&&a.position==="static"&&!!n&&(n.position==="absolute"||n.position==="fixed")||Er(s)&&!l&&ou(t,s))?o=o.filter(f=>f!==s):n=a,s=Ce(s)}return e.set(t,o),o}function Yg(t){let{element:e,boundary:r,rootBoundary:o,strategy:n}=t,s=[...r==="clippingAncestors"?po(e)?[]:Kg(e,this._c):[].concat(r),o],a=Zc(e,s[0],n),l=a.top,c=a.right,f=a.bottom,p=a.left;for(let u=1;u<s.length;u++){let h=Zc(e,s[u],n);l=Vt(h.top,l),c=ce(h.right,c),f=ce(h.bottom,f),p=Vt(h.left,p)}return{width:c-p,height:f-l,x:p,y:l}}function Xg(t){let{width:e,height:r}=tu(t);return{width:e,height:r}}function Gg(t,e,r){let o=de(e),n=oe(e),i=r==="fixed",s=ar(t,!0,i,e),a={scrollLeft:0,scrollTop:0},l=re(0);function c(){l.x=gn(n)}if(o||!o&&!i)if((ir(e)!=="body"||Er(n))&&(a=mo(e)),o){let h=ar(e,!0,i,e);l.x=h.x+e.clientLeft,l.y=h.y+e.clientTop}else n&&c();i&&!o&&n&&c();let f=n&&!o&&!i?ru(n,a):re(0),p=s.left+a.scrollLeft-l.x-f.x,u=s.top+a.scrollTop-l.y-f.y;return{x:p,y:u,width:s.width,height:s.height}}function ps(t){return Qt(t).position==="static"}function Jc(t,e){if(!de(t)||Qt(t).position==="fixed")return null;if(e)return e(t);let r=t.offsetParent;return oe(t)===r&&(r=r.ownerDocument.body),r}function nu(t,e){let r=qt(t);if(po(t))return r;if(!de(t)){let n=Ce(t);for(;n&&!sr(n);){if(Gt(n)&&!ps(n))return n;n=Ce(n)}return r}let o=Jc(t,e);for(;o&&Yc(o)&&ps(o);)o=Jc(o,e);return o&&sr(o)&&ps(o)&&!Ar(o)?r:o||Xc(t)||r}var Qg=async function(t){let e=this.getOffsetParent||nu,r=this.getDimensions,o=await r(t.floating);return{reference:Gg(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function Zg(t){return Qt(t).direction==="rtl"}var go={convertOffsetParentRelativeRectToViewportRelativeRect:Hg,getDocumentElement:oe,getClippingRect:Yg,getOffsetParent:nu,getElementRects:Qg,getClientRects:Wg,getDimensions:Xg,getScale:Lr,isElement:Gt,isRTL:Zg};function iu(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function Jg(t,e){let r=null,o,n=oe(t);function i(){var a;clearTimeout(o),(a=r)==null||a.disconnect(),r=null}function s(a,l){a===void 0&&(a=!1),l===void 0&&(l=1),i();let c=t.getBoundingClientRect(),{left:f,top:p,width:u,height:h}=c;if(a||e(),!u||!h)return;let g=ho(p),d=ho(n.clientWidth-(f+u)),w=ho(n.clientHeight-(p+h)),m=ho(f),x={rootMargin:-g+"px "+-d+"px "+-w+"px "+-m+"px",threshold:Vt(0,ce(1,l))||1},b=!0;function S(_){let I=_[0].intersectionRatio;if(I!==l){if(!b)return s();I?s(!1,I):o=setTimeout(()=>{s(!1,1e-7)},1e3)}I===1&&!iu(c,t.getBoundingClientRect())&&s(),b=!1}try{r=new IntersectionObserver(S,{...x,root:n.ownerDocument})}catch{r=new IntersectionObserver(S,x)}r.observe(t)}return s(!0),i}function su(t,e,r,o){o===void 0&&(o={});let{ancestorScroll:n=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=o,c=ms(t),f=n||i?[...c?Se(c):[],...e?Se(e):[]]:[];f.forEach(m=>{n&&m.addEventListener("scroll",r,{passive:!0}),i&&m.addEventListener("resize",r)});let p=c&&a?Jg(c,r):null,u=-1,h=null;s&&(h=new ResizeObserver(m=>{let[v]=m;v&&v.target===c&&h&&e&&(h.unobserve(e),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var x;(x=h)==null||x.observe(e)})),r()}),c&&!l&&h.observe(c),e&&h.observe(e));let g,d=l?ar(t):null;l&&w();function w(){let m=ar(t);d&&!iu(d,m)&&r(),d=m,g=requestAnimationFrame(w)}return r(),()=>{var m;f.forEach(v=>{n&&v.removeEventListener("scroll",r),i&&v.removeEventListener("resize",r)}),p?.(),(m=h)==null||m.disconnect(),h=null,l&&cancelAnimationFrame(g)}}var au=Wc;var lu=qc,cu=Hc,gs=jc;var uu=Vc;var du=(t,e,r)=>{let o=new Map,n={platform:go,...r},i={...n.platform,_c:o};return Bc(t,e,{...n,platform:i})};function fu(t){return t0(t)}function vs(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function t0(t){for(let e=t;e;e=vs(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=vs(t);e;e=vs(e)){if(!(e instanceof Element))continue;let r=getComputedStyle(e);if(r.display!=="contents"&&(r.position!=="static"||Ar(r)||e.tagName==="BODY"))return e}return null}var Et=Rt(class extends Wt{constructor(t){if(super(t),t.type!==zt.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in e)e[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(e)}let r=t.element.classList;for(let o of this.st)o in e||(r.remove(o),this.st.delete(o));for(let o in e){let n=!!e[o];n===this.st.has(o)||this.nt?.has(o)||(n?(r.add(o),this.st.add(o)):(r.remove(o),this.st.delete(o)))}return xt}});function hu(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var e0=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),vt=class extends Dt{constructor(){super(...arguments),this.localize=new le(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),r=this.placement.includes("top")||this.placement.includes("bottom"),o=0,n=0,i=0,s=0,a=0,l=0,c=0,f=0;r?t.top<e.top?(o=t.left,n=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,f=e.top):(o=e.left,n=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,f=t.top):t.left<e.left?(o=t.right,n=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,f=e.bottom):(o=e.right,n=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,f=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${o}px`),this.style.setProperty("--hover-bridge-top-left-y",`${n}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${f}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=e0,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||hu(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){!this.anchorEl||!this.active||!this.isConnected||(this.popup?.showPopover?.(),this.cleanup=su(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let t=[au({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(gs({apply:({rects:o})=>{let n=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=n?`${o.reference.width}px`:"",this.popup.style.height=i?`${o.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!hu(this.anchor)&&this.boundary==="scroll"&&(e=Se(this.anchorEl).filter(o=>o instanceof Element)),this.flip&&t.push(cu({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(lu({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(gs({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:o,availableHeight:n})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${n}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${o}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(uu({element:this.arrowEl,padding:this.arrowPadding}));let r=this.SUPPORTS_POPOVER?o=>go.getOffsetParent(o,fu):go.getOffsetParent;du(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...go,getOffsetParent:r}}).then(({x:o,y:n,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${o}px`,top:`${n}px`}),this.arrow){let c=i.arrow.x,f=i.arrow.y,p="",u="",h="",g="";if(this.arrowPlacement==="start"){let d=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof f=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?d:"",g=a?"":d}else if(this.arrowPlacement==="end"){let d=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":d,g=a?d:"",h=typeof f=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(g=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof f=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(g=typeof c=="number"?`${c}px`:"",p=typeof f=="number"?`${f}px`:"");Object.assign(this.arrowEl.style,{top:p,right:u,bottom:h,left:g,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Lc)}render(){return ft`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${Et({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${Et({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?ft`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};vt.css=Mc;k([bt(".popup")],vt.prototype,"popup",2);k([bt(".arrow")],vt.prototype,"arrowEl",2);k([O({attribute:!1,type:Boolean})],vt.prototype,"SUPPORTS_POPOVER",2);k([O()],vt.prototype,"anchor",2);k([O({type:Boolean,reflect:!0})],vt.prototype,"active",2);k([O({reflect:!0})],vt.prototype,"placement",2);k([O()],vt.prototype,"boundary",2);k([O({type:Number})],vt.prototype,"distance",2);k([O({type:Number})],vt.prototype,"skidding",2);k([O({type:Boolean})],vt.prototype,"arrow",2);k([O({attribute:"arrow-placement"})],vt.prototype,"arrowPlacement",2);k([O({attribute:"arrow-padding",type:Number})],vt.prototype,"arrowPadding",2);k([O({type:Boolean})],vt.prototype,"flip",2);k([O({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],vt.prototype,"flipFallbackPlacements",2);k([O({attribute:"flip-fallback-strategy"})],vt.prototype,"flipFallbackStrategy",2);k([O({type:Object})],vt.prototype,"flipBoundary",2);k([O({attribute:"flip-padding",type:Number})],vt.prototype,"flipPadding",2);k([O({type:Boolean})],vt.prototype,"shift",2);k([O({type:Object})],vt.prototype,"shiftBoundary",2);k([O({attribute:"shift-padding",type:Number})],vt.prototype,"shiftPadding",2);k([O({attribute:"auto-size"})],vt.prototype,"autoSize",2);k([O()],vt.prototype,"sync",2);k([O({type:Object})],vt.prototype,"autoSizeBoundary",2);k([O({attribute:"auto-size-padding",type:Number})],vt.prototype,"autoSizePadding",2);k([O({attribute:"hover-bridge",type:Boolean})],vt.prototype,"hoverBridge",2);vt=k([Tt("wa-popup")],vt);var lr=[];function vn(t){Mr(t),lr.push(t)}function Mr(t){for(let e=lr.length-1;e>=0;e--)if(lr[e]===t){lr.splice(e,1);break}}function vo(t){return lr.length>0&&lr[lr.length-1]===t}var pu="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var mu=(t=21)=>{let e="",r=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=pu[r[t]&63];return e};function Kt(t,e,r){let o=n=>Object.is(n,-0)?0:n;return t<e?o(e):t>r?o(r):o(t)}function gu(t=""){return`${t}${mu()}`}function Pr(t,e){return new Promise(r=>{function o(n){n.target===t&&(t.removeEventListener(e,o),r())}t.addEventListener(e,o)})}function $r(t,e){return new Promise(r=>{let o=new AbortController,{signal:n}=o;if(t.classList.contains(e))return;t.classList.add(e);let i=!1,s=()=>{i||(i=!0,t.classList.remove(e),r(),o.abort())};t.addEventListener("animationend",s,{once:!0,signal:n}),t.addEventListener("animationcancel",s,{once:!0,signal:n}),requestAnimationFrame(()=>{!i&&t.getAnimations().length===0&&s()})})}function kt(t,e){let r={waitUntilFirstUpdate:!1,...e};return(o,n)=>{let{update:i}=o,s=Array.isArray(t)?t:[t];o.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let f=a.get(c),p=this[c];f!==p&&(!r.waitUntilFirstUpdate||this.hasUpdated)&&this[n](f,p)}}),i.call(this,a)}}}var Ct=class extends Dt{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=()=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handleMouseDown=()=>{this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&vo(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{let e=t.relatedTarget,r=!!(e&&this.anchor?.contains(e)),o=!!(e&&this.contains(e));r||o||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.open=!0})),this.id||(this.id=gu("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Mr(this),this.eventController.abort(),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){let o=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);o.includes(e)||(o.push(e),t.setAttribute("aria-labelledby",o.join(" ")))}removeFromAriaLabelledBy(t,e){let n=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==e);n.length>0?t.setAttribute("aria-labelledby",n.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled)return;let t=new Sc;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),vn(this)),this.body.hidden=!1,this.popup.active=!0,await $r(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Ec)}else{let t=new kc;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Mr(this),await $r(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Ac)}}handleForChange(){let t=this.getRootNode?.();if(!t)return;let e=this.for?t.getElementById?.(this.for):null,r=this.anchor;if(e===r)return;this.dismissedByPress=!1;let{signal:o}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:o}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:o}),e.addEventListener("click",this.handleClick,{signal:o}),e.addEventListener("mousedown",this.handleMouseDown,{signal:o}),e.addEventListener("mouseover",this.handleMouseOver,{signal:o}),e.addEventListener("mouseout",this.handleMouseOut,{signal:o})),r&&(this.removeFromAriaLabelledBy(r,this.id),r.removeEventListener("blur",this.handleBlur,{capture:!0}),r.removeEventListener("focus",this.handleFocus,{capture:!0}),r.removeEventListener("click",this.handleClick),r.removeEventListener("mousedown",this.handleMouseDown),r.removeEventListener("mouseover",this.handleMouseOver),r.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!this.open)return this.open=!0,Pr(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Pr(this,"wa-after-hide")}render(){return ft`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow
        "
        class=${Et({tooltip:!0,"tooltip-open":this.open})}
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        flip
        shift
        ?arrow=${!this.withoutArrow}
        hover-bridge
        .anchor=${this.anchor}
      >
        <div part="body" class="body">
          <slot></slot>
        </div>
      </wa-popup>
    `}};Ct.css=Cc;Ct.dependencies={"wa-popup":vt};k([bt("slot:not([name])")],Ct.prototype,"defaultSlot",2);k([bt(".body")],Ct.prototype,"body",2);k([bt("wa-popup")],Ct.prototype,"popup",2);k([O()],Ct.prototype,"placement",2);k([O({type:Boolean,reflect:!0})],Ct.prototype,"disabled",2);k([O({type:Number})],Ct.prototype,"distance",2);k([O({type:Boolean,reflect:!0})],Ct.prototype,"open",2);k([O({type:Number})],Ct.prototype,"skidding",2);k([O({attribute:"show-delay",type:Number})],Ct.prototype,"showDelay",2);k([O({attribute:"hide-delay",type:Number})],Ct.prototype,"hideDelay",2);k([O()],Ct.prototype,"trigger",2);k([O({attribute:"without-arrow",type:Boolean,reflect:!0})],Ct.prototype,"withoutArrow",2);k([O()],Ct.prototype,"for",2);k([yt()],Ct.prototype,"anchor",2);k([kt("open",{waitUntilFirstUpdate:!0})],Ct.prototype,"handleOpenChange",1);k([kt("for")],Ct.prototype,"handleForChange",1);k([kt(["distance","placement","skidding"])],Ct.prototype,"handleOptionsChange",1);k([kt("disabled")],Ct.prototype,"handleDisabledChange",1);Ct=k([Tt("wa-tooltip")],Ct);function bn(t,e){function r(n){let i=t.getBoundingClientRect(),s=t.ownerDocument.defaultView,a=i.left+s.pageXOffset,l=i.top+s.pageYOffset,c=n.pageX-a,f=n.pageY-l;e?.onMove&&e.onMove(c,f)}function o(){document.removeEventListener("pointermove",r),document.removeEventListener("pointerup",o),e?.onStop&&e.onStop()}document.addEventListener("pointermove",r,{passive:!0}),document.addEventListener("pointerup",o),e?.initialEvent instanceof PointerEvent&&r(e.initialEvent)}var z4=typeof window<"u"&&"ontouchstart"in window;var vu=mt`
  .wa-visually-hidden:not(:focus-within),
  .wa-visually-hidden-force,
  .wa-visually-hidden-hint::part(hint),
  .wa-visually-hidden-label::part(label),
  .wa-visually-hidden-label::part(form-control-label) {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    clip: rect(0 0 0 0) !important;
    clip-path: inset(50%) !important;
    border: none !important;
    overflow: hidden !important;
    white-space: nowrap !important;
    padding: 0 !important;
  }
`;var bu=(t={})=>{let{validationElement:e,validationProperty:r}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),r||(r="value");let o={observedAttributes:["required"],message:e?.validationMessage,checkValidity(n){let i={message:"",isValid:!0,invalidKeys:[]};return(n.required??n.hasAttribute("required"))&&!n[r]&&(i.message=typeof o.message=="function"?o.message(n):o.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return o};var wn=mt`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`;var wu=mt`
  :host {
    --grid-width: 17em;
    --grid-height: 12em;
    --grid-handle-size: 1.25em;
    --slider-height: 1em;
    --slider-handle-size: calc(var(--slider-height) + 0.25em);
  }

  .color-picker {
    background-color: var(--wa-color-surface-raised);
    border-radius: var(--wa-border-radius-m);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    border-color: var(--wa-color-surface-border);
    box-shadow: var(--wa-shadow-m);
    color: var(--color);
    font: inherit;
    font-size: inherit;
    user-select: none;
    width: var(--grid-width);
    -webkit-user-select: none;
  }

  .grid {
    position: relative;
    height: var(--grid-height);
    background-image:
      linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%),
      linear-gradient(to right, #fff 0%, rgba(255, 255, 255, 0) 100%);
    border-top-left-radius: calc(var(--wa-border-radius-m) - var(--wa-border-width-s));
    border-top-right-radius: calc(var(--wa-border-radius-m) - var(--wa-border-width-s));
    cursor: crosshair;
    forced-color-adjust: none;
  }

  .grid-handle {
    position: absolute;
    width: var(--grid-handle-size);
    height: var(--grid-handle-size);
    border-radius: var(--wa-border-radius-circle);
    box-shadow: 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);
    border: solid 0.125rem white;
    margin-top: calc(var(--grid-handle-size) / -2);
    margin-left: calc(var(--grid-handle-size) / -2);
    transition: scale var(--wa-transition-normal) var(--wa-transition-easing);
  }

  .grid-handle-dragging {
    cursor: none;
    scale: 1.5;
  }

  .grid-handle:focus-visible {
    outline: var(--wa-focus-ring);
  }

  .controls {
    padding: 0.75em;
    display: flex;
    align-items: center;
  }

  .sliders {
    flex: 1 1 auto;
  }

  .slider {
    position: relative;
    height: var(--slider-height);
    border-radius: var(--wa-border-radius-s);
    box-shadow: inset 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);
    forced-color-adjust: none;
  }

  .slider:not(:last-of-type) {
    margin-bottom: 0.75em;
  }

  .slider-handle {
    position: absolute;
    top: calc(50% - var(--slider-handle-size) / 2);
    width: var(--slider-handle-size);
    height: var(--slider-handle-size);
    border-radius: var(--wa-border-radius-circle);
    border: solid 0.125rem white;
    box-shadow: 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);
    margin-left: calc(var(--slider-handle-size) / -2);
  }

  .slider-handle:focus-visible {
    outline: var(--wa-focus-ring);
  }

  .hue {
    background-image: linear-gradient(
      to right,
      rgb(255, 0, 0) 0%,
      rgb(255, 255, 0) 17%,
      rgb(0, 255, 0) 33%,
      rgb(0, 255, 255) 50%,
      rgb(0, 0, 255) 67%,
      rgb(255, 0, 255) 83%,
      rgb(255, 0, 0) 100%
    );
  }

  .alpha .alpha-gradient {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
  }

  .preview {
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 3em;
    height: 3em;
    border: none;
    border-radius: var(--wa-border-radius-circle);
    background: none;
    font-size: inherit;
    margin-inline-start: 0.75em;
    cursor: copy;
    forced-color-adjust: none;
  }

  .preview:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    box-shadow: inset 0 0 0 0.0625rem rgba(0, 0, 0, 0.2);

    /* We use a custom property in lieu of currentColor because of https://bugs.webkit.org/show_bug.cgi?id=216780 */
    background-color: var(--preview-color);
  }

  .preview:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  .preview-color {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: solid 0.0625rem rgba(0, 0, 0, 0.125);
  }

  .preview-color-copied {
    animation: pulse 850ms;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--wa-color-brand-fill-loud);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }

  .user-input {
    display: flex;
    align-items: center;
    padding: 0 0.75em 0.75em 0.75em;
  }

  .user-input wa-input {
    min-width: 0; /* fix input width in Safari */
    flex: 1 1 auto;

    &::part(form-control-label) {
      /* Visually hidden */
      position: absolute !important;
      width: 1px !important;
      height: 1px !important;
      clip: rect(0 0 0 0) !important;
      clip-path: inset(50%) !important;
      border: none !important;
      overflow: hidden !important;
      white-space: nowrap !important;
      padding: 0 !important;
    }
  }

  .user-input wa-button-group {
    margin-inline-start: 0.75em;

    &::part(base) {
      flex-wrap: nowrap;
    }
  }

  .user-input wa-button:first-of-type {
    min-width: 3em;
    max-width: 3em;
  }

  .swatches {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(1.5em, 100%), 1fr));
    grid-gap: 0.5em;
    justify-items: center;
    border-block-start: var(--wa-form-control-border-style) var(--wa-form-control-border-width)
      var(--wa-color-surface-border);
    padding: 0.5em;
    forced-color-adjust: none;
  }

  .swatch {
    position: relative;
    aspect-ratio: 1 / 1;
    width: 100%;
    border-radius: var(--wa-border-radius-s);
  }

  .swatch .swatch-color {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: solid 0.0625rem rgba(0, 0, 0, 0.125);
    border-radius: inherit;
    cursor: pointer;
  }

  .swatch:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  .transparent-bg {
    background-image:
      linear-gradient(45deg, var(--wa-color-neutral-fill-normal) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, var(--wa-color-neutral-fill-normal) 75%),
      linear-gradient(45deg, transparent 75%, var(--wa-color-neutral-fill-normal) 75%),
      linear-gradient(45deg, var(--wa-color-neutral-fill-normal) 25%, transparent 25%);
    background-size: 0.5rem 0.5rem;
    background-position:
      0 0,
      0 0,
      -0.25rem -0.25rem,
      0.25rem 0.25rem;
  }

  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    .grid,
    .grid-handle,
    .slider,
    .slider-handle,
    .preview,
    .swatch,
    .swatch-color {
      pointer-events: none;
    }
  }

  /*
   * Color dropdown
   */

  .color-dropdown {
    display: contents;
  }

  .color-dropdown::part(panel) {
    max-height: none;
    background-color: var(--wa-color-surface-raised);
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    overflow: visible;
  }

  .trigger {
    display: block;
    position: relative;
    background-color: transparent;
    border: none;
    cursor: pointer;
    font-size: inherit;
    forced-color-adjust: none;
    width: var(--wa-form-control-height);
    height: var(--wa-form-control-height);
    border-radius: var(--wa-form-control-border-radius);
  }

  .trigger:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    background-color: currentColor;
    box-shadow:
      inset 0 0 0 var(--wa-form-control-border-width) var(--wa-form-control-border-color),
      inset 0 0 0 calc(var(--wa-form-control-border-width) * 3) var(--wa-color-surface-default);
  }

  .trigger-empty:before {
    background-color: transparent;
  }

  .trigger:focus-visible {
    outline: none;
  }

  .trigger:focus-visible:not(.trigger:disabled) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  :host([disabled]) :is(.label, .trigger) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .form-control.form-control-has-label .label {
    cursor: pointer;
    display: inline-block;
  }
`;var Tr=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};var r0=()=>({observedAttributes:["custom-error"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),Nt=class extends Dt{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Tr))},this.handleInteraction=t=>{let e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[r0()]}static get observedAttributes(){let t=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let r of e.observedAttributes)t.add(r);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(!!1&&t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){let e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){let e=new FormData;for(let r of t)e.append(this.name,r);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){let e=t[0],r=t[1],o=t[2];o||(o=this.validationTarget),this.internals.setValidity(e,r,o||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let t=!!this.required,e=this.internals.validity.valid,r=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&r),this.customStates.set("user-valid",e&&r)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){let[e,r]=t;this.internals.setFormValue(e,r)}get allValidators(){let t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let t=this.allValidators;if(!t?.length)return;let e={customError:!!this.customError},r=this.validationTarget||this.input||void 0,o="";for(let n of t){let{isValid:i,message:s,invalidKeys:a}=n.checkValidity(this);i||(o||(o=s),a?.length>=0&&a.forEach(l=>e[l]=!0))}o||(o=this.validationMessage),this.setValidity(e,o,r)}};Nt.formAssociated=!0;k([O({reflect:!0})],Nt.prototype,"name",2);k([O({type:Boolean})],Nt.prototype,"disabled",2);k([O({state:!0,attribute:!1})],Nt.prototype,"valueHasChanged",2);k([O({state:!0,attribute:!1})],Nt.prototype,"hasInteracted",2);k([O({attribute:"custom-error",reflect:!0})],Nt.prototype,"customError",2);k([O({attribute:!1,state:!0,type:Object})],Nt.prototype,"validity",1);var yu={small:"s",medium:"m",large:"l"},xu=new Set;function Or(t,e){e in yu&&!xu.has(`${t}:${e}`)&&(xu.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${yu[e]}" instead. The long-form value will be removed in the next major version.`))}var _r=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=r=>{let o=r.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){let t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};var Dr=mt`
  :host([size='xs']) {
    font-size: var(--wa-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    font-size: var(--wa-font-size-s);
  }

  :host([size='m']),
  :host([size='medium']) {
    font-size: var(--wa-font-size-m);
  }

  :host([size='l']),
  :host([size='large']) {
    font-size: var(--wa-font-size-l);
  }

  :host([size='xl']) {
    font-size: var(--wa-font-size-xl);
  }
`;function Pt(t,e){o0(t)&&(t="100%");let r=n0(t);return t=e===360?t:Math.min(e,Math.max(0,parseFloat(t))),r&&(t=parseInt(String(t*e),10)/100),Math.abs(t-e)<1e-6?1:(e===360?t=(t<0?t%e+e:t%e)/parseFloat(String(e)):t=t%e/parseFloat(String(e)),t)}function bo(t){return Math.min(1,Math.max(0,t))}function o0(t){return typeof t=="string"&&t.indexOf(".")!==-1&&parseFloat(t)===1}function n0(t){return typeof t=="string"&&t.indexOf("%")!==-1}function yn(t){return t=parseFloat(t),(isNaN(t)||t<0||t>1)&&(t=1),t}function wo(t){return Number(t)<=1?`${Number(t)*100}%`:t}function De(t){return t.length===1?"0"+t:String(t)}function Cu(t,e,r){return{r:Pt(t,255)*255,g:Pt(e,255)*255,b:Pt(r,255)*255}}function ws(t,e,r){t=Pt(t,255),e=Pt(e,255),r=Pt(r,255);let o=Math.max(t,e,r),n=Math.min(t,e,r),i=0,s=0,a=(o+n)/2;if(o===n)s=0,i=0;else{let l=o-n;switch(s=a>.5?l/(2-o-n):l/(o+n),o){case t:i=(e-r)/l+(e<r?6:0);break;case e:i=(r-t)/l+2;break;case r:i=(t-e)/l+4;break;default:break}i/=6}return{h:i,s,l:a}}function bs(t,e,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?t+(e-t)*(6*r):r<1/2?e:r<2/3?t+(e-t)*(2/3-r)*6:t}function Su(t,e,r){let o,n,i;if(t=Pt(t,360),e=Pt(e,100),r=Pt(r,100),e===0)n=r,i=r,o=r;else{let s=r<.5?r*(1+e):r+e-r*e,a=2*r-s;o=bs(a,s,t+1/3),n=bs(a,s,t),i=bs(a,s,t-1/3)}return{r:o*255,g:n*255,b:i*255}}function ys(t,e,r){t=Pt(t,255),e=Pt(e,255),r=Pt(r,255);let o=Math.max(t,e,r),n=Math.min(t,e,r),i=0,s=o,a=o-n,l=o===0?0:a/o;if(o===n)i=0;else{switch(o){case t:i=(e-r)/a+(e<r?6:0);break;case e:i=(r-t)/a+2;break;case r:i=(t-e)/a+4;break;default:break}i/=6}return{h:i,s:l,v:s}}function ku(t,e,r){t=Pt(t,360)*6,e=Pt(e,100),r=Pt(r,100);let o=Math.floor(t),n=t-o,i=r*(1-e),s=r*(1-n*e),a=r*(1-(1-n)*e),l=o%6,c=[r,s,i,i,a,r][l],f=[a,r,r,s,i,i][l],p=[i,i,a,r,r,s][l];return{r:c*255,g:f*255,b:p*255}}function xs(t,e,r,o){let n=[De(Math.round(t).toString(16)),De(Math.round(e).toString(16)),De(Math.round(r).toString(16))];return o&&n[0].startsWith(n[0].charAt(1))&&n[1].startsWith(n[1].charAt(1))&&n[2].startsWith(n[2].charAt(1))?n[0].charAt(0)+n[1].charAt(0)+n[2].charAt(0):n.join("")}function Eu(t,e,r,o,n){let i=[De(Math.round(t).toString(16)),De(Math.round(e).toString(16)),De(Math.round(r).toString(16)),De(i0(o))];return n&&i[0].startsWith(i[0].charAt(1))&&i[1].startsWith(i[1].charAt(1))&&i[2].startsWith(i[2].charAt(1))&&i[3].startsWith(i[3].charAt(1))?i[0].charAt(0)+i[1].charAt(0)+i[2].charAt(0)+i[3].charAt(0):i.join("")}function Au(t,e,r,o){let n=t/100,i=e/100,s=r/100,a=o/100,l=255*(1-n)*(1-a),c=255*(1-i)*(1-a),f=255*(1-s)*(1-a);return{r:l,g:c,b:f}}function Cs(t,e,r){let o=1-t/255,n=1-e/255,i=1-r/255,s=Math.min(o,n,i);return s===1?(o=0,n=0,i=0):(o=(o-s)/(1-s)*100,n=(n-s)/(1-s)*100,i=(i-s)/(1-s)*100),s*=100,{c:Math.round(o),m:Math.round(n),y:Math.round(i),k:Math.round(s)}}function i0(t){return Math.round(parseFloat(t)*255).toString(16)}function Ss(t){return jt(t)/255}function jt(t){return parseInt(t,16)}function Lu(t){return{r:t>>16,g:(t&65280)>>8,b:t&255}}var yo={aliceblue:"#f0f8ff",antiquewhite:"#faebd7",aqua:"#00ffff",aquamarine:"#7fffd4",azure:"#f0ffff",beige:"#f5f5dc",bisque:"#ffe4c4",black:"#000000",blanchedalmond:"#ffebcd",blue:"#0000ff",blueviolet:"#8a2be2",brown:"#a52a2a",burlywood:"#deb887",cadetblue:"#5f9ea0",chartreuse:"#7fff00",chocolate:"#d2691e",coral:"#ff7f50",cornflowerblue:"#6495ed",cornsilk:"#fff8dc",crimson:"#dc143c",cyan:"#00ffff",darkblue:"#00008b",darkcyan:"#008b8b",darkgoldenrod:"#b8860b",darkgray:"#a9a9a9",darkgreen:"#006400",darkgrey:"#a9a9a9",darkkhaki:"#bdb76b",darkmagenta:"#8b008b",darkolivegreen:"#556b2f",darkorange:"#ff8c00",darkorchid:"#9932cc",darkred:"#8b0000",darksalmon:"#e9967a",darkseagreen:"#8fbc8f",darkslateblue:"#483d8b",darkslategray:"#2f4f4f",darkslategrey:"#2f4f4f",darkturquoise:"#00ced1",darkviolet:"#9400d3",deeppink:"#ff1493",deepskyblue:"#00bfff",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1e90ff",firebrick:"#b22222",floralwhite:"#fffaf0",forestgreen:"#228b22",fuchsia:"#ff00ff",gainsboro:"#dcdcdc",ghostwhite:"#f8f8ff",goldenrod:"#daa520",gold:"#ffd700",gray:"#808080",green:"#008000",greenyellow:"#adff2f",grey:"#808080",honeydew:"#f0fff0",hotpink:"#ff69b4",indianred:"#cd5c5c",indigo:"#4b0082",ivory:"#fffff0",khaki:"#f0e68c",lavenderblush:"#fff0f5",lavender:"#e6e6fa",lawngreen:"#7cfc00",lemonchiffon:"#fffacd",lightblue:"#add8e6",lightcoral:"#f08080",lightcyan:"#e0ffff",lightgoldenrodyellow:"#fafad2",lightgray:"#d3d3d3",lightgreen:"#90ee90",lightgrey:"#d3d3d3",lightpink:"#ffb6c1",lightsalmon:"#ffa07a",lightseagreen:"#20b2aa",lightskyblue:"#87cefa",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#b0c4de",lightyellow:"#ffffe0",lime:"#00ff00",limegreen:"#32cd32",linen:"#faf0e6",magenta:"#ff00ff",maroon:"#800000",mediumaquamarine:"#66cdaa",mediumblue:"#0000cd",mediumorchid:"#ba55d3",mediumpurple:"#9370db",mediumseagreen:"#3cb371",mediumslateblue:"#7b68ee",mediumspringgreen:"#00fa9a",mediumturquoise:"#48d1cc",mediumvioletred:"#c71585",midnightblue:"#191970",mintcream:"#f5fffa",mistyrose:"#ffe4e1",moccasin:"#ffe4b5",navajowhite:"#ffdead",navy:"#000080",oldlace:"#fdf5e6",olive:"#808000",olivedrab:"#6b8e23",orange:"#ffa500",orangered:"#ff4500",orchid:"#da70d6",palegoldenrod:"#eee8aa",palegreen:"#98fb98",paleturquoise:"#afeeee",palevioletred:"#db7093",papayawhip:"#ffefd5",peachpuff:"#ffdab9",peru:"#cd853f",pink:"#ffc0cb",plum:"#dda0dd",powderblue:"#b0e0e6",purple:"#800080",rebeccapurple:"#663399",red:"#ff0000",rosybrown:"#bc8f8f",royalblue:"#4169e1",saddlebrown:"#8b4513",salmon:"#fa8072",sandybrown:"#f4a460",seagreen:"#2e8b57",seashell:"#fff5ee",sienna:"#a0522d",silver:"#c0c0c0",skyblue:"#87ceeb",slateblue:"#6a5acd",slategray:"#708090",slategrey:"#708090",snow:"#fffafa",springgreen:"#00ff7f",steelblue:"#4682b4",tan:"#d2b48c",teal:"#008080",thistle:"#d8bfd8",tomato:"#ff6347",turquoise:"#40e0d0",violet:"#ee82ee",wheat:"#f5deb3",white:"#ffffff",whitesmoke:"#f5f5f5",yellow:"#ffff00",yellowgreen:"#9acd32"};function Mu(t){let e={r:0,g:0,b:0},r=1,o=null,n=null,i=null,s=!1,a=!1;return typeof t=="string"&&(t=l0(t)),typeof t=="object"&&(Yt(t.r)&&Yt(t.g)&&Yt(t.b)?(e=Cu(t.r,t.g,t.b),s=!0,a=String(t.r).substr(-1)==="%"?"prgb":"rgb"):Yt(t.h)&&Yt(t.s)&&Yt(t.v)?(o=wo(t.s),n=wo(t.v),e=ku(t.h,o,n),s=!0,a="hsv"):Yt(t.h)&&Yt(t.s)&&Yt(t.l)?(o=wo(t.s),i=wo(t.l),e=Su(t.h,o,i),s=!0,a="hsl"):Yt(t.c)&&Yt(t.m)&&Yt(t.y)&&Yt(t.k)&&(e=Au(t.c,t.m,t.y,t.k),s=!0,a="cmyk"),Object.prototype.hasOwnProperty.call(t,"a")&&(r=t.a)),r=yn(r),{ok:s,format:t.format||a,r:Math.min(255,Math.max(e.r,0)),g:Math.min(255,Math.max(e.g,0)),b:Math.min(255,Math.max(e.b,0)),a:r}}var s0="[-\\+]?\\d+%?",a0="[-\\+]?\\d*\\.\\d+%?",ze="(?:"+a0+")|(?:"+s0+")",ks="[\\s|\\(]+("+ze+")[,|\\s]+("+ze+")[,|\\s]+("+ze+")\\s*\\)?",xn="[\\s|\\(]+("+ze+")[,|\\s]+("+ze+")[,|\\s]+("+ze+")[,|\\s]+("+ze+")\\s*\\)?",Zt={CSS_UNIT:new RegExp(ze),rgb:new RegExp("rgb"+ks),rgba:new RegExp("rgba"+xn),hsl:new RegExp("hsl"+ks),hsla:new RegExp("hsla"+xn),hsv:new RegExp("hsv"+ks),hsva:new RegExp("hsva"+xn),cmyk:new RegExp("cmyk"+xn),hex3:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex6:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,hex4:/^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,hex8:/^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/};function l0(t){if(t=t.trim().toLowerCase(),t.length===0)return!1;let e=!1;if(yo[t])t=yo[t],e=!0;else if(t==="transparent")return{r:0,g:0,b:0,a:0,format:"name"};let r=Zt.rgb.exec(t);return r?{r:r[1],g:r[2],b:r[3]}:(r=Zt.rgba.exec(t),r?{r:r[1],g:r[2],b:r[3],a:r[4]}:(r=Zt.hsl.exec(t),r?{h:r[1],s:r[2],l:r[3]}:(r=Zt.hsla.exec(t),r?{h:r[1],s:r[2],l:r[3],a:r[4]}:(r=Zt.hsv.exec(t),r?{h:r[1],s:r[2],v:r[3]}:(r=Zt.hsva.exec(t),r?{h:r[1],s:r[2],v:r[3],a:r[4]}:(r=Zt.cmyk.exec(t),r?{c:r[1],m:r[2],y:r[3],k:r[4]}:(r=Zt.hex8.exec(t),r?{r:jt(r[1]),g:jt(r[2]),b:jt(r[3]),a:Ss(r[4]),format:e?"name":"hex8"}:(r=Zt.hex6.exec(t),r?{r:jt(r[1]),g:jt(r[2]),b:jt(r[3]),format:e?"name":"hex"}:(r=Zt.hex4.exec(t),r?{r:jt(r[1]+r[1]),g:jt(r[2]+r[2]),b:jt(r[3]+r[3]),a:Ss(r[4]+r[4]),format:e?"name":"hex8"}:(r=Zt.hex3.exec(t),r?{r:jt(r[1]+r[1]),g:jt(r[2]+r[2]),b:jt(r[3]+r[3]),format:e?"name":"hex"}:!1))))))))))}function Yt(t){return typeof t=="number"?!Number.isNaN(t):Zt.CSS_UNIT.test(t)}var xo=class t{constructor(e="",r={}){if(e instanceof t)return e;typeof e=="number"&&(e=Lu(e)),this.originalInput=e;let o=Mu(e);this.originalInput=e,this.r=o.r,this.g=o.g,this.b=o.b,this.a=o.a,this.roundA=Math.round(100*this.a)/100,this.format=r.format??o.format,this.gradientType=r.gradientType,this.r<1&&(this.r=Math.round(this.r)),this.g<1&&(this.g=Math.round(this.g)),this.b<1&&(this.b=Math.round(this.b)),this.isValid=o.ok}isDark(){return this.getBrightness()<128}isLight(){return!this.isDark()}getBrightness(){let e=this.toRgb();return(e.r*299+e.g*587+e.b*114)/1e3}getLuminance(){let e=this.toRgb(),r,o,n,i=e.r/255,s=e.g/255,a=e.b/255;return i<=.03928?r=i/12.92:r=Math.pow((i+.055)/1.055,2.4),s<=.03928?o=s/12.92:o=Math.pow((s+.055)/1.055,2.4),a<=.03928?n=a/12.92:n=Math.pow((a+.055)/1.055,2.4),.2126*r+.7152*o+.0722*n}getAlpha(){return this.a}setAlpha(e){return this.a=yn(e),this.roundA=Math.round(100*this.a)/100,this}isMonochrome(){let{s:e}=this.toHsl();return e===0}toHsv(){let e=ys(this.r,this.g,this.b);return{h:e.h*360,s:e.s,v:e.v,a:this.a}}toHsvString(){let e=ys(this.r,this.g,this.b),r=Math.round(e.h*360),o=Math.round(e.s*100),n=Math.round(e.v*100);return this.a===1?`hsv(${r}, ${o}%, ${n}%)`:`hsva(${r}, ${o}%, ${n}%, ${this.roundA})`}toHsl(){let e=ws(this.r,this.g,this.b);return{h:e.h*360,s:e.s,l:e.l,a:this.a}}toHslString(){let e=ws(this.r,this.g,this.b),r=Math.round(e.h*360),o=Math.round(e.s*100),n=Math.round(e.l*100);return this.a===1?`hsl(${r}, ${o}%, ${n}%)`:`hsla(${r}, ${o}%, ${n}%, ${this.roundA})`}toHex(e=!1){return xs(this.r,this.g,this.b,e)}toHexString(e=!1){return"#"+this.toHex(e)}toHex8(e=!1){return Eu(this.r,this.g,this.b,this.a,e)}toHex8String(e=!1){return"#"+this.toHex8(e)}toHexShortString(e=!1){return this.a===1?this.toHexString(e):this.toHex8String(e)}toRgb(){return{r:Math.round(this.r),g:Math.round(this.g),b:Math.round(this.b),a:this.a}}toRgbString(){let e=Math.round(this.r),r=Math.round(this.g),o=Math.round(this.b);return this.a===1?`rgb(${e}, ${r}, ${o})`:`rgba(${e}, ${r}, ${o}, ${this.roundA})`}toPercentageRgb(){let e=r=>`${Math.round(Pt(r,255)*100)}%`;return{r:e(this.r),g:e(this.g),b:e(this.b),a:this.a}}toPercentageRgbString(){let e=r=>Math.round(Pt(r,255)*100);return this.a===1?`rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)`:`rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`}toCmyk(){return{...Cs(this.r,this.g,this.b)}}toCmykString(){let{c:e,m:r,y:o,k:n}=Cs(this.r,this.g,this.b);return`cmyk(${e}, ${r}, ${o}, ${n})`}toName(){if(this.a===0)return"transparent";if(this.a<1)return!1;let e="#"+xs(this.r,this.g,this.b,!1);for(let[r,o]of Object.entries(yo))if(e===o)return r;return!1}toString(e){let r=!!e;e=e??this.format;let o=!1,n=this.a<1&&this.a>=0;return!r&&n&&(e.startsWith("hex")||e==="name")?e==="name"&&this.a===0?this.toName():this.toRgbString():(e==="rgb"&&(o=this.toRgbString()),e==="prgb"&&(o=this.toPercentageRgbString()),(e==="hex"||e==="hex6")&&(o=this.toHexString()),e==="hex3"&&(o=this.toHexString(!0)),e==="hex4"&&(o=this.toHex8String(!0)),e==="hex8"&&(o=this.toHex8String()),e==="name"&&(o=this.toName()),e==="hsl"&&(o=this.toHslString()),e==="hsv"&&(o=this.toHsvString()),e==="cmyk"&&(o=this.toCmykString()),o||this.toHexString())}toNumber(){return(Math.round(this.r)<<16)+(Math.round(this.g)<<8)+Math.round(this.b)}clone(){return new t(this.toString())}lighten(e=10){let r=this.toHsl();return r.l+=e/100,r.l=bo(r.l),new t(r)}brighten(e=10){let r=this.toRgb();return r.r=Math.max(0,Math.min(255,r.r-Math.round(255*-(e/100)))),r.g=Math.max(0,Math.min(255,r.g-Math.round(255*-(e/100)))),r.b=Math.max(0,Math.min(255,r.b-Math.round(255*-(e/100)))),new t(r)}darken(e=10){let r=this.toHsl();return r.l-=e/100,r.l=bo(r.l),new t(r)}tint(e=10){return this.mix("white",e)}shade(e=10){return this.mix("black",e)}desaturate(e=10){let r=this.toHsl();return r.s-=e/100,r.s=bo(r.s),new t(r)}saturate(e=10){let r=this.toHsl();return r.s+=e/100,r.s=bo(r.s),new t(r)}greyscale(){return this.desaturate(100)}spin(e){let r=this.toHsl(),o=(r.h+e)%360;return r.h=o<0?360+o:o,new t(r)}mix(e,r=50){let o=this.toRgb(),n=new t(e).toRgb(),i=r/100,s={r:(n.r-o.r)*i+o.r,g:(n.g-o.g)*i+o.g,b:(n.b-o.b)*i+o.b,a:(n.a-o.a)*i+o.a};return new t(s)}analogous(e=6,r=30){let o=this.toHsl(),n=360/r,i=[this];for(o.h=(o.h-(n*e>>1)+720)%360;--e;)o.h=(o.h+n)%360,i.push(new t(o));return i}complement(){let e=this.toHsl();return e.h=(e.h+180)%360,new t(e)}monochromatic(e=6){let r=this.toHsv(),{h:o}=r,{s:n}=r,{v:i}=r,s=[],a=1/e;for(;e--;)s.push(new t({h:o,s:n,v:i})),i=(i+a)%1;return s}splitcomplement(){let e=this.toHsl(),{h:r}=e;return[this,new t({h:(r+72)%360,s:e.s,l:e.l}),new t({h:(r+216)%360,s:e.s,l:e.l})]}onBackground(e){let r=this.toRgb(),o=new t(e).toRgb(),n=r.a+o.a*(1-r.a);return new t({r:(r.r*r.a+o.r*o.a*(1-r.a))/n,g:(r.g*r.a+o.g*o.a*(1-r.a))/n,b:(r.b*r.a+o.b*o.a*(1-r.a))/n,a:n})}triad(){return this.polyad(3)}tetrad(){return this.polyad(4)}polyad(e){let r=this.toHsl(),{h:o}=r,n=[this],i=360/e;for(let s=1;s<e;s++)n.push(new t({h:(o+s*i)%360,s:r.s,l:r.l}));return n}equals(e){let r=new t(e);return this.format==="cmyk"||r.format==="cmyk"?this.toCmykString()===r.toCmykString():this.toRgbString()===r.toRgbString()}};var ct=t=>t??ht;var nt=class extends Nt{constructor(){super(),this.hasSlotController=new _r(this,"hint","label"),this.isSafeValue=!1,this.localize=new le(this),this.hasFocus=!1,this.isDraggingGridHandle=!1,this.inputValue="",this.hue=0,this.isEmpty=!0,this.saturation=100,this.brightness=100,this.alpha=100,this._value=null,this.defaultValue=this.getAttribute("value")||null,this.withLabel=!1,this.withHint=!1,this.hasEyeDropper=!1,this.label="",this.hint="",this.format="hex",this.size="m",this.placement="bottom-start",this.withoutFormatToggle=!1,this.name=null,this.disabled=!1,this.open=!1,this.opacity=!1,this.uppercase=!1,this.swatches="",this.required=!1,this.handleFocusIn=()=>{this.hasFocus=!0},this.handleFocusOut=()=>{this.hasFocus=!1},this.reportValidityAfterShow=()=>{this.removeEventListener("invalid",this.emitInvalid),this.reportValidity(),this.addEventListener("invalid",this.emitInvalid)},this.handleKeyDown=e=>{this.open&&e.key==="Escape"&&vo(this)&&(e.stopPropagation(),this.hide(),this.focus())},this.handleDocumentKeyDown=e=>{if(e.key==="Escape"&&this.open&&vo(this)){e.stopPropagation(),this.focus(),this.hide();return}e.key==="Tab"&&setTimeout(()=>{let r=this.getRootNode()instanceof ShadowRoot?document.activeElement?.shadowRoot?.activeElement:document.activeElement;(!this||r?.closest(this.tagName.toLowerCase())!==this)&&this.hide()})},this.handleDocumentMouseDown=e=>{let o=e.composedPath().some(n=>n instanceof Element&&(n.closest(".color-picker")||n===this.trigger));this&&!o&&this.hide()},this.addEventListener("focusin",this.handleFocusIn),this.addEventListener("focusout",this.handleFocusOut),this.opacity=this.hasAttribute("opacity"),this.uppercase=this.hasAttribute("uppercase");let t=this.getAttribute("format");(t==="rgb"||t==="hsl"||t==="hsv")&&(this.format=t),this.handleValueChange("",this.value||"")}static get validators(){let t=[bu()];return[...super.validators,...t]}get validationTarget(){return this.popup?.active?this.input:this.trigger}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}handleSizeChange(){Or(this.localName,this.size)}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}handleCopy(){this.input.select(),document.execCommand("copy"),this.previewButton.focus(),this.previewButton.classList.add("preview-color-copied"),this.previewButton.addEventListener("animationend",()=>{this.previewButton.classList.remove("preview-color-copied")})}handleFormatToggle(){let t=["hex","rgb","hsl","hsv"],e=(t.indexOf(this.format)+1)%t.length;this.format=t[e],this.setColor(this.value||""),this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}handleAlphaDrag(t){let e=this.shadowRoot.querySelector(".slider.alpha"),r=e.querySelector(".slider-handle"),{width:o}=e.getBoundingClientRect(),n=this.value,i=this.value;r.focus(),t.preventDefault(),bn(e,{onMove:s=>{this.alpha=Kt(s/o*100,0,100),this.syncValues(),this.value!==i&&(i=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))},onStop:()=>{this.value!==n&&(n=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))},initialEvent:t})}handleHueDrag(t){let e=this.shadowRoot.querySelector(".slider.hue"),r=e.querySelector(".slider-handle"),{width:o}=e.getBoundingClientRect(),n=this.value,i=this.value;r.focus(),t.preventDefault(),bn(e,{onMove:s=>{this.hue=Kt(s/o*360,0,360),this.syncValues(),this.value!==i&&(i=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input"))}))},onStop:()=>{this.value!==n&&(n=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))},initialEvent:t})}handleGridDrag(t){let e=this.shadowRoot.querySelector(".grid"),r=e.querySelector(".grid-handle"),{width:o,height:n}=e.getBoundingClientRect(),i=this.value,s=this.value;r.focus(),t.preventDefault(),this.isDraggingGridHandle=!0,bn(e,{onMove:(a,l)=>{this.saturation=Kt(a/o*100,0,100),this.brightness=Kt(100-l/n*100,0,100),this.syncValues(),this.value!==s&&(s=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))},onStop:()=>{this.isDraggingGridHandle=!1,this.value!==i&&(i=this.value,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))},initialEvent:t})}handleAlphaKeyDown(t){let e=t.shiftKey?10:1,r=this.value;t.key==="ArrowLeft"&&(t.preventDefault(),this.alpha=Kt(this.alpha-e,0,100),this.syncValues()),t.key==="ArrowRight"&&(t.preventDefault(),this.alpha=Kt(this.alpha+e,0,100),this.syncValues()),t.key==="Home"&&(t.preventDefault(),this.alpha=0,this.syncValues()),t.key==="End"&&(t.preventDefault(),this.alpha=100,this.syncValues()),this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleHueKeyDown(t){let e=t.shiftKey?10:1,r=this.value;t.key==="ArrowLeft"&&(t.preventDefault(),this.hue=Kt(this.hue-e,0,360),this.syncValues()),t.key==="ArrowRight"&&(t.preventDefault(),this.hue=Kt(this.hue+e,0,360),this.syncValues()),t.key==="Home"&&(t.preventDefault(),this.hue=0,this.syncValues()),t.key==="End"&&(t.preventDefault(),this.hue=360,this.syncValues()),this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleGridKeyDown(t){let e=t.shiftKey?10:1,r=this.value;t.key==="ArrowLeft"&&(t.preventDefault(),this.saturation=Kt(this.saturation-e,0,100),this.syncValues()),t.key==="ArrowRight"&&(t.preventDefault(),this.saturation=Kt(this.saturation+e,0,100),this.syncValues()),t.key==="ArrowUp"&&(t.preventDefault(),this.brightness=Kt(this.brightness+e,0,100),this.syncValues()),t.key==="ArrowDown"&&(t.preventDefault(),this.brightness=Kt(this.brightness-e,0,100),this.syncValues()),this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleInputChange(t){let e=t.target,r=this.value;t.stopPropagation(),this.input.value?(this.setColor(e.value),e.value=this.value||""):this.value="",this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleInputInput(t){this.updateValidity(),t.stopPropagation()}handleInputKeyDown(t){if(t.key==="Enter"){let e=this.value;this.input.value?(this.setColor(this.input.value),this.input.value=this.value,this.value!==e&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),setTimeout(()=>this.input.select())):this.hue=0}}handleTouchMove(t){t.preventDefault()}parseColor(t){if(!t||t.trim()==="")return null;let e=new xo(t);if(!e.isValid)return null;let r=e.toHsl(),o=e.toRgb(),n=e.toHsv();if(!o||o.r==null||o.g==null||o.b==null)return null;let i={h:r.h||0,s:(r.s||0)*100,l:(r.l||0)*100,a:r.a||0},s=e.toHexString(),a=e.toHex8String(),l={h:n.h||0,s:(n.s||0)*100,v:(n.v||0)*100,a:n.a||0};return{hsl:{h:i.h,s:i.s,l:i.l,string:this.setLetterCase(`hsl(${Math.round(i.h)}, ${Math.round(i.s)}%, ${Math.round(i.l)}%)`)},hsla:{h:i.h,s:i.s,l:i.l,a:i.a,string:this.setLetterCase(`hsla(${Math.round(i.h)}, ${Math.round(i.s)}%, ${Math.round(i.l)}%, ${i.a.toFixed(2).toString()})`)},hsv:{h:l.h,s:l.s,v:l.v,string:this.setLetterCase(`hsv(${Math.round(l.h)}, ${Math.round(l.s)}%, ${Math.round(l.v)}%)`)},hsva:{h:l.h,s:l.s,v:l.v,a:l.a,string:this.setLetterCase(`hsva(${Math.round(l.h)}, ${Math.round(l.s)}%, ${Math.round(l.v)}%, ${l.a.toFixed(2).toString()})`)},rgb:{r:o.r,g:o.g,b:o.b,string:this.setLetterCase(`rgb(${Math.round(o.r)}, ${Math.round(o.g)}, ${Math.round(o.b)})`)},rgba:{r:o.r,g:o.g,b:o.b,a:o.a||0,string:this.setLetterCase(`rgba(${Math.round(o.r)}, ${Math.round(o.g)}, ${Math.round(o.b)}, ${(o.a||0).toFixed(2).toString()})`)},hex:this.setLetterCase(s),hexa:this.setLetterCase(a)}}setColor(t){let e=this.parseColor(t);return e===null?!1:(this.hue=e.hsva.h,this.saturation=e.hsva.s,this.brightness=e.hsva.v,this.alpha=this.opacity?e.hsva.a*100:100,this.syncValues(),!0)}setLetterCase(t){return typeof t!="string"?"":this.uppercase?t.toUpperCase():t.toLowerCase()}async syncValues(){let t=this.parseColor(`hsva(${this.hue}, ${this.saturation}%, ${this.brightness}%, ${this.alpha/100})`);t!==null&&(this.format==="hsl"?this.inputValue=this.opacity?t.hsla.string:t.hsl.string:this.format==="rgb"?this.inputValue=this.opacity?t.rgba.string:t.rgb.string:this.format==="hsv"?this.inputValue=this.opacity?t.hsva.string:t.hsv.string:this.inputValue=this.opacity?t.hexa:t.hex,this.isSafeValue=!0,this.value=this.inputValue,await this.updateComplete,this.isSafeValue=!1)}handleAfterHide(){this.previewButton.classList.remove("preview-color-copied"),this.updateValidity()}handleAfterShow(){this.updateValidity()}handleEyeDropper(){if(!this.hasEyeDropper)return;new EyeDropper().open().then(e=>{let r=this.value;this.setColor(e.sRGBHex),this.value!==r&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}).catch(()=>{})}selectSwatch(t){let e=this.value;this.disabled||(this.setColor(t),this.value!==e&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getHexString(t,e,r,o=100){let n=new xo(`hsva(${t}, ${e}%, ${r}%, ${o/100})`);return n.isValid?n.toHex8String():""}stopNestedEventPropagation(t){t.stopImmediatePropagation()}handleFormatChange(){this.syncValues()}handleOpacityChange(){this.alpha=100}willUpdate(t){(t.has("value")||t.has("defaultValue"))&&this.handleValueChange(t.get("value")||"",this.value||""),super.willUpdate(t)}handleValueChange(t,e){if(this.isEmpty=!e,e||(this.hue=0,this.saturation=0,this.brightness=100,this.alpha=100),!this.isSafeValue){let r=this.parseColor(e);r!==null?(this.inputValue=this.value||"",this.hue=r.hsva.h,this.saturation=r.hsva.s,this.brightness=r.hsva.v,this.alpha=this.opacity?r.hsva.a*100:100,this.syncValues()):this.inputValue=t??""}this.requestUpdate()}focus(t){this.trigger.focus(t)}blur(){let t=this.trigger;this.hasFocus&&(t.focus({preventScroll:!0}),t.blur()),this.popup?.active&&this.hide()}getFormattedValue(t="hex"){let e=this.parseColor(`hsva(${this.hue}, ${this.saturation}%, ${this.brightness}%, ${this.alpha/100})`);if(e===null)return"";switch(t){case"hex":return e.hex;case"hexa":return e.hexa;case"rgb":return e.rgb.string;case"rgba":return e.rgba.string;case"hsl":return e.hsl.string;case"hsla":return e.hsla.string;case"hsv":return e.hsv.string;case"hsva":return e.hsva.string;default:return""}}reportValidity(){return!this.validity.valid&&!this.open?(this.addEventListener("wa-after-show",this.reportValidityAfterShow,{once:!0}),this.show(),this.disabled||this.dispatchEvent(new Tr),!1):super.reportValidity()}formResetCallback(){this.value=this.defaultValue,super.formResetCallback()}firstUpdated(t){super.firstUpdated(t),this.hasEyeDropper="EyeDropper"in window}handleTriggerClick(){this.open?this.hide():(this.show(),this.focus())}async handleTriggerKeyDown(t){if([" ","Enter"].includes(t.key)){t.preventDefault(),this.handleTriggerClick();return}}handleTriggerKeyUp(t){t.key===" "&&t.preventDefault()}updateAccessibleTrigger(){let t=this.trigger;t&&(t.setAttribute("aria-haspopup","true"),t.setAttribute("aria-expanded",this.open?"true":"false"))}async show(){if(!this.open)return this.open=!0,Pr(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Pr(this,"wa-after-hide")}addOpenListeners(){this.base.addEventListener("keydown",this.handleKeyDown),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),vn(this)}removeOpenListeners(){this.base&&this.base.removeEventListener("keydown",this.handleKeyDown),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Mr(this)}async handleOpenChange(){if(this.disabled){this.open=!1;return}this.updateAccessibleTrigger(),this.open?(this.dispatchEvent(new CustomEvent("wa-show")),this.addOpenListeners(),await this.updateComplete,this.base.hidden=!1,this.popup.active=!0,await $r(this.popup.popup,"show-with-scale"),this.dispatchEvent(new CustomEvent("wa-after-show"))):(this.dispatchEvent(new CustomEvent("wa-hide")),this.removeOpenListeners(),await $r(this.popup.popup,"hide-with-scale"),this.base.hidden=!0,this.popup.active=!1,this.dispatchEvent(new CustomEvent("wa-after-hide")))}render(){let t=this.isEmpty,e=this.hasSlotController.test("label","withLabel"),r=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!r,i=this.saturation,s=100-this.brightness,a=Array.isArray(this.swatches)?this.swatches.map(c=>typeof c=="string"?{color:c,label:c}:c):this.swatches.split(";").filter(c=>c.trim()!=="").map(c=>({color:c.trim(),label:c.trim()})),l=ft`
      <div
        part="base color-picker"
        class=${Et({"color-picker":!0})}
        aria-disabled=${this.disabled?"true":"false"}
        tabindex="-1"
      >
        <div
          part="grid"
          class="grid"
          style=${Xt({backgroundColor:this.getHexString(this.hue,100,100)})}
          @pointerdown=${this.handleGridDrag}
          @touchmove=${this.handleTouchMove}
        >
          <span
            part="grid-handle"
            class=${Et({"grid-handle":!0,"grid-handle-dragging":this.isDraggingGridHandle})}
            style=${Xt({top:`${s}%`,left:`${i}%`,backgroundColor:this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
            role="application"
            aria-label="HSV"
            tabindex=${ct(this.disabled?void 0:"0")}
            @keydown=${this.handleGridKeyDown}
          ></span>
        </div>

        <div class="controls">
          <div class="sliders">
            <div
              part="slider hue-slider"
              class="hue slider"
              @pointerdown=${this.handleHueDrag}
              @touchmove=${this.handleTouchMove}
            >
              <span
                part="slider-handle hue-slider-handle"
                class="slider-handle"
                style=${Xt({left:`${this.hue===0?0:100/(360/this.hue)}%`,backgroundColor:this.getHexString(this.hue,100,100)})}
                role="slider"
                aria-label="hue"
                aria-orientation="horizontal"
                aria-valuemin="0"
                aria-valuemax="360"
                aria-valuenow=${`${Math.round(this.hue)}`}
                tabindex=${ct(this.disabled?void 0:"0")}
                @keydown=${this.handleHueKeyDown}
              ></span>
            </div>

            ${this.opacity?ft`
                  <div
                    part="slider opacity-slider"
                    class="alpha slider transparent-bg"
                    @pointerdown="${this.handleAlphaDrag}"
                    @touchmove=${this.handleTouchMove}
                  >
                    <div
                      class="alpha-gradient"
                      style=${Xt({backgroundImage:`linear-gradient(
                          to right,
                          ${this.getHexString(this.hue,this.saturation,this.brightness,0)} 0%,
                          ${this.getHexString(this.hue,this.saturation,this.brightness,100)} 100%
                        )`})}
                    ></div>
                    <span
                      part="slider-handle opacity-slider-handle"
                      class="slider-handle"
                      style=${Xt({left:`${this.alpha}%`,backgroundColor:this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
                      role="slider"
                      aria-label="alpha"
                      aria-orientation="horizontal"
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow=${Math.round(this.alpha)}
                      tabindex=${ct(this.disabled?void 0:"0")}
                      @keydown=${this.handleAlphaKeyDown}
                    ></span>
                  </div>
                `:""}
          </div>

          <button
            type="button"
            part="preview"
            class="preview transparent-bg"
            aria-label=${this.localize.term("copy")}
            style=${Xt({"--preview-color":this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
            @click=${this.handleCopy}
          ></button>
        </div>

        <div class="user-input" aria-live="polite">
          <wa-input
            part="input"
            type="text"
            name=${this.name}
            size="s"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            .value=${t?"":this.inputValue}
            value=${t?"":this.inputValue}
            ?required=${this.required}
            ?disabled=${this.disabled}
            aria-label=${this.localize.term("currentValue")}
            @keydown=${this.handleInputKeyDown}
            @change=${this.handleInputChange}
            @input=${this.handleInputInput}
            @blur=${this.stopNestedEventPropagation}
            @focus=${this.stopNestedEventPropagation}
          ></wa-input>

          <wa-button-group>
            ${this.withoutFormatToggle?"":ft`
                  <wa-button
                    part="format-button"
                    size="s"
                    appearance="outlined"
                    aria-label=${this.localize.term("toggleColorFormat")}
                    exportparts="
                      base:format-button__base,
                      start:format-button__start,
                      label:format-button__label,
                      end:format-button__end,
                      caret:format-button__caret
                    "
                    @click=${this.handleFormatToggle}
                    @blur=${this.stopNestedEventPropagation}
                    @focus=${this.stopNestedEventPropagation}
                  >
                    ${this.setLetterCase(this.format)}
                  </wa-button>
                `}
            ${this.hasEyeDropper?ft`
                  <wa-button
                    part="eyedropper-button"
                    size="s"
                    appearance="outlined"
                    exportparts="
                      base:eyedropper-button__base,
                      start:eyedropper-button__start,
                      label:eyedropper-button__label,
                      end:eyedropper-button__end,
                      caret:eyedropper-button__caret
                    "
                    @click=${this.handleEyeDropper}
                    @blur=${this.stopNestedEventPropagation}
                    @focus=${this.stopNestedEventPropagation}
                  >
                    <wa-icon
                      library="system"
                      name="eyedropper"
                      variant="solid"
                      label=${this.localize.term("selectAColorFromTheScreen")}
                    ></wa-icon>
                  </wa-button>
                `:""}
          </wa-button-group>
        </div>

        ${a.length>0?ft`
              <div part="swatches" class="swatches">
                ${a.map(c=>{let f=this.parseColor(c.color);return f?ft`
                    <div
                      part="swatch"
                      class="swatch transparent-bg"
                      tabindex=${ct(this.disabled?void 0:"0")}
                      role="button"
                      aria-label=${c.label}
                      @click=${()=>this.selectSwatch(c.color)}
                      @keydown=${p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),this.selectSwatch(c.color))}}
                    >
                      <div class="swatch-color" style=${Xt({backgroundColor:f.hexa})}></div>
                    </div>
                  `:""})}
              </div>
            `:""}
      </div>
    `;return ft`
      <div
        class=${Et({container:!0,"form-control":!0,"form-control-has-label":o})}
        part="trigger-container form-control"
      >
        <div
          part="form-control-label"
          class=${Et({label:!0,"has-label":o})}
          id="form-control-label"
        >
          <slot name="label">${this.label}</slot>
        </div>

        <button
          id="trigger"
          part="trigger form-control-input"
          class=${Et({trigger:!0,"trigger-empty":t,"transparent-bg":!0,"form-control-input":!0})}
          style=${Xt({color:this.getHexString(this.hue,this.saturation,this.brightness,this.alpha)})}
          type="button"
          aria-labelledby="form-control-label"
          aria-describedby="hint"
          .disabled=${this.disabled}
          @click=${this.handleTriggerClick}
          @keydown=${this.handleTriggerKeyDown}
          @keyup=${this.handleTriggerKeyUp}
        ></button>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${Et({"has-slotted":n})}
          >${this.hint}</slot
        >
      </div>

      <wa-popup
        class="color-popup"
        anchor="trigger"
        placement=${this.placement}
        distance="0"
        skidding="0"
        flip
        flip-fallback-strategy="best-fit"
        shift
        shift-padding="10"
        aria-disabled=${this.disabled?"true":"false"}
        @wa-after-show=${this.handleAfterShow}
        @wa-after-hide=${this.handleAfterHide}
      >
        ${l}
      </wa-popup>
    `}};nt.css=[vu,Dr,wn,wu];nt.shadowRootOptions={...Nt.shadowRootOptions,delegatesFocus:!0};k([bt('[part~="base"]')],nt.prototype,"base",2);k([bt('[part~="input"]')],nt.prototype,"input",2);k([bt('[part~="form-control-label"]')],nt.prototype,"triggerLabel",2);k([bt('[part~="form-control-input"]')],nt.prototype,"triggerButton",2);k([bt(".color-popup")],nt.prototype,"popup",2);k([bt('[part~="preview"]')],nt.prototype,"previewButton",2);k([bt('[part~="trigger"]')],nt.prototype,"trigger",2);k([yt()],nt.prototype,"hasFocus",2);k([yt()],nt.prototype,"isDraggingGridHandle",2);k([yt()],nt.prototype,"inputValue",2);k([yt()],nt.prototype,"hue",2);k([yt()],nt.prototype,"isEmpty",2);k([yt()],nt.prototype,"saturation",2);k([yt()],nt.prototype,"brightness",2);k([yt()],nt.prototype,"alpha",2);k([yt()],nt.prototype,"value",1);k([O({attribute:"value",reflect:!0})],nt.prototype,"defaultValue",2);k([O({attribute:"with-label",reflect:!0,type:Boolean})],nt.prototype,"withLabel",2);k([O({attribute:"with-hint",reflect:!0,type:Boolean})],nt.prototype,"withHint",2);k([yt()],nt.prototype,"hasEyeDropper",2);k([O()],nt.prototype,"label",2);k([O({attribute:"hint"})],nt.prototype,"hint",2);k([O()],nt.prototype,"format",2);k([O({reflect:!0})],nt.prototype,"size",2);k([kt("size")],nt.prototype,"handleSizeChange",1);k([O({reflect:!0})],nt.prototype,"placement",2);k([O({attribute:"without-format-toggle",type:Boolean})],nt.prototype,"withoutFormatToggle",2);k([O({reflect:!0})],nt.prototype,"name",2);k([O({type:Boolean})],nt.prototype,"disabled",2);k([O({type:Boolean,reflect:!0})],nt.prototype,"open",2);k([O({type:Boolean})],nt.prototype,"opacity",2);k([O({type:Boolean})],nt.prototype,"uppercase",2);k([O()],nt.prototype,"swatches",2);k([O({type:Boolean,reflect:!0})],nt.prototype,"required",2);k([bc({passive:!1})],nt.prototype,"handleTouchMove",1);k([kt("format",{waitUntilFirstUpdate:!0})],nt.prototype,"handleFormatChange",1);k([kt("opacity",{waitUntilFirstUpdate:!0})],nt.prototype,"handleOpacityChange",1);k([kt("value")],nt.prototype,"handleValueChange",1);k([kt("open",{waitUntilFirstUpdate:!0})],nt.prototype,"handleOpenChange",1);nt=k([Tt("wa-color-picker")],nt);nt.disableWarning?.("change-in-update");var Pu=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};function $u(t,e){let r=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!r&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&c0(e)})}function c0(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;let r=[...e.elements];if(r.length===1){e.requestSubmit(null);return}let o=r.find(n=>n.type==="submit"&&!n.matches(":disabled"));o&&(["input","button"].includes(o.localName)?e.requestSubmit(o):o.click())}var Tu=mt`
  :host {
    border-width: 0;
  }

  :host(:focus) {
    outline: none;
  }

  .text-field {
    display: flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    transition: inherit;
    height: var(--wa-form-control-height);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    cursor: text;
    color: var(--wa-form-control-value-color);
    font-size: var(--wa-form-control-value-font-size);
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    vertical-align: middle;
    width: 100%;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    background-color: var(--wa-form-control-background-color);
    box-shadow: var(--box-shadow);
    padding: 0 var(--wa-form-control-padding-inline);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Only ring the field when the text input has focus, not inner buttons */
    &:has(input:focus, textarea:focus) {
      outline-color: var(--wa-color-focus);
    }

    /* Style disabled inputs */
    &:has(:disabled) {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .text-field {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .text-field {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .text-field {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  :host([pill]) .text-field {
    border-radius: var(--wa-border-radius-pill) !important;
  }

  .text-field {
    /* Show autofill styles over the entire text field, not just the native <input> */
    &:has(:autofill),
    &:has(:-webkit-autofill) {
      background-color: var(--wa-color-brand-fill-quiet) !important;
    }

    input,
    textarea {
      /*
      Fixes an alignment issue with placeholders.
      https://github.com/shoelace-style/webawesome/issues/342
    */
      height: 100%;

      padding: 0;
      border: none;
      outline: none;
      box-shadow: none;
      margin: 0;
      cursor: inherit;
      -webkit-appearance: none;
      font: inherit;

      /* Turn off Safari's autofill styles */
      &:-webkit-autofill,
      &:-webkit-autofill:hover,
      &:-webkit-autofill:focus,
      &:-webkit-autofill:active {
        -webkit-background-clip: text;
        background-color: transparent;
        -webkit-text-fill-color: inherit;
      }
    }
  }

  input {
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
    transition: inherit;

    /* prettier-ignore */
    background-color: rgb(118 118 118 / 0); /* ensures proper placeholder styles in webkit's date input */
    height: calc(var(--wa-form-control-height) - var(--border-width) * 2);
    padding-block: 0;
    color: inherit;

    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }

    &::-webkit-search-decoration,
    &::-webkit-search-cancel-button,
    &::-webkit-search-results-button,
    &::-webkit-search-results-decoration {
      -webkit-appearance: none;
    }

    &:focus {
      outline: none;
    }
  }

  textarea {
    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }
  }

  .start,
  .end {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;

    &::slotted(wa-icon) {
      color: var(--wa-color-neutral-on-quiet);
    }
  }

  .start::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  .end::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  /*
   * Clearable + Password Toggle
   */

  .clear,
  .password-toggle {
    position: relative;
    display: inline-flex;
    align-self: center;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    height: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    border-radius: var(--wa-border-radius-s);
    background: none;
    padding: 0;
    transition: var(--wa-transition-normal) color;
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half of that growth on each side. Keeps the
       glyph flush with the field's trailing padding edge, like every other form control. */
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.125em);
    margin-inline-end: -0.125em;

    &::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      height: var(--wa-form-control-height);
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  /* Don't show the browser's password toggle in Edge */
  ::-ms-reveal {
    display: none;
  }

  /* Hide the built-in number spinner */
  :host([without-spin-buttons]) input[type='number'] {
    -moz-appearance: textfield;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      display: none;
    }
  }
`;var Cn=()=>({checkValidity(t){let e=t.input,r={message:"",isValid:!0,invalidKeys:[]};if(!e)return r;let o=!0;if("checkValidity"in e&&(o=e.checkValidity()),o)return r;if(r.isValid=!1,"validationMessage"in e&&(r.message=e.validationMessage),!("validity"in e))return r.invalidKeys.push("customError"),r;for(let n in e.validity){if(n==="valid")continue;let i=n;e.validity[i]&&r.invalidKeys.push(i)}return r}});var{I:u0}=uc,Ou=t=>t,Du=t=>t===null||typeof t!="object"&&typeof t!="function";var zu=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var Sn=t=>t.strings===void 0,_u=()=>document.createComment(""),zr=(t,e,r)=>{let o=t._$AA.parentNode,n=e===void 0?t._$AB:e._$AA;if(r===void 0){let i=o.insertBefore(_u(),n),s=o.insertBefore(_u(),n);r=new u0(i,s,t,t.options)}else{let i=r._$AB.nextSibling,s=r._$AM,a=s!==t;if(a){let l;r._$AQ?.(t),r._$AM=t,r._$AP!==void 0&&(l=t._$AU)!==s._$AU&&r._$AP(l)}if(i!==n||a){let l=r._$AA;for(;l!==i;){let c=Ou(l).nextSibling;Ou(o).insertBefore(l,n),l=c}}}return r},Re=(t,e,r=t)=>(t._$AI(e,r),t),d0={},kn=(t,e=d0)=>t._$AH=e,Ru=t=>t._$AH,En=t=>{t._$AR(),t._$AA.remove()};var Es=Rt(class extends Wt{constructor(t){if(super(t),t.type!==zt.PROPERTY&&t.type!==zt.ATTRIBUTE&&t.type!==zt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Sn(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===xt||e===ht)return e;let r=t.element,o=t.name;if(t.type===zt.PROPERTY){if(e===r[o])return xt}else if(t.type===zt.BOOLEAN_ATTRIBUTE){if(!!e===r.hasAttribute(o))return xt}else if(t.type===zt.ATTRIBUTE&&r.getAttribute(o)===e+"")return xt;return kn(t),e}});var at=class extends Nt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new _r(this,"hint","label"),this.localize=new le(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Cn()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}handleSizeChange(){Or(this.localName,this.size)}handleChange(t){this.value=this.input.value,this.relayNativeEvent(t,{bubbles:!0,composed:!0})}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new Pu),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(t){$u(t,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(t){if(super.updated(t),t.has("value")||t.has("defaultValue")||t.has("type")){let e=["number","date","time","datetime-local"];this.input&&e.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,r="none"){this.input.setSelectionRange(t,e,r)}setRangeText(t,e,r,o="preserve"){let n=e??this.input.selectionStart,i=r??this.input.selectionEnd;this.input.setRangeText(t,n,i,o),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),r=this.label?!0:!!t,o=this.hint?!0:!!e,n=this.withClear&&!this.disabled&&!this.readonly,i=(!this.didSSR||this.hasUpdated)&&n&&(typeof this.value=="number"||this.value&&this.value.length>0);return ft`
      <label
        part="form-control-label label"
        class=${Et({label:!0,"has-label":r})}
        for="input"
        aria-hidden=${r?"false":"true"}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div part="base input-wrapper" class="text-field">
        <slot name="start" part="start" class="start"></slot>

        <input
          part="input"
          id="input"
          class="control"
          type=${this.type==="password"&&this.passwordVisible?"text":this.type}
          title=${this.title}
          name=${ct(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${ct(this.placeholder)}
          minlength=${ct(this.minlength)}
          maxlength=${ct(this.maxlength)}
          min=${ct(this.min)}
          max=${ct(this.max)}
          step=${ct(this.step)}
          .value=${Es(this.value??"")}
          autocapitalize=${ct(this.autocapitalize)}
          autocomplete=${ct(this.autocomplete)}
          autocorrect=${this.autocorrect?"on":"off"}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${ct(this.pattern)}
          enterkeyhint=${ct(this.enterkeyhint)}
          inputmode=${ct(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        ${i?ft`
              <button
                part="clear-button"
                class="clear"
                type="button"
                aria-label=${this.localize.term("clearEntry")}
                @click=${this.handleClearClick}
                tabindex="-1"
              >
                <slot name="clear-icon">
                  <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                </slot>
              </button>
            `:""}
        ${this.passwordToggle&&!this.disabled?ft`
              <button
                part="password-toggle-button"
                class="password-toggle"
                type="button"
                aria-label=${this.localize.term(this.passwordVisible?"hidePassword":"showPassword")}
                @click=${this.handlePasswordToggle}
              >
                ${this.passwordVisible?ft`
                      <slot name="hide-password-icon">
                        <wa-icon name="eye-slash" library="system" variant="regular"></wa-icon>
                      </slot>
                    `:ft`
                      <slot name="show-password-icon">
                        <wa-icon name="eye" library="system" variant="regular"></wa-icon>
                      </slot>
                    `}
              </button>
            `:""}

        <slot name="end" part="end" class="end"></slot>
      </div>

      <slot
        id="hint"
        part="hint"
        name="hint"
        class=${Et({"has-slotted":o})}
        aria-hidden=${o?"false":"true"}
        >${this.hint}</slot
      >
    `}};at.css=[Dr,wn,Tu];at.shadowRootOptions={...Nt.shadowRootOptions,delegatesFocus:!0};k([bt("input")],at.prototype,"input",2);k([O()],at.prototype,"title",2);k([O({reflect:!0})],at.prototype,"type",2);k([yt()],at.prototype,"value",1);k([O({attribute:"value",reflect:!0})],at.prototype,"defaultValue",2);k([O({reflect:!0})],at.prototype,"size",2);k([kt("size")],at.prototype,"handleSizeChange",1);k([O({reflect:!0})],at.prototype,"appearance",2);k([O({type:Boolean,reflect:!0})],at.prototype,"pill",2);k([O()],at.prototype,"label",2);k([O({attribute:"hint"})],at.prototype,"hint",2);k([O({attribute:"with-clear",type:Boolean})],at.prototype,"withClear",2);k([O()],at.prototype,"placeholder",2);k([O({type:Boolean,reflect:!0})],at.prototype,"readonly",2);k([O({attribute:"password-toggle",type:Boolean})],at.prototype,"passwordToggle",2);k([O({attribute:"password-visible",type:Boolean})],at.prototype,"passwordVisible",2);k([O({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],at.prototype,"withoutSpinButtons",2);k([O({type:Boolean,reflect:!0})],at.prototype,"required",2);k([O()],at.prototype,"pattern",2);k([O({type:Number})],at.prototype,"minlength",2);k([O({type:Number})],at.prototype,"maxlength",2);k([O()],at.prototype,"min",2);k([O()],at.prototype,"max",2);k([O()],at.prototype,"step",2);k([O()],at.prototype,"autocapitalize",2);k([O({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="off"),toAttribute:t=>t?"on":"off"}})],at.prototype,"autocorrect",2);k([O()],at.prototype,"autocomplete",2);k([O({type:Boolean})],at.prototype,"autofocus",2);k([O()],at.prototype,"enterkeyhint",2);k([O({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],at.prototype,"spellcheck",2);k([O()],at.prototype,"inputmode",2);k([O({attribute:"with-label",type:Boolean})],at.prototype,"withLabel",2);k([O({attribute:"with-hint",type:Boolean})],at.prototype,"withHint",2);k([kt("step",{waitUntilFirstUpdate:!0})],at.prototype,"handleStepChange",1);at=k([Tt("wa-input")],at);at.disableWarning?.("change-in-update");var Iu=mt`
  @layer wa-component {
    :host {
      display: inline-block;

      /* Workaround because Chrome doesn't like :host(:has()) below
       * https://issues.chromium.org/issues/40062355
       * Firefox doesn't like this nested rule, so both are needed */
      &:has(wa-badge) {
        position: relative;
      }
    }

    /* Apply relative positioning only when needed to position wa-badge
     * This avoids creating a new stacking context for every button */
    :host(:has(wa-badge)) {
      position: relative;
    }
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    transition-property: background, border, box-shadow, color, opacity, transform;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    transform-origin: center;
    cursor: pointer;
    padding: 0 var(--wa-form-control-padding-inline);
    font-family: inherit;
    font-size: inherit;
    font-weight: var(--wa-font-weight-action);
    height: var(--wa-form-control-height);
    width: 100%;

    background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));

    border-color: transparent;
    color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-form-control-border-radius));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-form-control-border-radius));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-form-control-border-radius));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-form-control-border-radius));
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
  }

  /* Hover and active transforms */
  .button:not(.disabled):not(.loading) {
    @media (hover: hover) {
      &:hover {
        transform: var(--wa-button-transform-hover);
      }
    }
    &:active {
      transform: var(--wa-button-transform-active);
    }

    @media (prefers-reduced-motion: reduce) {
      &:hover,
      &:active {
        transform: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled-outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='accent']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
        var(--wa-color-mix-active)
      );
    }
  }

  /* Focus states */
  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled state */
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    /* When disabled, prevent mouse events from bubbling up from children */
    .button {
      pointer-events: none;
    }
  }

  /* Keep it last so Safari doesn't stop parsing this block */
  .button::-moz-focus-inner {
    border: 0;
  }

  /* Icon buttons */
  .button.is-icon-button {
    outline-offset: 2px;
    width: var(--wa-form-control-height);
    aspect-ratio: 1;
  }

  /* Icon buttons with a caret need to grow to fit both the icon and the caret */
  .button.is-icon-button.caret {
    width: auto;
    aspect-ratio: auto;
    min-width: var(--wa-form-control-height);
  }

  /* Pill modifier */
  :host([pill]) .button {
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-border-radius-pill));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-border-radius-pill));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-border-radius-pill));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-border-radius-pill));
  }

  /*
   * Label
   */

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .label {
    display: inline-block;
  }

  .is-icon-button .label {
    display: flex;
    justify-content: center;
  }

  .label::slotted(wa-icon) {
    align-self: center;
  }

  /*
   * Caret modifier
   */

  wa-icon[part='caret'] {
    display: flex;
    align-self: center;
    align-items: center;

    &::part(svg) {
      width: 0.875em;
      height: 0.875em;
    }

    .button:has(&) .end {
      display: none;
    }
  }

  /*
   * Loading modifier
   */

  .loading {
    position: relative;
    cursor: wait;

    .start,
    .label,
    .end,
    .caret {
      /* Hidden with opacity, not visibility, so the label stays in the accessibility tree */
      opacity: 0;

      /* Unlike visibility: hidden, opacity leaves the content clickable */
      pointer-events: none;
    }

    wa-spinner {
      --indicator-color: currentColor;
      --track-color: color-mix(in oklab, currentColor, transparent 90%);

      position: absolute;
      font-size: 1em;
      height: 1em;
      width: 1em;
      top: calc(50% - 0.5em);
      left: calc(50% - 0.5em);
    }
  }

  /*
   * Badges
   */

  .button ::slotted(wa-badge) {
    border-color: var(--wa-color-surface-default);
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  :host(:dir(rtl)) ::slotted(wa-badge) {
    translate: -50% -50%;
  }

  /*
  * Button spacing
  */

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.75em;
  }

  slot[name='end']::slotted(*),
  .button:not(.visually-hidden-label) [part='caret'] {
    margin-inline-start: 0.75em;
  }
`;var Fu=mt`
  :where(:root),
  .wa-neutral,
  :host([variant='neutral']) {
    --wa-color-fill-loud: var(--wa-color-neutral-fill-loud);
    --wa-color-fill-normal: var(--wa-color-neutral-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-neutral-fill-quiet);
    --wa-color-border-loud: var(--wa-color-neutral-border-loud);
    --wa-color-border-normal: var(--wa-color-neutral-border-normal);
    --wa-color-border-quiet: var(--wa-color-neutral-border-quiet);
    --wa-color-on-loud: var(--wa-color-neutral-on-loud);
    --wa-color-on-normal: var(--wa-color-neutral-on-normal);
    --wa-color-on-quiet: var(--wa-color-neutral-on-quiet);
  }

  .wa-brand,
  :host([variant='brand']) {
    --wa-color-fill-loud: var(--wa-color-brand-fill-loud);
    --wa-color-fill-normal: var(--wa-color-brand-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-brand-fill-quiet);
    --wa-color-border-loud: var(--wa-color-brand-border-loud);
    --wa-color-border-normal: var(--wa-color-brand-border-normal);
    --wa-color-border-quiet: var(--wa-color-brand-border-quiet);
    --wa-color-on-loud: var(--wa-color-brand-on-loud);
    --wa-color-on-normal: var(--wa-color-brand-on-normal);
    --wa-color-on-quiet: var(--wa-color-brand-on-quiet);
  }

  .wa-success,
  :host([variant='success']) {
    --wa-color-fill-loud: var(--wa-color-success-fill-loud);
    --wa-color-fill-normal: var(--wa-color-success-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-success-fill-quiet);
    --wa-color-border-loud: var(--wa-color-success-border-loud);
    --wa-color-border-normal: var(--wa-color-success-border-normal);
    --wa-color-border-quiet: var(--wa-color-success-border-quiet);
    --wa-color-on-loud: var(--wa-color-success-on-loud);
    --wa-color-on-normal: var(--wa-color-success-on-normal);
    --wa-color-on-quiet: var(--wa-color-success-on-quiet);
  }

  .wa-warning,
  :host([variant='warning']) {
    --wa-color-fill-loud: var(--wa-color-warning-fill-loud);
    --wa-color-fill-normal: var(--wa-color-warning-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-warning-fill-quiet);
    --wa-color-border-loud: var(--wa-color-warning-border-loud);
    --wa-color-border-normal: var(--wa-color-warning-border-normal);
    --wa-color-border-quiet: var(--wa-color-warning-border-quiet);
    --wa-color-on-loud: var(--wa-color-warning-on-loud);
    --wa-color-on-normal: var(--wa-color-warning-on-normal);
    --wa-color-on-quiet: var(--wa-color-warning-on-quiet);
  }

  .wa-danger,
  :host([variant='danger']) {
    --wa-color-fill-loud: var(--wa-color-danger-fill-loud);
    --wa-color-fill-normal: var(--wa-color-danger-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-danger-fill-quiet);
    --wa-color-border-loud: var(--wa-color-danger-border-loud);
    --wa-color-border-normal: var(--wa-color-danger-border-normal);
    --wa-color-border-quiet: var(--wa-color-danger-border-quiet);
    --wa-color-on-loud: var(--wa-color-danger-on-loud);
    --wa-color-on-normal: var(--wa-color-danger-on-normal);
    --wa-color-on-quiet: var(--wa-color-danger-on-quiet);
  }
`;var Bu=Symbol.for(""),f0=t=>{if(t?.r===Bu)return t?._$litStatic$};var As=(t,...e)=>({_$litStatic$:e.reduce((r,o,n)=>r+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+t[n+1],t[0]),r:Bu}),Nu=new Map,Ls=t=>(e,...r)=>{let o=r.length,n,i,s=[],a=[],l,c=0,f=!1;for(;c<o;){for(l=e[c];c<o&&(i=r[c],(n=f0(i))!==void 0);)l+=n+e[++c],f=!0;c!==o&&a.push(i),s.push(l),c++}if(c===o&&s.push(e[o]),f){let p=s.join("$$lit$$");(e=Nu.get(p))===void 0&&(s.raw=s,Nu.set(p,e=s)),r=a}return t(e,...r)},An=Ls(ft),T5=Ls(sc),O5=Ls(ac);var ut=class extends Nt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new _r(this,"[default]","start","end"),this.localize=new le(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Cn()]}handleSizeChange(){Or(this.localName,this.size)}constructLightDOMButton(){let t=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()}handleInvalid(){this.dispatchEvent(new Tr)}handleLabelSlotChange(){let t=this.labelSlot.assignedNodes({flatten:!0}),e=!1,r=!1,o=!1,n=!1;[...t].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(r=!0,e||(e=s.label!==void 0)):n=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(o=!0)}),this.isIconButton=r&&!o&&!n,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=this.isLink(),e=t?As`a`:As`button`;return An`
      <${e}
        part="base button"
        class=${Et({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${ct(t?void 0:this.disabled)}
        type=${ct(t?void 0:this.type)}
        title=${this.title}
        name=${ct(t?void 0:this.name)}
        value=${ct(t?void 0:this.value)}
        href=${ct(t?this.href:void 0)}
        target=${ct(t?this.target:void 0)}
        download=${ct(t?this.download:void 0)}
        rel=${ct(t&&this.rel?this.rel:void 0)}
        role=${ct(t?void 0:"button")}
        aria-disabled=${ct(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?An`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?An`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};ut.shadowRootOptions={...Nt.shadowRootOptions,delegatesFocus:!0};ut.css=[Iu,Fu,Dr];k([bt(".button")],ut.prototype,"button",2);k([bt("slot:not([name])")],ut.prototype,"labelSlot",2);k([yt()],ut.prototype,"invalid",2);k([yt()],ut.prototype,"isIconButton",2);k([O()],ut.prototype,"title",2);k([O({reflect:!0})],ut.prototype,"variant",2);k([O({reflect:!0})],ut.prototype,"appearance",2);k([O({reflect:!0})],ut.prototype,"size",2);k([kt("size")],ut.prototype,"handleSizeChange",1);k([O({attribute:"with-caret",type:Boolean,reflect:!0})],ut.prototype,"withCaret",2);k([O({attribute:"with-start",type:Boolean})],ut.prototype,"withStart",2);k([O({attribute:"with-end",type:Boolean})],ut.prototype,"withEnd",2);k([O({type:Boolean})],ut.prototype,"disabled",2);k([O({type:Boolean,reflect:!0})],ut.prototype,"loading",2);k([O({type:Boolean,reflect:!0})],ut.prototype,"pill",2);k([O()],ut.prototype,"type",2);k([O({reflect:!0})],ut.prototype,"name",2);k([O({reflect:!0})],ut.prototype,"value",2);k([O({reflect:!0})],ut.prototype,"href",2);k([O()],ut.prototype,"target",2);k([O()],ut.prototype,"rel",2);k([O()],ut.prototype,"download",2);k([O({attribute:"formaction"})],ut.prototype,"formAction",2);k([O({attribute:"formenctype"})],ut.prototype,"formEnctype",2);k([O({attribute:"formmethod"})],ut.prototype,"formMethod",2);k([O({attribute:"formnovalidate",type:Boolean})],ut.prototype,"formNoValidate",2);k([O({attribute:"formtarget"})],ut.prototype,"formTarget",2);k([kt("disabled",{waitUntilFirstUpdate:!0})],ut.prototype,"handleDisabledChange",1);k([kt("href")],ut.prototype,"handleHrefChange",1);k([kt("loading",{waitUntilFirstUpdate:!0})],ut.prototype,"handleLoadingChange",1);ut=k([Tt("wa-button")],ut);ut.disableWarning?.("change-in-update");var Vu=mt`
  :host {
    --track-width: 2px;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --speed: 2s;
    --size: 1em;

    /*
      Resizing a spinner element using anything but font-size will break the animation because the animation uses em
      units. Therefore, if a spinner is used in a flex container without \`flex: none\` applied, the spinner can
      grow/shrink and break the animation. The use of \`flex: none\` on the host element prevents this by always having
      the spinner sized according to its actual dimensions.
    */
    flex: none;
    display: inline-flex;
    width: var(--size);
    height: var(--size);
  }

  svg {
    width: 100%;
    height: 100%;
    aspect-ratio: 1;
    animation: spin var(--speed) linear infinite;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - var(--track-width) / 2);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
    r: var(--radius);
    fill: none;
    stroke-width: var(--track-width);
  }

  .track {
    stroke: var(--track-color);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: calc(0.597 * var(--circumference)), calc(0.796 * var(--circumference));
    stroke-dashoffset: calc(-0.04 * var(--circumference));
    animation: dash 1.5s ease-in-out infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: calc(0.008 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.278 * var(--circumference));
    }
    100% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.987 * var(--circumference));
    }
  }
`;var Ms=class extends Dt{constructor(){super(...arguments),this.localize=new le(this)}render(){return ft`
      <svg
        part="base spinner"
        role="progressbar"
        aria-label=${this.localize.term("loading")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}};Ms.css=Vu;Ms=k([Tt("wa-spinner")],Ms);var Hu=mt`
  :host {
    display: inline-flex;
  }

  .button-group {
    display: flex;
    position: relative;
    isolation: isolate;
    flex-wrap: wrap;

    @media (hover: hover) {
      > :hover,
      &::slotted(:hover) {
        z-index: 1;
      }
    }

    /* Focus and checked are always on top */
    > :focus,
    &::slotted(:focus),
    > [aria-checked='true'],
    &::slotted([aria-checked='true']),
    > [checked],
    &::slotted([checked]) {
      z-index: 2 !important;
    }

    :host([orientation='horizontal']) & {
      flex-direction: row;
    }

    :host([orientation='vertical']) & {
      flex-direction: column;
    }
  }

  /* Set custom properties to be inherited by slotted buttons */
  :host([orientation='horizontal']) {
    --_button-horizontal-indent: var(--wa-form-control-border-width);
    --_button-horizontal-indent-outlined: calc(var(--wa-form-control-border-width) * -1);

    ::slotted(:first-child) {
      --_button-horizontal-indent: 0;
      --_button-horizontal-indent-outlined: 0;
    }
  }

  :host([orientation='vertical']) {
    --_button-vertical-indent: var(--wa-form-control-border-width);
    --_button-vertical-indent-outlined: calc(var(--wa-form-control-border-width) * -1);

    ::slotted(:first-child) {
      --_button-vertical-indent: 0;
      --_button-vertical-indent-outlined: 0;
    }
  }

  /* All buttons that are not in front or at the end get their border radius removed */
  ::slotted(:not(:first-child):not(:last-child)) {
    --_button-start-start-radius: 0;
    --_button-start-end-radius: 0;
    --_button-end-start-radius: 0;
    --_button-end-end-radius: 0;
  }

  /* Remove leading and trailing buttons border radius individually */
  :host([orientation='horizontal']) {
    ::slotted(:first-child:not(:last-child)) {
      --_button-start-end-radius: 0;
      --_button-end-end-radius: 0;
    }

    ::slotted(:last-child:not(:first-child)) {
      --_button-start-start-radius: 0;
      --_button-end-start-radius: 0;
    }
  }

  :host([orientation='vertical']) {
    ::slotted(:first-child:not(:last-child)) {
      --_button-end-start-radius: 0;
      --_button-end-end-radius: 0;
    }

    ::slotted(:last-child:not(:first-child)) {
      --_button-start-start-radius: 0;
      --_button-start-end-radius: 0;
    }
  }
`;var Ie=class extends Dt{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}updated(t){super.updated(t),t.has("orientation")&&this.setAttribute("aria-orientation",this.orientation)}handleFocus(t){Ln(t.target)?.classList.add("button-focus")}handleBlur(t){Ln(t.target)?.classList.remove("button-focus")}handleMouseOver(t){Ln(t.target)?.classList.add("button-hover")}handleMouseOut(t){Ln(t.target)?.classList.remove("button-hover")}render(){return ft`
      <slot
        part="base"
        class="button-group"
        role="${this.disableRole?"presentation":"group"}"
        aria-label=${this.label}
        aria-orientation=${this.orientation}
        @focusout=${this.handleBlur}
        @focusin=${this.handleFocus}
        @mouseover=${this.handleMouseOver}
        @mouseout=${this.handleMouseOut}
      ></slot>
    `}};Ie.css=[Hu];k([bt("slot")],Ie.prototype,"defaultSlot",2);k([yt()],Ie.prototype,"disableRole",2);k([yt()],Ie.prototype,"hasOutlined",2);k([O()],Ie.prototype,"label",2);k([O({reflect:!0})],Ie.prototype,"orientation",2);Ie=k([Tt("wa-button-group")],Ie);function Ln(t){let e="wa-button, wa-radio-button";return t.closest(e)??t.querySelector(e)}var Wu=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};var qu=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};var ju=mt`
  :host {
    --primary-color: currentColor;
    --primary-opacity: 1;
    --secondary-color: currentColor;
    --secondary-opacity: 0.4;
    --rotate-angle: 0deg;

    box-sizing: content-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: -0.125em;
  }

  /* #region Canvas — the box the icon is centered within (mirrors Font Awesome's icon canvas). Orthogonal to font-size. */

  /* Fixed width (default): 1.25em × 1em (20 × 16px) */
  :host(:not([canvas])),
  :host([canvas='fixed']) {
    width: 1.25em;
    height: 1em;
    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Auto: hug the icon's width. \`auto-width\` is the deprecated alias for canvas="auto". */
  :host([canvas='auto']),
  :host([auto-width]:not([canvas])) {
    width: auto;
    height: 1em;
  }

  /* Square: 1.25em × 1.25em (20 × 20px) */
  :host([canvas='square']) {
    width: 1.25em;
    height: 1.25em;
    min-width: 1.25em;
    min-height: 1.25em;
  }

  /* Roomy: 1.5em × 1.5em (24 × 24px) */
  :host([canvas='roomy']) {
    width: 1.5em;
    height: 1.5em;
    min-width: 1.5em;
    min-height: 1.5em;
  }

  /* #endregion */

  svg {
    /* NOTE: Avoid setting fill here. A stylesheet rule beats SVG presentation attributes, breaking stroke-based
       libraries like Lucide (fill="none" stroke="currentColor") and attribute-based mutators (issue #1733). The default
       library applies fill="currentColor" in its mutator instead. */
    height: 1em;
    overflow: visible;
    width: auto;

    /* Duotone colors with path-specific opacity fallback */
    path[data-duotone-primary] {
      color: var(--primary-color);
      opacity: var(--path-opacity, var(--primary-opacity));
    }

    path[data-duotone-secondary] {
      color: var(--secondary-color);
      opacity: var(--path-opacity, var(--secondary-opacity));
    }
  }

  /* Rotation */
  :host([rotate]) {
    transform: rotate(var(--rotate-angle, 0deg));
  }

  /* Flipping */
  :host([flip='x']) {
    transform: scaleX(-1);
  }
  :host([flip='y']) {
    transform: scaleY(-1);
  }
  :host([flip='both']) {
    transform: scale(-1, -1);
  }

  /* Rotation and Flipping combined */
  :host([rotate][flip='x']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleX(-1);
  }
  :host([rotate][flip='y']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleY(-1);
  }
  :host([rotate][flip='both']) {
    transform: rotate(var(--rotate-angle, 0deg)) scale(-1, -1);
  }

  /* #region Animations — ported from Font Awesome 7.3 (--fa-* props mapped to wa-icon's --* names) */

  :host([animation='beat']) {
    animation-name: beat;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='bounce']) {
    animation-name: bounce;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
  }

  :host([animation='fade']) {
    animation-name: fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='beat-fade']) {
    animation-name: beat-fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip']) {
    animation-name: flip;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.5s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip-360']) {
    animation-name: flip-360;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='shake']) {
    animation-name: shake;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.75s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='spin']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-pulse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, steps(8));
  }

  /* spin-reverse is FA's reverse modifier expressed as a standalone value; reverse any spin via --animation-direction: reverse */
  :host([animation='spin-reverse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, reverse);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap']) {
    animation-name: spin-snap;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-4']) {
    animation-name: spin-snap-4;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2.4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-8']) {
    animation-name: spin-snap-8;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='buzz']) {
    animation-name: buzz;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.6s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='wag']) {
    animation-name: wag;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: bottom center;
  }

  :host([animation='float']) {
    animation-name: float;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
    will-change: transform;
  }

  :host([animation='swing']) {
    animation-name: swing;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: top center;
  }

  :host([animation='jello']) {
    animation-name: jello;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
  }

  @media (prefers-reduced-motion: reduce) {
    :host([animation='beat']),
    :host([animation='bounce']),
    :host([animation='fade']),
    :host([animation='beat-fade']),
    :host([animation='flip']),
    :host([animation='flip-360']),
    :host([animation='shake']),
    :host([animation='spin']),
    :host([animation='spin-pulse']),
    :host([animation='spin-reverse']),
    :host([animation='spin-snap']),
    :host([animation='spin-snap-4']),
    :host([animation='spin-snap-8']),
    :host([animation='buzz']),
    :host([animation='wag']),
    :host([animation='float']),
    :host([animation='swing']),
    :host([animation='jello']) {
      animation: none !important;
      transition: none !important;
    }
  }

  /* #endregion */

  /* #region Keyframes — ported verbatim from Font Awesome 7.3 */

  @keyframes beat {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    45% {
      transform: scale(calc(1.22 * var(--beat-scale, 1.22)));
    }
    65% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    90% {
      transform: scale(1);
    }
  }

  @keyframes bounce {
    0% {
      transform: scale(1, 1) translateY(0);
      /* No fallback by design (ported from FA 7.3): the first segment uses the user's --animation-timing or the CSS
         initial ease, while the explicit cubic-beziers on later stops drive the bounce physics. */
      animation-timing-function: var(--animation-timing);
    }
    14% {
      transform: scale(var(--bounce-start-scale-x, 1.06), var(--bounce-start-scale-y, 0.94))
        translateY(var(--bounce-anticipation, 3px));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    32% {
      transform: scale(var(--bounce-jump-scale-x, 0.94), var(--bounce-jump-scale-y, 1.12))
        translateY(calc(-1 * var(--bounce-height, 0.5em)));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    52% {
      transform: scale(1, 1) translateY(calc(-1 * var(--bounce-height, 0.5em) * 1.1));
      animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
    }
    70% {
      transform: scale(var(--bounce-land-scale-x, 1.06), var(--bounce-land-scale-y, 0.92)) translateY(0);
      animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
    }
    85% {
      transform: scale(0.98, 1.04) translateY(calc(-2px * var(--bounce-rebound, 1)));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }

  @keyframes fade {
    0% {
      opacity: 1;
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    40% {
      opacity: var(--fade-opacity, 0.4);
      transform: scale(0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes beat-fade {
    0% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    25% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    45% {
      opacity: 1;
      transform: scale(var(--beat-fade-scale, 1.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    65% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
    }
  }

  @keyframes flip {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    35% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: linear;
    }
    65% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.5));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    92% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes flip-360 {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    50% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    80% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes shake {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(35deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    20% {
      transform: rotate(-22deg) translateX(-1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    35% {
      transform: rotate(15deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    50% {
      transform: rotate(-9deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    65% {
      transform: rotate(5deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    78% {
      transform: rotate(-3deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    90% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    12% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    16.67% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    28.67% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    33.33% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    45.33% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    62% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    66.67% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    78.67% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    83.33% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    95.33% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-4 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    15% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    40% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    65% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    90% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-8 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    9% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    12.5% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    21.5% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    34% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    37.5% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    46.5% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    59% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    62.5% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    71.5% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    84% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    87.5% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    96.5% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes buzz {
    0% {
      transform: translateX(0) rotate(0deg);
      animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
    }
    5% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.5deg);
    }
    10% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.5deg);
    }
    15% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.3deg);
    }
    20% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.3deg);
    }
    25% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.7)) rotate(0.2deg);
    }
    30% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
    }
    35% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.4)) rotate(0.1deg);
    }
    40% {
      transform: translateX(0) rotate(0deg);
    }
    100% {
      transform: translateX(0) rotate(0deg);
    }
  }

  @keyframes wag {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    12% {
      transform: rotate(var(--wag-angle, 12deg));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    24% {
      transform: rotate(2deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    36% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.85));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    48% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    58% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.6));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes float {
    0% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    15% {
      transform: translateY(calc(-0.4 * var(--float-height, 6px))) translateX(var(--float-drift, 1px))
        rotate(var(--float-tilt, 1deg)) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    35% {
      transform: translateY(calc(-1 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-stretch-x, 0.98), var(--float-stretch-y, 1.03));
      animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
    }
    50% {
      transform: translateY(calc(-0.92 * var(--float-height, 6px))) translateX(calc(-0.5 * var(--float-drift, 1px)))
        rotate(calc(-0.5 * var(--float-tilt, 1deg))) scale(0.995, 1.01);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    70% {
      transform: translateY(calc(-0.3 * var(--float-height, 6px))) translateX(calc(-1 * var(--float-drift, 1px)))
        rotate(calc(-1 * var(--float-tilt, 1deg))) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    90% {
      transform: translateY(calc(0.05 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
    }
  }

  @keyframes swing {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(var(--swing-angle, 22deg));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    18% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.85));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    28% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.65));
      animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
    }
    38% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.45));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    56% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.1));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    64% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes jello {
    0% {
      transform: scale(1, 1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    12% {
      transform: scale(var(--jello-scale-x, 1.15), calc(2 - var(--jello-scale-x, 1.15)));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    24% {
      transform: scale(calc(2 - var(--jello-scale-y, 1.12)), var(--jello-scale-y, 1.12));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    36% {
      transform: scale(
        calc(1 + (var(--jello-scale-x, 1.15) - 1) * 0.5),
        calc(2 - (1 + (var(--jello-scale-x, 1.15) - 1) * 0.5))
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: scale(
        calc(2 - (1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)),
        calc(1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    58% {
      transform: scale(1.02, 0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: scale(1, 1);
    }
    100% {
      transform: scale(1, 1);
    }
  }

  /* #endregion */
`;var h0="",Ps="";function Uu(){return h0.replace(/\/$/,"")}function p0(t){Ps=t}function Ku(){if(!Ps){let t=document.querySelector("[data-fa-kit-code]");t&&p0(t.getAttribute("data-fa-kit-code")||"")}return Ps}var Yu="7.3.0";function m0(t,e,r){let o="solid";return e==="chisel"&&(o="chisel-regular"),e==="etch"&&(o="etch-solid"),e==="graphite"&&(o="graphite-thin"),e==="jelly"&&(o="jelly-regular",r==="duo-regular"&&(o="jelly-duo-regular"),r==="fill-regular"&&(o="jelly-fill-regular")),e==="jelly-duo"&&(o="jelly-duo-regular"),e==="jelly-fill"&&(o="jelly-fill-regular"),e==="notdog"&&(r==="solid"&&(o="notdog-solid"),r==="duo-solid"&&(o="notdog-duo-solid")),e==="notdog-duo"&&(o="notdog-duo-solid"),e==="slab"&&((r==="solid"||r==="regular")&&(o="slab-regular"),r==="press-regular"&&(o="slab-press-regular")),e==="slab-press"&&(o="slab-press-regular"),e==="slab-duo"&&(o="slab-duo-regular"),e==="slab-press-duo"&&(o="slab-press-duo-regular"),e==="thumbprint"&&(o="thumbprint-light"),e==="utility"&&(o="utility-semibold"),e==="utility-duo"&&(o="utility-duo-semibold"),e==="utility-fill"&&(o="utility-fill-semibold"),e==="whiteboard"&&(o="whiteboard-semibold"),e==="mosaic"&&(o="mosaic-solid"),e==="pixel"&&(o="pixel-regular"),e==="vellum"&&(o="vellum-solid"),e==="classic"&&(r==="thin"&&(o="thin"),r==="light"&&(o="light"),r==="regular"&&(o="regular"),r==="solid"&&(o="solid")),e==="duotone"&&(r==="thin"&&(o="duotone-thin"),r==="light"&&(o="duotone-light"),r==="regular"&&(o="duotone-regular"),r==="solid"&&(o="duotone")),e==="sharp"&&(r==="thin"&&(o="sharp-thin"),r==="light"&&(o="sharp-light"),r==="regular"&&(o="sharp-regular"),r==="solid"&&(o="sharp-solid")),e==="sharp-duotone"&&(r==="thin"&&(o="sharp-duotone-thin"),r==="light"&&(o="sharp-duotone-light"),r==="regular"&&(o="sharp-duotone-regular"),r==="solid"&&(o="sharp-duotone-solid")),e==="brands"&&(o="brands"),o}function g0(t,e,r){let o=m0(t,e,r),n=Uu();if(n)return`${n}/${o}/${t}.svg`;let i=Ku();return i.length>0?`https://ka-p.fontawesome.com/releases/v${Yu}/svgs/${o}/${t}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${Yu}/svgs/${o}/${t}.svg`}var v0={name:"default",resolver:(t,e="classic",r="solid")=>g0(t,e,r),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e?.family&&!t.hasAttribute("data-duotone-initialized")){let{family:r,variant:o}=e;if(r==="duotone"||r==="sharp-duotone"||r==="notdog-duo"||r==="notdog"&&o==="duo-solid"||r==="jelly-duo"||r==="jelly"&&o==="duo-regular"||r==="utility-duo"||r==="slab-duo"||r==="slab-press-duo"||r==="thumbprint"){let n=[...t.querySelectorAll("path")],i=n.find(a=>!a.hasAttribute("opacity")),s=n.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),e.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},Xu=v0;function b0(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var $s={solid:{backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},w0={name:"system",resolver:(t,e="classic",r="solid")=>{let n=$s[r][t]??$s.regular[t]??$s.regular["circle-question"];return n?b0(n):""},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},Gu=w0;var y0="classic",x0=[Xu,Gu],Qu=new Set;function Zu(t){Qu.add(t)}function Ju(t){Qu.delete(t)}function Mn(t){return x0.find(e=>e.name===t)}function td(){return y0}var Co=Symbol(),Pn=Symbol(),Ts,Os=new Map,Ot=class extends Dt{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let r;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=ft`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;let o=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(o,this),this.svg}try{if(r=await fetch(t,{mode:"cors"}),!r.ok)return r.status===410?Co:Pn}catch{return Pn}try{let o=document.createElement("div");o.innerHTML=await r.text();let n=o.firstElementChild;if(n?.tagName?.toLowerCase()!=="svg")return Co;Ts||(Ts=new DOMParser);let s=Ts.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):Co}catch{return Co}}}connectedCallback(){super.connectedCallback(),Zu(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Ju(this)}async getIconSource(){let t=Mn(this.library),e=this.family||td();if(this.name&&t){let r=this.canvas==="auto"||this.autoWidth,o;try{o=await t.resolver(this.name,e,this.variant,r)}catch{o=void 0}return{url:o,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:t,fromLibrary:e}=await this.getIconSource(),r=e?Mn(this.library):void 0;if(!t){this.svg=null;return}let o=Os.get(t);o||(o=this.resolveIcon(t,r),Os.set(t,o));let n=await o;n===Pn&&Os.delete(t);let i=await this.getIconSource();if(t===i.url){if(zu(n)){this.svg=n;return}switch(n){case Pn:case Co:this.svg=null,this.dispatchEvent(new Wu);break;default:this.svg=n.cloneNode(!0),r?.mutator?.(this.svg,this),this.dispatchEvent(new qu)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);let e=Mn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let r=this.shadowRoot?.querySelector("svg");r&&e?.mutator?.(r,this)}render(){return this.hasUpdated?this.svg:ft`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Ot.css=ju;k([yt()],Ot.prototype,"svg",2);k([O({reflect:!0})],Ot.prototype,"name",2);k([O({reflect:!0})],Ot.prototype,"family",2);k([O({reflect:!0})],Ot.prototype,"variant",2);k([O({reflect:!0})],Ot.prototype,"canvas",2);k([O({attribute:"auto-width",type:Boolean,reflect:!0})],Ot.prototype,"autoWidth",2);k([O({attribute:"swap-opacity",type:Boolean,reflect:!0})],Ot.prototype,"swapOpacity",2);k([O()],Ot.prototype,"src",2);k([O()],Ot.prototype,"label",2);k([O({reflect:!0})],Ot.prototype,"library",2);k([O({type:Number,reflect:!0})],Ot.prototype,"rotate",2);k([O({type:String,reflect:!0})],Ot.prototype,"flip",2);k([O({type:String,reflect:!0})],Ot.prototype,"animation",2);k([kt("label")],Ot.prototype,"handleLabelChange",1);k([kt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Ot.prototype,"setIcon",1);Ot=k([Tt("wa-icon")],Ot);function ed(t,e){window.__swc,customElements.define(t,e)}var rd="1.12.2",od="0.3.0";function C0(t){class e extends t{get isLTR(){return getComputedStyle(this).direction!=="rtl"}hasVisibleFocusInTree(){let o=((n=document)=>{var i;let s=n.activeElement;for(;s!=null&&s.shadowRoot&&s.shadowRoot.activeElement;)s=s.shadowRoot.activeElement;let a=s?[s]:[];for(;s;){let l=s.assignedSlot||s.parentElement||((i=s.getRootNode())==null?void 0:i.host);l&&a.push(l),s=l}return a})(this.getRootNode())[0];return o?o.matches(":focus-visible")||o.matches(".focus-visible"):!1}}return e}var Rr=class extends C0(se){get dir(){var e;return(e=getComputedStyle(this).direction)!=null?e:"ltr"}};Rr.VERSION=rd,Rr.CORE_VERSION=od;var nd=(t,e,r)=>{let o=new Map;for(let n=e;n<=r;n++)o.set(t[n],n);return o},S0=Rt(class extends Wt{constructor(t){if(super(t),t.type!==zt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,r){let o;r===void 0?r=e:e!==void 0&&(o=e);let n=[],i=[],s=0;for(let a of t)n[s]=o?o(a,s):s,i[s]=r(a,s),s++;return{values:i,keys:n}}render(t,e,r){return this.dt(t,e,r).values}update(t,[e,r,o]){let n=Ru(t),{values:i,keys:s}=this.dt(e,r,o);if(!Array.isArray(n))return this.ut=s,i;let a=this.ut??=[],l=[],c,f,p=0,u=n.length-1,h=0,g=i.length-1;for(;p<=u&&h<=g;)if(n[p]===null)p++;else if(n[u]===null)u--;else if(a[p]===s[h])l[h]=Re(n[p],i[h]),p++,h++;else if(a[u]===s[g])l[g]=Re(n[u],i[g]),u--,g--;else if(a[p]===s[g])l[g]=Re(n[p],i[g]),zr(t,l[g+1],n[p]),p++,g--;else if(a[u]===s[h])l[h]=Re(n[u],i[h]),zr(t,n[p],n[u]),u--,h++;else if(c===void 0&&(c=nd(s,h,g),f=nd(a,p,u)),c.has(a[p]))if(c.has(a[u])){let d=f.get(s[h]),w=d!==void 0?n[d]:null;if(w===null){let m=zr(t,n[p]);Re(m,i[h]),l[h]=m}else l[h]=Re(w,i[h]),zr(t,n[p],w),n[d]=null;h++}else En(n[u]),u--;else En(n[p]),p++;for(;h<=g;){let d=zr(t,l[g+1]);Re(d,i[h]),l[h++]=d}for(;p<=u;){let d=n[p++];d!==null&&En(d)}return this.ut=s,kn(t,l),xt}});var So=(t,e)=>{let r=t._$AN;if(r===void 0)return!1;for(let o of r)o._$AO?.(e,!1),So(o,e);return!0},$n=t=>{let e,r;do{if((e=t._$AM)===void 0)break;r=e._$AN,r.delete(t),t=e}while(r?.size===0)},id=t=>{for(let e;e=t._$AM;t=e){let r=e._$AN;if(r===void 0)e._$AN=r=new Set;else if(r.has(t))break;r.add(t),A0(e)}};function k0(t){this._$AN!==void 0?($n(this),this._$AM=t,id(this)):this._$AM=t}function E0(t,e=!1,r=0){let o=this._$AH,n=this._$AN;if(n!==void 0&&n.size!==0)if(e)if(Array.isArray(o))for(let i=r;i<o.length;i++)So(o[i],!1),$n(o[i]);else o!=null&&(So(o,!1),$n(o));else So(this,t)}var A0=t=>{t.type==zt.CHILD&&(t._$AP??=E0,t._$AQ??=k0)},Fe=class extends Wt{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,r,o){super._$AT(e,r,o),id(this),this.isConnected=e._$AU}_$AO(e,r=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),r&&(So(this,e),$n(this))}setValue(e){if(Sn(this._$Ct))this._$Ct._$AI(e,this);else{let r=[...this._$Ct._$AH];r[this._$Ci]=e,this._$Ct._$AI(r,this,0)}}disconnected(){}reconnected(){}};var Tn=class{constructor(e){this.G=e}disconnect(){this.G=void 0}reconnect(e){this.G=e}deref(){return this.G}},On=class{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){this.Y??=new Promise(e=>this.Z=e)}resume(){this.Z?.(),this.Y=this.Z=void 0}};var sd=t=>!Du(t)&&typeof t.then=="function",ad=1073741823,_s=class extends Fe{constructor(){super(...arguments),this._$Cwt=ad,this._$Cbt=[],this._$CK=new Tn(this),this._$CX=new On}render(...e){return e.find(r=>!sd(r))??xt}update(e,r){let o=this._$Cbt,n=o.length;this._$Cbt=r;let i=this._$CK,s=this._$CX;this.isConnected||this.disconnected();for(let a=0;a<r.length&&!(a>this._$Cwt);a++){let l=r[a];if(!sd(l))return this._$Cwt=a,l;a<n&&l===o[a]||(this._$Cwt=ad,n=0,Promise.resolve(l).then(async c=>{for(;s.get();)await s.get();let f=i.deref();if(f!==void 0){let p=f._$Cbt.indexOf(l);p>-1&&p<f._$Cwt&&(f._$Cwt=p,f.setValue(c))}}))}return xt}disconnected(){this._$CK.disconnect(),this._$CX.pause()}reconnected(){this._$CK.reconnect(this),this._$CX.resume()}},L0=Rt(_s);var ko=class extends Wt{constructor(e){if(super(e),this.it=ht,e.type!==zt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===ht||e==null)return this._t=void 0,this.it=e;if(e===xt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let r=[e];return r.raw=r,this._t={_$litType$:this.constructor.resultType,strings:r,values:[]}}};ko.directiveName="unsafeHTML",ko.resultType=1;var M0=Rt(ko);var Ds=new WeakMap,P0=Rt(class extends Fe{render(t){return ht}update(t,[e]){let r=e!==this.G;return r&&this.rt(void 0),(r||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),ht}rt(t){if(this.G!==void 0)if(this.isConnected||(t=void 0),typeof this.G=="function"){let e=this.ht??globalThis,r=Ds.get(e);r===void 0&&(r=new WeakMap,Ds.set(e,r)),r.get(this.G)!==void 0&&this.G.call(this.ht,void 0),r.set(this.G,t),t!==void 0&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return typeof this.G=="function"?Ds.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var Ir=["",()=>{}],zs=class extends Fe{constructor(){super(...arguments),this.start=Ir,this.streamInside=Ir,this.end=Ir,this.streamOutside=Ir,this.state="off",this.handleStart=e=>{this.clearStream(),this.callHandler(this.start[1],e),!e.defaultPrevented&&(this.removeListeners(),this.addListeners("on"))},this.handleInside=e=>{this.handleStream(this.streamInside[1],e)},this.handleEnd=e=>{this.clearStream(),this.callHandler(this.end[1],e),this.removeListeners(),this.addListeners("off")},this.handleOutside=e=>{this.handleStream(this.streamOutside[1],e)}}render(e){return ht}update(e,[{start:r,end:o,streamInside:n=Ir,streamOutside:i=Ir}]){var s;this.element!==e.element&&(this.element=e.element,this.removeListeners()),this.host=((s=e.options)==null?void 0:s.host)||this.element,this.start=r,this.end=o,this.streamInside=n,this.streamOutside=i,this.addListeners()}addListeners(e){this.state=e||this.state,this.state==="off"?(this.addListener(this.streamOutside[0],this.handleOutside),this.addListener(this.start[0],this.handleStart)):this.state==="on"&&(this.addListener(this.streamInside[0],this.handleInside),this.addListener(this.end[0],this.handleEnd))}callHandler(e,r){typeof e=="function"?e.call(this.host,r):e.handleEvent(r)}handleStream(e,r){this.stream||(this.callHandler(e,r),this.stream=requestAnimationFrame(()=>{this.stream=void 0}))}clearStream(){this.stream!=null&&(cancelAnimationFrame(this.stream),this.stream=void 0)}addListener(e,r){Array.isArray(e)?e.map(o=>{this.element.addEventListener(o,r)}):this.element.addEventListener(e,r)}removeListener(e,r){Array.isArray(e)?e.map(o=>{this.element.removeEventListener(o,r)}):this.element.removeEventListener(e,r)}removeListeners(){this.removeListener(this.start[0],this.handleStart),this.removeListener(this.streamInside[0],this.handleInside),this.removeListener(this.end[0],this.handleEnd),this.removeListener(this.streamOutside[0],this.handleOutside)}disconnected(){this.removeListeners()}reconnected(){this.addListeners()}},ld=Rt(zs);function cd(){return Array.from(crypto.getRandomValues(new Uint8Array(4)),t=>`0${(t&255).toString(16)}`.slice(-2)).join("")}var $0=mt`
    :host{--spectrum-splitview-vertical-width:100%;--spectrum-splitview-vertical-gripper-width:50%;--spectrum-splitview-vertical-gripper-outer-width:100%;--spectrum-splitview-vertical-gripper-reset:0;--spectrum-splitview-content-color:var(--spectrum-body-color);--spectrum-splitview-handle-background-color-hover:var(--spectrum-gray-400);--spectrum-splitview-handle-background-color-down:var(--spectrum-gray-800);--spectrum-splitview-handle-background-color-focus:var(--spectrum-focus-indicator-color);--spectrum-splitview-handle-width:var(--spectrum-border-width-200);--spectrum-splitview-gripper-width:var(--spectrum-border-width-400);--spectrum-splitview-gripper-height:16px;--spectrum-splitview-gripper-border-width-horizontal:3px;--spectrum-splitview-gripper-border-width-vertical:var(--spectrum-border-width-400);display:flex;overflow:hidden}::slotted(*){block-size:100%;color:var(--mod-splitview-content-color,var(--spectrum-splitview-content-color));background-color:var(--mod-splitview-background-color,var(--spectrum-splitview-background-color))}#gripper{border-block-width:var(--mod-splitview-gripper-border-width-vertical,var(--spectrum-splitview-gripper-border-width-vertical));border-inline-width:var(--mod-splitview-gripper-border-width-horizontal,var(--spectrum-splitview-gripper-border-width-horizontal));inline-size:var(--mod-splitview-gripper-width,var(--spectrum-splitview-gripper-width));block-size:var(--mod-splitview-gripper-height,var(--spectrum-splitview-gripper-height));border-color:var(--highcontrast-splitview-handle-background-color,var(--mod-splitview-handle-background-color,var(--spectrum-splitview-handle-background-color)));border-radius:var(--mod-splitview-gripper-border-radius,var(--spectrum-splitview-gripper-border-radius));touch-action:none;content:"";border-style:solid;display:block;position:absolute;inset-block-start:50%;inset-inline-start:calc((var(--mod-splitview-gripper-width,var(--spectrum-splitview-gripper-width)) + (2*var(--mod-splitview-gripper-border-width-vertical,var(--spectrum-splitview-gripper-border-width-vertical))) - var(--mod-splitview-gripper-width,var(--spectrum-splitview-gripper-width)))/2*-1);transform:translateY(-50%)}#gripper:before{background-color:var(--highcontrast-splitview-handle-background-color,var(--mod-splitview-handle-background-color,var(--spectrum-splitview-handle-background-color)))}#splitter{z-index:1;inline-size:var(--mod-splitview-handle-width,var(--spectrum-splitview-handle-width));background-color:var(--highcontrast-splitview-handle-background-color,var(--mod-splitview-handle-background-color,var(--spectrum-splitview-handle-background-color)));-webkit-user-select:none;user-select:none;block-size:100%;position:relative}#splitter.is-collapsed-end #gripper:before,#splitter.is-collapsed-start #gripper:before{inline-size:var(--mod-splitview-handle-width,var(--spectrum-splitview-handle-width));content:"";block-size:100%;position:absolute;inset-block-start:0;inset-inline-start:calc(50% - var(--mod-splitview-handle-width,var(--spectrum-splitview-handle-width))/2)}#splitter.is-collapsed-start #gripper{inset-inline-start:0}#splitter.is-collapsed-end #gripper{inset-inline:auto 0}:host([resizable]) #splitter.is-hovered{background-color:var(--highcontrast-splitview-handle-background-color-hover,var(--mod-splitview-handle-background-color-hover,var(--spectrum-splitview-handle-background-color-hover)))}:host([resizable]) #splitter.is-hovered #gripper{border-color:var(--highcontrast-splitview-handle-background-color-hover,var(--mod-splitview-handle-background-color-hover,var(--spectrum-splitview-handle-background-color-hover)))}:host([resizable]) #splitter.is-hovered #gripper:before{background-color:var(--highcontrast-splitview-handle-background-color-hover,var(--mod-splitview-handle-background-color-hover,var(--spectrum-splitview-handle-background-color-hover)))}@media (hover:hover){:host([resizable]) #splitter:hover{background-color:var(--highcontrast-splitview-handle-background-color-hover,var(--mod-splitview-handle-background-color-hover,var(--spectrum-splitview-handle-background-color-hover)))}:host([resizable]) #splitter:hover #gripper{border-color:var(--highcontrast-splitview-handle-background-color-hover,var(--mod-splitview-handle-background-color-hover,var(--spectrum-splitview-handle-background-color-hover)))}:host([resizable]) #splitter:hover #gripper:before{background-color:var(--highcontrast-splitview-handle-background-color-hover,var(--mod-splitview-handle-background-color-hover,var(--spectrum-splitview-handle-background-color-hover)))}}:host([resizable]) #splitter.is-active,:host([resizable]) #splitter:active{background-color:var(--highcontrast-splitview-handle-background-color-down,var(--mod-splitview-handle-background-color-down,var(--spectrum-splitview-handle-background-color-down)))}:host([resizable]) #splitter.is-active #gripper,:host([resizable]) #splitter:active #gripper{border-color:var(--highcontrast-splitview-handle-background-color-down,var(--mod-splitview-handle-background-color-down,var(--spectrum-splitview-handle-background-color-down)))}:host([resizable]) #splitter.is-active #gripper:before,:host([resizable]) #splitter:active #gripper:before{background-color:var(--highcontrast-splitview-handle-background-color-down,var(--mod-splitview-handle-background-color-down,var(--spectrum-splitview-handle-background-color-down)))}:host([resizable]) #splitter:focus{outline:none}:host([resizable]) #splitter:focus-visible{background-color:var(--highcontrast-splitview-handle-background-color-focus,var(--mod-splitview-handle-background-color-focus,var(--spectrum-splitview-handle-background-color-focus)));outline:none}:host([resizable]) #splitter:focus-visible #gripper{border-color:var(--highcontrast-splitview-handle-background-color-focus,var(--mod-splitview-handle-background-color-focus,var(--spectrum-splitview-handle-background-color-focus)));box-shadow:0 0 0 1px var(--highcontrast-splitview-handle-background-color-focus,var(--mod-splitview-handle-background-color-focus,var(--spectrum-splitview-handle-background-color-focus)))}:host([resizable]) #splitter:focus-visible #gripper:before{background-color:var(--highcontrast-splitview-handle-background-color-focus,var(--mod-splitview-handle-background-color-focus,var(--spectrum-splitview-handle-background-color-focus)))}:host([vertical]){flex-direction:column}:host([vertical]) ::slotted(*){inline-size:var(--mod-splitview-vertical-width,var(--spectrum-splitview-vertical-width));block-size:auto}:host([vertical]) #gripper{border-block-width:var(--mod-splitview-gripper-border-width-horizontal,var(--spectrum-splitview-gripper-border-width-horizontal));border-inline-width:var(--mod-splitview-gripper-border-width-vertical,var(--spectrum-splitview-gripper-border-width-vertical));inline-size:var(--mod-splitview-gripper-height,var(--spectrum-splitview-gripper-height));block-size:var(--mod-splitview-gripper-width,var(--spectrum-splitview-gripper-width));transform:translate(calc(var(--mod-splitview-vertical-gripper-width,var(--spectrum-splitview-vertical-gripper-width))*-1));inset-block-start:calc((var(--mod-splitview-gripper-width,var(--spectrum-splitview-gripper-width)) + (2*var(--mod-splitview-gripper-border-width-vertical,var(--spectrum-splitview-gripper-border-width-vertical))) - var(--mod-splitview-gripper-width,var(--spectrum-splitview-gripper-width)))/2*-1);inset-inline-start:var(--mod-splitview-vertical-gripper-width,var(--spectrum-splitview-vertical-gripper-width))}:host([vertical]) #splitter{inline-size:var(--mod-splitview-vertical-width,var(--spectrum-splitview-vertical-width));block-size:var(--mod-splitview-handle-width,var(--spectrum-splitview-handle-width))}:host([vertical]) #splitter.is-collapsed-end #gripper,:host([vertical]) #splitter.is-collapsed-start #gripper{inset-inline-start:var(--mod-splitview-vertical-gripper-width,var(--spectrum-splitview-vertical-gripper-width))}:host([vertical]) #splitter.is-collapsed-end #gripper:before,:host([vertical]) #splitter.is-collapsed-start #gripper:before{inline-size:var(--mod-splitview-vertical-gripper-outer-width,var(--spectrum-splitview-vertical-gripper-outer-width));block-size:var(--mod-splitview-handle-width,var(--spectrum-splitview-handle-width));inset-block-start:calc(var(--mod-splitview-vertical-gripper-width,var(--spectrum-splitview-vertical-gripper-width)) - var(--mod-splitview-handle-width,var(--spectrum-splitview-handle-width))/2);inset-inline-start:var(--mod-splitview-vertical-gripper-reset,var(--spectrum-splitview-vertical-gripper-reset))}:host([vertical]) #splitter.is-collapsed-start #gripper{inset-block-start:var(--mod-splitview-vertical-gripper-reset,var(--spectrum-splitview-vertical-gripper-reset))}:host([vertical]) #splitter.is-collapsed-end #gripper{inset-block-start:auto;inset-block-end:var(--mod-splitview-vertical-gripper-reset,var(--spectrum-splitview-vertical-gripper-reset))}@media (forced-colors:active){:host{--highcontrast-splitview-handle-background-color:CanvasText;--highcontrast-splitview-handle-background-color-hover:CanvasText;--highcontrast-splitview-handle-background-color-down:CanvasText;--highcontrast-splitview-handle-background-color-focus:Highlight}}:host{--spectrum-splitview-background-color:var(--system-split-view-background-color);--spectrum-splitview-handle-background-color:var(--system-split-view-handle-background-color);--spectrum-splitview-gripper-border-radius:var(--system-split-view-gripper-border-radius)}:host{--spectrum-split-view-first-pane-size:50%}::slotted(*){overflow:auto}::slotted(:first-child){order:1}:host(:not([vertical])) ::slotted(:first-child:not(:last-child)){width:var(--spectrum-split-view-first-pane-size)}:host([vertical]) ::slotted(:first-child:not(:last-child)){height:var(--spectrum-split-view-first-pane-size)}::slotted(:nth-child(2)){flex:1;order:3}::slotted(:nth-child(n+3)){display:none}#gripper{touch-action:none}#splitter{order:2;height:auto}:host([resizable]) #splitter{cursor:ew-resize;background-clip:content-box}:host([vertical][resizable]) #splitter{cursor:ns-resize;background-clip:content-box}:host([resizable]) #splitter.is-resized-start:dir(ltr),:host([resizable]) #splitter.is-resized-end:dir(rtl){cursor:e-resize}:host([resizable]) #splitter.is-resized-end:dir(ltr),:host([resizable]) #splitter.is-resized-start:dir(rtl){cursor:w-resize}:host([vertical][resizable]) #splitter.is-resized-start{cursor:s-resize}:host([vertical][resizable]) #splitter.is-resized-end{cursor:n-resize}:host([resizable][collapsible]) #splitter.is-resized-start,:host([resizable][collapsible]) #splitter.is-resized-end{cursor:ew-resize}:host([resizable][collapsible]) #splitter.is-collapsed-start:dir(ltr),:host([resizable][collapsible]) #splitter.is-collapsed-end:dir(rtl){cursor:e-resize}:host([resizable][collapsible]) #splitter.is-collapsed-end:dir(ltr),:host([resizable][collapsible]) #splitter.is-collapsed-start:dir(rtl){cursor:w-resize}:host([vertical][resizable][collapsible]) #splitter.is-collapsed-start{cursor:s-resize}:host([vertical][resizable][collapsible]) #splitter.is-collapsed-end{cursor:n-resize}:host([vertical][resizable][collapsible]) #splitter.is-resized-start,:host([vertical][resizable][collapsible]) #splitter.is-resized-end{cursor:ns-resize}
`,ud=$0;var T0=Object.defineProperty,O0=Object.getOwnPropertyDescriptor,Bt=(t,e,r,o)=>{for(var n=o>1?void 0:o?O0(e,r):e,i=t.length-1,s;i>=0;i--)(s=t[i])&&(n=(o?s(e,r,n):s(n))||n);return o&&n&&T0(e,r,n),n},Rs=3840,_0=2,D0=10,z0=50,dd=50,At=class extends Rr{constructor(){super(),this.vertical=!1,this.resizable=!1,this.collapsible=!1,this.primaryMin=0,this.primaryMax=Rs,this.secondaryMin=0,this.secondaryMax=Rs,this.firstPaneSize="auto",this.enoughChildren=!1,this.viewSize=0,this.offset=0,this.minPos=0,this.maxPos=Rs,this.controlledElIDApplied=!1;let e=window.ResizeObserver;e&&(this.observer=new e(()=>{this.rect=void 0,this.updateMinMax()}))}static get styles(){return[ud]}connectedCallback(){var e;super.connectedCallback(),(e=this.observer)==null||e.observe(this)}disconnectedCallback(){var e;(e=this.observer)==null||e.unobserve(this),super.disconnectedCallback()}get splitterSize(){return this._splitterSize||(this._splitterSize=this.splitter&&Math.round(parseFloat(window.getComputedStyle(this.splitter).getPropertyValue(this.vertical?"height":"width")))||_0),this._splitterSize}render(){var e,r;let o={"is-resized-start":this.splitterPos===this.minPos,"is-resized-end":this.splitterPos&&this.splitterPos>this.splitterSize&&this.splitterPos===this.maxPos,"is-collapsed-start":this.splitterPos===0,"is-collapsed-end":this.splitterPos&&this.splitterPos>=Math.max(this.splitterSize,this.viewSize-this.splitterSize)},n=this.resizable?this.label||"Resize the panels":void 0;return ft`
      <slot
        id=${ct(this.resizable?(e=this.controlledEl)==null?void 0:e.id:void 0)}
        @slotchange=${this.onContentSlotChange}
        style="--spectrum-split-view-first-pane-size: ${this.firstPaneSize}"
      ></slot>
      ${this.enoughChildren?ft`
            <div
              id="splitter"
              class=${Et(o)}
              role="separator"
              aria-controls=${ct(this.resizable?(r=this.controlledEl)==null?void 0:r.id:void 0)}
              aria-label=${ct(n)}
              aria-orientation=${this.vertical?"horizontal":"vertical"}
              aria-valuenow=${Math.round(parseFloat(this.firstPaneSize)/this.viewSize*100)}
              tabindex=${ct(this.resizable?"0":void 0)}
              @keydown=${this.onKeydown}
              ${ld({start:["pointerdown",this.onPointerdown],streamInside:["pointermove",this.onPointermove],end:[["pointerup","pointercancel","pointerleave"],this.onPointerup]})}
            >
              ${this.resizable?ft`
                    <div id="gripper"></div>
                  `:ht}
            </div>
          `:ht}
    `}onContentSlotChange(e){this.controlledEl&&this.controlledElIDApplied&&(this.controlledEl.removeAttribute("id"),this.controlledElIDApplied=!1),this.controlledEl=e.target.assignedElements()[0],this.controlledEl&&!this.controlledEl.id&&(this.controlledEl.id=`${this.tagName.toLowerCase()}-${cd()}`,this.controlledElIDApplied=!0),this.enoughChildren=this.children.length>1,this.checkResize()}onPointerdown(e){if(!this.resizable||e.button&&e.button!==0){e.preventDefault();return}this.splitter.setPointerCapture(e.pointerId),this.offset=this.getOffset()}onPointermove(e){e.preventDefault();let r=this.vertical||this.dir==="ltr"?this.getPosition(e)-this.offset:this.offset-this.getPosition(e);this.collapsible&&r<this.minPos-dd&&(r=0),this.collapsible&&r>this.maxPos+dd&&(r=this.viewSize-this.splitterSize),this.updatePosition(r)}onPointerup(e){this.splitter.releasePointerCapture(e.pointerId)}getOffset(){this.rect||(this.rect=this.getBoundingClientRect());let e=this.dir==="ltr"?this.rect.left:this.rect.right;return this.vertical?this.rect.top:e}getPosition(e){return this.vertical?e.clientY:e.clientX}movePosition(e,r){e.preventDefault(),this.splitterPos!==void 0&&this.updatePosition(this.splitterPos+r)}onKeydown(e){if(!this.resizable)return;let r=0,o=getComputedStyle(this).direction==="ltr"||this.vertical;switch(e.key){case"Home":e.preventDefault(),this.updatePosition(this.collapsible?0:this.minPos);return;case"End":e.preventDefault(),this.updatePosition(this.collapsible?this.viewSize-this.splitterSize:this.maxPos);return;case"ArrowLeft":r=o?-1:1;break;case"ArrowRight":r=o?1:-1;break;case"ArrowUp":r=this.vertical?-1:1;break;case"ArrowDown":r=this.vertical?1:-1;break;case"PageUp":r=this.vertical?-1:1;break;case"PageDown":r=this.vertical?1:-1;break}if(r!==0){let n=e.key.startsWith("Page")?z0:D0;this.movePosition(e,n*r)}}async checkResize(){if(this.enoughChildren&&(this.updateMinMax(),this.splitterPos===void 0)){let e=await this.calcStartPos();this.updatePosition(e)}}updateMinMax(){this.viewSize=this.vertical?this.offsetHeight:this.offsetWidth,this.minPos=Math.max(this.primaryMin,this.viewSize-this.secondaryMax),this.maxPos=Math.min(this.primaryMax,this.viewSize-Math.max(this.secondaryMin,this.splitterSize))}updatePosition(e){let r=this.getLimitedPosition(e);this.collapsible&&e<=0&&(r=0),this.collapsible&&e>this.maxPos&&e>=this.viewSize-this.splitterSize&&(r=this.viewSize-this.splitterSize),r!==this.splitterPos&&(this.splitterPos=r,this.dispatchChangeEvent())}getLimitedPosition(e){return e<=this.minPos?this.minPos:e>=this.maxPos?this.maxPos:Math.max(this.minPos,Math.min(this.maxPos,e))}async calcStartPos(){if(this.primarySize!==void 0&&/^\d+(px)?$/.test(this.primarySize))return parseInt(this.primarySize,10);if(this.primarySize!==void 0&&/^\d+%$/.test(this.primarySize))return parseInt(this.primarySize,10)*this.viewSize/100;if(this.primarySize==="auto"){this.firstPaneSize="auto";let e=this.paneSlot.assignedNodes({flatten:!0}).find(r=>r instanceof HTMLElement);if(typeof e.updateComplete<"u"&&await e.updateComplete,e){let r=window.getComputedStyle(e).getPropertyValue(this.vertical?"height":"width"),o=parseFloat(r);if(!isNaN(o))return this.getLimitedPosition(Math.ceil(o))}}return this.viewSize/2}dispatchChangeEvent(){let e=new Event("change",{bubbles:!0,composed:!0});this.dispatchEvent(e)}willUpdate(e){(!this.hasUpdated||e.has("primarySize"))&&(this.splitterPos=void 0,this.checkResize()),e.has("splitterPos")&&this.splitterPos!==void 0&&this.enoughChildren&&(this.firstPaneSize=`${Math.round(this.splitterPos)}px`)}};Bt([yt()],At.prototype,"controlledEl",2),Bt([O({type:Boolean,reflect:!0})],At.prototype,"vertical",2),Bt([O({type:Boolean,reflect:!0})],At.prototype,"resizable",2),Bt([O({type:Boolean,reflect:!0})],At.prototype,"collapsible",2),Bt([O({type:Number,attribute:"primary-min"})],At.prototype,"primaryMin",2),Bt([O({type:Number,attribute:"primary-max"})],At.prototype,"primaryMax",2),Bt([O({type:String,attribute:"primary-size"})],At.prototype,"primarySize",2),Bt([O({type:Number,attribute:"secondary-min"})],At.prototype,"secondaryMin",2),Bt([O({type:Number,attribute:"secondary-max"})],At.prototype,"secondaryMax",2),Bt([O({type:Number,reflect:!0,attribute:"splitter-pos"})],At.prototype,"splitterPos",2),Bt([O({type:String,attribute:!1})],At.prototype,"firstPaneSize",2),Bt([O()],At.prototype,"label",2),Bt([O({type:Boolean,attribute:!1})],At.prototype,"enoughChildren",2),Bt([O({type:Number})],At.prototype,"viewSize",2),Bt([bt("slot")],At.prototype,"paneSlot",2),Bt([bt("#splitter")],At.prototype,"splitter",2);ed("sp-split-view",At);var R0=class extends HTMLElement{wrapper;_initialized=!1;_resetTimer=null;static get observedAttributes(){return["value","max"]}constructor(){super(),this.attachShadow({mode:"open"})}connectedCallback(){this._initialized||(this.setup(),this._initialized=!0,this.updateValue(this.value))}setup(){let t=document.createElement("style");t.textContent=`
        :host {
          display: inline-flex;
          min-width: 1em;
          height: 1em;
          text-align: center;
          overflow: hidden;
          line-height: 1em;
        }
        .numbers {
          display: flex;
          flex-direction: column;
          transition: transform var(--bl-odometer-duration, 0.4s) cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .numbers span {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 1em;
        }`;let e=document.createElement("span");e.classList.add("numbers"),e.setAttribute("aria-hidden","true"),this.shadowRoot.append(t,e),this.wrapper=e,this.rebuildNumbers()}rebuildNumbers(){this.wrapper.innerHTML="";let t=this.max;for(let r=0;r<=t;r++){let o=document.createElement("span");o.textContent=String(r),this.wrapper.appendChild(o)}let e=document.createElement("span");e.textContent=`${t}+`,this.wrapper.appendChild(e),this._initialized&&this.updateValue(this.value)}attributeChangedCallback(t,e,r){if(r!==e&&this._initialized)if(t==="value"){let o=parseInt(e??"0",10)||0,n=parseInt(r??"0",10)||0;this.applyChangeState(o,n),this.updateValue(n)}else t==="max"&&this.rebuildNumbers()}updateValue(t){let e=this.max,r=t>e?e+1:Math.max(0,t),o=this.wrapper.getBoundingClientRect().height||16;this.wrapper.style.transform=`translateY(-${r*o}px)`;let n=t>e?`${e}+`:`${t}`;this.setAttribute("aria-label",n)}clearResetTimer(){this._resetTimer!==null&&(clearTimeout(this._resetTimer),this._resetTimer=null)}scheduleResetChange(){this.clearResetTimer();let t=3e3;this._resetTimer=window.setTimeout(()=>{this.removeAttribute("data-change"),this._resetTimer=null},t)}applyChangeState(t,e){e>t?(this.setAttribute("data-change","up"),this.scheduleResetChange()):e<t&&(this.setAttribute("data-change","down"),this.scheduleResetChange())}set value(t){this.value!==t&&(this.setAttribute("value",String(t)),this._initialized&&this.dispatchEvent(new CustomEvent("change",{detail:{value:t},bubbles:!0,composed:!0})))}get value(){return parseInt(this.getAttribute("value")||"0",10)||0}set max(t){this.setAttribute("max",String(t))}get max(){return parseInt(this.getAttribute("max")||"9",10)||9}};customElements.get("bl-odometer")||customElements.define("bl-odometer",R0);var I0=class fd extends Event{static eventName="bl-select";index;item;constructor(e,r){super(fd.eventName,{bubbles:!0,composed:!0}),this.index=e,this.item=r}},F0=class extends HTMLElement{activeIndex;items;inputElement;slotElement;observer;constructor(){super(),this.attachShadow({mode:"open"}),this.shadowRoot.innerHTML='<slot style="border-radius: inherit"></slot>',this.activeIndex=-1,this.items=[],this.inputElement=null,this.slotElement=null,this.observer=null}get activeClass(){return this.getAttribute("active-class")||"active"}connectedCallback(){this.setAttribute("role","listbox"),this.tabIndex=-1,this.updateItems(),this.syncActiveIndexFromDataSelected(),this.updateActiveItem();let t=this.getAttribute("for");this.inputElement=t?document.getElementById(t):null,this.inputElement&&(this.inputElement.setAttribute("role","combobox"),this.inputElement.setAttribute("aria-controls",this.id),this.inputElement.setAttribute("aria-expanded","true"),this.inputElement.addEventListener("keydown",this.onKeyDown.bind(this))),this.addEventListener("keydown",this.onKeyDown.bind(this)),this.addEventListener("click",e=>{let r=e.target instanceof Element?e.target.closest("[data-select-list-index]"):null;if(r&&r.hasAttribute("data-select-list-index")){let o=Number(r.getAttribute("data-select-list-index"));this.select(o)}}),this.observer=new MutationObserver(e=>{e.some(r=>r.type==="childList")&&this.handleChildrenChanged(),e.some(r=>r.type==="attributes"&&r.attributeName==="data-selected")&&(this.syncActiveIndexFromDataSelected(),this.updateActiveItem())}),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-selected"]}),this.slotElement=this.shadowRoot?.querySelector("slot"),this.slotElement?.addEventListener("slotchange",this.handleChildrenChanged)}disconnectedCallback(){this.observer?.disconnect(),this.observer=null,this.slotElement?.removeEventListener("slotchange",this.handleChildrenChanged)}handleChildrenChanged=()=>{let t=this.items[this.activeIndex]?.id;if(this.updateItems(),t){let e=this.items.findIndex(r=>r.id===t);this.activeIndex=e>=0?e:-1}else this.activeIndex=-1;this.updateActiveItem()};syncActiveIndexFromDataSelected(){let t=this.items.findIndex(e=>e.hasAttribute("data-selected"));t>=0&&(this.activeIndex=t)}updateItems(){let t=["button:not([disabled])","a[href]","input:not([disabled])","select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])','[role="option"]'].join(", ");this.items=Array.from(this.querySelectorAll(t)),this.items.forEach((e,r)=>{e.hasAttribute("id")||e.setAttribute("id",`${this.id}-option-${r}`),e.setAttribute("data-select-list-index",r.toString()),e.setAttribute("aria-selected","false"),e.setAttribute("role","option"),e.tabIndex=-1})}onKeyDown(t){this.items.length&&(t.key==="ArrowDown"?(t.preventDefault(),this.activeIndex=(this.activeIndex+1)%this.items.length,this.updateActiveItem()):t.key==="ArrowUp"?(t.preventDefault(),this.activeIndex=(this.activeIndex-1+this.items.length)%this.items.length,this.updateActiveItem()):t.key==="Enter"&&this.activeIndex>=0&&(t.preventDefault(),this.items[this.activeIndex]?.click()))}updateActiveItem(){let t=this.activeClass.split(" ");this.items.forEach((r,o)=>{let n=o===this.activeIndex;t.forEach(i=>{r.classList.toggle(i,n)}),r.setAttribute("aria-selected",n.toString())});let e=this.items[this.activeIndex];e&&this.inputElement?(this.inputElement.setAttribute("aria-activedescendant",e.id),e.scrollIntoView({block:"nearest"})):this.inputElement&&this.inputElement.removeAttribute("aria-activedescendant")}select(t){this.activeIndex=t,this.items.forEach(r=>r.removeAttribute("data-selected"));let e=this.items[t];e&&(e.setAttribute("data-selected",""),this.dispatchEvent(new I0(t,e)),this.updateActiveItem())}};customElements.get("bl-select-list")||customElements.define("bl-select-list",F0);var _n=new Map;function Dn(t){if(!t||(_n.has(t)&&zn(t),!t.querySelector(".offcanvas")))return;let e=new AbortController;_n.set(t,e),window.addEventListener("popstate",()=>t?.close(),{signal:e.signal}),window.addEventListener("resize",()=>{let n=t.querySelector(".offcanvas");n&&getComputedStyle(n).position!=="fixed"&&t?.close()},{signal:e.signal});let r=history.pushState;history.pushState=function(...n){r.apply(history,n),t?.close()};let o=history.replaceState;history.replaceState=function(...n){o.apply(history,n),t?.close()}}function zn(t){let e=_n.get(t);e&&(e.abort(),_n.delete(t))}typeof window<"u"&&(window.blueWeb=window.blueWeb||{},window.blueWeb.modalResponsive={init:Dn,dispose:zn});var fe=new Map;function N0(t){if(!t)return;fe.has(t)&&hd(t);let e=t.querySelector('[data-blue-toggle="layout-side"]'),r=t.querySelector(".blue-layout-side"),o=t.querySelector(".blue-layout-side > dialog"),n=t.querySelector(".blue-layout-main > sp-split-view.blue-layout-splitter"),i=t.querySelector(".blue-layout-inspector");if(!e||!r||!o)return;let s=new AbortController,a={toggleLayoutSideEl:e,layoutSideEl:r,modalEl:o,splitterEl:n,inspectorEl:i,controller:s};return fe.set(t,a),localStorage.getItem("blueLayoutSideShrink")!=null&&(r.classList.add("d-lg-none","w-lg-0"),e.setAttribute("aria-expanded","false")),e.addEventListener("click",()=>B0(t),{signal:s.signal}),n&&i&&(Dn(i),V0(t,a)),Dn(o),r.classList.add("with-transition"),a}function hd(t){let e=fe.get(t);if(!e)return;let{controller:r,modalEl:o}=e;r.abort(),o&&zn(o),fe.delete(t)}function B0(t){let e=fe.get(t);if(!e)return;let{layoutSideEl:r,toggleLayoutSideEl:o,splitterEl:n}=e;if(!r||!o)return;r.classList.toggle("d-lg-none"),r.classList.toggle("w-lg-0");let i=!r.classList.contains("d-lg-none");o.setAttribute("aria-expanded",i.toString()),i?localStorage.removeItem("blueLayoutSideShrink"):localStorage.setItem("blueLayoutSideShrink",""),n&&setTimeout(()=>{md(t,n)},10)}function Fs(t,e){e<0?t.splitterPos=0:t.maxPos&&e>t.maxPos?t.splitterPos=t.maxPos:t.splitterPos=e}function pd(t,e){let r=localStorage.getItem("blueLayoutInspectorSize"),o=r?Number.parseInt(r,10):NaN;Fs(e,e.viewSize-(Number.isFinite(o)?o:244)),e.resizable=!0,e.dataset.blueInspectorSize=(e.viewSize-e.splitterPos).toString(),t.dataset.blueSplitterEnabled=""}function Is(t,e){Fs(e,e.maxPos||e.viewSize),e.resizable=!1,delete t.dataset.blueSplitterEnabled}function md(t,e){e.resizable&&e.dataset.blueInspectorSize&&(Fs(e,e.viewSize-parseInt(e.dataset.blueInspectorSize)),Fr(t))}function V0(t,e){let{splitterEl:r,inspectorEl:o,controller:n}=e;!r||!o||!n||(localStorage.getItem("blueLayoutInspectorEnabled")!=null&&getComputedStyle(o).position!=="fixed"?pd(t,r):Is(t,r),Fr(t),window.addEventListener("resize",()=>{r&&(o&&getComputedStyle(o).display==="none"||!r.resizable?(Is(t,r),Fr(t)):md(t,r))},{signal:n.signal}),r.addEventListener("change",i=>{let s=i.target,a=s.viewSize-s.splitterPos;a&&(a=Math.round(a),s.dataset.blueInspectorSize=a.toString(),localStorage.setItem("blueLayoutInspectorSize",a.toString()))},{signal:n.signal}),o.addEventListener("close",()=>{Fr(t)},{signal:n.signal}))}function Fr(t){let e=typeof t=="string"?document.querySelector(t):t;if(!e)return;let r=fe.get(e);if(!r?.splitterEl||!r.inspectorEl)return;let{splitterEl:o,inspectorEl:n}=r,i=getComputedStyle(n).position==="fixed"?n.open:o.resizable,s=e.dataset.blueInspectorOpen;i?e.dataset.blueInspectorOpen="":delete e.dataset.blueInspectorOpen,s!==e.dataset.blueInspectorOpen&&e.dispatchEvent(new Event("blue-inspector-change"))}function gd(t,e="show-modal"){let r=typeof t=="string"?document.querySelector(t):t;if(!r)return;let o=fe.get(r);if(!o?.splitterEl||!o.inspectorEl)return;let{splitterEl:n,inspectorEl:i}=o;getComputedStyle(i).position==="fixed"?e==="show"?i.show():i.showModal():(pd(r,n),localStorage.setItem("blueLayoutInspectorEnabled","")),Fr(r)}function vd(t){let e=typeof t=="string"?document.querySelector(t):t;if(!e)return;let r=fe.get(e);if(!r?.splitterEl||!r.inspectorEl)return;let{splitterEl:o,inspectorEl:n}=r;getComputedStyle(n).position==="fixed"?n.close():(Is(e,o),localStorage.removeItem("blueLayoutInspectorEnabled")),Fr(e)}function H0(t,e="show-modal"){let r=typeof t=="string"?document.querySelector(t):t;if(!r)return;let o=fe.get(r);if(!o?.splitterEl||!o.inspectorEl)return;let{splitterEl:n,inspectorEl:i}=o;(getComputedStyle(i).position==="fixed"?i.open:n.resizable)?vd(t):gd(t,e)}typeof window<"u"&&(window.blueWeb=window.blueWeb||{},window.blueWeb.layout={init:N0,dispose:hd,instances:fe,toggleInspector:H0,openInspector:gd,closeInspector:vd});function ke(t){return{"data-open":t?"":void 0,"data-closed":t?void 0:""}}var dt=!1;function bd(t,e){return t}function wd(t){t()}var yd=()=>!1;var Ao=new WeakMap,Ne,W0=!1,xd=0;function Sd(t){xd++;try{t()}finally{xd--}}function kd(t){let e=Ne,r={starts:[]};Ne=r;let o;try{o=t()}finally{Ne=e}return Ao.set(o,r),e?e.starts.push(()=>(Cd(o),()=>Ad(o))):!W0&&typeof document<"u"&&Cd(o),o}function cr(t){Ne?Ne.starts.push(t):dt&&void 0}function Ed(t,e){let r=Ne,o={starts:[]};Ne=o;try{e()}finally{Ne=r}let n=Ao.get(t);if(n){n.starts.push(...o.starts);for(let i of n.stops?o.starts:[]){let s=i();s&&n.stops.push(s)}}}function Cd(t){let e=Ao.get(t);if(!e||e.stops)return;let r=e.stops=[];for(let o of e.starts){let n=o();n&&r.push(n)}}function Ad(t){let e=Ao.get(t),r=e?.stops;r&&(e.stops=void 0,r.forEach(o=>o()))}function Ld(t){Ad(t),Ao.delete(t)}var q0=Symbol.for("ui-sdk.controller.attach"),j0=Symbol.for("ui-sdk.controller.detach");function Md(t,e){t?.[q0]?.(e)}function Pd(t,e){t?.[j0]?.(e)}function $d(t,e){let r=t.options().controller,o=!1;cr(()=>(o=!0,Md(r,e),()=>{o=!1,Pd(r,e)})),t.onOptions(({controller:n})=>{n!==r&&(Pd(r,e),r=n,o&&Md(n,e))})}var Ns=new WeakMap;function U0(t,e){let r=Ns.get(t);r||Ns.set(t,r=[]),r.push(e)}function Rn(t,e,r){U0(t.store,{from:"options",keys:e,derive:r})}function Td(t,e,r,o){let n=Ns.get(t);if(!n)return r;let i=r??{};for(let s of n){if(!r&&s.from==="state")continue;let a={...o,...i},l=s.from==="state"?t.view(a,()=>s.derive(a)):s.derive(i,o,e);i={...i};for(let c of s.keys)l&&c in l?i[c]=l[c]:s.from==="state"&&(i[c]=a[c])}return r||Object.keys(i).length?i:void 0}Jt();Jt();he();function Nn(){return St&&typeof HTMLElement.prototype.showPopover=="function"}function Vs(t){return t||(St&&!Nn()?document.body:null)}function _t(t=document){let e=t.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function Bn(t){let e=[t],r=t;for(;r;){let o=r.assignedSlot??r.parentNode??r.host;o&&o!==r.parentNode&&e.push(o),r=o}return e}function Ee(t,e){return Bn(e).some(r=>t.contains(r))}var Bs;var K0;function pe(){return Bs?Bs==="apple":K0??=St&&/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent)}function Hs(){return Bs==="apple"}var Od={alt:"Alt",option:"Alt",opt:"Alt",shift:"Shift",ctrl:"Control",control:"Control",cmd:"Meta",command:"Meta",meta:"Meta",backspace:"Backspace",delete:"Delete",del:"Delete",enter:"Enter",return:"Enter",escape:"Escape",esc:"Escape",tab:"Tab",space:"Space",up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",arrowup:"ArrowUp",arrowdown:"ArrowDown",arrowleft:"ArrowLeft",arrowright:"ArrowRight",home:"Home",end:"End",pageup:"PageUp",pagedown:"PageDown"};function Be(t,e=pe()){return t.split("+").map(r=>{let o=r.toLowerCase();return o==="mod"?e?"Meta":"Control":Od[o]?Od[o]:r.length===1?r.toUpperCase():r[0].toUpperCase()+r.slice(1)}).join("+")}var Y0={Meta:"\u2318",Control:"\u2303",Alt:"\u2325",Shift:"\u21E7",Backspace:"\u232B",Delete:"\u2326",Enter:"\u21A9",Escape:"\u238B",Tab:"\u21E5",Space:"\u2423",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",PageUp:"\u21DE",PageDown:"\u21DF",Home:"\u2196",End:"\u2198"},X0={Control:"Ctrl",Delete:"Del",Escape:"Esc",ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right"};function Vn(t,e=pe()){let r=Be(t,e).split("+");return`\u2066${e?r.map(n=>Y0[n]??n).join(""):r.map(n=>X0[n]??n).join("+")}\u2069`}function G0(t,e){let r=t.key.length===1?t.key.toLowerCase():t.key;return e==="Space"?r===" ":/^[A-Z0-9]$/.test(e)?r===e.toLowerCase()?!0:/^[a-z0-9]$/.test(r)?!1:t.code===(/\d/.test(e)?`Digit${e}`:`Key${e}`):r.toLowerCase()===e.toLowerCase()}var Q0=[new Map,new Map];function _d(t,e,r=pe()){let o=Q0[+r],n=o.get(e);return n||o.set(e,n=Be(e,r).split("+")),G0(t,n.at(-1))&&t.metaKey===n.includes("Meta")&&t.ctrlKey===n.includes("Control")&&t.altKey===n.includes("Alt")&&t.shiftKey===n.includes("Shift")}function Dd(t){return/(^|\+)(Meta|Control|Alt)(\+|$)/.test(Be(t,!0))}function Z0(t,e){let{x:r,y:o}=t,{borders:n}=e,i=r>=n.left&&r<e.width-n.right&&o>=n.top&&o<e.height-n.bottom,s=r>=e.clientLeft&&r<e.clientLeft+e.clientWidth&&o>=e.clientTop&&o<e.clientTop+e.clientHeight;return i&&!s}function zd(t,e){if(!(e instanceof Element))return!1;let r=e.ownerDocument;if(e===r.documentElement)return t.clientX>=e.clientWidth||t.clientY>=e.clientHeight;if(e.clientWidth===0&&e.clientHeight===0)return!1;let o=e.getBoundingClientRect(),n=getComputedStyle(e);return Z0({x:t.clientX-o.left,y:t.clientY-o.top},{width:o.width,height:o.height,clientLeft:e.clientLeft,clientTop:e.clientTop,clientWidth:e.clientWidth,clientHeight:e.clientHeight,borders:{top:parseFloat(n.borderTopWidth)||0,right:parseFloat(n.borderRightWidth)||0,bottom:parseFloat(n.borderBottomWidth)||0,left:parseFloat(n.borderLeftWidth)||0}})}var Lt=globalThis[Symbol.for("ui-sdk.layers@2")]??={stack:[],listening:new Map};function Fd(){return Lt.persistent??=new Set}function Ws(t){for(let e of Fd())if(Ee(e,t))return!0;return!1}function Nd(){return[...Fd()].filter(t=>t.isConnected)}function Bd(){return Lt.pushed??0}function qs(t){return Br().some(e=>(e.order??0)>t)}function Br(){return Lt.stack.filter(t=>t.active())}function Vr(){return Br()}function Vd(){return Lt.escapeAt??-1/0}function Hn(t,e,r){return Hd(t,Bn(e),r)}function Hd(t,e,r){return e.some(o=>t.contains(o,r))?!0:Br().some(o=>o.parent===t&&Hd(o,e,r))}function J0(t,e){let r=!1,o,n;function i(u,h,g){let d=[],w=!1;if(Ws(h))return{dismissed:d,consume:w};for(let m of[...Lt.stack].reverse())if(m.active()){if(Hn(m,h,u)||(m.modal!==!1&&(w=!0),d.push(m),m.shield))break}else if(m.exiting?.()){if(Hn(m,h,u))break;if(m.modal===!1)continue;m.overBackdrop?.(g.x,g.y)&&(w=!0);break}return{dismissed:d,consume:w}}function s(u,h,g){let{dismissed:d,consume:w}=i(u,h,g);for(let m of d)m.onOutsidePress?.(u);return w}let a=ot(e,"pointerdown",u=>{r=!1;let h=u.composedPath()[0];if(u.pointerType==="touch"){o={x:u.clientX,y:u.clientY,target:h};return}if(o=void 0,n=void 0,zd(u,h))return;let g={x:u.clientX,y:u.clientY},{dismissed:d,consume:w}=i(u,h,g);if(d[0]?.outsidePress==="click"){if(u.button!==0)return;n={layer:d[0],target:h,point:g},w&&(u.preventDefault(),r=!0);return}w&&(u.preventDefault(),r=!0);for(let m of d)m.onOutsidePress?.(u)},{capture:!0}),l=ot(e,"pointerup",u=>{let h=n;n=void 0,!(!h||!h.layer.active())&&(Hn(h.layer,u.composedPath()[0],u)||s(u,h.target,h.point))},{capture:!0}),c=ot(e,"click",u=>{if(r&&u.detail){r=!1,u.preventDefault(),u.stopPropagation();return}if(r=!1,!o)return;let h=o;o=void 0,!(Math.hypot(u.clientX-h.x,u.clientY-h.y)>10)&&s(u,h.target,{x:h.x,y:h.y})&&(u.preventDefault(),u.stopPropagation())},{capture:!0}),f=ot(t,"keydown",u=>qd(t,u)),p=ot(e,"blur",u=>{for(let h of Br().reverse())h.onBlur?.(u)});return()=>{if(a(),l(),f(),p(),!r)return c();let u=()=>(c(),h(),g()),h=ot(e,"pointerdown",u,{capture:!0}),g=ot(e,"click",u,{capture:!0})}}function js(t,e){return Hn(t,e)}function ur(t){let e=Bn(t);return Br().reverse().find(r=>e.some(o=>r.contains(o)))}function Wd(t){Lt.closed=t,setTimeout(()=>{Lt.closed===t&&(Lt.closed=void 0)})}function Us(){return Lt.closed}function Rd(){dt&&(Lt.stack.map(t=>({component:t.component??"popup",id:t.id??"",modal:t.modal,blocking:!!t.blocking,el:t.el})),void 0)}function tv(t){let e=t.defaultView;if(!e)return()=>{};let r=Lt.listening.get(t);r||Lt.listening.set(t,r={layers:0,stop:J0(t,e)});let o=r;return o.layers++,()=>{--o.layers>0||(Lt.listening.delete(t),o.stop())}}function Ks(t){return t.el?.ownerDocument??document}function qd(t,e,r){if(e.key!=="Escape"||e.defaultPrevented||Nr(e))return;let o=Br().filter(n=>Ks(n)===t).at(-1);!o?.onEscape||r&&o!==r||(Lt.escapeAt=performance.now(),o.onEscape(e))}function jd(t,e){qd(Ks(t),e,t)}function Ud(t){Lt.pushed=(Lt.pushed??0)+1,t.order=Lt.pushed,Lt.stack.push(t);let e=tv(Ks(t));Rd();let r=!1;return()=>{if(r)return;r=!0;let o=Lt.stack.indexOf(t);o!==-1&&Lt.stack.splice(o,1),e(),Rd()}}Jt();he();Ae();var me=globalThis[Symbol.for("ui-sdk.modal@2")]??={holders:new WeakMap,thaw:new WeakMap,inert:new WeakMap};function Jd(t=document,e){let r={},o=me.holders.get(t);o||me.holders.set(t,o=new Set),o.size||me.thaw.set(t,nv(t)),o.add(r);let n=e&&In()?dv(e):void 0;return()=>{o.delete(r)&&(n?.(),!o.size&&(me.thaw.get(t)?.(),me.thaw.delete(t)))}}function ov({scrollbar:t,gutter:e,padding:r}){let o={overflow:"hidden","scroll-behavior":"auto"};return t>0&&(e?o["scrollbar-gutter"]="stable":o["padding-right"]=`${r+t}px`),o}function nv(t){let{scroller:e,gutter:r,padding:o}=qn.get(t)??ef(t),n=ov({scrollbar:r,gutter:typeof CSS<"u"&&CSS.supports("scrollbar-gutter","stable"),padding:o}),i=Object.entries(n).map(([s,a])=>Ve(e,s,a));return r>0&&i.push(Ve(t.documentElement,"--scrollbar-width",`${r}px`)),()=>i.forEach(s=>s())}var qn=new WeakMap;function tf(t){qn.has(t)||(qn.set(t,ef(t)),setTimeout(()=>qn.delete(t)))}function ef(t){let e=t.defaultView??window,r=iv(t,e),o=e.getComputedStyle(r);return{scroller:r,gutter:sv(r,t,e,o),padding:parseFloat(o.paddingRight)||0}}function iv(t,e){let{body:r,documentElement:o}=t;return!r||e.getComputedStyle(o).overflowY==="visible"?o:/auto|scroll/.test(e.getComputedStyle(r).overflowY)?r:o}function sv(t,e,r,o){if(t===e.documentElement)return r.innerWidth-t.clientWidth;let n=(parseFloat(o.borderLeftWidth)||0)+(parseFloat(o.borderRightWidth)||0);return t.offsetWidth-t.clientWidth-n}function av(t,e){let r=e.getComputedStyle(t),o=/auto|scroll/.test(r.overflowY)&&t.scrollHeight>t.clientHeight,n=/auto|scroll/.test(r.overflowX)&&t.scrollWidth>t.clientWidth;return o||n}function lv(t,e){let{body:r,documentElement:o}=t.ownerDocument;for(let n=t;n&&n!==r&&n!==o;n=n.parentElement)if(av(n,e))return!0;return!1}function cv(t){return t.fingers>1||t.zoomed?"browser":t.scroller||t.slider||t.selecting?"element":"page"}var uv="@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";function dv(t){let e=t.ownerDocument,r=e.defaultView??window;ne(e,"ui-sdk-scroll-guard",uv);let o=!t.hasAttribute("data-scroll-guard");o&&t.setAttribute("data-scroll-guard","");let n="browser",i=ot(e,"touchstart",a=>{let l=a.target instanceof Element?a.target:null;n=cv({fingers:a.touches.length,zoomed:(r.visualViewport?.scale??1)!==1,scroller:!!l&&lv(l,r),slider:!!l?.closest('input[type="range"]'),selecting:e.getSelection()?.type==="Range"})},{capture:!0,passive:!0}),s=ot(e,"touchmove",a=>{n==="page"&&a.cancelable&&a.preventDefault()},{passive:!1});return()=>{i(),s(),o&&t.removeAttribute("data-scroll-guard")}}var fv='[aria-live]:not([aria-live="off"]),[role="status"],[role="alert"],[role="log"],output';function Qd(t){let e=t.parentNode;return e instanceof ShadowRoot?e.host:e}function Zd(t){let e=t[0]?.ownerDocument??document,r=[...t,...Array.from(e.querySelectorAll(fv)),...Nd()],o=r.filter(s=>!r.some(a=>a!==s&&a.contains(s))),n=new Set;for(let s of o)for(let a=s;a;a=Qd(a))n.add(a);let i=[];for(let s of o)for(let a=s;a&&a!==e.body;a=Qd(a))for(let l of Array.from(a.parentNode?.children??[])){if(n.has(l)||!(l instanceof HTMLElement))continue;let c=me.inert.get(l)??(l.inert?1/0:0);c===0&&(l.inert=!0),c!==1/0&&me.inert.set(l,c+1),i.push(l)}return()=>{for(let s of i){let a=me.inert.get(s);a!==void 0&&(a<=1?(s.inert=!1,me.inert.delete(s)):me.inert.set(s,a-1))}}}function rf(t){let e=t,r=Zd(e),o=!1,n=i=>{let s=r;e=i,r=Zd(i),s()};return Object.assign(()=>{o||(o=!0,r())},{keep(i){return o?()=>{}:(n([...e,i]),()=>{o||n(e.filter(s=>s!==i))})}})}var of=t=>t.isTrusted;var Un="pointer",Qs=!1,nf=!1,Zs=!1,Js=!1,Kn=!1,Mo="mouse",ta=!1,hv=()=>ta=!1,jn=null,pv=()=>jn=null;function lf(t){t.key!=="Enter"&&t.key!==" "||(jn=t.target,setTimeout(pv))}function mv(t){lf(t),Kn=!1;let e=t.metaKey||t.ctrlKey||t.altKey||/^(Meta|Control|Alt|Shift)$/.test(t.key);(t.key==="Tab"||!e)&&(Un="keyboard")}function sf(t){if(Un="pointer",Kn=!1,!("pointerType"in t)){ta||(Mo="touch");return}ta=!0,setTimeout(hv);let e=t.pointerType;Mo=cf(t)?"virtual":e==="touch"||e==="pen"?e:"mouse"}function Po(){Qs||typeof document>"u"||(Qs=!0,document.addEventListener("keydown",mv,!0),document.addEventListener("keyup",lf,!0),document.addEventListener("pointerdown",sf,!0),document.addEventListener("touchstart",sf,{capture:!0,passive:!0}),window.addEventListener("blur",t=>{t.target===window&&(Kn=!0)}))}function Yn(){Qs||nf||(nf=!0,queueMicrotask(Po))}function cf(t){return t.type==="pointermove"?!1:t.width===0&&t.height===0&&t.pressure===0?!0:t.pointerType==="mouse"&&t.width===1&&t.height===1&&t.pressure===0&&t.detail===0}function gv(t){return t.detail>0?Mo:!!jn&&jn.contains(t.target)?"keyboard":"virtual"}var af=()=>Un==="keyboard"?"keyboard":Mo;function Xn(t){if(Po(),!t)return af();if(!of(t))return"programmatic";if(t.type.startsWith("key"))return"keyboard";if(t.type.startsWith("touch"))return"touch";if(t.type==="click")return gv(t);let e=t.pointerType;return e==="mouse"||e==="touch"||e==="pen"?cf(t)?"virtual":e:"button"in t?Mo:af()}function uf(){return Po(),Un==="keyboard"&&!Zs&&!Js&&!Kn}function df(t){Po(),Zs=!0;try{t.focus({preventScroll:!0})}finally{Zs=!1}}function ff(t){Po(),Js=!0;try{t.focus({preventScroll:!0})}finally{Js=!1}}var vv=4,He=(t,e)=>!!(t.compareDocumentPosition(e)&vv),ea=(t,e)=>He(t,e)?-1:1,bv=16,wv=32;function Wr(t){let e=t.length<bv?null:t[0].el.parentNode;for(;e&&!t.every(({el:r})=>e.contains(r));)e=e.parentNode;if(e){let r=new Map(t.map(s=>[s.el,s])),o=[],n=t[0].el.ownerDocument.createTreeWalker(e,1),i=t.length*wv;for(let s=e;s&&i--;s=n.nextNode()){let a=r.get(s);if(a&&o.push(a)===t.length)return o}}return t.sort((r,o)=>ea(r.el,o.el))}he();Ae();var Le={tab:"close",blur:"always",outsidePress:"pointerdown",shield:!1,keepTrigger:!0,focusOnMount:!1,dismissOnFocusLoss:!0,closeWatcher:!1,blocking:!1,movesFocus:!0},hf=t=>t.trapFocus?"trap":"flow",yv={menu:Le,select:Le,combobox:{...Le,tab:"native"},popover:{...Le,tab:hf,blur:"iframe"},dialog:{...Le,tab:hf,blur:"never",outsidePress:"click",shield:!0,keepTrigger:!1,focusOnMount:!0,dismissOnFocusLoss:!1,closeWatcher:!0,blocking:t=>t.inertAndLock},tooltip:{...Le,tab:"native",movesFocus:!1},hoverCard:{...Le,tab:"flow"},navigationMenu:{...Le,tab:"flow",blur:"never"}};function pf(t,e){let r={...yv[t]};for(let o of Object.keys(Le)){let n=e[o];n!==void 0&&Object.assign(r,{[o]:n})}return r}var mf=()=>globalThis[Symbol.for("ui-sdk.popup-elements@1")]??=new WeakMap;function We(t){let e=mf();e.set(t,(e.get(t)??0)+1);let r=!1;return()=>{if(r)return;r=!0;let o=(e.get(t)??1)-1;o>0?e.set(t,o):e.delete(t)}}function gf(t){let e=mf();for(let r=t;r;r=r.parentNode??r.host??null)if(e.has(r))return!0;return!1}function Gn(t,e,r=`[data-slot="${t.getAttribute("data-slot")}"]`){return e.target.closest(r)===t}Jt();var vf=["a[href]","area[href]","button","input:not([type='hidden'])","select","textarea","iframe","summary","audio[controls]","video[controls]","[contenteditable]:not([contenteditable='false'])","[tabindex]"].join(",");function qr(t){return!(t instanceof HTMLElement)||t.tabIndex<0||t.matches(":disabled")||t.closest("[inert]")||(t.checked?[]:ra(t)).some(r=>r.checked&&qr(r))?!1:typeof t.checkVisibility=="function"?t.checkVisibility({visibilityProperty:!0}):t.getClientRects().length>0&&getComputedStyle(t).visibility!=="hidden"}function ra(t){return!(t instanceof HTMLInputElement)||t.type!=="radio"||!t.name?[]:(t.form?Array.from(t.form.elements):Array.from(t.getRootNode().querySelectorAll(`input[name="${CSS.escape(t.name)}"]`))).filter(r=>r instanceof HTMLInputElement&&r.type==="radio"&&r.name===t.name&&r.form===t.form)}function qe(t){return Array.from(t.querySelectorAll(vf)).filter(qr)}function jr(t){let e=n=>[...n.filter(i=>i.index>0).sort((i,s)=>i.index-s.index),...n.filter(i=>i.index<=0)].flatMap(i=>i.stops),r=(n,i)=>{for(let s of n){let a=s.hasAttribute("tabindex")?s.tabIndex:0;if(s.hasAttribute("inert")||s.shadowRoot&&a<0)continue;let l=s.matches(vf)&&!s.shadowRoot?.delegatesFocus&&qr(s)?[s]:[],c=s instanceof HTMLSlotElement?s.assignedElements():[];if(s.shadowRoot||c.length){let f=[];r(s.shadowRoot?.children??c,f),i.push({index:a,stops:[...l,...e(f)]})}else i.push({index:a,stops:l}),r(s.children,i)}},o=[];return r(t.children,o),o.flatMap(n=>n.stops)}function bf(t,e){let r=o=>{for(let n=o;n&&n!==e;n=n.parentElement)if(n.assignedSlot)return!0;return!1};return t.filter(o=>o.tabIndex>0&&!r(o)).sort((o,n)=>o.tabIndex-n.tabIndex)}function wf(t,e){let r=t.ownerDocument??document;return qe(r.body).find(o=>!o.contains(t)&&!e?.contains(o)&&He(t,o))}var xv="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";function yf(t,e){let r=t.ownerDocument,o,n=[],i=()=>{n.forEach(u=>u.remove()),n=[],o=void 0},s=()=>{let u=r.createElement("span");return u.tabIndex=0,u.setAttribute("aria-hidden","true"),u.style.cssText=xv,u},a=()=>{let u=r.activeElement;n.length||!e()||!(u instanceof HTMLIFrameElement)||!t.contains(u)||(o=u,n=[s(),s()],u.before(n[0]),u.after(n[1]))},l=()=>{a(),setTimeout(a)},c=ot(r.defaultView??window,"blur",l),f=ot(r,"focusout",l),p=ot(r,"focusin",u=>{let h=n.indexOf(u.target),g=o;if(i(),h<0||!g)return;let d=qe(t),w=h===0?-1:1;(d.at((d.indexOf(g)+w)%d.length)??t).focus({preventScroll:!0})});return()=>{c(),f(),p(),i()}}var Qn=new WeakMap;function Zn(t,e){Qn.get(t)?.();let r=t.getAnimations?.({subtree:!0}).filter(xf),o=r?.every(a=>oa(a)!==t);if(t.setAttribute("data-starting-style",""),r&&o)for(let a of t.getAnimations({subtree:!0}))xf(a)&&!r.some(l=>Cv(a,l))&&a.finish();let n,i,s=requestAnimationFrame(()=>i=setTimeout(()=>{t.removeAttribute("data-starting-style"),e&&(n=kf(t,e))}));return()=>{cancelAnimationFrame(s),clearTimeout(i),n?.(),t.removeAttribute("data-starting-style")}}var xf=t=>"transitionProperty"in t,oa=t=>t.effect?.target,Cv=(t,e)=>oa(t)===oa(e)&&t.transitionProperty===e.transitionProperty;function Cf(t){return t.split(",").map(e=>{let r=parseFloat(e)||0;return e.trim().endsWith("ms")?r/1e3:r})}function Sv(t){return Math.max(Sf(getComputedStyle(t)),Sf(getComputedStyle(t,"::backdrop")))}function Sf(t){let e=(r,o,n="1")=>{let i=Cf(r),s=Cf(o),a=n.split(",").map(l=>l.trim()==="infinite"?1:parseFloat(l)||1);return i.map((l,c)=>(l*(a[c%a.length]??1)+(s[c%s.length]??0))*1e3)};return Math.max(0,...e(t.transitionDuration,t.transitionDelay),...e(t.animationDuration,t.animationDelay,t.animationIterationCount))}function kv(t){let e=0;for(let r of t){let o=r.effect?.getComputedTiming(),n=Number(o?.endTime);!o||!Number.isFinite(n)||(e=Math.max(e,n-(Number(o.localTime)||0)))}return e}function kf(t,e){let r=!1,o=t.getAnimations({subtree:!0}),n=()=>{r||(r=!0,clearTimeout(i),e())},i=o.length?setTimeout(n,Math.max(Sv(t),kv(o))+50):void 0;return o.length?Promise.allSettled(o.map(s=>s.finished)).then(n):wd(n),()=>{r=!0,clearTimeout(i)}}function na(t,e){t.toggleAttribute("data-open",e),t.toggleAttribute("data-closed",!e)}function Ef(t,e){Qn.get(t)?.(),t.removeAttribute("data-starting-style"),t.setAttribute("data-ending-style","");let r=t.hasAttribute("inert");t.setAttribute("inert","");let o=t.ownerDocument?.defaultView?.MutationObserver,n=!1,i=o&&new o(()=>n=!0);i?.observe(t,{attributeFilter:["inert"]});let s=0,a=()=>{cancelAnimationFrame(s),Qn.delete(t),t.removeAttribute("data-ending-style"),n||=!!i?.takeRecords().length,i?.disconnect(),n||t.toggleAttribute("inert",r)},l=!1,c=kf(t,()=>{if(!l)return a(),e();Qn.set(t,a),s=requestAnimationFrame(()=>{s=requestAnimationFrame(a)}),e()});return l=!0,()=>{c(),a()}}function Df(t){return{consumeOutsidePress:t===!0||t==="pointer",trapFocus:t===!0||t==="trap-focus",inertAndLock:t===!0}}var Ev={mouse:"pointer",pen:"pointer",touch:"touch",keyboard:"keyboard",virtual:"keyboard",programmatic:"imperative",agent:"imperative"},zf=t=>t?Ev[Xn(t)]:"imperative";function Av(t){return t==="initial"||t==="hover"?"none":t==="touch"?"popup":"auto"}function Lv(t){return t.focusable&&!t.consumed?!1:t.type==="pointerdown"?"later":!0}var Mv=new Set(["text","search","url","tel","email","password"]);function Pv(t){t.localName==="input"&&Mv.has(t.type)&&t.value&&t.getAttribute("aria-expanded")!=="true"&&t.select()}function Af(t,e){for(let r of t){let o=r();if(o&&e(o))return o}}function $v(t,e,r){Rn(t,e,(o,n)=>"open"in o&&o.open!==n.open?r(!!o.open,n):void 0)}function Rf(t,e,r,o=""){let n=t.trigger==null||t.trigger===o,i=t.open&&n;return{id:n?`${e}-trigger`:void 0,"aria-haspopup":r,"aria-expanded":String(i),"aria-controls":n&&t.mounted?`${e}-content`:void 0,...ke(i)}}function If(t){let e=t.disabled&&t.focusableWhenDisabled;return{disabled:t.disabled&&!e?"":void 0,"aria-disabled":e?"true":void 0,"data-disabled":t.disabled?"":void 0}}function ei(t,e){return{id:`${e}-content`,tabindex:"-1",hidden:t.mounted?void 0:"",...ke(t.open)}}var Tv="a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";function Ov(t,e){return typeof t=="function"?t()??void 0:typeof t=="string"?e.querySelector(t)??void 0:t}function Jn(t){return t.isConnected&&!t.closest("[inert]")}function Lf(t){let e=t.getRangeAt(0).cloneRange(),r=!e.collapsed&&t.anchorNode===e.endContainer&&t.anchorOffset===e.endOffset;return{range:e,backward:r}}function ia(){let t=_t();return!t||t===t.ownerDocument.body||!Jn(t)||t.checkVisibility?.()===!1}function sa(t,e){return t.x<e.left||t.x>e.right||t.y<e.top||t.y>e.bottom}function Mf(t){return t.getRootNode().activeElement}var Pf=()=>globalThis[Symbol.for("ui-sdk.popover-reset@2")]??=new WeakMap;function aa(t,e){let r=Pf().get(t);r||Pf().set(t,r={selectors:new Set,css:""});let o=r.selectors;e.every(n=>o.has(n))||(e.forEach(n=>o.add(n)),r.css=`@layer ui-sdk { :where(${[...o].map(n=>`${n}[popover]`).join(", ")}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none } }`),r.css&&ne(t,"ui-sdk-popover-reset",r.css)}var $f=new WeakSet;function Ff(t){!St||$f.has(t)||($f.add(t),Hr(()=>{aa(document,t),Wn(document)}))}function _v(t){let e=globalThis.CloseWatcher;if(!e||!/Android/.test(navigator.userAgent))return;let r;try{r=new e}catch{return}return r.addEventListener("close",o=>{performance.now()-Vd()<100||t(o)}),()=>r?.destroy()}var Tf=new WeakMap,ti=new WeakSet,Of=new WeakMap;function _f(t,e){for(let r=t;r;r=r.parent)if(r===e||ti.has(r)&&(r.order??0)>(e.order??0))return!0;return!1}function Nf(t){let e=pf(t.preset,t),r=()=>typeof e.tab=="function"?e.tab(t.modal()):e.tab,{store:o}=t,n,i,s,a,l,c,f=o.get().open?"initial":"imperative",p=e.focusOnMount&&o.get().open,u=!1,h=!1,g=!1,d=!0,w,m,v=o.get().open,x=()=>{},b=[],S=t.returnTrigger??t.trigger,_,I,y,M,$=(C,E)=>t.onOpenChangeComplete?.(C,E),V=C=>C||!!i?.el&&St;$v({store:o},["mounted"],C=>V(C)===C?{mounted:C}:void 0);function q(C){w=C;let E=C?.isContentEditable?C.ownerDocument.getSelection():null;m=E?.rangeCount&&C.contains(E.anchorNode)?Lf(E):void 0;let R=w&&ur(w),F=R?void 0:Us();x=R?.returnTarget??(()=>F)}let Q=o.get().open;o.subscribe(()=>{let{open:C}=o.get();if(C===Q)return;if(Q=C,C){if(M?.(!0),t.onOpenChange?.(!0),a?.(),a=void 0,i)for(let H of[i.el,i.backdrop])H&&na(H,!0);p=!0,u=!0,d=!0;let gt=St?_t():null;q(gt&&gt!==gt.ownerDocument.body?gt:void 0);let Ht=S();v=f==="imperative"||g&&!!w&&!ur(w)&&!Us()&&!(Ht&&Ee(Ht,w));let Te=!!i;o.set({mounted:!0}),n?(Te&&it(),B()):St||(u=!1,$(!0));return}let E=e.movesFocus&&d;d=!0,p=!1,u=!1,f="imperative",g=!1;let R=M?.(!1),F=i?.el;s&&Wd(D());let j=x,U=m;if(m=void 0,!F||!St){t.onOpenChange?.(!1,R),o.set({mounted:!1}),$(!1,R);return}let P=_t(),N=t.trigger(),W=!P||P===F.ownerDocument.body||Ee(F,P)||!!s&&js(s,P)&&!(N&&Ee(N,P));t.onOpenChange?.(!1,R),n?.config.onClose?.();let G=Bd(),Y=[F,...i?.backdrop?[i.backdrop]:[]],K=Y.length,et=Y.map(gt=>(na(gt,!1),Ef(gt,()=>{--K>0||(a=void 0,o.set({mounted:!1}),it(),$(!1,R))})));if(K>0&&(a=()=>et.forEach(gt=>gt())),l?.(),l=void 0,c?.(),c=void 0,!E||!W)return;if(E===!0){T(F,j,!1,U);let gt=_t();setTimeout(()=>{gt&&!gt.isConnected&&ia()&&!qs(G)&&T(F,j)});return}if(E==="unless-moved"){queueMicrotask(()=>{let gt=_t();!(!!gt&&gt!==F.ownerDocument.body&&!Ee(F,gt))&&!qs(G)&&T(F,j,!1,U)});return}let lt=()=>{rt(),clearTimeout($t),setTimeout(()=>{let gt=_t();(!gt||gt===F.ownerDocument.body)&&T(F,j,!1,U)})},rt=ot(window,"pointerup",lt,{capture:!0}),$t=setTimeout(lt,1e3)});function X(C,E,R=x,F=!1){let j=()=>R(E,F),U=()=>A(C,F);return v?[()=>w,j,S,U,t.trigger]:[S,()=>w,j,U,t.trigger]}let tt=!1;function D(C=Jn,E=!1){if(!tt){tt=!0;try{return Af(X(i?.el,C,x,E),C)}finally{tt=!1}}}function A(C,E=!1){let R=b[0]?.node;if(R?.isConnected&&!C?.contains(R)){for(let K of[...b.slice(1).map(et=>et.node),R.ownerDocument.body]){let et=qe(K).filter(rt=>!C?.contains(rt)),lt=et.find(rt=>He(R,rt)&&!R.contains(rt))??et.filter(rt=>He(rt,R)).pop();if(lt)return lt}return}let F=b.findIndex((K,et)=>!K.node.isConnected&&b[et+1]?.node.isConnected);if(F===-1)return;let{next:j,previous:U}=b[F],P=b[F+1].node,N=K=>!!K?.isConnected&&K.parentNode===P,W=N(j)?j.previousElementSibling===U:!j&&(U?N(U)&&!U.nextElementSibling:!P.firstElementChild);if(E&&!W)return;let G=(K,et)=>K.contains(et)||He(K,et),Y=N(j)?K=>G(j,K):N(U)?K=>He(U,K)&&!U.contains(K):K=>G(P,K);for(let{node:K}of b.slice(F+1)){let et=qe(K).filter($t=>!C?.contains($t)),lt=N(U)?et.filter($t=>!G(U,$t)||U.contains($t)).pop():void 0,rt=et.find(Y)??lt??et[0];if(rt)return rt}}function T(C,E,R=!1,F,j=t.finalFocus?.()??"trigger"){if(j==="none")return;let U=N=>{if(!Jn(N)||C.contains(N))return!1;let W=N.ownerDocument.getSelection(),G=F&&N===w?W?.rangeCount&&N.contains(W.anchorNode)?Lf(W):F:void 0;if(df(N),_t()!==N)return!1;if(G&&N.contains(G.range.startContainer)){let{startContainer:Y,startOffset:K,endContainer:et,endOffset:lt}=G.range;G.backward?W?.setBaseAndExtent(et,lt,Y,K):W?.setBaseAndExtent(Y,K,et,lt)}return!0},P=X(C,U,E,R);j!=="trigger"&&P.unshift(()=>Ov(j,C.ownerDocument)),Af(P,U)}function L(C){if(!p||!i||!o.get().open||!e.movesFocus)return;p=!1;let E=f==="initial"&&e.focusOnMount?"auto":Av(f);if(E==="none")return;let R=()=>{if(!i||!o.get().open)return;let F=E==="popup"?i.el:C?.();F&&(ff(F),Pv(F))};h?requestAnimationFrame(R):R()}function z(C,E){let R=[],F=t.trigger(),j=E.host?.()??C;if(f==="initial"&&!w){let H=_t();q(H&&H!==H.ownerDocument.body&&!Ee(C,H)?H:void 0)}C.removeAttribute("hidden"),j.removeAttribute("hidden");let U=i?.backdrop;if(U){let H=Z(U,E.inline);R.push(()=>{H(),J(U)})}if(!E.inline){j.setAttribute("popover","manual");try{j.showPopover()}catch{}}if(E.position&&t.position){let H=t.position(()=>E.anchor?.()??t.trigger(),C,E.position);_=H.place,I=H.follow,R.push(H,()=>_=I=void 0),E.rendered&&R.push(E.rendered(H.follow))}!E.inline&&!Nn()&&!j.style.zIndex&&(j.style.zIndex="2147483000"),R.push(Zn(C,u?()=>{u=!1,$(!0)}:void 0)),Yn();let P=t.modal(),N=e.blur,W=t.persistent?.()??[],G=(H,st)=>H===C&&!!st&&"clientX"in st&&sa({x:st.clientX,y:st.clientY},C.getBoundingClientRect()),Y=S()??(!F&&w?.isConnected?w:void 0);(Y||!F)&&(b=[]);for(let H=Y??null;H&&H!==C.ownerDocument.body;H=H.parentElement)b.push({node:H,next:H.nextElementSibling,previous:H.previousElementSibling});let K={parent:t.parent?.()??(F&&ur(F)),active:()=>o.get().open,exiting:()=>!o.get().open&&o.get().mounted,modal:P.consumeOutsidePress,blocking:typeof e.blocking=="function"?e.blocking(P):e.blocking,outsidePress:e.outsidePress,shield:e.shield,component:t.owner?.component,id:t.owner?.id,el:C,contains:(H,st)=>C.contains(H)&&!G(H,st)||W.some(Ut=>Ut.contains(H))||(t.contains?t.contains(H,st):!!t.trigger()?.contains(H)),overBackdrop:(H,st)=>!!i?.backdrop&&!sa({x:H,y:st},i.backdrop.getBoundingClientRect())&&sa({x:H,y:st},C.getBoundingClientRect()),returnTarget:D,onOutsidePress:H=>{let st=H.composedPath()[0];t.close("outside-press",{event:H,focus:Lv({type:H.type,focusable:!!st?.closest?.(Tv),consumed:P.consumeOutsidePress})})},onEscape:H=>{H.preventDefault(),t.onEscape?t.onEscape(H):t.close("escape-key",{event:H,focus:!0})},onBlur:N==="never"?void 0:N==="always"?H=>t.close("window-blur",{event:H,focus:!1}):H=>setTimeout(()=>{let st=Mf(C)??C.ownerDocument.activeElement;st?.tagName==="IFRAME"&&!C.contains(st)&&t.close("focus-out",{event:H,focus:!1})})};s=K,Tf.set(K,[C,...U?[U]:[]]),R.push(Ud(K)),Of.set(K,{inside:H=>H.contains(C)||!!F&&H.contains(F),again:()=>{let H=_t();it();for(let st of[j,U])try{st?.hidePopover()}catch{}B(),H&&H!==_t()&&H.focus({preventScroll:!0})}}),P.inertAndLock&&ti.add(K);for(let H of[t.onShow,E.onShow]){let st=H?.(K);st&&R.push(st)}let et,lt,rt,$t=()=>{let H=[C,...i?.backdrop?[i.backdrop]:[],...W];F&&e.keepTrigger&&H.push(F);for(let Ut of Vr())Ut!==K&&_f(Ut,K)&&H.push(...Tf.get(Ut)??[]);et=Jd(C.ownerDocument,C);let st=rf(H);K.keep=st.keep,l=lt=st},gt=()=>{rt?.(),lt?.(),et?.(),l===lt&&(l=void 0),lt=et=K.keep=void 0};P.inertAndLock&&(rt=Gd(()=>{if(rt=void 0,!o.get().open)return;let H=_t();$t(),r()==="trap"&&H&&!Jn(H)&&(p=!0,L(E.initialFocus))})),y=()=>{let H=t.modal();K.modal=H.consumeOutsidePress,K.blocking=typeof e.blocking=="function"?e.blocking(H):e.blocking,H.inertAndLock?ti.add(K):ti.delete(K),H.inertAndLock&&!P.inertAndLock&&o.get().open?$t():!H.inertAndLock&&P.inertAndLock&&gt(),P=H},R.push(gt,()=>y=void 0);let Ht=new Set(Vr());for(let H=K.parent;H;H=H.parent)Ht.add(H);Ht.delete(K);for(let H of Ht)if(H.keep&&_f(K,H))for(let st of[C,...U?[U]:[]])R.push(H.keep(st));if(r()==="flow"&&e.dismissOnFocusLoss){let H;R.push(ot(C.ownerDocument,"mousedown",st=>{H=st,setTimeout(()=>{H===st&&(H=void 0)})},{capture:!0}),ot(C.ownerDocument,"focusin",st=>{let Ut=Mf(C)??st.target;!o.get().open||js(K,Ut)||H&&K.contains(Ut,H)||t.close("focus-out",{event:st,focus:!1})}))}if(R.push(yf(C,()=>r()==="trap")),e.closeWatcher){let H=_v(st=>t.close("back",{event:st,focus:!0}));H&&(c=H,R.push(()=>{H(),c===H&&(c=void 0)}))}let Te=H=>{let st=H.target,Ut=H.submitter;(Ut?.getAttribute("formmethod")??st.getAttribute("method"))?.toLowerCase()!=="dialog"||ur(st)!==K||(H.preventDefault(),t.close("close-press",{event:H,focus:!0,returnValue:Ut?.value||void 0}))};C.addEventListener("submit",Te),R.push(()=>C.removeEventListener("submit",Te)),o.get().open&&!p&&r()==="trap"&&ia()&&(p=!0);for(let H of Vr()){let st=Of.get(H);H!==K&&st?.inside(C)&&st.again()}return queueMicrotask(()=>L(E.initialFocus)),()=>{if(R.forEach(H=>H()),s===K&&(s=void 0),!o.get().mounted&&!E.inline)try{j.hidePopover()}catch{}}}function B(){if(!n||i)return;let{el:C,config:E}=n;i={el:C,cleanup:()=>{},backdrop:E.backdrop?.()},i.cleanup=z(C,E)}function Z(C,E=!1){if(C.removeAttribute("hidden"),E)return Zn(C);C.setAttribute("popover","manual");try{C.showPopover()}catch{}return!Nn()&&!C.style.zIndex&&(C.style.zIndex="2147483000"),Zn(C)}function J(C){if(!o.get().mounted)try{C.hidePopover()}catch{}}function it(){if(!i)return;let{cleanup:C}=i;i=void 0,C()}function pt(C){if(C.key==="Escape"&&s)return jd(s,C);let E=i?.el;if(C.key!=="Tab"||!E)return;let R=r();if(R==="native")return;if(R==="close")return t.close("focus-out",{event:C,focus:!1});let F=qe(E),j=jr(E),U=j[0],P=j.at(-1),N=_t(),W=!U||N===U||N===E,G=!P||N===P,Y=R==="trap"?bf(F,E):[];if(Y.length){let et=[...Y,...F.filter(Te=>!Y.includes(Te))],lt=et.indexOf(N),rt=N===E?et.at(C.shiftKey?-1:0):et.at((lt+(C.shiftKey?-1:1))%et.length),$t=Y.includes(N)||!!rt&&Y.includes(rt),gt=N?.shadowRoot,Ht=!C.shiftKey&&!!gt&&qe(gt).length>0;if(N!==E&&(lt<0||!$t||Ht))return;C.preventDefault(),rt?.focus({preventScroll:!0});return}if(R==="trap"){if(C.shiftKey?W:G){C.preventDefault(),((C.shiftKey?P:U)??E).focus({preventScroll:!0});return}let et=F.indexOf(N),lt=et<0?void 0:F[et+(C.shiftKey?-1:1)],rt=lt&&!lt.checked?ra(lt):[];rt.some($t=>$t.checked)&&!rt.includes(N)&&(C.preventDefault(),lt?.focus({preventScroll:!0}));return}let K=t.trigger();if(K){if(C.shiftKey&&W)C.preventDefault(),K.focus({preventScroll:!0});else if(!C.shiftKey&&G){let et=wf(K,E);if(!et)return;C.preventDefault(),et.focus()}}}return{bind(C,E={}){let R=!1,F=We(C),j=()=>{n={el:C,config:E},o.get().mounted&&(i&&i.el!==C&&it(),B())};return C.isConnected?j():queueMicrotask(()=>{!R&&C.isConnected&&j()}),()=>{R=!0;let U=t.finalFocus?.()??"trigger";if(F(),n?.el===C&&(n=void 0,i?.el===C)){let P=_t(),N=o.get().open&&e.movesFocus&&(!P||P===C.ownerDocument.body||Ee(C,P)),W=x;if(it(),N){let G=m;m=void 0,queueMicrotask(()=>{!n&&!C.isConnected&&ia()&&T(C,W,!0,G,U)})}}}},keydown:pt,triggerKeydown(C){let E=i?.el;C.key!=="Tab"||C.shiftKey||!E||!o.get().open||r()==="flow"&&(C.preventDefault(),(jr(E)[0]??E).focus({preventScroll:!0}))},opening(C,E){f=C,h=E?.type==="pointerdown",g=E?.type==="keydown"},opener:()=>f,observe(C){M=C},requestClose:(C,E)=>t.close(C,{event:E,focus:!0}),returnFocus(C){d=C},initialFocus:L,place:()=>_?.(),checkPlacement:()=>I?.(),updateModal:()=>y?.(),layer:()=>s,element:()=>i?.el,mountedAs:V,backdrop(C){if(!i||i.backdrop===C)return()=>{};let{el:E}=i,R=n?.config.host?.()??E,F=!!n?.config.inline;i.backdrop=C;let j=Z(C,F),U=_t();if(!F)try{R.hidePopover(),R.showPopover()}catch{}U&&U!==_t()&&U.focus({preventScroll:!0});let P=s?.keep?.(C);return()=>{P?.(),j(),i?.backdrop===C&&(i.backdrop=void 0),J(C)}}}}function Bf(t){if(t!==null)return t==="false"?!1:t==="pointer"||t==="trap-focus"?t:!0}var Dv=["escape-key","outside-press","focus-out","window-blur","back","swipe"];function ri(t){return Dv.includes(t)}var zv=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),je;function oi(t,e){if(je==="agent")return je;if(zv.has(t))return"programmatic";if(e){let r=e();return r==="programmatic"&&je?je:r}return je??"programmatic"}function dr(t,e){let r=je;je=t;try{return e()}finally{je=r}}function la(t,e,r=!0){if(!r)return{...t,source:e};let o=!1;return{...t,source:e,cancel:()=>{o=!0},get canceled(){return o}}}function ca(t,e={}){let r=()=>t().dismissible!==!1,o=(n,i)=>t().onDismissAttempt?.({reason:n,event:i});return{allows(n,i){let s=e.refusal?.(n)??(ri(n)&&!r()?"attempt":void 0);return s?(s==="attempt"&&n!=="focus-out"&&n!=="window-blur"&&(o(n,i),e.refused?.(n)),!1):!0},sheet:{dismissible:r,onDismissAttempt:n=>o("swipe",n)}}}function ge(t,e){let r=[...t.parts()].filter(o=>o.slot===e&&!!o.el?.isConnected);return Wr(r).map(({el:o,key:n,props:i})=>({el:o,key:n,props:i}))}he();ii();var Vf;function Rv(){return Vf??=typeof CSS<"u"&&typeof CSS.supports=="function"&&["position-anchor: --a","position-try-fallbacks: flip-y","position-visibility: always"].every(t=>CSS.supports(t)),Vf}var da=t=>{let e=document.documentElement;return!t.x&&!t.y&&Math.abs(t.width-e.clientWidth)<1&&Math.abs(t.height-e.clientHeight)<1};function Hf(t,e,r,o,n){if(!Rv()||t.getRootNode()!==r.getRootNode()||!(e.width||e.height)||!da(n))return!1;let i=s=>s.split(",").some(a=>parseFloat(a)>0);return!i(o.transitionDuration)&&(o.animationName==="none"||!i(o.animationDuration))}function Wf(t,e,r,o,n){let{sideOffset:i,alignOffset:s,collisionPadding:a}=o,l=e==="top"||e==="bottom",[c,f]=l?["left","right"]:["top","bottom"],p=l?n.width:n.height,u=r==="start"?`anchor(${c}) + ${s}px`:r==="end"?`anchor(${f}) - ${p+s}px`:`anchor(center) - ${p/2-s}px`,h=ni[e];return{[h]:`round(anchor(${e}), 1px)`,[e]:"auto",[`margin-${h}`]:`${i}px`,[`margin-${e}`]:`${a}px`,[c]:`round(min(max(${u}, min(${a}px, anchor(${f}))), max(100% - ${p+a}px, anchor(${c}) - ${p}px)), 1px)`,"position-anchor":t,"position-try-fallbacks":l?"flip-y":"flip-x","position-visibility":"always"}}var ua=new WeakMap,Iv=0;function fa(t){let e=ua.get(t);if(e||(e=`--ui-anchor-${++Iv}`,ua.set(t,e)),!t.style.getPropertyValue("anchor-name").split(",").some(o=>o.trim()===e)){let o=getComputedStyle(t).getPropertyValue("anchor-name");t.style.setProperty("anchor-name",o&&o!=="none"?`${o}, ${e}`:e)}return e}function qf(t){let e=ua.get(t),r=t.style.getPropertyValue("anchor-name").split(",").map(o=>o.trim()).filter(o=>o&&o!==e);r.length?t.style.setProperty("anchor-name",r.join(", ")):t.style.removeProperty("anchor-name"),t.getAttribute("style")||t.removeAttribute("style")}var Ur=new Map,jf=()=>{},ha=jf,Uf=t=>Ur.forEach((e,r)=>t.target instanceof Node&&e?.contains(t.target)||r()),Kf=t=>Ur.forEach((e,r)=>t.some(o=>o.attributeName!="aria-activedescendant"&&!e?.contains(o.target))&&r());function Fv(){let t=new AbortController,e={capture:!0,passive:!0,signal:t.signal},r=[[document,["scroll","load","input","pointermove","focusin","transitionstart","animationstart"]],[window,["resize"]],[window.visualViewport,["resize","scroll"]],[document.fonts,["loadingdone"]]];for(let[n,i]of r)for(let s of i)n?.addEventListener(s,Uf,e);let o=new MutationObserver(Kf);return o.observe(document,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{t.abort(),o.disconnect()}}var si=new Map;function Nv(t){let e=new AbortController,r={capture:!0,passive:!0,signal:e.signal};for(let n of["scroll","load","transitionstart","animationstart"])t.addEventListener(n,Uf,r);let o=new MutationObserver(Kf);return o.observe(t,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{e.abort(),o.disconnect()}}function Yf(t){let e=[];for(let r=t;r;)r.nodeType===11&&"host"in r?(e.push(r),r=r.host):r=r.assignedSlot??r.parentNode;return e}function Xf(t){let e=[...t];for(let r of e){let o=si.get(r)??{count:0,stop:Nv(r)};o.count++,si.set(r,o)}return()=>{for(let r of e.splice(0)){let o=si.get(r);--o.count||(o.stop(),si.delete(r))}}}function Gf(t,e){Ur.size||(ha=Fv());let r=typeof ResizeObserver=="function"?new ResizeObserver(t):void 0;return e&&r?.observe(e),Ur.set(t,r&&e),()=>{r?.disconnect(),Ur.delete(t),!Ur.size&&(ha(),ha=jf)}}ii();Ae();function Bv(t){let e=t;if(!t.getClientRects().length&&(getComputedStyle(t).display!=="contents"||(e=t.ownerDocument.createRange(),e.selectNodeContents(t),!e.getClientRects().length)))return;let{x:r,y:o,width:n,height:i}=e.getBoundingClientRect();return{x:r,y:o,width:n,height:i}}function Vv(t){let e="getBoundingClientRect"in t?t.getBoundingClientRect():{width:0,height:0,...t};return{x:e.x,y:e.y,width:e.width,height:e.height,left:e.x,top:e.y,right:e.x+e.width,bottom:e.y+e.height}}var Kr=t=>t==="top"||t==="bottom";function Qf(t,e,r,o,n){let{sideOffset:i,alignOffset:s}=n,a=r==="top"||r==="bottom",l=0,c=0;return r==="bottom"&&(c=t.y+t.height+i),r==="top"&&(c=t.y-e.height-i),r==="right"&&(l=t.x+t.width+i),r==="left"&&(l=t.x-e.width-i),a?(o==="start"&&(l=t.x+s),o==="center"&&(l=t.x+t.width/2-e.width/2+s),o==="end"&&(l=t.x+t.width-e.width-s)):(o==="start"&&(c=t.y+s),o==="center"&&(c=t.y+t.height/2-e.height/2+s),o==="end"&&(c=t.y+t.height-e.height-s)),{x:l,y:c}}function pa(t,e,r,o,n){return t==="bottom"?e.y+r.height-(o.y+o.height-n):t==="top"?o.y+n-e.y:t==="right"?e.x+r.width-(o.x+o.width-n):o.x+n-e.x}function Hv(t,e,r,o){let{sideOffset:n,collisionPadding:i}=o,s=t==="bottom"?r.y+r.height-i-(e.y+e.height+n):t==="top"?e.y-n-i-r.y:r.height-i*2,a=t==="right"?r.x+r.width-i-(e.x+e.width+n):t==="left"?e.x-n-i-r.x:r.width-i*2;return{width:Math.max(0,a),height:Math.max(0,s)}}var rh=(t,e,r=!1)=>r&&Kr(t)&&e!=="center"?e==="start"?"end":"start":e,Ue=(t,e,r)=>Math.min(Math.max(t,e),Math.max(e,r));function Zf(t,e,r,o){let n={x:0,y:0,...r},i={...o,side:$o(o.side,o.rtl)},s=rh(i.side,i.align,i.rtl),a=i.side,l=Qf(t,e,a,s,i),c=pa(a,l,e,n,i.collisionPadding);if(c>0){let u=ni[a],h=Qf(t,e,u,s,i);pa(u,h,e,n,i.collisionPadding)<c&&(a=u,l=h)}let f=i.collisionPadding,p=Hv(a,t,n,i);if(pa(a,l,e,n,f)>0&&((a==="top"||a==="bottom")&&e.height&&t.height>=e.height?(l.y=Ue(Ue(l.y,n.y+f,n.y+n.height-e.height-f),t.y,t.y+t.height-e.height),p.height=Math.max(0,n.height-f*2)):(a==="left"||a==="right")&&e.width&&t.width>=e.width&&(l.x=Ue(Ue(l.x,n.x+f,n.x+n.width-e.width-f),t.x,t.x+t.width-e.width),p.width=Math.max(0,n.width-f*2))),a==="top"||a==="bottom"){let u=Ue(l.x,n.x+f,n.x+n.width-e.width-f);l.x=u===l.x?u:Ue(u,t.x-e.width,t.x+t.width)}else{let u=Ue(l.y,n.y+f,n.y+n.height-e.height-f);l.y=u===l.y?u:Ue(u,t.y-e.height,t.y+t.height)}return{...l,side:a,align:i.align,available:p}}var Wv=3,qv=500,oh=["--available-height","--available-width"],Jf=!1;function nh(){Jf||(Jf=!0,Hr(()=>Gs(oh)))}function th(t){let e=new Map,r=(o,n)=>e.get(o)===n?!1:(e.set(o,n),!0);return{style(o,n){r(`style:${o}`,n)&&t.style.setProperty(o,n)},attribute(o,n){r(o,n)&&(n===null?t.removeAttribute(o):t.setAttribute(o,n))},reset:()=>e.clear()}}function jv(){let t=window.visualViewport;return{x:t?.offsetLeft??0,y:t?.offsetTop??0,width:t?.width??document.documentElement.clientWidth,height:t?.height??document.documentElement.clientHeight}}function ih(t,e,r={}){let o=()=>typeof r=="function"?r():r,n=()=>typeof t=="function"?t():t,i=A=>({side:A.side??"bottom",align:A.align??"start",sideOffset:Number(A.sideOffset??4),alignOffset:Number(A.alignOffset??0),collisionPadding:Number(A.collisionPadding??8)});Gs(oh),Object.assign(e.style,{position:"fixed",inset:"auto",margin:"0",left:"0",top:"0"});let s=th(e),a=getComputedStyle(e),l,c="",f=!1,p=!1,u=!1,h=[],g=()=>{},d=!1,w,m={left:"0",top:"0"},v,x=new Set;function b(A={left:"0",top:"0"}){w&&qf(w.anchor),w=void 0;for(let T of x)s.style(T,"");x.clear(),c="",s.style("inset","auto"),s.style("margin","0"),s.style("left",A.left),s.style("top",A.top)}function S(){if(u)return!1;let A=o(),T=i(A),L=Number(A.arrowPadding??6),z=n();if(!z)return!1;let B="nodeType"in z?z:void 0,Z=B&&Bv(B);if(B&&f&&(!B.isConnected||!Z))return w&&b(m),!1;let J=B?Yf(B):[];(J.length!==h.length||J.some((Mt,ee)=>Mt!==h[ee]))&&(g(),h=J,g=Xf(J)),p=!B&&"getBoundingClientRect"in z;let it=jv();if(w&&(B!==w.anchor||!da(it))&&b(),d)w&&fa(w.anchor);else if(d=!0,B&&Z&&Hf(B,Z,e,a,it))w={anchor:B,name:fa(B)};else for(let Mt of Uv)e.style.getPropertyValue(Mt)&&e.style.removeProperty(Mt);let pt=!f,C=e.style.transition;pt&&(e.style.transition="none");let E=Vv(Z??z),R={width:e.offsetWidth,height:e.offsetHeight},F=ma(A),j=F?{width:F.offsetWidth,height:F.offsetHeight}:void 0,U=[E.x,E.y,E.width,E.height,R.width,R.height,it.x,it.y,it.width,it.height,j?.width,j?.height,...Object.values(T),L].join();if(U===c&&(!F||F===l?.el))return!1;c=U;let P={left:e.clientLeft,top:e.clientTop,width:e.clientWidth,height:e.clientHeight},N=a.direction==="rtl",W=Kv(a,R);if(w){let Mt=$o(T.side,N),ee=Wf(w.name,Mt,rh(Mt,T.align,N),T,W);for(let[Oe,yr]of Object.entries(ee))x.add(Oe),s.style(Oe,yr)}let G=Xv(e.getBoundingClientRect(),W,a),{scale:Y}=G,K={width:W.width*Y.x,height:W.height*Y.y},et={...T,sideOffset:T.sideOffset*(Kr(T.side)?Y.y:Y.x),alignOffset:T.alignOffset*(Kr(T.side)?Y.x:Y.y),rtl:N},lt={x:E.x,y:E.y,width:E.width,height:E.height},rt=Zf(lt,K,it,et),$t=v;v=lt;let gt=Mt=>Math.abs(G.x-Mt.x)<=1&&Math.abs(G.y-Mt.y)<=1;if(w){let Mt=gt(rt),ee=!Mt&&!!$t&&gt(Zf($t,K,it,et));if(!Mt&&!ee)return b(),e.style.transition=C,S();ee&&(c=""),m={left:`${parseFloat(a.left)+parseFloat(a.marginLeft)}px`,top:`${parseFloat(a.top)+parseFloat(a.marginTop)}px`}}else{let Mt={x:G.x-(parseFloat(a.left)||0)*Y.x,y:G.y-(parseFloat(a.top)||0)*Y.y},ee=e.ownerDocument.defaultView?.devicePixelRatio||1,Oe=yr=>Math.round(yr*ee)/ee;s.style("left",`${Oe((rt.x-Mt.x)/Y.x)}px`),s.style("top",`${Oe((rt.y-Mt.y)/Y.y)}px`)}let Ht=Kr(rt.side)?Y.x:Y.y;pt&&(f=!0,a.left,e.style.transition=C),s.attribute("data-side",rt.side),s.attribute("data-align",rt.align),s.style("--available-height",`${rt.available.height/Y.y}px`),s.style("--available-width",`${rt.available.width/Y.x}px`),s.style("--anchor-width",`${E.width/Y.x}px`),s.style("--anchor-height",`${E.height/Y.y}px`);let[Te,H]=Zv(rt.side,rt.align,N,E,K,rt);s.style("--transform-origin",`${Math.round(Te/Y.x)}px ${Math.round(H/Y.y)}px`);let st={x:rt.x+P.left*Y.x,y:rt.y+P.top*Y.y,width:P.width*Y.x,height:P.height*Y.y},Ut=Qv(E,st,rt.side,L*Ht);if(s.style("--arrow-offset",`${Math.round(Ut/Ht)}px`),F&&j){let Mt={...st,...K},ee={width:j.width*Y.x,height:j.height*Y.y},Oe=Gv(E,Mt,ee,rt.side,L*Ht),yr=Math.round(Oe.offset/Ht);l?.el!==F&&(l={el:F,write:th(F)});let{write:xr}=l;xr.style("position","absolute"),xr.style("left",Kr(rt.side)?`${yr}px`:""),xr.style("top",Kr(rt.side)?"":`${yr}px`),xr.attribute("data-side",rt.side),xr.attribute("data-align",rt.align),xr.attribute("data-arrow-clamped",Oe.clamped?"":null)}return!0}let _=0,I=0;function y(){_=0,I=S()?0:I+1,(I<Wv||p)&&(_=requestAnimationFrame(y))}function M(){I=0,_||=requestAnimationFrame(y)}let $=Gf(M,e),V=setInterval(()=>_||S()&&M(),qv);S(),M();let q=()=>{cancelAnimationFrame(_),clearInterval(V),$(),g(),h=[],u=!0},Q=o(),X=eh(Q),tt=ma(Q);function D(){let A=o(),T=eh(A),L=ma(A);T===X&&L===tt||(X=T,tt=L,M())}return Object.assign(q,{follow:D,place(){f=!1,c="",s.reset(),l?.write.reset(),S()}})}var Uv=["position-anchor","position-try-fallbacks","position-visibility"],ma=t=>typeof t.arrow=="function"?t.arrow():t.arrow,eh=t=>[t.side,t.align,t.sideOffset,t.alignOffset,t.collisionPadding,t.arrowPadding].join();function Kv(t,e){let r=a=>parseFloat(t.getPropertyValue(a))||0,o=(a,l)=>t.boxSizing==="border-box"?0:r(`padding-${a}`)+r(`padding-${l}`)+r(`border-${a}-width`)+r(`border-${l}-width`),n=parseFloat(t.width)+o("left","right"),i=parseFloat(t.height)+o("top","bottom"),s={width:Math.abs(n-e.width)<1,height:Math.abs(i-e.height)<1};return{width:s.width?n:e.width,height:s.height?i:e.height,exact:s}}var Yv=t=>{let e=parseFloat(t)||0;return t.endsWith("turn")?e*2*Math.PI:t.endsWith("grad")?e*Math.PI/200:t.endsWith("rad")?e:e*Math.PI/180};function Xv(t,e,r){let[o=0,n=0]=r.transformOrigin.split(" ").map(E=>parseFloat(E)||0),i=(E,R)=>E?E.endsWith("%")?parseFloat(E)/100*R:parseFloat(E)||0:0,s=r.translate&&r.translate!=="none"?r.translate.split(" "):[],a=i(s[0],e.width),l=i(s[1],e.height),c=r.rotate&&r.rotate!=="none"?r.rotate.split(" "):[],f={x:[1,0,0],y:[0,1,0],z:[0,0,1]}[c[0]],[p,u,h]=f??(c.length===4?c.slice(0,3).map(parseFloat):[0,0,1]),g=Math.hypot(p,u,h)||1,[d,w,m]=[p/g,u/g,h/g],v=c.length?Yv(c[c.length-1]):0,[x,b]=[Math.cos(v),Math.sin(v)],S=[x+(1-x)*d*d,(1-x)*d*w-b*m,(1-x)*d*w+b*m,x+(1-x)*w*w],[_=1,I=_]=r.scale&&r.scale!=="none"?r.scale.split(" ").map(parseFloat):[],y=/^matrix(3d)?\((.*)\)$/.exec(r.transform??""),M=y?.[2].split(",").map(parseFloat)??[],[$,V,q,Q,X,tt,D,A,T]=y?y[1]?[M[0],M[1],M[4],M[5],M[12],M[13],M[3],M[7],M[15]]:[...M,0,0,1]:[1,0,0,1,0,0,0,0,1],L=(E,R)=>{let[F,j]=[E-o,R-n],U=D*F+A*j+T||1,P=_*($*F+q*j+X)/U,N=I*(V*F+Q*j+tt)/U;return[o+a+S[0]*P+S[1]*N,n+l+S[2]*P+S[3]*N]},z=[L(0,0),L(e.width,0),L(0,e.height),L(e.width,e.height)],B=z.map(([E])=>E),Z=z.map(([,E])=>E),J=Math.min(...B),it=Math.min(...Z),pt=(E,R,F=!1)=>R>.01&&Math.abs(E-R)>=(F?.05:1)?E/R:1,C={x:pt(t.width,Math.max(...B)-J,e.exact?.width),y:pt(t.height,Math.max(...Z)-it,e.exact?.height)};return{x:t.x-C.x*J,y:t.y-C.y*it,scale:C}}function Gv(t,e,r,o,n){let i=o==="top"||o==="bottom",s=i?r.width:r.height,l=(i?t.x+t.width/2-e.x:t.y+t.height/2-e.y)-s/2,c=(i?e.width:e.height)-s-n,f=Math.max(n,Math.min(l,c));return{offset:Math.round(f),clamped:Math.abs(f-l)>.5}}function Qv(t,e,r,o){let n=r==="top"||r==="bottom",i=n?t.x+t.width/2-e.x:t.y+t.height/2-e.y,s=n?e.width:e.height;return Math.round(Math.min(Math.max(i,o),Math.max(o,s-o)))}function Zv(t,e,r,o,n,i){if(t==="top"||t==="bottom"){let a=r?o.right-i.x:o.left-i.x,l=r?o.left-i.x:o.right-i.x;return[e==="center"?o.left+o.width/2-i.x:e==="start"?a:l,t==="bottom"?0:n.height]}let s=e==="center"?o.top+o.height/2-i.y:e==="start"?o.top-i.y:o.bottom-i.y;return[t==="right"?0:n.width,s]}var Jv=[["button","button"],["a[href]","link"],["input[type=checkbox][switch]","switch"],["input[type=checkbox]","checkbox"],["input[type=radio]","radio"],["input[type=range]","slider"],["dialog","dialog"],["h1, h2, h3, h4, h5, h6","heading"]],tb=new Set(["button","cell","checkbox","columnheader","gridcell","heading","link","menuitem","menuitemcheckbox","menuitemradio","option","radio","row","rowheader","switch","tab","treeitem"]);function eb(t){let e=t.getAttribute("role")?.trim().split(/\s+/)[0];return e||(Jv.find(([r])=>t.matches(r))?.[1]??"")}function sh(t){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true")return!0;let e=t.ownerDocument.defaultView?.getComputedStyle(t);return e?.display==="none"||e?.visibility==="hidden"}function rb(t,e){return t.getRootNode().getElementById?.(e)??null}function ah(t){return(t.getAttribute("aria-labelledby")??"").split(/\s+/).map(e=>e&&rb(t,e)).filter(e=>!!e).map(e=>e.getAttribute("aria-label")??ai(e,!0)).join(" ")}function lh(t){return t.localName==="img"?t.getAttribute("alt")??"":t.localName!=="svg"?"":[...t.children].find(e=>e.localName==="title")?.textContent??""}function ob(t,e,r){if(t.matches("input, select, textarea"))return"";let o=!e&&ah(t)||t.getAttribute("aria-label")?.trim()||lh(t);if(o)return` ${o} `;if(t.localName==="svg")return"";let n=ai(t,e,r),i=t.getAttribute("title");return n||(i?` ${i} `:"")}function ai(t,e=!1,r=sh(t)){let o="";for(let n of t.childNodes)n.nodeType===Node.TEXT_NODE?o+=n.nodeValue:n.nodeType===Node.ELEMENT_NODE&&(r||!sh(n))&&(o+=ob(n,e,r));return o}var nb=t=>t.replace(/\s+/g," ").trim(),ga=t=>[...t.labels??[]].map(e=>ai(e)).join(" "),ch=[ah,t=>t.getAttribute("aria-label")??"",ga,lh,t=>tb.has(eb(t))?ai(t):"",t=>t.getAttribute("title")??""],xS=[...ch.filter(t=>t!==ga),ga];function ib(t,e){for(let r of e){let o=nb(r(t));if(o)return o}return""}function uh(t){return ib(t,ch)}Jt();function dh(t,e,r=4){let o=[t,e].flatMap(i=>[{x:i.left-r,y:i.top-r},{x:i.right+r,y:i.top-r},{x:i.right+r,y:i.bottom+r},{x:i.left-r,y:i.bottom+r}]),n=ab(o);return(i,s)=>{for(let a=0;a<n.length;a++){let l=n[a],c=n[(a+1)%n.length];if((c.x-l.x)*(s-l.y)-(c.y-l.y)*(i-l.x)<0)return!1}return!0}}function sb(t,e,r){return(e.x-t.x)*(r.y-t.y)-(e.y-t.y)*(r.x-t.x)}function ab(t){let e=[...t].sort((o,n)=>o.x-n.x||o.y-n.y),r=o=>{let n=[];for(let i of o){for(;n.length>=2&&sb(n[n.length-2],n[n.length-1],i)<=0;)n.pop();n.push(i)}return n.pop(),n};return[...r(e),...r(e.reverse())]}function fh(t){let e,r,o;function n(){o?.(),o=void 0}function i(){clearTimeout(e),clearTimeout(r),n()}function s(a){n(),clearTimeout(r),r=setTimeout(()=>t.close(a),t.closeDelay())}return{clear:i,enter(a,l,c=0){a.pointerType!=="touch"&&(clearTimeout(r),n(),l&&(clearTimeout(e),c>0?e=setTimeout(l,c):l()))},leave(a){if(a.pointerType==="touch"||(clearTimeout(e),!t.closesOnLeave()))return;let l=t.trigger(),c=t.popup();if(!l||!c)return s(a);let f=dh(l.getBoundingClientRect(),c.getBoundingClientRect());if(!f(a.clientX,a.clientY))return s(a);n(),o=ot(c.ownerDocument,"pointermove",p=>{f(p.clientX,p.clientY)||s(p)})}}}function lb(t,e,r){if(typeof e!="string")return e??r();let o=t.getRootNode();return(o===t.ownerDocument?null:o.querySelector(e))??t.ownerDocument.querySelector(e)}function cb(t,e,r){return{side:t.side??e.side??"bottom",align:t.align??e.align,sideOffset:t.sideOffset??e.sideOffset??4,alignOffset:t.alignOffset??e.alignOffset??0,collisionPadding:t.collisionPadding,arrow:r,arrowPadding:t.arrowPadding}}var va={position:ih,prepare:()=>cr(nh),anchor:lb,options:cb};function ba(t){let{store:e,preset:r}=t;function o(n,i,s){if(i.disabled)return;let a=zf(s);if(!e.get().open)return t.control.show({event:s,by:a,reason:"trigger-press",trigger:n,payload:i.payload});let l=e.get().trigger;if(l!==null&&l!==n)return t.control.takeOver({trigger:n,payload:i.payload,reason:"trigger-press",event:s});if(t.popup.opener()==="hover")return t.control.show({event:s,by:a});t.control.hide({reason:"trigger-press",event:s})}return{press:o,keydown(n,i,s,a){return i.tagName==="BUTTON"||n.key!=="Enter"&&n.key!==" "?!1:(n.preventDefault(),o(s,a,n),!0)},contains:(n,i)=>!!i&&ge(t,t.triggerSlot).some(({el:s,props:a})=>s.contains(n)&&!a.disabled),initialFocus(n,i="auto",s){if(i!=="none")return i==="content"?n:i==="auto"?s?.()??jr(n)[0]??n:typeof i=="function"?i()??n:typeof i=="string"?n.querySelector(i)??n:St&&i instanceof HTMLElement?i:n},contentAttrs:(n,i,s)=>({"aria-labelledby":s?n.titled?`${i}-title`:`${i}-trigger`:void 0,"aria-describedby":n.described?`${i}-description`:void 0,"aria-modal":(s==="dialog"||s==="alertdialog")&&n.modal===!0?"true":void 0,"data-presentation":r.presentation&&n.presentation}),triggerAttrs(n,i,s,a,l){let c=l==="menu"||l==="listbox"?l:l&&"dialog";return{...Rf(n,i,c??"",s),"aria-haspopup":c,type:"button",...If(a)}}}}var li=new Set;function ub(t,e,r){for(let o of li){let n=o.popup.element();!o.store.get().open||o.popup.opener()!=="hover"?li.delete(o):o!==t&&!n?.contains(e??null)&&!n?.contains(document.activeElement)&&o.control.hide({reason:"trigger-hover",event:r,focus:!1})}}function wa(t,e){let{store:r,options:o,preset:n}=t;t.onDestroy(()=>li.delete(t));let i=fh({trigger:t.triggerElement,popup:()=>t.popup.element(),closesOnLeave:()=>r.get().open&&t.popup.opener()==="hover",closeDelay:()=>o().closeDelay??n.closeDelay??0,close(l){t.popup.element()?.contains(document.activeElement)||t.control.hide({reason:"trigger-hover",event:l,focus:!1})}});t.onDestroy(i.clear);let s=()=>(!n.press||!!o().openOnHover)&&!o().disabled,a=l=>s()&&i.leave(l);return{clear:i.clear,enter(l,c,f){if(!s())return;if(c===void 0)return i.enter(l);let p=()=>{!s()||t.triggerDisabled(c)||(e||(ub(t,t.element(t.triggerSlot,c),l),li.add(t)),t.control.show({by:"hover",event:l,reason:"trigger-hover",trigger:c,payload:f}))};if(r.get().open){i.enter(l),r.get().trigger!==c&&p();return}let u=o().delay??n.delay??300;i.enter(l,p,e?e.delay(u):u)},leave:a,leaveContent(l){let c=l.relatedTarget;(!c||!t.triggerElement()?.contains(c))&&a(l)}}}function ph(t){let{store:e,options:r,preset:o}=t,n,i=()=>clearTimeout(n);return t.onDestroy(i),{clear:i,enter(s,a,l){if(r().disabled||!uf())return;let c=()=>{!r().disabled&&!t.triggerDisabled(s)&&t.element(t.triggerSlot,s)?.contains(document.activeElement)&&t.control.show({by:"keyboard",event:l,reason:"trigger-focus",trigger:s,payload:a})},f=o.focusDelay??r().delay??o.delay??0;i(),f>0?n=setTimeout(c,f):c()},leave(s){if(i(),!e.get().open||t.popup.opener()==="hover")return;let a=s.relatedTarget;a&&t.popup.element()?.contains(a)||t.control.hide({reason:"focus-out",event:s,focus:!1})},keydown(s){let a=t.popup.element();return s.key==="Tab"&&!(a&&jr(a).length)},triggerAttrs(s,a,l,c,f){let p=s.trigger===null||s.trigger===l;return{...ke(s.open&&p),"aria-describedby":f==="tooltip"&&p?`${a}-content`:void 0,"data-disabled":c.disabled?"":void 0}}}}var db=t=>t&&uh(t)||void 0;function ya(t){return{contentAttrs:(e,r)=>({"aria-labelledby":e.titled!==!1?`${r}-title`:void 0,"aria-label":e.titled===!1?db(t.triggerElement()):void 0,"aria-modal":e.modal===!0?"true":void 0})}}var hh=new Map,To={prepare(t,e){let r=`${t}-${e}`,o=hh.get(r)??[`[data-slot="${r}"]`,`[data-slot="${t}-backdrop"]`];hh.set(r,o),cr(()=>Ff(o))},bind(t){aa(t.ownerDocument,[`[data-slot="${t.getAttribute("data-slot")}"]`])}};function Oo(t,e){return{opening(r,o,n){let i={trigger:t.get().trigger,payload:t.get().payload};return r!==void 0&&t.set({trigger:r}),e(o,n),()=>t.set(i)},handOver(r,o,n){t.set({trigger:r}),e(o,n)},reopening(r,o){return"payload"in r&&e(r.payload,o)}}}he();var dp,cp=()=>dp??=Promise.resolve().then(()=>(lp(),ap)),up=t=>St&&matchMedia(t).matches;function fp(t,e,r,o,n){let i=()=>{let l=r(),c=l==="auto"&&up("(max-width: 640px) and (pointer: coarse)");return l==="sheet"||c?"sheet":o},s=()=>t.set({presentation:i()}),a=r();return a==="sheet"&&s(),St&&!dp&&(a==="sheet"||a==="auto"&&up("(pointer: coarse)"))&&(window.requestIdleCallback??setTimeout)(()=>cp().then(l=>l.prepareVariables())),{open:s,resolve:i,bind(l,c){let f=e();if(r()==="auto"&&f.opener()==="initial"&&t.get().open&&queueMicrotask(s),t.get().presentation!=="sheet")return f.bind(l,c);let p,u=!1,h=()=>l.hidden||(l.hidden=!0),g=new MutationObserver(h),d=m=>{g.disconnect(),u||(p=m())};cp().then(({presentSheet:m})=>d(()=>m(l,f,{...n?.sheet,...c})),()=>d(()=>f.bind(l,c))),h(),g.observe(l,{attributeFilter:["hidden"]});let w=We(l);return()=>{u=!0,g.disconnect(),w(),p?.()}}}}function i1(t,e){let r=t.preset.behavior==="dialog";return r&&t.store.set({presentation:"dialog"}),fp(t.store,()=>t.popup,()=>t.rules?.presentation?t.rules.presentation():t.options().presentation,r?"dialog":"popover",e)}var hp={payload:Oo,behavior:"dialog",role:"dialog",dismissal:ca,modal:!0,presentation:i1,press:ba,triggerName:ya,resetStyles:To},pp={payload:Oo,behavior:"dialog",role:"alertdialog",dismissal:ca,press:ba,triggerName:ya,resetStyles:To};var Na=new WeakMap;function mp(t,e){let r=Na.get(t);if(r)return void r.push(e);let o=[e];Na.set(t,o),queueMicrotask(()=>{Na.delete(t);let n={};for(let i of o)i(n);t.set(n)})}function Ba(t,e,{now:r=!1}={}){let o=n=>r?t.set({[e]:n}):mp(t,i=>i[e]=n);return o(!0),()=>o(!1)}function Pi(t,e){mp(t,r=>{r[e]===void 0&&t.get()[e]===null&&(r[e]=!1)})}Ae();Jt();var gp=new WeakSet;function ve(t,e){return Object.is(t,e)?!0:!Array.isArray(t)||!Array.isArray(e)||t.length!==e.length||gp.has(t)||gp.has(e)?!1:t.every((r,o)=>Object.is(r,e[o]))}function vp(t,e){let r=t,o=0,n=0,i,s,a=!1,l,c=new Set,f=new Map,p,u={get(){return l??h()},set(d,w=!1){if(i&&!w&&!a){let b=h();if(b!==r){let S={...b};for(let _ in d)delete S[_];u.set(S,!0)}}let m=[];for(let b in d)ve(r[b],d[b])||m.push(b);if(!m.length)return;let v=r;r={...r,...d};let x=m.every(b=>e.includes(b));g(m,v,x,w)},subscribe(d){return c.add(d),()=>{c.delete(d)}},setFanout(d){p=d},follow(d){i=d},view(d,w){let m=l;l=d;try{return w()}finally{l=m}}};function h(){if(!i||a)return r;a=!0;let d;try{d=i(r)}finally{a=!1}if(!d)return r;if(s?.state===r&&s.over===d)return s.result;let w=r;for(let m in d)if(!ve(r[m],d[m])){w={...r,...d};break}return s={state:r,over:d,result:w},w}function g(d,w,m,v){m||o++,v||n++;let x=b=>b(m,v,d);c.forEach(x);for(let[b,S]of f)(!d.length||d.some(_=>!Object.hasOwn(b,_)))&&S.forEach(x);p?.(d,w,x)}return gr.set(u,{state:()=>r,renders:()=>o,writes:()=>n,touch:()=>g([],r,!1,!1),skipping:f}),u}var gr=new WeakMap;function bp(t,e,r){return s1(gr.get(t).skipping,e,r)}function s1(t,e,r){let o=t.get(e);return o||t.set(e,o=new Set),o.add(r),()=>{o.delete(r),!o.size&&t.get(e)===o&&t.delete(e)}}var Io=t=>gr.get(t).state();var $i=t=>gr.get(t).renders(),wp=(t,e)=>{gr.set(t,gr.get(e))},yp=t=>gr.get(t).touch();var vr=t=>t.owner,ie=t=>vr(t).slots[t.slot],Fo=(t,e)=>({id:t.id,key:t.key,props:e,api:t.api}),xp=(t,e=t.props)=>({el:t.el,id:t.id,key:t.key,props:e,store:t.store,api:t.api});function Sp(t){let{parts:e}=t.owner,r=`${t.slot}:${t.key}`;e.has(r)||e.set(r,t),t.leases++;let o=!0;return()=>{if(!o||(o=!1,--t.leases))return;let{owner:n}=t;n.released.length||queueMicrotask(()=>Ep(n)),n.released.push(t)}}function kp(t){let{owner:e}=t;e.released.length||queueMicrotask(()=>Ep(e)),e.released.push(t)}function Ep(t){for(let e of t.released){let r=`${e.slot}:${e.key}`;!e.leases&&t.parts.get(r)===e&&t.parts.delete(r)}t.released=[]}function Gr(t,e=t.props,r=t.store.get()){let o=ie(t),n=Fo(t,e),i=o.attrs?.(r,n),s=o.role,a=typeof s=="function"?s(r,n):s;dt&&(t.slot,vr(t).label,t.id,o.live?.read(r,n),void 0);let{name:l}=vr(t),c={"data-slot":t.slot==="root"?l:`${l}-${t.slot}`,...s===void 0?void 0:{role:a},...i};return s!==void 0&&(c.role=a),u1(t,c)}var Ap=new Set(["aria-label","aria-labelledby","aria-description","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);var Ha=t=>typeof t=="string"&&t.split(/\s+/).every(e=>e.startsWith("ui-sdk-"));function Oi(t,e=t.props,r=t.store.get()){return ie(t).present?.(r,Fo(t,e))??!0}function Wa(t){return ie(t).present!==void 0}var _i=(t,e=t.props)=>ie(t).selects?.selection(t,e)??"";var a1={};function Di(t,e,r=t.props){let o=ie(t).selects,n=[Sp(t),o?o.subscribe(t,e,r):bp(t.store,a1,e)];return()=>n.forEach(i=>i())}function Lp(t){let{on:e,press:r}=ie(t),o={};for(let n in e){let i=e[n];o[n]=s=>{s.defaultPrevented||g1(s)||(vr(t).sleeping?.wake(),i(s,xp(t)))}}return typeof r=="function"&&!o.click&&(o.click=n=>{n.defaultPrevented||(vr(t).sleeping?.wake(),r(xp(t),n))}),o}function Mp(t){t.propsListeners?.forEach(e=>e())}function zi(t,e){let r=t.propsListeners??=new Set;return r.add(e),()=>{r.delete(e)}}var Cp=new WeakMap;function l1(t){let e=ie(t),r=Cp.get(e);return r===void 0&&(r=!!e.attrs&&"hidden"in e.attrs(t.store.get(),Fo(t,t.props)),Cp.set(e,r)),r}function qa(t,e,r={by:"core"}){let o=t,{parts:n}=o.owner,i=`${t.slot}:${t.key}`;if(!t.el&&(n.get(i)??o)===o&&(n.delete(i),n.set(i,o)),dt){c1(t,t.el,e);let{focus:u}=ie(t);typeof u=="function"&&u(t.store.get(),Fo(t,t.props)),t.slot,vr(t).label,t.id}let s={};t.el=e,o.binding=s;let a=[Sp(o)];l1(t)&&Wn(e.ownerDocument);for(let[u,h]of Object.entries(Lp(t)))(r.by==="core"||r.attaches!=="all"&&!r.attaches.includes(u))&&a.push(ot(e,u,h));let l=ie(t);l.live&&a.push(l.live.attach(t,e)),r.by==="framework"&&l.direct&&a.push(l.direct.attach(t,e));let c=l.asleep?.(e,t);c&&a.push(c);let f=()=>{let u=l.bind?.(e,t);u&&a.push(u)},{sleeping:p}=o.owner;return p&&l.bind?(p.binds.add(f),a.push(()=>p.binds.delete(f))):f(),l.attrs&&typeof MutationObserver<"u"&&a.push(f1(o,e)),()=>{a.forEach(u=>u()),o.binding===s&&(t.el=o.binding=void 0,o.own!==void 0&&Va(o))}}function c1(t,e,r){!t.key||!e||e===r||queueMicrotask(()=>{if(t.el!==r||!e.isConnected||!r.isConnected)return;let{parts:o,label:n}=vr(t);for(let i of o.values())if(i.el===e)return;`${t.slot}${t.key}`,t.id})}var ja=(t,e)=>ie(t).connect?.(e)??(()=>{}),Ti=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],Pp=t=>ie(t).attrs?.(t.store.get(),Fo(t,{...t.props,id:void 0})).id;function u1(t,e){let{owner:r}=t;if(!r.named?.size||!Ti.some(i=>e[i]))return e;let o=d1(r,t.store);if(!o.size)return e;let n={...e};for(let i of Ti){let s=n[i];s&&(n[i]=s.split(" ").map(a=>o.get(a)??a).join(" "))}return n}function d1(t,e){let r=$i(e);if(t.aliases?.version===r)return t.aliases.map;let o=new Map;for(let n of t.named){let i=Pp(n);i!==void 0&&i!==n.own&&o.set(i,n.own)}return t.aliases={version:r,map:o},o}function f1(t,e){(e.hasAttribute("id")||t.own!==void 0)&&Va(t);let r=new MutationObserver(()=>Va(t));return r.observe(e,{attributeFilter:["id"]}),()=>r.disconnect()}function Va(t){let{owner:e}=t;e.unread||(e.unread=new Set,queueMicrotask(()=>h1(e,t.store))),e.unread.add(t)}function h1(t,e){let r=t.unread;t.unread=void 0;let o=t.renamed===!0;t.renamed=void 0;for(let n of r)o=m1(n,n.el&&p1(n.el))||o;o&&yp(e)}var p1=t=>t.localName==="form"?t.getAttribute("id"):t.id;function m1(t,e){let r=Pp(t),o=e&&e!==r?e:void 0;if(o===t.own)return!1;let{owner:n}=t;return t.own=o,n.named??=new Set,o===void 0?n.named.delete(t):n.named.add(t),n.aliases=void 0,r!==void 0}function g1(t){return(t.type==="keydown"||t.type==="keyup")&&Nr(t)}function v1(t,e,r,o,n){t.press?.keydown(e,r,o,n)||t.focus?.keydown(e)||t.popup.triggerKeydown(e)}function b1(t,e,r){Gn(r,e)&&t.popup.keydown(e)}function Ua(t,e,r,o){let{preset:n,control:i,contentProps:s,triggerElement:a,element:l,popup:c,press:f,rules:p,presentation:u}=e,{placement:h}=n;n.resetStyles?.bind(t);let g=!!s(r).inline;return(u??c).bind(t,{inline:g,anchor:()=>i.anchor()??h?.anchor(t,s().anchor,a),position:h&&!g?()=>h.options(s(r),{side:n.side,align:"center"},l("arrow")):void 0,rendered:o&&(d=>zi(o,d)),initialFocus:f&&(()=>f.initialFocus(c.element(),s().initialFocus,p?.preferredFocus)),backdrop:()=>l("backdrop"),...p?.bind?.()})}function w1(t,e){return t.get().trigger===null&&t.set({trigger:e}),()=>{t.get().trigger===e&&!t.get().open&&t.set({trigger:null})}}function Ri(t){return t({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value"},state:(e,{key:r,props:o})=>({open:e.open&&(e.trigger===null||e.trigger===r),disabled:!!o.disabled}),attrs:(e,{id:r,key:o,props:n,api:i})=>{let{press:s,focus:a,role:l}=i.internal;return(s??a)?.triggerAttrs(e,r,o,n,l)??{}},on:{pointerenter:(e,{api:r,key:o,props:n})=>!n.disabled&&r.internal.hover?.enter(e,o,n.payload),pointerleave:(e,{api:r})=>r.internal.hover?.leave(e),focusin:(e,{api:r,key:o,props:n})=>!n.disabled&&r.internal.focus?.enter(o,n.payload,e),focusout:(e,{api:r})=>r.internal.focus?.leave(e),keydown:(e,{api:r,el:o,key:n,props:i})=>o&&v1(r.internal,e,o,n,i)},press:({api:e,key:r,props:o},n)=>e.internal.press?.press(r,o,n),bind(e,{api:r,key:o,id:n,store:i}){return dt&&(r.internal.label,void 0),w1(i,o)}})}function $p(t){return t({props:{side:"string",align:"string",sideOffset:"number",alignOffset:"number",collisionPadding:"number",container:"value",arrowPadding:"number",anchor:"string",initialFocus:"string",finalFocus:"string",keepMounted:"boolean"},connect:We,role:(e,{api:r})=>r.internal.role,roles:["dialog","alertdialog","menu","tooltip"],keys:["Tab"],state:e=>({open:e.open,modal:e.modal,presentation:e.presentation,payload:e.payload}),present:(e,{props:r,api:o})=>e.mounted||!!r.keepMounted||o.internal.role==="tooltip",attrs:(e,{id:r,api:o})=>{let{role:n,press:i,triggerName:s}=o.internal;return{...ei(e,r),tabindex:n==="tooltip"?void 0:"-1",...i?.contentAttrs(e,r,n),...s?.contentAttrs(e,r)}},on:{keydown:(e,{api:r,el:o})=>o&&b1(r.internal,e,o),pointerenter:(e,{api:r})=>r.internal.hover?.enter(e),pointerleave:(e,{api:r})=>r.internal.hover?.leaveContent(e)},bind(e,r){return Pi(r.store,"titled"),Ua(e,r.api.internal,r.key,r)}})}function Tp(t){return t({present:e=>e.presentation==="sheet"})}function Op(t){return t({attrs:(e,{id:r})=>({id:`${r}-title`}),bind:(e,{store:r})=>Ba(r,"titled",{now:!0})})}function _p(t){return t({attrs:(e,{id:r})=>({id:`${r}-description`}),bind:(e,{store:r})=>Ba(r,"described",{now:!0})})}function Dp(t){return t({state:e=>({open:e.open}),attrs:e=>({"aria-hidden":"true",...ke(e.open)}),bind(e,{api:r}){r.internal.popup.checkPlacement()}})}var Bo={},No=new Set,y1=new WeakMap;function zp(t,e,r){let o,n,i=()=>{o?.(),o=void 0,n&&No.delete(n),n=void 0};cr(()=>{if(Bo.add)o=Bo.add(t,e,r);else if(typeof document<"u"&&(No.add(n=new WeakRef(t)),y1.set(t,()=>o=Bo.add?.(t,e,r)),No.size%1e3===0))for(let s of No)s.deref()||No.delete(s);return i})}function Ii(t){let e=t.slots(s=>s),r=t.name,o=t.label??r;dt&&void 0;let n=s=>{let a=s,l=s.id,c=vp({...t.state(a),...t.sync?.(a)},t.live??[]),f=[],p=[],u={component:o,id:l},h=dt?(t.controlled??["open","value","checked"]).filter(D=>D in c.get()):[];dt&&void 0;let g=Object.create(dt?bd(e,u):e),d=new Set;function w(D){d.has(D)||(d.add(D),Object.assign(g,D.slots),$(),D.extend?.(y))}let m={name:r,label:o,slots:g,parts:new Map,released:[]},{parts:v}=m;function x(D={}){return D.id??(D.value==null?"":String(D.value))}let b;function S(D,A={},T=!1){let L=x(A),z=`${D}:${L}`,B=v.get(z);if(!B)v.set(z,B={slot:D,key:L,id:l,get api(){return y},store:c,props:A,el:void 0,owner:m,leases:0}),T&&kp(B);else if(T)return B;return B.props=A,Mp(B),B}function _(D,A){if(A===void 0){for(let L of v.values())if(L.slot===D&&L.el?.isConnected)return L.el;return}let T=v.get(`${D}:${A}`)?.el;return T?.isConnected?T:void 0}let I={id:l,label:o,store:c,options:()=>a,onOptions:D=>p.push(D),onDestroy:D=>f.push(D),parts:()=>v.values(),element:_,props:(D,A="")=>{let T=b?.[D];return T&&x(T)===A?T:v.get(`${D}:${A}`)?.props}},y;function M(){if(y=t.api(I),$d(I,y),dt)for(let D of t.agent?.actions??[])typeof y[D]!="function"&&(`${D}`,void 0)}function $(){let{sleeping:D}=m;if(D){m.sleeping=void 0,Ed(tt,M);for(let A of[...D.binds])A()}}t.asleep?.(a)?m.sleeping={wake:$,binds:new Set}:M();let V=!1,q=!1,Q=!1,X=(D,A)=>Td(c,D,t.sync?.(D),A),tt={types:void 0,name:r,id:l,get:c.get,subscribe:c.subscribe,get api(){return $(),y},part:S,use:w,preview(D){let A=X({...D,id:l},c.get()),T=c.get();for(let L in A)if(!ve(T[L],A[L]))return{...T,...A}},view(D,A,T){let L=b;b=T;try{return c.view(D,A)}finally{b=L}},setOptions(D){let A=Io(c),T=D.id===l?D:{...D,id:l},L=dt&&q?X(T,A):void 0;a=T,dt&&void 0,m.sleeping&&!t.asleep(a)&&$();let z=X(a,A);if(dt&&L){let Z=x1(L,z);Z.length&&({...u},void 0)}let B;V=!0;try{for(let J of p)B=J(a,z)??B;let Z=Io(c)===A?z:X(a,Io(c));Z&&dr(B,()=>c.set(Z,!0))}finally{V=!1}},startState:D=>t.state({...D,id:l}),follow(D){q=!0;let A,T,L=(z=Io(c),B)=>{if(B)return X({...B,id:l},z);if(Q)return T;let Z=D();return(A?.options!==Z||A.state!==z)&&(A={options:Z,state:z},T=X({...Z,id:l},z)),T};return c.follow(L),dt&&c.subscribe((z,B,Z)=>{V&&!B&&!yd()&&({...u,keys:[...Z]},void 0)}),L},destroy(){Q||(Q=!0,Ld(tt),Sd(()=>f.forEach(D=>D())),dt&&({...u},void 0))}};return wp(tt,c),zp(tt,v,t),dt&&({...u},void 0),tt},i=s=>kd(()=>n(s));return Object.defineProperty(i,"name",{value:r}),Object.assign(i,{options:t.options,slots:e})}function x1(t,e){let r=t,o=e??{};return[...new Set([...Object.keys(r),...Object.keys(o)])].filter(i=>!ve(r[i],o[i]))}var Rp=new WeakMap;function Ka(t){let e=Rp.get(t);if(!e){let{options:r,slots:o={}}=t;e={options:{debug:"boolean",...r},slots:Object.fromEntries(Object.entries(o).map(([n,i])=>[n,i.props??{}]))},Rp.set(t,e)}return e}var Vo=t=>$i(t);var E1="Loading",A1=1e3,Vp=new WeakSet,Xa=t=>(Vp.add(t),t),L1=t=>!!t&&typeof t.then=="function"&&!Vp.has(t),M1=Symbol("canceled action");function Hp(t,e,r){let o=s=>{r.failed(s)},n=()=>dr(e,r.done),i;try{i=t({source:e})}catch(s){return o(s)}if(i!==M1){if(!L1(i))return n();r.pending(!0),i.then(()=>{r.pending(!1),n()},s=>{r.pending(!1),o(s)})}}function Wp(t,e){let r=()=>{let s=t.options().pendingAnnouncement??E1;Promise.resolve().then(()=>(Bp(),Np)).then(({announce:a})=>n&&a(s),()=>{})},o,n=!1,i=t.store.subscribe(()=>{let s=e();s!==n&&(n=s,clearTimeout(o),s&&(o=setTimeout(r,A1)))});t.onDestroy(()=>{n=!1,clearTimeout(o),i()})}yi();he();var P1=t=>`${t[0].toUpperCase()}${t.slice(1)}`,qp=(t,e)=>`on${P1(t)}${e}`;function jp(t,e,r,o,n){dt&&t.options().debug&&console.debug(`[ui-sdk] ${t.label}#${t.id} ${e}: ${String(r)} (${o}, ${n})`)}function Up(t,e){let{store:r,options:o}=t,n=new Map,i=new Map,s=new Map;return t.onOptions((a,l)=>{if(dt&&void 0,!l)return;let c;for(let[f,p]of n)f in l&&(ve(l[f],p.value)&&(c=p.source),n.delete(f));return c}),dt&&t.onDestroy(()=>void 0),(a,l,c)=>{if(s.has(a)&&ve(s.get(a),l))return!1;let f=(i.get(a)??0)+1;i.set(a,f);let p=r.get()[a];if(ve(p,l))return!1;let{reason:u,event:h}=c,g=la(c,c.source??e(u,h));dt&&(t.label,t.id,void 0),jp(t,a,l,u,g.source);let d=o(),w=d[a]!==void 0,m=s.has(a),v=s.get(a);s.set(a,l);try{dr(g.source,()=>{let x=qp(a,"Change"),b=d[x];if(typeof b=="function"){let _=dt&&!!h?.defaultPrevented;b(l,g),dt&&(t.label,t.id,void 0)}let S=i.get(a)!==f;!g.canceled&&!w&&!S&&r.set({[a]:l})})}finally{m?s.set(a,v):s.delete(a)}return dt&&(t.label,t.id,g.source,g.canceled,void 0),g.canceled?!1:(Bo.change?.(t.id,a,l,g,p),w&&(n.set(a,{value:l,source:g.source}),dt&&(t.label,t.id,g.source,void 0)),!0)}}function Ga(t,e,r,o){let n=o.source??oi(o.reason);dt&&(t.label,t.id,o.reason,void 0),jp(t,e,r,o.reason,n)}var Qr=(t,e)=>oi(t,e&&(()=>Xn(e)));function $1(){return Yn(),Qr}function Kp(t,e=$1()){return Up(t,e)}function Yp(t,e){return Xa(Promise.resolve({reason:t,source:Qr(t,e)}))}function Xp(t){let{popup:e,store:r,rules:o={}}=t,n="imperative",i="trigger-press",s,a,l;e.observe(d=>{let w=d?void 0:a??{reason:n,source:"programmatic"};if(a=void 0,!!w)return s?.resolve(w),s=void 0,w}),t.onDestroy(()=>{s?.resolve({reason:"unmount",source:"programmatic"}),s=void 0});function c(d){if(!s){let w;s={promise:Xa(new Promise(v=>w=v)),resolve:w}}if(d&&!d.aborted){let w=()=>e.requestClose("imperative");d.addEventListener("abort",w,{once:!0}),s.promise.then(()=>d.removeEventListener("abort",w))}return s.promise}function f(d={},w){return p(d,w).result}function p(d,w){let{event:m,signal:v}=d;if(v?.aborted)return{opened:!1,result:Yp(n)};let x=d.reason??(m?i:n),b=w??x,S={...d,reason:b,payloadReason:x},_=!1,I=(y=d.by??"imperative")=>{l=d.anchor;let M=t.payload?.opening(d.trigger,d.payload,{reason:x,event:m});return e.opening(y,m),_=t.change(!0,{reason:b,event:m}),_||M?.(),_};return r.get().open?(e.opener()==="hover"&&d.by!=="hover"&&e.opening(d.by??"imperative",m),d.trigger===void 0&&t.payload?.reopening(d,{reason:x})&&d.anchor&&(l=d.anchor),o.reopen?.(S,I),{opened:_,result:c(v)}):(o.open?o.open(S,I):I(),{opened:_,result:_?c(v):Yp(b,m)})}function u(d={}){if(!r.get().open)return!1;let{event:w,returnValue:m}=d,v=d.reason??n;if(t.dismissal&&!t.dismissal.allows(v,w))return!1;let x=!1,b=()=>{a={reason:v,source:Qr(v,w),returnValue:m},e.returnFocus(d.focus??t.returnFocus??!0);let S=t.change(!1,{reason:v,event:w,...m!==void 0&&{returnValue:m}});return S||(e.returnFocus(!0),a=void 0),x=S,S};return o.close?o.close({...d,reason:v},b):b(),x}function h({trigger:d,payload:w,anchor:m,reason:v,event:x}){l=m,t.payload?.handOver(d,w,{reason:v,event:x})}let g=(d,w)=>p({reason:n,event:w},d).opened;return{api:{isOpen:()=>r.get().open,setOpen:(d,{reason:w,event:m}={})=>d?g(w,m):u({reason:w,event:m}),open:(d={})=>f({...d,reason:d.reason??n}),close:({reason:d,event:w,returnValue:m}={})=>u({reason:d,event:w,returnValue:m}),toggle:({reason:d,event:w}={})=>r.get().open?u({reason:d,event:w}):g(d,w)},show:f,attempt:p,hide:u,takeOver:h,result:c,anchor:()=>l}}function Ni(t,e){let r=t,{store:o,element:n,options:i}=r,{preset:s}=e,a=e.slot??"content",l=e.trigger??"trigger",c=Kp(r),f=A=>A!==void 0&&r.props(a,A)||ge(r,a)[0]?.props||r.props(a)||{},p=()=>{if(m?.trigger)return m.trigger();let A=o.get().trigger;return A!==null&&n(l,A)||n(l)},u=null,h,g=()=>{let A=o.get().trigger;if(m?.trigger||A===null||A===u)return p();let T=h??ge(r,l).length<=1;return n(l,A)??(T?n(l):void 0)},d=o.get().open;o.subscribe(()=>{let{open:A,trigger:T}=o.get();A!==d&&(d=A,A&&(u=T!==null&&!n(l,T)?T:null,h=ge(r,l).length<=1))});let w={label:r.label,role:e.role??s.role,store:o,options:i,onOptions:r.onOptions,onDestroy:r.onDestroy,element:n,parts:r.parts,preset:s,get popup(){return q},get control(){return Q},triggerElement:p,triggerSlot:l,triggerDisabled:A=>!!r.props(l,A)?.disabled,contentProps:f},m=w.rules=e.rules?.(w),v=s.dismissal?.(i,m),x=s.presentation?.(w,v),b=s.press?.(w),S=s.group?.(w),_=s.hover?.(w,S),I=s.focus?.(w),y=s.triggerName?.(w);s.resetStyles?.prepare(r.label,a),s.placement?.prepare();function M(A,T){if(s.modal!==void 0)return{modal:A.modal??(T.presentation==="sheet"?!0:s.modal)}}function $(){let A=M(i(),o.get());A&&o.set(A)}function V(A,T){m?.dismiss?m.dismiss(A,T):Q.hide({reason:A,...T})}let q=Nf({...e.behavior,preset:s.behavior,position:s.placement?.position,owner:{component:r.label,id:r.id},store:o,trigger:p,returnTrigger:g,contains:(A,T)=>m?.contains?m.contains(A,T):!!p()?.contains(A)||!!b?.contains(A,T),close:V,modal:()=>m?.modal?.()??Df(o.get().modal),parent:()=>m?.parent?.(),persistent:()=>m?.persistent?.()??[],finalFocus:()=>f().finalFocus,onEscape:A=>m?.onEscape?m.onEscape(A):V("escape-key",{event:A,focus:!0}),onShow:A=>m?.onShow?.(A),onOpenChange(A,T){if(m?.onOpenChange?.(A,T),S?.change(A),A){x?.open(),$();return}_?.clear(),I?.clear()},onOpenChangeComplete(A,T){m?.onOpenChangeComplete?.(A,T),i().onOpenChangeComplete?.(A)}}),Q=Xp({dismissal:v,popup:q,store:o,payload:s.payload?.(o,(A,T)=>c("payload",A,T)),change:(A,T)=>c("open",A,{...T,...m?.details?.()}),onDestroy:r.onDestroy,get returnFocus(){return m?.returnFocus},rules:{open(A,T){_?.clear(),S?.opening(A.event),m?.open?m.open(A,T):T()},reopen(A){if(_?.clear(),m?.reopen)return m.reopen(A);let{trigger:T,payload:L,payloadReason:z,event:B}=A;T!==void 0&&T!==o.get().trigger&&Q.takeOver({trigger:T,payload:L,reason:z,event:B})},close:(A,T)=>m?.close?m.close(A,T):T()}});$(),Rn(r,["modal"],(A,T,L)=>M(L,{...T,...A}));let X=o.get().modal;o.subscribe(()=>{let{modal:A}=o.get();A!==X&&(X=A,q.updateModal())});let tt={dismissal:v,presentation:x,press:b,group:S,hover:_,focus:I,triggerName:y,rules:m};return{...{...Q.api,getPayload:()=>o.get().payload,focus:()=>p()?.focus()},internal:Object.assign(w,tt)}}function Gp(t){let e=t.open??t.defaultOpen??!1;return{open:e,mounted:e,trigger:null,payload:void 0,titled:null,described:!1,modal:!1,presentation:"popover"}}he();Jt();function Qp(t,e,r=()=>!1,o=()=>!1){if(!t)return 0;let n=typeof t=="function"?t():t;if(!n||!n.isConnected)return null;if(r(n))return 1/0;let i=e(n);return i?i.order??0:o(n)?null:0}function Zp(t,e){return t===null?!1:e===void 0||t>=e}function Jp(t){if(!t||!t.tagName)return!1;let e=t;if(e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="SELECT")return!0;if(e.tagName!=="INPUT")return!1;let r=e.type;return!/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(r)}var Ho=t=>(typeof t.keys=="function"?t.keys():t.keys)||void 0;function tm(t){return Be(t,!0).split("+").sort().join("+")}function em(){let t=[],e=new Set,r=0,o;function n(){return Vr().filter(l=>l.blocking).at(-1)?.order}function i(l,c){let{scope:f,when:p,layer:u}=l.options;if(f!==void 0&&!e.has(f)||p&&!p())return null;let h=Qp(u,ur,Ws,gf);return Zp(h,c)?h:null}function s(l){if(l.defaultPrevented||Nr(l))return;let c,f,p=pe();for(let u of t){let h=Ho(u);if(!h||l.repeat&&!u.options.repeat||!_d(l,h,p)||(c??={typing:Jp(l.composedPath()[0]),blocking:n()},c.typing&&!u.options.allowInInput&&!Dd(h)))continue;let g=i(u,c.blocking);g!==null&&(!f||g>f.order||g===f.order&&u.id>f.entry.id)&&(f={entry:u,order:g})}f&&(l.preventDefault(),f.entry.handler(l))}function a(){o||!St||(o=ot(document,"keydown",s))}return{register(l,c,f={}){let p=typeof l=="string"?tm(l):void 0;dt&&p!==void 0&&!f.when&&t.some(g=>typeof g.keys=="string"&&tm(g.keys)===p&&g.options.scope===f.scope&&g.options.layer===f.layer&&!g.options.when)&&(`${l}`,void 0);let h={keys:l,handler:c,options:f,id:r++};return t.push(h),a(),()=>{let g=t.indexOf(h);g!==-1&&t.splice(g,1),t.length||(o?.(),o=void 0)}},list(){let l=St?n():void 0,c=pe();return t.filter(f=>!!Ho(f)&&i(f,l)!==null).map(f=>({keys:Ho(f),hint:Vn(Ho(f),c),ariaKeyshortcuts:Be(Ho(f),c),description:f.options.description,scope:f.options.scope}))},setScope(l,c){c?e.add(l):e.delete(l)},isScopeActive:l=>e.has(l),destroy(){t.length=0,e.clear(),o?.(),o=void 0}}}var Qa=globalThis[Symbol.for("ui-sdk.shortcuts@1")]??=em();function rm(t,e){return t?Vn(t,e):""}function Za(t){queueMicrotask(()=>t.get().apple!==pe()&&t.set({apple:pe()}))}function om(t,e,r,o){let n,i,s=()=>{let l=t()||void 0;l!==n&&(i?.(),n=l,i=l?Qa.register(l,e,r):void 0)};s();let a=o(s);return()=>{a(),i?.()}}function nm(t,e,r,{beside:o=!1}={}){return ge(t,e).find(i=>i.el.contains(r)||o&&!!r.parentElement?.contains(i.el))?.props?.shortcut}function im(t,e){return t({props:{shortcut:"string"},state:(r,{props:o,api:n})=>({text:rm(o.shortcut??e(r,n),r.apple)}),attrs:()=>({"aria-hidden":"true",translate:"no"}),bind(r,{store:o,api:n,props:i}){if(Za(o),r.childNodes.length)return;let s=()=>{let l=o.get();r.textContent=rm(i.shortcut??e(l,n,r),l.apple)};s();let a=o.subscribe(s);return()=>{a(),r.textContent=""}}})}var Ja=new WeakMap,sm=['[data-slot="dialog-content"]','[data-slot="alert-dialog-content"]','[data-slot="drawer-content"]'].join(","),T1=["imperative","action","parent-close"];function O1(t,e){let r=ri(t);if(e.pending&&!T1.includes(t)||r&&(!e.dismissible||t==="outside-press"&&!e.outsidePress))return r&&!(t==="outside-press"&&e.beside)?"attempt":"silent"}function _1(t){return!t||!St?[]:typeof t=="function"?t():t.flatMap(e=>typeof e=="string"?Array.from(document.querySelectorAll(e)):[e])}function D1(t,e,r={}){let{store:o,element:n}=t,i=t.options;Wp(t,()=>o.get().pending!==null);let s=()=>o.get().modal,a=0,l=()=>!e&&(i().closeOnOutsidePress??s()!==!1),c,f=new Set;function p(){let m=f.size?Math.max(...[...f].map(v=>v.stack()+1)):0;m!==o.get().stack&&(o.set({stack:m}),c?.add(u))}let u={close:m=>g.hide({reason:m}),stack:()=>o.get().stack,add(m){f.add(m),p()},remove(m){f.delete(m),p()}},h=Ni(t,{preset:r.preset??pp,role:e?"alertdialog":"dialog",rules:m=>({persistent:()=>_1(i().persistentElements),onEscape(v){s()===!1&&!m.popup.element()?.contains(_t())||m.control.hide({reason:"escape-key",event:v})},onShow(v){Ja.set(v,u),c=void 0;for(let b=v.parent;b&&!c;b=b.parent)c=Ja.get(b);c?.add(u),o.set({nested:!!c});let x=r.onShow?.(v);return()=>{x?.(),Ja.delete(v)}},onOpenChange(v){if(r.onOpenChange?.(v),v){if(St){let x=m.triggerElement()?.ownerDocument??document;s()===!0&&tf(x),Lh(x.defaultView)}return}a++,o.set({pending:null});for(let x of[...f])x.close("parent-close");c?.remove(u),c=void 0},open(v,x){o.set({errors:{}}),x()},refusal:v=>O1(v,{dismissible:i().dismissible!==!1,outsidePress:l(),pending:o.get().pending!==null,beside:s()!==!0&&!e}),refused:v=>r.onRefuse?.(v),dismiss(v,x){r.intercept?.(v,x.event)||m.control.hide({reason:v,...x})},preferredFocus(){let x=m.popup.element()?.querySelector("[autofocus], [data-autofocus]");if(x&&qr(x))return x;if(e)return ge(t,"close").find(({el:b})=>qr(b))?.el},bind:r.bind})}),{control:g}=h.internal;function d(m,v,x){if(!o.get().open||o.get().pending!==null)return;let b=v.action;if(!b)return g.hide({reason:"close-press",event:x,returnValue:v.value});let{[m]:S,..._}=o.get().errors;o.set({errors:_});let I=Qr("action",x),y=!1,M=a;Hp($=>b(x,$),I,{pending($){M===a&&(y=!0,o.set({pending:$?m:null}),Ga(t,"pending",$,{reason:"action",source:I}))},done(){M===a&&g.hide({reason:"action",event:y?void 0:x,returnValue:v.value})},failed:$=>{M===a&&(o.set({errors:{...o.get().errors,[m]:$}}),Ga(t,"error",$,{reason:"action",source:I}))}})}function w(m,v){let x=t.props("trigger",m)??{};if(!x.disabled){if(o.get().open)return g.hide({reason:"shortcut",event:v});g.show({event:v,by:"keyboard",reason:"shortcut",trigger:m,payload:x.payload})}}return{...h,internal:Object.assign(h.internal,{options:i,show:g.show,hide:g.hide,takeOver:g.takeOver,alert:e,initialFocus:()=>{let{press:m,popup:v,contentProps:x,rules:b}=h.internal;return m.initialFocus(v.element(),x().initialFocus,b?.preferredFocus)},closePress:d,shortcutPress:w,shortcutOf:m=>nm(t,"trigger",m,{beside:!0}),backdropElement:()=>n("backdrop")})}}var am=D1;yi();function lm(t,{name:e}){let r=Ri(t);return{trigger:t({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value",shortcut:"string"},state:r.state,attrs:(o,n)=>({...r.attrs(o,n),...o.modal===!0&&{"aria-expanded":void 0},"aria-keyshortcuts":n.props.shortcut?Be(n.props.shortcut,o.apple):void 0}),on:r.on,press:r.press,bind(o,n){let{key:i,store:s,api:a}=n,l=r.bind(o,n);Za(s);let c=om(()=>n.props.shortcut,f=>a.internal.shortcutPress(i,f),{layer:o},f=>zi(n,f));return()=>{c(),l?.()}}}),backdrop:t({state:o=>({open:o.open,nested:o.nested,nestedOpen:o.stack>0}),present:(o,{api:n})=>o.mounted||!!n.internal.contentProps().keepMounted,role:"presentation",attrs:o=>({hidden:o.mounted?void 0:"",...ke(o.open),"data-nested":o.nested?"":void 0,"data-nested-open":o.stack>0?"":void 0}),bind(o,{api:n}){return n.internal.preset.resetStyles?.bind(o),n.internal.popup.backdrop(o)}}),content:t({props:{container:"value",initialFocus:"string",finalFocus:"string",keepMounted:"boolean",inline:"boolean"},connect:We,role:(o,{api:n})=>n.internal.role,roles:["dialog","alertdialog"],state:o=>({open:o.open,modal:o.modal,nested:o.nested,nestedOpen:o.stack>0,stack:o.stack,payload:o.payload,pending:o.pending!==null,presentation:o.presentation}),present:(o,{props:n})=>o.mounted||!!n.keepMounted,attrs:(o,{id:n,api:i})=>({...ei(o,n),...i.internal.triggerName?.contentAttrs(o,n),"aria-describedby":o.described?`${n}-description`:void 0,"data-nested":o.nested?"":void 0,"data-nested-open":o.stack>0?"":void 0,"data-presentation":i.internal.presentation&&o.presentation}),on:{keydown(o,{api:n,el:i}){Gn(i,o,sm)&&n.internal.popup.keydown(o)}},bind(o,{api:n,store:i,id:s,key:a}){let l=()=>o.style.setProperty("--dialog-stack",String(i.get().stack));l();let c=i.subscribe(l);dt&&o.parentElement?.closest("form")&&void 0;let f=Ua(o,n.internal,a);Pi(i,"titled");let p=i.get().presentation==="sheet"?void 0:wi(o);return()=>{c(),p?.(),f(),o.style.removeProperty("--dialog-stack")}}}),title:Op(t),description:_p(t),close:t({props:{id:"id",value:"string",action:"action"},state:(o,{key:n})=>({pending:o.pending===n,error:o.errors[n]}),attrs:(o,{key:n})=>({type:"button","data-pending":o.pending===n?"":void 0,"aria-busy":o.pending===n?"true":void 0,"aria-disabled":o.pending===n?"true":void 0}),press:({api:o,key:n,props:i},s)=>o.internal.closePress(n,i,s)}),shortcut:im(t,(o,n,i)=>i&&n.internal.shortcutOf(i))}}function cm(t,e,r,o){return Ii({name:t,options:{container:"value",open:"boolean",defaultOpen:"boolean",onOpenChangeComplete:"callback",dismissible:"boolean",onDismissAttempt:"callback",persistentElements:"list",pendingAnnouncement:"string",...r},state:n=>({open:n.defaultOpen??!1,mounted:n.open??n.defaultOpen??!1,titled:null,described:!1,trigger:null,payload:void 0,modal:!0,nested:!1,stack:0,pending:null,errors:{},apple:Hs(),presentation:"dialog"}),sync:n=>({...n.open!==void 0&&{open:n.open},modal:e?!0:n.modal??!0}),api:n=>am(n,e,o?.rules(n.store,n.options)),slots:n=>({...lm(n,{name:t}),...o?.slots(n)}),agent:{actions:["setOpen"]}})}var z1={rules(){let t;return{preset:hp,bind:()=>({onSheet:e=>t=e}),onRefuse:()=>t?.nudge()}},slots:t=>({viewport:Tp(t)})},R1=cm("dialog",!1,{onOpenChange:"callback",onPayloadChange:"callback",modal:Bf,closeOnOutsidePress:"boolean",presentation:"string",controller:"value"},z1),um=R1;var dm={payload:Oo,behavior:"hoverCard",delay:600,closeDelay:300,placement:va,hover:wa,focus:ph,resetStyles:To};function I1(t){return Ni(t,{preset:dm})}var F1=I1,N1=Ii({name:"hover-card",options:{container:"value",open:"boolean",defaultOpen:"boolean",onOpenChange:"callback",onOpenChangeComplete:"callback",onPayloadChange:"callback",delay:"number",closeDelay:"number",disabled:"boolean",controller:"value"},state:t=>Gp(t),sync:t=>t.open===void 0?{}:{open:t.open},api:F1,slots:t=>{let e=Ri(t),r=$p(t);return{trigger:t({...e,props:{id:"id",payload:"value"},state:(o,{key:n})=>({open:o.open&&(o.trigger===null||o.trigger===n)})}),content:t({...r,props:{side:"string",align:"string",sideOffset:"number",alignOffset:"number",collisionPadding:"number",container:"value",arrowPadding:"number",anchor:"string",keepMounted:"boolean"},state:o=>({open:o.open,payload:o.payload})}),arrow:Dp(t)}},agent:{actions:["setOpen"]}}),fm=N1;var tl=new Set;function el(t,e){if(tl.has(t))return e();tl.add(t);try{e()}finally{tl.delete(t)}}var B1=new WeakMap,Bi=new WeakMap;function hm(t,e){return Bi.set(t,e),()=>{Bi.get(t)===e&&Bi.delete(t)}}function V1(t){let e=Bi.get(t);e?e():t.focus()}var rl=new WeakSet;function pm(t,e){let r=e??t.ownerDocument;rl.has(r)||(rl.add(r),setTimeout(()=>rl.delete(r)),V1(t))}function ol(t,e,r){B1.set(t,{internals:e,bind:r})}var H1=new Set;function Wo(t){H1.forEach(e=>e(t))}var W1=new WeakMap;var nl=t=>W1.get(t)?.();var q1=0;function mm(t){let e=[],r=t.closest("label");return r?.control===t&&e.push(r),t.id&&t.getRootNode().querySelectorAll(`label[for="${CSS.escape(t.id)}"]`).forEach(n=>{n!==r&&n.control===t&&e.push(n)}),e.sort(ea)}function gm(t,e,r=t){let o,n=()=>{let i=t.getAttribute("aria-labelledby");if(t.hasAttribute("aria-label")||i!==null&&i!==o)return;let s=e();for(let l of s)l.id||(l.id=`ui-sdk-label-${++q1}`);let a=s.map(l=>l.id).join(" ");if(!a){o!==void 0&&t.removeAttribute("aria-labelledby"),o=void 0;return}o=a,i!==a&&t.setAttribute("aria-labelledby",a)};return queueMicrotask(n),r.addEventListener("focusin",n),()=>r.removeEventListener("focusin",n)}var il=new WeakMap,Zr=new WeakMap,Vi;function sl(t,e,r="render"){bm(t,e,r,!1)}function al(t,e){bm(t,{},e,!0)}function qo(t,e){if(t!==Vi){for(let r of Object.values(il.get(t)??{}))r.delete(e);for(let r of Object.values(Zr.get(t)??{}))r.delete(e)}}function bm(t,e,r,o){let n=Vi;Vi=t;try{j1(t,e,r,o)}finally{Vi=n}}function j1(t,e,r,o){let n=il.get(t)??{},i=n[r]??new Map,s=new Map,a=e.style===void 0?[]:X1(e.style);for(let[u,h]of a)s.set(`style:${u}`,h);for(let[u,h]of Object.entries(e))h!==void 0&&u!=="style"&&s.set(u,h);let l=s.has("id")||i.has("id")?t.getAttribute("id"):null,c=K1(l,n,r);c&&s.delete("id");let f=new Set,p=new Map;for(let u of new Set([...s.keys(),...i.keys()])){if(!Ap.has(u))continue;let h=t.getAttribute(u);p.set(u,h),!(h===null||h===s.get(u)||u==="aria-labelledby"&&Ha(h))&&(Object.values(n).some(g=>g.get(u)===h)||f.add(u))}for(let u of f)s.delete(u);for(let u of i.keys()){if(s.has(u)||f.has(u)||u==="id"&&c)continue;if(u.startsWith("style:")){t.style.removeProperty(u.slice(6));continue}if(!o){t.removeAttribute(u),vm(t,r,u,null);continue}let h=t.getAttribute(u);if(h!==i.get(u))continue;let g=Zr.get(t)?.[r]?.get(u);g===void 0?t.removeAttribute(u):h!==g&&t.setAttribute(u,g)}for(let[u,h]of a)t.style.getPropertyValue(u)!==h&&t.style.setProperty(u,h);for(let[u,h]of Object.entries(e)){if(h===void 0||!s.has(u))continue;let g=u==="id"?l:p.has(u)?p.get(u):t.getAttribute(u);g!==(i.get(u)??null)&&vm(t,r,u,g),g!==h&&(u==="value"&&Y1(t)&&t.value!==h&&(t.value=h),t.setAttribute(u,h))}n[r]=s,il.set(t,n),o&&delete Zr.get(t)?.[r]}function vm(t,e,r,o){let n=o==null||r==="id"?void 0:Ti.includes(r)?U1(o):o;if(n===void 0)return void Zr.get(t)?.[e]?.delete(r);let i=Zr.get(t);i||Zr.set(t,i={}),(i[e]??=new Map).set(r,n)}var U1=t=>t.split(/\s+/).filter(e=>e&&!e.startsWith("ui-sdk-")).join(" ")||void 0;function K1(t,e,r){return t===null||t===e[r]?.get("id")?!1:!t.startsWith("ui-sdk-")||Object.values(e).some(o=>o.get("id")===t)}var Y1=t=>t.localName==="textarea"||t.localName==="input"&&t.type!=="file";function X1(t){let e=[];for(let r of t.split(";")){let o=r.indexOf(":");o>0&&e.push([r.slice(0,o).trim(),r.slice(o+1).trim()])}return e}var ll=new WeakMap,wm=new WeakMap;function Jr(t,e,...r){e==="customValidity"&&wm.set(t,r[0]);let o=ll.get(t)?.[e];return o?.(...r),!!o}function cl(t,e,r){let o="",n=()=>{let c=r.value();if(c instanceof FormData)e.setFormValue(c,r.state());else if(Array.isArray(c)){let h=new FormData,g=r.name?.();if(g)for(let d of c)h.append(g,d);e.setFormValue(h,r.state())}else e.setFormValue(c,r.state());let f=r.valueMissing(),p=wm.get(t),u=r.invalid?.();p?e.setValidity({customError:!0},p,r.anchor?.()??t):u?e.setValidity(u.flags,u.message,u.anchor??r.anchor?.()??t):f?e.setValidity({valueMissing:!0},r.message(),r.anchor?.()??t):e.setValidity({}),(u?.message??"")!==o&&(o=u?.message??"",Wo(t))};n();let i=r.subscribe(n),s=r.focus?hm(t,r.focus):()=>{};t.matches(":disabled")&&r.disabled(!0),ll.set(t,{reset:()=>{r.reset(),n()},disabled:c=>r.disabled(c),restore:c=>{typeof c=="string"&&r.restore(c)},customValidity:n});let a=gm(t,()=>mm(t)),l=()=>{r.focus&&pm(t,e.form)};return t.addEventListener("invalid",l),()=>{t.removeEventListener("invalid",l),i(),a(),ll.delete(t),s()}}Ae();function ym(){let t=[],e=!0;return{waitUntil:n=>{if(!e)throw new DOMException("waitUntil() can only be called while the event dispatches.","InvalidStateError");t.push(n)},done:()=>(e=!1,t)}}var ul=new WeakMap,Mm=0,xm=new Set;function Pm(t){return typeof customElements>"u"||xm.has(t)?!1:customElements.get(t)?(`${t}`,!1):(xm.add(t),!0)}function pl(t){return ul.has(t)||ul.set(t,`auto-${++Mm}`),ul.get(t)}function $e(t){return t.querySelector(":scope > button, :scope > a, :scope > ui-button > button, :scope > ui-button > a")??t.firstElementChild}function br(t,e){return e?e(t):t.hasAttribute("as-child")?t.firstElementChild:t}var $m=(t,e)=>t.id!==e.id||t.value!==e.value,Ki=t=>t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`),ji=["role","aria-disabled"];function Tm(t,e){if(e!==null){if(typeof t=="function")return t(e);if(t==="boolean")return e!=="false";if(t==="number"){let r=Number(e);return e.trim()===""||Number.isNaN(r)?void 0:r}return t==="list"?e.split(",").map(r=>r.trim()).filter(Boolean):e}}var G1=new Set(["disabled","required"]);function Cl(t,e,r){let o=t.getAttribute(Ki(e));return r==="boolean"&&G1.has(e)?o===null?void 0:!0:Tm(r,o)}function Om(t,e){let r={};for(let[o,n]of Object.entries(e)){let i=Cl(t,o,n);i!==void 0&&(r[o]=i)}return r}var Cm=(t,e)=>typeof e=="function"?e(t):e;function _m(t,e,r={}){for(let[o,n]of Object.entries(e)){if(o in t)continue;let i=Ki(o);Object.defineProperty(t,o,{configurable:!0,get(){return Cl(this,o,n)??Cm(this,r[o])??(n==="boolean"?!1:void 0)},set(s){let a=s===!1&&n==="boolean"&&!Cm(this,r[o]);s==null||a?this.removeAttribute(i):this.setAttribute(i,s===!0?"":Array.isArray(s)?s.join(","):String(s))}})}}function Dm(t,e){for(let r of e){if(!Object.prototype.hasOwnProperty.call(t,r))continue;let o=t[r];delete t[r],t[r]=o}}var Ye=new Set;function zm(t,e,r){Ye.add(t);try{return Jr(t,"restore",e,r)}finally{Ye.delete(t)}}var wr=new Map;function ml(t){for(let e of wr.keys())e.contains(t)&&wr.delete(e)}function Rm(t,e,r){let o={};wr.set(t,o),queueMicrotask(()=>{wr.get(t)===o&&(wr.delete(t),zm(t,e,r))})}function Q1(t){let e=to.get(t);if(Ye.has(t)||e&&Ye.has(e))return!0;for(let r of Ye)if(t.contains(r))return!0;return!1}function Z1(t,e){return e===void 0&&!!t&&typeof t=="object"&&"reason"in t&&!(typeof Event<"u"&&t instanceof Event)}function gl(t,e,r=[],o=[],n={}){return new Proxy(e,{get(i,s){if(s in i||typeof s!="string"||!/^on[A-Z]/.test(s))return i[s];if(!r.includes(s))return(a,l)=>{if(Q1(t))return;let c=Z1(a,l),{cancel:f,canceled:p,...u}=(c?a:l)??{},h=c?u:{...u,value:a},g=o.includes(s)?ym():void 0;g&&(h.waitUntil=g.waitUntil);let d=new CustomEvent(n[s]??s.slice(2).toLowerCase(),{detail:h,bubbles:!1,cancelable:typeof f=="function"||typeof a?.preventDefault=="function",composed:!0}),w=t.dispatchEvent(d),m=g?.done()??[];return w||(typeof f=="function"?f():a&&typeof a.preventDefault=="function"&&a.preventDefault()),m.length>1?Promise.all(m).then(v=>v.at(-1)):m[0]}}})}var Wi=new WeakMap;function J1(t){return t?Wi.get(t):void 0}var tw=/^(?:get|is|can)[A-Z]|^focus$/;function ew(t,e,r){let o={};for(let n of r){let i=e[n];typeof i=="function"&&(o[n]=(...s)=>(tw.test(n)||ml(t),i.apply(e,s)))}return Object.freeze(o)}var Im=new Map,Fm=new Set,dl;function Nm(){if(dl)return dl;let t=globalThis,e=Symbol.for("ui-sdk.web-styles@1");return t[e]=(t[e]??0)+1,dl=`ui-sdk-web-${t[e]}`}var Ui="",vl=0,Sm=new WeakMap;function Bm(t,e,r=!1){r&&Fm.add(t),!(!e&&!r)&&(e&&Im.set(t,e),Ui=Vm(),ne(document,Nm(),Ui),vl++)}function Vm(){return["@layer ui-sdk {",'  :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important }',...[...Im].map(([t,e])=>`  :where(${t}:not([hidden]), ${t}[hidden="until-found"]) { display: ${e} }`),...[...Fm].map(t=>`  :where(${t}[align]) { text-align: inherit }`),"  :where([as-child]) { display: contents }","}"].join(`
`)}function bl(t){let e=t.getRootNode();if(!rw(e))return nw(t.ownerDocument);let r=ow(e.ownerDocument);!r||e.adoptedStyleSheets.includes(r)||(e.adoptedStyleSheets=[r,...e.adoptedStyleSheets])}var rw=t=>t.nodeType===11&&"host"in t;function ow(t){let e=t.defaultView;if(!e)return;let r=Sm.get(t);return r||Sm.set(t,r={sheet:new e.CSSStyleSheet,version:-1}),r.version!==vl&&(r.sheet.replaceSync(Vm()),r.version=vl),r.sheet}function nw(t){Ui&&ne(t,Nm(),Ui)}var wl=new Set;function km(t){for(let e of wl)e!==t&&t.contains(e)&&e.reconfigure()}var yl=new WeakMap;var to=new WeakMap,jo=new WeakMap;function iw(t,e){for(let r=t.el;r&&r!==e;r=r.parentElement){let o=jo.get(r);if(o===t)return;if(o?.el===t.el&&Uo.has(o))return o}}function sw(t){t.dataSlot=void 0;let e=[];for(let r=t.el;r;r=r.parentElement){let o=jo.get(r);o&&o!==t&&o.el===t.el&&Uo.has(o)&&e.push(o)}if(e.length){t.el.removeAttribute("data-slot"),qo(t.el,"data-slot");for(let r of e)r.sync?.()}}var Uo=new WeakSet,Hm=new WeakMap,Wm=t=>t.value!==void 0&&typeof t.value!="string";function aw(t,e,r){for(let o=t.parentElement;o;o=o.parentElement){let n=jo.get(o);if(!(n?.slot!==e||to.get(o)!==r))return n.keyed&&Wm(n.props)?{...n.props,value:n.props.id}:n.props}}function Hi(t,e){let r=t.getAttribute("for");if(r){let o=t.getRootNode(),n="getElementById"in o?o.getElementById(r):null;if(n?.matches(e))return n}for(let o=t.parentElement;o;o=o.parentElement){if(o.matches(e))return o;let n=to.get(o);if(n?.matches(e))return n}}function qm(t,e){queueMicrotask(()=>{t.isConnected||e()})}var jm=new WeakMap,lw=(t,e,r)=>(jm.set(t,r.state),cl(t,e,r));function Um(t){return class extends t{static formAssociated=!0;#e;constructor(){super(),this.#e=this.attachInternals(),ol(this,this.#e,lw)}get form(){return this.#e.form}get labels(){return this.#e.labels}get name(){return this.getAttribute("name")??""}set name(e){this.setAttribute("name",e)}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}setCustomValidity(e){Jr(this,"customValidity",e)||this.#e.setValidity(e?{customError:!0}:{},e)}formResetCallback(){wr.delete(this),Jr(this,"reset")}formDisabledCallback(e){Jr(this,"disabled",e)}formStateRestoreCallback(e,r){wr.delete(this),zm(this,e,r)||Rm(this,e,r)}}}var fl=t=>`default${t[0].toUpperCase()}${t.slice(1)}`;function cw(t,e,r){if(!Pm(t))return;Bm(t,r.display);let o={debug:"boolean",...r.attributes},n=r.state??{},i=(s,a,l)=>{let c=Om(s,o);for(let f of l)delete c[f];for(let[f,p]of Object.entries(a))p!==void 0&&(c[f]=p);for(let f of Object.keys(n)){if(!(f in c))continue;let p=fl(f);p in c||(c[p]=c[f]),delete c[f]}return{...c,...r.options?.(s)}};customElements.define(t,class qi extends(r.formAssociated?Um(HTMLElement):HTMLElement){static observedAttributes=[...Object.keys(o).map(Ki),...ji];#e;get#t(){return Wi.get(this)}get api(){if(this.#t)return this.#e??=ew(this,this.#t.api,r.api??[])}#o=new Set;#r=new Set;#n=!1;#a=!1;#l=new Set;#v=new Set;#y=new Set;#u=!1;#d={};#f={};#b;static{for(let[a,{get:l,set:c}]of Object.entries(n))Object.defineProperty(qi.prototype,a,{get(){return a in this.#f?this.#f[a]:this.#t?l(this.#t.api):void 0},set(f){ml(this),this.#t&&!this.#u?this.#x(()=>c(this.#t.api,f)):this.#f[a]=f}});for(let a of r.properties??[])Object.defineProperty(qi.prototype,a,{get(){return this.#d[a]},set(l){Object.is(this.#d[a],l)||(this.#d[a]=l,this.#n&&(this.#i(),this.#C()))}});_m(qi.prototype,o,r.defaults)}#i(a){this.#t?.setOptions(gl(this,{...i(this,this.#d,this.#l),...a,id:this.#t.id},r.silent,r.actions,r.events))}attributeChangedCallback(a,l,c){if(qo(this,a),ji.includes(a))return;let f=a.replace(/-(\w)/g,(h,g)=>g.toUpperCase());if(f in n&&c!==l&&!this.#a&&ml(this),!this.#a||c===null?this.#l.delete(f):l===null&&this.#l.add(f),!this.#n||(this.#i(),km(this),!(f in n)||c===l))return;let p=o[f],u=p==="boolean"?!1:p==="list"?[]:null;this.#x(()=>n[f].set(this.#t.api,c===null?u:Tm(p,c)))}#x(a){let l=Ye.has(this);Ye.add(this);try{el(this,a)}finally{l||(Ye.delete(this),Wo(this))}}connectedCallback(){if(bl(this),this.#n){for(let p of this.#o)nl(p.el);r.options&&this.#i();return}Dm(this,[...Object.keys(n),...r.properties??[],...Object.keys(o)]);for(let[p,u]of Object.entries(r.host??{}))this.hasAttribute(p)||this.setAttribute(p,u);let a=this.#u&&!Object.keys(this.#f).length?this.#b:void 0,l={};if(this.#u&&a===void 0)for(let[p,{get:u}]of Object.entries(n))l[p]=u(this.#t.api);Object.assign(l,this.#f),this.#f={};let c=Object.fromEntries(Object.entries(l).map(([p,u])=>[fl(p),u]));this.#u&&(Wi.delete(this),this.#e=void 0,this.#u=!1,this.#b=void 0);let f=this.#t;if(f?this.#i():(f=e(gl(this,{...i(this,this.#d,this.#l),...c,id:this.id||`ui-sdk-${t.replace(/^ui-/,"")}-${++Mm}`},r.silent,r.actions,r.events)),Wi.set(this,f)),r.formAssociated&&Object.keys(l).length){let p=f.startState(i(this,this.#d,this.#l));this.#i(Object.fromEntries(Object.keys(l).map(u=>[fl(u),p[u]])))}if(this.#n=!0,r.options&&wl.add(this),r.self){let p=br(this,r.target);p?this.#S(p):(`${t}`,void 0)}for(let[p,u]of Object.entries(r.children??{})){let h=u(this);h?this.#k(p,h):r.optionalChildren?.includes(p)||(`${t}${p}`,void 0)}if((r.children||r.target)&&(this.#g=new MutationObserver(()=>{this.#$(),this.#P()}),this.#g.observe(this,{childList:!0})),this.#C(),this.id){let p=this.getRootNode();for(let u of p.querySelectorAll(`[for="${CSS.escape(this.id)}"]`))Hm.get(u)?.()}a!==void 0&&Rm(this,a,"restore")}#p;#C(){this.#p?.(),this.#p=r.render?.(this,this.#t)||void 0}reconfigure(){this.#n&&this.#i()}#m=new Map;#g;#c;#S(a){this.#c={slot:r.self,el:a,props:{}},this.register(this.#c)}#P(){if(!r.self||!r.target)return;let a=br(this,r.target);a!==this.#c?.el&&(this.#c&&this.unregister(this.#c),this.#c=void 0,this.#i(),a&&this.#S(a))}#k(a,l){let c={slot:a,el:l,props:r.childProps?.read?.(l)??{}};r.childProps&&(c.observer=new MutationObserver(()=>{c.props=r.childProps.read?.(l)??{},this.#i(),this.update(c,!1)}),c.observer.observe(l,{attributeFilter:r.childProps.attributes})),this.#m.set(a,c),this.register(c)}#$(){for(let[a,l]of Object.entries(r.children??{})){let c=l(this),f=this.#m.get(a);f?.el!==c&&(f&&(this.unregister(f),this.#m.delete(a)),c&&this.#k(a,c))}}disconnectedCallback(){qm(this,()=>{this.#b=jm.get(this)?.(),this.#p?.(),this.#p=void 0,this.#g?.disconnect(),this.#g=void 0,this.#m.clear(),this.#c=void 0,this.#n=!1,wl.delete(this);for(let a of this.#o)this.unregister(a);this.#t?.destroy(),this.#u=!0})}register(a){this.#o.add(a),Uo.add(a),a.sync=()=>this.#r.has(a)||this.#s(a),this.#r.size||queueMicrotask(()=>this.#T()),this.#r.add(a)}#T(){let a=Wr([...this.#r]);this.#r.clear();for(let l of a)this.#o.has(l)&&(l.reread&&(l.props=l.reread()),l.feature&&this.#t.use(l.feature),this.#E(l),this.#s(l))}#E(a){let l=this.#t;a.unwatch?.();let c=l.part(a.slot,a.props);a.record=c,a.selected=_i(c),a.version=Vo(l),a.unwatch=Di(c,f=>{if(Oi(c)!==a.shown)return a.version=Vo(l),this.#s(a);if(f)return;let p=Vo(l);p!==a.version&&(a.version=p,this.#s(a))})}unregister(a){a.unwatch?.(),a.unwatch=void 0,a.observer?.disconnect(),a.observer=void 0,this.#h(a),al(a.el,this.#M),a.disconnect?.(),a.disconnect=void 0,this.#w(a),this.#o.delete(a),Uo.delete(a),this.#r.delete(a),sw(a)}rebind(){let a=Wr([...this.#o].filter(l=>!this.#r.has(l)));for(let l of a)this.#h(l);for(let l of a)this.#s(l)}update(a,l){if(!this.#r.has(a)){this.#A(a,l),this.#s(a);for(let c of this.#o)if(!(c===a||this.#r.has(c))){if(c.reread){let f=c.props;c.props=c.reread(),this.#A(c,$m(f,c.props))}this.#s(c)}km(a.el)}}#A(a,l){l&&this.#h(a);let c=this.#t.part(a.slot,a.props);(c!==a.record||_i(c)!==a.selected)&&this.#E(a)}#s(a){if(this.#v.has(a))return void this.#y.add(a);bl(a.el);let c=this.#t.part(a.slot,a.props);if(a.disconnect??=ja(c,a.el),a.shown=Oi(c),a.shown){let f=this.#_(a);f!==void 0&&this.#D(a,f)&&(this.#h(a),this.#z(a,f));let p=Gr(c);p.hidden===void 0&&(Wa(c)||"hidden"in p)&&a.el.removeAttribute("hidden"),this.#L(a,p),a.unbind||this.#O(a,c)}else{a.unbind&&(this.#L(a,Gr(c)),this.#h(a)),a.el.hasAttribute("hidden")||a.el.setAttribute("hidden","");let f=Gr(c)["data-slot"];f&&!a.el.hasAttribute("data-slot")&&a.el.setAttribute("data-slot",f),this.#w(a)}}#O(a,l){let c,f=!1;a.unbind=()=>{f=!0,c?.()},c=qa(l,a.el),f&&c()}#h(a){let l=a.unbind;a.unbind=void 0,l?.()}#_(a){if(r.portal?.slots.includes(a.slot))return Vs(r.portal.container(this,a))}#D(a,l){return l?a.el.parentNode!==l:!!a.placeholder}#z(a,l){this.#w(a),l&&(a.placeholder=document.createComment(`${t} ${a.slot}`),a.el.replaceWith(a.placeholder),l.appendChild(a.el),yl.set(a.el,l))}#L(a,l){let c=iw(a,this);c?.dataSlot&&(l={...l,"data-slot":c.dataSlot}),a.dataSlot=l["data-slot"];let f=this.#a;this.#a=a.el===this,this.#v.add(a);try{sl(a.el,l,this.#M)}finally{this.#a=f,this.#v.delete(a)}this.#y.delete(a)&&this.#s(a)}get#M(){return`render:${pl(this)}`}#w(a){a.placeholder&&(a.placeholder.replaceWith(a.el),a.placeholder=void 0,yl.delete(a.el))}})}function uw(t,e){if(!Pm(t))return;let r=e.props??{};Bm(t,e.display,"align"in r),customElements.define(t,class xl extends(e.formAssociated?Um(HTMLElement):HTMLElement){static observedAttributes=[...Object.keys(r).map(Ki),"for",...ji];#e;#t;#o={};constructor(){super(),Hm.set(this,()=>{this.isConnected&&this.connectedCallback()})}static{for(let n of e.properties??[])Object.defineProperty(xl.prototype,n,{get(){return this.#o[n]??(r[n]&&Cl(this,n,r[n]))},set(i){this.#o[n]=i,this.attributeChangedCallback("")}});_m(xl.prototype,r,e.defaults)}#r(){let n={...e.context?.(this),...Om(this,r)};for(let i of e.properties??[])this.#o[i]!==void 0&&(n[i]=this.#o[i]);for(let[i,{slot:s,prop:a}]of Object.entries(e.from??{}))n[i]??=aw(this,s,this.#e)?.[a];for(let i of e.ids??[])n[i]??=pl(this);return n.value===void 0&&n.id===void 0&&(n.id=pl(this)),e.keyed&&Wm(n)&&(n.id??=J1(this.#e)?.api.internal.keyOf(n.value)),gl(this,n,[],e.actions)}#n;connectedCallback(){Dm(this,[...e.properties??[],...Object.keys(r)]),bl(this),(e.target||this.hasAttribute("as-child"))&&!this.#n&&(this.#n=new MutationObserver(()=>this.#l()),this.#n.observe(this,{childList:!0}));let n=Hi(this,e.owner)??this.#e;if(!n)return queueMicrotask(()=>this.#a());if(!("register"in n)){customElements.whenDefined(n.localName).then(()=>this.isConnected&&this.connectedCallback());return}if(n===this.#e&&this.#t&&Uo.has(this.#t))return;this.#e&&this.#t&&this.#e.unregister(this.#t);let i=br(this,e.target);if(!i)return queueMicrotask(()=>{this.isConnected&&!this.#t&&!br(this,e.target)&&(`${t}`,void 0)});!this.#t&&(e.render?.(this),this.#t)||(this.#e=n,this.#t={slot:e.slot,feature:e.feature,el:i,props:this.#r(),reread:(e.context||e.from)&&(()=>this.#r()),keyed:e.keyed},to.set(this,n),jo.set(this,this.#t),n.register(this.#t))}#a(){!this.isConnected||this.#e||(Hi(this,e.owner)?this.connectedCallback():e.alone?e.alone(br(this,e.target)??this,this):this.hasAttribute("for")||(`${t}${e.owner}`,void 0))}#l(){let n=this.#t?.el;if(!this.isConnected||n&&yl.has(n))return;let i=br(this,e.target);i!==(n??null)&&(this.#e&&this.#t&&this.#e.unregister(this.#t),this.#e=void 0,this.#t=void 0,i&&this.connectedCallback())}disconnectedCallback(){qm(this,()=>{this.#n?.disconnect(),this.#n=void 0,this.#e&&this.#t&&this.#e.unregister(this.#t),to.delete(this),jo.delete(this),this.#e=void 0,this.#t=void 0})}attributeChangedCallback(n){if(qo(this,n),ji.includes(n))return;if(n==="for"){if(!this.isConnected)return;!Hi(this,e.owner)&&this.#e&&this.#t&&(this.#e.unregister(this.#t),this.#e=void 0,to.delete(this)),this.connectedCallback();return}if(!this.#e||!this.#t){e.alone&&this.isConnected&&!Hi(this,e.owner)&&e.alone(br(this,e.target)??this,this);return}let i=this.#t.props;this.#t.props=this.#r();let s=this.#t.props,a=$m(i,s)||!!e.rebind?.some(l=>i[l]!==s[l]);this.#e.update(this.#t,a),e.changed?.(this)}})}var hl=new WeakMap;function Em(t,e,r={}){let o={},n=[],i=[],s=[],a=!1,l={};for(let[c,f]of Object.entries({...t,...r})){if(!f)continue;if(typeof f=="object"){let[u,h=c]=f.from.split(".");if(u in e.slots&&(l[c]={slot:u,prop:h}),!(c in r))continue}let p=typeof f=="object"?f.kind:f;p==="value"?n.push(c):p==="action"?s.push(c):p==="id"?i.push(c):p==="key"&&(a=!0),!(p==="value"||p==="action"||p==="callback")&&(c!=="id"||c in r)&&(o[c]=p==="id"||p==="key"?"string":p)}return{attributes:o,properties:n,ids:i,actions:s,keyed:a,from:Object.keys(l).length?l:void 0}}var Am=t=>typeof t=="string"?{tag:t}:t;function Lm(t,e,r,o){let n=Ka(t);if(e==="root"){let{tag:w,self:m,kinds:v,properties:x=[],...b}=Am(r);hl.set(t,[...new Set([...hl.get(t)??[],w])]);let{debug:S,..._}=n.options,I=Em(_,n,v),y={...b,self:m??("root"in n.slots&&!b.children?.root?"root":void 0),attributes:I.attributes,properties:[...new Set([...I.properties,...x])].filter(M=>!b.state?.[M]),actions:I.actions};return{kind:"owner",key:e,tagName:w,config:y}}let{tag:i,slot:s=e,owners:a=[],kinds:l,properties:c=[],...f}=Am(r),p=hl.get(t);if(!p)throw new Error(`<${i}> is a part of ${t.name}: define its root first.`);let u=n.slots[s]??(f.feature?.slots[s]&&(f.feature.slots[s].props??{}));if(!u)throw new Error(`<${i}>: ${t.name} has no ${s} slot.`);let{attributes:h,...g}=Em(u,n,l),d={...f,slot:s,owner:[...new Set([...o?[o]:[],...p,...a])].join(", "),props:h,...g,properties:[...new Set([...g.properties,...c])]};return{kind:"part",key:e,tagName:i,config:d}}function dw(t,e){let{root:r,...o}=e,n=Lm(t,"root",r);return[n,...Object.entries(o).flatMap(([i,s])=>s?[Lm(t,i,s,n.tagName)]:[])]}function fw(t,e){e.kind==="owner"?cw(e.tagName,t,e.config):uw(e.tagName,e.config)}var hw=t=>t.replace(/(^|-)(\w)/g,(e,r,o)=>o.toUpperCase());function Yi(t,e){let r={};for(let o of dw(t,e))fw(t,o),r[hw(o.key)]=typeof customElements>"u"?void 0:customElements.get(o.tagName);return r}var Sl=new Map,Ko=new WeakMap,El=new WeakMap,Km=new WeakMap;function Al(t,e){return[...t.querySelectorAll(e)].find(r=>r.closest("bl-quick-look")===t)}function Gm(t){return Al(t,"bl-quick-look-hover-card")}function Ym(t){let e=Gm(t),r=e&&[...e.querySelectorAll("bl-quick-look-hover-card-trigger")].find(o=>o.closest("bl-quick-look-hover-card")===e);return(r&&$e(r))??void 0}function Xm(t){return t.closest("bl-quick-look-hover-card-content")!==null}function kl(t){return El.get(t)??Al(t,"bl-quick-look-content")}function pw(t){let e=t.getRootNode(),r=t.getAttribute("container");if(r){let o=(e instanceof ShadowRoot||e instanceof Document?e:t.ownerDocument).querySelector(r)??t.ownerDocument.querySelector(r);if(o)return o}return e instanceof ShadowRoot?e:t.ownerDocument.body}function mw(t,e){let r=t.ownerDocument,o=new AbortController,n={signal:o.signal},i,s,a=!1,l=!1,c,f;Sl.set(t,e);let p=(v,x)=>v!==void 0&&x.clientX>=v.left&&x.clientX<=v.right&&x.clientY>=v.top&&x.clientY<=v.bottom,u=(v,x)=>{let b=v.target;if(!(b instanceof Element))return;let S=b.closest(x);if(S?.closest("bl-quick-look")===t)return S},h=()=>[...Sl].some(([v,x])=>v.ownerDocument===r&&x.isOpen()),g=()=>{clearTimeout(i),i=void 0},d=()=>{clearTimeout(s),s=void 0},w=()=>{g(),d(),a=!1},m=()=>{!a||s!==void 0||(s=setTimeout(()=>{s=void 0,a&&e.close()},250))};t.addEventListener("pointerover",v=>{if(v.pointerType!=="mouse"||l||h())return;let x=u(v,"bl-quick-look-trigger");if(!x)return;let b=$e(x);if(!b)throw new Error("Quick Look trigger requires a native button or link.");v.relatedTarget instanceof Node&&b.contains(v.relatedTarget)||b.matches(':disabled, [aria-disabled="true"]')||(f=v,g(),c=b.getBoundingClientRect(),i=setTimeout(()=>{if(i=void 0,!(!b.isConnected||b.closest("bl-quick-look")!==t||b.matches(':disabled, [aria-disabled="true"]')||h())){if(!kl(t))throw new Error("Quick Look requires a bl-quick-look-content part.");c=b.getBoundingClientRect(),Ko.set(t,Xm(x)&&Ym(t)||b),a=!0,e.setOpen(!0),e.isOpen()||(a=!1)}},500))},n),t.addEventListener("pointerout",v=>{let x=u(v,"bl-quick-look-trigger"),b=x&&$e(x);b&&!(v.relatedTarget instanceof Node&&b.contains(v.relatedTarget))&&g()},n),t.addEventListener("click",v=>{let x=u(v,"bl-quick-look-trigger");if(!x)return;let b=Xm(x)?Ym(t):void 0;b?Ko.set(t,b):Ko.delete(t),w()},{...n,capture:!0});for(let v of["pointerdown","keydown"])r.addEventListener(v,x=>{x.target instanceof Node&&kl(t)?.contains(x.target)&&w()},{...n,capture:!0});return r.addEventListener("pointermove",v=>{if(v.pointerType!=="mouse")return;f=v;let x=p(c,v);if(x||(l=!1),!a)return;let b=kl(t);x||p(b?.getBoundingClientRect(),v)?d():m()},{...n,capture:!0}),r.addEventListener("pointerout",v=>{v.relatedTarget===null&&(f=void 0,l=!1,g(),m())},n),t.addEventListener("openchange",()=>{g(),d(),queueMicrotask(()=>{if(!o.signal.aborted){if(e.isOpen()){Gm(t)?.api?.close();return}a=!1,l=f!==void 0&&p(c,f)}})},n),()=>{o.abort(),w(),Sl.delete(t),Ko.delete(t),El.delete(t)}}var{Root:KA,Trigger:YA,Backdrop:XA,Content:GA,Title:QA,Description:ZA,Close:JA}=Yi(um,{root:{tag:"bl-quick-look",display:"contents",state:{open:{get:t=>t.isOpen(),set:(t,e)=>t.setOpen(e)}},api:["isOpen","setOpen","open","close","toggle","getPayload","focus"],render:(t,e)=>mw(t,e.api),portal:{slots:["backdrop","content"],container:(t,e)=>(e.slot==="content"&&(El.set(t,e.el),Km.set(e.el,t)),pw(t))}},trigger:{tag:"bl-quick-look-trigger",target:$e,display:"contents"},backdrop:"bl-quick-look-backdrop",content:{tag:"bl-quick-look-content",context:t=>{let e=Km.get(t)??t.closest("bl-quick-look");return{finalFocus:()=>{if(!e)return;let r=Al(e,"bl-quick-look-trigger");return Ko.get(e)??(r&&$e(r))}}}},title:"bl-quick-look-title",description:"bl-quick-look-description",close:{tag:"bl-quick-look-close",target:$e,display:"contents"}}),{Root:t9,Trigger:e9,Content:r9,Arrow:o9}=Yi(fm,{root:{tag:"bl-quick-look-hover-card",display:"contents",state:{open:{get:t=>t.isOpen(),set:(t,e)=>t.setOpen(e)}},api:["isOpen","setOpen","open","close","toggle","focus"],render:t=>{t.hasAttribute("delay")||t.setAttribute("delay","300")}},trigger:{tag:"bl-quick-look-hover-card-trigger",target:$e,display:"contents"},content:{tag:"bl-quick-look-hover-card-content",render:t=>{t.hasAttribute("side")||t.setAttribute("side","right")}},arrow:"bl-quick-look-hover-card-arrow"});var i9=ug(og(),1),Gi=!1,Qi=!1;function s9(t){Qi||Hl(t,"web")}function a9(t){Gi||Wl(t)}function l9(t){Gi||Wl(t)}function c9(t){Qi||Hl(t,"wasm")}function u9(t){Gi||Wl(t)}function d9(t){Qi||Hl(t,"server")}function Hl(t,e){typeof t.addEventListener=="function"&&e==="web"&&(customElements.define("page-script",Yo),t.addEventListener("enhancedload",jl)),t.registerCustomEventType("washow",{browserEventName:"wa-show",createEventArgs:()=>null}),t.registerCustomEventType("wahide",{browserEventName:"wa-hide",createEventArgs:()=>null}),t.registerCustomEventType("blselect",{browserEventName:"bl-select",createEventArgs:({index:r,item:o})=>({index:r,value:o.dataset.value||o.innerText||"",description:o.dataset.description||null})}),t.registerCustomEventType("popovertoggle",{browserEventName:"toggle",createEventArgs:({newState:r})=>({newState:r==="open"?1:0})}),Qi=!0}function Wl(t){Gi=!0}async function gw(t,e){let r=()=>t.invokeMethodAsync(e);if(!document.startViewTransition||window.matchMedia("(prefers-reduced-motion: reduce)").matches){await r();return}let o=document.startViewTransition(r);o.ready.catch(()=>{}),o.finished.catch(()=>{}),await o.updateCallbackDone}window.blueBlazor=window.blueBlazor||{};window.blueBlazor.startViewTransition=gw;export{I0 as BlSelectEvent,R0 as Odometer,F0 as SelectList,d9 as afterServerStarted,Hl as afterStarted,c9 as afterWebAssemblyStarted,s9 as afterWebStarted,u9 as beforeServerStart,Wl as beforeStart,l9 as beforeWebAssemblyStart,a9 as beforeWebStart,vd as closeInspector,hd as dispose,N0 as init,gd as openInspector,H0 as toggleInspector};
//# sourceMappingURL=BlueBlazor.lib.module.js.map
