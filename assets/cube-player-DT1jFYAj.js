const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/twisty-dynamic-3d-HSYJR5CM-BdkS0_Kl.js","assets/scrambleNet-nJucG7bj.js","assets/preload-helper-BWVo-1gn.js","assets/three-By6ByXLA.js","assets/last-layer-C0IotLLp.js","assets/puzzle-geometry-C6rvLvAY.js"])))=>i.map(i=>d[i]);
import{L as Rt,f as W,T as re,a as ot,G as Pe,C as lt,M as Q,b as Tr,N as Sr,d as et,s as te,e as he,A as j,I as $,h as zr,P as ct,i as Ft,j as dt,k as Ar,l as Ir,m as kr,c as _e,o as Lr,n as Dr,q as Cr,r as H}from"./scrambleNet-nJucG7bj.js";import{_ as Ot,a as Er,S as Pr}from"./preload-helper-BWVo-1gn.js";import{h as Nr,i as Rr,j as Fr,k as He,l as Or,m as jr,n as Vr,o as Br}from"./three-By6ByXLA.js";import{r as Ur}from"./last-layer-C0IotLLp.js";var Re=class{#e=0;#t=0;queue(e){return new Promise(async(t,r)=>{try{const n=++this.#e,i=await e;n>this.#t&&(this.#t=n,t(i))}catch(n){r(n)}})}},jt=0,Vt=class{canReuse(e,t){return e===t||this.canReuseValue(e,t)}canReuseValue(e,t){return!1}debugGetChildren(){return Array.from(this.#e.values())}#e=new Set;addChild(e){this.#e.add(e)}removeChild(e){this.#e.delete(e)}lastSourceGeneration=0;markStale(e){if(e.detail.generation!==jt)throw new Error("A TwistyProp was marked stale too late!");if(this.lastSourceGeneration!==e.detail.generation){this.lastSourceGeneration=e.detail.generation;for(const t of this.#e)t.markStale(e);this.#r()}}#t=new Set;addRawListener(e,t){this.#t.add(e),t?.initial&&e()}removeRawListener(e){this.#t.delete(e)}#r(){this.#n||(this.#n=!0,setTimeout(()=>this.#s(),0))}#n=!1;#s(){if(!this.#n)throw new Error("Invalid dispatch state!");for(const e of this.#t)e();this.#n=!1}#i=new Map;addFreshListener(e){const t=new Re;let r=null;const n=async()=>{const i=await t.queue(this.get());r!==null&&this.canReuse(r,i)||(r=i,e(i))};this.#i.set(e,n),this.addRawListener(n,{initial:!0})}removeFreshListener(e){this.removeRawListener(this.#i.get(e)),this.#i.delete(e)}},K=class extends Vt{#e;constructor(e){super(),this.#e=new Rt(async()=>this.getDefaultValue()),e&&(this.#e=this.deriveFromPromiseOrValue(e,this.#e))}set(e){this.#e=this.deriveFromPromiseOrValue(e,this.#e);const t={sourceProp:this,value:this.#e,generation:++jt};this.markStale(new CustomEvent("stale",{detail:t}))}async get(){return this.#e}async deriveFromPromiseOrValue(e,t){return this.derive(await e,t)}},x=class extends K{derive(e){return e}},pe=Symbol("no value"),b=class extends Vt{#e;userVisibleErrorTracker;constructor(e,t){super(),this.userVisibleErrorTracker=t,this.#e=e;for(const r of Object.values(e))r.addChild(this)}#t=null;#r=null;async get(){const e=this.lastSourceGeneration;if(this.#r?.generation===e)return this.#r.output;const t={generation:e,output:this.#s(this.#n(),e,this.#t)};return this.#r=t,this.userVisibleErrorTracker?.reset(),t.output}async#n(){const e={};for(const[r,n]of Object.entries(this.#e))e[r]=n.get();const t={};for(const r in this.#e)t[r]=await e[r];return t}async#s(e,t,r=null){const n=await e,i=a=>(this.#t={inputs:n,output:Promise.resolve(a),generation:t},a);if(!r)return i(await this.derive(n));const s=r.inputs;for(const a in this.#e)if(!this.#e[a].canReuse(n[a],s[a]))return i(await this.derive(n));return r.output}},we=class{#e=[];addListener(e,t){let r=!1;const n=i=>{r||t(i)};e.addFreshListener(n),this.#e.push(()=>{e.removeFreshListener(n),r=!0})}addMultiListener3(e,t){this.addMultiListener(e,t)}addMultiListener(e,t){let r=!1,n=e.length-1;const i=async s=>{if(n>0){n--;return}if(r)return;const a=e.map(l=>l.get()),o=await Promise.all(a);t(o)};for(const s of e)s.addFreshListener(i);this.#e.push(()=>{for(const s of e)s.removeFreshListener(i);r=!0})}disconnect(){for(const e of this.#e)e()}},qr=class{},ge;globalThis.HTMLElement?ge=globalThis.HTMLElement:ge=qr;var Wr=class{define(){}},P;globalThis.customElements?P=globalThis.customElements:P=new Wr;var V,_r=class{replaceSync(){}};globalThis.CSSStyleSheet?V=globalThis.CSSStyleSheet:V=_r;var B=class extends ge{shadow;contentWrapper;constructor(e){super(),this.shadow=this.attachShadow({mode:e?.mode??"closed"}),this.contentWrapper=document.createElement("div"),this.contentWrapper.classList.add("wrapper"),this.shadow.appendChild(this.contentWrapper)}addCSS(e){this.shadow.adoptedStyleSheets.push(e)}removeCSS(e){const t=this.shadow.adoptedStyleSheets.indexOf(e);typeof t<"u"&&this.shadow.adoptedStyleSheets.splice(t,t+1)}addElement(e){return this.contentWrapper.appendChild(e)}prependElement(e){this.contentWrapper.prepend(e)}removeElement(e){return this.contentWrapper.removeChild(e)}};P.define("twisty-managed-custom-element",B);var ae=class{animFrameID=null;animFrame=this.animFrameWrapper.bind(this);callback;constructor(e){this.callback=e}requestIsPending(){return!!this.animFrameID}requestAnimFrame(){this.animFrameID||(this.animFrameID=requestAnimationFrame(this.animFrame))}cancelAnimFrame(){this.animFrameID&&(cancelAnimationFrame(this.animFrameID),this.animFrameID=0)}animFrameWrapper(e){this.animFrameID=0,this.callback(e)}},Hr={floating:!0,none:!0},Qr=class extends x{getDefaultValue(){return"auto"}},Yr=Math.PI*2,fe=360/Yr,q=new Rt(()=>Ot(()=>import("./twisty-dynamic-3d-HSYJR5CM-BdkS0_Kl.js"),__vite__mapDeps([0,1,2,3,4])));function Qe(){return devicePixelRatio||1}var ut=.1,Gr=class extends EventTarget{#e=new Map;target;constructor(e){super(),this.target=e}start(){this.addTargetListener("pointerdown",this.onPointerDown.bind(this)),this.addTargetListener("contextmenu",e=>{e.preventDefault()}),this.addTargetListener("touchmove",e=>e.preventDefault()),this.addTargetListener("dblclick",e=>e.preventDefault())}stop(){for(const[e,t]of this.#t.entries())this.target.removeEventListener(e,t);this.#t.clear(),this.#r=!1}#t=new Map;addTargetListener(e,t){this.#t.has(e)||(this.target.addEventListener(e,t),this.#t.set(e,t))}#r=!1;#n(){this.#r||(this.addTargetListener("pointermove",this.onPointerMove.bind(this)),this.addTargetListener("pointerup",this.onPointerUp.bind(this)),this.#r=!0)}#s(e){this.#e.delete(e.pointerId)}#i(e){const t=this.#e.get(e.pointerId);if(!t)return{movementInfo:null,hasMoved:!1};let r;return(e.movementX??0)!==0||(e.movementY??0)!==0?r={attachedInfo:t.attachedInfo,movementX:e.movementX,movementY:e.movementY,elapsedMs:e.timeStamp-t.lastTimeStamp}:r={attachedInfo:t.attachedInfo,movementX:e.clientX-t.lastClientX,movementY:e.clientY-t.lastClientY,elapsedMs:e.timeStamp-t.lastTimeStamp},t.lastClientX=e.clientX,t.lastClientY=e.clientY,t.lastTimeStamp=e.timeStamp,Math.abs(r.movementX)<ut&&Math.abs(r.movementY)<ut?{movementInfo:null,hasMoved:t.hasMoved}:(t.hasMoved=!0,{movementInfo:r,hasMoved:t.hasMoved})}onPointerDown(e){this.#n();const t={attachedInfo:{},hasMoved:!1,lastClientX:e.clientX,lastClientY:e.clientY,lastTimeStamp:e.timeStamp};this.#e.set(e.pointerId,t),this.target.setPointerCapture(e.pointerId)}onPointerMove(e){const t=this.#i(e).movementInfo;t&&(e.preventDefault(),this.dispatchEvent(new CustomEvent("move",{detail:t})))}onPointerUp(e){const t=this.#i(e),r=this.#e.get(e.pointerId);this.#s(e),this.target.releasePointerCapture(e.pointerId);let n;if(t.hasMoved)n=new CustomEvent("up",{detail:{attachedInfo:r.attachedInfo}});else{const{altKey:i,ctrlKey:s,metaKey:a,shiftKey:o}=e;n=new CustomEvent("press",{detail:{normalizedX:e.offsetX/this.target.offsetWidth*2-1,normalizedY:1-e.offsetY/this.target.offsetHeight*2,rightClick:!!(e.button&2),keys:{altKey:i,ctrlOrMetaKey:s||a,shiftKey:o}}})}this.dispatchEvent(n)}},me=[];async function Bt(e,t,r,n){me.length===0&&me.push(tt());const i=await me[0];return i.setSize(e,t),i.render(r,n),i.domElement}async function Xr(e,t,r,n,i){if(e===0||t===0)return;me.length===0&&me.push(tt());const s=await Bt(e,t,n,i),a=r.getContext("2d");a.clearRect(0,0,r.width,r.height),a.drawImage(s,0,0)}var $r="srgb-linear";async function tt(){const e=(await q).ThreeWebGLRenderer,t=new e({antialias:!0,alpha:!0});return t.outputColorSpace=$r,t.setPixelRatio(Qe()),t}var Ut=new V;Ut.replaceSync(`
:host {
  width: 384px;
  height: 256px;
  display: grid;
}

.wrapper {
  width: 100%;
  height: 100%;
  display: grid;
  overflow: hidden;
  place-content: center;
  contain: strict;
}

.loading {
  width: 4em;
  height: 4em;
  border-radius: 2.5em;
  border: 0.5em solid rgba(0, 0, 0, 0);
  border-top: 0.5em solid rgba(0, 0, 0, 0.7);
  border-right: 0.5em solid rgba(0, 0, 0, 0.7);
  animation: fade-in-delayed 4s, rotate 1s linear infinite;
}

@keyframes fade-in-delayed {
  0% { opacity: 0; }
  25% {opacity: 0; }
  100% { opacity: 1; }
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* TODO: This is due to stats hack. Replace with \`canvas\`. */
.wrapper > canvas {
  max-width: 100%;
  max-height: 100%;
  animation: fade-in 0.25s ease-in;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.wrapper.invisible {
  opacity: 0;
}

.wrapper.drag-input-enabled > canvas {
  cursor: grab;
}

.wrapper.drag-input-enabled > canvas:active {
  cursor: grabbing;
}
`);var Zr=!0,Ue=500,Kr=50,Jr=.75;function ht(e){return(Math.exp(1-e)-(1-e))/(1-Math.E)+1}var en=class{scheduler=new ae(this.render.bind(this));lastTimestamp;startTimestamp;momentumX;momentumY;callback;constructor(e,t,r,n){this.startTimestamp=e,this.momentumX=t,this.momentumY=r,this.callback=n,this.scheduler.requestAnimFrame(),this.lastTimestamp=e}render(e){const t=(this.lastTimestamp-this.startTimestamp)/Ue,r=Math.min(1,(e-this.startTimestamp)/Ue);if(t===0&&r>Kr/Ue)return;const n=ht(r)-ht(t);this.callback(this.momentumX*n*1e3,this.momentumY*n*1e3),r<1&&this.scheduler.requestAnimFrame(),this.lastTimestamp=e}},tn=class{experimentalInertia=Zr;onMovementBound=this.onMovement.bind(this);experimentalHasBeenMoved=!1;model;mirror;canvas;dragTracker;constructor(e,t,r,n){this.model=e,this.mirror=t,this.canvas=r,this.dragTracker=n,this.dragTracker.addEventListener("move",this.onMove.bind(this)),this.dragTracker.addEventListener("up",this.onUp.bind(this))}temperMovement(e){return Math.sign(e)*Math.log(Math.abs(e*10)+1)/6}onMove(e){e.detail.attachedInfo??={};const{temperedX:t,temperedY:r}=this.onMovement(e.detail.movementX,e.detail.movementY),n=e.detail.attachedInfo;n.lastTemperedX=t*10,n.lastTemperedY=r*10,n.timestamp=e.timeStamp}onMovement(e,t){const r=this.mirror?-1:1,n=Math.min(this.canvas.offsetWidth,this.canvas.offsetHeight),i=this.temperMovement(e/n),s=this.temperMovement(t/n*Jr);return this.model.twistySceneModel.orbitCoordinatesRequest.set((async()=>{const a=await this.model.twistySceneModel.orbitCoordinates.get();return{latitude:a.latitude+2*s*fe*r,longitude:a.longitude-2*i*fe}})()),{temperedX:i,temperedY:s}}onUp(e){e.preventDefault(),"lastTemperedX"in e.detail.attachedInfo&&"lastTemperedY"in e.detail.attachedInfo&&"timestamp"in e.detail.attachedInfo&&e.timeStamp-e.detail.attachedInfo.timestamp<60&&new en(e.timeStamp,e.detail.attachedInfo.lastTemperedX,e.detail.attachedInfo.lastTemperedY,this.onMovementBound)}};async function qt(e,t,r=!1){const n=new(await q).ThreeSpherical(t.distance,(90-(r?-1:1)*t.latitude)/fe,((r?180:0)+t.longitude)/fe);n.makeSafe(),e.position.setFromSpherical(n),e.lookAt(0,0,0)}var mt=0,rn=2,Wt=!1;function nn(){return mt<rn?(mt++,!1):(Wt=!0,!0)}function Us(){return Wt}var Ye=class extends B{scene=null;stats=null;rendererIsShared=nn();loadingElement=null;model;options;constructor(e,t,r){super(),this.model=e,this.options=r,this.scene=t??null,this.loadingElement=this.addElement(document.createElement("div")),this.loadingElement.classList.add("loading")}async connectedCallback(){this.addCSS(Ut),this.addElement((await this.canvasInfo()).canvas),this.#s(),new ResizeObserver(this.#s.bind(this)).observe(this.contentWrapper),this.orbitControls(),this.#e(),this.scheduleRender()}async#e(){(await this.#l()).addEventListener("press",(async t=>{await this.model.twistySceneModel.movePressInput.get()==="basic"&&this.dispatchEvent(new CustomEvent("press",{detail:{pressInfo:t.detail,cameraPromise:this.camera()}}))}))}#t=new Re;async clearCanvas(){if(this.rendererIsShared){const e=await this.canvasInfo();e.context.clearRect(0,0,e.canvas.width,e.canvas.height)}else{const t=(await this.renderer()).getContext();t.clear(t.COLOR_BUFFER_BIT)}}#r=0;#n=0;async#s(){const e=await this.#t.queue(this.camera()),t=this.contentWrapper.clientWidth,r=this.contentWrapper.clientHeight;this.#r=t,this.#n=r;const n=0;let i=0,s=0;if(r>t&&(s=r-t,i=-Math.floor(.5*s)),e.aspect=t/r,e.setViewOffset(t,r-s,n,i,t,r),e.updateProjectionMatrix(),this.clearCanvas(),this.rendererIsShared){const a=await this.canvasInfo();a.canvas.width=t*Qe(),a.canvas.height=r*Qe(),a.canvas.style.width=`${t.toString()}px`,a.canvas.style.height=`${r.toString()}px`}else(await this.renderer()).setSize(t,r,!0);this.scheduleRender()}#i=null;async renderer(){if(this.rendererIsShared)throw new Error("renderer expected to be shared.");return this.#i??=tt()}#a=null;async canvasInfo(){return this.#a??=(async()=>{let e;if(this.rendererIsShared)e=this.addElement(document.createElement("canvas"));else{const r=await this.renderer();e=this.addElement(r.domElement)}this.loadingElement?.remove();const t=e.getContext("2d");return{canvas:e,context:t}})()}#o=null;async#l(){return this.#o??=(async()=>{const e=new Gr((await this.canvasInfo()).canvas);return this.model?.twistySceneModel.dragInput.addFreshListener(t=>{let r=!1;switch(t){case"auto":{e.start(),r=!0;break}case"none":{e.stop();break}}this.contentWrapper.classList.toggle("drag-input-enabled",r)}),e})()}#d=null;async camera(){return this.#d??=(async()=>{const e=new(await q).ThreePerspectiveCamera(20,1,.1,20);return e.position.copy(new(await q).ThreeVector3(2,4,4).multiplyScalar(this.options?.backView?-1:1)),e.lookAt(0,0,0),e})()}#u=null;async orbitControls(){return this.#u??=(async()=>{const e=new tn(this.model,!!this.options?.backView,(await this.canvasInfo()).canvas,await this.#l());return this.model&&this.addListener(this.model.twistySceneModel.orbitCoordinates,async t=>{const r=await this.camera();qt(r,t,this.options?.backView),this.scheduleRender()}),e})()}addListener(e,t){e.addFreshListener(t),this.#c.push(()=>{e.removeFreshListener(t)})}#c=[];disconnect(){for(const e of this.#c)e();this.#c=[]}#h=null;experimentalNextRenderFinishedCallback(e){this.#h=e}async render(){if(!this.scene)throw new Error("Attempted to render without a scene");this.stats?.begin();const[e,t,r]=await Promise.all([this.scene.scene(),this.camera(),this.canvasInfo()]);this.rendererIsShared?await Xr(this.#r,this.#n,r.canvas,e,t):(await this.renderer()).render(e,t),this.stats?.end(),this.#h?.(),this.#h=null}#m=new ae(this.render.bind(this));scheduleRender(){this.#m.requestAnimFrame()}};P.define("twisty-3d-vantage",Ye);var sn=class extends re{traverseAlg(e){let t=0;for(const r of e.childAlgNodes())t+=this.traverseAlgNode(r);return t}traverseGrouping(e){return this.traverseAlg(e.alg)*Math.abs(e.amount)}traverseMove(e){return 1}traverseCommutator(e){return 2*(this.traverseAlg(e.A)+this.traverseAlg(e.B))}traverseConjugate(e){return 2*this.traverseAlg(e.A)+this.traverseAlg(e.B)}traversePause(e){return 1}traverseNewline(e){return 0}traverseLineComment(e){return 0}},an=W(sn),T={OuterBlockTurnMetric:"OBTM",RangeBlockTurnMetric:"RBTM",OuterBlockQuantumTurnMetric:"OBQTM",RangeBlockQuantumTurnMetric:"RBQTM",ExecutionTurnMetric:"ETM"},C={Rotation:"Rotation",Outer:"Outer",Inner:"Inner"};function on(e){return e.endsWith("v")||["x","y","z"].includes(e)?C.Rotation:e.startsWith("2")||["M","E","S"].includes(e)?C.Inner:C.Outer}var de;function ln(){if(de)return de;de={};const e=[...Object.keys(ot.moves),...Object.keys(ot.derivedMoves)];for(const t of e)de[t]=on(t);return de}var _t={[T.OuterBlockTurnMetric]:{[C.Rotation]:{constantFactor:0,amountFactor:0,zeroAmount:0},[C.Outer]:{constantFactor:1,amountFactor:0,zeroAmount:0},[C.Inner]:{constantFactor:2,amountFactor:0,zeroAmount:0}},[T.RangeBlockTurnMetric]:{[C.Rotation]:{constantFactor:0,amountFactor:0,zeroAmount:0},[C.Outer]:{constantFactor:1,amountFactor:0,zeroAmount:0},[C.Inner]:{constantFactor:1,amountFactor:0,zeroAmount:0}},[T.OuterBlockQuantumTurnMetric]:{[C.Rotation]:{constantFactor:0,amountFactor:0,zeroAmount:0},[C.Outer]:{constantFactor:0,amountFactor:1,zeroAmount:0},[C.Inner]:{constantFactor:0,amountFactor:2,zeroAmount:0}},[T.RangeBlockQuantumTurnMetric]:{[C.Rotation]:{constantFactor:0,amountFactor:0,zeroAmount:0},[C.Outer]:{constantFactor:0,amountFactor:1,zeroAmount:0},[C.Inner]:{constantFactor:0,amountFactor:1,zeroAmount:0}},[T.ExecutionTurnMetric]:{[C.Rotation]:{constantFactor:1,amountFactor:0,zeroAmount:1},[C.Outer]:{constantFactor:1,amountFactor:0,zeroAmount:1},[C.Inner]:{constantFactor:1,amountFactor:0,zeroAmount:1}}};function cn(e,t){const r=_t[e];if(!r)throw new Error(`Invalid metric for 3x3x3: ${e}`);const n=ln(),i=t.quantum.toString();if(!(i in n))throw new Error(`Invalid move for 3x3x3 ${e}: ${i}`);const s=n[i],{constantFactor:a,amountFactor:o,zeroAmount:l}=r[s];return t.amount===0?l:a+o*Math.abs(t.amount)}var ye=class extends re{metric;constructor(e){super(),this.metric=e}traverseAlg(e){let t=0;for(const r of e.childAlgNodes())t+=this.traverseAlgNode(r);return t}traverseGrouping(e){const t=e.alg;return this.traverseAlg(t)*Math.abs(e.amount)}traverseMove(e){return this.metric(e)}traverseCommutator(e){return 2*(this.traverseAlg(e.A)+this.traverseAlg(e.B))}traverseConjugate(e){return 2*this.traverseAlg(e.A)+this.traverseAlg(e.B)}traversePause(e){return 0}traverseNewline(e){return 0}traverseLineComment(e){return 0}},dn=class extends re{traverseAlg(e){let t=0;for(const r of e.childAlgNodes())t+=this.traverseAlgNode(r);return t}traverseGrouping(e){const t=e.alg;return this.traverseAlg(t)*Math.abs(e.amount)}traverseMove(e){return 1}traverseCommutator(e){return 2*(this.traverseAlg(e.A)+this.traverseAlg(e.B))}traverseConjugate(e){return 2*this.traverseAlg(e.A)+this.traverseAlg(e.B)}traversePause(e){return 1}traverseNewline(e){return 1}traverseLineComment(e){return 1}};function Ht(e){return"A"<=e&&e<="Z"}function un(e){const t=e.family;return Ht(t[0])&&t[t.length-1]==="v"||t==="x"||t==="y"||t==="z"||t==="T"?0:1}function hn(e){return 1}function Qt(e){const t=e.family;return Ht(t[0])&&t[t.length-1]==="v"||t==="x"||t==="y"||t==="z"||t==="T"?0:1}function mn(e){return Math.abs(e.amount)*Qt(e)}W(ye,[un]);var pn=W(ye,[hn]),gn=W(ye,[mn]),fn=W(ye,[Qt]),vn=W(dn,[]);function wn(e,t,r){if(e.id==="3x3x3"){if(t in _t)return W(ye,[n=>cn(t,n)])(r)}else switch(t){case T.ExecutionTurnMetric:return pn(r);case T.RangeBlockTurnMetric:{if(e.pg)return fn(r);break}case T.RangeBlockQuantumTurnMetric:{if(e.pg)return gn(r);break}}throw new Error("Unsupported puzzle or metric.")}function G(e){switch(Math.abs(e)){case 0:return 0;case 1:return 1e3;case 2:return 1500;default:return 2e3}}var Yt=class extends re{durationForAmount=G;constructor(e=G){super(),this.durationForAmount=e}traverseAlg(e){let t=0;for(const r of e.childAlgNodes())t+=this.traverseAlgNode(r);return t}traverseGrouping(e){return e.amount*this.traverseAlg(e.alg)}traverseMove(e){return this.durationForAmount(e.amount)}traverseCommutator(e){return 2*(this.traverseAlg(e.A)+this.traverseAlg(e.B))}traverseConjugate(e){return 2*this.traverseAlg(e.A)+this.traverseAlg(e.B)}traversePause(e){return this.durationForAmount(1)}traverseNewline(e){return this.durationForAmount(1)}traverseLineComment(e){return this.durationForAmount(0)}},yn=class{moves;durationFn=new Yt(G);kpuzzle;constructor(e,t){this.kpuzzle=e,this.moves=new j(t.experimentalExpand())}getAnimLeaf(e){return Array.from(this.moves.childAlgNodes())[e]}indexToMoveStartTimestamp(e){const t=new j(Array.from(this.moves.childAlgNodes()).slice(0,e));return this.durationFn.traverseAlg(t)}timestampToIndex(e){let t=0,r;for(r=0;r<this.numAnimatedLeaves();r++)if(t+=this.durationFn.traverseMove(this.getAnimLeaf(r)),t>=e)return r;return r}patternAtIndex(e){return this.kpuzzle.defaultPattern().applyTransformation(this.transformationAtIndex(e))}transformationAtIndex(e){let t=this.kpuzzle.identityTransformation();for(const r of Array.from(this.moves.childAlgNodes()).slice(0,e))t=t.applyMove(r);return t}algDuration(){return this.durationFn.traverseAlg(this.moves)}numAnimatedLeaves(){return an(this.moves)}moveDuration(e){return this.durationFn.traverseMove(this.getAnimLeaf(e))}},ee=class{moveCount;duration;forward;backward;children=[];constructor(e,t,r,n,i=[]){this.moveCount=e,this.duration=t,this.forward=r,this.backward=n,this.children=i}},Mn=class extends re{identity;dummyLeaf;durationFn=new Yt(G);cache={};kpuzzle;constructor(e){super(),this.kpuzzle=e,this.identity=e.identityTransformation(),this.dummyLeaf=new ee(0,0,this.identity,this.identity,[])}traverseAlg(e){let t=0,r=0,n=this.identity;const i=[];for(const s of e.childAlgNodes()){const a=this.traverseAlgNode(s);t+=a.moveCount,r+=a.duration,n===this.identity?n=a.forward:n=n.applyTransformation(a.forward),i.push(a)}return new ee(t,r,n,n.invert(),i)}traverseGrouping(e){const t=this.traverseAlg(e.alg);return this.mult(t,e.amount,[t])}traverseMove(e){const t=e.toString();let r=this.cache[t];if(r)return r;const n=this.kpuzzle.moveToTransformation(e);return r=new ee(1,this.durationFn.traverseAlgNode(e),n,n.invert()),this.cache[t]=r,r}traverseCommutator(e){const t=this.traverseAlg(e.A),r=this.traverseAlg(e.B),n=t.forward.applyTransformation(r.forward),i=t.backward.applyTransformation(r.backward),s=n.applyTransformation(i),a=new ee(2*(t.moveCount+r.moveCount),2*(t.duration+r.duration),s,s.invert(),[t,r]);return this.mult(a,1,[a,t,r])}traverseConjugate(e){const t=this.traverseAlg(e.A),r=this.traverseAlg(e.B),i=t.forward.applyTransformation(r.forward).applyTransformation(t.backward),s=new ee(2*t.moveCount+r.moveCount,2*t.duration+r.duration,i,i.invert(),[t,r]);return this.mult(s,1,[s,t,r])}traversePause(e){return e.experimentalNISSGrouping?this.dummyLeaf:new ee(1,this.durationFn.traverseAlgNode(e),this.identity,this.identity)}traverseNewline(e){return this.dummyLeaf}traverseLineComment(e){return this.dummyLeaf}mult(e,t,r){const n=Math.abs(t),i=e.forward.selfMultiply(t);return new ee(e.moveCount*n,e.duration*n,i,i.invert(),r)}},D=class{apd;back;constructor(e,t){this.apd=e,this.back=t}},xn=class extends et{move;moveDuration;back;st;root;i;dur;goalIndex;goalDuration;kpuzzle;algOrAlgNode;apd;constructor(e,t,r){super(),this.kpuzzle=e,this.algOrAlgNode=t,this.apd=r,this.i=-1,this.dur=-1,this.goalIndex=-1,this.goalDuration=-1,this.move=void 0,this.back=!1,this.moveDuration=0,this.st=this.kpuzzle.identityTransformation(),this.root=new D(this.apd,!1)}moveByIndex(e){return this.i>=0&&this.i===e?this.move!==void 0:this.dosearch(e,1/0)}moveByDuration(e){return this.dur>=0&&this.dur<e&&this.dur+this.moveDuration>=e?this.move!==void 0:this.dosearch(1/0,e)}dosearch(e,t){return this.goalIndex=e,this.goalDuration=t,this.i=0,this.dur=0,this.move=void 0,this.moveDuration=0,this.back=!1,this.st=this.kpuzzle.identityTransformation(),this.algOrAlgNode.is(j)?this.traverseAlg(this.algOrAlgNode,this.root):this.traverseAlgNode(this.algOrAlgNode,this.root)}traverseAlg(e,t){if(!this.firstcheck(t))return!1;let r=t.back?e.experimentalNumChildAlgNodes()-1:0;for(const n of Dr(e.childAlgNodes(),t.back?$.Backwards:$.Forwards)){if(this.traverseAlgNode(n,new D(t.apd.children[r],t.back)))return!0;r+=t.back?-1:1}return!1}traverseGrouping(e,t){if(!this.firstcheck(t))return!1;const r=this.domult(t,e.amount);return this.traverseAlg(e.alg,new D(t.apd.children[0],r))}traverseMove(e,t){return this.firstcheck(t)?(this.move=e,this.moveDuration=t.apd.duration,this.back=t.back,!0):!1}traverseCommutator(e,t){if(!this.firstcheck(t))return!1;const r=this.domult(t,1);return r?this.traverseAlg(e.B,new D(t.apd.children[2],!r))||this.traverseAlg(e.A,new D(t.apd.children[1],!r))||this.traverseAlg(e.B,new D(t.apd.children[2],r))||this.traverseAlg(e.A,new D(t.apd.children[1],r)):this.traverseAlg(e.A,new D(t.apd.children[1],r))||this.traverseAlg(e.B,new D(t.apd.children[2],r))||this.traverseAlg(e.A,new D(t.apd.children[1],!r))||this.traverseAlg(e.B,new D(t.apd.children[2],!r))}traverseConjugate(e,t){if(!this.firstcheck(t))return!1;const r=this.domult(t,1);return r?this.traverseAlg(e.A,new D(t.apd.children[1],!r))||this.traverseAlg(e.B,new D(t.apd.children[2],r))||this.traverseAlg(e.A,new D(t.apd.children[1],r)):this.traverseAlg(e.A,new D(t.apd.children[1],r))||this.traverseAlg(e.B,new D(t.apd.children[2],r))||this.traverseAlg(e.A,new D(t.apd.children[1],!r))}traversePause(e,t){return this.firstcheck(t)?(this.move=e,this.moveDuration=t.apd.duration,this.back=t.back,!0):!1}traverseNewline(e,t){return!1}traverseLineComment(e,t){return!1}firstcheck(e){return e.apd.moveCount+this.i<=this.goalIndex&&e.apd.duration+this.dur<this.goalDuration?this.keepgoing(e):!0}domult(e,t){let r=e.back;if(t===0)return r;t<0&&(r=!r,t=-t);const n=e.apd.children[0],i=Math.min(Math.floor((this.goalIndex-this.i)/n.moveCount),Math.ceil((this.goalDuration-this.dur)/n.duration-1));return i>0&&this.keepgoing(new D(n,r),i),r}keepgoing(e,t=1){return this.i+=t*e.apd.moveCount,this.dur+=t*e.apd.duration,t!==1?e.back?this.st=this.st.applyTransformation(e.apd.backward.selfMultiply(t)):this.st=this.st.applyTransformation(e.apd.forward.selfMultiply(t)):e.back?this.st=this.st.applyTransformation(e.apd.backward):this.st=this.st.applyTransformation(e.apd.forward),!1}},bn=16;function Tn(e,t){const r=new dt,n=new dt;for(const i of e.childAlgNodes())n.push(i),n.experimentalNumAlgNodes()>=t&&(r.push(new Pe(n.toAlg())),n.reset());return r.push(new Pe(n.toAlg())),r.toAlg()}var Sn=class extends re{traverseAlg(e){const t=e.experimentalNumChildAlgNodes();return t<bn?e:Tn(e,Math.ceil(Math.sqrt(t)))}traverseGrouping(e){return new Pe(this.traverseAlg(e.alg),e.amount)}traverseMove(e){return e}traverseCommutator(e){return new lt(this.traverseAlg(e.A),this.traverseAlg(e.B))}traverseConjugate(e){return new lt(this.traverseAlg(e.A),this.traverseAlg(e.B))}traversePause(e){return e}traverseNewline(e){return e}traverseLineComment(e){return e}},zn=W(Sn),pt=class{decoration;walker;kpuzzle;constructor(e,t){this.kpuzzle=e;const r=new Mn(this.kpuzzle),n=zn(t);this.decoration=r.traverseAlg(n),this.walker=new xn(this.kpuzzle,n,this.decoration)}getAnimLeaf(e){if(this.walker.moveByIndex(e)){if(!this.walker.move)throw new Error("`this.walker.mv` missing");const t=this.walker.move;return this.walker.back?t.invert():t}return null}indexToMoveStartTimestamp(e){if(this.walker.moveByIndex(e)||this.walker.i===e)return this.walker.dur;throw new Error(`Out of algorithm: index ${e}`)}indexToMovesInProgress(e){if(this.walker.moveByIndex(e)||this.walker.i===e)return this.walker.dur;throw new Error(`Out of algorithm: index ${e}`)}patternAtIndex(e,t){return this.walker.moveByIndex(e),(t??this.kpuzzle.defaultPattern()).applyTransformation(this.walker.st)}transformationAtIndex(e){return this.walker.moveByIndex(e),this.walker.st}numAnimatedLeaves(){return this.decoration.moveCount}timestampToIndex(e){return this.walker.moveByDuration(e),this.walker.i}algDuration(){return this.decoration.duration}moveDuration(e){return this.walker.moveByIndex(e),this.walker.moveDuration}},An=class extends x{getDefaultValue(){return"auto"}},ke="http://www.w3.org/2000/svg",gt="data-copy-id",ft=0;function In(){return ft+=1,`svg${ft.toString()}`}var kn={dim:{white:"#dddddd",orange:"#884400",limegreen:"#008800",red:"#660000","rgb(34, 102, 255)":"#000088",yellow:"#888800","rgb(102, 0, 153)":"rgb(50, 0, 76)",purple:"#3f003f"},oriented:"#44ddcc",ignored:"#555555",invisible:"#00000000"},Gt=class{wrapperElement;svgElement;gradientDefs;originalColors={};gradients={};svgID;kpuzzle;showUnknownOrientations=!1;constructor(e,t,r,n=!1){if(this.kpuzzle=e,this.showUnknownOrientations=n,!t)throw new Error(`No SVG definition for puzzle type: ${e.name()}`);this.svgID=In(),this.wrapperElement=document.createElement("div"),this.wrapperElement.classList.add("svg-wrapper"),this.wrapperElement.innerHTML=t;const i=this.wrapperElement.querySelector("svg");if(!i)throw new Error("Could not get SVG element");if(this.svgElement=i,ke!==i.namespaceURI)throw new Error("Unexpected XML namespace");i.style.maxWidth="100%",i.style.maxHeight="100%",this.gradientDefs=document.createElementNS(ke,"defs"),i.insertBefore(this.gradientDefs,i.firstChild);for(const s of e.definition.orbits)for(let a=0;a<s.numPieces;a++)for(let o=0;o<s.numOrientations;o++){const l=this.elementID(s.orbitName,a,o),c=this.elementByID(l);let m=c?.style.fill;r?(()=>{const h=r.orbits;if(!h)return;const f=h[s.orbitName];if(!f)return;const w=f.pieces[a];if(!w)return;const A=w.facelets[o];if(!A)return;const N=typeof A=="string"?A:A?.mask,y=kn[N];typeof y=="string"?m=y:y&&(m=y[m])})():m=c?.style.fill,this.originalColors[l]=m,this.gradients[l]=this.newGradient(l,m),this.gradientDefs.appendChild(this.gradients[l]),c?.setAttribute("style",`fill: url(#grad-${this.svgID}-${l})`)}for(const s of Array.from(i.querySelectorAll(`[${gt}]`))){const a=s.getAttribute(gt);s.setAttribute("style",`fill: url(#grad-${this.svgID}-${a})`)}this.showUnknownOrientations&&this.drawPattern(this.kpuzzle.defaultPattern())}drawPattern(e,t,r){this.draw(e,t,r)}draw(e,t,r){const n=t?.experimentalToTransformation();if(!e)throw new Error("Distinguishable pieces are not handled for SVG yet!");for(const i of e.kpuzzle.definition.orbits){const s=e.patternData[i.orbitName],a=n?n.transformationData[i.orbitName]:null;for(let o=0;o<i.numPieces;o++)for(let l=0;l<i.numOrientations;l++){const c=this.elementID(i.orbitName,o,l),m=this.elementID(i.orbitName,s.pieces[o],(i.numOrientations-s.orientation[o]+l)%i.numOrientations);let h=!1;if(a){const f=this.elementID(i.orbitName,a.permutation[o],(i.numOrientations-a.orientationDelta[o]+l)%i.numOrientations);m===f&&(h=!0),r=r||0;const w=100*(1-r*r*(2-r*r));this.gradients[c].children[0].setAttribute("stop-color",this.originalColors[m]),this.gradients[c].children[0].setAttribute("offset",`${Math.max(w-5,0)}%`),this.gradients[c].children[1].setAttribute("offset",`${Math.max(w-5,0)}%`),this.gradients[c].children[2].setAttribute("offset",`${w}%`),this.gradients[c].children[3].setAttribute("offset",`${w}%`),this.gradients[c].children[3].setAttribute("stop-color",this.originalColors[f])}else h=!0;h&&(this.showUnknownOrientations&&s.orientationMod?.[o]===1?(this.gradients[c].children[0].setAttribute("stop-color","#000"),this.gradients[c].children[0].setAttribute("offset","5%"),this.gradients[c].children[1].setAttribute("offset","5%"),this.gradients[c].children[2].setAttribute("offset","20%"),this.gradients[c].children[3].setAttribute("offset","20%"),this.gradients[c].children[3].setAttribute("stop-color",this.originalColors[m])):(this.gradients[c].children[0].setAttribute("stop-color",this.originalColors[m]),this.gradients[c].children[0].setAttribute("offset","100%"),this.gradients[c].children[1].setAttribute("offset","100%"),this.gradients[c].children[2].setAttribute("offset","100%"),this.gradients[c].children[3].setAttribute("offset","100%")))}}}newGradient(e,t){const r=document.createElementNS(ke,"radialGradient");r.setAttribute("id",`grad-${this.svgID}-${e}`),r.setAttribute("r","70.7107%");const n=[{offset:0,color:t},{offset:0,color:"black"},{offset:0,color:"black"},{offset:0,color:t}];for(const i of n){const s=document.createElementNS(ke,"stop");s.setAttribute("offset",`${i.offset}%`),s.setAttribute("stop-color",i.color),s.setAttribute("stop-opacity","1"),r.appendChild(s)}return r}elementID(e,t,r){return`${e}-l${t}-o${r}`}elementByID(e){return this.wrapperElement.querySelector(`#${e}`)}},Me=class{#e=null;elem;prefix;validSuffixes;constructor(e,t,r){this.elem=e,this.prefix=t,this.validSuffixes=r}clearValue(){this.#e&&this.elem.contentWrapper.classList.remove(this.#e),this.#e=null}setValue(e){if(!this.validSuffixes.includes(e))throw new Error(`Invalid suffix: ${e}`);const t=`${this.prefix}${e}`,r=this.#e!==t;return r&&(this.clearValue(),this.elem.contentWrapper.classList.add(t),this.#e=t),r}};function Ge(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(e[r]!==t[r])return!1;return!0}function vt(e,t,r){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!r(e[n],t[n]))return!1;return!0}function Xe(e,t,r){return Lr(e,r-t,t)}var O={Forwards:1,Paused:0,Backwards:-1};var X={Move:"move",EntireTimeline:"entire-timeline"},Ln=class{catchingUp=!1;pendingFrame=!1;tempoScale=1;model;constructor(e){this.model=e,e.tempoScale.addFreshListener(t=>{this.tempoScale=t})}scheduler=new ae(this.animFrame.bind(this));start(){this.catchingUp||(this.lastTimestamp=performance.now()),this.catchingUp=!0,this.pendingFrame=!0,this.scheduler.requestAnimFrame()}stop(){this.catchingUp=!1,this.scheduler.cancelAnimFrame()}catchUpMs=500;lastTimestamp=0;animFrame(e){this.scheduler.requestAnimFrame();const t=this.tempoScale*(e-this.lastTimestamp)/this.catchUpMs;this.lastTimestamp=e,this.model.catchUpMove.set((async()=>{const r=await this.model.catchUpMove.get();if(r.move===null)return r;const n=r.amount+t;return n>=1?(this.pendingFrame=!0,this.stop(),this.model.timestampRequest.set("end"),{move:null,amount:0}):(this.pendingFrame=!1,{move:r.move,amount:n})})())}},Dn=class{playing=!1;direction=O.Forwards;catchUpHelper;model;lastDatestamp=0;lastTimestampPromise;scheduler=new ae(this.animFrame.bind(this));delegate;constructor(e,t){this.delegate=t,this.model=e,this.lastTimestampPromise=this.#e(),this.model.playingInfo.addFreshListener(this.onPlayingProp.bind(this)),this.catchUpHelper=new Ln(this.model),this.model.catchUpMove.addFreshListener(this.onCatchUpMoveProp.bind(this))}async onPlayingProp(e){e.playing!==this.playing&&(e.playing?this.play(e):this.pause())}async onCatchUpMoveProp(e){const t=e.move!==null;t!==this.catchUpHelper.catchingUp&&(t?this.catchUpHelper.start():this.catchUpHelper.stop()),this.scheduler.requestAnimFrame()}async#e(){return(await this.model.detailedTimelineInfo.get()).timestamp}jumpToStart(e){this.model.timestampRequest.set("start"),this.pause(),e?.flash&&this.delegate.flash()}jumpToEnd(e){this.model.timestampRequest.set("end"),this.pause(),e?.flash&&this.delegate.flash()}playPause(){this.playing?this.pause():this.play()}play(e){(async()=>{const t=e?.direction??O.Forwards,r=await this.model.coarseTimelineInfo.get();(e?.autoSkipToOtherEndIfStartingAtBoundary??!0)&&(t===O.Forwards&&r.atEnd&&(this.model.timestampRequest.set("start"),this.delegate.flash()),t===O.Backwards&&r.atStart&&(this.model.timestampRequest.set("end"),this.delegate.flash())),this.model.playingInfo.set({playing:!0,direction:t,untilBoundary:e?.untilBoundary??X.EntireTimeline,loop:e?.loop??!1}),this.playing=!0,this.lastDatestamp=performance.now(),this.lastTimestampPromise=this.#e(),this.scheduler.requestAnimFrame()})()}pause(){this.playing=!1,this.scheduler.cancelAnimFrame(),this.model.playingInfo.set({playing:!1,untilBoundary:X.EntireTimeline})}#t=new Re;async animFrame(e){this.playing&&this.scheduler.requestAnimFrame();const t=this.lastDatestamp,r=await this.#t.queue(Promise.all([this.model.playingInfo.get(),this.lastTimestampPromise,this.model.timeRange.get(),this.model.tempoScale.get(),this.model.currentMoveInfo.get()])),[n,i,s,a,o]=r;if(!n.playing){this.playing=!1;return}let l=o.earliestEnd;(o.currentMoves.length===0||n.untilBoundary===X.EntireTimeline)&&(l=s.end);let c=o.latestStart;(o.currentMoves.length===0||n.untilBoundary===X.EntireTimeline)&&(c=s.start);let m=(e-t)*this.direction*a;m=Math.max(m,1),m*=n.direction;let h=i+m,f=null;h>=l?n.loop?h=Xe(h,s.start,s.end):(h===s.end?f="end":h=l,this.playing=!1,this.model.playingInfo.set({playing:!1})):h<=c&&(n.loop?h=Xe(h,s.start,s.end):(h===s.start?f="start":h=c,this.playing=!1,this.model.playingInfo.set({playing:!1}))),this.lastDatestamp=e,this.lastTimestampPromise=Promise.resolve(h),this.model.timestampRequest.set(f??h)}},Cn=class{animationController;model;constructor(e,t){this.model=e,this.animationController=new Dn(e,t)}jumpToStart(e){this.animationController.jumpToStart(e)}jumpToEnd(e){this.animationController.jumpToEnd(e)}togglePlay(e){typeof e>"u"&&this.animationController.playPause(),e?this.animationController.play():this.animationController.pause()}async visitTwizzleLink(){const e=document.createElement("a");e.href=await this.model.twizzleLink(),e.target="_blank",e.click()}},En={"bottom-row":!0,none:!0},Pn=class extends x{getDefaultValue(){return"auto"}},rt=new V;rt.replaceSync(`
:host {
  width: 384px;
  height: 256px;
  display: grid;
}

.wrapper {
  width: 100%;
  height: 100%;
  display: grid;
  overflow: hidden;
}

.wrapper > * {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.wrapper.back-view-side-by-side {
  grid-template-columns: 1fr 1fr;
}

.wrapper.back-view-top-right {
  grid-template-columns: 3fr 1fr;
  grid-template-rows: 1fr 3fr;
}

.wrapper.back-view-top-right > :nth-child(1) {
  grid-row: 1 / 3;
  grid-column: 1 / 3;
}

.wrapper.back-view-top-right > :nth-child(2) {
  grid-row: 1 / 2;
  grid-column: 2 / 3;
}
`);var Xt=new V;Xt.replaceSync(`
:host {
  width: 384px;
  height: 256px;
  display: grid;
}

.wrapper {
  width: 100%;
  height: 100%;
  display: grid;
  overflow: hidden;
}

.svg-wrapper,
twisty-2d-svg,
svg {
  width: 100%;
  height: 100%;
  display: grid;
  min-height: 0;
}

svg {
  animation: fade-in 0.25s ease-in;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.hint-facelets-none .hint-facelet {
  display: none;
}
`);var $t=class extends B{svgWrapper;scheduler=new ae(this.render.bind(this));#e=null;model;kpuzzle;svgSource;options;puzzleLoader;constructor(e,t,r,n,i){super(),this.model=e,this.kpuzzle=t,this.svgSource=r,this.options=n,this.addCSS(Xt),this.resetSVG(),this.#t.addListener(this.model.puzzleID,s=>{i?.id!==s&&this.disconnect()}),this.#t.addListener(this.model.twistySceneModel.hintFacelet,s=>{this.setHintFacelet(s)}),this.#t.addListener(this.model.legacyPosition,this.onPositionChange.bind(this)),this.options?.experimentalStickeringMask&&this.experimentalSetStickeringMask(this.options.experimentalStickeringMask)}#t=new we;disconnect(){this.#t.disconnect()}onPositionChange(e){try{if(e.movesInProgress.length>0){const t=e.movesInProgress[0].move;let r=t;e.movesInProgress[0].direction===O.Backwards&&(r=t.invert());const n=e.pattern.applyMove(r);this.svgWrapper?.draw(e.pattern,n,e.movesInProgress[0].fraction)}else this.svgWrapper?.draw(e.pattern),this.#e=e}catch(t){console.warn("Bad position (this doesn't necessarily mean something is wrong). Pre-emptively disconnecting:",this.puzzleLoader?.id,t),this.disconnect()}}scheduleRender(){this.scheduler.requestAnimFrame()}experimentalSetStickeringMask(e){this.resetSVG(e)}resetSVG(e){this.svgWrapper&&this.removeElement(this.svgWrapper.wrapperElement),this.kpuzzle&&(this.svgWrapper=new Gt(this.kpuzzle,this.svgSource,e),this.addElement(this.svgWrapper.wrapperElement),this.#e&&this.onPositionChange(this.#e))}hintFaceletsClassListManager=new Me(this,"hint-facelets-",Object.keys(Hr));setHintFacelet(e){this.hintFaceletsClassListManager.setValue(e==="auto"?"floating":e)}render(){}};P.define("twisty-2d-puzzle",$t);var Nn=class{model;schedulable;puzzleLoader;effectiveVisualization;constructor(e,t,r,n){this.model=e,this.schedulable=t,this.puzzleLoader=r,this.effectiveVisualization=n,this.twisty2DPuzzle(),this.#e.addListener(this.model.twistySceneModel.stickeringMask,async i=>{(await this.twisty2DPuzzle()).experimentalSetStickeringMask(i)})}#e=new we;disconnect(){this.#e.disconnect()}scheduleRender(){}#t=null;async twisty2DPuzzle(){return this.#t??=(async()=>{const e=this.effectiveVisualization==="experimental-2D-LL-face"?this.puzzleLoader.llFaceSVG():this.effectiveVisualization==="experimental-2D-LL"?this.puzzleLoader.llSVG():this.puzzleLoader.svg();return new $t(this.model,await this.puzzleLoader.kpuzzle(),await e,{},this.puzzleLoader)})()}},Zt=class extends B{#e=new we;disconnect(){this.#e.disconnect()}model;effectiveVisualization;constructor(e,t){super(),this.model=e,this.effectiveVisualization=t}async connectedCallback(){this.addCSS(rt),this.model&&this.#e.addListener(this.model.twistyPlayerModel.puzzleLoader,this.onPuzzleLoader.bind(this))}#t;async scene(){return this.#t??=(async()=>new(await q).ThreeScene)()}scheduleRender(){this.#r?.scheduleRender()}#r;currentTwisty2DPuzzleWrapper(){return this.#r}async setCurrentTwisty2DPuzzleWrapper(e){const t=this.#r;this.#r=e,t?.disconnect();const r=e.twisty2DPuzzle();this.contentWrapper.textContent="",this.addElement(await r)}async onPuzzleLoader(e){this.#r?.disconnect();const t=new Nn(this.model.twistyPlayerModel,this,e,this.effectiveVisualization);this.setCurrentTwisty2DPuzzleWrapper(t)}};P.define("twisty-2d-scene-wrapper",Zt);var Kt=class{#e;reject;promise;constructor(){this.promise=new Promise((e,t)=>{this.#e=e,this.reject=t})}handleNewValue(e){this.#e(e)}},Jt=class extends EventTarget{model;schedulable;puzzleLoader;visualizationStrategy;constructor(e,t,r,n){super(),this.model=e,this.schedulable=t,this.puzzleLoader=r,this.visualizationStrategy=n,this.twisty3DPuzzle(),this.#e.addListener(this.model.puzzleLoader,i=>{this.puzzleLoader.id!==i.id&&this.disconnect()}),this.#e.addListener(this.model.legacyPosition,async i=>{try{(await this.twisty3DPuzzle()).onPositionChange(i),this.scheduleRender()}catch{this.disconnect()}}),this.#e.addListener(this.model.twistySceneModel.hintFacelet,async i=>{(await this.twisty3DPuzzle()).experimentalUpdateOptions({hintFacelets:i==="auto"?"floating":i}),this.scheduleRender()}),this.#e.addListener(this.model.twistySceneModel.foundationDisplay,async i=>{(await this.twisty3DPuzzle()).experimentalUpdateOptions({showFoundation:i!=="none"}),this.scheduleRender()}),this.#e.addListener(this.model.twistySceneModel.stickeringMask,async i=>{(await this.twisty3DPuzzle()).setStickeringMask(i),this.scheduleRender()}),this.#e.addListener(this.model.twistySceneModel.faceletScale,async i=>{(await this.twisty3DPuzzle()).experimentalUpdateOptions({faceletScale:i}),this.scheduleRender()}),this.#e.addListener(this.model.twistySceneModel.hintFaceletsElevation,async i=>{(await this.twisty3DPuzzle()).experimentalUpdateOptions({hintFaceletsElevation:i}),this.scheduleRender()}),this.#e.addMultiListener3([this.model.twistySceneModel.stickeringMask,this.model.twistySceneModel.foundationStickerSprite,this.model.twistySceneModel.hintStickerSprite],async i=>{"experimentalUpdateTexture"in await this.twisty3DPuzzle()&&((await this.twisty3DPuzzle()).experimentalUpdateTexture(i[0].specialBehaviour==="picture",i[1],i[2]),this.scheduleRender())})}#e=new we;disconnect(){this.#e.disconnect()}scheduleRender(){this.schedulable.scheduleRender(),this.dispatchEvent(new CustomEvent("render-scheduled"))}#t=null;async twisty3DPuzzle(){return this.#t??=(async()=>{if(this.puzzleLoader.id==="3x3x3"&&this.visualizationStrategy==="Cube3D"){const[e,t,r,n,i,s]=await Promise.all([this.model.twistySceneModel.foundationStickerSprite.get(),this.model.twistySceneModel.hintStickerSprite.get(),this.model.twistySceneModel.stickeringMask.get(),this.model.twistySceneModel.initialHintFaceletsAnimation.get(),this.model.twistySceneModel.faceletScale.get(),this.model.twistySceneModel.hintFaceletsElevation.get()]);return(await q).cube3DShim(()=>this.schedulable.scheduleRender(),{foundationSprite:e,hintSprite:t,experimentalStickeringMask:r,initialHintFaceletsAnimation:n,faceletScale:i,hintFaceletsElevation:s})}else{const[e,t,r,n]=await Promise.all([this.model.twistySceneModel.hintFacelet.get(),this.model.twistySceneModel.foundationStickerSprite.get(),this.model.twistySceneModel.hintStickerSprite.get(),this.model.twistySceneModel.faceletScale.get()]),i=(await q).pg3dShim(()=>this.schedulable.scheduleRender(),this.puzzleLoader,e==="auto"?"floating":e,n,this.puzzleLoader.id==="kilominx");return i.then(s=>s.experimentalUpdateTexture(!0,t??void 0,r??void 0)),i}})()}async raycastMove(e,t){const r=await this.twisty3DPuzzle();if(!("experimentalGetControlTargets"in r)){console.info("not PG3D! skipping raycast");return}const n=r.experimentalGetControlTargets(),[i,s]=await Promise.all([e,this.model.twistySceneModel.movePressCancelOptions.get()]),a=i.intersectObjects(n);if(a.length>0){const o=r.getClosestMoveToAxis(a[0].point,t);o?this.model.experimentalAddMove(o.move,{cancel:s}):console.info("Skipping move!")}}},$e=class extends B{#e=new Me(this,"back-view-",["auto","none","side-by-side","top-right"]);#t=new we;disconnect(){this.#t.disconnect()}model;constructor(e){super(),this.model=e}async connectedCallback(){this.addCSS(rt);const e=new Ye(this.model,this);this.addVantage(e),this.model&&(this.#t.addMultiListener([this.model.puzzleLoader,this.model.visualizationStrategy],this.onPuzzle.bind(this)),this.#t.addListener(this.model.backView,this.setBackView.bind(this))),this.scheduleRender()}#r=null;setBackView(e){const t=["side-by-side","top-right"].includes(e),r=this.#r!==null;this.#e.setValue(e),t?r||(this.#r=new Ye(this.model,this,{backView:!0}),this.addVantage(this.#r),this.scheduleRender()):this.#r&&(this.removeVantage(this.#r),this.#r=null)}async onPress(e){const t=this.#i;if(!t){console.info("no wrapper; skipping scene wrapper press!");return}const r=(async()=>{const[n,{ThreeRaycaster:i,ThreeVector2:s}]=await Promise.all([e.detail.cameraPromise,(async()=>{const{ThreeRaycaster:l,ThreeVector2:c}=await q;return{ThreeRaycaster:l,ThreeVector2:c}})()]),a=new i,o=new s(e.detail.pressInfo.normalizedX,e.detail.pressInfo.normalizedY);return a.setFromCamera(o,n),a})();await t.raycastMove(r,{invert:!e.detail.pressInfo.rightClick,depth:e.detail.pressInfo.keys.ctrlOrMetaKey?"rotation":e.detail.pressInfo.keys.shiftKey?"secondSlice":"none"})}#n;async scene(){return this.#n??=(async()=>new(await q).ThreeScene)()}#s=new Set;addVantage(e){e.addEventListener("press",this.onPress.bind(this)),this.#s.add(e),this.contentWrapper.appendChild(e)}removeVantage(e){this.#s.delete(e),e.remove(),e.disconnect(),this.#i?.disconnect()}experimentalVantages(){return this.#s.values()}scheduleRender(){for(const e of this.#s)e.scheduleRender()}#i=null;async setCurrentTwisty3DPuzzleWrapper(e,t){const r=this.#i;try{this.#i=t,r?.disconnect(),e.add(await t.twisty3DPuzzle())}finally{r&&e.remove(await r.twisty3DPuzzle())}this.#a.handleNewValue(t)}#a=new Kt;async experimentalTwisty3DPuzzleWrapper(){return this.#i||this.#a.promise}#o=new Re;async onPuzzle(e){if(e[1]==="2D")return;this.#i?.disconnect();const[t,r]=await this.#o.queue(Promise.all([this.scene(),new Jt(this.model,this,e[0],e[1])]));this.setCurrentTwisty3DPuzzleWrapper(t,r)}};P.define("twisty-3d-scene-wrapper",$e);var Z=typeof document>"u"?null:document,Rn=Z?.fullscreenEnabled||!!Z?.webkitFullscreenEnabled;function Fn(){return document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen()}function wt(){return document.fullscreenElement?document.fullscreenElement:document.webkitFullscreenElement??null}function On(e){return e.requestFullscreen?e.requestFullscreen():e.webkitRequestFullscreen()}var jn=["skip-to-start","skip-to-end","step-forward","step-backward","pause","play","enter-fullscreen","exit-fullscreen","twizzle-tw"],Vn=class extends b{derive(e){return{fullscreen:{enabled:Rn,icon:document.fullscreenElement===null?"enter-fullscreen":"exit-fullscreen",title:"Enter fullscreen"},"jump-to-start":{enabled:!e.coarseTimelineInfo.atStart,icon:"skip-to-start",title:"Restart"},"play-step-backwards":{enabled:!e.coarseTimelineInfo.atStart,icon:"step-backward",title:"Step backward"},"play-pause":{enabled:!(e.coarseTimelineInfo.atStart&&e.coarseTimelineInfo.atEnd),icon:e.coarseTimelineInfo.playing?"pause":"play",title:e.coarseTimelineInfo.playing?"Pause":"Play"},"play-step":{enabled:!e.coarseTimelineInfo.atEnd,icon:"step-forward",title:"Step forward"},"jump-to-end":{enabled:!e.coarseTimelineInfo.atEnd,icon:"skip-to-end",title:"Skip to End"},"twizzle-link":{enabled:!0,icon:"twizzle-tw",title:"View at Twizzle",hidden:e.viewerLink==="none"}}}},er=new V;er.replaceSync(`
:host {
  width: 384px;
  height: 24px;
  display: grid;
}

.wrapper {
  width: 100%;
  height: 100%;
  display: grid;
  overflow: hidden;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.wrapper {
  grid-auto-flow: column;
}

.viewer-link-none .twizzle-link-button {
  display: none;
}

.wrapper twisty-button,
.wrapper twisty-control-button {
  width: inherit;
  height: inherit;
}
`);var tr=new V;tr.replaceSync(`
:host:not([hidden]) {
  display: grid;
}

:host {
  width: 48px;
  height: 24px;
}

.wrapper {
  width: 100%;
  height: 100%;
}

button {
  width: 100%;
  height: 100%;
  border: none;
  
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;

  background-color: rgba(196, 196, 196, 0.75);
}

button:enabled {
  background-color: rgba(196, 196, 196, 0.75)
}

.dark-mode button:enabled {
  background-color: #88888888;
}

button:disabled {
  background-color: rgba(0, 0, 0, 0.4);
  opacity: 0.25;
  pointer-events: none;
}

.dark-mode button:disabled {
  background-color: #ffffff44;
}

button:enabled:hover {
  background-color: rgba(255, 255, 255, 0.75);
  box-shadow: 0 0 1em rgba(0, 0, 0, 0.25);
  cursor: pointer;
}

/* TODO: fullscreen icons have too much padding?? */
.svg-skip-to-start button,
button.svg-skip-to-start {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNTg0IiBoZWlnaHQ9IjM1ODQiIHZpZXdCb3g9IjAgMCAzNTg0IDM1ODQiPjxwYXRoIGQ9Ik0yNjQzIDEwMzdxMTktMTkgMzItMTN0MTMgMzJ2MTQ3MnEwIDI2LTEzIDMydC0zMi0xM2wtNzEwLTcxMHEtOS05LTEzLTE5djcxMHEwIDI2LTEzIDMydC0zMi0xM2wtNzEwLTcxMHEtOS05LTEzLTE5djY3OHEwIDI2LTE5IDQ1dC00NSAxOUg5NjBxLTI2IDAtNDUtMTl0LTE5LTQ1VjEwODhxMC0yNiAxOS00NXQ0NS0xOWgxMjhxMjYgMCA0NSAxOXQxOSA0NXY2NzhxNC0xMSAxMy0xOWw3MTAtNzEwcTE5LTE5IDMyLTEzdDEzIDMydjcxMHE0LTExIDEzLTE5eiIvPjwvc3ZnPg==");
}

.svg-skip-to-end button,
button.svg-skip-to-end {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNTg0IiBoZWlnaHQ9IjM1ODQiIHZpZXdCb3g9IjAgMCAzNTg0IDM1ODQiPjxwYXRoIGQ9Ik05NDEgMjU0N3EtMTkgMTktMzIgMTN0LTEzLTMyVjEwNTZxMC0yNiAxMy0zMnQzMiAxM2w3MTAgNzEwcTggOCAxMyAxOXYtNzEwcTAtMjYgMTMtMzJ0MzIgMTNsNzEwIDcxMHE4IDggMTMgMTl2LTY3OHEwLTI2IDE5LTQ1dDQ1LTE5aDEyOHEyNiAwIDQ1IDE5dDE5IDQ1djE0MDhxMCAyNi0xOSA0NXQtNDUgMTloLTEyOHEtMjYgMC00NS0xOXQtMTktNDV2LTY3OHEtNSAxMC0xMyAxOWwtNzEwIDcxMHEtMTkgMTktMzIgMTN0LTEzLTMydi03MTBxLTUgMTAtMTMgMTl6Ii8+PC9zdmc+");
}

.svg-step-forward button,
button.svg-step-forward {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNTg0IiBoZWlnaHQ9IjM1ODQiIHZpZXdCb3g9IjAgMCAzNTg0IDM1ODQiPjxwYXRoIGQ9Ik0yNjg4IDE1NjhxMCAyNi0xOSA0NWwtNTEyIDUxMnEtMTkgMTktNDUgMTl0LTQ1LTE5cS0xOS0xOS0xOS00NXYtMjU2aC0yMjRxLTk4IDAtMTc1LjUgNnQtMTU0IDIxLjVxLTc2LjUgMTUuNS0xMzMgNDIuNXQtMTA1LjUgNjkuNXEtNDkgNDIuNS04MCAxMDF0LTQ4LjUgMTM4LjVxLTE3LjUgODAtMTcuNSAxODEgMCA1NSA1IDEyMyAwIDYgMi41IDIzLjV0Mi41IDI2LjVxMCAxNS04LjUgMjV0LTIzLjUgMTBxLTE2IDAtMjgtMTctNy05LTEzLTIydC0xMy41LTMwcS03LjUtMTctMTAuNS0yNC0xMjctMjg1LTEyNy00NTEgMC0xOTkgNTMtMzMzIDE2Mi00MDMgODc1LTQwM2gyMjR2LTI1NnEwLTI2IDE5LTQ1dDQ1LTE5cTI2IDAgNDUgMTlsNTEyIDUxMnExOSAxOSAxOSA0NXoiLz48L3N2Zz4=");
}

.svg-step-backward button,
button.svg-step-backward {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNTg0IiBoZWlnaHQ9IjM1ODQiIHZpZXdCb3g9IjAgMCAzNTg0IDM1ODQiPjxwYXRoIGQ9Ik0yNjg4IDIwNDhxMCAxNjYtMTI3IDQ1MS0zIDctMTAuNSAyNHQtMTMuNSAzMHEtNiAxMy0xMyAyMi0xMiAxNy0yOCAxNy0xNSAwLTIzLjUtMTB0LTguNS0yNXEwLTkgMi41LTI2LjV0Mi41LTIzLjVxNS02OCA1LTEyMyAwLTEwMS0xNy41LTE4MXQtNDguNS0xMzguNXEtMzEtNTguNS04MC0xMDF0LTEwNS41LTY5LjVxLTU2LjUtMjctMTMzLTQyLjV0LTE1NC0yMS41cS03Ny41LTYtMTc1LjUtNmgtMjI0djI1NnEwIDI2LTE5IDQ1dC00NSAxOXEtMjYgMC00NS0xOWwtNTEyLTUxMnEtMTktMTktMTktNDV0MTktNDVsNTEyLTUxMnExOS0xOSA0NS0xOXQ0NSAxOXExOSAxOSAxOSA0NXYyNTZoMjI0cTcxMyAwIDg3NSA0MDMgNTMgMTM0IDUzIDMzM3oiLz48L3N2Zz4=");
}

.svg-pause button,
button.svg-pause {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNTg0IiBoZWlnaHQ9IjM1ODQiIHZpZXdCb3g9IjAgMCAzNTg0IDM1ODQiPjxwYXRoIGQ9Ik0yNTYwIDEwODh2MTQwOHEwIDI2LTE5IDQ1dC00NSAxOWgtNTEycS0yNiAwLTQ1LTE5dC0xOS00NVYxMDg4cTAtMjYgMTktNDV0NDUtMTloNTEycTI2IDAgNDUgMTl0MTkgNDV6bS04OTYgMHYxNDA4cTAgMjYtMTkgNDV0LTQ1IDE5aC01MTJxLTI2IDAtNDUtMTl0LTE5LTQ1VjEwODhxMC0yNiAxOS00NXQ0NS0xOWg1MTJxMjYgMCA0NSAxOXQxOSA0NXoiLz48L3N2Zz4=");
}

.svg-play button,
button.svg-play {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNTg0IiBoZWlnaHQ9IjM1ODQiIHZpZXdCb3g9IjAgMCAzNTg0IDM1ODQiPjxwYXRoIGQ9Ik0yNDcyLjUgMTgyM2wtMTMyOCA3MzhxLTIzIDEzLTM5LjUgM3QtMTYuNS0zNlYxMDU2cTAtMjYgMTYuNS0zNnQzOS41IDNsMTMyOCA3MzhxMjMgMTMgMjMgMzF0LTIzIDMxeiIvPjwvc3ZnPg==");
}

.svg-enter-fullscreen button,
button.svg-enter-fullscreen {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAyOCAyOCIgd2lkdGg9IjI4Ij48cGF0aCBkPSJNMiAyaDI0djI0SDJ6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTkgMTZIN3Y1aDV2LTJIOXYtM3ptLTItNGgyVjloM1Y3SDd2NXptMTIgN2gtM3YyaDV2LTVoLTJ2M3pNMTYgN3YyaDN2M2gyVjdoLTV6Ii8+PC9zdmc+");
}

.svg-exit-fullscreen button,
button.svg-exit-fullscreen {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAyOCAyOCIgd2lkdGg9IjI4Ij48cGF0aCBkPSJNMiAyaDI0djI0SDJ6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTcgMThoM3YzaDJ2LTVIN3Yyem0zLThIN3YyaDVWN2gtMnYzem02IDExaDJ2LTNoM3YtMmgtNXY1em0yLTExVjdoLTJ2NWg1di0yaC0zeiIvPjwvc3ZnPg==");
}

.svg-twizzle-tw button,
button.svg-twizzle-tw {
  background-image: url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODY0IiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzk3LjU4MSAxNTEuMTh2NTcuMDg0aC04OS43MDN2MjQwLjM1MmgtNjYuOTU1VjIwOC4yNjRIMTUxLjIydi01Ny4wODNoMjQ2LjM2MXptNTQuMzEgNzEuNjc3bDcuNTEyIDMzLjY5MmMyLjcxOCAxMi4xNiA1LjU4IDI0LjY4IDguNTg0IDM3LjU1NWEyMTgwLjc3NSAyMTgwLjc3NSAwIDAwOS40NDIgMzguODQzIDEyNjYuMyAxMjY2LjMgMCAwMDEwLjA4NiAzNy41NTVjMy43Mi0xMi41OSA3LjM2OC0yNS40NjYgMTAuOTQ1LTM4LjYyOCAzLjU3Ni0xMy4xNjIgNy4wMS0yNi4xMSAxMC4zLTM4Ljg0M2w1Ljc2OS0yMi40NTZjMS4yNDgtNC44ODcgMi40NzItOS43MDUgMy42NzQtMTQuNDU1IDMuMDA0LTExLjg3NSA1LjY1MS0yMi45NjIgNy45NC0zMy4yNjNoNDYuMzU0bDIuMzg0IDEwLjU2M2EyMDAwLjc3IDIwMDAuNzcgMCAwMDMuOTM1IDE2LjgyOGw2LjcxMSAyNy43MWMxLjIxMyA0Ljk1NiAyLjQ1IDkuOTggMy43MDkgMTUuMDczYTMxMTkuNzc3IDMxMTkuNzc3IDAgMDA5Ljg3MSAzOC44NDMgMTI0OS4yMjcgMTI0OS4yMjcgMCAwMDEwLjczIDM4LjYyOCAxOTA3LjYwNSAxOTA3LjYwNSAwIDAwMTAuMzAxLTM3LjU1NSAxMzk3Ljk0IDEzOTcuOTQgMCAwMDkuNjU3LTM4Ljg0M2w0LjQtMTkuMDQ2Yy43MTUtMy4xMyAxLjQyMS02LjIzNiAyLjExOC05LjMyMWw5LjU3Ny00Mi44OGg2Ni41MjZhMjk4OC43MTggMjk4OC43MTggMCAwMS0xOS41MjkgNjYuMzExbC01LjcyOCAxOC40ODJhMzIzNy40NiAzMjM3LjQ2IDAgMDEtMTQuMDE1IDQzLjc1MmMtNi40MzggMTkuNi0xMi43MzMgMzcuNjk4LTE4Ljg4NSA1NC4yOTRsLTMuMzA2IDguODI1Yy00Ljg4NCAxMi44OTgtOS40MzMgMjQuMjYzLTEzLjY0NyAzNC4wOTVoLTQ5Ljc4N2E4NDE3LjI4OSA4NDE3LjI4OSAwIDAxLTIxLjAzMS02NC44MDkgMTI4OC42ODYgMTI4OC42ODYgMCAwMS0xOC44ODUtNjQuODEgMTk3Mi40NDQgMTk3Mi40NDQgMCAwMS0xOC4yNCA2NC44MSAyNTc5LjQxMiAyNTc5LjQxMiAwIDAxLTIwLjM4OCA2NC44MWgtNDkuNzg3Yy00LjY4Mi0xMC45MjYtOS43Mi0yMy43NDMtMTUuMTEtMzguNDUxbC0xLjYyOS00LjQ3Yy01LjI1OC0xNC41MjEtMTAuNjgtMzAuMTkyLTE2LjI2Ni00Ny4wMTRsLTIuNDA0LTcuMjhjLTYuNDM4LTE5LjYtMTMuMDItNDAuMzQ0LTE5Ljc0My02Mi4yMzRhMjk4OC43MDcgMjk4OC43MDcgMCAwMS0xOS41MjktNjYuMzExaDY3LjM4NXoiIGZpbGw9IiM0Mjg1RjQiIGZpbGwtcnVsZT0ibm9uemVybyIvPjwvc3ZnPg==");
}
`);var yt={fullscreen:!0,"jump-to-start":!0,"play-step-backwards":!0,"play-pause":!0,"play-step":!0,"jump-to-end":!0,"twizzle-link":!0},rr=class extends B{buttons=null;model;controller;defaultFullscreenElement;constructor(e,t,r){super(),this.model=e,this.controller=t,this.defaultFullscreenElement=r}connectedCallback(){this.addCSS(er);const e={};for(const t in yt){const r=new nr;e[t]=r,r.htmlButton.addEventListener("click",()=>this.#e(t)),this.addElement(r)}this.buttons=e,this.model?.buttonAppearance.addFreshListener(this.update.bind(this)),this.model?.twistySceneModel.colorScheme.addFreshListener(this.updateColorScheme.bind(this))}#e(e){switch(e){case"fullscreen":{this.onFullscreenButton();break}case"jump-to-start":{this.controller?.jumpToStart({flash:!0});break}case"play-step-backwards":{this.controller?.animationController.play({direction:O.Backwards,untilBoundary:X.Move});break}case"play-pause":{this.controller?.togglePlay();break}case"play-step":{this.controller?.animationController.play({direction:O.Forwards,untilBoundary:X.Move});break}case"jump-to-end":{this.controller?.jumpToEnd({flash:!0});break}case"twizzle-link":{this.controller?.visitTwizzleLink();break}default:throw new Error("Missing command")}}async onFullscreenButton(){if(!this.defaultFullscreenElement)throw new Error("Attempted to go fullscreen without an element.");if(wt()===this.defaultFullscreenElement)Fn();else{this.buttons?.fullscreen.setIcon("exit-fullscreen"),On(await this.model?.twistySceneModel.fullscreenElement.get()??this.defaultFullscreenElement);const e=()=>{wt()!==this.defaultFullscreenElement&&(this.buttons?.fullscreen.setIcon("enter-fullscreen"),globalThis.removeEventListener("fullscreenchange",e))};globalThis.addEventListener("fullscreenchange",e)}}async update(e){for(const t in yt){const r=this.buttons[t],n=e[t];r.htmlButton.disabled=!n.enabled,r.htmlButton.title=n.title,r.setIcon(n.icon),r.hidden=!!n.hidden}}updateColorScheme(e){for(const t of Object.values(this.buttons??{}))t.updateColorScheme(e)}};P.define("twisty-buttons",rr);var nr=class extends B{htmlButton=document.createElement("button");updateColorScheme(e){this.contentWrapper.classList.toggle("dark-mode",e==="dark")}connectedCallback(){this.addCSS(tr),this.addElement(this.htmlButton)}#e=new Me(this,"svg-",jn);setIcon(e){this.#e.setValue(e)}};P.define("twisty-button",nr);var ir=new V;ir.replaceSync(`
:host {
  width: 384px;
  height: 16px;
  display: grid;
}

.wrapper {
  width: 100%;
  height: 100%;
  display: grid;
  overflow: hidden;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  background: rgba(196, 196, 196, 0.75);
}

input:not(:disabled) {
  cursor: ew-resize;
}

.wrapper.dark-mode {
  background: #666666;
}
`);Z?.addEventListener("mousedown",e=>{e.which},!0);Z?.addEventListener("mouseup",e=>{e.which},!0);Z?.addEventListener("mousedown",()=>{},!1);Z?.addEventListener("mousemove",sr,!1);Z?.addEventListener("mouseenter",sr,!1);function sr(e){e.pageY}var ar=class extends B{model;controller;constructor(e,t){super(),this.model=e,this.controller=t}async onDetailedTimelineInfo(e){const t=await this.inputElem();t.min=e.timeRange.start.toString(),t.max=e.timeRange.end.toString(),t.disabled=t.min===t.max,t.value=e.timestamp.toString()}async connectedCallback(){this.addCSS(ir),this.addElement(await this.inputElem()),this.model?.twistySceneModel.colorScheme.addFreshListener(this.updateColorScheme.bind(this))}updateColorScheme(e){this.contentWrapper.classList.toggle("dark-mode",e==="dark")}#e=null;async inputElem(){return this.#e??=(async()=>{const e=document.createElement("input");return e.type="range",e.disabled=!0,this.model?.detailedTimelineInfo.addFreshListener(this.onDetailedTimelineInfo.bind(this)),e.addEventListener("input",this.onInput.bind(this)),e.addEventListener("keydown",this.onKeypress.bind(this)),e})()}async onInput(e){const t=await this.inputElem();await this.slowDown(e,t);const r=parseInt(t.value,10);this.model?.playingInfo.set({playing:!1}),this.model?.timestampRequest.set(r)}onKeypress(e){switch(e.key){case"ArrowLeft":case"ArrowRight":{this.controller?.animationController.play({direction:e.key==="ArrowLeft"?O.Backwards:O.Forwards,untilBoundary:X.Move}),e.preventDefault();break}case" ":{this.controller?.togglePlay(),e.preventDefault();break}}}async slowDown(e,t){}};P.define("twisty-scrubber",ar);var Bn=null;async function Mt(e,t){const[{ThreePerspectiveCamera:r,ThreeScene:n},i,s,a,o,l,c]=await Promise.all([(async()=>{const{ThreePerspectiveCamera:p,ThreeScene:F}=await q;return{ThreePerspectiveCamera:p,ThreeScene:F}})(),await e.puzzleLoader.get(),await e.visualizationStrategy.get(),await e.twistySceneModel.stickeringRequest.get(),await e.twistySceneModel.stickeringMaskRequest.get(),await e.legacyPosition.get(),await e.twistySceneModel.orbitCoordinates.get()]),m=t?.width??2048,h=t?.height??2048,f=m/h,w=Bn??=await(async()=>new r(20,f,.1,20))(),A=new n,N=new Jt(e,{scheduleRender:()=>{}},i,s);A.add(await N.twisty3DPuzzle()),await qt(w,c);const z=(await Bt(m,h,A,w)).toDataURL(),I=await or(e);return{dataURL:z,download:async p=>{lr(z,p??I)}}}async function or(e){const[t,r]=await Promise.all([e.puzzleID.get(),e.alg.get()]);return`[${t}]${r.alg.experimentalNumChildAlgNodes()===0?"":` ${r.alg.toString()}`}`}function lr(e,t,r="png"){const n=document.createElement("a");n.href=e,n.download=`${t}.${r}`,n.click()}var cr=new V;cr.replaceSync(`
:host {
  width: 384px;
  height: 256px;
  display: grid;

  -webkit-user-select: none;
  user-select: none;
}

.wrapper {
  display: grid;
  overflow: hidden;
  contain: size;
  grid-template-rows: 7fr minmax(1.5em, 0.5fr) minmax(2em, 1fr);
}

.wrapper > * {
  width: inherit;
  height: inherit;
  overflow: hidden;
}

.wrapper.controls-none {
  grid-template-rows: 7fr;
}

.wrapper.controls-none twisty-scrubber,
.wrapper.controls-none twisty-control-button-panel ,
.wrapper.controls-none twisty-scrubber,
.wrapper.controls-none twisty-buttons {
  display: none;
}

twisty-scrubber {
  background: rgba(196, 196, 196, 0.5);
}

.wrapper.checkered,
.wrapper.checkered-transparent {
  background-color: #EAEAEA;
  background-image: linear-gradient(45deg, #DDD 25%, transparent 25%, transparent 75%, #DDD 75%, #DDD),
    linear-gradient(45deg, #DDD 25%, transparent 25%, transparent 75%, #DDD 75%, #DDD);
  background-size: 32px 32px;
  background-position: 0 0, 16px 16px;
}

.wrapper.checkered-transparent {
  background-color: #F4F4F4;
  background-image: linear-gradient(45deg, #DDDDDD88 25%, transparent 25%, transparent 75%, #DDDDDD88 75%, #DDDDDD88),
    linear-gradient(45deg, #DDDDDD88 25%, transparent 25%, transparent 75%, #DDDDDD88 75%, #DDDDDD88);
}

.wrapper.dark-mode {
  background-color: #444;
  background-image: linear-gradient(45deg, #DDDDDD0b 25%, transparent 25%, transparent 75%, #DDDDDD0b 75%, #DDDDDD0b),
    linear-gradient(45deg, #DDDDDD0b 25%, transparent 25%, transparent 75%, #DDDDDD0b 75%, #DDDDDD0b);
}

.visualization-wrapper > * {
  width: 100%;
  height: 100%;
}

.error-elem {
  width: 100%;
  height: 100%;
  display: none;
  place-content: center;
  font-family: sans-serif;
  box-shadow: inset 0 0 2em rgb(255, 0, 0);
  color: red;
  text-shadow: 0 0 0.2em white;
  background: rgba(255, 255, 255, 0.25);
}

.wrapper.error .visualization-wrapper {
  display: none;
}

.wrapper.error .error-elem {
  display: grid;
}
`);var xt=class extends x{getDefaultValue(){return null}},Ze=class extends K{getDefaultValue(){return null}derive(e){return typeof e=="string"?new URL(e,location.href):e}},ve=class dr{warnings;errors;constructor(t){this.warnings=Object.freeze(t?.warnings??[]),this.errors=Object.freeze(t?.errors??[]),Object.freeze(this)}add(t){return new dr({warnings:this.warnings.concat(t?.warnings??[]),errors:this.errors.concat(t?.errors??[])})}log(){this.errors.length>0?console.error(`🚨 ${this.errors[0]}`):this.warnings.length>0?console.warn(`⚠️ ${this.warnings[0]}`):console.info("😎 No issues!")}};function ur(e){try{const t=j.fromString(e),r=[];return t.toString()!==e&&r.push("Alg is non-canonical!"),{alg:t,issues:new ve({warnings:r})}}catch(t){return{alg:new j,issues:new ve({errors:[`Malformed alg: ${t.toString()}`]})}}}function Un(e,t){return e.alg.isIdentical(t.alg)&&Ge(e.issues.warnings,t.issues.warnings)&&Ge(e.issues.errors,t.issues.errors)}var bt=class extends K{getDefaultValue(){return{alg:new j,issues:new ve}}canReuseValue(e,t){return Un(e,t)}async derive(e){return typeof e=="string"?ur(e):{alg:e,issues:new ve}}},qn=class extends b{derive(e){return e.kpuzzle.algToTransformation(e.setupAlg.alg)}},Wn=class extends b{derive(e){if(e.setupTransformation)return e.setupTransformation;switch(e.setupAnchor){case"start":return e.setupAlgTransformation;case"end":{const r=e.indexer.transformationAtIndex(e.indexer.numAnimatedLeaves()).invert();return e.setupAlgTransformation.applyTransformation(r)}default:throw new Error("Unimplemented!")}}},_n=class extends x{getDefaultValue(){return null}},Hn=class extends x{getDefaultValue(){return{move:null,amount:0}}canReuseValue(e,t){return e.move===t.move&&e.amount===t.amount}},Qn=class extends b{derive(e){return{patternIndex:e.currentMoveInfo.patternIndex,movesFinishing:e.currentMoveInfo.movesFinishing.map(t=>t.move),movesFinished:e.currentMoveInfo.movesFinished.map(t=>t.move)}}canReuseValue(e,t){return e.patternIndex===t.patternIndex&&vt(e.movesFinishing,t.movesFinishing,(r,n)=>r.isIdentical(n))&&vt(e.movesFinished,t.movesFinished,(r,n)=>r.isIdentical(n))}},Yn=class extends b{derive(e){function t(r){return e.detailedTimelineInfo.atEnd&&e.catchUpMove.move!==null&&r.currentMoves.push({move:e.catchUpMove.move,direction:O.Backwards,fraction:1-e.catchUpMove.amount,startTimestamp:-1,endTimestamp:-1}),r}if(e.indexer.currentMoveInfo)return t(e.indexer.currentMoveInfo(e.detailedTimelineInfo.timestamp));{const r=e.indexer.timestampToIndex(e.detailedTimelineInfo.timestamp),n={patternIndex:r,currentMoves:[],movesFinishing:[],movesFinished:[],movesStarting:[],latestStart:-1/0,earliestEnd:1/0};if(e.indexer.numAnimatedLeaves()>0){const i=e.indexer.getAnimLeaf(r)?.as(Q);if(!i)return t(n);const s=e.indexer.indexToMoveStartTimestamp(r),a=e.indexer.moveDuration(r),o=a?(e.detailedTimelineInfo.timestamp-s)/a:0,l=s+a,c={move:i,direction:O.Forwards,fraction:o,startTimestamp:s,endTimestamp:l};o===0?n.movesStarting.push(c):o===1?n.movesFinishing.push(c):(n.currentMoves.push(c),n.latestStart=Math.max(n.latestStart,s),n.earliestEnd=Math.min(n.earliestEnd,l))}return t(n)}}},Gn=class extends b{derive(e){let t=e.indexer.transformationAtIndex(e.currentLeavesSimplified.patternIndex);t=e.anchoredStart.applyTransformation(t);for(const r of e.currentLeavesSimplified.movesFinishing)t=t.applyMove(r);for(const r of e.currentLeavesSimplified.movesFinished)t=t.applyMove(r);return t.toKPattern()}},Tt={u:"y",l:"x",f:"z",r:"x",b:"z",d:"y",m:"x",e:"y",s:"z",x:"x",y:"y",z:"z"};function Xn(e,t){return Tt[e.family[0].toLowerCase()]===Tt[t.family[0].toLowerCase()]}var $n=class extends re{traverseAlg(e){const t=[];for(const r of e.childAlgNodes())t.push(this.traverseAlgNode(r));return Array.prototype.concat(...t)}traverseGroupingOnce(e){if(e.experimentalIsEmpty())return[];const t=[];for(const i of e.childAlgNodes()){if(!(i.is(Q)||i.is(Tr)||i.is(Sr)))return this.traverseAlg(e);const s=i.as(Q);s&&t.push(s)}let r=G(t[0].amount);for(let i=0;i<t.length-1;i++){for(let s=1;s<t.length;s++)if(!Xn(t[i],t[s]))return this.traverseAlg(e);r=Math.max(r,G(t[i].amount))}const n=t.map(i=>({animLeafAlgNode:i,msUntilNext:0,duration:r}));return n[n.length-1].msUntilNext=r,n}traverseGrouping(e){const t=[],r=e.amount>0?e.alg:e.alg.invert();for(let n=0;n<Math.abs(e.amount);n++)t.push(this.traverseGroupingOnce(r));return Array.prototype.concat(...t)}traverseMove(e){const t=G(e.amount);return[{animLeafAlgNode:e,msUntilNext:t,duration:t}]}traverseCommutator(e){const t=[],r=[e.A,e.B,e.A.invert(),e.B.invert()];for(const n of r)t.push(this.traverseGroupingOnce(n));return Array.prototype.concat(...t)}traverseConjugate(e){const t=[],r=[e.A,e.B,e.A.invert()];for(const n of r)t.push(this.traverseGroupingOnce(n));return Array.prototype.concat(...t)}traversePause(e){if(e.experimentalNISSGrouping)return[];const t=G(1);return[{animLeafAlgNode:e,msUntilNext:t,duration:t}]}traverseNewline(e){return[]}traverseLineComment(e){return[]}},Zn=W($n);function Kn(e){let t=0;return Zn(e).map(n=>{const i={animLeaf:n.animLeafAlgNode,start:t,end:t+n.duration};return t+=n.msUntilNext,i})}var qe=class{animLeaves;kpuzzle;constructor(e,t,r){this.kpuzzle=e,this.animLeaves=r?.animationTimelineLeaves??Kn(t)}getAnimLeaf(e){return this.animLeaves[Math.min(e,this.animLeaves.length-1)]?.animLeaf??null}getAnimationTimelineLeaf(e){return this.animLeaves[Math.min(e,this.animLeaves.length-1)]}indexToMoveStartTimestamp(e){let t=0;return this.animLeaves.length>0&&(t=this.animLeaves[Math.min(e,this.animLeaves.length-1)].start),t}timestampToIndex(e){let t=0;for(t=0;t<this.animLeaves.length;t++)if(this.animLeaves[t].start>=e)return Math.max(0,t-1);return Math.max(0,t-1)}timestampToPosition(e,t){const r=this.currentMoveInfo(e);let n=t??this.kpuzzle.identityTransformation().toKPattern();for(const i of this.animLeaves.slice(0,r.patternIndex)){const s=i.animLeaf.as(Q);s!==null&&(n=n.applyMove(s))}return{pattern:n,movesInProgress:r.currentMoves}}currentMoveInfo(e){let t=1/0;for(const c of this.animLeaves)if(c.start<=e&&c.end>=e)t=Math.min(t,c.start);else if(c.start>e)break;const r=[],n=[],i=[],s=[];let a=-1/0,o=1/0,l=0;for(const c of this.animLeaves)if(c.end<=t){if(!isFinite(t)&&c.start>e)break;l++}else{if(c.start>e)break;{const m=c.animLeaf.as(Q);if(m!==null){let h=(e-c.start)/(c.end-c.start),f=!1;h>1&&(h=1,f=!0);const w={move:m,direction:O.Forwards,fraction:h,startTimestamp:c.start,endTimestamp:c.end};switch(h){case 0:{n.push(w);break}case 1:{f?s.push(w):i.push(w);break}default:r.push(w),a=Math.max(a,c.start),o=Math.min(o,c.end)}}}}return{patternIndex:l,currentMoves:r,latestStart:a,earliestEnd:o,movesStarting:n,movesFinishing:i,movesFinished:s}}patternAtIndex(e,t){let r=t??this.kpuzzle.defaultPattern();for(let n=0;n<this.animLeaves.length&&n<e;n++){const s=this.animLeaves[n].animLeaf.as(Q);s!==null&&(r=r.applyMove(s))}return r}transformationAtIndex(e){let t=this.kpuzzle.identityTransformation();for(const r of this.animLeaves.slice(0,e)){const n=r.animLeaf.as(Q);n!==null&&(t=t.applyMove(n))}return t}algDuration(){let e=0;for(const t of this.animLeaves)e=Math.max(e,t.end);return e}numAnimatedLeaves(){return this.animLeaves.length}moveDuration(e){const t=this.getAnimationTimelineLeaf(e);return t.end-t.start}},Jn=1024,ei=class extends b{derive(e){switch(e.indexerConstructorRequest){case"auto":return e.animationTimelineLeaves!==null||vn(e.alg.alg)<=Jn&&e.puzzle==="3x3x3"&&e.visualizationStrategy==="Cube3D"?qe:pt;case"tree":return pt;case"simple":return yn;case"simultaneous":return qe;default:throw new Error("Invalid indexer request!")}}},ti=class extends x{getDefaultValue(){return"auto"}},ri=class extends b{derive(e){return new e.indexerConstructor(e.kpuzzle,e.algWithIssues.alg,{animationTimelineLeaves:e.animationTimelineLeaves})}},ni=class extends b{derive(e){return{pattern:e.currentPattern,movesInProgress:e.currentMoveInfo.currentMoves}}},ii=!0,St=class extends b{async derive(e){try{return ii&&e.kpuzzle.algToTransformation(e.algWithIssues.alg),e.algWithIssues}catch(t){return{alg:new j,issues:new ve({errors:[`Invalid alg for puzzle: ${t.toString()}`]})}}}},si=class extends x{getDefaultValue(){return"start"}},ai=class extends x{getDefaultValue(){return null}},oi=class extends b{async derive(e){return e.puzzleLoader.kpuzzle()}},li=class extends x{getDefaultValue(){return pe}},ci=class extends b{async derive(e){return e.puzzleLoader.id}},di=class extends x{getDefaultValue(){return pe}},ui=class extends b{derive(e){if(e.puzzleIDRequest&&e.puzzleIDRequest!==pe){const t=Ft[e.puzzleIDRequest];return t||this.userVisibleErrorTracker.set({errors:[`Invalid puzzle ID: ${e.puzzleIDRequest}`]}),t}return e.puzzleDescriptionRequest&&e.puzzleDescriptionRequest!==pe?kr(e.puzzleDescriptionRequest):_e}},hi=class extends b{derive(e){return{playing:e.playingInfo.playing,atStart:e.detailedTimelineInfo.atStart,atEnd:e.detailedTimelineInfo.atEnd}}canReuseValue(e,t){return e.playing===t.playing&&e.atStart===t.atStart&&e.atEnd===t.atEnd}},mi=class extends b{derive(e){let t=this.#e(e),r=!1,n=!1;return t>=e.timeRange.end&&(n=!0,t=Math.min(e.timeRange.end,t)),t<=e.timeRange.start&&(r=!0,t=Math.max(e.timeRange.start,t)),{timestamp:t,timeRange:e.timeRange,atStart:r,atEnd:n}}#e(e){switch(e.timestampRequest){case"auto":return e.setupAnchor==="start"&&e.setupAlg.alg.experimentalIsEmpty()?e.timeRange.end:e.timeRange.start;case"start":return e.timeRange.start;case"end":return e.timeRange.end;case"anchor":return e.setupAnchor==="start"?e.timeRange.start:e.timeRange.end;case"opposite-anchor":return e.setupAnchor==="start"?e.timeRange.end:e.timeRange.start;default:return e.timestampRequest}}canReuseValue(e,t){return e.timestamp===t.timestamp&&e.timeRange.start===t.timeRange.start&&e.timeRange.end===t.timeRange.end&&e.atStart===t.atStart&&e.atEnd===t.atEnd}},pi=class extends K{async getDefaultValue(){return{direction:O.Forwards,playing:!1,untilBoundary:X.EntireTimeline,loop:!1}}async derive(e,t){const r=await t,n=Object.assign({},r);return Object.assign(n,e),n}canReuseValue(e,t){return e.direction===t.direction&&e.playing===t.playing&&e.untilBoundary===t.untilBoundary&&e.loop===t.loop}},gi=class extends K{getDefaultValue(){return 1}derive(e){return e<0?1:e}},fi={auto:!0,start:!0,end:!0,anchor:!0,"opposite-anchor":!0},vi=class extends x{getDefaultValue(){return"auto"}set(e){const t=this.get();super.set((async()=>this.validInput(await e)?e:t)())}validInput(e){return!!(typeof e=="number"||fi[e])}},wi=class extends b{derive(e){return{start:0,end:e.indexer.algDuration()}}},yi=class extends x{getDefaultValue(){return"auto"}},Mi=class extends x{getDefaultValue(){return"auto"}},xi=class extends b{derive(e){switch(e.puzzleID){case"clock":case"square1":case"redi_cube":case"melindas2x2x2x2":case"tri_quad":case"loopover":return"2D";case"3x3x3":switch(e.visualizationRequest){case"auto":case"3D":return"Cube3D";default:return e.visualizationRequest}default:switch(e.visualizationRequest){case"auto":case"3D":return"PG3D";case"experimental-2D-LL":case"experimental-2D-LL-face":return["2x2x2","4x4x4","megaminx"].includes(e.puzzleID)?"experimental-2D-LL":"2D";default:return e.visualizationRequest}}}},bi=class extends x{getDefaultValue(){return"auto"}},Ti=class extends x{getDefaultValue(){return"auto"}},Si=class extends x{getDefaultValue(){return"auto"}},zi=class extends x{getDefaultValue(){return"auto"}},Ai=null;async function Ii(){return Ai??=new(await q).ThreeTextureLoader}var zt=class extends b{async derive(e){const{spriteURL:t}=e;return t===null?null:new Promise(async(r,n)=>{const i=()=>{console.warn("Could not load sprite:",t.toString()),r(null)};try{(await Ii()).load(t.toString(),r,i,i)}catch{i()}})}},ki={facelets:["regular","regular","regular","regular","regular"]};async function Li(e){const{definition:t}=await e.kpuzzle(),r={orbits:{}};for(const n of t.orbits)r.orbits[n.orbitName]={pieces:new Array(n.numPieces).fill(ki)};return r}var Di=class extends b{getDefaultValue(){return{orbits:{}}}async derive(e){return e.stickeringMaskRequest?e.stickeringMaskRequest:e.stickeringRequest==="picture"?{specialBehaviour:"picture",orbits:{}}:e.puzzleLoader.stickeringMask?.(e.stickeringRequest??"full")??Li(e.puzzleLoader)}},Ci={"-":H.Regular,D:H.Dim,I:H.Ignored,X:H.Invisible,O:H.IgnoreNonPrimary,P:H.PermuteNonPrimary,o:H.Ignoriented,"?":H.OrientationWithoutPermutation,M:H.Mystery,"@":H.Regular};function Ei(e){const t={orbits:{}},r=e.split(",");for(const n of r){const[i,s,...a]=n.split(":");if(a.length>0)throw new Error(`Invalid serialized orbit stickering mask (too many colons): \`${n}\``);const o=[];t.orbits[i]={pieces:o};for(const l of s){const c=Ci[l];o.push(Cr(c))}}return t}var Pi=class extends K{getDefaultValue(){return null}derive(e){return e===null?null:typeof e=="string"?Ei(e):e}},Ni=class extends x{getDefaultValue(){return null}},Ri=class extends x{getDefaultValue(){return"auto"}},Fi=class extends x{getDefaultValue(){return{}}},Oi=class extends x{getDefaultValue(){return"auto"}},ji=class extends x{getDefaultValue(){return"auto"}},Vi=class extends b{derive(e){return e.colorSchemeRequest==="dark"?"dark":"light"}},Bi=class extends x{getDefaultValue(){return"auto"}},Ui=class extends x{getDefaultValue(){return null}},qi=35,Wi=class extends x{getDefaultValue(){return qi}};function hr(e,t){return e.latitude===t.latitude&&e.longitude===t.longitude&&e.distance===t.distance}var _i=class extends K{getDefaultValue(){return"auto"}canReuseValue(e,t){return e===t||hr(e,t)}async derive(e,t){if(e==="auto")return"auto";let r=await t;r==="auto"&&(r={});const n=Object.assign({},r);return Object.assign(n,e),typeof n.latitude<"u"&&(n.latitude=Math.min(Math.max(n.latitude,-90),90)),typeof n.longitude<"u"&&(n.longitude=Xe(n.longitude,180,-180)),n}},Hi=class extends b{canReuseValue(e,t){return hr(e,t)}async derive(e){if(e.orbitCoordinatesRequest==="auto")return It(e.puzzleID,e.strategy);const t=Object.assign(Object.assign({},It(e.puzzleID,e.strategy),e.orbitCoordinatesRequest));if(Math.abs(t.latitude)<=e.latitudeLimit)return t;{const{latitude:r,longitude:n,distance:i}=t;return{latitude:e.latitudeLimit*Math.sign(r),longitude:n,distance:i}}}},Qi={latitude:31.717474411461005,longitude:0,distance:5.877852522924731},Yi={latitude:35,longitude:30,distance:6},At={latitude:35,longitude:30,distance:6.25},Gi={latitude:Math.atan(1/2)*fe,longitude:0,distance:6.7},Xi={latitude:26.56505117707799,longitude:0,distance:6};function It(e,t){if(e[1]==="x")return t==="Cube3D"?Yi:At;switch(e){case"megaminx":case"gigaminx":return Gi;case"pyraminx":case"master_tetraminx":return Xi;case"skewb":return At;default:return Qi}}var $i=class{background=new ji;colorSchemeRequest=new Bi;dragInput=new Ri;foundationDisplay=new Ti;foundationStickerSpriteURL=new Ze;fullscreenElement=new Ui;hintFacelet=new Qr;hintStickerSpriteURL=new Ze;initialHintFaceletsAnimation=new zi;hintFaceletsElevation=new Si;latitudeLimit=new Wi;movePressInput=new Oi;movePressCancelOptions=new Fi;orbitCoordinatesRequest=new _i;stickeringMaskRequest=new Pi;stickeringRequest=new Ni;faceletScale=new bi;colorScheme=new Vi({colorSchemeRequest:this.colorSchemeRequest});foundationStickerSprite=new zt({spriteURL:this.foundationStickerSpriteURL});hintStickerSprite=new zt({spriteURL:this.hintStickerSpriteURL});orbitCoordinates;stickeringMask;twistyPlayerModel;constructor(e){this.twistyPlayerModel=e,this.orbitCoordinates=new Hi({orbitCoordinatesRequest:this.orbitCoordinatesRequest,latitudeLimit:this.latitudeLimit,puzzleID:e.puzzleID,strategy:e.visualizationStrategy}),this.stickeringMask=new Di({stickeringMaskRequest:this.stickeringMaskRequest,stickeringRequest:this.stickeringRequest,puzzleLoader:e.puzzleLoader})}},Zi={errors:[]},Ki=class extends x{getDefaultValue(){return Zi}reset(){this.set(this.getDefaultValue())}canReuseValue(e,t){return Ge(e.errors,t.errors)}},Ji=class{userVisibleErrorTracker=new Ki;alg=new bt;backView=new An;controlPanel=new Pn;catchUpMove=new Hn;indexerConstructorRequest=new ti;playingInfo=new pi;puzzleDescriptionRequest=new li;puzzleIDRequest=new di;setupAnchor=new si;setupAlg=new bt;setupTransformation=new ai;tempoScale=new gi;timestampRequest=new vi;viewerLink=new yi;visualizationFormat=new Mi;title=new xt;videoURL=new Ze;competitionID=new xt;animationTimelineLeavesRequest=new _n;puzzleLoader=new ui({puzzleIDRequest:this.puzzleIDRequest,puzzleDescriptionRequest:this.puzzleDescriptionRequest},this.userVisibleErrorTracker);kpuzzle=new oi({puzzleLoader:this.puzzleLoader});puzzleID=new ci({puzzleLoader:this.puzzleLoader});puzzleAlg=new St({algWithIssues:this.alg,kpuzzle:this.kpuzzle});puzzleSetupAlg=new St({algWithIssues:this.setupAlg,kpuzzle:this.kpuzzle});visualizationStrategy=new xi({visualizationRequest:this.visualizationFormat,puzzleID:this.puzzleID});indexerConstructor=new ei({alg:this.alg,puzzle:this.puzzleID,visualizationStrategy:this.visualizationStrategy,indexerConstructorRequest:this.indexerConstructorRequest,animationTimelineLeaves:this.animationTimelineLeavesRequest});setupAlgTransformation=new qn({setupAlg:this.puzzleSetupAlg,kpuzzle:this.kpuzzle});indexer=new ri({indexerConstructor:this.indexerConstructor,algWithIssues:this.puzzleAlg,kpuzzle:this.kpuzzle,animationTimelineLeaves:this.animationTimelineLeavesRequest});anchorTransformation=new Wn({setupTransformation:this.setupTransformation,setupAnchor:this.setupAnchor,setupAlgTransformation:this.setupAlgTransformation,indexer:this.indexer});timeRange=new wi({indexer:this.indexer});detailedTimelineInfo=new mi({timestampRequest:this.timestampRequest,timeRange:this.timeRange,setupAnchor:this.setupAnchor,setupAlg:this.setupAlg});coarseTimelineInfo=new hi({detailedTimelineInfo:this.detailedTimelineInfo,playingInfo:this.playingInfo});currentMoveInfo=new Yn({indexer:this.indexer,detailedTimelineInfo:this.detailedTimelineInfo,catchUpMove:this.catchUpMove});buttonAppearance=new Vn({coarseTimelineInfo:this.coarseTimelineInfo,viewerLink:this.viewerLink});currentLeavesSimplified=new Qn({currentMoveInfo:this.currentMoveInfo});currentPattern=new Gn({anchoredStart:this.anchorTransformation,currentLeavesSimplified:this.currentLeavesSimplified,indexer:this.indexer});legacyPosition=new ni({currentMoveInfo:this.currentMoveInfo,currentPattern:this.currentPattern});twistySceneModel=new $i(this);async twizzleLink(){const[e,t,r,n,i,s,a,o]=await Promise.all([this.viewerLink.get(),this.puzzleID.get(),this.puzzleDescriptionRequest.get(),this.alg.get(),this.setupAlg.get(),this.setupAnchor.get(),this.twistySceneModel.stickeringRequest.get(),this.twistySceneModel.twistyPlayerModel.title.get()]),l=e==="experimental-twizzle-explorer",c=new URL(`https://alpha.twizzle.net/${l?"explore":"edit"}/`);return n.alg.experimentalIsEmpty()||c.searchParams.set("alg",n.alg.toString()),i.alg.experimentalIsEmpty()||c.searchParams.set("setup-alg",i.alg.toString()),s!=="start"&&c.searchParams.set("setup-anchor",s),a!=="full"&&a!==null&&c.searchParams.set("experimental-stickering",a),l&&r!==pe?c.searchParams.set("puzzle-description",r):t!=="3x3x3"&&c.searchParams.set("puzzle",t),o&&c.searchParams.set("title",o),c.toString()}experimentalAddAlgLeaf(e,t){const r=e.as(Q);r?this.experimentalAddMove(r,t):this.alg.set((async()=>{const i=(await this.alg.get()).alg.concat(new j([e]));return this.timestampRequest.set("end"),i})())}experimentalAddMove(e,t){const r=typeof e=="string"?new Q(e):e;this.alg.set((async()=>{const[{alg:n},i]=await Promise.all([this.alg.get(),this.puzzleLoader.get()]),s=Ar(n,r,{...t,...await Ir(i)});return this.timestampRequest.set("end"),this.catchUpMove.set({move:r,amount:0}),s})())}experimentalRemoveFinalChild(){this.alg.set((async()=>{const e=(await this.alg.get()).alg,t=Array.from(e.childAlgNodes()),[r]=t.splice(-1);if(!r)return e;this.timestampRequest.set("end");const n=r.as(Q);return n&&this.catchUpMove.set({move:n.invert(),amount:0}),new j(t)})())}};function g(e){return new Error(`Cannot get \`.${e}\` directly from a \`TwistyPlayer\`.`)}var es=class extends B{experimentalModel=new Ji;set alg(e){this.experimentalModel.alg.set(e)}get alg(){throw g("alg")}set experimentalSetupAlg(e){this.experimentalModel.setupAlg.set(e)}get experimentalSetupAlg(){throw g("setup")}set experimentalSetupAnchor(e){this.experimentalModel.setupAnchor.set(e)}get experimentalSetupAnchor(){throw g("anchor")}set puzzle(e){this.experimentalModel.puzzleIDRequest.set(e)}get puzzle(){throw g("puzzle")}set experimentalPuzzleDescription(e){this.experimentalModel.puzzleDescriptionRequest.set(e)}get experimentalPuzzleDescription(){throw g("experimentalPuzzleDescription")}set timestamp(e){this.experimentalModel.timestampRequest.set(e)}get timestamp(){throw g("timestamp")}set hintFacelets(e){this.experimentalModel.twistySceneModel.hintFacelet.set(e)}get hintFacelets(){throw g("hintFacelets")}set experimentalStickering(e){this.experimentalModel.twistySceneModel.stickeringRequest.set(e)}get experimentalStickering(){throw g("experimentalStickering")}set experimentalStickeringMaskOrbits(e){this.experimentalModel.twistySceneModel.stickeringMaskRequest.set(e)}get experimentalStickeringMaskOrbits(){throw g("experimentalStickeringMaskOrbits")}set experimentalFaceletScale(e){this.experimentalModel.twistySceneModel.faceletScale.set(e)}get experimentalFaceletScale(){throw g("experimentalFaceletScale")}set backView(e){this.experimentalModel.backView.set(e)}get backView(){throw g("backView")}set background(e){this.experimentalModel.twistySceneModel.background.set(e)}get background(){throw g("background")}set colorScheme(e){this.experimentalModel.twistySceneModel.colorSchemeRequest.set(e)}get colorScheme(){throw g("colorScheme")}set controlPanel(e){this.experimentalModel.controlPanel.set(e)}get controlPanel(){throw g("controlPanel")}set visualization(e){this.experimentalModel.visualizationFormat.set(e)}get visualization(){throw g("visualization")}set experimentalTitle(e){this.experimentalModel.title.set(e)}get experimentalTitle(){throw g("experimentalTitle")}set experimentalVideoURL(e){this.experimentalModel.videoURL.set(e)}get experimentalVideoURL(){throw g("experimentalVideoURL")}set experimentalCompetitionID(e){this.experimentalModel.competitionID.set(e)}get experimentalCompetitionID(){throw g("experimentalCompetitionID")}set viewerLink(e){this.experimentalModel.viewerLink.set(e)}get viewerLink(){throw g("viewerLink")}set experimentalMovePressInput(e){this.experimentalModel.twistySceneModel.movePressInput.set(e)}get experimentalMovePressInput(){throw g("experimentalMovePressInput")}set experimentalMovePressCancelOptions(e){this.experimentalModel.twistySceneModel.movePressCancelOptions.set(e)}get experimentalMovePressCancelOptions(){throw g("experimentalMovePressCancelOptions")}set cameraLatitude(e){this.experimentalModel.twistySceneModel.orbitCoordinatesRequest.set({latitude:e})}get cameraLatitude(){throw g("cameraLatitude")}set cameraLongitude(e){this.experimentalModel.twistySceneModel.orbitCoordinatesRequest.set({longitude:e})}get cameraLongitude(){throw g("cameraLongitude")}set cameraDistance(e){this.experimentalModel.twistySceneModel.orbitCoordinatesRequest.set({distance:e})}get cameraDistance(){throw g("cameraDistance")}set cameraLatitudeLimit(e){this.experimentalModel.twistySceneModel.latitudeLimit.set(e)}get cameraLatitudeLimit(){throw g("cameraLatitudeLimit")}set indexer(e){this.experimentalModel.indexerConstructorRequest.set(e)}get indexer(){throw g("indexer")}set tempoScale(e){this.experimentalModel.tempoScale.set(e)}get tempoScale(){throw g("tempoScale")}set experimentalSprite(e){this.experimentalModel.twistySceneModel.foundationStickerSpriteURL.set(e)}get experimentalSprite(){throw g("experimentalSprite")}set experimentalHintSprite(e){this.experimentalModel.twistySceneModel.hintStickerSpriteURL.set(e)}get experimentalHintSprite(){throw g("experimentalHintSprite")}set fullscreenElement(e){this.experimentalModel.twistySceneModel.fullscreenElement.set(e)}get fullscreenElement(){throw g("fullscreenElement")}set experimentalInitialHintFaceletsAnimation(e){this.experimentalModel.twistySceneModel.initialHintFaceletsAnimation.set(e)}get experimentalInitialHintFaceletsAnimation(){throw g("experimentalInitialHintFaceletsAnimation")}set experimentalHintFaceletsElevation(e){this.experimentalModel.twistySceneModel.hintFaceletsElevation.set(e)}get experimentalHintFaceletsElevation(){throw g("experimentalHintFaceletsElevation")}set experimentalDragInput(e){this.experimentalModel.twistySceneModel.dragInput.set(e)}get experimentalDragInput(){throw g("experimentalDragInput")}experimentalGet=new ts(this.experimentalModel)},ts=class{model;constructor(e){this.model=e}async alg(){return(await this.model.alg.get()).alg}async setupAlg(){return(await this.model.setupAlg.get()).alg}puzzleID(){return this.model.puzzleID.get()}async timestamp(){return(await this.model.detailedTimelineInfo.get()).timestamp}},We="data-",Ne={alg:"alg","experimental-setup-alg":"experimentalSetupAlg","experimental-setup-anchor":"experimentalSetupAnchor",puzzle:"puzzle","experimental-puzzle-description":"experimentalPuzzleDescription",visualization:"visualization","hint-facelets":"hintFacelets","experimental-stickering":"experimentalStickering","experimental-stickering-mask-orbits":"experimentalStickeringMaskOrbits",background:"background","color-scheme":"colorScheme","control-panel":"controlPanel","back-view":"backView","experimental-facelet-scale":"experimentalFaceletScale","experimental-initial-hint-facelets-animation":"experimentalInitialHintFaceletsAnimation","experimental-hint-facelets-elevation":"experimentalHintFaceletsElevation","viewer-link":"viewerLink","experimental-move-press-input":"experimentalMovePressInput","experimental-drag-input":"experimentalDragInput","experimental-title":"experimentalTitle","experimental-video-url":"experimentalVideoURL","experimental-competition-id":"experimentalCompetitionID","camera-latitude":"cameraLatitude","camera-longitude":"cameraLongitude","camera-distance":"cameraDistance","camera-latitude-limit":"cameraLatitudeLimit","tempo-scale":"tempoScale","experimental-sprite":"experimentalSprite","experimental-hint-sprite":"experimentalHintSprite"},rs=Object.fromEntries(Object.values(Ne).map(e=>[e,!0])),ns={experimentalMovePressCancelOptions:!0},kt,mr=Symbol("intersectedCallback");function is(e){kt??=new IntersectionObserver((t,r)=>{for(const n of t)n.isIntersecting&&n.intersectionRect.height>0&&(n.target[mr](),r.unobserve(n.target))}),kt.observe(e)}var xe=class extends es{controller=new Cn(this.experimentalModel,this);buttons;experimentalCanvasClickCallback=()=>{};constructor(e={}){super();for(const[t,r]of Object.entries(e)){if(!(rs[t]||ns[t])){console.warn(`Invalid config passed to TwistyPlayer: ${t}`);break}this[t]=r}}#e=new Me(this,"controls-",["auto"].concat(Object.keys(En)));#t=document.createElement("div");#r=document.createElement("div");#n=!1;connectedCallback(){this.addCSS(cr),is(this)}async[mr](){if(this.#n)return;this.#n=!0,this.addElement(this.#t).classList.add("visualization-wrapper"),this.addElement(this.#r).classList.add("error-elem"),this.#r.textContent="Error",this.experimentalModel.userVisibleErrorTracker.addFreshListener(t=>{const r=t.errors[0]??null;this.contentWrapper.classList.toggle("error",!!r),r&&(this.#r.textContent=r)});const e=new ar(this.experimentalModel,this.controller);this.contentWrapper.appendChild(e),this.buttons=new rr(this.experimentalModel,this.controller,this),this.contentWrapper.appendChild(this.buttons),this.experimentalModel.twistySceneModel.background.addFreshListener(t=>{this.contentWrapper.classList.toggle("checkered",["auto","checkered"].includes(t)),this.contentWrapper.classList.toggle("checkered-transparent",t==="checkered-transparent")}),this.experimentalModel.twistySceneModel.colorScheme.addFreshListener(t=>{this.contentWrapper.classList.toggle("dark-mode",["dark"].includes(t))}),this.experimentalModel.controlPanel.addFreshListener(t=>{this.#e.setValue(t)}),this.experimentalModel.visualizationStrategy.addFreshListener(this.#l.bind(this)),this.experimentalModel.puzzleID.addFreshListener(this.flash.bind(this))}#s="auto";experimentalSetFlashLevel(e){this.#s=e}flash(){this.#s==="auto"&&this.#i?.animate([{opacity:.25},{opacity:1}],{duration:250,easing:"ease-out"})}#i=null;#a=new Kt;#o=null;#l(e){if(e!==this.#o){this.#i?.remove(),this.#i?.disconnect();let t;switch(e){case"2D":case"experimental-2D-LL":case"experimental-2D-LL-face":{t=new Zt(this.experimentalModel.twistySceneModel,e);break}case"Cube3D":case"PG3D":{t=new $e(this.experimentalModel),this.#a.handleNewValue(t);break}default:throw new Error("Invalid visualization")}this.#t.appendChild(t),this.#i=t,this.#o=e}}async experimentalCurrentVantages(){this.connectedCallback();const e=this.#i;return e instanceof $e?e.experimentalVantages():[]}async experimentalCurrentCanvases(){const e=await this.experimentalCurrentVantages(),t=[];for(const r of e)t.push((await r.canvasInfo()).canvas);return t}async experimentalCurrentThreeJSPuzzleObject(e){this.connectedCallback();const r=await(await this.#a.promise).experimentalTwisty3DPuzzleWrapper(),n=r.twisty3DPuzzle(),i=(async()=>{await n,await new Promise(s=>setTimeout(s,0))})();if(e){const s=new ae(async()=>{});r.addEventListener("render-scheduled",async()=>{s.requestIsPending()||(s.requestAnimFrame(),await i,e())})}return n}jumpToStart(e){this.controller.jumpToStart(e)}jumpToEnd(e){this.controller.jumpToEnd(e)}play(){this.controller.togglePlay(!0)}pause(){this.controller.togglePlay(!1)}togglePlay(e){this.controller.togglePlay(e)}experimentalAddMove(e,t){this.experimentalModel.experimentalAddMove(e,t)}experimentalAddAlgLeaf(e,t){this.experimentalModel.experimentalAddAlgLeaf(e,t)}static get observedAttributes(){const e=[];for(const t of Object.keys(Ne))e.push(t,We+t);return e}experimentalRemoveFinalChild(){this.experimentalModel.experimentalRemoveFinalChild()}attributeChangedCallback(e,t,r){e.startsWith(We)&&(e=e.slice(We.length));const n=Ne[e];n&&(this[n]=r)}async experimentalScreenshot(e){return(await Mt(this.experimentalModel,e)).dataURL}async experimentalDownloadScreenshot(e){if(["2D","experimental-2D-LL","experimental-2D-LL-face"].includes(await this.experimentalModel.visualizationStrategy.get())){const r=await this.#i.currentTwisty2DPuzzleWrapper().twisty2DPuzzle(),n=new XMLSerializer().serializeToString(r.svgWrapper.svgElement),i=URL.createObjectURL(new Blob([n]));lr(i,e??await or(this.experimentalModel),"svg")}else await(await Mt(this.experimentalModel)).download(e)}};P.define("twisty-player",xe);var ss=class extends et{traverseAlg(e,t){const r=[];let n=0;for(const i of e.childAlgNodes()){const s=this.traverseAlgNode(i,{numMovesSoFar:t.numMovesSoFar+n});r.push(s.tokens),n+=s.numLeavesInside}return{tokens:Array.prototype.concat(...r),numLeavesInside:n}}traverseGrouping(e,t){const r=this.traverseAlg(e.alg,t);return{tokens:r.tokens,numLeavesInside:r.numLeavesInside*e.amount}}traverseMove(e,t){return{tokens:[{leaf:e,idx:t.numMovesSoFar}],numLeavesInside:1}}traverseCommutator(e,t){const r=this.traverseAlg(e.A,t),n=this.traverseAlg(e.B,{numMovesSoFar:t.numMovesSoFar+r.numLeavesInside});return{tokens:r.tokens.concat(n.tokens),numLeavesInside:r.numLeavesInside*2+n.numLeavesInside}}traverseConjugate(e,t){const r=this.traverseAlg(e.A,t),n=this.traverseAlg(e.B,{numMovesSoFar:t.numMovesSoFar+r.numLeavesInside});return{tokens:r.tokens.concat(n.tokens),numLeavesInside:r.numLeavesInside*2+n.numLeavesInside*2}}traversePause(e,t){return{tokens:[{leaf:e,idx:t.numMovesSoFar}],numLeavesInside:1}}traverseNewline(e,t){return{tokens:[],numLeavesInside:0}}traverseLineComment(e,t){return{tokens:[],numLeavesInside:0}}},as=W(ss),os=class extends x{getDefaultValue(){return""}},ls=class extends b{derive(e){return ur(e.value)}},cs=class extends K{getDefaultValue(){return{selectionStart:0,selectionEnd:0,endChangedMostRecently:!1}}async derive(e,t){const{selectionStart:r,selectionEnd:n}=e,i=await t,s=e.selectionStart===i.selectionStart&&e.selectionEnd!==(await t).selectionEnd;return{selectionStart:r,selectionEnd:n,endChangedMostRecently:s}}},ds=class extends b{derive(e){return e.selectionInfo.endChangedMostRecently?e.selectionInfo.selectionEnd:e.selectionInfo.selectionStart}},us=class extends b{derive(e){return as(e.algWithIssues.alg,{numMovesSoFar:0}).tokens}},hs=class extends b{derive(e){function t(n){if(n===null)return null;let i;return e.targetChar<n.leaf[te]?i="before":e.targetChar===n.leaf[te]?i="start":e.targetChar<n.leaf[he]?i="inside":e.targetChar===n.leaf[he]?i="end":i="after",{leafInfo:n,where:i}}let r=null;for(const n of e.leafTokens){if(e.targetChar<n.leaf[te]&&r!==null)return t(r);if(e.targetChar<=n.leaf[he])return t(n);r=n}return t(r)}},ms=class{valueProp=new os;selectionProp=new cs;targetCharProp=new ds({selectionInfo:this.selectionProp});algEditorAlgWithIssues=new ls({value:this.valueProp});leafTokensProp=new us({algWithIssues:this.algEditorAlgWithIssues});leafToHighlight=new hs({leafTokens:this.leafTokensProp,targetChar:this.targetCharProp})},ps="//";function gs(e){try{return j.fromString(e)}catch{return null}}function pr(e,t){const r=e.indexOf(t);return r===-1?[e,""]:[e.slice(0,r),e.slice(r)]}function Lt(e){const t=[];for(const r of e.split(`
`)){let[n,i]=pr(r,ps);n=n.replaceAll("’","'"),t.push(n+i)}return t.join(`
`)}function fs(e,t){const{value:r}=e,{selectionStart:n,selectionEnd:i}=e,s=r.slice(0,n),a=r.slice(i);t=t.replaceAll(`\r
`,`
`);const o=s.match(/\/\/[^\n]*$/),l=r[n-1]==="/"&&t[0]==="/",c=o||l,m=t.match(/\/\/[^\n]*$/);let h=t;if(c){const[y,z]=pr(t,`
`);h=y+Lt(z)}else h=Lt(t);const f=!c&&n!==0&&![`
`," "].includes(h[0])&&![`
`," "].includes(r[n-1]),w=!m&&i!==r.length&&![`
`," "].includes(h.at(-1))&&![`
`," "].includes(r[i]);function A(y,z){const I=y+h+z,p=!!gs(s+I+a);return p&&(h=I),p}f&&w&&A(" "," ")||f&&A(" ","")||w&&A(""," "),Z?.execCommand("insertText",!1,h)||e.setRangeText(h,n,i,"end")}var gr=new V;gr.replaceSync(`
:host {
  width: 384px;
  display: grid;
}

.wrapper {
  /*overflow: hidden;
  resize: horizontal;*/

  background: var(--background, none);
  display: grid;
}

textarea, .carbon-copy {
  grid-area: 1 / 1 / 2 / 2;

  width: 100%;
  font-family: sans-serif;
  line-height: 1.2em;

  font-size: var(--font-size, inherit);
  font-family: var(--font-family, sans-serif);

  box-sizing: border-box;

  padding: var(--padding, 0.5em);
  /* Prevent horizontal growth. */
  overflow-x: hidden;
}

textarea {
  resize: none;
  background: none;
  z-index: 2;
  border: 1px solid var(--border-color, rgba(0, 0, 0, 0.25));
  overflow: hidden;
}

.carbon-copy {
  white-space: pre-wrap;
  word-wrap: break-word;
  color: transparent;
  user-select: none;
  pointer-events: none;

  z-index: 1;
}

.carbon-copy .highlight {
  background: var(--highlight-color, rgba(255, 128, 0, 0.5));
  padding: 0.1em 0.2em;
  margin: -0.1em -0.2em;
  border-radius: 0.2em;
}

.wrapper.issue-warning textarea,
.wrapper.valid-for-puzzle-warning textarea {
  outline: none;
  border: 1px solid rgba(200, 200, 0, 0.5);
  background: rgba(255, 255, 0, 0.1);
}

.wrapper.issue-error textarea,
.wrapper.valid-for-puzzle-error textarea {
  outline: none;
  border: 1px solid red;
  background: rgba(255, 0, 0, 0.1);
}
`);var Le="for-twisty-player",Dt="placeholder",Ct="twisty-player-prop",vs=class extends B{model=new ms;#e=document.createElement("textarea");#t=document.createElement("div");#r=document.createElement("span");#n=document.createElement("span");#s=document.createElement("span");#i=new Me(this,"valid-for-puzzle-",["none","warning","error"]);#a=null;#o;get#l(){return this.#a===null?null:this.#a.experimentalModel[this.#o]}debugNeverRequestTimestamp=!1;constructor(e){super(),this.#t.classList.add("carbon-copy"),this.addElement(this.#t),this.#e.rows=1,this.addElement(this.#e),this.#r.classList.add("prefix"),this.#t.appendChild(this.#r),this.#n.classList.add("highlight"),this.#t.appendChild(this.#n),this.#s.classList.add("suffix"),this.#t.appendChild(this.#s),this.#e.placeholder="Alg",this.#e.setAttribute("spellcheck","false"),this.addCSS(gr),this.#e.addEventListener("input",()=>{this.#d=!0,this.onInput()}),this.#e.addEventListener("blur",()=>this.onBlur()),document.addEventListener("selectionchange",()=>this.onSelectionChange()),e?.twistyPlayer&&(this.twistyPlayer=e.twistyPlayer),this.#o=e?.twistyPlayerProp??"alg",e?.twistyPlayerProp==="alg"&&this.model.leafToHighlight.addFreshListener(t=>{t&&this.highlightLeaf(t.leafInfo.leaf)})}connectedCallback(){this.#e.addEventListener("paste",e=>{const t=e.clipboardData?.getData("text");t&&(fs(this.#e,t),e.preventDefault(),this.onInput())})}set algString(e){this.#e.value=e,this.onInput()}get algString(){return this.#e.value}set placeholder(e){this.#e.placeholder=e}#d=!1;onInput(){this.#n.hidden=!0,this.highlightLeaf(null);const e=this.#e.value.trimEnd();this.model.valueProp.set(e),this.#l?.set(e)}async onSelectionChange(){if(document.activeElement!==this||this.shadow.activeElement!==this.#e||this.#o!=="alg")return;const{selectionStart:e,selectionEnd:t}=this.#e;this.model.selectionProp.set({selectionStart:e,selectionEnd:t})}async onBlur(){}setAlgIssueClassForPuzzle(e){this.#i.setValue(e)}#u(e){return e.endsWith(`
`)?`${e} `:e}#c=null;highlightLeaf(e){if(e===null){this.#r.textContent="",this.#n.textContent="",this.#s.textContent=this.#u(this.#e.value);return}e!==this.#c&&(this.#c=e,this.#r.textContent=this.#e.value.slice(0,e[te]),this.#n.textContent=this.#e.value.slice(e[te],e[he]),this.#s.textContent=this.#u(this.#e.value.slice(e[he])),this.#n.hidden=!1)}get twistyPlayer(){return this.#a}set twistyPlayer(e){if(this.#a){console.warn("twisty-player reassignment/clearing is not supported");return}this.#a=e,e&&((async()=>this.algString=this.#l?(await this.#l.get()).alg.toString():"")(),this.#o==="alg"&&(this.#a?.experimentalModel.puzzleAlg.addFreshListener(t=>{if(t.issues.errors.length===0){this.setAlgIssueClassForPuzzle(t.issues.warnings.length===0?"none":"warning");const r=t.alg,n=j.fromString(this.algString);r.isIdentical(n)||(this.algString=r.toString(),this.onInput())}else this.setAlgIssueClassForPuzzle("error")}),this.model.leafToHighlight.addFreshListener(async t=>{if(t===null)return;const[r,n]=await Promise.all([await e.experimentalModel.indexer.get(),await e.experimentalModel.timestampRequest.get()]);if(n==="auto"&&!this.#d)return;const i=r.indexToMoveStartTimestamp(t.leafInfo.idx),s=r.moveDuration(t.leafInfo.idx);let a;switch(t.where){case"before":{a=i;break}case"start":case"inside":{a=i+s/4;break}case"end":case"after":{a=i+s;break}default:throw console.log("invalid where"),new Error("Invalid where!")}this.debugNeverRequestTimestamp||e.experimentalModel.timestampRequest.set(a)}),e.experimentalModel.currentLeavesSimplified.addFreshListener(async t=>{const n=(await e.experimentalModel.indexer.get()).getAnimLeaf(t.patternIndex);this.highlightLeaf(n)})))}attributeChangedCallback(e,t,r){switch(e){case Le:{const n=document.getElementById(r);if(!n){console.warn(`${Le}= elem does not exist`);return}if(!(n instanceof xe)){console.warn(`${Le}=is not a twisty-player`);return}this.twistyPlayer=n;return}case Dt:{this.placeholder=r;return}case Ct:{if(this.#a)throw console.log("cannot set prop"),new Error("cannot set prop after twisty player");this.#o=r;return}}}static get observedAttributes(){return[Le,Dt,Ct]}};P.define("twisty-alg-editor",vs);async function ws(e){return new Promise((t,r)=>{try{const n=document.getElementById(e);n&&t(n);const i=new MutationObserver(s=>{for(const a of s)a.attributeName==="id"&&a.target instanceof Element&&a.target.getAttribute("id")===e&&(t(a.target),i.disconnect())});i.observe(document.body,{attributeFilter:["id"],subtree:!0})}catch(n){r(n)}})}var fr=new V;fr.replaceSync(`
:host {
  display: inline;
  --comment-opacity: 0.4;
  --active-background-shade: rgba(66, 133, 244);
}

.wrapper {
  display: inline;
  --current-color: currentColor
}

a {
  color: currentColor;

  &:not(:hover) {
    text-decoration: none;
  }

  &:hover {
    background: color-mix(in oklab, currentColor 20%, transparent);
  }

  &:active {
    color: currentColor;
    animation: 1s linear flash;
  }
}

@keyframes flash {
  from { opacity: 0.5; }
  to { opacity: 1; }
}

twisty-alg-leaf-elem.twisty-alg-line-comment {
  opacity: var(--comment-opacity);
}

.current-move {
  background: color-mix(in oklab, var(--active-background-shade) 30%, transparent);
  margin-left: -0.1em;
  margin-right: -0.1em;
  padding-left: 0.1em;
  padding-right: 0.1em;
  border-radius: 0.1em;
}
`);var ys=.25,ne=class extends ge{algOrAlgNode;constructor(e,t,r,n,i,s){if(super(),this.algOrAlgNode=n,this.classList.add(e),s){const a=this.appendChild(document.createElement("a"));a.href="#",a.textContent=t,a.addEventListener("click",o=>{o.preventDefault(),r.twistyAlgViewer.jumpToIndex(r.earliestMoveIndex,i)})}else this.appendChild(document.createElement("span")).textContent=t}pathToIndex(e){return[]}setCurrentMove(e){this.classList.toggle("current-move",e)}};P.define("twisty-alg-leaf-elem",ne);var ie=class extends ge{queue=[];algOrAlgNode;constructor(e,t){super(),this.algOrAlgNode=t,this.classList.add(e)}addString(e){const t=document.createElement("span");t.textContent=e,this.queue.push(t)}addElem(e){return this.queue.push(e.element),e.moveCount}flushQueue(e=$.Forwards){for(const t of vr(this.queue,e))this.append(t);this.queue=[]}pathToIndex(e){return[]}};P.define("twisty-alg-wrapper-elem",ie);function Ms(e){return e===$.Forwards?$.Backwards:$.Forwards}function xs(e,t){return t<0?Ms(e):e}function vr(e,t){if(t===$.Forwards)return e;const r=Array.from(e);return r.reverse(),r}var bs=class extends et{traverseAlg(e,t){let r=0;const n=new ie("twisty-alg-alg",e);let i=!0;for(const s of zr(e.childAlgNodes(),t.direction))i||n.addString(" "),i=!1,s.as(ct)?.experimentalNISSGrouping&&n.addString("^("),s.as(Pe)?.experimentalNISSPlaceholder||(r+=n.addElem(this.traverseAlgNode(s,{earliestMoveIndex:t.earliestMoveIndex+r,twistyAlgViewer:t.twistyAlgViewer,direction:t.direction}))),s.as(ct)?.experimentalNISSGrouping&&n.addString(")");return n.flushQueue(t.direction),{moveCount:r,element:n}}traverseGrouping(e,t){const r=e.experimentalAsSquare1Tuple(),n=xs(t.direction,e.amount);let i=0;const s=new ie("twisty-alg-grouping",e);return s.addString("("),r?(i+=s.addElem({moveCount:1,element:new ne("twisty-alg-move",r[0].amount.toString(),t,r[0],!0,!0)}),s.addString(", "),i+=s.addElem({moveCount:1,element:new ne("twisty-alg-move",r[1].amount.toString(),t,r[1],!0,!0)})):i+=s.addElem(this.traverseAlg(e.alg,{earliestMoveIndex:t.earliestMoveIndex+i,twistyAlgViewer:t.twistyAlgViewer,direction:n})),s.addString(`)${e.experimentalRepetitionSuffix}`),s.flushQueue(),{moveCount:i*Math.abs(e.amount),element:s}}traverseMove(e,t){const r=new ne("twisty-alg-move",e.toString(),t,e,!0,!0);return t.twistyAlgViewer.highlighter.addMove(e[te],r),{moveCount:1,element:r}}traverseCommutator(e,t){let r=0;const n=new ie("twisty-alg-commutator",e);n.addString("["),n.flushQueue();const[i,s]=vr([e.A,e.B],t.direction);return r+=n.addElem(this.traverseAlg(i,{earliestMoveIndex:t.earliestMoveIndex+r,twistyAlgViewer:t.twistyAlgViewer,direction:t.direction})),n.addString(", "),r+=n.addElem(this.traverseAlg(s,{earliestMoveIndex:t.earliestMoveIndex+r,twistyAlgViewer:t.twistyAlgViewer,direction:t.direction})),n.flushQueue(t.direction),n.addString("]"),n.flushQueue(),{moveCount:r*2,element:n}}traverseConjugate(e,t){let r=0;const n=new ie("twisty-alg-conjugate",e);n.addString("[");const i=n.addElem(this.traverseAlg(e.A,{earliestMoveIndex:t.earliestMoveIndex+r,twistyAlgViewer:t.twistyAlgViewer,direction:t.direction}));return r+=i,n.addString(": "),r+=n.addElem(this.traverseAlg(e.B,{earliestMoveIndex:t.earliestMoveIndex+r,twistyAlgViewer:t.twistyAlgViewer,direction:t.direction})),n.addString("]"),n.flushQueue(),{moveCount:r+i,element:n}}traversePause(e,t){return e.experimentalNISSGrouping?this.traverseAlg(e.experimentalNISSGrouping.alg,t):{moveCount:1,element:new ne("twisty-alg-pause",".",t,e,!0,!0)}}traverseNewline(e,t){const r=new ie("twisty-alg-newline",e);return r.append(document.createElement("br")),{moveCount:0,element:r}}traverseLineComment(e,t){return{moveCount:0,element:new ne("twisty-alg-line-comment",`//${e.text}`,t,e,!1,!1)}}},Ts=W(bs),Ss=class{moveCharIndexMap=new Map;currentElem=null;addMove(e,t){this.moveCharIndexMap.set(e,t)}set(e){const t=e?this.moveCharIndexMap.get(e[te])??null:null;this.currentElem!==t&&(this.currentElem?.setCurrentMove(!1),t?.setCurrentMove(!0),this.currentElem=t)}},wr=class extends B{highlighter=new Ss;#e;#t;#r=null;lastClickTimestamp=null;constructor(e){super({mode:"open"}),this.addCSS(fr),e?.twistyPlayer&&(this.twistyPlayer=e?.twistyPlayer)}connectedCallback(){}setAlg(e){this.#t?.isIdentical(e)||(this.#e=Ts(e,{earliestMoveIndex:0,twistyAlgViewer:this,direction:$.Forwards}).element,this.#t=e,this.contentWrapper.textContent="",this.contentWrapper.appendChild(this.#e))}get twistyPlayer(){return this.#r}set twistyPlayer(e){this.#n(e)}async#n(e){if(this.#r){console.warn("twisty-player reassignment is not supported");return}if(e===null)throw new Error("clearing twistyPlayer is not supported");this.#r=e,this.#r.experimentalModel.alg.addFreshListener(t=>{this.setAlg(t.alg)}),e.experimentalModel.currentMoveInfo.addFreshListener(t=>{let r=t.currentMoves[0];if(r??=t.movesStarting[0],r??=t.movesFinishing[0],!r)this.highlighter.set(null);else{const n=r.move;this.highlighter.set(n)}}),e.experimentalModel.detailedTimelineInfo.addFreshListener(t=>{t.timestamp!==this.lastClickTimestamp&&(this.lastClickTimestamp=null)})}async jumpToIndex(e,t){const r=this.#r;if(r){r.pause();const n=(async()=>{const i=await r.experimentalModel.indexer.get(),s=t?i.moveDuration(e)*ys:0;return i.indexToMoveStartTimestamp(e)+i.moveDuration(e)-s})();r.experimentalModel.timestampRequest.set(await n),this.lastClickTimestamp===await n?(r.play(),this.lastClickTimestamp=null):this.lastClickTimestamp=await n}}async attributeChangedCallback(e,t,r){if(e==="for"){let n=document.getElementById(r);if(n||console.info("for= elem does not exist, waiting for one"),await customElements.whenDefined("twisty-player"),n=await ws(r),!(n instanceof xe)){console.warn("for= elem is not a twisty-player");return}this.twistyPlayer=n}}static get observedAttributes(){return["for"]}};P.define("twisty-alg-viewer",wr);var Ee=new V;Ee.replaceSync(`
.wrapper {
  background: rgb(255, 245, 235);
  border: 1px solid rgba(0, 0, 0, 0.25);

  /* Workaround from https://stackoverflow.com/questions/40010597/how-do-i-apply-opacity-to-a-css-color-variable */
  --text-color: 0, 0, 0;
  --heading-background: 255, 230, 210;

  color: rgb(var(--text-color));
}

.setup-alg, twisty-alg-viewer {
  padding: 0.5em 1em;
}

.heading {
  background: rgba(var(--heading-background), 1);
  color: rgba(var(--text-color), 1);
  font-weight: bold;
  padding: 0.25em 0.5em;
  display: grid;
  grid-template-columns: auto 1fr;

  /* For the move count hover elems. */
  position: sticky;
}

.heading.title {
  background: rgb(255, 245, 235);
  font-size: 150%;
  white-space: pre-wrap;
}

.heading .move-count {
  font-weight: initial;
  text-align: right;
  color: rgba(var(--text-color), 0.4);
}

.wrapper.dark-mode .heading .move-count {
  color: rgba(var(--text-color), 0.7);
}

.heading a {
  text-decoration: none;
  color: inherit;
}

twisty-player {
  width: 100%;
  min-height: 128px;
  height: 288px;
  resize: vertical;
  overflow-y: hidden;
}

twisty-player + .heading {
  padding-top: 0.5em;
}

twisty-alg-viewer {
  display: inline-block;
}

.wrapper {
  container-type: inline-size;
}

.scrollable-region {
  border-top: 1px solid rgba(0, 0, 0, 0.25);
}

.scrollable-region {
  max-height: 18em;
  overflow-y: auto;
}

@container (min-width: 512px) {
  .responsive-wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  twisty-player {
    height: 320px
  }
  .scrollable-region {
    border-top: none;
    border-left: 1px solid rgba(0, 0, 0, 0.25);
    contain: strict;
    max-height: 100cqh;
  }
}

.wrapper:fullscreen,
.wrapper:fullscreen .responsive-wrapper {
  width: 100%;
  height: 100%;
}

.wrapper:fullscreen twisty-player,
.wrapper:fullscreen .scrollable-region {
  height: 50%;
}

@container (min-width: 512px) {
  .wrapper:fullscreen twisty-player,
  .wrapper:fullscreen .scrollable-region {
    height: 100%;
  }
}

/* TODO: dedup with Twizzle Editor */
.move-count > span:hover:before {
  background-color: rgba(var(--heading-background), 1);
  color: rgba(var(--text-color), 1);
  backdrop-filter: blur(4px);
  z-index: 100;
  position: absolute;
  padding: 0.5em;
  top: 1.5em;
  right: 0;
  content: attr(data-before);
  white-space: pre-wrap;
  text-align: left;
}

.move-count > span:hover {
  color: rgba(var(--text-color), 1);
  cursor: help;
}
`);var yr=new V;yr.replaceSync(`
.wrapper {
  background: white;
  --heading-background: 232, 239, 253
}

.wrapper.dark-mode {
  --text-color: 236, 236, 236;
  --heading-background: 29, 29, 29;
}

.scrollable-region {
  overflow-y: auto;
}

.wrapper.dark-mode {
  background: #262626;
  --text-color: 142, 142, 142;
  border-color: #FFFFFF44;
}

.wrapper.dark-mode .heading:not(.title) {
  background: #1d1d1d;
}

.heading.title {
  background: none;
}
`);function zs(e="",t=location.href){const r={alg:"alg","setup-alg":"experimental-setup-alg","setup-anchor":"experimental-setup-anchor",puzzle:"puzzle",stickering:"experimental-stickering","puzzle-description":"experimental-puzzle-description",title:"experimental-title","video-url":"experimental-video-url",competition:"experimental-competition-id"},n=new URL(t).searchParams,i={};for(const[s,a]of Object.entries(r)){const o=n.get(e+s);if(o!==null){const l=Ne[a];i[l]=o}}return i}var De="outer block moves (e.g. R, Rw, or 4r)",Ce="inner block moves (e.g. M or 2-5r)",Et={[T.OuterBlockTurnMetric]:`HTM = OBTM ("Outer Block Turn Metric"):
• ${Ce} count as 2 turns
• ${De} count as 1 turn
• rotations (e.g. x) count as 0 turns`,[T.OuterBlockQuantumTurnMetric]:`QTM = OBQTM ("Outer Block Quantum Turn Metric"):
• ${Ce} count as 2 turns per quantum (e.g. M2 counts as 4)
• ${De} count as 1 turn per quantum (e.g. R2 counts as 2)
• rotations (e.g. x) count as 0 turns`,[T.RangeBlockTurnMetric]:`STM = RBTM ("Range Block Turn Metric"):
• ${Ce} count as 1 turn
• ${De} count as 1 turn
• rotations (e.g. x) count as 0 turns`,[T.RangeBlockQuantumTurnMetric]:`SQTM = RBQTM ("Range Block Quantum Turn Metric"):
• ${Ce} count as 1 turn per quantum (e.g. M2 counts as 2)
• ${De} count as 1 turn per quantum (e.g. R2 counts as 2)
• rotations (e.g. x) count as 0 turns`,[T.ExecutionTurnMetric]:`ETM ("Execution Turn Metric"):
• all moves (including rotations) count as 1 turn`},As={[T.OuterBlockTurnMetric]:"OB",[T.OuterBlockQuantumTurnMetric]:"OBQ",[T.RangeBlockTurnMetric]:"RB",[T.RangeBlockQuantumTurnMetric]:"RBQ",[T.ExecutionTurnMetric]:"E"},Is=class extends B{twistyPlayer=null;a=null;options;constructor(e){super({mode:"open"}),this.options=e}#e(){if(this.contentWrapper.textContent="",this.a){const t=this.contentWrapper.appendChild(document.createElement("span"));t.textContent="❗️",t.title="Could not show a player for link",this.addElement(this.a)}this.removeCSS(Ee);const e=this.shadow.adoptedStyleSheets.indexOf(Ee);typeof e<"u"&&this.shadow.adoptedStyleSheets.splice(e,e+1),this.#t?.remove()}#t;#r;#n;#s;async connectedCallback(){if(this.#n=this.addElement(document.createElement("div")),this.#n.classList.add("responsive-wrapper"),this.options?.colorScheme==="dark"&&this.contentWrapper.classList.add("dark-mode"),this.addCSS(Ee),this.options?.cdnForumTweaks&&this.addCSS(yr),this.a=this.querySelector("a"),!this.a)return;const e=zs("",this.a.href),t=this.a?.href,{hostname:r,pathname:n}=new URL(t);if(r!=="alpha.twizzle.net"){this.#e();return}if(["/edit/","/explore/"].includes(n)){const i=n==="/explore/";if(e.puzzle&&!(e.puzzle in Ft)){const o=(await Ot(async()=>{const{getPuzzleDescriptionString:l}=await import("./puzzle-geometry-C6rvLvAY.js");return{getPuzzleDescriptionString:l}},__vite__mapDeps([5,1,2]))).getPuzzleDescriptionString(e.puzzle);delete e.puzzle,e.experimentalPuzzleDescription=o}if(this.twistyPlayer=this.#n.appendChild(new xe({background:this.options?.cdnForumTweaks?"checkered-transparent":"checkered",colorScheme:this.options?.colorScheme==="dark"?"dark":"light",...e,viewerLink:i?"experimental-twizzle-explorer":"auto"})),this.twistyPlayer.fullscreenElement=this.contentWrapper,e.experimentalTitle&&(this.twistyPlayer.experimentalTitle=e.experimentalTitle),this.#r=this.#n.appendChild(document.createElement("div")),this.#r.classList.add("scrollable-region"),e.experimentalTitle&&this.#i(e.experimentalTitle).classList.add("title"),e.experimentalSetupAlg){this.#i("Setup",async()=>(await this.twistyPlayer?.experimentalModel.setupAlg.get())?.alg.toString()??null);const o=this.#r.appendChild(document.createElement("div"));o.classList.add("setup-alg"),o.textContent=new j(e.experimentalSetupAlg).toString()}const s=this.#i("Moves",async()=>(await this.twistyPlayer?.experimentalModel.alg.get())?.alg.toString()??null);this.#s=s.appendChild(ks(this.twistyPlayer.experimentalModel)),this.#s.classList.add("move-count"),this.#r.appendChild(new wr({twistyPlayer:this.twistyPlayer})).part.add("twisty-alg-viewer")}else this.#e()}#i(e,t){const r=this.#r.appendChild(document.createElement("div"));r.classList.add("heading");const n=r.appendChild(document.createElement("span"));if(n.textContent=e,t){n.textContent+=" ";const i=n.appendChild(document.createElement("a"));i.textContent="📋",i.href="#",i.title="Copy to clipboard";async function s(a){i.textContent=a,await new Promise(o=>setTimeout(o,2e3)),i.textContent===a&&(i.textContent="📋")}i.addEventListener("click",async a=>{a.preventDefault(),i.textContent="📋…";const o=await t();if(o)try{await navigator.clipboard.writeText(o),s("📋✅")}catch(l){throw s("📋❌"),l}else s("📋❌")})}return r}};P.define("twizzle-link",Is);function ks(e,t=document.createElement("span")){async function r(){const[n,i]=await Promise.all([e.puzzleAlg.get(),e.puzzleLoader.get()]);if(n.issues.errors.length!==0){t.textContent="";return}let s=!0;function a(o){s?s=!1:t.append(")(");const l=t.appendChild(document.createElement("span")),c=wn(i,o,n.alg);l.append(`${As[o]}: `);const m=l.appendChild(document.createElement("span"));m.textContent=c.toString(),m.classList.add("move-number"),l.setAttribute("data-before",Et[o]??""),l.setAttribute("title",Et[o]??"")}t.textContent="(",i.id==="3x3x3"?(a(T.OuterBlockTurnMetric),a(T.OuterBlockQuantumTurnMetric),a(T.RangeBlockTurnMetric)):i.pg&&(a(T.RangeBlockTurnMetric),a(T.RangeBlockQuantumTurnMetric)),a(T.ExecutionTurnMetric),t.append(")")}return e.puzzleAlg.addFreshListener(r),e.puzzleID.addFreshListener(r),t}function Ke(e){return new j(e).invert()}function Ls(e,t){return e.defaultPattern().applyAlg(Ke(t))}const Je=Object.freeze({latitude:29,longitude:34,distance:8}),Pt=20,Nt=1.5;async function Ds(e,t){const r=e.camera,n=await e.camera(),i=await e.renderer(),s=i.render,a=t.onPositionChange;i.setPixelRatio(Math.min(window.devicePixelRatio||1,Nt));const o=new Nr(-2,2,2,-2,.1,100);let l=!1,c=!1;t.updateWorldMatrix(!0,!0);const m=new Rr;t.traverseVisible(d=>{d.isMesh&&(d.geometry.computeBoundingBox(),m.union(d.geometry.boundingBox.clone().applyMatrix4(d.matrixWorld)))});const h=m.getBoundingSphere(new Fr),f=h.center,w=h.radius,A=w*1.25,N=Math.max(4.5,w*1.15/Math.sin(Pt*Math.PI/360)),y=new Or,z=e.contentWrapper;let I=z.clientWidth,p=z.clientHeight;const F=new WeakMap;let U=!0;const R=new Map(Object.values(t.pieces).flat().map(d=>[d,d.visible]));function oe(){if(U){for(const[d,M]of R)d.visible=M&&(!c||d.matrix.elements[13]>.5);U=!1}}t.onPositionChange=function(...d){const M=a.apply(this,d);return c&&(U=!0),M};function v(d){if(I<=0||p<=0)return;const M=I/p,_=2*Math.atan(Math.tan(Pt*Math.PI/360)/Math.min(M,1))*180/Math.PI,E=A/Math.min(M,1),Y=F.get(d);(!Y||Y.width!==I||Y.height!==p||Y.zoom!==d.zoom||Y.near!==d.near||Y.far!==d.far||d.view?.enabled||(d.isPerspectiveCamera?d.aspect!==M||d.fov!==_:d.left!==-E*M||d.right!==E*M||d.top!==E||d.bottom!==-E))&&(i.getSize(y),(y.x!==I||y.y!==p)&&i.setSize(I,p,!0),d.view&&(d.view.enabled=!1),d.isPerspectiveCamera?(d.aspect=M,d.fov=_):(d.left=-E*M,d.right=E*M,d.top=E,d.bottom=-E),d.updateProjectionMatrix(),F.set(d,{width:I,height:p,zoom:d.zoom,near:d.near,far:d.far}))}function le(){const{latitude:d,longitude:M,distance:_}=Je;n.position.copy(f).add(new He().setFromSphericalCoords(Math.max(_,N),(90-d)*Math.PI/180,M*Math.PI/180)),n.up.set(0,1,0),n.zoom=1,n.near=.1,n.far=100,n.lookAt(f),n.updateMatrixWorld(),v(n)}function be(){o.position.copy(f).add(new He(0,Je.distance,0)),o.up.set(0,0,-1),o.zoom=1,o.lookAt(f),o.updateMatrixWorld(),v(o)}le();function J(){l?be():le(),e.scheduleRender()}e.camera=async()=>l?o:n,i.render=function(d,M){return(M===o||M===n)&&v(M),oe(),s.call(this,d,M)};const Te=new ResizeObserver(([d])=>{const M=Math.round(d.contentRect.width),_=Math.round(d.contentRect.height),E=Math.min(window.devicePixelRatio||1,Nt);M===I&&_===p&&i.getPixelRatio()===E||(I=M,p=_,i.getPixelRatio()!==E&&i.setPixelRatio(E),v(l?o:n),e.scheduleRender())});return Te.observe(z),{get camera(){return l?o:n},get topDown(){return l},target:f,minDistance:N,setTopDown(d){return l===d?!1:(l=d,J(),!0)},setLastLayerOnly(d){c!==d&&(c=d,U=!0,oe(),e.scheduleRender())},resetCamera:J,dispose(){Te.disconnect(),e.camera=r,i.render=s,t.onPositionChange=a;for(const[d,M]of R)d.visible=M}}}const ue=Je;function se(){return new DOMException("Đã hủy tải mô phỏng.","AbortError")}function Cs(e,t){if(t?.aborted)return Promise.reject(se());const r=e.getBoundingClientRect();return r.height&&r.width&&r.bottom>0&&r.top<innerHeight?Promise.resolve():new Promise((n,i)=>{const s=()=>{o.disconnect(),t?.removeEventListener("abort",a)},a=()=>{s(),i(se())},o=new IntersectionObserver(l=>{l.some(c=>c.isIntersecting&&c.intersectionRect.height>0)&&(s(),n())});t?.addEventListener("abort",a,{once:!0}),o.observe(e)})}function Es(){const e=document.createElement("canvas");let t=null;try{t=e.getContext("webgl2")}catch{}if(!t)throw new Error("Trình duyệt chưa hỗ trợ hoặc đang chặn WebGL 2. Bật tăng tốc phần cứng trong Chrome / Edge rồi thử lại.");t.getExtension("WEBGL_lose_context")?.loseContext()}async function Ps(e,t){let r,n;try{return await Promise.race([e,new Promise((i,s)=>{if(n=()=>s(se()),t?.addEventListener("abort",n,{once:!0}),t?.aborted){n();return}r=setTimeout(()=>s(new Error("Không thể tạo WebGL trong 20 giây. Kiểm tra cài đặt tăng tốc phần cứng rồi thử lại.")),2e4)})])}finally{clearTimeout(r),n&&t?.removeEventListener("abort",n)}}async function Ns({mount:e,algorithm:t,setupAlgorithm:r,onProgress:n,onPattern:i,onError:s,signal:a}){await Cs(e,a),Es();const o=new xe({puzzle:"3x3x3",alg:t,experimentalSetupAlg:r??Ke(t),experimentalSetupAnchor:"start",background:"none",controlPanel:"none",viewerLink:"none",hintFacelets:"none",backView:"none",experimentalDragInput:"none",experimentalMovePressInput:"none",experimentalInitialHintFaceletsAnimation:"none",cameraLatitude:ue.latitude,cameraLongitude:ue.longitude,cameraDistance:ue.distance,cameraLatitudeLimit:90,tempoScale:1});o.indexer="simple",o.timestamp=0,o.setAttribute("aria-label","Khối Rubik 3D tương tác"),e.replaceChildren(o);const l=o.experimentalModel;let c=null,m=[0],h=!1,f=!1,w=0;const A=new Set;let N=!1,y=0,z=0,I=0,p=!1,F=!1,U=[],R=[],oe=!0,v=null,le=()=>{};const be=new Map,J=new Br,Te=new He;function d(){if(!(!v||p))for(const u of U)u.scheduleRender()}function M(){!v||p||R[0]?.topDown||(J.setFromVector3(Te.copy(v.object.position).sub(v.target)),l.twistySceneModel.orbitCoordinatesRequest.set({latitude:90-J.phi*180/Math.PI,longitude:J.theta*180/Math.PI,distance:J.radius}))}function _(u){oe=u,v&&(v.enabled=u),e.style.touchAction=u?"none":"pan-y"}function E(){v?.removeEventListener("change",d),v?.removeEventListener("end",M),v?.dispose(),v=new Vr(R[0].camera,e),v.enableDamping=!1,v.enablePan=!1,v.target.copy(R[0].target),v.minDistance=R[0].minDistance,v.maxDistance=Math.max(12,R[0].minDistance*2),v.minZoom=.7,v.maxZoom=2.2,v.minPolarAngle=Math.PI/180,v.maxPolarAngle=Math.PI*179/180,v.rotateSpeed=.65,v.zoomSpeed=.7,v.update(),v.addEventListener("change",d),v.addEventListener("end",M),_(oe)}function Y({topDown:u=!1,lastLayerOnly:S=!1}={}){if(p||!R.length)return;const k=R.map(L=>L.setTopDown(u)).some(Boolean);for(const L of R)L.setLastLayerOnly(S);e.dataset.projection=u?"orthographic":"perspective",e.dataset.lastLayerOnly=String(S),k&&E(),k&&!u&&l.twistySceneModel.orbitCoordinatesRequest.set({...ue})}function Se(u){!p&&!F&&i?.(u)}function ze(){if(!c||p||F)return;const u=m.length-1,S=y>=z-.01,k=m.slice(1).filter(Ie=>Ie<=y+.01).length,L=y<=0?-1:S?u-1:h?Math.min(c.timestampToIndex(y),u-1):Math.max(0,k-(Math.abs(y-m[k])<.01?1:0)),Ae=S&&N;Ae&&(N=!1),n({timestamp:y,duration:z,playing:h,completed:k,activeIndex:L,finished:Ae,step:y<=0?0:S?u:L+1,ratio:z?y/z:0,atStart:y<=0,atEnd:S})}function nt(u){y=u.timestamp,h&&y<z-.01&&(N=!0),ze()}function Fe(u){if(u.playing&&(p||F||!f||!e.isConnected||!e.getClientRects().length)){o.pause();return}h=u.playing,h||(f=!1),h&&y<z-.01&&(N=!0),ze()}function it(u){u.errors.length&&!p&&s(new Error(u.errors.join(`
`)))}function st(u){u.preventDefault(),p||(o.pause(),s(new Error("Kết nối đồ họa 3D bị gián đoạn. Bấm Thử lại để dựng lại khối Rubik.")))}l.detailedTimelineInfo.addFreshListener(nt),l.currentPattern.addFreshListener(Se),l.playingInfo.addFreshListener(Fe),l.userVisibleErrorTracker.addFreshListener(it);function Oe(){if(!p){p=!0,I+=1,w+=1,f=!1,h=!1,o.pause(),l.detailedTimelineInfo.removeFreshListener(nt),l.currentPattern.removeFreshListener(Se),A.size?Promise.allSettled([...A]).then(()=>{o.pause(),l.playingInfo.removeFreshListener(Fe)}):l.playingInfo.removeFreshListener(Fe),l.userVisibleErrorTracker.removeFreshListener(it),a?.removeEventListener("abort",je),v?.removeEventListener("change",d),v?.removeEventListener("end",M),v?.dispose();for(const u of R)u.dispose();le();for(const[u,S]of be)u.removeEventListener("webglcontextlost",st),S.dispose();for(const u of U)u.disconnect();o.remove()}}function je(){Oe()}a?.addEventListener("abort",je,{once:!0});async function at(u,S=!1,k){if(p)return;const L=++I,Ae=++w;F=!0,f=!1,o.pause(),h=!1,N=!1,o.alg=u,o.experimentalSetupAlg=k??Ke(u),o.timestamp=0;const Ie=await l.puzzleAlg.get();if(L!==I||p)return;if(Ie.issues.errors.length)throw new Error(Ie.issues.errors.join(`
`));const Mr=await l.indexer.get();if(L!==I||p)return;c=Mr,z=c.algDuration(),m=Array.from({length:c.numAnimatedLeaves()},(Fs,br)=>c.indexToMoveStartTimestamp(br)),m.push(z),y=0,o.timestamp=0;const[,xr]=await Promise.all([l.detailedTimelineInfo.get(),l.currentPattern.get()]);L!==I||p||(F=!1,Se(xr),ze(),S&&Ae===w&&e.isConnected&&e.getClientRects().length&&Ve())}function ce(){w+=1,f=!1,h=!1,o.pause(),ze()}function Ve(){if(p||F||!e.isConnected||!e.getClientRects().length)return;const u=++w;f=!0;const S=(async()=>{await l.coarseTimelineInfo.get(),!(p||u!==w||!e.isConnected||!e.getClientRects().length)&&(f=!0,o.play(),await l.coarseTimelineInfo.get(),(p||u!==w||!e.isConnected||!e.getClientRects().length)&&o.pause())})();A.add(S),S.then(()=>A.delete(S),k=>{A.delete(S),ce(),p||s(k)})}function Be(u){!c||F||p||(ce(),N=!1,o.timestamp=m[Math.max(0,Math.min(u,m.length-1))])}try{if(await Ps((async()=>{const u=await o.experimentalCurrentThreeJSPuzzleObject();if(p)throw se();if(le=Er(u),U=Array.from(await o.experimentalCurrentVantages()),!U.length)throw new Error("Không tìm thấy vùng vẽ 3D.");await Promise.all(U.map(async k=>{const L=await k.renderer();if(p)throw se();L.outputColorSpace=jr,L.shadowMap.enabled=!1,be.set(L.domElement,L),L.domElement.addEventListener("webglcontextlost",st),await k.render()}));const S=await Promise.all(U.map(k=>Ds(k,u)));if(p){for(const k of S)k.dispose();throw se()}R=S,E(),Y(),await at(t,!1,r)})(),a),a?.removeEventListener("abort",je),a?.aborted)throw new DOMException("Đã hủy tải mô phỏng.","AbortError")}catch(u){throw Oe(),u}return{load:at,dispose:Oe,toggle(){h||f?ce():Ve()},play:Ve,pause:ce,reset(){Be(0)},setSpeed(u){o.tempoScale=u},setInspect:_,setView:Y,resetCamera(){if(!p){for(const u of R)u.resetCamera();E(),R[0]?.topDown||l.twistySceneModel.orbitCoordinatesRequest.set({...ue})}},seekRatio(u){F||p||(ce(),N=!1,o.timestamp=Math.max(0,Math.min(1,u))*z)},seekStep:Be,stepBy(u){const S=m.slice(1).filter(L=>L<=y+.01).length,k=Math.abs(y-m[S])<.01;Be(S+(u>0?1:k?-1:0))}}}async function Rs(){const[e,t]=await Promise.all([_e.kpuzzle(),_e.llFaceSVG()]),r=new Map;function n(a){for(const o of a.querySelectorAll("rect, polygon, path")){const l=o.style.fill.match(/url\(["']?#([^"')]+)["']?\)/)?.[1],c=l?a.querySelector(`[id="${l}"] stop`)?.getAttribute("stop-color"):o.style.fill;c&&(o.style.fill=Pr[c]||c),o.setAttribute("stroke","#374151"),o.setAttribute("stroke-width","4"),/^(CORNERS|EDGES|CENTERS)-l\d+-o\d+$/.test(o.id)&&o.setAttribute("data-facelet",o.id),o.removeAttribute("id")}for(const o of a.querySelectorAll("defs, title"))o.remove();for(const o of a.querySelectorAll("[id]"))o.removeAttribute("id");return a.removeAttribute("width"),a.removeAttribute("height"),a.setAttribute("aria-hidden","true"),a.setAttribute("focusable","false"),a}function i(a){const o=new Gt(e,t);o.drawPattern(a);const l=n(o.svgElement);return l.setAttribute("x","0"),l.setAttribute("y","0"),l.setAttribute("width","3"),l.setAttribute("height","3"),l.setAttribute("preserveAspectRatio","none"),l.style.maxWidth="none",l.style.maxHeight="none",l.outerHTML}function s(a,o){const l=i(a),c=i(a.applyAlg("x")),m=i(a.applyAlg("z'"));return`<svg class="case-isometric-diagram${o==="F2L"?" f2l-isometric-diagram":""}" viewBox="-0.08 -0.08 6.16 6.16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <g data-face="F" transform="matrix(1 0.5 0 1 0 1.5)">${c}</g>
      <g data-face="R" transform="matrix(1 -0.5 0 1 3 3)"><g transform="matrix(0 1 -1 0 3 0)">${m}</g></g>
      <g data-face="U" transform="matrix(1 0.5 -1 0.5 3 0)">${l}</g>
      <path class="case-cube-outline" d="M0 1.5 3 0 6 1.5 6 4.5 3 6 0 4.5Z" />
    </svg>`}return a=>{const o=`${a.id}:${a.setup??a.alg}`;if(r.has(o))return r.get(o);const l=a.setup!==void 0?e.defaultPattern().applyAlg(a.setup):Ls(e,a.alg),c=a.category==="F2L"?s(l,a.category):Ur(l,a.category,{mini:!0,idPrefix:`case-${a.id}`});return r.set(o,c),c}}const qs=Object.freeze(Object.defineProperty({__proto__:null,createCubePlayer:Ns,createDiagramRenderer:Rs},Symbol.toStringTag,{value:"Module"}));export{Yr as T,Hr as a,q as b,Ns as c,qs as d,Us as h};
