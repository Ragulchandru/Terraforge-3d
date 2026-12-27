var CS=Object.defineProperty;var RS=(o,e,i)=>e in o?CS(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var ut=(o,e,i)=>RS(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Nd={exports:{}},_l={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var D_;function wS(){if(D_)return _l;D_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return _l.Fragment=e,_l.jsx=i,_l.jsxs=i,_l}var N_;function DS(){return N_||(N_=1,Nd.exports=wS()),Nd.exports}var X=DS(),Ud={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var U_;function NS(){if(U_)return ce;U_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),S=Symbol.iterator;function b(N){return N===null||typeof N!="object"?null:(N=S&&N[S]||N["@@iterator"],typeof N=="function"?N:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function U(N,Y,mt){this.props=N,this.context=Y,this.refs=y,this.updater=mt||C}U.prototype.isReactComponent={},U.prototype.setState=function(N,Y){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,Y,"setState")},U.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function L(){}L.prototype=U.prototype;function w(N,Y,mt){this.props=N,this.context=Y,this.refs=y,this.updater=mt||C}var H=w.prototype=new L;H.constructor=w,M(H,U.prototype),H.isPureReactComponent=!0;var z=Array.isArray;function O(){}var B={H:null,A:null,T:null,S:null},A=Object.prototype.hasOwnProperty;function T(N,Y,mt){var lt=mt.ref;return{$$typeof:o,type:N,key:Y,ref:lt!==void 0?lt:null,props:mt}}function F(N,Y){return T(N.type,Y,N.props)}function et(N){return typeof N=="object"&&N!==null&&N.$$typeof===o}function it(N){var Y={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(mt){return Y[mt]})}var dt=/\/+/g;function ft(N,Y){return typeof N=="object"&&N!==null&&N.key!=null?it(""+N.key):Y.toString(36)}function q(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(O,O):(N.status="pending",N.then(function(Y){N.status==="pending"&&(N.status="fulfilled",N.value=Y)},function(Y){N.status==="pending"&&(N.status="rejected",N.reason=Y)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function rt(N,Y,mt,lt,Tt){var Pt=typeof N;(Pt==="undefined"||Pt==="boolean")&&(N=null);var Rt=!1;if(N===null)Rt=!0;else switch(Pt){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(N.$$typeof){case o:case e:Rt=!0;break;case v:return Rt=N._init,rt(Rt(N._payload),Y,mt,lt,Tt)}}if(Rt)return Tt=Tt(N),Rt=lt===""?"."+ft(N,0):lt,z(Tt)?(mt="",Rt!=null&&(mt=Rt.replace(dt,"$&/")+"/"),rt(Tt,Y,mt,"",function(ne){return ne})):Tt!=null&&(et(Tt)&&(Tt=F(Tt,mt+(Tt.key==null||N&&N.key===Tt.key?"":(""+Tt.key).replace(dt,"$&/")+"/")+Rt)),Y.push(Tt)),1;Rt=0;var Et=lt===""?".":lt+":";if(z(N))for(var Nt=0;Nt<N.length;Nt++)lt=N[Nt],Pt=Et+ft(lt,Nt),Rt+=rt(lt,Y,mt,Pt,Tt);else if(Nt=b(N),typeof Nt=="function")for(N=Nt.call(N),Nt=0;!(lt=N.next()).done;)lt=lt.value,Pt=Et+ft(lt,Nt++),Rt+=rt(lt,Y,mt,Pt,Tt);else if(Pt==="object"){if(typeof N.then=="function")return rt(q(N),Y,mt,lt,Tt);throw Y=String(N),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function Q(N,Y,mt){if(N==null)return N;var lt=[],Tt=0;return rt(N,lt,"","",function(Pt){return Y.call(mt,Pt,Tt++)}),lt}function yt(N){if(N._status===-1){var Y=N._result,mt=Y();mt.then(function(lt){(N._status===0||N._status===-1)&&(N._status=1,N._result=lt,mt.status===void 0&&(mt.status="fulfilled",mt.value=lt))},function(lt){(N._status===0||N._status===-1)&&(N._status=2,N._result=lt,mt.status===void 0&&(mt.status="rejected",mt.reason=lt))}),N._status===-1&&(N._status=0,N._result=mt)}if(N._status===1)return N._result.default;throw N._result}var St=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function Ht(N){var Y=B.T,mt={};mt.types=Y!==null?Y.types:null,B.T=mt;try{var lt=N(),Tt=B.S;Tt!==null&&Tt(mt,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(O,St)}catch(Pt){St(Pt)}finally{Y!==null&&mt.types!==null&&(Y.types=mt.types),B.T=Y}}function te(N){var Y=B.T;if(Y!==null){var mt=Y.types;mt===null?Y.types=[N]:mt.indexOf(N)===-1&&mt.push(N)}else Ht(te.bind(null,N))}var le={map:Q,forEach:function(N,Y,mt){Q(N,function(){Y.apply(this,arguments)},mt)},count:function(N){var Y=0;return Q(N,function(){Y++}),Y},toArray:function(N){return Q(N,function(Y){return Y})||[]},only:function(N){if(!et(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return ce.Activity=p,ce.Children=le,ce.Component=U,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=w,ce.StrictMode=s,ce.Suspense=m,ce.ViewTransition=x,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,ce.__COMPILER_RUNTIME={__proto__:null,c:function(N){return B.H.useMemoCache(N)}},ce.addTransitionType=te,ce.cache=function(N){return function(){return N.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(N,Y,mt){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var lt=M({},N.props),Tt=N.key;if(Y!=null)for(Pt in Y.key!==void 0&&(Tt=""+Y.key),Y)!A.call(Y,Pt)||Pt==="key"||Pt==="__self"||Pt==="__source"||Pt==="ref"&&Y.ref===void 0||(lt[Pt]=Y[Pt]);var Pt=arguments.length-2;if(Pt===1)lt.children=mt;else if(1<Pt){for(var Rt=Array(Pt),Et=0;Et<Pt;Et++)Rt[Et]=arguments[Et+2];lt.children=Rt}return T(N.type,Tt,lt)},ce.createContext=function(N){return N={$$typeof:h,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:u,_context:N},N},ce.createElement=function(N,Y,mt){var lt,Tt={},Pt=null;if(Y!=null)for(lt in Y.key!==void 0&&(Pt=""+Y.key),Y)A.call(Y,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(Tt[lt]=Y[lt]);var Rt=arguments.length-2;if(Rt===1)Tt.children=mt;else if(1<Rt){for(var Et=Array(Rt),Nt=0;Nt<Rt;Nt++)Et[Nt]=arguments[Nt+2];Tt.children=Et}if(N&&N.defaultProps)for(lt in Rt=N.defaultProps,Rt)Tt[lt]===void 0&&(Tt[lt]=Rt[lt]);return T(N,Pt,Tt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(N){return{$$typeof:d,render:N}},ce.isValidElement=et,ce.lazy=function(N){return{$$typeof:v,_payload:{_status:-1,_result:N},_init:yt}},ce.memo=function(N,Y){return{$$typeof:g,type:N,compare:Y===void 0?null:Y}},ce.startTransition=Ht,ce.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},ce.use=function(N){return B.H.use(N)},ce.useActionState=function(N,Y,mt){return B.H.useActionState(N,Y,mt)},ce.useCallback=function(N,Y){return B.H.useCallback(N,Y)},ce.useContext=function(N){return B.H.useContext(N)},ce.useDebugValue=function(){},ce.useDeferredValue=function(N,Y){return B.H.useDeferredValue(N,Y)},ce.useEffect=function(N,Y){return B.H.useEffect(N,Y)},ce.useEffectEvent=function(N){return B.H.useEffectEvent(N)},ce.useId=function(){return B.H.useId()},ce.useImperativeHandle=function(N,Y,mt){return B.H.useImperativeHandle(N,Y,mt)},ce.useInsertionEffect=function(N,Y){return B.H.useInsertionEffect(N,Y)},ce.useLayoutEffect=function(N,Y){return B.H.useLayoutEffect(N,Y)},ce.useMemo=function(N,Y){return B.H.useMemo(N,Y)},ce.useOptimistic=function(N,Y){return B.H.useOptimistic(N,Y)},ce.useReducer=function(N,Y,mt){return B.H.useReducer(N,Y,mt)},ce.useRef=function(N){return B.H.useRef(N)},ce.useState=function(N){return B.H.useState(N)},ce.useSyncExternalStore=function(N,Y,mt){return B.H.useSyncExternalStore(N,Y,mt)},ce.useTransition=function(){return B.H.useTransition()},ce.version="19.3.1",ce}var L_;function ip(){return L_||(L_=1,Ud.exports=NS()),Ud.exports}var je=ip(),Ld={exports:{}},xl={},Od={exports:{}},Pd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var O_;function US(){return O_||(O_=1,(function(o){function e(q,rt){var Q=q.length;q.push(rt);t:for(;0<Q;){var yt=Q-1>>>1,St=q[yt];if(0<l(St,rt))q[yt]=rt,q[Q]=St,Q=yt;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var rt=q[0],Q=q.pop();if(Q!==rt){q[0]=Q;t:for(var yt=0,St=q.length,Ht=St>>>1;yt<Ht;){var te=2*(yt+1)-1,le=q[te],N=te+1,Y=q[N];if(0>l(le,Q))N<St&&0>l(Y,le)?(q[yt]=Y,q[N]=Q,yt=N):(q[yt]=le,q[te]=Q,yt=te);else if(N<St&&0>l(Y,Q))q[yt]=Y,q[N]=Q,yt=N;else break t}}return rt}function l(q,rt){var Q=q.sortIndex-rt.sortIndex;return Q!==0?Q:q.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],g=[],v=1,p=null,x=3,S=!1,b=!1,C=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function w(q){for(var rt=i(g);rt!==null;){if(rt.callback===null)s(g);else if(rt.startTime<=q)s(g),rt.sortIndex=rt.expirationTime,e(m,rt);else break;rt=i(g)}}function H(q){if(C=!1,w(q),!b)if(i(m)!==null)b=!0,z||(z=!0,et());else{var rt=i(g);rt!==null&&ft(H,rt.startTime-q)}}var z=!1,O=-1,B=5,A=-1;function T(){return M?!0:!(o.unstable_now()-A<B)}function F(){if(M=!1,z){var q=o.unstable_now();A=q;var rt=!0;try{t:{b=!1,C&&(C=!1,U(O),O=-1),S=!0;var Q=x;try{e:{for(w(q),p=i(m);p!==null&&!(p.expirationTime>q&&T());){var yt=p.callback;if(typeof yt=="function"){p.callback=null,x=p.priorityLevel;var St=yt(p.expirationTime<=q);if(q=o.unstable_now(),typeof St=="function"){p.callback=St,w(q),rt=!0;break e}p===i(m)&&s(m),w(q)}else s(m);p=i(m)}if(p!==null)rt=!0;else{var Ht=i(g);Ht!==null&&ft(H,Ht.startTime-q),rt=!1}}break t}finally{p=null,x=Q,S=!1}rt=void 0}}finally{rt?et():z=!1}}}var et;if(typeof L=="function")et=function(){L(F)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,dt=it.port2;it.port1.onmessage=F,et=function(){dt.postMessage(null)}}else et=function(){y(F,0)};function ft(q,rt){O=y(function(){q(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(q){switch(x){case 1:case 2:case 3:var rt=3;break;default:rt=x}var Q=x;x=rt;try{return q()}finally{x=Q}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,rt){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Q=x;x=q;try{return rt()}finally{x=Q}},o.unstable_scheduleCallback=function(q,rt,Q){var yt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?yt+Q:yt):Q=yt,q){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Q+St,q={id:v++,callback:rt,priorityLevel:q,startTime:Q,expirationTime:St,sortIndex:-1},Q>yt?(q.sortIndex=Q,e(g,q),i(m)===null&&q===i(g)&&(C?(U(O),O=-1):C=!0,ft(H,Q-yt))):(q.sortIndex=St,e(m,q),b||S||(b=!0,z||(z=!0,et()))),q},o.unstable_shouldYield=T,o.unstable_wrapCallback=function(q){var rt=x;return function(){var Q=x;x=rt;try{return q.apply(this,arguments)}finally{x=Q}}}})(Pd)),Pd}var P_;function LS(){return P_||(P_=1,Od.exports=US()),Od.exports}var zd={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z_;function OS(){if(z_)return Bn;z_=1;var o=ip();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,p,x){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:v,containerInfo:p,implementation:x}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bn.browser=function(v){return{$$typeof:u,_reason:v}},Bn.createPortal=function(v,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(v,p,null,x)},Bn.flushSync=function(v){var p=m.T,x=s.p;try{if(m.T=null,s.p=2,v)return v()}finally{m.T=p,s.p=x,s.d.f()}},Bn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},Bn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Bn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var x=p.as,S=g(x,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,C=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:S,integrity:b,fetchPriority:C}):x==="script"&&s.d.X(v,{crossOrigin:S,integrity:b,fetchPriority:C,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Bn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=g(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},Bn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,S=g(x,p.crossOrigin);s.d.L(v,x,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Bn.preloadModule=function(v,p){if(typeof v=="string")if(p){var x=g(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},Bn.requestFormReset=function(v){s.d.r(v)},Bn.unstable_batchedUpdates=function(v,p){return v(p)},Bn.useFormState=function(v,p,x){return m.H.useFormState(v,p,x)},Bn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var I_;function PS(){if(I_)return zd.exports;I_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),zd.exports=OS(),zd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B_;function zS(){if(B_)return xl;B_=1;var o=LS(),e=ip(),i=PS();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===r)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var _=!1,E=c.child;E;){if(E===a){_=!0,a=c,r=f;break}if(E===r){_=!0,r=c,a=f;break}E=E.sibling}if(!_){for(E=f.child;E;){if(E===a){_=!0,a=f,r=c;break}if(E===r){_=!0,r=f,a=c;break}E=E.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=x(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,U=null;function L(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function w(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(y=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,B=Symbol.for("react.element"),A=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),it=Symbol.for("react.profiler"),dt=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),le=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),mt=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Pt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case it:return"Profiler";case et:return"StrictMode";case rt:return"Suspense";case Q:return"SuspenseList";case Ht:return"Activity";case N:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case ft:return t.displayName||"Context";case dt:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:Pt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Pt(t(n))}catch{}}return null}var Rt=Array.isArray,Et=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Nt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ne={pending:!1,data:null,method:null,action:null},G=[],Ze=-1;function re(t){return{current:t}}function Zt(t){0>Ze||(t.current=G[Ze],G[Ze]=null,Ze--)}function Ct(t,n){Ze++,G[Ze]=t.current,t.current=n}var pe=re(null),Xt=re(null),P=re(null),R=re(null);function at(t,n){switch(Ct(P,n),Ct(Xt,t),Ct(pe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Fv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Fv(n),t=Hv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Zt(pe),Ct(pe,t)}function _t(){Zt(pe),Zt(Xt),Zt(P)}function Mt(t){var n=t.memoizedState;n!==null&&(qr._currentValue=n.memoizedState,Ct(R,t)),n=pe.current;var a=Hv(n,t.type);n!==a&&(Ct(Xt,t),Ct(pe,a))}function pt(t){Xt.current===t&&(Zt(pe),Zt(Xt)),R.current===t&&(Zt(R),qr._currentValue=ne)}var jt,Lt;function Wt(t){if(jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",Lt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+Lt}var Jt=!1;function bt(t,n){if(!t||Jt)return"";Jt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Ut){var W=Ut}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Ut){W=Ut}vt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){W=Ut}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Ut){if(Ut&&W&&typeof Ut.stack=="string")return[Ut.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],E=f[1];if(_&&E){var I=_.split(`
`),Z=E.split(`
`);for(c=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;c<Z.length&&!Z[c].includes("DetermineComponentFrameRoot");)c++;if(r===I.length||c===Z.length)for(r=I.length-1,c=Z.length-1;1<=r&&0<=c&&I[r]!==Z[c];)c--;for(;1<=r&&0<=c;r--,c--)if(I[r]!==Z[c]){if(r!==1||c!==1)do if(r--,c--,0>c||I[r]!==Z[c]){var st=`
`+I[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=c);break}}}finally{Jt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Wt(a):""}function Gt(t,n){switch(t.tag){case 26:case 27:case 5:return Wt(t.type);case 16:return Wt("Lazy");case 13:return t.child!==n&&n!==null?Wt("Suspense Fallback"):Wt("Suspense");case 19:return Wt("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return Wt("Activity");case 30:return Wt("ViewTransition");default:return""}}function $t(t){try{var n="",a=null;do n+=Gt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ae=Object.prototype.hasOwnProperty,Vt=o.unstable_scheduleCallback,ve=o.unstable_cancelCallback,ue=o.unstable_shouldYield,ge=o.unstable_requestPaint,j=o.unstable_now,Bt=o.unstable_getCurrentPriorityLevel,ht=o.unstable_ImmediatePriority,xt=o.unstable_UserBlockingPriority,It=o.unstable_NormalPriority,Ft=o.unstable_LowPriority,fe=o.unstable_IdlePriority,tn=o.log,bn=o.unstable_setDisableYieldValue,Re=null,Qe=null;function Tn(t){if(typeof tn=="function"&&bn(t),Qe&&typeof Qe.setStrictMode=="function")try{Qe.setStrictMode(Re,t)}catch{}}var Fn=Math.clz32?Math.clz32:Co,Vl=Math.log,oa=Math.LN2;function Co(t){return t>>>=0,t===0?32:31-(Vl(t)/oa|0)|0}var Es=256,As=262144,la=4194304;function Wi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ca(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~f,r!==0?c=Wi(r):(_&=E,_!==0?c=Wi(_):a||(a=E&~t,a!==0&&(c=Wi(a))))):(E=r&~f,E!==0?c=Wi(E):_!==0?c=Wi(_):a||(a=r&~t,a!==0&&(c=Wi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function za(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ro(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Fn(a),c=1<<r;n|=t[r],a&=~c}return n}function sf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kl(){var t=la;return la<<=1,(la&62914560)===0&&(la=4194304),t}function wo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Cs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function rf(t,n,a,r,c,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,Z=t.hiddenUpdates;for(a=_&~a;0<a;){var st=31-Fn(a),vt=1<<st;E[st]=0,I[st]=-1;var W=Z[st];if(W!==null)for(Z[st]=null,st=0;st<W.length;st++){var nt=W[st];nt!==null&&(nt.lane&=-536870913)}a&=~vt}r!==0&&Xl(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Xl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Fn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function D(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Fn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function J(t,n){var a=n&-n;return a=(a&42)!==0?1:ot(a),(a&(t.suspendedLanes|n))!==0?0:a}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ct(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function $(){var t=Nt.p;return t!==0?t:(t=window.event,t===void 0?32:b_(t.type))}function At(t,n){var a=Nt.p;try{return Nt.p=t,n()}finally{Nt.p=a}}var Dt=Math.random().toString(36).slice(2),wt="__reactFiber$"+Dt,Ot="__reactProps$"+Dt,ie="__reactContainer$"+Dt,oe="__reactEvents$"+Dt,ee="__reactListeners$"+Dt,we="__reactHandles$"+Dt,Ne="__reactResources$"+Dt,We="__reactMarker$"+Dt,Ve="__reactLoad$"+Dt;function Se(t){delete t[wt],delete t[Ot],delete t[ee],delete t[we]}function Yt(t){var n;if(n=t[wt])return n;for(var a=t.parentNode;a;){if(n=a[ie]||a[wt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=i_(t);t!==null;){if(a=t[wt])return a;t=i_(t)}return n}t=a,a=t.parentNode}return null}function en(t){if(t=t[wt]||t[ie]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ee(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function En(t){var n=t[Ne];return n||(n=t[Ne]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Je(t){t[We]=!0}function Hn(t){t[Ve]=void 0}var Ia=new Set,ke={};function hn(t,n){_n(t,n),_n(t+"Capture",n)}function _n(t,n){for(ke[t]=n,t=0;t<n.length;t++)Ia.add(n[t])}var Nn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Un={},cr={};function ua(t){return ae.call(cr,t)?!0:ae.call(Un,t)?!1:Nn.test(t)?cr[t]=!0:(Un[t]=!0,!1)}var Le=!1;function Ep(){var t=Le;return Le=!1,t}function jl(t,n,a){if(ua(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function ql(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function fa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function oi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ap(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Wy(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function of(t){if(!t._valueTracker){var n=Ap(t)?"checked":"value";t._valueTracker=Wy(t,n,""+t[n])}}function Cp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Ap(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Yy=/[\n"\\]/g;function xi(t){return t.replace(Yy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function lf(t,n,a,r,c,f,_,E){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+oi(n)):t.value!==""+oi(n)&&(t.value=""+oi(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?cf(t,oi(t.value)):cf(t,oi(n)):a!=null?cf(t,oi(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+oi(E):t.removeAttribute("name")}function Rp(t,n,a,r,c,f,_,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){of(t);return}a=a!=null?""+oi(a):"",n=n!=null?""+oi(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),of(t)}function cf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ur(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+oi(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function wp(t,n,a){if(n!=null&&(n=""+oi(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+oi(a):""}function Dp(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Rt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=oi(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),of(t)}function fr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ky=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Np(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Ky.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Up(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Np(t,c,r),Le=!0)}else for(var f in n)n.hasOwnProperty(f)&&Np(t,f,n[f])}function uf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Zy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Qy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Wl(t){return Qy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Yi(){}var ff=null;function hf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var hr=null,dr=null;function Lp(t){var n=en(t);if(n&&(t=n.stateNode)){var a=t[Ot]||null;t:switch(t=n.stateNode,n.type){case"input":if(lf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+xi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Ot]||null;if(!c)throw Error(s(90));lf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Cp(r)}break t;case"textarea":wp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ur(t,!!a.multiple,n,!1)}}}var df=!1;function Op(t,n,a){if(df)return t(n,a);df=!0;try{var r=t(n);return r}finally{if(df=!1,(hr!==null||dr!==null)&&(Wc(),hr&&(n=hr,t=dr,dr=hr=null,Lp(n),t)))for(n=0;n<t.length;n++)Lp(t[n])}}function Do(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ot]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mf=!1;if(ha)try{var No={};Object.defineProperty(No,"passive",{get:function(){mf=!0}}),window.addEventListener("test",No,No),window.removeEventListener("test",No,No)}catch{mf=!1}var Ba=null,pf=null,Yl=null;function Pp(){if(Yl)return Yl;var t,n=pf,a=n.length,r,c="value"in Ba?Ba.value:Ba.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===c[f-r];r++);return Yl=c.slice(t,1<r?1-r:void 0)}function Kl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Zl(){return!0}function zp(){return!1}function jn(t){function n(a,r,c,f,_){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Zl:zp,this.isPropagationStopped=zp,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Zl)},persist:function(){},isPersistent:Zl}),n}var Fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ql=jn(Fa),Uo=O({},Fa,{view:0,detail:0}),Jy=jn(Uo),gf,vf,Lo,Jl=O({},Uo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Lo&&(Lo&&t.type==="mousemove"?(gf=t.screenX-Lo.screenX,vf=t.screenY-Lo.screenY):vf=gf=0,Lo=t),gf)},movementY:function(t){return"movementY"in t?t.movementY:vf}}),Ip=jn(Jl),$y=O({},Jl,{dataTransfer:0}),tM=jn($y),eM=O({},Uo,{relatedTarget:0}),_f=jn(eM),nM=O({},Fa,{animationName:0,elapsedTime:0,pseudoElement:0}),iM=jn(nM),aM=O({},Fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),sM=jn(aM),rM=O({},Fa,{data:0}),Bp=jn(rM),oM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uM(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=cM[t])?!!n[t]:!1}function xf(){return uM}var fM=O({},Uo,{key:function(t){if(t.key){var n=oM[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?lM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xf,charCode:function(t){return t.type==="keypress"?Kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),hM=jn(fM),dM=O({},Jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fp=jn(dM),mM=O({},Fa,{submitter:0}),pM=jn(mM),gM=O({},Uo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xf}),vM=jn(gM),_M=O({},Fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),xM=jn(_M),yM=O({},Jl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),MM=jn(yM),SM=O({},Fa,{newState:0,oldState:0,source:0}),bM=jn(SM),TM=[9,13,27,32],yf=ha&&"CompositionEvent"in window,Oo=null;ha&&"documentMode"in document&&(Oo=document.documentMode);var EM=ha&&"TextEvent"in window&&!Oo,Hp=ha&&(!yf||Oo&&8<Oo&&11>=Oo),Gp=" ",Vp=!1;function kp(t,n){switch(t){case"keyup":return TM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var mr=!1;function AM(t,n){switch(t){case"compositionend":return Xp(n);case"keypress":return n.which!==32?null:(Vp=!0,Gp);case"textInput":return t=n.data,t===Gp&&Vp?null:t;default:return null}}function CM(t,n){if(mr)return t==="compositionend"||!yf&&kp(t,n)?(t=Pp(),Yl=pf=Ba=null,mr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Hp&&n.locale!=="ko"?null:n.data;default:return null}}var RM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!RM[t.type]:n==="textarea"}function qp(t,n,a,r){hr?dr?dr.push(r):dr=[r]:hr=r,n=$c(n,"onChange"),0<n.length&&(a=new Ql("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Po=null,zo=null;function wM(t){Lv(t,0)}function $l(t){var n=Ee(t);if(Cp(n))return t}function Wp(t,n){if(t==="change")return n}var Yp=!1;if(ha){var Mf;if(ha){var Sf="oninput"in document;if(!Sf){var Kp=document.createElement("div");Kp.setAttribute("oninput","return;"),Sf=typeof Kp.oninput=="function"}Mf=Sf}else Mf=!1;Yp=Mf&&(!document.documentMode||9<document.documentMode)}function Zp(){Po&&(Po.detachEvent("onpropertychange",Qp),zo=Po=null)}function Qp(t){if(t.propertyName==="value"&&$l(zo)){var n=[];qp(n,zo,t,hf(t)),Op(wM,n)}}function DM(t,n,a){t==="focusin"?(Zp(),Po=n,zo=a,Po.attachEvent("onpropertychange",Qp)):t==="focusout"&&Zp()}function NM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return $l(zo)}function UM(t,n){if(t==="click")return $l(n)}function LM(t,n){if(t==="input"||t==="change")return $l(n)}function OM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var li=typeof Object.is=="function"?Object.is:OM;function Io(t,n){if(li(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ae.call(n,c)||!li(t[c],n[c]))return!1}return!0}function bf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Jp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function $p(t,n){var a=Jp(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Jp(a)}}function t0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?t0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function e0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=bf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=bf(t.document)}return n}function Tf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var PM=ha&&"documentMode"in document&&11>=document.documentMode,pr=null,Ef=null,Bo=null,Af=!1;function n0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Af||pr==null||pr!==bf(r)||(r=pr,"selectionStart"in r&&Tf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Bo&&Io(Bo,r)||(Bo=r,r=$c(Ef,"onSelect"),0<r.length&&(n=new Ql("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=pr)))}function Rs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var gr={animationend:Rs("Animation","AnimationEnd"),animationiteration:Rs("Animation","AnimationIteration"),animationstart:Rs("Animation","AnimationStart"),transitionrun:Rs("Transition","TransitionRun"),transitionstart:Rs("Transition","TransitionStart"),transitioncancel:Rs("Transition","TransitionCancel"),transitionend:Rs("Transition","TransitionEnd")},Cf={},i0={};ha&&(i0=document.createElement("div").style,"AnimationEvent"in window||(delete gr.animationend.animation,delete gr.animationiteration.animation,delete gr.animationstart.animation),"TransitionEvent"in window||delete gr.transitionend.transition);function ws(t){if(Cf[t])return Cf[t];if(!gr[t])return t;var n=gr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in i0)return Cf[t]=n[a];return t}var a0=ws("animationend"),s0=ws("animationiteration"),r0=ws("animationstart"),zM=ws("transitionrun"),IM=ws("transitionstart"),BM=ws("transitioncancel"),o0=ws("transitionend"),l0=new Map,Rf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Rf.push("scrollEnd");function Pi(t,n){l0.set(t,n),hn(n,[t])}var FM=0;function da(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Fi.identifierPrefix;var a=FM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function c0(t){if(t==null||typeof t=="string")return t;var n=null,a=zr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ma(t,n){return t=c0(t),n=c0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var tc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},yi=[],vr=0,wf=0;function ec(){for(var t=vr,n=wf=vr=0;n<t;){var a=yi[n];yi[n++]=null;var r=yi[n];yi[n++]=null;var c=yi[n];yi[n++]=null;var f=yi[n];if(yi[n++]=null,r!==null&&c!==null){var _=r.pending;_===null?c.next=c:(c.next=_.next,_.next=c),r.pending=c}f!==0&&u0(a,c,f)}}function nc(t,n,a,r){yi[vr++]=t,yi[vr++]=n,yi[vr++]=a,yi[vr++]=r,wf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Df(t,n,a,r){return nc(t,n,a,r),ic(t)}function Ds(t,n){return nc(t,null,null,n),ic(t)}function u0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Fn(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function ic(t){if(50<rl)throw rl=0,qc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var _r={};function HM(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,n,a,r){return new HM(t,n,a,r)}function Nf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function pa(t,n){var a=t.alternate;return a===null?(a=Jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function f0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function ac(t,n,a,r,c,f){var _=0;if(r=t,typeof r=="function")Nf(r)&&(_=1);else if(typeof r=="string")_=mS(t,a,pe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ht:return t=Jn(31,a,n,c),t.elementType=Ht,t.lanes=f,t;case F:return Ns(a.children,c,f,n);case et:_=8,c|=24;break;case it:return t=Jn(12,a,n,c|2),t.elementType=it,t.lanes=f,t;case rt:return t=Jn(13,a,n,c),t.elementType=rt,t.lanes=f,t;case Q:return t=Jn(19,a,n,c),t.elementType=Q,t.lanes=f,t;case te:case N:return t=c|32,t=Jn(30,a,n,t),t.elementType=N,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ft:_=10;break t;case dt:_=9;break t;case q:_=11;break t;case yt:_=14;break t;case St:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Jn(_,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function Ns(t,n,a,r){return t=Jn(7,t,r,n),t.lanes=a,t}function Uf(t,n,a){return t=Jn(6,t,null,n),t.lanes=a,t}function h0(t){var n=Jn(18,null,null,0);return n.stateNode=t,n}function Lf(t,n,a){return n=Jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var d0=new WeakMap;function Mi(t,n){if(typeof t=="object"&&t!==null){var a=d0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:$t(n)},d0.set(t,n),n)}return{value:t,source:n,stack:$t(n)}}var xr=[],yr=0,sc=null,Fo=0,Si=[],bi=0,Ha=null,Ki=1,Zi="";function ga(t,n){xr[yr++]=Fo,xr[yr++]=sc,sc=t,Fo=n}function m0(t,n,a){Si[bi++]=Ki,Si[bi++]=Zi,Si[bi++]=Ha,Ha=t;var r=Ki;t=Zi;var c=32-Fn(r)-1;r&=~(1<<c),a+=1;var f=32-Fn(n)+c;if(30<f){var _=c-c%5;f=(r&(1<<_)-1).toString(32),r>>=_,c-=_,Ki=1<<32-Fn(n)+c|a<<c|r,Zi=f+t}else Ki=1<<f|a<<c|r,Zi=t}function rc(t){t.return!==null&&(ga(t,1),m0(t,1,0))}function Of(t){for(;t===sc;)sc=xr[--yr],xr[yr]=null,Fo=xr[--yr],xr[yr]=null;for(;t===Ha;)Ha=Si[--bi],Si[bi]=null,Zi=Si[--bi],Si[bi]=null,Ki=Si[--bi],Si[bi]=null}function p0(t,n){Si[bi++]=Ki,Si[bi++]=Zi,Si[bi++]=Ha,Ki=n.id,Zi=n.overflow,Ha=t}var An=null,Ye=null,xe=!1,Ga=null,Ti=!1,Pf=Error(s(519));function Va(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ho(Mi(n,t)),Pf}function g0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[wt]=t,n[Ot]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<ll.length;a++)Te(ll[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),Rp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),Dp(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Iv(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Yi),n=!0):n=!1,n||Va(t,!0)}function oc(t){for(An=t.return;An;)switch(An.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:An=An.return}}function Mr(t){if(t!==An)return!1;if(!xe)return oc(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||fd(t.type,t.memoizedProps)),a=!a),a&&Ye&&Va(t),oc(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=n_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=n_(t)}else n===27?(n=Ye,as(t.type)?(t=yd,yd=null,Ye=t):Ye=n):Ye=An?Ai(t.stateNode.nextSibling):null;return!0}function Us(){Ye=An=null,xe=!1}function zf(){var t=Ga;return t!==null&&(ei===null?ei=t:ei.push.apply(ei,t),Ga=null),t}function Ho(t){Ga===null?Ga=[t]:Ga.push(t)}var If=re(null),Ls=null,va=null;function ka(t,n,a){Ct(If,n._currentValue),n._currentValue=a}function _a(t){t._currentValue=If.current,Zt(If)}function lc(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Bf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var _=c.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=c;for(var I=0;I<n.length;I++)if(E.context===n[I]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),lc(f.return,a,t),r||(_=null);break t}f=E.next}}else if(c.tag===18){if(_=c.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),lc(_,a,t),_=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,_=c.alternate,_!==null&&(_.lanes|=a),lc(c.return,a,t),_=c.child,_=_!==null?_.sibling:null):_=c.child;if(_!==null)_.return=c;else for(_=c;_!==null;){if(_===t){_=null;break}if(c=_.sibling,c!==null){c.return=_.return,_=c;break}_=_.return}c=_}}function Os(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var _=c.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var E=c.type;li(c.pendingProps.value,_.value)||(t!==null?t.push(E):t=[E])}}else if(c===R.current){if(_=c.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(qr):t=[qr])}c=c.return}return t!==null&&Bf(n,t,a,r),n.flags|=262144,t!==null}function cc(t){for(t=t.firstContext;t!==null;){if(!li(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ps(t){Ls=t,va=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return v0(Ls,t)}function uc(t,n){return Ls===null&&Ps(t),v0(t,n)}function v0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},va===null){if(t===null)throw Error(s(308));va=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else va=va.next=n;return a}var GM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},VM=o.unstable_scheduleCallback,kM=o.unstable_NormalPriority,dn={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ff(){return{controller:new GM,data:new Map,refCount:0}}function Go(t){t.refCount--,t.refCount===0&&VM(kM,function(){t.controller.abort()})}function _0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Vo=null;function XM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var ko=null,Hf=0,zs=0,Sr=null;function jM(t,n){if(ko===null){var a=ko=[];Hf=0,zs=nd(),Sr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Hf++,n.then(x0,x0),n}function x0(){if(--Hf===0&&(Vo=null,ko!==null)){Sr!==null&&(Sr.status="fulfilled");var t=ko;ko=null,zs=0,Sr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function qM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var y0=Et.S;Et.S=function(t,n){if(hv=j(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&jM(t,n),Vo!==null)for(var a=Hr;a!==null;)_0(a,Vo),a=a.next;if(a=t.types,a!==null){for(var r=Hr;r!==null;)_0(r,a),r=r.next;if(zs!==0){r=Vo,r===null&&(r=Vo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}y0!==null&&y0(t,n)};var Is=re(null);function Gf(){var t=Is.current;return t!==null?t:Xe.pooledCache}function fc(t,n){n===null?Ct(Is,Is.current):Ct(Is,n.pool)}function M0(){var t=Gf();return t===null?null:{parent:dn._currentValue,pool:t}}var br=Error(s(460)),Vf=Error(s(474)),hc=Error(s(542)),dc={then:function(){}};function S0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function b0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Yi,Yi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,E0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Yi,Yi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,E0(t),t}throw Fs=n,br}}function Bs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fs=a,br):a}}var Fs=null;function T0(){if(Fs===null)throw Error(s(459));var t=Fs;return Fs=null,t}function E0(t){if(t===br||t===hc)throw Error(s(483))}var Tr=null,Xo=0;function mc(t){var n=Xo;return Xo+=1,Tr===null&&(Tr=[]),b0(Tr,t,n)}function Xa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function pc(t,n){throw n.$$typeof===B?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function A0(t){function n(K,k){if(t){var tt=K.deletions;tt===null?(K.deletions=[k],K.flags|=16):tt.push(k)}}function a(K,k){if(!t)return null;for(;k!==null;)n(K,k),k=k.sibling;return null}function r(K){for(var k=new Map;K!==null;)K.key===null?k.set(K.index,K):k.set(K.key,K),K=K.sibling;return k}function c(K,k){return K=pa(K,k),K.index=0,K.sibling=null,K}function f(K,k,tt){return K.index=tt,t?(tt=K.alternate,tt!==null?(tt=tt.index,tt<k?(K.flags|=2,k):tt):(K.flags|=134217730,k)):(K.flags|=1048576,k)}function _(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function E(K,k,tt,gt){return k===null||k.tag!==6?(k=Uf(tt,K.mode,gt),k.return=K,k):(k=c(k,tt),k.return=K,k)}function I(K,k,tt,gt){var kt=tt.type;return kt===F?(K=st(K,k,tt.props.children,gt,tt.key),Xa(K,tt),K):k!==null&&(k.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===St&&Bs(kt)===k.type)?(k=c(k,tt.props),Xa(k,tt),k.return=K,k):(k=ac(tt.type,tt.key,tt.props,null,K.mode,gt),Xa(k,tt),k.return=K,k)}function Z(K,k,tt,gt){return k===null||k.tag!==4||k.stateNode.containerInfo!==tt.containerInfo||k.stateNode.implementation!==tt.implementation?(k=Lf(tt,K.mode,gt),k.return=K,k):(k=c(k,tt.children||[]),k.return=K,k)}function st(K,k,tt,gt,kt){return k===null||k.tag!==7?(k=Ns(tt,K.mode,gt,kt),k.return=K,k):(k=c(k,tt),k.return=K,k)}function vt(K,k,tt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Uf(""+k,K.mode,tt),k.return=K,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case A:return tt=ac(k.type,k.key,k.props,null,K.mode,tt),Xa(tt,k),tt.return=K,tt;case T:return k=Lf(k,K.mode,tt),k.return=K,k;case St:return k=Bs(k),vt(K,k,tt)}if(Rt(k)||lt(k))return k=Ns(k,K.mode,tt,null),k.return=K,k;if(typeof k.then=="function")return vt(K,mc(k),tt);if(k.$$typeof===ft)return vt(K,uc(K,k),tt);pc(K,k)}return null}function W(K,k,tt,gt){var kt=k!==null?k.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return kt!==null?null:E(K,k,""+tt,gt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case A:return tt.key===kt?I(K,k,tt,gt):null;case T:return tt.key===kt?Z(K,k,tt,gt):null;case St:return tt=Bs(tt),W(K,k,tt,gt)}if(Rt(tt)||lt(tt))return kt!==null?null:st(K,k,tt,gt,null);if(typeof tt.then=="function")return W(K,k,mc(tt),gt);if(tt.$$typeof===ft)return W(K,k,uc(K,tt),gt);pc(K,tt)}return null}function nt(K,k,tt,gt,kt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return K=K.get(tt)||null,E(k,K,""+gt,kt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case A:return K=K.get(gt.key===null?tt:gt.key)||null,I(k,K,gt,kt);case T:return K=K.get(gt.key===null?tt:gt.key)||null,Z(k,K,gt,kt);case St:return gt=Bs(gt),nt(K,k,tt,gt,kt)}if(Rt(gt)||lt(gt))return K=K.get(tt)||null,st(k,K,gt,kt,null);if(typeof gt.then=="function")return nt(K,k,tt,mc(gt),kt);if(gt.$$typeof===ft)return nt(K,k,tt,uc(k,gt),kt);pc(k,gt)}return null}function Ut(K,k,tt,gt){for(var kt=null,Ce=null,Qt=k,se=k=0,gn=null;Qt!==null&&se<tt.length;se++){Qt.index>se?(gn=Qt,Qt=null):gn=Qt.sibling;var De=W(K,Qt,tt[se],gt);if(De===null){Qt===null&&(Qt=gn);break}t&&Qt&&De.alternate===null&&n(K,Qt),k=f(De,k,se),Ce===null?kt=De:Ce.sibling=De,Ce=De,Qt=gn}if(se===tt.length)return a(K,Qt),xe&&ga(K,se),kt;if(Qt===null){for(;se<tt.length;se++)Qt=vt(K,tt[se],gt),Qt!==null&&(k=f(Qt,k,se),Ce===null?kt=Qt:Ce.sibling=Qt,Ce=Qt);return xe&&ga(K,se),kt}for(Qt=r(Qt);se<tt.length;se++)gn=nt(Qt,K,se,tt[se],gt),gn!==null&&(t&&(De=gn.alternate,De!==null&&Qt.delete(De.key===null?se:De.key)),k=f(gn,k,se),Ce===null?kt=gn:Ce.sibling=gn,Ce=gn);return t&&Qt.forEach(function(cs){return n(K,cs)}),xe&&ga(K,se),kt}function qt(K,k,tt,gt){if(tt==null)throw Error(s(151));for(var kt=null,Ce=null,Qt=k,se=k=0,gn=null,De=tt.next();Qt!==null&&!De.done;se++,De=tt.next()){Qt.index>se?(gn=Qt,Qt=null):gn=Qt.sibling;var cs=W(K,Qt,De.value,gt);if(cs===null){Qt===null&&(Qt=gn);break}t&&Qt&&cs.alternate===null&&n(K,Qt),k=f(cs,k,se),Ce===null?kt=cs:Ce.sibling=cs,Ce=cs,Qt=gn}if(De.done)return a(K,Qt),xe&&ga(K,se),kt;if(Qt===null){for(;!De.done;se++,De=tt.next())De=vt(K,De.value,gt),De!==null&&(k=f(De,k,se),Ce===null?kt=De:Ce.sibling=De,Ce=De);return xe&&ga(K,se),kt}for(Qt=r(Qt);!De.done;se++,De=tt.next())De=nt(Qt,K,se,De.value,gt),De!==null&&(t&&(gn=De.alternate,gn!==null&&Qt.delete(gn.key===null?se:gn.key)),k=f(De,k,se),Ce===null?kt=De:Ce.sibling=De,Ce=De);return t&&Qt.forEach(function(AS){return n(K,AS)}),xe&&ga(K,se),kt}function de(K,k,tt,gt){if(typeof tt=="object"&&tt!==null&&tt.type===F&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case A:t:{for(var kt=tt.key;k!==null;){if(k.key===kt){if(kt=tt.type,kt===F){if(k.tag===7){a(K,k.sibling),gt=c(k,tt.props.children),Xa(gt,tt),gt.return=K,K=gt;break t}}else if(k.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===St&&Bs(kt)===k.type){a(K,k.sibling),gt=c(k,tt.props),Xa(gt,tt),gt.return=K,K=gt;break t}a(K,k);break}else n(K,k);k=k.sibling}tt.type===F?(gt=Ns(tt.props.children,K.mode,gt,tt.key),Xa(gt,tt),gt.return=K,K=gt):(gt=ac(tt.type,tt.key,tt.props,null,K.mode,gt),Xa(gt,tt),gt.return=K,K=gt)}return _(K);case T:t:{for(kt=tt.key;k!==null;){if(k.key===kt)if(k.tag===4&&k.stateNode.containerInfo===tt.containerInfo&&k.stateNode.implementation===tt.implementation){a(K,k.sibling),gt=c(k,tt.children||[]),gt.return=K,K=gt;break t}else{a(K,k);break}else n(K,k);k=k.sibling}gt=Lf(tt,K.mode,gt),gt.return=K,K=gt}return _(K);case St:return tt=Bs(tt),de(K,k,tt,gt)}if(Rt(tt))return Ut(K,k,tt,gt);if(lt(tt)){if(kt=lt(tt),typeof kt!="function")throw Error(s(150));return tt=kt.call(tt),qt(K,k,tt,gt)}if(typeof tt.then=="function")return de(K,k,mc(tt),gt);if(tt.$$typeof===ft)return de(K,k,uc(K,tt),gt);pc(K,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,k!==null&&k.tag===6?(a(K,k.sibling),gt=c(k,tt),gt.return=K,K=gt):(a(K,k),gt=Uf(tt,K.mode,gt),gt.return=K,K=gt),_(K)):a(K,k)}return function(K,k,tt,gt){try{Xo=0;var kt=de(K,k,tt,gt);return Tr=null,kt}catch(Qt){if(Qt===br||Qt===hc)throw Qt;var Ce=Jn(29,Qt,null,K.mode);return Ce.lanes=gt,Ce.return=K,Ce}finally{}}}var Hs=A0(!0),C0=A0(!1),ja=!1;function kf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Wa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Oe&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=ic(t),u0(t,null,a),n}return nc(t,r,n,a),ic(t)}function jo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}function jf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var qf=!1;function qo(){if(qf){var t=Sr;if(t!==null)throw t}}function Wo(t,n,a,r){qf=!1;var c=t.updateQueue;ja=!1;var f=c.firstBaseUpdate,_=c.lastBaseUpdate,E=c.shared.pending;if(E!==null){c.shared.pending=null;var I=E,Z=I.next;I.next=null,_===null?f=Z:_.next=Z,_=I;var st=t.alternate;st!==null&&(st=st.updateQueue,E=st.lastBaseUpdate,E!==_&&(E===null?st.firstBaseUpdate=Z:E.next=Z,st.lastBaseUpdate=I))}if(f!==null){var vt=c.baseState;_=0,st=Z=I=null,E=f;do{var W=E.lane&-536870913,nt=W!==E.lane;if(nt?(Ae&W)===W:(r&W)===W){W!==0&&W===zs&&(qf=!0),st!==null&&(st=st.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ut=t,qt=E;W=n;var de=a;switch(qt.tag){case 1:if(Ut=qt.payload,typeof Ut=="function"){vt=Ut.call(de,vt,W);break t}vt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=qt.payload,W=typeof Ut=="function"?Ut.call(de,vt,W):Ut,W==null)break t;vt=O({},vt,W);break t;case 2:ja=!0}}W=E.callback,W!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=c.callbacks,nt===null?c.callbacks=[W]:nt.push(W))}else nt={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},st===null?(Z=st=nt,I=vt):st=st.next=nt,_|=W;if(E=E.next,E===null){if(E=c.shared.pending,E===null)break;nt=E,E=nt.next,nt.next=null,c.lastBaseUpdate=nt,c.shared.pending=null}}while(!0);st===null&&(I=vt),c.baseState=I,c.firstBaseUpdate=Z,c.lastBaseUpdate=st,f===null&&(c.shared.lanes=0),ts|=_,t.lanes=_,t.memoizedState=vt}}function R0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function w0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)R0(a[t],n)}var Ya=re(null),gc=re(0);function D0(t,n){t=ba,Ct(gc,t),Ct(Ya,n),ba=t|n.baseLanes}function Wf(){Ct(gc,ba),Ct(Ya,Ya.current)}function Yf(){ba=gc.current,Zt(Ya),Zt(gc)}var On=re(null),Gn=null;function Ka(t){var n=t.alternate;Ct(Pn,Pn.current&1),Ct(On,t),Gn===null&&(n===null||Ya.current!==null||n.memoizedState!==null)&&(Gn=t)}function Kf(t){Ct(Pn,Pn.current),Ct(On,t),Gn===null&&(Gn=t)}function N0(t){t.tag===22?(Ct(Pn,Pn.current),Ct(On,t),Gn===null&&(Gn=t)):Za()}function Za(){Ct(Pn,Pn.current),Ct(On,On.current)}function ci(t){Zt(On),Gn===t&&(Gn=null),Zt(Pn)}var Pn=re(0);function Yo(t,n){Ct(On,On.current),Ct(Pn,n)}function Zf(t){Zt(Pn),Zt(On),Gn===t&&(Gn=null)}function vc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||_d(a)||xd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var xa=0,he=null,He=null,mn=null,_c=!1,Er=!1,Gs=!1,xc=0,Ko=0,Ar=null,WM=0;function on(){throw Error(s(321))}function Qf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!li(t[a],n[a]))return!1;return!0}function Jf(t,n,a,r,c,f){return xa=f,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Et.H=t===null||t.memoizedState===null?mg:pg,Gs=!1,f=a(r,c),Gs=!1,Er&&(f=L0(n,a,r,c)),U0(t),f}function U0(t){Et.H=Ac;var n=He!==null&&He.next!==null;if(xa=0,mn=He=he=null,_c=!1,Ko=0,Ar=null,n)throw Error(s(300));t===null||pn||(t=t.dependencies,t!==null&&cc(t)&&(pn=!0))}function L0(t,n,a,r){he=t;var c=0;do{if(Er&&(Ar=null),Ko=0,Er=!1,25<=c)throw Error(s(301));if(c+=1,mn=He=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Et.H=e1,f=n(a,r)}while(Er);return f}function YM(){var t=Et.H,n=t.useState()[0];return n=typeof n.then=="function"?Zo(n):n,t=t.useState()[0],(He!==null?He.memoizedState:null)!==t&&(he.flags|=1024),n}function $f(){var t=xc!==0;return xc=0,t}function th(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function eh(t){if(_c){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}_c=!1}xa=0,mn=He=he=null,Er=!1,Ko=xc=0,Ar=null}function qn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?he.memoizedState=mn=t:mn=mn.next=t,mn}function cn(){if(He===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=He.next;var n=mn===null?he.memoizedState:mn.next;if(n!==null)mn=n,He=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));He=t,t={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},mn===null?he.memoizedState=mn=t:mn=mn.next=t}return mn}function yc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zo(t){var n=Ko;return Ko+=1,Ar===null&&(Ar=[]),t=b0(Ar,t,n),n=he,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,Et.H=n===null||n.memoizedState===null?mg:pg),t}function Mc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Zo(t);if(t.$$typeof===Y)return;if(t.$$typeof===ft)return Ln(t)}throw Error(s(438,String(t)))}function nh(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=he.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=yc(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=le;return n.index++,a}function ya(t,n){return typeof n=="function"?n(t):n}function Sc(t){var n=cn();return ih(n,He,t)}function ih(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var _=c.next;c.next=f.next,f.next=_}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var E=_=null,I=null,Z=n,st=!1;do{var vt=Z.lane&-536870913;if(vt!==Z.lane?(Ae&vt)===vt:(xa&vt)===vt){var W=Z.revertLane;if(W===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),vt===zs&&(st=!0);else if((xa&W)===W){Z=Z.next,W===zs&&(st=!0);continue}else vt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},I===null?(E=I=vt,_=f):I=I.next=vt,he.lanes|=W,ts|=W;vt=Z.action,Gs&&a(f,vt),f=Z.hasEagerState?Z.eagerState:a(f,vt)}else W={lane:vt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},I===null?(E=I=W,_=f):I=I.next=W,he.lanes|=vt,ts|=vt;Z=Z.next}while(Z!==null&&Z!==n);if(I===null?_=f:I.next=E,!li(f,t.memoizedState)&&(pn=!0,st&&(a=Sr,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=I,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function ah(t){var n=cn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var _=c=c.next;do f=t(f,_.action),_=_.next;while(_!==c);li(f,n.memoizedState)||(pn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function O0(t,n,a){var r=he,c=cn(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!li((He||c).memoizedState,a);if(_&&(c.memoizedState=a,pn=!0),c=c.queue,oh(I0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||_||mn!==null&&(mn.memoizedState.tag&1)!==0,Cr(t?9:8,{destroy:void 0},z0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Xe===null)throw Error(s(349));f||(xa&127)!==0||P0(r,n,a)}return a}function P0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=yc(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function z0(t,n,a,r){n.value=a,n.getSnapshot=r,B0(n)&&F0(t)}function I0(t,n,a){return a(function(){B0(n)&&F0(t)})}function B0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!li(t,a)}catch{return!0}}function F0(t){var n=Ds(t,2);n!==null&&ni(n,t,2)}function sh(t){var n=qn();if(typeof t=="function"){var a=t;if(t=a(),Gs){Tn(!0);try{a()}finally{Tn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:t},n}function H0(t,n,a,r){return t.baseState=a,ih(t,He,typeof r=="function"?r:ya)}function KM(t,n,a,r,c){if(Ec(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};Et.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,G0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function G0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=Et.T,_={};_.types=f!==null?f.types:null,Et.T=_;try{var E=a(c,r),I=Et.S;I!==null&&I(_,E),V0(t,n,E)}catch(Z){rh(t,n,Z)}finally{f!==null&&_.types!==null&&(f.types=_.types),Et.T=f}}else try{f=a(c,r),V0(t,n,f)}catch(Z){rh(t,n,Z)}}function V0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){k0(t,n,r)},function(r){return rh(t,n,r)}):k0(t,n,a)}function k0(t,n,a){n.status="fulfilled",n.value=a,X0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,G0(t,a)))}function rh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,X0(n),n=n.next;while(n!==r)}t.action=null}function X0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function j0(t,n){return n}function q0(t,n){if(xe){var a=Xe.formState;if(a!==null){t:{var r=he;if(xe){if(Ye){e:{for(var c=Ye,f=Ti;c.nodeType!==8;){if(!f){c=null;break e}if(c=Ai(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Ye=Ai(c.nextSibling),r=c.data==="F!";break t}}Va(r)}r=!1}r&&(n=a[0])}}return a=qn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:j0,lastRenderedState:n},a.queue=r,a=fg.bind(null,he,r),r.dispatch=a,r=sh(!1),f=hh.bind(null,he,!1,r.queue),r=qn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=KM.bind(null,he,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function W0(t){var n=cn();return Y0(n,He,t)}function Y0(t,n,a){if(n=ih(t,n,j0)[0],t=Sc(ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Zo(n)}catch(_){throw _===br?hc:_}else r=n;n=cn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(he.flags|=2048,Cr(9,{destroy:void 0},ZM.bind(null,c,a),null)),[r,f,t]}function ZM(t,n){t.action=n}function K0(t){var n=cn(),a=He;if(a!==null)return Y0(n,a,t);cn(),n=n.memoizedState,a=cn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Cr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=he.updateQueue,n===null&&(n=yc(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Z0(){return cn().memoizedState}function bc(t,n,a,r){var c=qn();he.flags|=t,c.memoizedState=Cr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Tc(t,n,a,r){var c=cn();r=r===void 0?null:r;var f=c.memoizedState.inst;He!==null&&r!==null&&Qf(r,He.memoizedState.deps)?c.memoizedState=Cr(n,f,a,r):(he.flags|=t,c.memoizedState=Cr(1|n,f,a,r))}function Q0(t,n){bc(8390656,8,t,n)}function oh(t,n){Tc(2048,8,t,n)}function QM(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=yc(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function J0(t){var n=cn().memoizedState;return QM({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function $0(t,n){return Tc(4,2,t,n)}function tg(t,n){return Tc(4,4,t,n)}function eg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function ng(t,n,a){a=a!=null?a.concat([t]):null,Tc(4,4,eg.bind(null,n,t),a)}function lh(){}function ig(t,n){var a=cn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Qf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function ag(t,n){var a=cn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Qf(n,r[1]))return r[0];if(r=t(),Gs){Tn(!0);try{t()}finally{Tn(!1)}}return a.memoizedState=[r,n],r}function ch(t,n,a){return a===void 0||(xa&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=mv(),he.lanes|=t,ts|=t,a)}function sg(t,n,a,r){return li(a,n)?a:Ya.current!==null?(t=ch(t,a,r),li(t,n)||(pn=!0),t):(xa&106)===0||(xa&1073741824)!==0&&(Ae&261930)===0?(pn=!0,t.memoizedState=a):(t=mv(),he.lanes|=t,ts|=t,n)}function rg(t,n,a,r,c){var f=Nt.p;Nt.p=f!==0&&8>f?f:8;var _=Et.T,E={};E.types=_!==null?_.types:null,Et.T=E,hh(t,!1,n,a);try{var I=c(),Z=Et.S;if(Z!==null&&Z(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var st=qM(I,r);Qo(t,n,st,di(t))}else Qo(t,n,r,di(t))}catch(vt){Qo(t,n,{then:function(){},status:"rejected",reason:vt},di())}finally{Nt.p=f,_!==null&&E.types!==null&&(_.types=E.types),Et.T=_}}function JM(){}function uh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=og(t).queue;rg(t,c,n,ne,a===null?JM:function(){return lg(t),a(r)})}function og(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ne,baseState:ne,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:ne},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function lg(t){var n=og(t);n.next===null&&(n=t.alternate.memoizedState),Qo(t,n.next.queue,{},di())}function fh(){return Ln(qr)}function cg(){return cn().memoizedState}function ug(){return cn().memoizedState}function $M(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=di();t=qa(a);var r=Wa(n,t,a);r!==null&&(ni(r,n,a),jo(r,n,a)),n={cache:Ff()},t.payload=n;return}n=n.return}}function t1(t,n,a){var r=di();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ec(t)?hg(n,a):(a=Df(t,n,a,r),a!==null&&(ni(a,t,r),dg(a,n,r)))}function fg(t,n,a){var r=di();Qo(t,n,a,r)}function Qo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ec(t))hg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,E=f(_,a);if(c.hasEagerState=!0,c.eagerState=E,li(E,_))return nc(t,n,c,0),Xe===null&&ec(),!1}catch{}finally{}if(a=Df(t,n,c,r),a!==null)return ni(a,t,r),dg(a,n,r),!0}return!1}function hh(t,n,a,r){if(r={lane:2,revertLane:nd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ec(t)){if(n)throw Error(s(479))}else n=Df(t,a,r,2),n!==null&&ni(n,t,2)}function Ec(t){var n=t.alternate;return t===he||n!==null&&n===he}function hg(t,n){Er=_c=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function dg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}var Ac={readContext:Ln,use:Mc,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useLayoutEffect:on,useInsertionEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useSyncExternalStore:on,useId:on,useHostTransitionStatus:on,useFormState:on,useActionState:on,useOptimistic:on,useMemoCache:on,useCacheRefresh:on,useEffectEvent:on},mg={readContext:Ln,use:Mc,useCallback:function(t,n){return qn().memoizedState=[t,n===void 0?null:n],t},useContext:Ln,useEffect:Q0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,bc(4194308,4,eg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return bc(4194308,4,t,n)},useInsertionEffect:function(t,n){bc(4,2,t,n)},useMemo:function(t,n){var a=qn();n=n===void 0?null:n;var r=t();if(Gs){Tn(!0);try{t()}finally{Tn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=qn();if(a!==void 0){var c=a(n);if(Gs){Tn(!0);try{a(n)}finally{Tn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=t1.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var n=qn();return t={current:t},n.memoizedState=t},useState:function(t){t=sh(t);var n=t.queue,a=fg.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:lh,useDeferredValue:function(t,n){var a=qn();return ch(a,t,n)},useTransition:function(){var t=sh(!1);return t=rg.bind(null,he,t.queue,!0,!1),qn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=he,c=qn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Xe===null)throw Error(s(349));(Ae&127)!==0||P0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Q0(I0.bind(null,r,f,t),[t]),r.flags|=2048,Cr(9,{destroy:void 0},z0.bind(null,r,f,a,n),null),a},useId:function(){var t=qn(),n=Xe.identifierPrefix;if(xe){var a=Zi,r=Ki;a=(r&~(1<<32-Fn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=xc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=WM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:fh,useFormState:q0,useActionState:q0,useOptimistic:function(t){var n=qn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=hh.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:nh,useCacheRefresh:function(){return qn().memoizedState=$M.bind(null,he)},useEffectEvent:function(t){var n=qn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},pg={readContext:Ln,use:Mc,useCallback:ig,useContext:Ln,useEffect:oh,useImperativeHandle:ng,useInsertionEffect:$0,useLayoutEffect:tg,useMemo:ag,useReducer:Sc,useRef:Z0,useState:function(){return Sc(ya)},useDebugValue:lh,useDeferredValue:function(t,n){var a=cn();return sg(a,He.memoizedState,t,n)},useTransition:function(){var t=Sc(ya)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:O0,useId:cg,useHostTransitionStatus:fh,useFormState:W0,useActionState:W0,useOptimistic:function(t,n){var a=cn();return H0(a,He,t,n)},useMemoCache:nh,useCacheRefresh:ug,useEffectEvent:J0},e1={readContext:Ln,use:Mc,useCallback:ig,useContext:Ln,useEffect:oh,useImperativeHandle:ng,useInsertionEffect:$0,useLayoutEffect:tg,useMemo:ag,useReducer:ah,useRef:Z0,useState:function(){return ah(ya)},useDebugValue:lh,useDeferredValue:function(t,n){var a=cn();return He===null?ch(a,t,n):sg(a,He.memoizedState,t,n)},useTransition:function(){var t=ah(ya)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:O0,useId:cg,useHostTransitionStatus:fh,useFormState:K0,useActionState:K0,useOptimistic:function(t,n){var a=cn();return He!==null?H0(a,He,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:nh,useCacheRefresh:ug,useEffectEvent:J0};function dh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var mh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=di(),c=qa(r);c.payload=n,a!=null&&(c.callback=a),n=Wa(t,c,r),n!==null&&(ni(n,t,r),jo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=di(),c=qa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Wa(t,c,r),n!==null&&(ni(n,t,r),jo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=di(),r=qa(a);r.tag=2,n!=null&&(r.callback=n),n=Wa(t,r,a),n!==null&&(ni(n,t,a),jo(n,t,a))}};function gg(t,n,a,r,c,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!Io(a,r)||!Io(c,f):!0}function vg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&mh.enqueueReplaceState(n,n.state,null)}function Vs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function _g(t){tc(t)}function xg(t){console.error(t)}function yg(t){tc(t)}function Cc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Mg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function ph(t,n,a){return a=qa(a),a.tag=3,a.payload={element:null},a.callback=function(){Cc(t,n)},a}function Sg(t){return t=qa(t),t.tag=3,t}function bg(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){Mg(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){Mg(n,a,r),typeof c!="function"&&(es===null?es=new Set([this]):es.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function n1(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Os(n,a,c,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?Yc():a.alternate===null&&ln===0&&(ln=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===dc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),$h(t,r,c)),!1;case 22:return a.flags|=65536,r===dc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),$h(t,r,c)),!1}throw Error(s(435,a.tag))}return $h(t,r,c),Yc(),!1}if(xe)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Pf&&(t=Error(s(422),{cause:r}),Ho(Mi(t,a)))):(r!==Pf&&(n=Error(s(423),{cause:r}),Ho(Mi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=Mi(r,a),c=ph(t.stateNode,r,c),jf(t,c),ln!==4&&(ln=2)),!1;var f=Error(s(520),{cause:r});if(f=Mi(f,a),sl===null?sl=[f]:sl.push(f),ln!==4&&(ln=2),n===null)return!0;r=Mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=ph(a.stateNode,r,t),jf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(es===null||!es.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=Sg(c),bg(c,t,a,r),jf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var gh=Error(s(461)),pn=!1;function xn(t,n,a,r){n.child=t===null?C0(n,null,a,r):Hs(n,t.child,a,r)}function Tg(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var E in r)E!=="ref"&&(_[E]=r[E])}else _=r;return Ps(n),r=Jf(t,n,a,_,f,c),E=$f(),t!==null&&!pn?(th(t,n,c),Ma(t,n,c)):(xe&&E&&rc(n),n.flags|=1,xn(t,n,r,c),n.child)}function Eg(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!Nf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Ag(t,n,f,r,c)):(t=ac(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Th(t,c)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Io,a(_,r)&&t.ref===n.ref)return Ma(t,n,c)}return n.flags|=1,t=pa(f,r),t.ref=n.ref,t.return=n,n.child=t}function Ag(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(Io(f,r)&&t.ref===n.ref)if(pn=!1,n.pendingProps=r=f,Th(t,c))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,Ma(t,n,c)}return vh(t,n,a,r,c)}function Cg(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Rg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&fc(n,f!==null?f.cachePool:null),f!==null?D0(n,f):Wf(),N0(n);else return r=n.lanes=536870912,Rg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(fc(n,f.cachePool),D0(n,f),Za(),n.memoizedState=null):(t!==null&&fc(n,null),Wf(),Za());return xn(t,n,c,a),n.child}function Jo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Rg(t,n,a,r,c){var f=Gf();return f=f===null?null:{parent:dn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&fc(n,null),Wf(),N0(n),t!==null&&Os(t,n,r,!0),n.childLanes=c,null}function Rc(t,n){return n=wc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function wg(t,n,a){return Hs(n,t.child,null,a),t=Rc(n,n.pendingProps),t.flags|=2,ci(n),n.memoizedState=null,t}function i1(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(r.mode==="hidden")return t=Rc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Jo(null,t);if(Kf(n),(t=Ye)?(t=e_(t,Ti),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Ki,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=h0(t),a.return=n,n.child=a,An=n,Ye=null)):t=null,t===null)throw Va(n);return n.lanes=536870912,null}return Rc(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Kf(n),c)if(n.flags&256)n.flags&=-257,n=wg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(pn||Os(t,n,a,!1),c=(a&t.childLanes)!==0,pn||c){if(Ya.current===null){if(r=Xe,r!==null&&(_=J(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Ds(t,_),ni(r,t,_),gh;Yc()}n=wg(t,n,a)}else t=f.treeContext,Ye=Ai(_.nextSibling),An=n,xe=!0,Ga=null,Ti=!1,t!==null&&p0(n,t),n=Rc(n,r),n.flags|=134221824;return n}return t=pa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Rr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function vh(t,n,a,r,c){return Ps(n),a=Jf(t,n,a,r,void 0,c),r=$f(),t!==null&&!pn?(th(t,n,c),Ma(t,n,c)):(xe&&r&&rc(n),n.flags|=1,xn(t,n,a,c),n.child)}function Dg(t,n,a,r,c,f){return Ps(n),n.updateQueue=null,a=L0(n,r,a,c),U0(t),r=$f(),t!==null&&!pn?(th(t,n,f),Ma(t,n,f)):(xe&&r&&rc(n),n.flags|=1,xn(t,n,a,f),n.child)}function Ng(t,n,a,r,c){if(Ps(n),n.stateNode===null){var f=_r,_=a.contextType;typeof _=="object"&&_!==null&&(f=Ln(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=mh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},kf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Ln(_):_r,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(dh(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&mh.enqueueReplaceState(f,f.state,null),Wo(n,r,f,c),qo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var E=n.memoizedProps,I=Vs(a,E);f.props=I;var Z=f.context,st=a.contextType;_=_r,typeof st=="object"&&st!==null&&(_=Ln(st));var vt=a.getDerivedStateFromProps;st=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,st||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||Z!==_)&&vg(n,f,r,_),ja=!1;var W=n.memoizedState;f.state=W,Wo(n,r,f,c),qo(),Z=n.memoizedState,E||W!==Z||ja?(typeof vt=="function"&&(dh(n,a,vt,r),Z=n.memoizedState),(I=ja||gg(n,a,I,r,W,Z,_))?(st||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),f.props=r,f.state=Z,f.context=_,r=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Xf(t,n),_=n.memoizedProps,st=Vs(a,_),f.props=st,vt=n.pendingProps,W=f.context,Z=a.contextType,I=_r,typeof Z=="object"&&Z!==null&&(I=Ln(Z)),E=a.getDerivedStateFromProps,(Z=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==vt||W!==I)&&vg(n,f,r,I),ja=!1,W=n.memoizedState,f.state=W,Wo(n,r,f,c),qo();var nt=n.memoizedState;_!==vt||W!==nt||ja||t!==null&&t.dependencies!==null&&cc(t.dependencies)?(typeof E=="function"&&(dh(n,a,E,r),nt=n.memoizedState),(st=ja||gg(n,a,st,r,W,nt,I)||t!==null&&t.dependencies!==null&&cc(t.dependencies))?(Z||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,nt,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,nt,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=nt),f.props=r,f.state=nt,f.context=I,r=st):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Rr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Hs(n,t.child,null,c),n.child=Hs(n,null,a,c)):xn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Ma(t,n,c),t}function Ug(t,n,a,r){return Us(),n.flags|=256,xn(t,n,a,r),n.child}var _h={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xh(t){return{baseLanes:t,cachePool:M0()}}function yh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=hi),t}function Lg(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(Pn.current&2)!==0),_&&(c=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(c?Ka(n):Za(),(t=Ye)?(t=e_(t,Ti),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Ki,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=h0(t),a.return=n,n.child=a,An=n,Ye=null)):t=null,t===null)throw Va(n);return xd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(Za(),c=n.mode,f=wc({mode:"hidden",children:f},c),r=Ns(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=xh(a),r.childLanes=yh(t,_,a),n.memoizedState=_h,Jo(null,r)):(Ka(n),Mh(n,f))}var E=t.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return a1(t,n,f,_,r,I,E,a)}return c?(Za(),c=r.fallback,f=n.mode,E=t.child,I=E.sibling,r=pa(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,I!==null?c=pa(I,c):(c=Ns(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Jo(null,r),r=n.child,c=t.child.memoizedState,c===null?c=xh(a):(f=c.cachePool,f!==null?(E=dn._currentValue,f=f.parent!==E?{parent:E,pool:E}:f):f=M0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=yh(t,_,a),n.memoizedState=_h,Jo(t.child,r)):(Ka(n),a=t.child,t=a.sibling,a=pa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function Mh(t,n){return n=wc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function wc(t,n){return t=Jn(22,t,null,n),t.lanes=0,t}function Dc(t,n,a){return Hs(n,t.child,null,a),t=Mh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function a1(t,n,a,r,c,f,_,E){if(a)return n.flags&256?(Ka(n),n.flags&=-257,Dc(t,n,E)):n.memoizedState!==null?(Za(),n.child=t.child,n.flags|=128,null):(Za(),f=c.fallback,_=n.mode,c=wc({mode:"visible",children:c.children},_),f=Ns(f,_,E,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Hs(n,t.child,null,E),c=n.child,c.memoizedState=xh(E),c.childLanes=yh(t,r,E),n.memoizedState=_h,Jo(null,c));if(Ka(n),xd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Ho({value:c,source:null,stack:null})),Dc(t,n,E)}if(pn||Os(t,n,E,!1),r=(E&t.childLanes)!==0,pn||r){if(Ya.current!==null)return Dc(t,n,E);if(r=Xe,r!==null&&(c=J(r,E),c!==0&&c!==_.retryLane))throw _.retryLane=c,Ds(t,c),ni(r,t,c),gh;return _d(f)||Yc(),Dc(t,n,E)}return _d(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ye=Ai(f.nextSibling),An=n,xe=!0,Ga=null,Ti=!1,t!==null&&p0(n,t),n=Mh(n,c.children),n.flags|=134221824,n)}function Og(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),lc(t.return,n,a)}function Pg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&vc(a)===null&&(n=t),t=t.sibling}return n}function Nc(t,n,a,r,c,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=c,_.treeForkCount=f)}function Sh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function bh(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var _=Pn.current;if(n.flags&128)return Yo(n,_),null;var E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,Yo(n,_),c==="backwards"&&t!==null?(Sh(t),xn(t,n,r,a),Sh(t)):xn(t,n,r,a),r=xe?Fo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Og(t,a,n);else if(t.tag===19)Og(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=Pg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Sh(n)),Nc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&vc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Nc(n,!0,a,null,f,r);break;case"together":Nc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Pg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Nc(n,!1,c,a,f,r)}return n.child}function zg(t,n,a){var r=n.pendingProps;return ka(n,n.type,r.value),xn(t,n,r.children,a),n.child}function Ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ts|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Os(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=pa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=pa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Th(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&cc(t)))}function s1(t,n,a){switch(n.tag){case 3:at(n,n.stateNode.containerInfo),ka(n,dn,t.memoizedState.cache),Us();break;case 27:case 5:Mt(n);break;case 4:at(n,n.stateNode.containerInfo);break;case 10:ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Kf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ka(n),n.flags|=128,null;r=Os(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Lg(t,n,a):(Ka(n),t=Ma(t,n,a),t!==null?t.sibling:null)}Ka(n);break;case 19:if(n.flags&128)return bh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Os(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return bh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Yo(n,Pn.current),r)break;return null;case 22:return n.lanes=0,Cg(t,n,a,n.pendingProps);case 24:ka(n,dn,t.memoizedState.cache)}return Ma(t,n,a)}function Ig(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!Th(t,a)&&(n.flags&128)===0)return pn=!1,s1(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,xe&&(n.flags&1048576)!==0&&m0(n,Fo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Bs(n.elementType),n.type=t,typeof t=="function")Nf(t)?(r=Vs(t,r),n.tag=1,n=Ng(null,n,t,r,a)):(n.tag=0,n=vh(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===q){n.tag=11,n=Tg(null,n,t,r,a);break t}else if(c===yt){n.tag=14,n=Eg(null,n,t,r,a);break t}else if(c===ft){n.tag=10,n.type=t,n=zg(null,n,a);break t}}throw n=Pt(t)||t,Error(s(306,n,""))}}return n;case 0:return vh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Vs(r,n.pendingProps),Ng(t,n,r,c,a);case 3:t:{if(at(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Xf(t,n),Wo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,ka(n,dn,r),r!==f.cache&&Bf(n,[dn],a,!0),qo(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Ug(t,n,r,a);break t}else if(r!==c){c=Mi(Error(s(424)),n),Ho(c),n=Ug(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ye=Ai(t.firstChild),An=n,xe=!0,Ga=null,Ti=!0,a=C0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Us(),r===c){n=Ma(t,n,a);break t}xn(t,n,r,a)}n=n.child}return n;case 26:return Rr(t,n),t===null?(a=l_(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(n.stateNode=Gv(n.type,n.pendingProps,P.current,n)):n.memoizedState=l_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Mt(n),t===null&&xe&&(r=n.stateNode=a_(n.type,n.pendingProps,P.current),An=n,Ti=!0,c=Ye,as(n.type)?(yd=c,Ye=Ai(r.firstChild)):Ye=c),xn(t,n,n.pendingProps.children,a),Rr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((c=r=Ye)&&(r=$1(r,n.type,n.pendingProps,Ti),r!==null?(n.stateNode=r,An=n,Ye=Ai(r.firstChild),Ti=!1,c=!0):c=!1),c||Va(n)),Mt(n),c=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,fd(c,f)?r=null:_!==null&&fd(c,_)&&(n.flags|=32),n.memoizedState!==null&&(c=Jf(t,n,YM,null,null,a),qr._currentValue=c),Rr(t,n),xn(t,n,r,a),n.child;case 6:return t===null&&xe&&((t=a=Ye)&&(a=tS(a,n.pendingProps,Ti),a!==null?(n.stateNode=a,An=n,Ye=null,t=!0):t=!1),t||Va(n)),null;case 13:return Lg(t,n,a);case 4:return at(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Hs(n,null,r,a):xn(t,n,r,a),n.child;case 11:return Tg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Rr(t,n),xn(t,n,r,a),n.child;case 8:return xn(t,n,n.pendingProps.children,a),n.child;case 12:return xn(t,n,n.pendingProps.children,a),n.child;case 10:return zg(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Ps(n),c=Ln(c),r=r(c),n.flags|=1,xn(t,n,r,a),n.child;case 14:return Eg(t,n,n.type,n.pendingProps,a);case 15:return Ag(t,n,n.type,n.pendingProps,a);case 19:return bh(t,n,a);case 31:return i1(t,n,a);case 22:return Cg(t,n,a,n.pendingProps);case 24:return Ps(n),r=Ln(dn),t===null?(c=Gf(),c===null&&(c=Xe,f=Ff(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},kf(n),ka(n,dn,c)):((t.lanes&a)!==0&&(Xf(t,n),Wo(n,null,null,a),qo()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ka(n,dn,r)):(r=f.cache,ka(n,dn,r),r!==c.cache&&Bf(n,[dn],a,!0))),xn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:xe&&rc(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Rr(t,n),xn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Sa(t){t.flags|=4}function Eh(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?h_(n,r):h_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(_v())t.flags|=8192;else throw Fs=dc,Vf}else t.flags&=-16777217}function Bg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!d_(n))if(_v())t.flags|=8192;else throw Fs=dc,Vf}function Uc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?kl():536870912,t.lanes|=n,Lr|=n)}function $o(t,n){if(!xe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ke(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function r1(t,n,a){var r=n.pendingProps;switch(Of(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),_a(dn),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Mr(n)?Sa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,zf())),Ke(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Sa(n),f!==null?(Ke(n),Bg(n,f)):(Ke(n),Eh(n,c,null,r,a))):f?f!==t.memoizedState?(Sa(n),Ke(n),Bg(n,f)):(Ke(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Sa(n),Ke(n),Eh(n,c,t,r,a)),null;case 27:if(pt(n),a=P.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Sa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),n.subtreeFlags&=-33554433,null}t=pe.current,Mr(n)?g0(n):(t=a_(c,r,a),n.stateNode=t,Sa(n))}return Ke(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Sa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),n.subtreeFlags&=-33554433,null}if(f=pe.current,Mr(n))g0(n);else{var _=ul(P.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(c,{is:r.is}):_.createElement(c)}}f[wt]=n,f[Ot]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(In(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Sa(n)}}return Ke(n),n.subtreeFlags&=-33554433,Eh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Sa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=P.current,Mr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=An,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[wt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Iv(t.nodeValue,a)),t||Va(n,!0)}else t=ul(t).createTextNode(r),t[wt]=n,n.stateNode=t}return Ke(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Mr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[wt]=n}else Us(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),t=!1}else a=zf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ci(n),n):(ci(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ke(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Mr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[wt]=n}else Us(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),c=!1}else c=zf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ci(n),n):(ci(n),null)}return ci(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Uc(n,n.updateQueue),Ke(n),null);case 4:return _t(),t===null&&rd(n.stateNode.containerInfo),n.flags|=67108864,Ke(n),null;case 10:return _a(n.type),Ke(n),null;case 19:if(Zf(n),r=n.memoizedState,r===null)return Ke(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)$o(r,!1);else{if(ln!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=vc(t),f!==null){for(n.flags|=128,$o(r,!1),t=f.updateQueue,n.updateQueue=t,Uc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)f0(a,t),a=a.sibling;return Yo(n,Pn.current&1|2),xe&&ga(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&j()>Xc&&(n.flags|=128,c=!0,$o(r,!1),n.lanes=4194304)}else{if(!c)if(t=vc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Uc(n,t),$o(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!xe)return Ke(n),null}else 2*j()-r.renderingStartTime>Xc&&a!==536870912&&(n.flags|=128,c=!0,$o(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=j(),t.sibling=null,f=Pn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||xe?Yo(n,f):(a=f,Ct(On,n),Ct(Pn,a),Gn===null&&(Gn=n)),xe&&ga(n,r.treeForkCount),t}return Ke(n),null;case 22:case 23:return ci(n),Yf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),a=n.updateQueue,a!==null&&Uc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Zt(Is),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),_a(dn),Ke(n),null;case 25:return null;case 30:return n.flags|=33554432,Ke(n),null}throw Error(s(156,n.tag))}function o1(t,n){switch(Of(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return _a(dn),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if(ci(n),n.alternate===null)throw Error(s(340));Us()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ci(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Us()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Zf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return _a(n.type),null;case 22:case 23:return ci(n),Yf(),t!==null&&Zt(Is),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return _a(dn),null;case 25:return null;default:return null}}function Fg(t,n){switch(Of(n),n.tag){case 3:_a(dn),_t();break;case 26:case 27:case 5:pt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&ci(n);break;case 13:ci(n);break;case 19:Zf(n);break;case 10:_a(n.type);break;case 22:case 23:ci(n),Yf(),t!==null&&Zt(Is);break;case 24:_a(dn)}}function tl(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==c)}}catch(E){Ie(n,n.return,E)}}function Qa(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var _=r.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,c=n;var I=a,Z=E;try{Z()}catch(st){Ie(c,I,st)}}}r=r.next}while(r!==f)}}catch(st){Ie(n,n.return,st)}}function Hg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{w0(n,a)}catch(r){Ie(t,t.return,r)}}}function Gg(t,n,a){a.props=Vs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ie(t,n,r)}}function Qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=da(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Yv(f)),r=c.ref;break;case 7:if(t.stateNode===null){var _=new mi(t);p(t.child,!1,Q1,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){Ie(t,n,E)}}function zn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ie(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ie(t,n,c)}else a.current=null}function Lc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)t_(t.stateNode,n[a])}function Vg(t){for(var n=t.return;n!==null&&(Ch(n)&&t_(t.stateNode,n.stateNode),!Ah(n));)n=n.return}function el(t){for(var n=t.return;n!==null&&(Ch(n)&&J1(t.stateNode,n.stateNode),!Ah(n));)n=n.return}function Ah(t){return t.tag===5||t.tag===3||t.tag===27}function Ch(t){return t&&t.tag===7&&t.stateNode!==null}function Rh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ie(t,t.return,c)}}function wh(t,n,a){try{var r=t.stateNode;L1(r,t.type,a,n),r[Ot]=n}catch(c){Ie(t,t.return,c)}}function kg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&as(t.type)||t.tag===4}function Dh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||kg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&as(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Nh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Yi)),Lc(t,r),Le=!0;else if(c!==4&&(c===27&&(Lc(t,r),r=null,as(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Nh(t,n,a,r),t=t.sibling;t!==null;)Nh(t,n,a,r),t=t.sibling}function Oc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Lc(t,r),Le=!0;else if(c!==4&&(c===27&&(Lc(t,r),r=null,as(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Oc(t,n,a,r),t=t.sibling;t!==null;)Oc(t,n,a,r),t=t.sibling}function Xg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);In(n,r,a),n[wt]=t,n[Ot]=a}catch(f){Ie(t,t.return,f)}}var Pc=!1,ui=null;function jg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Pc=!0)}var Ji=null;function qg(){var t=Ji;return Ji=null,t}var $n=0;function wr(t,n,a,r,c){return $n=0,Wg(t.child,n,a,r,c)}function Wg(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var E=md(_);r.push(E),E.view&&(f=!0)}else f||md(_).view&&(f=!0);Pc=!0,qv(_,$n===0?n:n+"_"+$n,a),$n++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Wg(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function $i(t,n){for(;t!==null;)t.tag===5?Wv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||$i(t.child,n)),t=t.sibling}function zc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(zc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ma(n.default,n.share),n!=="none"&&(wr(t,a,n,null,!1)||$i(t.child,!1))}t=t.sibling}}function Uh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=da(r,a),f=ma(r.default,a.paired?r.share:r.enter);f!=="none"?wr(t,c,f,null,!1)?(zc(t),a.paired||n||Ir(t,r.onEnter)):$i(t.child,!1):zc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Uh(t,n),t=t.sibling;else zc(t)}function Lh(t){if(ui!==null&&ui.size!==0){var n=ui;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=ma(a.default,a.share);if(f!=="none"&&(wr(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Ir(t,a.onShare)):$i(t.child,!1)),n.delete(r),n.size===0)break}}}Lh(t)}t=t.sibling}}}function Oh(t){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode),r=ui!==null?ui.get(a):void 0,c=ma(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(wr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,ui.delete(a),Ir(t,n.onShare)):Ir(t,n.onExit):$i(t.child,!1)),ui!==null&&Lh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Oh(t),t=t.sibling;else ui!==null&&Lh(t)}function Yg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode);n=ma(n.default,n.update),t.flags&=-5,n!=="none"&&wr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Yg(t);t=t.sibling}}function Ph(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,$i(t.child,!1))}Ph(t)}t=t.sibling}}function Ic(t){if(t.tag===30)t.stateNode.paired=null,$i(t.child,!1),Ph(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ic(t),t=t.sibling;else Ph(t)}function Kg(t){for(t=t.child;t!==null;)t.tag===30?$i(t.child,!1):(t.subtreeFlags&33554432)!==0&&Kg(t),t=t.sibling}function zh(t,n,a,r,c,f,_){for(var E=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(f!==null&&$n<f.length){var Z=f[$n],st=md(I);(Z.view||st.view)&&(E=!0);var vt;if(vt=(t.flags&4)===0)if(st.clip)vt=!0;else{vt=Z.rect;var W=st.rect;vt=vt.y!==W.y||vt.x!==W.x||vt.height!==W.height||vt.width!==W.width}vt&&(t.flags|=4),st.abs?st=!Z.abs:(Z=Z.rect,st=st.rect,st=Z.height!==st.height||Z.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&qv(I,$n===0?a:a+"_"+$n,c),E&&(t.flags&4)!==0||(Ji===null&&(Ji=[]),Ji.push(I,$n===0?r:r+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:zh(t,n.child,a,r,c,f,_)&&(E=!0));n=n.sibling}return E}function Zg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=da(a,r),f=ma(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;$n=0,c=zh(r,E,c,c,f,_,!1),(t.flags&4)!==0&&c&&Ir(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Zg(t);t=t.sibling}}var Cn=!1,Pe=!1,ta=!1,Ih=!1,Qg=typeof WeakSet=="function"?WeakSet:Set,Rn=null,ea=!1,nl=!1,Bc=!1,Bh=!1;function l1(t,n,a){if(t=t.containerInfo,cd=Wr,t=e0(t),Tf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var E=0,I=-1,Z=-1,st=0,vt=0,W=t,nt=null;e:for(;;){for(var Ut;W!==r||f!==0&&W.nodeType!==3||(I=E+f),W!==_||c!==0&&W.nodeType!==3||(Z=E+c),W.nodeType===3&&(E+=W.nodeValue.length),(Ut=W.firstChild)!==null;)nt=W,W=Ut;for(;;){if(W===t)break e;if(nt===r&&++st===f&&(I=E),nt===_&&++vt===c&&(Z=E),(Ut=W.nextSibling)!==null)break;W=nt,nt=W.parentNode}W=Ut}r=I===-1||Z===-1?null:{start:I,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(ud={focusedElem:t,selectionRange:r},Wr=!1,a=(a&335544064)===a,Rn=n,n=a?9270:1024;Rn!==null;){if(t=Rn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Oh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&jg(t),Fc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Oh(r),Fc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&jg(t),Fc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Rn=r):(a&&Yg(t),Fc(a))}}ui=null}function Fc(t){for(;Rn!==null;){var n=Rn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=Vs(n.type,c);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(E){Ie(n,n.return,E)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)vd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":vd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=da(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ma(c.default,c.update),c!=="none"&&wr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Rn=r;break}Rn=n.return}}function Jg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:na(t,a),r&4&&tl(5,a);break;case 1:if(na(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ie(a,a.return,_)}else{var c=Vs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ie(a,a.return,_)}}r&64&&Hg(a),r&512&&Qi(a,a.return);break;case 3:if(na(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{w0(t,n)}catch(_){Ie(a,a.return,_)}}break;case 27:n===null&&r&4&&Xg(a);case 26:case 5:na(t,a),n===null&&r&4&&Rh(a),r&512&&Qi(a,a.return);break;case 12:na(t,a);break;case 31:na(t,a),r&4&&nv(t,a);break;case 13:na(t,a),r&4&&iv(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=y1.bind(null,a),eS(t,a))));break;case 22:if(r=a.memoizedState!==null||Cn,!r){var f=n!==null&&n.memoizedState!==null||Pe;n=Cn,c=Pe,Cn=r,(Pe=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Bi(t,a,r)):na(t,a),Cn=n,Pe=c}break;case 30:na(t,a),r&512&&Qi(a,a.return);break;case 7:r&512&&Qi(a,a.return);default:na(t,a)}}function Fh(t,n){for(t=t.child;t!==null;)$g(t,n),t=t.sibling}function $g(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(I){Ie(t,t.return,I)}Hh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(I){Ie(t,t.return,I)}break;case 18:try{var E=t.stateNode;n?jv(E,!0):jv(t.stateNode,!1)}catch(I){Ie(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Fh(t,n);break;default:Fh(t,n)}}function Hh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:$g(a,r);break t;case 22:a.memoizedState===null&&Hh(a,r);break t;default:Hh(a,r)}}t=t.sibling}}function tv(t){var n=t.alternate;n!==null&&(t.alternate=null,tv(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Se(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nn=null,ti=!1;function zi(t,n,a){for(a=a.child;a!==null;)ev(t,n,a),a=a.sibling}function ev(t,n,a){if(Qe&&typeof Qe.onCommitFiberUnmount=="function")try{Qe.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Pe||zn(a,n),zi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Pe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Pe||zn(a,n),el(a);var r=nn,c=ti;as(a.type)&&(nn=a.stateNode,ti=!1),zi(t,n,a),s_(a.stateNode,a.type,a.memoizedProps),nn=r,ti=c;break;case 5:Pe||zn(a,n),el(a);case 6:if(a.tag===6&&el(a),r=nn,c=ti,nn=null,zi(t,n,a),nn=r,ti=c,nn!==null)if(ti)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),Le=!0}catch(f){Ie(a,n,f)}else try{nn.removeChild(a.stateNode),Le=!0}catch(f){Ie(a,n,f)}break;case 18:nn!==null&&(ti?(t=nn,Xv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Yr(t)):Xv(nn,a.stateNode));break;case 4:r=nn,c=ti,nn=a.stateNode.containerInfo,ti=!0,zi(t,n,a),nn=r,ti=c;break;case 0:case 11:case 14:case 15:Qa(2,a,n),Pe||Qa(4,a,n),zi(t,n,a);break;case 1:Pe||(zn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Gg(a,n,r)),zi(t,n,a);break;case 21:zi(t,n,a);break;case 22:Pe=(r=Pe)||a.memoizedState!==null,zi(t,n,a),Pe=r;break;case 30:zn(a,n),zi(t,n,a);break;case 7:Pe||zn(a,n),zi(t,n,a);break;default:zi(t,n,a)}}function nv(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Yr(t)}catch(a){Ie(n,n.return,a)}}}function iv(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Yr(t)}catch(a){Ie(n,n.return,a)}}function c1(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Qg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Qg),n;default:throw Error(s(435,t.tag))}}function Hc(t,n){var a=c1(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=M1.bind(null,t,r);r.then(c,c)}})}function Wn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],_=t,E=n,I=E;t:for(;I!==null;){switch(I.tag){case 27:if(as(I.type)){nn=I.stateNode,ti=!1;break t}break;case 5:nn=I.stateNode,ti=!1;break t;case 3:case 4:nn=I.stateNode.containerInfo,ti=!0;break t}I=I.return}if(nn===null)throw Error(s(160));ev(_,E,f),nn=null,ti=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)av(n,t,a),n=n.sibling}var Ii=null;function av(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}Wn(n,t,a),Yn(t),c&4&&(Qa(3,t,t.return),tl(3,t),Qa(5,t,t.return));break;case 1:Wn(n,t,a),Yn(t),c&512&&(Pe||r===null||zn(r,r.return)),c&64&&Cn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ii,Wn(n,t,a),Yn(t),c&512&&(Pe||r===null||zn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Cn)t.stateNode=Gv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[We]||r[wt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),In(r,n,a),r[wt]=t,Je(r),n=r;break t;case"link":if(f=f_("link","href",c).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}r=c.createElement(n),In(r,n,a),c.head.appendChild(r);break;case"meta":if(f=f_("meta","content",c).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}r=c.createElement(n),In(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[wt]=t,Je(r),n=r}t.stateNode=n}else Cn||Td(f,t.type,t.stateNode);else t.stateNode=u_(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Pe||n.parentNode.removeChild(n)):c.count--,a===null?Cn||Td(f,t.type,t.stateNode):u_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&wh(t,t.memoizedProps,r.memoizedProps);break;case 27:Wn(n,t,a),Yn(t),c&512&&(Pe||r===null||zn(r,r.return)),r!==null&&c&4&&wh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ta,ta=!1,Wn(n,t,a),ta=f,Yn(t),c&512&&(Pe||r===null||zn(r,r.return)),t.flags&32){n=t.stateNode;try{fr(n,""),Le=!0}catch(st){Ie(t,t.return,st)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,wh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Ih=!0);break;case 6:if(Wn(n,t,a),Yn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(st){Ie(t,t.return,st)}}break;case 3:if(Le=!1,eu=null,f=Ii,Ii=fl(n.containerInfo),Wn(n,t,a),Ii=f,Yn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Yr(n.containerInfo)}catch(st){Ie(t,t.return,st)}Ih&&(Ih=!1,sv(t)),Le=!1;break;case 4:c=ta,ta=Cn,r=Ep(),f=Ii,Ii=fl(t.stateNode.containerInfo),Wn(n,t,a),Yn(t),Ii=f,Le&&nl&&(Bc=!0),Le=r,ta=c;break;case 12:Wn(n,t,a),Yn(t);break;case 31:Wn(n,t,a),Yn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Hc(t,n)));break;case 13:Wn(n,t,a),Yn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(kc=j()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Hc(t,n)));break;case 22:f=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var E=Cn,I=Pe,Z=ta;Cn=E||f,ta=Z||f,Pe=I||_,Wn(n,t,a),Pe=I,ta=Z,Cn=E,Yn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||Cn||Pe||(n=_||Pe,a=Cn,r=Pe,Cn=f||Cn,Pe=n,Ja(t,2),Cn=a,Pe=r),!f&&ta||Fh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Hc(t,a))));break;case 19:Wn(n,t,a),Yn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Hc(t,n)));break;case 30:c&512&&(Pe||r===null||zn(r,r.return)),c=Ep(),f=nl,_=(a&335544064)===a,E=t.memoizedProps,nl=_&&ma(E.default,E.update)!=="none",Wn(n,t,a),Yn(t),_&&r!==null&&Le&&(t.flags|=4),nl=f,Le=c;break;case 21:break;case 7:c&512&&(Pe||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Wn(n,t,a),Yn(t)}}function Yn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(kg(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(Ch(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(Ah(c))break;c=c.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,I=Dh(t);Oc(t,I,E,_);break;case 5:var Z=a.stateNode;a.flags&32&&(fr(Z,""),a.flags&=-33);var st=Dh(t);Oc(t,st,Z,_);break;case 3:case 4:var vt=a.stateNode.containerInfo,W=Dh(t);Nh(t,W,vt,_);break;default:throw Error(s(161))}}catch(nt){Ie(t,t.return,nt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function sv(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;sv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Wr=!0,n.reset(),Wr=!1),t=t.sibling}}function Dr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)rv(n,t),n=n.sibling;else Zg(n)}function rv(t,n){var a=t.alternate;if(a===null)Uh(t,!1);else switch(t.tag){case 3:if(Bh=ea=!1,qg(),Dr(n,t),!ea&&!Bc){if(t=Ji,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Wv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Bh=!0}Ji=null;break;case 5:Dr(n,t);break;case 4:r=ea,ea=!1,Dr(n,t),ea&&(Bc=!0),ea=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Uh(t,!1):Dr(n,t));break;case 30:r=ea,c=qg(),ea=!1,Dr(n,t),ea&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=da(f,_),_=da(a.memoizedProps,_);var E=ma(f.default,f.update);E==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,$n=0,n=zh(t,a,n,_,E,f,!0),$n!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ir(t,t.memoizedProps.onUpdate),Ji=c):c!==null&&(c.push.apply(c,Ji),Ji=c),ea=(t.flags&32)!==0?!0:r;break;default:Dr(n,t)}}function na(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Jg(t,n.alternate,n),n=n.sibling}function Ja(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Qa(4,a,a.return),Ja(a,r);break;case 1:zn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Gg(a,a.return,c),Ja(a,r);break;case 27:(r&2)!==0&&s_(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||el(a),Ja(a,r);break;case 6:el(a);break;case 26:zn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Pe||c.parentNode.removeChild(c),Ja(a,r);break;case 22:a.memoizedState===null&&Ja(a,r);break;case 30:zn(a,a.return),Ja(a,r);break;case 7:zn(a,a.return);default:Ja(a,r)}t=t.sibling}}function Bi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,_=f.flags,E=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Bi(c,f,a),tl(4,f);break;case 1:if(Bi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(st){Ie(r,r.return,st)}if(r=f,c=r.updateQueue,c!==null){var I=r.stateNode;try{var Z=c.shared.hiddenCallbacks;if(Z!==null)for(c.shared.hiddenCallbacks=null,c=0;c<Z.length;c++)R0(Z[c],I)}catch(st){Ie(r,r.return,st)}}E&&_&64&&Hg(f),Qi(f,f.return);break;case 27:(a&2)!==0&&Xg(f);case 5:f.tag!==5&&f.tag!==27||Vg(f),Bi(c,f,a),E&&r===null&&_&4&&Rh(f),Qi(f,f.return);break;case 6:Vg(f);break;case 26:I=f.stateNode,f.memoizedState!==null||I===null||Cn||Td(fl(I.ownerDocument),f.type,I),Bi(c,f,a),E&&r===null&&_&4&&Rh(f),Qi(f,f.return);break;case 12:Bi(c,f,a);break;case 31:Bi(c,f,a),E&&_&4&&nv(c,f);break;case 13:Bi(c,f,a),E&&_&4&&iv(c,f);break;case 22:f.memoizedState===null&&Bi(c,f,a),Qi(f,f.return);break;case 30:Bi(c,f,a),Qi(f,f.return);break;case 7:Qi(f,f.return);default:Bi(c,f,a)}n=n.sibling}}function Gh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Go(a))}function Vh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Go(t))}function Ei(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)ov(t,n,a,r),n=n.sibling;else c&&Kg(n)}function ov(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ic(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,r),f&2048&&tl(9,n);break;case 1:Ei(t,n,a,r);break;case 3:Ei(t,n,a,r),c&&Bh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Go(f)));break;case 12:if(f&2048){Ei(t,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,E=_.id,I=_.onPostCommit;typeof I=="function"&&I(E,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Z){Ie(n,n.return,Z)}}else Ei(t,n,a,r);break;case 31:Ei(t,n,a,r);break;case 13:Ei(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,E=n.alternate,n.memoizedState!==null?(c&&E!==null&&E.memoizedState===null&&Ic(E),_._visibility&2?Ei(t,n,a,r):il(t,n)):(c&&E!==null&&E.memoizedState!==null&&Ic(n),_._visibility&2?Ei(t,n,a,r):(_._visibility|=2,Nr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Gh(E,n);break;case 24:Ei(t,n,a,r),f&2048&&Vh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&($i(f.child,!0),$i(n.child,!0))),Ei(t,n,a,r);break;default:Ei(t,n,a,r)}}function Nr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,E=a,I=r,Z=_.flags;switch(_.tag){case 0:case 11:case 15:Nr(f,_,E,I,c),tl(8,_);break;case 23:break;case 22:var st=_.stateNode;_.memoizedState!==null?st._visibility&2?Nr(f,_,E,I,c):il(f,_):(st._visibility|=2,Nr(f,_,E,I,c)),c&&Z&2048&&Gh(_.alternate,_);break;case 24:Nr(f,_,E,I,c),c&&Z&2048&&Vh(_.alternate,_);break;default:Nr(f,_,E,I,c)}n=n.sibling}}function il(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:il(a,r),c&2048&&Gh(r.alternate,r);break;case 24:il(a,r),c&2048&&Vh(r.alternate,r);break;default:il(a,r)}n=n.sibling}}var ks=8192;function Xs(t,n,a){if(t.subtreeFlags&ks)for(t=t.child;t!==null;)lv(t,n,a),t=t.sibling}function lv(t,n,a){switch(t.tag){case 26:Xs(t,n,a),t.flags&ks&&(t.memoizedState!==null?pS(a,Ii,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&p_(a,t)));break;case 5:Xs(t,n,a),t.flags&ks&&(t=t.stateNode,(n&335544128)===n&&p_(a,t));break;case 3:case 4:var r=Ii;Ii=fl(t.stateNode.containerInfo),Xs(t,n,a),Ii=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=ks,ks=16777216,Xs(t,n,a),ks=r):Xs(t,n,a));break;case 30:if((t.flags&ks)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,ui===null&&(ui=new Map),ui.set(r,c)}Xs(t,n,a);break;default:Xs(t,n,a)}}function cv(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function al(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Rn=r,fv(r,t)}cv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)uv(t),t=t.sibling}function uv(t){switch(t.tag){case 0:case 11:case 15:al(t),t.flags&2048&&Qa(9,t,t.return);break;case 3:al(t);break;case 12:al(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Gc(t)):al(t);break;default:al(t)}}function Gc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Rn=r,fv(r,t)}cv(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Qa(8,n,n.return),Gc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Gc(n));break;default:Gc(n)}t=t.sibling}}function fv(t,n){for(;Rn!==null;){var a=Rn;switch(a.tag){case 0:case 11:case 15:Qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Go(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Rn=r;else t:for(a=t;Rn!==null;){r=Rn;var c=r.sibling,f=r.return;if(tv(r),r===a){Rn=null;break t}if(c!==null){c.return=f,Rn=c;break t}Rn=f}}}var u1={getCacheForType:function(t){var n=Ln(dn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Ln(dn).controller.signal}},f1=typeof WeakMap=="function"?WeakMap:Map,Oe=0,Xe=null,be=null,Ae=0,ze=0,fi=null,$a=!1,Ur=!1,kh=!1,ba=0,ln=0,ts=0,js=0,Vc=0,hi=0,Lr=0,sl=null,ei=null,Xh=!1,kc=0,hv=0,Xc=1/0,jc=null,es=null,sn=0,Fi=null,qs=null,ia=0,jh=0,qh=null,dv=null,Or=null,Pr=null,zr=null,rl=0,qc=null;function di(){return(Oe&2)!==0&&Ae!==0?Ae&-Ae:Et.T!==null?nd():$()}function mv(){if(hi===0)if((Ae&536870912)===0||xe){var t=As;As<<=1,(As&3932160)===0&&(As=262144),hi=t}else hi=536870912;return t=On.current,t!==null&&(t.flags|=32),hi}function Ir(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Yv(da(t.memoizedProps,a))),Pr===null&&(Pr=[]),Pr.push(n.bind(null,r))}}function ni(t,n,a){(t===Xe&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(Br(t,0),ns(t,Ae,hi,!1)),Cs(t,a),((Oe&2)===0||t!==Xe)&&(t===Xe&&((Oe&2)===0&&(js|=a),ln===4&&ns(t,Ae,hi,!1)),aa(t))}function pv(t,n,a){if((Oe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||za(t,n),c=r?m1(t,n):Yh(t,n,!0),f=r;do{if(c===0){Ur&&!r&&ns(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!h1(a)){c=Yh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var E=t;c=sl;var I=E.current.memoizedState.isDehydrated;if(I&&(Br(E,_).flags|=256),_=Yh(E,_,!1),_!==2&&_!==6){if(kh&&!I){E.errorRecoveryDisabledLanes|=f,js|=f,c=4;break t}f=ei,ei=c,f!==null&&(ei===null?ei=f:ei.push.apply(ei,f))}c=_}if(f=!1,c!==2)continue}}if(c===1){Br(t,0),ns(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ns(r,n,hi,!$a);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=kc+300-j(),10<c)){if(ns(r,n,hi,!$a),ca(r,0,!0)!==0)break t;ia=n,r.timeoutHandle=dd(gv.bind(null,r,a,ei,jc,Xh,n,hi,js,Lr,$a,f,"Throttled",-0,0),c);break t}gv(r,a,ei,jc,Xh,n,hi,js,Lr,$a,f,null,-0,0)}}break}while(!0);aa(t)}function gv(t,n,a,r,c,f,_,E,I,Z,st,vt,W,nt){t.timeoutHandle=-1;var Ut=n.subtreeFlags,qt=(f&335544064)===f;if(vt=null,(qt||Ut&8192||(Ut&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Yi},ui=null,lv(n,f,vt),qt&&(Ut=vt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=ml.bind(Ut),qt.finished.then(Ut,Ut))),Ut=(f&62914560)===f?kc-j():(f&4194048)===f?hv-j():0,Ut=gS(vt,Ut),Ut!==null)){ia=f,t.cancelPendingCommit=Ut(Tv.bind(null,t,n,f,a,r,c,_,E,I,Z,st,vt,null,W,nt)),ns(t,f,_,!Z);return}Tv(t,n,f,a,r,c,_,E,I,Z,st,vt)}function h1(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!li(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ns(t,n,a,r){n=Ro(t,n),n&=~Vc,n&=~js,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Fn(c),_=1<<f;r[f]=-1,c&=~_}a!==0&&Xl(t,a,n)}function Wc(){return(Oe&6)===0?(ol(0),!1):!0}function Wh(){if(be!==null){if(ze===0)var t=be.return;else t=be,va=Ls=null,eh(t),Tr=null,Xo=0,t=be;for(;t!==null;)Fg(t.alternate,t),t=t.return;be=null}}function Br(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,z1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ia=0,Wh(),Xe=t,be=a=pa(t.current,null),Ae=n,ze=0,fi=null,$a=!1,Ur=za(t,n),kh=!1,Lr=hi=Vc=js=ts=ln=0,ei=sl=null,Xh=!1,ba=Ro(t,n),ec(),a}function vv(t,n){he=null,Et.H=Ac,n===br||n===hc?(n=T0(),ze=3):n===Vf?(n=T0(),ze=4):ze=n===gh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,fi=n,be===null&&(ln=1,Cc(t,Mi(n,t.current)))}function _v(){var t=On.current;return t===null?!0:(Ae&4194048)===Ae?Gn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Gn:!1}function xv(){var t=Et.H;return Et.H=Ac,t===null?Ac:t}function yv(){var t=Et.A;return Et.A=u1,t}function Yc(){ln=4,$a||(Ae&4194048)!==Ae&&On.current!==null||(Ur=!0),(ts&134217727)===0&&(js&134217727)===0||Xe===null||ns(Xe,Ae,hi,!1)}function Yh(t,n,a){var r=Oe;Oe|=2;var c=xv(),f=yv();(Xe!==t||Ae!==n)&&(jc=null,Br(t,n)),n=!1;var _=ln;t:do try{if(ze!==0&&be!==null){var E=be,I=fi;switch(ze){case 8:Wh(),_=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var Z=ze;if(ze=0,fi=null,Fr(t,E,I,Z),a&&Ur){_=0;break t}break;default:Z=ze,ze=0,fi=null,Fr(t,E,I,Z)}}d1(),_=ln;break}catch(st){vv(t,st)}while(!0);return n&&t.shellSuspendCounter++,va=Ls=null,Oe=r,Et.H=c,Et.A=f,be===null&&(Xe=null,Ae=0,ec()),_}function d1(){for(;be!==null;)Mv(be)}function m1(t,n){var a=Oe;Oe|=2;var r=xv(),c=yv();Xe!==t||Ae!==n?(jc=null,Xc=j()+500,Br(t,n)):Ur=za(t,n);t:do try{if(ze!==0&&be!==null){n=be;var f=fi;e:switch(ze){case 1:ze=0,fi=null,Fr(t,n,f,1);break;case 2:case 9:if(S0(f)){ze=0,fi=null,Sv(n);break}n=function(){ze!==2&&ze!==9||Xe!==t||(ze=7),aa(t)},f.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:S0(f)?(ze=0,fi=null,Sv(n)):(ze=0,fi=null,Fr(t,n,f,7));break;case 5:var _=null;switch(be.tag){case 26:_=be.memoizedState;case 5:case 27:var E=be;if(_?d_(_):E.stateNode.complete){ze=0,fi=null;var I=E.sibling;if(I!==null)be=I;else{var Z=E.return;Z!==null?(be=Z,Kc(Z)):be=null}break e}}ze=0,fi=null,Fr(t,n,f,5);break;case 6:ze=0,fi=null,Fr(t,n,f,6);break;case 8:Wh(),ln=6;break t;default:throw Error(s(462))}}p1();break}catch(st){vv(t,st)}while(!0);return va=Ls=null,Et.H=r,Et.A=c,Oe=a,be!==null?0:(Xe=null,Ae=0,ec(),ln)}function p1(){for(;be!==null&&!ue();)Mv(be)}function Mv(t){var n=Ig(t.alternate,t,ba);t.memoizedProps=t.pendingProps,n===null?Kc(t):be=n}function Sv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Dg(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=Dg(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:eh(n);var r=n;r===An&&(xe?(oc(r),r.tag===5&&r.stateNode!=null&&(Ye=r.stateNode)):(oc(r),xe=!0));default:Fg(a,n),n=be=f0(n,ba),n=Ig(a,n,ba)}t.memoizedProps=t.pendingProps,n===null?Kc(t):be=n}function Fr(t,n,a,r){va=Ls=null,eh(n),Tr=null,Xo=0;var c=n.return;try{if(n1(t,c,n,a,Ae)){ln=1,Cc(t,Mi(a,t.current)),be=null;return}}catch(f){if(c!==null)throw be=c,f;ln=1,Cc(t,Mi(a,t.current)),be=null;return}n.flags&32768?(xe||r===1?t=!0:Ur||(Ae&536870912)!==0?t=!1:($a=t=!0,(r===2||r===9||r===3||r===6)&&(r=On.current,r!==null&&r.tag===13&&(r.flags|=16384))),bv(n,t)):Kc(n)}function Kc(t){var n=t;do{if((n.flags&32768)!==0){bv(n,$a);return}t=n.return;var a=r1(n.alternate,n,ba);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);ln===0&&(ln=5)}function bv(t,n){do{var a=o1(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);ln=6,be=null}function Tv(t,n,a,r,c,f,_,E,I,Z,st,vt){t.cancelPendingCommit=null;do Zc();while(sn!==0);if((Oe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Xe&&(be=Xe=null,Ae=0),qs=n,Fi=t,ia=a,qh=c,dv=r,g1(t,n,a,_,E,I,vt)}}function g1(t,n,a,r,c,f,_){var E=n.lanes|n.childLanes;if(jh=E,E|=wf,rf(t,a,E,r,c,f),Pr=null,(a&335544064)===a?(zr=XM(t),r=10262):(zr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,S1(It,function(){return Jh(),null})):(t.callbackNode=null,t.callbackPriority=0),Pc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,c=Nt.p,Nt.p=2,f=Oe,Oe|=4;try{l1(t,n,a)}finally{Oe=f,Nt.p=c,Et.T=r}}sn=1,Pc?Or=V1(_,t.containerInfo,zr,Kh,Zh,_1,Qh,Jh,v1):(Kh(),Zh(),Qh())}function v1(t){if(sn!==0){var n=Fi.onRecoverableError;n(t,{componentStack:null})}}function _1(){sn===3&&(sn=0,rv(qs,Fi),sn=4)}function Kh(){if(sn===1){sn=0;var t=Fi,n=qs,a=ia,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var c=Nt.p;Nt.p=2;var f=Oe;Oe|=4;try{nl=Bc=!1,av(n,t,a),a=ud;var _=e0(t.containerInfo),E=a.focusedElem,I=a.selectionRange;if(_!==E&&E&&E.ownerDocument&&t0(E.ownerDocument.documentElement,E)){if(I!==null&&Tf(E)){var Z=I.start,st=I.end;if(st===void 0&&(st=Z),"selectionStart"in E)E.selectionStart=Z,E.selectionEnd=Math.min(st,E.value.length);else{var vt=E.ownerDocument||document,W=vt&&vt.defaultView||window;if(W.getSelection){var nt=W.getSelection(),Ut=E.textContent.length,qt=Math.min(I.start,Ut),de=I.end===void 0?qt:Math.min(I.end,Ut);!nt.extend&&qt>de&&(_=de,de=qt,qt=_);var K=$p(E,qt),k=$p(E,de);if(K&&k&&(nt.rangeCount!==1||nt.anchorNode!==K.node||nt.anchorOffset!==K.offset||nt.focusNode!==k.node||nt.focusOffset!==k.offset)){var tt=vt.createRange();tt.setStart(K.node,K.offset),nt.removeAllRanges(),qt>de?(nt.addRange(tt),nt.extend(k.node,k.offset)):(tt.setEnd(k.node,k.offset),nt.addRange(tt))}}}}for(vt=[],nt=E;nt=nt.parentNode;)nt.nodeType===1&&vt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<vt.length;E++){var gt=vt[E];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Wr=!!cd,ud=cd=null}finally{Oe=f,Nt.p=c,Et.T=r}}t.current=n,sn=2}}function Zh(){if(sn===2){sn=0;var t=Fi,n=qs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Et.T,Et.T=null;var r=Nt.p;Nt.p=2;var c=Oe;Oe|=4;try{Jg(t,n.alternate,n)}finally{Oe=c,Nt.p=r,Et.T=a}}sn=3}}function Qh(){if(sn===4||sn===3){sn=0;var t=Or;Or=null,ge();var n=Fi,a=qs,r=ia,c=dv,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?sn=5:(sn=0,qs=Fi=null,Ev(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(es=null),ct(r),a=a.stateNode,Qe&&typeof Qe.onCommitFiberRoot=="function")try{Qe.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Et.T,f=Nt.p,Nt.p=2,Et.T=null;try{for(var _=n.onRecoverableError,E=0;E<c.length;E++){var I=c[E];_(I.value,{componentStack:I.stack})}}finally{Et.T=a,Nt.p=f}}if(c=Pr,_=zr,zr=null,c!==null&&(Pr=null,_===null&&(_=[]),t!==null))for(I=0;I<c.length;I++)a=(0,c[I])(_),a!==void 0&&t.finished.finally(a);(ia&3)!==0&&Zc(),aa(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===qc?rl++:(rl=0,qc=n):(rl=0,qc=null),ol(0)}}function Ev(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Go(n)))}function Zc(){return Or!==null&&(Or.skipTransition(),Or=null),Kh(),Zh(),Qh(),Jh()}function Jh(){if(sn!==5)return!1;var t=Fi,n=jh;jh=0;var a=ct(ia),r=Et.T,c=Nt.p;try{Nt.p=32>a?32:a,Et.T=null,a=qh,qh=null;var f=Fi,_=ia;if(sn=0,qs=Fi=null,ia=0,(Oe&6)!==0)throw Error(s(331));var E=Oe;if(Oe|=4,uv(f.current),ov(f,f.current,_,a),Oe=E,ol(0,!1),Qe&&typeof Qe.onPostCommitFiberRoot=="function")try{Qe.onPostCommitFiberRoot(Re,f)}catch{}return!0}finally{Nt.p=c,Et.T=r,Ev(t,n)}}function Av(t,n,a){n=Mi(a,n),n=ph(t.stateNode,n,2),t=Wa(t,n,2),t!==null&&(Cs(t,2),aa(t))}function Ie(t,n,a){if(t.tag===3)Av(t,t,a);else for(;n!==null;){if(n.tag===3){Av(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(es===null||!es.has(r))){t=Mi(a,t),a=Sg(2),r=Wa(n,a,2),r!==null&&(bg(a,r,n,t),Cs(r,2),aa(r));break}}n=n.return}}function $h(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new f1;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(kh=!0,c.add(a),t=x1.bind(null,t,n,a),n.then(t,t))}function x1(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xe===t&&(Ae&a)===a&&((ln===4||ln===3&&(Ae&62914560)===Ae&&300>j()-kc)&&(Oe&2)===0?Br(t,0):Vc|=a,Lr===Ae&&(Lr=0)),aa(t)}function Cv(t,n){n===0&&(n=kl()),t=Ds(t,n),t!==null&&(Cs(t,n),aa(t))}function y1(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Cv(t,a)}function M1(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Cv(t,a)}function S1(t,n){return Vt(t,n)}var Hr=null,Gr=null,td=!1,Qc=!1,ed=!1,is=0;function aa(t){t!==Gr&&t.next===null&&(Gr===null?Hr=Gr=t:Gr=Gr.next=t),Qc=!0,td||(td=!0,T1())}function ol(t,n){if(!ed&&Qc){ed=!0;do for(var a=!1,r=Hr;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var _=r.suspendedLanes,E=r.pingedLanes;f=(1<<31-Fn(42|t)+1)-1,f&=c&~(_&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Nv(r,f))}else f=Ae,f=ca(r,r===Xe?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||za(r,f)||(a=!0,Nv(r,f));r=r.next}while(a);ed=!1}}function b1(){Rv()}function Rv(){Qc=td=!1;var t=0;is!==0&&P1()&&(t=is);for(var n=j(),a=null,r=Hr;r!==null;){var c=r.next,f=wv(r,n);f===0?(r.next=null,a===null?Hr=c:a.next=c,c===null&&(Gr=a)):(a=r,(t!==0||(f&3)!==0)&&(Qc=!0)),r=c}sn!==0&&sn!==5||ol(t),is!==0&&(is=0)}function wv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-Fn(f),E=1<<_,I=c[_];I===-1?((E&a)===0||(E&r)!==0)&&(c[_]=sf(E,n)):I<=n&&(t.expiredLanes|=E),f&=~E}if(n=Xe,a=Ae,a=ca(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ve(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||za(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ve(r),ct(a)){case 2:case 8:a=xt;break;case 32:a=It;break;case 268435456:a=fe;break;default:a=It}return r=Dv.bind(null,t),a=Vt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ve(r),t.callbackPriority=2,t.callbackNode=null,2}function Dv(t,n){if(sn!==0&&sn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Zc()&&t.callbackNode!==a)return null;var r=Ae;return r=ca(t,t===Xe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(pv(t,r,n),wv(t,j()),t.callbackNode!=null&&t.callbackNode===a?Dv.bind(null,t):null)}function Nv(t,n){if(Zc())return null;pv(t,n,!0)}function T1(){I1(function(){(Oe&6)!==0?Vt(ht,b1):Rv()})}function nd(){if(is===0){var t=zs;t===0&&(t=Es,Es<<=1,(Es&261888)===0&&(Es=256)),is=t}return is}function Uv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Wl(t)}function E1(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=Uv((c[Ot]||null).action),_=r.submitter;_&&(n=(n=_[Ot]||null)?Uv(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var E=new Ql("action","action",null,r,c);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(is!==0){var I=new FormData(c,_);uh(a,{pending:!0,data:I,method:c.method,action:f},null,I)}}else typeof f=="function"&&(E.preventDefault(),I=new FormData(c,_),uh(a,{pending:!0,data:I,method:c.method,action:f},f,I))},currentTarget:c}]})}}for(var id=0;id<Rf.length;id++){var ad=Rf[id],A1=ad.toLowerCase(),C1=ad[0].toUpperCase()+ad.slice(1);Pi(A1,"on"+C1)}Pi(a0,"onAnimationEnd"),Pi(s0,"onAnimationIteration"),Pi(r0,"onAnimationStart"),Pi("dblclick","onDoubleClick"),Pi("focusin","onFocus"),Pi("focusout","onBlur"),Pi(zM,"onTransitionRun"),Pi(IM,"onTransitionStart"),Pi(BM,"onTransitionCancel"),Pi(o0,"onTransitionEnd"),_n("onMouseEnter",["mouseout","mouseover"]),_n("onMouseLeave",["mouseout","mouseover"]),_n("onPointerEnter",["pointerout","pointerover"]),_n("onPointerLeave",["pointerout","pointerover"]),hn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),hn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),hn("onBeforeInput",["compositionend","keypress","textInput","paste"]),hn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),hn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),hn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ll="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),R1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ll));function Lv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var E=r[_],I=E.instance,Z=E.currentTarget;if(E=E.listener,I!==f&&c.isPropagationStopped())break t;f=E,c.currentTarget=Z;try{f(c)}catch(st){tc(st)}c.currentTarget=null,f=I}else for(_=0;_<r.length;_++){if(E=r[_],I=E.instance,Z=E.currentTarget,E=E.listener,I!==f&&c.isPropagationStopped())break t;f=E,c.currentTarget=Z;try{f(c)}catch(st){tc(st)}c.currentTarget=null,f=I}}}}function Te(t,n){var a=n[oe];a===void 0&&(a=n[oe]=new Set);var r=t+"__bubble";a.has(r)||(Ov(n,t,2,!1),a.add(r))}function sd(t,n,a){var r=0;n&&(r|=4),Ov(a,t,r,n)}var Jc="_reactListening"+Math.random().toString(36).slice(2);function rd(t){if(!t[Jc]){t[Jc]=!0,Ia.forEach(function(a){a!=="selectionchange"&&(R1.has(a)||sd(a,!1,t),sd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Jc]||(n[Jc]=!0,sd("selectionchange",!1,n))}}function Ov(t,n,a,r){switch(b_(n)){case 2:var c=yS;break;case 8:c=MS;break;default:c=Ad}a=c.bind(null,n,a,t),c=void 0,!mf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function od(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var E=r.stateNode.containerInfo;if(E===c)break;if(_===4)for(_=r.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===c)return;_=_.return}for(;E!==null;){if(_=Yt(E),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){r=f=_;continue t}E=E.parentNode}}r=r.return}Op(function(){var Z=f,st=hf(a),vt=[];t:{var W=l0.get(t);if(W!==void 0){var nt=Ql,Ut=t;switch(t){case"keypress":if(Kl(a)===0)break t;case"keydown":case"keyup":nt=hM;break;case"focusin":Ut="focus",nt=_f;break;case"focusout":Ut="blur",nt=_f;break;case"beforeblur":case"afterblur":nt=_f;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=Ip;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=tM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=vM;break;case a0:case s0:case r0:nt=iM;break;case o0:nt=xM;break;case"scroll":case"scrollend":nt=Jy;break;case"wheel":nt=MM;break;case"copy":case"cut":case"paste":nt=sM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=Fp;break;case"submit":nt=pM;break;case"toggle":case"beforetoggle":nt=bM}var qt=(n&4)!==0,de=!qt&&(t==="scroll"||t==="scrollend"),K=qt?W!==null?W+"Capture":null:W;qt=[];for(var k=Z,tt;k!==null;){var gt=k;if(tt=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||tt===null||K===null||(gt=Do(k,K),gt!=null&&qt.push(cl(k,gt,tt))),de)break;k=k.return}0<qt.length&&(W=new nt(W,Ut,null,a,st),vt.push({event:W,listeners:qt}))}}if((n&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",nt&&a!==ff&&(Ut=a.relatedTarget||a.fromElement)&&(Yt(Ut)||Ut[ie]))break t;(W||nt)&&(Ut=st.window===st?st:(nt=st.ownerDocument)?nt.defaultView||nt.parentWindow:window,W?(nt=a.relatedTarget||a.toElement,W=Z,nt=nt?Yt(nt):null,nt!==null&&(de=u(nt),qt=nt.tag,nt!==de||qt!==5&&qt!==27&&qt!==6)&&(nt=null)):(W=null,nt=Z),W!==nt&&(qt=Ip,gt="onMouseLeave",K="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(qt=Fp,gt="onPointerLeave",K="onPointerEnter",k="pointer"),de=W==null?Ut:Ee(W),tt=nt==null?Ut:Ee(nt),Ut=new qt(gt,k+"leave",W,a,st),Ut.target=de,Ut.relatedTarget=tt,gt=null,Yt(st)===Z&&(qt=new qt(K,k+"enter",nt,a,st),qt.target=tt,qt.relatedTarget=de,gt=qt),de=gt,qt=W&&nt?z(W,nt,w1):null,W!==null&&Pv(vt,Ut,W,qt,!1),nt!==null&&de!==null&&Pv(vt,de,nt,qt,!0)))}t:{if(W=Z?Ee(Z):window,nt=W.nodeName&&W.nodeName.toLowerCase(),nt==="select"||nt==="input"&&W.type==="file")var kt=Wp;else if(jp(W))if(Yp)kt=LM;else{kt=NM;var Ce=DM}else nt=W.nodeName,!nt||nt.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Z&&uf(Z.elementType)&&(kt=Wp):kt=UM;if(kt&&(kt=kt(t,Z))){qp(vt,kt,a,st);break t}Ce&&Ce(t,W,Z)}switch(Ce=Z?Ee(Z):window,t){case"focusin":(jp(Ce)||Ce.contentEditable==="true")&&(pr=Ce,Ef=Z,Bo=null);break;case"focusout":Bo=Ef=pr=null;break;case"mousedown":Af=!0;break;case"contextmenu":case"mouseup":case"dragend":Af=!1,n0(vt,a,st);break;case"selectionchange":if(PM)break;case"keydown":case"keyup":n0(vt,a,st)}var Qt;if(yf)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else mr?kp(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(Hp&&a.locale!=="ko"&&(mr||se!=="onCompositionStart"?se==="onCompositionEnd"&&mr&&(Qt=Pp()):(Ba=st,pf="value"in Ba?Ba.value:Ba.textContent,mr=!0)),Ce=$c(Z,se),0<Ce.length&&(se=new Bp(se,t,null,a,st),vt.push({event:se,listeners:Ce}),Qt?se.data=Qt:(Qt=Xp(a),Qt!==null&&(se.data=Qt)))),(Qt=EM?AM(t,a):CM(t,a))&&(se=$c(Z,"onBeforeInput"),0<se.length&&(Ce=new Bp("onBeforeInput","beforeinput",null,a,st),vt.push({event:Ce,listeners:se}),Ce.data=Qt)),E1(vt,t,Z,a,st)}Lv(vt,n)})}function cl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function $c(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Do(t,a),c!=null&&r.unshift(cl(t,c,f)),c=Do(t,n),c!=null&&r.push(cl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function w1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Pv(t,n,a,r,c){for(var f=n._reactName,_=[];a!==null&&a!==r;){var E=a,I=E.alternate,Z=E.stateNode;if(E=E.tag,I!==null&&I===r)break;E!==5&&E!==26&&E!==27||Z===null||(I=Z,c?(Z=Do(a,f),Z!=null&&_.unshift(cl(a,Z,I))):c||(Z=Do(a,f),Z!=null&&_.push(cl(a,Z,I)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var D1=/\r\n?/g,N1=/\u0000|\uFFFD/g;function zv(t){return(typeof t=="string"?t:""+t).replace(D1,`
`).replace(N1,"")}function Iv(t,n){return n=zv(n),zv(t)===n}function Be(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||fr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&fr(t,""+r);else return;break;case"className":ql(t,"class",r);break;case"tabIndex":ql(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":ql(t,a,r);break;case"style":Up(t,r,f);return;case"data":if(n!=="object"){ql(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Wl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",c.name,c,null),Be(t,n,"formEncType",c.formEncType,c,null),Be(t,n,"formMethod",c.formMethod,c,null),Be(t,n,"formTarget",c.formTarget,c,null)):(Be(t,n,"encType",c.encType,c,null),Be(t,n,"method",c.method,c,null),Be(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Wl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Yi);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Wl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),jl(t,"popover",r);break;case"xlinkActuate":fa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":fa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":fa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":fa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":fa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":fa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":fa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":fa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":fa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":jl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Zy.get(a)||a,jl(t,a,r);else return}Le=!0}function ld(t,n,a,r,c,f){switch(a){case"style":Up(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")fr(t,r);else if(typeof r=="number"||typeof r=="bigint")fr(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Yi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ke.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Ot]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):jl(t,a,r)}return}Le=!0}function In(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,f,_,a,null)}}c&&Be(t,n,"srcSet",a.srcSet,a,null),r&&Be(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var E=f=_=c=null,I=null,Z=null;for(r in a)if(a.hasOwnProperty(r)){var st=a[r];if(st!=null)switch(r){case"name":c=st;break;case"type":_=st;break;case"checked":I=st;break;case"defaultChecked":Z=st;break;case"value":f=st;break;case"defaultValue":E=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:Be(t,n,r,st,a,null)}}Rp(t,f,E,I,Z,_,c,!1);return;case"select":Te("invalid",t),r=_=f=null;for(c in a)if(a.hasOwnProperty(c)&&(E=a[c],E!=null))switch(c){case"value":f=E;break;case"defaultValue":_=E;break;case"multiple":r=E;default:Be(t,n,c,E,a,null)}n=f,a=_,t.multiple=!!r,n!=null?ur(t,!!r,n,!1):a!=null&&ur(t,!!r,a,!0);return;case"textarea":Te("invalid",t),f=c=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":r=E;break;case"defaultValue":c=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Be(t,n,_,E,a,null)}Dp(t,r,c,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(r=a[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(t,n,I,r,a,null)}return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<ll.length;r++)Te(ll[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(r=a[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,Z,r,a,null)}return;default:if(uf(n)){for(st in a)a.hasOwnProperty(st)&&(r=a[st],r!==void 0&&ld(t,n,st,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Be(t,n,E,r,a,null))}var U1={};function L1(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,_=null,E=null,I=null,Z=null,st=null;for(nt in a){var vt=a[nt];if(a.hasOwnProperty(nt)&&vt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":I=vt;default:r.hasOwnProperty(nt)||Be(t,n,nt,null,r,vt)}}for(var W in r){var nt=r[W];if(vt=a[W],r.hasOwnProperty(W)&&(nt!=null||vt!=null))switch(W){case"type":nt!==vt&&(Le=!0),f=nt;break;case"name":nt!==vt&&(Le=!0),c=nt;break;case"checked":nt!==vt&&(Le=!0),Z=nt;break;case"defaultChecked":nt!==vt&&(Le=!0),st=nt;break;case"value":nt!==vt&&(Le=!0),_=nt;break;case"defaultValue":nt!==vt&&(Le=!0),E=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:nt!==vt&&Be(t,n,W,nt,r,vt)}}lf(t,_,E,I,Z,st,f,c);return;case"select":nt=_=E=W=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":nt=I;default:r.hasOwnProperty(f)||Be(t,n,f,null,r,I)}for(c in r)if(f=r[c],I=a[c],r.hasOwnProperty(c)&&(f!=null||I!=null))switch(c){case"value":f!==I&&(Le=!0),W=f;break;case"defaultValue":f!==I&&(Le=!0),E=f;break;case"multiple":f!==I&&(Le=!0),_=f;default:f!==I&&Be(t,n,c,f,r,I)}n=E,a=_,r=nt,W!=null?ur(t,!!a,W,!1):!!r!=!!a&&(n!=null?ur(t,!!a,n,!0):ur(t,!!a,a?[]:"",!1));return;case"textarea":nt=W=null;for(E in a)if(c=a[E],a.hasOwnProperty(E)&&c!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Be(t,n,E,null,r,c)}for(_ in r)if(c=r[_],f=a[_],r.hasOwnProperty(_)&&(c!=null||f!=null))switch(_){case"value":c!==f&&(Le=!0),W=c;break;case"defaultValue":c!==f&&(Le=!0),nt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Be(t,n,_,c,r,f)}wp(t,W,nt);return;case"option":for(var Ut in a)if(W=a[Ut],a.hasOwnProperty(Ut)&&W!=null&&!r.hasOwnProperty(Ut))switch(Ut){case"selected":t.selected=!1;break;default:Be(t,n,Ut,null,r,W)}for(I in r)if(W=r[I],nt=a[I],r.hasOwnProperty(I)&&W!==nt&&(W!=null||nt!=null))switch(I){case"selected":W!==nt&&(Le=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Be(t,n,I,W,r,nt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in a)W=a[qt],a.hasOwnProperty(qt)&&W!=null&&!r.hasOwnProperty(qt)&&Be(t,n,qt,null,r,W);for(Z in r)if(W=r[Z],nt=a[Z],r.hasOwnProperty(Z)&&W!==nt&&(W!=null||nt!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:Be(t,n,Z,W,r,nt)}return;default:if(uf(n)){for(var de in a)W=a[de],a.hasOwnProperty(de)&&W!==void 0&&!r.hasOwnProperty(de)&&ld(t,n,de,void 0,r,W);for(st in r)W=r[st],nt=a[st],!r.hasOwnProperty(st)||W===nt||W===void 0&&nt===void 0||ld(t,n,st,W,r,nt);return}}for(var K in a)W=a[K],a.hasOwnProperty(K)&&W!=null&&!r.hasOwnProperty(K)&&Be(t,n,K,null,r,W);for(vt in r)W=r[vt],nt=a[vt],!r.hasOwnProperty(vt)||W===nt||W==null&&nt==null||Be(t,n,vt,W,r,nt)}function Bv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function O1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,_=c.initiatorType,E=c.duration;if(f&&E&&Bv(_)){for(_=0,E=c.responseEnd,r+=1;r<a.length;r++){var I=a[r],Z=I.startTime;if(Z>E)break;var st=I.transferSize,vt=I.initiatorType;st&&Bv(vt)&&(I=I.responseEnd,_+=st*(I<E?1:(E-Z)/(I-Z)))}if(--r,n+=8*(f+_)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var cd=null,ud=null;function ul(t){return t.nodeType===9?t:t.ownerDocument}function Fv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Hv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Gv(t,n,a,r){return a=ul(a).createElement(t),a[wt]=r,a[Ot]=n,In(a,t,n),Je(a),a}function fd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var hd=null;function P1(){var t=window.event;return t&&t.type==="popstate"?t===hd?!1:(hd=t,!0):(hd=null,!1)}var dd=typeof setTimeout=="function"?setTimeout:void 0,z1=typeof clearTimeout=="function"?clearTimeout:void 0,Vv=typeof Promise=="function"?Promise:void 0,kv=typeof requestAnimationFrame=="function"?requestAnimationFrame:dd,I1=typeof queueMicrotask=="function"?queueMicrotask:typeof Vv<"u"?function(t){return Vv.resolve(null).then(t).catch(B1)}:dd;function B1(t){setTimeout(function(){throw t})}function as(t){return t==="head"}function Xv(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Yr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Md(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Md(a);for(var f=a.firstChild;f;){var _=f.nextSibling,E=f.nodeName;f[We]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&Md(t.ownerDocument.body);a=c}while(a);Yr(n)}function jv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function qv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Wv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function F1(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function md(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return F1(n,a,t)}function H1(t){return t.documentElement.clientHeight}function G1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function V1(t,n,a,r,c,f,_,E,I){var Z=n.nodeType===9?n:n.ownerDocument;try{var st=Z.startViewTransition({update:function(){var W=Z.defaultView,nt=W.navigation&&W.navigation.transition,Ut=Z.fonts.status;r();var qt=[];if(Ut==="loaded"&&(H1(Z),Z.fonts.status==="loading"&&qt.push(Z.fonts.ready)),Ut=qt.length,t!==null)for(var de=t.suspenseyImages,K=0,k=0;k<de.length;k++){var tt=de[k];if(!tt.complete){var gt=tt.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<W.innerHeight&&gt.left<W.innerWidth){if(K+=m_(tt),K>nu){qt.length=Ut;break}tt=new Promise(G1.bind(tt)),qt.push(tt)}}}if(0<qt.length)return W=Promise.race([Promise.all(qt),new Promise(function(kt){return setTimeout(kt,500)})]).then(c,c),(nt?Promise.allSettled([nt.finished,W]):W).then(f,f);if(c(),nt)return nt.finished.then(f,f);f()},types:a});Z.__reactViewTransition=st;var vt=[];return st.ready.then(function(){for(var W=Z.documentElement.getAnimations({subtree:!0}),nt=0;nt<W.length;nt++){var Ut=W[nt],qt=Ut.effect,de=qt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){vt.push(Ut),Ut=qt.getKeyframes();for(var K=de=void 0,k=!0,tt=0;tt<Ut.length;tt++){var gt=Ut[tt],kt=gt.width;if(de===void 0)de=kt;else if(de!==kt){k=!1;break}if(kt=gt.height,K===void 0)K=kt;else if(K!==kt){k=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}k&&de!==void 0&&K!==void 0&&(qt.setKeyframes(Ut),k=getComputedStyle(qt.target,qt.pseudoElement),k.width!==de||k.height!==K)&&(k=Ut[0],k.width=de,k.height=K,k=Ut[Ut.length-1],k.width=de,k.height=K,qt.setKeyframes(Ut))}}_()},function(W){Z.__reactViewTransition===st&&(Z.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&I(W)}finally{r(),c(),_()}}),st.finished.finally(function(){for(var W=0;W<vt.length;W++)vt[W].cancel();Z.__reactViewTransition===st&&(Z.__reactViewTransition=null),E()}),st}catch{return r(),c(),_(),null}}function Ws(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ws.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ws.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},Ws.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Yv(t){return{name:t,group:new Ws("group",t),imagePair:new Ws("image-pair",t),old:new Ws("old",t),new:new Ws("new",t)}}function mi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}mi.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Zv(f,t,n,a)===-1){var _=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(I){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(c=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Vr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:c}),p(this._fragmentFiber.child,!1,k1,t,E,r)}this._eventListeners=f}};function k1(t,n,a,r){return M(t).addEventListener(n,a,r),!1}mi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Zv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Vr(c.optionsOrUseCapture),p(this._fragmentFiber.child,!1,X1,t,a,c),r.splice(n,1),f!==null&&f()}};function X1(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Vr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Kv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Zv(t,n,a,r){if(t.length===0)return-1;r=Kv(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Kv(f.optionsOrUseCapture)===r)return c}return-1}mi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Vr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Vr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},mi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,Qv,t,void 0,void 0)};function Qv(t,n){return t.tag===6?!1:(t=M(t),nS(t,n))}mi.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,pd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Qv(n[a],t);a--);};function pd(t,n){return n.push(t),!1}mi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=ul(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,j1,t,void 0,void 0))};function j1(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}mi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,q1,t,void 0,void 0)};function q1(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}mi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,W1,t,void 0,void 0);for(var a=n=0;a<Hi.length;a++){var r=Hi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Hi[n++]=r}Hi.length=n}};function W1(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Hi=[],gd=!1;function Y1(t,n,a){Hi.push({fragmentInstance:t,observer:n,instance:a}),gd||(gd=!0,iS(function(){gd=!1;var r=Hi;Hi=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}mi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,K1,t,void 0,void 0),t};function K1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}mi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},mi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,pd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),E=c.compareDocumentPosition(t),I=_&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Z1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Z1(t,n,a,r,c){var f=Yt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=z(a,f,H),n===null?n=!1:(p(n,!0,L,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=z(r,f,H),n===null?n=!1:(p(n,!0,w,f,r),f=y,U=y=null,n=f!==null)),n):!1}function Jv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}mi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,pd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Jv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),Jv(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function Q1(t,n){return t=M(t),$v(t,n),!1}function $v(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function t_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Vr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,E=0;E<Hi.length;E++){var I=Hi[E];(I.fragmentInstance!==n||I.observer!==f||I.instance!==t)&&(Hi[_++]=I)}Hi.length=_,f.observe(t)}),$v(t,n))}function J1(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Vr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?Y1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function vd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":vd(a),Se(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function $1(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[We])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ai(t.nextSibling),t===null)break}return null}function tS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ai(t.nextSibling),t===null))return null;return t}function e_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ai(t.nextSibling),t===null))return null;return t}function _d(t){return t.data==="$?"||t.data==="$~"}function xd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function eS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ai(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var yd=null;function n_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ai(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function i_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function nS(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function iS(t){kv(function(){kv(function(n){return t(n)})})}function a_(t,n,a){switch(n=ul(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function s_(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Be(t,n,r,null,U1,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Yi&&(t.onclick=null),Se(t)}function Md(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Se(t)}var Ci=new Map,r_=new Set;function fl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ta=Nt.d;Nt.d={f:aS,r:sS,D:rS,C:oS,L:lS,m:cS,X:fS,S:uS,M:hS};function aS(){var t=Ta.f(),n=Wc();return t||n}function sS(t){var n=en(t);n!==null&&n.tag===5&&n.type==="form"?lg(n):Ta.r(t)}var kr=typeof document>"u"?null:document;function o_(t,n,a){var r=kr;if(r&&typeof n=="string"&&n){var c=xi(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),r_.has(c)||(r_.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),In(n,"link",t),Je(n),r.head.appendChild(n)))}}function rS(t){Ta.D(t),o_("dns-prefetch",t,null)}function oS(t,n){Ta.C(t,n),o_("preconnect",t,n)}function lS(t,n,a){Ta.L(t,n,a);var r=kr;if(r&&t&&n){var c='link[rel="preload"][as="'+xi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+xi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+xi(a.imageSizes)+'"]')):c+='[href="'+xi(t)+'"]';var f=c;switch(n){case"style":f=Xr(t);break;case"script":f=jr(t)}if(!(Ci.has(f)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ci.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(hl(f))||n==="script"&&r.querySelector(dl(f))))){var _=r.createElement("link");In(_,"link",t),n==="style"&&(_[Ve]=!0,_.onload=_.onerror=function(){Hn(_)}),Je(_),r.head.appendChild(_)}}}function cS(t,n){Ta.m(t,n);var a=kr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+xi(r)+'"][href="'+xi(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=jr(t)}if(!Ci.has(f)&&(t=O({rel:"modulepreload",href:t},n),Ci.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(dl(f)))return}r=a.createElement("link"),In(r,"link",t),Je(r),a.head.appendChild(r)}}}function uS(t,n,a){Ta.S(t,n,a);var r=kr;if(r&&t){var c=En(r).hoistableStyles,f=Xr(t);n=n||"default";var _=c.get(f);if(!_){var E={loading:0,preload:null};if(_=r.querySelector(hl(f)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ci.get(f))&&Sd(t,a);var I=_=r.createElement("link");Je(I),In(I,"link",t),I._p=new Promise(function(Z,st){I.onload=Z,I.onerror=st}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,tu(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:E},c.set(f,_)}}}function fS(t,n){Ta.X(t,n);var a=kr;if(a&&t){var r=En(a).hoistableScripts,c=jr(t),f=r.get(c);f||(f=a.querySelector(dl(c)),f||(t=O({src:t,async:!0},n),(n=Ci.get(c))&&bd(t,n),f=a.createElement("script"),Je(f),In(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function hS(t,n){Ta.M(t,n);var a=kr;if(a&&t){var r=En(a).hoistableScripts,c=jr(t),f=r.get(c);f||(f=a.querySelector(dl(c)),f||(t=O({src:t,async:!0,type:"module"},n),(n=Ci.get(c))&&bd(t,n),f=a.createElement("script"),Je(f),In(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function l_(t,n,a,r){var c=(c=P.current)?fl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Xr(a.href),n=En(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Xr(a.href);var f=En(c).hoistableStyles,_=f.get(t);if(_||(c=c.ownerDocument||c,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=c.querySelector(hl(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Ci.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ci.set(t,f)),dS(c,t,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=jr(a),n=En(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Xr(t){return'href="'+xi(t)+'"'}function hl(t){return'link[rel="stylesheet"]['+t+"]"}function c_(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function dS(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=Hn.bind(null,n),In(n,"link",a),Je(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function jr(t){return'[src="'+xi(t)+'"]'}function dl(t){return"script[async]"+t}function u_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+xi(a.href)+'"]');if(r)return n.instance=r,Je(r),r;var c=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Je(r),In(r,"style",c),tu(r,a.precedence,t),n.instance=r;case"stylesheet":c=Xr(a.href);var f=t.querySelector(hl(c));if(f)return n.state.loading|=4,n.instance=f,Je(f),f;r=c_(a),(c=Ci.get(c))&&Sd(r,c),f=(t.ownerDocument||t).createElement("link"),Je(f);var _=f;return _._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),In(f,"link",r),n.state.loading|=4,tu(f,a.precedence,t),n.instance=f;case"script":return f=jr(a.src),(c=t.querySelector(dl(f)))?(n.instance=c,Je(c),c):(r=a,(c=Ci.get(f))&&(r=O({},a),bd(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Je(c),In(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,tu(r,a.precedence,t));return n.instance}function tu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,_=0;_<r.length;_++){var E=r[_];if(E.dataset.precedence===n)f=E;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function bd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var eu=null;function f_(t,n,a){if(eu===null){var r=new Map,c=eu=new Map;c.set(a,r)}else c=eu,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[We]||f[wt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var E=r.get(_);E?E.push(f):r.set(_,[f])}}return r}function Td(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function mS(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function h_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function d_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function m_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function p_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=m_(n),t.suspenseyImages.push(n)),t=vS.bind(t),n.decode().then(t,t))}function pS(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Xr(r.href),f=n.querySelector(hl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ml.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Je(f);return}f=n.ownerDocument||n,r=c_(r),(c=Ci.get(c))&&Sd(r,c),f=f.createElement("link"),Je(f);var _=f;_._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),In(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ml.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var nu=0;function gS(t,n){return t.stylesheets&&t.count===0&&au(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&au(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&nu===0&&(nu=62500*O1());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&au(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>nu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function g_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)au(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ml(){this.count--,g_(this)}function vS(){this.imgCount--,g_(this)}var iu=null;function au(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,iu=new Map,n.forEach(_S,t),iu=null,ml.call(t))}function _S(t,n){if(!(n.state.loading&4)){var a=iu.get(t);if(a)var r=a.get(null);else{a=new Map,iu.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var _=c[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}c=n.instance,_=c.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,c),a.set(_,c),this.count++,r=ml.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var qr={$$typeof:ft,Provider:null,Consumer:null,_currentValue:ne,_currentValue2:ne,_threadCount:0};function xS(t,n,a,r,c,f,_,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=wo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wo(0),this.hiddenUpdates=wo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function v_(t,n,a,r,c,f,_,E,I,Z,st,vt){return t=new xS(t,n,a,_,I,Z,st,vt,E),n=1,f===!0&&(n|=24),f=Jn(3,null,null,n),t.current=f,f.stateNode=t,n=Ff(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},kf(f),t}function __(t){return t?(t=_r,t):_r}function x_(t,n,a,r,c,f){c=__(c),r.context===null?r.context=c:r.pendingContext=c,r=qa(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Wa(t,r,n),a!==null&&(ni(a,t,n),jo(a,t,n))}function y_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Ed(t,n){y_(t,n),(t=t.alternate)&&y_(t,n)}function M_(t){if(t.tag===13||t.tag===31){var n=Ds(t,67108864);n!==null&&ni(n,t,67108864),Ed(t,67108864)}}function S_(t){if(t.tag===13||t.tag===31){var n=di();n=ot(n);var a=Ds(t,n);a!==null&&ni(a,t,n),Ed(t,n)}}var Wr=!0;function yS(t,n,a,r){var c=Et.T;Et.T=null;var f=Nt.p;try{Nt.p=2,Ad(t,n,a,r)}finally{Nt.p=f,Et.T=c}}function MS(t,n,a,r){var c=Et.T;Et.T=null;var f=Nt.p;try{Nt.p=8,Ad(t,n,a,r)}finally{Nt.p=f,Et.T=c}}function Ad(t,n,a,r){if(Wr){var c=Cd(r);if(c===null)od(t,n,r,su,a),T_(t,r);else if(bS(c,t,n,a,r))r.stopPropagation();else if(T_(t,r),n&4&&-1<SS.indexOf(t)){for(;c!==null;){var f=en(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Wi(f.pendingLanes);if(_!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var I=1<<31-Fn(_);E.entanglements[1]|=I,_&=~I}aa(f),(Oe&6)===0&&(Xc=j()+500,ol(0))}}break;case 31:case 13:E=Ds(f,2),E!==null&&ni(E,f,2),Wc(),Ed(f,2)}if(f=Cd(r),f===null&&od(t,n,r,su,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else od(t,n,r,null,a)}}function Cd(t){return t=hf(t),Rd(t)}var su=null;function Rd(t){if(su=null,t=Yt(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return su=t,null}function b_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Bt()){case ht:return 2;case xt:return 8;case It:case Ft:return 32;case fe:return 268435456;default:return 32}default:return 32}}var wd=!1,ss=null,rs=null,os=null,pl=new Map,gl=new Map,ls=[],SS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function T_(t,n){switch(t){case"focusin":case"focusout":ss=null;break;case"dragenter":case"dragleave":rs=null;break;case"mouseover":case"mouseout":os=null;break;case"pointerover":case"pointerout":pl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":gl.delete(n.pointerId)}}function vl(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=en(n),n!==null&&M_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function bS(t,n,a,r,c){switch(n){case"focusin":return ss=vl(ss,t,n,a,r,c),!0;case"dragenter":return rs=vl(rs,t,n,a,r,c),!0;case"mouseover":return os=vl(os,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return pl.set(f,vl(pl.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,gl.set(f,vl(gl.get(f)||null,t,n,a,r,c)),!0}return!1}function E_(t){var n=Yt(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,At(t.priority,function(){S_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,At(t.priority,function(){S_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ru(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);ff=r,a.target.dispatchEvent(r),ff=null}else return n=en(a),n!==null&&M_(n),t.blockedOn=a,!1;n.shift()}return!0}function A_(t,n,a){ru(t)&&a.delete(n)}function TS(){wd=!1,ss!==null&&ru(ss)&&(ss=null),rs!==null&&ru(rs)&&(rs=null),os!==null&&ru(os)&&(os=null),pl.forEach(A_),gl.forEach(A_)}function ou(t,n){t.blockedOn===n&&(t.blockedOn=null,wd||(wd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,TS)))}var lu=null;function C_(t){lu!==t&&(lu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){lu===t&&(lu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(Rd(r||a)===null)continue;break}var f=en(a);f!==null&&(t.splice(n,3),n-=3,uh(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Yr(t){function n(I){return ou(I,t)}ss!==null&&ou(ss,t),rs!==null&&ou(rs,t),os!==null&&ou(os,t),pl.forEach(n),gl.forEach(n);for(var a=0;a<ls.length;a++){var r=ls[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ls.length&&(a=ls[0],a.blockedOn===null);)E_(a),a.blockedOn===null&&ls.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],_=c[Ot]||null;if(typeof f=="function")_||C_(a);else if(_){var E=null;if(f&&f.hasAttribute("formAction")){if(c=f,_=f[Ot]||null)E=_.formAction;else if(Rd(c)!==null)continue}else E=_.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),C_(a)}}}function R_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return c=_})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Dd(t){this._internalRoot=t}cu.prototype.render=Dd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=di();x_(a,r,t,n,null,null)},cu.prototype.unmount=Dd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;x_(t.current,2,null,t,null,null),Wc(),n[ie]=null}};function cu(t){this._internalRoot=t}cu.prototype.unstable_scheduleHydration=function(t){if(t){var n=$();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ls.length&&n!==0&&n<ls[a].priority;a++);ls.splice(a,0,t),a===0&&E_(t)}};var w_=e.version;if(w_!=="19.3.1")throw Error(s(527,w_,"19.3.1"));Nt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var ES={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uu.isDisabled&&uu.supportsFiber)try{Re=uu.inject(ES),Qe=uu}catch{}}return xl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=_g,f=xg,_=yg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=v_(t,1,!1,null,null,a,r,null,c,f,_,R_),t[ie]=n.current,rd(t),new Dd(n)},xl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=_g,_=xg,E=yg,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=v_(t,1,!0,n,a??null,r,c,I,f,_,E,R_),n.context=__(null),a=n.current,r=di(),r=ot(r),c=qa(r),c.callback=null,Wa(a,c,r),a=r,n.current.lanes=a,Cs(n,a),aa(n),t[ie]=n.current,rd(t),new cu(n)},xl.version="19.3.1",xl}var F_;function IS(){if(F_)return Ld.exports;F_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ld.exports=zS(),Ld.exports}var BS=IS();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FS=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),HS=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),H_=o=>{const e=HS(o);return e.charAt(0).toUpperCase()+e.slice(1)},ny=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),GS=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var VS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=je.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:h,...d},m)=>je.createElement("svg",{ref:m,...VS,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:ny("lucide",l),...!u&&!GS(d)&&{"aria-hidden":"true"},...d},[...h.map(([g,v])=>je.createElement(g,v)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fn=(o,e)=>{const i=je.forwardRef(({className:s,...l},u)=>je.createElement(kS,{ref:u,iconNode:e,className:ny(`lucide-${FS(H_(o))}`,`lucide-${o}`,s),...l}));return i.displayName=H_(o),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],G_=fn("activity",XS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],qS=fn("camera",jS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],iy=fn("chevron-left",WS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],ay=fn("chevron-right",YS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],ZS=fn("crosshair",KS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],JS=fn("eye-off",QS);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],tb=fn("eye",$S);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],Id=fn("flame",eb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],ib=fn("globe",nb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],sb=fn("pause",ab);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],ob=fn("play",rb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],cb=fn("rotate-ccw",lb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]],fb=fn("sliders-vertical",ub);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"m10 20-1.25-2.5L6 18",key:"18frcb"}],["path",{d:"M10 4 8.75 6.5 6 6",key:"7mghy3"}],["path",{d:"m14 20 1.25-2.5L18 18",key:"1chtki"}],["path",{d:"m14 4 1.25 2.5L18 6",key:"1b4wsy"}],["path",{d:"m17 21-3-6h-4",key:"15hhxa"}],["path",{d:"m17 3-3 6 1.5 3",key:"11697g"}],["path",{d:"M2 12h6.5L10 9",key:"kv9z4n"}],["path",{d:"m20 10-1.5 2 1.5 2",key:"1swlpi"}],["path",{d:"M22 12h-6.5L14 15",key:"1mxi28"}],["path",{d:"m4 10 1.5 2L4 14",key:"k9enpj"}],["path",{d:"m7 21 3-6-1.5-3",key:"j8hb9u"}],["path",{d:"m7 3 3 6h4",key:"1otusx"}]],db=fn("snowflake",hb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],pb=fn("sparkles",mb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],vb=fn("triangle-alert",gb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],xb=fn("video",_b);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Mb=fn("volume-2",yb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],bb=fn("volume-x",Sb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],Eb=fn("waves",Tb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],V_=fn("zap",Ab),Cb=[{id:"orbital",label:"Orbital Free"},{id:"chase",label:"Chase Cam"},{id:"groundZero",label:"Ground Zero"},{id:"antipode",label:"Antipode"}],Rb=[.05,.25,1,4,10],wb=({hud:o,onCameraMode:e,onTimeScale:i,onTogglePause:s,onQualityTier:l,onToggleRecording:u,onToggleMute:h,onHideHud:d})=>X.jsxs("footer",{className:"fixed bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-wrap items-center gap-2.5 rounded-2xl border border-slate-700/50 bg-slate-950/78 px-3.5 py-2 shadow-2xl shadow-black/70 backdrop-blur-xl",children:[X.jsxs("div",{className:"flex items-center gap-1 border-r border-slate-800 pr-2.5",children:[X.jsx(qS,{className:"mr-1 h-3.5 w-3.5 text-sky-400"}),Cb.map(m=>X.jsx("button",{onClick:()=>e(m.id),className:`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${o.cameraMode===m.id?"bg-sky-500/25 text-sky-200 ring-1 ring-sky-400/60":"text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"}`,children:m.label},m.id))]}),X.jsxs("div",{className:"flex items-center gap-2 border-r border-slate-800 pr-2.5",children:[X.jsx("button",{onClick:s,className:"flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/80 text-slate-200 transition hover:border-sky-400/60 hover:text-sky-300",title:o.paused?"Resume Simulation":"Pause Simulation",children:o.paused?X.jsx(ob,{className:"h-3.5 w-3.5"}):X.jsx(sb,{className:"h-3.5 w-3.5"})}),X.jsxs("div",{className:"flex items-center gap-1.5",children:[X.jsx("input",{type:"range",min:.02,max:10,step:.01,value:o.timeScale,onChange:m=>i(Number(m.target.value)),className:"tf-slider w-20",title:"Time Dilation (0.02x - 10x)"}),X.jsxs("span",{className:"w-11 font-mono text-[11px] font-semibold text-amber-300",children:[o.timeScale<1?o.timeScale.toFixed(2):o.timeScale.toFixed(1),"x"]})]}),X.jsx("div",{className:"hidden items-center gap-0.5 lg:flex",children:Rb.map(m=>X.jsxs("button",{onClick:()=>i(m),className:`rounded px-1.5 py-0.5 font-mono text-[10px] transition ${Math.abs(o.timeScale-m)<.02?"bg-amber-500/20 text-amber-300":"text-slate-500 hover:text-slate-200"}`,children:[m,"x"]},m))})]}),X.jsxs("div",{className:"flex items-center gap-1.5 border-r border-slate-800 pr-2.5",children:[X.jsx(fb,{className:"h-3.5 w-3.5 text-slate-400"}),X.jsxs("select",{value:o.qualityTier,onChange:m=>l(m.target.value),"aria-label":"Quality Tier",className:"rounded-lg border border-slate-700/70 bg-slate-900/90 px-2 py-1 text-[11px] font-medium text-slate-200 outline-none focus:border-sky-400",children:[X.jsx("option",{value:"balanced",children:"Balanced"}),X.jsx("option",{value:"high",children:"High"}),X.jsx("option",{value:"ultra",children:"Ultra Cinematic"})]}),X.jsxs("span",{className:"font-mono text-[11px] text-emerald-400",children:[o.fps," FPS"]})]}),X.jsxs("div",{className:"flex items-center gap-1.5",children:[X.jsxs("button",{onClick:u,title:"Deterministic 60 FPS Video Capture (R)",className:`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${o.isRecording?"border-red-500/80 bg-red-500/25 text-red-200 animate-pulse":"border-slate-700/70 bg-slate-900/80 text-slate-300 hover:border-red-400/60 hover:text-red-300"}`,children:[X.jsx(xb,{className:"h-3.5 w-3.5"}),X.jsx("span",{children:o.isRecording?`REC ${o.recordingSeconds.toFixed(1)}s`:"REC 60FPS"})]}),X.jsx("button",{onClick:h,title:o.muted?"Unmute Procedural Audio":"Mute Audio",className:"flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/80 text-slate-300 transition hover:border-sky-400/60 hover:text-sky-300",children:o.muted?X.jsx(bb,{className:"h-3.5 w-3.5 text-slate-500"}):X.jsx(Mb,{className:"h-3.5 w-3.5 text-sky-300"})}),X.jsxs("button",{onClick:d,title:"Hide HUD (Press H to toggle)",className:"flex h-7 items-center gap-1 rounded-lg border border-slate-700/70 bg-slate-900/80 px-2 text-[11px] text-slate-300 transition hover:border-slate-500 hover:text-white",children:[X.jsx(JS,{className:"h-3.5 w-3.5"}),X.jsx("span",{className:"font-mono text-[10px]",children:"H"})]})]})]}),mo={earth:{id:"earth",name:"Earth (Terra)",subtitle:"Nitrogen-oxygen biosphere · 71% liquid hydrosphere",radiusKm:6371,massKg:59722e20,surfaceGravity:9.80665,escapeVelocityKms:11.186,hasOcean:!0,oceanLevel:.02,atmosphereDensity:1,atmosphereScaleHeightKm:8.5,atmosphereColor:[.22,.56,1],sunsetColor:[1,.42,.14],ambientTempK:288,hasCityLights:!0,hasClouds:!0,hasIceCaps:!0,crustStrengthMPa:120,rotationSpeed:.012},mars:{id:"mars",name:"Mars (Ares)",subtitle:"Thin CO₂ atmosphere · Iron-oxide regolith & canyons",radiusKm:3389.5,massKg:64171e19,surfaceGravity:3.72076,escapeVelocityKms:5.027,hasOcean:!1,oceanLevel:-1,atmosphereDensity:.06,atmosphereScaleHeightKm:11.1,atmosphereColor:[.85,.46,.28],sunsetColor:[.45,.62,.88],ambientTempK:210,hasCityLights:!1,hasClouds:!1,hasIceCaps:!0,crustStrengthMPa:140,rotationSpeed:.011},moon:{id:"moon",name:"Luna (Moon)",subtitle:"Airless silicate crust · Mare basins & high ejecta arcs",radiusKm:1737.4,massKg:7342e19,surfaceGravity:1.622,escapeVelocityKms:2.38,hasOcean:!1,oceanLevel:-1,atmosphereDensity:0,atmosphereScaleHeightKm:0,atmosphereColor:[0,0,0],sunsetColor:[0,0,0],ambientTempK:250,hasCityLights:!1,hasClouds:!1,hasIceCaps:!1,crustStrengthMPa:95,rotationSpeed:.004},lava:{id:"lava",name:"Mustafar-IX (Lava)",subtitle:"Tidal-heated exoplanet · Magma oceans & superheated haze",radiusKm:7120,massKg:81e23,surfaceGravity:10.65,escapeVelocityKms:12.3,hasOcean:!1,oceanLevel:-.05,atmosphereDensity:.65,atmosphereScaleHeightKm:14,atmosphereColor:[1,.34,.12],sunsetColor:[1,.72,.25],ambientTempK:920,hasCityLights:!1,hasClouds:!1,hasIceCaps:!1,crustStrengthMPa:75,rotationSpeed:.018}},Al={ice:{id:"ice",name:"Porous Ice Comet",densityKgM3:600,tensileStrengthMPa:.4,color:"#9fd8ff",emissiveColor:"#38bdf8",albedo:.45},stony:{id:"stony",name:"Stony Chondrite",densityKgM3:3e3,tensileStrengthMPa:15,color:"#8c7d70",emissiveColor:"#f97316",albedo:.16},iron:{id:"iron",name:"Dense Iron-Nickel",densityKgM3:7870,tensileStrengthMPa:120,color:"#94a3b8",emissiveColor:"#fb923c",albedo:.28},neutron:{id:"neutron",name:"Exotic Neutron Fragment",densityKgM3:45e7,tensileStrengthMPa:5e6,color:"#e0f2fe",emissiveColor:"#60a5fa",albedo:.9}},gs=[{id:"chicxulub",name:"Chicxulub 66 MYA",description:"10 km carbonaceous impactor striking shallow Gulf ocean at 20 km/s",planetId:"earth",diameterMeters:1e4,compositionId:"stony",velocityKms:20,entryAngleDeg:60,targetLat:13.66,targetLon:-14.38},{id:"apophis",name:"Apophis Direct Hit",description:"370 m dense stony-iron asteroid impacting Western Europe",planetId:"earth",diameterMeters:370,compositionId:"iron",velocityKms:17.5,entryAngleDeg:45,targetLat:48.8,targetLon:2.3},{id:"tunguska",name:"Tunguska Airburst",description:"65 m porous stony bolide detonating in the upper troposphere",planetId:"earth",diameterMeters:65,compositionId:"ice",velocityKms:19,entryAngleDeg:35,targetLat:60.9,targetLon:101.9},{id:"grazing",name:"Oblique Grazing Strike",description:"85 km iron core skimming Pacific at 18° with massive downrange ejecta fan",planetId:"earth",diameterMeters:85e3,compositionId:"iron",velocityKms:42,entryAngleDeg:18,targetLat:12,targetLon:-145},{id:"theia",name:"Theia Planet-Killer",description:"2,800 km protoplanet collision exceeding Earth gravitational binding energy",planetId:"earth",diameterMeters:28e5,compositionId:"stony",velocityKms:24,entryAngleDeg:42,targetLat:-8,targetLon:-35}],Db=Math.fround;function Nb(o,e,i){return[o-Math.floor(o*(1/289))*289,e-Math.floor(e*(1/289))*289,i-Math.floor(i*(1/289))*289]}function Ub(o,e,i,s){return[o-Math.floor(o*(1/289))*289,e-Math.floor(e*(1/289))*289,i-Math.floor(i*(1/289))*289,s-Math.floor(s*(1/289))*289]}function Bd(o,e,i,s){return Ub((o*34+1)*o,(e*34+1)*e,(i*34+1)*i,(s*34+1)*s)}function Lb(o,e,i){const s=.16666666666666666,l=1/3,u=(o+e+i)*l,h=Math.floor(o+u),d=Math.floor(e+u),m=Math.floor(i+u),g=(h+d+m)*s,v=o-h+g,p=e-d+g,x=i-m+g,S=p<=v?1:0,b=x<=p?1:0,C=v<=x?1:0,M=1-S,y=1-b,U=1-C,L=Math.min(S,U),w=Math.min(b,M),H=Math.min(C,y),z=Math.max(S,U),O=Math.max(b,M),B=Math.max(C,y),A=v-L+s,T=p-w+s,F=x-H+s,et=v-z+l,it=p-O+l,dt=x-B+l,ft=v-.5,q=p-.5,rt=x-.5,[Q,yt,St]=Nb(h,d,m),Ht=Bd(St,St+H,St+B,St+1),te=Bd(Ht[0]+yt,Ht[1]+yt+w,Ht[2]+yt+O,Ht[3]+yt+1),le=Bd(te[0]+Q,te[1]+Q+L,te[2]+Q+z,te[3]+Q+1),N=.142857142857,Y=N*2-1,mt=N*.5-0,lt=N*1-1,Tt=[le[0]-49*Math.floor(le[0]*lt*lt),le[1]-49*Math.floor(le[1]*lt*lt),le[2]-49*Math.floor(le[2]*lt*lt),le[3]-49*Math.floor(le[3]*lt*lt)],Pt=[Math.floor(Tt[0]*lt),Math.floor(Tt[1]*lt),Math.floor(Tt[2]*lt),Math.floor(Tt[3]*lt)],Rt=[Math.floor(Tt[0]-7*Pt[0]),Math.floor(Tt[1]-7*Pt[1]),Math.floor(Tt[2]-7*Pt[2]),Math.floor(Tt[3]-7*Pt[3])],Et=[Pt[0]*Y+mt,Pt[1]*Y+mt,Pt[2]*Y+mt,Pt[3]*Y+mt],Nt=[Rt[0]*Y+mt,Rt[1]*Y+mt,Rt[2]*Y+mt,Rt[3]*Y+mt],ne=[1-Math.abs(Et[0])-Math.abs(Nt[0]),1-Math.abs(Et[1])-Math.abs(Nt[1]),1-Math.abs(Et[2])-Math.abs(Nt[2]),1-Math.abs(Et[3])-Math.abs(Nt[3])],G=[Et[0],Et[1],Nt[0],Nt[1]],Ze=[Et[2],Et[3],Nt[2],Nt[3]],re=G.map(ge=>Math.floor(ge)*2+1),Zt=Ze.map(ge=>Math.floor(ge)*2+1),Ct=ne.map(ge=>ge<0?-1:0),pe=[G[0]+re[0]*Ct[0],G[2]+re[2]*Ct[0],G[1]+re[1]*Ct[1],G[3]+re[3]*Ct[1]],Xt=[Ze[0]+Zt[0]*Ct[2],Ze[2]+Zt[2]*Ct[2],Ze[1]+Zt[1]*Ct[3],Ze[3]+Zt[3]*Ct[3]],P=[pe[0],pe[1],ne[0]],R=[pe[2],pe[3],ne[1]],at=[Xt[0],Xt[1],ne[2]],_t=[Xt[2],Xt[3],ne[3]],Mt=ge=>1.79284291400159-.85373472095314*(ge[0]*ge[0]+ge[1]*ge[1]+ge[2]*ge[2]),pt=Mt(P),jt=Mt(R),Lt=Mt(at),Wt=Mt(_t),Jt=Math.max(.6-(v*v+p*p+x*x),0),bt=Math.max(.6-(A*A+T*T+F*F),0),Gt=Math.max(.6-(et*et+it*it+dt*dt),0),$t=Math.max(.6-(ft*ft+q*q+rt*rt),0),ae=P[0]*pt*v+P[1]*pt*p+P[2]*pt*x,Vt=R[0]*jt*A+R[1]*jt*T+R[2]*jt*F,ve=at[0]*Lt*et+at[1]*Lt*it+at[2]*Lt*dt,ue=_t[0]*Wt*ft+_t[1]*Wt*q+_t[2]*Wt*rt;return Db(42*(Jt*Jt*Jt*Jt*ae+bt*bt*bt*bt*Vt+Gt*Gt*Gt*Gt*ve+$t*$t*$t*$t*ue))}function fu(o,e,i,s){let l=0,u=.5,h=1;for(let d=0;d<s;d++)l+=u*Lb(o*h,e*h,i*h),h*=2.03,u*=.5;return l}function er(o,e){const i=o*Math.PI/180,s=e*Math.PI/180,l=Math.cos(i);return[l*Math.cos(s),Math.sin(i),l*Math.sin(s)]}function k_(o,e,i){const s=Math.hypot(o,e,i)||1,l=Math.max(-1,Math.min(1,e/s)),u=Math.asin(l)*180/Math.PI,h=Math.atan2(i/s,o/s)*180/Math.PI;return{lat:u,lon:h}}function sy(o,e,i){const[s,l,u]=er(o,e),h=Math.abs(l),d=fu(s*2.1+1.7,l*2.1+9.2,u*2.1+3.4,3),m=fu(s*2.1+8.3,l*2.1+2.8,u*2.1+5.1,3),g=fu(s*2.1+4.1,l*2.1+6.5,u*2.1+1.2,3),v=fu(s*1.85+d*.28,l*1.85+m*.28,u*1.85+g*.28,5);return i.id==="moon"?v<0?"BASALT":"REGOLITH":i.id==="mars"?i.hasIceCaps&&h>.85?"ICE CAP":v>.15?"HIGHLAND":"REGOLITH":i.id==="lava"?"BASALT":i.hasIceCaps&&h>.83?"ICE CAP":i.hasOcean&&v<i.oceanLevel?"OCEAN":v>.26?"HIGHLAND":"CONTINENT"}function ry(o,e){const i=o>=0?"N":"S",s=e>=0?"E":"W";return`${Math.abs(o).toFixed(2)}°${i}, ${Math.abs(e).toFixed(2)}°${s}`}const Ku=Math.log10(50),oy=Math.log10(3e6);function Ob(o){const e=Math.max(50,Math.min(3e6,o));return(Math.log10(e)-Ku)/(oy-Ku)*1e3}function Pb(o){const e=Math.max(0,Math.min(1,o/1e3));return Math.round(Math.pow(10,Ku+e*(oy-Ku)))}function zb(o){return o<1e3?`${o.toLocaleString()} m`:`${(o/1e3).toLocaleString(void 0,{maximumFractionDigits:1})} km`}const Ib=({params:o,metrics:e,collapsed:i,onToggleCollapse:s,onChangeParams:l,onSelectScenario:u,onLaunch:h,onReset:d})=>i?X.jsxs("button",{onClick:s,title:"Expand Mission Control",className:"fixed left-4 top-20 z-20 flex items-center gap-1.5 rounded-xl border border-slate-700/60 bg-slate-950/75 px-3 py-2 text-xs font-medium text-slate-200 backdrop-blur-xl transition hover:border-sky-500/60 hover:text-sky-300",children:[X.jsx(Id,{className:"h-3.5 w-3.5 text-orange-400"}),X.jsx("span",{children:"IMPACTOR"}),X.jsx(ay,{className:"h-3.5 w-3.5"})]}):X.jsxs("aside",{className:"fixed left-4 top-20 z-20 flex max-h-[calc(100vh-165px)] w-[332px] flex-col rounded-2xl border border-slate-700/50 bg-slate-950/72 shadow-2xl shadow-black/60 backdrop-blur-xl",children:[X.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800/80 px-4 py-3",children:[X.jsxs("div",{className:"flex items-center gap-2",children:[X.jsx("div",{className:"flex h-6 w-6 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/30",children:X.jsx(Id,{className:"h-3.5 w-3.5"})}),X.jsx("span",{className:"text-xs font-semibold tracking-wider text-slate-200 uppercase",children:"Kinetic Mission Control"})]}),X.jsx("button",{onClick:s,className:"rounded-lg p-1 text-slate-400 transition hover:bg-slate-800/80 hover:text-slate-100",title:"Collapse panel",children:X.jsx(iy,{className:"h-4 w-4"})})]}),X.jsxs("div",{className:"tf-scroll flex-1 space-y-4 overflow-y-auto px-4 py-3.5 text-xs",children:[X.jsxs("div",{children:[X.jsxs("div",{className:"mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase",children:[X.jsx(ib,{className:"h-3 w-3 text-sky-400"}),X.jsx("span",{children:"Target Body"})]}),X.jsx("div",{className:"grid grid-cols-4 gap-1.5",children:Object.keys(mo).map(m=>{const g=o.planetId===m;return X.jsx("button",{onClick:()=>l({...o,planetId:m}),className:`rounded-lg border px-2 py-1.5 text-[11px] font-medium capitalize transition ${g?"border-sky-400/70 bg-sky-500/20 text-sky-200 shadow-inner shadow-sky-500/10":"border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:m},m)})})]}),X.jsxs("div",{children:[X.jsxs("div",{className:"mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase",children:[X.jsx(pb,{className:"h-3 w-3 text-amber-400"}),X.jsx("span",{children:"Historical & Extreme Scenarios"})]}),X.jsx("div",{className:"flex flex-wrap gap-1.5",children:gs.map(m=>X.jsx("button",{onClick:()=>u(m),title:m.description,className:"rounded-lg border border-slate-800/90 bg-slate-900/65 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-amber-400/50 hover:bg-amber-500/10 hover:text-amber-200",children:m.name},m.id))})]}),X.jsxs("div",{className:"space-y-1.5 border-t border-slate-800/80 pt-3",children:[X.jsxs("div",{className:"flex items-center justify-between",children:[X.jsx("span",{className:"text-[11px] font-medium text-slate-300",children:"Impactor Diameter"}),X.jsx("span",{className:"font-mono text-xs font-semibold text-sky-300",children:zb(o.diameterMeters)})]}),X.jsx("input",{type:"range",min:0,max:1e3,value:Ob(o.diameterMeters),onChange:m=>l({...o,diameterMeters:Pb(Number(m.target.value))}),className:"tf-slider w-full"}),X.jsxs("div",{className:"flex justify-between font-mono text-[10px] text-slate-500",children:[X.jsx("span",{children:"50m"}),X.jsx("span",{children:"10km"}),X.jsx("span",{children:"500km"}),X.jsx("span",{children:"3,000km"})]})]}),X.jsxs("div",{children:[X.jsxs("div",{className:"mb-1.5 flex items-center justify-between",children:[X.jsx("span",{className:"text-[11px] font-medium text-slate-300",children:"Composition & Density"}),X.jsxs("span",{className:"font-mono text-[10px] text-slate-400",children:[Al[o.compositionId].densityKgM3.toLocaleString()," kg/m³"]})]}),X.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:Object.keys(Al).map(m=>{const g=Al[m],v=o.compositionId===m;return X.jsx("button",{onClick:()=>l({...o,compositionId:m}),className:`rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition ${v?"border-orange-400/70 bg-orange-500/15 text-orange-200":"border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,children:X.jsx("div",{className:"truncate font-medium",children:g.name})},m)})})]}),X.jsxs("div",{className:"space-y-1.5",children:[X.jsxs("div",{className:"flex items-center justify-between",children:[X.jsx("span",{className:"text-[11px] font-medium text-slate-300",children:"Impact Velocity"}),X.jsxs("span",{className:"font-mono text-xs font-semibold text-orange-300",children:[o.velocityKms.toFixed(1)," km/s"]})]}),X.jsx("input",{type:"range",min:11.2,max:72,step:.1,value:o.velocityKms,onChange:m=>l({...o,velocityKms:Number(m.target.value)}),className:"tf-slider w-full"}),X.jsxs("div",{className:"flex justify-between font-mono text-[10px] text-slate-500",children:[X.jsx("span",{children:"11.2 km/s (Escape)"}),X.jsx("span",{children:"72 km/s (Comet)"})]})]}),X.jsxs("div",{className:"space-y-1.5",children:[X.jsxs("div",{className:"flex items-center justify-between",children:[X.jsx("span",{className:"text-[11px] font-medium text-slate-300",children:"Trajectory Entry Angle"}),X.jsxs("span",{className:"font-mono text-xs font-semibold text-amber-300",children:[o.entryAngleDeg,"° ",o.entryAngleDeg<28?"(Oblique)":o.entryAngleDeg>75?"(Vertical)":""]})]}),X.jsx("input",{type:"range",min:15,max:90,step:1,value:o.entryAngleDeg,onChange:m=>l({...o,entryAngleDeg:Number(m.target.value)}),className:"tf-slider w-full"}),X.jsxs("div",{className:"flex justify-between font-mono text-[10px] text-slate-500",children:[X.jsx("span",{children:"15° Grazing"}),X.jsx("span",{children:"45° Typical"}),X.jsx("span",{children:"90° Zenith"})]})]}),X.jsxs("div",{className:"rounded-xl border border-slate-800/90 bg-slate-900/55 p-2.5",children:[X.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[X.jsxs("span",{className:"flex items-center gap-1.5 font-medium text-slate-300",children:[X.jsx(ZS,{className:"h-3.5 w-3.5 text-sky-400"}),"Target Lock"]}),X.jsx("span",{className:`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${e.targetTerrain==="OCEAN"?"bg-sky-500/20 text-sky-300":"bg-emerald-500/20 text-emerald-300"}`,children:e.targetTerrain})]}),X.jsx("div",{className:"mt-1 font-mono text-xs text-slate-200",children:ry(o.targetLat,o.targetLon)}),X.jsx("div",{className:"mt-0.5 text-[10px] text-slate-500",children:"Click anywhere on the 3D globe to retarget"})]})]}),X.jsxs("div",{className:"flex gap-2 border-t border-slate-800/80 p-3.5",children:[X.jsxs("button",{onClick:h,className:"flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-lg shadow-orange-600/30 transition hover:brightness-110 active:scale-[0.98]",children:[X.jsx(Id,{className:"h-4 w-4"}),X.jsx("span",{children:"Launch Impact"}),X.jsx("span",{className:"rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] font-medium",children:"SPACE"})]}),X.jsx("button",{onClick:d,title:"Reset Planet Crust & Atmosphere",className:"flex items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-2.5 text-slate-300 transition hover:border-slate-500 hover:text-white",children:X.jsx(cb,{className:"h-4 w-4"})})]})]}),Bb=66743e-15,Fb=4184e12,Hb=4184e15;function Hu(o){const e=mo[o.planetId],i=Al[o.compositionId],s=Math.max(1,o.diameterMeters),l=s*.5,h=4/3*Math.PI*Math.pow(l,3)*i.densityKgM3,d=Math.max(1e3,o.velocityKms*1e3),m=.5*h*d*d,g=m/Fb,v=m/Hb,p=e.radiusKm*1e3,x=3*Bb*e.massKg*e.massKg/(5*p),S=m/x,b=S>=.08,C=Math.max(10,Math.min(90,o.entryAngleDeg))*Math.PI/180,M=Math.sin(C),y=sy(o.targetLat,o.targetLon,e);let U=!1,L=0,w=d;if(e.atmosphereDensity>.02){const lt=1.225*e.atmosphereDensity,Tt=Math.max(1e3,e.atmosphereScaleHeightKm*1e3),Pt=i.tensileStrengthMPa*1e6,Rt=lt*d*d;if(Rt>Pt){const Et=Tt*Math.log(Rt/Pt);if(4.07*1*Pt*Tt/(i.densityKgM3*s*d*d*M*M)>.85&&Et>1500&&s<450)U=!0,L=Math.max(2,Math.min(65,Et/1e3*.72)),w=d*.25;else{const ne=3*lt*Tt/(4*i.densityKgM3*s*M);w=d*Math.exp(-Math.min(ne,1.5))}}}const H=y==="OCEAN"&&s<4e3?1500:2750,z=e.surfaceGravity;let O=0;U||(O=1.161*Math.pow(i.densityKgM3/H,1/3)*Math.pow(s,.78)*Math.pow(w,.44)*Math.pow(z,-.22)*Math.pow(M,1/3));const B=3200*(9.80665/z),A=!U&&O>=B/1.25;let T=0;U||(A?T=1.17*Math.pow(O,1.13)/Math.pow(B,.13):T=1.25*O);const F=e.radiusKm*2.2,et=Math.min(T/1e3,F),it=Math.min(O/1e3,F*.85),dt=U?0:A?Math.min(e.radiusKm*.25,.4*Math.pow(Math.max(et,1),.35)):Math.min(e.radiusKm*.2,.22*et),ft=Math.max(1.5,.67*Math.log10(m)-5.87),q=Math.min(e.radiusKm*1.5,.002*Math.pow(m,1/3)/1e3),rt=q*4.8;let Q=0,yt=0;if(e.hasOcean&&y==="OCEAN"&&!U){const Tt=m*.16;Q=Math.min(137e19,Tt/255e4),yt=Math.min(4500,Math.pow(g,.28)*18)}const St=Math.PI/12*Math.pow(it,2)*Math.max(dt,.05),Ht=U?h*.1:St*1e9*2650*.45,te=Math.min(o.velocityKms*.95,Math.max(1.2,o.velocityKms*.42*(U?.2:1))),le=Math.log10(Math.max(1,g)),N=e.atmosphereDensity>.05&&le>3.5?Math.min(35,Math.pow(Math.max(0,le-3.5),1.45)*1.15):0,Y=N>.5?Math.round(N*.85*10)/10:0,mt=Math.min(1,Math.max(0,(ft-6.8)/4.2));return{massKg:h,kineticEnergyJoules:m,energyMegatonsTNT:g,energyGigatonsTNT:v,gravitationalBindingRatio:S,isPlanetaryShatter:b,isAirburst:U,airburstAltitudeKm:L,transientCraterKm:it,finalCraterKm:et,craterDepthKm:dt,isComplexCrater:A,richterMagnitudeMw:ft,fireballRadiusKm:q,thermalRadiationRadiusKm:rt,vaporizedOceanMassKg:Q,ejectaMassKg:Ht,peakEjectaVelocityKms:te,globalTempDropC:N,impactWinterYears:Y,tsunamiInitialHeightM:yt,antipodalFocusIntensity:mt,targetTerrain:y}}function Gb(o){return o<.001?`${(o*1e3).toFixed(2)} kt TNT`:o<1e3?`${o.toFixed(1)} Mt TNT`:o<1e6?`${(o/1e3).toFixed(2)} Gt TNT`:o<1e9?`${(o/1e6).toFixed(2)} Tt TNT`:`${(o/1e9).toFixed(2)} Pt TNT`}function Fd(o,e=""){return o===0?`0 ${e}`.trim():o>=1e6||o<.01?`${o.toExponential(2)} ${e}`.trim():`${o.toLocaleString("en-US",{maximumFractionDigits:2})} ${e}`.trim()}const Ri=({label:o,value:e,accent:i="text-slate-100"})=>X.jsxs("div",{className:"flex items-baseline justify-between gap-2 border-b border-slate-800/60 py-1.5 last:border-b-0",children:[X.jsx("span",{className:"text-[11px] text-slate-400",children:o}),X.jsx("span",{className:`font-mono text-xs font-semibold ${i}`,children:e})]}),Vb=({metrics:o,hud:e,collapsed:i,onToggleCollapse:s})=>i?X.jsxs("button",{onClick:s,title:"Expand Scientific Telemetry",className:"fixed right-4 top-20 z-20 flex items-center gap-1.5 rounded-xl border border-slate-700/60 bg-slate-950/75 px-3 py-2 text-xs font-medium text-slate-200 backdrop-blur-xl transition hover:border-sky-500/60 hover:text-sky-300",children:[X.jsx(iy,{className:"h-3.5 w-3.5"}),X.jsx("span",{children:"TELEMETRY"}),X.jsx(G_,{className:"h-3.5 w-3.5 text-sky-400"})]}):X.jsxs("aside",{className:"fixed right-4 top-20 z-20 flex max-h-[calc(100vh-165px)] w-[328px] flex-col rounded-2xl border border-slate-700/50 bg-slate-950/72 shadow-2xl shadow-black/60 backdrop-blur-xl",children:[X.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800/80 px-4 py-3",children:[X.jsxs("div",{className:"flex items-center gap-2",children:[X.jsx("div",{className:"flex h-6 w-6 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400 ring-1 ring-sky-500/30",children:X.jsx(G_,{className:"h-3.5 w-3.5"})}),X.jsx("span",{className:"text-xs font-semibold tracking-wider text-slate-200 uppercase",children:"Astrophysics Telemetry"})]}),X.jsx("button",{onClick:s,className:"rounded-lg p-1 text-slate-400 transition hover:bg-slate-800/80 hover:text-slate-100",title:"Collapse panel",children:X.jsx(ay,{className:"h-4 w-4"})})]}),X.jsxs("div",{className:"tf-scroll flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs",children:[o.isPlanetaryShatter&&X.jsxs("div",{className:"flex items-center gap-2 rounded-xl border border-red-500/50 bg-red-950/50 px-3 py-2 text-[11px] font-medium text-red-200",children:[X.jsx(vb,{className:"h-4 w-4 shrink-0 text-red-400"}),X.jsxs("span",{children:["GRAVITATIONAL BINDING EXCEEDED (",(o.gravitationalBindingRatio*100).toFixed(1),"% U_bind) — Planetary Fracture Mode"]})]}),o.isAirburst&&X.jsxs("div",{className:"flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-950/40 px-3 py-2 text-[11px] font-medium text-amber-200",children:[X.jsx(V_,{className:"h-4 w-4 shrink-0 text-amber-400"}),X.jsxs("span",{children:["Atmospheric Airburst Predicted at ",o.airburstAltitudeKm.toFixed(1)," km altitude"]})]}),e.activeImpactor&&e.activeImpactor.active&&X.jsxs("div",{className:"rounded-xl border border-orange-500/40 bg-orange-950/35 p-2.5",children:[X.jsxs("div",{className:"mb-1 flex items-center justify-between text-[11px] font-semibold text-orange-300 uppercase",children:[X.jsxs("span",{children:["Bolide Flight Phase: ",e.activeImpactor.phase]}),X.jsxs("span",{className:"font-mono",children:[(e.activeImpactor.progress*100).toFixed(0),"%"]})]}),X.jsxs("div",{className:"grid grid-cols-3 gap-1.5 font-mono text-[11px] text-slate-200",children:[X.jsxs("div",{children:[X.jsx("div",{className:"text-[9px] text-slate-400",children:"ALTITUDE"}),X.jsxs("div",{children:[e.activeImpactor.altitudeKm.toFixed(0)," km"]})]}),X.jsxs("div",{children:[X.jsx("div",{className:"text-[9px] text-slate-400",children:"VELOCITY"}),X.jsxs("div",{children:[e.activeImpactor.velocityKms.toFixed(1)," km/s"]})]}),X.jsxs("div",{children:[X.jsx("div",{className:"text-[9px] text-slate-400",children:"PLASMA T"}),X.jsxs("div",{className:"text-amber-300",children:[Math.round(e.activeImpactor.surfaceTempK)," K"]})]})]})]}),X.jsxs("div",{children:[X.jsx("div",{className:"mb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase",children:"Collins–Melosh–Marcus Impact Scaling"}),X.jsxs("div",{className:"rounded-xl border border-slate-800/80 bg-slate-900/45 px-3 py-1",children:[X.jsx(Ri,{label:"Impactor Mass",value:Fd(o.massKg,"kg")}),X.jsx(Ri,{label:"Kinetic Energy",value:Gb(o.energyMegatonsTNT),accent:"text-orange-300"}),X.jsx(Ri,{label:"Energy (SI)",value:Fd(o.kineticEnergyJoules,"J")}),X.jsx(Ri,{label:"Seismic Magnitude",value:`Mw ${o.richterMagnitudeMw.toFixed(2)}`,accent:o.richterMagnitudeMw>=9?"text-red-400":"text-amber-300"}),X.jsx(Ri,{label:"Crater Morphology",value:o.isAirburst?"Airburst (No Crater)":o.isComplexCrater?"Complex (Central Peak)":"Simple Bowl"}),!o.isAirburst&&X.jsxs(X.Fragment,{children:[X.jsx(Ri,{label:"Transient / Final Ø",value:`${o.transientCraterKm.toFixed(1)} / ${o.finalCraterKm.toFixed(1)} km`,accent:"text-sky-300"}),X.jsx(Ri,{label:"Excavation Depth",value:`${o.craterDepthKm.toFixed(2)} km`})]}),X.jsx(Ri,{label:"Fireball / Thermal Rad.",value:`${o.fireballRadiusKm.toFixed(1)} / ${o.thermalRadiationRadiusKm.toFixed(0)} km`}),o.vaporizedOceanMassKg>0&&X.jsx(Ri,{label:"Vaporized Ocean",value:Fd(o.vaporizedOceanMassKg,"kg"),accent:"text-cyan-300"}),o.tsunamiInitialHeightM>0&&X.jsx(Ri,{label:"Mega-Tsunami Amp.",value:`~${Math.round(o.tsunamiInitialHeightM).toLocaleString()} m`,accent:"text-cyan-300"}),X.jsx(Ri,{label:"Peak Ejecta Speed",value:`${o.peakEjectaVelocityKms.toFixed(1)} km/s`}),X.jsx(Ri,{label:"Impact Winter ΔT",value:o.globalTempDropC>.1?`-${o.globalTempDropC.toFixed(1)} °C (${o.impactWinterYears} yr)`:"Negligible",accent:o.globalTempDropC>5?"text-sky-300":"text-slate-300"})]})]}),X.jsxs("div",{children:[X.jsx("div",{className:"mb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase",children:"Live Biosphere & Crust State"}),X.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[X.jsxs("div",{className:"rounded-xl border border-slate-800/80 bg-slate-900/50 p-2.5",children:[X.jsxs("div",{className:"flex items-center gap-1 text-[10px] text-slate-400",children:[X.jsx(db,{className:"h-3 w-3 text-sky-400"}),X.jsx("span",{children:"GLOBAL ΔT"})]}),X.jsxs("div",{className:"mt-0.5 font-mono text-sm font-bold text-sky-300",children:[e.globalTempAnomalyC.toFixed(1)," °C"]})]}),X.jsxs("div",{className:"rounded-xl border border-slate-800/80 bg-slate-900/50 p-2.5",children:[X.jsxs("div",{className:"flex items-center gap-1 text-[10px] text-slate-400",children:[X.jsx(V_,{className:"h-3 w-3 text-amber-400"}),X.jsx("span",{children:"GRID BLACKOUT"})]}),X.jsxs("div",{className:"mt-0.5 font-mono text-sm font-bold text-amber-300",children:[e.blackoutPercent.toFixed(1),"%"]})]}),X.jsxs("div",{className:"rounded-xl border border-slate-800/80 bg-slate-900/50 p-2.5",children:[X.jsxs("div",{className:"flex items-center gap-1 text-[10px] text-slate-400",children:[X.jsx(Eb,{className:"h-3 w-3 text-cyan-400"}),X.jsx("span",{children:"ASH OPTICAL"})]}),X.jsxs("div",{className:"mt-0.5 font-mono text-sm font-bold text-slate-200",children:[(e.globalAshIndex*100).toFixed(0),"%"]})]}),X.jsxs("div",{className:"rounded-xl border border-slate-800/80 bg-slate-900/50 p-2.5",children:[X.jsx("div",{className:"text-[10px] text-slate-400",children:"IMPACTS LOGGED"}),X.jsx("div",{className:"mt-0.5 font-mono text-sm font-bold text-orange-300",children:e.impactCount})]})]})]})]})]});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ap="176",po={ROTATE:0,DOLLY:1,PAN:2},uo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kb=0,X_=1,Xb=2,ly=1,jb=2,Da=3,bs=0,Xn=1,vi=2,La=0,sr=1,rr=2,j_=3,q_=4,qb=5,nr=100,Wb=101,Yb=102,Kb=103,Zb=104,Qb=200,Jb=201,$b=202,tT=203,gm=204,vm=205,eT=206,nT=207,iT=208,aT=209,sT=210,rT=211,oT=212,lT=213,cT=214,_m=0,xm=1,ym=2,vo=3,Mm=4,Sm=5,bm=6,Tm=7,cy=0,uT=1,fT=2,Ss=0,uy=1,fy=2,hy=3,sp=4,dy=5,my=6,py=7,gy=300,_o=301,xo=302,Em=303,Am=304,nf=306,Zu=1e3,ys=1001,Cm=1002,ji=1003,hT=1004,hu=1005,Ui=1006,Hd=1007,ar=1008,ra=1009,vy=1010,_y=1011,wl=1012,rp=1013,or=1014,Na=1015,qi=1016,op=1017,lp=1018,Dl=1020,xy=35902,yy=1021,My=1022,Li=1023,Nl=1026,Ul=1027,Sy=1028,cp=1029,by=1030,up=1031,fp=1033,Gu=33776,Vu=33777,ku=33778,Xu=33779,Rm=35840,wm=35841,Dm=35842,Nm=35843,Um=36196,Lm=37492,Om=37496,Pm=37808,zm=37809,Im=37810,Bm=37811,Fm=37812,Hm=37813,Gm=37814,Vm=37815,km=37816,Xm=37817,jm=37818,qm=37819,Wm=37820,Ym=37821,ju=36492,Km=36494,Zm=36495,Ty=36283,Qm=36284,Jm=36285,$m=36286,dT=3200,mT=3201,pT=0,gT=1,_s="",Di="srgb",yo="srgb-linear",Qu="linear",Fe="srgb",Kr=7680,W_=519,vT=512,_T=513,xT=514,Ey=515,yT=516,MT=517,ST=518,bT=519,Y_=35044,du=35048,K_="300 es",Ua=2e3,Ju=2001;class lr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Z_=1234567;const Cl=Math.PI/180,Ll=180/Math.PI;function bo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Vn[o&255]+Vn[o>>8&255]+Vn[o>>16&255]+Vn[o>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[i&63|128]+Vn[i>>8&255]+"-"+Vn[i>>16&255]+Vn[i>>24&255]+Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]).toLowerCase()}function ye(o,e,i){return Math.max(e,Math.min(i,o))}function hp(o,e){return(o%e+e)%e}function TT(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function ET(o,e,i){return o!==e?(i-o)/(e-o):0}function Rl(o,e,i){return(1-i)*o+i*e}function AT(o,e,i,s){return Rl(o,e,1-Math.exp(-i*s))}function CT(o,e=1){return e-Math.abs(hp(o,e*2)-e)}function RT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function wT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function DT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function NT(o,e){return o+Math.random()*(e-o)}function UT(o){return o*(.5-Math.random())}function LT(o){o!==void 0&&(Z_=o);let e=Z_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function OT(o){return o*Cl}function PT(o){return o*Ll}function zT(o){return(o&o-1)===0&&o!==0}function IT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function BT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function FT(o,e,i,s,l){const u=Math.cos,h=Math.sin,d=u(i/2),m=h(i/2),g=u((e+s)/2),v=h((e+s)/2),p=u((e-s)/2),x=h((e-s)/2),S=u((s-e)/2),b=h((s-e)/2);switch(l){case"XYX":o.set(d*v,m*p,m*x,d*g);break;case"YZY":o.set(m*x,d*v,m*p,d*g);break;case"ZXZ":o.set(m*p,m*x,d*v,d*g);break;case"XZX":o.set(d*v,m*b,m*S,d*g);break;case"YXY":o.set(m*S,d*v,m*b,d*g);break;case"ZYZ":o.set(m*b,m*S,d*v,d*g);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function co(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Kn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const ai={DEG2RAD:Cl,RAD2DEG:Ll,generateUUID:bo,clamp:ye,euclideanModulo:hp,mapLinear:TT,inverseLerp:ET,lerp:Rl,damp:AT,pingpong:CT,smoothstep:RT,smootherstep:wT,randInt:DT,randFloat:NT,randFloatSpread:UT,seededRandom:LT,degToRad:OT,radToDeg:PT,isPowerOfTwo:zT,ceilPowerOfTwo:IT,floorPowerOfTwo:BT,setQuaternionFromProperEuler:FT,normalize:Kn,denormalize:co};class Kt{constructor(e=0,i=0){Kt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ye(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(e,i,s,l,u,h,d,m,g){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,m,g)}set(e,i,s,l,u,h,d,m,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=u,v[5]=m,v[6]=s,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],m=s[6],g=s[1],v=s[4],p=s[7],x=s[2],S=s[5],b=s[8],C=l[0],M=l[3],y=l[6],U=l[1],L=l[4],w=l[7],H=l[2],z=l[5],O=l[8];return u[0]=h*C+d*U+m*H,u[3]=h*M+d*L+m*z,u[6]=h*y+d*w+m*O,u[1]=g*C+v*U+p*H,u[4]=g*M+v*L+p*z,u[7]=g*y+v*w+p*O,u[2]=x*C+S*U+b*H,u[5]=x*M+S*L+b*z,u[8]=x*y+S*w+b*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],m=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-s*u*v+s*d*m+l*u*g-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],m=e[6],g=e[7],v=e[8],p=v*h-d*g,x=d*m-v*u,S=g*u-h*m,b=i*p+s*x+l*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/b;return e[0]=p*C,e[1]=(l*g-v*s)*C,e[2]=(d*s-l*h)*C,e[3]=x*C,e[4]=(v*i-l*m)*C,e[5]=(l*u-d*i)*C,e[6]=S*C,e[7]=(s*m-g*i)*C,e[8]=(h*i-s*u)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const m=Math.cos(u),g=Math.sin(u);return this.set(s*m,s*g,-s*(m*h+g*d)+h+e,-l*g,l*m,-l*(-g*h+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Gd.makeScale(e,i)),this}rotate(e){return this.premultiply(Gd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Gd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gd=new me;function Ay(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function $u(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function HT(){const o=$u("canvas");return o.style.display="block",o}const Q_={};function qu(o){o in Q_||(Q_[o]=!0,console.warn(o))}function GT(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function VT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const J_=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$_=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function XT(){const o={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Fe&&(l.r=Oa(l.r),l.g=Oa(l.g),l.b=Oa(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Fe&&(l.r=go(l.r),l.g=go(l.g),l.b=go(l.b))),l},fromWorkingColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},toWorkingColorSpace:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===_s?Qu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[yo]:{primaries:e,whitePoint:s,transfer:Qu,toXYZ:J_,fromXYZ:$_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:e,whitePoint:s,transfer:Fe,toXYZ:J_,fromXYZ:$_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),o}const Ue=XT();function Oa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function go(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Zr;class jT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Zr===void 0&&(Zr=$u("canvas")),Zr.width=e.width,Zr.height=e.height;const l=Zr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Zr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=$u("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Oa(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Oa(i[s]/255)*255):i[s]=Oa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qT=0;class dp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qT++}),this.uuid=bo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Vd(l[h].image)):u.push(Vd(l[h]))}else u=Vd(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Vd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?jT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let WT=0;class si extends lr{constructor(e=si.DEFAULT_IMAGE,i=si.DEFAULT_MAPPING,s=ys,l=ys,u=Ui,h=ar,d=Li,m=ra,g=si.DEFAULT_ANISOTROPY,v=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:WT++}),this.uuid=bo(),this.name="",this.source=new dp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zu:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case Cm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zu:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case Cm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=gy;si.DEFAULT_ANISOTROPY=1;class un{constructor(e=0,i=0,s=0,l=1){un.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const m=e.elements,g=m[0],v=m[4],p=m[8],x=m[1],S=m[5],b=m[9],C=m[2],M=m[6],y=m[10];if(Math.abs(v-x)<.01&&Math.abs(p-C)<.01&&Math.abs(b-M)<.01){if(Math.abs(v+x)<.1&&Math.abs(p+C)<.1&&Math.abs(b+M)<.1&&Math.abs(g+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(g+1)/2,w=(S+1)/2,H=(y+1)/2,z=(v+x)/4,O=(p+C)/4,B=(b+M)/4;return L>w&&L>H?L<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(L),l=z/s,u=O/s):w>H?w<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(w),s=z/l,u=B/l):H<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(H),s=O/u,l=B/u),this.set(s,l,u,i),this}let U=Math.sqrt((M-b)*(M-b)+(p-C)*(p-C)+(x-v)*(x-v));return Math.abs(U)<.001&&(U=1),this.x=(M-b)/U,this.y=(p-C)/U,this.z=(x-v)/U,this.w=Math.acos((g+S+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this.w=ye(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this.w=ye(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class YT extends lr{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth?s.depth:1,this.scissor=new un(0,0,e,i),this.scissorTest=!1,this.viewport=new un(0,0,e,i);const l={width:e,height:i,depth:this.depth};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},s);const u=new si(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new dp(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends YT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Cy extends si{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=ji,this.minFilter=ji,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class KT extends si{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=ji,this.minFilter=ji,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ts{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let m=s[l+0],g=s[l+1],v=s[l+2],p=s[l+3];const x=u[h+0],S=u[h+1],b=u[h+2],C=u[h+3];if(d===0){e[i+0]=m,e[i+1]=g,e[i+2]=v,e[i+3]=p;return}if(d===1){e[i+0]=x,e[i+1]=S,e[i+2]=b,e[i+3]=C;return}if(p!==C||m!==x||g!==S||v!==b){let M=1-d;const y=m*x+g*S+v*b+p*C,U=y>=0?1:-1,L=1-y*y;if(L>Number.EPSILON){const H=Math.sqrt(L),z=Math.atan2(H,y*U);M=Math.sin(M*z)/H,d=Math.sin(d*z)/H}const w=d*U;if(m=m*M+x*w,g=g*M+S*w,v=v*M+b*w,p=p*M+C*w,M===1-d){const H=1/Math.sqrt(m*m+g*g+v*v+p*p);m*=H,g*=H,v*=H,p*=H}}e[i]=m,e[i+1]=g,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],m=s[l+1],g=s[l+2],v=s[l+3],p=u[h],x=u[h+1],S=u[h+2],b=u[h+3];return e[i]=d*b+v*p+m*S-g*x,e[i+1]=m*b+v*x+g*p-d*S,e[i+2]=g*b+v*S+d*x-m*p,e[i+3]=v*b-d*p-m*x-g*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,m=Math.sin,g=d(s/2),v=d(l/2),p=d(u/2),x=m(s/2),S=m(l/2),b=m(u/2);switch(h){case"XYZ":this._x=x*v*p+g*S*b,this._y=g*S*p-x*v*b,this._z=g*v*b+x*S*p,this._w=g*v*p-x*S*b;break;case"YXZ":this._x=x*v*p+g*S*b,this._y=g*S*p-x*v*b,this._z=g*v*b-x*S*p,this._w=g*v*p+x*S*b;break;case"ZXY":this._x=x*v*p-g*S*b,this._y=g*S*p+x*v*b,this._z=g*v*b+x*S*p,this._w=g*v*p-x*S*b;break;case"ZYX":this._x=x*v*p-g*S*b,this._y=g*S*p+x*v*b,this._z=g*v*b-x*S*p,this._w=g*v*p+x*S*b;break;case"YZX":this._x=x*v*p+g*S*b,this._y=g*S*p+x*v*b,this._z=g*v*b-x*S*p,this._w=g*v*p-x*S*b;break;case"XZY":this._x=x*v*p-g*S*b,this._y=g*S*p-x*v*b,this._z=g*v*b+x*S*p,this._w=g*v*p+x*S*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],m=i[9],g=i[2],v=i[6],p=i[10],x=s+d+p;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(v-m)*S,this._y=(u-g)*S,this._z=(h-l)*S}else if(s>d&&s>p){const S=2*Math.sqrt(1+s-d-p);this._w=(v-m)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(u+g)/S}else if(d>p){const S=2*Math.sqrt(1+d-s-p);this._w=(u-g)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(m+v)/S}else{const S=2*Math.sqrt(1+p-s-d);this._w=(h-l)/S,this._x=(u+g)/S,this._y=(m+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ye(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,m=i._y,g=i._z,v=i._w;return this._x=s*v+h*d+l*g-u*m,this._y=l*v+h*m+u*d-s*g,this._z=u*v+h*g+s*m-l*d,this._w=h*v-s*d-l*m-u*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const m=1-d*d;if(m<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*u+i*this._z,this.normalize(),this}const g=Math.sqrt(m),v=Math.atan2(g,d),p=Math.sin((1-i)*v)/g,x=Math.sin(i*v)/g;return this._w=h*p+this._w*x,this._x=s*p+this._x*x,this._y=l*p+this._y*x,this._z=u*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,i=0,s=0){V.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(tx.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(tx.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,m=e.w,g=2*(h*l-d*s),v=2*(d*i-u*l),p=2*(u*s-h*i);return this.x=i+m*g+h*p-d*v,this.y=s+m*v+d*g-u*p,this.z=l+m*p+u*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-u*d,this.y=u*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return kd.copy(this).projectOnVector(e),this.sub(kd)}reflect(e){return this.sub(kd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ye(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kd=new V,tx=new Ts;class zl{constructor(e=new V(1/0,1/0,1/0),i=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Gi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Gi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Gi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Gi):Gi.fromBufferAttribute(u,h),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),mu.copy(s.boundingBox)),mu.applyMatrix4(e.matrixWorld),this.union(mu)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yl),pu.subVectors(this.max,yl),Qr.subVectors(e.a,yl),Jr.subVectors(e.b,yl),$r.subVectors(e.c,yl),us.subVectors(Jr,Qr),fs.subVectors($r,Jr),Ys.subVectors(Qr,$r);let i=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Ys.z,Ys.y,us.z,0,-us.x,fs.z,0,-fs.x,Ys.z,0,-Ys.x,-us.y,us.x,0,-fs.y,fs.x,0,-Ys.y,Ys.x,0];return!Xd(i,Qr,Jr,$r,pu)||(i=[1,0,0,0,1,0,0,0,1],!Xd(i,Qr,Jr,$r,pu))?!1:(gu.crossVectors(us,fs),i=[gu.x,gu.y,gu.z],Xd(i,Qr,Jr,$r,pu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ea),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ea=[new V,new V,new V,new V,new V,new V,new V,new V],Gi=new V,mu=new zl,Qr=new V,Jr=new V,$r=new V,us=new V,fs=new V,Ys=new V,yl=new V,pu=new V,gu=new V,Ks=new V;function Xd(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){Ks.fromArray(o,u);const d=l.x*Math.abs(Ks.x)+l.y*Math.abs(Ks.y)+l.z*Math.abs(Ks.z),m=e.dot(Ks),g=i.dot(Ks),v=s.dot(Ks);if(Math.max(-Math.max(m,g,v),Math.min(m,g,v))>d)return!1}return!0}const ZT=new zl,Ml=new V,jd=new V;class Il{constructor(e=new V,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):ZT.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ml.subVectors(e,this.center);const i=Ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ml,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ml.copy(e.center).add(jd)),this.expandByPoint(Ml.copy(e.center).sub(jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Aa=new V,qd=new V,vu=new V,hs=new V,Wd=new V,_u=new V,Yd=new V;class Bl{constructor(e=new V,i=new V(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Aa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Aa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Aa.copy(this.origin).addScaledVector(this.direction,i),Aa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){qd.copy(e).add(i).multiplyScalar(.5),vu.copy(i).sub(e).normalize(),hs.copy(this.origin).sub(qd);const u=e.distanceTo(i)*.5,h=-this.direction.dot(vu),d=hs.dot(this.direction),m=-hs.dot(vu),g=hs.lengthSq(),v=Math.abs(1-h*h);let p,x,S,b;if(v>0)if(p=h*m-d,x=h*d-m,b=u*v,p>=0)if(x>=-b)if(x<=b){const C=1/v;p*=C,x*=C,S=p*(p+h*x+2*d)+x*(h*p+x+2*m)+g}else x=u,p=Math.max(0,-(h*x+d)),S=-p*p+x*(x+2*m)+g;else x=-u,p=Math.max(0,-(h*x+d)),S=-p*p+x*(x+2*m)+g;else x<=-b?(p=Math.max(0,-(-h*u+d)),x=p>0?-u:Math.min(Math.max(-u,-m),u),S=-p*p+x*(x+2*m)+g):x<=b?(p=0,x=Math.min(Math.max(-u,-m),u),S=x*(x+2*m)+g):(p=Math.max(0,-(h*u+d)),x=p>0?u:Math.min(Math.max(-u,-m),u),S=-p*p+x*(x+2*m)+g);else x=h>0?-u:u,p=Math.max(0,-(h*x+d)),S=-p*p+x*(x+2*m)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,p),l&&l.copy(qd).addScaledVector(vu,x),S}intersectSphere(e,i){Aa.subVectors(e.center,this.origin);const s=Aa.dot(this.direction),l=Aa.dot(Aa)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,m;const g=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,x=this.origin;return g>=0?(s=(e.min.x-x.x)*g,l=(e.max.x-x.x)*g):(s=(e.max.x-x.x)*g,l=(e.min.x-x.x)*g),v>=0?(u=(e.min.y-x.y)*v,h=(e.max.y-x.y)*v):(u=(e.max.y-x.y)*v,h=(e.min.y-x.y)*v),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),p>=0?(d=(e.min.z-x.z)*p,m=(e.max.z-x.z)*p):(d=(e.max.z-x.z)*p,m=(e.min.z-x.z)*p),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Aa)!==null}intersectTriangle(e,i,s,l,u){Wd.subVectors(i,e),_u.subVectors(s,e),Yd.crossVectors(Wd,_u);let h=this.direction.dot(Yd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;hs.subVectors(this.origin,e);const m=d*this.direction.dot(_u.crossVectors(hs,_u));if(m<0)return null;const g=d*this.direction.dot(Wd.cross(hs));if(g<0||m+g>h)return null;const v=-d*hs.dot(Yd);return v<0?null:this.at(v/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class an{constructor(e,i,s,l,u,h,d,m,g,v,p,x,S,b,C,M){an.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,m,g,v,p,x,S,b,C,M)}set(e,i,s,l,u,h,d,m,g,v,p,x,S,b,C,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=u,y[5]=h,y[9]=d,y[13]=m,y[2]=g,y[6]=v,y[10]=p,y[14]=x,y[3]=S,y[7]=b,y[11]=C,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new an().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/to.setFromMatrixColumn(e,0).length(),u=1/to.setFromMatrixColumn(e,1).length(),h=1/to.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),g=Math.sin(l),v=Math.cos(u),p=Math.sin(u);if(e.order==="XYZ"){const x=h*v,S=h*p,b=d*v,C=d*p;i[0]=m*v,i[4]=-m*p,i[8]=g,i[1]=S+b*g,i[5]=x-C*g,i[9]=-d*m,i[2]=C-x*g,i[6]=b+S*g,i[10]=h*m}else if(e.order==="YXZ"){const x=m*v,S=m*p,b=g*v,C=g*p;i[0]=x+C*d,i[4]=b*d-S,i[8]=h*g,i[1]=h*p,i[5]=h*v,i[9]=-d,i[2]=S*d-b,i[6]=C+x*d,i[10]=h*m}else if(e.order==="ZXY"){const x=m*v,S=m*p,b=g*v,C=g*p;i[0]=x-C*d,i[4]=-h*p,i[8]=b+S*d,i[1]=S+b*d,i[5]=h*v,i[9]=C-x*d,i[2]=-h*g,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const x=h*v,S=h*p,b=d*v,C=d*p;i[0]=m*v,i[4]=b*g-S,i[8]=x*g+C,i[1]=m*p,i[5]=C*g+x,i[9]=S*g-b,i[2]=-g,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const x=h*m,S=h*g,b=d*m,C=d*g;i[0]=m*v,i[4]=C-x*p,i[8]=b*p+S,i[1]=p,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=S*p+b,i[10]=x-C*p}else if(e.order==="XZY"){const x=h*m,S=h*g,b=d*m,C=d*g;i[0]=m*v,i[4]=-p,i[8]=g*v,i[1]=x*p+C,i[5]=h*v,i[9]=S*p-b,i[2]=b*p-S,i[6]=d*v,i[10]=C*p+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QT,e,JT)}lookAt(e,i,s){const l=this.elements;return pi.subVectors(e,i),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),ds.crossVectors(s,pi),ds.lengthSq()===0&&(Math.abs(s.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),ds.crossVectors(s,pi)),ds.normalize(),xu.crossVectors(pi,ds),l[0]=ds.x,l[4]=xu.x,l[8]=pi.x,l[1]=ds.y,l[5]=xu.y,l[9]=pi.y,l[2]=ds.z,l[6]=xu.z,l[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],m=s[8],g=s[12],v=s[1],p=s[5],x=s[9],S=s[13],b=s[2],C=s[6],M=s[10],y=s[14],U=s[3],L=s[7],w=s[11],H=s[15],z=l[0],O=l[4],B=l[8],A=l[12],T=l[1],F=l[5],et=l[9],it=l[13],dt=l[2],ft=l[6],q=l[10],rt=l[14],Q=l[3],yt=l[7],St=l[11],Ht=l[15];return u[0]=h*z+d*T+m*dt+g*Q,u[4]=h*O+d*F+m*ft+g*yt,u[8]=h*B+d*et+m*q+g*St,u[12]=h*A+d*it+m*rt+g*Ht,u[1]=v*z+p*T+x*dt+S*Q,u[5]=v*O+p*F+x*ft+S*yt,u[9]=v*B+p*et+x*q+S*St,u[13]=v*A+p*it+x*rt+S*Ht,u[2]=b*z+C*T+M*dt+y*Q,u[6]=b*O+C*F+M*ft+y*yt,u[10]=b*B+C*et+M*q+y*St,u[14]=b*A+C*it+M*rt+y*Ht,u[3]=U*z+L*T+w*dt+H*Q,u[7]=U*O+L*F+w*ft+H*yt,u[11]=U*B+L*et+w*q+H*St,u[15]=U*A+L*it+w*rt+H*Ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],m=e[9],g=e[13],v=e[2],p=e[6],x=e[10],S=e[14],b=e[3],C=e[7],M=e[11],y=e[15];return b*(+u*m*p-l*g*p-u*d*x+s*g*x+l*d*S-s*m*S)+C*(+i*m*S-i*g*x+u*h*x-l*h*S+l*g*v-u*m*v)+M*(+i*g*p-i*d*S-u*h*p+s*h*S+u*d*v-s*g*v)+y*(-l*d*v-i*m*p+i*d*x+l*h*p-s*h*x+s*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],m=e[6],g=e[7],v=e[8],p=e[9],x=e[10],S=e[11],b=e[12],C=e[13],M=e[14],y=e[15],U=p*M*g-C*x*g+C*m*S-d*M*S-p*m*y+d*x*y,L=b*x*g-v*M*g-b*m*S+h*M*S+v*m*y-h*x*y,w=v*C*g-b*p*g+b*d*S-h*C*S-v*d*y+h*p*y,H=b*p*m-v*C*m-b*d*x+h*C*x+v*d*M-h*p*M,z=i*U+s*L+l*w+u*H;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/z;return e[0]=U*O,e[1]=(C*x*u-p*M*u-C*l*S+s*M*S+p*l*y-s*x*y)*O,e[2]=(d*M*u-C*m*u+C*l*g-s*M*g-d*l*y+s*m*y)*O,e[3]=(p*m*u-d*x*u-p*l*g+s*x*g+d*l*S-s*m*S)*O,e[4]=L*O,e[5]=(v*M*u-b*x*u+b*l*S-i*M*S-v*l*y+i*x*y)*O,e[6]=(b*m*u-h*M*u-b*l*g+i*M*g+h*l*y-i*m*y)*O,e[7]=(h*x*u-v*m*u+v*l*g-i*x*g-h*l*S+i*m*S)*O,e[8]=w*O,e[9]=(b*p*u-v*C*u-b*s*S+i*C*S+v*s*y-i*p*y)*O,e[10]=(h*C*u-b*d*u+b*s*g-i*C*g-h*s*y+i*d*y)*O,e[11]=(v*d*u-h*p*u-v*s*g+i*p*g+h*s*S-i*d*S)*O,e[12]=H*O,e[13]=(v*C*l-b*p*l+b*s*x-i*C*x-v*s*M+i*p*M)*O,e[14]=(b*d*l-h*C*l-b*s*m+i*C*m+h*s*M-i*d*M)*O,e[15]=(h*p*l-v*d*l+v*s*m-i*p*m-h*s*x+i*d*x)*O,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,m=e.z,g=u*h,v=u*d;return this.set(g*h+s,g*d-l*m,g*m+l*d,0,g*d+l*m,v*d+s,v*m-l*h,0,g*m-l*d,v*m+l*h,u*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,m=i._w,g=u+u,v=h+h,p=d+d,x=u*g,S=u*v,b=u*p,C=h*v,M=h*p,y=d*p,U=m*g,L=m*v,w=m*p,H=s.x,z=s.y,O=s.z;return l[0]=(1-(C+y))*H,l[1]=(S+w)*H,l[2]=(b-L)*H,l[3]=0,l[4]=(S-w)*z,l[5]=(1-(x+y))*z,l[6]=(M+U)*z,l[7]=0,l[8]=(b+L)*O,l[9]=(M-U)*O,l[10]=(1-(x+C))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=to.set(l[0],l[1],l[2]).length();const h=to.set(l[4],l[5],l[6]).length(),d=to.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Vi.copy(this);const g=1/u,v=1/h,p=1/d;return Vi.elements[0]*=g,Vi.elements[1]*=g,Vi.elements[2]*=g,Vi.elements[4]*=v,Vi.elements[5]*=v,Vi.elements[6]*=v,Vi.elements[8]*=p,Vi.elements[9]*=p,Vi.elements[10]*=p,i.setFromRotationMatrix(Vi),s.x=u,s.y=h,s.z=d,this}makePerspective(e,i,s,l,u,h,d=Ua){const m=this.elements,g=2*u/(i-e),v=2*u/(s-l),p=(i+e)/(i-e),x=(s+l)/(s-l);let S,b;if(d===Ua)S=-(h+u)/(h-u),b=-2*h*u/(h-u);else if(d===Ju)S=-h/(h-u),b=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=g,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=v,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=S,m[14]=b,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=Ua){const m=this.elements,g=1/(i-e),v=1/(s-l),p=1/(h-u),x=(i+e)*g,S=(s+l)*v;let b,C;if(d===Ua)b=(h+u)*p,C=-2*p;else if(d===Ju)b=u*p,C=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*g,m[4]=0,m[8]=0,m[12]=-x,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-S,m[2]=0,m[6]=0,m[10]=C,m[14]=-b,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const to=new V,Vi=new an,QT=new V(0,0,0),JT=new V(1,1,1),ds=new V,xu=new V,pi=new V,ex=new an,nx=new Ts;class Pa{constructor(e=0,i=0,s=0,l=Pa.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],m=l[1],g=l[5],v=l[9],p=l[2],x=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-p,u),this._z=0);break;case"ZXY":this._x=Math.asin(ye(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,S),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-ye(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(ye(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-p,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return ex.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ex,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return nx.setFromEuler(this),this.setFromQuaternion(nx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pa.DEFAULT_ORDER="XYZ";class mp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $T=0;const ix=new V,eo=new Ts,Ca=new an,yu=new V,Sl=new V,tE=new V,eE=new Ts,ax=new V(1,0,0),sx=new V(0,1,0),rx=new V(0,0,1),ox={type:"added"},nE={type:"removed"},no={type:"childadded",child:null},Kd={type:"childremoved",child:null};class Qn extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$T++}),this.uuid=bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qn.DEFAULT_UP.clone();const e=new V,i=new Pa,s=new Ts,l=new V(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new an},normalMatrix:{value:new me}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=Qn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(ax,e)}rotateY(e){return this.rotateOnAxis(sx,e)}rotateZ(e){return this.rotateOnAxis(rx,e)}translateOnAxis(e,i){return ix.copy(e).applyQuaternion(this.quaternion),this.position.add(ix.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(ax,e)}translateY(e){return this.translateOnAxis(sx,e)}translateZ(e){return this.translateOnAxis(rx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?yu.copy(e):yu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(Sl,yu,this.up):Ca.lookAt(yu,Sl,this.up),this.quaternion.setFromRotationMatrix(Ca),l&&(Ca.extractRotation(l.matrixWorld),eo.setFromRotationMatrix(Ca),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ox),no.child=e,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(nE),Kd.child=e,this.dispatchEvent(Kd),Kd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ox),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,e,tE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,eE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?{min:d.boundingBox.min.toArray(),max:d.boundingBox.max.toArray()}:void 0,boundingSphere:d.boundingSphere?{radius:d.boundingSphere.radius,center:d.boundingSphere.center.toArray()}:void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function u(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let g=0,v=m.length;g<v;g++){const p=m[g];u(e.shapes,p)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,g=this.material.length;m<g;m++)d.push(u(e.materials,this.material[m]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(u(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),g=h(e.textures),v=h(e.images),p=h(e.shapes),x=h(e.skeletons),S=h(e.animations),b=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),S.length>0&&(s.animations=S),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const m=[];for(const g in d){const v=d[g];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Qn.DEFAULT_UP=new V(0,1,0);Qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ki=new V,Ra=new V,Zd=new V,wa=new V,io=new V,ao=new V,lx=new V,Qd=new V,Jd=new V,$d=new V,tm=new un,em=new un,nm=new un;class Xi{constructor(e=new V,i=new V,s=new V){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),ki.subVectors(e,i),l.cross(ki);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){ki.subVectors(l,i),Ra.subVectors(s,i),Zd.subVectors(e,i);const h=ki.dot(ki),d=ki.dot(Ra),m=ki.dot(Zd),g=Ra.dot(Ra),v=Ra.dot(Zd),p=h*g-d*d;if(p===0)return u.set(0,0,0),null;const x=1/p,S=(g*m-d*v)*x,b=(h*v-d*m)*x;return u.set(1-S-b,b,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(e,i,s,l,u,h,d,m){return this.getBarycoord(e,i,s,l,wa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,wa.x),m.addScaledVector(h,wa.y),m.addScaledVector(d,wa.z),m)}static getInterpolatedAttribute(e,i,s,l,u,h){return tm.setScalar(0),em.setScalar(0),nm.setScalar(0),tm.fromBufferAttribute(e,i),em.fromBufferAttribute(e,s),nm.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(tm,u.x),h.addScaledVector(em,u.y),h.addScaledVector(nm,u.z),h}static isFrontFacing(e,i,s,l){return ki.subVectors(s,i),Ra.subVectors(e,i),ki.cross(Ra).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),Ra.subVectors(this.a,this.b),ki.cross(Ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Xi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Xi.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;io.subVectors(l,s),ao.subVectors(u,s),Qd.subVectors(e,s);const m=io.dot(Qd),g=ao.dot(Qd);if(m<=0&&g<=0)return i.copy(s);Jd.subVectors(e,l);const v=io.dot(Jd),p=ao.dot(Jd);if(v>=0&&p<=v)return i.copy(l);const x=m*p-v*g;if(x<=0&&m>=0&&v<=0)return h=m/(m-v),i.copy(s).addScaledVector(io,h);$d.subVectors(e,u);const S=io.dot($d),b=ao.dot($d);if(b>=0&&S<=b)return i.copy(u);const C=S*g-m*b;if(C<=0&&g>=0&&b<=0)return d=g/(g-b),i.copy(s).addScaledVector(ao,d);const M=v*b-S*p;if(M<=0&&p-v>=0&&S-b>=0)return lx.subVectors(u,l),d=(p-v)/(p-v+(S-b)),i.copy(l).addScaledVector(lx,d);const y=1/(M+C+x);return h=C*y,d=x*y,i.copy(s).addScaledVector(io,h).addScaledVector(ao,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ry={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Mu={h:0,s:0,l:0};function im(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Me{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ue.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ue.workingColorSpace){if(e=hp(e,1),i=ye(i,0,1),s=ye(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=im(h,u,e+1/3),this.g=im(h,u,e),this.b=im(h,u,e-1/3)}return Ue.toWorkingColorSpace(this,l),this}setStyle(e,i=Di){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Di){const s=Ry[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Di){return Ue.fromWorkingColorSpace(kn.copy(this),e),Math.round(ye(kn.r*255,0,255))*65536+Math.round(ye(kn.g*255,0,255))*256+Math.round(ye(kn.b*255,0,255))}getHexString(e=Di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(kn.copy(this),i);const s=kn.r,l=kn.g,u=kn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let m,g;const v=(d+h)/2;if(d===h)m=0,g=0;else{const p=h-d;switch(g=v<=.5?p/(h+d):p/(2-h-d),h){case s:m=(l-u)/p+(l<u?6:0);break;case l:m=(u-s)/p+2;break;case u:m=(s-l)/p+4;break}m/=6}return e.h=m,e.s=g,e.l=v,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Di){Ue.fromWorkingColorSpace(kn.copy(this),e);const i=kn.r,s=kn.g,l=kn.b;return e!==Di?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+i,ms.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ms),e.getHSL(Mu);const s=Rl(ms.h,Mu.h,i),l=Rl(ms.s,Mu.s,i),u=Rl(ms.l,Mu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Me;Me.NAMES=Ry;let iE=0;class To extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iE++}),this.uuid=bo(),this.name="",this.type="Material",this.blending=sr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gm,this.blendDst=vm,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=W_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(s.blending=this.blending),this.side!==bs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==gm&&(s.blendSrc=this.blendSrc),this.blendDst!==vm&&(s.blendDst=this.blendDst),this.blendEquation!==nr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==vo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==W_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const m=u[d];delete m.metadata,h.push(m)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ol extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pa,this.combine=cy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vn=new V,Su=new Kt;let aE=0;class Oi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aE++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=Y_,this.updateRanges=[],this.gpuType=Na,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Su.fromBufferAttribute(this,i),Su.applyMatrix3(e),this.setXY(i,Su.x,Su.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix3(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyMatrix4(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.applyNormalMatrix(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)vn.fromBufferAttribute(this,i),vn.transformDirection(e),this.setXYZ(i,vn.x,vn.y,vn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=co(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Kn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=co(i,this.array)),i}setX(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=co(i,this.array)),i}setY(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=co(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=co(i,this.array)),i}setW(e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),s=Kn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),s=Kn(s,this.array),l=Kn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=Kn(i,this.array),s=Kn(s,this.array),l=Kn(l,this.array),u=Kn(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Y_&&(e.usage=this.usage),e}}class wy extends Oi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Dy extends Oi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class $e extends Oi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let sE=0;const wi=new an,am=new Qn,so=new V,gi=new zl,bl=new zl,wn=new V;class Dn extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sE++}),this.uuid=bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ay(e)?Dy:wy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new me().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,i,s){return wi.makeTranslation(e,i,s),this.applyMatrix4(wi),this}scale(e,i,s){return wi.makeScale(e,i,s),this.applyMatrix4(wi),this}lookAt(e){return am.lookAt(e),am.updateMatrix(),this.applyMatrix4(am.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new $e(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];gi.setFromBufferAttribute(u),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Il);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const s=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];bl.setFromBufferAttribute(d),this.morphTargetsRelative?(wn.addVectors(gi.min,bl.min),gi.expandByPoint(wn),wn.addVectors(gi.max,bl.max),gi.expandByPoint(wn)):(gi.expandByPoint(bl.min),gi.expandByPoint(bl.max))}gi.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)wn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(wn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],m=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)wn.fromBufferAttribute(d,g),m&&(so.fromBufferAttribute(e,g),wn.add(so)),l=Math.max(l,s.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let B=0;B<s.count;B++)d[B]=new V,m[B]=new V;const g=new V,v=new V,p=new V,x=new Kt,S=new Kt,b=new Kt,C=new V,M=new V;function y(B,A,T){g.fromBufferAttribute(s,B),v.fromBufferAttribute(s,A),p.fromBufferAttribute(s,T),x.fromBufferAttribute(u,B),S.fromBufferAttribute(u,A),b.fromBufferAttribute(u,T),v.sub(g),p.sub(g),S.sub(x),b.sub(x);const F=1/(S.x*b.y-b.x*S.y);isFinite(F)&&(C.copy(v).multiplyScalar(b.y).addScaledVector(p,-S.y).multiplyScalar(F),M.copy(p).multiplyScalar(S.x).addScaledVector(v,-b.x).multiplyScalar(F),d[B].add(C),d[A].add(C),d[T].add(C),m[B].add(M),m[A].add(M),m[T].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let B=0,A=U.length;B<A;++B){const T=U[B],F=T.start,et=T.count;for(let it=F,dt=F+et;it<dt;it+=3)y(e.getX(it+0),e.getX(it+1),e.getX(it+2))}const L=new V,w=new V,H=new V,z=new V;function O(B){H.fromBufferAttribute(l,B),z.copy(H);const A=d[B];L.copy(A),L.sub(H.multiplyScalar(H.dot(A))).normalize(),w.crossVectors(z,A);const F=w.dot(m[B])<0?-1:1;h.setXYZW(B,L.x,L.y,L.z,F)}for(let B=0,A=U.length;B<A;++B){const T=U[B],F=T.start,et=T.count;for(let it=F,dt=F+et;it<dt;it+=3)O(e.getX(it+0)),O(e.getX(it+1)),O(e.getX(it+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Oi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,S=s.count;x<S;x++)s.setXYZ(x,0,0,0);const l=new V,u=new V,h=new V,d=new V,m=new V,g=new V,v=new V,p=new V;if(e)for(let x=0,S=e.count;x<S;x+=3){const b=e.getX(x+0),C=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,b),u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),v.subVectors(h,u),p.subVectors(l,u),v.cross(p),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,C),g.fromBufferAttribute(s,M),d.add(v),m.add(v),g.add(v),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(C,m.x,m.y,m.z),s.setXYZ(M,g.x,g.y,g.z)}else for(let x=0,S=i.count;x<S;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,u),p.subVectors(l,u),v.cross(p),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)wn.fromBufferAttribute(e,i),wn.normalize(),e.setXYZ(i,wn.x,wn.y,wn.z)}toNonIndexed(){function e(d,m){const g=d.array,v=d.itemSize,p=d.normalized,x=new g.constructor(m.length*v);let S=0,b=0;for(let C=0,M=m.length;C<M;C++){d.isInterleavedBufferAttribute?S=m[C]*d.data.stride+d.offset:S=m[C]*v;for(let y=0;y<v;y++)x[b++]=g[S++]}return new Oi(x,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Dn,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],g=e(m,s);i.setAttribute(d,g)}const u=this.morphAttributes;for(const d in u){const m=[],g=u[d];for(let v=0,p=g.length;v<p;v++){const x=g[v],S=e(x,s);m.push(S)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(e[g]=m[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const g=s[m];e.data.attributes[m]=g.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],v=[];for(let p=0,x=g.length;p<x;p++){const S=g[p];v.push(S.toJSON(e.data))}v.length>0&&(l[m]=v,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const u=e.morphAttributes;for(const g in u){const v=[],p=u[g];for(let x=0,S=p.length;x<S;x++)v.push(p[x].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const p=h[g];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cx=new an,Zs=new Bl,bu=new Il,ux=new V,Tu=new V,Eu=new V,Au=new V,sm=new V,Cu=new V,fx=new V,Ru=new V;class rn extends Qn{constructor(e=new Dn,i=new Ol){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){Cu.set(0,0,0);for(let m=0,g=u.length;m<g;m++){const v=d[m],p=u[m];v!==0&&(sm.fromBufferAttribute(p,e),h?Cu.addScaledVector(sm,v):Cu.addScaledVector(sm.sub(i),v))}i.add(Cu)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),bu.copy(s.boundingSphere),bu.applyMatrix4(u),Zs.copy(e.ray).recast(e.near),!(bu.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(bu,ux)===null||Zs.origin.distanceToSquared(ux)>(e.far-e.near)**2))&&(cx.copy(u).invert(),Zs.copy(e.ray).applyMatrix4(cx),!(s.boundingBox!==null&&Zs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Zs)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,m=u.attributes.position,g=u.attributes.uv,v=u.attributes.uv1,p=u.attributes.normal,x=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,C=x.length;b<C;b++){const M=x[b],y=h[M.materialIndex],U=Math.max(M.start,S.start),L=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let w=U,H=L;w<H;w+=3){const z=d.getX(w),O=d.getX(w+1),B=d.getX(w+2);l=wu(this,y,e,s,g,v,p,z,O,B),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),C=Math.min(d.count,S.start+S.count);for(let M=b,y=C;M<y;M+=3){const U=d.getX(M),L=d.getX(M+1),w=d.getX(M+2);l=wu(this,h,e,s,g,v,p,U,L,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let b=0,C=x.length;b<C;b++){const M=x[b],y=h[M.materialIndex],U=Math.max(M.start,S.start),L=Math.min(m.count,Math.min(M.start+M.count,S.start+S.count));for(let w=U,H=L;w<H;w+=3){const z=w,O=w+1,B=w+2;l=wu(this,y,e,s,g,v,p,z,O,B),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),C=Math.min(m.count,S.start+S.count);for(let M=b,y=C;M<y;M+=3){const U=M,L=M+1,w=M+2;l=wu(this,h,e,s,g,v,p,U,L,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function rE(o,e,i,s,l,u,h,d){let m;if(e.side===Xn?m=s.intersectTriangle(h,u,l,!0,d):m=s.intersectTriangle(l,u,h,e.side===bs,d),m===null)return null;Ru.copy(d),Ru.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(Ru);return g<i.near||g>i.far?null:{distance:g,point:Ru.clone(),object:o}}function wu(o,e,i,s,l,u,h,d,m,g){o.getVertexPosition(d,Tu),o.getVertexPosition(m,Eu),o.getVertexPosition(g,Au);const v=rE(o,e,i,s,Tu,Eu,Au,fx);if(v){const p=new V;Xi.getBarycoord(fx,Tu,Eu,Au,p),l&&(v.uv=Xi.getInterpolatedAttribute(l,d,m,g,p,new Kt)),u&&(v.uv1=Xi.getInterpolatedAttribute(u,d,m,g,p,new Kt)),h&&(v.normal=Xi.getInterpolatedAttribute(h,d,m,g,p,new V),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:m,c:g,normal:new V,materialIndex:0};Xi.getNormal(Tu,Eu,Au,x.normal),v.face=x,v.barycoord=p}return v}class Fl extends Dn{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const m=[],g=[],v=[],p=[];let x=0,S=0;b("z","y","x",-1,-1,s,i,e,h,u,0),b("z","y","x",1,-1,s,i,-e,h,u,1),b("x","z","y",1,1,e,s,i,l,h,2),b("x","z","y",1,-1,e,s,-i,l,h,3),b("x","y","z",1,-1,e,i,s,l,u,4),b("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2));function b(C,M,y,U,L,w,H,z,O,B,A){const T=w/O,F=H/B,et=w/2,it=H/2,dt=z/2,ft=O+1,q=B+1;let rt=0,Q=0;const yt=new V;for(let St=0;St<q;St++){const Ht=St*F-it;for(let te=0;te<ft;te++){const le=te*T-et;yt[C]=le*U,yt[M]=Ht*L,yt[y]=dt,g.push(yt.x,yt.y,yt.z),yt[C]=0,yt[M]=0,yt[y]=z>0?1:-1,v.push(yt.x,yt.y,yt.z),p.push(te/O),p.push(1-St/B),rt+=1}}for(let St=0;St<B;St++)for(let Ht=0;Ht<O;Ht++){const te=x+Ht+ft*St,le=x+Ht+ft*(St+1),N=x+(Ht+1)+ft*(St+1),Y=x+(Ht+1)+ft*St;m.push(te,le,Y),m.push(le,N,Y),Q+=6}d.addGroup(S,Q,A),S+=Q,x+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Zn(o){const e={};for(let i=0;i<o.length;i++){const s=Mo(o[i]);for(const l in s)e[l]=s[l]}return e}function oE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Ny(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const Pl={clone:Mo,merge:Zn};var lE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qe extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lE,this.fragmentShader=cE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mo(e.uniforms),this.uniformsGroups=oE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Uy extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=Ua}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ps=new V,hx=new Kt,dx=new Kt;class Ni extends Uy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Ll*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,i){return this.getViewBounds(e,hx,dx),i.subVectors(dx,hx)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Cl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,g=h.fullHeight;u+=h.offsetX*l/m,i-=h.offsetY*s/g,l*=h.width/m,s*=h.height/g}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ro=-90,oo=1;class uE extends Qn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ni(ro,oo,e,i);l.layers=this.layers,this.add(l);const u=new Ni(ro,oo,e,i);u.layers=this.layers,this.add(u);const h=new Ni(ro,oo,e,i);h.layers=this.layers,this.add(h);const d=new Ni(ro,oo,e,i);d.layers=this.layers,this.add(d);const m=new Ni(ro,oo,e,i);m.layers=this.layers,this.add(m);const g=new Ni(ro,oo,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,m]=i;for(const g of i)this.remove(g);if(e===Ua)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Ju)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,m,g,v]=this.children,p=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=C,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(p,x,S),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Ly extends si{constructor(e=[],i=_o,s,l,u,h,d,m,g,v){super(e,i,s,l,u,h,d,m,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fE extends _i{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Ly(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ui}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Fl(5,5,5),u=new qe({name:"CubemapFromEquirect",uniforms:Mo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Xn,blending:La});u.uniforms.tEquirect.value=i;const h=new rn(l,u),d=i.minFilter;return i.minFilter===ar&&(i.minFilter=Ui),new uE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}class Ms extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hE={type:"move"};class rm{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,m=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const C of e.hand.values()){const M=i.getJointPose(C,s),y=this._getHandJoint(g,C);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const v=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],x=v.position.distanceTo(p.position),S=.02,b=.005;g.inputState.pinching&&x>S+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=S-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(hE)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=u!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ms;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class Oy extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pa,this.environmentIntensity=1,this.environmentRotation=new Pa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class fo extends Oi{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const om=new V,dE=new V,mE=new me;class vs{constructor(e=new V(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=om.subVectors(s,i).cross(dE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(om),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||mE.getNormalMatrix(e),l=this.coplanarPoint(om).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qs=new Il,Du=new V;class Py{constructor(e=new vs,i=new vs,s=new vs,l=new vs,u=new vs,h=new vs){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ua){const s=this.planes,l=e.elements,u=l[0],h=l[1],d=l[2],m=l[3],g=l[4],v=l[5],p=l[6],x=l[7],S=l[8],b=l[9],C=l[10],M=l[11],y=l[12],U=l[13],L=l[14],w=l[15];if(s[0].setComponents(m-u,x-g,M-S,w-y).normalize(),s[1].setComponents(m+u,x+g,M+S,w+y).normalize(),s[2].setComponents(m+h,x+v,M+b,w+U).normalize(),s[3].setComponents(m-h,x-v,M-b,w-U).normalize(),s[4].setComponents(m-d,x-p,M-C,w-L).normalize(),i===Ua)s[5].setComponents(m+d,x+p,M+C,w+L).normalize();else if(i===Ju)s[5].setComponents(d,p,C,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){return Qs.center.set(0,0,0),Qs.radius=.7071067811865476,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Du.x=l.normal.x>0?e.max.x:e.min.x,Du.y=l.normal.y>0?e.max.y:e.min.y,Du.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Du)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zy extends To{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const tf=new V,ef=new V,mx=new an,Tl=new Bl,Nu=new Il,lm=new V,px=new V;class pE extends Qn{constructor(e=new Dn,i=new zy){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,u=i.count;l<u;l++)tf.fromBufferAttribute(i,l-1),ef.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=tf.distanceTo(ef);e.setAttribute("lineDistance",new $e(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Nu.copy(s.boundingSphere),Nu.applyMatrix4(l),Nu.radius+=u,e.ray.intersectsSphere(Nu)===!1)return;mx.copy(l).invert(),Tl.copy(e.ray).applyMatrix4(mx);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,g=this.isLineSegments?2:1,v=s.index,x=s.attributes.position;if(v!==null){const S=Math.max(0,h.start),b=Math.min(v.count,h.start+h.count);for(let C=S,M=b-1;C<M;C+=g){const y=v.getX(C),U=v.getX(C+1),L=Uu(this,e,Tl,m,y,U,C);L&&i.push(L)}if(this.isLineLoop){const C=v.getX(b-1),M=v.getX(S),y=Uu(this,e,Tl,m,C,M,b-1);y&&i.push(y)}}else{const S=Math.max(0,h.start),b=Math.min(x.count,h.start+h.count);for(let C=S,M=b-1;C<M;C+=g){const y=Uu(this,e,Tl,m,C,C+1,C);y&&i.push(y)}if(this.isLineLoop){const C=Uu(this,e,Tl,m,b-1,S,b-1);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function Uu(o,e,i,s,l,u,h){const d=o.geometry.attributes.position;if(tf.fromBufferAttribute(d,l),ef.fromBufferAttribute(d,u),i.distanceSqToSegment(tf,ef,lm,px)>s)return;lm.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(lm);if(!(g<e.near||g>e.far))return{distance:g,point:px.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}class Iy extends To{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const gx=new an,tp=new Bl,Lu=new Il,Ou=new V;class gE extends Qn{constructor(e=new Dn,i=new Iy){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Lu.copy(s.boundingSphere),Lu.applyMatrix4(l),Lu.radius+=u,e.ray.intersectsSphere(Lu)===!1)return;gx.copy(l).invert(),tp.copy(e.ray).applyMatrix4(gx);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,g=s.index,p=s.attributes.position;if(g!==null){const x=Math.max(0,h.start),S=Math.min(g.count,h.start+h.count);for(let b=x,C=S;b<C;b++){const M=g.getX(b);Ou.fromBufferAttribute(p,M),vx(Ou,M,m,l,e,i,this)}}else{const x=Math.max(0,h.start),S=Math.min(p.count,h.start+h.count);for(let b=x,C=S;b<C;b++)Ou.fromBufferAttribute(p,b),vx(Ou,b,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function vx(o,e,i,s,l,u,h){const d=tp.distanceSqToPoint(o);if(d<i){const m=new V;tp.closestPointToPoint(o,m),m.applyMatrix4(s);const g=l.ray.origin.distanceTo(m);if(g<l.near||g>l.far)return;u.push({distance:g,distanceToRay:Math.sqrt(d),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class By extends si{constructor(e,i,s=or,l,u,h,d=ji,m=ji,g,v=Nl){if(v!==Nl&&v!==Ul)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,u,h,d,m,v,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class pp extends Dn{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const u=[],h=[],d=[],m=[],g=new V,v=new Kt;h.push(0,0,0),d.push(0,0,1),m.push(.5,.5);for(let p=0,x=3;p<=i;p++,x+=3){const S=s+p/i*l;g.x=e*Math.cos(S),g.y=e*Math.sin(S),h.push(g.x,g.y,g.z),d.push(0,0,1),v.x=(h[x]/e+1)/2,v.y=(h[x+1]/e+1)/2,m.push(v.x,v.y)}for(let p=1;p<=i;p++)u.push(p,p+1,0);this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class gp extends Dn{constructor(e=1,i=1,s=1,l=32,u=1,h=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:m};const g=this;l=Math.floor(l),u=Math.floor(u);const v=[],p=[],x=[],S=[];let b=0;const C=[],M=s/2;let y=0;U(),h===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(S,2));function U(){const w=new V,H=new V;let z=0;const O=(i-e)/s;for(let B=0;B<=u;B++){const A=[],T=B/u,F=T*(i-e)+e;for(let et=0;et<=l;et++){const it=et/l,dt=it*m+d,ft=Math.sin(dt),q=Math.cos(dt);H.x=F*ft,H.y=-T*s+M,H.z=F*q,p.push(H.x,H.y,H.z),w.set(ft,O,q).normalize(),x.push(w.x,w.y,w.z),S.push(it,1-T),A.push(b++)}C.push(A)}for(let B=0;B<l;B++)for(let A=0;A<u;A++){const T=C[A][B],F=C[A+1][B],et=C[A+1][B+1],it=C[A][B+1];(e>0||A!==0)&&(v.push(T,F,it),z+=3),(i>0||A!==u-1)&&(v.push(F,et,it),z+=3)}g.addGroup(y,z,0),y+=z}function L(w){const H=b,z=new Kt,O=new V;let B=0;const A=w===!0?e:i,T=w===!0?1:-1;for(let et=1;et<=l;et++)p.push(0,M*T,0),x.push(0,T,0),S.push(.5,.5),b++;const F=b;for(let et=0;et<=l;et++){const dt=et/l*m+d,ft=Math.cos(dt),q=Math.sin(dt);O.x=A*q,O.y=M*T,O.z=A*ft,p.push(O.x,O.y,O.z),x.push(0,T,0),z.x=ft*.5+.5,z.y=q*.5*T+.5,S.push(z.x,z.y),b++}for(let et=0;et<l;et++){const it=H+et,dt=F+et;w===!0?v.push(dt,dt+1,it):v.push(dt+1,dt,it),B+=3}g.addGroup(y,B,w===!0?1:2),y+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hl extends Dn{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const u=[],h=[];d(l),g(s),v(),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(u.slice(),3)),this.setAttribute("uv",new $e(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(U){const L=new V,w=new V,H=new V;for(let z=0;z<i.length;z+=3)S(i[z+0],L),S(i[z+1],w),S(i[z+2],H),m(L,w,H,U)}function m(U,L,w,H){const z=H+1,O=[];for(let B=0;B<=z;B++){O[B]=[];const A=U.clone().lerp(w,B/z),T=L.clone().lerp(w,B/z),F=z-B;for(let et=0;et<=F;et++)et===0&&B===z?O[B][et]=A:O[B][et]=A.clone().lerp(T,et/F)}for(let B=0;B<z;B++)for(let A=0;A<2*(z-B)-1;A++){const T=Math.floor(A/2);A%2===0?(x(O[B][T+1]),x(O[B+1][T]),x(O[B][T])):(x(O[B][T+1]),x(O[B+1][T+1]),x(O[B+1][T]))}}function g(U){const L=new V;for(let w=0;w<u.length;w+=3)L.x=u[w+0],L.y=u[w+1],L.z=u[w+2],L.normalize().multiplyScalar(U),u[w+0]=L.x,u[w+1]=L.y,u[w+2]=L.z}function v(){const U=new V;for(let L=0;L<u.length;L+=3){U.x=u[L+0],U.y=u[L+1],U.z=u[L+2];const w=M(U)/2/Math.PI+.5,H=y(U)/Math.PI+.5;h.push(w,1-H)}b(),p()}function p(){for(let U=0;U<h.length;U+=6){const L=h[U+0],w=h[U+2],H=h[U+4],z=Math.max(L,w,H),O=Math.min(L,w,H);z>.9&&O<.1&&(L<.2&&(h[U+0]+=1),w<.2&&(h[U+2]+=1),H<.2&&(h[U+4]+=1))}}function x(U){u.push(U.x,U.y,U.z)}function S(U,L){const w=U*3;L.x=e[w+0],L.y=e[w+1],L.z=e[w+2]}function b(){const U=new V,L=new V,w=new V,H=new V,z=new Kt,O=new Kt,B=new Kt;for(let A=0,T=0;A<u.length;A+=9,T+=6){U.set(u[A+0],u[A+1],u[A+2]),L.set(u[A+3],u[A+4],u[A+5]),w.set(u[A+6],u[A+7],u[A+8]),z.set(h[T+0],h[T+1]),O.set(h[T+2],h[T+3]),B.set(h[T+4],h[T+5]),H.copy(U).add(L).add(w).divideScalar(3);const F=M(H);C(z,T+0,U,F),C(O,T+2,L,F),C(B,T+4,w,F)}}function C(U,L,w,H){H<0&&U.x===1&&(h[L]=U.x-1),w.x===0&&w.z===0&&(h[L]=H/2/Math.PI+.5)}function M(U){return Math.atan2(U.z,-U.x)}function y(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hl(e.vertices,e.indices,e.radius,e.details)}}class vp extends Hl{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],u=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,u,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new vp(e.radius,e.detail)}}class _p extends Hl{constructor(e=1,i=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],l=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,l,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new _p(e.radius,e.detail)}}class Gl extends Dn{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),g=d+1,v=m+1,p=e/d,x=i/m,S=[],b=[],C=[],M=[];for(let y=0;y<v;y++){const U=y*x-h;for(let L=0;L<g;L++){const w=L*p-u;b.push(w,-U,0),C.push(0,0,1),M.push(L/d),M.push(1-y/m)}}for(let y=0;y<m;y++)for(let U=0;U<d;U++){const L=U+g*y,w=U+g*(y+1),H=U+1+g*(y+1),z=U+1+g*y;S.push(L,w,z),S.push(w,H,z)}this.setIndex(S),this.setAttribute("position",new $e(b,3)),this.setAttribute("normal",new $e(C,3)),this.setAttribute("uv",new $e(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.width,e.height,e.widthSegments,e.heightSegments)}}class xp extends Dn{constructor(e=.5,i=1,s=32,l=1,u=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:u,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],m=[],g=[],v=[];let p=e;const x=(i-e)/l,S=new V,b=new Kt;for(let C=0;C<=l;C++){for(let M=0;M<=s;M++){const y=u+M/s*h;S.x=p*Math.cos(y),S.y=p*Math.sin(y),m.push(S.x,S.y,S.z),g.push(0,0,1),b.x=(S.x/i+1)/2,b.y=(S.y/i+1)/2,v.push(b.x,b.y)}p+=x}for(let C=0;C<l;C++){const M=C*(s+1);for(let y=0;y<s;y++){const U=y+M,L=U,w=U+s+1,H=U+s+2,z=U+1;d.push(L,w,z),d.push(w,H,z)}}this.setIndex(d),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(g,3)),this.setAttribute("uv",new $e(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class xs extends Dn{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(h+d,Math.PI);let g=0;const v=[],p=new V,x=new V,S=[],b=[],C=[],M=[];for(let y=0;y<=s;y++){const U=[],L=y/s;let w=0;y===0&&h===0?w=.5/i:y===s&&m===Math.PI&&(w=-.5/i);for(let H=0;H<=i;H++){const z=H/i;p.x=-e*Math.cos(l+z*u)*Math.sin(h+L*d),p.y=e*Math.cos(h+L*d),p.z=e*Math.sin(l+z*u)*Math.sin(h+L*d),b.push(p.x,p.y,p.z),x.copy(p).normalize(),C.push(x.x,x.y,x.z),M.push(z+w,1-L),U.push(g++)}v.push(U)}for(let y=0;y<s;y++)for(let U=0;U<i;U++){const L=v[y][U+1],w=v[y][U],H=v[y+1][U],z=v[y+1][U+1];(y!==0||h>0)&&S.push(L,w,z),(y!==s-1||m<Math.PI)&&S.push(w,H,z)}this.setIndex(S),this.setAttribute("position",new $e(b,3)),this.setAttribute("normal",new $e(C,3)),this.setAttribute("uv",new $e(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yp extends Hl{constructor(e=1,i=0){const s=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],l=[2,1,0,0,3,2,1,3,0,2,3,1];super(s,l,e,i),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new yp(e.radius,e.detail)}}class vE extends qe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _E extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xE extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class yE extends zy{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class Mp extends Uy{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,h=u+g*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Fy extends Dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class ME extends Ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class SE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_x(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=_x();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function _x(){return performance.now()}const xx=new an;class bE{constructor(e,i,s=0,l=1/0){this.ray=new Bl(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new mp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return xx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xx),this}intersectObject(e,i=!0,s=[]){return ep(e,this,s,i),s.sort(yx),s}intersectObjects(e,i=!0,s=[]){for(let l=0,u=e.length;l<u;l++)ep(e[l],this,s,i);return s.sort(yx),s}}function yx(o,e){return o.distance-e.distance}function ep(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)ep(u[h],e,i,!0)}}class Mx{constructor(e=1,i=0,s=0){this.radius=e,this.phi=i,this.theta=s}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(ye(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class TE extends lr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Sx(o,e,i,s){const l=EE(s);switch(i){case yy:return o*e;case Sy:return o*e/l.components*l.byteLength;case cp:return o*e/l.components*l.byteLength;case by:return o*e*2/l.components*l.byteLength;case up:return o*e*2/l.components*l.byteLength;case My:return o*e*3/l.components*l.byteLength;case Li:return o*e*4/l.components*l.byteLength;case fp:return o*e*4/l.components*l.byteLength;case Gu:case Vu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ku:case Xu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case wm:case Nm:return Math.max(o,16)*Math.max(e,8)/4;case Rm:case Dm:return Math.max(o,8)*Math.max(e,8)/2;case Um:case Lm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Om:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Pm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case zm:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Im:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Bm:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Fm:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Hm:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Gm:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Vm:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case km:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Xm:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case jm:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case qm:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Wm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Ym:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case ju:case Km:case Zm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ty:case Qm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Jm:case $m:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function EE(o){switch(o){case ra:case vy:return{byteLength:1,components:1};case wl:case _y:case qi:return{byteLength:2,components:1};case op:case lp:return{byteLength:2,components:4};case or:case rp:case Na:return{byteLength:4,components:1};case xy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ap}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ap);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hy(){let o=null,e=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function AE(o){const e=new WeakMap;function i(d,m){const g=d.array,v=d.usage,p=g.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,g,v),d.onUploadCallback();let S;if(g instanceof Float32Array)S=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)S=o.SHORT;else if(g instanceof Uint32Array)S=o.UNSIGNED_INT;else if(g instanceof Int32Array)S=o.INT;else if(g instanceof Int8Array)S=o.BYTE;else if(g instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:S,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:p}}function s(d,m,g){const v=m.array,p=m.updateRanges;if(o.bindBuffer(g,d),p.length===0)o.bufferSubData(g,0,v);else{p.sort((S,b)=>S.start-b.start);let x=0;for(let S=1;S<p.length;S++){const b=p[x],C=p[S];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++x,p[x]=C)}p.length=x+1;for(let S=0,b=p.length;S<b;S++){const C=p[S];o.bufferSubData(g,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,m));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,d,m),g.version=d.version}}return{get:l,remove:u,update:h}}var CE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,RE=`#ifdef USE_ALPHAHASH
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
#endif`,wE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,DE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,UE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,LE=`#ifdef USE_AOMAP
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
#endif`,OE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PE=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,IE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,BE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,FE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,HE=`#ifdef USE_IRIDESCENCE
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
#endif`,GE=`#ifdef USE_BUMPMAP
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
#endif`,VE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,WE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,YE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,KE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ZE=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,QE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,JE=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$E=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iA="gl_FragColor = linearToOutputTexel( gl_FragColor );",aA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,oA=`#ifdef USE_ENVMAP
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
#endif`,lA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,uA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mA=`#ifdef USE_GRADIENTMAP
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
}`,pA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_A=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,xA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,yA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,TA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,EA=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,AA=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,CA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,RA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wA=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,DA=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NA=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UA=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,LA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zA=`#if defined( USE_POINTS_UV )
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
#endif`,IA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VA=`#ifdef USE_MORPHTARGETS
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
#endif`,kA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,WA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,KA=`#ifdef USE_NORMALMAP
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
#endif`,ZA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$A=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,n2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,c2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,f2=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,h2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d2=`#ifdef USE_SKINNING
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
#endif`,m2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p2=`#ifdef USE_SKINNING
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
#endif`,g2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y2=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,M2=`#ifdef USE_TRANSMISSION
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
#endif`,S2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const A2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C2=`uniform sampler2D t2D;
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U2=`#include <common>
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
}`,L2=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,O2=`#define DISTANCE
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
}`,P2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`uniform float scale;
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
}`,F2=`uniform vec3 diffuse;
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
}`,H2=`#include <common>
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
}`,G2=`uniform vec3 diffuse;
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
}`,V2=`#define LAMBERT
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
}`,k2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,X2=`#define MATCAP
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
}`,j2=`#define MATCAP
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
}`,q2=`#define NORMAL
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
}`,W2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Y2=`#define PHONG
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
}`,K2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Z2=`#define STANDARD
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
}`,Q2=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,J2=`#define TOON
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
}`,$2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tC=`uniform float size;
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
}`,eC=`uniform vec3 diffuse;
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
}`,nC=`#include <common>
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
}`,iC=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,aC=`uniform float rotation;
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
}`,sC=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:CE,alphahash_pars_fragment:RE,alphamap_fragment:wE,alphamap_pars_fragment:DE,alphatest_fragment:NE,alphatest_pars_fragment:UE,aomap_fragment:LE,aomap_pars_fragment:OE,batching_pars_vertex:PE,batching_vertex:zE,begin_vertex:IE,beginnormal_vertex:BE,bsdfs:FE,iridescence_fragment:HE,bumpmap_pars_fragment:GE,clipping_planes_fragment:VE,clipping_planes_pars_fragment:kE,clipping_planes_pars_vertex:XE,clipping_planes_vertex:jE,color_fragment:qE,color_pars_fragment:WE,color_pars_vertex:YE,color_vertex:KE,common:ZE,cube_uv_reflection_fragment:QE,defaultnormal_vertex:JE,displacementmap_pars_vertex:$E,displacementmap_vertex:tA,emissivemap_fragment:eA,emissivemap_pars_fragment:nA,colorspace_fragment:iA,colorspace_pars_fragment:aA,envmap_fragment:sA,envmap_common_pars_fragment:rA,envmap_pars_fragment:oA,envmap_pars_vertex:lA,envmap_physical_pars_fragment:xA,envmap_vertex:cA,fog_vertex:uA,fog_pars_vertex:fA,fog_fragment:hA,fog_pars_fragment:dA,gradientmap_pars_fragment:mA,lightmap_pars_fragment:pA,lights_lambert_fragment:gA,lights_lambert_pars_fragment:vA,lights_pars_begin:_A,lights_toon_fragment:yA,lights_toon_pars_fragment:MA,lights_phong_fragment:SA,lights_phong_pars_fragment:bA,lights_physical_fragment:TA,lights_physical_pars_fragment:EA,lights_fragment_begin:AA,lights_fragment_maps:CA,lights_fragment_end:RA,logdepthbuf_fragment:wA,logdepthbuf_pars_fragment:DA,logdepthbuf_pars_vertex:NA,logdepthbuf_vertex:UA,map_fragment:LA,map_pars_fragment:OA,map_particle_fragment:PA,map_particle_pars_fragment:zA,metalnessmap_fragment:IA,metalnessmap_pars_fragment:BA,morphinstance_vertex:FA,morphcolor_vertex:HA,morphnormal_vertex:GA,morphtarget_pars_vertex:VA,morphtarget_vertex:kA,normal_fragment_begin:XA,normal_fragment_maps:jA,normal_pars_fragment:qA,normal_pars_vertex:WA,normal_vertex:YA,normalmap_pars_fragment:KA,clearcoat_normal_fragment_begin:ZA,clearcoat_normal_fragment_maps:QA,clearcoat_pars_fragment:JA,iridescence_pars_fragment:$A,opaque_fragment:t2,packing:e2,premultiplied_alpha_fragment:n2,project_vertex:i2,dithering_fragment:a2,dithering_pars_fragment:s2,roughnessmap_fragment:r2,roughnessmap_pars_fragment:o2,shadowmap_pars_fragment:l2,shadowmap_pars_vertex:c2,shadowmap_vertex:u2,shadowmask_pars_fragment:f2,skinbase_vertex:h2,skinning_pars_vertex:d2,skinning_vertex:m2,skinnormal_vertex:p2,specularmap_fragment:g2,specularmap_pars_fragment:v2,tonemapping_fragment:_2,tonemapping_pars_fragment:x2,transmission_fragment:y2,transmission_pars_fragment:M2,uv_pars_fragment:S2,uv_pars_vertex:b2,uv_vertex:T2,worldpos_vertex:E2,background_vert:A2,background_frag:C2,backgroundCube_vert:R2,backgroundCube_frag:w2,cube_vert:D2,cube_frag:N2,depth_vert:U2,depth_frag:L2,distanceRGBA_vert:O2,distanceRGBA_frag:P2,equirect_vert:z2,equirect_frag:I2,linedashed_vert:B2,linedashed_frag:F2,meshbasic_vert:H2,meshbasic_frag:G2,meshlambert_vert:V2,meshlambert_frag:k2,meshmatcap_vert:X2,meshmatcap_frag:j2,meshnormal_vert:q2,meshnormal_frag:W2,meshphong_vert:Y2,meshphong_frag:K2,meshphysical_vert:Z2,meshphysical_frag:Q2,meshtoon_vert:J2,meshtoon_frag:$2,points_vert:tC,points_frag:eC,shadow_vert:nC,shadow_frag:iC,sprite_vert:aC,sprite_frag:sC},zt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},sa={basic:{uniforms:Zn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Zn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Me(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Zn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Zn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Zn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Me(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Zn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Zn([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Zn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Zn([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Zn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Zn([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Zn([zt.common,zt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Zn([zt.lights,zt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};sa.physical={uniforms:Zn([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Pu={r:0,b:0,g:0},Js=new Pa,rC=new an;function oC(o,e,i,s,l,u,h){const d=new Me(0);let m=u===!0?0:1,g,v,p=null,x=0,S=null;function b(L){let w=L.isScene===!0?L.background:null;return w&&w.isTexture&&(w=(L.backgroundBlurriness>0?i:e).get(w)),w}function C(L){let w=!1;const H=b(L);H===null?y(d,m):H&&H.isColor&&(y(H,1),w=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,w){const H=b(w);H&&(H.isCubeTexture||H.mapping===nf)?(v===void 0&&(v=new rn(new Fl(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Mo(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,O,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Js.copy(w.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),v.material.uniforms.envMap.value=H,v.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(rC.makeRotationFromEuler(Js)),v.material.toneMapped=Ue.getTransfer(H.colorSpace)!==Fe,(p!==H||x!==H.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,p=H,x=H.version,S=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):H&&H.isTexture&&(g===void 0&&(g=new rn(new Gl(2,2),new qe({name:"BackgroundMaterial",uniforms:Mo(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=H,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.toneMapped=Ue.getTransfer(H.colorSpace)!==Fe,H.matrixAutoUpdate===!0&&H.updateMatrix(),g.material.uniforms.uvTransform.value.copy(H.matrix),(p!==H||x!==H.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,p=H,x=H.version,S=o.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null))}function y(L,w){L.getRGB(Pu,Ny(o)),s.buffers.color.setClear(Pu.r,Pu.g,Pu.b,w,h)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,w=1){d.set(L),m=w,y(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(L){m=L,y(d,m)},render:C,addToRenderList:M,dispose:U}}function lC(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let u=l,h=!1;function d(T,F,et,it,dt){let ft=!1;const q=p(it,et,F);u!==q&&(u=q,g(u.object)),ft=S(T,it,et,dt),ft&&b(T,it,et,dt),dt!==null&&e.update(dt,o.ELEMENT_ARRAY_BUFFER),(ft||h)&&(h=!1,w(T,F,et,it),dt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(dt).buffer))}function m(){return o.createVertexArray()}function g(T){return o.bindVertexArray(T)}function v(T){return o.deleteVertexArray(T)}function p(T,F,et){const it=et.wireframe===!0;let dt=s[T.id];dt===void 0&&(dt={},s[T.id]=dt);let ft=dt[F.id];ft===void 0&&(ft={},dt[F.id]=ft);let q=ft[it];return q===void 0&&(q=x(m()),ft[it]=q),q}function x(T){const F=[],et=[],it=[];for(let dt=0;dt<i;dt++)F[dt]=0,et[dt]=0,it[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:et,attributeDivisors:it,object:T,attributes:{},index:null}}function S(T,F,et,it){const dt=u.attributes,ft=F.attributes;let q=0;const rt=et.getAttributes();for(const Q in rt)if(rt[Q].location>=0){const St=dt[Q];let Ht=ft[Q];if(Ht===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(Ht=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(Ht=T.instanceColor)),St===void 0||St.attribute!==Ht||Ht&&St.data!==Ht.data)return!0;q++}return u.attributesNum!==q||u.index!==it}function b(T,F,et,it){const dt={},ft=F.attributes;let q=0;const rt=et.getAttributes();for(const Q in rt)if(rt[Q].location>=0){let St=ft[Q];St===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(St=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(St=T.instanceColor));const Ht={};Ht.attribute=St,St&&St.data&&(Ht.data=St.data),dt[Q]=Ht,q++}u.attributes=dt,u.attributesNum=q,u.index=it}function C(){const T=u.newAttributes;for(let F=0,et=T.length;F<et;F++)T[F]=0}function M(T){y(T,0)}function y(T,F){const et=u.newAttributes,it=u.enabledAttributes,dt=u.attributeDivisors;et[T]=1,it[T]===0&&(o.enableVertexAttribArray(T),it[T]=1),dt[T]!==F&&(o.vertexAttribDivisor(T,F),dt[T]=F)}function U(){const T=u.newAttributes,F=u.enabledAttributes;for(let et=0,it=F.length;et<it;et++)F[et]!==T[et]&&(o.disableVertexAttribArray(et),F[et]=0)}function L(T,F,et,it,dt,ft,q){q===!0?o.vertexAttribIPointer(T,F,et,dt,ft):o.vertexAttribPointer(T,F,et,it,dt,ft)}function w(T,F,et,it){C();const dt=it.attributes,ft=et.getAttributes(),q=F.defaultAttributeValues;for(const rt in ft){const Q=ft[rt];if(Q.location>=0){let yt=dt[rt];if(yt===void 0&&(rt==="instanceMatrix"&&T.instanceMatrix&&(yt=T.instanceMatrix),rt==="instanceColor"&&T.instanceColor&&(yt=T.instanceColor)),yt!==void 0){const St=yt.normalized,Ht=yt.itemSize,te=e.get(yt);if(te===void 0)continue;const le=te.buffer,N=te.type,Y=te.bytesPerElement,mt=N===o.INT||N===o.UNSIGNED_INT||yt.gpuType===rp;if(yt.isInterleavedBufferAttribute){const lt=yt.data,Tt=lt.stride,Pt=yt.offset;if(lt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<Q.locationSize;Rt++)y(Q.location+Rt,lt.meshPerAttribute);T.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Rt=0;Rt<Q.locationSize;Rt++)M(Q.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,le);for(let Rt=0;Rt<Q.locationSize;Rt++)L(Q.location+Rt,Ht/Q.locationSize,N,St,Tt*Y,(Pt+Ht/Q.locationSize*Rt)*Y,mt)}else{if(yt.isInstancedBufferAttribute){for(let lt=0;lt<Q.locationSize;lt++)y(Q.location+lt,yt.meshPerAttribute);T.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let lt=0;lt<Q.locationSize;lt++)M(Q.location+lt);o.bindBuffer(o.ARRAY_BUFFER,le);for(let lt=0;lt<Q.locationSize;lt++)L(Q.location+lt,Ht/Q.locationSize,N,St,Ht*Y,Ht/Q.locationSize*lt*Y,mt)}}else if(q!==void 0){const St=q[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Q.location,St);break;case 3:o.vertexAttrib3fv(Q.location,St);break;case 4:o.vertexAttrib4fv(Q.location,St);break;default:o.vertexAttrib1fv(Q.location,St)}}}}U()}function H(){B();for(const T in s){const F=s[T];for(const et in F){const it=F[et];for(const dt in it)v(it[dt].object),delete it[dt];delete F[et]}delete s[T]}}function z(T){if(s[T.id]===void 0)return;const F=s[T.id];for(const et in F){const it=F[et];for(const dt in it)v(it[dt].object),delete it[dt];delete F[et]}delete s[T.id]}function O(T){for(const F in s){const et=s[F];if(et[T.id]===void 0)continue;const it=et[T.id];for(const dt in it)v(it[dt].object),delete it[dt];delete et[T.id]}}function B(){A(),h=!0,u!==l&&(u=l,g(u.object))}function A(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:B,resetDefaultState:A,dispose:H,releaseStatesOfGeometry:z,releaseStatesOfProgram:O,initAttributes:C,enableAttribute:M,disableUnusedAttributes:U}}function cC(o,e,i){let s;function l(g){s=g}function u(g,v){o.drawArrays(s,g,v),i.update(v,s,1)}function h(g,v,p){p!==0&&(o.drawArraysInstanced(s,g,v,p),i.update(v,s,p))}function d(g,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,p);let S=0;for(let b=0;b<p;b++)S+=v[b];i.update(S,s,1)}function m(g,v,p,x){if(p===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let b=0;b<g.length;b++)h(g[b],v[b],x[b]);else{S.multiDrawArraysInstancedWEBGL(s,g,0,v,0,x,0,p);let b=0;for(let C=0;C<p;C++)b+=v[C]*x[C];i.update(b,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function uC(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Li&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const B=O===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ra&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Na&&!B)}function m(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=m(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const p=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=b>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:p,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:w,vertexTextures:H,maxSamples:z}}function fC(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new vs,d=new me,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const S=p.length!==0||x||s!==0||l;return l=x,s=p.length,S},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(p,x){i=v(p,x,0)},this.setState=function(p,x,S){const b=p.clippingPlanes,C=p.clipIntersection,M=p.clipShadows,y=o.get(p);if(!l||b===null||b.length===0||u&&!M)u?v(null):g();else{const U=u?0:s,L=U*4;let w=y.clippingState||null;m.value=w,w=v(b,x,L,S);for(let H=0;H!==L;++H)w[H]=i[H];y.clippingState=w,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=U}};function g(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,x,S,b){const C=p!==null?p.length:0;let M=null;if(C!==0){if(M=m.value,b!==!0||M===null){const y=S+C*4,U=x.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<y)&&(M=new Float32Array(y));for(let L=0,w=S;L!==C;++L,w+=4)h.copy(p[L]).applyMatrix4(U,d),h.normal.toArray(M,w),M[w+3]=h.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,M}}function hC(o){let e=new WeakMap;function i(h,d){return d===Em?h.mapping=_o:d===Am&&(h.mapping=xo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Em||d===Am)if(e.has(h)){const m=e.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const g=new fE(m.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",l),i(g.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const ho=4,bx=[.125,.215,.35,.446,.526,.582],ir=20,cm=new Mp,Tx=new Me;let um=null,fm=0,hm=0,dm=!1;const tr=(1+Math.sqrt(5))/2,lo=1/tr,Ex=[new V(-tr,lo,0),new V(tr,lo,0),new V(-lo,0,tr),new V(lo,0,tr),new V(0,tr,-lo),new V(0,tr,lo),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],dC=new V;class Ax{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=dC}=u;um=this._renderer.getRenderTarget(),fm=this._renderer.getActiveCubeFace(),hm=this._renderer.getActiveMipmapLevel(),dm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(um,fm,hm),this._renderer.xr.enabled=dm,e.scissorTest=!1,zu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===_o||e.mapping===xo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),um=this._renderer.getRenderTarget(),fm=this._renderer.getActiveCubeFace(),hm=this._renderer.getActiveMipmapLevel(),dm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:qi,format:Li,colorSpace:yo,depthBuffer:!1},l=Cx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cx(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mC(u)),this._blurMaterial=pC(u,e,i)}return l}_compileMaterial(e){const i=new rn(this._lodPlanes[0],e);this._renderer.compile(i,cm)}_sceneToCubeUV(e,i,s,l,u){const m=new Ni(90,1,i,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,S=p.toneMapping;p.getClearColor(Tx),p.toneMapping=Ss,p.autoClear=!1;const b=new Ol({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),C=new rn(new Fl,b);let M=!1;const y=e.background;y?y.isColor&&(b.color.copy(y),e.background=null,M=!0):(b.color.copy(Tx),M=!0);for(let U=0;U<6;U++){const L=U%3;L===0?(m.up.set(0,g[U],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+v[U],u.y,u.z)):L===1?(m.up.set(0,0,g[U]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+v[U],u.z)):(m.up.set(0,g[U],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+v[U]));const w=this._cubeSize;zu(l,L*w,U>2?w:0,w,w),p.setRenderTarget(l),M&&p.render(C,m),p.render(e,m)}C.geometry.dispose(),C.material.dispose(),p.toneMapping=S,p.autoClear=x,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===_o||e.mapping===xo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=wx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rx());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new rn(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const m=this._cubeSize;zu(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,cm)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=Ex[(l-u-1)%Ex.length];this._blur(e,u-1,u,h,d)}i.autoClear=s}_blur(e,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",u),this._halfBlur(h,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,h,d){const m=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new rn(this._lodPlanes[l],g),x=g.uniforms,S=this._sizeLods[s]-1,b=isFinite(u)?Math.PI/(2*S):2*Math.PI/(2*ir-1),C=u/b,M=isFinite(u)?1+Math.floor(v*C):ir;M>ir&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ir}`);const y=[];let U=0;for(let O=0;O<ir;++O){const B=O/C,A=Math.exp(-B*B/2);y.push(A),O===0?U+=A:O<M&&(U+=2*A)}for(let O=0;O<y.length;O++)y[O]=y[O]/U;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=b,x.mipInt.value=L-s;const w=this._sizeLods[l],H=3*w*(l>L-ho?l-L+ho:0),z=4*(this._cubeSize-w);zu(i,H,z,3*w,2*w),m.setRenderTarget(i),m.render(p,cm)}}function mC(o){const e=[],i=[],s=[];let l=o;const u=o-ho+1+bx.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-ho?m=bx[h-o+ho-1]:h===0&&(m=0),s.push(m);const g=1/(d-2),v=-g,p=1+g,x=[v,v,p,v,p,p,v,v,p,p,v,p],S=6,b=6,C=3,M=2,y=1,U=new Float32Array(C*b*S),L=new Float32Array(M*b*S),w=new Float32Array(y*b*S);for(let z=0;z<S;z++){const O=z%3*2/3-1,B=z>2?0:-1,A=[O,B,0,O+2/3,B,0,O+2/3,B+1,0,O,B,0,O+2/3,B+1,0,O,B+1,0];U.set(A,C*b*z),L.set(x,M*b*z);const T=[z,z,z,z,z,z];w.set(T,y*b*z)}const H=new Dn;H.setAttribute("position",new Oi(U,C)),H.setAttribute("uv",new Oi(L,M)),H.setAttribute("faceIndex",new Oi(w,y)),e.push(H),l>ho&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Cx(o,e,i){const s=new _i(o,e,i);return s.texture.mapping=nf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function zu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function pC(o,e,i){const s=new Float32Array(ir),l=new V(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Sp(),fragmentShader:`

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
		`,blending:La,depthTest:!1,depthWrite:!1})}function Rx(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sp(),fragmentShader:`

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
		`,blending:La,depthTest:!1,depthWrite:!1})}function wx(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:La,depthTest:!1,depthWrite:!1})}function Sp(){return`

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
	`}function gC(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,g=m===Em||m===Am,v=m===_o||m===xo;if(g||v){let p=e.get(d);const x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Ax(o)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return g&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new Ax(o)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function l(d){let m=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&m++;return m===g}function u(d){const m=d.target;m.removeEventListener("dispose",u);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function vC(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&qu("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function _C(o,e,i,s){const l={},u=new WeakMap;function h(p){const x=p.target;x.index!==null&&e.remove(x.index);for(const b in x.attributes)e.remove(x.attributes[b]);x.removeEventListener("dispose",h),delete l[x.id];const S=u.get(x);S&&(e.remove(S),u.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(p,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function m(p){const x=p.attributes;for(const S in x)e.update(x[S],o.ARRAY_BUFFER)}function g(p){const x=[],S=p.index,b=p.attributes.position;let C=0;if(S!==null){const U=S.array;C=S.version;for(let L=0,w=U.length;L<w;L+=3){const H=U[L+0],z=U[L+1],O=U[L+2];x.push(H,z,z,O,O,H)}}else if(b!==void 0){const U=b.array;C=b.version;for(let L=0,w=U.length/3-1;L<w;L+=3){const H=L+0,z=L+1,O=L+2;x.push(H,z,z,O,O,H)}}else return;const M=new(Ay(x)?Dy:wy)(x,1);M.version=C;const y=u.get(p);y&&e.remove(y),u.set(p,M)}function v(p){const x=u.get(p);if(x){const S=p.index;S!==null&&x.version<S.version&&g(p)}else g(p);return u.get(p)}return{get:d,update:m,getWireframeAttribute:v}}function xC(o,e,i){let s;function l(x){s=x}let u,h;function d(x){u=x.type,h=x.bytesPerElement}function m(x,S){o.drawElements(s,S,u,x*h),i.update(S,s,1)}function g(x,S,b){b!==0&&(o.drawElementsInstanced(s,S,u,x*h,b),i.update(S,s,b))}function v(x,S,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,x,0,b);let M=0;for(let y=0;y<b;y++)M+=S[y];i.update(M,s,1)}function p(x,S,b,C){if(b===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<x.length;y++)g(x[y]/h,S[y],C[y]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,u,x,0,C,0,b);let y=0;for(let U=0;U<b;U++)y+=S[U]*C[U];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function yC(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function MC(o,e,i){const s=new WeakMap,l=new un;function u(h,d,m){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==p){let T=function(){B.dispose(),s.delete(d),d.removeEventListener("dispose",T)};var S=T;x!==void 0&&x.texture.dispose();const b=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let w=0;b===!0&&(w=1),C===!0&&(w=2),M===!0&&(w=3);let H=d.attributes.position.count*w,z=1;H>e.maxTextureSize&&(z=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const O=new Float32Array(H*z*4*p),B=new Cy(O,H,z,p);B.type=Na,B.needsUpdate=!0;const A=w*4;for(let F=0;F<p;F++){const et=y[F],it=U[F],dt=L[F],ft=H*z*4*F;for(let q=0;q<et.count;q++){const rt=q*A;b===!0&&(l.fromBufferAttribute(et,q),O[ft+rt+0]=l.x,O[ft+rt+1]=l.y,O[ft+rt+2]=l.z,O[ft+rt+3]=0),C===!0&&(l.fromBufferAttribute(it,q),O[ft+rt+4]=l.x,O[ft+rt+5]=l.y,O[ft+rt+6]=l.z,O[ft+rt+7]=0),M===!0&&(l.fromBufferAttribute(dt,q),O[ft+rt+8]=l.x,O[ft+rt+9]=l.y,O[ft+rt+10]=l.z,O[ft+rt+11]=dt.itemSize===4?l.w:1)}}x={count:p,texture:B,size:new Kt(H,z)},s.set(d,x),d.addEventListener("dispose",T)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let M=0;M<g.length;M++)b+=g[M];const C=d.morphTargetsRelative?1:1-b;m.getUniforms().setValue(o,"morphTargetBaseInfluence",C),m.getUniforms().setValue(o,"morphTargetInfluences",g)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function SC(o,e,i,s){let l=new WeakMap;function u(m){const g=s.render.frame,v=m.geometry,p=e.get(m,v);if(l.get(p)!==g&&(e.update(p),l.set(p,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==g&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,g))),m.isSkinnedMesh){const x=m.skeleton;l.get(x)!==g&&(x.update(),l.set(x,g))}return p}function h(){l=new WeakMap}function d(m){const g=m.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:u,dispose:h}}const Gy=new si,Dx=new By(1,1),Vy=new Cy,ky=new KT,Xy=new Ly,Nx=[],Ux=[],Lx=new Float32Array(16),Ox=new Float32Array(9),Px=new Float32Array(4);function Eo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=Nx[l];if(u===void 0&&(u=new Float32Array(l),Nx[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function Mn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Sn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function af(o,e){let i=Ux[e];i===void 0&&(i=new Int32Array(e),Ux[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function bC(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function TC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2fv(this.addr,e),Sn(i,e)}}function EC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Mn(i,e))return;o.uniform3fv(this.addr,e),Sn(i,e)}}function AC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4fv(this.addr,e),Sn(i,e)}}function CC(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Sn(i,e)}else{if(Mn(i,s))return;Px.set(s),o.uniformMatrix2fv(this.addr,!1,Px),Sn(i,s)}}function RC(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Sn(i,e)}else{if(Mn(i,s))return;Ox.set(s),o.uniformMatrix3fv(this.addr,!1,Ox),Sn(i,s)}}function wC(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Sn(i,e)}else{if(Mn(i,s))return;Lx.set(s),o.uniformMatrix4fv(this.addr,!1,Lx),Sn(i,s)}}function DC(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function NC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2iv(this.addr,e),Sn(i,e)}}function UC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3iv(this.addr,e),Sn(i,e)}}function LC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4iv(this.addr,e),Sn(i,e)}}function OC(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function PC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Mn(i,e))return;o.uniform2uiv(this.addr,e),Sn(i,e)}}function zC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Mn(i,e))return;o.uniform3uiv(this.addr,e),Sn(i,e)}}function IC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Mn(i,e))return;o.uniform4uiv(this.addr,e),Sn(i,e)}}function BC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(Dx.compareFunction=Ey,u=Dx):u=Gy,i.setTexture2D(e||u,l)}function FC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||ky,l)}function HC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Xy,l)}function GC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Vy,l)}function VC(o){switch(o){case 5126:return bC;case 35664:return TC;case 35665:return EC;case 35666:return AC;case 35674:return CC;case 35675:return RC;case 35676:return wC;case 5124:case 35670:return DC;case 35667:case 35671:return NC;case 35668:case 35672:return UC;case 35669:case 35673:return LC;case 5125:return OC;case 36294:return PC;case 36295:return zC;case 36296:return IC;case 35678:case 36198:case 36298:case 36306:case 35682:return BC;case 35679:case 36299:case 36307:return FC;case 35680:case 36300:case 36308:case 36293:return HC;case 36289:case 36303:case 36311:case 36292:return GC}}function kC(o,e){o.uniform1fv(this.addr,e)}function XC(o,e){const i=Eo(e,this.size,2);o.uniform2fv(this.addr,i)}function jC(o,e){const i=Eo(e,this.size,3);o.uniform3fv(this.addr,i)}function qC(o,e){const i=Eo(e,this.size,4);o.uniform4fv(this.addr,i)}function WC(o,e){const i=Eo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function YC(o,e){const i=Eo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function KC(o,e){const i=Eo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function ZC(o,e){o.uniform1iv(this.addr,e)}function QC(o,e){o.uniform2iv(this.addr,e)}function JC(o,e){o.uniform3iv(this.addr,e)}function $C(o,e){o.uniform4iv(this.addr,e)}function t3(o,e){o.uniform1uiv(this.addr,e)}function e3(o,e){o.uniform2uiv(this.addr,e)}function n3(o,e){o.uniform3uiv(this.addr,e)}function i3(o,e){o.uniform4uiv(this.addr,e)}function a3(o,e,i){const s=this.cache,l=e.length,u=af(i,l);Mn(s,u)||(o.uniform1iv(this.addr,u),Sn(s,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Gy,u[h])}function s3(o,e,i){const s=this.cache,l=e.length,u=af(i,l);Mn(s,u)||(o.uniform1iv(this.addr,u),Sn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||ky,u[h])}function r3(o,e,i){const s=this.cache,l=e.length,u=af(i,l);Mn(s,u)||(o.uniform1iv(this.addr,u),Sn(s,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Xy,u[h])}function o3(o,e,i){const s=this.cache,l=e.length,u=af(i,l);Mn(s,u)||(o.uniform1iv(this.addr,u),Sn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Vy,u[h])}function l3(o){switch(o){case 5126:return kC;case 35664:return XC;case 35665:return jC;case 35666:return qC;case 35674:return WC;case 35675:return YC;case 35676:return KC;case 5124:case 35670:return ZC;case 35667:case 35671:return QC;case 35668:case 35672:return JC;case 35669:case 35673:return $C;case 5125:return t3;case 36294:return e3;case 36295:return n3;case 36296:return i3;case 35678:case 36198:case 36298:case 36306:case 35682:return a3;case 35679:case 36299:case 36307:return s3;case 35680:case 36300:case 36308:case 36293:return r3;case 36289:case 36303:case 36311:case 36292:return o3}}class c3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=VC(i.type)}}class u3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=l3(i.type)}}class f3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const mm=/(\w+)(\])?(\[|\.)?/g;function zx(o,e){o.seq.push(e),o.map[e.id]=e}function h3(o,e,i){const s=o.name,l=s.length;for(mm.lastIndex=0;;){const u=mm.exec(s),h=mm.lastIndex;let d=u[1];const m=u[2]==="]",g=u[3];if(m&&(d=d|0),g===void 0||g==="["&&h+2===l){zx(i,g===void 0?new c3(d,o,e):new u3(d,o,e));break}else{let p=i.map[d];p===void 0&&(p=new f3(d),zx(i,p)),i=p}}}class Wu{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);h3(u,h,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Ix(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const d3=37297;let m3=0;function p3(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Bx=new me;function g3(o){Ue._getMatrix(Bx,Ue.workingColorSpace,o);const e=`mat3( ${Bx.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case Qu:return[e,"LinearTransferOETF"];case Fe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Fx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const h=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+p3(o.getShaderSource(e),h)}else return l}function v3(o,e){const i=g3(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function _3(o,e){let i;switch(e){case uy:i="Linear";break;case fy:i="Reinhard";break;case hy:i="Cineon";break;case sp:i="ACESFilmic";break;case my:i="AgX";break;case py:i="Neutral";break;case dy:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Iu=new V;function x3(){Ue.getLuminanceCoefficients(Iu);const o=Iu.x.toFixed(4),e=Iu.y.toFixed(4),i=Iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function M3(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function S3(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function El(o){return o!==""}function Hx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const b3=/^[ \t]*#include +<([\w\d./]+)>/gm;function np(o){return o.replace(b3,E3)}const T3=new Map;function E3(o,e){let i=_e[e];if(i===void 0){const s=T3.get(e);if(s!==void 0)i=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return np(i)}const A3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vx(o){return o.replace(A3,C3)}function C3(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function kx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function R3(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ly?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===jb?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Da&&(e="SHADOWMAP_TYPE_VSM"),e}function w3(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case _o:case xo:e="ENVMAP_TYPE_CUBE";break;case nf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D3(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case xo:e="ENVMAP_MODE_REFRACTION";break}return e}function N3(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case cy:e="ENVMAP_BLENDING_MULTIPLY";break;case uT:e="ENVMAP_BLENDING_MIX";break;case fT:e="ENVMAP_BLENDING_ADD";break}return e}function U3(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function L3(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=R3(i),g=w3(i),v=D3(i),p=N3(i),x=U3(i),S=y3(i),b=M3(u),C=l.createProgram();let M,y,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(El).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(El).join(`
`),y.length>0&&(y+=`
`)):(M=[kx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),y=[kx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ss?"#define TONE_MAPPING":"",i.toneMapping!==Ss?_e.tonemapping_pars_fragment:"",i.toneMapping!==Ss?_3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,v3("linearToOutputTexel",i.outputColorSpace),x3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(El).join(`
`)),h=np(h),h=Hx(h,i),h=Gx(h,i),d=np(d),d=Hx(d,i),d=Gx(d,i),h=Vx(h),d=Vx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===K_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===K_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=U+M+h,w=U+y+d,H=Ix(l,l.VERTEX_SHADER,L),z=Ix(l,l.FRAGMENT_SHADER,w);l.attachShader(C,H),l.attachShader(C,z),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function O(F){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(C).trim(),it=l.getShaderInfoLog(H).trim(),dt=l.getShaderInfoLog(z).trim();let ft=!0,q=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(ft=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,C,H,z);else{const rt=Fx(l,H,"vertex"),Q=Fx(l,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+et+`
`+rt+`
`+Q)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(it===""||dt==="")&&(q=!1);q&&(F.diagnostics={runnable:ft,programLog:et,vertexShader:{log:it,prefix:M},fragmentShader:{log:dt,prefix:y}})}l.deleteShader(H),l.deleteShader(z),B=new Wu(l,C),A=S3(l,C)}let B;this.getUniforms=function(){return B===void 0&&O(this),B};let A;this.getAttributes=function(){return A===void 0&&O(this),A};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=l.getProgramParameter(C,d3)),T},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=m3++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=H,this.fragmentShader=z,this}let O3=0;class P3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new z3(e),i.set(e,s)),s}}class z3{constructor(e){this.id=O3++,this.code=e,this.usedTimes=0}}function I3(o,e,i,s,l,u,h){const d=new mp,m=new P3,g=new Set,v=[],p=l.logarithmicDepthBuffer,x=l.vertexTextures;let S=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(A){return g.add(A),A===0?"uv":`uv${A}`}function M(A,T,F,et,it){const dt=et.fog,ft=it.geometry,q=A.isMeshStandardMaterial?et.environment:null,rt=(A.isMeshStandardMaterial?i:e).get(A.envMap||q),Q=rt&&rt.mapping===nf?rt.image.height:null,yt=b[A.type];A.precision!==null&&(S=l.getMaxPrecision(A.precision),S!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",S,"instead."));const St=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ht=St!==void 0?St.length:0;let te=0;ft.morphAttributes.position!==void 0&&(te=1),ft.morphAttributes.normal!==void 0&&(te=2),ft.morphAttributes.color!==void 0&&(te=3);let le,N,Y,mt;if(yt){const Re=sa[yt];le=Re.vertexShader,N=Re.fragmentShader}else le=A.vertexShader,N=A.fragmentShader,m.update(A),Y=m.getVertexShaderID(A),mt=m.getFragmentShaderID(A);const lt=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Pt=it.isInstancedMesh===!0,Rt=it.isBatchedMesh===!0,Et=!!A.map,Nt=!!A.matcap,ne=!!rt,G=!!A.aoMap,Ze=!!A.lightMap,re=!!A.bumpMap,Zt=!!A.normalMap,Ct=!!A.displacementMap,pe=!!A.emissiveMap,Xt=!!A.metalnessMap,P=!!A.roughnessMap,R=A.anisotropy>0,at=A.clearcoat>0,_t=A.dispersion>0,Mt=A.iridescence>0,pt=A.sheen>0,jt=A.transmission>0,Lt=R&&!!A.anisotropyMap,Wt=at&&!!A.clearcoatMap,Jt=at&&!!A.clearcoatNormalMap,bt=at&&!!A.clearcoatRoughnessMap,Gt=Mt&&!!A.iridescenceMap,$t=Mt&&!!A.iridescenceThicknessMap,ae=pt&&!!A.sheenColorMap,Vt=pt&&!!A.sheenRoughnessMap,ve=!!A.specularMap,ue=!!A.specularColorMap,ge=!!A.specularIntensityMap,j=jt&&!!A.transmissionMap,Bt=jt&&!!A.thicknessMap,ht=!!A.gradientMap,xt=!!A.alphaMap,It=A.alphaTest>0,Ft=!!A.alphaHash,fe=!!A.extensions;let tn=Ss;A.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(tn=o.toneMapping);const bn={shaderID:yt,shaderType:A.type,shaderName:A.name,vertexShader:le,fragmentShader:N,defines:A.defines,customVertexShaderID:Y,customFragmentShaderID:mt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:S,batching:Rt,batchingColor:Rt&&it._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&it.instanceColor!==null,instancingMorph:Pt&&it.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:yo,alphaToCoverage:!!A.alphaToCoverage,map:Et,matcap:Nt,envMap:ne,envMapMode:ne&&rt.mapping,envMapCubeUVHeight:Q,aoMap:G,lightMap:Ze,bumpMap:re,normalMap:Zt,displacementMap:x&&Ct,emissiveMap:pe,normalMapObjectSpace:Zt&&A.normalMapType===gT,normalMapTangentSpace:Zt&&A.normalMapType===pT,metalnessMap:Xt,roughnessMap:P,anisotropy:R,anisotropyMap:Lt,clearcoat:at,clearcoatMap:Wt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:bt,dispersion:_t,iridescence:Mt,iridescenceMap:Gt,iridescenceThicknessMap:$t,sheen:pt,sheenColorMap:ae,sheenRoughnessMap:Vt,specularMap:ve,specularColorMap:ue,specularIntensityMap:ge,transmission:jt,transmissionMap:j,thicknessMap:Bt,gradientMap:ht,opaque:A.transparent===!1&&A.blending===sr&&A.alphaToCoverage===!1,alphaMap:xt,alphaTest:It,alphaHash:Ft,combine:A.combine,mapUv:Et&&C(A.map.channel),aoMapUv:G&&C(A.aoMap.channel),lightMapUv:Ze&&C(A.lightMap.channel),bumpMapUv:re&&C(A.bumpMap.channel),normalMapUv:Zt&&C(A.normalMap.channel),displacementMapUv:Ct&&C(A.displacementMap.channel),emissiveMapUv:pe&&C(A.emissiveMap.channel),metalnessMapUv:Xt&&C(A.metalnessMap.channel),roughnessMapUv:P&&C(A.roughnessMap.channel),anisotropyMapUv:Lt&&C(A.anisotropyMap.channel),clearcoatMapUv:Wt&&C(A.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&C(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&C(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&C(A.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&C(A.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&C(A.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&C(A.sheenRoughnessMap.channel),specularMapUv:ve&&C(A.specularMap.channel),specularColorMapUv:ue&&C(A.specularColorMap.channel),specularIntensityMapUv:ge&&C(A.specularIntensityMap.channel),transmissionMapUv:j&&C(A.transmissionMap.channel),thicknessMapUv:Bt&&C(A.thicknessMap.channel),alphaMapUv:xt&&C(A.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Zt||R),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:it.isPoints===!0&&!!ft.attributes.uv&&(Et||xt),fog:!!dt,useFog:A.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:Tt,skinning:it.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:te,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:A.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:tn,decodeVideoTexture:Et&&A.map.isVideoTexture===!0&&Ue.getTransfer(A.map.colorSpace)===Fe,decodeVideoTextureEmissive:pe&&A.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(A.emissiveMap.colorSpace)===Fe,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===vi,flipSided:A.side===Xn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:fe&&A.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&A.extensions.multiDraw===!0||Rt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return bn.vertexUv1s=g.has(1),bn.vertexUv2s=g.has(2),bn.vertexUv3s=g.has(3),g.clear(),bn}function y(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const F in A.defines)T.push(F),T.push(A.defines[F]);return A.isRawShaderMaterial===!1&&(U(T,A),L(T,A),T.push(o.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function U(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function L(A,T){d.disableAll(),T.supportsVertexTextures&&d.enable(0),T.instancing&&d.enable(1),T.instancingColor&&d.enable(2),T.instancingMorph&&d.enable(3),T.matcap&&d.enable(4),T.envMap&&d.enable(5),T.normalMapObjectSpace&&d.enable(6),T.normalMapTangentSpace&&d.enable(7),T.clearcoat&&d.enable(8),T.iridescence&&d.enable(9),T.alphaTest&&d.enable(10),T.vertexColors&&d.enable(11),T.vertexAlphas&&d.enable(12),T.vertexUv1s&&d.enable(13),T.vertexUv2s&&d.enable(14),T.vertexUv3s&&d.enable(15),T.vertexTangents&&d.enable(16),T.anisotropy&&d.enable(17),T.alphaHash&&d.enable(18),T.batching&&d.enable(19),T.dispersion&&d.enable(20),T.batchingColor&&d.enable(21),A.push(d.mask),d.disableAll(),T.fog&&d.enable(0),T.useFog&&d.enable(1),T.flatShading&&d.enable(2),T.logarithmicDepthBuffer&&d.enable(3),T.reverseDepthBuffer&&d.enable(4),T.skinning&&d.enable(5),T.morphTargets&&d.enable(6),T.morphNormals&&d.enable(7),T.morphColors&&d.enable(8),T.premultipliedAlpha&&d.enable(9),T.shadowMapEnabled&&d.enable(10),T.doubleSided&&d.enable(11),T.flipSided&&d.enable(12),T.useDepthPacking&&d.enable(13),T.dithering&&d.enable(14),T.transmission&&d.enable(15),T.sheen&&d.enable(16),T.opaque&&d.enable(17),T.pointsUvs&&d.enable(18),T.decodeVideoTexture&&d.enable(19),T.decodeVideoTextureEmissive&&d.enable(20),T.alphaToCoverage&&d.enable(21),A.push(d.mask)}function w(A){const T=b[A.type];let F;if(T){const et=sa[T];F=Pl.clone(et.uniforms)}else F=A.uniforms;return F}function H(A,T){let F;for(let et=0,it=v.length;et<it;et++){const dt=v[et];if(dt.cacheKey===T){F=dt,++F.usedTimes;break}}return F===void 0&&(F=new L3(o,T,A,u),v.push(F)),F}function z(A){if(--A.usedTimes===0){const T=v.indexOf(A);v[T]=v[v.length-1],v.pop(),A.destroy()}}function O(A){m.remove(A)}function B(){m.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:w,acquireProgram:H,releaseProgram:z,releaseShaderCache:O,programs:v,dispose:B}}function B3(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function F3(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Xx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function jx(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(p,x,S,b,C,M){let y=o[e];return y===void 0?(y={id:p.id,object:p,geometry:x,material:S,groupOrder:b,renderOrder:p.renderOrder,z:C,group:M},o[e]=y):(y.id=p.id,y.object=p,y.geometry=x,y.material=S,y.groupOrder=b,y.renderOrder=p.renderOrder,y.z=C,y.group=M),e++,y}function d(p,x,S,b,C,M){const y=h(p,x,S,b,C,M);S.transmission>0?s.push(y):S.transparent===!0?l.push(y):i.push(y)}function m(p,x,S,b,C,M){const y=h(p,x,S,b,C,M);S.transmission>0?s.unshift(y):S.transparent===!0?l.unshift(y):i.unshift(y)}function g(p,x){i.length>1&&i.sort(p||F3),s.length>1&&s.sort(x||Xx),l.length>1&&l.sort(x||Xx)}function v(){for(let p=e,x=o.length;p<x;p++){const S=o[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:m,finish:v,sort:g}}function H3(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new jx,o.set(s,[h])):l>=u.length?(h=new jx,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function G3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new V,color:new Me};break;case"SpotLight":i={position:new V,direction:new V,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new V,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new V,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new V,halfWidth:new V,halfHeight:new V};break}return o[e.id]=i,i}}}function V3(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let k3=0;function X3(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function j3(o){const e=new G3,i=V3(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new V);const l=new V,u=new an,h=new an;function d(g){let v=0,p=0,x=0;for(let A=0;A<9;A++)s.probe[A].set(0,0,0);let S=0,b=0,C=0,M=0,y=0,U=0,L=0,w=0,H=0,z=0,O=0;g.sort(X3);for(let A=0,T=g.length;A<T;A++){const F=g[A],et=F.color,it=F.intensity,dt=F.distance,ft=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=et.r*it,p+=et.g*it,x+=et.b*it;else if(F.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(F.sh.coefficients[q],it);O++}else if(F.isDirectionalLight){const q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const rt=F.shadow,Q=i.get(F);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,s.directionalShadow[S]=Q,s.directionalShadowMap[S]=ft,s.directionalShadowMatrix[S]=F.shadow.matrix,U++}s.directional[S]=q,S++}else if(F.isSpotLight){const q=e.get(F);q.position.setFromMatrixPosition(F.matrixWorld),q.color.copy(et).multiplyScalar(it),q.distance=dt,q.coneCos=Math.cos(F.angle),q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),q.decay=F.decay,s.spot[C]=q;const rt=F.shadow;if(F.map&&(s.spotLightMap[H]=F.map,H++,rt.updateMatrices(F),F.castShadow&&z++),s.spotLightMatrix[C]=rt.matrix,F.castShadow){const Q=i.get(F);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,s.spotShadow[C]=Q,s.spotShadowMap[C]=ft,w++}C++}else if(F.isRectAreaLight){const q=e.get(F);q.color.copy(et).multiplyScalar(it),q.halfWidth.set(F.width*.5,0,0),q.halfHeight.set(0,F.height*.5,0),s.rectArea[M]=q,M++}else if(F.isPointLight){const q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),q.distance=F.distance,q.decay=F.decay,F.castShadow){const rt=F.shadow,Q=i.get(F);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,Q.shadowCameraNear=rt.camera.near,Q.shadowCameraFar=rt.camera.far,s.pointShadow[b]=Q,s.pointShadowMap[b]=ft,s.pointShadowMatrix[b]=F.shadow.matrix,L++}s.point[b]=q,b++}else if(F.isHemisphereLight){const q=e.get(F);q.skyColor.copy(F.color).multiplyScalar(it),q.groundColor.copy(F.groundColor).multiplyScalar(it),s.hemi[y]=q,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=zt.LTC_FLOAT_1,s.rectAreaLTC2=zt.LTC_FLOAT_2):(s.rectAreaLTC1=zt.LTC_HALF_1,s.rectAreaLTC2=zt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=x;const B=s.hash;(B.directionalLength!==S||B.pointLength!==b||B.spotLength!==C||B.rectAreaLength!==M||B.hemiLength!==y||B.numDirectionalShadows!==U||B.numPointShadows!==L||B.numSpotShadows!==w||B.numSpotMaps!==H||B.numLightProbes!==O)&&(s.directional.length=S,s.spot.length=C,s.rectArea.length=M,s.point.length=b,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=w+H-z,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=O,B.directionalLength=S,B.pointLength=b,B.spotLength=C,B.rectAreaLength=M,B.hemiLength=y,B.numDirectionalShadows=U,B.numPointShadows=L,B.numSpotShadows=w,B.numSpotMaps=H,B.numLightProbes=O,s.version=k3++)}function m(g,v){let p=0,x=0,S=0,b=0,C=0;const M=v.matrixWorldInverse;for(let y=0,U=g.length;y<U;y++){const L=g[y];if(L.isDirectionalLight){const w=s.directional[p];w.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),p++}else if(L.isSpotLight){const w=s.spot[S];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),S++}else if(L.isRectAreaLight){const w=s.rectArea[b];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),h.identity(),u.copy(L.matrixWorld),u.premultiply(M),h.extractRotation(u),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),b++}else if(L.isPointLight){const w=s.point[x];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),x++}else if(L.isHemisphereLight){const w=s.hemi[C];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(M),C++}}}return{setup:d,setupView:m,state:s}}function qx(o){const e=new j3(o),i=[],s=[];function l(v){g.camera=v,i.length=0,s.length=0}function u(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function m(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:d,setupLightsView:m,pushLight:u,pushShadow:h}}function q3(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new qx(o),e.set(l,[d])):u>=h.length?(d=new qx(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const W3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function K3(o,e,i){let s=new Py;const l=new Kt,u=new Kt,h=new un,d=new _E({depthPacking:mT}),m=new xE,g={},v=i.maxTextureSize,p={[bs]:Xn,[Xn]:bs,[vi]:vi},x=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:W3,fragmentShader:Y3}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const b=new Dn;b.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new rn(b,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ly;let y=this.type;this.render=function(z,O,B){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||z.length===0)return;const A=o.getRenderTarget(),T=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),et=o.state;et.setBlending(La),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const it=y!==Da&&this.type===Da,dt=y===Da&&this.type!==Da;for(let ft=0,q=z.length;ft<q;ft++){const rt=z[ft],Q=rt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const yt=Q.getFrameExtents();if(l.multiply(yt),u.copy(Q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/yt.x),l.x=u.x*yt.x,Q.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/yt.y),l.y=u.y*yt.y,Q.mapSize.y=u.y)),Q.map===null||it===!0||dt===!0){const Ht=this.type!==Da?{minFilter:ji,magFilter:ji}:{};Q.map!==null&&Q.map.dispose(),Q.map=new _i(l.x,l.y,Ht),Q.map.texture.name=rt.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const St=Q.getViewportCount();for(let Ht=0;Ht<St;Ht++){const te=Q.getViewport(Ht);h.set(u.x*te.x,u.y*te.y,u.x*te.z,u.y*te.w),et.viewport(h),Q.updateMatrices(rt,Ht),s=Q.getFrustum(),w(O,B,Q.camera,rt,this.type)}Q.isPointLightShadow!==!0&&this.type===Da&&U(Q,B),Q.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(A,T,F)};function U(z,O){const B=e.update(C);x.defines.VSM_SAMPLES!==z.blurSamples&&(x.defines.VSM_SAMPLES=z.blurSamples,S.defines.VSM_SAMPLES=z.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new _i(l.x,l.y)),x.uniforms.shadow_pass.value=z.map.texture,x.uniforms.resolution.value=z.mapSize,x.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(O,null,B,x,C,null),S.uniforms.shadow_pass.value=z.mapPass.texture,S.uniforms.resolution.value=z.mapSize,S.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(O,null,B,S,C,null)}function L(z,O,B,A){let T=null;const F=B.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(F!==void 0)T=F;else if(T=B.isPointLight===!0?m:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const et=T.uuid,it=O.uuid;let dt=g[et];dt===void 0&&(dt={},g[et]=dt);let ft=dt[it];ft===void 0&&(ft=T.clone(),dt[it]=ft,O.addEventListener("dispose",H)),T=ft}if(T.visible=O.visible,T.wireframe=O.wireframe,A===Da?T.side=O.shadowSide!==null?O.shadowSide:O.side:T.side=O.shadowSide!==null?O.shadowSide:p[O.side],T.alphaMap=O.alphaMap,T.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,T.map=O.map,T.clipShadows=O.clipShadows,T.clippingPlanes=O.clippingPlanes,T.clipIntersection=O.clipIntersection,T.displacementMap=O.displacementMap,T.displacementScale=O.displacementScale,T.displacementBias=O.displacementBias,T.wireframeLinewidth=O.wireframeLinewidth,T.linewidth=O.linewidth,B.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const et=o.properties.get(T);et.light=B}return T}function w(z,O,B,A,T){if(z.visible===!1)return;if(z.layers.test(O.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&T===Da)&&(!z.frustumCulled||s.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,z.matrixWorld);const it=e.update(z),dt=z.material;if(Array.isArray(dt)){const ft=it.groups;for(let q=0,rt=ft.length;q<rt;q++){const Q=ft[q],yt=dt[Q.materialIndex];if(yt&&yt.visible){const St=L(z,yt,A,T);z.onBeforeShadow(o,z,O,B,it,St,Q),o.renderBufferDirect(B,null,it,St,z,Q),z.onAfterShadow(o,z,O,B,it,St,Q)}}}else if(dt.visible){const ft=L(z,dt,A,T);z.onBeforeShadow(o,z,O,B,it,ft,null),o.renderBufferDirect(B,null,it,ft,z,null),z.onAfterShadow(o,z,O,B,it,ft,null)}}const et=z.children;for(let it=0,dt=et.length;it<dt;it++)w(et[it],O,B,A,T)}function H(z){z.target.removeEventListener("dispose",H);for(const B in g){const A=g[B],T=z.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const Z3={[_m]:xm,[ym]:bm,[Mm]:Tm,[vo]:Sm,[xm]:_m,[bm]:ym,[Tm]:Mm,[Sm]:vo};function Q3(o,e){function i(){let j=!1;const Bt=new un;let ht=null;const xt=new un(0,0,0,0);return{setMask:function(It){ht!==It&&!j&&(o.colorMask(It,It,It,It),ht=It)},setLocked:function(It){j=It},setClear:function(It,Ft,fe,tn,bn){bn===!0&&(It*=tn,Ft*=tn,fe*=tn),Bt.set(It,Ft,fe,tn),xt.equals(Bt)===!1&&(o.clearColor(It,Ft,fe,tn),xt.copy(Bt))},reset:function(){j=!1,ht=null,xt.set(-1,0,0,0)}}}function s(){let j=!1,Bt=!1,ht=null,xt=null,It=null;return{setReversed:function(Ft){if(Bt!==Ft){const fe=e.get("EXT_clip_control");Ft?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),Bt=Ft;const tn=It;It=null,this.setClear(tn)}},getReversed:function(){return Bt},setTest:function(Ft){Ft?lt(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(Ft){ht!==Ft&&!j&&(o.depthMask(Ft),ht=Ft)},setFunc:function(Ft){if(Bt&&(Ft=Z3[Ft]),xt!==Ft){switch(Ft){case _m:o.depthFunc(o.NEVER);break;case xm:o.depthFunc(o.ALWAYS);break;case ym:o.depthFunc(o.LESS);break;case vo:o.depthFunc(o.LEQUAL);break;case Mm:o.depthFunc(o.EQUAL);break;case Sm:o.depthFunc(o.GEQUAL);break;case bm:o.depthFunc(o.GREATER);break;case Tm:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=Ft}},setLocked:function(Ft){j=Ft},setClear:function(Ft){It!==Ft&&(Bt&&(Ft=1-Ft),o.clearDepth(Ft),It=Ft)},reset:function(){j=!1,ht=null,xt=null,It=null,Bt=!1}}}function l(){let j=!1,Bt=null,ht=null,xt=null,It=null,Ft=null,fe=null,tn=null,bn=null;return{setTest:function(Re){j||(Re?lt(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Re){Bt!==Re&&!j&&(o.stencilMask(Re),Bt=Re)},setFunc:function(Re,Qe,Tn){(ht!==Re||xt!==Qe||It!==Tn)&&(o.stencilFunc(Re,Qe,Tn),ht=Re,xt=Qe,It=Tn)},setOp:function(Re,Qe,Tn){(Ft!==Re||fe!==Qe||tn!==Tn)&&(o.stencilOp(Re,Qe,Tn),Ft=Re,fe=Qe,tn=Tn)},setLocked:function(Re){j=Re},setClear:function(Re){bn!==Re&&(o.clearStencil(Re),bn=Re)},reset:function(){j=!1,Bt=null,ht=null,xt=null,It=null,Ft=null,fe=null,tn=null,bn=null}}}const u=new i,h=new s,d=new l,m=new WeakMap,g=new WeakMap;let v={},p={},x=new WeakMap,S=[],b=null,C=!1,M=null,y=null,U=null,L=null,w=null,H=null,z=null,O=new Me(0,0,0),B=0,A=!1,T=null,F=null,et=null,it=null,dt=null;const ft=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,rt=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=rt>=1):Q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=rt>=2);let yt=null,St={};const Ht=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),le=new un().fromArray(Ht),N=new un().fromArray(te);function Y(j,Bt,ht,xt){const It=new Uint8Array(4),Ft=o.createTexture();o.bindTexture(j,Ft),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let fe=0;fe<ht;fe++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(Bt,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,It):o.texImage2D(Bt+fe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,It);return Ft}const mt={};mt[o.TEXTURE_2D]=Y(o.TEXTURE_2D,o.TEXTURE_2D,1),mt[o.TEXTURE_CUBE_MAP]=Y(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[o.TEXTURE_2D_ARRAY]=Y(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),mt[o.TEXTURE_3D]=Y(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),lt(o.DEPTH_TEST),h.setFunc(vo),re(!1),Zt(X_),lt(o.CULL_FACE),G(La);function lt(j){v[j]!==!0&&(o.enable(j),v[j]=!0)}function Tt(j){v[j]!==!1&&(o.disable(j),v[j]=!1)}function Pt(j,Bt){return p[j]!==Bt?(o.bindFramebuffer(j,Bt),p[j]=Bt,j===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Bt),j===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Bt),!0):!1}function Rt(j,Bt){let ht=S,xt=!1;if(j){ht=x.get(Bt),ht===void 0&&(ht=[],x.set(Bt,ht));const It=j.textures;if(ht.length!==It.length||ht[0]!==o.COLOR_ATTACHMENT0){for(let Ft=0,fe=It.length;Ft<fe;Ft++)ht[Ft]=o.COLOR_ATTACHMENT0+Ft;ht.length=It.length,xt=!0}}else ht[0]!==o.BACK&&(ht[0]=o.BACK,xt=!0);xt&&o.drawBuffers(ht)}function Et(j){return b!==j?(o.useProgram(j),b=j,!0):!1}const Nt={[nr]:o.FUNC_ADD,[Wb]:o.FUNC_SUBTRACT,[Yb]:o.FUNC_REVERSE_SUBTRACT};Nt[Kb]=o.MIN,Nt[Zb]=o.MAX;const ne={[Qb]:o.ZERO,[Jb]:o.ONE,[$b]:o.SRC_COLOR,[gm]:o.SRC_ALPHA,[sT]:o.SRC_ALPHA_SATURATE,[iT]:o.DST_COLOR,[eT]:o.DST_ALPHA,[tT]:o.ONE_MINUS_SRC_COLOR,[vm]:o.ONE_MINUS_SRC_ALPHA,[aT]:o.ONE_MINUS_DST_COLOR,[nT]:o.ONE_MINUS_DST_ALPHA,[rT]:o.CONSTANT_COLOR,[oT]:o.ONE_MINUS_CONSTANT_COLOR,[lT]:o.CONSTANT_ALPHA,[cT]:o.ONE_MINUS_CONSTANT_ALPHA};function G(j,Bt,ht,xt,It,Ft,fe,tn,bn,Re){if(j===La){C===!0&&(Tt(o.BLEND),C=!1);return}if(C===!1&&(lt(o.BLEND),C=!0),j!==qb){if(j!==M||Re!==A){if((y!==nr||w!==nr)&&(o.blendEquation(o.FUNC_ADD),y=nr,w=nr),Re)switch(j){case sr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rr:o.blendFunc(o.ONE,o.ONE);break;case j_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case q_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case sr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rr:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case j_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case q_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}U=null,L=null,H=null,z=null,O.set(0,0,0),B=0,M=j,A=Re}return}It=It||Bt,Ft=Ft||ht,fe=fe||xt,(Bt!==y||It!==w)&&(o.blendEquationSeparate(Nt[Bt],Nt[It]),y=Bt,w=It),(ht!==U||xt!==L||Ft!==H||fe!==z)&&(o.blendFuncSeparate(ne[ht],ne[xt],ne[Ft],ne[fe]),U=ht,L=xt,H=Ft,z=fe),(tn.equals(O)===!1||bn!==B)&&(o.blendColor(tn.r,tn.g,tn.b,bn),O.copy(tn),B=bn),M=j,A=!1}function Ze(j,Bt){j.side===vi?Tt(o.CULL_FACE):lt(o.CULL_FACE);let ht=j.side===Xn;Bt&&(ht=!ht),re(ht),j.blending===sr&&j.transparent===!1?G(La):G(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),h.setFunc(j.depthFunc),h.setTest(j.depthTest),h.setMask(j.depthWrite),u.setMask(j.colorWrite);const xt=j.stencilWrite;d.setTest(xt),xt&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),pe(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(j){T!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),T=j)}function Zt(j){j!==kb?(lt(o.CULL_FACE),j!==F&&(j===X_?o.cullFace(o.BACK):j===Xb?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),F=j}function Ct(j){j!==et&&(q&&o.lineWidth(j),et=j)}function pe(j,Bt,ht){j?(lt(o.POLYGON_OFFSET_FILL),(it!==Bt||dt!==ht)&&(o.polygonOffset(Bt,ht),it=Bt,dt=ht)):Tt(o.POLYGON_OFFSET_FILL)}function Xt(j){j?lt(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function P(j){j===void 0&&(j=o.TEXTURE0+ft-1),yt!==j&&(o.activeTexture(j),yt=j)}function R(j,Bt,ht){ht===void 0&&(yt===null?ht=o.TEXTURE0+ft-1:ht=yt);let xt=St[ht];xt===void 0&&(xt={type:void 0,texture:void 0},St[ht]=xt),(xt.type!==j||xt.texture!==Bt)&&(yt!==ht&&(o.activeTexture(ht),yt=ht),o.bindTexture(j,Bt||mt[j]),xt.type=j,xt.texture=Bt)}function at(){const j=St[yt];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function _t(){try{o.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Mt(){try{o.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pt(){try{o.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function jt(){try{o.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Wt(){try{o.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Jt(){try{o.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function bt(){try{o.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Gt(){try{o.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $t(){try{o.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ae(j){le.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),le.copy(j))}function Vt(j){N.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),N.copy(j))}function ve(j,Bt){let ht=g.get(Bt);ht===void 0&&(ht=new WeakMap,g.set(Bt,ht));let xt=ht.get(j);xt===void 0&&(xt=o.getUniformBlockIndex(Bt,j.name),ht.set(j,xt))}function ue(j,Bt){const xt=g.get(Bt).get(j);m.get(Bt)!==xt&&(o.uniformBlockBinding(Bt,xt,j.__bindingPointIndex),m.set(Bt,xt))}function ge(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},yt=null,St={},p={},x=new WeakMap,S=[],b=null,C=!1,M=null,y=null,U=null,L=null,w=null,H=null,z=null,O=new Me(0,0,0),B=0,A=!1,T=null,F=null,et=null,it=null,dt=null,le.set(0,0,o.canvas.width,o.canvas.height),N.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:lt,disable:Tt,bindFramebuffer:Pt,drawBuffers:Rt,useProgram:Et,setBlending:G,setMaterial:Ze,setFlipSided:re,setCullFace:Zt,setLineWidth:Ct,setPolygonOffset:pe,setScissorTest:Xt,activeTexture:P,bindTexture:R,unbindTexture:at,compressedTexImage2D:_t,compressedTexImage3D:Mt,texImage2D:Gt,texImage3D:$t,updateUBOMapping:ve,uniformBlockBinding:ue,texStorage2D:Jt,texStorage3D:bt,texSubImage2D:pt,texSubImage3D:jt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Wt,scissor:ae,viewport:Vt,reset:ge}}function J3(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Kt,v=new WeakMap;let p;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,R){return S?new OffscreenCanvas(P,R):$u("canvas")}function C(P,R,at){let _t=1;const Mt=Xt(P);if((Mt.width>at||Mt.height>at)&&(_t=at/Math.max(Mt.width,Mt.height)),_t<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const pt=Math.floor(_t*Mt.width),jt=Math.floor(_t*Mt.height);p===void 0&&(p=b(pt,jt));const Lt=R?b(pt,jt):p;return Lt.width=pt,Lt.height=jt,Lt.getContext("2d").drawImage(P,0,0,pt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+jt+")."),Lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),P;return P}function M(P){return P.generateMipmaps}function y(P){o.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(P,R,at,_t,Mt=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pt=R;if(R===o.RED&&(at===o.FLOAT&&(pt=o.R32F),at===o.HALF_FLOAT&&(pt=o.R16F),at===o.UNSIGNED_BYTE&&(pt=o.R8)),R===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(pt=o.R8UI),at===o.UNSIGNED_SHORT&&(pt=o.R16UI),at===o.UNSIGNED_INT&&(pt=o.R32UI),at===o.BYTE&&(pt=o.R8I),at===o.SHORT&&(pt=o.R16I),at===o.INT&&(pt=o.R32I)),R===o.RG&&(at===o.FLOAT&&(pt=o.RG32F),at===o.HALF_FLOAT&&(pt=o.RG16F),at===o.UNSIGNED_BYTE&&(pt=o.RG8)),R===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(pt=o.RG8UI),at===o.UNSIGNED_SHORT&&(pt=o.RG16UI),at===o.UNSIGNED_INT&&(pt=o.RG32UI),at===o.BYTE&&(pt=o.RG8I),at===o.SHORT&&(pt=o.RG16I),at===o.INT&&(pt=o.RG32I)),R===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),at===o.UNSIGNED_INT&&(pt=o.RGB32UI),at===o.BYTE&&(pt=o.RGB8I),at===o.SHORT&&(pt=o.RGB16I),at===o.INT&&(pt=o.RGB32I)),R===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),at===o.UNSIGNED_INT&&(pt=o.RGBA32UI),at===o.BYTE&&(pt=o.RGBA8I),at===o.SHORT&&(pt=o.RGBA16I),at===o.INT&&(pt=o.RGBA32I)),R===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),R===o.RGBA){const jt=Mt?Qu:Ue.getTransfer(_t);at===o.FLOAT&&(pt=o.RGBA32F),at===o.HALF_FLOAT&&(pt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(pt=jt===Fe?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function w(P,R){let at;return P?R===null||R===or||R===Dl?at=o.DEPTH24_STENCIL8:R===Na?at=o.DEPTH32F_STENCIL8:R===wl&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===or||R===Dl?at=o.DEPTH_COMPONENT24:R===Na?at=o.DEPTH_COMPONENT32F:R===wl&&(at=o.DEPTH_COMPONENT16),at}function H(P,R){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==ji&&P.minFilter!==Ui?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function z(P){const R=P.target;R.removeEventListener("dispose",z),B(R),R.isVideoTexture&&v.delete(R)}function O(P){const R=P.target;R.removeEventListener("dispose",O),T(R)}function B(P){const R=s.get(P);if(R.__webglInit===void 0)return;const at=P.source,_t=x.get(at);if(_t){const Mt=_t[R.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&A(P),Object.keys(_t).length===0&&x.delete(at)}s.remove(P)}function A(P){const R=s.get(P);o.deleteTexture(R.__webglTexture);const at=P.source,_t=x.get(at);delete _t[R.__cacheKey],h.memory.textures--}function T(P){const R=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(R.__webglFramebuffer[_t]))for(let Mt=0;Mt<R.__webglFramebuffer[_t].length;Mt++)o.deleteFramebuffer(R.__webglFramebuffer[_t][Mt]);else o.deleteFramebuffer(R.__webglFramebuffer[_t]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[_t])}else{if(Array.isArray(R.__webglFramebuffer))for(let _t=0;_t<R.__webglFramebuffer.length;_t++)o.deleteFramebuffer(R.__webglFramebuffer[_t]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let _t=0;_t<R.__webglColorRenderbuffer.length;_t++)R.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[_t]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const at=P.textures;for(let _t=0,Mt=at.length;_t<Mt;_t++){const pt=s.get(at[_t]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),s.remove(at[_t])}s.remove(P)}let F=0;function et(){F=0}function it(){const P=F;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),F+=1,P}function dt(P){const R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function ft(P,R){const at=s.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.version>0&&at.__version!==P.version){const _t=P.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(at,P,R);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+R)}function q(P,R){const at=s.get(P);if(P.version>0&&at.__version!==P.version){N(at,P,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+R)}function rt(P,R){const at=s.get(P);if(P.version>0&&at.__version!==P.version){N(at,P,R);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+R)}function Q(P,R){const at=s.get(P);if(P.version>0&&at.__version!==P.version){Y(at,P,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+R)}const yt={[Zu]:o.REPEAT,[ys]:o.CLAMP_TO_EDGE,[Cm]:o.MIRRORED_REPEAT},St={[ji]:o.NEAREST,[hT]:o.NEAREST_MIPMAP_NEAREST,[hu]:o.NEAREST_MIPMAP_LINEAR,[Ui]:o.LINEAR,[Hd]:o.LINEAR_MIPMAP_NEAREST,[ar]:o.LINEAR_MIPMAP_LINEAR},Ht={[vT]:o.NEVER,[bT]:o.ALWAYS,[_T]:o.LESS,[Ey]:o.LEQUAL,[xT]:o.EQUAL,[ST]:o.GEQUAL,[yT]:o.GREATER,[MT]:o.NOTEQUAL};function te(P,R){if(R.type===Na&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ui||R.magFilter===Hd||R.magFilter===hu||R.magFilter===ar||R.minFilter===Ui||R.minFilter===Hd||R.minFilter===hu||R.minFilter===ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,yt[R.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,yt[R.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,yt[R.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,St[R.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,St[R.minFilter]),R.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Ht[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ji||R.minFilter!==hu&&R.minFilter!==ar||R.type===Na&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function le(P,R){let at=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",z));const _t=R.source;let Mt=x.get(_t);Mt===void 0&&(Mt={},x.set(_t,Mt));const pt=dt(R);if(pt!==P.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),Mt[pt].usedTimes++;const jt=Mt[P.__cacheKey];jt!==void 0&&(Mt[P.__cacheKey].usedTimes--,jt.usedTimes===0&&A(R)),P.__cacheKey=pt,P.__webglTexture=Mt[pt].texture}return at}function N(P,R,at){let _t=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_t=o.TEXTURE_3D);const Mt=le(P,R),pt=R.source;i.bindTexture(_t,P.__webglTexture,o.TEXTURE0+at);const jt=s.get(pt);if(pt.version!==jt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+at);const Lt=Ue.getPrimaries(Ue.workingColorSpace),Wt=R.colorSpace===_s?null:Ue.getPrimaries(R.colorSpace),Jt=R.colorSpace===_s||Lt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let bt=C(R.image,!1,l.maxTextureSize);bt=pe(R,bt);const Gt=u.convert(R.format,R.colorSpace),$t=u.convert(R.type);let ae=L(R.internalFormat,Gt,$t,R.colorSpace,R.isVideoTexture);te(_t,R);let Vt;const ve=R.mipmaps,ue=R.isVideoTexture!==!0,ge=jt.__version===void 0||Mt===!0,j=pt.dataReady,Bt=H(R,bt);if(R.isDepthTexture)ae=w(R.format===Ul,R.type),ge&&(ue?i.texStorage2D(o.TEXTURE_2D,1,ae,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,ae,bt.width,bt.height,0,Gt,$t,null));else if(R.isDataTexture)if(ve.length>0){ue&&ge&&i.texStorage2D(o.TEXTURE_2D,Bt,ae,ve[0].width,ve[0].height);for(let ht=0,xt=ve.length;ht<xt;ht++)Vt=ve[ht],ue?j&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Vt.width,Vt.height,Gt,$t,Vt.data):i.texImage2D(o.TEXTURE_2D,ht,ae,Vt.width,Vt.height,0,Gt,$t,Vt.data);R.generateMipmaps=!1}else ue?(ge&&i.texStorage2D(o.TEXTURE_2D,Bt,ae,bt.width,bt.height),j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,Gt,$t,bt.data)):i.texImage2D(o.TEXTURE_2D,0,ae,bt.width,bt.height,0,Gt,$t,bt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ue&&ge&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Bt,ae,ve[0].width,ve[0].height,bt.depth);for(let ht=0,xt=ve.length;ht<xt;ht++)if(Vt=ve[ht],R.format!==Li)if(Gt!==null)if(ue){if(j)if(R.layerUpdates.size>0){const It=Sx(Vt.width,Vt.height,R.format,R.type);for(const Ft of R.layerUpdates){const fe=Vt.data.subarray(Ft*It/Vt.data.BYTES_PER_ELEMENT,(Ft+1)*It/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,Ft,Vt.width,Vt.height,1,Gt,fe)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,Vt.width,Vt.height,bt.depth,Gt,Vt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ht,ae,Vt.width,Vt.height,bt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?j&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,Vt.width,Vt.height,bt.depth,Gt,$t,Vt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ht,ae,Vt.width,Vt.height,bt.depth,0,Gt,$t,Vt.data)}else{ue&&ge&&i.texStorage2D(o.TEXTURE_2D,Bt,ae,ve[0].width,ve[0].height);for(let ht=0,xt=ve.length;ht<xt;ht++)Vt=ve[ht],R.format!==Li?Gt!==null?ue?j&&i.compressedTexSubImage2D(o.TEXTURE_2D,ht,0,0,Vt.width,Vt.height,Gt,Vt.data):i.compressedTexImage2D(o.TEXTURE_2D,ht,ae,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?j&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Vt.width,Vt.height,Gt,$t,Vt.data):i.texImage2D(o.TEXTURE_2D,ht,ae,Vt.width,Vt.height,0,Gt,$t,Vt.data)}else if(R.isDataArrayTexture)if(ue){if(ge&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Bt,ae,bt.width,bt.height,bt.depth),j)if(R.layerUpdates.size>0){const ht=Sx(bt.width,bt.height,R.format,R.type);for(const xt of R.layerUpdates){const It=bt.data.subarray(xt*ht/bt.data.BYTES_PER_ELEMENT,(xt+1)*ht/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,bt.width,bt.height,1,Gt,$t,It)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Gt,$t,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ae,bt.width,bt.height,bt.depth,0,Gt,$t,bt.data);else if(R.isData3DTexture)ue?(ge&&i.texStorage3D(o.TEXTURE_3D,Bt,ae,bt.width,bt.height,bt.depth),j&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Gt,$t,bt.data)):i.texImage3D(o.TEXTURE_3D,0,ae,bt.width,bt.height,bt.depth,0,Gt,$t,bt.data);else if(R.isFramebufferTexture){if(ge)if(ue)i.texStorage2D(o.TEXTURE_2D,Bt,ae,bt.width,bt.height);else{let ht=bt.width,xt=bt.height;for(let It=0;It<Bt;It++)i.texImage2D(o.TEXTURE_2D,It,ae,ht,xt,0,Gt,$t,null),ht>>=1,xt>>=1}}else if(ve.length>0){if(ue&&ge){const ht=Xt(ve[0]);i.texStorage2D(o.TEXTURE_2D,Bt,ae,ht.width,ht.height)}for(let ht=0,xt=ve.length;ht<xt;ht++)Vt=ve[ht],ue?j&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Gt,$t,Vt):i.texImage2D(o.TEXTURE_2D,ht,ae,Gt,$t,Vt);R.generateMipmaps=!1}else if(ue){if(ge){const ht=Xt(bt);i.texStorage2D(o.TEXTURE_2D,Bt,ae,ht.width,ht.height)}j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Gt,$t,bt)}else i.texImage2D(o.TEXTURE_2D,0,ae,Gt,$t,bt);M(R)&&y(_t),jt.__version=pt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Y(P,R,at){if(R.image.length!==6)return;const _t=le(P,R),Mt=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+at);const pt=s.get(Mt);if(Mt.version!==pt.__version||_t===!0){i.activeTexture(o.TEXTURE0+at);const jt=Ue.getPrimaries(Ue.workingColorSpace),Lt=R.colorSpace===_s?null:Ue.getPrimaries(R.colorSpace),Wt=R.colorSpace===_s||jt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const Jt=R.isCompressedTexture||R.image[0].isCompressedTexture,bt=R.image[0]&&R.image[0].isDataTexture,Gt=[];for(let xt=0;xt<6;xt++)!Jt&&!bt?Gt[xt]=C(R.image[xt],!0,l.maxCubemapSize):Gt[xt]=bt?R.image[xt].image:R.image[xt],Gt[xt]=pe(R,Gt[xt]);const $t=Gt[0],ae=u.convert(R.format,R.colorSpace),Vt=u.convert(R.type),ve=L(R.internalFormat,ae,Vt,R.colorSpace),ue=R.isVideoTexture!==!0,ge=pt.__version===void 0||_t===!0,j=Mt.dataReady;let Bt=H(R,$t);te(o.TEXTURE_CUBE_MAP,R);let ht;if(Jt){ue&&ge&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Bt,ve,$t.width,$t.height);for(let xt=0;xt<6;xt++){ht=Gt[xt].mipmaps;for(let It=0;It<ht.length;It++){const Ft=ht[It];R.format!==Li?ae!==null?ue?j&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,0,0,Ft.width,Ft.height,ae,Ft.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,ve,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,0,0,Ft.width,Ft.height,ae,Vt,Ft.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It,ve,Ft.width,Ft.height,0,ae,Vt,Ft.data)}}}else{if(ht=R.mipmaps,ue&&ge){ht.length>0&&Bt++;const xt=Xt(Gt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Bt,ve,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){ue?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Gt[xt].width,Gt[xt].height,ae,Vt,Gt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ve,Gt[xt].width,Gt[xt].height,0,ae,Vt,Gt[xt].data);for(let It=0;It<ht.length;It++){const fe=ht[It].image[xt].image;ue?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,0,0,fe.width,fe.height,ae,Vt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,ve,fe.width,fe.height,0,ae,Vt,fe.data)}}else{ue?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ae,Vt,Gt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ve,ae,Vt,Gt[xt]);for(let It=0;It<ht.length;It++){const Ft=ht[It];ue?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,0,0,ae,Vt,Ft.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,It+1,ve,ae,Vt,Ft.image[xt])}}}M(R)&&y(o.TEXTURE_CUBE_MAP),pt.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function mt(P,R,at,_t,Mt,pt){const jt=u.convert(at.format,at.colorSpace),Lt=u.convert(at.type),Wt=L(at.internalFormat,jt,Lt,at.colorSpace),Jt=s.get(R),bt=s.get(at);if(bt.__renderTarget=R,!Jt.__hasExternalTextures){const Gt=Math.max(1,R.width>>pt),$t=Math.max(1,R.height>>pt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,pt,Wt,Gt,$t,R.depth,0,jt,Lt,null):i.texImage2D(Mt,pt,Wt,Gt,$t,0,jt,Lt,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Zt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,Mt,bt.__webglTexture,0,re(R)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,Mt,bt.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function lt(P,R,at){if(o.bindRenderbuffer(o.RENDERBUFFER,P),R.depthBuffer){const _t=R.depthTexture,Mt=_t&&_t.isDepthTexture?_t.type:null,pt=w(R.stencilBuffer,Mt),jt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=re(R);Zt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,pt,R.width,R.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,pt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,pt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,P)}else{const _t=R.textures;for(let Mt=0;Mt<_t.length;Mt++){const pt=_t[Mt],jt=u.convert(pt.format,pt.colorSpace),Lt=u.convert(pt.type),Wt=L(pt.internalFormat,jt,Lt,pt.colorSpace),Jt=re(R);at&&Zt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Wt,R.width,R.height):Zt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,Wt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Wt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=s.get(R.depthTexture);_t.__renderTarget=R,(!_t.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ft(R.depthTexture,0);const Mt=_t.__webglTexture,pt=re(R);if(R.depthTexture.format===Nl)Zt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(R.depthTexture.format===Ul)Zt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Pt(P){const R=s.get(P),at=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){const _t=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_t){const Mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_t.removeEventListener("dispose",Mt)};_t.addEventListener("dispose",Mt),R.__depthDisposeCallback=Mt}R.__boundDepthTexture=_t}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");const _t=P.texture.mipmaps;_t&&_t.length>0?Tt(R.__webglFramebuffer[0],P):Tt(R.__webglFramebuffer,P)}else if(at){R.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[_t]),R.__webglDepthbuffer[_t]===void 0)R.__webglDepthbuffer[_t]=o.createRenderbuffer(),lt(R.__webglDepthbuffer[_t],P,!1);else{const Mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}else{const _t=P.texture.mipmaps;if(_t&&_t.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),lt(R.__webglDepthbuffer,P,!1);else{const Mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Rt(P,R,at){const _t=s.get(P);R!==void 0&&mt(_t.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&Pt(P)}function Et(P){const R=P.texture,at=s.get(P),_t=s.get(R);P.addEventListener("dispose",O);const Mt=P.textures,pt=P.isWebGLCubeRenderTarget===!0,jt=Mt.length>1;if(jt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=R.version,h.memory.textures++),pt){at.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(R.mipmaps&&R.mipmaps.length>0){at.__webglFramebuffer[Lt]=[];for(let Wt=0;Wt<R.mipmaps.length;Wt++)at.__webglFramebuffer[Lt][Wt]=o.createFramebuffer()}else at.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){at.__webglFramebuffer=[];for(let Lt=0;Lt<R.mipmaps.length;Lt++)at.__webglFramebuffer[Lt]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Lt=0,Wt=Mt.length;Lt<Wt;Lt++){const Jt=s.get(Mt[Lt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&Zt(P)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Lt=0;Lt<Mt.length;Lt++){const Wt=Mt[Lt];at.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Lt]);const Jt=u.convert(Wt.format,Wt.colorSpace),bt=u.convert(Wt.type),Gt=L(Wt.internalFormat,Jt,bt,Wt.colorSpace,P.isXRRenderTarget===!0),$t=re(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Gt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,at.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),lt(at.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),te(o.TEXTURE_CUBE_MAP,R);for(let Lt=0;Lt<6;Lt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Wt=0;Wt<R.mipmaps.length;Wt++)mt(at.__webglFramebuffer[Lt][Wt],P,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Wt);else mt(at.__webglFramebuffer[Lt],P,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);M(R)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Lt=0,Wt=Mt.length;Lt<Wt;Lt++){const Jt=Mt[Lt],bt=s.get(Jt);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),te(o.TEXTURE_2D,Jt),mt(at.__webglFramebuffer,P,Jt,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),M(Jt)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Lt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,_t.__webglTexture),te(Lt,R),R.mipmaps&&R.mipmaps.length>0)for(let Wt=0;Wt<R.mipmaps.length;Wt++)mt(at.__webglFramebuffer[Wt],P,R,o.COLOR_ATTACHMENT0,Lt,Wt);else mt(at.__webglFramebuffer,P,R,o.COLOR_ATTACHMENT0,Lt,0);M(R)&&y(Lt),i.unbindTexture()}P.depthBuffer&&Pt(P)}function Nt(P){const R=P.textures;for(let at=0,_t=R.length;at<_t;at++){const Mt=R[at];if(M(Mt)){const pt=U(P),jt=s.get(Mt).__webglTexture;i.bindTexture(pt,jt),y(pt),i.unbindTexture()}}}const ne=[],G=[];function Ze(P){if(P.samples>0){if(Zt(P)===!1){const R=P.textures,at=P.width,_t=P.height;let Mt=o.COLOR_BUFFER_BIT;const pt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(P),Lt=R.length>1;if(Lt)for(let Jt=0;Jt<R.length;Jt++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const Wt=P.texture.mipmaps;Wt&&Wt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Jt=0;Jt<R.length;Jt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Jt]);const bt=s.get(R[Jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,bt,0)}o.blitFramebuffer(0,0,at,_t,0,0,at,_t,Mt,o.NEAREST),m===!0&&(ne.length=0,G.length=0,ne.push(o.COLOR_ATTACHMENT0+Jt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ne.push(pt),G.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,G)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ne))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let Jt=0;Jt<R.length;Jt++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Jt]);const bt=s.get(R[Jt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,bt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&m){const R=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function re(P){return Math.min(l.maxSamples,P.samples)}function Zt(P){const R=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ct(P){const R=h.render.frame;v.get(P)!==R&&(v.set(P,R),P.update())}function pe(P,R){const at=P.colorSpace,_t=P.format,Mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||at!==yo&&at!==_s&&(Ue.getTransfer(at)===Fe?(_t!==Li||Mt!==ra)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),R}function Xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(g.width=P.naturalWidth||P.width,g.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(g.width=P.displayWidth,g.height=P.displayHeight):(g.width=P.width,g.height=P.height),g}this.allocateTextureUnit=it,this.resetTextureUnits=et,this.setTexture2D=ft,this.setTexture2DArray=q,this.setTexture3D=rt,this.setTextureCube=Q,this.rebindTextures=Rt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Zt}function $3(o,e){function i(s,l=_s){let u;const h=Ue.getTransfer(l);if(s===ra)return o.UNSIGNED_BYTE;if(s===op)return o.UNSIGNED_SHORT_4_4_4_4;if(s===lp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===xy)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===vy)return o.BYTE;if(s===_y)return o.SHORT;if(s===wl)return o.UNSIGNED_SHORT;if(s===rp)return o.INT;if(s===or)return o.UNSIGNED_INT;if(s===Na)return o.FLOAT;if(s===qi)return o.HALF_FLOAT;if(s===yy)return o.ALPHA;if(s===My)return o.RGB;if(s===Li)return o.RGBA;if(s===Nl)return o.DEPTH_COMPONENT;if(s===Ul)return o.DEPTH_STENCIL;if(s===Sy)return o.RED;if(s===cp)return o.RED_INTEGER;if(s===by)return o.RG;if(s===up)return o.RG_INTEGER;if(s===fp)return o.RGBA_INTEGER;if(s===Gu||s===Vu||s===ku||s===Xu)if(h===Fe)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Gu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Vu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ku)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Xu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Gu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Vu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ku)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Xu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Rm||s===wm||s===Dm||s===Nm)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Rm)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===wm)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Dm)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Nm)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Um||s===Lm||s===Om)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Um||s===Lm)return h===Fe?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Om)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Pm||s===zm||s===Im||s===Bm||s===Fm||s===Hm||s===Gm||s===Vm||s===km||s===Xm||s===jm||s===qm||s===Wm||s===Ym)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Pm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===zm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Im)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Bm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Fm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Hm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Gm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Vm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===km)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Xm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===jm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===qm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Wm)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ym)return h===Fe?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ju||s===Km||s===Zm)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===ju)return h===Fe?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Km)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Zm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ty||s===Qm||s===Jm||s===$m)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===ju)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Qm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Jm)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===$m)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Dl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const tR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eR=`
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

}`;class nR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new si,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new qe({vertexShader:tR,fragmentShader:eR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new rn(new Gl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iR extends lr{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",m=1,g=null,v=null,p=null,x=null,S=null,b=null;const C=new nR,M=i.getContextAttributes();let y=null,U=null;const L=[],w=[],H=new Kt;let z=null;const O=new Ni;O.viewport=new un;const B=new Ni;B.viewport=new un;const A=[O,B],T=new ME;let F=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let Y=L[N];return Y===void 0&&(Y=new rm,L[N]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(N){let Y=L[N];return Y===void 0&&(Y=new rm,L[N]=Y),Y.getGripSpace()},this.getHand=function(N){let Y=L[N];return Y===void 0&&(Y=new rm,L[N]=Y),Y.getHandSpace()};function it(N){const Y=w.indexOf(N.inputSource);if(Y===-1)return;const mt=L[Y];mt!==void 0&&(mt.update(N.inputSource,N.frame,g||h),mt.dispatchEvent({type:N.type,data:N.inputSource}))}function dt(){l.removeEventListener("select",it),l.removeEventListener("selectstart",it),l.removeEventListener("selectend",it),l.removeEventListener("squeeze",it),l.removeEventListener("squeezestart",it),l.removeEventListener("squeezeend",it),l.removeEventListener("end",dt),l.removeEventListener("inputsourceschange",ft);for(let N=0;N<L.length;N++){const Y=w[N];Y!==null&&(w[N]=null,L[N].disconnect(Y))}F=null,et=null,C.reset(),e.setRenderTarget(y),S=null,x=null,p=null,l=null,U=null,le.stop(),s.isPresenting=!1,e.setPixelRatio(z),e.setSize(H.width,H.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){u=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){d=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(N){g=N},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return p},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(N){if(l=N,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",it),l.addEventListener("selectstart",it),l.addEventListener("selectend",it),l.addEventListener("squeeze",it),l.addEventListener("squeezestart",it),l.addEventListener("squeezeend",it),l.addEventListener("end",dt),l.addEventListener("inputsourceschange",ft),M.xrCompatible!==!0&&await i.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(H),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,lt=null,Tt=null;M.depth&&(Tt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,mt=M.stencil?Ul:Nl,lt=M.stencil?Dl:or);const Pt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:u};p=new XRWebGLBinding(l,i),x=p.createProjectionLayer(Pt),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),U=new _i(x.textureWidth,x.textureHeight,{format:Li,type:ra,depthTexture:new By(x.textureWidth,x.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(l,i,mt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),U=new _i(S.framebufferWidth,S.framebufferHeight,{format:Li,type:ra,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),g=null,h=await l.requestReferenceSpace(d),le.setContext(l),le.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function ft(N){for(let Y=0;Y<N.removed.length;Y++){const mt=N.removed[Y],lt=w.indexOf(mt);lt>=0&&(w[lt]=null,L[lt].disconnect(mt))}for(let Y=0;Y<N.added.length;Y++){const mt=N.added[Y];let lt=w.indexOf(mt);if(lt===-1){for(let Pt=0;Pt<L.length;Pt++)if(Pt>=w.length){w.push(mt),lt=Pt;break}else if(w[Pt]===null){w[Pt]=mt,lt=Pt;break}if(lt===-1)break}const Tt=L[lt];Tt&&Tt.connect(mt)}}const q=new V,rt=new V;function Q(N,Y,mt){q.setFromMatrixPosition(Y.matrixWorld),rt.setFromMatrixPosition(mt.matrixWorld);const lt=q.distanceTo(rt),Tt=Y.projectionMatrix.elements,Pt=mt.projectionMatrix.elements,Rt=Tt[14]/(Tt[10]-1),Et=Tt[14]/(Tt[10]+1),Nt=(Tt[9]+1)/Tt[5],ne=(Tt[9]-1)/Tt[5],G=(Tt[8]-1)/Tt[0],Ze=(Pt[8]+1)/Pt[0],re=Rt*G,Zt=Rt*Ze,Ct=lt/(-G+Ze),pe=Ct*-G;if(Y.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(pe),N.translateZ(Ct),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Tt[10]===-1)N.projectionMatrix.copy(Y.projectionMatrix),N.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Xt=Rt+Ct,P=Et+Ct,R=re-pe,at=Zt+(lt-pe),_t=Nt*Et/P*Xt,Mt=ne*Et/P*Xt;N.projectionMatrix.makePerspective(R,at,_t,Mt,Xt,P),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function yt(N,Y){Y===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(Y.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(l===null)return;let Y=N.near,mt=N.far;C.texture!==null&&(C.depthNear>0&&(Y=C.depthNear),C.depthFar>0&&(mt=C.depthFar)),T.near=B.near=O.near=Y,T.far=B.far=O.far=mt,(F!==T.near||et!==T.far)&&(l.updateRenderState({depthNear:T.near,depthFar:T.far}),F=T.near,et=T.far),O.layers.mask=N.layers.mask|2,B.layers.mask=N.layers.mask|4,T.layers.mask=O.layers.mask|B.layers.mask;const lt=N.parent,Tt=T.cameras;yt(T,lt);for(let Pt=0;Pt<Tt.length;Pt++)yt(Tt[Pt],lt);Tt.length===2?Q(T,O,B):T.projectionMatrix.copy(O.projectionMatrix),St(N,T,lt)};function St(N,Y,mt){mt===null?N.matrix.copy(Y.matrixWorld):(N.matrix.copy(mt.matrixWorld),N.matrix.invert(),N.matrix.multiply(Y.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(Y.projectionMatrix),N.projectionMatrixInverse.copy(Y.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ll*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(x===null&&S===null))return m},this.setFoveation=function(N){m=N,x!==null&&(x.fixedFoveation=N),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=N)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(T)};let Ht=null;function te(N,Y){if(v=Y.getViewerPose(g||h),b=Y,v!==null){const mt=v.views;S!==null&&(e.setRenderTargetFramebuffer(U,S.framebuffer),e.setRenderTarget(U));let lt=!1;mt.length!==T.cameras.length&&(T.cameras.length=0,lt=!0);for(let Rt=0;Rt<mt.length;Rt++){const Et=mt[Rt];let Nt=null;if(S!==null)Nt=S.getViewport(Et);else{const G=p.getViewSubImage(x,Et);Nt=G.viewport,Rt===0&&(e.setRenderTargetTextures(U,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(U))}let ne=A[Rt];ne===void 0&&(ne=new Ni,ne.layers.enable(Rt),ne.viewport=new un,A[Rt]=ne),ne.matrix.fromArray(Et.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Et.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),Rt===0&&(T.matrix.copy(ne.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),lt===!0&&T.cameras.push(ne)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&p){const Rt=p.getDepthInformation(mt[0]);Rt&&Rt.isValid&&Rt.texture&&C.init(e,Rt,l.renderState)}}for(let mt=0;mt<L.length;mt++){const lt=w[mt],Tt=L[mt];lt!==null&&Tt!==void 0&&Tt.update(lt,Y,g||h)}Ht&&Ht(N,Y),Y.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Y}),b=null}const le=new Hy;le.setAnimationLoop(te),this.setAnimationLoop=function(N){Ht=N},this.dispose=function(){}}}const $s=new Pa,aR=new an;function sR(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,Ny(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,U,L,w){y.isMeshBasicMaterial||y.isMeshLambertMaterial?u(M,y):y.isMeshToonMaterial?(u(M,y),p(M,y)):y.isMeshPhongMaterial?(u(M,y),v(M,y)):y.isMeshStandardMaterial?(u(M,y),x(M,y),y.isMeshPhysicalMaterial&&S(M,y,w)):y.isMeshMatcapMaterial?(u(M,y),b(M,y)):y.isMeshDepthMaterial?u(M,y):y.isMeshDistanceMaterial?(u(M,y),C(M,y)):y.isMeshNormalMaterial?u(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?m(M,y,U,L):y.isSpriteMaterial?g(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===Xn&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===Xn&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const U=e.get(y),L=U.envMap,w=U.envMapRotation;L&&(M.envMap.value=L,$s.copy(w),$s.x*=-1,$s.y*=-1,$s.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),M.envMapRotation.value.setFromMatrix4(aR.makeRotationFromEuler($s)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function m(M,y,U,L){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*U,M.scale.value=L*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function g(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function v(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function p(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function x(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,U){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Xn&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,y){y.matcap&&(M.matcap.value=y.matcap)}function C(M,y){const U=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function rR(o,e,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(U,L){const w=L.program;s.uniformBlockBinding(U,w)}function g(U,L){let w=l[U.id];w===void 0&&(b(U),w=v(U),l[U.id]=w,U.addEventListener("dispose",M));const H=L.program;s.updateUBOMapping(U,H);const z=e.render.frame;u[U.id]!==z&&(x(U),u[U.id]=z)}function v(U){const L=p();U.__bindingPointIndex=L;const w=o.createBuffer(),H=U.__size,z=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,H,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,w),w}function p(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(U){const L=l[U.id],w=U.uniforms,H=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let z=0,O=w.length;z<O;z++){const B=Array.isArray(w[z])?w[z]:[w[z]];for(let A=0,T=B.length;A<T;A++){const F=B[A];if(S(F,z,A,H)===!0){const et=F.__offset,it=Array.isArray(F.value)?F.value:[F.value];let dt=0;for(let ft=0;ft<it.length;ft++){const q=it[ft],rt=C(q);typeof q=="number"||typeof q=="boolean"?(F.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,et+dt,F.__data)):q.isMatrix3?(F.__data[0]=q.elements[0],F.__data[1]=q.elements[1],F.__data[2]=q.elements[2],F.__data[3]=0,F.__data[4]=q.elements[3],F.__data[5]=q.elements[4],F.__data[6]=q.elements[5],F.__data[7]=0,F.__data[8]=q.elements[6],F.__data[9]=q.elements[7],F.__data[10]=q.elements[8],F.__data[11]=0):(q.toArray(F.__data,dt),dt+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(U,L,w,H){const z=U.value,O=L+"_"+w;if(H[O]===void 0)return typeof z=="number"||typeof z=="boolean"?H[O]=z:H[O]=z.clone(),!0;{const B=H[O];if(typeof z=="number"||typeof z=="boolean"){if(B!==z)return H[O]=z,!0}else if(B.equals(z)===!1)return B.copy(z),!0}return!1}function b(U){const L=U.uniforms;let w=0;const H=16;for(let O=0,B=L.length;O<B;O++){const A=Array.isArray(L[O])?L[O]:[L[O]];for(let T=0,F=A.length;T<F;T++){const et=A[T],it=Array.isArray(et.value)?et.value:[et.value];for(let dt=0,ft=it.length;dt<ft;dt++){const q=it[dt],rt=C(q),Q=w%H,yt=Q%rt.boundary,St=Q+yt;w+=yt,St!==0&&H-St<rt.storage&&(w+=H-St),et.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=w,w+=rt.storage}}}const z=w%H;return z>0&&(w+=H-z),U.__size=w,U.__cache={},this}function C(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function M(U){const L=U.target;L.removeEventListener("dispose",M);const w=h.indexOf(L.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete u[L.id]}function y(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},u={}}return{bind:m,update:g,dispose:y}}class oR{constructor(e={}){const{canvas:i=HT(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const b=new Uint32Array(4),C=new Int32Array(4);let M=null,y=null;const U=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let H=!1;this._outputColorSpace=Di;let z=0,O=0,B=null,A=-1,T=null;const F=new un,et=new un;let it=null;const dt=new Me(0);let ft=0,q=i.width,rt=i.height,Q=1,yt=null,St=null;const Ht=new un(0,0,q,rt),te=new un(0,0,q,rt);let le=!1;const N=new Py;let Y=!1,mt=!1;const lt=new an,Tt=new an,Pt=new V,Rt=new un,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function ne(){return B===null?Q:1}let G=s;function Ze(D,J){return i.getContext(D,J)}try{const D={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${ap}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",It,!1),i.addEventListener("webglcontextcreationerror",Ft,!1),G===null){const J="webgl2";if(G=Ze(J,D),G===null)throw Ze(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let re,Zt,Ct,pe,Xt,P,R,at,_t,Mt,pt,jt,Lt,Wt,Jt,bt,Gt,$t,ae,Vt,ve,ue,ge,j;function Bt(){re=new vC(G),re.init(),ue=new $3(G,re),Zt=new uC(G,re,e,ue),Ct=new Q3(G,re),Zt.reverseDepthBuffer&&x&&Ct.buffers.depth.setReversed(!0),pe=new yC(G),Xt=new B3,P=new J3(G,re,Ct,Xt,Zt,ue,pe),R=new hC(w),at=new gC(w),_t=new AE(G),ge=new lC(G,_t),Mt=new _C(G,_t,pe,ge),pt=new SC(G,Mt,_t,pe),ae=new MC(G,Zt,P),bt=new fC(Xt),jt=new I3(w,R,at,re,Zt,ge,bt),Lt=new sR(w,Xt),Wt=new H3,Jt=new q3(re),$t=new oC(w,R,at,Ct,pt,S,m),Gt=new K3(w,pt,Zt),j=new rR(G,pe,Zt,Ct),Vt=new cC(G,re,pe),ve=new xC(G,re,pe),pe.programs=jt.programs,w.capabilities=Zt,w.extensions=re,w.properties=Xt,w.renderLists=Wt,w.shadowMap=Gt,w.state=Ct,w.info=pe}Bt();const ht=new iR(w,G);this.xr=ht,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const D=re.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=re.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(D){D!==void 0&&(Q=D,this.setSize(q,rt,!1))},this.getSize=function(D){return D.set(q,rt)},this.setSize=function(D,J,ot=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=D,rt=J,i.width=Math.floor(D*Q),i.height=Math.floor(J*Q),ot===!0&&(i.style.width=D+"px",i.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(q*Q,rt*Q).floor()},this.setDrawingBufferSize=function(D,J,ot){q=D,rt=J,Q=ot,i.width=Math.floor(D*ot),i.height=Math.floor(J*ot),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(Ht)},this.setViewport=function(D,J,ot,ct){D.isVector4?Ht.set(D.x,D.y,D.z,D.w):Ht.set(D,J,ot,ct),Ct.viewport(F.copy(Ht).multiplyScalar(Q).round())},this.getScissor=function(D){return D.copy(te)},this.setScissor=function(D,J,ot,ct){D.isVector4?te.set(D.x,D.y,D.z,D.w):te.set(D,J,ot,ct),Ct.scissor(et.copy(te).multiplyScalar(Q).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(D){Ct.setScissorTest(le=D)},this.setOpaqueSort=function(D){yt=D},this.setTransparentSort=function(D){St=D},this.getClearColor=function(D){return D.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,ot=!0){let ct=0;if(D){let $=!1;if(B!==null){const At=B.texture.format;$=At===fp||At===up||At===cp}if($){const At=B.texture.type,Dt=At===ra||At===or||At===wl||At===Dl||At===op||At===lp,wt=$t.getClearColor(),Ot=$t.getClearAlpha(),ie=wt.r,oe=wt.g,ee=wt.b;Dt?(b[0]=ie,b[1]=oe,b[2]=ee,b[3]=Ot,G.clearBufferuiv(G.COLOR,0,b)):(C[0]=ie,C[1]=oe,C[2]=ee,C[3]=Ot,G.clearBufferiv(G.COLOR,0,C))}else ct|=G.COLOR_BUFFER_BIT}J&&(ct|=G.DEPTH_BUFFER_BIT),ot&&(ct|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",It,!1),i.removeEventListener("webglcontextcreationerror",Ft,!1),$t.dispose(),Wt.dispose(),Jt.dispose(),Xt.dispose(),R.dispose(),at.dispose(),pt.dispose(),ge.dispose(),j.dispose(),jt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Fn),ht.removeEventListener("sessionend",Vl),oa.stop()};function xt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const D=pe.autoReset,J=Gt.enabled,ot=Gt.autoUpdate,ct=Gt.needsUpdate,$=Gt.type;Bt(),pe.autoReset=D,Gt.enabled=J,Gt.autoUpdate=ot,Gt.needsUpdate=ct,Gt.type=$}function Ft(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function fe(D){const J=D.target;J.removeEventListener("dispose",fe),tn(J)}function tn(D){bn(D),Xt.remove(D)}function bn(D){const J=Xt.get(D).programs;J!==void 0&&(J.forEach(function(ot){jt.releaseProgram(ot)}),D.isShaderMaterial&&jt.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,ot,ct,$,At){J===null&&(J=Et);const Dt=$.isMesh&&$.matrixWorld.determinant()<0,wt=sf(D,J,ot,ct,$);Ct.setMaterial(ct,Dt);let Ot=ot.index,ie=1;if(ct.wireframe===!0){if(Ot=Mt.getWireframeAttribute(ot),Ot===void 0)return;ie=2}const oe=ot.drawRange,ee=ot.attributes.position;let we=oe.start*ie,Ne=(oe.start+oe.count)*ie;At!==null&&(we=Math.max(we,At.start*ie),Ne=Math.min(Ne,(At.start+At.count)*ie)),Ot!==null?(we=Math.max(we,0),Ne=Math.min(Ne,Ot.count)):ee!=null&&(we=Math.max(we,0),Ne=Math.min(Ne,ee.count));const We=Ne-we;if(We<0||We===1/0)return;ge.setup($,ct,wt,ot,Ot);let Ve,Se=Vt;if(Ot!==null&&(Ve=_t.get(Ot),Se=ve,Se.setIndex(Ve)),$.isMesh)ct.wireframe===!0?(Ct.setLineWidth(ct.wireframeLinewidth*ne()),Se.setMode(G.LINES)):Se.setMode(G.TRIANGLES);else if($.isLine){let Yt=ct.linewidth;Yt===void 0&&(Yt=1),Ct.setLineWidth(Yt*ne()),$.isLineSegments?Se.setMode(G.LINES):$.isLineLoop?Se.setMode(G.LINE_LOOP):Se.setMode(G.LINE_STRIP)}else $.isPoints?Se.setMode(G.POINTS):$.isSprite&&Se.setMode(G.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)qu("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Se.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Yt=$._multiDrawStarts,en=$._multiDrawCounts,Ee=$._multiDrawCount,En=Ot?_t.get(Ot).bytesPerElement:1,Je=Xt.get(ct).currentProgram.getUniforms();for(let Hn=0;Hn<Ee;Hn++)Je.setValue(G,"_gl_DrawID",Hn),Se.render(Yt[Hn]/En,en[Hn])}else if($.isInstancedMesh)Se.renderInstances(we,We,$.count);else if(ot.isInstancedBufferGeometry){const Yt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,en=Math.min(ot.instanceCount,Yt);Se.renderInstances(we,We,en)}else Se.render(we,We)};function Re(D,J,ot){D.transparent===!0&&D.side===vi&&D.forceSinglePass===!1?(D.side=Xn,D.needsUpdate=!0,ca(D,J,ot),D.side=bs,D.needsUpdate=!0,ca(D,J,ot),D.side=vi):ca(D,J,ot)}this.compile=function(D,J,ot=null){ot===null&&(ot=D),y=Jt.get(ot),y.init(J),L.push(y),ot.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),D!==ot&&D.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const ct=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const At=$.material;if(At)if(Array.isArray(At))for(let Dt=0;Dt<At.length;Dt++){const wt=At[Dt];Re(wt,ot,$),ct.add(wt)}else Re(At,ot,$),ct.add(At)}),y=L.pop(),ct},this.compileAsync=function(D,J,ot=null){const ct=this.compile(D,J,ot);return new Promise($=>{function At(){if(ct.forEach(function(Dt){Xt.get(Dt).currentProgram.isReady()&&ct.delete(Dt)}),ct.size===0){$(D);return}setTimeout(At,10)}re.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Qe=null;function Tn(D){Qe&&Qe(D)}function Fn(){oa.stop()}function Vl(){oa.start()}const oa=new Hy;oa.setAnimationLoop(Tn),typeof self<"u"&&oa.setContext(self),this.setAnimationLoop=function(D){Qe=D,ht.setAnimationLoop(D),D===null?oa.stop():oa.start()},ht.addEventListener("sessionstart",Fn),ht.addEventListener("sessionend",Vl),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(J),J=ht.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,J,B),y=Jt.get(D,L.length),y.init(J),L.push(y),Tt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N.setFromProjectionMatrix(Tt),mt=this.localClippingEnabled,Y=bt.init(this.clippingPlanes,mt),M=Wt.get(D,U.length),M.init(),U.push(M),ht.enabled===!0&&ht.isPresenting===!0){const At=w.xr.getDepthSensingMesh();At!==null&&Co(At,J,-1/0,w.sortObjects)}Co(D,J,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(yt,St),Nt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Nt&&$t.addToRenderList(M,D),this.info.render.frame++,Y===!0&&bt.beginShadows();const ot=y.state.shadowsArray;Gt.render(ot,D,J),Y===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=M.opaque,$=M.transmissive;if(y.setupLights(),J.isArrayCamera){const At=J.cameras;if($.length>0)for(let Dt=0,wt=At.length;Dt<wt;Dt++){const Ot=At[Dt];As(ct,$,D,Ot)}Nt&&$t.render(D);for(let Dt=0,wt=At.length;Dt<wt;Dt++){const Ot=At[Dt];Es(M,D,Ot,Ot.viewport)}}else $.length>0&&As(ct,$,D,J),Nt&&$t.render(D),Es(M,D,J);B!==null&&O===0&&(P.updateMultisampleRenderTarget(B),P.updateRenderTargetMipmap(B)),D.isScene===!0&&D.onAfterRender(w,D,J),ge.resetDefaultState(),A=-1,T=null,L.pop(),L.length>0?(y=L[L.length-1],Y===!0&&bt.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function Co(D,J,ot,ct){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)ot=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||N.intersectsSprite(D)){ct&&Rt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Tt);const Dt=pt.update(D),wt=D.material;wt.visible&&M.push(D,Dt,wt,ot,Rt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||N.intersectsObject(D))){const Dt=pt.update(D),wt=D.material;if(ct&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Rt.copy(D.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Rt.copy(Dt.boundingSphere.center)),Rt.applyMatrix4(D.matrixWorld).applyMatrix4(Tt)),Array.isArray(wt)){const Ot=Dt.groups;for(let ie=0,oe=Ot.length;ie<oe;ie++){const ee=Ot[ie],we=wt[ee.materialIndex];we&&we.visible&&M.push(D,Dt,we,ot,Rt.z,ee)}}else wt.visible&&M.push(D,Dt,wt,ot,Rt.z,null)}}const At=D.children;for(let Dt=0,wt=At.length;Dt<wt;Dt++)Co(At[Dt],J,ot,ct)}function Es(D,J,ot,ct){const $=D.opaque,At=D.transmissive,Dt=D.transparent;y.setupLightsView(ot),Y===!0&&bt.setGlobalState(w.clippingPlanes,ot),ct&&Ct.viewport(F.copy(ct)),$.length>0&&la($,J,ot),At.length>0&&la(At,J,ot),Dt.length>0&&la(Dt,J,ot),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function As(D,J,ot,ct){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ct.id]===void 0&&(y.state.transmissionRenderTarget[ct.id]=new _i(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?qi:ra,minFilter:ar,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const At=y.state.transmissionRenderTarget[ct.id],Dt=ct.viewport||F;At.setSize(Dt.z*w.transmissionResolutionScale,Dt.w*w.transmissionResolutionScale);const wt=w.getRenderTarget();w.setRenderTarget(At),w.getClearColor(dt),ft=w.getClearAlpha(),ft<1&&w.setClearColor(16777215,.5),w.clear(),Nt&&$t.render(ot);const Ot=w.toneMapping;w.toneMapping=Ss;const ie=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),y.setupLightsView(ct),Y===!0&&bt.setGlobalState(w.clippingPlanes,ct),la(D,ot,ct),P.updateMultisampleRenderTarget(At),P.updateRenderTargetMipmap(At),re.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let ee=0,we=J.length;ee<we;ee++){const Ne=J[ee],We=Ne.object,Ve=Ne.geometry,Se=Ne.material,Yt=Ne.group;if(Se.side===vi&&We.layers.test(ct.layers)){const en=Se.side;Se.side=Xn,Se.needsUpdate=!0,Wi(We,ot,ct,Ve,Se,Yt),Se.side=en,Se.needsUpdate=!0,oe=!0}}oe===!0&&(P.updateMultisampleRenderTarget(At),P.updateRenderTargetMipmap(At))}w.setRenderTarget(wt),w.setClearColor(dt,ft),ie!==void 0&&(ct.viewport=ie),w.toneMapping=Ot}function la(D,J,ot){const ct=J.isScene===!0?J.overrideMaterial:null;for(let $=0,At=D.length;$<At;$++){const Dt=D[$],wt=Dt.object,Ot=Dt.geometry,ie=Dt.group;let oe=Dt.material;oe.allowOverride===!0&&ct!==null&&(oe=ct),wt.layers.test(ot.layers)&&Wi(wt,J,ot,Ot,oe,ie)}}function Wi(D,J,ot,ct,$,At){D.onBeforeRender(w,J,ot,ct,$,At),D.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(w,J,ot,ct,D,At),$.transparent===!0&&$.side===vi&&$.forceSinglePass===!1?($.side=Xn,$.needsUpdate=!0,w.renderBufferDirect(ot,J,ct,$,D,At),$.side=bs,$.needsUpdate=!0,w.renderBufferDirect(ot,J,ct,$,D,At),$.side=vi):w.renderBufferDirect(ot,J,ct,$,D,At),D.onAfterRender(w,J,ot,ct,$,At)}function ca(D,J,ot){J.isScene!==!0&&(J=Et);const ct=Xt.get(D),$=y.state.lights,At=y.state.shadowsArray,Dt=$.state.version,wt=jt.getParameters(D,$.state,At,J,ot),Ot=jt.getProgramCacheKey(wt);let ie=ct.programs;ct.environment=D.isMeshStandardMaterial?J.environment:null,ct.fog=J.fog,ct.envMap=(D.isMeshStandardMaterial?at:R).get(D.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,ie===void 0&&(D.addEventListener("dispose",fe),ie=new Map,ct.programs=ie);let oe=ie.get(Ot);if(oe!==void 0){if(ct.currentProgram===oe&&ct.lightsStateVersion===Dt)return Ro(D,wt),oe}else wt.uniforms=jt.getUniforms(D),D.onBeforeCompile(wt,w),oe=jt.acquireProgram(wt,Ot),ie.set(Ot,oe),ct.uniforms=wt.uniforms;const ee=ct.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ee.clippingPlanes=bt.uniform),Ro(D,wt),ct.needsLights=wo(D),ct.lightsStateVersion=Dt,ct.needsLights&&(ee.ambientLightColor.value=$.state.ambient,ee.lightProbe.value=$.state.probe,ee.directionalLights.value=$.state.directional,ee.directionalLightShadows.value=$.state.directionalShadow,ee.spotLights.value=$.state.spot,ee.spotLightShadows.value=$.state.spotShadow,ee.rectAreaLights.value=$.state.rectArea,ee.ltc_1.value=$.state.rectAreaLTC1,ee.ltc_2.value=$.state.rectAreaLTC2,ee.pointLights.value=$.state.point,ee.pointLightShadows.value=$.state.pointShadow,ee.hemisphereLights.value=$.state.hemi,ee.directionalShadowMap.value=$.state.directionalShadowMap,ee.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ee.spotShadowMap.value=$.state.spotShadowMap,ee.spotLightMatrix.value=$.state.spotLightMatrix,ee.spotLightMap.value=$.state.spotLightMap,ee.pointShadowMap.value=$.state.pointShadowMap,ee.pointShadowMatrix.value=$.state.pointShadowMatrix),ct.currentProgram=oe,ct.uniformsList=null,oe}function za(D){if(D.uniformsList===null){const J=D.currentProgram.getUniforms();D.uniformsList=Wu.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Ro(D,J){const ot=Xt.get(D);ot.outputColorSpace=J.outputColorSpace,ot.batching=J.batching,ot.batchingColor=J.batchingColor,ot.instancing=J.instancing,ot.instancingColor=J.instancingColor,ot.instancingMorph=J.instancingMorph,ot.skinning=J.skinning,ot.morphTargets=J.morphTargets,ot.morphNormals=J.morphNormals,ot.morphColors=J.morphColors,ot.morphTargetsCount=J.morphTargetsCount,ot.numClippingPlanes=J.numClippingPlanes,ot.numIntersection=J.numClipIntersection,ot.vertexAlphas=J.vertexAlphas,ot.vertexTangents=J.vertexTangents,ot.toneMapping=J.toneMapping}function sf(D,J,ot,ct,$){J.isScene!==!0&&(J=Et),P.resetTextureUnits();const At=J.fog,Dt=ct.isMeshStandardMaterial?J.environment:null,wt=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:yo,Ot=(ct.isMeshStandardMaterial?at:R).get(ct.envMap||Dt),ie=ct.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,oe=!!ot.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),ee=!!ot.morphAttributes.position,we=!!ot.morphAttributes.normal,Ne=!!ot.morphAttributes.color;let We=Ss;ct.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(We=w.toneMapping);const Ve=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Se=Ve!==void 0?Ve.length:0,Yt=Xt.get(ct),en=y.state.lights;if(Y===!0&&(mt===!0||D!==T)){const Nn=D===T&&ct.id===A;bt.setState(ct,D,Nn)}let Ee=!1;ct.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==en.state.version||Yt.outputColorSpace!==wt||$.isBatchedMesh&&Yt.batching===!1||!$.isBatchedMesh&&Yt.batching===!0||$.isBatchedMesh&&Yt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Yt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Yt.instancing===!1||!$.isInstancedMesh&&Yt.instancing===!0||$.isSkinnedMesh&&Yt.skinning===!1||!$.isSkinnedMesh&&Yt.skinning===!0||$.isInstancedMesh&&Yt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Yt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Yt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Yt.instancingMorph===!1&&$.morphTexture!==null||Yt.envMap!==Ot||ct.fog===!0&&Yt.fog!==At||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==bt.numPlanes||Yt.numIntersection!==bt.numIntersection)||Yt.vertexAlphas!==ie||Yt.vertexTangents!==oe||Yt.morphTargets!==ee||Yt.morphNormals!==we||Yt.morphColors!==Ne||Yt.toneMapping!==We||Yt.morphTargetsCount!==Se)&&(Ee=!0):(Ee=!0,Yt.__version=ct.version);let En=Yt.currentProgram;Ee===!0&&(En=ca(ct,J,$));let Je=!1,Hn=!1,Ia=!1;const ke=En.getUniforms(),hn=Yt.uniforms;if(Ct.useProgram(En.program)&&(Je=!0,Hn=!0,Ia=!0),ct.id!==A&&(A=ct.id,Hn=!0),Je||T!==D){Ct.buffers.depth.getReversed()?(lt.copy(D.projectionMatrix),VT(lt),kT(lt),ke.setValue(G,"projectionMatrix",lt)):ke.setValue(G,"projectionMatrix",D.projectionMatrix),ke.setValue(G,"viewMatrix",D.matrixWorldInverse);const Un=ke.map.cameraPosition;Un!==void 0&&Un.setValue(G,Pt.setFromMatrixPosition(D.matrixWorld)),Zt.logarithmicDepthBuffer&&ke.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&ke.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),T!==D&&(T=D,Hn=!0,Ia=!0)}if($.isSkinnedMesh){ke.setOptional(G,$,"bindMatrix"),ke.setOptional(G,$,"bindMatrixInverse");const Nn=$.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),ke.setValue(G,"boneTexture",Nn.boneTexture,P))}$.isBatchedMesh&&(ke.setOptional(G,$,"batchingTexture"),ke.setValue(G,"batchingTexture",$._matricesTexture,P),ke.setOptional(G,$,"batchingIdTexture"),ke.setValue(G,"batchingIdTexture",$._indirectTexture,P),ke.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&ke.setValue(G,"batchingColorTexture",$._colorsTexture,P));const _n=ot.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&ae.update($,ot,En),(Hn||Yt.receiveShadow!==$.receiveShadow)&&(Yt.receiveShadow=$.receiveShadow,ke.setValue(G,"receiveShadow",$.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(hn.envMap.value=Ot,hn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&J.environment!==null&&(hn.envMapIntensity.value=J.environmentIntensity),Hn&&(ke.setValue(G,"toneMappingExposure",w.toneMappingExposure),Yt.needsLights&&kl(hn,Ia),At&&ct.fog===!0&&Lt.refreshFogUniforms(hn,At),Lt.refreshMaterialUniforms(hn,ct,Q,rt,y.state.transmissionRenderTarget[D.id]),Wu.upload(G,za(Yt),hn,P)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Wu.upload(G,za(Yt),hn,P),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&ke.setValue(G,"center",$.center),ke.setValue(G,"modelViewMatrix",$.modelViewMatrix),ke.setValue(G,"normalMatrix",$.normalMatrix),ke.setValue(G,"modelMatrix",$.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const Nn=ct.uniformsGroups;for(let Un=0,cr=Nn.length;Un<cr;Un++){const ua=Nn[Un];j.update(ua,En),j.bind(ua,En)}}return En}function kl(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function wo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(D,J,ot){const ct=Xt.get(D);ct.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Xt.get(D.texture).__webglTexture=J,Xt.get(D.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:ot,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,J){const ot=Xt.get(D);ot.__webglFramebuffer=J,ot.__useDefaultFramebuffer=J===void 0};const Cs=G.createFramebuffer();this.setRenderTarget=function(D,J=0,ot=0){B=D,z=J,O=ot;let ct=!0,$=null,At=!1,Dt=!1;if(D){const Ot=Xt.get(D);if(Ot.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(G.FRAMEBUFFER,null),ct=!1;else if(Ot.__webglFramebuffer===void 0)P.setupRenderTarget(D);else if(Ot.__hasExternalTextures)P.rebindTextures(D,Xt.get(D.texture).__webglTexture,Xt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ee=D.depthTexture;if(Ot.__boundDepthTexture!==ee){if(ee!==null&&Xt.has(ee)&&(D.width!==ee.image.width||D.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(D)}}const ie=D.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Dt=!0);const oe=Xt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(oe[J])?$=oe[J][ot]:$=oe[J],At=!0):D.samples>0&&P.useMultisampledRTT(D)===!1?$=Xt.get(D).__webglMultisampledFramebuffer:Array.isArray(oe)?$=oe[ot]:$=oe,F.copy(D.viewport),et.copy(D.scissor),it=D.scissorTest}else F.copy(Ht).multiplyScalar(Q).floor(),et.copy(te).multiplyScalar(Q).floor(),it=le;if(ot!==0&&($=Cs),Ct.bindFramebuffer(G.FRAMEBUFFER,$)&&ct&&Ct.drawBuffers(D,$),Ct.viewport(F),Ct.scissor(et),Ct.setScissorTest(it),At){const Ot=Xt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ot.__webglTexture,ot)}else if(Dt){const Ot=Xt.get(D.texture),ie=J;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.__webglTexture,ot,ie)}else if(D!==null&&ot!==0){const Ot=Xt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ot.__webglTexture,ot)}A=-1},this.readRenderTargetPixels=function(D,J,ot,ct,$,At,Dt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Xt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Dt!==void 0&&(wt=wt[Dt]),wt){Ct.bindFramebuffer(G.FRAMEBUFFER,wt);try{const Ot=D.texture,ie=Ot.format,oe=Ot.type;if(!Zt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-ct&&ot>=0&&ot<=D.height-$&&G.readPixels(J,ot,ct,$,ue.convert(ie),ue.convert(oe),At)}finally{const Ot=B!==null?Xt.get(B).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(D,J,ot,ct,$,At,Dt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Xt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Dt!==void 0&&(wt=wt[Dt]),wt)if(J>=0&&J<=D.width-ct&&ot>=0&&ot<=D.height-$){Ct.bindFramebuffer(G.FRAMEBUFFER,wt);const Ot=D.texture,ie=Ot.format,oe=Ot.type;if(!Zt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ee),G.bufferData(G.PIXEL_PACK_BUFFER,At.byteLength,G.STREAM_READ),G.readPixels(J,ot,ct,$,ue.convert(ie),ue.convert(oe),0);const we=B!==null?Xt.get(B).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,we);const Ne=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await GT(G,Ne,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ee),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,At),G.deleteBuffer(ee),G.deleteSync(Ne),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,J=null,ot=0){const ct=Math.pow(2,-ot),$=Math.floor(D.image.width*ct),At=Math.floor(D.image.height*ct),Dt=J!==null?J.x:0,wt=J!==null?J.y:0;P.setTexture2D(D,0),G.copyTexSubImage2D(G.TEXTURE_2D,ot,0,0,Dt,wt,$,At),Ct.unbindTexture()};const rf=G.createFramebuffer(),Xl=G.createFramebuffer();this.copyTextureToTexture=function(D,J,ot=null,ct=null,$=0,At=null){At===null&&($!==0?(qu("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=$,$=0):At=0);let Dt,wt,Ot,ie,oe,ee,we,Ne,We;const Ve=D.isCompressedTexture?D.mipmaps[At]:D.image;if(ot!==null)Dt=ot.max.x-ot.min.x,wt=ot.max.y-ot.min.y,Ot=ot.isBox3?ot.max.z-ot.min.z:1,ie=ot.min.x,oe=ot.min.y,ee=ot.isBox3?ot.min.z:0;else{const _n=Math.pow(2,-$);Dt=Math.floor(Ve.width*_n),wt=Math.floor(Ve.height*_n),D.isDataArrayTexture?Ot=Ve.depth:D.isData3DTexture?Ot=Math.floor(Ve.depth*_n):Ot=1,ie=0,oe=0,ee=0}ct!==null?(we=ct.x,Ne=ct.y,We=ct.z):(we=0,Ne=0,We=0);const Se=ue.convert(J.format),Yt=ue.convert(J.type);let en;J.isData3DTexture?(P.setTexture3D(J,0),en=G.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(P.setTexture2DArray(J,0),en=G.TEXTURE_2D_ARRAY):(P.setTexture2D(J,0),en=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,J.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,J.unpackAlignment);const Ee=G.getParameter(G.UNPACK_ROW_LENGTH),En=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Je=G.getParameter(G.UNPACK_SKIP_PIXELS),Hn=G.getParameter(G.UNPACK_SKIP_ROWS),Ia=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ve.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ve.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ie),G.pixelStorei(G.UNPACK_SKIP_ROWS,oe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ee);const ke=D.isDataArrayTexture||D.isData3DTexture,hn=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){const _n=Xt.get(D),Nn=Xt.get(J),Un=Xt.get(_n.__renderTarget),cr=Xt.get(Nn.__renderTarget);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,Un.__webglFramebuffer),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,cr.__webglFramebuffer);for(let ua=0;ua<Ot;ua++)ke&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xt.get(D).__webglTexture,$,ee+ua),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xt.get(J).__webglTexture,At,We+ua)),G.blitFramebuffer(ie,oe,Dt,wt,we,Ne,Dt,wt,G.DEPTH_BUFFER_BIT,G.NEAREST);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||D.isRenderTargetTexture||Xt.has(D)){const _n=Xt.get(D),Nn=Xt.get(J);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,rf),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,Xl);for(let Un=0;Un<Ot;Un++)ke?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_n.__webglTexture,$,ee+Un):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_n.__webglTexture,$),hn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nn.__webglTexture,At,We+Un):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Nn.__webglTexture,At),$!==0?G.blitFramebuffer(ie,oe,Dt,wt,we,Ne,Dt,wt,G.COLOR_BUFFER_BIT,G.NEAREST):hn?G.copyTexSubImage3D(en,At,we,Ne,We+Un,ie,oe,Dt,wt):G.copyTexSubImage2D(en,At,we,Ne,ie,oe,Dt,wt);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else hn?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(en,At,we,Ne,We,Dt,wt,Ot,Se,Yt,Ve.data):J.isCompressedArrayTexture?G.compressedTexSubImage3D(en,At,we,Ne,We,Dt,wt,Ot,Se,Ve.data):G.texSubImage3D(en,At,we,Ne,We,Dt,wt,Ot,Se,Yt,Ve):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,At,we,Ne,Dt,wt,Se,Yt,Ve.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,At,we,Ne,Ve.width,Ve.height,Se,Ve.data):G.texSubImage2D(G.TEXTURE_2D,At,we,Ne,Dt,wt,Se,Yt,Ve);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ee),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,En),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Je),G.pixelStorei(G.UNPACK_SKIP_ROWS,Hn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ia),At===0&&J.generateMipmaps&&G.generateMipmap(en),Ct.unbindTexture()},this.copyTextureToTexture3D=function(D,J,ot=null,ct=null,$=0){return qu('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,J,ot,ct,$)},this.initRenderTarget=function(D){Xt.get(D).__webglFramebuffer===void 0&&P.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?P.setTextureCube(D,0):D.isData3DTexture?P.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?P.setTexture2DArray(D,0):P.setTexture2D(D,0),Ct.unbindTexture()},this.resetState=function(){z=0,O=0,B=null,Ct.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}const Wx={type:"change"},bp={type:"start"},jy={type:"end"},Bu=new Bl,Yx=new vs,lR=Math.cos(70*ai.DEG2RAD),yn=new V,ii=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pm=1e-6;class cR extends TE{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:po.ROTATE,MIDDLE:po.DOLLY,RIGHT:po.PAN},this.touches={ONE:uo.ROTATE,TWO:uo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Ts,this._lastTargetPosition=new V,this._quat=new Ts().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mx,this._sphericalDelta=new Mx,this._scale=1,this._panOffset=new V,this._rotateStart=new Kt,this._rotateEnd=new Kt,this._rotateDelta=new Kt,this._panStart=new Kt,this._panEnd=new Kt,this._panDelta=new Kt,this._dollyStart=new Kt,this._dollyEnd=new Kt,this._dollyDelta=new Kt,this._dollyDirection=new V,this._mouse=new Kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fR.bind(this),this._onPointerDown=uR.bind(this),this._onPointerUp=hR.bind(this),this._onContextMenu=xR.bind(this),this._onMouseWheel=pR.bind(this),this._onKeyDown=gR.bind(this),this._onTouchStart=vR.bind(this),this._onTouchMove=_R.bind(this),this._onMouseDown=dR.bind(this),this._onMouseMove=mR.bind(this),this._interceptControlDown=yR.bind(this),this._interceptControlUp=MR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wx),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;yn.copy(i).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ii:s>Math.PI&&(s-=ii),l<-Math.PI?l+=ii:l>Math.PI&&(l-=ii),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let u=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),u=h!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),i.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=yn.length();h=this._clampDistance(d*this._scale);const m=d-h;this.object.position.addScaledVector(this._dollyDirection,m),this.object.updateMatrixWorld(),u=!!m}else if(this.object.isOrthographicCamera){const d=new V(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const m=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),u=m!==this.object.zoom;const g=new V(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Bu.origin.copy(this.object.position),Bu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bu.direction))<lR?this.object.lookAt(this.target):(Yx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bu.intersectPlane(Yx,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),u=!0)}return this._scale=1,this._performCursorZoom=!1,u||this._lastPosition.distanceToSquared(this.object.position)>pm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pm||this._lastTargetPosition.distanceToSquared(this.target)>pm?(this.dispatchEvent(Wx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ii/60*this.autoRotateSpeed*e:ii/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){yn.setFromMatrixColumn(i,0),yn.multiplyScalar(-e),this._panOffset.add(yn)}_panUp(e,i){this.screenSpacePanning===!0?yn.setFromMatrixColumn(i,1):(yn.setFromMatrixColumn(i,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(e),this._panOffset.add(yn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;yn.copy(l).sub(this.target);let u=yn.length();u*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*u/s.clientHeight,this.object.matrix),this._panUp(2*i*u/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,u=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(u/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/i.clientHeight),this._rotateUp(ii*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ii*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyStart.set(0,u)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),u=.5*(e.pageY+s.y);this._rotateEnd.set(l,u)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/i.clientHeight),this._rotateUp(ii*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,u=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,u),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new Kt,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function uR(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function fR(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function hR(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jy),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function dR(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case po.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case po.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case po.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(bp)}function mR(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function pR(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(bp),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(jy))}function gR(o){this.enabled!==!1&&this._handleKeyDown(o)}function vR(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case uo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case uo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case uo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case uo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(bp)}function _R(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function xR(o){this.enabled!==!1&&o.preventDefault()}function yR(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function MR(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Yu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ao{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const SR=new Mp(-1,1,1,-1,0,1);class bR extends Dn{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}}const TR=new bR;class Tp{constructor(e){this._mesh=new rn(TR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,SR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class qy extends Ao{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof qe?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Pl.clone(e.uniforms),this.material=new qe({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Tp(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Kx extends Ao{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const l=e.getContext(),u=e.state;u.buffers.color.setMask(!1),u.buffers.depth.setMask(!1),u.buffers.color.setLocked(!0),u.buffers.depth.setLocked(!0);let h,d;this.inverse?(h=0,d=1):(h=1,d=0),u.buffers.stencil.setTest(!0),u.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),u.buffers.stencil.setFunc(l.ALWAYS,h,4294967295),u.buffers.stencil.setClear(d),u.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),u.buffers.color.setLocked(!1),u.buffers.depth.setLocked(!1),u.buffers.color.setMask(!0),u.buffers.depth.setMask(!0),u.buffers.stencil.setLocked(!1),u.buffers.stencil.setFunc(l.EQUAL,1,4294967295),u.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),u.buffers.stencil.setLocked(!0)}}class ER extends Ao{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class AR{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new Kt);this._width=s.width,this._height=s.height,i=new _i(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qi}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qy(Yu),this.copyPass.material.blending=La,this.clock=new SE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,u=this.passes.length;l<u;l++){const h=this.passes[l];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),h.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),h.needsSwap){if(s){const d=this.renderer.getContext(),m=this.renderer.state.buffers.stencil;m.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),m.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}Kx!==void 0&&(h instanceof Kx?s=!0:h instanceof ER&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new Kt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let u=0;u<this.passes.length;u++)this.passes[u].setSize(s,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Fu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class CR extends Ao{constructor(){super(),this.uniforms=Pl.clone(Fu.uniforms),this.material=new vE({name:Fu.name,uniforms:this.uniforms,vertexShader:Fu.vertexShader,fragmentShader:Fu.fragmentShader}),this._fsQuad=new Tp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===Fe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uy?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fy?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hy?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sp?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===my?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===py?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===dy&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class RR extends Ao{constructor(e,i,s=null,l=null,u=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=u,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Me}render(e,i,s){const l=e.autoClear;e.autoClear=!1;let u,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(u=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(u),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),e.autoClear=l}}const wR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class So extends Ao{constructor(e,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=e!==void 0?new Kt(e.x,e.y):new Kt(256,256),this.clearColor=new Me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new _i(u,h,{type:qi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){const p=new _i(u,h,{type:qi});p.texture.name="UnrealBloomPass.h"+v,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const x=new _i(u,h,{type:qi});x.texture.name="UnrealBloomPass.v"+v,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),u=Math.round(u/2),h=Math.round(h/2)}const d=wR;this.highPassUniforms=Pl.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const m=[3,5,7,9,11];u=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(m[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new Kt(1/u,1/h),u=Math.round(u/2),h=Math.round(h/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pl.clone(Yu.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:Yu.vertexShader,fragmentShader:Yu.fragmentShader,blending:rr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Me,this._oldClearAlpha=1,this._basic=new Ol,this._fsQuad=new Tp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let u=0;u<this.nMips;u++)this.renderTargetsHorizontal[u].setSize(s,l),this.renderTargetsVertical[u].setSize(s,l),this.separableBlurMaterials[u].uniforms.invSize.value=new Kt(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(e,i,s,l,u){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const h=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),u&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let d=this.renderTargetBright;for(let m=0;m<this.nMips;m++)this._fsQuad.material=this.separableBlurMaterials[m],this.separableBlurMaterials[m].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[m].uniforms.direction.value=So.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[m]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[m].uniforms.colorTexture.value=this.renderTargetsHorizontal[m].texture,this.separableBlurMaterials[m].uniforms.direction.value=So.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[m]),e.clear(),this._fsQuad.render(e),d=this.renderTargetsVertical[m];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,u&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=h}_getSeparableBlurMaterial(e){const i=[];for(let s=0;s<e;s++)i.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new qe({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Kt(.5,.5)},direction:{value:new Kt(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new qe({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}So.BlurDirectionX=new Kt(1,0);So.BlurDirectionY=new Kt(0,1);class DR{constructor(){ut(this,"ctx",null);ut(this,"masterGain",null);ut(this,"noiseBuffer",null);ut(this,"droneGain",null);ut(this,"entryGain",null);ut(this,"entryFilter",null);ut(this,"magmaGain",null);ut(this,"muted",!1);ut(this,"initialized",!1);ut(this,"magmaTargetGain",0)}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.72,this.masterGain.connect(this.ctx.destination);const i=this.ctx.sampleRate,s=i*3;this.noiseBuffer=this.ctx.createBuffer(2,s,i);for(let l=0;l<2;l++){const u=this.noiseBuffer.getChannelData(l);let h=0,d=0,m=0,g=0,v=0,p=0,x=0;for(let S=0;S<s;S++){const b=Math.random()*2-1;h=.99886*h+b*.0555179,d=.99332*d+b*.0750759,m=.969*m+b*.153852,g=.8665*g+b*.3104856,v=.55*v+b*.5329522,p=-.7616*p-b*.016898,u[S]=(h+d+m+g+v+p+x+b*.5362)*.11,x=b*.115926}}this.setupSpaceDrone(),this.setupEntryPlasmaNode(),this.setupMagmaAmbience(),this.initialized=!0}setupSpaceDrone(){if(!this.ctx||!this.masterGain)return;this.droneGain=this.ctx.createGain(),this.droneGain.gain.value=.14;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=110;const i=this.ctx.createOscillator(),s=this.ctx.createGain();i.frequency.value=.09,s.gain.value=38,i.connect(s),s.connect(e.frequency),i.start();for(const l of[36.7,55,73.4]){const u=this.ctx.createOscillator();u.type=l<50?"sine":"triangle",u.frequency.value=l;const h=this.ctx.createGain();h.gain.value=l<50?.5:.16,u.connect(h),h.connect(e),u.start()}e.connect(this.droneGain),this.droneGain.connect(this.masterGain)}setupEntryPlasmaNode(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0,this.entryFilter=this.ctx.createBiquadFilter(),this.entryFilter.type="bandpass",this.entryFilter.frequency.value=320,this.entryFilter.Q.value=1.4,this.entryGain=this.ctx.createGain(),this.entryGain.gain.value=0,e.connect(this.entryFilter),this.entryFilter.connect(this.entryGain),this.entryGain.connect(this.masterGain),e.start()}setupMagmaAmbience(){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer,e.loop=!0;const i=this.ctx.createBiquadFilter();i.type="highpass",i.frequency.value=1200,this.magmaGain=this.ctx.createGain(),this.magmaGain.gain.value=0,e.connect(i),i.connect(this.magmaGain),this.magmaGain.connect(this.masterGain),e.start()}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(e?0:.72,this.ctx.currentTime,.05)}isMuted(){return this.muted}updateContinuous(e,i,s){if(!this.ctx||!this.initialized)return;const l=this.ctx.currentTime;if(this.entryGain&&this.entryFilter){const u=Math.min(.45,e*.42);this.entryGain.gain.setTargetAtTime(u,l,.06);const h=220+e*950*Math.min(1.5,Math.max(.3,Math.sqrt(i)));this.entryFilter.frequency.setTargetAtTime(h,l,.06)}this.magmaGain&&(this.magmaTargetGain=s?.055:0,this.magmaGain.gain.setTargetAtTime(this.magmaTargetGain,l,.6))}playImpact(e,i){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const s=this.ctx.currentTime,l=Math.min(1,Math.max(.28,(Math.log10(Math.max(1,e))-1)/9)),u=this.ctx.createBufferSource();u.buffer=this.noiseBuffer;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(2200,s),h.frequency.exponentialRampToValueAtTime(180,s+.38);const d=this.ctx.createGain();d.gain.setValueAtTime(.75*l,s),d.gain.exponentialRampToValueAtTime(.001,s+.45),u.connect(h),h.connect(d),d.connect(this.masterGain),u.start(s),u.stop(s+.48);const m=this.ctx.createOscillator();m.type="sine";const g=i?95:118;m.frequency.setValueAtTime(g,s+.04),m.frequency.exponentialRampToValueAtTime(22,s+2.8+l*2.2);const v=this.ctx.createGain();v.gain.setValueAtTime(.001,s),v.gain.linearRampToValueAtTime(.85*l,s+.08),v.gain.exponentialRampToValueAtTime(.001,s+3.4+l*2.5),m.connect(v),v.connect(this.masterGain),m.start(s),m.stop(s+6.2);const p=this.ctx.createBufferSource();p.buffer=this.noiseBuffer,p.loop=!0;const x=this.ctx.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(340,s+.06),x.frequency.exponentialRampToValueAtTime(55,s+4+l*2);const S=this.ctx.createGain();S.gain.setValueAtTime(.001,s),S.gain.linearRampToValueAtTime(.55*l,s+.14),S.gain.exponentialRampToValueAtTime(.001,s+4.5+l*2.5),p.connect(x),x.connect(S),S.connect(this.masterGain),p.start(s),p.stop(s+7.2)}playSecondaryMeteorPop(){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,i=this.ctx.createOscillator();i.type="triangle",i.frequency.setValueAtTime(420+Math.random()*280,e),i.frequency.exponentialRampToValueAtTime(65,e+.16);const s=this.ctx.createGain();s.gain.setValueAtTime(.035,e),s.gain.exponentialRampToValueAtTime(.001,e+.17),i.connect(s),s.connect(this.masterGain),i.start(e),i.stop(e+.18)}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null)}}const ri=`
const float PI = 3.14159265359;
const float TWO_PI = 6.28318530718;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float fbm(vec3 p, int octaves) {
  float val = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    val += amp * snoise(p * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return val;
}

float ridgedFbm(vec3 p, int octaves) {
  float sum = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  float prev = 1.0;
  for (int i = 0; i < 7; i++) {
    if (i >= octaves) break;
    float n = 1.0 - abs(snoise(p * freq));
    n = n * n;
    sum += n * amp * prev;
    prev = clamp(n * 1.4, 0.2, 1.0);
    freq *= 2.12;
    amp *= 0.5;
  }
  return sum;
}

// Convert unit sphere normal (Y-up) to equirectangular UV in [0, 1]^2
vec2 dirToEquirectUV(vec3 dir) {
  vec3 d = normalize(dir);
  float u = atan(d.z, d.x) / TWO_PI + 0.5;
  float v = asin(clamp(d.y, -1.0, 1.0)) / PI + 0.5;
  return vec2(u, v);
}

// Convert equirectangular UV in [0, 1]^2 to unit sphere normal (Y-up)
vec3 equirectUVToDir(vec2 uv) {
  float lon = (uv.x - 0.5) * TWO_PI;
  float lat = (uv.y - 0.5) * PI;
  float cosLat = cos(lat);
  return vec3(cosLat * cos(lon), sin(lat), cosLat * sin(lon));
}

// Physical blackbody Kelvin to linear RGB approximation (1000K - 12000K)
vec3 blackbodyColor(float tempK) {
  float t = clamp(tempK, 700.0, 12000.0) / 100.0;
  vec3 col;
  if (t <= 66.0) {
    col.r = 1.0;
    col.g = clamp(0.390081578769 * log(max(t, 1.0)) - 0.631841443788, 0.0, 1.0);
  } else {
    col.r = clamp(1.29293618606 * pow(t - 60.0, -0.1332047592), 0.0, 1.0);
    col.g = clamp(1.1298908609 * pow(t - 60.0, -0.0755148492), 0.0, 1.0);
  }
  if (t >= 66.0) {
    col.b = 1.0;
  } else if (t <= 19.0) {
    col.b = 0.0;
  } else {
    col.b = clamp(0.54320678911 * log(t - 10.0) - 1.19625408914, 0.0, 1.0);
  }
  // Smooth fade below 950K for cooling lava crust
  float glowIntensity = smoothstep(750.0, 3200.0, tempK);
  float superHot = smoothstep(2600.0, 7500.0, tempK) * 3.8;
  return pow(col, vec3(2.2)) * (glowIntensity * 2.2 + superHot);
}
`,NR=`
varying vec3 vWorldPos;
varying vec3 vLocalPos;

void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,UR=`
${ri}

uniform vec3 uSunDir;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;
uniform float uAtmoRadius;
uniform float uAtmoDensity;
uniform vec3 uRayleighColor;
uniform vec3 uSunsetColor;
uniform float uGlobalAsh;
uniform float uFlashBoost;

varying vec3 vWorldPos;
varying vec3 vLocalPos;

vec2 raySphere(vec3 ro, vec3 rd, vec3 center, float radius) {
  vec3 oc = ro - center;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - radius * radius;
  float disc = b * b - c;
  if (disc < 0.0) return vec2(-1.0);
  float s = sqrt(disc);
  return vec2(-b - s, -b + s);
}

void main() {
  if (uAtmoDensity <= 0.001) discard;

  vec3 ro = cameraPosition;
  vec3 rd = normalize(vWorldPos - cameraPosition);

  vec2 atmoHit = raySphere(ro, rd, uPlanetCenter, uAtmoRadius);
  if (atmoHit.y < 0.0) discard;

  float tStart = max(atmoHit.x, 0.0);
  float tEnd = atmoHit.y;

  // Clip ray against solid planet sphere so atmosphere stops cleanly at terrain
  vec2 planetHit = raySphere(ro, rd, uPlanetCenter, uPlanetRadius * 0.998);
  if (planetHit.x > 0.0) {
    tEnd = min(tEnd, planetHit.x);
  }

  float rayLen = max(tEnd - tStart, 0.0);
  if (rayLen <= 0.0001) discard;

  // Raymarch optical depth & in-scattering through atmospheric shell
  const int STEPS = 12;
  float dt = rayLen / float(STEPS);
  float scaleH = (uAtmoRadius - uPlanetRadius) * 0.28;

  vec3 L = normalize(uSunDir);
  float cosTheta = dot(rd, L);

  // Rayleigh & Mie phase functions
  float rayleighPhase = 0.75 * (1.0 + cosTheta * cosTheta);
  float g = 0.76;
  float miePhase = (1.0 - g * g) / (4.0 * PI * pow(max(1.0 + g * g - 2.0 * g * cosTheta, 0.05), 1.5));

  vec3 scatterAccum = vec3(0.0);
  float optDepthAccum = 0.0;

  for (int i = 0; i < STEPS; i++) {
    float t = tStart + (float(i) + 0.5) * dt;
    vec3 p = ro + rd * t;
    float alt = max(length(p - uPlanetCenter) - uPlanetRadius, 0.0);
    float density = exp(-alt / scaleH);
    optDepthAccum += density * dt;

    vec3 pNorm = normalize(p - uPlanetCenter);
    float sunAngle = dot(pNorm, L);

    // Sun optical path attenuation near terminator -> warm orange-red sunset band
    float sunVis = smoothstep(-0.24, 0.35, sunAngle);
    float sunsetBand = exp(-pow((sunAngle + 0.03) / 0.16, 2.0));

    // Impact winter dust-reddened atmosphere darkening
    vec3 cleanRayleigh = mix(uRayleighColor, uSunsetColor, sunsetBand * 0.85);
    vec3 ashMieColor = vec3(0.42, 0.18, 0.08);
    vec3 localColor = mix(cleanRayleigh, ashMieColor, clamp(uGlobalAsh * 0.85, 0.0, 0.92));

    float transmittance = exp(-optDepthAccum * (2.6 + uGlobalAsh * 4.5));
    float mieTerm = miePhase * (0.045 + uGlobalAsh * 0.12) * sunVis;
    scatterAccum += (localColor * rayleighPhase * 0.85 + vec3(1.0, 0.72, 0.48) * mieTerm) * density * dt * sunVis * transmittance;
  }

  float intensity = uAtmoDensity * (1.85 - uGlobalAsh * 0.65) + uFlashBoost * 0.11;
  vec3 finalCol = scatterAccum * intensity * 4.8;

  // Limb glow soft falloff at outer edge
  float alpha = clamp(length(finalCol) * 1.1, 0.0, 0.95);
  gl_FragColor = vec4(finalCol, alpha);
}
`,LR={uniforms:{tDiffuse:{value:null},uAmount:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uAmount;
    varying vec2 vUv;

    void main() {
      if (uAmount <= 0.0001) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }
      vec2 dir = vUv - vec2(0.5);
      float dist = length(dir);
      vec2 offset = dir * dist * uAmount;
      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      gl_FragColor = vec4(r, g, b, 1.0);
    }
  `},OR=`
${ri}

uniform sampler2D uWaveSim;
uniform float uTime;

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  vec3 dir = normalize(position);
  vec2 simUV = dirToEquirectUV(dir);
  float cleared = textureLod(uWaveSim, simUV, 0.0).b;

  // Mach-stem shock collar slightly domes upward at blast edge
  float collarLift = sin(clamp(cleared, 0.0, 1.0) * PI) * 0.012;
  vec3 pos = dir * (1.016 + collarLift);

  vObjPos = dir;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * dir);

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,PR=`
${ri}

uniform sampler2D uWaveSim;
uniform sampler2D uCrustSim;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uCloudOffset;
uniform float uGlobalAsh;
uniform float uEnabled;

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  if (uEnabled < 0.5) discard;

  vec3 dir = normalize(vObjPos);
  vec2 simUV = dirToEquirectUV(dir);

  float cleared = textureLod(uWaveSim, simUV, 0.0).b;
  float ash = textureLod(uWaveSim, simUV, 0.0).a;
  float thermalK = textureLod(uCrustSim, simUV, 0.0).g;

  // Compute radial gradient of cloud clearing to detect Mach-stem compression collar
  vec3 upRef = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, dir));
  vec3 B = cross(dir, T);
  float eps = 0.012;
  float cT = textureLod(uWaveSim, dirToEquirectUV(normalize(dir + eps * T)), 0.0).b;
  float cB = textureLod(uWaveSim, dirToEquirectUV(normalize(dir + eps * B)), 0.0).b;
  float shockGrad = length(vec2(cT - cleared, cB - cleared)) / eps;
  float machCollar = smoothstep(0.6, 4.5, shockGrad) * smoothstep(0.05, 0.55, cleared);

  // Rotate cloud layer independently around planet axis
  float cAng = uCloudOffset;
  mat2 rot = mat2(cos(cAng), -sin(cAng), sin(cAng), cos(cAng));
  vec3 cd = dir;
  cd.xz = rot * cd.xz;

  // Radially push clouds outward near cleared blast boundary
  vec3 gradDir = normalize(T * (cT - cleared) + B * (cB - cleared) + 1e-5);
  cd = normalize(cd - gradDir * cleared * 0.055);

  vec3 swirl = vec3(
    fbm(cd * 2.4 + vec3(0.0, uTime * 0.003, 0.0), 3),
    fbm(cd * 2.4 + vec3(5.2, 1.3, 2.8), 3),
    fbm(cd * 2.4 + vec3(2.1, 7.4, 6.1), 3)
  );
  float n = fbm(cd * 3.1 + swirl * 0.85, 5);
  float detail = fbm(cd * 11.0 + swirl * 1.4, 3) * 0.18;
  float baseCloud = smoothstep(0.03, 0.54, n + detail + 0.07 * sin(cd.y * 8.0));

  // Cleared blast zone blows clouds away; Mach collar piles dense compressed vapor at wavefront
  float density = baseCloud * clamp(1.0 - cleared * 1.25, 0.0, 1.0);
  density = max(density, machCollar * 0.92);

  // Stratospheric soot/ash haze veil
  float ashVeil = clamp(ash * 0.65 + uGlobalAsh * 0.4, 0.0, 0.72);
  density = max(density, ashVeil * (0.6 + 0.4 * (fbm(dir * 5.0 + vec3(uTime * 0.01), 3) * 0.5 + 0.5)));

  if (density < 0.01) discard;

  vec3 L = normalize(uSunDir);
  vec3 N = normalize(vWorldNormal);
  float sunDot = dot(N, L);
  float day = smoothstep(-0.18, 0.35, sunDot);
  float terminator = exp(-pow((sunDot + 0.02) / 0.14, 2.0));

  vec3 cloudColor = mix(vec3(0.86, 0.90, 0.95), vec3(0.98, 0.46, 0.20), terminator * 0.78);
  // Subtle volumetric internal cloud shading
  float cloudShade = 0.72 + 0.28 * smoothstep(-0.1, 0.5, n + detail);
  cloudColor *= cloudShade;

  // Tint clouds with dark brown-charcoal soot when global ash rises
  vec3 ashColor = vec3(0.16, 0.13, 0.11);
  cloudColor = mix(cloudColor, ashColor, clamp(ash + uGlobalAsh * 0.7, 0.0, 0.88));

  // Lit from below by incandescent crater magma!
  vec3 magmaUnderlight = blackbodyColor(thermalK + 288.0) * 0.55;
  // Glowing Mach-stem shock compression flash
  vec3 machGlow = vec3(1.0, 0.82, 0.58) * machCollar * 1.55;

  vec3 finalCol = cloudColor * (0.025 + day * 0.88) + magmaUnderlight + machGlow;
  float alpha = clamp(density * 0.76, 0.0, 0.92);

  gl_FragColor = vec4(finalCol, alpha);
}
`,zR=`
${ri}

uniform sampler2D uCrustSim;
uniform sampler2D uWaveSim;
uniform float uPlanetType; // 0=earth, 1=mars, 2=moon, 3=lava
uniform float uHasOcean;
uniform float uOceanLevel;
uniform float uShatterFactor;
uniform float uTime;

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vObjNormal;
varying float vBaseElev;
varying float vCrustDisp;
varying float vWaveH;

float sampleBaseElevation(vec3 d) {
  // Warp domain slightly for realistic tectonic plates
  vec3 warp = vec3(
    fbm(d * 2.1 + vec3(1.7, 9.2, 3.4), 3),
    fbm(d * 2.1 + vec3(8.3, 2.8, 5.1), 3),
    fbm(d * 2.1 + vec3(4.1, 6.5, 1.2), 3)
  );
  vec3 p = d * 1.85 + warp * 0.28;

  if (uPlanetType < 0.5) {
    // Earth: continental shelf + mountain ridges
    float cont = fbm(p, 5);
    float mountains = ridgedFbm(d * 5.2 + warp * 0.5, 4);
    float mask = smoothstep(uOceanLevel, uOceanLevel + 0.22, cont);
    return mix(cont * 0.35, cont * 0.45 + mountains * 0.32 * mask, mask);
  } else if (uPlanetType < 1.5) {
    // Mars: highlands, lowlands, canyons
    float base = fbm(p * 1.2, 5);
    float ridges = ridgedFbm(d * 4.5, 4);
    return base * 0.45 + ridges * 0.22;
  } else if (uPlanetType < 2.5) {
    // Moon: maria + highlands
    float maria = fbm(d * 1.6, 4);
    float rough = ridgedFbm(d * 6.0, 3);
    return maria * 0.3 + rough * 0.14;
  } else {
    // Lava exoplanet: basaltic plates + fissures
    float plates = fbm(p * 1.5, 4);
    float ridges = ridgedFbm(d * 4.0 + vec3(uTime * 0.002), 4);
    return plates * 0.3 + ridges * 0.25;
  }
}

void main() {
  vec3 dir = normalize(position);
  vec2 simUV = dirToEquirectUV(dir);

  vec4 crust = textureLod(uCrustSim, simUV, 0.0);
  vec4 wave = textureLod(uWaveSim, simUV, 0.0);

  float baseElev = sampleBaseElevation(dir);
  float landElev = baseElev;
  if (uHasOcean > 0.5 && baseElev < uOceanLevel) {
    // Ocean surface stays at sea level unless displaced by crater excavation or tsunami wave
    landElev = uOceanLevel;
  }

  // Planetary shatter tectonic fissure uplift
  float shatterCrack = 0.0;
  if (uShatterFactor > 0.001) {
    float crackNoise = 1.0 - abs(snoise(dir * 4.2 + vec3(2.1, -1.4, 0.7)));
    float fissure = pow(clamp(crackNoise, 0.0, 1.0), 6.0);
    shatterCrack = uShatterFactor * (fissure * -0.055 + snoise(dir * 2.0) * 0.025);
  }

  float waveDisp = wave.r * (uHasOcean > 0.5 && baseElev < uOceanLevel ? 0.028 : 0.012);
  float totalDisp = landElev * 0.022 + crust.r + waveDisp + shatterCrack;

  // Clamp min radius so extreme stacked craters don't invert inside-out
  totalDisp = max(totalDisp, -0.14);

  vec3 displacedPos = dir * (1.0 + totalDisp);

  vObjPos = dir;
  vObjNormal = dir;
  vBaseElev = baseElev;
  vCrustDisp = crust.r;
  vWaveH = wave.r;

  vec4 worldPos = modelMatrix * vec4(displacedPos, 1.0);
  vWorldPos = worldPos.xyz;

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,IR=`
${ri}

uniform sampler2D uCrustSim;
uniform sampler2D uWaveSim;
uniform vec3 uSunDir;
uniform float uPlanetType;
uniform float uHasOcean;
uniform float uOceanLevel;
uniform float uHasCityLights;
uniform float uHasIceCaps;
uniform float uHasClouds;
uniform float uAmbientTempK;
uniform float uShatterFactor;
uniform float uGlobalAsh;
uniform float uTime;
uniform float uCloudOffset;
uniform mat4 uModelMatrix;

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vObjNormal;
varying float vBaseElev;
varying float vCrustDisp;
varying float vWaveH;

// Procedural terrain elevation for high-frequency detail
float terrainDetail(vec3 d, out float mountainOut, out float moistureOut) {
  vec3 warp = vec3(
    fbm(d * 2.1 + vec3(1.7, 9.2, 3.4), 3),
    fbm(d * 2.1 + vec3(8.3, 2.8, 5.1), 3),
    fbm(d * 2.1 + vec3(4.1, 6.5, 1.2), 3)
  );
  vec3 p = d * 1.85 + warp * 0.28;
  float cont = fbm(p, 6);
  float ridges = ridgedFbm(d * 5.2 + warp * 0.5, 5);
  float micro = fbm(d * 22.0, 3) * 0.04;
  mountainOut = ridges;
  moistureOut = fbm(d * 3.1 + vec3(11.2, 4.4, 7.9), 4) * 0.5 + 0.5;
  return cont + ridges * 0.28 * smoothstep(uOceanLevel, uOceanLevel + 0.25, cont) + micro;
}

// Compute height scalar at any sphere direction for razor-sharp perturbed crater & terrain normals
float evalSurfaceHeight(vec3 d, float baseC, float ridges, bool isOceanPixel) {
  vec2 uv = dirToEquirectUV(d);
  float crustR = textureLod(uCrustSim, uv, 0.0).r;
  float waveR = textureLod(uWaveSim, uv, 0.0).r;
  float h = isOceanPixel ? uOceanLevel * 0.022 : (baseC * 0.022 + ridges * 0.008);
  h += crustR;
  h += waveR * (isOceanPixel ? 0.028 : 0.012);
  if (uShatterFactor > 0.001) {
    float crackNoise = 1.0 - abs(snoise(d * 4.2 + vec3(2.1, -1.4, 0.7)));
    h -= uShatterFactor * pow(clamp(crackNoise, 0.0, 1.0), 6.0) * 0.055;
  }
  return h;
}

// Procedural cloud shadow density at surface point (matches cloudShader)
float sampleCloudShadow(vec3 d) {
  if (uHasClouds < 0.5) return 0.0;
  float cAng = uCloudOffset;
  mat2 rot = mat2(cos(cAng), -sin(cAng), sin(cAng), cos(cAng));
  vec3 cd = d;
  cd.xz = rot * cd.xz;
  vec2 simUV = dirToEquirectUV(d);
  float cleared = textureLod(uWaveSim, simUV, 0.0).b;

  vec3 swirl = vec3(
    fbm(cd * 2.4 + vec3(0.0, uTime * 0.003, 0.0), 3),
    fbm(cd * 2.4 + vec3(5.2, 1.3, 2.8), 3),
    fbm(cd * 2.4 + vec3(2.1, 7.4, 6.1), 3)
  );
  float clouds = fbm(cd * 3.1 + swirl * 0.85, 5);
  float bands = smoothstep(-0.08, 0.45, clouds + 0.08 * sin(cd.y * 8.0));
  return bands * clamp(1.0 - cleared * 1.15, 0.0, 1.0);
}

void main() {
  vec3 dir = normalize(vObjPos);
  vec2 simUV = dirToEquirectUV(dir);

  vec4 crust = textureLod(uCrustSim, simUV, 0.0);
  vec4 wave = textureLod(uWaveSim, simUV, 0.0);

  float crustDisp = crust.r;
  float thermalExcessK = crust.g;
  float damageMask = clamp(crust.b, 0.0, 1.0);
  float waveH = wave.r;
  float ashMask = clamp(wave.a + uGlobalAsh * 0.55, 0.0, 1.0);

  float mountainVal = 0.0;
  float moisture = 0.5;
  float elev = terrainDetail(dir, mountainVal, moisture);
  float lat = abs(dir.y); // 0 equator, 1 pole

  // Determine ocean pixel (can be excavated into exposed dry crater floor!)
  bool baseIsOcean = (uHasOcean > 0.5) && (elev < uOceanLevel);
  // If crater deeply excavated or melted/vaporized locally, expose molten crust floor
  float boilFactor = smoothstep(373.0, 1100.0, uAmbientTempK + thermalExcessK);
  bool isWaterSurface = baseIsOcean && (crustDisp > -0.008) && (boilFactor < 0.75);

  // Tangent frame on sphere for normal perturbation
  vec3 upRef = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, dir));
  vec3 B = cross(dir, T);

  float eps = 0.0022;
  vec3 dT = normalize(dir + eps * T);
  vec3 dB = normalize(dir + eps * B);

  float mT, moT, mB, moB;
  float eT = terrainDetail(dT, mT, moT);
  float eB = terrainDetail(dB, mB, moB);

  float hC = evalSurfaceHeight(dir, elev, mountainVal, isWaterSurface);
  float hT = evalSurfaceHeight(dT, eT, mT, isWaterSurface);
  float hB = evalSurfaceHeight(dB, eB, mB, isWaterSurface);

  // Ocean capillary wave ripples + tsunami wavefront ripples
  if (isWaterSurface) {
    float ripple = fbm(dir * 55.0 + vec3(uTime * 0.15, 0.0, -uTime * 0.12), 2) * 0.00018;
    float rT = fbm(dT * 55.0 + vec3(uTime * 0.15, 0.0, -uTime * 0.12), 2) * 0.00018;
    float rB = fbm(dB * 55.0 + vec3(uTime * 0.15, 0.0, -uTime * 0.12), 2) * 0.00018;
    hC += ripple;
    hT += rT;
    hB += rB;
  }

  float dhT = (hT - hC) / eps;
  float dhB = (hB - hC) / eps;
  vec3 perturbedObjNormal = normalize(dir - dhT * T - dhB * B);
  mat3 normalMat = mat3(uModelMatrix);
  vec3 N = normalize(normalMat * perturbedObjNormal);

  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float sunDot = dot(N, L);
  float sphereSunDot = dot(normalize(normalMat * dir), L);

  // Self-shadowing inside carved craters (4-tap horizon raymarch in object tangent space)
  float craterShadow = 1.0;
  if (sphereSunDot > -0.05) {
    vec3 L_obj = normalize(transpose(normalMat) * L);
    vec3 sunTan = L_obj - dir * dot(L_obj, dir);
    float tanLen = length(sunTan);
    if (tanLen > 0.001) {
      sunTan /= tanLen;
      float sunSlope = dot(L_obj, dir) / tanLen;
      float maxHorizon = -1.0;
      for (int s = 1; s <= 4; s++) {
        float dist = float(s) * 0.0085;
        vec3 sDir = normalize(dir + sunTan * dist);
        float sCrust = textureLod(uCrustSim, dirToEquirectUV(sDir), 0.0).r;
        float sH = (isWaterSurface ? uOceanLevel * 0.022 : (elev * 0.022)) + sCrust;
        float occSlope = (sH - hC) / dist;
        maxHorizon = max(maxHorizon, occSlope);
      }
      craterShadow = smoothstep(sunSlope + 0.06, sunSlope - 0.14, maxHorizon);
    }
  }

  // ==================== BIOME ALBEDO & ROUGHNESS ====================
  vec3 albedo = vec3(0.5);
  float roughness = 0.85;
  float specStrength = 0.05;
  vec3 extraEmissive = vec3(0.0);

  if (uPlanetType < 0.5) {
    // EARTH
    if (isWaterSurface) {
      float depth = clamp((uOceanLevel - elev) * 4.2, 0.0, 1.0);
      vec3 shallowCol = vec3(0.04, 0.34, 0.42);
      vec3 deepCol = vec3(0.012, 0.055, 0.145);
      albedo = mix(shallowCol, deepCol, pow(depth, 0.65));
      roughness = 0.11;
      specStrength = 0.85;

      // Tsunami / shockwave foam crest
      float waveFoam = smoothstep(0.03, 0.25, abs(waveH));
      albedo = mix(albedo, vec3(0.75, 0.86, 0.92), waveFoam * 0.55);

      // Boiling steam ring at superheated water margins
      if (boilFactor > 0.02) {
        float steamNoise = fbm(dir * 28.0 - vec3(0.0, uTime * 0.4, 0.0), 3) * 0.5 + 0.5;
        float steam = smoothstep(0.05, 0.65, boilFactor) * (0.55 + 0.45 * steamNoise);
        albedo = mix(albedo, vec3(0.88, 0.94, 1.0), steam * 0.85);
        roughness = mix(roughness, 0.9, steam);
        extraEmissive += vec3(0.18, 0.38, 0.55) * boilFactor * steam * 0.6;
      }
    } else {
      // Continental land biomes
      float alt = clamp((elev - uOceanLevel) * 2.5, 0.0, 1.0);
      vec3 beach = vec3(0.68, 0.62, 0.47);
      vec3 forest = vec3(0.07, 0.22, 0.075);
      vec3 savanna = vec3(0.24, 0.30, 0.12);
      vec3 desert = vec3(0.58, 0.45, 0.29);
      vec3 rock = vec3(0.32, 0.29, 0.27);
      vec3 snow = vec3(0.92, 0.95, 0.98);

      // Subtropical desert belt (lat ~0.22 to 0.52) modified by moisture
      float desertBelt = exp(-pow((lat - 0.34) / 0.17, 2.0)) * (1.0 - moisture * 0.85);
      vec3 veg = mix(savanna, forest, smoothstep(0.38, 0.72, moisture));
      albedo = mix(veg, desert, clamp(desertBelt * 1.15, 0.0, 1.0));

      // Coastal transition
      albedo = mix(beach, albedo, smoothstep(0.0, 0.055, alt));

      // Mountain rock & alpine snow
      float rockMask = smoothstep(0.32, 0.68, alt + mountainVal * 0.35);
      albedo = mix(albedo, rock, rockMask);
      float alpineSnow = smoothstep(0.68, 0.88, alt + mountainVal * 0.3 + lat * 0.35);
      albedo = mix(albedo, snow, alpineSnow);

      // Polar ice caps (melt if heated!)
      if (uHasIceCaps > 0.5) {
        float iceMelt = smoothstep(280.0, 420.0, uAmbientTempK + thermalExcessK);
        float polarMask = smoothstep(0.74, 0.87, lat + fbm(dir * 8.0, 3) * 0.07) * (1.0 - iceMelt);
        albedo = mix(albedo, snow, polarMask);
        roughness = mix(roughness, 0.45, polarMask);
      }

      // Exposed crater bedrock / ejecta blanket
      float craterExposure = smoothstep(0.002, 0.025, abs(crustDisp));
      vec3 basalt = vec3(0.11, 0.10, 0.095);
      albedo = mix(albedo, basalt, clamp(craterExposure * 0.85 + damageMask * 0.65, 0.0, 0.92));
    }

    // Polar sea ice over high-latitude ocean
    if (isWaterSurface && uHasIceCaps > 0.5) {
      float iceMelt = smoothstep(280.0, 400.0, uAmbientTempK + thermalExcessK);
      float seaIce = smoothstep(0.80, 0.91, lat + fbm(dir * 10.0, 3) * 0.06) * (1.0 - iceMelt);
      albedo = mix(albedo, vec3(0.88, 0.93, 0.98), seaIce);
      roughness = mix(roughness, 0.55, seaIce);
      specStrength = mix(specStrength, 0.25, seaIce);
    }
  } else if (uPlanetType < 1.5) {
    // MARS
    float iron = fbm(dir * 7.5, 4) * 0.5 + 0.5;
    vec3 rust = vec3(0.62, 0.26, 0.14);
    vec3 darkBasalt = vec3(0.28, 0.16, 0.12);
    vec3 dust = vec3(0.76, 0.44, 0.24);
    albedo = mix(darkBasalt, rust, smoothstep(-0.2, 0.35, elev));
    albedo = mix(albedo, dust, iron * 0.45);
    if (uHasIceCaps > 0.5) {
      float iceMelt = smoothstep(260.0, 380.0, uAmbientTempK + thermalExcessK);
      float polar = smoothstep(0.82, 0.91, lat + fbm(dir * 9.0, 2) * 0.04) * (1.0 - iceMelt);
      albedo = mix(albedo, vec3(0.92, 0.90, 0.88), polar);
    }
    roughness = 0.92;
  } else if (uPlanetType < 2.5) {
    // MOON
    float rego = fbm(dir * 14.0, 4) * 0.5 + 0.5;
    vec3 maria = vec3(0.18, 0.19, 0.21);
    vec3 highlands = vec3(0.46, 0.46, 0.45);
    albedo = mix(maria, highlands, smoothstep(-0.1, 0.2, elev));
    albedo *= 0.78 + 0.44 * rego;
    // Ancient micro-craters
    float microCraters = pow(max(0.0, snoise(dir * 28.0)), 4.0);
    albedo = mix(albedo, vec3(0.55), microCraters * 0.25);
    roughness = 0.95;
  } else {
    // LAVA EXOPLANET
    float plateNoise = ridgedFbm(dir * 4.5 + vec3(uTime * 0.004), 4);
    float fissure = pow(clamp(plateNoise, 0.0, 1.0), 4.5);
    vec3 crustDark = vec3(0.07, 0.06, 0.065);
    albedo = mix(crustDark, vec3(0.18, 0.08, 0.05), fissure);
    extraEmissive += blackbodyColor(900.0 + fissure * 2400.0) * fissure * 1.4;
    roughness = 0.8;
  }

  // Dark soot / ejecta ash blanket from global impact winter
  albedo = mix(albedo, vec3(0.06, 0.055, 0.05), ashMask * 0.65);

  // ==================== LIGHTING & PHYSICAL OCEAN SPECULAR ====================
  float diffuse = max(sunDot, 0.0) * craterShadow;

  // Cloud shadow projection onto planet surface
  float cloudOcc = sampleCloudShadow(dir);
  diffuse *= (1.0 - cloudOcc * 0.55);

  // Soft atmospheric terminator twilight wrap
  float terminatorWrap = smoothstep(-0.22, 0.25, sphereSunDot) * 0.045;
  vec3 twilightTint = vec3(0.45, 0.22, 0.12) * terminatorWrap * (uPlanetType < 1.5 ? 1.0 : 0.15);

  // Specular + Fresnel for oceans
  vec3 specularCol = vec3(0.0);
  if (isWaterSurface && diffuse > 0.001) {
    vec3 H = normalize(L + V);
    float NdotH = max(dot(N, H), 0.0);
    float NdotV = max(dot(N, V), 0.001);
    float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);
    float specPower = mix(320.0, 24.0, roughness);
    float spec = pow(NdotH, specPower) * specStrength;
    specularCol = vec3(1.0, 0.97, 0.90) * spec * (0.35 + 0.65 * fresnel) * craterShadow * (1.0 - cloudOcc * 0.7) * 2.1;
    // Grazing sky reflection tint
    albedo += vec3(0.08, 0.18, 0.34) * fresnel * max(sphereSunDot + 0.2, 0.0) * 0.55;
  }

  vec3 ambient = albedo * vec3(0.022, 0.028, 0.042);
  vec3 litColor = ambient + albedo * (diffuse * 1.48 + twilightTint) + specularCol;

  // ==================== NIGHT-SIDE CIVILIZATION LIGHTS (WITH PERMANENT BLACKOUT) ====================
  if (uHasCityLights > 0.5 && !baseIsOcean) {
    float nightMask = smoothstep(0.08, -0.18, sphereSunDot);
    if (nightMask > 0.001) {
      // Coastal preference: just above ocean level, away from extreme poles
      float coastal = exp(-pow((elev - (uOceanLevel + 0.04)) / 0.08, 2.0));
      float latBand = 1.0 - smoothstep(0.55, 0.84, lat);
      float cluster = snoise(dir * 16.0);
      float metro = smoothstep(0.22, 0.68, cluster);
      float streetGrid = smoothstep(0.35, 0.88, snoise(dir * 85.0)) * 0.65 + smoothstep(0.52, 0.92, snoise(dir * 190.0));
      float cityDensity = coastal * latBand * metro * streetGrid;

      // Permanent blackout from thermal blast or seismic shockwave (damageMask)
      float gridAlive = 1.0 - smoothstep(0.18, 0.45, damageMask);
      // Brief electric arc surge right as shockwave triggers blackout!
      float surgeFlash = smoothstep(0.08, 0.22, damageMask) * (1.0 - smoothstep(0.22, 0.48, damageMask));

      vec3 cityGlow = mix(vec3(1.0, 0.68, 0.28), vec3(0.95, 0.88, 0.72), snoise(dir * 120.0) * 0.5 + 0.5);
      litColor += cityGlow * cityDensity * nightMask * gridAlive * 1.45;
      litColor += vec3(0.45, 0.82, 1.0) * cityDensity * nightMask * surgeFlash * 2.8;
    }
  }

  // ==================== BLACKBODY THERMAL & MAGMA CRUST FIELD ====================
  float totalTempK = uAmbientTempK + thermalExcessK;
  if (totalTempK > 750.0) {
    // Cooled basalt crust cracks over molten magma pool
    float crackPattern = ridgedFbm(dir * 26.0 + vec3(uTime * 0.015), 3);
    float moltenCrack = smoothstep(0.35, 0.88, crackPattern);
    float effectiveTemp = mix(totalTempK * 0.62, totalTempK * 1.18, moltenCrack);
    vec3 thermalGlow = blackbodyColor(effectiveTemp);
    // Darken underlying albedo where crust has melted/charred
    float charMask = smoothstep(750.0, 1400.0, totalTempK);
    litColor = mix(litColor, litColor * 0.2, charMask);
    litColor += thermalGlow;
  }

  // ==================== PLANETARY SHATTER MANTLE FISSURES ====================
  if (uShatterFactor > 0.001) {
    float crackNoise = 1.0 - abs(snoise(dir * 4.2 + vec3(2.1, -1.4, 0.7)));
    float fissureGlow = pow(clamp(crackNoise, 0.0, 1.0), 7.5) * uShatterFactor;
    float secondaryCrack = pow(clamp(1.0 - abs(snoise(dir * 11.5)), 0.0, 1.0), 9.0) * uShatterFactor;
    litColor += blackbodyColor(2400.0 + 2600.0 * fissureGlow) * (fissureGlow * 3.5 + secondaryCrack * 1.8);
  }

  // ==================== SEISMIC WAVE & ANTIPODAL STRESS GLOW ====================
  float waveStress = smoothstep(0.18, 0.65, abs(waveH));
  if (waveStress > 0.01 && !isWaterSurface) {
    litColor += vec3(1.0, 0.38, 0.08) * waveStress * 0.35;
  }

  litColor += extraEmissive;

  gl_FragColor = vec4(litColor, 1.0);
}
`,BR=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,FR=`
${ri}

uniform vec3 uSunDir;
uniform float uTime;

varying vec3 vDir;

float hash31(vec3 p) {
  p = fract(p * vec3(443.897, 441.423, 437.195));
  p += dot(p, p.yzx + 19.19);
  return fract((p.x + p.y) * p.z);
}

float starLayer(vec3 d, float scale, float threshold, float brightness) {
  vec3 grid = floor(d * scale);
  vec3 f = fract(d * scale) - 0.5;
  float h = hash31(grid);
  if (h < threshold) return 0.0;
  vec3 jitter = vec3(hash31(grid + 1.1), hash31(grid + 2.3), hash31(grid + 3.7)) - 0.5;
  float dist = length(f - jitter * 0.55);
  float twinkle = 0.88 + 0.12 * sin(uTime * 2.2 + h * 120.0);
  float core = smoothstep(0.16, 0.015, dist);
  return pow(core, 2.2) * brightness * twinkle * ((h - threshold) / (1.0 - threshold));
}

void main() {
  vec3 d = normalize(vDir);

  // Subtle Galactic / Milky Way band tilted at ~28 degrees
  vec3 galAxis = normalize(vec3(0.45, 0.78, -0.42));
  float galLat = dot(d, galAxis);
  float galBand = exp(-galLat * galLat * 18.0);
  float dustRift = fbm(d * 6.5, 4) * 0.5 + 0.5;
  float neb = fbm(d * 3.2 + vec3(1.5, -2.1, 0.8), 4) * 0.5 + 0.5;

  vec3 bg = vec3(0.004, 0.006, 0.012);
  vec3 milkyWay = mix(vec3(0.035, 0.048, 0.085), vec3(0.095, 0.072, 0.062), neb) * galBand * smoothstep(0.25, 0.82, dustRift);
  bg += milkyWay * 0.55;

  // Multi-scale crisp HDR stars with subtle Planckian temperature tint
  float s1 = starLayer(d, 175.0, 0.991, 3.6);
  float s2 = starLayer(d, 340.0, 0.986, 1.8);
  float s3 = starLayer(d, 620.0, 0.982, 0.75) * (0.45 + 0.95 * galBand);
  float tempHash = hash31(floor(d * 175.0) + 7.7);
  vec3 starCol = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.88, 0.72), tempHash);
  bg += starCol * (s1 + s2 + s3);

  // Crisp directional Sun + solar corona + subtle anamorphic flare
  vec3 L = normalize(uSunDir);
  float sunCos = max(dot(d, L), 0.0);
  float sunDisc = smoothstep(0.99945, 0.99972, sunCos);
  float coronaInner = pow(sunCos, 650.0) * 1.8;
  float coronaOuter = pow(sunCos, 42.0) * 0.16;

  // Subtle diffraction spikes
  vec3 sunRight = normalize(cross(vec3(0.0, 1.0, 0.0), L));
  vec3 sunUp = cross(L, sunRight);
  float dx = dot(d - L, sunRight);
  float dy = dot(d - L, sunUp);
  float spikeH = exp(-abs(dy) * 260.0) * exp(-abs(dx) * 9.0) * step(0.85, sunCos);
  float spikeV = exp(-abs(dx) * 260.0) * exp(-abs(dy) * 9.0) * step(0.85, sunCos);

  vec3 sunColor = vec3(1.0, 0.97, 0.90) * sunDisc * 18.0
                + vec3(1.0, 0.86, 0.65) * (coronaInner + (spikeH + spikeV) * 0.85)
                + vec3(0.85, 0.55, 0.35) * coronaOuter;

  gl_FragColor = vec4(bg + sunColor, 1.0);
}
`,Zx={balanced:22e3,high:32e3,ultra:4e4},HR=`
attribute vec3 aInstancePos;
attribute vec3 aInstanceVel;
attribute float aInstanceTemp;
attribute float aInstanceScale;

varying float vTemp;
varying float vSpeed;
varying vec3 vNormal;

void main() {
  vTemp = aInstanceTemp;
  float speed = length(aInstanceVel);
  vSpeed = speed;

  if (aInstanceScale <= 0.00001 || aInstanceTemp <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Orient shard along velocity vector & stretch into meteor streak at high speed
  vec3 dir = speed > 0.0001 ? aInstanceVel / speed : vec3(0.0, 1.0, 0.0);
  vec3 ref = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 right = normalize(cross(ref, dir));
  vec3 up = cross(dir, right);

  float stretch = 1.0 + clamp(speed * 5.2, 0.0, 3.6);
  vec3 localScaled = vec3(position.x * aInstanceScale, position.y * aInstanceScale * stretch, position.z * aInstanceScale);
  vec3 worldOffset = right * localScaled.x + dir * localScaled.y + up * localScaled.z;
  vec3 worldPos = aInstancePos + worldOffset;

  vNormal = normalize(right * normal.x + dir * normal.y + up * normal.z);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(worldPos, 1.0);
}
`,GR=`
varying float vTemp;
varying float vSpeed;
varying vec3 vNormal;

vec3 blackbody(float tempK) {
  float t = clamp(tempK, 700.0, 10000.0) / 100.0;
  vec3 col;
  col.r = t <= 66.0 ? 1.0 : clamp(1.2929 * pow(t - 60.0, -0.1332), 0.0, 1.0);
  col.g = t <= 66.0 ? clamp(0.3901 * log(max(t, 1.0)) - 0.6318, 0.0, 1.0) : clamp(1.1299 * pow(t - 60.0, -0.0755), 0.0, 1.0);
  col.b = t >= 66.0 ? 1.0 : (t <= 19.0 ? 0.0 : clamp(0.5432 * log(t - 10.0) - 1.1963, 0.0, 1.0));
  return pow(col, vec3(2.0));
}

void main() {
  float glow = smoothstep(550.0, 3400.0, vTemp);
  vec3 hotCol = blackbody(clamp(vTemp, 900.0, 3200.0)) * (0.48 + glow * 0.55);
  vec3 coolRock = vec3(0.22, 0.19, 0.17) * (0.4 + 0.6 * max(vNormal.y, 0.0));
  vec3 finalCol = mix(coolRock, hotCol, clamp(glow * 0.95, 0.0, 1.0));
  gl_FragColor = vec4(finalCol, 1.0);
}
`;class VR{constructor(e){ut(this,"mesh");ut(this,"maxCount");ut(this,"writeCursor",0);ut(this,"px");ut(this,"py");ut(this,"pz");ut(this,"vx");ut(this,"vy");ut(this,"vz");ut(this,"temp");ut(this,"scale");ut(this,"life");ut(this,"maxLife");ut(this,"gpuPos");ut(this,"gpuVel");ut(this,"gpuTemp");ut(this,"gpuScale");ut(this,"posAttr");ut(this,"velAttr");ut(this,"tempAttr");ut(this,"scaleAttr");ut(this,"geom");ut(this,"mat");ut(this,"mu",.24);this.maxCount=Zx[e],this.px=new Float32Array(this.maxCount),this.py=new Float32Array(this.maxCount),this.pz=new Float32Array(this.maxCount),this.vx=new Float32Array(this.maxCount),this.vy=new Float32Array(this.maxCount),this.vz=new Float32Array(this.maxCount),this.temp=new Float32Array(this.maxCount),this.scale=new Float32Array(this.maxCount),this.life=new Float32Array(this.maxCount),this.maxLife=new Float32Array(this.maxCount),this.gpuPos=new Float32Array(this.maxCount*3),this.gpuVel=new Float32Array(this.maxCount*3),this.gpuTemp=new Float32Array(this.maxCount),this.gpuScale=new Float32Array(this.maxCount);const i=new _p(1,0);this.geom=new Fy,this.geom.index=i.index,this.geom.attributes.position=i.attributes.position,this.geom.attributes.normal=i.attributes.normal,this.geom.instanceCount=this.maxCount,this.posAttr=new fo(this.gpuPos,3),this.velAttr=new fo(this.gpuVel,3),this.tempAttr=new fo(this.gpuTemp,1),this.scaleAttr=new fo(this.gpuScale,1),this.posAttr.setUsage(du),this.velAttr.setUsage(du),this.tempAttr.setUsage(du),this.scaleAttr.setUsage(du),this.geom.setAttribute("aInstancePos",this.posAttr),this.geom.setAttribute("aInstanceVel",this.velAttr),this.geom.setAttribute("aInstanceTemp",this.tempAttr),this.geom.setAttribute("aInstanceScale",this.scaleAttr),this.mat=new qe({vertexShader:HR,fragmentShader:GR,transparent:!1,depthWrite:!0}),this.mesh=new rn(this.geom,this.mat),this.mesh.frustumCulled=!1}setQuality(e){const i=Zx[e];this.geom.instanceCount=Math.min(i,this.maxCount)}reset(){this.life.fill(0),this.gpuScale.fill(0),this.gpuTemp.fill(0),this.scaleAttr.needsUpdate=!0,this.tempAttr.needsUpdate=!0,this.writeCursor=0}spawnEjectaCurtain(e){const i=e.originDir.clone().normalize(),s=e.downrangeDir.clone().normalize(),l=new V().crossVectors(i,s).normalize(),u=this.geom.instanceCount,h=Math.min(e.count,u);for(let d=0;d<h;d++){const m=this.writeCursor;this.writeCursor=(this.writeCursor+1)%u;let g=Math.random()*Math.PI*2;if(e.obliqueFactor>.05){const T=(Math.random()-.5)*Math.PI*(1.85-e.obliqueFactor*1.15);Math.random()<.72*e.obliqueFactor+.15&&(g=T)}const v=Math.cos(g),p=Math.sin(g),x=s.x*v+l.x*p,S=s.y*v+l.y*p,b=s.z*v+l.z*p,C=e.craterRadiusRad*(.25+.75*Math.random()),M=i.x+x*C,y=i.y+S*C,U=i.z+b*C,L=Math.hypot(M,y,U)||1,w=1.006+Math.random()*.008;this.px[m]=M/L*w,this.py[m]=y/L*w,this.pz[m]=U/L*w;const H=e.isShatter?.1+Math.random()*1.1:.48+Math.random()*.55-e.obliqueFactor*.22*Math.max(0,v),z=Math.sin(H),O=Math.cos(H),B=Math.random(),A=e.minSpeed+(e.maxSpeed-e.minSpeed)*Math.pow(B,2.1)*(1+.45*e.obliqueFactor*Math.max(0,v));this.vx[m]=(i.x*z+x*O)*A,this.vy[m]=(i.y*z+S*O)*A,this.vz[m]=(i.z*z+b*O)*A,this.temp[m]=e.peakTempK*(.45+.75*Math.random()),this.scale[m]=e.baseScale*(.45+1.15*Math.pow(Math.random(),2)),this.maxLife[m]=18+Math.random()*48,this.life[m]=this.maxLife[m]}}step(e,i,s){if(e<=0)return 0;const l=this.mu*Math.max(.15,i),u=this.geom.instanceCount,h=Math.min(e,.05);let d=0;for(let m=0;m<u;m++){let g=this.life[m];if(g<=0){this.gpuScale[m]=0;continue}g-=h;let v=this.px[m],p=this.py[m],x=this.pz[m],S=this.vx[m],b=this.vy[m],C=this.vz[m];const M=v*v+p*p+x*x,y=Math.sqrt(M),U=-l/(M*y+1e-6);S+=v*U*h,b+=p*U*h,C+=x*U*h;let L=this.temp[m];if(L=Math.max(400,L-260*h),s>.02&&y<1.045){const H=(v*S+p*b+x*C)/(y+1e-5),z=Math.hypot(S,b,C);if(H<-.02&&z>.14){const O=Math.exp(-(y-1)/.015)*s;L=Math.min(6200,L+z*O*8500*h);const B=Math.max(.2,1-O*1.4*h);S*=B,b*=B,C*=B,d++}}if(v+=S*h,p+=b*h,x+=C*h,Math.hypot(v,p,x)<=1.001)g=0,this.gpuScale[m]=0;else{this.px[m]=v,this.py[m]=p,this.pz[m]=x,this.vx[m]=S,this.vy[m]=b,this.vz[m]=C,this.temp[m]=L;const H=g<1.5?g/1.5:1,z=m*3;this.gpuPos[z]=v,this.gpuPos[z+1]=p,this.gpuPos[z+2]=x,this.gpuVel[z]=S,this.gpuVel[z+1]=b,this.gpuVel[z+2]=C,this.gpuTemp[m]=L,this.gpuScale[m]=this.scale[m]*H}this.life[m]=g}return this.posAttr.needsUpdate=!0,this.velAttr.needsUpdate=!0,this.tempAttr.needsUpdate=!0,this.scaleAttr.needsUpdate=!0,d}dispose(){this.geom.dispose(),this.mat.dispose()}}const kR=`
varying vec3 vNormal;
varying vec3 vLocalPos;
varying vec3 vViewDir;

void main() {
  vLocalPos = position;
  vNormal = normalize(normalMatrix * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,XR=`
${ri}

uniform float uTime;
uniform float uIntensity; // 0..1 based on atmospheric density & velocity
uniform float uTempK;

varying vec3 vNormal;
varying vec3 vLocalPos;
varying vec3 vViewDir;

void main() {
  if (uIntensity <= 0.01) discard;

  // Cone goes from nose (y = +0.5) back to wake (y = -2.2)
  float axial = clamp((0.5 - vLocalPos.y) / 2.7, 0.0, 1.0);
  float noseMask = smoothstep(1.0, 0.02, axial);

  // Turbulent ionized plasma streaks streaming backward
  vec3 flowCoord = vec3(vLocalPos.x * 5.5, vLocalPos.y * 2.2 - uTime * 14.0, vLocalPos.z * 5.5);
  float turb = fbm(flowCoord, 4) * 0.5 + 0.5;
  float streak = smoothstep(0.25, 0.9, turb);

  // Limb glow (bow-shock edge)
  float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.4);
  float shockShell = mix(0.45, 1.35, fresnel);

  // Color progression: blinding blue-white ionized stagnation point -> hot amber-orange wake -> crimson tail
  vec3 stagnationCol = vec3(0.75, 0.92, 1.0) * 3.8;
  vec3 midPlasma = blackbodyColor(max(uTempK, 3800.0));
  vec3 tailCol = vec3(1.0, 0.25, 0.04) * 1.4;

  vec3 col = mix(stagnationCol, midPlasma, smoothstep(0.0, 0.28, axial));
  col = mix(col, tailCol, smoothstep(0.28, 0.85, axial));

  float alpha = noseMask * shockShell * (0.35 + 0.65 * streak) * uIntensity;
  alpha *= smoothstep(0.0, 0.06, axial); // smooth nose cap

  gl_FragColor = vec4(col * alpha * 1.6, clamp(alpha, 0.0, 0.95));
}
`,jR=`
${ri}

uniform float uSeed;

varying vec3 vObjNormal;
varying vec3 vWorldPos;
varying vec3 vLocalDir;

void main() {
  vec3 d = normalize(position);
  // Craggy multi-octave asteroid sculpting + impact pits
  float lump = fbm(d * 1.8 + vec3(uSeed), 3) * 0.26;
  float crag = ridgedFbm(d * 4.2 + vec3(uSeed * 1.7), 3) * 0.14;
  float crater = -pow(max(0.0, snoise(d * 5.5 + vec3(uSeed * 2.3))), 3.0) * 0.18;
  float r = 1.0 + lump + crag + crater;

  vec3 displaced = d * r;
  vLocalDir = d;
  vObjNormal = normalize(mat3(modelMatrix) * d);
  vec4 wp = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,qR=`
${ri}

uniform vec3 uSunDir;
uniform vec3 uBaseColor;
uniform float uTempK;
uniform float uNoseDirLocal; // +Y nose gets hottest
uniform float uTime;
uniform float uSeed;

varying vec3 vObjNormal;
varying vec3 vWorldPos;
varying vec3 vLocalDir;

float evalAstShape(vec3 d) {
  float lump = fbm(d * 1.8 + vec3(uSeed), 3) * 0.26;
  float crag = ridgedFbm(d * 4.2 + vec3(uSeed * 1.7), 3) * 0.16;
  float crater = -pow(max(0.0, snoise(d * 5.5 + vec3(uSeed * 2.3))), 3.0) * 0.20;
  float micro = fbm(d * 16.0 + vec3(uSeed), 3) * 0.04;
  return lump + crag + crater + micro;
}

void main() {
  vec3 d = normalize(vLocalDir);
  vec3 upRef = abs(d.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, d));
  vec3 B = cross(d, T);

  float eps = 0.015;
  float h0 = evalAstShape(d);
  float hT = evalAstShape(normalize(d + eps * T));
  float hB = evalAstShape(normalize(d + eps * B));

  vec3 localPerturbed = normalize(d - ((hT - h0) / eps) * T - ((hB - h0) / eps) * B);
  // Approximate world normal from vObjNormal basis
  vec3 N = normalize(mix(normalize(vObjNormal), localPerturbed, 0.72));
  vec3 L = normalize(uSunDir);
  float diff = max(dot(N, L), 0.0);

  float detail = fbm(d * 11.0 + vec3(uSeed), 4) * 0.5 + 0.5;
  float ridgeAO = clamp(0.45 + h0 * 1.8, 0.25, 1.15);
  vec3 rock = uBaseColor * (0.35 + 0.85 * detail) * ridgeAO;
  vec3 col = rock * (0.04 + 1.25 * diff);

  // Ablative heating strongest on leading face
  float leading = smoothstep(-0.3, 0.85, d.y * uNoseDirLocal);
  float crack = ridgedFbm(d * 7.5 + vec3(uTime * 0.4), 3);
  float localTemp = uTempK * mix(0.25, 1.15, leading) * (0.65 + 0.55 * crack);
  if (localTemp > 800.0) {
    col += blackbodyColor(localTemp);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;class WR{constructor(){ut(this,"group");ut(this,"asteroidMesh");ut(this,"asteroidMat");ut(this,"plasmaCone");ut(this,"plasmaMat");ut(this,"sparkGeom");ut(this,"sparkMat");ut(this,"sparkPoints");ut(this,"sparkPos");ut(this,"sparkVel");ut(this,"sparkLife");ut(this,"sparkCursor",0);ut(this,"SPARK_COUNT",600);ut(this,"flight",null);ut(this,"nextId",1);this.group=new Ms,this.group.visible=!1;const e=new vp(1,4);this.asteroidMat=new qe({vertexShader:jR,fragmentShader:qR,uniforms:{uSeed:{value:1.7},uSunDir:{value:new V(1,.2,.4).normalize()},uBaseColor:{value:new Me("#8c7d70")},uTempK:{value:220},uNoseDirLocal:{value:1},uTime:{value:0}}}),this.asteroidMesh=new rn(e,this.asteroidMat),this.group.add(this.asteroidMesh);const i=new gp(.15,2.2,2.7,32,16,!0);i.translate(0,-.85,0),this.plasmaMat=new qe({vertexShader:kR,fragmentShader:XR,uniforms:{uTime:{value:0},uIntensity:{value:0},uTempK:{value:5200}},transparent:!0,blending:rr,depthWrite:!1,side:vi}),this.plasmaCone=new rn(i,this.plasmaMat),this.group.add(this.plasmaCone),this.sparkPos=new Float32Array(this.SPARK_COUNT*3),this.sparkVel=new Float32Array(this.SPARK_COUNT*3),this.sparkLife=new Float32Array(this.SPARK_COUNT),this.sparkGeom=new Dn,this.sparkGeom.setAttribute("position",new Oi(this.sparkPos,3)),this.sparkMat=new Iy({color:new Me("#ffb347"),size:.012,transparent:!0,opacity:.9,blending:rr,depthWrite:!1}),this.sparkPoints=new gE(this.sparkGeom,this.sparkMat),this.sparkPoints.frustumCulled=!1}getSparksObject(){return this.sparkPoints}launch(e,i,s){const[l,u,h]=er(e.targetLat,e.targetLon),d=new V(l,u,h).normalize(),m=Math.abs(d.y)<.99?new V(0,1,0):new V(1,0,0),g=new V().crossVectors(m,d).normalize(),v=new V().crossVectors(d,g).normalize(),p=.45,x=g.clone().multiplyScalar(Math.cos(p)).addScaledVector(v,Math.sin(p)).normalize(),S=e.entryAngleDeg*Math.PI/180,b=d.clone().multiplyScalar(Math.sin(S)).addScaledVector(x,-Math.cos(S)).normalize(),C=i.isAirburst?1+i.airburstAltitudeKm/s.radiusKm:1.001,M=1.58,y=d.clone().multiplyScalar(C),U=y.clone().addScaledVector(b,M-1),L=e.diameterMeters/(s.radiusKm*1e3),w=L>.04?Math.min(.42,L*.52):Math.max(.0085,.0085+Math.log10(Math.max(10,e.diameterMeters))*.0045),H=Al[e.compositionId];this.asteroidMat.uniforms.uBaseColor.value.set(H.color),this.asteroidMat.uniforms.uSeed.value=this.nextId*3.17%19,this.asteroidMat.uniforms.uTempK.value=220;const z=y.clone().sub(U).normalize(),O=new Ts().setFromUnitVectors(new V(0,1,0),z);this.group.quaternion.copy(O),this.group.scale.setScalar(w),this.group.position.copy(U),this.group.visible=!0;const B=ai.clamp(4.4-(e.velocityKms-11.2)*.025,2.3,4.4);return this.flight={id:this.nextId++,params:e,metrics:i,planet:s,targetLocalDir:d,downrangeLocalDir:x,approachLocalDir:z,startPosLocal:U,endPosLocal:y,obliqueAzimuth:p,progress:0,durationSec:B,visualRadius:w,finished:!1},this.flight}getFlight(){return this.flight}reset(){this.flight=null,this.group.visible=!1,this.sparkLife.fill(0),this.sparkPos.fill(0),this.sparkGeom.attributes.position.needsUpdate=!0}step(e,i,s,l){for(let y=0;y<this.SPARK_COUNT;y++)if(this.sparkLife[y]>0){this.sparkLife[y]-=e*1.4;const U=y*3;this.sparkPos[U]+=this.sparkVel[U]*e,this.sparkPos[U+1]+=this.sparkVel[U+1]*e,this.sparkPos[U+2]+=this.sparkVel[U+2]*e}else{const U=y*3;this.sparkPos[U]=0,this.sparkPos[U+1]=0,this.sparkPos[U+2]=0}if(this.sparkGeom.attributes.position.needsUpdate=!0,!this.flight||this.flight.finished)return{impactedFlight:null,hudState:null,entryAudioIntensity:0};const u=this.flight;u.progress=Math.min(1,u.progress+e/u.durationSec);const h=Math.pow(u.progress,1.18);this.group.position.lerpVectors(u.startPosLocal,u.endPosLocal,h),this.asteroidMesh.rotation.x+=e*1.4,this.asteroidMesh.rotation.z+=e*.9;const d=this.group.position.length(),m=Math.max(0,(d-1)*u.planet.radiusKm),g=Math.max(220,u.planet.radiusKm*.18),v=u.planet.atmosphereDensity>.01&&m<g;let p=0,x=220;if(v){const y=Math.max(0,1-m/g),U=ai.clamp(u.params.velocityKms/25,.55,2);p=Math.min(1,Math.pow(y,.65)*u.planet.atmosphereDensity*U),x=1100+p*(2800+u.params.velocityKms*65);const L=Math.floor(p*14),w=u.approachLocalDir.clone().negate();for(let H=0;H<L;H++){const z=this.sparkCursor;this.sparkCursor=(this.sparkCursor+1)%this.SPARK_COUNT;const O=z*3,B=u.visualRadius*.65;this.sparkPos[O]=this.group.position.x+(Math.random()-.5)*B,this.sparkPos[O+1]=this.group.position.y+(Math.random()-.5)*B,this.sparkPos[O+2]=this.group.position.z+(Math.random()-.5)*B;const A=.06+Math.random()*.14;this.sparkVel[O]=w.x*A+(Math.random()-.5)*.05,this.sparkVel[O+1]=w.y*A+(Math.random()-.5)*.05,this.sparkVel[O+2]=w.z*A+(Math.random()-.5)*.05,this.sparkLife[z]=.5+Math.random()*.7}}const S=new me().setFromMatrix4(l).transpose(),b=s.clone().applyMatrix3(S).normalize();this.asteroidMat.uniforms.uSunDir.value.copy(b),this.asteroidMat.uniforms.uTempK.value=x,this.asteroidMat.uniforms.uTime.value=i,this.plasmaMat.uniforms.uTime.value=i,this.plasmaMat.uniforms.uIntensity.value=p,this.plasmaMat.uniforms.uTempK.value=Math.max(3800,x*1.35),this.plasmaCone.visible=p>.01;let C=null;u.progress>=1&&(u.finished=!0,this.group.visible=!1,C=u);const M={id:u.id,active:!u.finished,phase:u.finished?u.metrics.isAirburst?"airburst":"impacted":v?"entry":"approaching",altitudeKm:m,velocityKms:u.params.velocityKms,surfaceTempK:x,progress:u.progress,targetLat:u.params.targetLat,targetLon:u.params.targetLon,entryAngleDeg:u.params.entryAngleDeg,diameterMeters:u.params.diameterMeters,compositionId:u.params.compositionId};return{impactedFlight:C,hudState:M,entryAudioIntensity:p}}dispose(){this.asteroidMesh.geometry.dispose(),this.asteroidMat.dispose(),this.plasmaCone.geometry.dispose(),this.plasmaMat.dispose(),this.sparkGeom.dispose(),this.sparkMat.dispose()}}const YR=`
varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;

void main() {
  vLocalPos = position;
  vNormal = normalize(normalMatrix * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,KR=`
${ri}

uniform float uProgress; // 0..1 expansion
uniform float uIntensity;
uniform vec3 uColorHot;
uniform vec3 uColorCool;
uniform float uTime;

varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;

void main() {
  float fade = (1.0 - smoothstep(0.15, 1.0, uProgress));
  if (fade <= 0.005) discard;

  float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 3.0);
  float noise = fbm(vLocalPos * 6.0 + vec3(uTime * 1.5), 3) * 0.5 + 0.5;
  vec3 col = mix(uColorHot, uColorCool, smoothstep(0.0, 0.55, uProgress));

  float alpha = (0.04 + 0.72 * fresnel) * (0.65 + 0.35 * noise) * fade * uIntensity;
  gl_FragColor = vec4(col * alpha * 1.35, clamp(alpha, 0.0, 0.68));
}
`,ZR=`
${ri}

uniform float uTime;
uniform float uProgress;

varying vec3 vNormal;
varying vec3 vLocalDir;
varying vec3 vViewDir;

void main() {
  vec3 d = normalize(position);
  float boil = fbm(d * 3.8 - vec3(0.0, uTime * 2.4, 0.0), 3) * 0.16 * smoothstep(0.0, 0.4, uProgress);
  vec3 pos = d * (1.0 + boil);

  vLocalDir = d;
  vNormal = normalize(normalMatrix * d);
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,QR=`
${ri}

uniform float uTime;
uniform float uProgress; // 0..1 lifetime
uniform float uPeakTempK;

varying vec3 vNormal;
varying vec3 vLocalDir;
varying vec3 vViewDir;

void main() {
  float lifeFade = 1.0 - smoothstep(0.32, 0.95, uProgress);
  if (lifeFade <= 0.01) discard;

  float turb = fbm(vLocalDir * 4.5 - vec3(0.0, uTime * 1.8, 0.0), 4) * 0.5 + 0.5;
  float edge = pow(max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 0.9);

  // Temperature cools rapidly as fireball expands into billowing pyroclastic cloud
  float currentTemp = clamp(mix(uPeakTempK, 850.0, pow(uProgress, 0.38)), 850.0, 3400.0) * (0.62 + 0.48 * turb);
  vec3 fire = blackbodyColor(currentTemp) * 0.44;
  vec3 smoke = vec3(0.11, 0.09, 0.08) * (0.45 + 0.55 * turb);

  float smokeMix = smoothstep(0.08, 0.42, uProgress + (1.0 - turb) * 0.25);
  vec3 col = mix(fire, smoke, smokeMix);
  // Glowing ember cracks inside smoke plume
  col += fire * pow(turb, 3.2) * (1.0 - uProgress) * 0.75;

  float alpha = edge * lifeFade * mix(0.82, 0.48, smokeMix);
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.78));
}
`,JR=`
attribute vec3 aOrbit; // x = radius, y = angle0, z = speed
attribute vec2 aMisc;  // x = inclinationOffset, y = tempK
uniform float uTime;
uniform float uOpacity;
varying float vTemp;
varying float vOpacity;

void main() {
  vTemp = aMisc.y;
  vOpacity = uOpacity;
  float ang = aOrbit.y + uTime * aOrbit.z;
  float r = aOrbit.x;
  vec3 center = vec3(cos(ang) * r, aMisc.x, sin(ang) * r);
  vec3 world = center + position * (0.004 + 0.006 * fract(aOrbit.y * 13.7));
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(world, 1.0);
}
`,$R=`
varying float vTemp;
varying float vOpacity;
void main() {
  if (vOpacity <= 0.01) discard;
  float heat = smoothstep(800.0, 3200.0, vTemp);
  vec3 col = mix(vec3(0.32, 0.28, 0.26), vec3(1.0, 0.45, 0.12) * 2.4, heat);
  gl_FragColor = vec4(col, vOpacity);
}
`;class tw{constructor(){ut(this,"group");ut(this,"activeEffects",[]);ut(this,"sharedSphereGeom");ut(this,"debrisMesh");ut(this,"debrisMat");ut(this,"targetRingOpacity",0);ut(this,"currentRingOpacity",0);this.group=new Ms,this.sharedSphereGeom=new xs(1,32,24);const e=12e3,i=new yp(1,0),s=new Fy;s.index=i.index,s.attributes.position=i.attributes.position,s.instanceCount=e;const l=new Float32Array(e*3),u=new Float32Array(e*2);for(let h=0;h<e;h++){const d=1.28+Math.pow(Math.random(),.85)*1.45,m=Math.random()*Math.PI*2,g=.22/Math.pow(d,1.5);l[h*3]=d,l[h*3+1]=m,l[h*3+2]=g,u[h*2]=(Math.random()-.5)*.18*(d-1.1),u[h*2+1]=Math.random()<.35?1400+Math.random()*2e3:400}s.setAttribute("aOrbit",new fo(l,3)),s.setAttribute("aMisc",new fo(u,2)),this.debrisMat=new qe({vertexShader:JR,fragmentShader:$R,uniforms:{uTime:{value:0},uOpacity:{value:0}},transparent:!0,depthWrite:!0}),this.debrisMesh=new rn(s,this.debrisMat),this.debrisMesh.rotation.set(.28,.1,-.22),this.debrisMesh.frustumCulled=!1,this.debrisMesh.visible=!1,this.group.add(this.debrisMesh)}triggerImpactVFX(e){const i=e.localDir.clone().normalize().multiplyScalar(e.isAirburst?1+e.airburstAltNorm:1.002),s=Math.min(.95,Math.max(.08,e.craterRadiusRad*(e.isAirburst?3.2:2.6))),l=Math.min(.55,Math.max(.045,e.craterRadiusRad*(e.isAirburst?2.1:1.5))),u=new qe({vertexShader:YR,fragmentShader:KR,uniforms:{uProgress:{value:0},uIntensity:{value:e.hasAtmosphere?1:.45},uColorHot:{value:new Me("#fff4d6")},uColorCool:{value:new Me("#60a5fa")},uTime:{value:0}},transparent:!0,blending:rr,depthWrite:!1,side:vi}),h=new rn(this.sharedSphereGeom,u);h.position.copy(i),h.scale.setScalar(.005),this.group.add(h);const d=new qe({vertexShader:ZR,fragmentShader:QR,uniforms:{uTime:{value:0},uProgress:{value:0},uPeakTempK:{value:e.peakTempK}},transparent:!0,blending:sr,depthWrite:!1}),m=new rn(this.sharedSphereGeom,d);m.position.copy(i),m.scale.setScalar(.005),this.group.add(m),e.isShatter&&(this.targetRingOpacity=.92,this.debrisMesh.visible=!0),this.activeEffects.push({dome:h,mat:u,fireball:m,fireMat:d,elapsed:0,duration:e.isShatter?11:6.5,maxRadius:s,maxFireRadius:l})}step(e,i){this.currentRingOpacity<this.targetRingOpacity&&(this.currentRingOpacity=Math.min(this.targetRingOpacity,this.currentRingOpacity+e*.25)),this.debrisMat.uniforms.uTime.value=i,this.debrisMat.uniforms.uOpacity.value=this.currentRingOpacity;for(let s=this.activeEffects.length-1;s>=0;s--){const l=this.activeEffects[s];l.elapsed+=e;const u=l.elapsed/l.duration;if(u>=1){this.group.remove(l.dome),this.group.remove(l.fireball),l.mat.dispose(),l.fireMat.dispose(),this.activeEffects.splice(s,1);continue}const h=Math.min(1,u*1.45),d=.01+Math.pow(h,.55)*l.maxRadius;l.dome.scale.setScalar(d),l.mat.uniforms.uProgress.value=h,l.mat.uniforms.uTime.value=i;const m=.01+Math.pow(Math.min(1,u*1.15),.45)*l.maxFireRadius;l.fireball.scale.setScalar(m),l.fireMat.uniforms.uProgress.value=u,l.fireMat.uniforms.uTime.value=i}}reset(){for(const e of this.activeEffects)this.group.remove(e.dome),this.group.remove(e.fireball),e.mat.dispose(),e.fireMat.dispose();this.activeEffects=[],this.targetRingOpacity=0,this.currentRingOpacity=0,this.debrisMesh.visible=!1}dispose(){this.reset(),this.sharedSphereGeom.dispose(),this.debrisMesh.geometry.dispose(),this.debrisMat.dispose()}}const Qx=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ew=`
${ri}

uniform sampler2D uPrevCrust;
uniform sampler2D uPrevWave;
uniform float uDt;
uniform float uAmbientTempK;
uniform float uClear;

// Active impulse injection uniforms (up to 4 concurrent impacts/rebounds)
uniform vec3 uImpulseDir;
uniform float uImpulseActive;
uniform float uImpulsePhase;      // 0 = excavation, 1 = central peak rebound, 2 = airburst
uniform float uCraterRadiusRad;   // angular radius in radians
uniform float uCraterDepth;       // displacement amplitude
uniform float uImpulseTempK;      // peak thermal Kelvin
uniform float uObliqueAzimuth;    // radians in tangent plane
uniform float uObliqueFactor;     // 0 = vertical, 1 = grazing
uniform vec3 uAntipodeDir;
uniform float uAntipodeStrength;

varying vec2 vUv;

void main() {
  if (uClear > 0.5) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    return;
  }

  vec4 prev = texture2D(uPrevCrust, vUv);
  vec4 wave = texture2D(uPrevWave, vUv);

  float disp = prev.r;
  float tempK = prev.g;
  float damage = prev.b;
  float melt = prev.a;

  vec3 dir = equirectUVToDir(vUv);

  // Radiative Stefan-Boltzmann + conductive cooling
  if (tempK > 0.01) {
    float totalT = uAmbientTempK + tempK;
    // Scaled radiative cooling so molten craters glow vividly for ~20-60s and cool into basalt
    float coolRate = 0.032 * pow(totalT / 1500.0, 2.6) + 0.014;
    tempK = max(0.0, tempK - tempK * min(coolRate * uDt, 0.85));
  }

  // Melt state decays slowly as lava solidifies
  melt = max(0.0, melt - 0.025 * uDt);

  // Inject impact cratering / rebound / airburst thermal pulse
  if (uImpulseActive > 0.5) {
    float cosAng = clamp(dot(dir, normalize(uImpulseDir)), -1.0, 1.0);
    float ang = acos(cosAng);
    float rNorm = ang / max(uCraterRadiusRad, 0.002);

    // Compute oblique downrange directional stretch
    vec3 imp = normalize(uImpulseDir);
    vec3 ref = abs(imp.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 t1 = normalize(cross(ref, imp));
    vec3 t2 = cross(imp, t1);
    vec3 downrange = cos(uObliqueAzimuth) * t1 + sin(uObliqueAzimuth) * t2;
    float alongDownrange = dot(dir - imp * cosAng, downrange) / max(uCraterRadiusRad, 0.002);

    if (uImpulsePhase < 0.5) {
      // Phase 0: Transient bowl excavation + raised ejecta rim
      if (rNorm < 1.8) {
        // Bowl profile (parabolic excavation inside r < 1.0)
        float bowl = -max(0.0, 1.0 - rNorm * rNorm) * uCraterDepth;
        // Raised rim peaking around r = 1.08 (higher downrange for oblique)
        float rimProfile = exp(-pow((rNorm - 1.06) / 0.22, 2.0)) * uCraterDepth * 0.34;
        rimProfile *= (1.0 + uObliqueFactor * 0.45 * clamp(alongDownrange, -0.5, 1.0));
        // Subtle ragged rim noise
        float rimNoise = 0.86 + 0.28 * (snoise(dir * 28.0) * 0.5 + 0.5);

        float deltaDisp = (bowl + rimProfile * rimNoise) * min(uDt * 6.0, 1.0);
        disp = clamp(disp + deltaDisp, -0.14, 0.08);

        // Thermal melt pool inside crater
        float heatMask = exp(-pow(rNorm / 0.78, 2.4));
        tempK = max(tempK, uImpulseTempK * heatMask);
        melt = max(melt, heatMask);
        damage = max(damage, smoothstep(1.65, 0.6, rNorm));
      }
    } else if (uImpulsePhase < 1.5) {
      // Phase 1: Complex crater elastic rebound -> Central Peak uplift!
      if (rNorm < 0.9) {
        float peak = exp(-pow(rNorm / 0.24, 2.0)) * uCraterDepth * 0.62;
        disp = clamp(disp + peak * min(uDt * 4.2, 1.0), -0.14, 0.08);
        tempK = max(tempK, uImpulseTempK * 0.55 * exp(-pow(rNorm / 0.35, 2.0)));
      }
    } else {
      // Phase 2: Airburst thermal scorch & shock overpressure (no deep crater)
      if (rNorm < 2.2) {
        float scorch = exp(-pow(rNorm / 0.95, 2.0));
        tempK = max(tempK, uImpulseTempK * 0.28 * scorch);
        damage = max(damage, smoothstep(1.8, 0.4, rNorm));
      }
    }
  }

  // Seismic wave & thermal blast permanently short-circuit city grids & fracture crust
  float waveAmp = abs(wave.r);
  if (waveAmp > 0.032 || tempK > 180.0) {
    damage = max(damage, smoothstep(0.028, 0.12, waveAmp));
    if (tempK > 180.0) {
      damage = max(damage, smoothstep(150.0, 480.0, tempK));
    }
  }

  // Antipodal seismic convergence crustal fracturing & magma upwelling!
  if (uAntipodeStrength > 0.05) {
    float antiCos = clamp(dot(dir, normalize(uAntipodeDir)), -1.0, 1.0);
    float antiAng = acos(antiCos);
    if (antiAng < 0.22 && waveAmp > 0.045) {
      float fracNoise = pow(clamp(1.0 - abs(snoise(dir * 22.0)), 0.0, 1.0), 4.0);
      float focus = exp(-pow(antiAng / 0.11, 2.0)) * smoothstep(0.045, 0.22, waveAmp) * uAntipodeStrength;
      disp = clamp(disp + (fracNoise - 0.35) * focus * 0.008 * uDt * 8.0, -0.14, 0.08);
      tempK = max(tempK, focus * fracNoise * 2800.0);
      damage = max(damage, focus);
    }
  }

  // Guard against NaN/Inf
  if (disp != disp) disp = 0.0;
  if (tempK != tempK) tempK = 0.0;
  if (damage != damage) damage = 0.0;
  if (melt != melt) melt = 0.0;

  gl_FragColor = vec4(disp, clamp(tempK, 0.0, 20000.0), clamp(damage, 0.0, 1.0), clamp(melt, 0.0, 1.0));
}
`,nw=`
${ri}

uniform sampler2D uPrevWave;
uniform sampler2D uPrevCrust;
uniform float uDt;
uniform float uClear;
uniform float uHasOcean;
uniform float uOceanLevel;

uniform vec3 uImpulseDir;
uniform float uImpulseActive;
uniform float uImpulsePhase;
uniform float uCraterRadiusRad;
uniform float uWaveStrength;
uniform float uAshStrength;

varying vec2 vUv;

void main() {
  if (uClear > 0.5) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    return;
  }

  vec4 curr = texture2D(uPrevWave, vUv);
  float h = curr.r;
  float v = curr.g;
  float cleared = curr.b;
  float ash = curr.a;

  vec3 dir = equirectUVToDir(vUv);

  // Orthonormal tangent frame on unit sphere (singularity-free across poles!)
  vec3 upRef = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, dir));
  vec3 B = cross(dir, T);

  float dAlpha = 0.0115;
  float h1 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + dAlpha * T))).r;
  float h2 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - dAlpha * T))).r;
  float h3 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + dAlpha * B))).r;
  float h4 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - dAlpha * B))).r;

  // Geodesic spherical Laplacian
  float laplacian = (h1 + h2 + h3 + h4 - 4.0 * h) / (dAlpha * dAlpha);

  // Wave speed varies between continental crust & deep ocean so waves refract!
  float cont = fbm(dir * 1.85, 3);
  bool isOcean = (uHasOcean > 0.5) && (cont < uOceanLevel);
  float c = isOcean ? 0.36 : 0.25;

  float dt = min(uDt, 0.018);
  // Second-order spherical wave integration with gentle physical attenuation
  float accel = (c * c) * laplacian - 0.16 * v - 0.04 * h;
  v = clamp(v + accel * dt, -14.0, 14.0);
  h = clamp(h + v * dt, -2.5, 2.5);

  // Advect/diffuse cloud clearing & stratospheric ash outward using neighbor max + diffusion
  float cl1 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + 0.018 * T))).b;
  float cl2 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - 0.018 * T))).b;
  float cl3 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + 0.018 * B))).b;
  float cl4 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - 0.018 * B))).b;
  float clAvg = 0.25 * (cl1 + cl2 + cl3 + cl4);
  cleared = mix(cleared, max(cleared, clAvg), min(dt * 3.5, 0.7));
  // Cloud clearing expands at blast wave edge and very slowly recovers
  if (abs(h) > 0.06) {
    cleared = max(cleared, smoothstep(0.05, 0.28, abs(h)));
  }
  cleared = max(0.0, cleared - 0.012 * dt);

  float a1 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + 0.025 * T))).a;
  float a2 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - 0.025 * T))).a;
  float a3 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + 0.025 * B))).a;
  float a4 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - 0.025 * B))).a;
  float aAvg = 0.25 * (a1 + a2 + a3 + a4);
  ash = mix(ash, aAvg, min(dt * 1.4, 0.5));
  ash = max(0.0, ash - 0.0018 * dt);

  // Inject initial spherical shockwave + cloud blast + ash plume
  if (uImpulseActive > 0.5 && (uImpulsePhase < 0.5 || uImpulsePhase > 1.5)) {
    float cosAng = clamp(dot(dir, normalize(uImpulseDir)), -1.0, 1.0);
    float ang = acos(cosAng);
    float rNorm = ang / max(uCraterRadiusRad * 1.45, 0.012);

    if (rNorm < 2.2) {
      float ring = exp(-pow((rNorm - 0.85) / 0.35, 2.0));
      float core = exp(-pow(rNorm / 0.55, 2.0));
      v += (ring * 3.8 - core * 1.6) * uWaveStrength * min(dt * 16.0, 1.0);
      cleared = max(cleared, exp(-pow(rNorm / 1.15, 2.0)));
      ash = max(ash, exp(-pow(rNorm / 1.35, 2.0)) * uAshStrength);
    }
  }

  if (h != h) h = 0.0;
  if (v != v) v = 0.0;
  if (cleared != cleared) cleared = 0.0;
  if (ash != ash) ash = 0.0;

  gl_FragColor = vec4(h, v, clamp(cleared, 0.0, 1.0), clamp(ash, 0.0, 1.0));
}
`,Jx={balanced:[512,256],high:[1024,512],ultra:[1536,768]};class iw{constructor(e,i){ut(this,"renderer");ut(this,"width");ut(this,"height");ut(this,"texType");ut(this,"crustA");ut(this,"crustB");ut(this,"waveA");ut(this,"waveB");ut(this,"crustIdx",0);ut(this,"waveIdx",0);ut(this,"quadScene");ut(this,"quadCam");ut(this,"quadMesh");ut(this,"crustMat");ut(this,"waveMat");ut(this,"activeJobs",[]);ut(this,"clearPending",!1);this.renderer=e;const[s,l]=Jx[i];this.width=s,this.height=l,this.texType=this.detectBestFloatType(),this.createTargets(),this.quadScene=new Oy,this.quadCam=new Mp(-1,1,1,-1,0,1),this.crustMat=new qe({vertexShader:Qx,fragmentShader:ew,uniforms:{uPrevCrust:{value:null},uPrevWave:{value:null},uDt:{value:.016},uAmbientTempK:{value:288},uClear:{value:0},uImpulseDir:{value:new V(0,1,0)},uImpulseActive:{value:0},uImpulsePhase:{value:0},uCraterRadiusRad:{value:.05},uCraterDepth:{value:.02},uImpulseTempK:{value:3800},uObliqueAzimuth:{value:0},uObliqueFactor:{value:0},uAntipodeDir:{value:new V(0,-1,0)},uAntipodeStrength:{value:0}},depthTest:!1,depthWrite:!1}),this.waveMat=new qe({vertexShader:Qx,fragmentShader:nw,uniforms:{uPrevWave:{value:null},uPrevCrust:{value:null},uDt:{value:.016},uClear:{value:0},uHasOcean:{value:1},uOceanLevel:{value:.02},uImpulseDir:{value:new V(0,1,0)},uImpulseActive:{value:0},uImpulsePhase:{value:0},uCraterRadiusRad:{value:.05},uWaveStrength:{value:1},uAshStrength:{value:.5}},depthTest:!1,depthWrite:!1}),this.quadMesh=new rn(new Gl(2,2),this.crustMat),this.quadMesh.frustumCulled=!1,this.quadScene.add(this.quadMesh),this.reset()}detectBestFloatType(){const e=this.renderer.getContext();if(typeof WebGL2RenderingContext<"u"&&e instanceof WebGL2RenderingContext){const s=e.getExtension("EXT_color_buffer_half_float"),l=e.getExtension("EXT_color_buffer_float");if(s||l)return qi}return ra}makeRT(){return new _i(this.width,this.height,{type:this.texType,format:Li,minFilter:Ui,magFilter:Ui,wrapS:Zu,wrapT:ys,depthBuffer:!1,stencilBuffer:!1})}createTargets(){this.crustA=this.makeRT(),this.crustB=this.makeRT(),this.waveA=this.makeRT(),this.waveB=this.makeRT()}setQuality(e){const[i,s]=Jx[e];i===this.width&&s===this.height||(this.width=i,this.height=s,this.disposeTargets(),this.createTargets(),this.reset())}reset(){this.activeJobs=[],this.clearPending=!0;const e=this.renderer.getRenderTarget();this.crustMat.uniforms.uClear.value=1,this.waveMat.uniforms.uClear.value=1;for(const i of[this.crustA,this.crustB])this.quadMesh.material=this.crustMat,this.renderer.setRenderTarget(i),this.renderer.render(this.quadScene,this.quadCam);for(const i of[this.waveA,this.waveB])this.quadMesh.material=this.waveMat,this.renderer.setRenderTarget(i),this.renderer.render(this.quadScene,this.quadCam);this.crustMat.uniforms.uClear.value=0,this.waveMat.uniforms.uClear.value=0,this.clearPending=!1,this.renderer.setRenderTarget(e)}injectImpact(e){this.activeJobs.push({...e,elapsed:0})}step(e,i,s,l){if(e<=0||this.clearPending)return;const u=this.renderer.getRenderTarget();let h=null;for(let g=this.activeJobs.length-1;g>=0;g--){const v=this.activeJobs[g];v.elapsed+=e,v.elapsed>1.8?this.activeJobs.splice(g,1):h=v}const d=Math.max(1,Math.min(4,Math.ceil(e/.016))),m=e/d;for(let g=0;g<d;g++){const v=this.crustIdx===0?this.crustA:this.crustB,p=this.crustIdx===0?this.crustB:this.crustA,x=this.waveIdx===0?this.waveA:this.waveB,S=this.waveIdx===0?this.waveB:this.waveA;let b=0,C=0;h&&g===0&&(h.isAirburst?h.elapsed<.25&&(b=1,C=2):h.elapsed<.24?(b=1,C=0):h.isComplexCrater&&h.elapsed>=.35&&h.elapsed<.72&&(b=1,C=1)),this.crustMat.uniforms.uPrevCrust.value=v.texture,this.crustMat.uniforms.uPrevWave.value=x.texture,this.crustMat.uniforms.uDt.value=m,this.crustMat.uniforms.uAmbientTempK.value=i,this.crustMat.uniforms.uImpulseActive.value=b,this.crustMat.uniforms.uImpulsePhase.value=C,h&&(this.crustMat.uniforms.uImpulseDir.value.copy(h.dir),this.crustMat.uniforms.uCraterRadiusRad.value=h.craterRadiusRad,this.crustMat.uniforms.uCraterDepth.value=h.craterDepth,this.crustMat.uniforms.uImpulseTempK.value=h.peakTempK,this.crustMat.uniforms.uObliqueAzimuth.value=h.obliqueAzimuth,this.crustMat.uniforms.uObliqueFactor.value=h.obliqueFactor,this.crustMat.uniforms.uAntipodeDir.value.copy(h.antipodeDir),this.crustMat.uniforms.uAntipodeStrength.value=h.antipodeStrength),this.quadMesh.material=this.crustMat,this.renderer.setRenderTarget(p),this.renderer.render(this.quadScene,this.quadCam),this.crustIdx=1-this.crustIdx;const M=this.crustIdx===0?this.crustA:this.crustB;this.waveMat.uniforms.uPrevWave.value=x.texture,this.waveMat.uniforms.uPrevCrust.value=M.texture,this.waveMat.uniforms.uDt.value=m,this.waveMat.uniforms.uHasOcean.value=s?1:0,this.waveMat.uniforms.uOceanLevel.value=l,this.waveMat.uniforms.uImpulseActive.value=h&&g===0&&h.elapsed<.16?1:0,this.waveMat.uniforms.uImpulsePhase.value=h!=null&&h.isAirburst?2:0,h&&(this.waveMat.uniforms.uImpulseDir.value.copy(h.dir),this.waveMat.uniforms.uCraterRadiusRad.value=h.craterRadiusRad,this.waveMat.uniforms.uWaveStrength.value=h.waveStrength,this.waveMat.uniforms.uAshStrength.value=h.ashStrength),this.quadMesh.material=this.waveMat,this.renderer.setRenderTarget(S),this.renderer.render(this.quadScene,this.quadCam),this.waveIdx=1-this.waveIdx}this.renderer.setRenderTarget(u)}getCrustTexture(){return(this.crustIdx===0?this.crustA:this.crustB).texture}getWaveTexture(){return(this.waveIdx===0?this.waveA:this.waveB).texture}disposeTargets(){var e,i,s,l;(e=this.crustA)==null||e.dispose(),(i=this.crustB)==null||i.dispose(),(s=this.waveA)==null||s.dispose(),(l=this.waveB)==null||l.dispose()}dispose(){this.disposeTargets(),this.crustMat.dispose(),this.waveMat.dispose(),this.quadMesh.geometry.dispose()}}const aw={earth:0,mars:1,moon:2,lava:3},$x={balanced:[128,64],high:[192,96],ultra:[256,128]},ty={balanced:1.25,high:1.75,ultra:2};class sw{constructor(e,i,s){ut(this,"container");ut(this,"renderer");ut(this,"scene");ut(this,"camera");ut(this,"controls");ut(this,"composer");ut(this,"bloomPass");ut(this,"chromaticPass");ut(this,"planetGroup");ut(this,"planetMesh");ut(this,"planetMat");ut(this,"cloudMesh");ut(this,"cloudMat");ut(this,"atmoMesh");ut(this,"atmoMat");ut(this,"spaceMesh");ut(this,"spaceMat");ut(this,"reticleGroup");ut(this,"reticleRing");ut(this,"trajectoryLine");ut(this,"solver");ut(this,"ejecta");ut(this,"impactor");ut(this,"vfx");ut(this,"audio");ut(this,"sunDir",new V(.85,.25,.48).normalize());ut(this,"planetConfig",mo.earth);ut(this,"currentParams");ut(this,"currentMetrics");ut(this,"qualityTier","high");ut(this,"cameraMode","orbital");ut(this,"timeScale",1);ut(this,"paused",!1);ut(this,"simTimeSec",0);ut(this,"cloudOffset",0);ut(this,"planetRotation",-1.65);ut(this,"impactCount",0);ut(this,"globalAshIndex",0);ut(this,"globalTempAnomalyC",0);ut(this,"blackoutPercent",0);ut(this,"planetaryShatterFactor",0);ut(this,"targetShatterFactor",0);ut(this,"flashBoost",0);ut(this,"shakeIntensity",0);ut(this,"chromaticIntensity",0);ut(this,"lastImpactTimestamp",0);ut(this,"raycaster",new bE);ut(this,"pointerDownPos",new Kt);ut(this,"isPointerDown",!1);ut(this,"mediaRecorder",null);ut(this,"recordedChunks",[]);ut(this,"isRecording",!1);ut(this,"recordingFrames",0);ut(this,"recordingSeconds",0);ut(this,"rafId",0);ut(this,"lastFrameMs",performance.now());ut(this,"fpsAccum",0);ut(this,"fpsFrames",0);ut(this,"currentFps",60);ut(this,"hudCallback");ut(this,"targetSelectCallback");ut(this,"hoverCallback");ut(this,"lastHudEmitMs",0);ut(this,"lastHotMagma",!1);ut(this,"magmaHeatTimer",0);ut(this,"disposed",!1);ut(this,"handleResize",()=>{const e=Math.max(1,this.container.clientWidth),i=Math.max(1,this.container.clientHeight);this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,i),this.composer.setSize(e,i),this.bloomPass.resolution.set(e,i)});ut(this,"handlePointerDown",e=>{this.audio.unlock(),this.isPointerDown=!0,this.pointerDownPos.set(e.clientX,e.clientY)});ut(this,"handlePointerMove",e=>{const i=this.renderer.domElement.getBoundingClientRect(),s=new Kt((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1);this.raycaster.setFromCamera(s,this.camera);const l=this.raycaster.intersectObject(this.planetMesh,!1);if(l.length>0){const u=this.planetGroup.worldToLocal(l[0].point.clone()).normalize(),{lat:h,lon:d}=k_(u.x,u.y,u.z),m=sy(h,d,this.planetConfig);this.hoverCallback({lat:h,lon:d,terrain:m})}else this.hoverCallback(null)});ut(this,"handlePointerUp",e=>{if(!this.isPointerDown||(this.isPointerDown=!1,Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>5))return;const s=this.renderer.domElement.getBoundingClientRect(),l=new Kt((e.clientX-s.left)/s.width*2-1,-((e.clientY-s.top)/s.height)*2+1);this.raycaster.setFromCamera(l,this.camera);const u=this.raycaster.intersectObject(this.planetMesh,!1);if(u.length>0){const h=this.planetGroup.worldToLocal(u[0].point.clone()).normalize(),{lat:d,lon:m}=k_(h.x,h.y,h.z);this.targetSelectCallback(d,m)}});this.container=e,this.currentParams={...i},this.planetConfig=mo[i.planetId],this.currentMetrics=Hu(this.currentParams),this.hudCallback=s.onHudUpdate,this.targetSelectCallback=s.onTargetSelect,this.hoverCallback=s.onHoverUpdate;const l=Math.max(1,e.clientWidth),u=Math.max(1,e.clientHeight);this.renderer=new oR({antialias:!0,powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,ty[this.qualityTier])),this.renderer.setSize(l,u),this.renderer.toneMapping=sp,this.renderer.toneMappingExposure=1.05,e.appendChild(this.renderer.domElement),this.scene=new Oy,this.camera=new Ni(42,l/u,.01,200),this.camera.position.set(.35,.85,2.85),this.controls=new cR(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.minDistance=1.11,this.controls.maxDistance=8.5,this.controls.rotateSpeed=.65,this.controls.zoomSpeed=.85;const h=new _i(l,u,{type:qi,samples:0});this.composer=new AR(this.renderer,h),this.composer.addPass(new RR(this.scene,this.camera)),this.bloomPass=new So(new Kt(l,u),.48,.42,1.06),this.composer.addPass(this.bloomPass),this.chromaticPass=new qy(LR),this.composer.addPass(this.chromaticPass),this.composer.addPass(new CR),this.solver=new iw(this.renderer,this.qualityTier),this.ejecta=new VR(this.qualityTier),this.impactor=new WR,this.vfx=new tw,this.audio=new DR,this.planetGroup=new Ms,this.planetGroup.rotation.y=this.planetRotation,this.scene.add(this.planetGroup),this.buildSpaceDome(),this.buildPlanetMeshes(),this.planetGroup.add(this.ejecta.mesh),this.planetGroup.add(this.impactor.group),this.planetGroup.add(this.impactor.getSparksObject()),this.planetGroup.add(this.vfx.group),this.reticleGroup=new Ms;const d=new xp(.022,.029,32),m=new Ol({color:"#38bdf8",side:vi,transparent:!0,opacity:.9,depthTest:!0});this.reticleRing=new rn(d,m),this.reticleGroup.add(this.reticleRing);const g=new rn(new pp(.005,16),new Ol({color:"#f97316",side:vi,depthTest:!0}));this.reticleGroup.add(g),this.planetGroup.add(this.reticleGroup);const v=new Dn().setFromPoints([new V(0,1,0),new V(0,1.5,0)]),p=new yE({color:"#fb923c",dashSize:.04,gapSize:.025,transparent:!0,opacity:.65});this.trajectoryLine=new pE(v,p),this.planetGroup.add(this.trajectoryLine),this.updateReticleAndTrajectory(),this.applyPlanetPreset(this.planetConfig),window.addEventListener("resize",this.handleResize);const x=this.renderer.domElement;x.addEventListener("pointerdown",this.handlePointerDown),x.addEventListener("pointermove",this.handlePointerMove),x.addEventListener("pointerup",this.handlePointerUp),this.startLoop()}buildSpaceDome(){const e=new xs(85,48,32);this.spaceMat=new qe({vertexShader:BR,fragmentShader:FR,uniforms:{uSunDir:{value:this.sunDir},uTime:{value:0}},side:Xn,depthWrite:!1}),this.spaceMesh=new rn(e,this.spaceMat),this.scene.add(this.spaceMesh)}buildPlanetMeshes(){const[e,i]=$x[this.qualityTier],s=new xs(1,e,i);this.planetMat=new qe({vertexShader:zR,fragmentShader:IR,uniforms:{uCrustSim:{value:this.solver.getCrustTexture()},uWaveSim:{value:this.solver.getWaveTexture()},uSunDir:{value:this.sunDir},uPlanetType:{value:0},uHasOcean:{value:1},uOceanLevel:{value:.02},uHasCityLights:{value:1},uHasIceCaps:{value:1},uHasClouds:{value:1},uAmbientTempK:{value:288},uShatterFactor:{value:0},uGlobalAsh:{value:0},uTime:{value:0},uCloudOffset:{value:0},uModelMatrix:{value:new an}}}),this.planetMesh=new rn(s,this.planetMat),this.planetGroup.add(this.planetMesh);const l=new xs(1,96,48);this.cloudMat=new qe({vertexShader:OR,fragmentShader:PR,uniforms:{uWaveSim:{value:this.solver.getWaveTexture()},uCrustSim:{value:this.solver.getCrustTexture()},uSunDir:{value:this.sunDir},uTime:{value:0},uCloudOffset:{value:0},uGlobalAsh:{value:0},uEnabled:{value:1}},transparent:!0,depthWrite:!1}),this.cloudMesh=new rn(l,this.cloudMat),this.planetGroup.add(this.cloudMesh);const u=new xs(1.08,64,48);this.atmoMat=new qe({vertexShader:NR,fragmentShader:UR,uniforms:{uSunDir:{value:this.sunDir},uPlanetCenter:{value:new V(0,0,0)},uPlanetRadius:{value:1},uAtmoRadius:{value:1.08},uAtmoDensity:{value:1},uRayleighColor:{value:new V(.22,.56,1)},uSunsetColor:{value:new V(1,.42,.14)},uGlobalAsh:{value:0},uFlashBoost:{value:0}},side:Xn,transparent:!0,blending:rr,depthWrite:!1}),this.atmoMesh=new rn(u,this.atmoMat),this.scene.add(this.atmoMesh)}updateParameters(e){const i=e.planetId!==this.currentParams.planetId;this.currentParams={...e},this.planetConfig=mo[e.planetId],this.currentMetrics=Hu(this.currentParams),i&&(this.resetSimulation(),this.applyPlanetPreset(this.planetConfig)),this.updateReticleAndTrajectory()}applyPlanetPreset(e){this.planetMat.uniforms.uPlanetType.value=aw[e.id],this.planetMat.uniforms.uHasOcean.value=e.hasOcean?1:0,this.planetMat.uniforms.uOceanLevel.value=e.oceanLevel,this.planetMat.uniforms.uHasCityLights.value=e.hasCityLights?1:0,this.planetMat.uniforms.uHasIceCaps.value=e.hasIceCaps?1:0,this.planetMat.uniforms.uHasClouds.value=e.hasClouds?1:0,this.planetMat.uniforms.uAmbientTempK.value=e.ambientTempK,this.cloudMat.uniforms.uEnabled.value=e.hasClouds?1:0,this.cloudMesh.visible=e.hasClouds,this.atmoMat.uniforms.uAtmoDensity.value=e.atmosphereDensity,this.atmoMat.uniforms.uRayleighColor.value.set(...e.atmosphereColor),this.atmoMat.uniforms.uSunsetColor.value.set(...e.sunsetColor),this.atmoMesh.visible=e.atmosphereDensity>.001}updateReticleAndTrajectory(){const[e,i,s]=er(this.currentParams.targetLat,this.currentParams.targetLon),l=new V(e,i,s).normalize();this.reticleGroup.position.copy(l).multiplyScalar(1.024),this.reticleGroup.quaternion.setFromUnitVectors(new V(0,0,1),l);const u=Math.abs(l.y)<.99?new V(0,1,0):new V(1,0,0),h=new V().crossVectors(u,l).normalize(),d=new V().crossVectors(l,h).normalize(),m=.45,g=h.clone().multiplyScalar(Math.cos(m)).addScaledVector(d,Math.sin(m)).normalize(),v=this.currentParams.entryAngleDeg*Math.PI/180,p=l.clone().multiplyScalar(Math.sin(v)).addScaledVector(g,-Math.cos(v)).normalize(),x=l.clone().multiplyScalar(1.01),S=x.clone().addScaledVector(p,.72);this.trajectoryLine.geometry.setFromPoints([x,S]),this.trajectoryLine.computeLineDistances()}launchImpact(){this.audio.unlock(),this.currentMetrics=Hu(this.currentParams),this.impactor.launch(this.currentParams,this.currentMetrics,this.planetConfig),this.cameraMode==="chase"?this.snapChaseCamera():this.cameraMode==="groundZero"?this.snapCameraToTarget(!1):this.cameraMode==="antipode"&&this.snapCameraToTarget(!0)}handleImpactCollision(e){const i=e.metrics,s=e.planet;this.impactCount++,this.lastImpactTimestamp=this.simTimeSec;const l=i.finalCraterKm*.5/s.radiusKm,u=i.isAirburst?ai.clamp(i.fireballRadiusKm*1.4/s.radiusKm,.015,.08):ai.clamp(l,.016,.75),h=i.isAirburst?0:ai.clamp(i.craterDepthKm/s.radiusKm*2.4,.008,.095),d=i.isAirburst?4200:ai.clamp(2800+Math.log10(Math.max(1,i.energyMegatonsTNT))*680,2400,9500),m=ai.clamp((Math.log10(Math.max(1,i.energyMegatonsTNT))-1.5)*.32,.25,2.6),g=ai.clamp(i.globalTempDropC/18*.95,.04,1),v=ai.clamp(1-(e.params.entryAngleDeg-15)/75,0,1),p=e.targetLocalDir.clone().negate();this.solver.injectImpact({dir:e.targetLocalDir.clone(),antipodeDir:p,craterRadiusRad:u,craterDepth:h,peakTempK:d,waveStrength:m,ashStrength:g,obliqueAzimuth:e.obliqueAzimuth,obliqueFactor:v,isAirburst:i.isAirburst,isComplexCrater:i.isComplexCrater,antipodeStrength:i.antipodalFocusIntensity});const x=i.isPlanetaryShatter?18e3:Math.floor(ai.clamp(3500+Math.log10(Math.max(1,i.energyMegatonsTNT))*2200,3500,18e3)),S=ai.clamp(i.peakEjectaVelocityKms/Math.max(1,s.escapeVelocityKms),.18,1.15),b=Math.sqrt(.24*(s.surfaceGravity/9.81));if(this.ejecta.spawnEjectaCurtain({originDir:e.targetLocalDir,downrangeDir:e.downrangeLocalDir,obliqueFactor:v,count:x,minSpeed:b*.22,maxSpeed:b*(.55+S*.85),baseScale:ai.clamp(u*.018,8e-4,.0026),peakTempK:d,craterRadiusRad:u,isShatter:i.isPlanetaryShatter}),this.vfx.triggerImpactVFX({localDir:e.targetLocalDir,craterRadiusRad:u,peakTempK:d,isAirburst:i.isAirburst,airburstAltNorm:i.airburstAltitudeKm/s.radiusKm,hasAtmosphere:s.atmosphereDensity>.02,isShatter:i.isPlanetaryShatter}),this.globalAshIndex=Math.min(1,this.globalAshIndex+g*.62),this.globalTempAnomalyC=Math.max(-42,this.globalTempAnomalyC-i.globalTempDropC),s.hasCityLights){const C=Math.min(100,Math.pow(u*2.2,1.3)*65+i.antipodalFocusIntensity*18);this.blackoutPercent=Math.min(100,this.blackoutPercent+C*(1-this.blackoutPercent/100))}i.isPlanetaryShatter&&(this.targetShatterFactor=Math.min(1,this.targetShatterFactor+.95)),this.flashBoost=Math.min(1.1,.3+m*.32),this.shakeIntensity=Math.min(.055,.008+m*.018),this.chromaticIntensity=Math.min(.012,.0025+m*.0035),this.magmaHeatTimer=45,this.audio.playImpact(i.energyMegatonsTNT,i.isAirburst)}setCameraMode(e){this.cameraMode=e,this.controls.enabled=e==="orbital",e==="chase"?this.snapChaseCamera():e==="groundZero"?this.snapCameraToTarget(!1):e==="antipode"&&this.snapCameraToTarget(!0)}snapChaseCamera(){const e=this.impactor.getFlight();if(!e||e.finished){this.snapCameraToTarget(!1);return}this.planetGroup.updateMatrixWorld();const i=this.impactor.group.position.clone().applyMatrix4(this.planetGroup.matrixWorld),s=e.approachLocalDir.clone().applyQuaternion(this.planetGroup.quaternion).normalize(),l=i.clone().normalize(),u=Math.max(.11,e.visualRadius*4.8);this.camera.position.copy(i).addScaledVector(s,-u).addScaledVector(l,u*.42),this.camera.lookAt(i.clone().addScaledVector(s,.35))}snapCameraToTarget(e){const[i,s,l]=er(this.currentParams.targetLat,this.currentParams.targetLon),u=new V(i,s,l).normalize();e&&u.negate();const h=u.clone().applyQuaternion(this.planetGroup.quaternion).normalize(),d=Math.abs(h.y)<.9?new V(0,1,0):new V(1,0,0),m=new V().crossVectors(d,h).normalize();e?(this.camera.position.copy(h).multiplyScalar(2.35).addScaledVector(m,.35),this.controls.target.set(0,0,0)):(this.camera.position.copy(h).multiplyScalar(1.64).addScaledVector(m,.68),this.controls.target.copy(h).multiplyScalar(.85)),this.camera.lookAt(this.controls.target)}setQualityTier(e){if(this.qualityTier===e)return;this.qualityTier=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,ty[e]));const[i,s]=$x[e],l=new xs(1,i,s);this.planetMesh.geometry.dispose(),this.planetMesh.geometry=l,this.solver.setQuality(e),this.ejecta.setQuality(e)}setTimeScale(e){this.timeScale=ai.clamp(e,.02,10)}setPaused(e){this.paused=e}toggleMute(){this.audio.unlock();const e=!this.audio.isMuted();return this.audio.setMuted(e),e}resetSimulation(){this.solver.reset(),this.ejecta.reset(),this.impactor.reset(),this.vfx.reset(),this.impactCount=0,this.globalAshIndex=0,this.globalTempAnomalyC=0,this.blackoutPercent=0,this.planetaryShatterFactor=0,this.targetShatterFactor=0,this.flashBoost=0,this.shakeIntensity=0,this.chromaticIntensity=0,this.magmaHeatTimer=0,this.simTimeSec=0,this.planetMat.uniforms.uGlobalAsh.value=0,this.planetMat.uniforms.uShatterFactor.value=0,this.cloudMat.uniforms.uGlobalAsh.value=0,this.atmoMat.uniforms.uGlobalAsh.value=0}toggleRecording(){this.isRecording?this.stopRecording():this.startRecording()}startRecording(){const e=this.renderer.domElement;if(typeof MediaRecorder>"u"||!e.captureStream)return;const i=e.captureStream(60),l=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(u=>MediaRecorder.isTypeSupported(u))||"";this.recordedChunks=[],this.mediaRecorder=new MediaRecorder(i,{mimeType:l||void 0,videoBitsPerSecond:18e6}),this.mediaRecorder.ondataavailable=u=>{u.data&&u.data.size>0&&this.recordedChunks.push(u.data)},this.mediaRecorder.onstop=()=>{const u=new Blob(this.recordedChunks,{type:l||"video/webm"}),h=URL.createObjectURL(u),d=document.createElement("a");d.href=h,d.download=`terraforge-impact-${Date.now()}.webm`,d.click(),setTimeout(()=>URL.revokeObjectURL(h),5e3),this.isRecording=!1},this.recordingFrames=0,this.recordingSeconds=0,this.isRecording=!0,this.mediaRecorder.start(250)}stopRecording(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&this.mediaRecorder.stop(),this.isRecording=!1}startLoop(){const e=i=>{if(this.disposed)return;this.rafId=requestAnimationFrame(e);const s=Math.min(.12,Math.max(.001,(i-this.lastFrameMs)/1e3));this.lastFrameMs=i,this.fpsAccum+=s,this.fpsFrames++,this.fpsAccum>=.4&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsAccum=0,this.fpsFrames=0);const l=this.isRecording?1/60:s,u=this.paused?0:l*this.timeScale;this.simTimeSec+=u,this.isRecording&&(this.recordingFrames++,this.recordingSeconds=this.recordingFrames/60),this.planetRotation+=this.planetConfig.rotationSpeed*u,this.planetGroup.rotation.y=this.planetRotation,this.cloudOffset+=.008*u,this.planetaryShatterFactor<this.targetShatterFactor&&(this.planetaryShatterFactor=Math.min(this.targetShatterFactor,this.planetaryShatterFactor+u*.12)),this.solver.step(u,this.planetConfig.ambientTempK,this.planetConfig.hasOcean,this.planetConfig.oceanLevel),this.planetGroup.updateMatrixWorld();const{impactedFlight:h,hudState:d,entryAudioIntensity:m}=this.impactor.step(u,this.simTimeSec,this.sunDir,this.planetGroup.matrixWorld);h&&this.handleImpactCollision(h),this.ejecta.step(u,this.planetConfig.surfaceGravity/9.80665,this.planetConfig.atmosphereDensity)>25&&Math.random()<.08*Math.min(1,this.timeScale)&&this.audio.playSecondaryMeteorPop(),this.vfx.step(u,this.simTimeSec),this.flashBoost=Math.max(0,this.flashBoost-l*1.8),this.shakeIntensity=Math.max(0,this.shakeIntensity-l*.035),this.chromaticIntensity=Math.max(0,this.chromaticIntensity-l*.022),this.chromaticPass.uniforms.uAmount.value=this.chromaticIntensity;const v=1+.14*Math.sin(i*.006);this.reticleRing.scale.setScalar(v),this.reticleGroup.visible=!(d&&d.active&&this.cameraMode==="chase"),this.trajectoryLine.visible=this.reticleGroup.visible,this.planetMat.uniforms.uCrustSim.value=this.solver.getCrustTexture(),this.planetMat.uniforms.uWaveSim.value=this.solver.getWaveTexture(),this.planetMat.uniforms.uTime.value=this.simTimeSec,this.planetMat.uniforms.uCloudOffset.value=this.cloudOffset,this.planetMat.uniforms.uGlobalAsh.value=this.globalAshIndex,this.planetMat.uniforms.uShatterFactor.value=this.planetaryShatterFactor,this.planetMat.uniforms.uModelMatrix.value.copy(this.planetMesh.matrixWorld),this.cloudMat.uniforms.uWaveSim.value=this.solver.getWaveTexture(),this.cloudMat.uniforms.uCrustSim.value=this.solver.getCrustTexture(),this.cloudMat.uniforms.uTime.value=this.simTimeSec,this.cloudMat.uniforms.uCloudOffset.value=this.cloudOffset,this.cloudMat.uniforms.uGlobalAsh.value=this.globalAshIndex,this.atmoMat.uniforms.uGlobalAsh.value=this.globalAshIndex,this.atmoMat.uniforms.uFlashBoost.value=this.flashBoost,this.spaceMat.uniforms.uTime.value=this.simTimeSec,this.magmaHeatTimer=Math.max(0,this.magmaHeatTimer-u);const p=this.magmaHeatTimer>0;(p!==this.lastHotMagma||m>0)&&(this.lastHotMagma=p),this.audio.updateContinuous(m,this.timeScale,p),this.updateCameraDirector(l),this.composer.render(),i-this.lastHudEmitMs>65&&(this.lastHudEmitMs=i,this.hudCallback({fps:this.currentFps,simTimeSec:this.simTimeSec,timeScale:this.timeScale,paused:this.paused,cameraMode:this.cameraMode,qualityTier:this.qualityTier,hudHidden:!1,isRecording:this.isRecording,recordingSeconds:this.recordingSeconds,recordingFrames:this.recordingFrames,muted:this.audio.isMuted(),impactCount:this.impactCount,activeImpactor:d,globalAshIndex:this.globalAshIndex,globalTempAnomalyC:this.globalTempAnomalyC,blackoutPercent:this.blackoutPercent,planetaryShatterFactor:this.planetaryShatterFactor,lastImpactTimestamp:this.lastImpactTimestamp}))};this.rafId=requestAnimationFrame(e)}updateCameraDirector(e){const i=this.impactor.getFlight();if(this.cameraMode==="chase")if(i&&!i.finished){const s=this.impactor.group.position.clone().applyMatrix4(this.planetGroup.matrixWorld),l=i.approachLocalDir.clone().applyQuaternion(this.planetGroup.quaternion).normalize(),u=s.clone().normalize(),h=Math.max(.085,i.visualRadius*5.2),d=s.clone().addScaledVector(l,-h).addScaledVector(u,h*.38);this.camera.position.lerp(d,Math.min(1,e*8.5));const m=s.clone().addScaledVector(l,.35);this.camera.lookAt(m)}else{const[s,l,u]=er(this.currentParams.targetLat,this.currentParams.targetLon),h=new V(s,l,u).applyQuaternion(this.planetGroup.quaternion).normalize(),d=Math.abs(h.y)<.9?new V(0,1,0):new V(1,0,0),m=new V().crossVectors(d,h).normalize(),g=h.clone().multiplyScalar(1.78).addScaledVector(m,.72);this.camera.position.lerp(g,Math.min(1,e*2.5)),this.camera.lookAt(h.clone().multiplyScalar(.85))}else if(this.cameraMode==="groundZero"){const[s,l,u]=er(this.currentParams.targetLat,this.currentParams.targetLon),h=new V(s,l,u).applyQuaternion(this.planetGroup.quaternion).normalize(),d=Math.abs(h.y)<.9?new V(0,1,0):new V(1,0,0),m=new V().crossVectors(d,h).normalize(),g=h.clone().multiplyScalar(1.64).addScaledVector(m,.68);this.camera.position.lerp(g,Math.min(1,e*4.5)),this.camera.lookAt(h.clone().multiplyScalar(.85))}else if(this.cameraMode==="antipode"){const[s,l,u]=er(this.currentParams.targetLat,this.currentParams.targetLon),h=new V(-s,-l,-u).applyQuaternion(this.planetGroup.quaternion).normalize(),d=Math.abs(h.y)<.9?new V(0,1,0):new V(1,0,0),m=new V().crossVectors(d,h).normalize(),g=h.clone().multiplyScalar(2.15).addScaledVector(m,.35);this.camera.position.lerp(g,Math.min(1,e*4.5)),this.camera.lookAt(0,0,0)}else this.controls.update();this.shakeIntensity>2e-4&&(this.camera.position.x+=(Math.random()-.5)*this.shakeIntensity,this.camera.position.y+=(Math.random()-.5)*this.shakeIntensity,this.camera.position.z+=(Math.random()-.5)*this.shakeIntensity)}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize);const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.handlePointerDown),e.removeEventListener("pointermove",this.handlePointerMove),e.removeEventListener("pointerup",this.handlePointerUp),this.stopRecording(),this.controls.dispose(),this.solver.dispose(),this.ejecta.dispose(),this.impactor.dispose(),this.vfx.dispose(),this.audio.dispose(),this.planetMesh.geometry.dispose(),this.planetMat.dispose(),this.cloudMesh.geometry.dispose(),this.cloudMat.dispose(),this.atmoMesh.geometry.dispose(),this.atmoMat.dispose(),this.spaceMesh.geometry.dispose(),this.spaceMat.dispose(),this.composer.dispose(),this.renderer.dispose(),e.remove()}}const ey={planetId:gs[0].planetId,diameterMeters:gs[0].diameterMeters,compositionId:gs[0].compositionId,velocityKms:gs[0].velocityKms,entryAngleDeg:gs[0].entryAngleDeg,targetLat:gs[0].targetLat,targetLon:gs[0].targetLon},rw={fps:60,simTimeSec:0,timeScale:1,paused:!1,cameraMode:"orbital",qualityTier:"high",hudHidden:!1,isRecording:!1,recordingSeconds:0,recordingFrames:0,muted:!1,impactCount:0,activeImpactor:null,globalAshIndex:0,globalTempAnomalyC:0,blackoutPercent:0,planetaryShatterFactor:0,lastImpactTimestamp:0};function ow(){const o=je.useRef(null),e=je.useRef(null),[i,s]=je.useState(ey),[l,u]=je.useState(rw),[h,d]=je.useState(!1),[m,g]=je.useState(!1),[v,p]=je.useState(!1),[x,S]=je.useState(null),b=je.useMemo(()=>Hu(i),[i]),C=mo[i.planetId];je.useEffect(()=>{const A=o.current;if(!A)return;const T=new sw(A,ey,{onHudUpdate:F=>u(F),onTargetSelect:(F,et)=>s(it=>({...it,targetLat:Number(F.toFixed(2)),targetLon:Number(et.toFixed(2))})),onHoverUpdate:F=>S(F)});return e.current=T,window.__TERRAFORGE__={getEngine:()=>T,getHud:()=>l},()=>{T.dispose(),e.current=null}},[]),je.useEffect(()=>{var A;(A=e.current)==null||A.updateParameters(i)},[i]);const M=je.useCallback(()=>{var A;(A=e.current)==null||A.launchImpact()},[]),y=je.useCallback(()=>{var A;(A=e.current)==null||A.resetSimulation()},[]),U=je.useCallback(A=>{s({planetId:A.planetId,diameterMeters:A.diameterMeters,compositionId:A.compositionId,velocityKms:A.velocityKms,entryAngleDeg:A.entryAngleDeg,targetLat:A.targetLat,targetLon:A.targetLon})},[]),L=je.useCallback(A=>{var T;(T=e.current)==null||T.setCameraMode(A),u(F=>({...F,cameraMode:A}))},[]),w=je.useCallback(A=>{var T;(T=e.current)==null||T.setTimeScale(A),u(F=>({...F,timeScale:A}))},[]),H=je.useCallback(()=>{u(A=>{var F;const T=!A.paused;return(F=e.current)==null||F.setPaused(T),{...A,paused:T}})},[]),z=je.useCallback(A=>{var T;(T=e.current)==null||T.setQualityTier(A),u(F=>({...F,qualityTier:A}))},[]),O=je.useCallback(()=>{var A;(A=e.current)==null||A.toggleRecording()},[]),B=je.useCallback(()=>{var T;const A=((T=e.current)==null?void 0:T.toggleMute())??!1;u(F=>({...F,muted:A}))},[]);return je.useEffect(()=>{const A=T=>{var et;const F=(et=T.target)==null?void 0:et.tagName;F==="INPUT"||F==="SELECT"||F==="TEXTAREA"||(T.code==="Space"?(T.preventDefault(),M()):T.key==="h"||T.key==="H"?d(it=>!it):T.key==="r"||T.key==="R"?O():(T.key==="p"||T.key==="P")&&H())};return window.addEventListener("keydown",A),()=>window.removeEventListener("keydown",A)},[M,O,H]),X.jsxs("div",{className:"relative h-screen w-screen overflow-hidden bg-black",children:[X.jsx("div",{ref:o,className:"absolute inset-0 h-full w-full cursor-crosshair"}),!h&&X.jsxs("header",{className:"pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-3.5",children:[X.jsxs("div",{className:"pointer-events-auto flex items-center gap-3 rounded-2xl border border-slate-700/50 bg-slate-950/70 px-4 py-2 backdrop-blur-xl",children:[X.jsx("div",{className:"h-2.5 w-2.5 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.9)]"}),X.jsxs("div",{children:[X.jsxs("div",{className:"flex items-center gap-2",children:[X.jsx("h1",{className:"text-sm font-bold tracking-widest text-slate-100 uppercase",children:"TERRAFORGE 3D"}),X.jsx("span",{className:"rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-sky-300 ring-1 ring-sky-400/30",children:"WEBGL2 GPGPU"})]}),X.jsxs("p",{className:"text-[11px] text-slate-400",children:[C.name," · ",C.subtitle]})]})]}),X.jsxs("div",{className:"flex items-center gap-2",children:[x&&X.jsxs("div",{className:"rounded-xl border border-slate-700/50 bg-slate-950/72 px-3.5 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-xl",children:[X.jsx("span",{className:"text-slate-400",children:"CURSOR: "}),X.jsx("span",{children:ry(x.lat,x.lon)}),X.jsx("span",{className:"mx-2 text-slate-600",children:"|"}),X.jsx("span",{className:x.terrain==="OCEAN"?"text-sky-300 font-semibold":"text-emerald-300 font-semibold",children:x.terrain})]}),l.isRecording&&X.jsxs("div",{className:"flex items-center gap-2 rounded-xl border border-red-500/60 bg-red-950/80 px-3 py-1.5 font-mono text-[11px] font-semibold text-red-200 backdrop-blur-xl",children:[X.jsx("span",{className:"h-2 w-2 rounded-full bg-red-500 animate-ping"}),X.jsxs("span",{children:["60FPS LOCK · ",l.recordingSeconds.toFixed(1),"s (",l.recordingFrames,"f)"]})]})]})]}),!h&&X.jsxs(X.Fragment,{children:[X.jsx(Ib,{params:i,metrics:b,collapsed:m,onToggleCollapse:()=>g(A=>!A),onChangeParams:s,onSelectScenario:U,onLaunch:M,onReset:y}),X.jsx(Vb,{metrics:b,hud:l,collapsed:v,onToggleCollapse:()=>p(A=>!A)}),X.jsx(wb,{hud:l,onCameraMode:L,onTimeScale:w,onTogglePause:H,onQualityTier:z,onToggleRecording:O,onToggleMute:B,onHideHud:()=>d(!0)})]}),h&&X.jsxs("button",{onClick:()=>d(!1),className:"fixed bottom-4 right-4 z-30 flex items-center gap-1.5 rounded-xl border border-slate-700/50 bg-slate-950/60 px-3 py-1.5 text-xs text-slate-300 backdrop-blur-md transition hover:border-sky-400/60 hover:text-white",children:[X.jsx(tb,{className:"h-3.5 w-3.5"}),X.jsx("span",{children:"Show HUD (H)"})]})]})}BS.createRoot(document.getElementById("root")).render(X.jsx(je.StrictMode,{children:X.jsx(ow,{})}));
