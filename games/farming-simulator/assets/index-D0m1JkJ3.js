const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./FBXModelLoader-C5MuOKY8.js","./preload-helper-HclGiUj8.js","./GLTFModelLoader-CimlYRCX.js"])))=>i.map(i=>d[i]);
import{t as e}from"./preload-helper-HclGiUj8.js";import{A as t,At as n,C as r,Cn as i,D as a,Dn as o,Dt as s,E as c,En as l,Et as u,Fn as d,Gn as f,Gt as p,H as m,I as h,In as g,Jn as _,Kt as v,L as y,Ln as b,M as x,Mt as S,N as C,Nn as w,Nt as T,O as E,On as D,P as O,Pn as ee,Qn as te,R as k,Rt as ne,S as A,Sn as re,T as ie,Tt as ae,U as oe,Un as se,V as j,Vt as ce,W as le,Wn as ue,Xn as de,Yn as fe,_ as pe,_r as me,_t as he,a as ge,ar as M,at as _e,b as ve,br as N,bt as P,c as F,cr as ye,ct as I,dr as be,er as xe,et as Se,f as Ce,fr as we,g as Te,gr as Ee,gt as L,h as De,hr as Oe,ht as ke,i as Ae,ir as je,it as Me,jt as Ne,k as Pe,kt as Fe,l as R,lr as Ie,lt as Le,m as Re,mr as ze,mt as z,n as B,nr as Be,nt as Ve,or as He,ot as Ue,p as We,pr as Ge,q as Ke,qn as qe,rr as Je,s as Ye,st as Xe,tr as Ze,tt as Qe,u as $e,ur as et,v as tt,vr as nt,vt as rt,w as it,wn as at,wt as ot,xr as st,y as ct,yr as lt,yt as ut,z as dt}from"./three.core-Bg7Cyg5s.js";import{t as ft}from"./BufferGeometryUtils-BFvhVEpJ.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var pt=Object.freeze({ZERO:`zero`,ONE:`one`,SRC:`src`,ONE_MINUS_SRC:`one-minus-src`,SRC_ALPHA:`src-alpha`,ONE_MINUS_SRC_ALPHA:`one-minus-src-alpha`,DST:`dst`,ONE_MINUS_DST:`one-minus-dst`,DST_ALPHA:`dst-alpha`,ONE_MINUS_DST_ALPHA:`one-minus-dst-alpha`,SRC_ALPHA_SATURATED:`src-alpha-saturated`,CONSTANT:`constant`,ONE_MINUS_CONSTANT:`one-minus-constant`}),mt=Object.freeze({ADD:`add`,SUBTRACT:`subtract`,REVERSE_SUBTRACT:`reverse-subtract`,MIN:`min`,MAX:`max`}),ht=Object.freeze({NORMAL:{srcColor:pt.SRC_ALPHA,dstColor:pt.ONE_MINUS_SRC_ALPHA,srcAlpha:pt.ONE,dstAlpha:pt.ONE_MINUS_SRC_ALPHA,equation:mt.ADD},ADDITIVE:{srcColor:pt.SRC_ALPHA,dstColor:pt.ONE,srcAlpha:pt.ONE,dstAlpha:pt.ONE,equation:mt.ADD},PREMULTIPLIED:{srcColor:pt.ONE,dstColor:pt.ONE_MINUS_SRC_ALPHA,srcAlpha:pt.ONE,dstAlpha:pt.ONE_MINUS_SRC_ALPHA,equation:mt.ADD},MULTIPLY:{srcColor:pt.DST,dstColor:pt.ONE_MINUS_SRC_ALPHA,srcAlpha:pt.DST_ALPHA,dstAlpha:pt.ONE_MINUS_SRC_ALPHA,equation:mt.ADD},SCREEN:{srcColor:pt.ONE,dstColor:pt.ONE_MINUS_SRC,srcAlpha:pt.ONE,dstAlpha:pt.ONE_MINUS_SRC_ALPHA,equation:mt.ADD},ERASE:{srcColor:pt.ZERO,dstColor:pt.ONE_MINUS_SRC_ALPHA,srcAlpha:pt.ZERO,dstAlpha:pt.ONE_MINUS_SRC_ALPHA,equation:mt.ADD}}),gt=Object.freeze({zero:0,one:1,src:768,"one-minus-src":769,"src-alpha":770,"one-minus-src-alpha":771,"dst-alpha":772,"one-minus-dst-alpha":773,dst:774,"one-minus-dst":775,"src-alpha-saturated":776,constant:32769,"one-minus-constant":32770}),_t=Object.freeze({add:32774,subtract:32778,"reverse-subtract":32779,min:32775,max:32776}),vt=Object.freeze({EXACT_FIT:`exact_fit`,SHOW_ALL:`show_all`,NO_BORDER:`no_border`,FIXED_WIDTH:`fixed_width`,FIXED_HEIGHT:`fixed_height`}),yt=Object.freeze({RESIZE:`onResize`,FOCUS:`onFocus`,BLUR:`onBlur`,PAUSE:`onPause`,RESUME:`onResume`}),bt=Object.freeze({PORTRAIT:`portrait`,LANDSCAPE:`landscape`,AUTO:`auto`}),xt=Object.freeze({CANVAS:1,WEBGL:2,WEBGPU:3,AUTO:0}),St=Object.freeze({DEFAULT:1,UI:2,EFFECTS:4,DEBUG:8}),Ct=Object.freeze({canvas:null,fpsLabel:null,renderType:xt.AUTO,antialias:!1,powerPreference:`default`,backgroundColor:`#000000`,targetFPS:0,fixedStep:1/60,maxFrameTime:.25,maxSteps:5,designWidth:0,designHeight:0,resolutionPolicy:vt.SHOW_ALL,orientation:bt.AUTO,pixelRatio:0,resolutionScale:1,pauseOnHide:!0,pauseOnBlur:!1,enable3D:!1,sceneSystem3D:null,enablePhysics:!1,physics:null,enablePhysics3D:!1,physics3D:null,showStats:!0,showInspector:!1,editorMode:!1}),wt=class{constructor(){this._listeners={}}on(e,t,n=null){this._listeners[e]||(this._listeners[e]=[]),this._listeners[e].some(e=>e.cb===t&&e.ctx===n)||this._listeners[e].push({cb:t,ctx:n})}once(e,t,n=null){this.on(e,r=>{t.call(n,r),this.off(e,t,n)},n)}off(e,t,n=null){let r=this._listeners[e];if(!r)return;let i=r.findIndex(e=>e.cb===t&&e.ctx===n);i!==-1&&r.splice(i,1)}dispatchEvent(e,t){let n=this._listeners[e];if(!n||n.length===0)return;let r=[...n];for(let e=0;e<r.length;e++){let{cb:n,ctx:i}=r[e];n.call(i,t)}}removeAllListeners(){this._listeners={}}destroy(){this.removeAllListeners()}},Tt=!1;function Et(e){Tt=!!e}var Dt=null,Ot=class e{scene=null;_handleResize=null;_handleVisibilityChange=null;_handleBlur=null;_handleFocus=null;_handlePageHide=null;_handlePageShow=null;constructor(e,t={}){Dt=this,this.canvas=e,this.ctx=null,this.gl=null,this.gpu=null,this.gpuContext=null,this.gpuFormat=null,this.scene=null,this.isPaused=!1,this.accumulator=0,this.emitter=new wt,this.debugCtx=null,this._debugCanvas=null,this._antialias=t.antialias??!1,this._powerPreference=t.powerPreference??`default`,this.designWidth=0,this.designHeight=0,this.framebufferWidth=0,this.framebufferHeight=0,this.displayWidth=0,this.displayHeight=0;let n=t.pixelRatio??0;this._baseDpr=n>0?Math.min(n,window.devicePixelRatio||1):window.devicePixelRatio||1,this._resolutionScale=t.resolutionScale??1,this.dpr=this._baseDpr*this._resolutionScale,this.policy=vt.NO_BORDER,this.contentFrame={x:0,y:0,width:0,height:0},this._visibleRect={x:0,y:0,width:0,height:0},this._scaleX=1,this._scaleY=1,this._scale=1,Tt||this._setupCanvasStyle(),this._setupResizeHandler(),this._setupFocusHandler()}_setupCanvasStyle(){let e=this.canvas.style;e.position=`fixed`,e.top=`0`,e.left=`0`,e.width=`100vw`,e.height=`100vh`,e.display=`block`,e.userSelect=`none`,e.touchAction=`none`,e.webkitUserSelect=`none`,e.webkitTapHighlightColor=`transparent`}_setupResizeHandler(){let e=()=>{this._updateCanvasSize(),this._updateContentFrame(),this._updateVisibleRect(),this.emitter.dispatchEvent(yt.RESIZE)};this._handleResize=e,window.addEventListener(`resize`,e),window.addEventListener(`orientationchange`,e),requestAnimationFrame(e)}_setupDebugOverlay(){let e=document.createElement(`canvas`),t=e.style;t.position=`fixed`,t.top=`0`,t.left=`0`,t.width=`100vw`,t.height=`100vh`,t.display=`block`,t.pointerEvents=`none`,t.zIndex=`1`,e.width=this.canvas.width,e.height=this.canvas.height,document.body.appendChild(e),this._debugCanvas=e,this.debugCtx=e.getContext(`2d`)}_setupFocusHandler(){this._handleVisibilityChange=()=>{document.hidden?this.pause():this.resume(performance.now())},this._handleBlur=()=>this.onBlur(),this._handleFocus=()=>this.onFocus(performance.now()),this._handlePageHide=()=>this.pause(),this._handlePageShow=()=>this.resume(performance.now()),document.addEventListener(`visibilitychange`,this._handleVisibilityChange),window.addEventListener(`blur`,this._handleBlur),window.addEventListener(`focus`,this._handleFocus),window.addEventListener(`pagehide`,this._handlePageHide),window.addEventListener(`pageshow`,this._handlePageShow)}destroy(){this._handleResize&&(window.removeEventListener(`resize`,this._handleResize),window.removeEventListener(`orientationchange`,this._handleResize)),this._handleVisibilityChange&&document.removeEventListener(`visibilitychange`,this._handleVisibilityChange),this._handleBlur&&window.removeEventListener(`blur`,this._handleBlur),this._handleFocus&&window.removeEventListener(`focus`,this._handleFocus),this._handlePageHide&&window.removeEventListener(`pagehide`,this._handlePageHide),this._handlePageShow&&window.removeEventListener(`pageshow`,this._handlePageShow),this._debugCanvas&&=(this._debugCanvas.remove(),null),Dt===this&&(Dt=null)}_updateCanvasSize(){if(Tt){let e=this.designWidth||this.canvas.width||1,t=this.designHeight||this.canvas.height||1;this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t),this.displayWidth=e,this.displayHeight=t,this.framebufferWidth=e,this.framebufferHeight=t;return}this.displayWidth=this.canvas.clientWidth,this.displayHeight=this.canvas.clientHeight;let e=Math.floor(this.displayWidth*this.dpr),t=Math.floor(this.displayHeight*this.dpr);(this.canvas.width!==e||this.canvas.height!==t)&&(this.canvas.width=e,this.canvas.height=t),this._debugCanvas&&(this._debugCanvas.width!==e||this._debugCanvas.height!==t)&&(this._debugCanvas.width=e,this._debugCanvas.height=t),this.framebufferWidth=e,this.framebufferHeight=t}setDesignResolution(e,t,n=vt.NO_BORDER){this.designWidth=e,this.designHeight=t,this.policy=n,this._updateCanvasSize(),this._updateContentFrame(),this._updateVisibleRect()}_updateContentFrame(){let e=this.displayWidth,t=this.displayHeight;if(!this.designWidth||!this.designHeight){let n=this.contentFrame;n.x=0,n.y=0,n.width=e,n.height=t;return}let n=e/this.designWidth,r=t/this.designHeight,i=1;switch(this.policy){case vt.EXACT_FIT:i=1;break;case vt.SHOW_ALL:i=Math.min(n,r),n=r=i;break;case vt.NO_BORDER:i=Math.max(n,r),n=r=i;break;case vt.FIXED_WIDTH:i=n,r=i;break;case vt.FIXED_HEIGHT:i=r,n=i}this._scaleX=n,this._scaleY=r,this._scale=i;let a=this.contentFrame;if(this.policy===vt.EXACT_FIT){a.x=0,a.y=0,a.width=e,a.height=t;return}let o=this.designWidth*n,s=this.designHeight*r;a.x=(e-o)*.5,a.y=(t-s)*.5,a.width=o,a.height=s}_updateVisibleRect(){let e=Math.min(this.contentFrame.width,this.displayWidth)/this._scaleX,t=Math.min(this.contentFrame.height,this.displayHeight)/this._scaleY,n=this._visibleRect;n.x=(this.designWidth-e)*.5,n.y=(this.designHeight-t)*.5,n.width=e,n.height=t}getVisibleRect(){return this._visibleRect}screenToGame(e,t){return this.screenToGameInto(e,t,{x:0,y:0})}screenToGameInto(e,t,n){let r=this.contentFrame;return n.x=(e-r.x)/this._scaleX,n.y=this.designHeight-(t-r.y)/this._scaleY,n}screenToDesignInto(e,t,n){let r=this.contentFrame;return n.x=(e-r.x)/this._scaleX,n.y=(t-r.y)/this._scaleY,n}onFocus(e){this.emitter.dispatchEvent(yt.FOCUS,e)}onBlur(){this.emitter.dispatchEvent(yt.BLUR)}pause(){this.isPaused=!0,this.emitter.dispatchEvent(yt.PAUSE)}resume(e){this.isPaused=!1,this.lastTime=e,this.accumulator=0,this.emitter.dispatchEvent(yt.RESUME,e)}initCanvas(){return this.ctx=this.canvas.getContext(`2d`),!!this.ctx}initWebGL(){return this.gl=this.canvas.getContext(`webgl2`,{antialias:this._antialias,powerPreference:this._powerPreference,alpha:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!1,stencil:!0,depth:!0}),this.gl?!0:(console.warn(`[Display] WebGL2 not available.`),!1)}async initWebGPU(){if(!navigator.gpu)return console.warn(`[Display] WebGPU not available.`),!1;let e=await navigator.gpu.requestAdapter();return e?(this.gpu=await e.requestDevice(),this.gpuFormat=navigator.gpu.getPreferredCanvasFormat(),this.gpuContext=this.canvas.getContext(`webgpu`),this.gpuContext.configure({device:this.gpu,format:this.gpuFormat,alphaMode:`premultiplied`}),!!this.gpu):(console.warn(`[Display] No WebGPU adapter found.`),!1)}setResolutionScale(e){this._resolutionScale=e,this.dpr=this._baseDpr*this._resolutionScale,this._updateCanvasSize()}getResolutionScale(){return this._resolutionScale}getGameSize(){return{width:this.designWidth,height:this.designHeight}}getCanvasSize(){return{width:this.framebufferWidth,height:this.framebufferHeight}}getDisplaySize(){return{width:this.displayWidth,height:this.displayHeight}}getScale(){return this._scale}getScaleX(){return this._scaleX}getScaleY(){return this._scaleY}isTouchDevice(){return`ontouchstart`in window||navigator.maxTouchPoints>0}isIOS(){return/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1}isAndroid(){return/Android/.test(navigator.userAgent)}isTablet(){return/iPad/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1?!0:/Android/.test(navigator.userAgent)&&!/Mobile/.test(navigator.userAgent)}isMobile(){return this.isTouchDevice()&&!this.isTablet()}getDeviceType(){return this.isTablet()?e.DeviceType.TABLET:this.isMobile()?e.DeviceType.MOBILE:e.DeviceType.DESKTOP}static DeviceType=Object.freeze({DESKTOP:`desktop`,MOBILE:`mobile`,TABLET:`tablet`})},kt=class{static updateAll(...e){}};function At(){let e=[`#ff0000`,`#ffff00`,`#00ff00`,`#ff00fbff`,`#000`],t=`#ffffff`,n=``,r=[];if(Array.isArray(e)){let i=e[e.length-1];e.forEach(e=>{n+=`%c `,r.push(`background: ${e}`)}),r[r.length-1]=`color: ${t}; background: ${i}`}else n+=`%c `,r.push(`color: ${t}; background: ${e}`);n+=`Mini Game Engine v1.1.1 %c https://xxxxxx.io`,r.push(`background: transparent`),console.log(n,...r)}var jt=class{static create(){return new Float32Array([1,0,0,1,0,0])}static identity(e,t=0){e[t+0]=1,e[t+1]=0,e[t+2]=0,e[t+3]=1,e[t+4]=0,e[t+5]=0}static invert(e,t=0){let n=e[t+0],r=e[t+1],i=e[t+2],a=e[t+3],o=e[t+4],s=e[t+5],c=n*a-r*i;if(Math.abs(c)===0){console.warn(`Matrix inversion failed: zero determinant evaluation.`),this.identity(e,t);return}let l=1/c;e[t+0]=a*l,e[t+1]=-r*l,e[t+2]=-i*l,e[t+3]=n*l,e[t+4]=(i*s-a*o)*l,e[t+5]=(r*o-n*s)*l}static transformPointFlat(e,t,n,r,i=0){e.x=t*r[i+0]+n*r[i+2]+r[i+4],e.y=t*r[i+1]+n*r[i+3]+r[i+5]}static multiply(e,t,n){let r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=n[0],u=n[1],d=n[2],f=n[3],p=n[4],m=n[5];e[0]=r*l+a*u,e[1]=i*l+o*u,e[2]=r*d+a*f,e[3]=i*d+o*f,e[4]=r*p+a*m+s,e[5]=i*p+o*m+c}static copy(e,t){e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5]}static ortho(e,t,n,r,i){let a=n-t,o=i-r;e[0]=2/a,e[1]=0,e[2]=0,e[3]=2/o,e[4]=-(n+t)/a,e[5]=-(i+r)/o}},V={X:0,Y:1,SCALE_X:2,SCALE_Y:3,ANCHOR_X:4,ANCHOR_Y:5,ROTATION:6,WIDTH:7,HEIGHT:8,COS:9,SIN:10,Z_INDEX:11,WORLD_A:12,WORLD_B:13,WORLD_C:14,WORLD_D:15,WORLD_TX:16,WORLD_TY:17,LOCAL_DIRTY:0,WORLD_DIRTY:1,PARENT:3,FLOAT_STRIDE:18,INT_STRIDE:4},H={FLOATS_PER_INSTANCE:20,BYTES_PER_INSTANCE:80,VERTS_PER_QUAD:6,WA:0,WB:1,WC:2,WD:3,WTX:4,WTY:5,LW:6,LH:7,U0:8,V0:9,U1:10,V1:11,CR:12,CG:13,CB:14,CA:15,FILL_TYPE:16,FILL_RANGE:17,FILL_PIVOT_X:18,FILL_PIVOT_Y:19},Mt=class{constructor(e,t=`mouse`){this.id=e,this.pointerType=t,this.x=0,this.y=0,this.prevX=0,this.prevY=0,this.startX=0,this.startY=0,this.deltaX=0,this.deltaY=0,this.isDown=!1,this.isDragging=!1,this.button=0,this.pressure=0,this.downTarget=null,this._lastTapTime=0}},Nt=class{constructor(e,t,n,r){this.type=e,this.pointer=t,this.x=t.x,this.y=t.y,this.deltaX=t.deltaX,this.deltaY=t.deltaY,this.button=t.button,this.target=n,this.currentTarget=null,this._native=r,this._stopped=!1,this.preventSwallow=!1}stopPropagation(){this._stopped=!0}preventDefault(){this._native?.cancelable&&this._native.preventDefault()}},Pt=class{constructor(e,t,n,r,i,a){this.type=U.MOUSE_WHEEL,this.x=e,this.y=t,this.deltaX=n,this.deltaY=r,this.deltaZ=i,this.currentTarget=null,this._native=a,this._stopped=!1,this.preventSwallow=!1}stopPropagation(){this._stopped=!0}preventDefault(){this._native?.cancelable&&this._native.preventDefault()}},Ft=class{constructor(e,t,n,r,i){this.type=e,this.key=t,this.code=n,this.modifiers={...r},this._native=i}preventDefault(){this._native?.cancelable&&this._native.preventDefault()}},It=25,Lt=300,Rt=null,zt=class e{static#e=!1;static#t=new Float32Array(6);static initialize(t,n=!1){return Rt||(e.#e=!0,Rt=new e(t,n),e.#e=!1,Rt._attach(),Rt)}static destroy(){Rt?._detach(),Rt=null}static isSpatial(e){return Bt.has(e)}constructor(t,n){if(!e.#e)throw Error(`Use InputListener.initialize(engine).`);this.engine=t,this.rayCastEnabled=n,this._pointers=new Map,this._worldScratch={x:0,y:0},this._designScratch={x:0,y:0},this._candidateScratch=new Set,this.pointer=null,this.hoveredNode=null,this.keys=new Set,this.modifiers={shift:!1,ctrl:!1,alt:!1,meta:!1},this._listeners=new Map,this._nextId=1,this._onPtrDown=e=>this._handlePointerDown(e),this._onPtrMove=e=>this._handlePointerMove(e),this._onPtrUp=e=>this._handlePointerUp(e),this._onPtrCancel=e=>this._handlePointerCancel(e),this._onWheel=e=>this._handleWheel(e),this._onKeyDown=e=>this._handleKey(`keydown`,e),this._onKeyUp=e=>this._handleKey(`keyup`,e),this._onBlur=()=>this._handleBlur(),this._onCtxMenu=e=>e.preventDefault()}get mousePosition(){return this.pointer??{x:0,y:0}}get capabilities(){return{touch:Dt.isTouchDevice(),mouse:`onmousedown`in window,keyboard:!0}}_attach(){let e=this.engine.display.canvas;e.addEventListener(`pointerdown`,this._onPtrDown,{passive:!1}),e.addEventListener(`pointermove`,this._onPtrMove,{passive:!0}),e.addEventListener(`pointerup`,this._onPtrUp,{passive:!1}),e.addEventListener(`pointercancel`,this._onPtrCancel,{passive:!0}),e.addEventListener(`wheel`,this._onWheel,{passive:!1}),e.addEventListener(`contextmenu`,this._onCtxMenu),window.addEventListener(`keydown`,this._onKeyDown),window.addEventListener(`keyup`,this._onKeyUp),window.addEventListener(`blur`,this._onBlur)}_detach(){let e=this.engine.display.canvas;e.removeEventListener(`pointerdown`,this._onPtrDown),e.removeEventListener(`pointermove`,this._onPtrMove),e.removeEventListener(`pointerup`,this._onPtrUp),e.removeEventListener(`pointercancel`,this._onPtrCancel),e.removeEventListener(`wheel`,this._onWheel),e.removeEventListener(`contextmenu`,this._onCtxMenu),window.removeEventListener(`keydown`,this._onKeyDown),window.removeEventListener(`keyup`,this._onKeyUp),window.removeEventListener(`blur`,this._onBlur),this._listeners.clear(),this.keys.clear(),this._pointers.clear()}on(e,t,n=null,r=null,i=!1){if(!t)throw Error(`InputListener.on: callback required (type="${e}")`);this._listeners.has(e)||this._listeners.set(e,[]);let a=this._nextId++;return this._listeners.get(e).push({id:a,callback:t,target:n,context:r,once:i}),a}once(e,t,n=null,r=null){return this.on(e,t,n,r,!0)}off(e,t,n=null){let r=this._listeners.get(e);if(!r)return!1;let i=r.findIndex(e=>e.callback===t&&e.target===n);return i!==-1&&(r.splice(i,1),!0)}offById(e){for(let t of this._listeners.values()){let n=t.findIndex(t=>t.id===e);if(n!==-1)return t.splice(n,1),!0}return!1}removeAllListeners(e=null){if(e===null){this._listeners.clear();return}for(let[t,n]of this._listeners)this._listeners.set(t,n.filter(t=>t.target!==e))}isKeyDown(e){return this.keys.has(e)}getPointer(e){return this._pointers.get(e)??null}hitTest(e,t,n){return this.rayCastEnabled?this._hitRayCast(e,t,n):this._hitAABB(e,t,n)}_resolvePointer(e){if(!this._pointers.has(e.pointerId)){let t=new Mt(e.pointerId,e.pointerType??`mouse`);this._pointers.set(e.pointerId,t),e.pointerType!==`touch`&&(this.pointer=t)}return this._pointers.get(e.pointerId)}_handlePointerDown(e){e.cancelable&&e.preventDefault(),this.engine.display.canvas.setPointerCapture(e.pointerId);let t=this._resolvePointer(e),n=this._toWorld(e);t.prevX=t.x,t.prevY=t.y,t.x=n.x,t.y=n.y,t.startX=n.x,t.startY=n.y,t.deltaX=0,t.deltaY=0,t.isDown=!0,t.isDragging=!1,t.button=e.button??0,t.pressure=e.pressure??1;let r=e.pointerType===`touch`?U.TOUCH_START:U.MOUSE_DOWN,i=this._getOrderedHitsAny(n.x,n.y,r,U.POINTER_DOWN,U.CLICK,U.DOUBLE_CLICK,U.DRAG_START,U.DRAG,U.DRAG_END),a=i[0]??null;t.downTarget=a,a&&e.stopImmediatePropagation();let o=new Nt(r,t,a,e);this._fireGlobal(r,o),this._fireBubbleChain(r,o,i,n=>new Nt(r,t,n,e));let s=new Nt(U.POINTER_DOWN,t,a,e);this._fireGlobal(U.POINTER_DOWN,s),this._fireBubbleChain(U.POINTER_DOWN,s,i,n=>new Nt(U.POINTER_DOWN,t,n,e))}_handlePointerMove(e){let t=this._resolvePointer(e),n=this._toWorld(e);if(t.deltaX=n.x-t.x,t.deltaY=n.y-t.y,t.prevX=t.x,t.prevY=t.y,t.x=n.x,t.y=n.y,t.isDown&&!t.isDragging){let r=n.x-t.startX,i=n.y-t.startY;if(r*r+i*i>It&&(t.isDragging=!0,t.downTarget)){let n=new Nt(U.DRAG_START,t,t.downTarget,e);this._fireGlobal(U.DRAG_START,n),this._fireBubble(U.DRAG_START,t.downTarget,n)}}let r=e.pointerType===`touch`?U.TOUCH_MOVE:U.MOUSE_MOVE,i=t.isDown&&t.downTarget?[t.downTarget]:this._getOrderedHitsAny(n.x,n.y,r,U.POINTER_MOVE),a=i[0]??null;a&&e.stopImmediatePropagation();let o=new Nt(r,t,a,e);this._fireGlobal(r,o),this._fireBubbleChain(r,o,i,n=>new Nt(r,t,n,e));let s=new Nt(U.POINTER_MOVE,t,a,e);if(this._fireGlobal(U.POINTER_MOVE,s),this._fireBubbleChain(U.POINTER_MOVE,s,i,n=>new Nt(U.POINTER_MOVE,t,n,e)),t.isDragging&&t.downTarget){let n=new Nt(U.DRAG,t,t.downTarget,e);this._fireGlobal(U.DRAG,n),this._fireBubble(U.DRAG,t.downTarget,n)}if(e.pointerType!==`touch`){let r=t.isDown?t.downTarget:this._getTopmostHoverHit(n.x,n.y);this._updateHover(r,t,e)}}_handlePointerUp(e){let t=this._resolvePointer(e),n=this._toWorld(e);t.deltaX=n.x-t.x,t.deltaY=n.y-t.y,t.prevX=t.x,t.prevY=t.y,t.x=n.x,t.y=n.y,t.downTarget&&e.stopImmediatePropagation();let r=e.pointerType===`touch`?U.TOUCH_END:U.MOUSE_UP,i=this._getOrderedHitsAny(n.x,n.y,r,U.POINTER_UP,U.CLICK,U.DOUBLE_CLICK),a=i[0]??null,o=new Nt(r,t,a,e);this._fireGlobal(r,o),this._fireBubbleChain(r,o,i,n=>new Nt(r,t,n,e));let s=new Nt(U.POINTER_UP,t,a,e);if(this._fireGlobal(U.POINTER_UP,s),this._fireBubbleChain(U.POINTER_UP,s,i,n=>new Nt(U.POINTER_UP,t,n,e)),t.isDragging){let n=new Nt(U.DRAG_END,t,t.downTarget,e);this._fireGlobal(U.DRAG_END,n),t.downTarget&&this._fireBubble(U.DRAG_END,t.downTarget,n)}else{let n=new Nt(U.CLICK,t,a,e);this._fireGlobal(U.CLICK,n),this._fireBubbleChain(U.CLICK,n,i,n=>new Nt(U.CLICK,t,n,e));let r=performance.now();if(r-t._lastTapTime<Lt){let n=new Nt(U.DOUBLE_CLICK,t,a,e);this._fireGlobal(U.DOUBLE_CLICK,n),this._fireBubbleChain(U.DOUBLE_CLICK,n,i,n=>new Nt(U.DOUBLE_CLICK,t,n,e)),t._lastTapTime=0}else t._lastTapTime=r}t.isDown=!1,t.isDragging=!1,t.downTarget=null,e.pointerType===`touch`&&this._pointers.delete(e.pointerId)}_handlePointerCancel(e){let t=this._pointers.get(e.pointerId);if(t){if(t.isDragging&&t.downTarget){let n=this._toWorld(e);t.x=n.x,t.y=n.y;let r=new Nt(U.DRAG_END,t,t.downTarget,e);this._fireGlobal(U.DRAG_END,r),this._fireBubble(U.DRAG_END,t.downTarget,r)}t.isDown=t.isDragging=!1,t.downTarget=null,e.pointerType===`touch`&&this._pointers.delete(e.pointerId)}}_handleWheel(e){e.preventDefault();let t=this._toWorld(e),n=this._getOrderedHitsAny(t.x,t.y,U.MOUSE_WHEEL);(n[0]??null)&&e.stopImmediatePropagation();let r=new Pt(t.x,t.y,e.deltaX,e.deltaY,e.deltaZ,e);this._fireGlobal(U.MOUSE_WHEEL,r),this._fireBubbleChain(U.MOUSE_WHEEL,r,n,()=>new Pt(t.x,t.y,e.deltaX,e.deltaY,e.deltaZ,e))}_handleKey(e,t){e===`keydown`?this.keys.add(t.code):this.keys.delete(t.code),this.modifiers.shift=t.shiftKey,this.modifiers.ctrl=t.ctrlKey,this.modifiers.alt=t.altKey,this.modifiers.meta=t.metaKey;let n=this._listeners.get(e);if(!n?.length)return;let r=new Ft(e,t.key,t.code,this.modifiers,t);for(let e=0;e<n.length;e++){let t=n[e];t.callback.call(t.context,r,t.target),t.once&&(n.splice(e,1),e--)}}_handleBlur(){this.keys.clear(),this.modifiers.shift=this.modifiers.ctrl=this.modifiers.alt=this.modifiers.meta=!1;for(let e of this._pointers.values())e.isDown=e.isDragging=!1,e.downTarget=null}_fireGlobal(e,t){let n=this._listeners.get(e);if(n)for(let e=0;e<n.length;e++){let r=n[e];r.target===null&&(t.currentTarget=null,r.callback.call(r.context,t,null),r.once&&(n.splice(e,1),e--))}}_fireBubble(e,t,n){let r=this._listeners.get(e);if(!r)return;let i=t;for(;i&&!n._stopped;){n.currentTarget=i;for(let e=0;e<r.length;e++){let t=r[e];if(t.target===i&&(t.callback.call(t.context,n,i),t.once&&(r.splice(e,1),e--),n._stopped))break}i=i.parent}}_fireBubbleChain(e,t,n,r){if(n.length===0)return;this._fireBubble(e,n[0],t);let i=t;for(let t=1;t<n.length&&i.preventSwallow;t++){let a=r(n[t]);this._fireBubble(e,n[t],a),i=a}}_updateHover(e,t,n){if(e!==this.hoveredNode){if(this.hoveredNode){let e=new Nt(U.MOUSE_LEAVE,t,this.hoveredNode,n);this._fireGlobal(U.MOUSE_LEAVE,e),this._fireBubble(U.MOUSE_LEAVE,this.hoveredNode,e)}if(e){let r=new Nt(U.MOUSE_ENTER,t,e,n);this._fireGlobal(U.MOUSE_ENTER,r),this._fireBubble(U.MOUSE_ENTER,e,r)}this.hoveredNode=e}}_collectCandidates(e,t,n){let r=this._candidateScratch;r.clear();for(let i=0;i<n.length;i++){let a=this._listeners.get(n[i]);if(a)for(let n=0;n<a.length;n++){let{target:i}=a[n];i&&i.activeInHierarchy&&i.interactive&&this.hitTest(i,e,t)&&r.add(i)}}return r}_getTopmostHit(e,t,n){return this._resolveTopmost(this._collectCandidates(e,t,[n]))}_getTopmostHitAny(e,t,...n){return this._resolveTopmost(this._collectCandidates(e,t,n))}_getOrderedHitsAny(e,t,...n){let r=this._collectCandidates(e,t,n);return r.size<=1?Array.from(r):Array.from(r).sort((e,t)=>this._compareTreeOrder(t,e))}_resolveTopmost(e){let t=null;for(let n of e)(t===null||this._compareTreeOrder(n,t)>0)&&(t=n);return t}_compareTreeOrder(e,t){if(e===t)return 0;let n=e,r=t;for(;n.depth>r.depth;)n=n.parent;for(;r.depth>n.depth;)r=r.parent;if(n===r)return e.depth-t.depth;for(;n.parent!==r.parent;)if(n=n.parent,r=r.parent,!n||!r)return 0;let i=n.parent;i._needSort&&=(i.children.sort((e,t)=>e.zIndex-t.zIndex),!1);let a=i.children;return a.indexOf(n)-a.indexOf(r)}_getTopmostHoverHit(e,t){return this._getTopmostHitAny(e,t,U.MOUSE_MOVE,U.POINTER_MOVE,U.MOUSE_ENTER,U.MOUSE_LEAVE)}_hitAABB(t,n,r){let i=t.hierarchyIndex;if(i===-1||!t._scene)return!1;let a=t._scene.transformBuffer.f32,o=i*V.FLOAT_STRIDE+V.WORLD_A,s=e.#t;if(s[H.WA]=a[o],s[H.WB]=a[o+1],s[H.WC]=a[o+2],s[H.WD]=a[o+3],s[H.WTX]=a[o+4],s[H.WTY]=a[o+5],Math.abs(s[H.WA]*s[H.WD]-s[H.WB]*s[H.WC])===0)return!1;jt.invert(s,0);let c=n*s[H.WA]+r*s[H.WC]+s[H.WTX],l=n*s[H.WB]+r*s[H.WD]+s[H.WTY];return c>=0&&c<=t.width&&l>=0&&l<=t.height}_hitRayCast(e,t,n){let r=e.hierarchyIndex;if(r===-1||!e._scene)return!1;let i=e._scene.transformBuffer.f32,a=r*V.FLOAT_STRIDE+V.WORLD_A,o=i[a],s=i[a+1],c=i[a+2],l=i[a+3],u=i[a+4],d=i[a+5],f=e.width,p=e.height,m=f,h=p,g=[o*0+c*0+u,o*m+c*0+u,o*m+c*h+u,o*0+c*h+u],_=[s*0+l*0+d,s*m+l*0+d,s*m+l*h+d,s*0+l*h+d],v=!1;for(let e=0,r=3;e<4;r=e++)_[e]>n!=_[r]>n&&t<(g[r]-g[e])*(n-_[e])/(_[r]-_[e])+g[e]&&(v=!v);return v}_toWorld(e){let t=this.engine.display;t.screenToDesignInto(e.clientX,e.clientY,this._designScratch);let n=this.engine.scene?.mainCamera;return n?n.screenToWorld(this._designScratch.x,this._designScratch.y,t.designWidth,t.designHeight,this._worldScratch):t.screenToGameInto(e.clientX,e.clientY,this._worldScratch)}},U={TOUCH_START:`touchstart`,TOUCH_MOVE:`touchmove`,TOUCH_END:`touchend`,MOUSE_DOWN:`mousedown`,MOUSE_UP:`mouseup`,MOUSE_MOVE:`mousemove`,MOUSE_ENTER:`mouseenter`,MOUSE_LEAVE:`mouseleave`,MOUSE_WHEEL:`wheel`,POINTER_DOWN:`pointerdown`,POINTER_UP:`pointerup`,POINTER_MOVE:`pointermove`,POINTER_CANCEL:`pointercancel`,CLICK:`click`,DOUBLE_CLICK:`dblclick`,DRAG_START:`dragstart`,DRAG:`drag`,DRAG_END:`dragend`,KEY_DOWN:`keydown`,KEY_UP:`keyup`};zt.Input=U;var Bt=new Set([U.TOUCH_START,U.TOUCH_MOVE,U.TOUCH_END,U.MOUSE_DOWN,U.MOUSE_UP,U.MOUSE_MOVE,U.MOUSE_ENTER,U.MOUSE_LEAVE,U.MOUSE_WHEEL,U.POINTER_DOWN,U.POINTER_UP,U.POINTER_MOVE,U.POINTER_CANCEL,U.CLICK,U.DOUBLE_CLICK,U.DRAG_START,U.DRAG,U.DRAG_END]),Vt=class{constructor(){this.tasks=[]}},Ht=class e{static _timers=new Map;static schedule(t,n,r,i=-1){let a=e._timers.get(t);a||(a=new Vt,e._timers.set(t,a)),a.tasks.push({callback:n,interval:r,elapsed:0,repeatCount:i,isDead:!1,target:t})}static unschedule(t,n){let r=e._timers.get(t);if(r)for(let e=0;e<r.tasks.length;e++)r.tasks[e].callback===n&&(r.tasks[e].isDead=!0)}static unscheduleAllForTarget(t){let n=e._timers.get(t);if(n){for(let e=0;e<n.tasks.length;e++)n.tasks[e].isDead=!0;e._timers.delete(t)}}static update(t,n){if(!n||!n.activeInHierarchy)return;let r=e._timers;if(r.size!==0)for(let[e,n]of r){if(!n.tasks.length){r.delete(e);continue}if(!e.activeInHierarchy)continue;let i=n.tasks;for(let n=i.length-1;n>=0;n--){let r=i[n];if(r.isDead){i.splice(n,1);continue}for(r.elapsed+=t;r.elapsed>=r.interval&&!r.isDead;)r.callback.call(e,r.elapsed),r.elapsed-=r.interval,r.repeatCount!==-1&&(r.repeatCount--,r.repeatCount<=0&&(r.isDead=!0))}i.length===0&&r.delete(e)}}},Ut={INITIAL_ENTITY_CAPACITY:512,INITIAL_RENDER_COMMAND_CAPACITY:1024,INITIAL_RENDER_QUEUE_CAPACITY:512,INITIAL_VERTEX_CAPACITY:4096,INITIAL_INDEX_CAPACITY:6144,FRAME_ALLOCATOR_MB:1},Wt=class{constructor(){this.type=0,this.hierarchyIndex=-1,this.renderIndex=-1,this.ma=1,this.mb=0,this.mc=0,this.md=1,this.me=0,this.mf=0,this.localW=0,this.localH=0,this.localX=0,this.localY=0,this.srcX=0,this.srcY=0,this.srcW=0,this.srcH=0,this.camX=0,this.camY=0,this.camW=0,this.camH=0,this.texture=null,this.color=`#ffffff`,this.matColor=null,this.opacity=1,this.blendMode=`source-over`,this.pixelSnap=!1,this.filterMode=0,this.depth=0,this.fillType=0,this.fillRange=1,this.fillCenter=0,this.fillPivotX=.5,this.fillPivotY=.5,this.textData=null,this.dc=null,this._tintCanvas=null,this._tintCtx=null,this._tintKeyTex=null,this._tintKeyColor=null,this._tintKeySrcX=0,this._tintKeySrcY=0,this._tintKeySrcW=0,this._tintKeySrcH=0,this._tintKeyFilter=-1,this._bitmapTintCanvas=null,this._bitmapTintCtx=null,this._bitmapTintKeyBitmap=null,this._bitmapTintKeyColor=null}bakeTransform(e,t){let n=this.hierarchyIndex;if(n===-1)return;let r=n*V.FLOAT_STRIDE,i=e[r+V.WORLD_A],a=e[r+V.WORLD_B],o=e[r+V.WORLD_C],s=e[r+V.WORLD_D],c=this.localX,l=this.localY,u=e[r+V.WORLD_TX]+i*c+o*l,d=e[r+V.WORLD_TY]+a*c+s*l,f=t[H.WA]*i+t[H.WC]*a,p=t[H.WB]*i+t[H.WD]*a,m=t[H.WA]*o+t[H.WC]*s,h=t[H.WB]*o+t[H.WD]*s,g=t[H.WA]*u+t[H.WC]*d+t[H.WTX],_=t[H.WB]*u+t[H.WD]*d+t[H.WTY];if(this.ma=f,this.mb=p,this.mc=m,this.md=h,this.me=g,this.mf=_,p===0&&m===0){let e=this.pixelSnap;this.camX=e?Math.round(g):g,this.camY=e?Math.round(_+h*this.localH):_+h*this.localH,this.camW=e?Math.round(f*this.localW):f*this.localW,this.camH=e?Math.round(-h*this.localH):-h*this.localH}}reset(){this.textData=null,this.dc=null,this.localX=0,this.localY=0,this.pixelSnap=!1,this.filterMode=0}},Gt=class{constructor(e=1e3){this.commands=Array(e),this.length=0;for(let t=0;t<e;t++)this.commands[t]=new Wt}alloc(){this.length>=this.commands.length&&this._growPool(this.commands.length*2);let e=this.commands[this.length];return e.reset(),this.length++,e}clear(){this.length=0}_growPool(e){let t=this.commands.length;this.commands.length=e;for(let n=t;n<e;n++)this.commands[n]=new Wt}},Kt=class e{static drawCalls=0;static reset(){e.drawCalls=0}static recordDrawCall(){e.drawCalls++}},qt=class{constructor(){}show(){}hide(){}toggle(){}refresh(){}},Jt=class e{static _nextId=1;constructor(t,n,r={}){this.id=e._nextId++,this.name=t,this.source=n,this.defines=r,this._reflection=null}get reflection(){return this._reflection||=e._reflect(this.source),this._reflection}static _reflect(e){let t=[],n=[],r=e.glsl?.FRAG||e.wgsl?.WGSL||e.glsl?.VERT||``,i=/uniform\s+(\w+)\s+(\w+)/g,a;for(;(a=i.exec(r))!==null;){let[,e,r]=a;e===`sampler2D`||e===`samplerCube`?n.push({name:r,type:e}):t.push({name:r,type:e})}let o=/var<uniform>\s+(\w+)\s*:\s*(\w+)/g;for(;(a=o.exec(r))!==null;){let[,e,n]=a;t.push({name:e,type:n})}let s=/var\s+(\w+)\s*:\s*(texture_\w+)/g;for(;(a=s.exec(r))!==null;){let[,e,t]=a;n.push({name:e,type:t})}return{uniforms:t,samplers:n}}},Yt=class{static _shaders=new Map;static _chunks=new Map;static _cache=new Map;static _cacheCap=256;static register(e,t){this._shaders.set(e,t);let n=new Jt(e,this._processSources(t,{}),{});return this._cache.set(e,n),n}static registerChunk(e,t){this._chunks.set(e,t)}static has(e){return this._shaders.has(e)}static async loadFromFiles(e,t){if(Array.isArray(e)){await Promise.all(e.map(([e,t])=>this.loadFromFiles(e,t)));return}let n=e,r=t,i={},a=[],o=e=>fetch(e).then(t=>{if(!t.ok)throw Error(`[ShaderLibrary] Failed to fetch "${e}": ${t.status}`);return t.text()});if(r.glsl){let e={};i.glsl=e,r.glsl.vert&&a.push(o(r.glsl.vert).then(t=>{e.VERT=t})),r.glsl.frag&&a.push(o(r.glsl.frag).then(t=>{e.FRAG=t}))}if(r.wgsl){let e={};i.wgsl=e;let t=typeof r.wgsl==`string`?r.wgsl:r.wgsl.wgsl;a.push(o(t).then(t=>{e.WGSL=t}))}return await Promise.all(a),this.register(n,i)}static get(e,t={}){let n=this._cacheKey(e,t),r=this._cache.get(n);if(r)return n!==e&&(this._cache.delete(n),this._cache.set(n,r)),r;let i=this._shaders.get(e);if(!i)return console.warn(`[ShaderLibrary] Unknown shader: "${e}"`),null;let a=new Jt(e,this._processSources(i,t),t);if(n!==e&&this._cache.size>=this._cacheCap){for(let e of this._cache.keys())if(e.includes(`|`)){this._cache.delete(e);break}}return this._cache.set(n,a),a}static warmup(e){for(let t of e)Array.isArray(t)?this.get(t[0],t[1]??{}):this.get(t)}static preprocess(e,t={}){return e=this._resolveIncludes(e),e=this._processConditionals(e,t),e}static _cacheKey(e,t){let n=Object.keys(t).filter(e=>t[e]).sort();return n.length?`${e}|${n.join(`,`)}`:e}static _processSources(e,t){let n={};return e.glsl&&(n.glsl={},e.glsl.VERT&&(n.glsl.VERT=this.preprocess(e.glsl.VERT,t)),e.glsl.FRAG&&(n.glsl.FRAG=this.preprocess(e.glsl.FRAG,t))),e.wgsl&&(n.wgsl={},e.wgsl.WGSL&&(n.wgsl.WGSL=this.preprocess(e.wgsl.WGSL,t))),n}static _resolveIncludes(e){return e.replace(/#include\s+"([^"]+)"/g,(e,t)=>{let n=this._chunks.get(t);return n===void 0?(console.warn(`[ShaderLibrary] Unknown chunk: "${t}"`),``):this._resolveIncludes(n)})}static _processConditionals(e,t){let n=e.split(`
`),r=[],i=[],a=!0;for(let e of n){let n=e.trim();if(n.startsWith(`#ifdef `)){let e=!!t[n.slice(7).trim()];i.push({parentActive:a,conditionMet:e}),a&&=e}else if(n.startsWith(`#ifndef `)){let e=!t[n.slice(8).trim()];i.push({parentActive:a,conditionMet:e}),a&&=e}else if(n===`#else`){let e=i[i.length-1];e&&(a=e.parentActive&&!e.conditionMet)}else if(n===`#endif`){let e=i.pop();a=!e||e.parentActive}else a&&r.push(e)}return r.join(`
`)}},Xt=class{u0=0;v0=0;u1=1;v1=1;w=0;h=0;rectX=0;rectY=0;rectW=0;rectH=0;sourceW=0;sourceH=0;offsetX=0;offsetY=0;rotated=!1;texture=null;textureId=0};function Zt(e){return!!e&&typeof e==`object`&&`u0`in e&&`rectX`in e}function Qt(e,t){if(Zt(e))throw Error(`${t} doesn't support atlas sub-regions, but this asset was auto-atlas-packed (see bin/pack-atlas.js). Move its source image out of its "auto.atlas"-marked folder.`)}var $t=class e{static _sources=[null];static _map=new WeakMap;static DEFAULT_ID=(()=>{let t=new OffscreenCanvas(1,1),n=t.getContext(`2d`);return n.fillStyle=`#ffffff`,n.fillRect(0,0,1,1),e._sources.push(t),e._map.set(t,1),1})();static register(e){if(!e)return 0;Qt(e,`TextureRegistry.register`);let t=this._map.get(e);if(t!==void 0)return t;let n=this._sources.length;return this._sources.push(e),this._map.set(e,n),n}static getSource(e){return e>0?this._sources[e]??null:null}static get count(){return this._sources.length}},en=Object.freeze({SHARED:`shared`,ISOLATED:`isolated`}),tn=class e{static fromCSS(t){return e.fromCssToFloat32(t,new Float32Array(4))}static fromCssToFloat32(t,n){let r=t&&t.trim();if(!r)return n[0]=1,n[1]=1,n[2]=1,n[3]=1,n;if(r[0]===`#`){let e=r;return e.length===4&&(e=`#${e[1]}${e[1]}${e[2]}${e[2]}${e[3]}${e[3]}`),n[0]=parseInt(e.slice(1,3),16)/255,n[1]=parseInt(e.slice(3,5),16)/255,n[2]=parseInt(e.slice(5,7),16)/255,n[3]=e.length===9?parseInt(e.slice(7,9),16)/255:1,n}let i=r.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/);if(i)return n[0]=parseFloat(i[1])/255,n[1]=parseFloat(i[2])/255,n[2]=parseFloat(i[3])/255,n[3]=i[4]===void 0?1:parseFloat(i[4]),n;let a=r.match(/hsla?\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%(?:\s*,\s*([\d.]+))?\s*\)/);return a?(e._hslToRgb(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n),n[3]=a[4]===void 0?1:parseFloat(a[4]),n):(n[0]=1,n[1]=1,n[2]=1,n[3]=1,n)}static _hslToRgb(t,n,r,i){if(n===0){i[0]=i[1]=i[2]=r;return}let a=r<.5?r*(1+n):r+n-r*n,o=2*r-a;i[0]=e._hue2rgb(o,a,t+1/3),i[1]=e._hue2rgb(o,a,t),i[2]=e._hue2rgb(o,a,t-1/3)}static _hue2rgb(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}static fromIntToFloat32(e,t){return t[0]=(e>>>24&255)/255,t[1]=(e>>>16&255)/255,t[2]=(e>>>8&255)/255,t[3]=(e&255)/255,t}static toHex(e,t,n,r=1){return`#${Math.round(e*255).toString(16).padStart(2,`0`)}${Math.round(t*255).toString(16).padStart(2,`0`)}${Math.round(n*255).toString(16).padStart(2,`0`)}${Math.round(r*255).toString(16).padStart(2,`0`)}`}static WHITE=new Float32Array([1,1,1,1]);static BLACK=new Float32Array([0,0,0,1]);static RED=new Float32Array([1,0,0,1]);static GREEN=new Float32Array([0,1,0,1]);static BLUE=new Float32Array([0,0,1,1])},nn={zero:0,one:1,src:2,"one-minus-src":3,"src-alpha":4,"one-minus-src-alpha":5,dst:6,"one-minus-dst":7,"dst-alpha":8,"one-minus-dst-alpha":9,"src-alpha-saturated":10,constant:11,"one-minus-constant":12},rn={add:0,subtract:1,"reverse-subtract":2,min:3,max:4},an=class e{static _nextId=1;_version=0;static type=`Material`;static BlendPreset=Object.freeze({NORMAL:`normal`,ADDITIVE:`additive`,PREMULTIPLIED:`premultiplied`,MULTIPLY:`multiply`,SCREEN:`screen`,CUSTOM:`custom`});static BlendFactor=pt;static BlendEquation=mt;static BlendMode=ht;static GrabPass=en;static schema={color:{type:`color`,label:`Color`,group:`Base`,triggersDirty:!1},opacity:{type:`float`,label:`Opacity`,group:`Base`,min:0,max:1,triggersDirty:!1},shaderName:{type:`string`,label:`Shader`,group:`Base`,triggersDirty:!1},blendPreset:{type:`enum`,label:`Blend Preset`,group:`Blend`,options:e.BlendPreset,triggersDirty:!1},blendSrcColor:{type:`enum`,label:`Src Color`,group:`Blend`,options:pt,showIf:{key:`blendPreset`,eq:`custom`},triggersDirty:!1},blendDstColor:{type:`enum`,label:`Dst Color`,group:`Blend`,options:pt,showIf:{key:`blendPreset`,eq:`custom`},triggersDirty:!1},blendEquation:{type:`enum`,label:`Equation`,group:`Blend`,options:mt,showIf:{key:`blendPreset`,eq:`custom`},triggersDirty:!1},blendSrcAlpha:{type:`enum`,label:`Src Alpha`,group:`Blend`,options:pt,showIf:{key:`blendPreset`,eq:`custom`},triggersDirty:!1},blendDstAlpha:{type:`enum`,label:`Dst Alpha`,group:`Blend`,options:pt,showIf:{key:`blendPreset`,eq:`custom`},triggersDirty:!1}};constructor(t=null,n={}){this.id=e._nextId++;let r=t??`sprite`;this.shader=typeof r==`string`?Yt.get(r):r,this.uniforms=n,this._uniformCount=Object.keys(n).length,this._texture=null,this._textureId=0,this.rect={x:0,y:0,w:0,h:0},this._color=new Float32Array([1,1,1,1]),this._blendSrcColor=pt.SRC_ALPHA,this._blendDstColor=pt.ONE_MINUS_SRC_ALPHA,this._blendSrcAlpha=pt.ONE,this._blendDstAlpha=pt.ONE_MINUS_SRC_ALPHA,this.blendEquation=mt.ADD,this._grabPass=null,this._batchStateId=this._computeBatchStateId(),this._wgpuBlendKey=void 0,this._wgpuBlendKeyState=void 0}_computeBatchStateId(){let e=this._grabPass===`shared`?1:this._grabPass===`isolated`?2:0,t=rn[this.blendEquation]??0,n=nn[this._blendSrcColor]??0,r=nn[this._blendDstColor]??0,i=nn[this._blendSrcAlpha]??0,a=nn[this._blendDstAlpha]??0,o=e|t<<2|a<<5|i<<9|r<<13|n<<17;return(this.shader?.id??0)*(1<<21)+o}get blendSrcColor(){return this._blendSrcColor}set blendSrcColor(t){this._blendSrcColor=t,this._batchStateId=this._computeBatchStateId(),e._frameVersion++,this._version++}get blendDstColor(){return this._blendDstColor}set blendDstColor(t){this._blendDstColor=t,this._batchStateId=this._computeBatchStateId(),e._frameVersion++,this._version++}get blendSrcAlpha(){return this._blendSrcAlpha}set blendSrcAlpha(t){this._blendSrcAlpha=t,this._batchStateId=this._computeBatchStateId(),e._frameVersion++,this._version++}get blendDstAlpha(){return this._blendDstAlpha}set blendDstAlpha(t){this._blendDstAlpha=t,this._batchStateId=this._computeBatchStateId(),e._frameVersion++,this._version++}static _frameVersion=0;_hexColor=`#fff`;get color(){return this._color}set color(t){typeof t==`string`?(tn.fromCssToFloat32(t,this._color),this._hexColor=t):typeof t==`number`?(tn.fromIntToFloat32(t,this._color),this._hexColor=tn.toHex(this._color[0],this._color[1],this._color[2],this._color[3])):(this._color[0]=t[0],this._color[1]=t[1],this._color[2]=t[2],this._color[3]=t[3]??1,this._hexColor=tn.toHex(t[0],t[1],t[2],t[3])),e._frameVersion++,this._version++}get texture(){return this._texture}set texture(t){Zt(t)?(this._texture=t.texture,this._textureId=$t.register(t.texture),this.rect.x=t.rectX,this.rect.y=t.rectY,this.rect.w=t.rectW,this.rect.h=t.rectH):(this._texture=t,this._textureId=$t.register(t),this.rect.x=0,this.rect.y=0,this.rect.w=0,this.rect.h=0),e._frameVersion++,this._version++}get opacity(){return this._color[3]}set opacity(t){this._color[3]=t,e._frameVersion++,this._version++}get grabPass(){return this._grabPass}set grabPass(t){this._grabPass=t,this._batchStateId=this._computeBatchStateId(),e._frameVersion++,this._version++}get shaderName(){return this.shader?.name??`sprite`}set shaderName(t){let n=Yt.get(t);n&&(this.shader=n,this._batchStateId=this._computeBatchStateId(),e._frameVersion++,this._version++)}set blend(t){this._blendSrcColor=t.srcColor,this._blendDstColor=t.dstColor,this._blendSrcAlpha=t.srcAlpha,this._blendDstAlpha=t.dstAlpha,this.blendEquation=t.equation,this._batchStateId=this._computeBatchStateId(),e._frameVersion++,this._version++}set blendSrc(t){this._blendSrcColor=this._blendSrcAlpha=t,this._batchStateId=this._computeBatchStateId(),e._frameVersion++,this._version++}set blendDst(t){this._blendDstColor=this._blendDstAlpha=t,this._batchStateId=this._computeBatchStateId(),e._frameVersion++,this._version++}getCanvasBlendOp(){let e=this._blendSrcColor,t=this._blendDstColor;return t===pt.ONE?`lighter`:e===pt.DST?`multiply`:e===pt.ONE&&t===pt.ONE_MINUS_SRC?`screen`:e===pt.ZERO&&t===pt.ONE_MINUS_SRC_ALPHA?`destination-out`:`source-over`}get blendPreset(){for(let[e,t]of Object.entries(ht))if(this._blendSrcColor===t.srcColor&&this._blendDstColor===t.dstColor&&this._blendSrcAlpha===t.srcAlpha&&this._blendDstAlpha===t.dstAlpha&&this.blendEquation===t.equation)return e.toLowerCase();return`custom`}set blendPreset(e){let t=ht[e.toUpperCase()];t&&(this.blend=t)}static sprite(t=null,n=null){let r=new e(`sprite`);return t&&(r.texture=t),n&&(r.color=n),r}static color(t){let n=new e(`color`);return n.color=t,n}static custom(t,n={}){return new e(t,n)}static _additive=null;static _multiply=null;static get ADDITIVE(){return e._additive||(e._additive=new e(`sprite`),e._additive.blend=ht.ADDITIVE),e._additive}static get MULTIPLY(){return e._multiply||(e._multiply=new e(`sprite`),e._multiply.blend=ht.MULTIPLY),e._multiply}clone(){let t=new e(this.shader,{...this.uniforms});return t._texture=this._texture,t._textureId=this._textureId,t.rect.x=this.rect.x,t.rect.y=this.rect.y,t.rect.w=this.rect.w,t.rect.h=this.rect.h,t._color.set(this._color),t._blendSrcColor=this._blendSrcColor,t._blendDstColor=this._blendDstColor,t._blendSrcAlpha=this._blendSrcAlpha,t._blendDstAlpha=this._blendDstAlpha,t.blendEquation=this.blendEquation,t.grabPass=this.grabPass,t}},on=class{static _named=new Map;static _texturePool=[];static _colorPool=new Map;static _colorPoolCap=256;static register(e,t){return this._named.set(e,t),t}static get(e){let t=this._named.get(e);return t||console.warn(`[MaterialLibrary] Unknown material: "${e}"`),t??null}static has(e){return this._named.has(e)}static getForColor(e){let t=this._colorPool.get(e);if(t)return this._colorPool.delete(e),this._colorPool.set(e,t),t;if(t=new an(Yt.get(`color`)),t.color=e,this._colorPool.size>=this._colorPoolCap){let e=this._colorPool.keys().next().value;this._colorPool.delete(e)}return this._colorPool.set(e,t),t}static getForTexture(e){let t=e?$t.register(e):0;if(this._texturePool[t])return this._texturePool[t];let n=new an(this._named.get(`sprite-default`)?.shader??null);return e&&(n._texture=e,n._textureId=t),this._texturePool[t]=n,n}},W={OPACITY:0,WORLD_OPACITY:1,LW:2,LH:3,U0:4,V0:5,U1:6,V1:7,TINT_R:8,TINT_G:9,TINT_B:10,TINT_A:11,FILL_RANGE:12,FILL_TYPE:13,FILL_CENTER:14,FILL_PIVOT_X:15,FILL_PIVOT_Y:16,TYPE:0,BLEND_MODE:1,LAYER:2,FLAGS:3,VISIBLE:1,CULLED:2,RENDERABLE:4,FLOAT_STRIDE:17,INT_STRIDE:4},sn=class{static _cache=new WeakMap;static update(e,t,n){let r=n,i=e._topologyGeneration,a=this._cache.get(t),o=!a||a.x!==r.x||a.y!==r.y||a.w!==r.width||a.h!==r.height||a.gen!==i;a?(a.x=r.x,a.y=r.y,a.w=r.width,a.h=r.height,a.gen=i):(a={x:r.x,y:r.y,w:r.width,h:r.height,gen:i},this._cache.set(t,a));let s=e.renderSystems,c=e.transformBuffer.f32,l=e.renderBuffer.i32,u=e._instanceDirty,d=V.FLOAT_STRIDE,f=W.INT_STRIDE,p=r.x,m=r.y,h=r.x+r.width,g=r.y+r.height;for(let e=0;e<s.length;e++){let t=s[e].componentPool,n=s[e].validCount;for(let e=0;e<n;e++){let n=t[e],r=n.hierarchyIndex;if(!o&&!u[r])continue;let i=r*d,a=r*f,s=n.node._transform,_=s.width*.5,v=s.height*.5,y=c[i+V.WORLD_A],b=c[i+V.WORLD_B],x=c[i+V.WORLD_C],S=c[i+V.WORLD_D],C=c[i+V.WORLD_TX],w=c[i+V.WORLD_TY],T=Math.abs(y)*_+Math.abs(x)*v,E=Math.abs(b)*_+Math.abs(S)*v,D=C+y*_+x*v,O=w+b*_+S*v,ee=D+T<p||D-T>h||O+E<m||O-E>g,te=l[a+W.FLAGS];l[a+W.FLAGS]=ee?te|W.CULLED:te&~W.CULLED,n.isCulled=ee}}}},cn=class{constructor(e,t){this.width=e,this.height=t,this.glFBO=null,this.glColorTex=null,this.glDepthStencilRBO=null,this.gpuTexture=null,this.gpuView=null,this.canvasEl=null,this.canvasCtx=null}needsResize(e,t){return this.width!==e||this.height!==t}dispose(){this.gpuTexture?.destroy(),this.gpuTexture=null,this.gpuView=null,this.glFBO=null,this.glColorTex=null,this.glDepthStencilRBO=null,this.canvasEl=null,this.canvasCtx=null}},ln=class{constructor(e,t=null,n=null){this.passes=e,this._postProcessPass=t,this._ctx=n,this._sceneTexture=null,this._viewport={x:0,y:0,width:0,height:0}}warmupTexture(e){this._ctx?.getTextureById(e)}execute(e,t,n){let r=e.display,i=t.cameraList,a=r.designWidth,o=r.designHeight,s=t.activeEntityCount;r.framebufferWidth,r.framebufferHeight,t.sceneSystem3D?.resetFrame();for(let c=0;c<i.length;c++){let l=i[c];if(!l.enabled)continue;let u=this._postProcessPass!==null&&l.hasPostProcess;if(u){let t=r.contentFrame,n=r.dpr,i=l.viewport,a=Math.max(1,Math.round(i.width*t.width*n)),o=Math.max(1,Math.round(i.height*t.height*n));this._ensureSceneTexture(e,a,o)}let d=l.getViewProjectionMatrix(a,o);sn.update(t,l,r.getVisibleRect()),this._buildQueue(e,t,l,n,d,s);let f=l.viewport,p=r.contentFrame,m=r.dpr,h=this._viewport;h.x=(p.x+f.x*p.width)*m,h.y=(p.y+(1-f.y-f.height)*p.height)*m,h.width=f.width*p.width*m,h.height=f.height*p.height*m;for(let r=0;r<this.passes.length;r++)this.passes[r].execute(e,t,l,n,d,h);u&&this._postProcessPass&&this._postProcessPass.execute(e,t,l,n,d,h)}}_ensureSceneTexture(e,t,n){this._sceneTexture?this._sceneTexture.needsResize(t,n)&&(this._sceneTexture.dispose(),this._sceneTexture=new cn(t,n)):this._sceneTexture=new cn(t,n)}_buildQueue(e,t,n,r,i,a){}},un=class{constructor(){throw Error(`CanvasRenderPipeline excluded from this build`)}},dn=class{static _registry=new Map;static register(e,t){this._registry.set(e,t)}static getSystem(e){return this._registry.get(e)??null}static listAll(){return[...this._registry.keys()]}static query(e,t){let n=null,r=1/0;for(let i=0;i<t.length;i++){let a=this._registry.get(t[i]);if(!a)continue;let o=e.getSystem(a);if(!o)continue;let s=o.validCount??o.componentPool.length;s<r&&(r=s,n=o)}if(!n||r===0)return[];let i=n.componentPool,a=n.validCount??i.length,o=[];for(let e=0;e<a;e++){let n=i[e];if(n.hierarchyIndex===-1)continue;let r=n.node,a=!0;for(let e=0;e<t.length;e++)if(!r._components.has(t[e])){a=!1;break}a&&o.push(r)}return o}},fn=class{_enabled=!0;hierarchyIndex=-1;_inPool=!1;_poolIndex=-1;_activeSystem=null;_listType=-1;node=null;_loaded=!1;_started=!1;_listeners=null;isCulled=!1;get enabled(){return this._enabled}set enabled(e){e=!!e,this._enabled!==e&&(this._enabled=e,e?this.onEnable():this.onDisable())}on(e,t,n){this._listeners||=new Map;let r=this._listeners.get(e);return r||(r=[],this._listeners.set(e,r)),r.push({cb:t,ctx:n??null}),this}off(e,t,n){let r=this._listeners?.get(e);if(!r)return this;let i=r.findIndex(e=>e.cb===t&&e.ctx===(n??null));return i!==-1&&r.splice(i,1),this}emit(e,t,n){let r=this._listeners?.get(e);if(!r)return;let i=arguments.length;if(i===1)for(let e=0;e<r.length;e++)r[e].cb.call(r[e].ctx);else if(i===2)for(let e=0;e<r.length;e++)r[e].cb.call(r[e].ctx,t);else if(i===3)for(let e=0;e<r.length;e++)r[e].cb.call(r[e].ctx,t,n);else{let e=Array.prototype.slice.call(arguments,1);for(let t=0;t<r.length;t++)r[t].cb.apply(r[t].ctx,e)}}onLoad(){}start(){}update(e){}onEnable(){}onDisable(){}onDestroy(){}onReuse(){}resolveSystem(e){let t=dn.getSystem(this.constructor);return t?e.getSystem(t):null}onChildAdded(e){}onChildRemoved(e){}onChildUpdate(e){}onSizeChanged(){}static schema={};static type=``;static poolable=!1},pn=class e extends fn{static _nextId=0;static ClearFlag=Object.freeze({DONT_CLEAR:0,SOLID_COLOR:1,DEPTH_ONLY:2});static ProjectionMode=Object.freeze({ORTHOGRAPHIC:0,PERSPECTIVE:1});static CLEAR_NONE=0;static CLEAR_COLOR=1;camid=e._nextId++;_postProcessEffects=[];_depth=0;_clearFlags=e.ClearFlag.SOLID_COLOR;_backgroundColorStr=`#452828`;_backgroundColorF32=tn.fromCSS(`#452828`);cullingMask=65535;_zoom=1;viewport={x:0,y:0,width:1,height:1};renderTarget=null;excludeFromMainCamera=!1;_projectionMode=e.ProjectionMode.ORTHOGRAPHIC;near=.1;far=1e3;fov=60;aperture=16;shutterSpeed=.008;iso=100;_viewMatrix=jt.create();_projectionMatrix=jt.create();_viewProjectionMatrix=jt.create();_scratchMatrix=jt.create();get hasPostProcess(){let e=this._postProcessEffects;for(let t=0;t<e.length;t++)if(e[t].enabled)return!0;return!1}get postProcessEffects(){return this._postProcessEffects}addPostProcess(e){this._postProcessEffects.includes(e)||(this._postProcessEffects.push(e),e._camera=this)}removePostProcess(e){let t=this._postProcessEffects.indexOf(e);t!==-1&&(this._postProcessEffects.splice(t,1),e._camera=null)}onEnable(){this.node._scene?.registerCamera(this)}onDisable(){this.node._scene?.unregisterCamera(this)}onDestroy(){for(let e of this._postProcessEffects.slice())e.remove();this.node._scene?.unregisterCamera(this)}get depth(){return this._depth}set depth(e){this._depth=e,this.node._scene?.sortCameras()}get clearFlags(){return this._clearFlags}set clearFlags(e){this._clearFlags=e}get backgroundColor(){return this._backgroundColorStr}set backgroundColor(e){typeof e==`number`?(tn.fromIntToFloat32(e,this._backgroundColorF32),this._backgroundColorStr=tn.toHex(this._backgroundColorF32[0],this._backgroundColorF32[1],this._backgroundColorF32[2],this._backgroundColorF32[3])):(this._backgroundColorStr=e,tn.fromCssToFloat32(e,this._backgroundColorF32))}get zoom(){return this._zoom}set zoom(e){this._zoom=Math.max(.001,e)}get projectionMode(){return this._projectionMode}set projectionMode(e){this._projectionMode=e}get viewportX(){return this.viewport.x}set viewportX(e){this.viewport.x=e}get viewportY(){return this.viewport.y}set viewportY(e){this.viewport.y=e}get viewportW(){return this.viewport.width}set viewportW(e){this.viewport.width=e}get viewportH(){return this.viewport.height}set viewportH(e){this.viewport.height=e}setViewport(e,t,n,r){this.viewport.x=e,this.viewport.y=t,this.viewport.width=n,this.viewport.height=r}getViewMatrix(e){let t=this.node,n=t?._transform,r=n?n.hierarchyIndex:-1;if(r===-1||!t?._scene)return jt.identity(e,0),e;let i=t._scene.transformBuffer.f32,a=r*V.FLOAT_STRIDE+V.WORLD_A;e[0]=i[a],e[1]=i[a+1],e[2]=i[a+2],e[3]=i[a+3],e[4]=i[a+4],e[5]=i[a+5];let o=e[0]*e[3]-e[1]*e[2];return!isFinite(o)||Math.abs(o)<1e-9?(jt.identity(e,0),e):(jt.invert(e,0),e)}getProjectionMatrix(e,t){return jt.ortho(this._projectionMatrix,0,e/this._zoom,0,t/this._zoom),this._projectionMatrix}getViewProjectionMatrix(e,t){let n=this.getViewMatrix(this._viewMatrix),r=this.getProjectionMatrix(e,t);return jt.multiply(this._viewProjectionMatrix,r,n),this._viewProjectionMatrix}worldToScreen(e,t,n,r,i={x:0,y:0}){let a=this.getViewProjectionMatrix(n,r),o=e*a[0]+t*a[2]+a[4],s=e*a[1]+t*a[3]+a[5];return i.x=(o+1)*.5*n,i.y=(1-s)*.5*r,i}screenToWorld(e,t,n,r,i={x:0,y:0}){let a=e/n*2-1,o=1-t/r*2,s=this.getViewProjectionMatrix(n,r);jt.copy(this._scratchMatrix,s),jt.invert(this._scratchMatrix,0);let c=this._scratchMatrix;return i.x=a*c[0]+o*c[2]+c[4],i.y=a*c[1]+o*c[3]+c[5],i}static type=`Camera`;static schema={depth:{type:`int`,label:`Depth`,group:`Camera`},clearFlags:{type:`enum`,label:`Clear Flags`,group:`Camera`,options:e.ClearFlag},backgroundColor:{type:`color`,label:`Background`,group:`Camera`,showIf:{key:`clearFlags`,eq:e.ClearFlag.SOLID_COLOR}},cullingMask:{type:`bitmask`,label:`Culling Mask`,group:`Culling`,options:St},zoom:{type:`float`,label:`Zoom`,group:`Projection`,min:.001,step:.1},projectionMode:{type:`enum`,label:`Projection`,group:`Projection`,options:e.ProjectionMode},fov:{type:`float`,label:`FOV`,group:`Projection`,min:1,max:180,showIf:{key:`projectionMode`,eq:e.ProjectionMode.PERSPECTIVE}},near:{type:`float`,label:`Near Clip`,group:`Clipping`,min:.001,showIf:{key:`projectionMode`,eq:e.ProjectionMode.PERSPECTIVE}},far:{type:`float`,label:`Far Clip`,group:`Clipping`,min:.1,showIf:{key:`projectionMode`,eq:e.ProjectionMode.PERSPECTIVE}},viewportX:{type:`float`,label:`X`,group:`Viewport`,min:0,max:1,step:.01},viewportY:{type:`float`,label:`Y`,group:`Viewport`,min:0,max:1,step:.01},viewportW:{type:`float`,label:`W`,group:`Viewport`,min:0,max:1,step:.01},viewportH:{type:`float`,label:`H`,group:`Viewport`,min:0,max:1,step:.01},aperture:{type:`float`,label:`Aperture (f/)`,group:`Exposure`,min:.7,max:32,step:.1},shutterSpeed:{type:`float`,label:`Shutter (s)`,group:`Exposure`,min:.001,max:1,step:.001},iso:{type:`int`,label:`ISO`,group:`Exposure`,min:100,max:6400,step:100},postProcessEffects:{type:`postProcessList`,label:`Post Process`,group:`Post Process`}}},mn=class{constructor(e=1e4){this.maxEntities=e,this.buffer=new ArrayBuffer(0),this.f32=new Float32Array,this.i32=new Int32Array,this._allocate(this.maxEntities)}_allocate(e){let t=e*V.FLOAT_STRIDE*4,n=e*V.INT_STRIDE*4;this.buffer=new ArrayBuffer(t+n),this.f32=new Float32Array(this.buffer,0,e*V.FLOAT_STRIDE),this.i32=new Int32Array(this.buffer,t,e*V.INT_STRIDE)}ensureCapacity(e){if(e<=this.maxEntities)return;let t=this.maxEntities,n=this.buffer,r=t*(V.FLOAT_STRIDE+V.INT_STRIDE)*4;this.maxEntities=Math.max(e,t*2),this._allocate(this.maxEntities);let i=r>>>3;new Float64Array(this.buffer,0,i).set(new Float64Array(n,0,i));let a=r&7;if(a>0){let e=i*8;new Uint8Array(this.buffer,e,a).set(new Uint8Array(n,e,a))}console.warn(`TransformBuffer grew mid-traversal: ${t} → ${this.maxEntities}. Consider calling scene.preallocate() for known large scenes.`)}freeSlot(e){let t=e*V.FLOAT_STRIDE,n=e*V.INT_STRIDE;this.f32.fill(0,t,t+V.FLOAT_STRIDE),this.f32[t+V.SCALE_X]=1,this.f32[t+V.SCALE_Y]=1,this.f32[t+V.ANCHOR_X]=.5,this.f32[t+V.ANCHOR_Y]=.5,this.f32[t+V.COS]=1,this.f32[t+V.SIN]=0,this.i32.fill(0,n,n+V.INT_STRIDE),this.i32[n+V.PARENT]=-1}},hn=class{constructor(){}},gn=class{constructor(){}},_n=Object.freeze({DYNAMIC:0,KINEMATIC:1,FIXED:2}),vn=Object.freeze({FIXED:0,SPHERICAL:1,REVOLUTE:2}),yn=class{constructor(e){this.RAPIER=e,this.world=new e.World({x:0,y:-9.81,z:0}),this._eventQueue=new e.EventQueue(!0),this._onCollisionStart=null,this._onCollisionEnd=null,this._vecScratch={x:0,y:0,z:0},this._transformScratch={x:0,y:0,z:0,rotation:{x:0,y:0,z:0,w:1}}}onCollisionStart(e){this._onCollisionStart=e}onCollisionEnd(e){this._onCollisionEnd=e}_ownerFromColliderHandle(e){return this.world.getCollider(e)?.parent()?.userData??null}_createColliderDesc(e){let{RAPIER:t}=this,n=e.type===`sphere`?t.ColliderDesc.ball(e.radius):e.type===`capsule`?t.ColliderDesc.capsule(e.halfHeight,e.radius):t.ColliderDesc.cuboid(e.hx,e.hy,e.hz);return n.setSensor(!!e.isTrigger),n.setFriction(e.friction??.5),n.setRestitution(e.restitution??0),n.setDensity(e.density??1),n.setActiveEvents(t.ActiveEvents.COLLISION_EVENTS),(e.offsetX||e.offsetY||e.offsetZ)&&n.setTranslation(e.offsetX??0,e.offsetY??0,e.offsetZ??0),n}createBody(e,t,n,r){let{RAPIER:i}=this,a=t.bodyType===_n.DYNAMIC?i.RigidBodyDesc.dynamic():t.bodyType===_n.KINEMATIC?i.RigidBodyDesc.kinematicPositionBased():i.RigidBodyDesc.fixed();a.setTranslation(n.x,n.y,n.z),a.setRotation(n.rotation),t.bodyType===_n.DYNAMIC&&(a.gravityScale=t.gravityScale??1,a.linearDamping=t.linearDamping??0,a.angularDamping=t.angularDamping??0,a.ccdEnabled=!!t.ccdEnabled,t.fixedRotation&&a.lockRotations()),a.setEnabled(!1);let o=this.world.createRigidBody(a);o.userData=r;for(let t of e)this.world.createCollider(this._createColliderDesc(t),o);return o}setBodyEnabled(e,t){e.setEnabled(t)}destroyBody(e){this.world.removeRigidBody(e)}free(){this.world.free()}setTransform(e,t,n,r,i){let a=this._vecScratch;a.x=t,a.y=n,a.z=r,e.setTranslation(a,!0),e.setRotation(i,!0)}getTransform(e){let t=e.translation(),n=e.rotation(),r=this._transformScratch;r.x=t.x,r.y=t.y,r.z=t.z;let i=r.rotation;return i.x=n.x,i.y=n.y,i.z=n.z,i.w=n.w,r}setVelocity(e,t,n,r){e.setLinvel({x:t,y:n,z:r},!0)}getVelocity(e){return e.linvel()}applyForce(e,t,n,r){e.addForce({x:t,y:n,z:r},!0)}setGravity(e,t,n){this.world.gravity={x:e,y:t,z:n}}createJoint(e,t,n){let{RAPIER:r}=this,i={x:0,y:0,z:0,w:1},a=n.jointType===vn.FIXED?r.JointData.fixed(n.anchorA,i,n.anchorB,i):n.jointType===vn.REVOLUTE?r.JointData.revolute(n.anchorA,n.anchorB,n.axis??{x:0,y:1,z:0}):r.JointData.spherical(n.anchorA,n.anchorB);return this.world.createImpulseJoint(a,e,t,!0)}destroyJoint(e){this.world.removeImpulseJoint(e,!0)}raycast(e,t,n,r,i,a,o){let s=new this.RAPIER.Ray({x:e,y:t,z:n},{x:r,y:i,z:a}),c=this.world.castRay(s,o,!0);if(!c)return null;let l=c.collider.parent()?.userData??null;if(!l)return null;let u=c.timeOfImpact;return{owner:l,point:{x:e+r*u,y:t+i*u,z:n+a*u}}}step(e){this.world.timestep=e,this.world.step(this._eventQueue),this._eventQueue.drainCollisionEvents((e,t,n)=>{let r=n?this._onCollisionStart:this._onCollisionEnd;if(!r)return;let i=this._ownerFromColliderHandle(e),a=this._ownerFromColliderHandle(t);i&&a&&r(i,a,this.world.getCollider(e).isSensor()||this.world.getCollider(t).isSensor())})}},bn=class e{constructor(){this._bodies=[],this._nextId=1,this._prevPairs=new Set,this._gravity={x:0,y:-9.81,z:0},this._onCollisionStart=null,this._onCollisionEnd=null,this._jointWarningShown=!1}onCollisionStart(e){this._onCollisionStart=e}onCollisionEnd(e){this._onCollisionEnd=e}_shapeLocalAABB(e){let t=e.offsetX??0,n=e.offsetY??0,r=e.offsetZ??0,i=e.type===`sphere`||e.type===`capsule`?e.radius:e.hx,a=e.type===`sphere`?e.radius:e.type===`capsule`?e.halfHeight+e.radius:e.hy,o=e.type===`sphere`||e.type===`capsule`?e.radius:e.hz;return{minX:t-i,minY:n-a,minZ:r-o,maxX:t+i,maxY:n+a,maxZ:r+o}}createBody(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0,u=e.length>0;for(let t of e){let e=this._shapeLocalAABB(t);i=Math.min(i,e.minX),a=Math.min(a,e.minY),o=Math.min(o,e.minZ),s=Math.max(s,e.maxX),c=Math.max(c,e.maxY),l=Math.max(l,e.maxZ),t.isTrigger||(u=!1)}e.length===0&&(i=a=o=s=c=l=0);let d={id:this._nextId++,owner:r,bodyType:t.bodyType,gravityScale:t.gravityScale??1,enabled:!1,position:{x:n.x,y:n.y,z:n.z},rotation:n.rotation,velocity:{x:0,y:0,z:0},force:{x:0,y:0,z:0},localCenter:{x:(i+s)/2,y:(a+c)/2,z:(o+l)/2},localHalfExtents:{x:(s-i)/2,y:(c-a)/2,z:(l-o)/2},isTrigger:u,worldMin:{x:0,y:0,z:0},worldMax:{x:0,y:0,z:0}};return this._updateWorldAABB(d),this._bodies.push(d),d}_updateWorldAABB(e){let t=e.position,n=e.localCenter,r=e.localHalfExtents;e.worldMin.x=t.x+n.x-r.x,e.worldMin.y=t.y+n.y-r.y,e.worldMin.z=t.z+n.z-r.z,e.worldMax.x=t.x+n.x+r.x,e.worldMax.y=t.y+n.y+r.y,e.worldMax.z=t.z+n.z+r.z}setBodyEnabled(e,t){e.enabled=t}destroyBody(e){let t=this._bodies.indexOf(e);t!==-1&&this._bodies.splice(t,1)}free(){}setTransform(e,t,n,r,i){e.position.x=t,e.position.y=n,e.position.z=r,e.rotation=i}getTransform(e){return{x:e.position.x,y:e.position.y,z:e.position.z,rotation:e.rotation}}setVelocity(e,t,n,r){e.velocity.x=t,e.velocity.y=n,e.velocity.z=r}getVelocity(e){return{x:e.velocity.x,y:e.velocity.y,z:e.velocity.z}}applyForce(e,t,n,r){e.force.x+=t,e.force.y+=n,e.force.z+=r}setGravity(e,t,n){this._gravity={x:e,y:t,z:n}}createJoint(){return this._jointWarningShown||(this._jointWarningShown=!0,console.warn("[AABBAdapter] Joints are not supported by this adapter — use `physics3D: RAPIER` (RapierAdapter) for Joint3D.")),{}}destroyJoint(){}raycast(t,n,r,i,a,o,s){let c=null,l=1/0;for(let u of this._bodies){if(!u.enabled)continue;let d=e._rayAABB(t,n,r,i,a,o,u.worldMin.x,u.worldMin.y,u.worldMin.z,u.worldMax.x,u.worldMax.y,u.worldMax.z);d!==null&&d<=s&&d<l&&(l=d,c=u)}return c?{owner:c.owner,point:{x:t+i*l,y:n+a*l,z:r+o*l}}:null}static _rayAABB(e,t,n,r,i,a,o,s,c,l,u,d){let f=0,p=1/0,m=[[e,r,o,l],[t,i,s,u],[n,a,c,d]];for(let[e,t,n,r]of m){if(Math.abs(t)<1e-12){if(e<n||e>r)return null;continue}let i=(n-e)/t,a=(r-e)/t;if(i>a){let e=i;i=a,a=e}if(f=Math.max(f,i),p=Math.min(p,a),f>p)return null}return f}step(t){let n=this._gravity;for(let e of this._bodies)e.enabled&&e.bodyType===_n.DYNAMIC&&(e.velocity.x+=(n.x*e.gravityScale+e.force.x)*t,e.velocity.y+=(n.y*e.gravityScale+e.force.y)*t,e.velocity.z+=(n.z*e.gravityScale+e.force.z)*t,e.force.x=0,e.force.y=0,e.force.z=0,e.position.x+=e.velocity.x*t,e.position.y+=e.velocity.y*t,e.position.z+=e.velocity.z*t);let r=this._bodies.filter(e=>e.enabled);for(let e of r)this._updateWorldAABB(e);let i=new Set;for(let t=0;t<r.length;t++){let n=r[t];for(let a=t+1;a<r.length;a++){let t=r[a];if(n.bodyType!==_n.DYNAMIC&&t.bodyType!==_n.DYNAMIC||!e._overlaps(n,t))continue;let o=n.id<t.id?`${n.id}_${t.id}`:`${t.id}_${n.id}`;i.add(o),!this._prevPairs.has(o)&&this._onCollisionStart&&this._onCollisionStart(n.owner,t.owner,n.isTrigger||t.isTrigger),!n.isTrigger&&!t.isTrigger&&this._resolve(n,t)}}if(this._onCollisionEnd){for(let e of this._prevPairs)if(!i.has(e)){let[t,n]=e.split(`_`).map(Number),r=this._bodies.find(e=>e.id===t),i=this._bodies.find(e=>e.id===n);r&&i&&this._onCollisionEnd(r.owner,i.owner,r.isTrigger||i.isTrigger)}}this._prevPairs=i}static _overlaps(e,t){return e.worldMin.x<=t.worldMax.x&&e.worldMax.x>=t.worldMin.x&&e.worldMin.y<=t.worldMax.y&&e.worldMax.y>=t.worldMin.y&&e.worldMin.z<=t.worldMax.z&&e.worldMax.z>=t.worldMin.z}_resolve(e,t){let n=Math.min(e.worldMax.x,t.worldMax.x)-Math.max(e.worldMin.x,t.worldMin.x),r=Math.min(e.worldMax.y,t.worldMax.y)-Math.max(e.worldMin.y,t.worldMin.y),i=Math.min(e.worldMax.z,t.worldMax.z)-Math.max(e.worldMin.z,t.worldMin.z),a=Math.min(n,r,i),o=a===n?`x`:a===r?`y`:`z`,s=(e.worldMin[o]+e.worldMax[o])/2<(t.worldMin[o]+t.worldMax[o])/2?-1:1,c=e.bodyType===_n.DYNAMIC,l=t.bodyType===_n.DYNAMIC,u=c&&l?.5:+!!c,d=c&&l?.5:+!!l;c&&(e.position[o]+=s*a*u,e.velocity[o]=0),l&&(t.position[o]-=s*a*d,t.velocity[o]=0)}},xn=Object.freeze({SCISSOR:`scissor`,STENCIL:`stencil`,IMAGE:`image`}),Sn=(e,t)=>e.zIndex-t.zIndex,Cn=class{static compile(e,t,n=[]){return n.length=0,e&&e.activeInHierarchy&&this._visitNode(e,-1,e.depth,t,null,n,{currentSegment:null,ownHasNonSprite:!1,ownHasNonFast:!1,captureTarget:null,captureStart:-1,captureEnd:-1}),n}static compileSegment(e,t,n=null){e.items.length=0,e._promotedChildren.clear(),e._childSpritesFalseCount=0,e._childFastFalseCount=0;let r=e.node;if(!r||!r.activeInHierarchy)return e._ownHasNonSprite=!1,e._ownHasNonFast=!1,e._recomputeFlags(),n?{captureStart:-1,captureEnd:-1}:null;let i=r.parent,a=i&&!i.isScene?i.hierarchyIndex:-1,o={currentSegment:e,ownHasNonSprite:!1,ownHasNonFast:!1,captureTarget:n,captureStart:-1,captureEnd:-1};return e.selfOnly?t._rootChildClipChain=this._visitSelf(r,a,r.depth,t,e.clipChainIn,e.items,o):this._visitNode(r,a,r.depth,t,e.clipChainIn,e.items,o),e._ownHasNonSprite=o.ownHasNonSprite,e._ownHasNonFast=o.ownHasNonFast,e._recomputeFlags(),n?{captureStart:o.captureStart,captureEnd:o.captureEnd}:null}static _visitSelf(e,t,n,r,i,a,o){let s=e.hierarchyIndex;e.depth=n;let c=r.transformBuffer,l=r.renderBuffer;s>=c.maxEntities&&(c.ensureCapacity(s+1),l.ensureCapacity(s+1)),e._needSort&&=(e.children.sort(Sn),!1);let u=c.f32,d=c.i32,f=s*V.FLOAT_STRIDE,p=s*V.INT_STRIDE,m=e._transform;u[f+V.X]=m.x,u[f+V.Y]=m.y,u[f+V.SCALE_X]=m.scaleX,u[f+V.SCALE_Y]=m.scaleY,u[f+V.ANCHOR_X]=m.anchorX,u[f+V.ANCHOR_Y]=m.anchorY,u[f+V.ROTATION]=m.rotation,u[f+V.WIDTH]=m.width,u[f+V.HEIGHT]=m.height,u[f+V.COS]=m.cos,u[f+V.SIN]=m.sin,u[f+V.Z_INDEX]=m.zIndex,d[p+V.PARENT]=t;for(let[,t]of e._components){let e=t._listType;e>=0&&(a.push(t),e!==0&&(o.ownHasNonSprite=!0),e!==0&&e!==1&&(o.ownHasNonFast=!0))}let h=l.f32,g=l.i32,_=s*W.FLOAT_STRIDE,v=s*W.INT_STRIDE;g[v+W.FLAGS]=W.RENDERABLE|W.VISIBLE,g[v+W.TYPE]=0,g[v+W.BLEND_MODE]=0,g[v+W.LAYER]=e.layer,h[_+W.OPACITY]=e.opacity,h[_+W.WORLD_OPACITY]=t===-1?e.opacity:h[t*W.FLOAT_STRIDE+W.WORLD_OPACITY]*e.opacity,r._clipChainsByIndex&&(r._clipChainsByIndex[s]=i);let y=i,b=e._isMask?e._mask:null;if(b&&b.enabled){if(b.clipMethod===xn.STENCIL){let t=1;if(i)for(let e=0;e<i.length;e++)i[e].clipMethod===xn.STENCIL&&t++;t>8?b._depthWarned||=(console.warn(`ClippingNode "${e.name}": STENCIL nesting depth ${t} exceeds Mask.MAX_CLIP_DEPTH (8). This node will NOT clip its children.`),!0):(b._depthWarned=!1,y=i?[...i,b]:[b])}else b._depthWarned=!1,y=i?[...i,b]:[b]}return y}static _visitNode(e,t,n,r,i,a,o){let s=this._visitSelf(e,t,n,r,i,a,o),c=e.hierarchyIndex,l=e.children;for(let e=0;e<l.length;e++){let t=l[e];if(!t.activeInHierarchy)continue;if(o.captureTarget===t){let e=a.length;this._visitNode(t,c,n+1,r,s,a,o),o.captureStart=e,o.captureEnd=a.length;continue}let i=r._segmentByNode.get(t);if(i&&i!==o.currentSegment){let e=a.length,t=i.items;for(let e=0;e<t.length;e++)a.push(t[e]);i.parentSegment=o.currentSegment,i.offsetStart=e,i.offsetLength=t.length,o.currentSegment&&(o.currentSegment._promotedChildren.add(i),i.spritesOnly||o.currentSegment._childSpritesFalseCount++,i.fastPathEligible||o.currentSegment._childFastFalseCount++);continue}this._visitNode(t,c,n+1,r,s,a,o)}}},wn=class{constructor(e,t={}){this.node=e,this.selfOnly=!!t.selfOnly,this.items=[],this.spritesOnly=!0,this.fastPathEligible=!0,this._ownHasNonSprite=!1,this._ownHasNonFast=!1,this._childSpritesFalseCount=0,this._childFastFalseCount=0,this.parentSegment=null,this.offsetStart=0,this.offsetLength=0,this.clipChainIn=null,this._promotedChildren=new Set,this.staticStreak=0}_recomputeFlags(){this.spritesOnly=!this._ownHasNonSprite&&this._childSpritesFalseCount===0,this.fastPathEligible=!this._ownHasNonFast&&this._childFastFalseCount===0}},Tn=class{constructor(){this.segments=[],this.length=0,this.spritesOnly=!0,this.fastPathEligible=!0}recomputeAggregates(){let e=0,t=!0,n=!0,r=this.segments;for(let i=0;i<r.length;i++){let a=r[i];e+=a.items.length,a.spritesOnly||(t=!1),a.fastPathEligible||(n=!1)}this.length=e,this.spritesOnly=t,this.fastPathEligible=n}},En=(e,t)=>e.node.depth-t.node.depth,Dn=class{static listType=-1;constructor(){this.componentPool=[],this.validCount=0,this._freeList=[]}acquire(){return this._freeList.length?this._freeList.pop():null}release(e){this._freeList.push(e)}register(e){e._inPool||(e._inPool=!0,e._activeSystem=this,e._listType=this.constructor.listType,e._poolIndex=this.componentPool.length,this.componentPool.push(e))}unregister(e){if(!e._inPool)return;e._inPool=!1;let t=this.componentPool,n=e._poolIndex;if(t[n]!==e&&(n=t.indexOf(e),n===-1))return;let r=t[t.length-1];t[n]=r,r._poolIndex=n,t.pop(),this.onUnregister(e)}onUnregister(e){}sortPool(){this.componentPool.sort(En),this.validCount=this.componentPool.length;let e=this.componentPool;for(let t=0;t<e.length;t++)e[t]._poolIndex=t}partitionPool(){let e=this.componentPool,t=0;for(let n=0;n<e.length;n++)if(e[n].hierarchyIndex!==-1){if(n!==t){let r=e[t];e[t]=e[n],e[n]=r,e[t]._poolIndex=t,e[n]._poolIndex=n}t++}this.validCount=t}reconcileMaterials(){let e=this.componentPool;for(let t=0;t<e.length;t++){let n=e[t];n._material&&n._reconcileMaterial()}}reconcileSizes(){}},On=class extends Dn{update(...e){}},kn=class extends Dn{update(...e){}},An=class extends fn{x=0;y=0;scaleX=1;scaleY=1;anchorX=.5;anchorY=.5;rotation=0;zIndex=0;width=0;height=0;cos=1;sin=0;isLocalDirty=!0;isWorldDirty=!0;transformUpdated=!1;static type=`Transform`;static schema={x:{type:`float`,label:`X`,group:`Position`},y:{type:`float`,label:`Y`,group:`Position`},rotation:{type:`float`,label:`Rotation`,group:`Transform`,min:-360,max:360},scaleX:{type:`float`,label:`Scale X`,group:`Transform`},scaleY:{type:`float`,label:`Scale Y`,group:`Transform`},anchorX:{type:`float`,label:`Anchor X`,group:`Transform`,min:0,max:1},anchorY:{type:`float`,label:`Anchor Y`,group:`Transform`,min:0,max:1},width:{type:`float`,label:`Width`,group:`Size`,min:0},height:{type:`float`,label:`Height`,group:`Size`,min:0}};setRotation(e){if(this.rotation===e)return;this.rotation=e;let t=Math.PI/180*e;this.cos=Math.cos(t),this.sin=Math.sin(t),this.isLocalDirty=!0}};function jn(e,t){return e.node?t.node?e.node.depth-t.node.depth:-1:1}var Mn=class e extends Dn{static reads=[`dirtyTransforms`,`TransformBuffer`];static writes=[`TransformBuffer`,`instanceDirty`];static{dn.register(An,e)}static update(e,t){let n=e._dirtyTransforms;if(n.length===0)return;n.sort(jn);let r=n.length;e._anyInstanceDirty=!0;let{f32:i,i32:a}=e.transformBuffer,o=V.FLOAT_STRIDE,s=V.INT_STRIDE;for(let c=0;c<r;c++){let r=n[c],l=r.hierarchyIndex;if(l===-1||l>=t)continue;let u=l*o,d=l*s;i[u+V.X]=r.x,i[u+V.Y]=r.y,i[u+V.SCALE_X]=r.scaleX,i[u+V.SCALE_Y]=r.scaleY,i[u+V.ANCHOR_X]=r.anchorX,i[u+V.ANCHOR_Y]=r.anchorY,i[u+V.ROTATION]=r.rotation,i[u+V.WIDTH]=r.width,i[u+V.HEIGHT]=r.height,i[u+V.COS]=r.cos,i[u+V.SIN]=r.sin,i[u+V.Z_INDEX]=r.zIndex;let f=r.cos*r.scaleX,p=r.sin*r.scaleX,m=-r.sin*r.scaleY,h=r.cos*r.scaleY,g=r.x-r.anchorX*r.width*f-r.anchorY*r.height*m,_=r.y-r.anchorX*r.width*p-r.anchorY*r.height*h,v=a[d+V.PARENT];if(v!==-1){let e=v*o,t=i[e+V.WORLD_A],n=i[e+V.WORLD_B],r=i[e+V.WORLD_C],a=i[e+V.WORLD_D],s=i[e+V.WORLD_TX],c=i[e+V.WORLD_TY],l=i[e+V.ANCHOR_X]*i[e+V.WIDTH],d=i[e+V.ANCHOR_Y]*i[e+V.HEIGHT];i[u+V.WORLD_A]=t*f+r*p,i[u+V.WORLD_B]=n*f+a*p,i[u+V.WORLD_C]=t*m+r*h,i[u+V.WORLD_D]=n*m+a*h,i[u+V.WORLD_TX]=t*(g+l)+r*(_+d)+s,i[u+V.WORLD_TY]=n*(g+l)+a*(_+d)+c}else i[u+V.WORLD_A]=f,i[u+V.WORLD_B]=p,i[u+V.WORLD_C]=m,i[u+V.WORLD_D]=h,i[u+V.WORLD_TX]=g,i[u+V.WORLD_TY]=_;r.isLocalDirty=!1,r.isWorldDirty=!1,a[d+V.LOCAL_DIRTY]=0,a[d+V.WORLD_DIRTY]=0,e._instanceDirty[l]=1}n.length=0}static markLocalDirty(t){if(t._transform.isLocalDirty=!0,t._activeInHierarchy&&t.hierarchyIndex!==-1&&t._tb&&t._dt){let e=t._tb.i32,n=t.hierarchyIndex*V.INT_STRIDE;e[n+V.LOCAL_DIRTY]===0&&t._dt.push(t._transform),e[n+V.LOCAL_DIRTY]=1}e.markWorldDirty(t)}static markWorldDirty(t){if(t._activeInHierarchy&&t.hierarchyIndex!==-1&&t._tb&&t._dt){let e=t._tb.i32,n=t.hierarchyIndex*V.INT_STRIDE;if(e[n+V.WORLD_DIRTY]===1)return;e[n+V.WORLD_DIRTY]=1,e[n+V.LOCAL_DIRTY]===0&&(t._dt.push(t._transform),e[n+V.LOCAL_DIRTY]=1)}else{if(t._transform.isWorldDirty)return;t._transform.isWorldDirty=!0}let n=t.children;for(let t=0,r=n.length;t<r;t++)e.markWorldDirty(n[t])}static getWorldPosition(e,t){let n=e.hierarchyIndex;if(n===-1||!e._scene)return t.x=e._transform.x,t.y=e._transform.y,t;let r=e._scene.transformBuffer.f32,i=n*V.FLOAT_STRIDE;return t.x=r[i+V.WORLD_TX],t.y=r[i+V.WORLD_TY],t}static worldToLocal(e,t,n,r){let i=e.hierarchyIndex;if(i===-1||!e._scene)return r.x=t-e.x,r.y=n-e.y,r;let a=e._scene.transformBuffer.f32,o=i*V.FLOAT_STRIDE,s=a[o+V.WORLD_A],c=a[o+V.WORLD_B],l=a[o+V.WORLD_C],u=a[o+V.WORLD_D],d=t-a[o+V.WORLD_TX],f=n-a[o+V.WORLD_TY],p=s*u-l*c;return r.x=(u*d-l*f)/p,r.y=(s*f-c*d)/p,r}static localToWorld(e,t,n,r){let i=e.hierarchyIndex;if(i===-1||!e._scene)return r.x=t+e.x,r.y=n+e.y,r;let a=e._scene.transformBuffer.f32,o=i*V.FLOAT_STRIDE,s=a[o+V.WORLD_A],c=a[o+V.WORLD_B],l=a[o+V.WORLD_C],u=a[o+V.WORLD_D];return r.x=s*t+l*n+a[o+V.WORLD_TX],r.y=c*t+u*n+a[o+V.WORLD_TY],r}},Nn=class e{static reads=[`RenderBuffer`,`TransformBuffer`];static writes=[`RenderBuffer`];static markOpacityDirty(t){if(!t._activeInHierarchy||!t._scene||t._opacityQueued)return;t._opacityQueued=!0,t._scene._dirtyOpacity.push(t);let n=t.children;for(let t=0,r=n.length;t<r;t++)e.markOpacityDirty(n[t])}static update(e){let t=e._dirtyOpacity;if(t.length===0)return;t.sort(Pn),e._anyInstanceDirty=!0;let n=e.renderBuffer.f32,r=e.transformBuffer.i32,i=W.FLOAT_STRIDE,a=V.INT_STRIDE;for(let o=0;o<t.length;o++){let s=t[o];s._opacityQueued=!1;let c=s.hierarchyIndex;if(c===-1)continue;let l=c*i,u=c*a,d=n[l+W.OPACITY],f=r[u+V.PARENT];if(f===-1)n[l+W.WORLD_OPACITY]=d;else{let e=f*i;n[l+W.WORLD_OPACITY]=n[e+W.WORLD_OPACITY]*d}e._instanceDirty[c]=1}t.length=0}static setLocalOpacity(t,n){t.hierarchyIndex!==-1&&t._scene&&(t._scene.renderBuffer.f32[t.hierarchyIndex*W.FLOAT_STRIDE+W.OPACITY]=n,e.markOpacityDirty(t))}static setLayer(e,t){e.hierarchyIndex!==-1&&e._scene&&(e._scene.renderBuffer.i32[e.hierarchyIndex*W.INT_STRIDE+W.LAYER]=t)}};function Pn(e,t){return e.depth-t.depth}var Fn=class extends fn{onEnable(){let e=this.node;e.interactive=!0}onDisable(){let e=this.node;e.interactive=!1}onDestroy(){let e=this.node;e.interactive=!1}},In=Math.PI/180;180/Math.PI,Math.PI*2,Math.PI/2;var Ln=e=>e<0?0:e>1?1:e,Rn=class e{static#e=1;static _onDestroyHook=null;name;hierarchyIndex;depth;_scene;_tb;_dt;_components;_transform;_opacity;_layer;_emitter;_structuralListeners;parent;children;_needSort;_loaded;_started;_active;_activeInHierarchy;_opacityQueued;interactive;_isMask;_mask;onLoad(){}onEnable(){}onStart(){}update(e){}fixedUpdate(e){}lateUpdate(e){}onDisable(){}onDestroy(){}on(e,t,n=null,r=!1){if(zt.isSpatial(e))return this.hasComponent(Fn)||this.addComponent(Fn),Rt.on(e,t,this,n,r);this.emitter.on(e,t,n)}off(e,t,n=null){zt.isSpatial(e)?Rt.off(e,t,this):this._emitter?.off(e,t,n)}emit(e,t){this._emitter?.dispatchEvent(e,t)}get emitter(){return this._emitter||=new wt,this._emitter}get scene(){return this._scene}get id(){return this.#t}get entityId(){return this.#t}get isStarted(){return this._started}addComponent(e){if(this._components.has(e))return this._components.get(e);let t=this._scene,n=t?dn.getSystem(e):null,r=n&&t?t.getSystem(n):null,i=null;if(e.poolable&&r&&(i=r.acquire(),i&&(i._loaded=!1,i._started=!1,i.onReuse())),i||=new e,i.hierarchyIndex=this.hierarchyIndex,i.node=this,this._components.set(e,i),this._scene){let e=i.resolveSystem(this._scene);e&&(this._activeInHierarchy&&e.register(i),this._scene.markTopologyDirty(this)),i._loaded||(i._loaded=!0,i.onLoad()),i.start!==fn.prototype.start&&!i._started&&this._scene._pendingComponentStart.push(i),i.update!==fn.prototype.update&&this._scene.scheduler.registerComponent(i),this._activeInHierarchy&&i.onEnable()}return i}getComponent(e){return this._components.get(e)??null}cloneMaterial(){for(let e of this._components.values()){let t=e;if(t._material){let e=t._material.clone();return t.material=e,e}}return null}removeComponent(e){if(e===An)return;let t=this._components.get(e);if(!t)return;let n=null;this._scene&&(n=t._activeSystem,n&&n.unregister(t),this._scene.scheduler.unregisterComponent(t)),this._activeInHierarchy&&t.onDisable(),t.onDestroy(),t.node=null,this._components.delete(e),e.poolable&&n&&n.release(t)}hasComponent(e){return this._components.has(e)}getComponents(){return this._components}get activeInHierarchy(){return this._activeInHierarchy}get active(){return this._active}set active(e){this._active!==e&&(this._active=e,this._updateActiveInHierarchy(),this.markLocalDirty(),this.parent&&this.parent.onChildUpdate?.(this))}get width(){return this._transform.width}set width(e){this._transform.width!==e&&(this._transform.width=e,this.markLocalDirty(),this._onSizeChanged())}get height(){return this._transform.height}set height(e){this._transform.height!==e&&(this._transform.height=e,this.markLocalDirty(),this._onSizeChanged())}get x(){return this._transform.x}set x(e){this._transform.x!==e&&(this._transform.x=e,this.markLocalDirty())}get y(){return this._transform.y}set y(e){this._transform.y!==e&&(this._transform.y=e,this.markLocalDirty())}setRect(e,t,n,r){let i=this._transform,a=i.width!==n||i.height!==r;(a||i.x!==e||i.y!==t)&&(i.x=e,i.y=t,i.width=n,i.height=r,this.markLocalDirty(),a&&this._onSizeChanged())}get scale(){return{x:this._transform.scaleX,y:this._transform.scaleY}}set scale(e){(this._transform.scaleX!==e.x||this._transform.scaleY!==e.y)&&(this._transform.scaleX=e.x,this._transform.scaleY=e.y,this.markLocalDirty())}getScale(e){return e.x=this._transform.scaleX,e.y=this._transform.scaleY,e}get scaleX(){return this._transform.scaleX}set scaleX(e){this._transform.scaleX!==e&&(this._transform.scaleX=e,this.markLocalDirty())}get scaleY(){return this._transform.scaleY}set scaleY(e){this._transform.scaleY!==e&&(this._transform.scaleY=e,this.markLocalDirty())}get rotation(){return this._transform.rotation}set rotation(e){if(this._transform.rotation===e)return;this._transform.rotation=e;let t=e*In;this._transform.cos=Math.cos(t),this._transform.sin=Math.sin(t),this.markLocalDirty()}get anchorX(){return this._transform.anchorX}set anchorX(e){this._transform.anchorX!==e&&(this._transform.anchorX=e,this.markLocalDirty())}get anchorY(){return this._transform.anchorY}set anchorY(e){this._transform.anchorY!==e&&(this._transform.anchorY=e,this.markLocalDirty())}get zIndex(){return this._transform.zIndex}set zIndex(e){this._transform.zIndex!==e&&(this._transform.zIndex=e,this.parent?.needSort(),this._scene&&this._scene.markTopologyDirty(this))}get opacity(){return this._opacity}set opacity(e){e=Ln(e),this._opacity!==e&&(this._opacity=e,Nn.setLocalOpacity(this,e))}get layer(){return this._layer}set layer(e){this._layer=e,Nn.setLayer(this,e)}constructor(t=0,n=0){this.#t=e.#e++,this.name=`Node`+this.#t,this.hierarchyIndex=-1,this.depth=0,this._scene=null,this._tb=null,this._dt=null,this._components=new Map,this._transform=this.addComponent(An),this._opacity=1,this._layer=St.DEFAULT,this._transform.x=t,this._transform.y=n,this._emitter=null,this._structuralListeners=null,this.parent=null,this.children=[],this._needSort=!1,this._loaded=!1,this._started=!1,this._active=!0,this._activeInHierarchy=!1,this._opacityQueued=!1,this.interactive=!1,this._isMask=!1,this._mask=null}addChild(e,t=0){e.parent&&e.removeFromParent(!1),e.parent=this,e.zIndex=t,this.children.push(e),this.needSort(),this.markLocalDirty(),this._scene&&e._onEnter(this._scene);let n=this._structuralListeners;if(n)for(let t=0;t<n.length;t++)n[t].onChildAdded(e)}removeChild(e,t=!1){let n=this.children;for(let r=n.length-1;r>=0;r--){if(n[r]!==e)continue;e._onExit(t),e.parent=null,n.splice(r,1),this.markLocalDirty(),this._scene&&this._scene.markTopologyDirty(this);let i=this._structuralListeners;if(i)for(let t=0;t<i.length;t++)i[t].onChildRemoved(e);return}}removeAll(e=!1){let t=this.children;for(let n=0;n<t.length;n++)t[n]._onExit(e),t[n].parent=null;this.markLocalDirty(),this._scene&&this._scene.markTopologyDirty(this)}removeFromParent(e=!0){this.parent&&this.parent.removeChild(this,e)}needSort(){this._needSort=!0}_addStructuralListener(e){(this._structuralListeners??=[]).push(e)}_removeStructuralListener(e){let t=this._structuralListeners;if(!t)return;let n=t.indexOf(e);n!==-1&&t.splice(n,1)}_onEnter(e){this._scene=e,this._tb=e.transformBuffer,this._dt=e._dirtyTransforms,this.hierarchyIndex===-1&&e._allocSlot(this),this._scene.registerNode(this);let t=this.parent&&!this.parent.isScene;t&&(this.layer=this.parent.layer),this.depth=t?this.parent.depth+1:0,this._loaded||(this._loaded=!0,this.onLoad()),e.bootComponentsForNode(this),this._syncActiveInHierarchy();for(let t of this.children)t._onEnter(e)}_onExit(t){if(this._activeInHierarchy){this._activeInHierarchy=!1,this.onDisable();for(let e of this._components.values())e.onDisable()}let n=this._dt;this._scene&&(t&&this._scene._freeSlot(this),this._scene.unregisterNode(this),this._scene=null,this._tb=null,this._dt=null);for(let e of this.children)e._onExit(t);if(t){if(Rt.removeAllListeners(this),n){let e=n.indexOf(this._transform);e!==-1&&n.splice(e,1)}this._emitter?.destroy(),this._emitter=null,this._started=!1,this.parent=null,this.children=[],e._onDestroyHook?.(this),this.onDestroy();for(let t of this._components.values())e._onDestroyHook?.(t),t.onDestroy(),t.node=null,t.hierarchyIndex=-1;this._structuralListeners=null}}_syncActiveInHierarchy(){let e=!this.parent||this.parent.activeInHierarchy,t=!!this._active&&!!this._scene&&e;if(this._activeInHierarchy!==t){if(this._activeInHierarchy=t,t){this.onEnable();for(let e of this._components.values())e.onEnable();this._scene._registerNodeSystems(this),Mn.markLocalDirty(this),Nn.markOpacityDirty(this)}else{this.onDisable();for(let e of this._components.values())e.onDisable();this._scene&&this._scene._unregisterNodeSystems(this)}return this._scene&&this._scene.markTopologyDirty(this),!0}return!1}_updateActiveInHierarchy(){this._syncActiveInHierarchy();for(let e of this.children)e._updateActiveInHierarchy()}markLocalDirty(){Mn.markLocalDirty(this)}markWorldDirty(){Mn.markWorldDirty(this)}setPosition(e){this.x=e.x,this.y=e.y}setScale(e,t=e){this.scaleX=e,this.scaleY=t}setAnchorPoint(e,t){t===void 0&&typeof e==`object`?(this.anchorX=e.x,this.anchorY=e.y):t===void 0?(this.anchorX=e,this.anchorY=e):(this.anchorX=e,this.anchorY=t)}setOpacity(e){this.opacity=e}getContentSize(e){return e?(e.width=this.width,e.height=this.height,e):{width:this.width,height:this.height}}setContentSize(e){this.width=e.width,this.height=e.height}getPosition(e){return e?(e.x=this.x,e.y=this.y,e):{x:this.x,y:this.y}}getWorldPosition(e){return Mn.getWorldPosition(this,e)}worldToLocal(e,t,n){return Mn.worldToLocal(this,e,t,n||{x:0,y:0})}localToWorld(e,t,n){return Mn.localToWorld(this,e,t,n||{x:0,y:0})}convertToNodeSpace(t,n,r,i){let a=this.localToWorld(n,r,e._tempVec);return t.worldToLocal(a.x,a.y,i||{x:0,y:0})}getBoundingBox(){let t=e._tempRect;return t.x=this.x-this.width*this.anchorX,t.y=this.y-this.height*this.anchorY,t.width=this.width,t.height=this.height,t}_onSizeChanged(){this.parent&&this.parent.onChildUpdate?.(this),this.emit(`sizeChanged`,this);let e=this._structuralListeners;if(e)for(let t=0;t<e.length;t++)e[t].onSizeChanged()}onChildUpdate(e){let t=this._structuralListeners;if(t)for(let n=0;n<t.length;n++)t[n].onChildUpdate(e)}onResize(){}resizeHandler(){this.markLocalDirty(),this.onResize();let e=this.children;for(let t=0;t<e.length;t++)e[t].resizeHandler()}schedule(e,t,n=-1){return Ht.schedule(this,e,t,n),this}scheduleOnce(e,t){return Ht.schedule(this,e,t,0),this}unschedule(e){return Ht.unschedule(this,e),this}unscheduleAllCallbacks(){return Ht.unscheduleAllForTarget(this),this}static _tempRect={x:0,y:0,width:0,height:0};static _tempVec={x:0,y:0};#t=0},zn=class{constructor(){this.fixedUpdatePool=[],this.updatePool=[],this.lateUpdatePool=[],this._componentUpdatePool=[]}registerTarget(e){let t=Rn.prototype;e.update!==t.update&&this.updatePool.indexOf(e)===-1&&this.updatePool.push(e),e.lateUpdate!==t.lateUpdate&&this.lateUpdatePool.indexOf(e)===-1&&this.lateUpdatePool.push(e),e.fixedUpdate!==t.fixedUpdate&&this.fixedUpdatePool.indexOf(e)===-1&&this.fixedUpdatePool.push(e)}unregisterTarget(e){let t=this.updatePool.indexOf(e);t!==-1&&this.updatePool.splice(t,1),t=this.lateUpdatePool.indexOf(e),t!==-1&&this.lateUpdatePool.splice(t,1),t=this.fixedUpdatePool.indexOf(e),t!==-1&&this.fixedUpdatePool.splice(t,1)}registerComponent(e){e.update!==fn.prototype.update&&this._componentUpdatePool.indexOf(e)===-1&&this._componentUpdatePool.push(e)}unregisterComponent(e){let t=this._componentUpdatePool.indexOf(e);t!==-1&&this._componentUpdatePool.splice(t,1)}executeFixedUpdate(e){let t=this.fixedUpdatePool;for(let n=t.length-1;n>=0;n--){let r=t[n];r&&r.activeInHierarchy&&r.fixedUpdate(e)}}executeUpdate(e){let t=this.updatePool;for(let n=t.length-1;n>=0;n--){let r=t[n];r&&r.activeInHierarchy&&r.update(e)}}executeLateUpdate(e){let t=this.lateUpdatePool;for(let n=t.length-1;n>=0;n--){let r=t[n];r&&r.activeInHierarchy&&r.lateUpdate(e)}}executeComponentUpdate(e){let t=this._componentUpdatePool;for(let n=t.length-1;n>=0;n--){let r=t[n];r&&r.enabled&&r.node?.activeInHierarchy&&r.update(e)}}clear(){this.fixedUpdatePool.length=0,this.updatePool.length=0,this.lateUpdatePool.length=0,this._componentUpdatePool.length=0}},Bn=class{constructor(e=1024){this.maxEntities=e,this.renderers=Array(e),this.f32=new Float32Array(e*W.FLOAT_STRIDE),this.i32=new Int32Array(e*W.INT_STRIDE)}ensureCapacity(e){if(e<=this.maxEntities)return;let t=this.maxEntities;for(;t<e;)t<<=1;this._resize(t)}_resize(e){let t=this.renderers,n=this.f32,r=this.i32;this.renderers=Array(e),this.f32=new Float32Array(e*W.FLOAT_STRIDE),this.i32=new Int32Array(e*W.INT_STRIDE);for(let e=0;e<this.maxEntities;e++)this.renderers[e]=t[e];this.f32.set(n),this.i32.set(r),this.maxEntities=e}},Vn={SPRITE:0,RECT:1,TEXT:2,DEBUG_RECT:3,GRAPHICS:4},Hn=null;function Un(e){Hn=e}var Wn=class e extends fn{static Type=Object.freeze({SIMPLE:0,SLICED:1,TILED:2,FILLED:3});static SizeMode=Object.freeze({CUSTOM:0,TRIMMED:1,RAW:2});static FillType=Object.freeze({HORIZONTAL:0,VERTICAL:1,RADIAL:2});static FilterMode=Object.freeze({LINEAR:0,NEAREST:1});_type=e.Type.SIMPLE;_sizeMode=e.SizeMode.TRIMMED;_sizeModeExplicit=!1;_sizeInitialized=!1;_autoSizeLocked=!1;_lastAutoW=-1;_lastAutoH=-1;rect={x:0,y:0,w:0,h:0};get sizeMode(){return this._sizeMode}set sizeMode(e){let t=this._autoSizeLocked;this._sizeModeExplicit=!0,this._autoSizeLocked=!1,(this._sizeMode!==e||t)&&(this._sizeMode=e,this._applySizeToNode(),this._markDirty())}_tint=new Float32Array([1,1,1,1]);_tintHex=`#ffffff`;_combHexR=-1;_combHexG=-1;_combHexB=-1;_combHex=`#ffffff`;_combMatVersion=-1;_dirty=1;_markDirty(){this._dirty=1;let e=this.hierarchyIndex,t=this.node?._scene;e!==-1&&t&&(t._instanceDirty[e]=1,t._anyInstanceDirty=!0)}_u0=0;_v0=0;_u1=1;_v1=1;_pixelSnap=!1;get pixelSnap(){return this._pixelSnap}set pixelSnap(e){this._pixelSnap!==e&&(this._pixelSnap=e,this._markDirty())}_filterMode=0;get filterMode(){return this._filterMode}set filterMode(e){this._filterMode!==e&&(this._filterMode=e,this._batchStateId=this._material._batchStateId*2+e,this._markDirty())}_ownTextureId=0;_materialTextureId=0;_sharedMat=on.getForTexture(null);_material=this._sharedMat;_materialId=this._sharedMat.id;_batchStateId=this._sharedMat._batchStateId*2;_textureId=$t.DEFAULT_ID;_canvasBlendOp=this._sharedMat.getCanvasBlendOp();_matVersionSeen=this._sharedMat._version;_borderLeft=0;_borderRight=0;_borderTop=0;_borderBottom=0;get borderLeft(){return this._borderLeft}set borderLeft(e){this._borderLeft!==e&&(this._borderLeft=e,this._markDirty(),this._sliceDirty=!0)}get borderRight(){return this._borderRight}set borderRight(e){this._borderRight!==e&&(this._borderRight=e,this._markDirty(),this._sliceDirty=!0)}get borderTop(){return this._borderTop}set borderTop(e){this._borderTop!==e&&(this._borderTop=e,this._markDirty(),this._sliceDirty=!0)}get borderBottom(){return this._borderBottom}set borderBottom(e){this._borderBottom!==e&&(this._borderBottom=e,this._markDirty(),this._sliceDirty=!0)}_fillType=e.FillType.HORIZONTAL;_fillRange=1;_fillCenter=0;_fillPivotX=.5;_fillPivotY=.5;get fillType(){return this._fillType}set fillType(e){this._fillType!==e&&(this._fillType=e,this._markDirty())}get fillCenter(){return this._fillCenter}set fillCenter(e){this._fillCenter!==e&&(this._fillCenter=e,this._markDirty())}get fillRange(){return this._fillRange}set fillRange(e){this._fillRange=Math.max(0,Math.min(1,e)),this._markDirty()}get fillPivotX(){return this._fillPivotX}set fillPivotX(e){this._fillPivotX!==e&&(this._fillPivotX=Math.max(0,Math.min(1,e)),this._markDirty())}get fillPivotY(){return this._fillPivotY}set fillPivotY(e){this._fillPivotY!==e&&(this._fillPivotY=Math.max(0,Math.min(1,e)),this._markDirty())}snapshot=null;bakeW=0;bakeH=0;onBakeComplete=null;_sliceDirty=!1;_baking=!1;_canvas=null;get sharedMaterial(){return this._sharedMat}set sharedMaterial(e){this._sharedMat=e,this._material=e,this._materialId=e.id,this._batchStateId=e._batchStateId*2+this._filterMode,this._materialTextureId=e._textureId,this._textureId=this._ownTextureId||this._materialTextureId||$t.DEFAULT_ID,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._updateCombinedColor(),this._markDirty(),this._applySizeToNode()}get material(){return this._material===this._sharedMat&&(this._material=this._sharedMat.clone(),this._materialId=this._material.id,this._batchStateId=this._material._batchStateId*2+this._filterMode,this._materialTextureId=this._material._textureId,this._textureId=this._ownTextureId||this._materialTextureId||$t.DEFAULT_ID,this._canvasBlendOp=this._material.getCanvasBlendOp(),this._matVersionSeen=this._material._version,this._updateCombinedColor(),this._markDirty(),this._applySizeToNode()),this._material}set material(e){this._sharedMat=e,this._material=e,this._materialId=e.id,this._batchStateId=e._batchStateId*2+this._filterMode,this._materialTextureId=e._textureId,this._textureId=this._ownTextureId||this._materialTextureId||$t.DEFAULT_ID,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._updateCombinedColor(),this._markDirty(),this._applySizeToNode()}_reconcileMaterial(){let e=this._material;e._version!==this._matVersionSeen&&(this._materialId=e.id,this._batchStateId=e._batchStateId*2+this._filterMode,this._materialTextureId=e._textureId,this._textureId=this._ownTextureId||this._materialTextureId||$t.DEFAULT_ID,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._updateCombinedColor(),this._markDirty(),this._applySizeToNode())}get texture(){return $t._sources[this._textureId]??null}set texture(e){if(Zt(e)){this.spriteFrame=e;return}this._ownTextureId=e?$t.register(e):0,this.sharedMaterial=on.getForTexture(e),this._applySizeToNode()}_applySizeToNode(){if(!this.node||(this._sizeInitialized?!this._sizeModeExplicit&&!this._autoSizeLocked&&this._lastAutoW!==-1&&(this.node._transform.width!==this._lastAutoW||this.node._transform.height!==this._lastAutoH)&&(this._autoSizeLocked=!0):(this._sizeInitialized=!0,!this._sizeModeExplicit&&(this.node.width||this.node.height)&&(this._autoSizeLocked=!0)),this._autoSizeLocked))return;let t=0,n=0;if(this._sizeMode===e.SizeMode.RAW){let e=this.texture;t=e instanceof HTMLImageElement?e.naturalWidth:e?.width??0,n=e instanceof HTMLImageElement?e.naturalHeight:e?.height??0}else if(this._sizeMode===e.SizeMode.TRIMMED){let e=this.rect.w>0||this._ownTextureId?this.rect:this._material.rect;if(e.w&&e.h)t=e.w,n=e.h;else{let e=this.texture;t=e instanceof HTMLImageElement?e.naturalWidth:e?.width??0,n=e instanceof HTMLImageElement?e.naturalHeight:e?.height??0}}else if(this._sizeMode===e.SizeMode.CUSTOM&&!this.node.width&&!this.node.height){let e=this.rect.w>0||this._ownTextureId?this.rect:this._material.rect;if(e.w&&e.h)t=e.w,n=e.h;else{let e=this.texture;t=e instanceof HTMLImageElement?e.naturalWidth:e?.width??0,n=e instanceof HTMLImageElement?e.naturalHeight:e?.height??0}}if(!t||!n)return;let r=this.node._transform;r.width!==t&&(r.width=t,this.node.markLocalDirty()),r.height!==n&&(r.height=n,this.node.markLocalDirty()),this._lastAutoW=t,this._lastAutoH=n}set spriteFrame(t){t&&(this._u0=t.u0,this._v0=t.v0,this._u1=t.u1,this._v1=t.v1,this.rect.x=t.rectX,this.rect.y=t.rectY,this.rect.w=t.rectW,this.rect.h=t.rectH,this.texture=t.texture,this.sizeMode===e.SizeMode.RAW&&(t.sourceW??0)>0&&this.node&&(this.node.width=t.sourceW,this.node.height=t.sourceH),this._markDirty())}get type(){return this._type}set type(t){this._type!==t&&(this._type=t,this._markDirty(),t===e.Type.SLICED&&(this._sliceDirty=!0),this.node?._scene?.reregisterComponent(this))}resolveSystem(t){return this._type===e.Type.SLICED||this._type===e.Type.TILED?t.scale9System:t.spriteSystem}get tint(){return this._tint}set tint(e){typeof e==`string`?(tn.fromCssToFloat32(e,this._tint),this._tintHex=e):typeof e==`number`?(tn.fromIntToFloat32(e,this._tint),this._tintHex=tn.toHex(this._tint[0],this._tint[1],this._tint[2],this._tint[3])):(this._tint[0]=e[0],this._tint[1]=e[1],this._tint[2]=e[2],this._tint[3]=e[3]??1,this._tintHex=tn.toHex(e[0],e[1],e[2])),this._updateCombinedColor(),this._markDirty()}_updateCombinedColor(){let e=this._material,t=e._color;if(t[0]<.999||t[1]<.999||t[2]<.999){let n=this._tint;if(n[0]>.999&&n[1]>.999&&n[2]>.999)this._combHex=e._hexColor;else{let e=Math.round(n[0]*t[0]*255),r=Math.round(n[1]*t[1]*255),i=Math.round(n[2]*t[2]*255);(this._combHexR!==e||this._combHexG!==r||this._combHexB!==i)&&(this._combHex=`#${e.toString(16).padStart(2,`0`)}${r.toString(16).padStart(2,`0`)}${i.toString(16).padStart(2,`0`)}`,this._combHexR=e,this._combHexG=r,this._combHexB=i)}}else this._combHex=this._tintHex;this._combMatVersion=e._version}markDirty(){this._sliceDirty=!0}onDestroy(){Hn?.(this),this.snapshot?.close&&this.snapshot.close(),this.snapshot=null,this._canvas=null}onReuse(){this._type=e.Type.SIMPLE,this._sizeMode=e.SizeMode.TRIMMED,this._sizeModeExplicit=!1,this._sizeInitialized=!1,this._autoSizeLocked=!1,this.rect.x=0,this.rect.y=0,this.rect.w=0,this.rect.h=0,this._tint.set([1,1,1,1]),this._tintHex=`#ffffff`,this._combHexR=-1,this._combHexG=-1,this._combHexB=-1,this._combHex=`#ffffff`,this._combMatVersion=-1,this._markDirty(),this._u0=0,this._v0=0,this._u1=1,this._v1=1,this._pixelSnap=!1,this._filterMode=0,this._ownTextureId=0,this._materialTextureId=0,this._sharedMat=on.getForTexture(null),this._material=this._sharedMat,this._materialId=this._sharedMat.id,this._batchStateId=this._sharedMat._batchStateId*2,this._textureId=$t.DEFAULT_ID,this._canvasBlendOp=this._sharedMat.getCanvasBlendOp(),this._matVersionSeen=this._sharedMat._version,this._borderLeft=0,this._borderRight=0,this._borderTop=0,this._borderBottom=0,this._fillType=e.FillType.HORIZONTAL,this._fillRange=1,this._fillCenter=0,this._fillPivotX=.5,this._fillPivotY=.5,this.snapshot=null,this.bakeW=0,this.bakeH=0,this.onBakeComplete=null,this._sliceDirty=!1,this._baking=!1,this._canvas=null}static poolable=!0;static type=`Sprite`;static schema={type:{type:`enum`,label:`Type`,group:`Sprite`,options:e.Type},sizeMode:{type:`enum`,label:`Size Mode`,group:`Sprite`,options:e.SizeMode},texture:{type:`asset`,label:`Texture`,group:`Sprite`},tint:{type:`color`,label:`Tint`,group:`Sprite`},pixelSnap:{type:`bool`,label:`Pixel Snap`,group:`Sprite`},filterMode:{type:`enum`,label:`Filter Mode`,group:`Sprite`,options:e.FilterMode},borderLeft:{type:`float`,label:`Left`,group:`Sliced`,min:0,showIf:{key:`type`,eq:e.Type.SLICED}},borderRight:{type:`float`,label:`Right`,group:`Sliced`,min:0,showIf:{key:`type`,eq:e.Type.SLICED}},borderTop:{type:`float`,label:`Top`,group:`Sliced`,min:0,showIf:{key:`type`,eq:e.Type.SLICED}},borderBottom:{type:`float`,label:`Bottom`,group:`Sliced`,min:0,showIf:{key:`type`,eq:e.Type.SLICED}},fillType:{type:`enum`,label:`Fill Type`,group:`Filled`,options:e.FillType,showIf:{key:`type`,eq:[e.Type.SLICED,e.Type.TILED,e.Type.FILLED]}},fillRange:{type:`float`,label:`Fill`,group:`Filled`,min:0,max:1,showIf:{key:`type`,eq:[e.Type.SLICED,e.Type.TILED,e.Type.FILLED]}},fillCenter:{type:`float`,label:`Center`,group:`Filled`,showIf:[{key:`type`,eq:[e.Type.SLICED,e.Type.TILED,e.Type.FILLED]},{key:`fillType`,eq:e.FillType.RADIAL}]},fillPivotX:{type:`float`,label:`Pivot X`,group:`Filled`,min:0,max:1,step:.01,showIf:[{key:`type`,eq:[e.Type.SLICED,e.Type.TILED,e.Type.FILLED]},{key:`fillType`,eq:e.FillType.RADIAL}]},fillPivotY:{type:`float`,label:`Pivot Y`,group:`Filled`,min:0,max:1,step:.01,showIf:[{key:`type`,eq:[e.Type.SLICED,e.Type.TILED,e.Type.FILLED]},{key:`fillType`,eq:e.FillType.RADIAL}]},sharedMaterial:{type:`material`,label:`Material`,group:`Rendering`,triggersDirty:!1}}},Gn=Wn.Type,Kn=Wn.SizeMode;Wn.FillType;var qn=V.FLOAT_STRIDE,Jn=W.FLOAT_STRIDE,Yn=class e extends Dn{static listType=0;static{dn.register(Wn,e)}syncBuffers(e,t,n){let r=this.componentPool,i=this.validCount;for(let a=0;a<i;a++){let i=r[a];if(!i._material)continue;i._reconcileMaterial();let o=i.hierarchyIndex;if(!i._dirty&&!n?.[o])continue;let s=o*Jn,c=o*qn,l=t[c+V.WIDTH],u=t[c+V.HEIGHT],d=i.rect.w>0||i._ownTextureId?i.rect:i._material.rect,f,p,m=i.sizeMode;if(m===Kn.TRIMMED)f=l,p=u;else if(m===Kn.RAW){let e=i.texture,t=e instanceof HTMLImageElement?e:null;f=(e?.width??t?.naturalWidth)||l,p=(e?.height??t?.naturalHeight)||u}else f=l,p=u;let h=i._tint,g=i._material._color;e[s+W.LW]=f,e[s+W.LH]=p;let _,v,y,b,x=i.texture;if(x&&d.w>0&&d.h>0){let e=x instanceof HTMLImageElement?x:null,t=x.width??e?.naturalWidth??1,n=x.height??e?.naturalHeight??1;_=d.x/t,v=d.y/n,y=(d.x+d.w)/t,b=(d.y+d.h)/n}else _=i._u0,v=i._v0,y=i._u1,b=i._v1;e[s+W.U0]=_,e[s+W.V0]=v,e[s+W.U1]=y,e[s+W.V1]=b,e[s+W.TINT_R]=h[0]*g[0],e[s+W.TINT_G]=h[1]*g[1],e[s+W.TINT_B]=h[2]*g[2],e[s+W.TINT_A]=h[3]*g[3],e[s+W.FILL_RANGE]=i._type===Gn.FILLED?i._fillRange:1,e[s+W.FILL_TYPE]=i.fillType,e[s+W.FILL_CENTER]=i.fillCenter,e[s+W.FILL_PIVOT_X]=i._fillPivotX,e[s+W.FILL_PIVOT_Y]=i._fillPivotY}}reconcileMaterials(){let e=this.componentPool,t=this.validCount;for(let n=0;n<t;n++){let t=e[n];t._material&&t._reconcileMaterial()}}update(t,n,r,i,a){let o=this.componentPool,s=n.renderBuffer,c=n.transformBuffer.f32;for(let n=0;n<o.length;n++){let l=o[n];l.hierarchyIndex!==-1&&e.emitOne(l,t,c,s,a,r,i)}}static emitOne(e,t,n,r,i,a,o){if(!e.enabled||!e._material)return;e._reconcileMaterial();let s=e.hierarchyIndex;if(s===-1||s>=a)return;r.ensureCapacity(s+1);let c=r.f32,l=r.i32,u=s*W.FLOAT_STRIDE,d=s*W.INT_STRIDE,f=l[d+W.FLAGS],p=!!(f&W.VISIBLE),m=!!(f&W.CULLED),h=l[d+W.LAYER],g=c[u+W.WORLD_OPACITY];if(!p||g<=0||m||!(h&o))return;let _=t.alloc();_.type=Vn.SPRITE,_.hierarchyIndex=s;let v=e.node,y=v._transform.width,b=v._transform.height,x=e.sizeMode,S=e.rect.w>0||e._ownTextureId?e.rect:e._material.rect,C,w;if(x===Kn.TRIMMED)C=y,w=b;else if(x===Kn.RAW){let t=e.texture,n=t instanceof HTMLImageElement?t:null;C=(t?.width??n?.naturalWidth)||y,w=(t?.height??n?.naturalHeight)||b}else C=y,w=b;_.localW=C,_.localH=w,_.srcX=S.x;let T=e.texture;if(T&&S.h>0){let e=T instanceof HTMLImageElement?T:null;_.srcY=(T.height??e?.naturalHeight??b)-S.y-S.h}else _.srcY=S.y;_.srcW=S.w,_.srcH=S.h,_.texture=T;let E=e._material;E._version!==e._combMatVersion&&e._updateCombinedColor(),_.color=e._combHex,_.opacity=g*E._color[3],_.blendMode=E.getCanvasBlendOp(),_.pixelSnap=e.pixelSnap,_.filterMode=e._filterMode,_.depth=s,_.fillType=e.fillType,_.fillCenter=e.fillCenter,_.fillRange=e._type===Gn.FILLED?e._fillRange:1,_.fillPivotX=e._fillPivotX,_.fillPivotY=e._fillPivotY}},Xn=class extends fn{_colorF32=new Float32Array([1,1,1,1]);_dirty=1;_markDirty(){this._dirty=1;let e=this.hierarchyIndex,t=this.node?._scene;e!==-1&&t&&(t._instanceDirty[e]=1,t._anyInstanceDirty=!0)}_sharedMat=on.getForColor(`#ffffff`);_material=this._sharedMat;_materialId=this._sharedMat.id;_colorHex=`#ffffff`;_canvasBlendOp=this._sharedMat.getCanvasBlendOp();_matVersionSeen=this._sharedMat._version;get sharedMaterial(){return this._sharedMat}set sharedMaterial(e){this._sharedMat=e,this._material=e,this._materialId=e.id,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._markDirty()}get material(){return this._material===this._sharedMat&&(this._material=this._sharedMat.clone(),this._materialId=this._material.id,this._canvasBlendOp=this._material.getCanvasBlendOp(),this._matVersionSeen=this._material._version,this._markDirty()),this._material}set material(e){this._sharedMat=e,this._material=e,this._materialId=e.id,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._markDirty()}_reconcileMaterial(){let e=this._material;e._version!==this._matVersionSeen&&(this._materialId=e.id,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._markDirty())}get color(){return this._colorHex}set color(e){typeof e==`number`?(tn.fromIntToFloat32(e,this._colorF32),this._colorHex=tn.toHex(this._colorF32[0],this._colorF32[1],this._colorF32[2],this._colorF32[3])):(tn.fromCssToFloat32(e,this._colorF32),this._colorHex=e),this._markDirty()}onReuse(){this._colorF32.set([1,1,1,1]),this._markDirty(),this._sharedMat=on.getForColor(`#ffffff`),this._material=this._sharedMat,this._materialId=this._sharedMat.id,this._colorHex=`#ffffff`,this._canvasBlendOp=this._sharedMat.getCanvasBlendOp(),this._matVersionSeen=this._sharedMat._version}static poolable=!0;static type=`ColorRect`;static schema={color:{type:`color`,label:`Color`,group:`ColorRect`},sharedMaterial:{type:`material`,label:`Material`,group:`Rendering`,triggersDirty:!1}}},Zn=class e extends Dn{static listType=1;static{dn.register(Xn,e)}update(t,n,r,i,a){let o=this.componentPool,s=n.renderBuffer,c=n.transformBuffer.f32;for(let n=0;n<o.length;n++){let l=o[n];l.hierarchyIndex!==-1&&e.emitOne(l,t,c,s,a,r,i)}}static emitOne(e,t,n,r,i,a,o){if(!e.enabled)return;let s=e.hierarchyIndex;if(s===-1||s>=a)return;r.ensureCapacity(s+1);let c=r.f32,l=r.i32,u=s*W.FLOAT_STRIDE,d=s*W.INT_STRIDE,f=l[d+W.FLAGS],p=!!(f&W.VISIBLE),m=!!(f&W.CULLED),h=l[d+W.LAYER],g=c[u+W.WORLD_OPACITY];if(!p||g<=0||m||!(h&o))return;let _=t.alloc(),v=e.node;_.type=Vn.RECT,_.hierarchyIndex=s,_.localW=v._transform.width,_.localH=v._transform.height,_.color=e._colorHex,_.opacity=g*e._colorF32[3]*e._material._color[3],_.blendMode=e._canvasBlendOp,_.depth=s}},Qn=0;function $n(){Qn++}var er=null;function tr(e){er=e}var nr=class e extends fn{static Overflow=Object.freeze({NONE:`none`,CLAMP:`clamp`,SHRINK:`shrink`,RESIZE_HEIGHT:`resize_height`,RESIZE_WIDTH:`resize_width`});static TextAlign=Object.freeze({LEFT:`left`,CENTER:`center`,RIGHT:`right`});static Direction=Object.freeze({LTR:`ltr`,RTL:`rtl`});_text=``;get text(){return this._text}set text(e){let t=String(e);this._text!==t&&(this._text=t,this.markDirty())}_fontSize=24;_fontFamily=`Arial`;_fontWeight=`normal`;_fontStyle=`normal`;_letterSpacing=0;get fontSize(){return this._fontSize}set fontSize(e){this._fontSize!==e&&(this._fontSize=e,this.markDirty())}get fontFamily(){return this._fontFamily}set fontFamily(e){this._fontFamily!==e&&(this._fontFamily=e,this.markDirty())}get fontWeight(){return this._fontWeight}set fontWeight(e){this._fontWeight!==e&&(this._fontWeight=e,this.markDirty())}get fontStyle(){return this._fontStyle}set fontStyle(e){this._fontStyle!==e&&(this._fontStyle=e,this.markDirty())}get letterSpacing(){return this._letterSpacing}set letterSpacing(e){this._letterSpacing!==e&&(this._letterSpacing=e,this.markDirty())}_sharedMat=on.getForTexture(null);_material=this._sharedMat;_materialId=this._sharedMat.id;_canvasBlendOp=this._sharedMat.getCanvasBlendOp();_matVersionSeen=this._sharedMat._version;get sharedMaterial(){return this._sharedMat}set sharedMaterial(e){this._sharedMat=e,this._material=e,this._materialId=e.id,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._markRenderDirty()}get material(){return this._material===this._sharedMat&&(this._material=this._sharedMat.clone(),this._materialId=this._material.id,this._canvasBlendOp=this._material.getCanvasBlendOp(),this._matVersionSeen=this._material._version),this._material}set material(e){this._sharedMat=e,this._material=e,this._materialId=e.id,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._markRenderDirty()}_reconcileMaterial(){let e=this._material;e._version!==this._matVersionSeen&&(this._materialId=e.id,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._markRenderDirty())}_color=`#ffffff`;_textAlign=`center`;_direction=`ltr`;_lineHeight=0;textBaseline=`middle`;get color(){return this._color}set color(e){this._color!==e&&(this._color=e,this.markDirty())}get textAlign(){return this._textAlign}set textAlign(e){this._textAlign!==e&&(this._textAlign=e,this.markDirty())}get direction(){return this._direction}set direction(e){this._direction!==e&&(this._direction=e,this.markDirty())}get lineHeight(){return this._lineHeight}set lineHeight(e){this._lineHeight!==e&&(this._lineHeight=e,this.markDirty())}shadow=null;outline=null;gradient=null;_overflow=e.Overflow.NONE;_padding=2;get overflow(){return this._overflow}set overflow(e){this._overflow!==e&&(this._overflow=e,this.markDirty())}get padding(){return this._padding}set padding(e){this._padding!==e&&(this._padding=e,this.markDirty())}debug=!1;debugColor=`#00ff00`;_measuredW=0;_measuredH=0;_lines=[];_dirty=!0;_measureDirty=!0;_bitmapW=0;_bitmapH=0;_effectiveFontSize=0;_dynamic=!1;get dynamic(){return this._dynamic}set dynamic(e){this._dynamic!==e&&(this._dynamic=e,this.markDirty())}_canvas=null;_ctx=null;_bitmap=null;_baking=!1;_texCacheKey=null;onBakeComplete=null;static type=`Label`;static schema={text:{type:`string`,label:`Text`,group:`Content`},fontSize:{type:`float`,label:`Font Size`,group:`Font`,min:1},fontFamily:{type:`string`,label:`Font Family`,group:`Font`},fontWeight:{type:`string`,label:`Font Weight`,group:`Font`},fontStyle:{type:`string`,label:`Font Style`,group:`Font`},letterSpacing:{type:`float`,label:`Letter Spacing`,group:`Font`},color:{type:`color`,label:`Color`,group:`Style`},textAlign:{type:`enum`,label:`Align`,group:`Style`,options:e.TextAlign},direction:{type:`enum`,label:`Direction`,group:`Style`,options:e.Direction},lineHeight:{type:`float`,label:`Line Height`,group:`Style`,min:0},overflow:{type:`enum`,label:`Overflow`,group:`Layout`,options:e.Overflow},padding:{type:`float`,label:`Padding`,group:`Layout`,min:0,showIf:{key:`overflow`,eq:[e.Overflow.CLAMP,e.Overflow.SHRINK,e.Overflow.RESIZE_HEIGHT,e.Overflow.RESIZE_WIDTH]}},dynamic:{type:`bool`,label:`Dynamic`,group:`Render`},sharedMaterial:{type:`material`,label:`Material`,group:`Rendering`,triggersDirty:!1}};static _measureFn=null;static _bakeFn=null;static _releaseCacheFn=null;onLoad(){e._measureFn?.(this)}markDirty(){this._dirty=!0,this._measureDirty=!0,Qn++,this._markSceneInstanceDirty()}_markRenderDirty(){Qn++,this._markSceneInstanceDirty()}_markSceneInstanceDirty(){let e=this.hierarchyIndex,t=this.node?._scene;e!==-1&&t&&(t._instanceDirty[e]=1,t._anyInstanceDirty=!0)}setText(e){let t=String(e);return this._text===t?this:(this._text=t,this.markDirty(),this)}setShadow(e=2,t=2,n=2,r=`#000000`){return this.shadow={color:r,offsetX:e,offsetY:t,blur:n},this.markDirty(),this}setOutline(e,t){return this.outline={width:e,color:t},this.markDirty(),this}setGradient(e,t){return this.gradient={direction:e,stops:t},this.markDirty(),this}destroy(){er?.(this),e._releaseCacheFn?.(this),this._texCacheKey=null,this._bitmap=null,this._canvas=null,this._ctx=null}onDestroy(){this.destroy()}},rr=nr.Overflow;nr.TextAlign,nr.Direction;var ir=.05,ar=class e extends Dn{static listType=2;static _measureCanvas=null;static _measureCtx=null;static _sharedBakeCanvas=null;static _sharedBakeCtx=null;static _textureCache=new Map;static _cacheCap=256;static _cacheKeyFor(e){let t=(e.outline?`o`+JSON.stringify(e.outline):``)+(e.shadow?`s`+JSON.stringify(e.shadow):``)+(e.gradient?`g`+JSON.stringify(e.gradient):``);return JSON.stringify([e._lines,e._effectiveFontSize,e.fontFamily,e.fontWeight,e.fontStyle,e.letterSpacing,e.color,e.lineHeight,e.textAlign,e.direction,this._pixelsPerUnit,t])}static _releaseCacheRef(e){let t=e._texCacheKey;if(t===null)return;let n=this._textureCache.get(t);n&&(n.refCount--,n.waiters?.delete(e))}static _evictIfOverCap(){if(!(this._textureCache.size<=this._cacheCap))for(let[e,t]of this._textureCache){if(this._textureCache.size<=this._cacheCap)break;t.refCount>0||!t.bitmap||(t.bitmap.close(),this._textureCache.delete(e))}}static _pixelsPerUnit=1;static _visualShiftCache=new Map;static _getVisualShift(e){let t=this._visualShiftCache.get(e.font);if(t===void 0){let n=e.measureText(`Mjqypg`);t=(n.actualBoundingBoxAscent-n.actualBoundingBoxDescent)/2,this._visualShiftCache.set(e.font,t)}return t}setPixelsPerUnit(t){let n=e._pixelsPerUnit;if(!(n>0&&Math.abs(t-n)<n*ir)){e._pixelsPerUnit=t;for(let e of this.componentPool){let t=e;t.hierarchyIndex!==-1&&t.markDirty()}}}static{dn.register(nr,e)}reconcileSizes(){let t=this.componentPool;for(let n=0;n<t.length;n++){let r=t[n];r.hierarchyIndex!==-1&&r._dirty&&r._measureDirty&&e._measure(r)}}static measureSync(e){this._measure(e)}update(t,n,r,i,a){let o=this.componentPool,s=n.renderBuffer,c=n.transformBuffer.f32;for(let n=0;n<o.length;n++){let l=o[n];l.hierarchyIndex!==-1&&e.emitOne(l,t,c,s,a,r,i)}}static emitOne(e,t,n,r,i,a,o){if(!e.enabled)return;let s=e.hierarchyIndex;if(s===-1||s>=a)return;r.ensureCapacity(s+1);let c=r.f32,l=r.i32,u=s*W.FLOAT_STRIDE,d=s*W.INT_STRIDE,f=!!(l[d+W.FLAGS]&W.CULLED),p=l[d+W.LAYER],m=c[u+W.WORLD_OPACITY];if(m<=0||f||!(p&o))return;e._dirty&&this._bake(e);let h=e.dynamic?e._canvas??null:e._bitmap??null;if(!h&&!e._lines.length)return;let g=t.alloc();g.type=Vn.TEXT,g.hierarchyIndex=s,g.texture=h,g.localW=e._baking&&e._bitmap?e._bitmapW:e._measuredW,g.localH=e._baking&&e._bitmap?e._bitmapH:e._measuredH,g.localX=0,g.localY=0;let _=e._material,v=_._color;if(g.opacity=m*v[3],g.blendMode=e._canvasBlendOp,g.matColor=v[0]<.999||v[1]<.999||v[2]<.999?_._hexColor:null,g.depth=s,!h&&!e.dynamic&&e._lines.length>0){let t=e._effectiveFontSize||e.fontSize;g.textData={lines:e._lines,fontSize:t,fontFamily:e.fontFamily,fontWeight:e.fontWeight,fontStyle:e.fontStyle,letterSpacing:e.letterSpacing,color:e.color,textAlign:e.textAlign,direction:e.direction,lineHeight:e.lineHeight||t,padding:e.padding,shadow:e.shadow,outline:e.outline,gradient:e.gradient}}else g.textData=null;if(e.debug){let n=t.alloc();n.type=Vn.DEBUG_RECT,n.hierarchyIndex=s,n.localW=e._measuredW,n.localH=e._measuredH,n.color=e.debugColor,n.opacity=1,n.blendMode=`source-over`,n.depth=s}}static _getMeasureCtx(){return this._measureCanvas||(this._measureCanvas=document.createElement(`canvas`),this._measureCtx=this._measureCanvas.getContext(`2d`)),this._measureCtx}static _layoutInto(e,t,n,r){t.font=`${e.fontStyle} ${e.fontWeight} ${n}px ${e.fontFamily}`,t.letterSpacing=`${e.letterSpacing}px`,t.direction=e.direction;let i=e._lines;i.length=0;for(let n of e.text.split(`
`))if(r>0){let e=n.split(` `),a=``;for(let n of e){let e=a?a+` `+n:n;a&&t.measureText(e).width>r?(i.push(a),a=n):a=e}a&&i.push(a)}else i.push(n);let a=0;for(let e=0;e<i.length;e++)a=Math.max(a,t.measureText(i[e]).width);return a}static _measure(e){let t=this._getMeasureCtx(),n=e.outline?e.outline.width/2:0,r=e.padding+n,i=e.padding+n,a=e.overflow,o=e.fontSize,s=e.node,c=(s?._transform.width||0)-r*2,l=(s?._transform.height||0)-i*2,u=0;(a===rr.RESIZE_HEIGHT||a===rr.CLAMP||a===rr.SHRINK)&&c>0&&(u=c);let d=this._layoutInto(e,t,o,u),f=e.lineHeight||o;if(a===rr.SHRINK)for(;o>1;){let n=c<=0||d<=c,r=l<=0||e._lines.length*f<=l;if(n&&r)break;o--,d=this._layoutInto(e,t,o,u),f=e.lineHeight||o}let p=e._lines;if(a===rr.CLAMP&&l>0){let e=Math.max(1,Math.floor(l/f));if(p.length>e){p.length=e;let n=c>0?c:1/0,r=p[e-1];for(;r.length>0&&t.measureText(r+`…`).width>n;)r=r.slice(0,-1);p[e-1]=r+`…`}}e._effectiveFontSize=o;let m=s?._transform.width||0,h=s?._transform.height||0,g,_;switch(a){case rr.RESIZE_HEIGHT:g=m>0?m:d+r*2,_=p.length*f+i*2;break;case rr.RESIZE_WIDTH:g=d+r*2,_=h>0?h:p.length*f+i*2;break;case rr.CLAMP:case rr.SHRINK:g=m>0?m:d+r*2,_=h>0?h:p.length*f+i*2;break;default:g=d+r*2,_=p.length*f+i*2}e._measuredW=g,e._measuredH=_,s&&a!==rr.CLAMP&&a!==rr.SHRINK&&(g>0&&(s.width=g),_>0&&(s.height=_)),e._measureDirty=!1,e.onBakeComplete&&e.onBakeComplete(g,_)}static _drawToCanvas(e,t,n,r=1){let i=e._effectiveFontSize||e.fontSize,a=e.lineHeight||i,o=e.outline?e.outline.width/2:0,s=e.padding+o,c=e._measuredW,l=e._measuredH;n.clearRect(0,0,t.width,t.height),r!==1&&(n.save(),n.scale(r,r)),n.font=`${e.fontStyle} ${e.fontWeight} ${i}px ${e.fontFamily}`,n.letterSpacing=`${e.letterSpacing}px`,n.textBaseline=`middle`,n.textAlign=e.textAlign,n.direction=e.direction;let u=s;e.textAlign===`center`?u=c/2:e.textAlign===`right`&&(u=c-s);let d=this._getVisualShift(n),f=e._lines.length*a,p=l/2-f/2+a/2+d;if(e.shadow){if(n.save(),n.fillStyle=e.shadow.color,n.strokeStyle=e.shadow.color,e.shadow.blur>0&&(n.filter=`blur(${e.shadow.blur}px)`),e.outline){n.lineWidth=e.outline.width,n.lineJoin=`round`;for(let t=0;t<e._lines.length;t++)n.strokeText(e._lines[t],u+e.shadow.offsetX,p+t*a+e.shadow.offsetY)}for(let t=0;t<e._lines.length;t++)n.fillText(e._lines[t],u+e.shadow.offsetX,p+t*a+e.shadow.offsetY);n.restore()}if(e.outline){n.strokeStyle=e.outline.color,n.lineWidth=e.outline.width,n.lineJoin=`round`;for(let t=0;t<e._lines.length;t++)n.strokeText(e._lines[t],u,p+t*a)}n.fillStyle=e.gradient?this._makeGradient(n,e.gradient,c,l):e.color;for(let t=0;t<e._lines.length;t++)n.fillText(e._lines[t],u,p+t*a);r!==1&&n.restore()}static _bake(e){if(e._measureDirty&&this._measure(e),!e._lines.length&&!e.text){e._dirty=!1;return}let t=Math.max(1,this._pixelsPerUnit),n=Math.max(1,Math.ceil(e._measuredW*t)),r=Math.max(1,Math.ceil(e._measuredH*t));if(e.dynamic)e._texCacheKey!==null&&(this._releaseCacheRef(e),e._texCacheKey=null),e._canvas||(e._canvas=document.createElement(`canvas`),e._ctx=e._canvas.getContext(`2d`)),e._canvas.width=n,e._canvas.height=r,this._drawToCanvas(e,e._canvas,e._ctx,t),e._dirty=!1;else{if(e._baking)return;let i=this._cacheKeyFor(e);e._texCacheKey!==i&&(this._releaseCacheRef(e),e._texCacheKey=null);let a=this._textureCache.get(i);if(a&&a.bitmap){a.refCount++,this._textureCache.delete(i),this._textureCache.set(i,a),e._texCacheKey=i,e._bitmap=a.bitmap,e._bitmapW=a.w,e._bitmapH=a.h,e._dirty=!1;return}if(a){a.refCount++,(a.waiters??=new Set).add(e),e._texCacheKey=i,e._baking=!0,e._dirty=!1;return}this._sharedBakeCanvas||(this._sharedBakeCanvas=document.createElement(`canvas`),this._sharedBakeCtx=this._sharedBakeCanvas.getContext(`2d`));let o=this._sharedBakeCanvas,s=this._sharedBakeCtx;o.width=n,o.height=r,this._drawToCanvas(e,o,s,t),e._canvas||(e._canvas=document.createElement(`canvas`),e._ctx=e._canvas.getContext(`2d`)),e._canvas.width=n,e._canvas.height=r,e._ctx.drawImage(o,0,0),e._baking=!0,e._dirty=!1,e._texCacheKey=i;let c=e._measuredW,l=e._measuredH,u={bitmap:null,w:c,h:l,refCount:1,waiters:null};this._textureCache.set(i,u),createImageBitmap(o).then(t=>{if(u.bitmap=t,e._bitmap=t,e._bitmapW=c,e._bitmapH=l,e._baking=!1,u.waiters){for(let e of u.waiters)e._bitmap=t,e._bitmapW=c,e._bitmapH=l,e._baking=!1;u.waiters=null}this._evictIfOverCap(),$n()}).catch(()=>{if(e._baking=!1,e._dirty=!0,u.waiters)for(let e of u.waiters)e._baking=!1,e._dirty=!0;this._textureCache.delete(i)})}}static _makeGradient(e,t,n,r){let{direction:i,stops:a}=t,o=i===`horizontal`?e.createLinearGradient(0,0,n,0):e.createLinearGradient(0,0,0,r);for(let e of a)o.addColorStop(e.offset,e.color);return o}};nr._measureFn=e=>ar.measureSync(e),nr._bakeFn=e=>ar._bake(e),nr._releaseCacheFn=e=>ar._releaseCacheRef(e);var or=class extends Dn{setPixelsPerUnit(...e){}static emitOne(...e){}},sr=class extends Dn{setPixelsPerUnit(...e){}static emitOne(...e){}},cr=class extends Dn{update(...e){}};function lr(){return 0}var ur=0;function dr(){ur++}var fr=null;function pr(e){fr=e}var mr=null;function hr(e){mr=e}var gr=class e extends fn{static LineCap=Object.freeze({BUTT:`butt`,ROUND:`round`,SQUARE:`square`});static LineJoin=Object.freeze({MITER:`miter`,ROUND:`round`,BEVEL:`bevel`});static _pixelsPerUnit=1;_sharedMat=on.getForColor(`#ffffff`);_material=this._sharedMat;_materialId=this._sharedMat.id;_canvasBlendOp=this._sharedMat.getCanvasBlendOp();_matVersionSeen=this._sharedMat._version;get sharedMaterial(){return this._sharedMat}set sharedMaterial(e){this._sharedMat=e,this._material=e,this._materialId=e.id,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._markRenderDirty()}get material(){return this._material===this._sharedMat&&(this._material=this._sharedMat.clone(),this._materialId=this._material.id,this._canvasBlendOp=this._material.getCanvasBlendOp(),this._matVersionSeen=this._material._version),this._material}set material(e){this._sharedMat=e,this._material=e,this._materialId=e.id,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._markRenderDirty()}_reconcileMaterial(){let e=this._material;e._version!==this._matVersionSeen&&(this._materialId=e.id,this._canvasBlendOp=e.getCanvasBlendOp(),this._matVersionSeen=e._version,this._markRenderDirty())}_fillColorStr=`#ffffff`;_fillColorF32=new Float32Array([1,1,1,1]);_strokeColorStr=`#000000`;_strokeColorF32=new Float32Array([0,0,0,1]);get fillColor(){return this._fillColorStr}set fillColor(e){typeof e==`number`?(tn.fromIntToFloat32(e,this._fillColorF32),this._fillColorStr=tn.toHex(this._fillColorF32[0],this._fillColorF32[1],this._fillColorF32[2],this._fillColorF32[3])):(this._fillColorStr=e,tn.fromCssToFloat32(e,this._fillColorF32)),this._markColorDirty()}get strokeColor(){return this._strokeColorStr}set strokeColor(e){typeof e==`number`?(tn.fromIntToFloat32(e,this._strokeColorF32),this._strokeColorStr=tn.toHex(this._strokeColorF32[0],this._strokeColorF32[1],this._strokeColorF32[2],this._strokeColorF32[3])):(this._strokeColorStr=e,tn.fromCssToFloat32(e,this._strokeColorF32)),this._markColorDirty()}_lineWidth=1;_fill=!0;_stroke=!1;_lineCap=`butt`;_lineJoin=`miter`;_miterLimit=10;get lineWidth(){return this._lineWidth}set lineWidth(e){this._lineWidth=e,this._syncNodeSize(),this.markDirty()}get fill(){return this._fill}set fill(e){this._fill=e,this.markDirty()}get stroke(){return this._stroke}set stroke(e){this._stroke=e,this._syncNodeSize(),this.markDirty()}get lineCap(){return this._lineCap}set lineCap(e){this._lineCap=e,this.markDirty()}get lineJoin(){return this._lineJoin}set lineJoin(e){this._lineJoin=e,this.markDirty()}get miterLimit(){return this._miterLimit}set miterLimit(e){this._miterLimit=e,this.markDirty()}_shapeType=`rectangle`;_rectWidth=0;_rectHeight=0;_cornerRadius=0;_radius=0;_startAngle=0;_endAngle=Math.PI*2;_lineToX=0;_lineToY=0;_closePath=!0;get shapeType(){return this._shapeType}set shapeType(e){this._shapeType=e,this.markDirty()}get rectWidth(){return this._rectWidth}set rectWidth(e){this._rectWidth=e,this.markDirty()}get rectHeight(){return this._rectHeight}set rectHeight(e){this._rectHeight=e,this.markDirty()}get cornerRadius(){return this._cornerRadius}set cornerRadius(e){this._cornerRadius=e,this.markDirty()}get radius(){return this._radius}set radius(e){this._radius=e,this.markDirty()}get startAngle(){return this._startAngle}set startAngle(e){this._startAngle=e,this.markDirty()}get endAngle(){return this._endAngle}set endAngle(e){this._endAngle=e,this.markDirty()}get lineToX(){return this._lineToX}set lineToX(e){this._lineToX=e,this.markDirty()}get lineToY(){return this._lineToY}set lineToY(e){this._lineToY=e,this.markDirty()}get closePath(){return this._closePath}set closePath(e){this._closePath=e,this.markDirty()}points=[];rawPoints=[];_tessellate=!1;get tessellate(){return this._tessellate}set tessellate(e){this._tessellate=e,this._tessellDirty=!0,this.markDirty()}_verts=null;_vertCount=0;_tessellDirty=!0;_tessColorDirty=!1;_tessFillCount=0;_gpuVertBuf=null;_gpuVertBytes=0;_glVertBuf=null;_glVertBytes=0;_gpuVertsDirty=!1;_gpuWorldBuf=null;_gpuWorldBG=null;snapshot=null;bakeW=0;bakeH=0;_logicalW=0;_logicalH=0;_shapeW=0;_shapeH=0;onBakeComplete=null;_dirty=!0;_sizeDirty=!0;_baking=!1;_canvas=null;_ctx=null;static type=`Graphics`;static schema={shapeType:{type:`enum`,label:`Shape Type`,group:`Shape`,options:Object.freeze({Rectangle:`rectangle`,Circle:`circle`,Line:`line`,Polygon:`polygon`})},rectWidth:{type:`float`,label:`Width`,group:`Shape`,min:0,showIf:{key:`shapeType`,eq:`rectangle`}},rectHeight:{type:`float`,label:`Height`,group:`Shape`,min:0,showIf:{key:`shapeType`,eq:`rectangle`}},cornerRadius:{type:`float`,label:`Corner Radius`,group:`Shape`,min:0,showIf:{key:`shapeType`,eq:`rectangle`}},radius:{type:`float`,label:`Radius`,group:`Shape`,min:0,showIf:{key:`shapeType`,eq:`circle`}},startAngle:{type:`float`,label:`Start Angle`,group:`Shape`,showIf:{key:`shapeType`,eq:`circle`}},endAngle:{type:`float`,label:`End Angle`,group:`Shape`,showIf:{key:`shapeType`,eq:`circle`}},lineToX:{type:`float`,label:`To X`,group:`Shape`,showIf:{key:`shapeType`,eq:`line`}},lineToY:{type:`float`,label:`To Y`,group:`Shape`,showIf:{key:`shapeType`,eq:`line`}},closePath:{type:`bool`,label:`Close Stroke`,group:`Shape`,showIf:{key:`shapeType`,eq:`polygon`}},fill:{type:`bool`,label:`Fill`,group:`Style`},fillColor:{type:`color`,label:`Fill Color`,group:`Style`,showIf:{key:`fill`,eq:!0}},stroke:{type:`bool`,label:`Stroke`,group:`Style`},strokeColor:{type:`color`,label:`Stroke Color`,group:`Style`,showIf:{key:`stroke`,eq:!0}},lineWidth:{type:`float`,label:`Line Width`,group:`Style`,min:0,showIf:{key:`stroke`,eq:!0}},lineCap:{type:`enum`,label:`Line Cap`,group:`Style`,showIf:{key:`stroke`,eq:!0},options:Object.freeze({Butt:`butt`,Round:`round`,Square:`square`})},lineJoin:{type:`enum`,label:`Line Join`,group:`Style`,showIf:{key:`stroke`,eq:!0},options:Object.freeze({Miter:`miter`,Round:`round`,Bevel:`bevel`})},miterLimit:{type:`float`,label:`Miter Limit`,group:`Style`,min:1,showIf:[{key:`stroke`,eq:!0},{key:`lineJoin`,eq:`miter`}]},tessellate:{type:`bool`,label:`Tessellate`,group:`Rendering`},sharedMaterial:{type:`material`,label:`Material`,group:`Rendering`,triggersDirty:!1}};markDirty(){this._dirty=!0,this._sizeDirty=!0,this._tessellDirty=!0,ur++,this._markSceneInstanceDirty()}_markRenderDirty(){ur++,this._markSceneInstanceDirty()}_markColorDirty(){this._dirty=!0,this._tessColorDirty=!0,ur++,this._markSceneInstanceDirty()}_markSceneInstanceDirty(){let e=this.hierarchyIndex,t=this.node?._scene;e!==-1&&t&&(t._instanceDirty[e]=1,t._anyInstanceDirty=!0)}_syncNodeSize(){if(!this.node||this._shapeW<=0)return;let t=this.stroke&&this.lineWidth>0?Math.ceil(this.lineWidth):0,n=Math.max(1,e._pixelsPerUnit);this._tessStrokePad=t/n;let r=this._shapeW+t*2/n,i=this._shapeH+t*2/n;this.node.width=r,this.node.height=i}destroy(){mr?.(this),this.snapshot&&=(this.snapshot.close(),null),this._canvas=null,this._ctx=null,this._gpuVertBuf&&=(this._gpuVertBuf.destroy(),null),this._gpuWorldBuf&&=(this._gpuWorldBuf.destroy(),null),this._gpuWorldBG=null,this._gpuVertBytes=0,fr?.(this),this._glVertBytes=0}onDestroy(){this.destroy()}setFill(e){return this.fill=!0,this.fillColor=e,this.markDirty(),this}setStroke(e,t=1){return this.stroke=!0,this.strokeColor=e,this.lineWidth=t,this.markDirty(),this}setNoFill(){return this.fill=!1,this.markDirty(),this}setNoStroke(){return this.stroke=!1,this.markDirty(),this}setLineWidth(e){return this.lineWidth=e,this.markDirty(),this}drawRectangle(e,t,n=null,r=null){return this.shapeType=`rectangle`,this.rectWidth=e,this.rectHeight=t,this.cornerRadius=0,this._shapeW=Math.max(1,e),this._shapeH=Math.max(1,t),n!==null&&(this.fill=!0,this.fillColor=n),r!==null&&(this.stroke=!0,this.strokeColor=r),this._syncNodeSize(),this.markDirty(),this}drawRoundedRectangle(e,t,n,r=null,i=null){return this.drawRectangle(e,t,r,i),this.cornerRadius=n,this.markDirty(),this}drawSquare(e,t=null,n=null){return this.drawRectangle(e,e,t,n)}drawCircle(e,t=null,n=null){return this.shapeType=`circle`,this.radius=e,this.startAngle=0,this.endAngle=Math.PI*2,this._shapeW=Math.max(1,e*2),this._shapeH=Math.max(1,e*2),t!==null&&(this.fill=!0,this.fillColor=t),n!==null&&(this.stroke=!0,this.strokeColor=n),this._syncNodeSize(),this.markDirty(),this}drawArc(e,t,n,r=null,i=null){return this.drawCircle(e,r,i),this.startAngle=t,this.endAngle=n,this.markDirty(),this}drawLine(e,t,n,r,i=`#000000`,a=1){this.shapeType=`line`,this.lineToX=n-e,this.lineToY=r-t,this._shapeW=Math.abs(n-e),this._shapeH=Math.abs(r-t),this.strokeColor=i,this.lineWidth=a,this.stroke=!0,this.fill=!1;let o=this.node;return o.x=e,o.y=t,this.markDirty(),this}drawLineTo(e,t,n=`#000000`,r=1){return this.drawLine(0,0,e,t,n,r)}drawPolygon(e,t=null,n=null,r=!0){return this.shapeType=`polygon`,this.rawPoints=e.slice(),this.closePath=r,t!==null&&(this.fill=!0,this.fillColor=t),n!==null&&(this.stroke=!0,this.strokeColor=n),this._normalizePolygon(),this.markDirty(),this}drawTriangle(e,t,n,r,i,a,o=null,s=null){return this.drawPolygon([{x:e,y:t},{x:n,y:r},{x:i,y:a}],o,s)}drawRegularPolygon(e,t,n=null,r=null){let i=[];for(let n=0;n<e;n++){let r=n/e*Math.PI*2;i.push({x:Math.cos(r)*t,y:Math.sin(r)*t})}return this.drawPolygon(i,n,r)}addPoint(e,t){return this.shapeType===`polygon`?(this.rawPoints.push({x:e,y:t}),this._normalizePolygon(),this.markDirty(),this):this}clearPoints(){return this.rawPoints=[],this.points=[],this.markDirty(),this}updateRectangle(e,t){return this.rectWidth=e,this.rectHeight=t,this._shapeW=Math.max(1,e),this._shapeH=Math.max(1,t),this._syncNodeSize(),this.markDirty(),this}updateCircle(e){return this.radius=e,this._shapeW=Math.max(1,e*2),this._shapeH=Math.max(1,e*2),this._syncNodeSize(),this.markDirty(),this}clear(){return this.fill=!1,this.stroke=!1,this.rawPoints=[],this.points=[],this.markDirty(),this}_normalizePolygon(){let e=this.rawPoints;if(!e.length)return;let t=e[0].x,n=e[0].x,r=e[0].y,i=e[0].y;for(let a of e)t=Math.min(t,a.x),n=Math.max(n,a.x),r=Math.min(r,a.y),i=Math.max(i,a.y);this.points=e.map(e=>({x:e.x-t,y:e.y-r})),this._shapeW=Math.max(1,n-t),this._shapeH=Math.max(1,i-r),this._syncNodeSize()}},_r=new Set,vr=!1;function yr(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length;_r.size&&_r.clear();let a=br(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s=0,c=0,l=0;if(r&&(a=Or(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Sr(a,o,s,c,l),o}function br(e,t,n,r,i){let a=null;if(i===fi(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=li(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=li(i/r|0,e[i],e[i+1],a);return a&&ni(a,a.next)&&(ui(a),a=a.next),a}function xr(e,t=e){let n=t===e,r=e,i;do i=!1,r!==r.next&&(_r.size===0||!_r.has(r))&&(ni(r,r.next)||ti(r.prev,r,r.next)===0)?((n||r===t)&&(t=r.prev),vr=!0,ui(r),r=r.prev,i=!0):(n||r!==t)&&(r=r.next,i=!n);while(i||r!==t);return t}function Sr(e,t,n,r,i){i&&Jr(e,n,r,i);let a=e,o=!1;for(;e.prev!==e.next;){let s=e.prev,c=e.next;if(ti(s,e,c)<0&&(i?wr(e,n,r,i):Cr(e))){t.push(s.i,e.i,c.i),ui(e),e=c,a=c;continue}if(e=c,e===a){if(vr=!1,e=xr(e),vr){a=e;continue}if(!o){e=Tr(e,t),a=e,o=!0;continue}Er(e,t,n,r,i);break}}}function Cr(e){let t=e.prev,n=e,r=e.next,i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&(i!==m.x||s!==m.y)&&$r(i,s,a,c,o,l,m.x,m.y)&&ti(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function wr(e,t,n,r){let i=e.prev,a=e,o=e.next,s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Zr(p,m,t,n,r),v=Zr(h,g,t,n,r),y=e.prevZ;for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==o&&(s!==y.x||u!==y.y)&&$r(s,u,c,d,l,f,y.x,y.y)&&ti(y.prev,y,y.next)>=0)return!1;y=y.prevZ}let b=e.nextZ;for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==o&&(s!==b.x||u!==b.y)&&$r(s,u,c,d,l,f,b.x,b.y)&&ti(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Tr(e,t){let n=e,r=!1;do{let i=n.prev,a=n.next.next;ri(i,n,n.next,a,!1)&&oi(i,a)&&oi(a,i)&&(t.push(i.i,n.i,a.i),ui(n),ui(n.next),n=e=a,r=!0),n=n.next}while(n!==e);return r?xr(n):n}function Er(e,t,n,r,i){let a=e;do{let e=a.next.next;for(;e!==a.prev;){if(a.i!==e.i&&ei(a,e)){let o=ci(a,e);a=xr(a,a.next),o=xr(o,o.next),Sr(a,t,n,r,i),Sr(o,t,n,r,i);return}e=e.next}a=a.next}while(a!==e)}var Dr=!1;function Or(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=br(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&_r.add(o),i.push(Qr(o))}i.sort(kr),Ir(e.length/r,t.length),Lr(n,n),Dr=!0;for(let e=0;e<i.length;e++)n=Ar(i[e],n);return Dr=!1,xr(n)}function kr(e,t){return e.x-t.x||e.y-t.y||(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)}function Ar(e,t){let n=Vr(e,t);if(!n)return t;let r=ci(n,e),i=r.next;return Lr(n,i.next),xr(r,r.next),xr(n,n.next)}var jr=16,Mr=new Float64Array,Nr=0,Pr=[],Fr=[];function Ir(e,t){let n=Math.ceil((e+2*t)/jr)+t+2;Mr.length<n*4&&(Mr=new Float64Array(n*4)),Nr=0}function Lr(e,t){let n=e;do{let e=Nr++;Pr[e]=n;let r=1/0,i=1/0,a=-1/0,o=-1/0,s=0;do{let t=n.next;n.z=e,n.x<r&&(r=n.x),n.x>a&&(a=n.x),n.y<i&&(i=n.y),n.y>o&&(o=n.y),t.x<r&&(r=t.x),t.x>a&&(a=t.x),t.y<i&&(i=t.y),t.y>o&&(o=t.y),n=t}while(++s<jr&&n!==t);Fr[e]=n;let c=e*4;Mr[c]=r,Mr[c+1]=i,Mr[c+2]=a,Mr[c+3]=o}while(n!==t)}function Rr(e,t){let n=e.z*4;t.x<Mr[n]&&(Mr[n]=t.x),t.y<Mr[n+1]&&(Mr[n+1]=t.y),t.x>Mr[n+2]&&(Mr[n+2]=t.x),t.y>Mr[n+3]&&(Mr[n+3]=t.y)}function zr(e){let t=Fr[e];for(;t.prev.next!==t;)t=t.next;return Fr[e]=t,t}function Br(e){let t=Pr[e];for(;t.prev.next!==t;)t=t.next;return Pr[e]=t,t}function Vr(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ni(e,n))return n;for(let t=0,s=0;t<Nr;t++,s+=4){if(i<Mr[s+1]||i>Mr[s+3]||Mr[s]>r||Mr[s+2]<=a)continue;let c=zr(t);n=Br(t);do{if(n.prev.next===n){if(ni(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}}n=n.next}while(n!==c)}if(!o)return null;let s=o.x,c=o.y,l=Math.min(i,c),u=Math.max(i,c),d=1/0;for(let t=0,f=0;t<Nr;t++,f+=4){if(Mr[f+2]<s||Mr[f]>r||Mr[f+3]<l||Mr[f+1]>u)continue;let p=zr(t);n=Br(t);do{if(n.prev.next===n&&r>=n.x&&n.x>=s&&r!==n.x&&$r(i<c?r:a,i,s,c,i<c?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);(oi(n,e)||n.y===i&&n.next.y===i&&n.next.x>r)&&(t<d||t===d&&(n.x>o.x||n.x===o.x&&Hr(o,n)))&&(o=n,d=t)}n=n.next}while(n!==p)}return o}function Hr(e,t){return ti(e.prev,e,t.prev)<0&&ti(t.next,e,e.next)<0}var Ur=[],Wr=[],Gr=new Uint32Array,Kr=new Uint32Array,qr=new Uint32Array(256);function Jr(e,t,n,r){let i=e,a=0;do i.z=Zr(i.x,i.y,t,n,r),Ur[a++]=i,i=i.next;while(i!==e);Yr(a);let o=null;for(let e=0;e<a;e++){let t=Ur[e];t.prevZ=o,o&&(o.nextZ=t),o=t}o.nextZ=null}function Yr(e){if(e<=32){for(let t=1;t<e;t++){let e=Ur[t],n=e.z,r=t-1;for(;r>=0&&Ur[r].z>n;)Ur[r+1]=Ur[r],r--;Ur[r+1]=e}return}Gr.length<e&&(Gr=new Uint32Array(e),Kr=new Uint32Array(e),Wr=Array(e));for(let t=0;t<e;t++)Gr[t]=Ur[t].z;Xr(e,Ur,Gr,Wr,Kr,0),Xr(e,Wr,Kr,Ur,Gr,8),Xr(e,Ur,Gr,Wr,Kr,16),Xr(e,Wr,Kr,Ur,Gr,24)}function Xr(e,t,n,r,i,a){qr.fill(0);for(let t=0;t<e;t++)qr[n[t]>>>a&255]++;let o=0;for(let e=0;e<256;e++){let t=qr[e];qr[e]=o,o+=t}for(let o=0;o<e;o++){let e=n[o],s=qr[e>>>a&255]++;r[s]=t[o],i[s]=e}}function Zr(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Qr(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function $r(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ei(e,t){let n=ni(e,t)&&ti(e.prev,e,e.next)>0&&ti(t.prev,t,t.next)>0;return e.next.i!==t.i&&(n||oi(e,t)&&oi(t,e)&&(ti(e.prev,e,t.prev)!==0||ti(e,t.prev,t)!==0))&&!ai(e,t)&&(n||si(e,t))}function ti(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ni(e,t){return e.x===t.x&&e.y===t.y}function ri(e,t,n,r,i=!0){let a=ti(e,t,n),o=ti(e,t,r),s=ti(n,r,e),c=ti(n,r,t);return(a>0&&o<0||a<0&&o>0)&&(s>0&&c<0||s<0&&c>0)?!0:i?!!(a===0&&ii(e,n,t)||o===0&&ii(e,r,t)||s===0&&ii(n,e,r)||c===0&&ii(n,t,r)):!1}function ii(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ai(e,t){let n=Math.min(e.x,t.x),r=Math.max(e.x,t.x),i=Math.min(e.y,t.y),a=Math.max(e.y,t.y),o=e;do{let s=o.next;if(o.x>r&&s.x>r||o.x<n&&s.x<n||o.y>a&&s.y>a||o.y<i&&s.y<i){o=s;continue}if(o.i!==e.i&&s.i!==e.i&&o.i!==t.i&&s.i!==t.i&&ri(o,s,e,t))return!0;o=s}while(o!==e);return!1}function oi(e,t){return ti(e.prev,e,e.next)<0?ti(e,t,e.next)>=0&&ti(e,e.prev,t)>=0:ti(e,t,e.prev)<0||ti(e,e.next,t)<0}function si(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do{let e=n.next;n.y>a!=e.y>a&&i<(e.x-n.x)*(a-n.y)/(e.y-n.y)+n.x&&(r=!r),n=e}while(n!==e);return r}function ci(e,t){let n=di(e.i,e.x,e.y),r=di(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function li(e,t,n,r){let i=di(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ui(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ),Dr&&Rr(e.prev,e.next)}function di(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function fi(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}function G(e,t,n,r){e.push(t,n,r[0],r[1],r[2],r[3])}function pi(e,t,n,r,i,a,o,s,c,l){G(e,t,n,l),G(e,r,i,l),G(e,a,o,l),G(e,t,n,l),G(e,a,o,l),G(e,s,c,l)}function mi(e,t,n,r,i,a){pi(e,t,n,t+r,n,t+r,n+i,t,n+i,a)}function hi(e,t,n,r,i,a,o,s){let c=(a-i)/o;for(let a=0;a<o;a++){let o=i+a*c,l=o+c;G(e,t,n,s),G(e,t+Math.cos(o)*r,n+Math.sin(o)*r,s),G(e,t+Math.cos(l)*r,n+Math.sin(l)*r,s)}}function gi(e,t,n,r,i,a,o,s,c){let l=(o-a)/s;for(let o=0;o<s;o++){let s=a+o*l,u=s+l,d=t+Math.cos(s)*r,f=n+Math.sin(s)*r,p=t+Math.cos(s)*i,m=n+Math.sin(s)*i,h=t+Math.cos(u)*r,g=n+Math.sin(u)*r,_=t+Math.cos(u)*i,v=n+Math.sin(u)*i;G(e,p,m,c),G(e,_,v,c),G(e,h,g,c),G(e,p,m,c),G(e,h,g,c),G(e,d,f,c)}}function _i(e){return Math.max(48,Math.ceil(e*2))}var vi=12;function yi(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){let h=r*o-i*a;if(Math.abs(h)<1e-9)return;let g,_,v,y;if(h>0?(g=t-s*d,_=n-c*d,v=t-l*d,y=n-u*d):(g=t+s*d,_=n+c*d,v=t+l*d,y=n+u*d),f===`round`){let r=Math.atan2(_-n,g-t),i=Math.atan2(y-n,v-t);if(h>0)for(;i<r;)i+=Math.PI*2;else for(;i>r;)i-=Math.PI*2;let a=Math.max(2,Math.ceil(Math.abs(i-r)/(Math.PI*.5)*vi));hi(e,t,n,d,r,i,a,m)}else if(f===`miter`){let s=v-g,c=y-_,l=(s*o-c*a)/h,u=g+l*r,f=_+l*i;Math.sqrt((u-t)**2+(f-n)**2)<=p*d?(G(e,t,n,m),G(e,g,_,m),G(e,u,f,m),G(e,t,n,m),G(e,u,f,m),G(e,v,y,m)):(G(e,t,n,m),G(e,g,_,m),G(e,v,y,m))}else G(e,t,n,m),G(e,g,_,m),G(e,v,y,m)}function bi(e,t,n,r,i,a,o,s,c,l){if(c===`square`){let c=r*s,u=i*s,d=a*s,f=o*s;G(e,t+d,n+f,l),G(e,t-d,n-f,l),G(e,t+c-d,n+u-f,l),G(e,t+d,n+f,l),G(e,t+c-d,n+u-f,l),G(e,t+c+d,n+u+f,l)}else if(c===`round`){let a=Math.atan2(i,r)-Math.PI*.5,o=Math.max(8,Math.ceil(s*Math.PI));hi(e,t,n,s,a,a+Math.PI,o,l)}}function xi(e,t,n,r,i,a,o,s){let c=t.length;if(c<2)return;let l=r*.5,u=n?c:c-1,d=[],f=[],p=[],m=[];for(let e=0;e<u;e++){let n=t[e],r=t[(e+1)%c],i=r.x-n.x,a=r.y-n.y,o=Math.sqrt(i*i+a*a);if(o<1e-9){d.push(1),f.push(0),p.push(0),m.push(1);continue}d.push(i/o),f.push(a/o),p.push(-a/o),m.push(i/o)}for(let n=0;n<u;n++){let r=t[n],i=t[(n+1)%c],a=p[n]*l,o=m[n]*l;G(e,r.x-a,r.y-o,s),G(e,r.x+a,r.y+o,s),G(e,i.x+a,i.y+o,s),G(e,r.x-a,r.y-o,s),G(e,i.x+a,i.y+o,s),G(e,i.x-a,i.y-o,s)}if(n)for(let n=0;n<c;n++){let r=(n-1+u)%u,a=n%u,h=t[n%c];yi(e,h.x,h.y,d[r],f[r],d[a],f[a],p[r],m[r],p[a],m[a],l,i,o,s)}else{for(let n=1;n<c-1;n++){let r=t[n];yi(e,r.x,r.y,d[n-1],f[n-1],d[n],f[n],p[n-1],m[n-1],p[n],m[n],l,i,o,s)}let n=u-1;bi(e,t[0].x,t[0].y,-d[0],-f[0],p[0],m[0],l,a,s),bi(e,t[c-1].x,t[c-1].y,d[n],f[n],p[n],m[n],l,a,s)}}function Si(e,t,n,r,i){let a=t.radius,o=a,s=a,c=t.startAngle!==0||t.endAngle!==Math.PI*2,l=t.startAngle,u=t.endAngle,d=_i(a);n&&(c?hi(e,o,s,a,l,u,d,n):hi(e,o,s,a,0,Math.PI*2,d,n));let f=e.length/6;return r&&i>0&&gi(e,o,s,Math.max(0,a-i*.5),a+i*.5,l,u,d,r),f}function Ci(e,t,n,r,i){let a=t.rectWidth,o=t.rectHeight,s=Math.min(t.cornerRadius,a*.5,o*.5);n&&(s<=0?mi(e,0,0,a,o,n):(mi(e,s,0,a-s*2,o,n),mi(e,0,s,s,o-s*2,n),mi(e,a-s,s,s,o-s*2,n),hi(e,s,s,s,Math.PI,Math.PI*1.5,vi,n),hi(e,a-s,s,s,Math.PI*1.5,Math.PI*2,vi,n),hi(e,a-s,o-s,s,0,Math.PI*.5,vi,n),hi(e,s,o-s,s,Math.PI*.5,Math.PI,vi,n)));let c=e.length/6;if(r&&i>0){let n=i*.5;if(s<=0)xi(e,[{x:0,y:0},{x:a,y:0},{x:a,y:o},{x:0,y:o}],!0,i,t.lineJoin??`miter`,`butt`,t.miterLimit??10,r);else{let t=s+n,c=Math.max(0,s-n);mi(e,s,-n,a-s*2,i,r),mi(e,s,o-n,a-s*2,i,r),mi(e,-n,s,i,o-s*2,r),mi(e,a-n,s,i,o-s*2,r),gi(e,s,s,c,t,Math.PI,Math.PI*1.5,vi,r),gi(e,a-s,s,c,t,Math.PI*1.5,Math.PI*2,vi,r),gi(e,a-s,o-s,c,t,0,Math.PI*.5,vi,r),gi(e,s,o-s,c,t,Math.PI*.5,Math.PI,vi,r)}}return c}function wi(e,t,n,r){if(!n||r<=0)return;let i=t.lineToX,a=t.lineToY,o=Math.sqrt(i*i+a*a);if(o===0)return;let s=r*.5,c=i/o,l=a/o,u=-l*s,d=c*s,f=t.lineCap??`butt`,p=0,m=0,h=i,g=a;if(f===`square`&&(p=-c*s,m=-l*s,h=i+c*s,g=a+l*s),G(e,p-u,m-d,n),G(e,p+u,m+d,n),G(e,h+u,g+d,n),G(e,p-u,m-d,n),G(e,h+u,g+d,n),G(e,h-u,g-d,n),f===`round`){let t=Math.max(8,Math.ceil(s*Math.PI)),r=Math.atan2(l,c);hi(e,0,0,s,r+Math.PI*.5,r+Math.PI*1.5,t,n),hi(e,i,a,s,r-Math.PI*.5,r+Math.PI*.5,t,n)}}function Ti(e,t,n,r,i){let a=t.points;if(!a||a.length<3)return 0;if(n){let t=Array(a.length*2);for(let e=0;e<a.length;e++)t[e*2]=a[e].x,t[e*2+1]=a[e].y;let r=yr(t);for(let t=0;t<r.length;t+=3){let i=a[r[t]],o=a[r[t+1]],s=a[r[t+2]];G(e,i.x,i.y,n),G(e,o.x,o.y,n),G(e,s.x,s.y,n)}}let o=e.length/6;if(r&&i>0){let n=t.lineJoin??`miter`,o=t.lineCap??`butt`;xi(e,a,t.closePath,i,n,o,t.miterLimit??10,r)}return o}function Ei(e){let t=e.fill?e._fillColorF32:null,n=e.stroke?e._strokeColorF32:null,r=e.stroke?e.lineWidth:0,i=[],a=0;switch(e.shapeType){case`circle`:a=Si(i,e,t,n,r);break;case`rectangle`:a=Ci(i,e,t,n,r);break;case`line`:wi(i,e,n,r);break;case`polygon`:a=Ti(i,e,t,n,r)}let o=e._tessStrokePad==null?e.stroke&&r>0?Math.ceil(r):0:e._tessStrokePad;if(o>0)for(let e=0;e<i.length;e+=6)i[e]+=o,i[e+1]+=o;let s=new Float32Array(i);return{verts:s,count:s.length/6,fillCount:a}}function Di(e,t,n,r){let i=t*6;if(n)for(let t=0;t<i;t+=6)e[t+2]=n[0],e[t+3]=n[1],e[t+4]=n[2],e[t+5]=n[3];if(r)for(let t=i;t<e.length;t+=6)e[t+2]=r[0],e[t+3]=r[1],e[t+4]=r[2],e[t+5]=r[3]}var Oi=.05,ki=class e extends Dn{static listType=6;static _pixelsPerUnit=1;setPixelsPerUnit(t){let n=e._pixelsPerUnit;if(!(n>0&&Math.abs(t-n)<n*Oi)){e._pixelsPerUnit=t,gr._pixelsPerUnit=t;for(let e of this.componentPool){let t=e;t.hierarchyIndex!==-1&&!t.tessellate&&t.markDirty()}}}static{dn.register(gr,e)}reconcileSizes(){let t=this.componentPool;for(let n=0;n<t.length;n++){let r=t[n];r.hierarchyIndex!==-1&&r._sizeDirty&&e._computeSize(r)&&(r._sizeDirty=!1)}}update(t,n,r,i,a){let o=this.componentPool,s=n.renderBuffer,c=n.transformBuffer.f32;for(let n=0;n<this.validCount;n++){let l=o[n];e.emitOne(l,t,c,s,a,r,i)}}static emitOne(e,t,n,r,i,a,o){if(!e.enabled)return;let s=e.hierarchyIndex;if(s===-1||s>=a)return;r.ensureCapacity(s+1);let c=r.f32,l=r.i32,u=s*W.FLOAT_STRIDE,d=s*W.INT_STRIDE,f=!!(l[d+W.FLAGS]&W.CULLED),p=l[d+W.LAYER],m=c[u+W.WORLD_OPACITY];if(m<=0||f||!(p&o))return;if(e._dirty){if(e._sizeDirty){if(!this._computeSize(e))return;e._sizeDirty=!1}e._dirty=!1,e.tessellate||this._bake(e)}if(!e._logicalW&&!e._shapeW)return;let h=t.alloc();h.hierarchyIndex=s,h.depth=s,h.opacity=m*e._material._color[3],h.blendMode=e._canvasBlendOp,e.snapshot?(h.type=Vn.SPRITE,h.texture=e.snapshot,h.color=`#ffffff`,h.localW=e._logicalW||e._shapeW,h.localH=e._logicalH||e._shapeH,h.srcX=0,h.srcY=0,h.srcW=e.bakeW,h.srcH=e.bakeH):(h.type=Vn.GRAPHICS,h.dc=e,h.localW=e._logicalW||e._shapeW,h.localH=e._logicalH||e._shapeH)}static _computeSize(t){let n,r;switch(t.shapeType){case`circle`:n=r=Math.max(1,t.radius*2);break;case`line`:n=Math.max(1,Math.abs(t.lineToX)),r=Math.max(1,Math.abs(t.lineToY));break;case`polygon`:{if(!t.points.length)return!1;let e=0,i=0;for(let n of t.points)e=Math.max(e,n.x),i=Math.max(i,n.y);n=Math.max(1,e),r=Math.max(1,i);break}default:n=Math.max(1,t.rectWidth),r=Math.max(1,t.rectHeight)}t._shapeW=n,t._shapeH=r;let i=t.stroke&&t.lineWidth>0?Math.ceil(t.lineWidth):0,a=Math.max(1,e._pixelsPerUnit);t._tessStrokePad=i/a;let o=n+i*2/a,s=r+i*2/a;return t.node&&(t.node.width=o,t.node.height=s),!0}static _drawToCanvas(e,t,n,r,i=null){switch(e.fill&&(i?i.setFillStyle(e.fillColor):t.fillStyle=e.fillColor),e.stroke&&(i?i.setStrokeStyle(e.strokeColor):t.strokeStyle=e.strokeColor,t.lineWidth=e.lineWidth,t.lineCap=e.lineCap??`butt`,t.lineJoin=e.lineJoin??`miter`,t.miterLimit=e.miterLimit??10),e.shapeType){case`rectangle`:this._drawRect(e,t,n,r);break;case`circle`:this._drawCircle(e,t);break;case`line`:this._drawLine(e,t);break;case`polygon`:this._drawPolygon(e,t)}e.stroke&&(t.lineCap=`butt`,t.lineJoin=`miter`,t.miterLimit=10)}static _bake(e){if(e._baking)return;let t=Math.max(1,this._pixelsPerUnit);if(e._sizeDirty){if(!this._computeSize(e))return;e._sizeDirty=!1}let n=e._shapeW,r=e._shapeH;e._shapeW=n,e._shapeH=r,e._canvas||(e._canvas=document.createElement(`canvas`),e._ctx=e._canvas.getContext(`2d`));let i=e._canvas,a=e.stroke?Math.ceil(e.lineWidth):0,o=Math.ceil(n*t)+a*2,s=Math.ceil(r*t)+a*2;i.width=o,i.height=s;let c=e._ctx;switch(c.clearRect(0,0,o,s),c.save(),c.translate(a,s-a),c.scale(t,-t),e.fill&&(c.fillStyle=e.fillColor),e.stroke&&(c.strokeStyle=e.strokeColor,c.lineWidth=e.lineWidth,c.lineCap=e.lineCap??`butt`,c.lineJoin=e.lineJoin??`miter`,c.miterLimit=e.miterLimit??10),e.shapeType){case`rectangle`:this._drawRect(e,c,n,r);break;case`circle`:this._drawCircle(e,c);break;case`line`:this._drawLine(e,c);break;case`polygon`:this._drawPolygon(e,c)}c.restore(),e._baking=!0,e._dirty=!1;let l=n+a*2/t,u=r+a*2/t;createImageBitmap(i).then(t=>{e.snapshot&&e.snapshot.close(),e.snapshot=t,e.bakeW=o,e.bakeH=s,e._logicalW=l,e._logicalH=u,e.onBakeComplete?e.onBakeComplete(l,u):e.node&&(e.node.width=l,e.node.height=u),dr()}).catch(e=>{console.warn(`[GraphicsSystem] bake failed:`,e)}).finally(()=>{e._baking=!1})}static _tessellate(e){if(e._tessellDirty){let t=Ei(e);e._verts=t.verts,e._vertCount=t.count,e._tessFillCount=t.fillCount,e._tessellDirty=!1,e._tessColorDirty=!1,e._gpuVertsDirty=!0}else e._tessColorDirty&&e._verts&&(Di(e._verts,e._tessFillCount,e.fill?e._fillColorF32:null,e.stroke?e._strokeColorF32:null),e._tessColorDirty=!1,e._gpuVertsDirty=!0)}static _drawRect(e,t,n,r){let i=e.cornerRadius;t.beginPath(),i>0?(t.moveTo(i,0),t.lineTo(n-i,0),t.arcTo(n,0,n,i,i),t.lineTo(n,r-i),t.arcTo(n,r,n-i,r,i),t.lineTo(i,r),t.arcTo(0,r,0,r-i,i),t.lineTo(0,i),t.arcTo(0,0,i,0,i)):t.rect(0,0,n,r),t.closePath(),e.fill&&t.fill(),e.stroke&&t.stroke()}static _drawCircle(e,t){let n=Math.max(0,e.radius),r=n,i=n;t.beginPath(),t.arc(r,i,n,e.startAngle,e.endAngle);let a=e.startAngle===0&&e.endAngle===Math.PI*2;e.fill&&(a||t.lineTo(r,i),t.closePath(),t.fill()),e.stroke&&(e.fill&&!a&&(t.beginPath(),t.arc(r,i,n,e.startAngle,e.endAngle)),t.stroke())}static _drawLine(e,t){let n=Math.min(0,e.lineToX),r=Math.min(0,e.lineToY),i=-n,a=-r;t.beginPath(),t.moveTo(i,a),t.lineTo(e.lineToX+i,e.lineToY+a),e.stroke&&t.stroke()}static _drawPolygon(e,t){if(e.points.length){t.beginPath(),t.moveTo(e.points[0].x,e.points[0].y);for(let n=1;n<e.points.length;n++)t.lineTo(e.points[n].x,e.points[n].y);e.closePath&&t.closePath(),e.fill&&t.fill(),e.stroke&&t.stroke()}}},Ai=class e extends Dn{static listType=5;update(t,n,r,i,a){let o=this.componentPool,s=n.renderBuffer,c=n.transformBuffer.f32;for(let n=0;n<o.length;n++){let l=o[n];l.hierarchyIndex!==-1&&e.emitOne(l,t,c,s,a,r,i)}}static emitOne(e,t,n,r,i,a,o){if(!e.enabled)return;let s=e.hierarchyIndex;if(s===-1||s>=a)return;r.ensureCapacity(s+1);let c=r.f32,l=r.i32,u=s*W.FLOAT_STRIDE,d=s*W.INT_STRIDE,f=!!(l[d+W.FLAGS]&W.CULLED),p=l[d+W.LAYER],m=c[u+W.WORLD_OPACITY];if(m<=0||f||!(p&o)||(e._sliceDirty&&this._bake(e),!e.snapshot))return;let h=t.alloc();h.type=Vn.SPRITE,h.hierarchyIndex=s,h.localW=e.bakeW,h.localH=e.bakeH,h.srcX=0,h.srcY=0,h.srcW=e.snapshot.width,h.srcH=e.snapshot.height,h.texture=e.snapshot;let g=e._material;g._version!==e._combMatVersion&&e._updateCombinedColor(),h.color=e._combHex,h.opacity=m*g._color[3],h.blendMode=g.getCanvasBlendOp(),h.pixelSnap=e.pixelSnap,h.depth=s,h.fillType=e.fillType,h.fillCenter=e.fillCenter,h.fillRange=e._fillRange,h.fillPivotX=e._fillPivotX,h.fillPivotY=e._fillPivotY}static _bake(e){if(e._baking||!e.texture)return;if(e._type===Gn.TILED){this._bakeTiled(e);return}let t=e.node,n=Math.round(t._transform.width),r=Math.round(t._transform.height);if(n<=0&&(n=e.rect.w>0?e.rect.w:e.texture instanceof HTMLImageElement?e.texture.naturalWidth:e.texture.width),r<=0&&(r=e.rect.h>0?e.rect.h:e.texture instanceof HTMLImageElement?e.texture.naturalHeight:e.texture.height),n<=0||r<=0)return;e._canvas||=document.createElement(`canvas`),e._canvas.width=n,e._canvas.height=r;let i=e._canvas.getContext(`2d`);i.clearRect(0,0,n,r),this._drawSlices(i,e,n,r),e._sliceDirty=!1,e._baking=!0,createImageBitmap(e._canvas).then(t=>{e.snapshot?.close&&e.snapshot.close(),e.snapshot=t,e.bakeW=n,e.bakeH=r,e.onBakeComplete&&e.onBakeComplete(n,r)}).catch(e=>{console.warn(`[Scale9System] bake failed:`,e)}).finally(()=>{e._baking=!1})}static _drawSlices(e,t,n,r){let i=t.texture,a=t.rect.x,o=t.rect.w>0?t.rect.w:i instanceof HTMLImageElement?i.naturalWidth:i.width,s=t.rect.h>0?t.rect.h:i instanceof HTMLImageElement?i.naturalHeight:i.height,c;c=t.rect.h>0?(i instanceof HTMLImageElement?i.naturalHeight:i.height)-t.rect.y-t.rect.h:t.rect.y;let l=a,u=c,d=t.borderLeft,f=t.borderRight,p=t.borderTop,m=t.borderBottom,h=o-d-f,g=s-p-m,_=Math.max(0,n-d-f),v=Math.max(0,r-p-m);e.drawImage(i,l,u,d,p,0,0,d,p),e.drawImage(i,l+d,u,h,p,d-1,0,_+2,p),e.drawImage(i,l+o-f,u,f,p,n-f,0,f,p),e.drawImage(i,l,u+p,d,g,0,p-1,d,v+2),e.drawImage(i,l+d,u+p,h,g,d-1,p-1,_+2,v+2),e.drawImage(i,l+o-f,u+p,f,g,n-f,p-1,f,v+2),e.drawImage(i,l,u+s-m,d,m,0,r-m,d,m),e.drawImage(i,l+d,u+s-m,h,m,d-1,r-m,_+2,m),e.drawImage(i,l+o-f,u+s-m,f,m,n-f,r-m,f,m)}static _bakeTiled(e){let t=e.node,n=e.texture,r=Math.round(t._transform.width),i=Math.round(t._transform.height);if(r<=0&&(r=n instanceof HTMLImageElement?n.naturalWidth:n.width),i<=0&&(i=n instanceof HTMLImageElement?n.naturalHeight:n.height),r<=0||i<=0)return;e._canvas||=document.createElement(`canvas`),e._canvas.width=r,e._canvas.height=i;let a=e._canvas.getContext(`2d`),o=a.createPattern(n,`repeat`);a.clearRect(0,0,r,i),a.fillStyle=o,a.fillRect(0,0,r,i),e._sliceDirty=!1,e._baking=!0,createImageBitmap(e._canvas).then(t=>{e.snapshot?.close&&e.snapshot.close(),e.snapshot=t,e.bakeW=r,e.bakeH=i,e.onBakeComplete&&e.onBakeComplete(r,i)}).catch(e=>{console.warn(`[Scale9System] tiled bake failed:`,e)}).finally(()=>{e._baking=!1})}},ji=class extends Dn{},Mi=class extends Dn{update(...e){}},Ni=class{constructor(){this.isScene=!0,this._hasLoaded=!1,this.transformSystem=new Mn,this.spriteSystem=new Yn,this.colorRectSystem=new Zn,this.labelSystem=new ar,this.richTextSystem=new or,this.bitmapTextSystem=new sr,this.spriteAnimationSystem=new cr,this.graphicsSystem=new ki,this.scale9System=new Ai,this.widgetSystem=new On,this.layoutSystem=new kn,this.spriteParticleFieldSystem=new ji,this.particleEmitterSystem=new Mi,this._systemMap=new Map([[Mn,this.transformSystem],[Yn,this.spriteSystem],[Zn,this.colorRectSystem],[ar,this.labelSystem],[or,this.richTextSystem],[sr,this.bitmapTextSystem],[cr,this.spriteAnimationSystem],[ki,this.graphicsSystem],[Ai,this.scale9System],[On,this.widgetSystem],[kn,this.layoutSystem],[ji,this.spriteParticleFieldSystem],[Mi,this.particleEmitterSystem]]),this.renderBuffer=new Bn(Ut.INITIAL_RENDER_COMMAND_CAPACITY),this.transformBuffer=new mn(Ut.INITIAL_ENTITY_CAPACITY),this.scheduler=new zn,this._scene=this,this.cameraList=[],this.mainCamera=null,this._particleFields=[],this._particleEmitters=[],this._canvasViewProj=null,this.sceneSystem3D=null,this.physicsSystem=null,this.physicsSystem3D=null,this.activeEntityCount=0,this._freeSlots=[],this._nextSlot=0,this._topologyDirty=!0,this._topologyGeneration=0,this._clipChainsByIndex=[],this._renderListStructure=new Tn,this._segmentByNode=new Map,this._dirtyNodes=new Set,this._dirtyStreak=new Map,this._rootChildClipChain=null,this._renderListSpritesOnly=!0,this._renderListFastPathEligible=!0,this._dirtyTransforms=[],this._dirtyOpacity=[],this._pendingComponentStart=[],this._instanceDirty=new Uint8Array(512),this._anyInstanceDirty=!1,this.renderSystems=[this.spriteSystem,this.colorRectSystem,this.labelSystem,this.richTextSystem,this.bitmapTextSystem,this.graphicsSystem,this.scale9System],this.activeInHierarchy=!0,this._rootNode=new Rn,this._rootNode.anchorX=0,this._rootNode.anchorY=0,this._rootNode.parent=this,this._rootNode._onEnter(this),this._cameraRoot=new Rn,this._cameraRoot.parent=this,this._cameraRoot._onEnter(this);let e=new Rn;this._cameraRoot.addChild(e);let t=e.addComponent(pn);t.clearFlags=pn.ClearFlag.SOLID_COLOR,typeof this.update==`function`&&this.scheduler.updatePool.push(this)}getSystem(e){return this._systemMap.get(e)??null}onLoad(){}onEnter(){}onExit(){}dispose(){}update(e){}markTopologyDirty(e){this._topologyDirty=!0,this._dirtyNodes.add(e)}_allocSlot(e){let t=this._freeSlots.length?this._freeSlots.pop():this._nextSlot++;e.hierarchyIndex=t;for(let[,n]of e._components)n.hierarchyIndex=t;t>=this.transformBuffer.maxEntities&&(this.transformBuffer.ensureCapacity(t+1),this.renderBuffer.ensureCapacity(t+1)),this.transformBuffer.freeSlot(t);let n=e.parent,r=n&&!n.isScene?n.hierarchyIndex:-1;if(this.transformBuffer.i32[t*V.INT_STRIDE+V.PARENT]=r,t>=this._instanceDirty.length){let e=new Uint8Array(Math.max(t+1,this._instanceDirty.length*2));e.set(this._instanceDirty),this._instanceDirty=e}return this._instanceDirty[t]=1,this.activeEntityCount=this._nextSlot,t}_freeSlot(e){let t=e.hierarchyIndex;t!==-1&&(this._freeSlots.push(t),this._clipChainsByIndex[t]=null,e.hierarchyIndex=-1)}syncTopologyIndices(){if(!this._topologyDirty)return;let e=this._renderListStructure,t=e.segments.length===0,n=new Set;if(!t)for(let e of this._dirtyNodes){let r=this._findOwningSegment(e);if(!r){t=!0;break}n.add(r),r.parentSegment===null&&e!==r.node&&this._dirtyStreak.set(e,(this._dirtyStreak.get(e)||0)+1)}if(!t){let r=e.segments.length;for(let t of e.segments)r+=t._promotedChildren.size;t=r===0||n.size/r>.5}t?this._fullRebuildRenderList():this._patchDirtySegments(n),e.recomputeAggregates(),this._renderListSpritesOnly=e.spritesOnly,this._renderListFastPathEligible=e.fastPathEligible,this.transformSystem.sortPool(),this.widgetSystem.sortPool(),this.layoutSystem.sortPool(),this.spriteSystem.sortPool(),this.colorRectSystem.partitionPool(),this.labelSystem.partitionPool(),this.richTextSystem.partitionPool(),this.bitmapTextSystem.partitionPool(),this.graphicsSystem.partitionPool(),this.scale9System.partitionPool(),this.spriteAnimationSystem.partitionPool(),this.particleEmitterSystem.partitionPool(),this._dirtyNodes.clear(),this._topologyDirty=!1,this._topologyGeneration++}_findOwningSegment(e){let t=e;for(;t&&!t.isScene;){let e=this._segmentByNode.get(t);if(e)return e.selfOnly?null:e;t=t.parent}return null}_fullRebuildRenderList(){let e=this._renderListStructure;e.segments.length=0,this._segmentByNode.clear(),this._dirtyStreak.clear();let t=new wn(this._rootNode,{selfOnly:!0});Cn.compileSegment(t,this),this._segmentByNode.set(this._rootNode,t),e.segments.push(t);for(let t of this._rootNode.children){if(!t.activeInHierarchy)continue;let n=new wn(t);n.clipChainIn=this._rootChildClipChain,Cn.compileSegment(n,this),this._segmentByNode.set(t,n),e.segments.push(n)}let n=new wn(this._cameraRoot);Cn.compileSegment(n,this),this._segmentByNode.set(this._cameraRoot,n),e.segments.push(n)}_patchDirtySegments(e){let t=Array.from(e).sort((e,t)=>{let n=+!!e.parentSegment,r=+!!t.parentSegment;return n===r?e.node.depth-t.node.depth:n-r});for(let e of t)e.parentSegment===null?Cn.compileSegment(e,this):this._recompilePromotedSegment(e);this._runPromotionPass(e)}_recompilePromotedSegment(e){let t=e.spritesOnly,n=e.fastPathEligible,r=e.offsetLength;Cn.compileSegment(e,this);let i=e.parentSegment;i.items.splice(e.offsetStart,r,...e.items);let a=e.items.length-r;e.offsetLength=e.items.length,a!==0&&this._shiftOffsetsAfter(i,e,a),e.spritesOnly!==t&&(i._childSpritesFalseCount+=e.spritesOnly?-1:1),e.fastPathEligible!==n&&(i._childFastFalseCount+=e.fastPathEligible?-1:1),i._recomputeFlags()}_shiftOffsetsAfter(e,t,n){for(let r of e._promotedChildren)r!==t&&r.offsetStart>t.offsetStart&&(r.offsetStart+=n)}_runPromotionPass(e){for(let[e,t]of this._dirtyStreak){if(t<30)continue;let n=this._findOwningSegment(e);this._dirtyStreak.delete(e),n&&n.parentSegment===null&&n.node!==e&&this._promoteNode(n,e)}let t=0;for(let n of this._renderListStructure.segments)for(let r of Array.from(n._promotedChildren)){if(e.has(r)){r.staticStreak=0;continue}r.staticStreak++,t<4&&r.staticStreak>=180&&(this._mergeBackSegment(n,r),t++)}}_promoteNode(e,t){let n=Cn.compileSegment(e,this,t);if(!n||n.captureStart<0)return;let r=n.captureEnd-n.captureStart;if(r<8)return;let i=new wn(t);i.parentSegment=e,i.offsetStart=n.captureStart,i.offsetLength=r,i.clipChainIn=this._clipChainsByIndex[t.hierarchyIndex]??null,i.items=e.items.slice(n.captureStart,n.captureEnd);let a=!1,o=!1;for(let e of i.items){let t=e._listType;t!==0&&(a=!0),t!==0&&t!==1&&(o=!0)}i._ownHasNonSprite=a,i._ownHasNonFast=o,i._recomputeFlags(),e._promotedChildren.add(i),i.spritesOnly||e._childSpritesFalseCount++,i.fastPathEligible||e._childFastFalseCount++,e._recomputeFlags(),this._segmentByNode.set(t,i)}_mergeBackSegment(e,t){this._segmentByNode.delete(t.node),e._promotedChildren.delete(t),t.spritesOnly||e._childSpritesFalseCount--,t.fastPathEligible||e._childFastFalseCount--,e._recomputeFlags()}registerCamera(e){this.cameraList.indexOf(e)===-1&&(this.cameraList.push(e),this.sortCameras())}unregisterCamera(e){let t=this.cameraList.indexOf(e);t!==-1&&(this.cameraList.splice(t,1),this.mainCamera=this._pickMainCamera())}_pickMainCamera(){for(let e=0;e<this.cameraList.length;e++)if(!this.cameraList[e].excludeFromMainCamera)return this.cameraList[e];return this.cameraList.length>0?this.cameraList[0]:null}registerParticleField(e){this._particleFields.indexOf(e)===-1&&this._particleFields.push(e)}unregisterParticleField(e){let t=this._particleFields.indexOf(e);t!==-1&&this._particleFields.splice(t,1)}registerParticleEmitter(e){this._particleEmitters.indexOf(e)===-1&&this._particleEmitters.push(e)}unregisterParticleEmitter(e){let t=this._particleEmitters.indexOf(e);t!==-1&&this._particleEmitters.splice(t,1)}_init3D(e){this.sceneSystem3D||=new e}_initPhysics(e){this.physicsSystem||=new hn(e)}_initPhysics3D(e){if(this.physicsSystem3D)return;let t=e===bn?new bn:new yn(e);this.physicsSystem3D=new gn(t)}sortCameras(){this.cameraList.sort((e,t)=>e.depth-t.depth),this.mainCamera=this._pickMainCamera()}bootComponentsForNode(e){let t=fn.prototype;for(let n of e._components.values())n._loaded||(n._loaded=!0,n.onLoad()),n.start!==t.start&&!n._started&&this._pendingComponentStart.push(n),n.update!==t.update&&this.scheduler.registerComponent(n)}registerComponents(e){this.scheduler.registerTarget(e)}_registerNodeSystems(e){for(let[,t]of e._components){let e=t.resolveSystem(this);e&&e.register(t)}}_unregisterNodeSystems(e){for(let[,t]of e._components){let e=t._activeSystem;e&&e.unregister(t)}}unregisterComponents(e){for(let[t,n]of e._components){let e=n._activeSystem;e&&e.unregister(n),this.scheduler.unregisterComponent(n)}this.scheduler.unregisterTarget(e)}reregisterComponent(e){if(!e._inPool)return;let t=e._activeSystem,n=e.resolveSystem(this);t!==n&&(t&&t.unregister(e),n&&n.register(e),this.markTopologyDirty(e.node))}registerNode(e){e._scene=this,this.registerComponents(e)}unregisterNode(e){e.activeInHierarchy&&e.onDisable(),this.unregisterComponents(e),e._scene=null}runPreRenderUpdate(e){this.layoutSystem.update(this),this.widgetSystem.update(this,e),this.spriteSystem.reconcileMaterials(),this.graphicsSystem.reconcileMaterials(),this.colorRectSystem.reconcileMaterials(),this.labelSystem.reconcileMaterials(),this.bitmapTextSystem.reconcileMaterials(),this.richTextSystem.reconcileMaterials(),this.labelSystem.reconcileSizes(),this.bitmapTextSystem.reconcileSizes(),this.graphicsSystem.reconcileSizes(),Mn.update(this,this.activeEntityCount),Nn.update(this)}addChild(e,t){this._rootNode.addChild(e,t)}removeChild(e,t){this._rootNode.removeChild(e,t)}removeAll(e){this._rootNode.removeAll(e)}},Pi=class{constructor(e){this.name=e,this._debugClipNodes=new Set}execute(e,t,n,r,i,a){}},Fi=class extends Pi{constructor(){super(`DebugPass`),this._sources=[]}register(e){this._sources.includes(e)||this._sources.push(e)}execute(e,t,n,r,i,a){let o=e.display.debugCtx;if(!o)return;o.clearRect(0,0,o.canvas.width,o.canvas.height);let s=!1;for(let e of this._sources)if(e._debugClipNodes?.size>0){s=!0;break}if(!s)return;let c=e.display,l=t.transformBuffer.f32,u=c.contentFrame,d=c.dpr,f=u.width*d*.5,p=u.height*d*.5,m=u.x*d,h=u.y*d,g=i,_=f*g[0],v=-p*g[1],y=f*g[2],b=-p*g[3],x=f*g[4]+m+f,S=-p*g[5]+h+p,C=V.FLOAT_STRIDE,w=V.WORLD_A;for(let e of this._sources)if(e._debugClipNodes?.size)for(let t of e._debugClipNodes){let e=t.hierarchyIndex;if(e===-1)continue;let n=e*C+w,r=l[n],i=l[n+1],a=l[n+2],s=l[n+3],c=l[n+4],u=l[n+5];o.save(),o.setTransform(_*r+y*i,v*r+b*i,_*a+y*s,v*a+b*s,_*c+y*u+x,v*c+b*u+S),t.clipContext?.drawDebug(o,t.width,t.height),o.restore()}}},Ii=class{constructor(){throw Error(`CanvasClearPass excluded from this build`)}},Li=class{constructor(){throw Error(`CanvasRenderPass excluded from this build`)}},Ri=class{constructor(){throw Error(`CanvasRenderContext excluded from this build`)}},zi=`#version 300 es
layout(location=0) in vec2 a_corner;
layout(location=1) in uint a_spriteIdx;

uniform highp sampler2D u_spriteData; // bound to TEXTURE3
uniform mat3 u_viewProj;
// Sprite-data texture is a 2D grid: u_entriesPerRow consecutive sprite entries
// per texture row (see WebGLInstanceBuffer._allocateSpriteData) — keeps the
// texture within gl.MAX_TEXTURE_SIZE even when the sprite count (one row per
// sprite in the old 1-column layout) would otherwise exceed it.
uniform int u_entriesPerRow;

out vec2 v_texCoord;
out vec4 v_color;
out vec2 v_worldPos;
out vec4 v_fill;
out vec2 v_corner;
flat out int v_texSlot;

void main() {
    int idx = int(a_spriteIdx);
    int row = idx / u_entriesPerRow;
    int colGroup = idx % u_entriesPerRow;
    vec4 r0 = texelFetch(u_spriteData, ivec2(colGroup * 6 + 0, row), 0); // wa, wb, wc, wd
    vec4 r1 = texelFetch(u_spriteData, ivec2(colGroup * 6 + 1, row), 0); // wtx, wty, lW, lH
    vec4 r2 = texelFetch(u_spriteData, ivec2(colGroup * 6 + 2, row), 0); // u0, v0, u1, v1
    vec4 r3 = texelFetch(u_spriteData, ivec2(colGroup * 6 + 3, row), 0); // r, g, b, a
    vec4 r4 = texelFetch(u_spriteData, ivec2(colGroup * 6 + 4, row), 0); // fillType, fillRange, pivotX, pivotY
    vec4 r5 = texelFetch(u_spriteData, ivec2(colGroup * 6 + 5, row), 0); // texSlot, unused×3
    float lx = a_corner.x * r1.z;
    float ly = a_corner.y * r1.w;
    float wx = r0.x * lx + r0.z * ly + r1.x;
    float wy = r0.y * lx + r0.w * ly + r1.y;
    vec3 clip = u_viewProj * vec3(wx, wy, 1.0);
    gl_Position = vec4(clip.xy, 0.0, 1.0);
    v_texCoord = vec2(mix(r2.x, r2.z, a_corner.x), mix(r2.y, r2.w, a_corner.y));
    v_color    = r3;
    v_worldPos = vec2(wx, wy);
    v_fill     = r4;
    v_corner   = a_corner;
    v_texSlot  = int(r5.x + 0.5);
}`,Bi=`#version 300 es
layout(location=0) in vec2 a_corner;
layout(location=1) in vec4 a_mat_ab;
layout(location=2) in vec4 a_mat_ef;
layout(location=3) in vec4 a_uv;
layout(location=4) in vec4 a_color;
layout(location=5) in vec4 a_fill;    // x=fillType+fillCenter(packed)  y=fillRange  z=fillPivotX  w=fillPivotY
layout(location=6) in float a_texSlot; // which bound texture unit to sample (multi-texture batching)

uniform mat3 u_viewProj;

out vec2 v_texCoord;
out vec4 v_color;
out vec2 v_worldPos;
out vec4 v_fill;
out vec2 v_corner;
flat out int v_texSlot;

void main() {
    float lx = a_corner.x * a_mat_ef.z;
    float ly = a_corner.y * a_mat_ef.w;
    float wx = a_mat_ab.x * lx + a_mat_ab.z * ly + a_mat_ef.x;
    float wy = a_mat_ab.y * lx + a_mat_ab.w * ly + a_mat_ef.y;
    vec3 clip = u_viewProj * vec3(wx, wy, 1.0);
    gl_Position = vec4(clip.xy, 0.0, 1.0);
    v_texCoord = vec2(mix(a_uv.x, a_uv.z, a_corner.x),
                      mix(a_uv.y, a_uv.w, a_corner.y));
    v_color  = a_color;
    v_worldPos = vec2(wx, wy);
    v_fill   = a_fill;
    v_corner = a_corner;
    v_texSlot = int(a_texSlot + 0.5);
}`,Vi=`#version 300 es
precision mediump float;

uniform sampler2D u_texture;  // texSlot 0
uniform sampler2D u_tex1;
uniform sampler2D u_tex2;
uniform sampler2D u_tex3;
uniform sampler2D u_tex4;
uniform sampler2D u_tex5;
uniform sampler2D u_tex6;
uniform sampler2D u_tex7;
uniform vec4 u_color;         // material base color — shared across all sprites using this material
uniform vec4 u_clipRect;      // world-space (minX, minY, maxX, maxY); (-1e9,-1e9,1e9,1e9) = no clip
uniform sampler2D u_maskTex;  // IMAGE clip mask (white 1×1 = no mask, bound to unit 1)
uniform vec4 u_maskRect;      // world-space AABB of the mask clip node
uniform float u_maskThreshold; // pixels with maskA < threshold become fully transparent (0 = off)
in vec2 v_texCoord;
in vec4 v_color;           // per-instance tint
in vec2 v_worldPos;
in vec4 v_fill;            // x=fillType+fillCenter(packed)  y=fillRange  z=fillPivotX  w=fillPivotY
in vec2 v_corner;          // 0..1 quad position (0,0=bottom-left 1,1=top-right in game Y-up space)
flat in int v_texSlot;     // which of u_texture/u_tex1../u_tex7 this instance samples
out vec4 fragColor;

void main() {
    // u_clipRect encoding:
    //   normal   (min,min,max,max): discard outside the rect
    //   inverted (max,max,min,min): x > z signals inversion → discard inside the rect
    //   no-clip  (-1e9,-1e9,1e9,1e9): x < -9e8 → never discard
    bool _clipInv = u_clipRect.x > u_clipRect.z;
    vec4 _cr = _clipInv ? u_clipRect.zwxy : u_clipRect;
    if (_cr.x > -9e8) {
        bool _out = v_worldPos.x < _cr.x || v_worldPos.x > _cr.z ||
                    v_worldPos.y < _cr.y || v_worldPos.y > _cr.w;
        if (_clipInv ? !_out : _out) discard;
    }

    // Filled sprite — discard fragments outside the fill region.
    // fill.x = fillType (0=H, 1=V, 2+frac=RADIAL packed with center).
    // fill.y = fillRange (0–1). fill.zw = pivot for RADIAL.
    // corner is 0–1 across the quad (x: left→right, y: bottom→top in game Y-up).
    if (v_fill.y < 1.0) {
        if (v_fill.x < 0.5) {                                    // HORIZONTAL: fill from left
            if (v_corner.x > v_fill.y) discard;
        } else if (v_fill.x < 1.5) {                             // VERTICAL: fill from bottom
            if (v_corner.y > v_fill.y) discard;
        } else {                                                   // RADIAL: arc sweep from pivot
            float fc = fract(v_fill.x);              // fillCenter decoded from packed x
            vec2 dir = v_corner - v_fill.zw;         // offset from pivot
            float angle = atan(-dir.y, dir.x);       // negate Y: game Y-up → screen Y-down
            float startA = fc * 6.28318 - 1.5708;
            float rel = mod(angle - startA + 6.28318, 6.28318);
            if (rel > v_fill.y * 6.28318) discard;
        }
    }

    float maskA = 1.0;
    if (u_maskRect.x > -9e8) {
        vec2 rawUV   = (v_worldPos - u_maskRect.xy) / (u_maskRect.zw - u_maskRect.xy);
        vec2 inBound = step(vec2(0.0), rawUV) * step(rawUV, vec2(1.0));
        maskA = texture(u_maskTex, clamp(rawUV, 0.0, 1.0)).a * inBound.x * inBound.y;
        maskA *= step(u_maskThreshold, maskA);
    }
    vec4 texColor;
    if (v_texSlot == 0) texColor = texture(u_texture, v_texCoord);
    else if (v_texSlot == 1) texColor = texture(u_tex1, v_texCoord);
    else if (v_texSlot == 2) texColor = texture(u_tex2, v_texCoord);
    else if (v_texSlot == 3) texColor = texture(u_tex3, v_texCoord);
    else if (v_texSlot == 4) texColor = texture(u_tex4, v_texCoord);
    else if (v_texSlot == 5) texColor = texture(u_tex5, v_texCoord);
    else if (v_texSlot == 6) texColor = texture(u_tex6, v_texCoord);
    else texColor = texture(u_tex7, v_texCoord);

    fragColor     = texColor * u_color * v_color;
    fragColor.a  *= maskA;
}`;function Hi(e,t,n){let r=Math.max(1,Math.min(n,Math.floor(e/t))),i=Math.ceil(n/r),a=n;return i>e&&(a=r*e,i=e),{entriesPerRow:r,rows:i,clampedCapacity:a}}var Ui=new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),Wi=H.FLOATS_PER_INSTANCE+1,Gi=Wi*4,Ki=H.FLOATS_PER_INSTANCE,qi=H.FLOATS_PER_INSTANCE,Ji=8,Yi=32,Xi=class{constructor(e,t,n){this.gl=e,this.ext=n,this.data=null,this._capacity=0,this._quadVbo=null,this._instanceVbo=null,this._vao=null,this._spriteDataTex=null,this._spriteDataCPU=null,this._entriesPerRow=1,this._maxTexSize=null,this._warnedCapacityClamp=!1,this._spriteIndexVbo=null,this._spriteIdxCPU=null,this._spriteVao=null,this._dirtyStarts=[],this._dirtyEnds=[],this._dirtyCount=0,this._dirtyCollapsed=!1,this._createQuadVBO(),this._allocate(t)}get vao(){return this._vao}get instanceVbo(){return this._instanceVbo}get spriteVao(){return this._spriteVao}get quadVbo(){return this._quadVbo}ensureCapacity(e){e<=this._capacity||this._allocate(Math.max(e,this._capacity*2))}upload(e){let t=this.gl,n=this.data;t.bindBuffer(t.ARRAY_BUFFER,this._instanceVbo),t.bufferSubData(t.ARRAY_BUFFER,0,n,0,e*Wi)}markDirty(e){if(this._dirtyCollapsed){e<this._dirtyStarts[0]&&(this._dirtyStarts[0]=e),e+1>this._dirtyEnds[0]&&(this._dirtyEnds[0]=e+1);return}let t=this._dirtyCount-1;if(t>=0&&e<this._dirtyStarts[t]){this._appendDirtyRange(e);return}if(t>=0&&e<=this._dirtyEnds[t]+Ji){e>=this._dirtyStarts[t]&&e+1>this._dirtyEnds[t]&&(this._dirtyEnds[t]=e+1);return}this._appendDirtyRange(e)}_appendDirtyRange(e){if(this._dirtyCount<Yi){let t=this._dirtyCount++;this._dirtyStarts[t]=e,this._dirtyEnds[t]=e+1;return}let t=e,n=e+1;for(let e=0;e<this._dirtyCount;e++)this._dirtyStarts[e]<t&&(t=this._dirtyStarts[e]),this._dirtyEnds[e]>n&&(n=this._dirtyEnds[e]);this._dirtyStarts[0]=t,this._dirtyEnds[0]=n,this._dirtyCount=1,this._dirtyCollapsed=!0}flushSpriteTex(){if(this._dirtyCount===0)return;let e=this.gl,t=this._spriteDataCPU;e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,this._spriteDataTex);for(let e=0;e<this._dirtyCount;e++)this._uploadSpriteEntryRange(t,this._dirtyStarts[e],this._dirtyEnds[e]);e.activeTexture(e.TEXTURE0),this._dirtyCount=0,this._dirtyCollapsed=!1}_uploadSpriteEntryRange(e,t,n){if(n<=t)return;let r=this.gl,i=this._entriesPerRow,a=t,o=Math.floor(a/i),s=a-o*i;if(s!==0){let t=Math.min(n,(o+1)*i),c=t-a;r.texSubImage2D(r.TEXTURE_2D,0,s*6,o,c*6,1,r.RGBA,r.FLOAT,e,a*24),a=t}let c=Math.floor((n-a)/i);if(c>0){let t=Math.floor(a/i);r.texSubImage2D(r.TEXTURE_2D,0,0,t,i*6,c,r.RGBA,r.FLOAT,e,a*24),a+=c*i}if(a<n){let t=Math.floor(a/i),o=n-a;r.texSubImage2D(r.TEXTURE_2D,0,0,t,o*6,1,r.RGBA,r.FLOAT,e,a*24)}}uploadSpriteIndex(e,t=0){let n=this.gl,r=this._spriteIdxCPU;n.bindBuffer(n.ARRAY_BUFFER,this._spriteIndexVbo),n.bufferSubData(n.ARRAY_BUFFER,0,r,t,e)}_createQuadVBO(){let e=this.gl;this._quadVbo=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this._quadVbo),e.bufferData(e.ARRAY_BUFFER,Ui,e.STATIC_DRAW)}_allocate(e){let t=this.gl;this._capacity=e,this.data=new Float32Array(e*Wi),this._instanceVbo||=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this._instanceVbo),t.bufferData(t.ARRAY_BUFFER,this.data.byteLength,t.DYNAMIC_DRAW),this._vao||(this._vao=t.createVertexArray(),t.bindVertexArray(this._vao),this._setupAttribs(),t.bindVertexArray(null)),this._allocateSpriteData(e)}_allocateSpriteData(e){let t=this.gl;this._maxTexSize??=t.getParameter(t.MAX_TEXTURE_SIZE);let n=this._maxTexSize,{entriesPerRow:r,rows:i,clampedCapacity:a}=Hi(n,6,e),o=i;a!==e&&(this._warnedCapacityClamp||=(console.warn(`[WebGLInstanceBuffer] Sprite capacity ${e} exceeds the VTF sprite-data texture's hard ceiling of ${a} entries (entriesPerRow=${r} × gl.MAX_TEXTURE_SIZE=${n}). Clamping to ${a} — sprites beyond this count will not render.`),!0),e=a,this._capacity=e),this._entriesPerRow=r,this._spriteDataCPU=new Float32Array(e*24);let s=t.getParameter(t.ACTIVE_TEXTURE);t.activeTexture(t.TEXTURE3),this._spriteDataTex||=t.createTexture(),t.bindTexture(t.TEXTURE_2D,this._spriteDataTex),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA32F,r*6,o,0,t.RGBA,t.FLOAT,null),t.activeTexture(s),this._spriteIdxCPU=new Uint32Array(e),this._spriteIndexVbo||=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,this._spriteIndexVbo),t.bufferData(t.ARRAY_BUFFER,e*4,t.DYNAMIC_DRAW),this._spriteVao||(this._spriteVao=t.createVertexArray(),t.bindVertexArray(this._spriteVao),this._setupSpriteAttribs(),t.bindVertexArray(null)),this._dirtyCount=0,this._dirtyCollapsed=!1}_setupAttribs(){let e=this.gl,t=Gi;e.bindBuffer(e.ARRAY_BUFFER,this._quadVbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,8,0),e.vertexAttribDivisor(0,0),e.bindBuffer(e.ARRAY_BUFFER,this._instanceVbo),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,t,0),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,t,16),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,t,32),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,t,48),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,t,64),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,1,e.FLOAT,!1,t,80),e.vertexAttribDivisor(6,1)}_setupSpriteAttribs(){let e=this.gl;e.bindBuffer(e.ARRAY_BUFFER,this._quadVbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,8,0),e.vertexAttribDivisor(0,0),e.bindBuffer(e.ARRAY_BUFFER,this._spriteIndexVbo),e.enableVertexAttribArray(1),e.vertexAttribIPointer(1,1,e.UNSIGNED_INT,4,0),e.vertexAttribDivisor(1,1)}},Zi=new Float32Array([-1e9,-1e9,1e9,1e9]),Qi=[`u_tex1`,`u_tex2`,`u_tex3`,`u_tex4`,`u_tex5`,`u_tex6`,`u_tex7`],$i=class{constructor(e){this.gl=e,this._programCache=[],this._uniformLocations=new Map,this._uniformLocationCache=new WeakMap,this._defaultVert=null,this._viewProjMat=new Float32Array(9),this._lastVp=new Float32Array(6).fill(NaN)}setDefaultVert(e){this._defaultVert=e}getProgram(e,t){let n=this._programCache[e.id];if(n)return n;let r=e.source?.glsl,i=r?.VERT??this._defaultVert,a=r?.FRAG,o=this._compileProgram(i,a,t),s=this._uniformLocations.get(o);return t(o),s?.uViewProj!=null&&this.gl.uniformMatrix3fv(s.uViewProj,!1,this._viewProjMat),s?.uClipRect!=null&&this.gl.uniform4fv(s.uClipRect,Zi),this._programCache[e.id]=o,o}setViewProj(e,t){let n=this._lastVp;if(n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3]&&n[4]===e[4]&&n[5]===e[5])return;n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5];let r=this._viewProjMat;r[0]=e[0],r[1]=e[1],r[2]=0,r[3]=e[2],r[4]=e[3],r[5]=0,r[6]=e[4],r[7]=e[5],r[8]=1;let i=this.gl;for(let[e,n]of this._uniformLocations)n.uViewProj!=null&&(t(e),i.uniformMatrix3fv(n.uViewProj,!1,r))}getUniformLocs(e){return this._uniformLocations.get(e)}getOrCacheUniformLoc(e,t){let n=this._uniformLocationCache.get(e);n||(n=new Map,this._uniformLocationCache.set(e,n));let r=n.get(t);return r===void 0&&(r=this.gl.getUniformLocation(e,t),n.set(t,r)),r}_compileProgram(e,t,n){let r=this.gl,i=this._compileShader(r.VERTEX_SHADER,e),a=this._compileShader(r.FRAGMENT_SHADER,t),o=r.createProgram();r.attachShader(o,i),r.attachShader(o,a),r.linkProgram(o),r.getProgramParameter(o,r.LINK_STATUS)||console.error(`[WebGLShaderCache] Program link error:`,r.getProgramInfoLog(o)),r.deleteShader(i),r.deleteShader(a),this._uniformLocations.set(o,{uTexture:r.getUniformLocation(o,`u_texture`),uViewProj:r.getUniformLocation(o,`u_viewProj`),uColor:r.getUniformLocation(o,`u_color`),uClipRect:r.getUniformLocation(o,`u_clipRect`),uMaskRect:r.getUniformLocation(o,`u_maskRect`),uMaskThreshold:r.getUniformLocation(o,`u_maskThreshold`),uEntriesPerRow:r.getUniformLocation(o,`u_entriesPerRow`)});let s=r.getUniformLocation(o,`u_maskTex`);s!=null&&(n(o),r.uniform1i(s,1));let c=r.getUniformLocation(o,`u_spriteData`);c!=null&&(n(o),r.uniform1i(c,3));for(let e=0;e<Qi.length;e++){let t=r.getUniformLocation(o,Qi[e]);t!=null&&(n(o),r.uniform1i(t,6+e))}return o}_compileShader(e,t){let n=this.gl,r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),n.getShaderParameter(r,n.COMPILE_STATUS)||console.error(`[WebGLShaderCache] Shader compile error:`,n.getShaderInfoLog(r)),r}},ea=class{constructor(e,t){this.gl=e,this.glCtx=t,this._textureCache=new Map,this._textureDims=new Map,this._texturesByID=[],this._texturesByID_nearest=[],this._bitmapCanvas=null,this._bitmapCtx=null}getTextureById(e,t=0){let n=$t.getSource(e);if(n instanceof cn)return n.glColorTex;let r=t?this._texturesByID_nearest:this._texturesByID,i=r[e];if(i)return i;if(!n)return null;let a=t?this._createFilteredTexture(n,1):this.getTexture(n);return r[e]=a,a}_createFilteredTexture(e,t){let n=this.gl,r=t?n.NEAREST:n.LINEAR,i=n.createTexture();this.glCtx._bindTexture2D(i),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);let a=e.constructor===ImageBitmap?this._bitmapToCanvas(e):e;return n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,a),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),i}getTexture(e){let t=this._textureCache.get(e);if(t)return t;let n=this.gl,r=n.createTexture();this.glCtx._bindTexture2D(r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);let i=e.constructor===ImageBitmap?this._bitmapToCanvas(e):e;return n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),this._textureCache.set(e,r),r}deleteTexture(e){let t=this._textureCache.get(e);t&&(this.gl.deleteTexture(t),this._textureCache.delete(e)),this._textureDims.delete(e)}syncTexture(e,t=!1){let n=this.gl,r=this._textureCache.get(e),i=!1;if(r||(r=n.createTexture(),this.glCtx._bindTexture2D(r),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),this._textureCache.set(e,r),t=!0,i=!0),t){this.glCtx._bindTexture2D(r);let t=e.constructor===ImageBitmap?this._bitmapToCanvas(e):e,a=t.width,o=t.height,s=this._textureDims.get(e);n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),!i&&s&&s.width===a&&s.height===o?n.texSubImage2D(n.TEXTURE_2D,0,0,0,n.RGBA,n.UNSIGNED_BYTE,t):(n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),this._textureDims.set(e,{width:a,height:o})),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1)}return r}_bitmapToCanvas(e){return this._bitmapCanvas?(this._bitmapCanvas.width=e.width,this._bitmapCanvas.height=e.height):(this._bitmapCanvas=new OffscreenCanvas(e.width,e.height),this._bitmapCtx=this._bitmapCanvas.getContext(`2d`)),this._bitmapCtx.drawImage(e,0,0),this._bitmapCanvas}},ta=class{draw(...e){}},na=class{setRegion(...e){}captureShared(...e){}captureIsolated(...e){}upload(...e){}},ra=`#version 300 es
layout(location=0) in vec2 a_position;
layout(location=1) in vec4 a_color;

uniform mat3 u_viewProj;

out vec4 v_color;
out vec2 v_worldPos;

void main() {
    vec3 clip = u_viewProj * vec3(a_position, 1.0);
    gl_Position = vec4(clip.xy, 0.0, 1.0);
    v_color = a_color;
    v_worldPos = a_position;
}`,ia=`#version 300 es
precision mediump float;

in  vec4 v_color;
in  vec2 v_worldPos;
out vec4 fragColor;

uniform vec4 u_tint;
uniform vec4 u_clipRect;      // world-space (minX, minY, maxX, maxY); (-1e9,-1e9,1e9,1e9) = no clip
uniform sampler2D u_maskTex;  // IMAGE clip mask (white 1×1 = no mask, bound to unit 1)
uniform vec4 u_maskRect;      // world-space AABB of the mask clip node
uniform float u_maskThreshold; // pixels with maskA < threshold become fully transparent (0 = off)

void main() {
    // Same u_clipRect encoding as SpriteShaderGlsl.FRAG — see its comment.
    bool _clipInv = u_clipRect.x > u_clipRect.z;
    vec4 _cr = _clipInv ? u_clipRect.zwxy : u_clipRect;
    if (_cr.x > -9e8) {
        bool _out = v_worldPos.x < _cr.x || v_worldPos.x > _cr.z ||
                    v_worldPos.y < _cr.y || v_worldPos.y > _cr.w;
        if (_clipInv ? !_out : _out) discard;
    }

    float maskA = 1.0;
    if (u_maskRect.x > -9e8) {
        vec2 rawUV   = (v_worldPos - u_maskRect.xy) / (u_maskRect.zw - u_maskRect.xy);
        vec2 inBound = step(vec2(0.0), rawUV) * step(rawUV, vec2(1.0));
        maskA = texture(u_maskTex, clamp(rawUV, 0.0, 1.0)).a * inBound.x * inBound.y;
        maskA *= step(u_maskThreshold, maskA);
    }

    fragColor = v_color * u_tint;
    fragColor.a *= maskA;
}`,aa=24,oa=new Float32Array([1,1,1,1]),sa=new Float32Array([-1e9,-1e9,1e9,1e9]),ca=new Float32Array([-1e9,-1e9,1e9,1e9]),la=class{constructor(){this.batchStateId=0,this.clipChain=null,this.members=[],this.offsets=[],this.vertCounts=[],this.totalVerts=0,this.cpu=new Float32Array,this.glBuf=null,this.glBytes=0,this.dirtyStarts=[],this.dirtyEnds=[],this.dirtyCount=0}},ua=class{constructor(){this.groups=[],this.lastMembers=[],this.lastBatchStateIds=[],this.lastClipChains=[],this.lastCount=0}},da=class{constructor(e,t){this.gl=e,this.glCtx=t,this._prog=null,this._vao=null,this._runs=[],this._runCount=0,pr(()=>{})}beginFrame(){this._runCount=0}endFrame(){let e=this.gl;for(let t=this._runCount;t<this._runs.length;t++)for(let n of this._runs[t].groups)n.glBuf&&e.deleteBuffer(n.glBuf);this._runs.length=this._runCount}pushRun(e,t,n,r,i,a,o,s,c){let l=this._runCount++,u=this._runs[l];u||(u=new ua,this._runs[l]=u),this._signatureMatches(u,e,t,n,r)?this._updateDirtyMembers(u,i,a,o):this._rebuildGroups(u,e,t,n,r,a,o),this._recordSignature(u,e,t,n,r),this._drawGroups(u,a,s,c)}_signatureMatches(e,t,n,r,i){if(i!==e.lastCount)return!1;let a=e.lastMembers,o=e.lastBatchStateIds,s=e.lastClipChains;for(let e=0;e<i;e++)if(t[e]!==a[e]||n[e]!==o[e]||r[e]!==s[e])return!1;return!0}_recordSignature(e,t,n,r,i){e.lastCount=i;for(let a=0;a<i;a++)e.lastMembers[a]=t[a],e.lastBatchStateIds[a]=n[a],e.lastClipChains[a]=r[a];e.lastMembers.length=i,e.lastBatchStateIds.length=i,e.lastClipChains.length=i}_rebuildGroups(e,t,n,r,i,a,o){let s=this.gl;for(let t of e.groups)t.glBuf&&s.deleteBuffer(t.glBuf);e.groups.length=0;let c=0;for(;c<i;){let s=n[c],l=r[c],u=new la;u.batchStateId=s,u.clipChain=l;let d=c,f=0;for(;d<i&&n[d]===s&&r[d]===l;){let e=t[d];u.members.push(e),u.offsets.push(f),u.vertCounts.push(e._vertCount),f+=e._vertCount,d++}u.totalVerts=f,u.cpu=new Float32Array(f*6);for(let e=0;e<u.members.length;e++)this._writeMember(u,e,u.members[e],a,o);this._markDirtyRange(u,0,f),e.groups.push(u),c=d}}_updateDirtyMembers(e,t,n,r){let i=t._instanceDirty;for(let t=0;t<e.groups.length;t++){let a=e.groups[t];a.dirtyCount=0;let o=!1;for(let e=0;e<a.members.length;e++){let t=a.members[e],s=t.hierarchyIndex;if(!(s<0||s>=i.length||!i[s])){if(t._vertCount!==a.vertCounts[e]){o=!0;break}this._writeMember(a,e,t,n,r),this._markDirtyRange(a,a.offsets[e],a.vertCounts[e])}}if(o){let e=0;for(let t=0;t<a.members.length;t++){a.offsets[t]=e;let n=a.members[t]._vertCount;a.vertCounts[t]=n,e+=n}a.totalVerts=e,a.cpu=new Float32Array(e*6);for(let e=0;e<a.members.length;e++)this._writeMember(a,e,a.members[e],n,r);a.dirtyCount=0,this._markDirtyRange(a,0,e)}}}_markDirtyRange(e,t,n){if(n<=0)return;let r=t+n,i=e.dirtyCount-1;if(i>=0&&t<=e.dirtyEnds[i]){r>e.dirtyEnds[i]&&(e.dirtyEnds[i]=r);return}let a=e.dirtyCount++;e.dirtyStarts[a]=t,e.dirtyEnds[a]=r}_writeMember(e,t,n,r,i){let a=n._verts,o=n._vertCount;if(!a||!o)return;let s=n.hierarchyIndex,c=s*V.FLOAT_STRIDE,l=r[c+V.WORLD_A],u=r[c+V.WORLD_B],d=r[c+V.WORLD_C],f=r[c+V.WORLD_D],p=r[c+V.WORLD_TX],m=r[c+V.WORLD_TY],h=i[s*W.FLOAT_STRIDE+W.WORLD_OPACITY],g=n._material._color,_=g[0],v=g[1],y=g[2],b=g[3]*h,x=e.offsets[t]*6,S=e.cpu;for(let e=0;e<o;e++){let t=e*6,n=a[t],r=a[t+1],i=x+t;S[i]=l*n+d*r+p,S[i+1]=u*n+f*r+m,S[i+2]=a[t+2]*_,S[i+3]=a[t+3]*v,S[i+4]=a[t+4]*y,S[i+5]=a[t+5]*b}}_drawGroups(e,t,n,r){let i=this.gl,a=this.glCtx;if(!e.groups.length)return;let o=this._getProgram();a._useProgram(o),this._vao||=i.createVertexArray(),i.bindVertexArray(this._vao),a._activeVAO=this._vao;let s=a._uniformLocationCache.get(o);s||(s=new Map,a._uniformLocationCache.set(o,s));let c=s.get(`u_tint`);c===void 0&&(c=i.getUniformLocation(o,`u_tint`),s.set(`u_tint`,c)),c!==null&&i.uniform4f(c,oa[0],oa[1],oa[2],oa[3]);let l=null,u=V.FLOAT_STRIDE;for(let s of e.groups){if(!s.totalVerts)continue;s.clipChain!==l&&(r._reconcileClip(l,s.clipChain,t,u,n,i),l=s.clipChain),a.uploadClipRect(o,r._activeClipRect);let e=a._whiteTex,c=r._activeMaskTexId>0?a.getTextureById(r._activeMaskTexId)??e:e;a.uploadMask(o,c,r._activeMaskRect,r._activeMaskThreshold),a.setBlend(s.members[0]._material);let d=s.totalVerts*aa;if(!s.glBuf||d>s.glBytes)s.glBuf&&i.deleteBuffer(s.glBuf),s.glBuf=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,s.glBuf),i.bufferData(i.ARRAY_BUFFER,s.cpu,i.DYNAMIC_DRAW,0,s.totalVerts*6),s.glBytes=d,s.dirtyCount=0;else{i.bindBuffer(i.ARRAY_BUFFER,s.glBuf);for(let e=0;e<s.dirtyCount;e++){let t=s.dirtyStarts[e],n=s.dirtyEnds[e];i.bufferSubData(i.ARRAY_BUFFER,t*aa,s.cpu,t*6,(n-t)*6)}s.dirtyCount=0}i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,aa,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,4,i.FLOAT,!1,aa,8),i.bindBuffer(i.ARRAY_BUFFER,null),i.drawArrays(i.TRIANGLES,0,s.totalVerts),Kt.recordDrawCall()}l!==null&&r._reconcileClip(l,null,t,u,n,i),i.bindVertexArray(a._vao),a._activeVAO=a._vao}_getProgram(){if(this._prog)return this._prog;let e=this.glCtx;this._prog=e._compileProgram(ra,ia);let t=e.gl,n=e._uniformLocations.get(this._prog);return e._useProgram(this._prog),n?.uViewProj!=null&&t.uniformMatrix3fv(n.uViewProj,!1,e._viewProjMat),n?.uClipRect!=null&&t.uniform4fv(n.uClipRect,sa),n?.uMaskRect!=null&&t.uniform4fv(n.uMaskRect,ca),n?.uMaskThreshold!=null&&t.uniform1f(n.uMaskThreshold,0),this._prog}},fa=`#version 300 es
layout(location=0) in vec2 a_position;
layout(location=1) in vec2 a_uv;
layout(location=2) in vec4 a_color;

uniform mat3 u_viewProj;

out vec2 v_uv;
out vec4 v_color;
out vec2 v_worldPos;

void main() {
    vec3 clip = u_viewProj * vec3(a_position, 1.0);
    gl_Position = vec4(clip.xy, 0.0, 1.0);
    v_uv = a_uv;
    v_color = a_color;
    v_worldPos = a_position;
}`,pa=`#version 300 es
precision mediump float;

in  vec2 v_uv;
in  vec4 v_color;
in  vec2 v_worldPos;
out vec4 fragColor;

uniform sampler2D u_tex;
uniform vec4 u_clipRect;      // world-space (minX, minY, maxX, maxY); (-1e9,-1e9,1e9,1e9) = no clip
uniform sampler2D u_maskTex;  // IMAGE clip mask (white 1×1 = no mask, bound to unit 1)
uniform vec4 u_maskRect;      // world-space AABB of the mask clip node
uniform float u_maskThreshold; // pixels with maskA < threshold become fully transparent (0 = off)

void main() {
    // Same u_clipRect encoding as SpriteShaderGlsl.FRAG — see its comment.
    bool _clipInv = u_clipRect.x > u_clipRect.z;
    vec4 _cr = _clipInv ? u_clipRect.zwxy : u_clipRect;
    if (_cr.x > -9e8) {
        bool _out = v_worldPos.x < _cr.x || v_worldPos.x > _cr.z ||
                    v_worldPos.y < _cr.y || v_worldPos.y > _cr.w;
        if (_clipInv ? !_out : _out) discard;
    }

    float maskA = 1.0;
    if (u_maskRect.x > -9e8) {
        vec2 rawUV   = (v_worldPos - u_maskRect.xy) / (u_maskRect.zw - u_maskRect.xy);
        vec2 inBound = step(vec2(0.0), rawUV) * step(rawUV, vec2(1.0));
        maskA = texture(u_maskTex, clamp(rawUV, 0.0, 1.0)).a * inBound.x * inBound.y;
        maskA *= step(u_maskThreshold, maskA);
    }

    fragColor = texture(u_tex, v_uv) * v_color;
    fragColor.a *= maskA;
}`,ma=8,ha=32,ga=new Float32Array([-1e9,-1e9,1e9,1e9]),_a=new Float32Array([-1e9,-1e9,1e9,1e9]),va=class{constructor(){this.page=null,this.batchStateId=0,this.clipChain=null,this.members=[],this.offsets=[],this.vertCounts=[],this.totalVerts=0,this.cpu=new Float32Array,this.glBuf=null,this.glBytes=0,this.dirtyStarts=[],this.dirtyEnds=[],this.dirtyCount=0}},ya=class{constructor(){this.groups=[],this.lastMembers=[],this.lastPages=[],this.lastBatchStateIds=[],this.lastClipChains=[],this.lastCount=0}},ba=class{constructor(e,t){this.gl=e,this.glCtx=t,this._prog=null,this._vao=null,this._texLoc=null,this._runs=[],this._runCount=0}beginFrame(){this._runCount=0}endFrame(){let e=this.gl;for(let t=this._runCount;t<this._runs.length;t++)for(let n of this._runs[t].groups)n.glBuf&&e.deleteBuffer(n.glBuf);this._runs.length=this._runCount}pushRun(e,t,n,r,i,a,o,s,c){let l=this._runCount++,u=this._runs[l];u||(u=new ya,this._runs[l]=u),this._signatureMatches(u,e,t,n,r,i)?this._updateDirtyMembers(u,a,o):this._rebuildGroups(u,e,t,n,r,i,o,a.renderBuffer.f32),this._recordSignature(u,e,t,n,r,i),this._drawGroups(u,o,s,c)}_signatureMatches(e,t,n,r,i,a){if(a!==e.lastCount)return!1;let o=e.lastMembers,s=e.lastPages,c=e.lastBatchStateIds,l=e.lastClipChains;for(let e=0;e<a;e++)if(t[e]!==o[e]||n[e]!==s[e]||r[e]!==c[e]||i[e]!==l[e])return!1;return!0}_recordSignature(e,t,n,r,i,a){e.lastCount=a;for(let o=0;o<a;o++)e.lastMembers[o]=t[o],e.lastPages[o]=n[o],e.lastBatchStateIds[o]=r[o],e.lastClipChains[o]=i[o];e.lastMembers.length=a,e.lastPages.length=a,e.lastBatchStateIds.length=a,e.lastClipChains.length=a}_rebuildGroups(e,t,n,r,i,a,o,s){let c=this.gl;for(let t of e.groups)t.glBuf&&c.deleteBuffer(t.glBuf);e.groups.length=0;let l=0;for(;l<a;){let c=n[l],u=r[l],d=i[l],f=new va;f.page=c,f.batchStateId=u,f.clipChain=d;let p=l,m=0;for(;p<a&&n[p]===c&&r[p]===u&&i[p]===d;){let e=t[p],n=this._memberVertCount(e,c);f.members.push(e),f.offsets.push(m),f.vertCounts.push(n),m+=n,p++}f.totalVerts=m,f.cpu=new Float32Array(m*ma);for(let e=0;e<f.members.length;e++)this._writeMember(f,e,f.members[e],o,s);this._markDirtyRange(f,0,m),e.groups.push(f),l=p}}_updateDirtyMembers(e,t,n){let r=t._instanceDirty,i=t.renderBuffer.f32;for(let t=0;t<e.groups.length;t++){let a=e.groups[t];a.dirtyCount=0;let o=!1;for(let e=0;e<a.members.length;e++){let t=a.members[e],s=t.hierarchyIndex;if(!(s<0||s>=r.length||!r[s])){if(t._dirty&&t.constructor._layoutFn?.(t),this._memberVertCount(t,a.page)!==a.vertCounts[e]){o=!0;break}this._writeMember(a,e,t,n,i),this._markDirtyRange(a,a.offsets[e],a.vertCounts[e])}}if(o){let e=0;for(let t=0;t<a.members.length;t++){a.offsets[t]=e;let n=this._memberVertCount(a.members[t],a.page);a.vertCounts[t]=n,e+=n}a.totalVerts=e,a.cpu=new Float32Array(e*ma);for(let e=0;e<a.members.length;e++)this._writeMember(a,e,a.members[e],n,i);a.dirtyCount=0,this._markDirtyRange(a,0,e)}}}_markDirtyRange(e,t,n){if(n<=0)return;let r=t+n,i=e.dirtyCount-1;if(i>=0&&t<=e.dirtyEnds[i]){r>e.dirtyEnds[i]&&(e.dirtyEnds[i]=r);return}let a=e.dirtyCount++;e.dirtyStarts[a]=t,e.dirtyEnds[a]=r}_memberVertCount(e,t){let n=e._glyphs;if(!n||!t)return 0;let r=0;for(let e=0;e<n.length;e++)n[e].page===t&&r++;return r*6}_writeMember(e,t,n,r,i){let a=n._glyphs;if(!a||!a.length)return;let o=n.hierarchyIndex,s=o*V.FLOAT_STRIDE,c=r[s+V.WORLD_A],l=r[s+V.WORLD_B],u=r[s+V.WORLD_C],d=r[s+V.WORLD_D],f=r[s+V.WORLD_TX],p=r[s+V.WORLD_TY],m=n._measuredH,h=n._tint,g=n._material._color,_=i[o*W.FLOAT_STRIDE+W.WORLD_OPACITY],v=h[0]*g[0],y=h[1]*g[1],b=h[2]*g[2],x=h[3]*g[3]*_,S=e.cpu,C=e.offsets[t];if(!e.page)return;let w=e.page;for(let e=0;e<a.length;e++){let t=a[e];if(t.page!==w)continue;let n=t.localX,r=m-t.localY-t.h,i=n,o=r,s=n+t.w,h=r+t.h,g=t.atlasX/w.naturalWidth,_=1-(t.atlasY+t.atlasH)/w.naturalHeight,T=(t.atlasX+t.atlasW)/w.naturalWidth,E=1-t.atlasY/w.naturalHeight;this._writeVert(S,C++,i,o,c,l,u,d,f,p,g,_,v,y,b,x),this._writeVert(S,C++,s,o,c,l,u,d,f,p,T,_,v,y,b,x),this._writeVert(S,C++,s,h,c,l,u,d,f,p,T,E,v,y,b,x),this._writeVert(S,C++,i,o,c,l,u,d,f,p,g,_,v,y,b,x),this._writeVert(S,C++,s,h,c,l,u,d,f,p,T,E,v,y,b,x),this._writeVert(S,C++,i,h,c,l,u,d,f,p,g,E,v,y,b,x)}}_writeVert(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=t*ma;e[g]=i*n+o*r+c,e[g+1]=a*n+s*r+l,e[g+2]=u,e[g+3]=d,e[g+4]=f,e[g+5]=p,e[g+6]=m,e[g+7]=h}_drawGroups(e,t,n,r){let i=this.gl,a=this.glCtx;if(!e.groups.length)return;let o=this._getProgram();a._useProgram(o),this._vao||=i.createVertexArray(),i.bindVertexArray(this._vao),a._activeVAO=this._vao;let s=null,c=V.FLOAT_STRIDE;for(let l of e.groups){if(!l.totalVerts)continue;l.clipChain!==s&&(r._reconcileClip(s,l.clipChain,t,c,n,i),s=l.clipChain),a.uploadClipRect(o,r._activeClipRect);let e=a._whiteTex,u=r._activeMaskTexId>0?a.getTextureById(r._activeMaskTexId)??e:e;a.uploadMask(o,u,r._activeMaskRect,r._activeMaskThreshold),a.setBlend(l.members[0]._material);let d=a.syncTexture(l.page,!1);a._activeTexture0(),a._bindTexture2D(d);let f=l.totalVerts*ha;if(!l.glBuf||f>l.glBytes)l.glBuf&&i.deleteBuffer(l.glBuf),l.glBuf=i.createBuffer(),i.bindBuffer(i.ARRAY_BUFFER,l.glBuf),i.bufferData(i.ARRAY_BUFFER,l.cpu,i.DYNAMIC_DRAW,0,l.totalVerts*ma),l.glBytes=f,l.dirtyCount=0;else{i.bindBuffer(i.ARRAY_BUFFER,l.glBuf);for(let e=0;e<l.dirtyCount;e++){let t=l.dirtyStarts[e],n=l.dirtyEnds[e];i.bufferSubData(i.ARRAY_BUFFER,t*ha,l.cpu,t*ma,(n-t)*ma)}l.dirtyCount=0}i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,ha,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,ha,8),i.enableVertexAttribArray(2),i.vertexAttribPointer(2,4,i.FLOAT,!1,ha,16),i.bindBuffer(i.ARRAY_BUFFER,null),i.drawArrays(i.TRIANGLES,0,l.totalVerts),Kt.recordDrawCall()}s!==null&&r._reconcileClip(s,null,t,c,n,i),i.bindVertexArray(a._vao),a._activeVAO=a._vao}_getProgram(){if(this._prog)return this._prog;let e=this.glCtx;this._prog=e._compileProgram(fa,pa);let t=e.gl;e._useProgram(this._prog);let n=e._uniformLocations.get(this._prog);return n?.uViewProj!=null&&t.uniformMatrix3fv(n.uViewProj,!1,e._viewProjMat),n?.uClipRect!=null&&t.uniform4fv(n.uClipRect,ga),n?.uMaskRect!=null&&t.uniform4fv(n.uMaskRect,_a),n?.uMaskThreshold!=null&&t.uniform1f(n.uMaskThreshold,0),this._texLoc=t.getUniformLocation(this._prog,`u_tex`),this._texLoc!==null&&t.uniform1i(this._texLoc,0),this._prog}},xa=new Float32Array([-1e9,-1e9,1e9,1e9]),Sa=class{constructor(e,t){this.gl=e,this.display=t,this._activeProgram=null,this._activeTexture=null,this._activeMaskTex=null,this._activeBlendSrcRGB=null,this._activeBlendDstRGB=null,this._activeBlendSrcA=null,this._activeBlendDstA=null,this._activeBlendEq=null,this._activeVAO=null,this._activeTexUnit=e.TEXTURE0,this._whiteTex=null,this._programs={},this._vtfProgramCache=[],this._activeDataTex=null,this.numTexSlots=1,this._activeTexSlots=[],this._defaultSpriteShaderProgram=null,this._useProgramCb=this._useProgram.bind(this),this._init()}get _instanceData(){return this.instBuf.data}get _extBaseInstance(){return this.instBuf.ext}get _capacity(){return this.instBuf._capacity}get _vao(){return this.instBuf.vao}get _viewProjMat(){return this.shaders._viewProjMat}get _uniformLocations(){return this.shaders._uniformLocations}get _uniformLocationCache(){return this.shaders._uniformLocationCache}_invalidateStateCache(){this._activeProgram=null,this._activeTexture=null,this._activeMaskTex=null,this._activeBlendSrcRGB=null,this._activeBlendDstRGB=null,this._activeBlendSrcA=null,this._activeBlendDstA=null,this._activeBlendEq=null,this._activeDataTex=null,this._activeVAO=null,this._activeTexUnit=null,this._activeTexSlots.fill(null)}_init(){let e=this.gl;e.enable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),this._whiteTex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this._whiteTex),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([255,255,255,255])),this._activeTexture=this._whiteTex,this.shaders=new $i(e);let t=Yt.get(`sprite`),n=Yt.get(`color`);t||console.error(`[WebGLContext] Built-in shader "sprite" not registered.`),n||console.error(`[WebGLContext] Built-in shader "color" not registered.`),this._defaultSpriteShaderProgram=t;let r=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),i=Math.max(0,Math.min(7,r-6));this.numTexSlots=1+i,this._activeTexSlots=Array(i).fill(null);let a=this._useProgramCb;this.shaders.setDefaultVert(t?.source?.glsl?.VERT??null),this._programs.sprite=this.shaders.getProgram(t,a),this._programs.rect=this.shaders.getProgram(n,a);let o=this.shaders._compileProgram(zi,Vi,a);this._programs.spriteVtf=o;let s=this.shaders.getUniformLocs(o);this._useProgram(o),s?.uViewProj!=null&&e.uniformMatrix3fv(s.uViewProj,!1,this.shaders._viewProjMat),s?.uClipRect!=null&&e.uniform4fv(s.uClipRect,xa),t&&(this._vtfProgramCache[t.id]=o),this.textures=new ea(e,this),this.stencil=new ta(e,this),this.grabPass=new na(e,this),this.tessellation=new da(e,this),this.bitmapTextBatch=new ba(e,this);let c=e.getExtension(`WEBGL_draw_instanced_base_vertex_base_instance`)??null;this.instBuf=new Xi(e,1024,c)}_compileShader(e,t){return this.shaders._compileShader(e,t)}_compileProgram(e,t){return this.shaders._compileProgram(e,t,this._useProgramCb)}getProgram(e){return this.shaders.getProgram(e,this._useProgramCb)}_useProgram(e){this._activeProgram!==e&&(this.gl.useProgram(e),this._activeProgram=e)}_bindTexture2D(e){this._activeTexture!==e&&(this.gl.bindTexture(this.gl.TEXTURE_2D,e),this._activeTexture=e)}invalidateTextureSlot(e){if(!e)return;let t=this.gl;this._activeTexture===e&&(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),this._activeTexture=null);let n=this._activeTexSlots;for(let r=0;r<n.length;r++)n[r]===e&&(t.activeTexture(t.TEXTURE0+6+r),t.bindTexture(t.TEXTURE_2D,null),n[r]=null);t.activeTexture(t.TEXTURE0)}_bindVAO(e){this._activeVAO!==e&&(this.gl.bindVertexArray(e),this._activeVAO=e)}_activeTexture0(){let e=this.gl;this._activeTexUnit!==e.TEXTURE0&&(e.activeTexture(e.TEXTURE0),this._activeTexUnit=e.TEXTURE0)}isMultiTexEligible(e){return!e||e.shader===this._defaultSpriteShaderProgram}bindExtraTexSlots(e,t){if(t===0)return;let n=this.gl,r=this._activeTexSlots,i=Math.min(t,r.length);for(let t=0;t<i;t++){let i=e[t]??this._whiteTex;r[t]!==i&&(n.activeTexture(n.TEXTURE0+6+t),n.bindTexture(n.TEXTURE_2D,i),r[t]=i)}n.activeTexture(n.TEXTURE0),this._activeTexUnit=n.TEXTURE0}setBlend(e){let t=gt[e.blendSrcColor],n=gt[e.blendDstColor],r=gt[e.blendSrcAlpha],i=gt[e.blendDstAlpha],a=_t[e.blendEquation];(this._activeBlendSrcRGB!==t||this._activeBlendDstRGB!==n||this._activeBlendSrcA!==r||this._activeBlendDstA!==i||this._activeBlendEq!==a)&&(this.gl.blendFuncSeparate(t,n,r,i),this.gl.blendEquationSeparate(a,a),this._activeBlendSrcRGB=t,this._activeBlendDstRGB=n,this._activeBlendSrcA=r,this._activeBlendDstA=i,this._activeBlendEq=a)}setViewProj(e){this.shaders.setViewProj(e,this._useProgramCb)}getTextureById(e,t=0){return this.textures.getTextureById(e,t)}deleteTexture(e){return this.textures.deleteTexture(e)}syncTexture(e,t){return this.textures.syncTexture(e,t)}drawStencilGeometry(e){this.stencil.draw(e)}setGrabRegion(e,t,n,r){this.grabPass.setRegion(e,t,n,r)}captureSharedGrab(){this.grabPass.captureShared()}captureIsolatedGrab(){this.grabPass.captureIsolated()}uploadGrabTex(e,t){this.grabPass.upload(e,t)}ensureCapacity(e){this.instBuf.ensureCapacity(e)}uploadInstances(e){this.instBuf.upload(e)}drawBatch(e,t,n,r){if(e===0)return;let i=this.gl,a=this.instBuf,o=this.shaders;if(this._useProgram(t),this._bindVAO(a.vao),n){this._activeTexture0(),this._bindTexture2D(n);let e=o.getUniformLocs(t)?.uTexture;e!=null&&i.uniform1i(e,0)}a.ext.drawArraysInstancedBaseInstanceWEBGL(i.TRIANGLES,0,6,e,r),Kt.recordDrawCall()}getVtfProgram(e){let t=this._vtfProgramCache[e.id];if(t)return t;let n=this.shaders,r=e.source?.glsl,i=n._compileProgram(zi,r?.FRAG,this._useProgramCb),a=n.getUniformLocs(i);return this._useProgram(i),a?.uViewProj!=null&&this.gl.uniformMatrix3fv(a.uViewProj,!1,n._viewProjMat),a?.uClipRect!=null&&this.gl.uniform4fv(a.uClipRect,xa),this._vtfProgramCache[e.id]=i,i}drawVtfBatch(e,t,n,r){if(e===0)return;let i=this.gl,a=this.instBuf,o=this.shaders;this._useProgram(t);let s=a._spriteDataTex;this._activeDataTex!==s&&(i.activeTexture(i.TEXTURE3),i.bindTexture(i.TEXTURE_2D,s),i.activeTexture(i.TEXTURE0),this._activeTexUnit=i.TEXTURE0,this._activeDataTex=s),this._activeTexture0(),this._bindTexture2D(n??this._whiteTex);let c=o.getUniformLocs(t);c?.uTexture!=null&&i.uniform1i(c.uTexture,0),c?.uEntriesPerRow!=null&&i.uniform1i(c.uEntriesPerRow,a._entriesPerRow),this._bindVAO(a.spriteVao),r!==void 0&&a.ext?a.ext.drawArraysInstancedBaseInstanceWEBGL(i.TRIANGLES,0,6,e,r):i.drawArraysInstanced(i.TRIANGLES,0,6,e),Kt.recordDrawCall()}flush(e,t,n,r){if(t===0)return;let i=this.gl,a=this.instBuf,o=this.shaders;if(i.bindBuffer(i.ARRAY_BUFFER,a.instanceVbo),i.bufferSubData(i.ARRAY_BUFFER,0,e,0,t*Wi),this._useProgram(n),this._bindVAO(a.vao),r){this._activeTexture0(),this._bindTexture2D(r);let e=o.getUniformLocs(n)?.uTexture;e!=null&&i.uniform1i(e,0)}i.drawArraysInstanced(i.TRIANGLES,0,6,t),Kt.recordDrawCall()}uploadUniforms(e,t){let n=this.gl,r=this.shaders;this._useProgram(e);for(let i in t){let a=r.getOrCacheUniformLoc(e,i);if(a===null)continue;let o=t[i];typeof o==`number`?n.uniform1f(a,o):o!=null&&typeof o.x==`number`&&typeof o.y==`number`?typeof o.z==`number`?n.uniform3f(a,o.x,o.y,o.z):n.uniform2f(a,o.x,o.y):o?.length===2?n.uniform2fv(a,o):o?.length===3?n.uniform3fv(a,o):o?.length===4?n.uniform4fv(a,o):o?.length===9?n.uniformMatrix3fv(a,!1,o):o?.length===16&&n.uniformMatrix4fv(a,!1,o)}}uploadMaterialColor(e,t){let n=this.shaders.getUniformLocs(e);n?.uColor!=null&&(this._useProgram(e),this.gl.uniform4fv(n.uColor,t))}uploadClipRect(e,t){let n=this.shaders.getUniformLocs(e);n?.uClipRect!=null&&(this._useProgram(e),this.gl.uniform4fv(n.uClipRect,t))}uploadMask(e,t,n,r=0){let i=this.gl;this._activeMaskTex!==t&&(i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,t),i.activeTexture(i.TEXTURE0),this._activeTexUnit=i.TEXTURE0,this._activeMaskTex=t);let a=this.shaders.getUniformLocs(e);a?.uMaskRect!=null&&(this._useProgram(e),i.uniform4fv(a.uMaskRect,n),a.uMaskThreshold!=null&&i.uniform1f(a.uMaskThreshold,r))}initSceneTexture(e){let t=this.gl;e.glFBO&&(t.deleteFramebuffer(e.glFBO),t.deleteTexture(e.glColorTex),t.deleteRenderbuffer(e.glDepthStencilRBO)),e.glColorTex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,e.glColorTex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,e.width,e.height,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),e.glDepthStencilRBO=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,e.glDepthStencilRBO),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,e.width,e.height),e.glFBO=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,e.glFBO),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e.glColorTex,0),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,e.glDepthStencilRBO),t.bindFramebuffer(t.FRAMEBUFFER,null),this._activeTexture=null}resize(e,t){this.gl.viewport(0,0,e,t)}createPersistentRenderTarget(e,t){let n=new cn(e,t);return this.initSceneTexture(n),n}},Ca=class extends Pi{skipRenderQueue=!0;constructor(e){super(`WebGLClearPass`),this.glCtx=e}execute(e,t,n,r,i,a){if(!n.clearFlags)return;let o=this.glCtx.gl,s=e.display.framebufferWidth,c=e.display.framebufferHeight,l=n.renderTarget??e.renderPipeline?._sceneTexture,u=l&&(n.renderTarget||n.hasPostProcess);u?(l.glFBO||this.glCtx.initSceneTexture(l),o.bindFramebuffer(o.FRAMEBUFFER,l.glFBO)):o.bindFramebuffer(o.FRAMEBUFFER,null);let d,f,p,m;if(u)d=0,f=0,p=l.width,m=l.height;else{let e=isFinite(a.x)?a.x:0,t=isFinite(a.y)?a.y:0,n=isFinite(a.width)&&a.width>0?a.width:s,r=isFinite(a.height)&&a.height>0?a.height:c,i=Math.max(0,Math.round(e)),o=Math.max(0,Math.round(t)),l=Math.max(1,Math.min(Math.round(n),s-i)),u=Math.max(1,Math.min(Math.round(r),c-o));d=i,f=c-o-u,p=l,m=u}o.enable(o.SCISSOR_TEST),o.scissor(d,f,p,m),o.viewport(d,f,p,m);let h=n._backgroundColorF32;o.clearColor(h[0],h[1],h[2],h[3]),o.clear(o.COLOR_BUFFER_BIT),o.disable(o.SCISSOR_TEST)}},wa=class{constructor(){this._cache=new WeakMap}isStale(e,t,n){let r=t._topologyGeneration,i=t._anyInstanceDirty;t._anyInstanceDirty=!1;let a=lr(),o=an._frameVersion,s=this._cache.get(e);return!s||s.gen!==r||i||s.animGen!==a||s.matVer!==o||s.vp0!==n[0]||s.vp1!==n[1]||s.vp2!==n[2]||s.vp3!==n[3]||s.vp4!==n[4]||s.vp5!==n[5]}markFresh(e,t,n){let r=this._cache.get(e);r||(r={gen:0,animGen:0,matVer:0,vp0:0,vp1:0,vp2:0,vp3:0,vp4:0,vp5:0},this._cache.set(e,r)),r.gen=t._topologyGeneration,r.animGen=lr(),r.matVer=an._frameVersion,r.vp0=n[0],r.vp1=n[1],r.vp2=n[2],r.vp3=n[3],r.vp4=n[4],r.vp5=n[5]}},Ta=new Float32Array([1,1,1,1]),Ea=class{constructor(e){this.glCtx=e,this._batchPool=[],this._batches=[],this._batchIdx=0,this._fpIPtr=0,this._fpBatchStart=0,this._fpBatchTex=null,this._fpBatchMat=null,this._fpBatchClipChain=null,this._fpLastBatchStateId=-1,this._fpExtraTexIds=new Int32Array(7).fill(-1),this._fpExtraWebGLTexs=Array(7).fill(null),this._fpExtraCount=0,this._fpBatchEligible=!1,this._cacheGate=new wa,this._fpLastTotalVisible=0}_recordBatch(e,t,n,r){let i=this._fpIPtr-this._fpBatchStart;if(i>0){let e=this._batchPool,t=e[this._batchIdx];t||(t={extraTextures:Array(7).fill(null)},e[this._batchIdx]=t),t.start=this._fpBatchStart,t.count=i,t.tex=this._fpBatchTex,t.material=this._fpBatchMat,t.clipChain=this._fpBatchClipChain;let n=this._fpExtraCount;t.extraCount=n;for(let e=0;e<n;e++)t.extraTextures[e]=this._fpExtraWebGLTexs[e];this._batches.push(t),this._batchIdx++}this._fpBatchStart=this._fpIPtr,this._fpBatchTex=e,this._fpBatchMat=t,this._fpBatchClipChain=n??null,this._fpLastBatchStateId=r,this._fpExtraTexIds.fill(-1),this._fpExtraWebGLTexs.fill(null),this._fpExtraCount=0}render(e,t,n,r,i){let a=this.glCtx,o=a.gl,s=t.cullingMask,c=a.instBuf;if(!this._cacheGate.isStale(t,e,n)){c.flushSpriteTex();let s=this._fpLastTotalVisible;if(s===0)return;let l=e.transformBuffer.f32,u=V.FLOAT_STRIDE,d=r?e._clipChainsByIndex:null,f=a._extBaseInstance;f&&c.uploadSpriteIndex(s),this._drawPhase2(t,n,r,i,a,o,l,u,d,s,f,c);return}let l=e.transformBuffer.f32,u=e.renderBuffer.i32,d=e.renderBuffer.f32,f=e._renderListStructure.segments,p=W.INT_STRIDE,m=W.FLOAT_STRIDE,h=W.FLAGS,g=W.LAYER,_=W.VISIBLE,v=W.CULLED,y=W.WORLD_OPACITY,b=W.LW,x=W.LH,S=W.U0,C=W.V0,w=W.U1,T=W.V1,E=W.TINT_R,D=W.TINT_G,O=W.TINT_B,ee=W.TINT_A,te=W.FILL_RANGE,k=W.FILL_TYPE,ne=W.FILL_CENTER,A=W.FILL_PIVOT_X,re=W.FILL_PIVOT_Y,ie=V.FLOAT_STRIDE,ae=V.WORLD_A,oe=V.WORLD_B,se=V.WORLD_C,j=V.WORLD_D,ce=V.WORLD_TX,le=V.WORLD_TY,ue=V.WIDTH,de=V.HEIGHT,fe=e._instanceDirty,pe=a._extBaseInstance,me=r?e._clipChainsByIndex:null,he=this._batches;he.length=0,this._batchIdx=0,this._fpBatchStart=0,this._fpBatchTex=null,this._fpBatchMat=null,this._fpBatchClipChain=null,this._fpLastBatchStateId=-1,this._fpExtraTexIds.fill(-1),this._fpExtraWebGLTexs.fill(null),this._fpExtraCount=0,this._fpBatchEligible=!1,this._fpIPtr=0;let ge=-1,M=null,_e=null,ve=a.numTexSlots,N=a.instBuf,P=N._spriteDataCPU,F=N._spriteIdxCPU;for(let e=0;e<f.length;e++){let t=f[e].items;for(let e=0;e<t.length;e++){let n=t[e],r=n._listType===1,i=n.hierarchyIndex;if(!n.enabled||!r&&(!n._textureId||!n._material)){fe[i]=1,n._dirty=0;continue}let o=me?me[i]??null:null,c=n._material,f=r?c?c._batchStateId:0:n._batchStateId,pe=r?-1:n._textureId,he=r?0:n._filterMode,ye=0;if(o!==_e||f!==this._fpLastBatchStateId)ge=pe,_e=o,M=r?null:pe?a.getTextureById(pe,he):null,this._recordBatch(M,c,o,f),this._fpBatchEligible=!r&&a.isMultiTexEligible(c);else if(pe!==ge){if(this._fpBatchEligible){let e=-1;for(let t=0;t<this._fpExtraCount;t++)if(this._fpExtraTexIds[t]===pe){e=t;break}e===-1?this._fpExtraCount<ve-1?(this._fpExtraTexIds[this._fpExtraCount]=pe,this._fpExtraWebGLTexs[this._fpExtraCount]=pe?a.getTextureById(pe,he):null,ye=this._fpExtraCount+1,this._fpExtraCount++):(ge=pe,_e=o,M=r?null:pe?a.getTextureById(pe,he):null,this._recordBatch(M,c,o,f),this._fpBatchEligible=!r&&a.isMultiTexEligible(c)):ye=e+1}else ge=pe,_e=o,M=r?null:pe?a.getTextureById(pe,he):null,this._recordBatch(M,c,o,f),this._fpBatchEligible=!r&&a.isMultiTexEligible(c)}F[this._fpIPtr++]=i;let I=i*24;if(P[I+qi]!==ye&&(P[I+qi]=ye,N.markDirty(i)),!fe[i]&&!n._dirty)continue;fe[i]=0,n._dirty=0;let be=i*p,xe=u[be+h],Se=!!(xe&_)&&!(xe&v)&&!!(u[be+g]&s),Ce=i*m,we=Se?d[Ce+y]:0,Te=i*ie;if(P[I+H.WA]=l[Te+ae],P[I+H.WB]=l[Te+oe],P[I+H.WC]=l[Te+se],P[I+H.WD]=l[Te+j],P[I+H.WTX]=l[Te+ce],P[I+H.WTY]=l[Te+le],r){let e=n._colorF32,t=c?c._color:Ta;P[I+H.LW]=l[Te+ue],P[I+H.LH]=l[Te+de],P[I+H.U0]=0,P[I+H.V0]=0,P[I+H.U1]=1,P[I+H.V1]=1,P[I+H.CR]=e[0]*t[0],P[I+H.CG]=e[1]*t[1],P[I+H.CB]=e[2]*t[2],P[I+H.CA]=e[3]*t[3]*we,P[I+H.FILL_TYPE]=0,P[I+H.FILL_RANGE]=1,P[I+H.FILL_PIVOT_X]=0,P[I+H.FILL_PIVOT_Y]=0,N.markDirty(i);continue}let Ee=d[Ce+k],L=d[Ce+te];P[I+H.LW]=d[Ce+b],P[I+H.LH]=d[Ce+x],P[I+H.U0]=d[Ce+S],P[I+H.V0]=d[Ce+C],P[I+H.U1]=d[Ce+w],P[I+H.V1]=d[Ce+T],P[I+H.CR]=d[Ce+E],P[I+H.CG]=d[Ce+D],P[I+H.CB]=d[Ce+O],P[I+H.CA]=d[Ce+ee]*we,Ee===2?(P[I+H.FILL_TYPE]=2+d[Ce+ne],P[I+H.FILL_RANGE]=L,P[I+H.FILL_PIVOT_X]=d[Ce+A],P[I+H.FILL_PIVOT_Y]=d[Ce+re]):(P[I+H.FILL_TYPE]=Ee,P[I+H.FILL_RANGE]=L,P[I+H.FILL_PIVOT_X]=0,P[I+H.FILL_PIVOT_Y]=0),N.markDirty(i)}}this._recordBatch(null,null,null,-1);let ye=this._fpIPtr;this._fpLastTotalVisible=ye,this._cacheGate.markFresh(t,e,n),ye!==0&&(N.flushSpriteTex(),pe&&N.uploadSpriteIndex(ye),this._drawPhase2(t,n,r,i,a,o,l,ie,me,ye,pe,N))}_drawPhase2(e,t,n,r,i,a,o,s,c,l,u,d){let f=this._batches,p=!1,m=null;for(let e=0;e<f.length;e++){let n=f[e];c&&n.clipChain!==m&&(r._reconcileClip(m,n.clipChain,o,s,t,a),m=n.clipChain);let l=n.material,h=l.shader,g=l.grabPass;g===en.SHARED?(p||=(i.captureSharedGrab(),!0),i.uploadGrabTex(i.getVtfProgram(h),!1)):g===en.ISOLATED&&(i.captureIsolatedGrab(),i.uploadGrabTex(i.getVtfProgram(h),!0)),i.setBlend(l);let _=i.getVtfProgram(h);i.uploadMaterialColor(_,Ta),l._uniformCount>0&&i.uploadUniforms(_,l.uniforms),i.uploadClipRect(_,r._activeClipRect);let v=i._whiteTex,y=r._activeMaskTexId>0?i.getTextureById(r._activeMaskTexId)??v:v;i.uploadMask(_,y,r._activeMaskRect,r._activeMaskThreshold),i.bindExtraTexSlots(n.extraTextures,n.extraCount),u?i.drawVtfBatch(n.count,_,n.tex??v,n.start):(d.uploadSpriteIndex(n.count,n.start),i.drawVtfBatch(n.count,_,n.tex??v))}c&&(m?.length??0)>0&&r._reconcileClip(m,null,o,s,t,a)}},Da=class extends fn{},Oa=new Float32Array([1,1,1,1]),ka={blendSrcColor:`src-alpha`,blendDstColor:`one-minus-src-alpha`,blendSrcAlpha:`one`,blendDstAlpha:`one-minus-src-alpha`,blendEquation:`add`},Aa=class{constructor(e){this.glCtx=e,this._textBitmapMap=new Map,this._textSourceRefs=new Map,this._scale9BitmapMap=new Map,this._drawBitmapMap=new Map,tr(e=>{let t=this._textBitmapMap.get(e);t&&this._releaseTextSource(t),this._textBitmapMap.delete(e)}),Un(t=>{let n=this._scale9BitmapMap.get(t);n&&(e.deleteTexture(n),this._scale9BitmapMap.delete(t))}),hr(t=>{let n=this._drawBitmapMap.get(t);n&&(e.deleteTexture(n),this._drawBitmapMap.delete(t))}),this._gpId=null,this._gpRp=null,this._gpViewProj=null,this._gpGlVP=null,this._gpGl=null,this._gpWhiteTex=null,this._gpTf=null,this._gpRf32=null,this._gpClipChains=null,this._gpSharedGrabCaptured=!1,this._gpIPtr=0,this._gpBatchCount=0,this._gpBatchTex=null,this._gpBatchMat=null,this._gpLastClipChain=null,this._gpLastSpriteTexId=-1,this._gpLastSpriteFilterMode=-1,this._gpLastSpriteTex=null,this._gpExtraWebGLTexs=Array(7).fill(null),this._gpExtraCount=0,this._gpBatchEligible=!1,this._gpBatchOpen=!1,this._gpBatchKey=NaN}_trackTextSource(e,t){let n=this._textBitmapMap.get(e);return n!==t&&(n&&this._releaseTextSource(n),this._textBitmapMap.set(e,t),this._textSourceRefs.set(t,(this._textSourceRefs.get(t)??0)+1),!0)}_releaseTextSource(e){let t=(this._textSourceRefs.get(e)??1)-1;if(t>0){this._textSourceRefs.set(e,t);return}this._textSourceRefs.delete(e),this.glCtx.deleteTexture(e)}_flushBatch(e,t){if(this._gpBatchCount===0)return;let n=this.glCtx,r=this._gpRp,i=n._programs.sprite;t?n.setBlend(t):n.setBlend(ka);let a=t?n.getProgram(t.shader):i;if(t){let e=t.grabPass;e===en.SHARED?(this._gpSharedGrabCaptured||=(n.captureSharedGrab(),!0),n.uploadGrabTex(a,!1)):e===en.ISOLATED&&(n.captureIsolatedGrab(),n.uploadGrabTex(a,!0))}if(t){let e=a===i?Oa:t._color;n.uploadMaterialColor(a,e),t._uniformCount>0&&n.uploadUniforms(a,t.uniforms)}else n.uploadMaterialColor(a,Oa);n.uploadClipRect(a,r._activeClipRect);let o=n._whiteTex,s=r._activeMaskTexId>0?n.getTextureById(r._activeMaskTexId)??o:o;n.uploadMask(a,s,r._activeMaskRect,r._activeMaskThreshold),n.bindExtraTexSlots(this._gpExtraWebGLTexs,this._gpExtraCount),n.flush(this._gpId,this._gpBatchCount,a,e??o),this._gpIPtr=0,this._gpBatchCount=0}_matBatchKey(e){return e?e._batchStateId:-1}_assignTexSlot(e,t){let n=this._matBatchKey(t);if(this._gpBatchOpen&&n===this._gpBatchKey){if(e===this._gpBatchTex)return 0;if(this._gpBatchEligible){for(let t=0;t<this._gpExtraCount;t++)if(this._gpExtraWebGLTexs[t]===e)return t+1;let t=this.glCtx.numTexSlots-1;if(this._gpExtraCount<t){let t=this._gpExtraCount+1;return this._gpExtraWebGLTexs[this._gpExtraCount]=e,this._gpExtraCount++,t}}}return this._flushBatch(this._gpBatchTex,this._gpBatchMat),this._gpBatchTex=e,this._gpBatchMat=t,this._gpBatchKey=n,this._gpBatchOpen=!0,this._gpBatchEligible=this.glCtx.isMultiTexEligible(t),this._gpExtraCount=0,0}beginFrame(e,t,n,r){let i=this.glCtx;this._gpRp=r,this._gpViewProj=t,this._gpGlVP=n,this._gpGl=i.gl,this._gpWhiteTex=i._whiteTex,this._gpTf=e.transformBuffer.f32,this._gpRf32=e.renderBuffer.f32,this._gpClipChains=n?e._clipChainsByIndex:null,this._gpSharedGrabCaptured=!1,this._gpId=i._instanceData}beginRun(){this._gpIPtr=0,this._gpBatchCount=0,this._gpBatchTex=null,this._gpBatchMat=null,this._gpLastClipChain=null,this._gpLastSpriteTexId=-1,this._gpLastSpriteFilterMode=-1,this._gpLastSpriteTex=null,this._gpExtraCount=0,this._gpBatchEligible=!1,this._gpBatchOpen=!1,this._gpBatchKey=NaN}processItem(e,t,n){let r=this.glCtx,i=this._gpTf,a=this._gpRf32,o=this._gpId,s=this._gpWhiteTex,c=this._gpClipChains;if(c){let e=c[t]??null;e!==this._gpLastClipChain&&(this._flushBatch(this._gpBatchTex,this._gpBatchMat),this._gpRp._reconcileClip(this._gpLastClipChain,e,i,V.FLOAT_STRIDE,this._gpViewProj,this._gpGl),this._gpLastClipChain=e)}let l=Wi,u=V.FLOAT_STRIDE,d=V.WIDTH,f=V.HEIGHT,p=V.WORLD_A,m=W.FLOAT_STRIDE,h=W.LW,g=W.LH,_=W.U0,v=W.V0,y=W.U1,b=W.V1,x=W.TINT_R,S=W.TINT_G,C=W.TINT_B,w=W.TINT_A,T=W.FILL_RANGE,E=W.FILL_TYPE,D=W.FILL_CENTER,O=W.FILL_PIVOT_X,ee=W.FILL_PIVOT_Y,te=H.WA,k=H.WB,ne=H.WC,A=H.WD,re=H.WTX,ie=H.WTY,ae=H.LW,oe=H.LH,se=H.U0,j=H.V0,ce=H.U1,le=H.V1,ue=H.CR,de=H.CG,fe=H.CB,pe=H.CA,me=H.FILL_TYPE,he=H.FILL_RANGE,ge=H.FILL_PIVOT_X,M=H.FILL_PIVOT_Y;switch(e._listType){case 0:{if(!e._material)break;let s=e._textureId,c=e._filterMode,d;s===this._gpLastSpriteTexId&&c===this._gpLastSpriteFilterMode?d=this._gpLastSpriteTex:(d=r.getTextureById(s,c),this._gpLastSpriteTexId=s,this._gpLastSpriteFilterMode=c,this._gpLastSpriteTex=d);let f=e._material||null,_e=this._assignTexSlot(d,f),ve=t*m,N=a[ve+T],P=a[ve+E],F=this._gpIPtr,ye=t*u+p;o[F+te]=i[ye],o[F+k]=i[ye+1],o[F+ne]=i[ye+2],o[F+A]=i[ye+3],o[F+re]=i[ye+4],o[F+ie]=i[ye+5],o[F+ae]=a[ve+h],o[F+oe]=a[ve+g],o[F+se]=a[ve+_],o[F+j]=a[ve+v],o[F+ce]=a[ve+y],o[F+le]=a[ve+b],o[F+ue]=a[ve+x],o[F+de]=a[ve+S],o[F+fe]=a[ve+C],o[F+pe]=a[ve+w]*n,P===2?(o[F+me]=2+a[ve+D],o[F+he]=N,o[F+ge]=a[ve+O],o[F+M]=a[ve+ee]):(o[F+me]=P,o[F+he]=N,o[F+ge]=0,o[F+M]=0),o[F+Ki]=_e,this._gpIPtr+=l,this._gpBatchCount++;break}case 1:{let r=e._material||null,a=this._assignTexSlot(s,r),c=e._colorF32,m=r?r._color:Oa,h=this._gpIPtr,g=t*u+p;o[h+te]=i[g],o[h+k]=i[g+1],o[h+ne]=i[g+2],o[h+A]=i[g+3],o[h+re]=i[g+4],o[h+ie]=i[g+5],o[h+ae]=i[t*u+d],o[h+oe]=i[t*u+f],o[h+se]=0,o[h+j]=0,o[h+ce]=1,o[h+le]=1,o[h+ue]=c[0]*m[0],o[h+de]=c[1]*m[1],o[h+fe]=c[2]*m[2],o[h+pe]=c[3]*m[3]*n,o[h+me]=0,o[h+Ki]=a,this._gpIPtr+=l,this._gpBatchCount++;break}case 2:case 3:this._emitText(e,t,n,i);break;case 5:this._emitScale9(e,t,n,i);break;case 6:this._emitDraw(e,t,n,i)}}endRun(){this._flushBatch(this._gpBatchTex,this._gpBatchMat),this._gpGlVP&&(this._gpLastClipChain?.length??0)>0&&this._gpRp._reconcileClip(this._gpLastClipChain,null,this._gpTf,V.FLOAT_STRIDE,this._gpViewProj,this._gpGl)}_emitText(e,t,n,r){let i=e._dirty,a=e._baking;e._dirty&&e.constructor._bakeFn?.(e);let o=!e.dynamic&&!e._bitmap,s=e.dynamic?e._canvas:e._bitmap??e._canvas;if(!s)return;let c=this.glCtx,l,u=this._trackTextSource(e,s);l=e.dynamic||o?c.syncTexture(s,u||i&&!a):c.syncTexture(s,u);let d=e._material||null,f=this._assignTexSlot(l,d),p=this._gpId,m=this._gpIPtr,h=t*V.FLOAT_STRIDE+V.WORLD_A;p[m+H.WA]=r[h],p[m+H.WB]=r[h+1],p[m+H.WC]=r[h+2],p[m+H.WD]=r[h+3],p[m+H.WTX]=r[h+4],p[m+H.WTY]=r[h+5];let g=e._baking&&e._bitmap&&`_bitmapW`in e;p[m+H.LW]=g?e._bitmapW:e._measuredW,p[m+H.LH]=g?e._bitmapH:e._measuredH,p[m+H.U0]=0,p[m+H.V0]=0,p[m+H.U1]=1,p[m+H.V1]=1,p[m+H.CR]=1,p[m+H.CG]=1,p[m+H.CB]=1,p[m+H.CA]=n,p[m+H.FILL_TYPE]=0,p[m+H.FILL_RANGE]=1,p[m+Ki]=f,this._gpIPtr+=Wi,this._gpBatchCount++}_emitScale9(e,t,n,r){e._sliceDirty&&Ai._bake(e);let i=e.snapshot;if(!i)return;let a=this.glCtx,o=this._scale9BitmapMap.get(e),s=o!==i;s&&(o&&a.deleteTexture(o),this._scale9BitmapMap.set(e,i));let c=a.syncTexture(i,s),l=e._material||null,u=this._assignTexSlot(c,l),d=this._gpId,f=this._gpIPtr,p=t*V.FLOAT_STRIDE+V.WORLD_A;d[f+H.WA]=r[p],d[f+H.WB]=r[p+1],d[f+H.WC]=r[p+2],d[f+H.WD]=r[p+3],d[f+H.WTX]=r[p+4],d[f+H.WTY]=r[p+5],d[f+H.LW]=e.bakeW,d[f+H.LH]=e.bakeH,d[f+H.U0]=0,d[f+H.V0]=0,d[f+H.U1]=1,d[f+H.V1]=1;let m=e._tint,h=e._material._color;d[f+H.CR]=m[0]*h[0],d[f+H.CG]=m[1]*h[1],d[f+H.CB]=m[2]*h[2],d[f+H.CA]=m[3]*h[3]*n;let g=e._fillType;g===2?(d[f+H.FILL_TYPE]=2+e._fillCenter,d[f+H.FILL_RANGE]=e._fillRange,d[f+H.FILL_PIVOT_X]=e._fillPivotX,d[f+H.FILL_PIVOT_Y]=e._fillPivotY):(d[f+H.FILL_TYPE]=g,d[f+H.FILL_RANGE]=e._fillRange,d[f+H.FILL_PIVOT_X]=0,d[f+H.FILL_PIVOT_Y]=0),d[f+Ki]=u,this._gpIPtr+=Wi,this._gpBatchCount++}_emitDraw(e,t,n,r){if(e.tessellate)return;e._dirty&&ki._bake(e);let i=e.snapshot;if(!i)return;let a=this.glCtx,o=this._drawBitmapMap.get(e),s=o!==i;s&&(o&&a.deleteTexture(o),this._drawBitmapMap.set(e,i));let c=a.syncTexture(i,s),l=this._assignTexSlot(c,null),u=this._gpId,d=this._gpIPtr,f=t*V.FLOAT_STRIDE+V.WORLD_A;u[d+H.WA]=r[f],u[d+H.WB]=r[f+1],u[d+H.WC]=r[f+2],u[d+H.WD]=r[f+3],u[d+H.WTX]=r[f+4],u[d+H.WTY]=r[f+5],u[d+H.LW]=e._logicalW,u[d+H.LH]=e._logicalH,u[d+H.U0]=0,u[d+H.V0]=0,u[d+H.U1]=1,u[d+H.V1]=1,u[d+H.CR]=1,u[d+H.CG]=1,u[d+H.CB]=1,u[d+H.CA]=n,u[d+H.FILL_TYPE]=0,u[d+H.FILL_RANGE]=1,u[d+Ki]=l,this._gpIPtr+=Wi,this._gpBatchCount++}},ja=-1,Ma=0,Na=1,Pa=2,Fa=class{constructor(e){this.glCtx=e,this.generalPath=new Aa(e),this._tessMembers=[],this._tessBatchStateIds=[],this._tessClipChains=[],this._tessCount=0,this._btMembers=[],this._btPages=[],this._btBatchStateIds=[],this._btClipChains=[],this._btCount=0}render(e,t,n,r,i){let a=e.transformBuffer.f32,o=e.renderBuffer.f32,s=e.renderBuffer.i32,c=t.cullingMask,l=r?e._clipChainsByIndex:null,u=W.INT_STRIDE,d=W.FLOAT_STRIDE,f=W.FLAGS,p=W.VISIBLE,m=W.CULLED,h=W.LAYER,g=W.WORLD_OPACITY,_=this.generalPath,v=this.glCtx.tessellation,y=this.glCtx.bitmapTextBatch;_.beginFrame(e,n,r,i),v.beginFrame(),y.beginFrame();let b=ja,x=!1;this._tessCount=0,this._btCount=0;let S=t=>{b===Ma?x&&=(_.endRun(),!1):b===Na?this._tessCount>0&&(this._tessMembers.length=this._tessCount,this._tessBatchStateIds.length=this._tessCount,this._tessClipChains.length=this._tessCount,v.pushRun(this._tessMembers,this._tessBatchStateIds,this._tessClipChains,this._tessCount,e,a,o,n,i),this._tessCount=0):b===Pa&&this._btCount>0&&(this._btMembers.length=this._btCount,this._btPages.length=this._btCount,this._btBatchStateIds.length=this._btCount,this._btClipChains.length=this._btCount,y.pushRun(this._btMembers,this._btPages,this._btBatchStateIds,this._btClipChains,this._btCount,e,a,n,i),this._btCount=0),b=t},C=e._renderListStructure.segments;for(let e=0;e<C.length;e++){let t=C[e].items;for(let e=0;e<t.length;e++){let n=t[e],r=n.hierarchyIndex,i=r*u,a=s[i+f];if(!(a&p&&!(a&m)&&s[i+h]&c)||!n.enabled||n._listType===0&&!n._material)continue;let v=o[r*d+g];if(v<=0)continue;let y=n._listType,C;if(y===4){n._dirty&&n.constructor._layoutFn?.(n);let e=n._glyphs;if(!e||e.length===0)continue;C=Pa}else if(y===6&&n.tessellate){if(ki._tessellate(n),!n._verts||n._vertCount===0)continue;C=Na}else if(y===7||y===8)continue;else C=Ma;switch(C!==b&&S(C),C){case Ma:x||=(_.beginRun(),!0),_.processItem(n,r,v);break;case Na:{let e=n._material,t=this._tessCount;this._tessMembers[t]=n,this._tessBatchStateIds[t]=e._batchStateId,this._tessClipChains[t]=l?l[r]??null:null,this._tessCount=t+1;break}case Pa:{let e=n._material,t=this._btCount;this._btMembers[t]=n,this._btPages[t]=n._glyphs[0].page,this._btBatchStateIds[t]=e._batchStateId,this._btClipChains[t]=l?l[r]??null:null,this._btCount=t+1;break}}}}S(ja),v.endFrame(),y.endFrame()}},Ia=class{render(...e){}},La=class{render(...e){}},Ra=class{constructor(e){this.glCtx=e,this.spriteFastPath=new Ea(e),this.drawCoordinator=new Fa(e),this.particleFieldPath=new Ia(e),this.particleEmitterPath=new La(e)}renderDirect(e,t,n,r=1,i=null,a=null){let o=this.glCtx,s=e.activeEntityCount;o.setViewProj(n),t.renderTarget||(e.labelSystem.setPixelsPerUnit(r),e.richTextSystem.setPixelsPerUnit(r),e.bitmapTextSystem.setPixelsPerUnit(r),e.graphicsSystem.setPixelsPerUnit(r));let c=e.transformBuffer.f32,l=e.renderBuffer.f32,u=o._capacity;o.ensureCapacity(Math.max(e._renderListStructure.length,s)),o._capacity!==u&&e._instanceDirty&&e._instanceDirty.fill(1,0,e.activeEntityCount),e.spriteSystem.syncBuffers(l,c,e._instanceDirty),this._renderThree(e,i);let d=a;if(e._renderListFastPathEligible){this.spriteFastPath.render(e,t,n,i,d),this.particleFieldPath.render(e,t,n,i,d),this.particleEmitterPath.render(e,t,n,i,d);return}this.drawCoordinator.render(e,t,n,i,d),this.particleFieldPath.render(e,t,n,i,d),this.particleEmitterPath.render(e,t,n,i,d),e._instanceDirty.fill(0,0,s)}_renderThree(e,t){if(!e.sceneSystem3D)return;let n=this.glCtx,r=n.gl,i=r.getParameter(r.FRAMEBUFFER_BINDING);e.sceneSystem3D.render(r,t),r.bindFramebuffer(r.FRAMEBUFFER,i),r.enable(r.BLEND),r.disable(r.DEPTH_TEST),t&&(r.viewport(t.x,t.y,t.width,t.height),r.enable(r.SCISSOR_TEST),r.scissor(t.x,t.y,t.width,t.height)),n._invalidateStateCache()}},za=new Float32Array([-1e9,-1e9,1e9,1e9]),Ba=new Float32Array([-1e9,-1e9,1e9,1e9]),Va=Object.freeze([]),Ha=class extends Pi{skipRenderQueue=!0;constructor(e){super(`WebGLRenderPass`),this.glCtx=e,this.batchRenderer=new Ra(e),this._stencilActive=!1,this._activeClipRect=new Float32Array([-1e9,-1e9,1e9,1e9]),this._activeMaskRect=new Float32Array([-1e9,-1e9,1e9,1e9]),this._activeMaskTexId=0,this._activeMaskThreshold=0,this._debugClipNodes=new Set,this._glVPBuf={x:0,y:0,width:0,height:0}}execute(e,t,n,r,i,a){let o=this.glCtx.gl,s=e.display.framebufferHeight,c=n.renderTarget??e.renderPipeline?._sceneTexture;if(c&&(n.renderTarget||n.hasPostProcess))c.glFBO||this.glCtx.initSceneTexture(c),this.glCtx.invalidateTextureSlot(c.glColorTex),o.bindFramebuffer(o.FRAMEBUFFER,c.glFBO),o.viewport(0,0,c.width,c.height),o.enable(o.SCISSOR_TEST),o.scissor(0,0,c.width,c.height),this.glCtx.setGrabRegion(0,0,c.width,c.height);else{o.bindFramebuffer(o.FRAMEBUFFER,null);let e=s-a.y-a.height;o.viewport(a.x,e,a.width,a.height),o.enable(o.SCISSOR_TEST),o.scissor(a.x,e,a.width,a.height),this.glCtx.setGrabRegion(a.x,e,a.width,a.height)}o.clearBufferfi(o.DEPTH_STENCIL,0,1,0),this._stencilActive=!1,this._activeClipRect.set(za),this._activeMaskTexId=0,this._activeMaskThreshold=0,this._activeMaskRect.set(Ba),this._debugClipNodes.clear(),this._buildQueue(e,t,n,i,a),o.disable(o.SCISSOR_TEST)}_buildQueue(e,t,n,r,i){let a=n.renderTarget??e.renderPipeline?._sceneTexture,o=a&&(n.renderTarget||n.hasPostProcess),s=e.display.framebufferHeight,c=o?a.width:i.width,l=Math.abs(r[0])*c*.5,u=this._glVPBuf;o?(u.x=0,u.y=0,u.width=a.width,u.height=a.height):(u.x=i.x,u.y=s-i.y-i.height,u.width=i.width,u.height=i.height),this.batchRenderer.renderDirect(t,n,r,l,u,this)}_reconcileClip(e,t,n,r,i,a){let o=this.glCtx,s=e??Va,c=t??Va,l=s.length,u=c.length;for(let e=0;e<u;e++)c[e].debug&&this._debugClipNodes.add(c[e]);let d=0;for(;d<l&&d<u&&s[d]===c[d];)d++;let f=0;for(let e=0;e<d;e++)s[e].clipMethod===xn.STENCIL&&f++;let p=f;for(let e=d;e<l;e++)s[e].clipMethod===xn.STENCIL&&p++;for(let e=l-1;e>=d;e--){let t=s[e];if(t.clipMethod!==xn.STENCIL)continue;p--;let c=1<<p,l=t.buildStencilGeometry(n,r,i);l&&(this._stencilActive||=(a.enable(a.STENCIL_TEST),!0),a.colorMask(!1,!1,!1,!1),a.stencilMask(c),a.stencilFunc(a.ALWAYS,0,255),a.stencilOp(a.KEEP,a.KEEP,a.REPLACE),o.drawStencilGeometry(l),a.colorMask(!0,!0,!0,!0))}let m=f;for(let e=d;e<u;e++){let t=c[e];if(t.clipMethod!==xn.STENCIL)continue;let s=1<<m,l=t.buildStencilGeometry(n,r,i);if(!l){m++;continue}this._stencilActive||=(a.enable(a.STENCIL_TEST),!0),a.colorMask(!1,!1,!1,!1),a.stencilMask(s),a.stencilFunc(a.ALWAYS,s,255),a.stencilOp(a.KEEP,a.KEEP,a.REPLACE),o.drawStencilGeometry(l),a.colorMask(!0,!0,!0,!0),m++}let h=0;for(let e=0;e<u;e++)c[e].clipMethod===xn.STENCIL&&h++;let g=(1<<h)-1;h>0?(this._stencilActive||=(a.enable(a.STENCIL_TEST),!0),a.stencilMask(0),a.stencilFunc(a.EQUAL,g,g),a.stencilOp(a.KEEP,a.KEEP,a.KEEP)):this._stencilActive&&=(a.stencilMask(255),a.disable(a.STENCIL_TEST),!1);let _=-1e9,v=-1e9,y=1e9,b=1e9,x=!1,S=1/0,C=1/0,w=-1/0,T=-1/0,E=!1;for(let e=0;e<u;e++){let t=c[e];if(t.clipMethod!==xn.SCISSOR||t.clipContext?.type!==0)continue;let i=t.hierarchyIndex;if(i===-1)continue;let a=i*r+V.WORLD_A,o=n[a],s=n[a+1],l=n[a+2],u=n[a+3],d=n[a+4],f=n[a+5],p=t.node,m=p.width,h=p.height,g=d,D=f,O=d+o*m,ee=f+s*m,te=d+l*h,k=f+u*h,ne=O+l*h,A=ee+u*h;t.inverted?(E=!0,S=Math.min(S,g,O,te,ne),C=Math.min(C,D,ee,k,A),w=Math.max(w,g,O,te,ne),T=Math.max(T,D,ee,k,A)):(x=!0,_=Math.max(_,Math.min(g,O,te,ne)),v=Math.max(v,Math.min(D,ee,k,A)),y=Math.min(y,Math.max(g,O,te,ne)),b=Math.min(b,Math.max(D,ee,k,A)))}E&&!x?(this._activeClipRect[0]=w,this._activeClipRect[1]=T,this._activeClipRect[2]=S,this._activeClipRect[3]=C):(this._activeClipRect[0]=_,this._activeClipRect[1]=v,this._activeClipRect[2]=y,this._activeClipRect[3]=b);let D=null;for(let e=0;e<u;e++)if(c[e].clipMethod===xn.IMAGE&&c[e].clipContext?.type===1){D=c[e];break}let O=D?D.clipContext:null;if(D&&O&&O._textureId>0){this._activeMaskTexId=O._textureId,this._activeMaskThreshold=O.threshold??0;let e=D.getWorldRect(n,r);e&&this._activeMaskRect.set(e)}else this._activeMaskTexId=0,this._activeMaskThreshold=0,this._activeMaskRect.set(Ba)}},Ua=class{skipRenderQueue=null;execute(...e){}},Wa=class{constructor(){throw Error(`WebGPUContext excluded from this build`)}},Ga=class{constructor(){throw Error(`WebGPURenderPass excluded from this build`)}},Ka=class{constructor(){throw Error(`WebGPUPostProcessPass excluded from this build`)}},qa=`#version 300 es
layout(location=0) in vec2 a_corner;
layout(location=1) in vec4 a_mat_ab;
layout(location=2) in vec4 a_mat_ef;
layout(location=3) in vec4 a_uv;
layout(location=4) in vec4 a_color;

uniform mat3 u_viewProj;

out vec2 v_texCoord;
out vec4 v_color;
out vec2 v_worldPos;

void main() {
    float lx = a_corner.x * a_mat_ef.z;
    float ly = a_corner.y * a_mat_ef.w;
    float wx = a_mat_ab.x * lx + a_mat_ab.z * ly + a_mat_ef.x;
    float wy = a_mat_ab.y * lx + a_mat_ab.w * ly + a_mat_ef.y;
    vec3 clip = u_viewProj * vec3(wx, wy, 1.0);
    gl_Position = vec4(clip.xy, 0.0, 1.0);
    v_texCoord = vec2(mix(a_uv.x, a_uv.z, a_corner.x),
                      mix(a_uv.y, a_uv.w, a_corner.y));
    v_color = a_color;
    v_worldPos = vec2(wx, wy);
}`,Ja=`#version 300 es
precision mediump float;

uniform vec4 u_clipRect;      // world-space (minX, minY, maxX, maxY); (-1e9,-1e9,1e9,1e9) = no clip
uniform sampler2D u_maskTex;  // IMAGE clip mask (white 1×1 = no mask, bound to unit 1)
uniform vec4 u_maskRect;      // world-space AABB of the mask clip node
uniform float u_maskThreshold; // pixels with maskA < threshold become fully transparent (0 = off)
in vec4 v_color;
in vec2 v_worldPos;
out vec4 fragColor;

void main() {
    if (v_worldPos.x < u_clipRect.x || v_worldPos.x > u_clipRect.z ||
        v_worldPos.y < u_clipRect.y || v_worldPos.y > u_clipRect.w) discard;
    float maskA = 1.0;
    if (u_maskRect.x > -9e8) {
        vec2 rawUV   = (v_worldPos - u_maskRect.xy) / (u_maskRect.zw - u_maskRect.xy);
        vec2 inBound = step(vec2(0.0), rawUV) * step(rawUV, vec2(1.0));
        maskA = texture(u_maskTex, clamp(rawUV, 0.0, 1.0)).a * inBound.x * inBound.y;
        maskA *= step(u_maskThreshold, maskA);
    }
    fragColor     = v_color;
    fragColor.a  *= maskA;
}`,Ya=class e{static resolveType(e){return e===xt.AUTO?navigator.gpu?xt.WEBGPU:document.createElement(`canvas`).getContext(`webgl2`)?xt.WEBGL:xt.CANVAS:e}static registerShaders(e){let t=e===xt.WEBGL,n=e===xt.WEBGPU;Yt.register(`sprite`,{...t&&{glsl:{VERT:Bi,FRAG:Vi}},...n&&{wgsl:{WGSL:``}}}),Yt.register(`color`,{...t&&{glsl:{VERT:qa,FRAG:Ja}},...n&&{wgsl:{WGSL:``}}}),Yt.register(`post-process`,{...t&&{glsl:{VERT:``,FRAG:``}},...n&&{wgsl:{WGSL:``}}}),Yt.register(`exposure`,{...t&&{glsl:{VERT:``,FRAG:``}},...n&&{wgsl:{WGSL:``}}}),Yt.register(`depth-of-field`,{...t&&{glsl:{VERT:``,FRAG:``}},...n&&{wgsl:{WGSL:``}}})}static registerMaterials(){on.register(`sprite-default`,new an(Yt.get(`sprite`)));let e=Yt.get(`color`);e&&on.register(`color-default`,new an(e))}static async create(t,n){if(t===xt.WEBGPU){if(await n.initWebGPU()){let e=new Wa(n),t=new Ga(e),r=new Fi;return r.register(t),console.log(`[RendererFactory] Backend: WebGPU`),new ln([t,r],new Ka(e),e)}console.warn(`[RendererFactory] WebGPU init failed — falling back to WebGL`),t=xt.WEBGL,e.registerShaders(t),e.registerMaterials()}if(t===xt.WEBGL){if(n.initWebGL()){let e=new Sa(n.gl,n),t=new Ha(e),r=new Fi;return r.register(t),console.log(`[RendererFactory] Backend: WebGL2`),new ln([new Ca(e),t,r],new Ua(e),e)}console.warn(`[RendererFactory] WebGL2 init failed — falling back to Canvas`)}n.initCanvas();let r=new Ri(n.ctx),i=new Li(r),a=new Fi;return a.register(i),console.log(`[RendererFactory] Backend: Canvas 2D`),new un([new Ii(r),i,a])}},Xa=class e{texture=null;textureId=0;_frames=new Map;animations=new Map;static fromJSON(t,n){return e.fromPages([{json:t,image:n}])}static fromPages(t){if(!t||t.length===0)throw Error(`SpriteAtlas.fromPages requires at least one {json, image} page.`);let n=new e,r=[];for(let{json:e,image:i}of t)n._addPage(e,i,r);for(let[e,t]of r){let r=[];for(let i of t){let t=n._frames.get(i);if(!t){console.warn(`[SpriteAtlas] animation "${e}" references unknown frame "${i}" — skipped.`);continue}r.push(t)}n.animations.set(e,r)}return n}_addPage(e,t,n){if(!e||typeof e!=`object`)throw Error(`SpriteAtlas: atlas JSON must be an object.`);if(!e.frames)throw Error(`SpriteAtlas: atlas JSON is missing a "frames" field.`);let r=e.meta?.size;if(!r||typeof r.w!=`number`||typeof r.h!=`number`)throw Error(`SpriteAtlas: atlas JSON is missing a valid "meta.size" ({w,h}).`);if(!t)throw Error(`SpriteAtlas: no atlas image provided for this page.`);let i=$t.register(t);this.texture===null&&(this.texture=t,this.textureId=i);let a=r.w,o=r.h,s=Array.isArray(e.frames)?e.frames.map(e=>[e.filename,e]):Object.entries(e.frames);for(let[e,n]of s){if(!e)throw Error(`SpriteAtlas: an Array-format frame entry is missing "filename".`);let r=n?.frame;if(!r||typeof r.x!=`number`||typeof r.y!=`number`||typeof r.w!=`number`||typeof r.h!=`number`)throw Error(`SpriteAtlas: frame "${e}" is missing a valid "frame" rect ({x,y,w,h}).`);let s=new Xt;if(s.rotated=n.rotated??!1,s.rotated){s.w=r.h,s.h=r.w;let e=Za(t,r.x,r.y,r.w,r.h);s.texture=e,s.textureId=$t.register(e),s.u0=0,s.v0=0,s.u1=1,s.v1=1,s.rectX=0,s.rectY=0,s.rectW=s.w,s.rectH=s.h}else s.w=r.w,s.h=r.h,s.texture=t,s.textureId=i,s.u0=r.x/a,s.u1=(r.x+r.w)/a,s.v0=1-(r.y+r.h)/o,s.v1=1-r.y/o,s.rectX=r.x,s.rectY=o-r.y-r.h,s.rectW=r.w,s.rectH=r.h;n.sourceSize?(s.sourceW=n.sourceSize.w,s.sourceH=n.sourceSize.h):(s.sourceW=s.w,s.sourceH=s.h),n.spriteSourceSize&&(s.offsetX=n.spriteSourceSize.x,s.offsetY=n.spriteSourceSize.y),this._frames.set(e,s)}if(e.animations)for(let[t,r]of Object.entries(e.animations))n.push([t,r])}getFrame(e){return this._frames.get(e)??null}has(e){return this._frames.has(e)}get frameNames(){return[...this._frames.keys()]}get frameCount(){return this._frames.size}getAnimation(e){return this.animations.get(e)??null}get animationNames(){return[...this.animations.keys()]}};function Za(e,t,n,r,i){let a=new OffscreenCanvas(i,r),o=a.getContext(`2d`);return o.translate(0,r),o.rotate(-Math.PI/2),o.drawImage(e,t,n,r,i,0,0,r,i),a}function Qa(e){return e}function $a(e,t){return e.getAttribute(t)}var eo=class e{lineHeight=0;base=0;size=0;pages=[];_glyphs=new Map;_kernings=new Map;getGlyph(e){return this._glyphs.get(e)??null}getKerning(e,t){return this._kernings.get(`${e}_${t}`)??0}static fromJSON(t,n){let r=new e;r.pages=n,r.lineHeight=t.common.lineHeight,r.base=t.common.base,r.size=t.info?.size??t.common.lineHeight;for(let e of t.chars??[])r._glyphs.set(e.id,{id:e.id,x:e.x,y:e.y,w:e.width,h:e.height,xoffset:e.xoffset,yoffset:e.yoffset,xadvance:e.xadvance,page:e.page??0});for(let e of t.kernings??[])r._kernings.set(`${e.first}_${e.second}`,e.amount);return r}static fromXML(t,n){let r=new DOMParser().parseFromString(t,`application/xml`),i=new e;i.pages=n;let a=Qa(r.querySelector(`common`));i.lineHeight=+$a(a,`lineHeight`),i.base=+$a(a,`base`);let o=r.querySelector(`info`);i.size=o?+$a(o,`size`):i.lineHeight;for(let e of r.querySelectorAll(`char`)){let t=+$a(e,`id`);i._glyphs.set(t,{id:t,x:+$a(e,`x`),y:+$a(e,`y`),w:+$a(e,`width`),h:+$a(e,`height`),xoffset:+$a(e,`xoffset`),yoffset:+$a(e,`yoffset`),xadvance:+$a(e,`xadvance`),page:+(e.getAttribute(`page`)??`0`)})}for(let e of r.querySelectorAll(`kerning`))i._kernings.set(`${$a(e,`first`)}_${$a(e,`second`)}`,+$a(e,`amount`));return i}static fromText(t,n){let r=new e;r.pages=n;let i=e=>{let t={},n=/(\w+)="([^"]*)"|(\w+)=(\S+)/g,r;for(;(r=n.exec(e))!==null;)t[r[1]??r[3]]=r[2]??r[4];return t};for(let e of t.split(`
`)){let t=e.trim();if(!t)continue;let n=t.indexOf(` `),a=n===-1?t:t.slice(0,n),o=i(t.slice(n+1));if(a===`common`)r.lineHeight=+o.lineHeight,r.base=+o.base;else if(a===`info`)r.size=+o.size;else if(a===`char`){let e=+o.id;r._glyphs.set(e,{id:e,x:+o.x,y:+o.y,w:+o.width,h:+o.height,xoffset:+o.xoffset,yoffset:+o.yoffset,xadvance:+o.xadvance,page:+(o.page??`0`)})}else a===`kerning`&&r._kernings.set(`${o.first}_${o.second}`,+o.amount)}return r}},to=class{constructor(e){this.buffer=e,this.duration=e.duration}},no=class{static _ctx=null;static _masterGain=null;static _musicGain=null;static _sfxGain=null;static _muted=!1;static _masterVolume=1;static _unlockAttached=!1;static _ensureContext(){if(this._ctx)return this._ctx;let e=typeof window<`u`&&(window.AudioContext||window.webkitAudioContext);if(!e)return null;let t=new e;return this._ctx=t,this._masterGain=t.createGain(),this._masterGain.gain.value=this._masterVolume,this._masterGain.connect(t.destination),this._musicGain=t.createGain(),this._musicGain.connect(this._masterGain),this._sfxGain=t.createGain(),this._sfxGain.connect(this._masterGain),this._attachUnlock(t),t}static _attachUnlock(e){if(this._unlockAttached||e.state!==`suspended`||typeof window>`u`)return;this._unlockAttached=!0;let t=()=>{e.resume().catch(()=>{}),e.state===`running`&&n()},n=()=>{window.removeEventListener(`pointerdown`,t,!0),window.removeEventListener(`touchstart`,t,!0),window.removeEventListener(`keydown`,t,!0),this._unlockAttached=!1};window.addEventListener(`pointerdown`,t,!0),window.addEventListener(`touchstart`,t,!0),window.addEventListener(`keydown`,t,!0)}static async decodeAudioData(e){let t=this._ensureContext();return t?t.decodeAudioData(e):null}static getBusGain(e){return this._ensureContext()?e===`music`?this._musicGain:this._sfxGain:null}static getContext(){return this._ensureContext()}static playOneShot(e,t={}){if(!e?.buffer)return;let n=this._ensureContext();if(!n)return;let{volume:r=1,bus:i=`sfx`}=t,a=n.createBufferSource();a.buffer=e.buffer;let o=n.createGain();o.gain.value=r,a.connect(o),o.connect(this.getBusGain(i)),a.onended=()=>{a.disconnect(),o.disconnect()},a.start()}static setMasterVolume(e){this._masterVolume=e,this._masterGain&&!this._muted&&(this._masterGain.gain.value=e)}static getMasterVolume(){return this._masterVolume}static setBusVolume(e,t){let n=this.getBusGain(e);n&&(n.gain.value=t)}static setMuted(e){this._muted=e,this._masterGain&&(this._masterGain.gain.value=e?0:this._masterVolume)}static isMuted(){return this._muted}},ro=null;ro=new class{constructor(){this.assets=new Map,this.aliases=new Map,this._autoAtlasManifestPromise=null,this._inlineAssets=void 0}_resolveSrc(e){return this._inlineAssets===void 0&&(this._inlineAssets=typeof globalThis<`u`&&globalThis.__MINI_GAME_INLINE_ASSETS__||null),this._inlineAssets&&(this._inlineAssets[e]||this._inlineAssets[e.replace(/^\.\//,``)])||e}_getAutoAtlasManifest(){return this._autoAtlasManifestPromise||=fetch(this._resolveSrc(`res/.atlas-manifest.json`)).then(e=>e.ok?e.json():{}).catch(()=>({})),this._autoAtlasManifestPromise}async _fetchOk(e){let t=await fetch(this._resolveSrc(e));if(!t.ok)throw Error(`[AssetCache] Failed to load "${e}": ${t.status} ${t.statusText}`);return t}async loadImage(e,t=null){if(this.assets.has(e))return t&&this.aliases.set(t,e),this.assets.get(e);let n=(await this._getAutoAtlasManifest())[e];if(n){let r=(await this.loadAtlas(n.atlas)).getFrame(n.frame);return this.assets.set(e,r),t&&this.aliases.set(t,e),r}return this._loadRealImage(e,t)}async _loadRealImage(e,t=null){return this.assets.has(e)?(t&&this.aliases.set(t,e),this.assets.get(e)):new Promise((n,r)=>{let i=new Image;i.src=this._resolveSrc(e),i.onload=()=>{this.assets.set(e,i),t&&this.aliases.set(t,e),$t.register(i),n(i)},i.onerror=()=>r(Error(`[AssetCache] Failed to load image: ${e}`))})}getTextureId(e){let t=this.getAsset(e);return t?Zt(t)?t.textureId:$t.register(t):0}async loadImages(e,t){let n=0,r=e.length,i=e.map(e=>{let i=typeof e==`string`?e:e.src,a=typeof e==`string`?null:e.alias;return this.loadImage(i,a).then(e=>(n++,t&&t(n/r),e))});return Promise.all(i)}async loadAudio(e,t=null){return this.assets.has(e)?(t&&this.aliases.set(t,e),this.assets.get(e)):new Promise((n,r)=>{let i=new Audio(this._resolveSrc(e));i.oncanplaythrough=()=>{this.assets.set(e,i),t&&this.aliases.set(t,e),n(i)},i.onerror=()=>r(Error(`[AssetCache] Failed to load audio: ${e}`))})}async loadAudios(e,t){let n=0,r=e.length,i=e.map(e=>{let i=typeof e==`string`?e:e.src,a=typeof e==`string`?null:e.alias;return this.loadAudio(i,a).then(e=>(n++,t&&t(n/r),e))});return Promise.all(i)}async loadAudioClip(e,t=null){if(this.assets.has(e))return t&&this.aliases.set(t,e),this.assets.get(e);let n=await fetch(this._resolveSrc(e));if(!n.ok)throw Error(`[AssetCache] Failed to load audio clip: ${e}`);let r=await n.arrayBuffer(),i=await no.decodeAudioData(r);if(!i)throw Error(`[AssetCache] WebAudio unavailable — could not decode audio clip: ${e}`);let a=new to(i);return this.assets.set(e,a),t&&this.aliases.set(t,e),a}async loadAudioClips(e,t){let n=0,r=e.length,i=e.map(e=>{let i=typeof e==`string`?e:e.src,a=typeof e==`string`?null:e.alias;return this.loadAudioClip(i,a).then(e=>(n++,t&&t(n/r),e))});return Promise.all(i)}async loadVideo(e,t=null){return this.assets.has(e)?(t&&this.aliases.set(t,e),this.assets.get(e)):new Promise((n,r)=>{let i=document.createElement(`video`);i.src=this._resolveSrc(e),i.oncanplaythrough=()=>{this.assets.set(e,i),t&&this.aliases.set(t,e),n(i)},i.onerror=()=>r(Error(`[AssetCache] Failed to load video: ${e}`))})}async loadVideos(e,t){let n=0,r=e.length,i=e.map(e=>{let i=typeof e==`string`?e:e.src,a=typeof e==`string`?null:e.alias;return this.loadVideo(i,a).then(e=>(n++,t&&t(n/r),e))});return Promise.all(i)}async loadJson(e,t=null){if(this.assets.has(e))return t&&this.aliases.set(t,e),this.assets.get(e);let n=await this._fetchOk(e).then(e=>e.json());return this.assets.set(e,n),t&&this.aliases.set(t,e),n}async loadJsons(e,t){let n=0,r=e.length,i=e.map(e=>{let i=typeof e==`string`?e:e.src,a=typeof e==`string`?null:e.alias;return this.loadJson(i,a).then(e=>(n++,t&&t(n/r),e))});return Promise.all(i)}async loadText(e,t=null){if(this.assets.has(e))return t&&this.aliases.set(t,e),this.assets.get(e);let n=await this._fetchOk(e).then(e=>e.text());return this.assets.set(e,n),t&&this.aliases.set(t,e),n}async loadTexts(e,t){let n=0,r=e.length,i=e.map(e=>{let i=typeof e==`string`?e:e.src,a=typeof e==`string`?null:e.alias;return this.loadText(i,a).then(e=>(n++,t&&t(n/r),e))});return Promise.all(i)}async loadAtlas(e,t=null,n=null){if(this.assets.has(e))return t&&this.aliases.set(t,e),this.assets.get(e);let r=e.replace(/[^/]+$/,``),i=await this._fetchOk(e).then(e=>e.json()),a=n??r+i.meta.image,o=[{json:i,image:await this.loadImage(a)}],s=i.meta?.related_multi_packs;if(Array.isArray(s))for(let e of s){let t=r+e,n=await this._fetchOk(t).then(e=>e.json()),i=await this.loadImage(r+n.meta.image);o.push({json:n,image:i})}let c=Xa.fromPages(o);return this.assets.set(e,c),t&&this.aliases.set(t,e),c}async loadBitmapFont(e,t=null,n=null){if(this.assets.has(e))return t&&this.aliases.set(t,e),this.assets.get(e);let r=e.replace(/[^/]+$/,``),i=await this._fetchOk(e).then(e=>e.text()),a=e.split(`.`).pop().toLowerCase(),o;if(a===`json`){let e=JSON.parse(i),t=n??e.pages.map(e=>r+e),a=await Promise.all(t.map(e=>this._loadRealImage(e)));o=eo.fromJSON(e,a)}else if(a===`xml`||i.trimStart().startsWith(`<`)){let e=new DOMParser().parseFromString(i,`application/xml`),t=n??[...e.querySelectorAll(`page`)].map(e=>r+e.getAttribute(`file`)),a=await Promise.all(t.map(e=>this._loadRealImage(e)));o=eo.fromXML(i,a)}else{let e=n??i.split(`
`).filter(e=>e.trimStart().startsWith(`page `)).map(e=>{let t=e.match(/file="([^"]+)"/);return t?r+t[1]:null}).filter(Boolean),t=await Promise.all(e.map(e=>this._loadRealImage(e)));o=eo.fromText(i,t)}return this.assets.set(e,o),t&&this.aliases.set(t,e),o}async loadFont(e,t,n=null,r=400){return this.assets.has(e)?(n&&this.aliases.set(n,e),this.assets.get(e)):new Promise((i,a)=>{let o=document.createElement(`style`);o.textContent=`@font-face { font-family: '${t}'; font-weight: ${r}; src: url('${this._resolveSrc(e)}'); }`,document.head.appendChild(o),document.fonts&&document.fonts.load?document.fonts.load(`${r} 12px '${t}'`).then(()=>{let a=document.createElement(`canvas`).getContext(`2d`);a&&(a.font=`${r} 12px '${t}'`,a.fillText(`Ag`,0,0)),this.assets.set(e,{fontName:t,fontFile:e}),n&&this.aliases.set(n,e),i({fontName:t,fontFile:e})}).catch(a):(this.assets.set(e,{fontName:t,fontFile:e}),n&&this.aliases.set(n,e),i({fontName:t,fontFile:e}))})}async loadFonts(e,t){let n=0,r=e.length,i=e.map(e=>{let i=typeof e==`string`?e:e.src,a=typeof e==`string`?null:e.fontName,o=typeof e==`string`?null:e.alias,s=typeof e==`string`?400:e.weight||400;return(a?this.loadFont(i,a,o,s):Promise.reject(Error(`Font name is required`))).then(e=>(n++,t&&t(n/r),e)).catch(e=>(console.error(`[AssetCache] Failed to load font: ${i}`,e),n++,t&&t(n/r),null))});return Promise.all(i)}async loadModel(t,n=null){n&&this.aliases.set(n,t);let r=/\.fbx$/i.test(t),i=this._resolveSrc(t),a=this.assets.get(t),o;if(r){let{loadFBXAsset:n,cloneFBXScene:r}=await e(async()=>{let{loadFBXAsset:e,cloneFBXScene:t}=await import(`./FBXModelLoader-C5MuOKY8.js`);return{loadFBXAsset:e,cloneFBXScene:t}},__vite__mapDeps([0,1]),import.meta.url);o=r,a||(a=await n(i),this.assets.set(t,a))}else{let{loadGLTFAsset:n,cloneGLTFScene:r}=await e(async()=>{let{loadGLTFAsset:e,cloneGLTFScene:t}=await import(`./GLTFModelLoader-CimlYRCX.js`);return{loadGLTFAsset:e,cloneGLTFScene:t}},__vite__mapDeps([2,1]),import.meta.url);o=r,a||(a=await n(i),this.assets.set(t,a))}return{...a,scene:await o(a.scene)}}async loadModels(e,t){let n=0,r=e.length,i=e.map(e=>{let i=typeof e==`string`?e:e.src,a=typeof e==`string`?null:e.alias;return this.loadModel(i,a).then(e=>(n++,t&&t(n/r),e))});return Promise.all(i)}async preloadAssets(e,t){let n=0,r=e.length,i=e.map(e=>{let{src:i,type:a,alias:o}=e,s;switch(a){case`image`:s=this.loadImage(i,o);break;case`audio`:s=this.loadAudio(i,o);break;case`audioClip`:s=this.loadAudioClip(i,o);break;case`video`:s=this.loadVideo(i,o);break;case`json`:s=this.loadJson(i,o);break;case`text`:s=this.loadText(i,o);break;case`font`:if(!e.fontName)throw Error(`Font name is required`);s=this.loadFont(i,e.fontName,o,e.weight||400);break;case`atlas`:s=this.loadAtlas(i,o,e.image??null);break;case`bmfont`:s=this.loadBitmapFont(i,o,e.pages??null);break;case`model`:s=this.loadModel(i,o);break;default:throw Error(`Unsupported type: ${a}`)}return s.then(e=>(n++,t&&t(n/r),e))});return Promise.all(i)}getAsset(e){let t=this.aliases.get(e);return t===void 0?this.assets.get(e):this.assets.get(t)}};var io=class e{static _pipeline=null;static warmupTexture(t){let n=ro.getTextureId(t);n&&e._pipeline?.warmupTexture(n)}static warmupTextures(t){for(let n=0;n<t.length;n++)e.warmupTexture(t[n])}static warmupText(e){!e.dynamic&&e._dirty&&(e instanceof nr?ar._bake(e):e instanceof Da&&or._bake(e))}static warmupNode(t){for(let n of t.getComponents().values())(n instanceof nr||n instanceof Da)&&e.warmupText(n);let n=t.children;for(let t=0;t<n.length;t++)e.warmupNode(n[t])}},ao=class{static ResolutionPolicy=vt;static GlobalEvents=yt;static Orientation=bt;static RendererType=xt;static BuiltInLayer=St;constructor(e={}){this.config=Object.assign({},Ct,e),this.config.editorMode&&Et(!0);let t=this.config.canvas??document.getElementById(`gameCanvas`);this.display=new Ot(t,this.config),this.config.backgroundColor&&(t.style.backgroundColor=this.config.backgroundColor),this.config.designWidth&&this.config.designHeight&&this.display.setDesignResolution(this.config.designWidth,this.config.designHeight,this.config.resolutionPolicy),this.config.pauseOnHide&&(this.display.emitter.on(yt.PAUSE,()=>this.pause()),this.display.emitter.on(yt.RESUME,()=>this.resume())),this.config.pauseOnBlur&&(this.display.emitter.on(yt.BLUR,()=>this.pause()),this.display.emitter.on(yt.FOCUS,()=>this.resume())),this.scene=null,this.running=!1,this.lastTime=0,this.deltaTime=0,this.accumulator=0,this.FIXED_STEP=this.config.fixedStep,this.MAX_FRAME_TIME=this.config.maxFrameTime,this.MAX_STEPS=this.config.maxSteps,this.renderQueue=new Gt(Ut.INITIAL_RENDER_QUEUE_CAPACITY),zt.initialize(this),this.rendererType=Ya.resolveType(this.config.renderType),this.renderPipeline=null,Ya.registerShaders(this.rendererType),Ya.registerMaterials(),this._pipelineReady=Ya.create(this.rendererType,this.display).then(e=>{this.renderPipeline=e,io._pipeline=e}),this.showStats=this.config.showStats,this._statsBoxShown=!1,this._inspector=this.config.showInspector?new qt(this):null,this.fps=0,this.frameCounter=0,this.fpsAccumulator=0,this.fpsLabel=this.config.fpsLabel??document.getElementById(`fps`)??null,this.fpsLabel&&(this.fpsLabel.innerHTML=``),this._loopHandle=null,this._useRAF=this.config.targetFPS<=0,this._paused=!1}setDesignResolution(e,t,n){this.display.setDesignResolution(e,t,n),this.scene&&(this.scene._rootNode.width=e,this.scene._rootNode.height=t)}runScene(e){this.scene&&(this.scene.onExit(),this.scene.removeAll(!0),this.scene.physicsSystem3D?.dispose(),this.scene.dispose()),Rt.removeAllListeners(),this.scene=e;let{designWidth:t,designHeight:n}=this.display;e._rootNode.width=t,e._rootNode.height=n,this.config.enable3D&&(this.config.sceneSystem3D?this.rendererType===xt.CANVAS?console.error(`[GameEngine] enable3D is not supported with the Canvas renderer. Three.js requires a WebGL2 context. Switch to renderType: RendererType.WEBGL.`):(this.rendererType===xt.WEBGPU&&console.warn(`[GameEngine] enable3D with WebGPU is EXPERIMENTAL — THREE.WebGPURenderer shares this engine's GPUDevice, but pass/encoder ordering with the 2D WebGPU pipeline is not yet coordinated (see docs/refactor.md's WebGPU renderer section). Use renderType: RendererType.WEBGL for production 3D.`),e._init3D(this.config.sceneSystem3D)):console.warn(`[GameEngine] enable3D is true but config.sceneSystem3D is null. Pass the 3D scene system: import { ThreeSceneSystem } from 'mini-game-engine/3d'; new GameEngine({ enable3D: true, sceneSystem3D: ThreeSceneSystem })`)),this.config.enablePhysics&&(this.config.physics?e._initPhysics(this.config.physics):console.warn(`[GameEngine] enablePhysics is true but config.physics is null. Pass the Matter module: new GameEngine({ enablePhysics: true, physics: Matter })`)),this.config.enablePhysics3D&&(this.config.physics3D?e._initPhysics3D(this.config.physics3D):console.warn(`[GameEngine] enablePhysics3D is true but config.physics3D is null. Pass the Rapier module: import * as RAPIER from "@dimforge/rapier3d"; new GameEngine({ enablePhysics3D: true, physics3D: RAPIER })`)),e._hasLoaded||(e._hasLoaded=!0,e.onLoad()),e.onEnter()}async start(){this.running||(await this._pipelineReady,this.config.orientation!==bt.AUTO&&screen.orientation?.lock&&screen.orientation.lock(this.config.orientation).catch(()=>{}),this.running=!0,this.lastTime=performance.now(),this._useRAF=this.config.targetFPS<=0,this._useRAF?this._rafLoop():this._fixedLoop())}stop(){this.running=!1,this._paused=!1,this._loopHandle!=null&&(this._useRAF?cancelAnimationFrame(this._loopHandle):clearTimeout(this._loopHandle)),this._loopHandle=null}destroy(){this.stop(),zt.destroy(),this.display.destroy(),io._pipeline===this.renderPipeline&&(io._pipeline=null)}pause(){this.running&&!this._paused&&(this._paused=!0,this._loopHandle!=null&&(this._useRAF?cancelAnimationFrame(this._loopHandle):clearTimeout(this._loopHandle)),this._loopHandle=null)}resume(){this.running&&this._paused&&(this._paused=!1,this.lastTime=performance.now(),this._useRAF?this._rafLoop():this._fixedLoop())}stepFrame(e=1/60){this._paused&&this.update(this.lastTime+e*1e3)}get isPaused(){return this._paused}setTargetFPS(e){let t=this.running;t&&this.stop(),this.config.targetFPS=e|0,this._useRAF=e<=0,t&&this.start()}updateStats(e){}_rafLoop=()=>{this.running&&(this.update(performance.now()),this._loopHandle=requestAnimationFrame(this._rafLoop))};_fixedLoop=()=>{if(!this.running)return;let e=1e3/Math.max(1,this.config.targetFPS);this.update(performance.now()),this._loopHandle=setTimeout(this._fixedLoop,e)};update(e){if(!this.scene)return;let t=this._updateClock(e);t!==null&&(this._executeFixedUpdate(),this._executeTweens(t),this._executeVariableUpdate(t),this._executeLateUpdate(t),this._executeRenderPipeline(t),this.updateStats(t))}_updateClock(e){if(!this.lastTime)return this.lastTime=e,null;let t=(e-this.lastTime)/1e3;return this.lastTime=e,t>this.MAX_FRAME_TIME&&(t=this.MAX_FRAME_TIME),this.accumulator+=t,t}_executeFixedUpdate(){let e=0,t=this.scene,n=t.scheduler;for(;this.accumulator>=this.FIXED_STEP&&e<this.MAX_STEPS;)n.executeFixedUpdate(this.FIXED_STEP),t.physicsSystem?.step(this.FIXED_STEP),t.physicsSystem3D?.step(this.FIXED_STEP),this.accumulator-=this.FIXED_STEP,e++}_executeTweens(e){kt.updateAll(e)}_executeVariableUpdate(e){let t=this.scene,n=t._pendingComponentStart;if(n.length>0){for(let e=0;e<n.length;e++){let t=n[e];t.node&&!t._started&&(t._started=!0,t.start())}n.length=0}t.spriteAnimationSystem.update(e),t.particleEmitterSystem.update(e),t.scheduler.executeUpdate(e),t.scheduler.executeComponentUpdate(e)}_executeLateUpdate(e){this.scene.scheduler.executeLateUpdate(e)}_executeRenderPipeline(e){Kt.reset();let t=this.scene;Ht.update(e,t),t.syncTopologyIndices(),t.runPreRenderUpdate(this.display.getVisibleRect()),this.renderPipeline.execute(this,t,this.renderQueue)}};At();var oo=class e extends fn{static Transition=Object.freeze({NONE:0,COLOR_TINT:1,SPRITE_SWAP:2,SCALE:3});static State=Object.freeze({NORMAL:`normal`,PRESSED:`pressed`,DISABLED:`disabled`,HOVERED:`hovered`});_transition=e.Transition.SCALE;_normalColor=`#ffffff`;_pressedColor=`#aaaaaa`;_disabledColor=`#666666`;_hoveredColor=`#dddddd`;_normalScale=1;_pressedScale=.93;_normalSprite=null;_pressedSprite=null;_disabledSprite=null;_hoveredSprite=null;target=null;_state=e.State.NORMAL;_interactable=!0;_touching=!1;_onClick=null;_onPress=null;_onRelease=null;_callbackCtx=null;get transition(){return this._transition}set transition(e){this._transition=e,this._applyTransition(this._state)}get normalColor(){return this._normalColor}set normalColor(e){this._normalColor=e,this._applyTransition(this._state)}get pressedColor(){return this._pressedColor}set pressedColor(e){this._pressedColor=e,this._applyTransition(this._state)}get disabledColor(){return this._disabledColor}set disabledColor(e){this._disabledColor=e,this._applyTransition(this._state)}get hoveredColor(){return this._hoveredColor}set hoveredColor(e){this._hoveredColor=e,this._applyTransition(this._state)}get normalScale(){return this._normalScale}set normalScale(e){this._normalScale=e,this._applyTransition(this._state)}get pressedScale(){return this._pressedScale}set pressedScale(e){this._pressedScale=e,this._applyTransition(this._state)}get normalSprite(){return this._normalSprite}set normalSprite(e){this._normalSprite=e,this._applyTransition(this._state)}get pressedSprite(){return this._pressedSprite}set pressedSprite(e){this._pressedSprite=e,this._applyTransition(this._state)}get disabledSprite(){return this._disabledSprite}set disabledSprite(e){this._disabledSprite=e,this._applyTransition(this._state)}get hoveredSprite(){return this._hoveredSprite}set hoveredSprite(e){this._hoveredSprite=e,this._applyTransition(this._state)}get interactable(){return this._interactable}set interactable(t){this._interactable=t,this._applyTransition(t?e.State.NORMAL:e.State.DISABLED)}get state(){return this._state}onClick(e,t){return this._onClick=e,this._callbackCtx=t,this}onPress(e,t){return this._onPress=e,this._callbackCtx=t,this}onRelease(e,t){return this._onRelease=e,this._callbackCtx=t,this}onEnable(){let e=this.node;e.on(U.POINTER_DOWN,this.handlePointerDown,this),e.on(U.POINTER_UP,this.handlePointerUp,this),e.on(U.POINTER_CANCEL,this.handlePointerUp,this),e.on(U.CLICK,this.handleClick,this),e.on(U.MOUSE_ENTER,this.handleMouseEnter,this),e.on(U.MOUSE_LEAVE,this.handleMouseLeave,this)}onDisable(){let e=this.node;e.off(U.POINTER_DOWN,this.handlePointerDown,this),e.off(U.POINTER_UP,this.handlePointerUp,this),e.off(U.POINTER_CANCEL,this.handlePointerUp,this),e.off(U.CLICK,this.handleClick,this),e.off(U.MOUSE_ENTER,this.handleMouseEnter,this),e.off(U.MOUSE_LEAVE,this.handleMouseLeave,this)}handlePointerDown(t){this._interactable&&(this._touching=!0,this._applyTransition(e.State.PRESSED),this._onPress&&this._onPress.call(this._callbackCtx,t),t.stopPropagation())}handlePointerUp(t){this._touching&&(this._touching=!1,this._interactable&&(this._applyTransition(e.State.NORMAL),t.stopPropagation()),this._onRelease&&this._onRelease.call(this._callbackCtx,t))}handleClick(e){this._interactable&&(this._onClick&&this._onClick.call(this._callbackCtx,e),e.stopPropagation())}handleMouseEnter(t){this._interactable&&!this._touching&&this._applyTransition(e.State.HOVERED)}handleMouseLeave(t){this._interactable&&(this._touching=!1,this._applyTransition(e.State.NORMAL))}_applyTransition(t){this._state=t;let n=this.target??this.node;if(n)switch(this._transition){case e.Transition.COLOR_TINT:{let e=this[`${t}Color`];if(n._components)for(let t of n._components.values()){let n=t;if(n.constructor.type!==`Label`){if(`color`in n){n.color=e;break}if(`tint`in n){n.tint=e;break}}}break}case e.Transition.SCALE:{let r=t===e.State.PRESSED?this._pressedScale:this._normalScale;n.scaleX=r,n.scaleY=r;break}case e.Transition.SPRITE_SWAP:{let e=this[`${t}Sprite`]??this._normalSprite;e&&n.image!==void 0&&(n.image=e);break}}}static type=`Button`;static schema={interactable:{type:`bool`,label:`Interactable`,group:`Button`},transition:{type:`enum`,label:`Transition`,group:`Button`,options:e.Transition},normalColor:{type:`color`,label:`Normal Color`,group:`Colors`},pressedColor:{type:`color`,label:`Pressed Color`,group:`Colors`},disabledColor:{type:`color`,label:`Disabled Color`,group:`Colors`},hoveredColor:{type:`color`,label:`Hovered Color`,group:`Colors`},normalScale:{type:`float`,label:`Normal Scale`,group:`Scale`,min:0},pressedScale:{type:`float`,label:`Pressed Scale`,group:`Scale`,min:0},normalSprite:{type:`string`,label:`Normal Sprite`,group:`Sprites`},pressedSprite:{type:`string`,label:`Pressed Sprite`,group:`Sprites`},disabledSprite:{type:`string`,label:`Disabled Sprite`,group:`Sprites`},hoveredSprite:{type:`string`,label:`Hovered Sprite`,group:`Sprites`}}};oo.Transition,oo.State,Object.freeze({LOOP:0,ONCE:1,PING_PONG:2,CLAMP_FOREVER:3});var so=`mini-game-engine.save`,co=8e3,lo=class{get name(){return``}async initialize(){}reportProgress(e){}async notifyReady(){}async sendScore(e){}async saveData(e){try{localStorage.setItem(so,JSON.stringify(e))}catch(e){this._warn(`saveData`,e)}}async loadData(){try{let e=localStorage.getItem(so);return e?JSON.parse(e):null}catch(e){return this._warn(`loadData`,e),null}}isAudioEnabled(){return!0}onAudioEnabledChange(e){return()=>{}}getLocale(){return typeof navigator<`u`&&navigator.language||`en`}get isAdCreative(){return!1}triggerCTA(e){}_warn(e,t){console.warn(`[platform${this.name?`:${this.name}`:``}] ${e} failed:`,t)}async _withTimeout(e,t,n=co){let r;try{return await Promise.race([e,new Promise((e,i)=>{r=setTimeout(()=>i(Error(`${t} did not settle within ${n}ms — not running inside ${this.name||`the host`}? Continuing without it.`)),n)})])}finally{clearTimeout(r)}}},uo=class extends lo{},fo=class extends lo{},po=class extends lo{},mo=class extends lo{},ho=class extends lo{},go=class extends lo{},_o={facebook:uo,telegram:fo,youtube:po,"google-playables":mo,"meta-playables":ho,"applovin-playables":go,"unity-playables":go};function vo(e=``){return new(_o[e]||lo)}(class extends fn{_clip=null;_volume=1;_loop=!1;_bus=`sfx`;autoPlay=!0;_sourceNode=null;_gainNode=null;_playing=!1;_pausedOffset=0;_startedAt=0;_wasPlayingBeforeDisable=!1;get clip(){return this._clip}set clip(e){this._stopSourceOnly(),this._clip=e,this._pausedOffset=0,this._playing=!1}get volume(){return this._volume}set volume(e){this._volume=e,this._gainNode&&(this._gainNode.gain.value=e)}get loop(){return this._loop}set loop(e){this._loop=e,this._sourceNode&&(this._sourceNode.loop=e)}get bus(){return this._bus}set bus(e){if(this._bus=e,this._gainNode){this._gainNode.disconnect();let t=no.getBusGain(e);t&&this._gainNode.connect(t)}}get isPlaying(){return this._playing}get duration(){return this._clip?.duration??0}get currentTime(){if(!this._playing)return this._pausedOffset;let e=no.getContext();if(!e)return this._pausedOffset;let t=this.duration||1;return(e.currentTime-this._startedAt)%t}play(e){if(e!==void 0&&(this.clip=e),!this._clip)return;let t=no.getContext();if(!t)return;if(this._stopSourceOnly(),!this._gainNode){this._gainNode=t.createGain();let e=no.getBusGain(this._bus);e&&this._gainNode.connect(e)}this._gainNode.gain.value=this._volume;let n=t.createBufferSource();n.buffer=this._clip.buffer,n.loop=this._loop,n.connect(this._gainNode),n.onended=()=>{this._sourceNode===n&&(this._sourceNode=null,this._playing=!1,this._pausedOffset=0)};let r=this._pausedOffset%(this.duration||1);n.start(0,r),this._sourceNode=n,this._startedAt=t.currentTime-r,this._playing=!0}pause(){this._playing&&=(this._pausedOffset=this.currentTime,this._stopSourceOnly(),!1)}resume(){this.play()}stop(){this._stopSourceOnly(),this._pausedOffset=0,this._playing=!1}onEnable(){this._wasPlayingBeforeDisable?(this._wasPlayingBeforeDisable=!1,this.play()):this.autoPlay&&this._clip&&!this._playing&&this.play()}onDisable(){this._wasPlayingBeforeDisable=this._playing,this._playing&&this.pause()}onDestroy(){this._stopSourceOnly(),this._gainNode&&=(this._gainNode.disconnect(),null),this._clip=null}_stopSourceOnly(){let e=this._sourceNode;if(e){e.onended=null;try{e.stop()}catch{}e.disconnect(),this._sourceNode=null}}static type=`AudioSource`;static schema={volume:{type:`float`,label:`Volume`,group:`Audio`,min:0,max:1},loop:{type:`bool`,label:`Loop`,group:`Audio`},autoPlay:{type:`bool`,label:`Auto Play`,group:`Audio`},bus:{type:`enum`,label:`Bus`,group:`Audio`,options:Object.freeze([`music`,`sfx`])}}});function yo(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var xo={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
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
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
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
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
#include <cube_uv_reflection_fragment>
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
#include <cube_uv_reflection_fragment>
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`},K={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new M},probesMax:{value:new M},probesResolution:{value:new M}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},So={basic:{uniforms:nt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:xo.meshbasic_vert,fragmentShader:xo.meshbasic_frag},lambert:{uniforms:nt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:xo.meshlambert_vert,fragmentShader:xo.meshlambert_frag},phong:{uniforms:nt([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xo.meshphong_vert,fragmentShader:xo.meshphong_frag},standard:{uniforms:nt([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xo.meshphysical_vert,fragmentShader:xo.meshphysical_frag},toon:{uniforms:nt([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new De(0)}}]),vertexShader:xo.meshtoon_vert,fragmentShader:xo.meshtoon_frag},matcap:{uniforms:nt([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:xo.meshmatcap_vert,fragmentShader:xo.meshmatcap_frag},points:{uniforms:nt([K.points,K.fog]),vertexShader:xo.points_vert,fragmentShader:xo.points_frag},dashed:{uniforms:nt([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xo.linedashed_vert,fragmentShader:xo.linedashed_frag},depth:{uniforms:nt([K.common,K.displacementmap]),vertexShader:xo.depth_vert,fragmentShader:xo.depth_frag},normal:{uniforms:nt([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:xo.meshnormal_vert,fragmentShader:xo.meshnormal_frag},sprite:{uniforms:nt([K.sprite,K.fog]),vertexShader:xo.sprite_vert,fragmentShader:xo.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xo.background_vert,fragmentShader:xo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:xo.backgroundCube_vert,fragmentShader:xo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xo.cube_vert,fragmentShader:xo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xo.equirect_vert,fragmentShader:xo.equirect_frag},distance:{uniforms:nt([K.common,K.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xo.distance_vert,fragmentShader:xo.distance_frag},shadow:{uniforms:nt([K.lights,K.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:xo.shadow_vert,fragmentShader:xo.shadow_frag}};So.physical={uniforms:nt([So.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:xo.meshphysical_vert,fragmentShader:xo.meshphysical_frag};var Co={r:0,b:0,g:0},wo=new ke,To=new z;To.set(-1,0,0,0,1,0,0,0,1);function Eo(e,t,n,r,i,a){let o=new De(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new L(new F(1,1,1),new g({name:`BackgroundCubeMaterial`,uniforms:be(So.backgroundCube.uniforms),vertexShader:So.backgroundCube.vertexShader,fragmentShader:So.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(To),l.material.toneMapped=Te.getTransfer(i.colorSpace)!==ee,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new L(new T(2,2),new g({name:`BackgroundMaterial`,uniforms:be(So.background.uniforms),vertexShader:So.background.vertexShader,fragmentShader:So.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Te.getTransfer(i.colorSpace)!==ee,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(Co,Ee(e)),n.buffers.color.setClear(Co.r,Co.g,Co.b,r,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:m,addToRenderList:h,dispose:v}}function Do(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Oo(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ko(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(N(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&N(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ao(e){let t=this,n=null,r=0,i=!1,a=!1,o=new S,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var jo=4,Mo=[.125,.215,.35,.446,.526,.582],No=20,Po=256,Fo=new n,Io=new De,Lo=null,Ro=0,zo=0,Bo=!1,Vo=new M,Ho=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Vo}=i;Lo=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Lo,Ro,zo),this._renderer.xr.enabled=Bo,e.scissorTest=!1,Go(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lo=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_e,minFilter:_e,generateMipmaps:!1,type:m,format:p,colorSpace:I,depthBuffer:!1},r=Wo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wo(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Uo(r)),this._blurMaterial=qo(r,e,t),this._ggxMaterial=Ko(r,e,t)}return r}_compileMaterial(e){let t=new L(new $e,e);this._renderer.compile(t,Fo)}_sceneToCubeUV(e,t,n,r,i){let a=new Ne(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Io),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new L(new F,new he({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Io),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Go(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jo());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Go(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Fo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-jo?n-d+jo:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Go(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Fo),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Go(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Fo)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&ze(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):No;m>No&&N(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${No}`);let h=[],g=0;for(let e=0;e<No;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Go(t,3*v*(r>_-jo?r-_+jo:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Fo)}};function Uo(e){let t=[],n=[],r=[],i=e,a=e-jo+1+Mo.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-jo?s=Mo[o-e+jo-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new $e;h.setAttribute(`position`,new R(f,3)),h.setAttribute(`uv`,new R(p,2)),h.setAttribute(`faceIndex`,new R(m,1)),r.push(new L(h,null)),i>jo&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function Wo(e,t,n){let r=new Ie(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Go(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Ko(e,t,n){return new g({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Po,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function qo(e,t,n){let r=new Float32Array(No),i=new M(0,1,0);return new g({name:`SphericalGaussianBlur`,defines:{n:No,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Jo(){return new g({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yo(){return new g({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Zo=class extends Ie{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ve(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new F(5,5,5),i=new g({name:`CubemapFromEquirect`,uniforms:be(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new L(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_e),new tt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Qo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Zo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ho(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ho(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function $o(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&st(`WebGLRenderer: `+e+` extension not supported.`),t}}}function es(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?_:qe)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ts(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function ns(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ze(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function rs(e,t,n){let r=new WeakMap,i=new He;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new it(h,p,m,u);g.type=y,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new je(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function is(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var as={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function os(e,t,r,i,a,o){let s=new Ie(t,r,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,depthTexture:a?new E(t,r):void 0}),c=new Ie(t,r,{type:m,depthBuffer:!1,stencilBuffer:!1}),l=new $e;l.setAttribute(`position`,new h([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new h([0,2,0,0,2,0],2));let u=new at({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new L(l,u),f=new n(-1,1,1,-1,0,1),p=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){s.setSize(e,t),c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=s.width,n=s.height;for(let e=0;e<b.length;e++){let r=b[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(s),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=s,r=c;for(let i=0;i<b.length;i++){let a=b[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(p!==e.outputColorSpace||g!==e.toneMapping){p=e.outputColorSpace,g=e.toneMapping,u.defines={},Te.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=as[g];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(d,f),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),c.dispose(),l.dispose(),u.dispose()}}var ss=new f,cs=new E(1,1),ls=new it,us=new r,ds=new ve,fs=[],ps=[],ms=new Float32Array(16),hs=new Float32Array(9),gs=new Float32Array(4);function _s(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fs[i];if(a===void 0&&(a=new Float32Array(i),fs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ys(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bs(e,t){let n=ps[t];n===void 0&&(n=new Int32Array(t),ps[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vs(n,t))return;e.uniform2fv(this.addr,t),ys(n,t)}}function Cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vs(n,t))return;e.uniform3fv(this.addr,t),ys(n,t)}}function ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vs(n,t))return;e.uniform4fv(this.addr,t),ys(n,t)}}function Ts(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ys(n,t)}else{if(vs(n,r))return;gs.set(r),e.uniformMatrix2fv(this.addr,!1,gs),ys(n,r)}}function Es(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ys(n,t)}else{if(vs(n,r))return;hs.set(r),e.uniformMatrix3fv(this.addr,!1,hs),ys(n,r)}}function Ds(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ys(n,t)}else{if(vs(n,r))return;ms.set(r),e.uniformMatrix4fv(this.addr,!1,ms),ys(n,r)}}function Os(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vs(n,t))return;e.uniform2iv(this.addr,t),ys(n,t)}}function As(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vs(n,t))return;e.uniform3iv(this.addr,t),ys(n,t)}}function js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vs(n,t))return;e.uniform4iv(this.addr,t),ys(n,t)}}function Ms(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vs(n,t))return;e.uniform2uiv(this.addr,t),ys(n,t)}}function Ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vs(n,t))return;e.uniform3uiv(this.addr,t),ys(n,t)}}function Fs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vs(n,t))return;e.uniform4uiv(this.addr,t),ys(n,t)}}function Is(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(cs.compareFunction=n.isReversedDepthBuffer()?518:515,a=cs):a=ss,n.setTexture2D(t||a,i)}function Ls(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||us,i)}function Rs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ds,i)}function zs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ls,i)}function Bs(e){switch(e){case 5126:return xs;case 35664:return Ss;case 35665:return Cs;case 35666:return ws;case 35674:return Ts;case 35675:return Es;case 35676:return Ds;case 5124:case 35670:return Os;case 35667:case 35671:return ks;case 35668:case 35672:return As;case 35669:case 35673:return js;case 5125:return Ms;case 36294:return Ns;case 36295:return Ps;case 36296:return Fs;case 35678:case 36198:case 36298:case 36306:case 35682:return Is;case 35679:case 36299:case 36307:return Ls;case 35680:case 36300:case 36308:case 36293:return Rs;case 36289:case 36303:case 36311:case 36292:return zs}}function Vs(e,t){e.uniform1fv(this.addr,t)}function Hs(e,t){let n=_s(t,this.size,2);e.uniform2fv(this.addr,n)}function Us(e,t){let n=_s(t,this.size,3);e.uniform3fv(this.addr,n)}function Ws(e,t){let n=_s(t,this.size,4);e.uniform4fv(this.addr,n)}function Gs(e,t){let n=_s(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ks(e,t){let n=_s(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qs(e,t){let n=_s(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Js(e,t){e.uniform1iv(this.addr,t)}function Ys(e,t){e.uniform2iv(this.addr,t)}function Xs(e,t){e.uniform3iv(this.addr,t)}function Zs(e,t){e.uniform4iv(this.addr,t)}function Qs(e,t){e.uniform1uiv(this.addr,t)}function $s(e,t){e.uniform2uiv(this.addr,t)}function ec(e,t){e.uniform3uiv(this.addr,t)}function tc(e,t){e.uniform4uiv(this.addr,t)}function nc(e,t,n){let r=this.cache,i=t.length,a=bs(n,i);vs(r,a)||(e.uniform1iv(this.addr,a),ys(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?cs:ss;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function rc(e,t,n){let r=this.cache,i=t.length,a=bs(n,i);vs(r,a)||(e.uniform1iv(this.addr,a),ys(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||us,a[e])}function ic(e,t,n){let r=this.cache,i=t.length,a=bs(n,i);vs(r,a)||(e.uniform1iv(this.addr,a),ys(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ds,a[e])}function ac(e,t,n){let r=this.cache,i=t.length,a=bs(n,i);vs(r,a)||(e.uniform1iv(this.addr,a),ys(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ls,a[e])}function oc(e){switch(e){case 5126:return Vs;case 35664:return Hs;case 35665:return Us;case 35666:return Ws;case 35674:return Gs;case 35675:return Ks;case 35676:return qs;case 5124:case 35670:return Js;case 35667:case 35671:return Ys;case 35668:case 35672:return Xs;case 35669:case 35673:return Zs;case 5125:return Qs;case 36294:return $s;case 36295:return ec;case 36296:return tc;case 35678:case 36198:case 36298:case 36306:case 35682:return nc;case 35679:case 36299:case 36307:return rc;case 35680:case 36300:case 36308:case 36293:return ic;case 36289:case 36303:case 36311:case 36292:return ac}}var sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bs(t.type)}},cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oc(t.type)}},lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;function dc(e,t){e.seq.push(t),e.map[t.id]=t}function fc(e,t,n){let r=e.name,i=r.length;for(uc.lastIndex=0;;){let a=uc.exec(r),o=uc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){dc(n,l===void 0?new sc(s,e,t):new cc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new lc(s),dc(n,e)),n=e}}}var pc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hc=37297,gc=0;function _c(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var vc=new z;function yc(e){Te._getMatrix(vc,Te.workingColorSpace,e);let t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(e)){case Le:return[t,`LinearTransferOETF`];case ee:return[t,`sRGBTransferOETF`];default:return N(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function bc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_c(e.getShaderSource(t),r)}return i}function xc(e,t){let n=yc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Sc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Cc(e,t){let n=Sc[t];return n===void 0?(N(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var wc=new M;function Tc(){return Te.getLuminanceCoefficients(wc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${wc.x.toFixed(4)}, ${wc.y.toFixed(4)}, ${wc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ec(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(kc).join(`
`)}function Dc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Oc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function kc(e){return e!==``}function Ac(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(e){return e.replace(Mc,Fc)}var Pc=new Map;function Fc(e,t){let n=xo[t];if(n===void 0){let e=Pc.get(t);if(e!==void 0)n=xo[e],N(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Nc(n)}var Ic=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(e){return e.replace(Ic,Rc)}function Rc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function zc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Bc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Vc(e){return Bc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Hc={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Uc(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Hc[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Wc={302:`ENVMAP_MODE_REFRACTION`};function Gc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Wc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Kc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function qc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Kc[e.combine]||`ENVMAP_BLENDING_NONE`}function Jc(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Yc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Vc(n),l=Uc(n),u=Gc(n),d=qc(n),f=Jc(n),p=Ec(n),m=Dc(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(kc).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(kc).join(`
`),_.length>0&&(_+=`
`)):(g=[zc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(kc).join(`
`),_=[zc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xo.tonemapping_pars_fragment,n.toneMapping===0?``:Cc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xo.colorspace_pars_fragment,xc(`linearToOutputTexel`,n.outputColorSpace),Tc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(kc).join(`
`)),o=Nc(o),o=Ac(o,n),o=jc(o,n),s=Nc(s),s=Ac(s,n),s=jc(s,n),o=Lc(o),s=Lc(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=mc(i,i.VERTEX_SHADER,y),S=mc(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=bc(i,x,`vertex`),n=bc(i,S,`fragment`);ze(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):N(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new pc(i,h),T=Oc(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,hc)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gc++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Xc=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qc(e),t.set(e,n)),n}},Qc=class{constructor(e){this.id=Xc++,this.code=e,this.usedTimes=0}};function $c(e){return e===1030||e===37490||e===36285}function el(e,t,n,r,i,a){let o=new Se,s=new Zc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&N(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,ee,te;if(C){let e=So[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,te=t.id}let k=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=h.isInstancedMesh===!0,re=h.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,se=!!i.aoMap,j=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.dispersion>0,M=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,P=me&&!!i.anisotropyMap,F=he&&!!i.clearcoatMap,ye=he&&!!i.clearcoatNormalMap,I=he&&!!i.clearcoatRoughnessMap,be=M&&!!i.iridescenceMap,xe=M&&!!i.iridescenceThicknessMap,Se=_e&&!!i.sheenColorMap,Ce=_e&&!!i.sheenRoughnessMap,we=!!i.specularMap,Ee=!!i.specularColorMap,L=!!i.specularIntensityMap,De=ve&&!!i.transmissionMap,Oe=ve&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:re,batchingColor:re&&h._colorsTexture!==null,instancing:A,instancingColor:A&&h.instanceColor!==null,instancingMorph:A&&h.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapCubeUVHeight:S,aoMap:se,lightMap:j,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&$c(i.normalMap.format),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:P,clearcoat:he,clearcoatMap:F,clearcoatNormalMap:ye,clearcoatRoughnessMap:I,dispersion:ge,iridescence:M,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:_e,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Ee,specularIntensityMap:L,transmission:ve,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:i.combine,mapUv:ie&&m(i.map.channel),aoMapUv:se&&m(i.aoMap.channel),lightMapUv:j&&m(i.lightMap.channel),bumpMapUv:ce&&m(i.bumpMap.channel),normalMapUv:le&&m(i.normalMap.channel),displacementMapUv:ue&&m(i.displacementMap.channel),emissiveMapUv:de&&m(i.emissiveMap.channel),metalnessMapUv:fe&&m(i.metalnessMap.channel),roughnessMapUv:pe&&m(i.roughnessMap.channel),anisotropyMapUv:P&&m(i.anisotropyMap.channel),clearcoatMapUv:F&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:we&&m(i.specularMap.channel),specularColorMapUv:Ee&&m(i.specularColorMap.channel),specularIntensityMapUv:L&&m(i.specularIntensityMap.channel),transmissionMapUv:De&&m(i.transmissionMap.channel),thicknessMapUv:Oe&&m(i.thicknessMap.channel),alphaMapUv:Ae&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(ie||Ae),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&Te.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&Te.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=So[t];n=fe.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Yc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function tl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function nl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function il(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t,a){n.length>1&&n.sort(e||nl),r.length>1&&r.sort(t||rl),i.length>1&&i.sort(t||rl),a&&(n.reverse(),r.reverse(),i.reverse())}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function al(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new il,e.set(t,[i])):n>=r.length?(i=new il,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ol(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new M,color:new De};break;case`SpotLight`:n={position:new M,direction:new M,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new M,color:new De,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new M,skyColor:new De,groundColor:new De};break;case`RectAreaLight`:n={color:new De,position:new M,halfWidth:new M,halfHeight:new M}}return e[t.id]=n,n}}}function sl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var cl=0;function ll(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ul(e){let t=new ol,n=sl(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new M);let i=new M,a=new ke,o=new ke;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(ll);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=cl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function dl(e){let t=new ul(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function fl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new dl(e),t.set(n,[a])):r>=i.length?(a=new dl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var pl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ml=`uniform sampler2D shadow_pass;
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
}`,hl=[new M(1,0,0),new M(-1,0,0),new M(0,1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1)],gl=[new M(0,-1,0),new M(0,-1,0),new M(0,0,1),new M(0,0,-1),new M(0,-1,0),new M(0,-1,0)],_l=new ke,vl=new M,yl=new M;function bl(e,t,n){let r=new dt,i=new je,a=new je,o=new He,s=new rt,l=new ut,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new g({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:pl,fragmentShader:ml}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let _=new $e;_.setAttribute(`position`,new R(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new L(_,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,s){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(N(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=x!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){N(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){N(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Ie(i.x,i.y,{format:re,type:m,minFilter:_e,magFilter:_e,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new E(i.x,i.y,y),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=c,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ae,f.map.depthTexture.magFilter=ae}else u.isPointLight?(f.map=new Zo(i.x),f.map.depthTexture=new ct(i.x,xe)):(f.map=new Ie(i.x,i.y),f.map.depthTexture=new E(i.x,i.y,xe)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=c,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=_e,f.map.depthTexture.magFilter=_e):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ae,f.map.depthTexture.magFilter=ae);f.camera.updateProjectionMatrix()}let v=f.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<v;t++){if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),vl.setFromMatrixPosition(u.matrixWorld),e.position.copy(vl),yl.copy(e.position),yl.add(hl[t]),e.up.copy(gl[t]),e.lookAt(yl),e.updateMatrixWorld(),n.makeTranslation(-vl.x,-vl.y,-vl.z),_l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(_l,e.coordinateSystem,e.reversedDepth)}else f.updateMatrices(u);r=f.getFrustum(),w(n,s,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,s),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(v);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Ie(i.x,i.y,{format:re,type:m})),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,v,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value=n.mapSize,h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,v,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=C(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)w(c[e],i,a,o,s)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function xl(e,t){function n(){let t=!1,n=new He,r=null,i=new He(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?pe(e.DEPTH_TEST):me(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=D[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?pe(e.STENCIL_TEST):me(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new De(0,0,0),T=0,E=!1,O=null,ee=null,te=null,k=null,ne=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,ie=0,ae=e.getParameter(e.VERSION);ae.indexOf(`WebGL`)===-1?ae.indexOf(`OpenGL ES`)!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),re=ie>=2):(ie=parseFloat(/^WebGL (\d)/.exec(ae)[1]),re=ie>=1);let oe=null,se={},j=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),le=new He().fromArray(j),ue=new He().fromArray(ce);function de(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let fe={};fe[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),pe(e.DEPTH_TEST),o.setFunc(3),F(!1),ye(1),pe(e.CULL_FACE),N(0);function pe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function me(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function he(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ge(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function M(t){return h!==t&&(e.useProgram(t),h=t,!0)}let _e={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};_e[103]=e.MIN,_e[104]=e.MAX;let ve={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function N(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(me(e.BLEND),g=!1);return}if(g===!1&&(pe(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ze(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ze(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ze(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ze(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(_e[n],_e[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ve[r],ve[i],ve[o],ve[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function P(t,n){t.side===2?me(e.CULL_FACE):pe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),F(r),t.blending===1&&t.transparent===!1?N(0):N(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?pe(e.SAMPLE_ALPHA_TO_COVERAGE):me(e.SAMPLE_ALPHA_TO_COVERAGE)}function F(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ye(t){t===0?me(e.CULL_FACE):(pe(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function I(t){t!==te&&(re&&e.lineWidth(t),te=t)}function be(t,n,r){t?(pe(e.POLYGON_OFFSET_FILL),(k!==n||ne!==r)&&(k=n,ne=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):me(e.POLYGON_OFFSET_FILL)}function xe(t){t?pe(e.SCISSOR_TEST):me(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+A-1),oe!==t&&(e.activeTexture(t),oe=t)}function Ce(t,n,r){r===void 0&&(r=oe===null?e.TEXTURE0+A-1:oe);let i=se[r];i===void 0&&(i={type:void 0,texture:void 0},se[r]=i),(i.type!==t||i.texture!==n)&&(oe!==r&&(e.activeTexture(r),oe=r),e.bindTexture(t,n||fe[t]),i.type=t,i.texture=n)}function we(){let t=se[oe];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){ze(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){ze(`WebGLState:`,e)}}function L(){try{e.texSubImage2D(...arguments)}catch(e){ze(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){ze(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ze(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ze(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){ze(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){ze(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){ze(`WebGLState:`,e)}}function Pe(){try{e.texImage3D(...arguments)}catch(e){ze(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function R(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){le.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),le.copy(t))}function Le(t){ue.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ue.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function z(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function B(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},oe=null,se={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new De(0,0,0),T=0,E=!1,O=null,ee=null,te=null,k=null,ne=null,le.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:pe,disable:me,bindFramebuffer:he,drawBuffers:ge,useProgram:M,setBlending:N,setMaterial:P,setFlipSided:F,setCullFace:ye,setLineWidth:I,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:Pe,pixelStorei:R,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:z,texStorage2D:je,texStorage3D:Me,texSubImage2D:L,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:Le,reset:B}}function Sl(e,t,n,r,i,c,l){let d=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,f=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),p=new je,m=new WeakMap,h=new Set,g,_=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):Ge(`canvas`)}function b(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=y(n,a));let o=t?y(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),N(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&N(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];N(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||N(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Le:Te.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,N(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),ee(t),t.isVideoTexture&&m.delete(t),t.isHTMLTexture&&h.delete(t)}function O(e){let t=e.target;t.removeEventListener(`dispose`,O),k(t)}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=_.get(i);delete a[n.__cacheKey],l.memory.textures--}function k(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),l.memory.textures--),r.remove(i[t])}r.remove(t)}let ne=0;function A(){ne=0}function re(){return ne}function ie(e){ne=e}function oe(){let e=ne;return e>=i.maxTextures&&N(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e}function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function j(t,i){let a=r.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)N(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)N(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){ve(a,t,i);return}t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){ve(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){P(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[o]:e.REPEAT,[Re]:e.CLAMP_TO_EDGE,[ot]:e.MIRRORED_REPEAT},fe={[ae]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[u]:e.NEAREST_MIPMAP_LINEAR,[_e]:e.LINEAR,[Xe]:e.LINEAR_MIPMAP_NEAREST,[Ue]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&N(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function M(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let l=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(l=e.TEXTURE_3D);let u=he(t,o),d=o.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+s);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Te.getPrimaries(Te.workingColorSpace),r=o.colorSpace===``?null:Te.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=b(o.image,!1,i.maxTextureSize);t=Me(o,t);let r=c.convert(o.format,o.colorSpace),p=c.convert(o.type),m=w(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);me(l,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||u===!0,C=d.dataReady,D=E(o,t);if(o.isDepthTexture)m=T(o.format===a,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,D,m,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,r,p,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,D,m,t.width,t.height),C&&M(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,m,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],o.format!==1023){if(r!==null){if(v){if(C){if(o.layerUpdates.size>0){let t=Oe(g.width,g.height,o.format,o.type);for(let a of o.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,g.width,g.height,t.depth,0,g.data,0,0)}else N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?C&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,p,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,g.width,g.height,t.depth,0,r,p,g.data)}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,D,m,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],o.format===1023?v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,p,g.data):n.texImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,r,p,g.data):r===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?C&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,m,t.width,t.height,t.depth),C){if(o.layerUpdates.size>0){let i=Oe(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,D,m,t.width,t.height,t.depth),C&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,D,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<D;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),h.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ne(_[0]);n.texStorage2D(e.TEXTURE_2D,D,m,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?C&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,g):n.texImage2D(e.TEXTURE_2D,t,m,r,p,g);o.generateMipmaps=!1}else if(v){if(y){let r=Ne(t);n.texStorage2D(e.TEXTURE_2D,D,m,r.width,r.height)}C&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);x(o)&&S(l),f.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function P(t,a,o){if(a.image.length!==6)return;let s=he(t,a),l=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+o);let u=r.get(l);if(l.version!==u.__version||s===!0){n.activeTexture(e.TEXTURE0+o);let t=Te.getPrimaries(Te.workingColorSpace),r=a.colorSpace===``?null:Te.getPrimaries(a.colorSpace),d=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=a.isCompressedTexture||a.image[0].isCompressedTexture,p=a.image[0]&&a.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(a.image[e],!0,i.maxCubemapSize):m[e]=p?a.image[e].image:a.image[e],m[e]=Me(a,m[e]);let h=m[0],g=c.convert(a.format,a.colorSpace),_=c.convert(a.type),v=w(a.internalFormat,g,_,a.normalized,a.colorSpace),y=a.isVideoTexture!==!0,C=u.__version===void 0||s===!0,T=l.dataReady,D=E(a,h);me(e.TEXTURE_CUBE_MAP,a);let O;if(f){y&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,v,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];a.format===1023?y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?N(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(O=a.mipmaps,y&&C){O.length>0&&D++;let t=Ne(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(a)&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function F(t,i,a,o,s,l){let u=c.convert(a.format,a.colorSpace),f=c.convert(a.type),p=w(a.internalFormat,u,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,l,p,t,r,i.depth,0,u,f,null):n.texImage2D(s,l,p,t,r,0,u,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(i)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,De(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=c.convert(a.format,a.colorSpace),s=c.convert(a.type),l=w(a.internalFormat,o,s,a.normalized,a.colorSpace);ke(n)?d.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,De(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,De(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function I(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);if(s.__renderTarget=i,(!s.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),o){if(s.__webglInit===void 0&&(s.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,D)),s.__webglTexture===void 0){s.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),me(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=c.convert(i.depthTexture.format),r=c.convert(i.depthTexture.type),a;i.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,a,i.width,i.height,0,t,r,null)}}else j(i.depthTexture,0);let l=s.__webglTexture,u=De(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ke(i)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(i.depthTexture.format===1027)ke(i)?d.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)I(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?I(i.__webglFramebuffer[0],t,0):I(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)}function Se(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,O);let s=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=s.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,l.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),l.memory.textures++)}if(t.samples>0&&ke(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=c.convert(r.format,r.colorSpace),o=c.convert(r.type),l=w(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=De(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)&&S(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),me(l,o),F(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),x(o)&&S(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),me(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)&&S(r),n.unbindTexture()}t.depthBuffer&&be(t)}function Ce(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}}let we=[],Ee=[];function L(t){if(t.samples>0){if(ke(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let d=t.texture.mipmaps;d&&d.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),f===!0&&(we.length=0,Ee.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(we.push(c),Ee.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ee)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&f){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function De(e){return Math.min(i.maxSamples,e.samples)}function ke(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=l.render.frame;m.get(e)!==t&&(m.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Te.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&N(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ze(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(p.width=e.naturalWidth||e.width,p.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(p.width=e.displayWidth,p.height=e.displayHeight):(p.width=e.width,p.height=e.height),p}this.allocateTextureUnit=oe,this.resetTextureUnits=A,this.getTextureUnits=re,this.setTextureUnits=ie,this.setTexture2D=j,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=xe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=F,this.useMultisampledRTT=ke,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function Cl(e,t){function n(n,r=``){let i,a=Te.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var wl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tl=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new C(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new g({vertexShader:wl,fragmentShader:Tl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new T(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends x{constructor(e,t){super();let n=this,r=null,i=1,o=null,s=`local-floor`,l=1,u=null,d=null,f=null,m=null,h=null,g=null,_=typeof XRWebGLBinding<`u`,v=new El,y={},b=t.getContextAttributes(),x=null,S=null,w=[],T=[],D=new je,O=null,ee=new Ne;ee.viewport=new He;let k=new Ne;k.viewport=new He;let ne=[ee,k],A=new Ae,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new et,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new et,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new et,w[e]=t),t.getHandSpace()};function ae(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}re=null,ie=null,v.reset();for(let e in y)delete y[e];e.setRenderTarget(x),h=null,m=null,f=null,r=null,S=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&N(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(d){if(r=d,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,o=null,s=null;b.depth&&(s=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?a:c,o=b.stencil?te:xe);let l={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};f=this.getBinding(),m=f.createProjectionLayer(l),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),S=new Ie(m.textureWidth,m.textureHeight,{format:p,type:de,depthTexture:new E(m.textureWidth,m.textureHeight,o,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};h=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new Ie(h.framebufferWidth,h.framebufferHeight,{format:p,type:de,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(s),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}let j=new M,le=new M;function ue(e,t,n){j.setFromMatrixPosition(t.matrixWorld),le.setFromMatrixPosition(n.matrixWorld);let r=j.distanceTo(le),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function fe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),A.near=k.near=ee.near=t,A.far=k.far=ee.far=n,(re!==A.near||ie!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),re=A.near,ie=A.far),A.layers.mask=e.layers.mask|6,ee.layers.mask=A.layers.mask&-5,k.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;fe(A,i);for(let e=0;e<a.length;e++)fe(a[e],i);a.length===2?ue(A,ee,k):A.projectionMatrix.copy(ee.projectionMatrix),pe(e,A,i)};function pe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ce*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(m!==null||h!==null)return l},this.setFoveation=function(e){l=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(A)},this.getCameraTexture=function(e){return y[e]};let me=null;function he(t,i){if(d=i.getViewerPose(u||o),g=i,d!==null){let t=d.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(h!==null)a=h.getViewport(r);else{let t=f.getViewSubImage(m,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new Ne,o.layers.enable(n),o.viewport=new He,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&_){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&_){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new C,y[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,u||o)}me&&me(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),g=null}let ge=new yo;ge.setAnimationLoop(he),this.setAnimationLoop=function(e){me=e},this.dispose=function(){}}},Ol=new ke,kl=new z;kl.set(-1,0,0,0,1,0,0,0,1);function Al(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ee(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ol.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(kl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function jl(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return ze(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?N(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):N(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Ml=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nl=null;function Pl(){return Nl===null&&(Nl=new ie(Ml,16,16,re,m),Nl.name=`DFG_LUT`,Nl.minFilter=_e,Nl.magFilter=_e,Nl.wrapS=Re,Nl.wrapT=Re,Nl.generateMipmaps=!1,Nl.needsUpdate=!0),Nl}var Fl=class{constructor(e={}){let{canvas:t=we(),context:n=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=de}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=o;let _=h,y=new Set([v,i,l]),b=new Set([de,xe,Je,te,Ze,Be]),x=new Uint32Array(4),S=new Int32Array(4),C=new M,T=null,E=null,D=[],O=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,ne=!1,A=null,re=null,ie=null,ae=null;this._outputColorSpace=w;let oe=0,se=0,j=null,ce=-1,le=null,ue=new He,fe=new He,pe=null,he=new De(0),ge=0,_e=t.width,ve=t.height,P=1,F=null,I=null,be=new He(0,0,_e,ve),Se=new He(0,0,_e,ve),Ce=!1,Ee=new dt,L=!1,Oe=!1,Ae=new ke,je=new M,Me=new He,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return j===null?P:1}let R=n;function Le(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,ht,!1),t.addEventListener(`webglcontextrestored`,gt,!1),t.addEventListener(`webglcontextcreationerror`,_t,!1),R===null){let t=`webgl2`;if(R=Le(t,e),R===null)throw Le(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw ze(`WebGLRenderer: `+e.message),e}let Re,z,B,Ve,We,Ge,Ke,qe,Ye,Xe,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,ut,ft;function pt(){Re=new $o(R),Re.init(),ct=new Cl(R,Re),z=new ko(R,Re,e,ct),B=new xl(R,Re),z.reversedDepthBuffer&&p&&B.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),Ve=new ns(R),We=new tl,Ge=new Sl(R,Re,B,We,z,ct,Ve),Ke=new Qo(k),qe=new bo(R),ut=new Do(R,qe),Ye=new es(R,qe,Ve,ut),Xe=new is(R,Ye,qe,ut,Ve),at=new rs(R,z,Ge),nt=new Ao(We),Qe=new el(k,Ke,Re,z,ut,nt),$e=new Al(k,We),et=new al,tt=new fl(Re),it=new Eo(k,Ke,B,Xe,g,c),rt=new bl(k,Xe,z),ft=new jl(R,Ve,z,B),ot=new Oo(R,Re,Ve),st=new ts(R,Re,Ve),Ve.programs=Qe.programs,k.capabilities=z,k.extensions=Re,k.properties=We,k.renderLists=et,k.shadowMap=rt,k.state=B,k.info=Ve}pt(),_!==1009&&(ee=new os(_,t.width,t.height,s,r,a));let mt=new Dl(k,R);this.xr=mt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(e){e!==void 0&&(P=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){if(mt.isPresenting){N(`WebGLRenderer: Can't change size while VR device is presenting.`);return}_e=e,ve=n,t.width=Math.floor(e*P),t.height=Math.floor(n*P),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(_e*P,ve*P).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,P=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(_===1009){ze(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){N(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),B.viewport(ue.copy(be).multiplyScalar(P).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),B.scissor(fe.copy(Se).multiplyScalar(P).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){B.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){F=e},this.setTransparentSort=function(e){I=e},this.getClearColor=function(e){return e.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=y.has(t)}if(e){let e=j.texture.type,t=b.has(e),n=it.getClearColor(),r=it.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,R.clearBufferuiv(R.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,R.clearBufferiv(R.COLOR,0,S))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,gt,!1),t.removeEventListener(`webglcontextcreationerror`,_t,!1),it.dispose(),et.dispose(),tt.dispose(),We.dispose(),Ke.dispose(),Xe.dispose(),ut.dispose(),ft.dispose(),Qe.dispose(),mt.dispose(),mt.removeEventListener(`sessionstart`,wt),mt.removeEventListener(`sessionend`,Tt),Et.stop()};function ht(e){e.preventDefault(),me(`WebGLRenderer: Context Lost.`),ne=!0}function gt(){me(`WebGLRenderer: Context Restored.`),ne=!1;let e=Ve.autoReset,t=rt.enabled,n=rt.autoUpdate,r=rt.needsUpdate,i=rt.type;pt(),Ve.autoReset=e,rt.enabled=t,rt.autoUpdate=n,rt.needsUpdate=r,rt.type=i}function _t(e){ze(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vt(e){let t=e.target;t.removeEventListener(`dispose`,vt),yt(t)}function yt(e){bt(e),We.remove(e)}function bt(e){let t=We.get(e).programs;t!==void 0&&(t.forEach(function(e){Qe.releaseProgram(e)}),e.isShaderMaterial&&Qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ye.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=qe.get(c),g=st,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Re.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?qe.get(c).bytesPerElement:1,o=We.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function xt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,V(e,t,n),e.side=0,e.needsUpdate=!0,V(e,t,n),e.side=2):V(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),E=tt.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];xt(a,n,e),r.add(a)}else xt(t,n,e),r.add(t)}}),E=O.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){We.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Re.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let St=null;function Ct(e){St&&St(e)}function wt(){Et.stop()}function Tt(){Et.start()}let Et=new yo;Et.setAnimationLoop(Ct),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){St=e,mt.setAnimationLoop(e),e===null?Et.stop():Et.start()},mt.addEventListener(`sessionstart`,wt),mt.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ze(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;A!==null&&A.renderStart(e,t);let n=mt.enabled===!0&&mt.isPresenting===!0,r=ee!==null&&(j===null||n)&&ee.begin(k,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(t),t=mt.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,j),E=tt.get(e,O.length),E.init(t),E.state.textureUnits=Ge.getTextureUnits(),O.push(E),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ee.setFromProjectionMatrix(Ae,ye,t.reversedDepth),Oe=this.localClippingEnabled,L=nt.init(this.clippingPlanes,Oe),T=et.get(e,D.length),T.init(),D.push(T),mt.enabled===!0&&mt.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&Dt(e,t,-1/0,k.sortObjects)}Dt(e,t,0,k.sortObjects),T.finish(),k.sortObjects===!0&&T.sort(F,I,t.reversedDepth),Pe=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Pe&&it.addToRenderList(T,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),L===!0&&nt.beginShadows();let i=E.state.shadowsArray;if(rt.render(i,e,t),L===!0&&nt.endShadows(),(r&&ee.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];kt(n,r,e,a)}Pe&&it.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ot(T,e,n,n.viewport)}}else r.length>0&&kt(n,r,e,t),Pe&&it.render(e),Ot(T,e,t)}j!==null&&se===0&&(Ge.updateMultisampleRenderTarget(j),Ge.updateRenderTargetMipmap(j)),r&&ee.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),ut.resetDefaultState(),ce=-1,le=null,O.pop(),O.length>0?(E=O[O.length-1],Ge.setTextureUnits(E.state.textureUnits),L===!0&&nt.setGlobalState(k.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null,A!==null&&A.renderEnd()};function Dt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)E.pushLightProbeGrid(e);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||Ee.intersectsSprite(e)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let t=Xe.update(e),i=e.material;i.visible&&T.push(e,t,i,n,Me.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||Ee.intersectsObject(e))){let t=Xe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Me.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&T.push(e,t,s,n,Me.z,o)}}else i.visible&&T.push(e,t,i,n,Me.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Dt(i[e],t,n,r)}function Ot(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),L===!0&&nt.setGlobalState(k.clippingPlanes,n),r&&B.viewport(ue.copy(r)),i.length>0&&At(i,t,n),a.length>0&&At(a,t,n),o.length>0&&At(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function kt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=Re.has(`EXT_color_buffer_half_float`)||Re.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new Ie(1,1,{generateMipmaps:!0,type:e?m:de,minFilter:Ue,samples:Math.max(4,z.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let i=E.state.transmissionRenderTarget[r.id],o=r.viewport||ue;i.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(i),k.getClearColor(he),ge=k.getClearAlpha(),ge<1&&k.setClearColor(16777215,.5),k.clear(),Pe&&it.render(n);let u=k.toneMapping;k.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),L===!0&&nt.setGlobalState(k.clippingPlanes,r),At(e,n,r),Ge.updateMultisampleRenderTarget(i),Ge.updateRenderTargetMipmap(i),Re.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,jt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ge.updateMultisampleRenderTarget(i),Ge.updateRenderTargetMipmap(i))}k.setRenderTarget(s,c,l),k.setClearColor(he,ge),d!==void 0&&(r.viewport=d),k.toneMapping=u}function At(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&jt(o,t,n,s,l,c)}}function jt(e,t,n,r,i,a){e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function V(e,t,n){t.isScene!==!0&&(t=Ne);let r=We.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=Qe.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=Qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Mt(e,s),d}else s.uniforms=Qe.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,k),d=Qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nt.uniform),Mt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=E.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function H(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Mt(e,t){let n=We.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Nt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];C.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(C))return n}return null}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Ge.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?k.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Te.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=We.get(r),y=E.state.lights;if(L===!0&&(Oe===!0||e!==le)){let t=e===le&&r.id===ce;nt.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==nt.numPlanes||v.numIntersection!==nt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=E.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=V(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),D=v.uniforms;if(B.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==ce&&(ce=r.id,C=!0),v.needsLights){let e=Nt(E.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||le!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(R,`projectionMatrix`,e.projectionMatrix),T.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(R,je.setFromMatrixPosition(e.matrixWorld)),z.logarithmicDepthBuffer&&T.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,Ge),y.state.spotShadowMap.length>0&&T.setValue(R,`spotShadowMap`,y.state.spotShadowMap,Ge),y.state.pointShadowMap.length>0&&T.setValue(R,`pointShadowMap`,y.state.pointShadowMap,Ge)),i.isSkinnedMesh){T.setOptional(R,i,`bindMatrix`),T.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(R,`boneTexture`,e.boneTexture,Ge))}i.isBatchedMesh&&(T.setOptional(R,i,`batchingTexture`),T.setValue(R,`batchingTexture`,i._matricesTexture,Ge),T.setOptional(R,i,`batchingIdTexture`),T.setValue(R,`batchingIdTexture`,i._indirectTexture,Ge),T.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(R,`batchingColorTexture`,i._colorsTexture,Ge));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&at.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Pl()),C){if(T.setValue(R,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&Ft(D,w),a&&r.fog===!0&&$e.refreshFogUniforms(D,a),$e.refreshMaterialUniforms(D,r,P,ve,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;D.probesSH.value=e.texture,D.probesMin.value.copy(e.boundingBox.min),D.probesMax.value.copy(e.boundingBox.max),D.probesResolution.value.copy(e.resolution)}pc.upload(R,H(v),D,Ge)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pc.upload(R,H(v),D,Ge),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(R,`center`,i.center),T.setValue(R,`modelViewMatrix`,i.modelViewMatrix),T.setValue(R,`normalMatrix`,i.normalMatrix),T.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ft.update(n,x),ft.bind(n,x)}}return x}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=We.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),We.get(e.texture).__webglTexture=t,We.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=We.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=We.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,B.viewport(ue),B.scissor(fe),B.setScissorTest(pe),ce=-1;return}if(o.__webglFramebuffer===void 0)Ge.setupRenderTarget(e);else if(o.__hasExternalTextures)Ge.rebindTextures(e,We.get(e.texture).__webglTexture,We.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&We.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ge.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=We.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ge.useMultisampledRTT(e)===!1?We.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else ue.copy(be).multiplyScalar(P).floor(),fe.copy(Se).multiplyScalar(P).floor(),pe=Ce;if(n!==0&&(r=re),B.bindFramebuffer(R.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ue),B.scissor(fe),B.setScissorTest(pe),i){let r=We.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=We.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=We.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ze(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=We.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){B.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s),!z.textureFormatReadable(c)){ze(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!z.textureTypeReadable(l)){ze(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),a)}finally{let e=j===null?null:We.get(j).__webglFramebuffer;B.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=We.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s),!z.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!z.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,d),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,ct.convert(l),ct.convert(u),0);let f=j===null?null:We.get(j).__webglFramebuffer;B.bindFramebuffer(R.FRAMEBUFFER,f);let p=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await lt(R,p,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,d),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.deleteBuffer(d),R.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ge.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ct.convert(t.format),_=ct.convert(t.type),v;t.isData3DTexture?(Ge.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ge.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Ge.setTexture2D(t,0),v=R.TEXTURE_2D),B.activeTexture(R.TEXTURE0),B.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(R.UNPACK_ROW_LENGTH),b=B.getParameter(R.UNPACK_IMAGE_HEIGHT),x=B.getParameter(R.UNPACK_SKIP_PIXELS),S=B.getParameter(R.UNPACK_SKIP_ROWS),C=B.getParameter(R.UNPACK_SKIP_IMAGES);B.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(R.UNPACK_SKIP_PIXELS,l),B.pixelStorei(R.UNPACK_SKIP_ROWS,u),B.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=We.get(e),r=We.get(t),h=We.get(n.__renderTarget),g=We.get(r.__renderTarget);B.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,We.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,We.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||We.has(e)){let n=We.get(e),r=We.get(t);B.bindFramebuffer(R.READ_FRAMEBUFFER,ie),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(R.UNPACK_ROW_LENGTH,y),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(R.UNPACK_SKIP_PIXELS,x),B.pixelStorei(R.UNPACK_SKIP_ROWS,S),B.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){We.get(e).__webglFramebuffer===void 0&&Ge.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ge.setTextureCube(e,0):e.isData3DTexture?Ge.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ge.setTexture2DArray(e,0):Ge.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){oe=0,se=0,j=null,B.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ye}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(e),t.unpackColorSpace=Te._getUnpackColorSpace()}};function Il(e,t,n){return new Ke(e,t,n)}function Ll(){return new j}function Rl(e){return new he(e)}function zl(){return new $e}function Bl(e,t,n,r){return new Ne(e,t,n,r)}function Vl(e){let t=new Fl({canvas:e.canvas,context:e.context});return t.autoClear=!1,t}function Hl(e,t){throw Error(`[Mini Game Engine] createExternalRenderTarget() is WebGPU-only — the WebGL 3D backend renders into the shared context directly.`)}var Ul=class extends fn{static type=`Camera3D`;static schema={fov:{type:`float`,label:`FOV`,group:`Camera`,min:1,max:179,step:1},near:{type:`float`,label:`Near`,group:`Camera`,min:.001,step:.1},far:{type:`float`,label:`Far`,group:`Camera`,min:1}};constructor(){super(),this._fov=60,this._near=.1,this._far=1e3,this._camera=null,this._sys=null}get threeCamera(){return this._camera}get position(){return this._camera?.position??null}get rotation(){return this._camera?.rotation??null}get fov(){return this._fov}set fov(e){this._fov=e,this._camera&&(this._camera.fov=e,this._camera.updateProjectionMatrix())}get near(){return this._near}set near(e){this._near=e,this._camera&&(this._camera.near=e,this._camera.updateProjectionMatrix())}get far(){return this._far}set far(e){this._far=e,this._camera&&(this._camera.far=e,this._camera.updateProjectionMatrix())}lookAt(e,t,n){this._camera?.lookAt(e,t,n)}onLoad(){let e=this.node._scene?.sceneSystem3D;if(!e)return;this._sys=e;let t=e._lastVPW/(e._lastVPH||1)||1;this._camera=Bl(this._fov,t,this._near,this._far)}onEnable(){this._camera&&this._sys&&(this._sys.camera=this._camera)}onDisable(){this._sys?.camera===this._camera&&(this._sys.camera=null)}onDestroy(){this._sys?.camera===this._camera&&(this._sys.camera=null),this._camera=null,this._sys=null}},Wl=class extends fn{static type=`Group3D`;constructor(){super(),this._object3D=null,this._sys=null}get object3D(){return this._object3D}get position(){return this._object3D?.position??null}get rotation(){return this._object3D?.rotation??null}get scale(){return this._object3D?.scale??null}onLoad(){let e=this.node._scene?.sceneSystem3D;e&&(this._sys=e,this._object3D=Ll(),this._object3D.visible=!1,e.addObject(this._object3D))}onEnable(){this._object3D&&(this._object3D.visible=!0)}onDisable(){this._object3D&&(this._object3D.visible=!1)}onDestroy(){this._object3D&&this._sys?.removeObject(this._object3D),this._object3D=null,this._sys=null}},Gl=class extends fn{static type=`InstancedMesh3D`;static schema={count:{type:`int`,label:`Count`,group:`InstancedMesh`,min:1},castShadow:{type:`bool`,label:`Cast Shadow`,group:`InstancedMesh`},receiveShadow:{type:`bool`,label:`Receive Shadow`,group:`InstancedMesh`}};constructor(){super(),this._geometry=null,this._material=null,this._count=1,this._castShadow=!1,this._receiveShadow=!1,this._object3D=null,this._sys=null}get object3D(){return this._object3D}get position(){return this._object3D?.position??null}get rotation(){return this._object3D?.rotation??null}get scale(){return this._object3D?.scale??null}get geometry(){return this._geometry}set geometry(e){this._geometry=e,this._object3D&&e&&(this._object3D.geometry=e)}get material(){return this._material}set material(e){this._material=e,this._object3D&&(this._object3D.material=e)}get count(){return this._count}set count(e){this._count=e,this._object3D&&this._object3D.count!==e&&this._rebuild()}get castShadow(){return this._castShadow}set castShadow(e){this._castShadow=e,this._object3D&&(this._object3D.castShadow=e)}get receiveShadow(){return this._receiveShadow}set receiveShadow(e){this._receiveShadow=e,this._object3D&&(this._object3D.receiveShadow=e)}onLoad(){let e=this.node._scene?.sceneSystem3D;if(!e)return;this._sys=e,this._createObject3D();let t=this._object3D;t.visible=!1,e.addObject(t)}onEnable(){this._object3D&&(this._object3D.visible=!0)}onDisable(){this._object3D&&(this._object3D.visible=!1)}onDestroy(){this._object3D&&this._sys?.removeObject(this._object3D),this._geometry?.dispose?.(),this._material?.dispose?.(),this._object3D=null,this._sys=null}_createObject3D(){this._object3D=Il(this._geometry??zl(),this._material??Rl(),this._count),this._object3D.castShadow=this._castShadow,this._object3D.receiveShadow=this._receiveShadow}_rebuild(){let e=this._object3D;this._sys?.removeObject(e),this._createObject3D();let t=this._object3D;t.position.copy(e.position),t.rotation.copy(e.rotation),t.scale.copy(e.scale),t.visible=e.visible,this._sys?.addObject(t)}};function Kl(e,t){return new B(e,t)}function ql(e,t){return new Pe(e,t)}function Jl(e,t,n){return new oe(e,t,n)}function Yl(e,t,n,r,i,a){return new ue(e,t,n,r,i,a)}var Xl=class extends fn{static type=`AmbientLight3D`;static schema={color:{type:`color`,label:`Color`,group:`Light`},intensity:{type:`float`,label:`Intensity`,group:`Light`,min:0,step:.1}};constructor(){super(),this._color=16777215,this._intensity=1,this._light=null,this._sys=null}get color(){return this._color}set color(e){this._color=e,this._light?.color.set(e)}get intensity(){return this._intensity}set intensity(e){this._intensity=e,this._light&&(this._light.intensity=e)}get light(){return this._light}onLoad(){let e=this.node._scene?.sceneSystem3D;e&&(this._sys=e,this._light=Kl(this._color,this._intensity),this._light.visible=!1,e.addObject(this._light))}onEnable(){this._light&&(this._light.visible=!0)}onDisable(){this._light&&(this._light.visible=!1)}onDestroy(){this._light&&this._sys?.removeObject(this._light),this._light=null,this._sys=null}},Zl=class extends fn{static type=`DirectionalLight3D`;static schema={color:{type:`color`,label:`Color`,group:`Light`},intensity:{type:`float`,label:`Intensity`,group:`Light`,min:0,step:.1}};constructor(){super(),this._color=16777215,this._intensity=1,this._light=null,this._sys=null}get color(){return this._color}set color(e){this._color=e,this._light?.color.set(e)}get intensity(){return this._intensity}set intensity(e){this._intensity=e,this._light&&(this._light.intensity=e)}get light(){return this._light}get position(){return this._light?.position??null}get target(){return this._light?.target??null}onLoad(){let e=this.node._scene?.sceneSystem3D;e&&(this._sys=e,this._light=ql(this._color,this._intensity),this._light.visible=!1,e.addObject(this._light),e.addObject(this._light.target))}onEnable(){this._light&&(this._light.visible=!0)}onDisable(){this._light&&(this._light.visible=!1)}onDestroy(){this._light&&(this._sys?.removeObject(this._light),this._sys?.removeObject(this._light.target)),this._light=null,this._sys=null}},Ql=class extends fn{static type=`HemisphereLight3D`;static schema={skyColor:{type:`color`,label:`Sky Color`,group:`Light`},groundColor:{type:`color`,label:`Ground Color`,group:`Light`},intensity:{type:`float`,label:`Intensity`,group:`Light`,min:0,step:.1}};constructor(){super(),this._skyColor=16777215,this._groundColor=4473924,this._intensity=1,this._light=null,this._sys=null}get skyColor(){return this._skyColor}set skyColor(e){this._skyColor=e,this._light?.color.set(e)}get groundColor(){return this._groundColor}set groundColor(e){this._groundColor=e,this._light?.groundColor.set(e)}get intensity(){return this._intensity}set intensity(e){this._intensity=e,this._light&&(this._light.intensity=e)}get light(){return this._light}onLoad(){let e=this.node._scene?.sceneSystem3D;e&&(this._sys=e,this._light=Jl(this._skyColor,this._groundColor,this._intensity),this._light.visible=!1,e.addObject(this._light))}onEnable(){this._light&&(this._light.visible=!0)}onDisable(){this._light&&(this._light.visible=!1)}onDestroy(){this._light&&this._sys?.removeObject(this._light),this._light=null,this._sys=null}};(class extends fn{static type=`SpotLight3D`;static schema={color:{type:`color`,label:`Color`,group:`Light`},intensity:{type:`float`,label:`Intensity`,group:`Light`,min:0,step:.1},distance:{type:`float`,label:`Distance`,group:`Light`,min:0},angle:{type:`float`,label:`Angle`,group:`Light`,min:0,max:Math.PI/2,step:.01},penumbra:{type:`float`,label:`Penumbra`,group:`Light`,min:0,max:1,step:.01},decay:{type:`float`,label:`Decay`,group:`Light`,min:0,max:10,step:.1}};constructor(){super(),this._color=16777215,this._intensity=1,this._distance=0,this._angle=Math.PI/3,this._penumbra=0,this._decay=2,this._light=null,this._sys=null}get color(){return this._color}set color(e){this._color=e,this._light?.color.set(e)}get intensity(){return this._intensity}set intensity(e){this._intensity=e,this._light&&(this._light.intensity=e)}get distance(){return this._distance}set distance(e){this._distance=e,this._light&&(this._light.distance=e)}get angle(){return this._angle}set angle(e){this._angle=e,this._light&&(this._light.angle=e)}get penumbra(){return this._penumbra}set penumbra(e){this._penumbra=e,this._light&&(this._light.penumbra=e)}get decay(){return this._decay}set decay(e){this._decay=e,this._light&&(this._light.decay=e)}get light(){return this._light}get position(){return this._light?.position??null}get target(){return this._light?.target??null}onLoad(){let e=this.node._scene?.sceneSystem3D;e&&(this._sys=e,this._light=Yl(this._color,this._intensity,this._distance,this._angle,this._penumbra,this._decay),this._light.visible=!1,e.addObject(this._light),e.addObject(this._light.target))}onEnable(){this._light&&(this._light.visible=!0)}onDisable(){this._light&&(this._light.visible=!1)}onDestroy(){this._light&&(this._sys?.removeObject(this._light),this._sys?.removeObject(this._light.target)),this._light=null,this._sys=null}});function $l(){return new d}function eu(){let e=new Ne(60,1,.1,1e3);return e.position.z=5,e}function tu(){return new M}var nu=class{constructor(){this.scene=$l(),this._userCamera=null,this._defaultCamera=eu(),this._renderer=null,this._initialized=!1,this._rendererGPU=null,this._gpuInitPromise=null,this._gpuReady=!1,this._externalRT=null,this._unsupported=!1,this._renderedThisFrame=!1,this._lastCanvasW=0,this._lastCanvasH=0,this._lastVPW=0,this._lastVPH=0,this._lastGlVP=null,this.onRendererReady=null}get camera(){return this._userCamera??this._defaultCamera}set camera(e){this._userCamera=e}get renderer(){return this._renderer}addObject(e){this.scene.add(e)}removeObject(e){this.scene.remove(e)}render(e,t){if(this._unsupported||this._renderedThisFrame||this.scene.children.length===0)return;let n=e.canvas.width,r=e.canvas.height,i=t?t.width:n,a=t?t.height:r;if(this._initialized){let e=this._renderer;(this._lastCanvasW!==n||this._lastCanvasH!==r)&&(e.setSize(n,r,!1),this._lastCanvasW=n,this._lastCanvasH=r),(this._lastVPW!==i||this._lastVPH!==a)&&(this._syncCameraAspect(i,a),this._lastVPW=i,this._lastVPH=a)}else{if(!(e instanceof WebGL2RenderingContext)){console.error("[ThreeSceneSystem] 3D requires a WebGL2 context. Use renderType: RendererType.WEBGL, or build with the `mini-game-engine-3d-webgpu` condition for the WebGPU 3D backend."),this._unsupported=!0;return}this._renderer=Vl({canvas:e.canvas,context:e}),this.onRendererReady?.(this._renderer),this._renderer.setSize(n,r,!1),this._syncCameraAspect(i,a),this._lastCanvasW=n,this._lastCanvasH=r,this._lastVPW=i,this._lastVPH=a,this._initialized=!0}let o=this._renderer;t&&o.setViewport(t.x,t.y,t.width,t.height),this._lastGlVP=t??null,o.render(this.scene,this.camera),o.resetState(),this._renderedThisFrame=!0}worldToDesign(e,t){if(!this._initialized||(this._projVec||=tu(),this._projVec.set(e.x,e.y,e.z),this._projVec.project(this.camera),this._projVec.z>1))return null;let n,r,i=this._lastGlVP;if(i){n=i.x+(this._projVec.x+1)*.5*i.width;let e=i.y+(this._projVec.y+1)*.5*i.height;r=t.framebufferHeight-e}else n=(this._projVec.x+1)*.5*t.framebufferWidth,r=(1-this._projVec.y)*.5*t.framebufferHeight;return t.screenToGame(n/t.dpr,r/t.dpr)}dispose(){this._renderer?.dispose(),this._renderer=null,this._initialized=!1,this._rendererGPU?.dispose(),this._rendererGPU=null,this._gpuInitPromise=null,this._gpuReady=!1,this._externalRT?.dispose(),this._externalRT=null}renderGPU(e,t,n,r=null,i=null){if(!this._unsupported&&!this._renderedThisFrame&&this.scene.children.length!==0){if(!this._rendererGPU){console.error("[ThreeSceneSystem] this build selected the WebGL 3D backend, which cannot render through the WebGPU pass. Rebuild with the `mini-game-engine-3d-webgpu` resolve condition (see docs/BUILD_PIPELINE.md), or switch to renderType: RendererType.WEBGL."),this._unsupported=!0;return}this._gpuReady&&(r?this._renderToExternalTarget(r,n,i):this._renderToCanvas(t,n,i),this._renderedThisFrame=!0)}}resetFrame(){this._renderedThisFrame=!1}_renderToCanvas(e,t,n){let r=this._rendererGPU;r.setRenderTarget(null);let i=e.width,a=e.height,o=t?t.width:i,s=t?t.height:a;(this._lastCanvasW!==i||this._lastCanvasH!==a)&&(r.setSize(i,a,!1),this._lastCanvasW=i,this._lastCanvasH=a),this._applyViewOffset(o,s,n),t&&r.setViewport(t.x,t.y,t.width,t.height),r.clearDepth(),r.render(this.scene,this.camera)}_renderToExternalTarget(e,t,n){let r=this._rendererGPU,i=e.width,a=e.height;this._externalRT?(this._externalRT.width!==i||this._externalRT.height!==a)&&this._externalRT.setSize(i,a):this._externalRT=Hl(i,a),r.backend.setXRRenderTargetTextures(this._externalRT,e),r.setRenderTarget(this._externalRT);let o=t?t.width:i,s=t?t.height:a;this._applyViewOffset(o,s,n),r.clearDepth(),r.render(this.scene,this.camera)}_applyViewOffset(e,t,n){let r=n?n.fullWidth:e,i=n?n.fullHeight:t;(this._lastVPW!==r||this._lastVPH!==i)&&(this._syncCameraAspect(r,i),this._lastVPW=r,this._lastVPH=i);let a=this.camera;a?.setViewOffset&&a.setViewOffset(r,i,n?n.x:0,n?n.y:0,e,t)}_syncCameraAspect(e,t){let n=this.camera;if(!n)return;let r=e/t;if(`isPerspectiveCamera`in n)n.aspect=r,n.updateProjectionMatrix();else if(`isOrthographicCamera`in n){let e=n.top-n.bottom;n.left=-e*r/2,n.right=e*r/2,n.updateProjectionMatrix()}}},ru=1280,q={minX:-14,maxX:14,minZ:-14,maxZ:14},iu=`Cherry Bomb One`,au={w:140,h:48,stroke:4},ou={mobileScale:.75},su={radius:60,knob:20};function cu(){return Dt.isMobile()?ou.mobileScale:1}var lu=`res/fonts/CherryBombOne-Regular.ttf`,uu={originX:5,originZ:-12,cols:3,rows:4,plotW:2.9,plotD:2.9,gap:.35,carrotCols:3,carrotRows:4,regrowTime:15};function du(){let e=uu.plotW+uu.gap,t=uu.plotD+uu.gap;return{minX:uu.originX-uu.plotW/2-uu.gap,maxX:uu.originX+(uu.cols-1)*e+uu.plotW/2+uu.gap,minZ:uu.originZ-uu.plotD/2-uu.gap,maxZ:uu.originZ+(uu.rows-1)*t+uu.plotD/2+uu.gap}}var fu={startCashMargin:.4,juicerIn:{w:3.8,d:3},rackPickup:{w:3.8,d:3},shop:{w:1.7,d:3},hire:{w:1.7,d:2},collect:{w:1.7,d:1.2}},pu={origin:{x:-1,z:-11},beltStart:-3.2,beltEnd:-7.6,rackStand:-9.9,padOffset:4,upgradePad:{dx:-4.1,dz:2}},J={startCash:{x:3,z:5,icon:`money`},juicer:{x:pu.origin.x,z:pu.origin.z},juicerIn:{x:pu.origin.x,z:pu.origin.z+pu.padOffset,...fu.juicerIn,icon:`carrot`,showProgress:!0},conveyor:{x0:pu.origin.x+pu.beltStart,x1:pu.origin.x+pu.beltEnd,z:pu.origin.z},racks:{x:pu.origin.x+pu.rackStand,z:pu.origin.z},rackPickup:{x:pu.origin.x+pu.rackStand,z:pu.origin.z+pu.padOffset,...fu.rackPickup,icon:`bottle`,showProgress:!0}},mu={juicer:{w:4.7,d:4.1},conveyorDepth:1.5,rackStand:{w:2.8,d:1.15},signpost:{w:.36,d:.36}},hu=[{side:`south`,along:-6,cost:60},{side:`west`,along:5,cost:450}],gu={inset:2,sellDistance:1,stockAlong:1.2,stockOut:1.05,counterTop:1.33,hireAlong:6,hireInward:-1,collectAlong:3,collectInward:1,frame:{w:5,d:2,offset:1.05},tillSlots:18,tillCols:2,tillRows:3,tillGap:.05,tillLayer:.16,stockCrates:6,counterOffset:1.7,padYawDeg:90},_u=Math.PI/180,vu={west:{out:{x:-1,z:0},along:{x:0,z:1},yaw:-Math.PI/2},east:{out:{x:1,z:0},along:{x:0,z:-1},yaw:Math.PI/2},north:{out:{x:0,z:-1},along:{x:-1,z:0},yaw:Math.PI},south:{out:{x:0,z:1},along:{x:1,z:0},yaw:0}};function yu(e){let t=vu[e.side],n=e.inset??gu.inset,r=e.side===`west`?{x:q.minX,z:e.along}:e.side===`east`?{x:q.maxX,z:e.along}:e.side===`north`?{x:e.along,z:q.minZ}:{x:e.along,z:q.maxZ},i=(e,n,r)=>({x:e.x+t.along.x*n+t.out.x*r,z:e.z+t.along.z*n+t.out.z*r}),a=i(r,0,-n),o=i(r,0,bu.standoff);return{stall:a,yaw:t.yaw,padYaw:t.yaw+gu.padYawDeg*_u,sellPad:i(a,0,-gu.sellDistance),stockPad:i(a,gu.stockAlong,gu.stockOut),hirePad:i(a,gu.hireAlong,-gu.hireInward),collectPad:i(a,gu.collectAlong,-gu.collectInward),counter:i(a,0,gu.counterOffset),queue:{slot0:o,step:{x:t.along.x*bu.alongStep+t.out.x*bu.outwardDrift,z:t.along.z*bu.alongStep+t.out.z*bu.outwardDrift},spawn:i(o,bu.spawnAhead,bu.spawnOut),exit:i(o,-bu.exitBehind,bu.spawnOut)},bunting:{x:r.x,z:r.z,yaw:e.side===`west`||e.side===`east`?Math.PI/2:0},alongDir:{x:t.along.x,z:t.along.z},outDir:{x:t.out.x,z:t.out.z},counterBox:{...i(a,0,1.15),w:Math.abs(t.along.x)*5.2+Math.abs(t.out.x)*1.2,d:Math.abs(t.along.z)*5.2+Math.abs(t.out.z)*1.2},frameBox:{...i(a,0,gu.frame.offset),w:Math.abs(t.along.x)*(gu.frame.w+.2)+Math.abs(t.out.x)*gu.frame.d,d:Math.abs(t.along.z)*(gu.frame.w+.2)+Math.abs(t.out.z)*gu.frame.d}}}var bu={slots:3,alongStep:1.8,outwardDrift:.55,standoff:1.7,spawnAhead:11,exitBehind:9,spawnOut:4.5,speed:3.4,minOrder:2,maxOrder:4,respawnDelay:1.1},xu={seed:12648430,pathPadding:3,pathWidth:2,pathStoneR:.7,pathStoneSpacing:2.2,houses:[{x:q.minX-12,z:q.minZ-9,yaw:.2},{x:q.minX+9,z:q.minZ-13,yaw:.05},{x:q.minX+21,z:q.minZ-11,yaw:-.25},{x:q.minX-17,z:q.minZ+18,yaw:1.5},{x:q.minX-14,z:q.maxZ+2,yaw:1.7},{x:q.maxX+13,z:q.minZ-4,yaw:-1.5},{x:q.maxX+15,z:q.minZ+12,yaw:-1.6}],lamps:[{x:q.minX-5.8,z:q.minZ+4},{x:q.maxX+5.8,z:q.maxZ-10}],fountain:{x:q.minX-9,z:q.minZ-1},cart:{x:q.minX-7,z:q.minZ-8,yaw:.6},cattle:{count:2,minOut:14,maxOut:26,zFrom:-6,zTo:16},scatter:{trees:{count:5,minPad:5,floweringChance:.25},bushes:{count:5,minPad:2},rocks:{count:5,minPad:2},props:{count:3,minPad:6},groundCover:{count:1}},grassPatches:{count:2,minR:2.5,maxR:6}},Su={farmhandCosts:[250,700,1500],shopkeeperCosts:[600,1400,2800]};function Cu(){let e=du(),t=e.maxZ+2.2,n=e.maxX-e.minX;return[.22,.5,.78].map(r=>({x:e.minX+n*r,z:t}))}var wu={pad:{x:pu.origin.x+pu.upgradePad.dx,z:pu.origin.z+pu.upgradePad.dz},processTime:[.75,.52,.36,.24],costs:[400,1100,2600]},Tu={scale:1.35},Eu={shadows:!0,shadowMapSize:1024,bakedPath:!1,pixelRatio:1.5,mergeStatic:!0,mergeTile:24},Du={startX:-4,startZ:4,speed:9.5,turnSpeed:14,radius:.7*Tu.scale},Ou={speed:6.4},ku={radius:2.6,arcDeg:180,interval:.5,settle:.14,stagger:.07},Au={playerCrates:4,assistantCrates:2,basket:{cols:2,rows:3},rack:{cols:3,rows:2},pitch:{bottle:.86,carrot:.78}},ju={freezeCarry:!1},Mu={duration:90,targetShops:2,warnAt:10},Nu={startCash:60,startCashPiles:6,bottleValue:14,farmerCost:250,sellerCost:600},Pu={processTime:.75,hopperCapacity:8,beltTime:2.4,beltGap:.32,transferInterval:.11,rackStandSlots:2,rackStackLimit:2},Fu={offsetX:0,offsetY:15,offsetZ:16,fov:52,lerp:4.2};function Iu(){let e=Fu.fov*Math.PI/360,t=Math.atan2(Fu.offsetY,Fu.offsetZ),n=t-e>.02?Fu.offsetY/Math.tan(t-e):70,r=Fu.offsetY/Math.tan(t+e),i=Math.hypot(Fu.offsetY,n)*Math.cos(e)*Math.tan(e)*(720/ru)+Lu;return{minX:q.minX-i,maxX:q.maxX+i,minZ:q.minZ+(Fu.offsetZ-n)-Lu,maxZ:q.maxZ+(Fu.offsetZ-r)+Lu}}var Lu=0,Ru={height:100,tiltBack:18,center:{x:0,z:0}},Y={GRASS:10737767,GRASS_DARK:7780663,SOIL:6109995,SOIL_LIGHT:7621173,PATH_STONE:9275794,PATH_STONE_ALT:10328482,WOOD_DARK:7028520,WOOD:9065523,WOOD_LIGHT:12618318,WOOD_PALE:14198889,STONE:8157315,STONE_DARK:6117988,METAL:10133674,METAL_DARK:5922664,WALL_CREAM:15259056,WALL_WHITE:15919317,ROOF_BROWN:9063210,ROOF_BLUE:4878245,ROOF_PURPLE:9398952,ROOF_TEAL:4165510,DOOR:5911840,LEAF:6268978,LEAF_DARK:4951080,LEAF_LIGHT:8833354,TRUNK:8014894,FLOWER_PINK:16093108,FLOWER_WHITE:16645104,WATER:4891608,CARROT:15764010,CARROT_DARK:14184476,JUICE:16093986,GLASS:13625564,BOTTLE_CAP:14718254,COW_BODY:16117990,COW_SPOT:4864819,COW_SNOUT:15775408,FUR:15902136,FUR_DARK:14518944,SNOUT:16438236,EYE:2760476,OVERALL:5078980,OVERALL_DARK:3958435,SKIN_ASSIST:13230218,MONEY:6735450,MONEY_DARK:4169280,MONEY_PAPER:16054248,MARKER:16777215,ARROW:5227511},zu=10476784,Bu=class{events=new wt;_money=0;farmhands=0;shopkeepers=0;machineLevel=0;carrotsQueued=0;bottlesStocked=0;pendingPayout=0;totalHarvested=0;totalSold=0;objective=`collect-start-cash`;takingsBanked=0;tutorialStep=0;get tutorialDone(){return this.takingsBanked>0}get money(){return this._money}addMoney(e){this._money+=e,this.events.dispatchEvent(`money`,{money:this._money,delta:e})}trySpend(e){return this._money<e?!1:(this._money-=e,this.events.dispatchEvent(`money`,{money:this._money,delta:-e}),!0)}setObjective(e){this.objective!==e&&(this.objective=e,this.events.dispatchEvent(`objective`,{objective:e}))}toast(e){this.events.dispatchEvent(`toast`,{text:e})}};function Vu(e,t,n,r){let i=Math.floor(r.elements[12]/n),a=Math.floor(r.elements[14]/n),o=Object.entries(e.geometry.attributes).sort(([e],[t])=>e.localeCompare(t)).map(([e,t])=>{let n=t.array.constructor.name;return`${e}:${t.itemSize}:${+!!t.normalized}:${n}`}).join(`,`),s=e.geometry.index?`i`:`n`;return`${t.uuid}|${+!!e.castShadow}${+!!e.receiveShadow}|${i},${a}|${o}|${s}`}function Hu(e,t,n){return Vu(e,t,n,e.matrixWorld)}function Uu(e,t){e.matrix.copy(e.matrixWorld),e.matrix.decompose(e.position,e.quaternion,e.scale),t.add(e)}function Wu(e,t={}){let n=t.tile??1/0,r=new Set(t.skip??[]);e.updateMatrixWorld(!0);let i=new ke().copy(e.matrixWorld).invert(),a=new Map,o=new ke;e.traverse(t=>{let s=t;if(!s.isMesh)return;for(let t=s;t;t=t.parent){if(r.has(t))return;if(t===e)break}if(Array.isArray(s.material)||!s.geometry||s.isInstancedMesh)return;o.multiplyMatrices(i,s.matrixWorld);let c=Vu(s,s.material,n,o),l=a.get(c);l?l.push(s):a.set(c,[s])});for(let t of a.values()){if(t.length===1)continue;let n=t[0],r=t.map(e=>e.geometry.clone().applyMatrix4(new ke().multiplyMatrices(i,e.matrixWorld))),a=ft(r);for(let e of r)e.dispose();if(!a)continue;for(let e of t)e.parent?.remove(e);let o=new L(a,n.material);o.castShadow=n.castShadow,o.receiveShadow=n.receiveShadow,o.matrixAutoUpdate=!1,o.updateMatrix(),e.add(o)}let s=[];e.traverse(t=>{t!==e&&t.children.length===0&&!t.isMesh&&!r.has(t)&&s.push(t)});for(let e of s)e.parent?.remove(e)}function Gu(e,t){if(!Number.isFinite(t))return Ku(e);let n=new j;n.name=e.name,e.updateMatrixWorld(!0);let r=new Map,i=[];e.traverse(e=>{let n=e;if(!n.isMesh)return;if(Array.isArray(n.material)||!n.geometry||n.isInstancedMesh||n.isBatchedMesh){i.push(n);return}let a=Hu(n,n.material,t),o=r.get(a);o?o.push(n):r.set(a,[n])});for(let e of r.values()){let t=e[0];if(e.length===1){i.push(t);continue}let r=e.map(e=>e.geometry.clone().applyMatrix4(e.matrixWorld)),a=ft(r);for(let e of r)e.dispose();if(!a){i.push(...e);continue}let o=new L(a,t.material);o.castShadow=t.castShadow,o.receiveShadow=t.receiveShadow,o.matrixAutoUpdate=!1,o.updateMatrix(),n.add(o)}for(let e of i)Uu(e,n);return n}function Ku(e){let t=new j;t.name=e.name,e.updateMatrixWorld(!0);let n=new Map,r=[];e.traverse(e=>{let t=e;if(!t.isMesh)return;if(Array.isArray(t.material)||!t.geometry||t.isInstancedMesh||t.isBatchedMesh){r.push(t);return}let i=Hu(t,t.material,1/0),a=n.get(i);a?a.push(t):n.set(i,[t])});for(let e of n.values()){let n=e[0];if(e.length===1){r.push(n);continue}let i=new Map;for(let t of e)i.set(t.geometry.uuid,t.geometry);let a=0,o=0;for(let e of i.values())a+=e.getAttribute(`position`).count,o+=e.getIndex()?.count??0;let s=new ge(e.length,a,o,n.material);s.castShadow=n.castShadow,s.receiveShadow=n.receiveShadow,s.perObjectFrustumCulled=!0;let c=new Map;for(let[e,t]of i)c.set(e,s.addGeometry(t));for(let t of e){let e=c.get(t.geometry.uuid);if(e===void 0)continue;let n=s.addInstance(e);s.setMatrixAt(n,t.matrixWorld)}t.add(s)}for(let e of r)Uu(e,t);return t}function qu(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function X(e,t,n){return t+e()*(n-t)}function Ju(e,t){return t[Math.floor(e()*t.length)%t.length]}var Yu=new Map;function Xu(e,t={}){let n=t.flat!==!1,r=`${e}|${n}|${t.opacity??1}|${t.emissive??0}`,i=Yu.get(r);return i||(i=new P({color:e,flatShading:n,emissive:t.emissive??0,transparent:(t.opacity??1)<1,opacity:t.opacity??1}),Yu.set(r,i)),i}var Zu=new Map;function Qu(e,t){let n=Zu.get(e);return n||(n=t(),Zu.set(e,n)),n}function Z(e,t,n,r,i){let a=Qu(`box|${e}|${t}|${n}`,()=>new F(e,t,n));return cd(new L(a,Xu(r,i)))}function Q(e,t,n,r,i,a){let o=Qu(`cyl|${e}|${t}|${n}|${r}`,()=>new A(e,t,n,r));return cd(new L(o,Xu(i,a)))}function $u(e,t,n,r,i){return Q(0,e,t,n,r,i)}function ed(e,t,n=10,r){let i=Qu(`sph|${e}|${n}`,()=>new se(e,n,Math.max(4,n>>1)));return cd(new L(i,Xu(t,r)))}function td(e,t,n=0,r){let i=Qu(`ico|${e}|${n}`,()=>new le(e,n));return cd(new L(i,Xu(t,r)))}function nd(e,t,n){let r=Qu(`hex|${e}|${t}`,()=>new A(e,e,t,6));return cd(new L(r,Xu(n)))}function rd(e,t,n=12,r){let i=Qu(`disc|${e}|${n}`,()=>{let t=new We(e,n);return t.rotateX(-Math.PI/2),t});return cd(new L(i,Xu(t,r)))}function id(e,t,n,r){let i=Qu(`pln|${e}|${t}`,()=>{let n=new T(e,t);return n.rotateX(-Math.PI/2),n});return cd(new L(i,Xu(n,r)))}function ad(e,t,n,r){let i=Qu(`gable|${e}|${t}|${n}`,()=>{let r=e/2,i=n/2,a=[-r,0,i],o=[r,0,i],s=[0,t,i],c=[-r,0,-i],l=[r,0,-i],u=[0,t,-i],d=[[a,o,s],[c,u,l],[a,s,u],[a,u,c],[o,u,s],[o,l,u],[a,c,l],[a,l,o]],f=[];for(let e of d)for(let t of e)f.push(t[0],t[1],t[2]);let p=new $e;return p.setAttribute(`position`,new h(f,3)),p.computeVertexNormals(),p});return cd(new L(i,Xu(r)))}function $(e,t,n,r){return e.position.set(t,n,r),e}function od(e,t,n,r){return e.rotation.set(t,n,r),e}function sd(e,t,n=t,r=t){return e.scale.set(t,n,r),e}function cd(e,t=!0,n=!0){return e.traverse(e=>{e.isMesh&&(e.castShadow=t,e.receiveShadow=n)}),e}function ld(...e){let t=new j;for(let n of e)t.add(n);return t}var ud=[Y.LEAF,Y.LEAF_DARK,Y.LEAF_LIGHT];function dd(e,t={}){let n=X(e,1.1,1.9),r=ld($(Q(.22,.34,n,6,Y.TRUNK),0,n/2,0)),i=Ju(e,ud),a=2+Math.floor(e()*2),o=n+.5;for(let t=0;t<a;t++){let n=X(e,1.35,1.75)*(1-t*.17),a=$(td(n,t===0?i:Ju(e,ud)),X(e,-.25,.25),o,X(e,-.25,.25));sd(a,1,X(e,.72,.92),1),od(a,0,e()*Math.PI,0),r.add(a),o+=n*.72}if(t.flowering)for(let t=0;t<7;t++){let t=e()*Math.PI*2,i=X(e,1,1.5);r.add($(ed(.16,e()<.5?Y.FLOWER_PINK:Y.FLOWER_WHITE,6),Math.cos(t)*i,n+X(e,.6,1.9),Math.sin(t)*i))}return r}function fd(e){let t=new j,n=1+Math.floor(e()*2);for(let r=0;r<n;r++){let n=X(e,.55,.85),r=$(td(n,Ju(e,ud)),X(e,-.4,.4),n*.7,X(e,-.4,.4));sd(r,1,.8,1),t.add(r)}for(let n=0;n<3;n++){let n=e()*Math.PI*2;t.add($(ed(.11,e()<.6?Y.FLOWER_PINK:Y.FLOWER_WHITE,6),Math.cos(n)*.5,X(e,.5,.95),Math.sin(n)*.5))}return t}function pd(e){return ld($(sd(ed(.1,e()<.5?Y.FLOWER_WHITE:Y.FLOWER_PINK,6),1,.5,1),0,.08,0))}function md(e){let t=X(e,.35,.7),n=td(t,e()<.5?Y.STONE:Y.STONE_DARK);return sd(n,1,X(e,.55,.8),1),od(n,e(),e()*Math.PI,e()*.3),n.position.y=t*.3,n}function hd(e,t,n=2.2,r=.42,i=1.86){let a=new j,o=r*i;for(let i=0;i<t.length-1;i++){let[s,c]=t[i],[l,u]=t[i+1],d=l-s,f=u-c,p=Math.hypot(d,f),m=d/p,h=-(f/p),g=m,_=Math.max(1,Math.round(p/o));for(let t=0;t<_;t++){let i=t/_,l=s+d*i,u=c+f*i,p=Math.max(2,Math.round(n/(o*1.03)));for(let t=0;t<p;t++){let i=(t/(p-1)-.5)*n+X(e,-.12,.12)*r/.42,o=.1*r/.42,s=X(e,-o,o),c=X(e,-o,o),d=nd(r*(.95+Math.floor(e()*3)*.1),.18,e()<.5?Y.PATH_STONE:Y.PATH_STONE_ALT);$(d,l+h*i+s,.055+e()*.012,u+g*i+c),od(d,0,e()*Math.PI,0),a.add(d)}}}return a}function gd(e){let t=new j;for(let n=0;n<3;n++){let n=X(e,.25,.45),r=$(Z(.07,n,.07,Y.LEAF_DARK),X(e,-.15,.15),n/2,X(e,-.15,.15));od(r,X(e,-.3,.3),e()*Math.PI,X(e,-.3,.3)),t.add(r)}return t}var _d=7,vd=512,yd=e=>`#${e.toString(16).padStart(6,`0`)}`;function bd(e,t){return`rgb(${Math.round((e>>16&255)*t)},${Math.round((e>>8&255)*t)},${Math.round((e&255)*t)})`}function xd(e,t=2.6,n=.42,r=1.86){let i=n*r,a=_d*i,s=vd/a,c=t+2*n,l=vd,u=Math.max(8,Math.round(c*s)),d=document.createElement(`canvas`);d.width=l,d.height=u;let f=d.getContext(`2d`);f.fillStyle=yd(Y.GRASS),f.fillRect(0,0,l,u);let p=(e,t,n,r,i)=>{f.beginPath();for(let r=0;r<6;r++){let a=i+r/6*Math.PI*2,o=e+Math.cos(a)*n,s=t+Math.sin(a)*n;r===0?f.moveTo(o,s):f.lineTo(o,s)}f.closePath(),f.fillStyle=r,f.fill()},m=(e,t,n,r,i)=>{p(e,t,n,bd(r,.72),i),p(e,t,n*.82,yd(r),i)},h=Math.max(2,Math.round(t/(i*1.03))),g=Math.round(a/i),_=n/.42*.1*s;for(let r=0;r<g;r++)for(let i=0;i<h;i++){let a=(i/(h-1)-.5)*t+X(e,-.12,.12)*(n/.42),o=(r+.5)*(l/g)+X(e,-_,_),c=u/2+a*s,d=n*s*X(e,.92,1.06),f=e()<.5?Y.PATH_STONE:Y.PATH_STONE_ALT,p=e()*Math.PI;for(let e of[-512,0,l])o+e<-d||o+e>l+d||m(o+e,c,d,f,p)}let v=new Ce(d);return v.wrapS=o,v.wrapT=Re,v.anisotropy=4,v.colorSpace=w,{tex:v,tileWorld:a,bandWidth:c}}function Sd(e,t,n,r,i,a,o){let s=i/2,c=[[e-s,n-s],[t+s,n-s],[t+s,r+s],[e-s,r+s]],l=[[e+s,n+s],[t-s,n+s],[t-s,r-s],[e+s,r-s]],u=[],d=[],f=[],p=[],m=0;for(let e=0;e<4;e++){let t=(e+1)%4,[n,r]=c[e],[i,a]=c[t],[s,h]=l[e],[g,_]=l[t],v=Math.hypot(i-n,a-r),y=m/o,b=(m+v)/o;m+=v;let x=u.length/3;u.push(n,0,r,i,0,a,g,0,_,s,0,h),d.push(y,1,b,1,b,0,y,0);for(let e=0;e<4;e++)f.push(0,1,0);p.push(x,x+2,x+1,x,x+3,x+2)}let g=new $e;g.setAttribute(`position`,new h(u,3)),g.setAttribute(`normal`,new h(f,3)),g.setAttribute(`uv`,new h(d,2)),g.setIndex(p),g.computeBoundingSphere();let _=new L(g,new P({map:a}));return _.position.y=.02,_.receiveShadow=!0,_.castShadow=!1,_}var Cd=[Y.ROOF_BROWN,Y.ROOF_BLUE,Y.ROOF_PURPLE,Y.ROOF_TEAL],wd=[Y.WALL_CREAM,Y.WALL_WHITE];function Td(e){let t=X(e,4,5.6),n=X(e,3.6,4.8),r=X(e,2.6,3.4),i=X(e,1.3,1.9),a=Ju(e,wd),o=Ju(e,Cd),s=new j;s.add($(Z(t,r,n,a),0,r/2,0));let c=(n+.7)/2,l=ad(n+.7,i,t+.7,o);$(od(l,0,Math.PI/2,0),0,r,0),s.add(l);let u=1.5,d=X(e,-.4,.4);s.add($(Z(.95,u,.14,Y.DOOR),d,u/2,n/2+.02));let f=1+Math.floor(e()*2),p=t/2-.62;for(let t=0;t<f;t++){let i=(f===1?e()<.5?-1:1:t===0?-1:1)*p;s.add($(Z(.86,.86,.08,Y.WOOD),i,r*.62,n/2+0)),s.add($(Z(.72,.72,.12,Y.ROOF_BLUE),i,r*.62,n/2+.02))}let m=t*X(e,.2,.34)*(e()<.5?-1:1),h=X(e,-.7,.7),g=r+i*(1-Math.abs(h)/c),_=r+.1,v=g+X(e,.55,.85)-_;return s.add($(Z(.5,v,.5,Y.STONE),m,_+v/2,h)),s.add($(Z(.62,.14,.62,Y.STONE_DARK),m,_+v,h)),s}function Ed(e,t,n,r,i=2.4){let a=new j,o=n-e,s=r-t,c=Math.hypot(o,s),l=Math.atan2(o,s),u=Math.max(1,Math.round(c/i)),d=c/u;for(let n=0;n<=u;n++){let r=n/u;a.add($(Z(.3,1.5,.3,Y.WOOD_DARK),e+o*r,.75,t+s*r))}for(let n=0;n<u;n++){let r=(n+.5)/u,i=e+o*r,c=t+s*r;for(let e of[.55,1.12]){let t=$(Z(.16,.22,d,Y.WOOD),i,e,c);od(t,0,l,0),a.add(t)}}return a}function Dd(e,t,n,r){return ld(Ed(e,n,t,n),Ed(t,n,t,r),Ed(t,r,e,r),Ed(e,r,e,n))}function Od(){let e=new j;e.add($(Z(2.6,.24,1.6,Y.WOOD_LIGHT),0,.9,0)),e.add($(Z(2.6,.7,.14,Y.WOOD),0,1.25,.75)),e.add($(Z(2.6,.7,.14,Y.WOOD),0,1.25,-.75)),e.add($(Z(.14,.7,1.6,Y.WOOD),-1.28,1.25,0));for(let t of[-.9,.9]){let n=$(Q(.62,.62,.2,10,Y.WOOD_DARK),.5,.62,t);od(n,Math.PI/2,0,0),e.add(n);let r=$(Q(.16,.16,.26,6,Y.WOOD_PALE),.5,.62,t);od(r,Math.PI/2,0,0),e.add(r)}for(let t of[-.5,.5]){let n=$(Z(1.7,.14,.14,Y.WOOD),-2,.78,t);od(n,0,0,.12),e.add(n)}return e}function kd(){let e=new j;return e.add($(Q(2.1,2.3,.6,12,Y.STONE),0,.3,0)),e.add($(Q(1.85,1.85,.14,12,Y.WATER),0,.62,0)),e.add($(Q(.34,.46,1.1,8,Y.STONE_DARK),0,1.05,0)),e.add($(Q(.72,.2,.24,10,Y.STONE),0,1.68,0)),e.add($(ed(.22,Y.WATER,8),0,1.92,0)),e}function Ad(){let e=new j;return e.add($(Q(.26,.36,.3,8,Y.STONE_DARK),0,.15,0)),e.add($(Q(.1,.13,3,6,Y.METAL_DARK),0,1.5,0)),e.add($(Q(.34,.2,.55,4,Y.METAL_DARK),0,3.15,0)),e.add($(Z(.34,.34,.34,16771496,{emissive:7035424}),0,2.85,0)),e.add($(Q(0,.28,.3,4,Y.METAL_DARK),0,3.5,0)),e}function jd(){let e=new j;return e.add($(Q(.5,.5,1.1,10,Y.WOOD),0,.55,0)),e.add($(Q(.53,.53,.13,10,Y.METAL_DARK),0,.28,0)),e.add($(Q(.53,.53,.13,10,Y.METAL_DARK),0,.84,0)),e.add($(Q(.46,.46,.06,10,Y.WOOD_PALE),0,1.11,0)),e}function Md(e=.9){let t=new j;t.add($(Z(e,e,e,Y.WOOD_LIGHT),0,e/2,0));let n=e*.1;for(let r of[e*.16,e*.84])t.add($(Z(e*1.04,n,e*1.04,Y.WOOD),0,r,0));return t}function Nd(e){let t=new j;t.add($(Z(2,1.05,1,Y.COW_BODY),0,1.05,0));for(let n=0;n<4;n++){let n=X(e,.3,.55),r=$(Z(n,n,1.04,Y.COW_SPOT),X(e,-.7,.7),X(e,.8,1.3),0);t.add(r)}let n=$(Z(.75,.7,.66,Y.COW_BODY),1.15,1.35,0);t.add(n),t.add($(Z(.42,.36,.3,Y.COW_SNOUT),1.5,1.2,0));for(let e of[-.42,.42])t.add($(Z(.24,.16,.16,Y.COW_BODY),1.05,1.6,e)),t.add($(Q(.05,.09,.24,5,Y.WOOD_PALE),1.25,1.78,e*.5));for(let e of[-.65,.65])for(let n of[-.34,.34])t.add($(Z(.24,.55,.24,Y.COW_SPOT),e,.27,n));return t.add($(Z(.1,.7,.1,Y.COW_BODY),-1,1.1,0)),od(t,0,e()*Math.PI*2,0),t}function Pd(){let e=new j;e.add($(Z(5,1.15,1,Y.WOOD_LIGHT),0,.58,1.15)),e.add($(Z(5.3,.18,1.3,Y.WOOD_PALE),0,1.24,1.15)),e.add($(Z(5.04,.66,.1,14964559),0,.52,1.68)),e.add($(Z(5.04,.16,.11,Y.WALL_WHITE),0,.82,1.69));for(let t=0;t<7;t++){let n=5/7;t%2!=0&&e.add($(Z(n,.06,1.3,14964559),(t-3)*n,1.34,1.15))}let t=new j;t.add($(Z(.18,1.9,.18,Y.WOOD_DARK),0,.95,0)),t.add($(Z(1.5,.85,.14,Y.WOOD_PALE),0,2.05,0)),t.add($(Z(.3,.46,.1,Y.JUICE),-.35,2,.1)),t.add($(Z(.14,.18,.1,Y.GLASS),-.35,2.32,.1)),t.add($(Z(.66,.14,.1,14964559),.3,2.14,.1)),t.add($(Z(.66,.14,.1,14964559),.3,1.9,.1)),$(od(t,0,.35,0),-2.9,0,1.2),e.add(t),e.add($(Id(),-.95,1.33,.95)),e.add($(Id(),-.35,1.33,.95)),e.add($(Q(.36,.3,.55,8,Y.JUICE),-1.6,1.6,1.15)),e.add($(Q(.4,.4,.2,8,Y.WOOD),-2.15,1.42,1.35));for(let t=0;t<3;t++){let n=$(Q(.09,.02,.42,6,Y.CARROT),-2.15+(t-1)*.16,1.62,1.35);od(n,Math.PI+.35,0,(t-1)*.3),e.add(n)}return e}function Fd(e,t=12){let n=new j,r=[14964559,4890584,15777866,16117990,6268978];for(let i=0;i<t;i++){let a=(i+.5)/t,o=new L(new pe(.16,.42,3),Xu(r[i%r.length]));$(od(o,Math.PI,0,0),(a-.5)*e,1.35-Math.sin(a*Math.PI)*.12,0),o.castShadow=!1,n.add(o)}return n}function Id(){return ld($(Q(.14,.14,.34,8,Y.JUICE),0,.17,0),$(Q(.07,.07,.14,6,Y.GLASS),0,.41,0),$(Q(.09,.09,.06,6,Y.BOTTLE_CAP),0,.5,0))}function Ld(e=5,t=2,n=1.05){let r=new j;r.add($(Z(e,.22,t,Y.WOOD_LIGHT),0,.11,n)),r.add($(Z(e+.2,.14,t+.2,Y.WOOD_DARK),0,.03,n));let i=n-t/2+.25,a=n+t/2-.25,o=e/2-.3;for(let e of[-o,o])for(let t of[i,a])r.add($(Z(.3,1.35,.3,Y.WOOD_DARK),e,.68,t));for(let s of[.58,1.2]){for(let t of[i,a])r.add($(Z(e-.4,.16,.16,Y.WOOD),0,s,t));for(let e of[-o,o])r.add($(Z(.16,.16,t-.5,Y.WOOD),e,s,n))}for(let t of[-1,1]){let n=$(Z(e*.44,.15,.15,Y.WOOD_PALE),e*.23*t,.9,a);od(n,0,0,t*.42),r.add(n)}return r.add($(Md(.8),-1.4,.22,n)),r.add($(jd(),1.5,.22,n-.2)),r}function Rd(e=xu.seed){let t=qu(e),n=new j,r=xu,i=Iu(),a=e=>{e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),n.add(e)},o=id(140,140,Y.GRASS,{flat:!1});o.receiveShadow=!0,o.castShadow=!1,n.add(o);for(let e=0;e<r.grassPatches.count;e++){let e=rd(X(t,r.grassPatches.minR,r.grassPatches.maxR),Y.GRASS_DARK,12,{flat:!1});e.receiveShadow=!0,e.castShadow=!1,$(e,X(t,i.minX,i.maxX),.015,X(t,i.minZ,i.maxZ)),sd(e,1,1,X(t,.65,1.35)),od(e,0,t()*Math.PI,0),n.add(e)}let s=r.pathPadding,c=[[q.minX-s,q.minZ-s],[q.maxX+s,q.minZ-s],[q.maxX+s,q.maxZ+s],[q.minX-s,q.maxZ+s],[q.minX-s,q.minZ-s]];if(Eu.bakedPath){let{tex:e,tileWorld:i,bandWidth:a}=xd(t,r.pathWidth,r.pathStoneR,r.pathStoneSpacing);n.add(Sd(q.minX-s,q.maxX+s,q.minZ-s,q.maxZ+s,a,e,i))}else{let e=hd(t,c,r.pathWidth,r.pathStoneR,r.pathStoneSpacing);e.traverse(e=>{e.isMesh&&(e.receiveShadow=!0,e.castShadow=!1)}),n.add(e)}a(Dd(q.minX,q.maxX,q.minZ,q.maxZ));for(let e of r.houses)a($(od(Td(t),0,e.yaw,0),e.x,0,e.z));a($(kd(),r.fountain.x,0,r.fountain.z)),a($(od(Od(),0,r.cart.yaw,0),r.cart.x,0,r.cart.z));for(let e of r.lamps){let t=Ad();$(t,e.x,0,e.z),t.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),n.add(t)}for(let e=0;e<r.scatter.props.count;e++){let[e,n]=zd(t,i,r.scatter.props.minPad);a($(od(t()<.5?jd():Md(X(t,.7,1.05)),0,t()*Math.PI,0),e,0,n))}for(let e=0;e<r.cattle.count;e++)a($(Nd(t),q.minX-X(t,r.cattle.minOut,r.cattle.maxOut),0,q.maxZ-X(t,r.cattle.zFrom,r.cattle.zTo)));for(let e=0;e<r.scatter.trees.count;e++){let[e,n]=zd(t,i,r.scatter.trees.minPad);a($(od(sd(dd(t,{flowering:t()<r.scatter.trees.floweringChance}),X(t,.8,1.25)),0,t()*Math.PI,0),e,0,n))}for(let e=0;e<r.scatter.bushes.count;e++){let[e,n]=zd(t,i,r.scatter.bushes.minPad);a($(fd(t),e,0,n))}for(let e=0;e<r.scatter.rocks.count;e++){let[e,a]=zd(t,i,r.scatter.rocks.minPad);n.add($(md(t),e,0,a))}let l=r.scatter.groundCover;for(let e=0;e<l.count;e++){let e=t()<.55?pd(t):gd(t);$(e,X(t,i.minX,i.maxX),0,X(t,i.minZ,i.maxZ)),n.add(e)}return n}function zd(e,t,n){for(let r=0;r<24;r++){let r=X(e,t.minX,t.maxX),i=X(e,t.minZ,t.maxZ),a=Math.max(q.minX-r,0,r-q.maxX),o=Math.max(q.minZ-i,0,i-q.maxZ);if(Math.max(a,o)>=n)return[r,i]}return[q.minX-n-2,X(e,q.minZ,q.maxZ)]}function Bd(e,t,n){return{x:Math.min(q.maxX-n,Math.max(q.minX+n,e)),z:Math.min(q.maxZ-n,Math.max(q.minZ+n,t))}}var Vd=.58,Hd={carrot:Vd,bottle:Vd*1.5},Ud={bottle:.78,carrot:1/Hd.carrot},Wd=Au.pitch,Gd=Hd.bottle*Ud.bottle,Kd=Hd.carrot*Ud.carrot,qd=Au.rack.cols,Jd=Au.rack.rows,Yd=qd*Jd,Xd=Au.basket.cols,Zd=Au.basket.rows,Qd=Xd*Zd,$d=.4,ef=.81,tf=1.25,nf=.9,rf=ef*Ud.carrot,af=$d*Ud.carrot,of=Xd*rf+.16,sf=Zd*af+.22,cf={carrot:sf,bottle:nf};function lf(e,t,n,r,i){let a=new j;a.add($(Z(e,.12,t,Y.WOOD_LIGHT),0,.06,0)),a.add($(Z(e+.1,.07,t+.1,Y.WOOD),0,.015,0));for(let i of[-e/2+.07,e/2-.07])for(let e of[-t/2+.07,t/2-.07])a.add($(Z(.13,n,.13,r),i,n/2,e));for(let r of[n*.42,n*.86])a.add($(Z(e,.11,.09,i),0,r,t/2-.02)),a.add($(Z(e,.11,.09,i),0,r,-t/2+.02)),a.add($(Z(.09,.11,t,i),e/2-.02,r,0)),a.add($(Z(.09,.11,t,i),-e/2+.02,r,0));return a}function uf(e,t,n,r=tf,i=nf){let a=r-.16,o=i-.22,s=[];for(let r=t-1;r>=0;r--)for(let i=0;i<e;i++)s.push(new M(((i+.5)/e-.5)*a,n,((r+.5)/t-.5)*o));return s}function df(){let e=.38,t=lf(tf,nf,e,Y.WOOD_DARK,Y.WOOD_PALE);for(let n=0;n<=qd;n++){let r=(n/qd-.5)*1.09;t.add($(Z(.07,e*1.15,.76,Y.WOOD_PALE),r,e*.58,0))}return t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),Eu.mergeStatic&&Wu(t),{group:t,slots:uf(qd,Jd,.14)}}function ff(){let e=lf(of,sf,.62,Y.WOOD,Y.WOOD_LIGHT);return e.add($(Z(of-.18,.06,sf-.18,Y.WOOD_PALE),0,.13,0)),e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),Eu.mergeStatic&&Wu(e),{group:e,slots:uf(Xd,Zd,.12+af/2,of,sf)}}function pf(){let e=new j;e.add($(Z(2.7,.14,1.05,Y.WOOD_LIGHT),0,.86,0));for(let t of[-1.05,1.05])for(let n of[-.38,.38])e.add($(od(Z(.15,.9,.15,Y.WOOD_DARK),0,0,n*.12),t,.45,n));return e.add($(Z(2.5,.1,.1,Y.WOOD),0,.42,0)),e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e}function mf(){let e=new j;e.add($(Z(4.6,.45,4,Y.STONE),0,.22,0)),e.add($(Z(4.9,.2,4.3,Y.STONE_DARK),0,.08,0)),e.add($(Q(1.55,1.75,2.5,8,8208436),0,1.7,0)),e.add($(Q(1.62,1.62,.22,8,Y.METAL_DARK),0,1.1,0)),e.add($(Q(1.5,1.5,.22,8,Y.METAL_DARK),0,2.6,0));let t=$(ed(1.5,9062972,8),0,2.85,0);sd(t,1,.55,1),e.add(t);let n=$(Q(.62,.62,.3,8,2759190),0,1.35,1.62);od(n,Math.PI/2,0,0),e.add(n);let r=$(Q(.76,.76,.16,8,Y.METAL_DARK),0,1.35,1.58);od(r,Math.PI/2,0,0),e.add(r);let i=new j;i.add($(Q(.95,.5,.85,8,Y.WOOD_LIGHT),0,.42,0)),i.add($(Q(1.02,1.02,.14,8,Y.JUICE),0,.85,0)),$(i,0,3.15,0),e.add(i),e.add($(Q(.2,.2,1.5,6,Y.METAL_DARK),-1.7,1.55,0));let a=$(Q(.16,.22,.6,6,Y.METAL),-2.45,1.25,0);od(a,0,0,.35),e.add(a);let o=$(od(new j,0,0,Math.PI/2),1.75,1.5,0),s=Q(.75,.75,.18,8,Y.METAL_DARK);o.add(s),e.add(o);for(let e=0;e<4;e++){let t=Z(.1,.1,1.35,Y.METAL);t.rotation.y=e/4*Math.PI,s.add(t)}return e.add($(Q(.28,.34,1.2,6,Y.METAL_DARK),1,3.6,-.7)),{group:e,wheel:s,funnel:i}}function hf(e,t){let n=new j,r=e-1.4,i=t+.9,a=Math.abs(r-i),o=(r+i)/2;return n.add($(Z(a,1.15,1.5,Y.METAL_DARK),o,gf+.72,0)),n.add($(Z(a,.16,1.62,Y.WOOD),o,gf+1.32,0)),n}var gf=1.15,_f=.35,vf=1.5;function yf(e,t){let n=new j,r=Math.abs(t-e),i=(e+t)/2,a=r+2.2;n.add($(Z(a,.14,1.5,Y.METAL_DARK),i,gf,0)),n.add($(Z(a,.26,.16,Y.WOOD),i,1.27,.78)),n.add($(Z(a,.26,.16,Y.WOOD),i,1.27,-.78));let o=Math.max(2,Math.round(r/2.6));for(let r=0;r<=o;r++){let i=e+(t-e)*(r/o);for(let e of[-.6,.6])n.add($(Z(.2,gf,.2,Y.WOOD_DARK),i,gf/2,e))}let s=.16,c=vf/2;for(let[r,i]of[[e,1],[t,-1]]){let e=new j,t=1.8699999999999999;e.add($(Z(s,1.15,1.9,Y.METAL_DARK),i*(c-s/2),t,0));for(let n of[-1,1])e.add($(Z(vf,1.15,s,Y.METAL_DARK),0,t,n*(.95-s/2)));e.add($(Z(s,.55,1.9,Y.METAL_DARK),-i*(c-s/2),2.17,0)),e.add($(Z(1.62,.16,2,Y.WOOD),0,2.4699999999999998,0)),$(e,r+i*_f,0,0),n.add(e)}let l=[],u=Math.max(4,Math.round(r/.9));for(let r=0;r<u;r++){let i=e+(t-e)*(r/u),a=$(Z(.12,.04,1.34,Y.METAL),i,1.23,0);l.push(a),n.add(a)}return{group:n,treads:l}}function bf(){let e=ld($(Q(.17,.17,.46,8,Y.JUICE),0,.23,0),$(Q(.175,.175,.1,8,Y.GLASS),0,.5,0),$(Q(.085,.14,.2,6,Y.GLASS),0,.63,0),$(Q(.1,.1,.09,6,Y.BOTTLE_CAP),0,.76,0));return e.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),Eu.mergeStatic&&Wu(e),e}var xf={radius:.2,tip:.02,length:.54,leaf:.3};function Sf(){let e=ld($(Q(xf.radius,xf.tip,xf.length,7,Y.CARROT),0,xf.length/2,0));for(let t=0;t<3;t++){let n=$(Z(.08,xf.leaf,.08,Y.LEAF),0,xf.length+xf.leaf*.4,0);od(n,.3*Math.cos(t*2.1),t*2.1,.3*Math.sin(t*2.1)),e.add(n)}return e.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),Eu.mergeStatic&&Wu(e),e}var Cf={w:.72,d:.44};function wf(){let e=ld($(Z(Cf.w,.14,.42,Y.MONEY),0,.07,0),$(Z(.62,.02,.32,Y.MONEY_DARK),0,.15,0),$(Z(.56,.02,.26,Y.MONEY),0,.17,0),$(Q(.1,.1,.02,14,Y.MONEY_PAPER),0,.19,0),$(Z(.13,.21,.44,Y.MONEY_PAPER),0,.105,0));return e.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),Eu.mergeStatic&&Wu(e),e}function Tf(){let e=new A(xf.radius,xf.tip,xf.length,7);return e.translate(0,.16,0),e}function Ef(){let e=[];for(let t=0;t<3;t++){let n=new F(.09,.34,.09);n.translate(0,.17,0),n.rotateZ(Math.cos(t*2.1)*.42),n.rotateX(Math.sin(t*2.1)*.42),n.translate(0,.4,0),e.push(n)}return Df(e)}function Df(e){let t=[];for(let n of e){let e=n.index?n.toNonIndexed():n,r=e.getAttribute(`position`);for(let e=0;e<r.count;e++)t.push(r.getX(e),r.getY(e),r.getZ(e));e!==n&&e.dispose(),n.dispose()}let n=new $e;return n.setAttribute(`position`,new h(t,3)),n.computeVertexNormals(),n}var Of=()=>new P({color:Y.CARROT,flatShading:!0}),kf=()=>new P({color:Y.LEAF,flatShading:!0}),Af=.022,jf=.10200000000000001,Mf=class{ground=new j;minX;maxX;minZ;maxZ;_slots=[];_roots;_leaves;_dirty=!0;_m=new ke;_q=new ne;_v=new M;_s=new M;constructor(e){let t=qu(4919),{originX:n,originZ:r,cols:i,rows:a,plotW:o,plotD:s,gap:c,carrotCols:l,carrotRows:u}=uu,d=o+c,f=s+c,p=du();this.minX=p.minX,this.maxX=p.maxX,this.minZ=p.minZ,this.maxZ=p.maxZ,this.ground.add($(Z(this.maxX-this.minX,.18,this.maxZ-this.minZ,Y.SOIL),(this.minX+this.maxX)/2,-.08399999999999999,(this.minZ+this.maxZ)/2));for(let e=0;e<i;e++)for(let i=0;i<a;i++){let a=n+e*d,c=r+i*f;this.ground.add($(Z(o,.3,s,Y.SOIL_LIGHT),a,-.13599999999999998,c)),this.ground.add($(Z(o*.9,.06,s*.9,Y.SOIL),a,-.008,c));for(let e=0;e<l;e++)for(let n=0;n<u;n++)this._slots.push({x:a+(e-(l-1)/2)*(o*.62/Math.max(1,l-1)*2)*.5,z:c+(n-(u-1)/2)*(s*.66/Math.max(1,u-1)*2)*.5,growth:1,cooldown:0,yaw:X(t,0,Math.PI*2)})}this.ground.traverse(e=>{e.isMesh&&(e.receiveShadow=!0)}),this._buildInstances(e)}get total(){return this._slots.length}get readyCount(){let e=0;for(let t of this._slots)t.growth>=1&&e++;return e}contains(e,t){return e>=this.minX&&e<=this.maxX&&t>=this.minZ&&t<=this.maxZ}ripeInArc(e,t,n,r,i,a){let o=[];for(let a of this._slots){if(a.growth<1)continue;let s=a.x-e,c=a.z-t,l=s*s+c*c;if(l>n*n)continue;let u=Math.atan2(s,c)-r;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;Math.abs(u)>i||o.push({x:a.x,z:a.z,d:l})}return o.sort((e,t)=>e.d-t.d),o.length=Math.min(o.length,a),o.map(e=>({x:e.x,z:e.z}))}cutAt(e){let t=[];for(let n of e){let e=this._slots.find(e=>e.x===n.x&&e.z===n.z);!e||e.growth<1||(e.growth=0,e.cooldown=uu.regrowTime,t.push({x:e.x,z:e.z}))}return t.length>0&&(this._dirty=!0),t}nearestReady(e,t){let n=null,r=1/0;for(let i of this._slots){if(i.growth<1)continue;let a=(i.x-e)**2+(i.z-t)**2;a<r&&(r=a,n=i)}return n?{x:n.x,z:n.z}:null}update(e){for(let t of this._slots)if(!(t.growth>=1)){if(t.cooldown>0){t.cooldown-=e;continue}t.growth=Math.min(1,t.growth+e/1.2),this._dirty=!0}this._dirty&&=(this._writeMatrices(),!1)}_buildInstances(e){let t=this._slots.length,n=new Rn;this._roots=n.addComponent(Gl),this._roots.geometry=Tf(),this._roots.material=Of(),this._roots.count=t,e.addChild(n);let r=new Rn;this._leaves=r.addComponent(Gl),this._leaves.geometry=Ef(),this._leaves.material=kf(),this._leaves.count=t,e.addChild(r);for(let e of[this._roots.object3D,this._leaves.object3D])e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1;this._writeMatrices()}_writeMatrices(){let e=this._roots.object3D,t=this._leaves.object3D;if(e&&t){for(let n=0;n<this._slots.length;n++){let r=this._slots[n],i=r.growth;this._q.setFromAxisAngle(Nf,r.yaw);let a=i*Kd;this._s.set(a,a,a),this._v.set(r.x,Af,r.z),this._m.compose(this._v,this._q,this._s),e.setMatrixAt(n,this._m),t.setMatrixAt(n,this._m)}e.instanceMatrix.needsUpdate=!0,t.instanceMatrix.needsUpdate=!0}}},Nf=new M(0,1,0),Pf=.3,Ff=.48,If=.26050000000000006,Lf=.34,Rf=.9,zf=.62,Bf=-.47,Vf={fur:Y.FUR,furDark:Y.FUR_DARK,snout:Y.SNOUT,outfit:Y.OVERALL,outfitDark:Y.OVERALL_DARK},Hf={fur:Y.SKIN_ASSIST,furDark:11060330,snout:15003832,outfit:14189882,outfitDark:12151336},Uf={fur:12166888,furDark:10192588,snout:14471924,outfit:4171919,outfitDark:3114353},Wf={flat:!1};function Gf(e){let t=new j,n=new j;t.add(n);let r=$(ed(.52,e.fur,20,Wf),0,.72,0);sd(r,1,1.15,.92),n.add(r);let i=$(Q(.46,.52,.62,16,e.outfit,Wf),0,.52,0);n.add(i);for(let t of[-.22,.22])n.add($(Z(.12,.46,.1,e.outfit,Wf),t,.95,.4));n.add($(Z(.42,.3,.1,e.outfitDark,Wf),0,.9,.44));let a=new j;$(a,0,1.32,0),n.add(a);let o=ed(.46,e.fur,20,Wf);sd(o,1,.94,.94),a.add(o);let s=$(ed(.26,e.snout,14,Wf),0,-.08,.36);sd(s,1.2,.85,.9),a.add(s),a.add($(ed(.09,Y.EYE,8,Wf),0,.02,.58)),a.add($(Z(.16,.16,.06,16777215,Wf),0,-.2,.52));for(let e of[-.19,.19])a.add($(ed(.075,Y.EYE,10,Wf),e,.12,.4));for(let t of[-.32,.32])a.add($(sd(ed(.1,e.furDark,8,Wf),1,.7,.6),t,-.06,.3));let c=new j,l=new j;$(c,-.16,.36,0),$(l,.16,.36,0);for(let[t,n]of[[c,-1],[l,1]]){let r=$(sd(ed(.15,e.fur,12,Wf),.62,2.5,.5),0,.36,0),i=$(sd(ed(.15,e.snout,12,Wf),.4,2.2,.3),0,.36,.05);t.add(r,i),od(t,-.1,0,n*.18),a.add(t)}let u=new j,d=new j;$(u,-.52,.86,0),$(d,.52,.86,0);for(let t of[u,d]){t.rotation.order=`YXZ`;let r=$(Q(.13,.12,.42,10,e.fur,Wf),0,-.21,0),i=$(ed(.15,e.fur,12,Wf),0,-.46,0);t.add(r,i),n.add(t)}let f=new j,p=new j;$(f,-.21,Pf,0),$(p,.21,Pf,0);for(let t of[f,p])t.add($(Q(.15,.135,Ff,10,e.outfitDark,Wf),0,-.48/2,0)),t.add($(sd(ed(.17,e.furDark,12,Wf),1,.65,1.5),0,-.48,.08)),n.add(t);n.position.y=If;let m=new Fe;$(m,0,Lf,Rf),t.add(m);let h=new Fe;if($(h,0,zf,Bf),t.add(h),t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!1)}),Eu.mergeStatic){Wu(n,{skip:[a,u,d,f,p]}),Wu(a,{skip:[c,l]});for(let e of[u,d,f,p,c,l])Wu(e)}return t.scale.setScalar(Tu.scale),{root:t,body:n,head:a,armL:u,armR:d,legL:f,legR:p,earL:c,earR:l,holdAnchor:m,backAnchor:h,tool:null,phase:0,sweepTo:0,sweepAt:0,sweepHold:0,swingFrom:0,swingT:0,swingArc:0,sweepBlend:0}}var Kf=9,qf=.46,Jf=.55,Yf=1.06,Xf=qf*.6100000000000001,Zf=.5,Qf=.2,$f=-1.2,ep=.3,tp=.62,np=.07,rp=.1,ip=(e,t,n)=>Math.max(t,Math.min(n,e)),ap=e=>1+1.7*(e-1)**3+.7*(e-1)**2,op=e=>.5-.5*Math.cos(Math.PI*e);function sp(e,t){let n=Math.min(1,e/qf);return n<Jf?t+(Yf-t)*op(n/Jf):Yf+-2.06*ap((n-Jf)/.44999999999999996)}function cp(e){let t=Math.min(1,e/qf);return t<Jf?op(t/Jf):1-ap((t-Jf)/.44999999999999996)}function lp(e,t,n,r,i){e.rotation.set(e.rotation.x+(t-e.rotation.x)*i,e.rotation.y+(n-e.rotation.y)*i,e.rotation.z+(r-e.rotation.z)*i)}function up(e,t,n){e.swingFrom=t>0?ip(e.sweepAt/t,-1.2,1.2):0,e.swingArc=t,e.sweepTo=-t,e.swingT=0,e.sweepHold=n}function dp(e,t,n,r=!1){e.phase+=t*(4+n*9);let i=Math.min(1,n),a=Math.sin(e.phase);e.legL.rotation.x=a*.85*i,e.legR.rotation.x=-a*.85*i,r?(e.armL.rotation.set(-1.32,0,.3),e.armR.rotation.set(-1.32,0,-.3)):(e.armL.rotation.set(-a*.7*i,0,0),e.armR.rotation.set(a*.7*i,0,0)),e.sweepHold>0?(e.sweepHold=Math.max(0,e.sweepHold-t),e.swingT+=t,e.sweepAt=sp(e.swingT,e.swingFrom)*e.swingArc):e.sweepAt-=e.sweepAt*Math.min(1,t*Kf),e.sweepBlend+=(+(e.sweepHold>0)-e.sweepBlend)*Math.min(1,t*9);let o=e.sweepBlend;if(e.root.rotation.y+=e.sweepAt*Zf,e.body.rotation.y=e.sweepAt*Qf*o,o>.001){let t=cp(e.swingT),n=ip(-.22+.84*t,-.22,tp);lp(e.armR,$f+.3999999999999999*t,n,ep,o),lp(e.armL,-.5-.14*(1-t),-n*.4,-.3+.02,o)}if(e.body.position.y=If+Math.abs(Math.sin(e.phase))*.11*i,e.body.rotation.z=a*.05*i,o>.001){let t=ip(e.sweepAt/(e.swingArc||1),-1,1);e.body.rotation.z-=np*t*o,e.body.rotation.x=rp*(1-cp(e.swingT))*o}else e.body.rotation.x=0;let s=Math.sin(e.phase-.9)*(.12+.22*i);if(e.earL.rotation.x=-.1+s,e.earR.rotation.x=-.1+s*.85,i<.02){let t=Math.sin(e.phase*.5)*.02;e.body.scale.set(1+t,1-t,1+t)}else e.body.scale.set(1,1,1)}function fp(e){let t=$(od(sd(pp(),.9),0,Math.PI,0),.04,-.78,.06);Eu.mergeStatic&&Wu(t),e.armR.add(t),e.tool=t}function pp(){let e=ld($(Q(.05,.058,.3,6,Y.WOOD),0,.18,0),$(Q(.075,.06,.05,6,Y.METAL_DARK),0,.35,0),$(Q(.07,.074,.055,6,Y.METAL_DARK),0,.015,0)),t=[.085,.105,.13,.15,.145,.115,.055],n=.14,r=.082,i=0,a=-.03,o=n;for(let s=0;s<t.length;s++){o=n+.88*(s/(t.length-1));let c=Math.sin(o),l=-Math.cos(o),u=t[s],d=Z(r*1.35,u,.032,Y.METAL);$(d,i+r/2*c+u/2*Math.cos(o),a+r/2*l+u/2*Math.sin(o),0),d.rotation.z=o-Math.PI/2,e.add(d),i+=c*r,a+=l*r}let s=Q(0,.026,.075,3,Y.METAL);return $(s,i+Math.cos(o)*(t[t.length-1]/2)+Math.sin(o)*.03,a+Math.sin(o)*(t[t.length-1]/2)-Math.cos(o)*.03,0),s.rotation.z=Math.PI+o,e.add(s),e}var mp=.7,hp=.012,gp=.003,_p=15911244,vp=14264629,yp=14964559,bp=16248800;function xp(e){let t=new b;t.moveTo(e[0][0],e[0][1]);for(let n=1;n<e.length;n++)t.lineTo(e[n][0],e[n][1]);return t.closePath(),t}function Sp(e){let t=new b;return t.absarc(0,0,e,0,Math.PI*2,!1),t}function Cp(e,t,n){let r=new b,i=e/2,a=t/2;return r.moveTo(-i+n,-a),r.lineTo(i-n,-a),r.quadraticCurveTo(i,-a,i,-a+n),r.lineTo(i,a-n),r.quadraticCurveTo(i,a,i-n,a),r.lineTo(-i+n,a),r.quadraticCurveTo(-i,a,-i,a-n),r.lineTo(-i,-a+n),r.quadraticCurveTo(-i,-a,-i+n,-a),r}function wp(e,t,n){let r=new O(e,{depth:hp,bevelEnabled:!1});r.rotateX(-Math.PI/2);let i=new L(r,new P({color:t,emissive:t,emissiveIntensity:.35}));return i.position.y=n,i.castShadow=!1,i.receiveShadow=!0,i}function Tp(e,t,n,r=0){return e.position.x=t,e.position.z=-n,e.rotation.y=r,e}function Ep(e,t,n,r,i){e.add(wp(xp([[-.36,-.46],[.36,-.46],[.26,-.12],[-.26,-.12]]),t.outfit,n));for(let a of[-1,1])e.add(Tp(wp(Cp(.12,i,.06),t.fur,n+1*gp),a*r,.14+i/2,a*-.34));e.add(Tp(wp(Cp(.46,.4,.17),t.fur,n+2*gp),0,.04)),e.add(Tp(wp(Cp(.17,.11,.055),t.snout,n+3*gp),0,-.05));for(let t of[-1,1])e.add(Tp(wp(Cp(.075,.095,.037),Y.EYE,n+4*gp),t*.105,.06))}function Dp(e){let t=new j,n=gp;switch(e){case`carrot`:t.add(wp(xp([[-.26,.1],[.26,.1],[.05,-.46],[-.05,-.46]]),Y.CARROT,n)),t.add(wp(xp([[-.3,.12],[.3,.12],[.18,.46],[0,.24],[-.18,.46]]),Y.LEAF,.009000000000000001));break;case`bottle`:t.add(Tp(wp(Cp(.42,.57,.09),Y.JUICE,n),0,-.214)),t.add(Tp(wp(Cp(.44,.13,.05),Y.GLASS,.006),0,.121)),t.add(wp(xp([[-.17,.158],[.17,.158],[.11,.406],[-.11,.406]]),Y.GLASS,.009000000000000001)),t.add(Tp(wp(Cp(.25,.11,.04),Y.BOTTLE_CAP,.012),0,.444));break;case`money`:{let e=[[-.06,.06]];t.add(Tp(wp(Cp(.82,.46,.08),Y.MONEY,n),...e[0])),t.add(Tp(wp(Cp(.7,.34,.05),Y.MONEY_DARK,.006),...e[0])),t.add(Tp(wp(Cp(.64,.28,.04),Y.MONEY,.009000000000000001),...e[0])),t.add(Tp(wp(Sp(.1),Y.MONEY_PAPER,.012),...e[0])),t.add(Tp(wp(Sp(.2),vp,.015),.28,-.18)),t.add(Tp(wp(Sp(.145),_p,.018),.28,-.18));break}case`farmhand`:Ep(t,Hf,n,.25,.42),t.add(Tp(wp(Cp(.36,.2,.09),vp,.023),0,.35)),t.add(Tp(wp(Cp(.84,.15,.045),_p,.021),0,.23)),t.scale.setScalar(mp);break;case`shopkeeper`:Ep(t,Uf,n,.19,.26),t.add(wp(xp([[-.4,.4],[.4,.4],[.3,.55],[-.3,.55]]),yp,.023)),t.add(Tp(wp(Cp(.86,.075,.037),bp,.021),0,.395)),t.scale.setScalar(mp);break;case`shop`:t.add(wp(xp([[-.42,.06],[.42,.06],[.3,.4],[-.3,.4]]),yp,.009000000000000001)),t.add(Tp(wp(Cp(.66,.3,.05),Y.WOOD_PALE,n),0,-.2))}return t}var Op=128,kp=160,Ap=null;function jp(){if(Ap)return Ap;let e=document.createElement(`canvas`);e.width=1280,e.height=kp;let t=e.getContext(`2d`);t.fillStyle=`#ffffff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`${Math.round(kp*.76)}px "${iu}"`;for(let e=0;e<10;e++)t.fillText(String(e),Op*(e+.5),kp*.54);return Ap=new Ce(e),Ap.colorSpace=w,Ap.anisotropy=4,Ap}var Mp=.35,Np=.86,Pp=Op/kp*Np,Fp=Pp*.82,Ip=class{group=new j;_mesh;_geometry;_baseX;_maxDigits;_mat;_shown=-1;constructor(e,t,n){let r=e*Fp- -.12384000000000006;this.group.scale.setScalar(Math.min(1,t/r)),this._mat=new P({map:jp(),transparent:!0,alphaTest:Mp,color:n,emissive:n,emissiveIntensity:.35}),this._maxDigits=e;let i=[];for(let t=0;t<e;t++){let e=new T(Pp,Np);e.rotateX(-Math.PI/2),i.push(e)}this._geometry=ft(i);for(let e of i)e.dispose();let a=this._geometry.getAttribute(`position`);this._baseX=new Float32Array(a.count);for(let e=0;e<a.count;e++)this._baseX[e]=a.getX(e);this._geometry.setDrawRange(0,0),this._mesh=new L(this._geometry,this._mat),this._mesh.castShadow=!1,this._mesh.receiveShadow=!0,this.group.add(this._mesh),this.group.visible=!1}setOpacity(e){this._mat.opacity=e,this._mat.alphaTest=Mp*e}setValue(e){if(e===null){this.group.visible=!1,this._shown=-1;return}let t=10**this._maxDigits-1,n=Math.max(0,Math.min(t,Math.floor(e)));if(this.group.visible=!0,n===this._shown)return;this._shown=n;let r=String(n),i=r.length,a=this._geometry.getAttribute(`position`);for(let e=0;e<i;e++){let t=(e-(i-1)/2)*Fp,n=e*4;for(let e=0;e<4;e++)a.setX(n+e,this._baseX[n+e]+t);this._pointAt(e,r.charCodeAt(e)-48)}a.needsUpdate=!0,this._geometry.setDrawRange(0,i*6)}_pointAt(e,t){let n=this._geometry.getAttribute(`uv`),r=t/10,i=(t+1)/10,a=e*4;n.setXY(a,r,1),n.setXY(a+1,i,1),n.setXY(a+2,r,0),n.setXY(a+3,i,0),n.needsUpdate=!0}};function Lp(e,t,n){let r=`96px "${iu}"`,i=document.createElement(`canvas`).getContext(`2d`);i.font=r;let a=document.createElement(`canvas`);a.width=Math.ceil(i.measureText(e).width)+38,a.height=134;let o=a.getContext(`2d`);o.fillStyle=`#ffffff`,o.textAlign=`center`,o.textBaseline=`middle`,o.font=r,o.fillText(e,a.width/2,a.height/2);let s=new Ce(a);s.colorSpace=w,s.anisotropy=4;let c=new T(t*(a.width/a.height),t),l=(e,t)=>{let n=new L(c,new he({map:s,transparent:!0,alphaTest:.35,color:e}));return n.position.set(0,0,t),n.castShadow=!1,n.receiveShadow=!1,n},u=new j;u.add(l(0,-.04),l(n,0)),u.children[0].position.y=-t*.06,u.rotation.x=-Math.atan2(Fu.offsetY,Fu.offsetZ);let d=new j;return d.add(u),d}var Rp=16767037,zp=16777215,Bp=0,Vp=.3,Hp=1360500,Up=.3,Wp=.26,Gp=.17,Kp=14964559,qp=1.5,Jp=.12,Yp=16777215,Xp=.86,Zp=new De(zp),Qp=new De(Rp),$p=new De(Bp),em=new De;function tm(e){let t=new Map;e.traverse(e=>{let n=e;if(!n.isMesh||Array.isArray(n.material))return;let r=n.material,i=r.color.getHex(),a=t.get(i);a?(n.material=a,r.dispose()):t.set(i,r)}),Wu(e)}var nm=class{name;x;z;halfW;halfD;marker;occupied=!1;_fill;_fillMat;_edgeMat;_progressBar=null;_progressSpan=0;_progress=0;_icon=null;_amount=null;_notice=null;_alphaMats=[];_lockAlpha=1;_noticeT=0;_amountZ=0;_solid=!1;_locked=!1;_glow=0;_enabled=!0;_cos=1;_sin=0;constructor(e,t,n,r,i,a={}){this.name=e,this.x=t,this.z=n,this.halfW=r/2,this.halfD=i/2;let o=new j;this._fill=id(r,i,a.tint??zp,{opacity:.26,flat:!1}),this._fillMat=this._fill.material,this._fillMat=this._fillMat.clone(),this._fill.material=this._fillMat,this._fill.receiveShadow=!0,this._fill.castShadow=!1,$(this._fill,0,.03,0),o.add(this._fill);let s=.16,c=[[r+s,s,0,i/2],[r+s,s,0,-i/2],[s,i+s,r/2,0],[s,i+s,-r/2,0]];this._edgeMat=new he({color:zp,transparent:!0}),this._alphaMats.push({m:this._edgeMat,base:1});let l=c.map(([e,t,n,r])=>new F(e,.07,t).translate(n,.05,r)),u=ft(l);if(u){for(let e of l)e.dispose();let e=new L(u,this._edgeMat);e.castShadow=!1,e.receiveShadow=!1,o.add(e)}else for(let e of l){let t=new L(e,this._edgeMat);t.castShadow=!1,t.receiveShadow=!1,o.add(t)}if(a.showProgress){this._progressSpan=i;let e=new T(r,1);e.rotateX(-Math.PI/2),e.translate(0,0,-.5);let t=new he({color:Hp,transparent:!0,opacity:.72});this._alphaMats.push({m:t,base:.72}),this._progressBar=new L(e,t),this._progressBar.castShadow=!1,this._progressBar.receiveShadow=!1,this._progressBar.visible=!1,$(this._progressBar,0,.04,i/2),o.add(this._progressBar)}if(a.icon){let e=Dp(a.icon);tm(e),$(e,a.iconX??0,.09,a.iconZ??(a.showAmount?-i*Gp:0)),e.scale.multiplyScalar(Math.min(r,i)*.62),this._icon=e,e.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.material;n.transparent=!0,this._alphaMats.push({m:n,base:1})}),o.add(e)}if(a.showAmount){this._amount=new Ip(4,r*Xp,Yp);let e=this._icon?new Ye().setFromObject(this._icon).max.z+Up:0;this._amountZ=Math.min(Math.max(e,i*Wp),i/2-Up),$(this._amount.group,0,.09,this._amountZ),o.add(this._amount.group)}let d=a.yaw??0;if(this._cos=Math.cos(d),this._sin=Math.sin(d),a.notice){let e=Lp(a.notice,Math.min(r,i)*.4,Kp);e.rotation.y=-d,e.visible=!1,this._notice=e,o.add($(e,0,qp,0))}$(od(o,0,d,0),t,0,n),this.marker=o,this.marker.name=`zone:${e}`}contains(e,t){if(!this._enabled)return!1;let n=e-this.x,r=t-this.z,i=this._cos*n-this._sin*r,a=this._sin*n+this._cos*r;return Math.abs(i)<=this.halfW&&Math.abs(a)<=this.halfD}distanceTo(e,t){return Math.hypot(e-this.x,t-this.z)}setEnabled(e){this._enabled=e,this.marker.visible=e}get enabled(){return this._enabled}setProgress(e){this._progress=Math.max(0,Math.min(1,e))}setAmount(e){this._amount?.setValue(e)}setIconVisible(e){this._icon&&this._icon.visible!==e&&(this._icon.visible=e,this._amount&&(this._amount.group.position.z=e?this._amountZ:0))}setNotice(e){this._notice&&(this._notice.visible=e)}setLocked(e){if(this._locked!==e){this._locked=e,this._lockAlpha=e?Vp:1;for(let{m:e,base:t}of this._alphaMats)e.opacity=t*this._lockAlpha;this._amount?.setOpacity(this._lockAlpha)}}get locked(){return this._locked}setSolid(e){this._solid=e}update(e){if(!this._enabled)return;let t=this.occupied&&!this._locked?1:0;this._glow+=(t-this._glow)*Math.min(1,e*10);let n=em.copy(Zp).lerp(Qp,this._glow);this._edgeMat.color.copy(n),this._fillMat.color.copy(this._solid?$p:n),this._fillMat.opacity=this._lockAlpha*(this._solid?.4+this._glow*.16:.22+this._glow*.3),this._notice?.visible&&(this._noticeT+=e,this._notice.position.y=qp+Math.sin(this._noticeT*3.2)*Jp),this._progressBar&&(this._progressBar.visible=this._progress>.001,this._progressBar.scale.z=Math.max(.001,this._progressSpan*this._progress))}},rm=1.8,im=class{_boxes=[];add(e,t,n,r){return this._boxes.push({x:e,z:t,halfW:n/2,halfD:r/2,on:!0})-1}setEnabled(e,t){let n=this._boxes[e];n&&(n.on=t)}update(e,t,n,r,i){let a=this._boxes[e];a&&(a.x=t,a.z=n,a.halfW=r/2,a.halfD=i/2)}addSpan(e,t,n,r){return this.add((e+t)/2,n,Math.abs(t-e),r)}get count(){return this._boxes.length}resolve(e,t,n){let r=e,i=t;for(let e=0;e<2;e++){let e=!1;for(let t of this._boxes){if(!t.on)continue;let a=r-t.x,o=i-t.z,s=t.halfW+n-Math.abs(a);if(s<=0)continue;let c=t.halfD+n-Math.abs(o);c<=0||(s<c?r+=a>=0?s:-s:i+=o>=0?c:-c,e=!0)}if(!e)break}return{x:r,z:i}}contains(e,t){for(let n of this._boxes)if(n.on&&Math.abs(e-n.x)<=n.halfW&&Math.abs(t-n.z)<=n.halfD)return!0;return!1}debugGroup(){let e=new j,n=new he({color:16720486,transparent:!0,opacity:.16,depthTest:!1,depthWrite:!1}),r=new Ve({color:16733576,depthTest:!1});for(let i of this._boxes){if(!i.on)continue;let a=new F(i.halfW*2,rm,i.halfD*2),o=new L(a,n);o.position.set(i.x,rm/2,i.z),o.renderOrder=999,e.add(o);let s=new Me(new t(a),r);s.position.copy(o.position),s.renderOrder=1e3,e.add(s)}return e.traverse(e=>{e.castShadow=!1,e.receiveShadow=!1}),e}};function am(e,t,n,r,i,a=3399167){let o=.12,s=e+i,c=t-i,l=n+i,u=r-i,d=[s,o,l,c,o,l,c,o,l,c,o,u,c,o,u,s,o,u,s,o,u,s,o,l],f=new $e;f.setAttribute(`position`,new h(d,3));let p=new Me(f,new Ve({color:a,depthTest:!1}));return p.renderOrder=1e3,p}function om(e,t=16768307){let n=[];for(let t=0;t<=24;t++){let r=t/24*Math.PI*2;n.push(Math.cos(r)*e,.14,Math.sin(r)*e)}let r=new $e;r.setAttribute(`position`,new h(n,3));let i=new Qe(r,new Ve({color:t,depthTest:!1}));return i.renderOrder=1001,i}var sm=new im,cm=1.05,lm=.877;function um(e){let t=new b,n=[[-.26,-.62],[.26,-.62],[.26,-.06],[.62,-.06],[0,.66],[-.62,-.06],[-.26,-.06]];t.moveTo(n[0][0]*e,n[0][1]*e);for(let r=1;r<n.length;r++)t.lineTo(n[r][0]*e,n[r][1]*e);return t.closePath(),t}function dm(e,t,n,r=!1){let i=new O(um(e),{depth:t,bevelEnabled:!1});i.center();let a=r?new P({color:n,emissive:n,emissiveIntensity:.3}):new he({color:n}),o=new L(i,a);return o.castShadow=!1,o.receiveShadow=r,o}function fm(){let e=new j,t=dm(cm,.16,1928066,!0),n=dm(cm*lm,.16,Y.ARROW,!0);for(let e of[t,n])od(e,Math.PI/2,0,0);return $(t,0,.16,0),$(n,0,.18,0),e.add(t,n),e}function pm(){let e=new j,t=dm(1.55,.34,1928066),n=dm(1.34,.36,Y.ARROW);for(let e of[t,n])od(e,0,0,Math.PI);$(t,0,0,-.02),$(n,0,0,.01);let r=new j;return r.add(t,n),od(r,-.42,0,0),e.add(r),e}function mm(e,t,n){e.position.y=n+Math.sin(t*3.2)*.22}var hm=Pu.rackStandSlots,gm=Pu.rackStackLimit,_m=.93,vm=1.35*Hd.bottle,ym=class{group=new j;_state;_wheel;_funnel;_treads;_treadPhase=0;_beltMoved=!1;_pour;_beltBottles=[];_racks=[];_rackOrigin=new M;_pool=[];_rackPool=[];_processTimer=0;processTime=Pu.processTime;_working=!1;_wheelSpin=0;_produced=0;constructor(e){this._state=e;let t=mf();$(t.group,J.juicer.x,0,J.juicer.z),this._wheel=t.wheel,this._funnel=t.funnel,this.group.add(t.group),this._pour=$(Q(.09,.09,.75,6,Y.JUICE,{emissive:5581568}),J.conveyor.x0,gf+.6,J.conveyor.z),this._pour.visible=!1,this.group.add(this._pour);let n=yf(J.conveyor.x0,J.conveyor.x1);$(n.group,0,0,J.conveyor.z),this._treads=n.treads,this.group.add(n.group);let r=hf(J.juicer.x,J.conveyor.x0);$(r,0,0,J.conveyor.z),this.group.add(r),this._rackOrigin.set(J.racks.x,0,J.racks.z);let i=pf();$(i,this._rackOrigin.x,0,this._rackOrigin.z),this.group.add(i),this.group.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),Eu.mergeStatic&&Wu(this.group,{skip:[this._wheel,this._funnel,this._pour,...this._treads]})}get rackCapacity(){return hm*gm*Yd}get rackCount(){let e=0;for(let t of this._racks)e+=t.bottles.length;return e}get readyRackCount(){let e=0;for(let t of this._racks)t.bottles.length>0&&e++;return e}get isWorking(){return this._working}get __beltCount(){return this._beltBottles.length}get totalProduced(){return this._produced}get hasRoom(){let e=this._beltBottles[this._beltBottles.length-1];return!e||e.t>this._gapT}get _gapT(){let e=Math.abs(J.conveyor.x1-J.conveyor.x0);return e>0?Pu.beltGap/e:.1}get isJammed(){return!this.hasRoom&&!this._hasRackSpace()}get hopperFull(){return this._state.carrotsQueued>=Pu.hopperCapacity}acceptCarrot(){return!this.hopperFull&&(this._state.carrotsQueued++,this._funnel.scale.set(1.16,.86,1.16),!0)}takeRack(){let e=Array(hm).fill(-1);for(let t of this._racks)e[t.index]=Math.max(e[t.index],t.level);let t=-1;for(let n=0;n<this._racks.length;n++){let r=this._racks[n];r.bottles.length!==0&&r.level===e[r.index]&&(t<0||r.bottles.length>this._racks[t].bottles.length)&&(t=n)}if(t<0)return 0;let[n]=this._racks.splice(t,1),r=n.bottles.length;return this._retireRack(n),this._state.bottlesStocked=this.rackCount,r}update(e){this._updateProcessing(e),this._updateBelt(e),this._updateMachineMotion(e)}_updateProcessing(e){let t=this._state.carrotsQueued>0;if(this._working=t&&!this.isJammed,this._pour.visible=this._working,!t){this._processTimer=0;return}this._processTimer+=e,!(this._processTimer<this.processTime)&&this.hasRoom&&(this._processTimer-=this.processTime,this._state.carrotsQueued--,this._spawnBeltBottle())}_spawnBeltBottle(){this._produced++;let e=this._pool.pop()??bf();e.visible=!0,e.scale.setScalar(Gd),e.position.set(J.conveyor.x0,gf+.07,J.conveyor.z),this.group.add(e),this._beltBottles.push({obj:e,t:0})}_updateBelt(e){let{x0:t,x1:n,z:r}=J.conveyor,i=this._gapT,a=1;this._beltMoved=!1;for(let o of this._beltBottles){let s=o.t+e/Pu.beltTime,c=Math.min(s,a);o.obj.rotation.z=c<s?0:Math.sin(c*30)*.05,c>o.t+1e-6&&(this._beltMoved=!0),o.t=c,o.obj.position.set(t+(n-t)*o.t,gf+.07,r),a=o.t-i}let o=this._beltBottles[0];if(!o||o.t<.9999)return;let s=this._openRack();s&&(this._beltBottles.shift(),this._placeInRack(s,o.obj))}_placeInRack(e,t){let n=e.slots[e.bottles.length];t.position.copy(n),t.rotation.set(0,0,0),t.scale.setScalar(Ud.bottle),this.group.remove(t),e.group.add(t),e.bottles.push(t),this._state.bottlesStocked=this.rackCount}_hasRackSpace(){for(let e of this._racks)if(e.bottles.length<e.slots.length)return!0;let e=Array(hm).fill(0);for(let t of this._racks)e[t.index]++;return e.some(e=>e<gm)}_openRack(){for(let e of this._racks)if(e.bottles.length<e.slots.length)return e;let e=Array(hm).fill(0);for(let t of this._racks)e[t.index]++;let t=-1;for(let n=0;n<hm;n++)e[n]>=gm||(t<0||e[n]<e[t])&&(t=n);if(t<0)return null;let n=e[t],r=this._rackPool.pop()??df();r.group.visible=!0,r.group.scale.setScalar(Hd.bottle),r.group.position.set(this._rackOrigin.x+(t-(hm-1)/2)*vm,_m+n*Wd.bottle*Hd.bottle,this._rackOrigin.z),this.group.add(r.group);let i={group:r.group,slots:r.slots,bottles:[],index:t,level:n};return this._racks.push(i),i}_retireRack(e){for(let t of e.bottles)e.group.remove(t),this._recycle(t);e.bottles.length=0,this.group.remove(e.group),e.group.visible=!1,e.group.scale.setScalar(1),this._rackPool.push({group:e.group,slots:e.slots})}_recycle(e){e.visible=!1,e.rotation.set(0,0,0),e.scale.setScalar(1),this._pool.push(e)}_updateMachineMotion(e){if(this._working||this._beltMoved){this._wheelSpin-=e*7,this._wheel.rotation.y=this._wheelSpin,this._treadPhase=(this._treadPhase+e/Pu.beltTime)%1;let{x0:t,x1:n}=J.conveyor,r=this._treads.length;for(let e=0;e<r;e++)this._treads[e].position.x=t+(n-t)*((e/r+this._treadPhase)%1);let i=1+Math.sin(this._wheelSpin*4)*.14;this._pour.scale.set(i,1,i)}this._funnel.scale.lerp(bm,Math.min(1,e*8))}},bm=new M(1,1,1),xm=2.6,Sm=.9,Cm=class{group=new j;_racks=[];_maxRacks;_origin;_yaw;_baseY;_pool=[];_bottlePool=[];_spring=[];constructor(e,t,n=3,r=0){this._origin=e,this._yaw=t,this._maxRacks=n,this._baseY=r}_stackY(e){return this._baseY+e*Wd.bottle*Hd.bottle}_restack(){for(let e=0;e<this._racks.length;e++){let t=this._racks[e],n=this._stackY(e),r=this._spring.find(e=>e.rack===t);r?r.to.y=n:t.group.position.y=n}}get crateCount(){return this._racks.length}get bottles(){let e=0;for(let t of this._racks)e+=t.bottles.length;return e}get readyBottles(){let e=0;for(let t of this._racks)t.landed&&(e+=t.bottles.length);return e}get hasRoom(){return this._racks.length<this._maxRacks}get fullness(){let e=this._maxRacks*Yd;return e===0?0:this.bottles/e}addCrate(e,t){if(!this.hasRoom||e<=0)return!1;let n=this._pool.pop()??df();n.group.visible=!0,n.group.scale.setScalar(.01);let r=new M(this._origin.x,this._stackY(this._racks.length),this._origin.z);n.group.position.copy(t??r),n.group.rotation.y=this._yaw,this.group.add(n.group);let i={group:n.group,slots:n.slots,bottles:[],landed:!t};for(let t=0;t<Math.min(e,Yd);t++){let e=this._bottlePool.pop()??bf();e.visible=!0,e.position.copy(i.slots[t]),e.scale.setScalar(Ud.bottle),i.group.add(e),i.bottles.push(e)}return this._racks.push(i),this._spring.push({rack:i,t:0,from:t?t.clone():null,to:r}),!0}takeBottle(){let e=-1;for(let t=this._racks.length-1;t>=0;t--){let n=this._racks[t];if(n.landed&&n.bottles.length>0){e=t;break}}if(e<0)return!1;let t=this._racks[e],n=t.bottles.pop();return t.group.remove(n),n.visible=!1,this._bottlePool.push(n),t.bottles.length===0&&(this._racks.splice(e,1),this.group.remove(t.group),t.group.visible=!1,this._pool.push({group:t.group,slots:t.slots}),this._restack()),!0}update(e){for(let t=this._spring.length-1;t>=0;t--){let n=this._spring[t];n.t=Math.min(1,n.t+e*(n.from?xm:7));let r=n.t;n.rack.group.scale.setScalar(Math.max(.01,1+2*(r-1)**3+1.1*(r-1)**2)*Hd.bottle),n.from&&(n.rack.group.position.lerpVectors(n.from,n.to,r),n.rack.group.position.y+=Math.sin(r*Math.PI)*Sm),n.t>=1&&(n.rack.group.scale.setScalar(Hd.bottle),n.rack.group.position.copy(n.to),n.rack.landed=!0,this._spring.splice(t,1))}}},wm=.1,Tm=.25,Em=class{_recycle;_items=[];constructor(e){this._recycle=e}add(e,t=1){this._items.push({obj:e,base:t,t:0})}update(e){for(let t=this._items.length-1;t>=0;t--){let n=this._items[t];n.t+=e;let r=n.t/Tm;if(r>=1){this._items.splice(t,1),this._recycle(n.obj);continue}n.obj.scale.setScalar(n.base*(1-r)**3)}}flush(){for(let e of this._items)this._recycle(e.obj);this._items.length=0}};function Dm(e){let{cols:t,rows:n}=Om(e),r=fu.startCashMargin*2;return{w:t*Cf.w+(t-1)*wm+r,d:n*Cf.d+(n-1)*wm+r}}function Om(e){let t=Math.max(1,Math.ceil(Math.sqrt(e)));return{cols:t,rows:Math.max(1,Math.ceil(e/t))}}var km=class{group=new j;_piles=[];_pool=[];_t=0;_shrinking=new Em(e=>{this.group.remove(e),e.visible=!1,this._pool.push(e)});get count(){return this._piles.length}get total(){let e=0;for(let t of this._piles)e+=t.value;return e}_place(e,t,n){let r=this._pool.pop()??wf();r.visible=!0,r.scale.setScalar(1),r.rotation.y=0,r.position.set(e,.06,t),this.group.add(r),this._piles.push({obj:r,value:n,at:new M(e,.06,t),phase:Math.random()*Math.PI*2})}grid(e,t,n,r){let{cols:i,rows:a}=Om(r),o=Cf.w+wm,s=Cf.d+wm,c=Math.max(1,Math.round(n/r)),l=n;for(let n=0;n<r;n++){let u=n===r-1?l:Math.min(l,c);if(l-=u,u<=0)break;this._place(e+(n%i-(i-1)/2)*o,t+(Math.floor(n/i)-(a-1)/2)*s,u)}}collectNearest(e,t,n){let r=-1,i=n*n;for(let n=0;n<this._piles.length;n++){let a=this._piles[n],o=(a.at.x-e)**2+(a.at.z-t)**2;o<i&&(i=o,r=n)}if(r<0)return 0;let[a]=this._piles.splice(r,1);return this.group.remove(a.obj),a.obj.visible=!1,this._pool.push(a.obj),a.value}collectAll(){let e=0;for(let t of this._piles)e+=t.value,this._shrinking.add(t.obj);return this._piles.length=0,e}nearestPile(e,t){let n=null,r=1/0;for(let i of this._piles){let a=(i.at.x-e)**2+(i.at.z-t)**2;a<r&&(r=a,n=i)}return n?{x:n.at.x,z:n.at.z}:null}update(e){this._t+=e,this._shrinking.update(e);for(let e of this._piles)e.obj.position.y=e.at.y+Math.sin(this._t*3+e.phase)*.06}clear(){this._shrinking.flush();for(let e of this._piles)this.group.remove(e.obj),e.obj.visible=!1,this._pool.push(e.obj);this._piles.length=0}},Am=[3881540,4864819,3095378,5456207,3622730],jm=[16117990,15787736,16446696];function Mm(e){let t=Ju(e,Am),n=Ju(e,jm),r=15245628,i=new j,a=new j;i.add(a);let o=$(td(.62,t,1),0,.66,0);sd(o,1,1.16,.95),a.add(o);let s=$(ed(.44,n,10),0,.58,.28);sd(s,.92,1.12,.6),a.add(s);for(let e of[-.2,.2]){let t=$(ed(.19,n,8),e,1.02,.4);sd(t,1,1.15,.55),a.add(t),a.add($(ed(.085,2367260,8),e,1.04,.52))}let c=$($u(.13,.24,6,r),0,.86,.5);od(c,Math.PI/2,0,0),a.add(c);let l=new j,u=new j;$(l,-.6,.72,0),$(u,.6,.72,0);for(let[e,n]of[[l,-1],[u,1]]){let r=$(ed(.22,t,8),0,-.18,0);sd(r,.36,1.25,.75),od(r,0,0,n*.2),e.add(r),a.add(e)}for(let e of[-.22,.22]){let t=$(Z(.22,.1,.34,r),e,.05,.12);a.add(t)}return sd(i,X(e,1.12,1.34)),i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!1)}),Eu.mergeStatic&&(Wu(a,{skip:[l,u]}),Wu(l),Wu(u)),{root:i,body:a,flipperL:l,flipperR:u,phase:e()*Math.PI*2}}function Nm(e,t,n){e.phase+=t*(2.4+n*7);let r=Math.min(1,n),i=Math.sin(e.phase);e.body.position.y=Math.abs(i)*.09*r,e.body.rotation.z=i*(.06+.1*r),e.flipperL.rotation.x=i*.5*r,e.flipperR.rotation.x=-i*.5*r}function Pm(e,t){e.body.position.y=Math.sin(t*Math.PI)*.45,e.flipperL.rotation.z=-Math.sin(t*Math.PI)*1.1,e.flipperR.rotation.z=Math.sin(t*Math.PI)*1.1}var Fm=class{group=new j;_scene;_onPay;_layout;_rng;_line=[];_leaving=[];_rigPool=[];_bubblePool=[];_respawn=0;_active=!1;constructor(e,t,n,r=24301){this._scene=e,this._layout=t,this._onPay=n,this._rng=qu(r)}setActive(e){this._active=e}get frontWants(){let e=this._line[0];return e&&e.phase===`waiting`?e.wants:0}get pendingPayouts(){return this._line.filter(e=>e.phase===`celebrating`).length}get waitingCount(){return this._line.filter(e=>e.phase===`waiting`).length}serve(){let e=this._line[0];return!e||e.phase!==`waiting`||e.wants<=0?!1:(e.wants--,this._refreshBubble(e),e.wants===0&&(e.phase=`celebrating`,e.celebrate=0,e.bubble.root.setPosition({x:-9999,y:-9999})),!0)}update(e){this._active&&(this._updateLine(e),this._updateLeaving(e),this._line.length<this._layout.slots&&(this._respawn-=e,this._respawn<=0&&(this._spawn(),this._respawn=bu.respawnDelay)))}updateBubbles(e){for(let t of this._line){if(t.phase!==`waiting`){t.bubble.root.setPosition({x:-9999,y:-9999});continue}let n=e.worldToDesign({x:t.x,y:3.7,z:t.z},Dt);if(!n){t.bubble.root.setPosition({x:-9999,y:-9999});continue}t.bubble.root.setPosition({x:n.x,y:n.y})}for(let e of this._leaving)e.bubble.root.setPosition({x:-9999,y:-9999})}_slotPos(e){let t=this._layout;return{x:t.slot0.x+e*t.step.x,z:t.slot0.z+e*t.step.z}}_facingCounter(e,t){return Math.atan2(this._layout.counter.x-e,this._layout.counter.z-t)}_updateLine(e){for(let t=0;t<this._line.length;t++){let n=this._line[t];if(n.phase===`celebrating`){n.celebrate+=e,Pm(n.rig,Math.min(1,n.celebrate/.55)),n.celebrate>=.55&&(this._onPay(n.ordered),n.phase=`leaving`,n.rig.body.position.y=0,n.rig.flipperL.rotation.z=0,n.rig.flipperR.rotation.z=0,this._line.splice(t,1),this._leaving.push(n),t--);continue}let r=this._slotPos(t);this._step(n,r.x,r.z,e,.12)&&(n.phase=`waiting`,n.yaw=this._approach(n.yaw,this._facingCounter(n.x,n.z),e)),this._apply(n,e)}}_updateLeaving(e){for(let t=this._leaving.length-1;t>=0;t--){let n=this._leaving[t],r=this._step(n,this._layout.exit.x,this._layout.exit.z,e,1);this._apply(n,e),r&&(this._leaving.splice(t,1),this._recycle(n))}}_step(e,t,n,r,i){let a=t-e.x,o=n-e.z,s=Math.hypot(a,o);if(s<=i)return e.speed01+=(0-e.speed01)*Math.min(1,r*8),!0;let c=Math.min(s,bu.speed*r);return e.x+=a/s*c,e.z+=o/s*c,e.yaw=this._approach(e.yaw,Math.atan2(a,o),r),e.speed01+=(1-e.speed01)*Math.min(1,r*8),!1}_approach(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*Math.min(1,10*n)}_apply(e,t){e.rig.root.position.set(e.x,0,e.z),e.rig.root.rotation.y=e.yaw,e.phase!==`celebrating`&&Nm(e.rig,t,e.speed01)}_spawn(){let e=this._rigPool.pop()??Mm(this._rng);e.root.visible=!0,this.group.add(e.root);let t=bu.minOrder+Math.floor(this._rng()*(bu.maxOrder-bu.minOrder+1)),n={rig:e,x:this._layout.spawn.x,z:this._layout.spawn.z,yaw:this._facingCounter(this._layout.spawn.x,this._layout.spawn.z),wants:t,ordered:t,phase:`walking-in`,celebrate:0,speed01:0,bubble:this._acquireBubble()};n.rig.root.position.set(n.x,0,n.z),n.rig.root.rotation.y=n.yaw,this._line.push(n),this._refreshBubble(n)}_recycle(e){this.group.remove(e.rig.root),e.rig.root.visible=!1,this._rigPool.push(e.rig),e.bubble.root.setPosition({x:-9999,y:-9999}),this._bubblePool.push(e.bubble)}_refreshBubble(e){e.bubble.label.text=`x${e.wants}`}_acquireBubble(){let e=this._bubblePool.pop();if(e)return e;let t=new Rn,n=new Rn,r=n.addComponent(gr);r.setLineWidth(5),r.drawRoundedRectangle(96,56,26,`#ffffff`,`#3d2a1c`),t.addChild(n);let i=new Rn(-24,-2),a=i.addComponent(gr);a.setLineWidth(3),a.drawRoundedRectangle(19,27,6,`#f59322`,`#3d2a1c`),t.addChild(i);let o=new Rn(-24,18);o.addComponent(gr).drawRoundedRectangle(9,10,3,`#e0952e`,null),t.addChild(o);let s=new Rn(15,0),c=s.addComponent(nr);return c.text=`x0`,c.fontSize=31,c.fontWeight=800,c.color=`#3d2a1c`,c.textAlign=`center`,c.dynamic=!0,t.addChild(s),t.setPosition({x:-9999,y:-9999}),this._scene.addChild(t,950),{root:t,label:c}}},Im=.75,Lm=new M,Rm=class{group=new j;index;cost;place;sellPad;queue;stock;paid=0;_state;_cash;_frame;_stall;_bunting=null;_raise=0;_building=!1;_open=!1;_till=[];_tillSlots=[];_tillPool=[];_shrinking=new Em(e=>{this.group.remove(e),e.visible=!1,this._tillPool.push(e)});_colliderId;constructor(e,t,n,r){this._state=t,this._cash=n,this.index=r,this.cost=hu[r].cost,this.place=yu(hu[r]),this.sellPad=this.place.sellPad;let{stall:i,yaw:a}=this.place;this._frame=Ld(gu.frame.w,gu.frame.d,gu.frame.offset),$(od(this._frame,0,a,0),i.x,0,i.z),this.group.add(this._frame);let o=this.place.frameBox;this._colliderId=sm.add(o.x,o.z,o.w,o.d),this._stall=Pd(),this._tillSlots=this._tillLayout(),$(od(this._stall,0,a,0),i.x,0,i.z),this._stall.visible=!1,this.group.add(this._stall),this.stock=new Cm(this.place.stockPad,a,gu.stockCrates,gu.counterTop),this.group.add(this.stock.group),this.group.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),Eu.mergeStatic&&(Wu(this._frame),Wu(this._stall)),this.queue=new Fm(e,this._queueLayout(),e=>this._payOut(e),24301+r*977),this.group.add(this.queue.group)}get isOpen(){return this._open&&this._raise>=1}get tillValue(){let e=0;for(let t of this._till)e+=t.value;return e}get tillHasRoom(){return this._till.length+this.queue.pendingPayouts<this._tillSlots.length}get isBuilding(){return this._building}get frontWants(){return this.queue.frontWants}get stockFullness(){return this.stock.fullness}build(){if(this._building||this._open)return;this._building=!0,this._open=!0,this._stall.visible=!0,this._frame.visible=!1;let e=this.place.counterBox;sm.update(this._colliderId,e.x,e.z,e.w,e.d),this._bunting=Fd(12,14);let t=this.place.bunting;$(od(this._bunting,0,t.yaw,0),t.x,0,t.z),Eu.mergeStatic&&Wu(this._bunting),this.group.add(this._bunting),this.queue.setActive(!0)}serveTick(e,t){if(!this.isOpen)return!1;if(e&&e.kind===`bottle`&&this.stock.hasRoom){let t=e.topCrateWorld(Lm),n=e.popCrate();if(n>0)return this.stock.addCrate(n,t),!0}return this._sellOne()}collectTick(e){if(!this.isOpen)return!1;let t=this.collectTill();return t<=0?!1:(e(t),!0)}collectAll(e){if(!this.isOpen)return 0;let t=0;for(let e of this._till)t+=e.value,this._shrinking.add(e.obj,Im);return this._till.length=0,t>0&&e(t),t}collectTill(){let e=this._till.pop();return e?(this.group.remove(e.obj),e.obj.visible=!1,this._tillPool.push(e.obj),e.value):0}get hasTakings(){return this._till.length>0}get tillFull(){return this._till.length>=this._tillSlots.length}get hasStock(){return this.stock.bottles>0}_sellOne(){return!this.tillHasRoom||this.stock.readyBottles<=0||!this.queue.serve()?!1:(this.stock.takeBottle(),this._state.totalSold++,!0)}update(e){if(this.queue.update(e),this.stock.update(e),this._shrinking.update(e),!this._building)return;this._raise=Math.min(1,this._raise+e*1.1);let t=this._raise,n=1+2*(t-1)**3+1.1*(t-1)**2;this._stall.position.y=(n-1)*.9,this._stall.scale.set(1,Math.max(.05,n),1),this._raise>=1&&(this._stall.position.y=0,this._stall.scale.set(1,1,1),this._building=!1)}_queueLayout(){let e=this.place.queue;return{counter:this.place.counter,slot0:e.slot0,step:e.step,slots:bu.slots,spawn:e.spawn,exit:e.exit}}_tillLayout(){let e=this.place.collectPad,t=Math.max(1,gu.tillCols),n=Math.max(1,gu.tillRows),r=t*n,i=Cf.w*Im+gu.tillGap,a=Cf.d*Im+gu.tillGap,o=Math.cos(this.place.padYaw),s=Math.sin(this.place.padYaw),c=[];for(let l=0;l<gu.tillSlots;l++){let u=l%r,d=(u%t-(t-1)/2)*i,f=(Math.floor(u/t)-(n-1)/2)*a;c.push(new M(e.x+o*d+s*f,Math.floor(l/r)*gu.tillLayer,e.z-s*d+o*f))}return c}_payOut(e){let t=e*Nu.bottleValue;if(this._state.pendingPayout+=t,this._till.length>=this._tillSlots.length){this._state.addMoney(t);return}let n=this._tillPool.pop()??wf();n.visible=!0,n.scale.setScalar(Im),n.position.copy(this._tillSlots[this._till.length]),n.rotation.y=this.place.padYaw,this.group.add(n),this._till.push({obj:n,value:t})}},zm=class{group=new j;stands=[];cash;constructor(e,t,n){this.cash=n;for(let r=0;r<hu.length;r++){let i=new Rm(e,t,n,r);this.stands.push(i),this.group.add(i.group)}}get anyOpen(){return this.stands.some(e=>e.isOpen)}get openCount(){return this.stands.filter(e=>e.isOpen).length}get claimedCount(){return this.stands.filter(e=>e.isOpen||e.isBuilding).length}nearestOpen(e,t){let n=null,r=1/0;for(let i of this.stands){if(!i.isOpen)continue;let a=(i.sellPad.x-e)**2+(i.sellPad.z-t)**2;a<r&&(r=a,n=i)}return n}nextLocked(){return this.stands.find(e=>!e.isOpen&&!e.isBuilding)??null}building(){return this.stands.find(e=>e.isBuilding)??null}serveTick(e,t,n,r,i=2.4){let a=this.standAt(e,t,i);return a?a.serveTick(n,r):!1}collectTick(e,t,n,r=2.4){let i=this.standAtCollect(e,t,r);return i?i.collectTick(n):!1}standAtCollect(e,t,n=2.4){for(let r of this.stands)if(r.isOpen&&Math.hypot(r.place.collectPad.x-e,r.place.collectPad.z-t)<=n)return r;return null}nearestWithTakings(e,t){let n=null,r=1/0;for(let i of this.stands){if(!i.isOpen||!i.hasTakings)continue;let a=(i.place.collectPad.x-e)**2+(i.place.collectPad.z-t)**2;a<r&&(r=a,n=i)}return n}standAt(e,t,n=2.4){for(let r of this.stands)if(r.isOpen&&Math.hypot(r.sellPad.x-e,r.sellPad.z-t)<=n)return r;return null}get tillTotal(){let e=0;for(let t of this.stands)e+=t.tillValue;return e}update(e){for(let t of this.stands)t.update(e)}updateBubbles(e){for(let t of this.stands)t.queue.updateBubbles(e)}},Bm={carrot:Qd,bottle:Yd},Vm=Wd,Hm={carrot:Hd.carrot/Tu.scale,bottle:Hd.bottle/Tu.scale},Um={bottle:{onBack:!1,back:0},carrot:{onBack:!0,back:cf.carrot/2*Hm.carrot}},Wm=1.6,Gm=.72,Km=.55,qm=.07,Jm={carrot:{tilt:-Math.PI/2,shift:-rf/2},bottle:{tilt:0,shift:0}},Ym=class e{_front;_back;_maxContainers;_stack=[];_picked=[];_incoming=new Fe;_sinceLaunch=0;_inv=new ke;_tmp=new M;static _itemPool={carrot:[],bottle:[]};static _cratePool={carrot:[],bottle:[]};constructor(e,t){this._front=e.front,this._back=e.back,this._maxContainers=t,this._incoming.scale.setScalar(Hm.carrot),this._back.add(this._incoming)}get isSettling(){return this._picked.length>0}get inArms(){let e=this.kind;return e!==null&&!Um[e].onBack}get _waiting(){let e=0;for(let t of this._picked)t.crate||e++;return e}get _waitingKind(){for(let e of this._picked)if(!e.crate)return e.kind;return null}get containerCount(){return this._stack.length}get isEmpty(){return this._stack.length===0&&this._picked.length===0}get kind(){return this._stack.length?this._stack[0].kind:this._waitingKind}get totalItems(){let e=0;for(let t of this._stack)e+=t.items.length;return e}topCrateWorld(e){let t=this._stack[this._stack.length-1];return(t?t.group:this._front).getWorldPosition(e)}roomFor(e){if(ju.freezeCarry)return this._maxContainers*Bm[e];if(this.kind&&this.kind!==e)return 0;let t=this._stack[this._stack.length-1],n=(t?Bm[e]-t.items.length:0)+(this._maxContainers-this._stack.length)*Bm[e];return Math.max(0,n-this._waiting)}accepts(e){return ju.freezeCarry?!0:this.roomFor(e)>0}canAdopt(e){return ju.freezeCarry?!0:this.kind&&this.kind!==e?!1:this._stack.length<this._maxContainers}push(t,n,r=0){if(ju.freezeCarry)return!0;if(!this.accepts(t))return!1;let i=e._acquireItem(t),a=Jm[t];if(i.scale.setScalar(Ud[t]),i.visible=!0,n)return i.rotation.set(0,0,0),this._incoming.add(i),this._picked.push({item:i,kind:t,crate:null,wait:r,t:0,fromWorld:n.clone(),to:new M,tilt:a.tilt}),!0;let o=this._stack[this._stack.length-1];(!o||o.items.length>=Bm[t])&&(o=this._openCrate(t));let s=o.slots[o.items.length].clone();return s.x+=a.shift,i.rotation.set(0,0,a.tilt),o.group.add(i),o.items.push(i),i.position.copy(s),!0}adoptFilled(t,n){if(ju.freezeCarry)return!0;if(!this.isEmpty&&this.kind!==t||this._stack.length>=this._maxContainers)return!1;this._openCrate(t);for(let r=0;r<Math.min(n,Bm[t]);r++){let n=this._stack[this._stack.length-1],r=e._acquireItem(t);r.position.copy(n.slots[n.items.length]),r.scale.setScalar(Ud[t]),r.visible=!0,n.group.add(r),n.items.push(r)}return!0}pop(){let t=this._stack[this._stack.length-1];if(!t)return null;let n=t.items.pop();n&&(t.group.remove(n),e._releaseItem(t.kind,n));let r=t.kind;return t.items.length===0&&this._discardTop(),r}popCrate(){let e=this._stack[this._stack.length-1];if(!e)return 0;let t=e.items.length;return this._discardTop(),t}clear(){for(let t of this._picked)t.crate||(this._incoming.remove(t.item),e._releaseItem(t.kind,t.item));for(this._picked.length=0;this._stack.length;)this._discardTop()}update(e){for(let t of this._stack){if(t.t>=1)continue;t.t=Math.min(1,t.t+e*7);let n=t.t,r=1+2*(n-1)**3+1.1*(n-1)**2;t.group.scale.setScalar(Math.max(.01,r)*Hm[t.kind])}this._advanceQueue(e),this._advanceFlights(e)}_advanceQueue(t){this._sinceLaunch+=t,this._incoming.updateWorldMatrix(!0,!1),this._inv.copy(this._incoming.matrixWorld).invert();let n=!1,r=!1;for(let i=0;i<this._picked.length;i++){let a=this._picked[i];if(a.crate)continue;if(a.item.position.copy(this._tmp.copy(a.fromWorld).applyMatrix4(this._inv)),a.wait>0){a.wait=Math.max(0,a.wait-t);continue}if(n||r||this._sinceLaunch<qm)continue;let o=this._claim(a);o===`claimed`?(this._sinceLaunch=0,n=!0):o===`wait`?r=!0:(this._incoming.remove(a.item),e._releaseItem(a.kind,a.item),this._picked.splice(i,1),i--)}}_advanceFlights(e){let t=null;for(let n=this._picked.length-1;n>=0;n--){let r=this._picked[n];if(!r.crate)continue;if(!r.crate.items.includes(r.item)){this._picked.splice(n,1);continue}r.crate!==t&&(t=r.crate,r.crate.group.updateWorldMatrix(!0,!1),this._inv.copy(r.crate.group.matrixWorld).invert());let i=this._tmp.copy(r.fromWorld).applyMatrix4(this._inv);r.t=Math.min(1,r.t+e*Wm);let a=r.to.y+Km;if(r.t<Gm){let e=1-(1-r.t/Gm)**2;r.item.position.set(i.x+(r.to.x-i.x)*e,i.y+(a-i.y)*e,i.z+(r.to.z-i.z)*e)}else{let e=(r.t-Gm)/.28;r.item.position.set(r.to.x,a+(r.to.y-a)*e*e,r.to.z)}r.item.rotation.z=r.tilt*Math.min(1,r.t/Gm),r.t>=1&&(r.item.position.copy(r.to),r.item.rotation.z=r.tilt,this._picked.splice(n,1))}}_claim(e){let t=this._stack[this._stack.length-1];if(t&&t.kind!==e.kind)return`nowhere`;if(t&&t.items.length>=Bm[e.kind]){if(this._picked.some(e=>e.crate===t))return`wait`;t=void 0}if(!t){if(this._stack.length>=this._maxContainers)return`nowhere`;t=this._openCrate(e.kind)}let n=t.slots[t.items.length].clone();return n.x+=Jm[e.kind].shift,e.crate=t,e.to=n,t.items.push(e.item),t.group.add(e.item),`claimed`}_openCrate(t){let n=e._acquireCrate(t);n.group.visible=!0,n.group.scale.setScalar(.01);let r=Um[t];n.group.position.set(0,this._stackHeight(t),-r.back),(r.onBack?this._back:this._front).add(n.group);let i={kind:t,group:n.group,slots:n.slots,items:[],t:0};return this._stack.push(i),i}_discardTop(){let t=this._stack.pop();if(t){for(let n of t.items)t.group.remove(n),e._releaseItem(t.kind,n);t.items.length=0,t.group.parent?.remove(t.group),t.group.visible=!1,t.group.scale.setScalar(1),e._cratePool[t.kind].push({group:t.group,slots:t.slots})}}_stackHeight(e){return this._stack.length*Vm[e]*Hm[e]}static _acquireItem(t){return e._itemPool[t].pop()??(t===`carrot`?Sf():bf())}static _releaseItem(t,n){n.visible=!1,n.rotation.set(0,0,0),e._itemPool[t].push(n)}static _acquireCrate(t){return e._cratePool[t].pop()??(t===`bottle`?df():ff())}},Xm=class{rig;load;node;x;z;yaw=0;speed;sweep(e){this._landCut(),up(this.rig,ku.arcDeg*Math.PI/360,ku.interval*1.6),this._onCut=e??null,this._cutIn=Xf}harvestTimer=0;stowTool=!1;_dirX=0;_dirZ=0;_speed01=0;_onCut=null;_cutIn=0;constructor(e,t,n){this.rig=Gf(t),this.x=n.x,this.z=n.z,this.speed=n.speed,this.node=new Rn;let r=this.node.addComponent(Wl);e.addChild(this.node),r.object3D.add(this.rig.root),this.rig.root.position.set(this.x,0,this.z),this.load=new Ym({front:this.rig.holdAnchor,back:this.rig.backAnchor},n.capacity)}setMove(e,t){this._dirX=e,this._dirZ=t}moveToward(e,t,n=1){let r=e-this.x,i=t-this.z,a=Math.hypot(r,i);return a<=n?(this.setMove(0,0),!0):(this.setMove(r/a,i/a),!1)}get position(){return this.rig.root.position}update(e){let t=Math.hypot(this._dirX,this._dirZ);if(t>.001){let n=this._dirX/t,r=this._dirZ/t,i=this.speed*Math.min(1,t)*e,a=Bd(this.x+n*i,this.z+r*i,Du.radius),o=sm.resolve(a.x,a.z,Du.radius),s=Bd(o.x,o.z,Du.radius);this.x=s.x,this.z=s.z;let c=Math.atan2(n,r)-this.yaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.yaw+=c*Math.min(1,Du.turnSpeed*e)}let n=Math.min(1,t);this._speed01+=(n-this._speed01)*Math.min(1,e*12),this.rig.root.position.set(this.x,0,this.z),this.rig.root.rotation.y=this.yaw,this._onCut&&(this._cutIn-=e,this._cutIn<=0&&this._landCut());let r=this.load.inArms;this.rig.tool&&(this.rig.tool.visible=!r&&!this.stowTool),dp(this.rig,e,this._speed01,r),this.load.update(e)}get midHarvest(){return this._onCut!==null||this.load.isSettling}_landCut(){let e=this._onCut;this._onCut=null,this._cutIn=0,e?.()}destroy(){this._onCut=null,this.load.clear(),this.node.removeFromParent(!0)}},Zm=class extends Xm{constructor(e){super(e,Vf,{x:Du.startX,z:Du.startZ,speed:Du.speed,capacity:Au.playerCrates}),fp(this.rig)}updateWithInput(e,t){this.setMove(t.x,-t.y),this.update(e)}},Qm=class extends Xm{_ctx;_timer=0;constructor(e,t,n,r,i){super(e,n,{x:r,z:i,speed:Ou.speed,capacity:Au.assistantCrates}),this._ctx=t}tickTransfer(e){return this._timer+=e,this._timer<Pu.transferInterval?!1:(this._timer=0,!0)}get ctx(){return this._ctx}},$m=class extends Qm{_phase=`to-field`;_target=null;constructor(e,t){super(e,t,Hf,J.juicerIn.x+3,J.juicerIn.z),fp(this.rig)}update(e){switch(this._phase){case`to-field`:if((!this._target||!this.ctx.field.nearestReady(this._target.x,this._target.z))&&(this._target=this.ctx.field.nearestReady(this.x,this.z)),!this._target){this.moveToward(this.ctx.field.minX-1.5,(this.ctx.field.minZ+this.ctx.field.maxZ)/2,1.2);break}this.moveToward(this._target.x,this._target.z,1.4)&&(this._phase=`harvesting`);break;case`harvesting`:{if(this.setMove(0,0),!this.load.accepts(`carrot`)){this.midHarvest||(this._phase=`to-juicer`);break}if(this.harvestTimer=Math.max(0,this.harvestTimer-e),this.harvestTimer>0)break;this.harvestTimer=ku.interval;let t=this.load.roomFor(`carrot`),n=this.ctx.field.ripeInArc(this.x,this.z,ku.radius,this.yaw,ku.arcDeg*Math.PI/360,t);if(n.length===0){if(this.midHarvest){this.harvestTimer=0;break}this._target=null,this._phase=this.load.isEmpty?`to-field`:`to-juicer`;break}this.sweep(()=>{this.ctx.field.cutAt(n).forEach((e,t)=>{this.load.push(`carrot`,new M(e.x,jf,e.z),ku.settle+t*ku.stagger)})});break}case`to-juicer`:this.moveToward(J.juicerIn.x,J.juicerIn.z,1.2)&&(this._phase=`unloading`);break;case`unloading`:if(this.setMove(0,0),this.load.isEmpty){this._target=null,this._phase=`to-field`;break}this.tickTransfer(e)&&this.ctx.production.acceptCarrot()&&this.load.pop()}super.update(e)}},eh=class extends Qm{_phase=`to-rack`;_homeIndex;constructor(e,t,n){super(e,t,Uf,J.rackPickup.x,J.rackPickup.z+3),this._homeIndex=n}get _stand(){let e=this.ctx.shops.stands[this._homeIndex];return e?.isOpen?e:this.ctx.shops.nearestOpen(this.x,this.z)}update(e){switch(this._phase){case`to-rack`:this.moveToward(J.rackPickup.x,J.rackPickup.z,1.2)&&(this._phase=`loading`);break;case`loading`:if(this.setMove(0,0),!this.load.canAdopt(`bottle`)){this._phase=`to-shop`;break}if(this.tickTransfer(e)){if(this.ctx.production.readyRackCount>0){let e=this.ctx.production.takeRack();e>0&&this.load.adoptFilled(`bottle`,e)}else this.load.isEmpty?this.ctx.cash.count>0&&(this._phase=`to-cash`):this._phase=`to-shop`}break;case`to-shop`:{let e=this._stand;if(!e){this.setMove(0,0);break}this.moveToward(e.sellPad.x,e.sellPad.z,1.2)&&(this._phase=`selling`);break}case`selling`:{this.setMove(0,0);let t=this.ctx.shops.standAt(this.x,this.z),n=!!t&&t.hasTakings&&!t.tillHasRoom,r=this.load.isEmpty&&(!t||!t.hasStock);if(n||r){this._phase=`to-till`;break}this.tickTransfer(e)&&this.ctx.shops.serveTick(this.x,this.z,this.load,e=>this.ctx.creditMoney(e));break}case`to-till`:{let e=this._stand;if(!e||!e.hasTakings){this._phase=`to-cash`;break}let t=e.place.collectPad;this.moveToward(t.x,t.z,1.2)&&(this._phase=`sweeping`);break}case`sweeping`:{if(this.setMove(0,0),!this.tickTransfer(e)||this.ctx.shops.collectTick(this.x,this.z,e=>this.ctx.creditMoney(e)))break;let t=this._stand;this._phase=!this.load.isEmpty||t&&t.hasStock?`to-shop`:this.ctx.production.readyRackCount>0?`to-rack`:`to-cash`;break}case`to-cash`:{let e=this.ctx.cash.nearestPile(this.x,this.z);if(!e){this._phase=`to-rack`;break}this.moveToward(e.x,e.z,1)&&(this._phase=`collecting`);break}case`collecting`:if(this.setMove(0,0),this.tickTransfer(e)){let e=this.ctx.cash.collectNearest(this.x,this.z,2.6);e>0?this.ctx.creditMoney(e):this._phase=this.ctx.cash.count>0?`to-cash`:`to-rack`}}super.update(e)}},th=e=>`#${e.toString(16).padStart(6,`0`)}`,nh=48,rh=22,ih=`#ffffff`,ah=`#ff6b5e`,oh=e=>{let t=Math.floor(e);if(t<1e4)return String(t);for(let[e,n]of[[`B`,1e9],[`M`,1e6],[`K`,1e3]])if(t>=n)return`${Math.floor(t/(n/10))/10}${e}`;return String(t)},sh=e=>{let t=Math.max(0,Math.ceil(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},ch={"collect-start-cash":`Grab the cash!`,"harvest-carrots":`Harvest some carrots`,"deliver-carrots":`Tip the carrots into the juicer`,"collect-bottles":`Grab a rack of juice`,"sell-bottles":`Sell the juice at your shop`,"collect-earnings":`Collect your earnings`,"unlock-shop":`Open a juice stand`,expand:`Hire a helper`},lh=class e{_moneyLabel;_timeLabel;_objectiveLabel;_objectiveShadow;_toastLabel;_toastNode;_toastTimer=0;_s=1;_pill;_objWrap;_timePill;_toastBaseY=0;_runOver=!1;constructor(t,n){this._s=cu();let r=e=>Math.round(e*this._s),i=new Rn;this._pill=i;let a=i.addComponent(gr);a.setLineWidth(r(au.stroke)),a.drawRoundedRectangle(r(au.w),r(au.h),r(au.h/2),`#5a3a22`,`#c9a15e`),i.zIndex=1e3,t.addChild(i),i.addChild(e._moneyGlyph(r(-40),r(nh)));let o=new Rn(r(24),0);this._moneyLabel=o.addComponent(nr),this._moneyLabel.text=`0`,this._moneyLabel.fontFamily=iu,this._moneyLabel.fontSize=r(30),this._moneyLabel.fontWeight=800,this._moneyLabel.color=`#ffffff`,this._moneyLabel.textAlign=`center`,this._moneyLabel.dynamic=!0,i.addChild(o);let s=new Rn;this._objWrap=s,s.zIndex=999,t.addChild(s);let c=new Rn(r(3),r(-4));this._objectiveShadow=c.addComponent(nr),s.addChild(c);let l=new Rn(0,0);this._objectiveLabel=l.addComponent(nr),s.addChild(l);for(let[e,t]of[[this._objectiveShadow,`#4a2c15`],[this._objectiveLabel,`#ffffff`]])e.text=ch[n.objective],e.fontFamily=iu,e.fontSize=r(30),e.fontWeight=800,e.color=t,e.textAlign=`center`;let u=new Rn;this._timePill=u;let d=u.addComponent(gr);d.setLineWidth(r(au.stroke)),d.drawRoundedRectangle(r(au.w),r(au.h),r(au.h/2),`#5a3a22`,`#c9a15e`),u.zIndex=999,t.addChild(u);let f=new Rn(0,0);this._timeLabel=f.addComponent(nr),this._timeLabel.text=sh(Mu.duration),this._timeLabel.fontFamily=iu,this._timeLabel.fontSize=r(30),this._timeLabel.fontWeight=800,this._timeLabel.color=ih,this._timeLabel.textAlign=`center`,this._timeLabel.dynamic=!0,u.addChild(f),this._toastNode=new Rn,this._toastNode.zIndex=1001,this._toastLabel=this._toastNode.addComponent(nr),this._toastLabel.text=``,this._toastLabel.fontFamily=iu,this._toastLabel.fontSize=r(44),this._toastLabel.fontWeight=800,this._toastLabel.color=`#fac62a`,this._toastLabel.textAlign=`center`,this._toastLabel.setShadow(2,2,2,`#000`),t.addChild(this._toastNode),n.events.on(`money`,e=>{this._moneyLabel.text=oh(e.money)},this),n.events.on(`objective`,e=>{let t=ch[e.objective];this._objectiveLabel.text=t,this._objectiveShadow.text=t},this),n.events.on(`toast`,e=>{this._toastLabel.text=e.text,this._toastTimer=2.4,this._toastNode.setScale(1,1)},this),this._moneyLabel.text=oh(n.money),this._layout(),Dt.emitter.on(yt.RESIZE,this._layout,this)}static _moneyGlyph(e,t){let n=new Rn(e,0),r=0,i=(e,i,a)=>{let o=new Rn(e*t,i*t);a(o.addComponent(gr)),o.zIndex=r++,n.addChild(o)},a=(e,n,r,a)=>i(0,0,i=>i.drawRoundedRectangle(e*t,n*t,r*t,th(a),null));return a(.82,.46,.08,Y.MONEY),a(.7,.34,.05,Y.MONEY_DARK),a(.64,.28,.04,Y.MONEY),((e,n,r=0,a=0)=>i(r,a,r=>r.drawCircle(e*t,th(n),null)))(.1,Y.MONEY_PAPER),n}_layout(){let e=Dt.getVisibleRect(),t=e.x,n=e.x+e.width,r=e.y+e.height;e.y;let i=e.x+e.width/2,a=this._s;this._pill.setPosition({x:n-(au.w/2+rh)*a,y:r-(au.h/2+rh)*a}),this._objWrap.setPosition({x:i,y:r-100*a}),this._timePill.setPosition({x:t+(au.w/2+rh)*a,y:r-(au.h/2+rh)*a}),this._toastBaseY=e.y+e.height*.62,this._toastNode.setPosition({x:i,y:this._toastBaseY})}endRun(){this._runOver=!0}setTime(e){this._timeLabel.text=sh(e),this._timeLabel.color=e<=Mu.warnAt?ah:ih}update(e,t){if(this._objWrap.active=!t.tutorialDone&&!this._runOver,this._toastTimer>0){this._toastTimer-=e;let t=Math.max(0,this._toastTimer/2.4);this._toastNode.y=this._toastBaseY+(1-t)*90*this._s;let n=.6+t*.4;this._toastNode.setScale(n,n),this._toastTimer<=0&&(this._toastLabel.text=``)}}},uh=.25;function dh(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e4?`${(e/1e3).toFixed(1)}k`:String(e)}var fh=class{_el=null;_renderer;_scene;_elapsed=0;_frames=0;_worst=0;_phases=new Map;_last=0;_cpu=0;constructor(e,t){this._renderer=e,this._scene=t}toggle(){this._el&&(this._el.style.display=this._el.style.display===`none`?`block`:`none`)}frame(){this._el&&(this._last=performance.now())}mark(e){if(!this._el)return;let t=performance.now(),n=t-this._last;this._last=t,this._phases.set(e,(this._phases.get(e)??0)+n),this._cpu+=n}census(){let e=[];for(let t of this._scene.children){let n=0,r=0,i=0,a=new Set;t.traverse(e=>{n++;let t=e;if(!t.isMesh)return;r++;let o=t.material;if(Array.isArray(o))for(let e of o)a.add(e.uuid);else a.add(o.uuid);let s=t.geometry?.index,c=t.geometry?.attributes?.position,l=s?s.count:c?c.count:0,u=t.count??1;i+=l/3*u}),e.push({group:t.name||t.type,objects:n,meshes:r,materials:a.size,tris:Math.round(i),"calls saved by merging":Math.max(0,r-a.size)})}e.sort((e,t)=>t.meshes-e.meshes);let t=t=>e.reduce((e,n)=>e+n[t],0);e.push({group:`ALL`,objects:t(`objects`),meshes:t(`meshes`),materials:t(`materials`),tris:t(`tris`),"calls saved by merging":t(`calls saved by merging`)}),console.table(e)}update(e){if(!this._el||(this._elapsed+=e,this._frames++,this._worst=Math.max(this._worst,e),this._elapsed<uh))return;let t=this._frames/this._elapsed,n=this._elapsed/this._frames*1e3,r=this._renderer.info,i=0,a=0;this._scene.traverse(e=>{i++,e.isMesh&&a++});let o=this._cpu/this._frames,s=[...this._phases.entries()].map(([e,t])=>`${e} ${(t/this._frames).toFixed(2)}`).sort((e,t)=>parseFloat(t.split(` `)[1])-parseFloat(e.split(` `)[1])),c=[`fps  ${t.toFixed(0).padStart(3)}   ${n.toFixed(1)}ms  peak ${(this._worst*1e3).toFixed(1)}ms`,`3D   ${String(r.render.calls).padStart(3)} calls  ${dh(r.render.triangles)} tris`,`mem  ${r.memory.geometries} geom  ${r.memory.textures} tex  ${r.programs?.length??0} prog`,`tree ${dh(i)} objects  ${dh(a)} meshes`,`2D   ${String(Kt.drawCalls).padStart(3)} calls`,`res  ${Dt.canvas.width}x${Dt.canvas.height} @${Dt.dpr.toFixed(2)}  ${dh(Dt.canvas.width*Dt.canvas.height)}px`,`cpu  ${o.toFixed(2)}ms of ${n.toFixed(1)}ms  (rest: render + gpu)`];for(let e=0;e<s.length;e+=3)c.push(`     ${s.slice(e,e+3).map(e=>e.padEnd(14)).join(``)}`);this._el.textContent=c.join(`
`),this._elapsed=0,this._frames=0,this._worst=0,this._cpu=0,this._phases.clear()}destroy(){this._el?.remove(),this._el=null}},ph=class{x=0;y=0;_base;_knob;_active=!1;_enabled=!0;_pointerId=null;_originX=0;_originY=0;_blocked=()=>!1;constructor(e,t){t&&(this._blocked=t),this._base=new Rn(0,0);let n=this._base.addComponent(gr);n.setLineWidth(6),n.drawCircle(su.radius,`rgba(255,255,255,0.16)`,`rgba(255,255,255,0.55)`),this._base.zIndex=900,e.addChild(this._base),this._knob=new Rn(0,0);let r=this._knob.addComponent(gr);r.setLineWidth(4),r.drawCircle(su.knob,`rgba(255,255,255,0.75)`,`rgba(255,255,255,0.9)`),this._knob.zIndex=901,e.addChild(this._knob),this._setVisible(!1),Rt.on(U.POINTER_DOWN,this._onDown),Rt.on(U.POINTER_MOVE,this._onMove),Rt.on(U.POINTER_UP,this._onUp),Rt.on(U.POINTER_CANCEL,this._onUp)}dispose(){Rt.off(U.POINTER_DOWN,this._onDown),Rt.off(U.POINTER_MOVE,this._onMove),Rt.off(U.POINTER_UP,this._onUp),Rt.off(U.POINTER_CANCEL,this._onUp)}setEnabled(e){this._enabled!==e&&(this._enabled=e,!e&&(this._active=!1,this._pointerId=null,this.x=0,this.y=0,this._setVisible(!1)))}update(){if(!this._enabled||this._active)return;let e=0,t=0;(Rt.isKeyDown(`KeyA`)||Rt.isKeyDown(`ArrowLeft`))&&--e,(Rt.isKeyDown(`KeyD`)||Rt.isKeyDown(`ArrowRight`))&&(e+=1),(Rt.isKeyDown(`KeyW`)||Rt.isKeyDown(`ArrowUp`))&&(t+=1),(Rt.isKeyDown(`KeyS`)||Rt.isKeyDown(`ArrowDown`))&&--t;let n=Math.hypot(e,t);n>0?(this.x=e/n,this.y=t/n):(this.x=0,this.y=0)}_onDown=e=>{this._enabled&&(this._active||this._blocked(e.x,e.y)||(this._active=!0,this._pointerId=e.pointer.id,this._originX=e.x,this._originY=e.y,this._base.setPosition({x:e.x,y:e.y}),this._knob.setPosition({x:e.x,y:e.y}),this._setVisible(!0)))};_onMove=e=>{if(!this._active||this._pointerId!==null&&e.pointer.id!==this._pointerId)return;let t=e.x-this._originX,n=e.y-this._originY,r=Math.hypot(t,n),i=Math.min(r,su.radius);r>.001&&(this.x=t/r*(i/su.radius),this.y=n/r*(i/su.radius),this._knob.setPosition({x:this._originX+t/r*i,y:this._originY+n/r*i}))};_onUp=e=>{this._active&&(this._pointerId===null||e.pointer.id===this._pointerId)&&(this._active=!1,this._pointerId=null,this.x=0,this.y=0,this._setVisible(!1))};_setVisible(e){e||(this._base.setPosition({x:-720,y:-ru}),this._knob.setPosition({x:-720,y:-ru}))}},mh=class e{_node;_button;_visible=!1;_x=0;_y=0;_onDrop;_w;_h;_stroke;static KEY=`KeyQ`;_keyWasDown=!1;constructor(e,t){this._onDrop=t;let n=cu();this._w=Math.round(au.w*n),this._h=Math.round(au.h*n),this._stroke=Math.round(au.stroke*n),this._node=new Rn;let r=this._node.addComponent(gr);r.setLineWidth(this._stroke),r.drawRoundedRectangle(this._w,this._h,this._h/2,`#8a5433`,`#f2c94c`),this._node.zIndex=1e3;let i=new Rn(0,0),a=i.addComponent(nr);a.text=`DROP`,a.fontFamily=iu,a.fontSize=Math.round(30*n),a.fontWeight=800,a.color=`#ffffff`,a.textAlign=`center`,this._node.addChild(i),this._button=this._node.addComponent(oo),this._button.transition=oo.Transition.SCALE,this._button.pressedScale=.92,this._button.onClick(()=>this._onDrop(),this),e.addChild(this._node),this._layout(),Dt.emitter.on(yt.RESIZE,this._layout,this),this.setVisible(!1)}dispose(){Dt.emitter.off(yt.RESIZE,this._layout,this)}update(){let t=Rt.isKeyDown(e.KEY);t&&!this._keyWasDown&&this._visible&&this._onDrop(),this._keyWasDown=t}hits(e,t){let n=this._w/2+this._stroke,r=this._h/2+this._stroke;return this._visible&&Math.abs(e-this._x)<=n&&Math.abs(t-this._y)<=r}setVisible(e){this._visible!==e&&(this._visible=e,this._button.interactable=e,this._place())}_layout(){let e=Dt.getVisibleRect();this._x=e.x+e.width-this._w/2-40,this._y=e.y+this._h/2+56,this._place()}_place(){this._node.setPosition(this._visible?{x:this._x,y:this._y}:{x:-this._w*4,y:-this._h*4})}},hh=class e{_node;_title;_summary;_button;_shade;_visible=!1;_x=0;_y=0;_s;static PANEL={w:664,h:250,radius:30};static BUTTON={w:580,h:70,y:-72};static TEXT_PAD=22;static Z=2e3;constructor(t,n){this._s=cu();let r=e=>Math.round(e*this._s);this._node=new Rn,t.addChild(this._node,e.Z),this._shade=new Rn;let i=this._shade.addComponent(Xn);i.color=`rgba(18, 10, 4, 0.62)`,this._node.addChild(this._shade,0);let{PANEL:a,BUTTON:o}=e,s=new Rn,c=s.addComponent(gr);c.setLineWidth(r(au.stroke*1.5)),c.drawRoundedRectangle(r(a.w),r(a.h),r(a.radius),`#5a3a22`,`#c9a15e`),this._node.addChild(s,1);let l=r(a.w-e.TEXT_PAD*2),u=new Rn(0,r(66));u.width=l,u.height=r(62),this._title=u.addComponent(nr),this._title.text=``,this._title.fontFamily=iu,this._title.fontSize=r(52),this._title.fontWeight=800,this._title.color=`#ffe9a8`,this._title.textAlign=`center`,this._title.overflow=nr.Overflow.SHRINK,s.addChild(u);let d=new Rn(0,r(10));d.width=l,d.height=r(30),this._summary=d.addComponent(nr),this._summary.text=``,this._summary.fontFamily=iu,this._summary.fontSize=r(24),this._summary.fontWeight=700,this._summary.color=`#ffffff`,this._summary.textAlign=`center`,this._summary.overflow=nr.Overflow.SHRINK,s.addChild(d);let f=new Rn(0,r(o.y)),p=f.addComponent(gr);p.setLineWidth(r(au.stroke)),p.drawRoundedRectangle(r(o.w),r(o.h),r(o.h/2),`#8a5433`,`#f2c94c`);let m=new Rn(0,0),h=m.addComponent(nr);h.text=`PLAY AGAIN`,h.fontFamily=iu,h.fontSize=r(30),h.fontWeight=800,h.color=`#ffffff`,h.textAlign=`center`,f.addChild(m),this._button=f.addComponent(oo),this._button.transition=oo.Transition.SCALE,this._button.pressedScale=.92,this._button.onClick(()=>n(),this),s.addChild(f),this._layout(),Dt.emitter.on(yt.RESIZE,this._layout,this),this._apply()}dispose(){Dt.emitter.off(yt.RESIZE,this._layout,this)}get visible(){return this._visible}hits(e,t){return this._visible}show(e,t){this._title.text=e?`YOU WIN!`:`TIME'S UP!`,this._title.color=e?`#ffe9a8`:`#ffb9a8`,this._summary.text=t,this._visible=!0,this._apply()}_layout(){let e=Dt.getVisibleRect();this._x=e.x+e.width/2,this._y=e.y+e.height/2,this._shade.width=e.width*2,this._shade.height=e.height*2,this._apply()}_apply(){this._button.interactable=this._visible,this._node.setPosition(this._visible?{x:this._x,y:this._y}:{x:-2160,y:-ru*3})}},gh=class e extends Ni{_state=new Bu;_player;_field;_production;_shops;_cash;_hud;_joystick;_dropButton;_gameOver;_phase=`idle`;_timeLeft=Mu.duration;_camera;_sun;_groundArrow;_dropIndicator;_elapsed=0;_zones={};_shopZones=[];_collectZones=[];_farmhands=[];_shopkeepers=[];_slots=[];_transferTimer=0;_payAccrued=0;_overview=!1;_stats3D=null;_colliderView=null;_playerRing=null;onLoad(){let e=this.sceneSystem3D;e.scene.background=new De(zu),e.scene.fog=new k(zu,70,165),e.onRendererReady=t=>{t.shadowMap.enabled=Eu.shadows,t.shadowMap.type=1,this._stats3D=new fh(t,e.scene)},this._buildCamera(),this._buildLights();let t=Rd();t.name=`environment`,e.scene.add(Eu.mergeStatic?Gu(t,Eu.mergeTile):t),this._field=new Mf(this),this._field.ground.name=`field`,e.scene.add(Eu.mergeStatic?Gu(this._field.ground,Eu.mergeTile):this._field.ground),this._cash=new km,this._cash.group.name=`cash`,e.scene.add(this._cash.group),this._production=new ym(this._state),this._production.group.name=`production`,e.scene.add(this._production.group),this._shops=new zm(this,this._state,this._cash),this._shops.group.name=`shops`,e.scene.add(this._shops.group),this._buildObstacles(),this._buildZones(),this._buildUpgradePads(),this._cash.grid(J.startCash.x,J.startCash.z,Nu.startCash,Nu.startCashPiles),this._player=new Zm(this),this._groundArrow=fm(),this._dropIndicator=pm(),e.scene.add(this._groundArrow,this._dropIndicator),this._dropButton=new mh(this,()=>this._dropCarriedLoad()),this._gameOver=new hh(this,()=>location.reload()),this._joystick=new ph(this,(e,t)=>this._dropButton.hits(e,t)||this._gameOver.hits(e,t)),this._hud=new lh(this,this._state),this._state.toast(`Collect the cash!`)}update(e){let t=Math.min(e,1/20);if(this._stats3D?.update(e),this._stats3D?.frame(),this._phase===`over`){this._updateCamera(t),this._hud.update(t,this._state);return}this._joystick.update(),this._phase===`idle`&&(this._joystick.x!==0||this._joystick.y!==0)&&(this._phase=`running`),this._dropButton.update(),this._dropButton.setVisible(!this._player.load.isEmpty),this._player.updateWithInput(t,this._joystick),this._stats3D?.mark(`player`),this._transferTimer+=t;let n=this._transferTimer>=Pu.transferInterval;n&&(this._transferTimer=0),this._updateZones(t),this._stats3D?.mark(`zones`),this._handlePlayerActions(t,n),this._collectCashUnderfoot(),this._stats3D?.mark(`actions`),this._field.update(t),this._stats3D?.mark(`field`),this._production.update(t),this._stats3D?.mark(`prod`),this._shops.update(t),this._stats3D?.mark(`shops`),this._cash.update(t),this._stats3D?.mark(`cash`);for(let e of this._farmhands)e.update(t);for(let e of this._shopkeepers)e.update(t);this._stats3D?.mark(`staff`),this._refreshObjective(),this._updateIndicators(t),this._updateCamera(t),this._shops.updateBubbles(this.sceneSystem3D),this._stats3D?.mark(`camera+ui`),this._playerRing&&this._playerRing.position.set(this._player.x,0,this._player.z),this._advanceClock(t),this._hud.setTime(this._timeLeft),this._hud.update(t,this._state),this._stats3D?.mark(`hud`)}_buildCamera(){let e=new Rn;this._camera=e.addComponent(Ul),this._camera.fov=Fu.fov,this._camera.near=1,this._camera.far=260,this.addChild(e),this._camera.position.set(Du.startX+Fu.offsetX,Fu.offsetY,Du.startZ+Fu.offsetZ),this._camera.lookAt(Du.startX,0,Du.startZ)}_buildLights(){let e=new Rn,t=e.addComponent(Xl);t.color=16777215,t.intensity=.55,this.addChild(e);let n=new Rn,r=n.addComponent(Ql);r.skyColor=12577023,r.groundColor=6986298,r.intensity=1.5,this.addChild(n);let i=new Rn;this._sun=i.addComponent(Zl),this._sun.color=16773537,this._sun.intensity=3,this.addChild(i),this._sun.position.set(Du.startX+18,34,Du.startZ+12);let a=this._sun.light;if(a.castShadow=Eu.shadows,!Eu.shadows)return;a.shadow.mapSize.set(Eu.shadowMapSize,Eu.shadowMapSize);let o=a.shadow.camera;o.left=-34,o.right=34,o.top=34,o.bottom=-34,o.near=1,o.far=110,o.updateProjectionMatrix(),a.shadow.bias=-8e-4,a.shadow.normalBias=.04}_buildColliderView(){Rt.on(U.KEY_DOWN,e=>{e.code===`KeyC`&&this._toggleColliders(),e.code===`KeyP`&&this._stats3D?.toggle(),e.code===`KeyO`&&this._stats3D?.census(),e.code===`KeyV`&&this._toggleOverview()})}_toggleOverview(){this._overview=!this._overview,console.log(this._overview?`overview on — camera at y=${Ru.height}. O for the item census, V to go back.`:`overview off`)}_toggleColliders(){if(this._colliderView){this.sceneSystem3D.scene.remove(this._colliderView),this._colliderView=null,this._playerRing=null,this._state.toast(`Colliders OFF`);return}let e=sm.debugGroup();e.add(am(q.minX,q.maxX,q.minZ,q.maxZ,Du.radius)),this._playerRing=om(Du.radius),e.add(this._playerRing),this._colliderView=e,this.sceneSystem3D.scene.add(e),this._state.toast(`Colliders ON`)}_buildObstacles(){sm.add(J.juicer.x,J.juicer.z,mu.juicer.w,mu.juicer.d),sm.addSpan(J.conveyor.x0,J.conveyor.x1,J.conveyor.z,mu.conveyorDepth),sm.add(J.racks.x,J.racks.z,mu.rackStand.w,mu.rackStand.d)}_buildZones(){let e=this.sceneSystem3D,t=(t,n,r)=>{let i=new nm(t,n.x,n.z,n.w,n.d,r);return this._zones[t]=i,e.scene.add(i.marker),i};for(let e of[`juicerIn`,`rackPickup`]){let n=J[e];t(e,n,{icon:n.icon,showProgress:`showProgress`in n&&n.showProgress})}t(`startCash`,{...J.startCash,...Dm(Nu.startCashPiles)},{icon:J.startCash.icon});for(let t of this._shops.stands){let n=new nm(`shop${t.index}`,t.sellPad.x,t.sellPad.z,fu.shop.w,fu.shop.d,{icon:`shop`,showProgress:!0,showAmount:!0,yaw:t.place.padYaw});this._shopZones.push(n),e.scene.add(n.marker);let r=new nm(`till${t.index}`,t.place.collectPad.x,t.place.collectPad.z,fu.collect.w,fu.collect.d,{icon:`money`,yaw:t.place.padYaw,notice:`MAXED`});r.setEnabled(!1),this._collectZones.push(r),e.scene.add(r.marker)}}_buildUpgradePads(){let e=this.sceneSystem3D,t=(t,n,r,i=0)=>{let a=new nm(`slot${this._slots.length}`,t.x,t.z,fu.hire.w,fu.hire.d,{icon:n,showProgress:!0,showAmount:!0,yaw:i});e.scene.add(a.marker);let o={...r,zone:a,paid:0};return this._slots.push(o),o};Cu().forEach((e,n)=>{t(e,`farmhand`,{title:()=>`HIRE FARMHAND`,available:()=>this._state.farmhands===n&&n<this._shops.stands.length,cost:()=>Su.farmhandCosts[n]??null,onComplete:()=>{this._state.farmhands++,this._farmhands.push(new $m(this,this._context())),this._state.toast(`Farmhand hired!`)}})}),this._shops.stands.forEach((e,n)=>{t(e.place.hirePad,`shopkeeper`,{title:()=>`HIRE SHOPKEEPER`,available:()=>e.isOpen&&this._state.shopkeepers===n,cost:()=>Su.shopkeeperCosts[n]??null,onComplete:()=>{this._state.shopkeepers++,this._shopkeepers.push(new eh(this,this._context(),n)),this._state.toast(`Shopkeeper hired!`)}},e.place.padYaw)}),t(wu.pad,`shop`,{title:()=>`FASTER JUICER`,available:()=>this._state.machineLevel<wu.costs.length,cost:()=>wu.costs[this._state.machineLevel]??null,onComplete:()=>{this._state.machineLevel++,this._production.processTime=wu.processTime[this._state.machineLevel],this._state.toast(`Juicer upgraded!`)}})}_updateZones(e){let{x:t,z:n}=this._player;for(let r of Object.keys(this._zones)){let i=this._zones[r];i.occupied=i.contains(t,n),i.update(e)}this._zones.juicerIn.setProgress(Math.min(1,this._state.carrotsQueued/Pu.hopperCapacity)),this._zones.rackPickup.setProgress(this._production.rackCapacity>0?this._production.rackCount/this._production.rackCapacity:0);for(let r of this._slots){let i=r.available();r.zone.enabled!==i&&r.zone.setEnabled(i);let a=r.cost();r.zone.occupied=i&&r.zone.contains(t,n),r.zone.setProgress(a===null||a<=0?1:r.paid/a),r.zone.setAmount(a),r.zone.setLocked(a!==null&&this._state.money<a-r.paid),r.zone.update(e)}for(let r=0;r<this._shopZones.length;r++){let i=this._shopZones[r],a=this._shops.stands[r];i.occupied=i.contains(t,n),i.setIconVisible(!a.isOpen),i.setSolid(a.isOpen),a.isOpen?(i.setLocked(!1),i.setProgress(0),i.setAmount(null)):(i.setProgress(a.cost>0?a.paid/a.cost:1),i.setAmount(a.cost),i.setLocked(this._state.money<a.cost-a.paid)),i.update(e);let o=this._collectZones[r];o.enabled!==a.isOpen&&o.setEnabled(a.isOpen),a.isOpen&&(o.occupied=o.contains(t,n),o.setNotice(a.tillFull),o.update(e))}this._player.stowTool=!this._field.contains(t,n)&&!this._player.midHarvest;for(let e of this._farmhands)e.stowTool=!this._field.contains(e.x,e.z)&&!e.midHarvest}_advanceClock(e){if(this._phase!==`running`)return;this._timeLeft=Math.max(0,this._timeLeft-e);let t=this._shops.claimedCount;if(t>=Mu.targetShops){this._finish(!0,`${t} stalls open with ${Math.ceil(this._timeLeft)}s to spare`);return}this._timeLeft<=0&&this._finish(!1,`${t} of ${Mu.targetShops} stalls open`)}_finish(e,t){this._phase=`over`,this._joystick.setEnabled(!1),this._dropButton.setVisible(!1),this._hud.endRun(),this._gameOver.show(e,t)}_handlePlayerActions(e,t){let n=this._player;if(n.harvestTimer=Math.max(0,n.harvestTimer-e),this._field.contains(n.x,n.z)&&n.load.accepts(`carrot`)&&n.harvestTimer===0&&(n.harvestTimer=ku.interval,this._reap(n)),t&&this._zones.juicerIn.occupied&&n.load.kind===`carrot`&&this._production.acceptCarrot()&&n.load.pop(),t&&this._zones.rackPickup.occupied&&n.load.canAdopt(`bottle`)){let e=this._production.takeRack();e>0&&n.load.adoptFilled(`bottle`,e)}for(let r=0;r<this._shopZones.length;r++){if(!this._shopZones[r].occupied)continue;let i=this._shops.stands[r];if(!i.isOpen&&!i.isBuilding){this._payOff(e,i.cost,i.paid,e=>{i.paid=e},()=>{i.build(),this._state.toast(`New juice stand open!`)});continue}t&&i.serveTick(n.load,e=>this._state.addMoney(e))}for(let e=0;e<this._collectZones.length;e++){let t=this._collectZones[e];t.enabled&&t.occupied&&this._shops.stands[e].collectAll(e=>this._state.addMoney(e))>0&&this._state.takingsBanked++}for(let t of this._slots){if(!t.zone.occupied||!t.available())continue;let n=t.cost();n!==null&&this._payOff(e,n,t.paid,e=>{t.paid=e},()=>{t.paid=0,t.onComplete()})}}_payOff(e,t,n,r,i){let a=t-n;if(a<=0||Math.floor(this._state.money)<a)return;let o=Math.max(60,t/3);this._payAccrued=Math.min(this._payAccrued+o*e,o);let s=Math.min(Math.floor(this._payAccrued),a);if(s<=0)return;this._payAccrued-=s,this._state.trySpend(s);let c=n+s;r(c),c>=t&&i()}_reap(e){let t=e.load.roomFor(`carrot`);if(t<=0)return;let n=this._field.ripeInArc(e.x,e.z,ku.radius,e.yaw,ku.arcDeg*Math.PI/360,t);n.length!==0&&e.sweep(()=>{let t=this._field.cutAt(n);t.forEach((t,n)=>{e.load.push(`carrot`,new M(t.x,jf,t.z),ku.settle+n*ku.stagger)}),this._state.totalHarvested+=t.length})}_dropCarriedLoad(){let e=this._player.load;if(e.isEmpty)return;let t=e.kind;e.clear(),this._state.toast(t===`carrot`?`Carrots dropped`:`Crate dropped`)}_collectCashUnderfoot(){if(!this._zones.startCash.occupied)return;let e=this._cash.collectAll();e<=0||(this._state.addMoney(e),this._zones.startCash.setEnabled(!1))}_context(){return{field:this._field,production:this._production,shops:this._shops,cash:this._cash,creditMoney:e=>this._state.addMoney(e)}}_affordableSlot(){let e=null;for(let t of this._slots){if(!t.available())continue;let n=t.cost();n===null||this._state.money<n||(!e||n<e.cost())&&(e=t)}return e}static TUTORIAL=[`collect-start-cash`,`unlock-shop`,`harvest-carrots`,`deliver-carrots`,`collect-bottles`,`sell-bottles`,`collect-earnings`];_tutorialSatisfied(e){let t=this._player.load;switch(e){case`collect-start-cash`:return this._cash.count===0;case`unlock-shop`:return this._shops.anyOpen;case`harvest-carrots`:return t.kind===`carrot`;case`deliver-carrots`:return t.isEmpty;case`sell-bottles`:return t.isEmpty;case`collect-bottles`:return t.kind===`bottle`;case`collect-earnings`:return this._state.takingsBanked>0;default:return!0}}_refreshObjective(){if(!this._state.tutorialDone){let t=e.TUTORIAL;for(;this._state.tutorialStep<t.length&&this._tutorialSatisfied(t[this._state.tutorialStep]);)this._state.tutorialStep++;let n=t[this._state.tutorialStep];if(n){this._state.setObjective(n);return}}this._state.setObjective(this._derivedObjective())}_derivedObjective(){let e=this._player,t;if(!this._shops.anyOpen)t=this._cash.count>0?`collect-start-cash`:`unlock-shop`;else if(e.load.kind===`bottle`)t=`sell-bottles`;else if(e.load.kind===`carrot`)t=`deliver-carrots`;else if(this._cash.count>0||this._shops.tillTotal>0)t=`collect-earnings`;else if(this._production.readyRackCount>0)t=`collect-bottles`;else{let e=this._shops.nextLocked(),n=this._affordableSlot();t=e&&this._state.money>=e.cost?`unlock-shop`:n?`expand`:`harvest-carrots`}return t}_objectiveTarget(){let e=this._player,t=(e,t=2.3)=>({x:e.x,z:e.z,y:t});switch(this._state.objective){case`collect-start-cash`:return t(J.startCash,2.1);case`deliver-carrots`:return t(J.juicerIn,2.4);case`collect-bottles`:return t(J.rackPickup,2.4);case`sell-bottles`:{let n=this._shops.nearestOpen(e.x,e.z);return t(n?n.sellPad:J.rackPickup,2.4)}case`collect-earnings`:{let n=this._shops.nearestWithTakings(e.x,e.z)??this._shops.nearestOpen(e.x,e.z);return n?t(n.place.collectPad,2.4):t(this._cash.nearestPile(e.x,e.z)??J.startCash,2.1)}case`unlock-shop`:{let e=this._shops.building()??this._shops.nextLocked();return t(e?e.sellPad:J.startCash,2.6)}case`expand`:{let e=this._affordableSlot();return t(e?{x:e.zone.x,z:e.zone.z}:J.juicerIn,2.4)}default:{let t=this._field.nearestReady(e.x,e.z),n=(this._field.minX+this._field.maxX)/2,r=(this._field.minZ+this._field.maxZ)/2;return{x:t?.x??n,z:t?.z??r,y:2}}}}_updateIndicators(e){this._elapsed+=e;let t=this._objectiveTarget(),n=this._player,r=t.x-n.x,i=t.z-n.z,a=Math.hypot(r,i)<=2.6;this._dropIndicator.visible=!a&&!this._state.tutorialDone;let o=!a&&!this._state.tutorialDone&&!this._field.contains(n.x,n.z);if(this._groundArrow.visible=o,a)return;let s=Math.atan2(r,i);o&&(this._groundArrow.position.set(n.x+Math.sin(s)*1.7,0,n.z+Math.cos(s)*1.7),this._groundArrow.rotation.y=s),this._dropIndicator.position.set(t.x,0,t.z),mm(this._dropIndicator,this._elapsed,t.y)}_updateCamera(e){let t=this._player,n=this._camera;if(!n.position)return;let r=Ru.center.x,i=Ru.center.z,a=this._overview?r:t.x+Fu.offsetX,o=this._overview?Ru.height:Fu.offsetY,s=this._overview?i+Ru.tiltBack:t.z+Fu.offsetZ,c=Math.min(1,Fu.lerp*e);n.position.set(n.position.x+(a-n.position.x)*c,n.position.y+(o-n.position.y)*c,n.position.z+(s-n.position.z)*c),this._overview?n.lookAt(r,0,i):n.lookAt(n.position.x-Fu.offsetX,0,n.position.z-Fu.offsetZ),Eu.shadows&&(this._sun.position.set(t.x+18,34,t.z+12),this._sun.target.position.set(t.x,0,t.z),this._sun.target.updateMatrixWorld())}},_h=vo();await _h.initialize();var vh=new ao({renderType:xt.WEBGL,enable3D:!0,sceneSystem3D:nu,showStats:!1,pixelRatio:Eu.pixelRatio});vh.setDesignResolution(720,ru,vt.FIXED_HEIGHT),_h.reportProgress(.2),await ro.loadFont(lu,iu,`gameFont`),_h.reportProgress(1),vh.runScene(new gh),vh.start(),_h.notifyReady();