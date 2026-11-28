(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function Cx(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var f0={exports:{}},gc={},p0={exports:{}},it={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ea=Symbol.for("react.element"),Rx=Symbol.for("react.portal"),bx=Symbol.for("react.fragment"),Px=Symbol.for("react.strict_mode"),Lx=Symbol.for("react.profiler"),Nx=Symbol.for("react.provider"),Dx=Symbol.for("react.context"),Ux=Symbol.for("react.forward_ref"),Ix=Symbol.for("react.suspense"),kx=Symbol.for("react.memo"),Ox=Symbol.for("react.lazy"),mf=Symbol.iterator;function Fx(t){return t===null||typeof t!="object"?null:(t=mf&&t[mf]||t["@@iterator"],typeof t=="function"?t:null)}var m0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g0=Object.assign,v0={};function lo(t,e,n){this.props=t,this.context=e,this.refs=v0,this.updater=n||m0}lo.prototype.isReactComponent={};lo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};lo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function x0(){}x0.prototype=lo.prototype;function td(t,e,n){this.props=t,this.context=e,this.refs=v0,this.updater=n||m0}var nd=td.prototype=new x0;nd.constructor=td;g0(nd,lo.prototype);nd.isPureReactComponent=!0;var gf=Array.isArray,_0=Object.prototype.hasOwnProperty,id={current:null},y0={key:!0,ref:!0,__self:!0,__source:!0};function S0(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)_0.call(e,i)&&!y0.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ea,type:t,key:s,ref:o,props:r,_owner:id.current}}function zx(t,e){return{$$typeof:Ea,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function rd(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ea}function Bx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var vf=/\/+/g;function zc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Bx(""+t.key):e.toString(36)}function Ml(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ea:case Rx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+zc(o,0):i,gf(r)?(n="",t!=null&&(n=t.replace(vf,"$&/")+"/"),Ml(r,e,n,"",function(c){return c})):r!=null&&(rd(r)&&(r=zx(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(vf,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",gf(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+zc(s,a);o+=Ml(s,e,n,l,r)}else if(l=Fx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+zc(s,a++),o+=Ml(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function La(t,e,n){if(t==null)return t;var i=[],r=0;return Ml(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Hx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var dn={current:null},El={transition:null},Gx={ReactCurrentDispatcher:dn,ReactCurrentBatchConfig:El,ReactCurrentOwner:id};function M0(){throw Error("act(...) is not supported in production builds of React.")}it.Children={map:La,forEach:function(t,e,n){La(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return La(t,function(){e++}),e},toArray:function(t){return La(t,function(e){return e})||[]},only:function(t){if(!rd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};it.Component=lo;it.Fragment=bx;it.Profiler=Lx;it.PureComponent=td;it.StrictMode=Px;it.Suspense=Ix;it.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Gx;it.act=M0;it.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=g0({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=id.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)_0.call(e,l)&&!y0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ea,type:t.type,key:r,ref:s,props:i,_owner:o}};it.createContext=function(t){return t={$$typeof:Dx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Nx,_context:t},t.Consumer=t};it.createElement=S0;it.createFactory=function(t){var e=S0.bind(null,t);return e.type=t,e};it.createRef=function(){return{current:null}};it.forwardRef=function(t){return{$$typeof:Ux,render:t}};it.isValidElement=rd;it.lazy=function(t){return{$$typeof:Ox,_payload:{_status:-1,_result:t},_init:Hx}};it.memo=function(t,e){return{$$typeof:kx,type:t,compare:e===void 0?null:e}};it.startTransition=function(t){var e=El.transition;El.transition={};try{t()}finally{El.transition=e}};it.unstable_act=M0;it.useCallback=function(t,e){return dn.current.useCallback(t,e)};it.useContext=function(t){return dn.current.useContext(t)};it.useDebugValue=function(){};it.useDeferredValue=function(t){return dn.current.useDeferredValue(t)};it.useEffect=function(t,e){return dn.current.useEffect(t,e)};it.useId=function(){return dn.current.useId()};it.useImperativeHandle=function(t,e,n){return dn.current.useImperativeHandle(t,e,n)};it.useInsertionEffect=function(t,e){return dn.current.useInsertionEffect(t,e)};it.useLayoutEffect=function(t,e){return dn.current.useLayoutEffect(t,e)};it.useMemo=function(t,e){return dn.current.useMemo(t,e)};it.useReducer=function(t,e,n){return dn.current.useReducer(t,e,n)};it.useRef=function(t){return dn.current.useRef(t)};it.useState=function(t){return dn.current.useState(t)};it.useSyncExternalStore=function(t,e,n){return dn.current.useSyncExternalStore(t,e,n)};it.useTransition=function(){return dn.current.useTransition()};it.version="18.3.1";p0.exports=it;var Pt=p0.exports;const E0=Cx(Pt);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vx=Pt,Wx=Symbol.for("react.element"),jx=Symbol.for("react.fragment"),Xx=Object.prototype.hasOwnProperty,Yx=Vx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,$x={key:!0,ref:!0,__self:!0,__source:!0};function w0(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Xx.call(e,i)&&!$x.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Wx,type:t,key:s,ref:o,props:r,_owner:Yx.current}}gc.Fragment=jx;gc.jsx=w0;gc.jsxs=w0;f0.exports=gc;var _=f0.exports,$u={},T0={exports:{}},Pn={},A0={exports:{}},C0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(z,H){var G=z.length;z.push(H);e:for(;0<G;){var I=G-1>>>1,B=z[I];if(0<r(B,H))z[I]=H,z[G]=B,G=I;else break e}}function n(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var H=z[0],G=z.pop();if(G!==H){z[0]=G;e:for(var I=0,B=z.length,me=B>>>1;I<me;){var xe=2*(I+1)-1,Me=z[xe],Re=xe+1,De=z[Re];if(0>r(Me,G))Re<B&&0>r(De,Me)?(z[I]=De,z[Re]=G,I=Re):(z[I]=Me,z[xe]=G,I=xe);else if(Re<B&&0>r(De,G))z[I]=De,z[Re]=G,I=Re;else break e}}return H}function r(z,H){var G=z.sortIndex-H.sortIndex;return G!==0?G:z.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,f=null,d=3,p=!1,v=!1,y=!1,m=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(z){for(var H=n(c);H!==null;){if(H.callback===null)i(c);else if(H.startTime<=z)i(c),H.sortIndex=H.expirationTime,e(l,H);else break;H=n(c)}}function S(z){if(y=!1,g(z),!v)if(n(l)!==null)v=!0,X(E);else{var H=n(c);H!==null&&q(S,H.startTime-z)}}function E(z,H){v=!1,y&&(y=!1,h(P),P=-1),p=!0;var G=d;try{for(g(H),f=n(l);f!==null&&(!(f.expirationTime>H)||z&&!F());){var I=f.callback;if(typeof I=="function"){f.callback=null,d=f.priorityLevel;var B=I(f.expirationTime<=H);H=t.unstable_now(),typeof B=="function"?f.callback=B:f===n(l)&&i(l),g(H)}else i(l);f=n(l)}if(f!==null)var me=!0;else{var xe=n(c);xe!==null&&q(S,xe.startTime-H),me=!1}return me}finally{f=null,d=G,p=!1}}var C=!1,A=null,P=-1,M=5,T=-1;function F(){return!(t.unstable_now()-T<M)}function j(){if(A!==null){var z=t.unstable_now();T=z;var H=!0;try{H=A(!0,z)}finally{H?te():(C=!1,A=null)}}else C=!1}var te;if(typeof x=="function")te=function(){x(j)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,V=D.port2;D.port1.onmessage=j,te=function(){V.postMessage(null)}}else te=function(){m(j,0)};function X(z){A=z,C||(C=!0,te())}function q(z,H){P=m(function(){z(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(z){z.callback=null},t.unstable_continueExecution=function(){v||p||(v=!0,X(E))},t.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):M=0<z?Math.floor(1e3/z):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(z){switch(d){case 1:case 2:case 3:var H=3;break;default:H=d}var G=d;d=H;try{return z()}finally{d=G}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(z,H){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var G=d;d=z;try{return H()}finally{d=G}},t.unstable_scheduleCallback=function(z,H,G){var I=t.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?I+G:I):G=I,z){case 1:var B=-1;break;case 2:B=250;break;case 5:B=1073741823;break;case 4:B=1e4;break;default:B=5e3}return B=G+B,z={id:u++,callback:H,priorityLevel:z,startTime:G,expirationTime:B,sortIndex:-1},G>I?(z.sortIndex=G,e(c,z),n(l)===null&&z===n(c)&&(y?(h(P),P=-1):y=!0,q(S,G-I))):(z.sortIndex=B,e(l,z),v||p||(v=!0,X(E))),z},t.unstable_shouldYield=F,t.unstable_wrapCallback=function(z){var H=d;return function(){var G=d;d=H;try{return z.apply(this,arguments)}finally{d=G}}}})(C0);A0.exports=C0;var qx=A0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kx=Pt,bn=qx;function pe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var R0=new Set,Jo={};function Zr(t,e){Zs(t,e),Zs(t+"Capture",e)}function Zs(t,e){for(Jo[t]=e,t=0;t<e.length;t++)R0.add(e[t])}var Ri=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qu=Object.prototype.hasOwnProperty,Zx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,xf={},_f={};function Jx(t){return qu.call(_f,t)?!0:qu.call(xf,t)?!1:Zx.test(t)?_f[t]=!0:(xf[t]=!0,!1)}function Qx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function e_(t,e,n,i){if(e===null||typeof e>"u"||Qx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function fn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Yt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Yt[t]=new fn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Yt[e]=new fn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Yt[t]=new fn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Yt[t]=new fn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Yt[t]=new fn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Yt[t]=new fn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Yt[t]=new fn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Yt[t]=new fn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Yt[t]=new fn(t,5,!1,t.toLowerCase(),null,!1,!1)});var sd=/[\-:]([a-z])/g;function od(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(sd,od);Yt[e]=new fn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(sd,od);Yt[e]=new fn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(sd,od);Yt[e]=new fn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Yt[t]=new fn(t,1,!1,t.toLowerCase(),null,!1,!1)});Yt.xlinkHref=new fn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Yt[t]=new fn(t,1,!1,t.toLowerCase(),null,!0,!0)});function ad(t,e,n,i){var r=Yt.hasOwnProperty(e)?Yt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(e_(e,n,r,i)&&(n=null),i||r===null?Jx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Di=Kx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Na=Symbol.for("react.element"),Rs=Symbol.for("react.portal"),bs=Symbol.for("react.fragment"),ld=Symbol.for("react.strict_mode"),Ku=Symbol.for("react.profiler"),b0=Symbol.for("react.provider"),P0=Symbol.for("react.context"),cd=Symbol.for("react.forward_ref"),Zu=Symbol.for("react.suspense"),Ju=Symbol.for("react.suspense_list"),ud=Symbol.for("react.memo"),Gi=Symbol.for("react.lazy"),L0=Symbol.for("react.offscreen"),yf=Symbol.iterator;function go(t){return t===null||typeof t!="object"?null:(t=yf&&t[yf]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Object.assign,Bc;function bo(t){if(Bc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Bc=e&&e[1]||""}return`
`+Bc+t}var Hc=!1;function Gc(t,e){if(!t||Hc)return"";Hc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Hc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?bo(t):""}function t_(t){switch(t.tag){case 5:return bo(t.type);case 16:return bo("Lazy");case 13:return bo("Suspense");case 19:return bo("SuspenseList");case 0:case 2:case 15:return t=Gc(t.type,!1),t;case 11:return t=Gc(t.type.render,!1),t;case 1:return t=Gc(t.type,!0),t;default:return""}}function Qu(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case bs:return"Fragment";case Rs:return"Portal";case Ku:return"Profiler";case ld:return"StrictMode";case Zu:return"Suspense";case Ju:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case P0:return(t.displayName||"Context")+".Consumer";case b0:return(t._context.displayName||"Context")+".Provider";case cd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ud:return e=t.displayName||null,e!==null?e:Qu(t.type)||"Memo";case Gi:e=t._payload,t=t._init;try{return Qu(t(e))}catch{}}return null}function n_(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Qu(e);case 8:return e===ld?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function cr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function N0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function i_(t){var e=N0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Da(t){t._valueTracker||(t._valueTracker=i_(t))}function D0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=N0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function kl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function eh(t,e){var n=e.checked;return Tt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Sf(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=cr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function U0(t,e){e=e.checked,e!=null&&ad(t,"checked",e,!1)}function th(t,e){U0(t,e);var n=cr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?nh(t,e.type,n):e.hasOwnProperty("defaultValue")&&nh(t,e.type,cr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Mf(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function nh(t,e,n){(e!=="number"||kl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Po=Array.isArray;function Gs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+cr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function ih(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(pe(91));return Tt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Ef(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(pe(92));if(Po(n)){if(1<n.length)throw Error(pe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:cr(n)}}function I0(t,e){var n=cr(e.value),i=cr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function wf(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function k0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function rh(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?k0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ua,O0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ua=Ua||document.createElement("div"),Ua.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ua.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Qo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Io={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},r_=["Webkit","ms","Moz","O"];Object.keys(Io).forEach(function(t){r_.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Io[e]=Io[t]})});function F0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Io.hasOwnProperty(t)&&Io[t]?(""+e).trim():e+"px"}function z0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=F0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var s_=Tt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function sh(t,e){if(e){if(s_[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(pe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(pe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(pe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(pe(62))}}function oh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ah=null;function hd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var lh=null,Vs=null,Ws=null;function Tf(t){if(t=Aa(t)){if(typeof lh!="function")throw Error(pe(280));var e=t.stateNode;e&&(e=Sc(e),lh(t.stateNode,t.type,e))}}function B0(t){Vs?Ws?Ws.push(t):Ws=[t]:Vs=t}function H0(){if(Vs){var t=Vs,e=Ws;if(Ws=Vs=null,Tf(t),e)for(t=0;t<e.length;t++)Tf(e[t])}}function G0(t,e){return t(e)}function V0(){}var Vc=!1;function W0(t,e,n){if(Vc)return t(e,n);Vc=!0;try{return G0(t,e,n)}finally{Vc=!1,(Vs!==null||Ws!==null)&&(V0(),H0())}}function ea(t,e){var n=t.stateNode;if(n===null)return null;var i=Sc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(pe(231,e,typeof n));return n}var ch=!1;if(Ri)try{var vo={};Object.defineProperty(vo,"passive",{get:function(){ch=!0}}),window.addEventListener("test",vo,vo),window.removeEventListener("test",vo,vo)}catch{ch=!1}function o_(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var ko=!1,Ol=null,Fl=!1,uh=null,a_={onError:function(t){ko=!0,Ol=t}};function l_(t,e,n,i,r,s,o,a,l){ko=!1,Ol=null,o_.apply(a_,arguments)}function c_(t,e,n,i,r,s,o,a,l){if(l_.apply(this,arguments),ko){if(ko){var c=Ol;ko=!1,Ol=null}else throw Error(pe(198));Fl||(Fl=!0,uh=c)}}function Jr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function j0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Af(t){if(Jr(t)!==t)throw Error(pe(188))}function u_(t){var e=t.alternate;if(!e){if(e=Jr(t),e===null)throw Error(pe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Af(r),t;if(s===i)return Af(r),e;s=s.sibling}throw Error(pe(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(pe(189))}}if(n.alternate!==i)throw Error(pe(190))}if(n.tag!==3)throw Error(pe(188));return n.stateNode.current===n?t:e}function X0(t){return t=u_(t),t!==null?Y0(t):null}function Y0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Y0(t);if(e!==null)return e;t=t.sibling}return null}var $0=bn.unstable_scheduleCallback,Cf=bn.unstable_cancelCallback,h_=bn.unstable_shouldYield,d_=bn.unstable_requestPaint,Lt=bn.unstable_now,f_=bn.unstable_getCurrentPriorityLevel,dd=bn.unstable_ImmediatePriority,q0=bn.unstable_UserBlockingPriority,zl=bn.unstable_NormalPriority,p_=bn.unstable_LowPriority,K0=bn.unstable_IdlePriority,vc=null,fi=null;function m_(t){if(fi&&typeof fi.onCommitFiberRoot=="function")try{fi.onCommitFiberRoot(vc,t,void 0,(t.current.flags&128)===128)}catch{}}var ni=Math.clz32?Math.clz32:x_,g_=Math.log,v_=Math.LN2;function x_(t){return t>>>=0,t===0?32:31-(g_(t)/v_|0)|0}var Ia=64,ka=4194304;function Lo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Bl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Lo(a):(s&=o,s!==0&&(i=Lo(s)))}else o=n&~r,o!==0?i=Lo(o):s!==0&&(i=Lo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ni(e),r=1<<n,i|=t[n],e&=~r;return i}function __(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function y_(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-ni(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=__(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function hh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Z0(){var t=Ia;return Ia<<=1,!(Ia&4194240)&&(Ia=64),t}function Wc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function wa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ni(e),t[e]=n}function S_(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ni(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function fd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ni(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var lt=0;function J0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Q0,pd,eg,tg,ng,dh=!1,Oa=[],Ji=null,Qi=null,er=null,ta=new Map,na=new Map,ji=[],M_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Rf(t,e){switch(t){case"focusin":case"focusout":Ji=null;break;case"dragenter":case"dragleave":Qi=null;break;case"mouseover":case"mouseout":er=null;break;case"pointerover":case"pointerout":ta.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":na.delete(e.pointerId)}}function xo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Aa(e),e!==null&&pd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function E_(t,e,n,i,r){switch(e){case"focusin":return Ji=xo(Ji,t,e,n,i,r),!0;case"dragenter":return Qi=xo(Qi,t,e,n,i,r),!0;case"mouseover":return er=xo(er,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ta.set(s,xo(ta.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,na.set(s,xo(na.get(s)||null,t,e,n,i,r)),!0}return!1}function ig(t){var e=Ur(t.target);if(e!==null){var n=Jr(e);if(n!==null){if(e=n.tag,e===13){if(e=j0(n),e!==null){t.blockedOn=e,ng(t.priority,function(){eg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function wl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=fh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);ah=i,n.target.dispatchEvent(i),ah=null}else return e=Aa(n),e!==null&&pd(e),t.blockedOn=n,!1;e.shift()}return!0}function bf(t,e,n){wl(t)&&n.delete(e)}function w_(){dh=!1,Ji!==null&&wl(Ji)&&(Ji=null),Qi!==null&&wl(Qi)&&(Qi=null),er!==null&&wl(er)&&(er=null),ta.forEach(bf),na.forEach(bf)}function _o(t,e){t.blockedOn===e&&(t.blockedOn=null,dh||(dh=!0,bn.unstable_scheduleCallback(bn.unstable_NormalPriority,w_)))}function ia(t){function e(r){return _o(r,t)}if(0<Oa.length){_o(Oa[0],t);for(var n=1;n<Oa.length;n++){var i=Oa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ji!==null&&_o(Ji,t),Qi!==null&&_o(Qi,t),er!==null&&_o(er,t),ta.forEach(e),na.forEach(e),n=0;n<ji.length;n++)i=ji[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<ji.length&&(n=ji[0],n.blockedOn===null);)ig(n),n.blockedOn===null&&ji.shift()}var js=Di.ReactCurrentBatchConfig,Hl=!0;function T_(t,e,n,i){var r=lt,s=js.transition;js.transition=null;try{lt=1,md(t,e,n,i)}finally{lt=r,js.transition=s}}function A_(t,e,n,i){var r=lt,s=js.transition;js.transition=null;try{lt=4,md(t,e,n,i)}finally{lt=r,js.transition=s}}function md(t,e,n,i){if(Hl){var r=fh(t,e,n,i);if(r===null)eu(t,e,i,Gl,n),Rf(t,i);else if(E_(r,t,e,n,i))i.stopPropagation();else if(Rf(t,i),e&4&&-1<M_.indexOf(t)){for(;r!==null;){var s=Aa(r);if(s!==null&&Q0(s),s=fh(t,e,n,i),s===null&&eu(t,e,i,Gl,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else eu(t,e,i,null,n)}}var Gl=null;function fh(t,e,n,i){if(Gl=null,t=hd(i),t=Ur(t),t!==null)if(e=Jr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=j0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Gl=t,null}function rg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(f_()){case dd:return 1;case q0:return 4;case zl:case p_:return 16;case K0:return 536870912;default:return 16}default:return 16}}var $i=null,gd=null,Tl=null;function sg(){if(Tl)return Tl;var t,e=gd,n=e.length,i,r="value"in $i?$i.value:$i.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Tl=r.slice(t,1<i?1-i:void 0)}function Al(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Fa(){return!0}function Pf(){return!1}function Ln(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Fa:Pf,this.isPropagationStopped=Pf,this}return Tt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Fa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Fa)},persist:function(){},isPersistent:Fa}),e}var co={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vd=Ln(co),Ta=Tt({},co,{view:0,detail:0}),C_=Ln(Ta),jc,Xc,yo,xc=Tt({},Ta,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==yo&&(yo&&t.type==="mousemove"?(jc=t.screenX-yo.screenX,Xc=t.screenY-yo.screenY):Xc=jc=0,yo=t),jc)},movementY:function(t){return"movementY"in t?t.movementY:Xc}}),Lf=Ln(xc),R_=Tt({},xc,{dataTransfer:0}),b_=Ln(R_),P_=Tt({},Ta,{relatedTarget:0}),Yc=Ln(P_),L_=Tt({},co,{animationName:0,elapsedTime:0,pseudoElement:0}),N_=Ln(L_),D_=Tt({},co,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),U_=Ln(D_),I_=Tt({},co,{data:0}),Nf=Ln(I_),k_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},O_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},F_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function z_(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=F_[t])?!!e[t]:!1}function xd(){return z_}var B_=Tt({},Ta,{key:function(t){if(t.key){var e=k_[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Al(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?O_[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xd,charCode:function(t){return t.type==="keypress"?Al(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Al(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),H_=Ln(B_),G_=Tt({},xc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Df=Ln(G_),V_=Tt({},Ta,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xd}),W_=Ln(V_),j_=Tt({},co,{propertyName:0,elapsedTime:0,pseudoElement:0}),X_=Ln(j_),Y_=Tt({},xc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$_=Ln(Y_),q_=[9,13,27,32],_d=Ri&&"CompositionEvent"in window,Oo=null;Ri&&"documentMode"in document&&(Oo=document.documentMode);var K_=Ri&&"TextEvent"in window&&!Oo,og=Ri&&(!_d||Oo&&8<Oo&&11>=Oo),Uf=String.fromCharCode(32),If=!1;function ag(t,e){switch(t){case"keyup":return q_.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ps=!1;function Z_(t,e){switch(t){case"compositionend":return lg(e);case"keypress":return e.which!==32?null:(If=!0,Uf);case"textInput":return t=e.data,t===Uf&&If?null:t;default:return null}}function J_(t,e){if(Ps)return t==="compositionend"||!_d&&ag(t,e)?(t=sg(),Tl=gd=$i=null,Ps=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return og&&e.locale!=="ko"?null:e.data;default:return null}}var Q_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Q_[t.type]:e==="textarea"}function cg(t,e,n,i){B0(i),e=Vl(e,"onChange"),0<e.length&&(n=new vd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Fo=null,ra=null;function ey(t){yg(t,0)}function _c(t){var e=Ds(t);if(D0(e))return t}function ty(t,e){if(t==="change")return e}var ug=!1;if(Ri){var $c;if(Ri){var qc="oninput"in document;if(!qc){var Of=document.createElement("div");Of.setAttribute("oninput","return;"),qc=typeof Of.oninput=="function"}$c=qc}else $c=!1;ug=$c&&(!document.documentMode||9<document.documentMode)}function Ff(){Fo&&(Fo.detachEvent("onpropertychange",hg),ra=Fo=null)}function hg(t){if(t.propertyName==="value"&&_c(ra)){var e=[];cg(e,ra,t,hd(t)),W0(ey,e)}}function ny(t,e,n){t==="focusin"?(Ff(),Fo=e,ra=n,Fo.attachEvent("onpropertychange",hg)):t==="focusout"&&Ff()}function iy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _c(ra)}function ry(t,e){if(t==="click")return _c(e)}function sy(t,e){if(t==="input"||t==="change")return _c(e)}function oy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var si=typeof Object.is=="function"?Object.is:oy;function sa(t,e){if(si(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!qu.call(e,r)||!si(t[r],e[r]))return!1}return!0}function zf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Bf(t,e){var n=zf(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=zf(n)}}function dg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?dg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function fg(){for(var t=window,e=kl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=kl(t.document)}return e}function yd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function ay(t){var e=fg(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&dg(n.ownerDocument.documentElement,n)){if(i!==null&&yd(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Bf(n,s);var o=Bf(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var ly=Ri&&"documentMode"in document&&11>=document.documentMode,Ls=null,ph=null,zo=null,mh=!1;function Hf(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;mh||Ls==null||Ls!==kl(i)||(i=Ls,"selectionStart"in i&&yd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),zo&&sa(zo,i)||(zo=i,i=Vl(ph,"onSelect"),0<i.length&&(e=new vd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ls)))}function za(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ns={animationend:za("Animation","AnimationEnd"),animationiteration:za("Animation","AnimationIteration"),animationstart:za("Animation","AnimationStart"),transitionend:za("Transition","TransitionEnd")},Kc={},pg={};Ri&&(pg=document.createElement("div").style,"AnimationEvent"in window||(delete Ns.animationend.animation,delete Ns.animationiteration.animation,delete Ns.animationstart.animation),"TransitionEvent"in window||delete Ns.transitionend.transition);function yc(t){if(Kc[t])return Kc[t];if(!Ns[t])return t;var e=Ns[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in pg)return Kc[t]=e[n];return t}var mg=yc("animationend"),gg=yc("animationiteration"),vg=yc("animationstart"),xg=yc("transitionend"),_g=new Map,Gf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function dr(t,e){_g.set(t,e),Zr(e,[t])}for(var Zc=0;Zc<Gf.length;Zc++){var Jc=Gf[Zc],cy=Jc.toLowerCase(),uy=Jc[0].toUpperCase()+Jc.slice(1);dr(cy,"on"+uy)}dr(mg,"onAnimationEnd");dr(gg,"onAnimationIteration");dr(vg,"onAnimationStart");dr("dblclick","onDoubleClick");dr("focusin","onFocus");dr("focusout","onBlur");dr(xg,"onTransitionEnd");Zs("onMouseEnter",["mouseout","mouseover"]);Zs("onMouseLeave",["mouseout","mouseover"]);Zs("onPointerEnter",["pointerout","pointerover"]);Zs("onPointerLeave",["pointerout","pointerover"]);Zr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Zr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Zr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Zr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Zr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Zr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var No="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hy=new Set("cancel close invalid load scroll toggle".split(" ").concat(No));function Vf(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,c_(i,e,void 0,t),t.currentTarget=null}function yg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Vf(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Vf(r,a,c),s=l}}}if(Fl)throw t=uh,Fl=!1,uh=null,t}function dt(t,e){var n=e[yh];n===void 0&&(n=e[yh]=new Set);var i=t+"__bubble";n.has(i)||(Sg(e,t,2,!1),n.add(i))}function Qc(t,e,n){var i=0;e&&(i|=4),Sg(n,t,i,e)}var Ba="_reactListening"+Math.random().toString(36).slice(2);function oa(t){if(!t[Ba]){t[Ba]=!0,R0.forEach(function(n){n!=="selectionchange"&&(hy.has(n)||Qc(n,!1,t),Qc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ba]||(e[Ba]=!0,Qc("selectionchange",!1,e))}}function Sg(t,e,n,i){switch(rg(e)){case 1:var r=T_;break;case 4:r=A_;break;default:r=md}n=r.bind(null,e,n,t),r=void 0,!ch||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function eu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Ur(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}W0(function(){var c=s,u=hd(n),f=[];e:{var d=_g.get(t);if(d!==void 0){var p=vd,v=t;switch(t){case"keypress":if(Al(n)===0)break e;case"keydown":case"keyup":p=H_;break;case"focusin":v="focus",p=Yc;break;case"focusout":v="blur",p=Yc;break;case"beforeblur":case"afterblur":p=Yc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Lf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=b_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=W_;break;case mg:case gg:case vg:p=N_;break;case xg:p=X_;break;case"scroll":p=C_;break;case"wheel":p=$_;break;case"copy":case"cut":case"paste":p=U_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Df}var y=(e&4)!==0,m=!y&&t==="scroll",h=y?d!==null?d+"Capture":null:d;y=[];for(var x=c,g;x!==null;){g=x;var S=g.stateNode;if(g.tag===5&&S!==null&&(g=S,h!==null&&(S=ea(x,h),S!=null&&y.push(aa(x,S,g)))),m)break;x=x.return}0<y.length&&(d=new p(d,v,null,n,u),f.push({event:d,listeners:y}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==ah&&(v=n.relatedTarget||n.fromElement)&&(Ur(v)||v[bi]))break e;if((p||d)&&(d=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,p?(v=n.relatedTarget||n.toElement,p=c,v=v?Ur(v):null,v!==null&&(m=Jr(v),v!==m||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=c),p!==v)){if(y=Lf,S="onMouseLeave",h="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(y=Df,S="onPointerLeave",h="onPointerEnter",x="pointer"),m=p==null?d:Ds(p),g=v==null?d:Ds(v),d=new y(S,x+"leave",p,n,u),d.target=m,d.relatedTarget=g,S=null,Ur(u)===c&&(y=new y(h,x+"enter",v,n,u),y.target=g,y.relatedTarget=m,S=y),m=S,p&&v)t:{for(y=p,h=v,x=0,g=y;g;g=as(g))x++;for(g=0,S=h;S;S=as(S))g++;for(;0<x-g;)y=as(y),x--;for(;0<g-x;)h=as(h),g--;for(;x--;){if(y===h||h!==null&&y===h.alternate)break t;y=as(y),h=as(h)}y=null}else y=null;p!==null&&Wf(f,d,p,y,!1),v!==null&&m!==null&&Wf(f,m,v,y,!0)}}e:{if(d=c?Ds(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var E=ty;else if(kf(d))if(ug)E=sy;else{E=iy;var C=ny}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=ry);if(E&&(E=E(t,c))){cg(f,E,n,u);break e}C&&C(t,d,c),t==="focusout"&&(C=d._wrapperState)&&C.controlled&&d.type==="number"&&nh(d,"number",d.value)}switch(C=c?Ds(c):window,t){case"focusin":(kf(C)||C.contentEditable==="true")&&(Ls=C,ph=c,zo=null);break;case"focusout":zo=ph=Ls=null;break;case"mousedown":mh=!0;break;case"contextmenu":case"mouseup":case"dragend":mh=!1,Hf(f,n,u);break;case"selectionchange":if(ly)break;case"keydown":case"keyup":Hf(f,n,u)}var A;if(_d)e:{switch(t){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else Ps?ag(t,n)&&(P="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(P="onCompositionStart");P&&(og&&n.locale!=="ko"&&(Ps||P!=="onCompositionStart"?P==="onCompositionEnd"&&Ps&&(A=sg()):($i=u,gd="value"in $i?$i.value:$i.textContent,Ps=!0)),C=Vl(c,P),0<C.length&&(P=new Nf(P,t,null,n,u),f.push({event:P,listeners:C}),A?P.data=A:(A=lg(n),A!==null&&(P.data=A)))),(A=K_?Z_(t,n):J_(t,n))&&(c=Vl(c,"onBeforeInput"),0<c.length&&(u=new Nf("onBeforeInput","beforeinput",null,n,u),f.push({event:u,listeners:c}),u.data=A))}yg(f,e)})}function aa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Vl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ea(t,n),s!=null&&i.unshift(aa(t,s,r)),s=ea(t,e),s!=null&&i.push(aa(t,s,r))),t=t.return}return i}function as(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Wf(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=ea(n,s),l!=null&&o.unshift(aa(n,l,a))):r||(l=ea(n,s),l!=null&&o.push(aa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var dy=/\r\n?/g,fy=/\u0000|\uFFFD/g;function jf(t){return(typeof t=="string"?t:""+t).replace(dy,`
`).replace(fy,"")}function Ha(t,e,n){if(e=jf(e),jf(t)!==e&&n)throw Error(pe(425))}function Wl(){}var gh=null,vh=null;function xh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var _h=typeof setTimeout=="function"?setTimeout:void 0,py=typeof clearTimeout=="function"?clearTimeout:void 0,Xf=typeof Promise=="function"?Promise:void 0,my=typeof queueMicrotask=="function"?queueMicrotask:typeof Xf<"u"?function(t){return Xf.resolve(null).then(t).catch(gy)}:_h;function gy(t){setTimeout(function(){throw t})}function tu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ia(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ia(e)}function tr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Yf(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var uo=Math.random().toString(36).slice(2),hi="__reactFiber$"+uo,la="__reactProps$"+uo,bi="__reactContainer$"+uo,yh="__reactEvents$"+uo,vy="__reactListeners$"+uo,xy="__reactHandles$"+uo;function Ur(t){var e=t[hi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[bi]||n[hi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Yf(t);t!==null;){if(n=t[hi])return n;t=Yf(t)}return e}t=n,n=t.parentNode}return null}function Aa(t){return t=t[hi]||t[bi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ds(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(pe(33))}function Sc(t){return t[la]||null}var Sh=[],Us=-1;function fr(t){return{current:t}}function pt(t){0>Us||(t.current=Sh[Us],Sh[Us]=null,Us--)}function ut(t,e){Us++,Sh[Us]=t.current,t.current=e}var ur={},rn=fr(ur),xn=fr(!1),Gr=ur;function Js(t,e){var n=t.type.contextTypes;if(!n)return ur;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function _n(t){return t=t.childContextTypes,t!=null}function jl(){pt(xn),pt(rn)}function $f(t,e,n){if(rn.current!==ur)throw Error(pe(168));ut(rn,e),ut(xn,n)}function Mg(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(pe(108,n_(t)||"Unknown",r));return Tt({},n,i)}function Xl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ur,Gr=rn.current,ut(rn,t),ut(xn,xn.current),!0}function qf(t,e,n){var i=t.stateNode;if(!i)throw Error(pe(169));n?(t=Mg(t,e,Gr),i.__reactInternalMemoizedMergedChildContext=t,pt(xn),pt(rn),ut(rn,t)):pt(xn),ut(xn,n)}var Ei=null,Mc=!1,nu=!1;function Eg(t){Ei===null?Ei=[t]:Ei.push(t)}function _y(t){Mc=!0,Eg(t)}function pr(){if(!nu&&Ei!==null){nu=!0;var t=0,e=lt;try{var n=Ei;for(lt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ei=null,Mc=!1}catch(r){throw Ei!==null&&(Ei=Ei.slice(t+1)),$0(dd,pr),r}finally{lt=e,nu=!1}}return null}var Is=[],ks=0,Yl=null,$l=0,Fn=[],zn=0,Vr=null,wi=1,Ti="";function Ar(t,e){Is[ks++]=$l,Is[ks++]=Yl,Yl=t,$l=e}function wg(t,e,n){Fn[zn++]=wi,Fn[zn++]=Ti,Fn[zn++]=Vr,Vr=t;var i=wi;t=Ti;var r=32-ni(i)-1;i&=~(1<<r),n+=1;var s=32-ni(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,wi=1<<32-ni(e)+r|n<<r|i,Ti=s+t}else wi=1<<s|n<<r|i,Ti=t}function Sd(t){t.return!==null&&(Ar(t,1),wg(t,1,0))}function Md(t){for(;t===Yl;)Yl=Is[--ks],Is[ks]=null,$l=Is[--ks],Is[ks]=null;for(;t===Vr;)Vr=Fn[--zn],Fn[zn]=null,Ti=Fn[--zn],Fn[zn]=null,wi=Fn[--zn],Fn[zn]=null}var Rn=null,Cn=null,gt=!1,Jn=null;function Tg(t,e){var n=Gn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Kf(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Rn=t,Cn=tr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Rn=t,Cn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Vr!==null?{id:wi,overflow:Ti}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Gn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Rn=t,Cn=null,!0):!1;default:return!1}}function Mh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Eh(t){if(gt){var e=Cn;if(e){var n=e;if(!Kf(t,e)){if(Mh(t))throw Error(pe(418));e=tr(n.nextSibling);var i=Rn;e&&Kf(t,e)?Tg(i,n):(t.flags=t.flags&-4097|2,gt=!1,Rn=t)}}else{if(Mh(t))throw Error(pe(418));t.flags=t.flags&-4097|2,gt=!1,Rn=t}}}function Zf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Rn=t}function Ga(t){if(t!==Rn)return!1;if(!gt)return Zf(t),gt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!xh(t.type,t.memoizedProps)),e&&(e=Cn)){if(Mh(t))throw Ag(),Error(pe(418));for(;e;)Tg(t,e),e=tr(e.nextSibling)}if(Zf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(pe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Cn=tr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Cn=null}}else Cn=Rn?tr(t.stateNode.nextSibling):null;return!0}function Ag(){for(var t=Cn;t;)t=tr(t.nextSibling)}function Qs(){Cn=Rn=null,gt=!1}function Ed(t){Jn===null?Jn=[t]:Jn.push(t)}var yy=Di.ReactCurrentBatchConfig;function So(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(pe(309));var i=n.stateNode}if(!i)throw Error(pe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(pe(284));if(!n._owner)throw Error(pe(290,t))}return t}function Va(t,e){throw t=Object.prototype.toString.call(e),Error(pe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Jf(t){var e=t._init;return e(t._payload)}function Cg(t){function e(h,x){if(t){var g=h.deletions;g===null?(h.deletions=[x],h.flags|=16):g.push(x)}}function n(h,x){if(!t)return null;for(;x!==null;)e(h,x),x=x.sibling;return null}function i(h,x){for(h=new Map;x!==null;)x.key!==null?h.set(x.key,x):h.set(x.index,x),x=x.sibling;return h}function r(h,x){return h=sr(h,x),h.index=0,h.sibling=null,h}function s(h,x,g){return h.index=g,t?(g=h.alternate,g!==null?(g=g.index,g<x?(h.flags|=2,x):g):(h.flags|=2,x)):(h.flags|=1048576,x)}function o(h){return t&&h.alternate===null&&(h.flags|=2),h}function a(h,x,g,S){return x===null||x.tag!==6?(x=cu(g,h.mode,S),x.return=h,x):(x=r(x,g),x.return=h,x)}function l(h,x,g,S){var E=g.type;return E===bs?u(h,x,g.props.children,S,g.key):x!==null&&(x.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Gi&&Jf(E)===x.type)?(S=r(x,g.props),S.ref=So(h,x,g),S.return=h,S):(S=Dl(g.type,g.key,g.props,null,h.mode,S),S.ref=So(h,x,g),S.return=h,S)}function c(h,x,g,S){return x===null||x.tag!==4||x.stateNode.containerInfo!==g.containerInfo||x.stateNode.implementation!==g.implementation?(x=uu(g,h.mode,S),x.return=h,x):(x=r(x,g.children||[]),x.return=h,x)}function u(h,x,g,S,E){return x===null||x.tag!==7?(x=Fr(g,h.mode,S,E),x.return=h,x):(x=r(x,g),x.return=h,x)}function f(h,x,g){if(typeof x=="string"&&x!==""||typeof x=="number")return x=cu(""+x,h.mode,g),x.return=h,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Na:return g=Dl(x.type,x.key,x.props,null,h.mode,g),g.ref=So(h,null,x),g.return=h,g;case Rs:return x=uu(x,h.mode,g),x.return=h,x;case Gi:var S=x._init;return f(h,S(x._payload),g)}if(Po(x)||go(x))return x=Fr(x,h.mode,g,null),x.return=h,x;Va(h,x)}return null}function d(h,x,g,S){var E=x!==null?x.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return E!==null?null:a(h,x,""+g,S);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Na:return g.key===E?l(h,x,g,S):null;case Rs:return g.key===E?c(h,x,g,S):null;case Gi:return E=g._init,d(h,x,E(g._payload),S)}if(Po(g)||go(g))return E!==null?null:u(h,x,g,S,null);Va(h,g)}return null}function p(h,x,g,S,E){if(typeof S=="string"&&S!==""||typeof S=="number")return h=h.get(g)||null,a(x,h,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Na:return h=h.get(S.key===null?g:S.key)||null,l(x,h,S,E);case Rs:return h=h.get(S.key===null?g:S.key)||null,c(x,h,S,E);case Gi:var C=S._init;return p(h,x,g,C(S._payload),E)}if(Po(S)||go(S))return h=h.get(g)||null,u(x,h,S,E,null);Va(x,S)}return null}function v(h,x,g,S){for(var E=null,C=null,A=x,P=x=0,M=null;A!==null&&P<g.length;P++){A.index>P?(M=A,A=null):M=A.sibling;var T=d(h,A,g[P],S);if(T===null){A===null&&(A=M);break}t&&A&&T.alternate===null&&e(h,A),x=s(T,x,P),C===null?E=T:C.sibling=T,C=T,A=M}if(P===g.length)return n(h,A),gt&&Ar(h,P),E;if(A===null){for(;P<g.length;P++)A=f(h,g[P],S),A!==null&&(x=s(A,x,P),C===null?E=A:C.sibling=A,C=A);return gt&&Ar(h,P),E}for(A=i(h,A);P<g.length;P++)M=p(A,h,P,g[P],S),M!==null&&(t&&M.alternate!==null&&A.delete(M.key===null?P:M.key),x=s(M,x,P),C===null?E=M:C.sibling=M,C=M);return t&&A.forEach(function(F){return e(h,F)}),gt&&Ar(h,P),E}function y(h,x,g,S){var E=go(g);if(typeof E!="function")throw Error(pe(150));if(g=E.call(g),g==null)throw Error(pe(151));for(var C=E=null,A=x,P=x=0,M=null,T=g.next();A!==null&&!T.done;P++,T=g.next()){A.index>P?(M=A,A=null):M=A.sibling;var F=d(h,A,T.value,S);if(F===null){A===null&&(A=M);break}t&&A&&F.alternate===null&&e(h,A),x=s(F,x,P),C===null?E=F:C.sibling=F,C=F,A=M}if(T.done)return n(h,A),gt&&Ar(h,P),E;if(A===null){for(;!T.done;P++,T=g.next())T=f(h,T.value,S),T!==null&&(x=s(T,x,P),C===null?E=T:C.sibling=T,C=T);return gt&&Ar(h,P),E}for(A=i(h,A);!T.done;P++,T=g.next())T=p(A,h,P,T.value,S),T!==null&&(t&&T.alternate!==null&&A.delete(T.key===null?P:T.key),x=s(T,x,P),C===null?E=T:C.sibling=T,C=T);return t&&A.forEach(function(j){return e(h,j)}),gt&&Ar(h,P),E}function m(h,x,g,S){if(typeof g=="object"&&g!==null&&g.type===bs&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Na:e:{for(var E=g.key,C=x;C!==null;){if(C.key===E){if(E=g.type,E===bs){if(C.tag===7){n(h,C.sibling),x=r(C,g.props.children),x.return=h,h=x;break e}}else if(C.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Gi&&Jf(E)===C.type){n(h,C.sibling),x=r(C,g.props),x.ref=So(h,C,g),x.return=h,h=x;break e}n(h,C);break}else e(h,C);C=C.sibling}g.type===bs?(x=Fr(g.props.children,h.mode,S,g.key),x.return=h,h=x):(S=Dl(g.type,g.key,g.props,null,h.mode,S),S.ref=So(h,x,g),S.return=h,h=S)}return o(h);case Rs:e:{for(C=g.key;x!==null;){if(x.key===C)if(x.tag===4&&x.stateNode.containerInfo===g.containerInfo&&x.stateNode.implementation===g.implementation){n(h,x.sibling),x=r(x,g.children||[]),x.return=h,h=x;break e}else{n(h,x);break}else e(h,x);x=x.sibling}x=uu(g,h.mode,S),x.return=h,h=x}return o(h);case Gi:return C=g._init,m(h,x,C(g._payload),S)}if(Po(g))return v(h,x,g,S);if(go(g))return y(h,x,g,S);Va(h,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,x!==null&&x.tag===6?(n(h,x.sibling),x=r(x,g),x.return=h,h=x):(n(h,x),x=cu(g,h.mode,S),x.return=h,h=x),o(h)):n(h,x)}return m}var eo=Cg(!0),Rg=Cg(!1),ql=fr(null),Kl=null,Os=null,wd=null;function Td(){wd=Os=Kl=null}function Ad(t){var e=ql.current;pt(ql),t._currentValue=e}function wh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Xs(t,e){Kl=t,wd=Os=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(vn=!0),t.firstContext=null)}function Wn(t){var e=t._currentValue;if(wd!==t)if(t={context:t,memoizedValue:e,next:null},Os===null){if(Kl===null)throw Error(pe(308));Os=t,Kl.dependencies={lanes:0,firstContext:t}}else Os=Os.next=t;return e}var Ir=null;function Cd(t){Ir===null?Ir=[t]:Ir.push(t)}function bg(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Cd(e)):(n.next=r.next,r.next=n),e.interleaved=n,Pi(t,i)}function Pi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Vi=!1;function Rd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Pg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ci(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function nr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,rt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Pi(t,n)}return r=i.interleaved,r===null?(e.next=e,Cd(i)):(e.next=r.next,r.next=e),i.interleaved=e,Pi(t,n)}function Cl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,fd(t,n)}}function Qf(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Zl(t,e,n,i){var r=t.updateQueue;Vi=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,u=c=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,y=a;switch(d=e,p=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){f=v.call(p,f,d);break e}f=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,d=typeof v=="function"?v.call(p,f,d):v,d==null)break e;f=Tt({},f,d);break e;case 2:Vi=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(1);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);jr|=o,t.lanes=o,t.memoizedState=f}}function ep(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(pe(191,r));r.call(i)}}}var Ca={},pi=fr(Ca),ca=fr(Ca),ua=fr(Ca);function kr(t){if(t===Ca)throw Error(pe(174));return t}function bd(t,e){switch(ut(ua,e),ut(ca,t),ut(pi,Ca),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:rh(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=rh(e,t)}pt(pi),ut(pi,e)}function to(){pt(pi),pt(ca),pt(ua)}function Lg(t){kr(ua.current);var e=kr(pi.current),n=rh(e,t.type);e!==n&&(ut(ca,t),ut(pi,n))}function Pd(t){ca.current===t&&(pt(pi),pt(ca))}var St=fr(0);function Jl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var iu=[];function Ld(){for(var t=0;t<iu.length;t++)iu[t]._workInProgressVersionPrimary=null;iu.length=0}var Rl=Di.ReactCurrentDispatcher,ru=Di.ReactCurrentBatchConfig,Wr=0,wt=null,It=null,Gt=null,Ql=!1,Bo=!1,ha=0,Sy=0;function Kt(){throw Error(pe(321))}function Nd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!si(t[n],e[n]))return!1;return!0}function Dd(t,e,n,i,r,s){if(Wr=s,wt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Rl.current=t===null||t.memoizedState===null?Ty:Ay,t=n(i,r),Bo){s=0;do{if(Bo=!1,ha=0,25<=s)throw Error(pe(301));s+=1,Gt=It=null,e.updateQueue=null,Rl.current=Cy,t=n(i,r)}while(Bo)}if(Rl.current=ec,e=It!==null&&It.next!==null,Wr=0,Gt=It=wt=null,Ql=!1,e)throw Error(pe(300));return t}function Ud(){var t=ha!==0;return ha=0,t}function ci(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?wt.memoizedState=Gt=t:Gt=Gt.next=t,Gt}function jn(){if(It===null){var t=wt.alternate;t=t!==null?t.memoizedState:null}else t=It.next;var e=Gt===null?wt.memoizedState:Gt.next;if(e!==null)Gt=e,It=t;else{if(t===null)throw Error(pe(310));It=t,t={memoizedState:It.memoizedState,baseState:It.baseState,baseQueue:It.baseQueue,queue:It.queue,next:null},Gt===null?wt.memoizedState=Gt=t:Gt=Gt.next=t}return Gt}function da(t,e){return typeof e=="function"?e(t):e}function su(t){var e=jn(),n=e.queue;if(n===null)throw Error(pe(311));n.lastRenderedReducer=t;var i=It,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Wr&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,wt.lanes|=u,jr|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,si(i,e.memoizedState)||(vn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,wt.lanes|=s,jr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function ou(t){var e=jn(),n=e.queue;if(n===null)throw Error(pe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);si(s,e.memoizedState)||(vn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Ng(){}function Dg(t,e){var n=wt,i=jn(),r=e(),s=!si(i.memoizedState,r);if(s&&(i.memoizedState=r,vn=!0),i=i.queue,Id(kg.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Gt!==null&&Gt.memoizedState.tag&1){if(n.flags|=2048,fa(9,Ig.bind(null,n,i,r,e),void 0,null),Vt===null)throw Error(pe(349));Wr&30||Ug(n,e,r)}return r}function Ug(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=wt.updateQueue,e===null?(e={lastEffect:null,stores:null},wt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Ig(t,e,n,i){e.value=n,e.getSnapshot=i,Og(e)&&Fg(t)}function kg(t,e,n){return n(function(){Og(e)&&Fg(t)})}function Og(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!si(t,n)}catch{return!0}}function Fg(t){var e=Pi(t,1);e!==null&&ii(e,t,1,-1)}function tp(t){var e=ci();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},e.queue=t,t=t.dispatch=wy.bind(null,wt,t),[e.memoizedState,t]}function fa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=wt.updateQueue,e===null?(e={lastEffect:null,stores:null},wt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function zg(){return jn().memoizedState}function bl(t,e,n,i){var r=ci();wt.flags|=t,r.memoizedState=fa(1|e,n,void 0,i===void 0?null:i)}function Ec(t,e,n,i){var r=jn();i=i===void 0?null:i;var s=void 0;if(It!==null){var o=It.memoizedState;if(s=o.destroy,i!==null&&Nd(i,o.deps)){r.memoizedState=fa(e,n,s,i);return}}wt.flags|=t,r.memoizedState=fa(1|e,n,s,i)}function np(t,e){return bl(8390656,8,t,e)}function Id(t,e){return Ec(2048,8,t,e)}function Bg(t,e){return Ec(4,2,t,e)}function Hg(t,e){return Ec(4,4,t,e)}function Gg(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Vg(t,e,n){return n=n!=null?n.concat([t]):null,Ec(4,4,Gg.bind(null,e,t),n)}function kd(){}function Wg(t,e){var n=jn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Nd(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function jg(t,e){var n=jn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Nd(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Xg(t,e,n){return Wr&21?(si(n,e)||(n=Z0(),wt.lanes|=n,jr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,vn=!0),t.memoizedState=n)}function My(t,e){var n=lt;lt=n!==0&&4>n?n:4,t(!0);var i=ru.transition;ru.transition={};try{t(!1),e()}finally{lt=n,ru.transition=i}}function Yg(){return jn().memoizedState}function Ey(t,e,n){var i=rr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},$g(t))qg(e,n);else if(n=bg(t,e,n,i),n!==null){var r=un();ii(n,t,i,r),Kg(n,e,i)}}function wy(t,e,n){var i=rr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if($g(t))qg(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,si(a,o)){var l=e.interleaved;l===null?(r.next=r,Cd(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=bg(t,e,r,i),n!==null&&(r=un(),ii(n,t,i,r),Kg(n,e,i))}}function $g(t){var e=t.alternate;return t===wt||e!==null&&e===wt}function qg(t,e){Bo=Ql=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Kg(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,fd(t,n)}}var ec={readContext:Wn,useCallback:Kt,useContext:Kt,useEffect:Kt,useImperativeHandle:Kt,useInsertionEffect:Kt,useLayoutEffect:Kt,useMemo:Kt,useReducer:Kt,useRef:Kt,useState:Kt,useDebugValue:Kt,useDeferredValue:Kt,useTransition:Kt,useMutableSource:Kt,useSyncExternalStore:Kt,useId:Kt,unstable_isNewReconciler:!1},Ty={readContext:Wn,useCallback:function(t,e){return ci().memoizedState=[t,e===void 0?null:e],t},useContext:Wn,useEffect:np,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,bl(4194308,4,Gg.bind(null,e,t),n)},useLayoutEffect:function(t,e){return bl(4194308,4,t,e)},useInsertionEffect:function(t,e){return bl(4,2,t,e)},useMemo:function(t,e){var n=ci();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ci();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=Ey.bind(null,wt,t),[i.memoizedState,t]},useRef:function(t){var e=ci();return t={current:t},e.memoizedState=t},useState:tp,useDebugValue:kd,useDeferredValue:function(t){return ci().memoizedState=t},useTransition:function(){var t=tp(!1),e=t[0];return t=My.bind(null,t[1]),ci().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=wt,r=ci();if(gt){if(n===void 0)throw Error(pe(407));n=n()}else{if(n=e(),Vt===null)throw Error(pe(349));Wr&30||Ug(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,np(kg.bind(null,i,s,t),[t]),i.flags|=2048,fa(9,Ig.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ci(),e=Vt.identifierPrefix;if(gt){var n=Ti,i=wi;n=(i&~(1<<32-ni(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ha++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Sy++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Ay={readContext:Wn,useCallback:Wg,useContext:Wn,useEffect:Id,useImperativeHandle:Vg,useInsertionEffect:Bg,useLayoutEffect:Hg,useMemo:jg,useReducer:su,useRef:zg,useState:function(){return su(da)},useDebugValue:kd,useDeferredValue:function(t){var e=jn();return Xg(e,It.memoizedState,t)},useTransition:function(){var t=su(da)[0],e=jn().memoizedState;return[t,e]},useMutableSource:Ng,useSyncExternalStore:Dg,useId:Yg,unstable_isNewReconciler:!1},Cy={readContext:Wn,useCallback:Wg,useContext:Wn,useEffect:Id,useImperativeHandle:Vg,useInsertionEffect:Bg,useLayoutEffect:Hg,useMemo:jg,useReducer:ou,useRef:zg,useState:function(){return ou(da)},useDebugValue:kd,useDeferredValue:function(t){var e=jn();return It===null?e.memoizedState=t:Xg(e,It.memoizedState,t)},useTransition:function(){var t=ou(da)[0],e=jn().memoizedState;return[t,e]},useMutableSource:Ng,useSyncExternalStore:Dg,useId:Yg,unstable_isNewReconciler:!1};function Kn(t,e){if(t&&t.defaultProps){e=Tt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Th(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Tt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var wc={isMounted:function(t){return(t=t._reactInternals)?Jr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=un(),r=rr(t),s=Ci(i,r);s.payload=e,n!=null&&(s.callback=n),e=nr(t,s,r),e!==null&&(ii(e,t,r,i),Cl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=un(),r=rr(t),s=Ci(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=nr(t,s,r),e!==null&&(ii(e,t,r,i),Cl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=un(),i=rr(t),r=Ci(n,i);r.tag=2,e!=null&&(r.callback=e),e=nr(t,r,i),e!==null&&(ii(e,t,i,n),Cl(e,t,i))}};function ip(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!sa(n,i)||!sa(r,s):!0}function Zg(t,e,n){var i=!1,r=ur,s=e.contextType;return typeof s=="object"&&s!==null?s=Wn(s):(r=_n(e)?Gr:rn.current,i=e.contextTypes,s=(i=i!=null)?Js(t,r):ur),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=wc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function rp(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&wc.enqueueReplaceState(e,e.state,null)}function Ah(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Rd(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Wn(s):(s=_n(e)?Gr:rn.current,r.context=Js(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Th(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&wc.enqueueReplaceState(r,r.state,null),Zl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function no(t,e){try{var n="",i=e;do n+=t_(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function au(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Ch(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Ry=typeof WeakMap=="function"?WeakMap:Map;function Jg(t,e,n){n=Ci(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){nc||(nc=!0,Oh=i),Ch(t,e)},n}function Qg(t,e,n){n=Ci(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Ch(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ch(t,e),typeof i!="function"&&(ir===null?ir=new Set([this]):ir.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function sp(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new Ry;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Gy.bind(null,t,e,n),e.then(t,t))}function op(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function ap(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ci(-1,1),e.tag=2,nr(n,e,1))),n.lanes|=1),t)}var by=Di.ReactCurrentOwner,vn=!1;function ln(t,e,n,i){e.child=t===null?Rg(e,null,n,i):eo(e,t.child,n,i)}function lp(t,e,n,i,r){n=n.render;var s=e.ref;return Xs(e,r),i=Dd(t,e,n,i,s,r),n=Ud(),t!==null&&!vn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Li(t,e,r)):(gt&&n&&Sd(e),e.flags|=1,ln(t,e,i,r),e.child)}function cp(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Wd(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,ev(t,e,s,i,r)):(t=Dl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:sa,n(o,i)&&t.ref===e.ref)return Li(t,e,r)}return e.flags|=1,t=sr(s,i),t.ref=e.ref,t.return=e,e.child=t}function ev(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(sa(s,i)&&t.ref===e.ref)if(vn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(vn=!0);else return e.lanes=t.lanes,Li(t,e,r)}return Rh(t,e,n,i,r)}function tv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ut(zs,Tn),Tn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ut(zs,Tn),Tn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,ut(zs,Tn),Tn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,ut(zs,Tn),Tn|=i;return ln(t,e,r,n),e.child}function nv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Rh(t,e,n,i,r){var s=_n(n)?Gr:rn.current;return s=Js(e,s),Xs(e,r),n=Dd(t,e,n,i,s,r),i=Ud(),t!==null&&!vn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Li(t,e,r)):(gt&&i&&Sd(e),e.flags|=1,ln(t,e,n,r),e.child)}function up(t,e,n,i,r){if(_n(n)){var s=!0;Xl(e)}else s=!1;if(Xs(e,r),e.stateNode===null)Pl(t,e),Zg(e,n,i),Ah(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Wn(c):(c=_n(n)?Gr:rn.current,c=Js(e,c));var u=n.getDerivedStateFromProps,f=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&rp(e,o,i,c),Vi=!1;var d=e.memoizedState;o.state=d,Zl(e,i,o,r),l=e.memoizedState,a!==i||d!==l||xn.current||Vi?(typeof u=="function"&&(Th(e,n,u,i),l=e.memoizedState),(a=Vi||ip(e,n,a,i,d,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Pg(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Kn(e.type,a),o.props=c,f=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Wn(l):(l=_n(n)?Gr:rn.current,l=Js(e,l));var p=n.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||d!==l)&&rp(e,o,i,l),Vi=!1,d=e.memoizedState,o.state=d,Zl(e,i,o,r);var v=e.memoizedState;a!==f||d!==v||xn.current||Vi?(typeof p=="function"&&(Th(e,n,p,i),v=e.memoizedState),(c=Vi||ip(e,n,c,i,d,v,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return bh(t,e,n,i,s,r)}function bh(t,e,n,i,r,s){nv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&qf(e,n,!1),Li(t,e,s);i=e.stateNode,by.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=eo(e,t.child,null,s),e.child=eo(e,null,a,s)):ln(t,e,a,s),e.memoizedState=i.state,r&&qf(e,n,!0),e.child}function iv(t){var e=t.stateNode;e.pendingContext?$f(t,e.pendingContext,e.pendingContext!==e.context):e.context&&$f(t,e.context,!1),bd(t,e.containerInfo)}function hp(t,e,n,i,r){return Qs(),Ed(r),e.flags|=256,ln(t,e,n,i),e.child}var Ph={dehydrated:null,treeContext:null,retryLane:0};function Lh(t){return{baseLanes:t,cachePool:null,transitions:null}}function rv(t,e,n){var i=e.pendingProps,r=St.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),ut(St,r&1),t===null)return Eh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Cc(o,i,0,null),t=Fr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Lh(n),e.memoizedState=Ph,t):Od(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return Py(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=sr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=sr(a,s):(s=Fr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Lh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Ph,i}return s=t.child,t=s.sibling,i=sr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Od(t,e){return e=Cc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Wa(t,e,n,i){return i!==null&&Ed(i),eo(e,t.child,null,n),t=Od(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Py(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=au(Error(pe(422))),Wa(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Cc({mode:"visible",children:i.children},r,0,null),s=Fr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&eo(e,t.child,null,o),e.child.memoizedState=Lh(o),e.memoizedState=Ph,s);if(!(e.mode&1))return Wa(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(pe(419)),i=au(s,i,void 0),Wa(t,e,o,i)}if(a=(o&t.childLanes)!==0,vn||a){if(i=Vt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Pi(t,r),ii(i,t,r,-1))}return Vd(),i=au(Error(pe(421))),Wa(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=Vy.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Cn=tr(r.nextSibling),Rn=e,gt=!0,Jn=null,t!==null&&(Fn[zn++]=wi,Fn[zn++]=Ti,Fn[zn++]=Vr,wi=t.id,Ti=t.overflow,Vr=e),e=Od(e,i.children),e.flags|=4096,e)}function dp(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),wh(t.return,e,n)}function lu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function sv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(ln(t,e,i.children,n),i=St.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&dp(t,n,e);else if(t.tag===19)dp(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(ut(St,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Jl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),lu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Jl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}lu(e,!0,n,null,s);break;case"together":lu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Pl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Li(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),jr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(pe(153));if(e.child!==null){for(t=e.child,n=sr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=sr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Ly(t,e,n){switch(e.tag){case 3:iv(e),Qs();break;case 5:Lg(e);break;case 1:_n(e.type)&&Xl(e);break;case 4:bd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;ut(ql,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(ut(St,St.current&1),e.flags|=128,null):n&e.child.childLanes?rv(t,e,n):(ut(St,St.current&1),t=Li(t,e,n),t!==null?t.sibling:null);ut(St,St.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return sv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ut(St,St.current),i)break;return null;case 22:case 23:return e.lanes=0,tv(t,e,n)}return Li(t,e,n)}var ov,Nh,av,lv;ov=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Nh=function(){};av=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,kr(pi.current);var s=null;switch(n){case"input":r=eh(t,r),i=eh(t,i),s=[];break;case"select":r=Tt({},r,{value:void 0}),i=Tt({},i,{value:void 0}),s=[];break;case"textarea":r=ih(t,r),i=ih(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Wl)}sh(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Jo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Jo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&dt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};lv=function(t,e,n,i){n!==i&&(e.flags|=4)};function Mo(t,e){if(!gt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Zt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Ny(t,e,n){var i=e.pendingProps;switch(Md(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Zt(e),null;case 1:return _n(e.type)&&jl(),Zt(e),null;case 3:return i=e.stateNode,to(),pt(xn),pt(rn),Ld(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ga(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Jn!==null&&(Bh(Jn),Jn=null))),Nh(t,e),Zt(e),null;case 5:Pd(e);var r=kr(ua.current);if(n=e.type,t!==null&&e.stateNode!=null)av(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(pe(166));return Zt(e),null}if(t=kr(pi.current),Ga(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[hi]=e,i[la]=s,t=(e.mode&1)!==0,n){case"dialog":dt("cancel",i),dt("close",i);break;case"iframe":case"object":case"embed":dt("load",i);break;case"video":case"audio":for(r=0;r<No.length;r++)dt(No[r],i);break;case"source":dt("error",i);break;case"img":case"image":case"link":dt("error",i),dt("load",i);break;case"details":dt("toggle",i);break;case"input":Sf(i,s),dt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},dt("invalid",i);break;case"textarea":Ef(i,s),dt("invalid",i)}sh(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Ha(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Ha(i.textContent,a,t),r=["children",""+a]):Jo.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&dt("scroll",i)}switch(n){case"input":Da(i),Mf(i,s,!0);break;case"textarea":Da(i),wf(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Wl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=k0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[hi]=e,t[la]=i,ov(t,e,!1,!1),e.stateNode=t;e:{switch(o=oh(n,i),n){case"dialog":dt("cancel",t),dt("close",t),r=i;break;case"iframe":case"object":case"embed":dt("load",t),r=i;break;case"video":case"audio":for(r=0;r<No.length;r++)dt(No[r],t);r=i;break;case"source":dt("error",t),r=i;break;case"img":case"image":case"link":dt("error",t),dt("load",t),r=i;break;case"details":dt("toggle",t),r=i;break;case"input":Sf(t,i),r=eh(t,i),dt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Tt({},i,{value:void 0}),dt("invalid",t);break;case"textarea":Ef(t,i),r=ih(t,i),dt("invalid",t);break;default:r=i}sh(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?z0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&O0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Qo(t,l):typeof l=="number"&&Qo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Jo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&dt("scroll",t):l!=null&&ad(t,s,l,o))}switch(n){case"input":Da(t),Mf(t,i,!1);break;case"textarea":Da(t),wf(t);break;case"option":i.value!=null&&t.setAttribute("value",""+cr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Gs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Gs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Wl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Zt(e),null;case 6:if(t&&e.stateNode!=null)lv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(pe(166));if(n=kr(ua.current),kr(pi.current),Ga(e)){if(i=e.stateNode,n=e.memoizedProps,i[hi]=e,(s=i.nodeValue!==n)&&(t=Rn,t!==null))switch(t.tag){case 3:Ha(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ha(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[hi]=e,e.stateNode=i}return Zt(e),null;case 13:if(pt(St),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(gt&&Cn!==null&&e.mode&1&&!(e.flags&128))Ag(),Qs(),e.flags|=98560,s=!1;else if(s=Ga(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(pe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(pe(317));s[hi]=e}else Qs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Zt(e),s=!1}else Jn!==null&&(Bh(Jn),Jn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||St.current&1?Ot===0&&(Ot=3):Vd())),e.updateQueue!==null&&(e.flags|=4),Zt(e),null);case 4:return to(),Nh(t,e),t===null&&oa(e.stateNode.containerInfo),Zt(e),null;case 10:return Ad(e.type._context),Zt(e),null;case 17:return _n(e.type)&&jl(),Zt(e),null;case 19:if(pt(St),s=e.memoizedState,s===null)return Zt(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Mo(s,!1);else{if(Ot!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Jl(t),o!==null){for(e.flags|=128,Mo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ut(St,St.current&1|2),e.child}t=t.sibling}s.tail!==null&&Lt()>io&&(e.flags|=128,i=!0,Mo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Jl(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Mo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!gt)return Zt(e),null}else 2*Lt()-s.renderingStartTime>io&&n!==1073741824&&(e.flags|=128,i=!0,Mo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Lt(),e.sibling=null,n=St.current,ut(St,i?n&1|2:n&1),e):(Zt(e),null);case 22:case 23:return Gd(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Tn&1073741824&&(Zt(e),e.subtreeFlags&6&&(e.flags|=8192)):Zt(e),null;case 24:return null;case 25:return null}throw Error(pe(156,e.tag))}function Dy(t,e){switch(Md(e),e.tag){case 1:return _n(e.type)&&jl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return to(),pt(xn),pt(rn),Ld(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Pd(e),null;case 13:if(pt(St),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(pe(340));Qs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return pt(St),null;case 4:return to(),null;case 10:return Ad(e.type._context),null;case 22:case 23:return Gd(),null;case 24:return null;default:return null}}var ja=!1,nn=!1,Uy=typeof WeakSet=="function"?WeakSet:Set,Ce=null;function Fs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Ct(t,e,i)}else n.current=null}function Dh(t,e,n){try{n()}catch(i){Ct(t,e,i)}}var fp=!1;function Iy(t,e){if(gh=Hl,t=fg(),yd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,f=t,d=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)d=f,f=p;for(;;){if(f===t)break t;if(d===n&&++c===r&&(a=o),d===s&&++u===i&&(l=o),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(vh={focusedElem:t,selectionRange:n},Hl=!1,Ce=e;Ce!==null;)if(e=Ce,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ce=t;else for(;Ce!==null;){e=Ce;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,m=v.memoizedState,h=e.stateNode,x=h.getSnapshotBeforeUpdate(e.elementType===e.type?y:Kn(e.type,y),m);h.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var g=e.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(pe(163))}}catch(S){Ct(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Ce=t;break}Ce=e.return}return v=fp,fp=!1,v}function Ho(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Dh(e,n,s)}r=r.next}while(r!==i)}}function Tc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Uh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function cv(t){var e=t.alternate;e!==null&&(t.alternate=null,cv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[hi],delete e[la],delete e[yh],delete e[vy],delete e[xy])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function uv(t){return t.tag===5||t.tag===3||t.tag===4}function pp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||uv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ih(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Wl));else if(i!==4&&(t=t.child,t!==null))for(Ih(t,e,n),t=t.sibling;t!==null;)Ih(t,e,n),t=t.sibling}function kh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(kh(t,e,n),t=t.sibling;t!==null;)kh(t,e,n),t=t.sibling}var jt=null,Zn=!1;function Ii(t,e,n){for(n=n.child;n!==null;)hv(t,e,n),n=n.sibling}function hv(t,e,n){if(fi&&typeof fi.onCommitFiberUnmount=="function")try{fi.onCommitFiberUnmount(vc,n)}catch{}switch(n.tag){case 5:nn||Fs(n,e);case 6:var i=jt,r=Zn;jt=null,Ii(t,e,n),jt=i,Zn=r,jt!==null&&(Zn?(t=jt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):jt.removeChild(n.stateNode));break;case 18:jt!==null&&(Zn?(t=jt,n=n.stateNode,t.nodeType===8?tu(t.parentNode,n):t.nodeType===1&&tu(t,n),ia(t)):tu(jt,n.stateNode));break;case 4:i=jt,r=Zn,jt=n.stateNode.containerInfo,Zn=!0,Ii(t,e,n),jt=i,Zn=r;break;case 0:case 11:case 14:case 15:if(!nn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Dh(n,e,o),r=r.next}while(r!==i)}Ii(t,e,n);break;case 1:if(!nn&&(Fs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Ct(n,e,a)}Ii(t,e,n);break;case 21:Ii(t,e,n);break;case 22:n.mode&1?(nn=(i=nn)||n.memoizedState!==null,Ii(t,e,n),nn=i):Ii(t,e,n);break;default:Ii(t,e,n)}}function mp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Uy),e.forEach(function(i){var r=Wy.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Xn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:jt=a.stateNode,Zn=!1;break e;case 3:jt=a.stateNode.containerInfo,Zn=!0;break e;case 4:jt=a.stateNode.containerInfo,Zn=!0;break e}a=a.return}if(jt===null)throw Error(pe(160));hv(s,o,r),jt=null,Zn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Ct(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)dv(e,t),e=e.sibling}function dv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Xn(e,t),ai(t),i&4){try{Ho(3,t,t.return),Tc(3,t)}catch(y){Ct(t,t.return,y)}try{Ho(5,t,t.return)}catch(y){Ct(t,t.return,y)}}break;case 1:Xn(e,t),ai(t),i&512&&n!==null&&Fs(n,n.return);break;case 5:if(Xn(e,t),ai(t),i&512&&n!==null&&Fs(n,n.return),t.flags&32){var r=t.stateNode;try{Qo(r,"")}catch(y){Ct(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&U0(r,s),oh(a,o);var c=oh(a,s);for(o=0;o<l.length;o+=2){var u=l[o],f=l[o+1];u==="style"?z0(r,f):u==="dangerouslySetInnerHTML"?O0(r,f):u==="children"?Qo(r,f):ad(r,u,f,c)}switch(a){case"input":th(r,s);break;case"textarea":I0(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Gs(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?Gs(r,!!s.multiple,s.defaultValue,!0):Gs(r,!!s.multiple,s.multiple?[]:"",!1))}r[la]=s}catch(y){Ct(t,t.return,y)}}break;case 6:if(Xn(e,t),ai(t),i&4){if(t.stateNode===null)throw Error(pe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Ct(t,t.return,y)}}break;case 3:if(Xn(e,t),ai(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ia(e.containerInfo)}catch(y){Ct(t,t.return,y)}break;case 4:Xn(e,t),ai(t);break;case 13:Xn(e,t),ai(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Bd=Lt())),i&4&&mp(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(nn=(c=nn)||u,Xn(e,t),nn=c):Xn(e,t),ai(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(Ce=t,u=t.child;u!==null;){for(f=Ce=u;Ce!==null;){switch(d=Ce,p=d.child,d.tag){case 0:case 11:case 14:case 15:Ho(4,d,d.return);break;case 1:Fs(d,d.return);var v=d.stateNode;if(typeof v.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(y){Ct(i,n,y)}}break;case 5:Fs(d,d.return);break;case 22:if(d.memoizedState!==null){vp(f);continue}}p!==null?(p.return=d,Ce=p):vp(f)}u=u.sibling}e:for(u=null,f=t;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=F0("display",o))}catch(y){Ct(t,t.return,y)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(y){Ct(t,t.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Xn(e,t),ai(t),i&4&&mp(t);break;case 21:break;default:Xn(e,t),ai(t)}}function ai(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(uv(n)){var i=n;break e}n=n.return}throw Error(pe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Qo(r,""),i.flags&=-33);var s=pp(t);kh(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=pp(t);Ih(t,a,o);break;default:throw Error(pe(161))}}catch(l){Ct(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function ky(t,e,n){Ce=t,fv(t)}function fv(t,e,n){for(var i=(t.mode&1)!==0;Ce!==null;){var r=Ce,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||ja;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||nn;a=ja;var c=nn;if(ja=o,(nn=l)&&!c)for(Ce=r;Ce!==null;)o=Ce,l=o.child,o.tag===22&&o.memoizedState!==null?xp(r):l!==null?(l.return=o,Ce=l):xp(r);for(;s!==null;)Ce=s,fv(s),s=s.sibling;Ce=r,ja=a,nn=c}gp(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ce=s):gp(t)}}function gp(t){for(;Ce!==null;){var e=Ce;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:nn||Tc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!nn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Kn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&ep(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}ep(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&ia(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(pe(163))}nn||e.flags&512&&Uh(e)}catch(d){Ct(e,e.return,d)}}if(e===t){Ce=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ce=n;break}Ce=e.return}}function vp(t){for(;Ce!==null;){var e=Ce;if(e===t){Ce=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ce=n;break}Ce=e.return}}function xp(t){for(;Ce!==null;){var e=Ce;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Tc(4,e)}catch(l){Ct(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Ct(e,r,l)}}var s=e.return;try{Uh(e)}catch(l){Ct(e,s,l)}break;case 5:var o=e.return;try{Uh(e)}catch(l){Ct(e,o,l)}}}catch(l){Ct(e,e.return,l)}if(e===t){Ce=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ce=a;break}Ce=e.return}}var Oy=Math.ceil,tc=Di.ReactCurrentDispatcher,Fd=Di.ReactCurrentOwner,Vn=Di.ReactCurrentBatchConfig,rt=0,Vt=null,Dt=null,Xt=0,Tn=0,zs=fr(0),Ot=0,pa=null,jr=0,Ac=0,zd=0,Go=null,gn=null,Bd=0,io=1/0,Mi=null,nc=!1,Oh=null,ir=null,Xa=!1,qi=null,ic=0,Vo=0,Fh=null,Ll=-1,Nl=0;function un(){return rt&6?Lt():Ll!==-1?Ll:Ll=Lt()}function rr(t){return t.mode&1?rt&2&&Xt!==0?Xt&-Xt:yy.transition!==null?(Nl===0&&(Nl=Z0()),Nl):(t=lt,t!==0||(t=window.event,t=t===void 0?16:rg(t.type)),t):1}function ii(t,e,n,i){if(50<Vo)throw Vo=0,Fh=null,Error(pe(185));wa(t,n,i),(!(rt&2)||t!==Vt)&&(t===Vt&&(!(rt&2)&&(Ac|=n),Ot===4&&Xi(t,Xt)),yn(t,i),n===1&&rt===0&&!(e.mode&1)&&(io=Lt()+500,Mc&&pr()))}function yn(t,e){var n=t.callbackNode;y_(t,e);var i=Bl(t,t===Vt?Xt:0);if(i===0)n!==null&&Cf(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Cf(n),e===1)t.tag===0?_y(_p.bind(null,t)):Eg(_p.bind(null,t)),my(function(){!(rt&6)&&pr()}),n=null;else{switch(J0(i)){case 1:n=dd;break;case 4:n=q0;break;case 16:n=zl;break;case 536870912:n=K0;break;default:n=zl}n=Sv(n,pv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function pv(t,e){if(Ll=-1,Nl=0,rt&6)throw Error(pe(327));var n=t.callbackNode;if(Ys()&&t.callbackNode!==n)return null;var i=Bl(t,t===Vt?Xt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=rc(t,i);else{e=i;var r=rt;rt|=2;var s=gv();(Vt!==t||Xt!==e)&&(Mi=null,io=Lt()+500,Or(t,e));do try{By();break}catch(a){mv(t,a)}while(1);Td(),tc.current=s,rt=r,Dt!==null?e=0:(Vt=null,Xt=0,e=Ot)}if(e!==0){if(e===2&&(r=hh(t),r!==0&&(i=r,e=zh(t,r))),e===1)throw n=pa,Or(t,0),Xi(t,i),yn(t,Lt()),n;if(e===6)Xi(t,i);else{if(r=t.current.alternate,!(i&30)&&!Fy(r)&&(e=rc(t,i),e===2&&(s=hh(t),s!==0&&(i=s,e=zh(t,s))),e===1))throw n=pa,Or(t,0),Xi(t,i),yn(t,Lt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(pe(345));case 2:Cr(t,gn,Mi);break;case 3:if(Xi(t,i),(i&130023424)===i&&(e=Bd+500-Lt(),10<e)){if(Bl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){un(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=_h(Cr.bind(null,t,gn,Mi),e);break}Cr(t,gn,Mi);break;case 4:if(Xi(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-ni(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Lt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Oy(i/1960))-i,10<i){t.timeoutHandle=_h(Cr.bind(null,t,gn,Mi),i);break}Cr(t,gn,Mi);break;case 5:Cr(t,gn,Mi);break;default:throw Error(pe(329))}}}return yn(t,Lt()),t.callbackNode===n?pv.bind(null,t):null}function zh(t,e){var n=Go;return t.current.memoizedState.isDehydrated&&(Or(t,e).flags|=256),t=rc(t,e),t!==2&&(e=gn,gn=n,e!==null&&Bh(e)),t}function Bh(t){gn===null?gn=t:gn.push.apply(gn,t)}function Fy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!si(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xi(t,e){for(e&=~zd,e&=~Ac,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ni(e),i=1<<n;t[n]=-1,e&=~i}}function _p(t){if(rt&6)throw Error(pe(327));Ys();var e=Bl(t,0);if(!(e&1))return yn(t,Lt()),null;var n=rc(t,e);if(t.tag!==0&&n===2){var i=hh(t);i!==0&&(e=i,n=zh(t,i))}if(n===1)throw n=pa,Or(t,0),Xi(t,e),yn(t,Lt()),n;if(n===6)throw Error(pe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Cr(t,gn,Mi),yn(t,Lt()),null}function Hd(t,e){var n=rt;rt|=1;try{return t(e)}finally{rt=n,rt===0&&(io=Lt()+500,Mc&&pr())}}function Xr(t){qi!==null&&qi.tag===0&&!(rt&6)&&Ys();var e=rt;rt|=1;var n=Vn.transition,i=lt;try{if(Vn.transition=null,lt=1,t)return t()}finally{lt=i,Vn.transition=n,rt=e,!(rt&6)&&pr()}}function Gd(){Tn=zs.current,pt(zs)}function Or(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,py(n)),Dt!==null)for(n=Dt.return;n!==null;){var i=n;switch(Md(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&jl();break;case 3:to(),pt(xn),pt(rn),Ld();break;case 5:Pd(i);break;case 4:to();break;case 13:pt(St);break;case 19:pt(St);break;case 10:Ad(i.type._context);break;case 22:case 23:Gd()}n=n.return}if(Vt=t,Dt=t=sr(t.current,null),Xt=Tn=e,Ot=0,pa=null,zd=Ac=jr=0,gn=Go=null,Ir!==null){for(e=0;e<Ir.length;e++)if(n=Ir[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Ir=null}return t}function mv(t,e){do{var n=Dt;try{if(Td(),Rl.current=ec,Ql){for(var i=wt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ql=!1}if(Wr=0,Gt=It=wt=null,Bo=!1,ha=0,Fd.current=null,n===null||n.return===null){Ot=1,pa=e,Dt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Xt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,f=u.tag;if(!(u.mode&1)&&(f===0||f===11||f===15)){var d=u.alternate;d?(u.updateQueue=d.updateQueue,u.memoizedState=d.memoizedState,u.lanes=d.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=op(o);if(p!==null){p.flags&=-257,ap(p,o,a,s,e),p.mode&1&&sp(s,c,e),e=p,l=c;var v=e.updateQueue;if(v===null){var y=new Set;y.add(l),e.updateQueue=y}else v.add(l);break e}else{if(!(e&1)){sp(s,c,e),Vd();break e}l=Error(pe(426))}}else if(gt&&a.mode&1){var m=op(o);if(m!==null){!(m.flags&65536)&&(m.flags|=256),ap(m,o,a,s,e),Ed(no(l,a));break e}}s=l=no(l,a),Ot!==4&&(Ot=2),Go===null?Go=[s]:Go.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=Jg(s,l,e);Qf(s,h);break e;case 1:a=l;var x=s.type,g=s.stateNode;if(!(s.flags&128)&&(typeof x.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(ir===null||!ir.has(g)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=Qg(s,a,e);Qf(s,S);break e}}s=s.return}while(s!==null)}xv(n)}catch(E){e=E,Dt===n&&n!==null&&(Dt=n=n.return);continue}break}while(1)}function gv(){var t=tc.current;return tc.current=ec,t===null?ec:t}function Vd(){(Ot===0||Ot===3||Ot===2)&&(Ot=4),Vt===null||!(jr&268435455)&&!(Ac&268435455)||Xi(Vt,Xt)}function rc(t,e){var n=rt;rt|=2;var i=gv();(Vt!==t||Xt!==e)&&(Mi=null,Or(t,e));do try{zy();break}catch(r){mv(t,r)}while(1);if(Td(),rt=n,tc.current=i,Dt!==null)throw Error(pe(261));return Vt=null,Xt=0,Ot}function zy(){for(;Dt!==null;)vv(Dt)}function By(){for(;Dt!==null&&!h_();)vv(Dt)}function vv(t){var e=yv(t.alternate,t,Tn);t.memoizedProps=t.pendingProps,e===null?xv(t):Dt=e,Fd.current=null}function xv(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Dy(n,e),n!==null){n.flags&=32767,Dt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ot=6,Dt=null;return}}else if(n=Ny(n,e,Tn),n!==null){Dt=n;return}if(e=e.sibling,e!==null){Dt=e;return}Dt=e=t}while(e!==null);Ot===0&&(Ot=5)}function Cr(t,e,n){var i=lt,r=Vn.transition;try{Vn.transition=null,lt=1,Hy(t,e,n,i)}finally{Vn.transition=r,lt=i}return null}function Hy(t,e,n,i){do Ys();while(qi!==null);if(rt&6)throw Error(pe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(pe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(S_(t,s),t===Vt&&(Dt=Vt=null,Xt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Xa||(Xa=!0,Sv(zl,function(){return Ys(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Vn.transition,Vn.transition=null;var o=lt;lt=1;var a=rt;rt|=4,Fd.current=null,Iy(t,n),dv(n,t),ay(vh),Hl=!!gh,vh=gh=null,t.current=n,ky(n),d_(),rt=a,lt=o,Vn.transition=s}else t.current=n;if(Xa&&(Xa=!1,qi=t,ic=r),s=t.pendingLanes,s===0&&(ir=null),m_(n.stateNode),yn(t,Lt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(nc)throw nc=!1,t=Oh,Oh=null,t;return ic&1&&t.tag!==0&&Ys(),s=t.pendingLanes,s&1?t===Fh?Vo++:(Vo=0,Fh=t):Vo=0,pr(),null}function Ys(){if(qi!==null){var t=J0(ic),e=Vn.transition,n=lt;try{if(Vn.transition=null,lt=16>t?16:t,qi===null)var i=!1;else{if(t=qi,qi=null,ic=0,rt&6)throw Error(pe(331));var r=rt;for(rt|=4,Ce=t.current;Ce!==null;){var s=Ce,o=s.child;if(Ce.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ce=c;Ce!==null;){var u=Ce;switch(u.tag){case 0:case 11:case 15:Ho(8,u,s)}var f=u.child;if(f!==null)f.return=u,Ce=f;else for(;Ce!==null;){u=Ce;var d=u.sibling,p=u.return;if(cv(u),u===c){Ce=null;break}if(d!==null){d.return=p,Ce=d;break}Ce=p}}}var v=s.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var m=y.sibling;y.sibling=null,y=m}while(y!==null)}}Ce=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ce=o;else e:for(;Ce!==null;){if(s=Ce,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ho(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Ce=h;break e}Ce=s.return}}var x=t.current;for(Ce=x;Ce!==null;){o=Ce;var g=o.child;if(o.subtreeFlags&2064&&g!==null)g.return=o,Ce=g;else e:for(o=x;Ce!==null;){if(a=Ce,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Tc(9,a)}}catch(E){Ct(a,a.return,E)}if(a===o){Ce=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Ce=S;break e}Ce=a.return}}if(rt=r,pr(),fi&&typeof fi.onPostCommitFiberRoot=="function")try{fi.onPostCommitFiberRoot(vc,t)}catch{}i=!0}return i}finally{lt=n,Vn.transition=e}}return!1}function yp(t,e,n){e=no(n,e),e=Jg(t,e,1),t=nr(t,e,1),e=un(),t!==null&&(wa(t,1,e),yn(t,e))}function Ct(t,e,n){if(t.tag===3)yp(t,t,n);else for(;e!==null;){if(e.tag===3){yp(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ir===null||!ir.has(i))){t=no(n,t),t=Qg(e,t,1),e=nr(e,t,1),t=un(),e!==null&&(wa(e,1,t),yn(e,t));break}}e=e.return}}function Gy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=un(),t.pingedLanes|=t.suspendedLanes&n,Vt===t&&(Xt&n)===n&&(Ot===4||Ot===3&&(Xt&130023424)===Xt&&500>Lt()-Bd?Or(t,0):zd|=n),yn(t,e)}function _v(t,e){e===0&&(t.mode&1?(e=ka,ka<<=1,!(ka&130023424)&&(ka=4194304)):e=1);var n=un();t=Pi(t,e),t!==null&&(wa(t,e,n),yn(t,n))}function Vy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),_v(t,n)}function Wy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(pe(314))}i!==null&&i.delete(e),_v(t,n)}var yv;yv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||xn.current)vn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return vn=!1,Ly(t,e,n);vn=!!(t.flags&131072)}else vn=!1,gt&&e.flags&1048576&&wg(e,$l,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Pl(t,e),t=e.pendingProps;var r=Js(e,rn.current);Xs(e,n),r=Dd(null,e,i,t,r,n);var s=Ud();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,_n(i)?(s=!0,Xl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Rd(e),r.updater=wc,e.stateNode=r,r._reactInternals=e,Ah(e,i,t,n),e=bh(null,e,i,!0,s,n)):(e.tag=0,gt&&s&&Sd(e),ln(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Pl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Xy(i),t=Kn(i,t),r){case 0:e=Rh(null,e,i,t,n);break e;case 1:e=up(null,e,i,t,n);break e;case 11:e=lp(null,e,i,t,n);break e;case 14:e=cp(null,e,i,Kn(i.type,t),n);break e}throw Error(pe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Kn(i,r),Rh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Kn(i,r),up(t,e,i,r,n);case 3:e:{if(iv(e),t===null)throw Error(pe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Pg(t,e),Zl(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=no(Error(pe(423)),e),e=hp(t,e,i,n,r);break e}else if(i!==r){r=no(Error(pe(424)),e),e=hp(t,e,i,n,r);break e}else for(Cn=tr(e.stateNode.containerInfo.firstChild),Rn=e,gt=!0,Jn=null,n=Rg(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Qs(),i===r){e=Li(t,e,n);break e}ln(t,e,i,n)}e=e.child}return e;case 5:return Lg(e),t===null&&Eh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,xh(i,r)?o=null:s!==null&&xh(i,s)&&(e.flags|=32),nv(t,e),ln(t,e,o,n),e.child;case 6:return t===null&&Eh(e),null;case 13:return rv(t,e,n);case 4:return bd(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=eo(e,null,i,n):ln(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Kn(i,r),lp(t,e,i,r,n);case 7:return ln(t,e,e.pendingProps,n),e.child;case 8:return ln(t,e,e.pendingProps.children,n),e.child;case 12:return ln(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,ut(ql,i._currentValue),i._currentValue=o,s!==null)if(si(s.value,o)){if(s.children===r.children&&!xn.current){e=Li(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ci(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),wh(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(pe(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),wh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}ln(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Xs(e,n),r=Wn(r),i=i(r),e.flags|=1,ln(t,e,i,n),e.child;case 14:return i=e.type,r=Kn(i,e.pendingProps),r=Kn(i.type,r),cp(t,e,i,r,n);case 15:return ev(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Kn(i,r),Pl(t,e),e.tag=1,_n(i)?(t=!0,Xl(e)):t=!1,Xs(e,n),Zg(e,i,r),Ah(e,i,r,n),bh(null,e,i,!0,t,n);case 19:return sv(t,e,n);case 22:return tv(t,e,n)}throw Error(pe(156,e.tag))};function Sv(t,e){return $0(t,e)}function jy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(t,e,n,i){return new jy(t,e,n,i)}function Wd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Xy(t){if(typeof t=="function")return Wd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===cd)return 11;if(t===ud)return 14}return 2}function sr(t,e){var n=t.alternate;return n===null?(n=Gn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Dl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Wd(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case bs:return Fr(n.children,r,s,e);case ld:o=8,r|=8;break;case Ku:return t=Gn(12,n,e,r|2),t.elementType=Ku,t.lanes=s,t;case Zu:return t=Gn(13,n,e,r),t.elementType=Zu,t.lanes=s,t;case Ju:return t=Gn(19,n,e,r),t.elementType=Ju,t.lanes=s,t;case L0:return Cc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case b0:o=10;break e;case P0:o=9;break e;case cd:o=11;break e;case ud:o=14;break e;case Gi:o=16,i=null;break e}throw Error(pe(130,t==null?t:typeof t,""))}return e=Gn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Fr(t,e,n,i){return t=Gn(7,t,i,e),t.lanes=n,t}function Cc(t,e,n,i){return t=Gn(22,t,i,e),t.elementType=L0,t.lanes=n,t.stateNode={isHidden:!1},t}function cu(t,e,n){return t=Gn(6,t,null,e),t.lanes=n,t}function uu(t,e,n){return e=Gn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Yy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wc(0),this.expirationTimes=Wc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function jd(t,e,n,i,r,s,o,a,l){return t=new Yy(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Gn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rd(s),t}function $y(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Rs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Mv(t){if(!t)return ur;t=t._reactInternals;e:{if(Jr(t)!==t||t.tag!==1)throw Error(pe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(_n(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(pe(171))}if(t.tag===1){var n=t.type;if(_n(n))return Mg(t,n,e)}return e}function Ev(t,e,n,i,r,s,o,a,l){return t=jd(n,i,!0,t,r,s,o,a,l),t.context=Mv(null),n=t.current,i=un(),r=rr(n),s=Ci(i,r),s.callback=e??null,nr(n,s,r),t.current.lanes=r,wa(t,r,i),yn(t,i),t}function Rc(t,e,n,i){var r=e.current,s=un(),o=rr(r);return n=Mv(n),e.context===null?e.context=n:e.pendingContext=n,e=Ci(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=nr(r,e,o),t!==null&&(ii(t,r,o,s),Cl(t,r,o)),o}function sc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Sp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Xd(t,e){Sp(t,e),(t=t.alternate)&&Sp(t,e)}function qy(){return null}var wv=typeof reportError=="function"?reportError:function(t){console.error(t)};function Yd(t){this._internalRoot=t}bc.prototype.render=Yd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(pe(409));Rc(t,e,null,null)};bc.prototype.unmount=Yd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Xr(function(){Rc(null,t,null,null)}),e[bi]=null}};function bc(t){this._internalRoot=t}bc.prototype.unstable_scheduleHydration=function(t){if(t){var e=tg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ji.length&&e!==0&&e<ji[n].priority;n++);ji.splice(n,0,t),n===0&&ig(t)}};function $d(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Pc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Mp(){}function Ky(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=sc(o);s.call(c)}}var o=Ev(e,i,t,0,null,!1,!1,"",Mp);return t._reactRootContainer=o,t[bi]=o.current,oa(t.nodeType===8?t.parentNode:t),Xr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=sc(l);a.call(c)}}var l=jd(t,0,!1,null,null,!1,!1,"",Mp);return t._reactRootContainer=l,t[bi]=l.current,oa(t.nodeType===8?t.parentNode:t),Xr(function(){Rc(e,l,n,i)}),l}function Lc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=sc(o);a.call(l)}}Rc(e,o,t,r)}else o=Ky(n,e,t,r,i);return sc(o)}Q0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Lo(e.pendingLanes);n!==0&&(fd(e,n|1),yn(e,Lt()),!(rt&6)&&(io=Lt()+500,pr()))}break;case 13:Xr(function(){var i=Pi(t,1);if(i!==null){var r=un();ii(i,t,1,r)}}),Xd(t,1)}};pd=function(t){if(t.tag===13){var e=Pi(t,134217728);if(e!==null){var n=un();ii(e,t,134217728,n)}Xd(t,134217728)}};eg=function(t){if(t.tag===13){var e=rr(t),n=Pi(t,e);if(n!==null){var i=un();ii(n,t,e,i)}Xd(t,e)}};tg=function(){return lt};ng=function(t,e){var n=lt;try{return lt=t,e()}finally{lt=n}};lh=function(t,e,n){switch(e){case"input":if(th(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Sc(i);if(!r)throw Error(pe(90));D0(i),th(i,r)}}}break;case"textarea":I0(t,n);break;case"select":e=n.value,e!=null&&Gs(t,!!n.multiple,e,!1)}};G0=Hd;V0=Xr;var Zy={usingClientEntryPoint:!1,Events:[Aa,Ds,Sc,B0,H0,Hd]},Eo={findFiberByHostInstance:Ur,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Jy={bundleType:Eo.bundleType,version:Eo.version,rendererPackageName:Eo.rendererPackageName,rendererConfig:Eo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Di.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=X0(t),t===null?null:t.stateNode},findFiberByHostInstance:Eo.findFiberByHostInstance||qy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ya=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ya.isDisabled&&Ya.supportsFiber)try{vc=Ya.inject(Jy),fi=Ya}catch{}}Pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Zy;Pn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$d(e))throw Error(pe(200));return $y(t,e,null,n)};Pn.createRoot=function(t,e){if(!$d(t))throw Error(pe(299));var n=!1,i="",r=wv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=jd(t,1,!1,null,null,n,!1,i,r),t[bi]=e.current,oa(t.nodeType===8?t.parentNode:t),new Yd(e)};Pn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(pe(188)):(t=Object.keys(t).join(","),Error(pe(268,t)));return t=X0(e),t=t===null?null:t.stateNode,t};Pn.flushSync=function(t){return Xr(t)};Pn.hydrate=function(t,e,n){if(!Pc(e))throw Error(pe(200));return Lc(null,t,e,!0,n)};Pn.hydrateRoot=function(t,e,n){if(!$d(t))throw Error(pe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=wv;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Ev(e,null,t,1,n??null,r,!1,s,o),t[bi]=e.current,oa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new bc(e)};Pn.render=function(t,e,n){if(!Pc(e))throw Error(pe(200));return Lc(null,t,e,!1,n)};Pn.unmountComponentAtNode=function(t){if(!Pc(t))throw Error(pe(40));return t._reactRootContainer?(Xr(function(){Lc(null,null,t,!1,function(){t._reactRootContainer=null,t[bi]=null})}),!0):!1};Pn.unstable_batchedUpdates=Hd;Pn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Pc(n))throw Error(pe(200));if(t==null||t._reactInternals===void 0)throw Error(pe(38));return Lc(t,e,n,!1,i)};Pn.version="18.3.1-next-f1338f8080-20240426";function Tv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Tv)}catch(t){console.error(t)}}Tv(),T0.exports=Pn;var Qy=T0.exports,Ep=Qy;$u.createRoot=Ep.createRoot,$u.hydrateRoot=Ep.hydrateRoot;/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var e1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),At=(t,e)=>{const n=Pt.forwardRef(({color:i="currentColor",size:r=24,strokeWidth:s=2,absoluteStrokeWidth:o,className:a="",children:l,...c},u)=>Pt.createElement("svg",{ref:u,...e1,width:r,height:r,stroke:i,strokeWidth:o?Number(s)*24/Number(r):s,className:["lucide",`lucide-${t1(t)}`,a].join(" "),...c},[...e.map(([f,d])=>Pt.createElement(f,d)),...Array.isArray(l)?l:[l]]));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=At("Accessibility",[["circle",{cx:"16",cy:"4",r:"1",key:"1grugj"}],["path",{d:"m18 19 1-7-6 1",key:"r0i19z"}],["path",{d:"m5 8 3-3 5.5 3-2.36 3.5",key:"9ptxx2"}],["path",{d:"M4.24 14.5a5 5 0 0 0 6.88 6",key:"10kmtu"}],["path",{d:"M13.76 17.5a5 5 0 0 0-6.88-6",key:"2qq6rc"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=At("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=At("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=At("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=At("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=At("CheckSquare",[["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}],["path",{d:"M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",key:"1jnkn4"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=At("Columns",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["line",{x1:"12",x2:"12",y1:"3",y2:"21",key:"1efggb"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=At("Compass",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76",key:"m9r19z"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l1=At("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=At("Home",[["path",{d:"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"y5dka4"}],["polyline",{points:"9 22 9 12 15 12 15 22",key:"e2us08"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=At("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=At("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=At("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=At("Map",[["polygon",{points:"3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21",key:"ok2ie8"}],["line",{x1:"9",x2:"9",y1:"3",y2:"18",key:"w34qz5"}],["line",{x1:"15",x2:"15",y1:"6",y2:"21",key:"volv9a"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=At("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=At("Pause",[["rect",{width:"4",height:"16",x:"6",y:"4",key:"iffhe4"}],["rect",{width:"4",height:"16",x:"14",y:"4",key:"sjin7j"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=At("Play",[["polygon",{points:"5 3 19 12 5 21 5 3",key:"191637"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=At("Printer",[["polyline",{points:"6 9 6 2 18 2 18 9",key:"1306q4"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["rect",{width:"12",height:"8",x:"6",y:"14",key:"5ipwut"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=At("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=At("Sparkles",[["path",{d:"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z",key:"17u4zn"}],["path",{d:"M5 3v4",key:"bklmnn"}],["path",{d:"M19 17v4",key:"iiml17"}],["path",{d:"M3 5h4",key:"nem4j1"}],["path",{d:"M17 19h4",key:"lbex7p"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=At("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=At("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=At("TrendingDown",[["polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7",key:"1r2t7k"}],["polyline",{points:"16 17 22 17 22 11",key:"11uiuu"}]]);/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qd="158",ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},S1=0,Ap=1,M1=2,Rv=1,bv=2,Si=3,hr=0,Sn=1,di=2,or=0,$s=1,Cp=2,Rp=3,bp=4,E1=5,br=100,w1=101,T1=102,Pp=103,Lp=104,A1=200,C1=201,R1=202,b1=203,Hh=204,Gh=205,P1=206,L1=207,N1=208,D1=209,U1=210,I1=211,k1=212,O1=213,F1=214,z1=0,B1=1,H1=2,oc=3,G1=4,V1=5,W1=6,j1=7,Pv=0,X1=1,Y1=2,ar=0,$1=1,q1=2,K1=3,Lv=4,Z1=5,Nv=300,ro=301,so=302,Vh=303,Wh=304,Nc=306,hn=1e3,ei=1001,jh=1002,cn=1003,Np=1004,hu=1005,Bn=1006,J1=1007,ma=1008,lr=1009,Q1=1010,eS=1011,Kd=1012,Dv=1013,Ki=1014,Zi=1015,ga=1016,Uv=1017,Iv=1018,zr=1020,tS=1021,ti=1023,nS=1024,iS=1025,Br=1026,oo=1027,rS=1028,kv=1029,sS=1030,Ov=1031,Fv=1033,du=33776,fu=33777,pu=33778,mu=33779,Dp=35840,Up=35841,Ip=35842,kp=35843,oS=36196,Op=37492,Fp=37496,zp=37808,Bp=37809,Hp=37810,Gp=37811,Vp=37812,Wp=37813,jp=37814,Xp=37815,Yp=37816,$p=37817,qp=37818,Kp=37819,Zp=37820,Jp=37821,gu=36492,Qp=36494,em=36495,aS=36283,tm=36284,nm=36285,im=36286,zv=3e3,Hr=3001,lS=3200,cS=3201,Bv=0,uS=1,Hn="",Mt="srgb",Ni="srgb-linear",Zd="display-p3",Dc="display-p3-linear",ac="linear",ft="srgb",lc="rec709",cc="p3",us=7680,rm=519,hS=512,dS=513,fS=514,pS=515,mS=516,gS=517,vS=518,xS=519,sm=35044,om="300 es",Xh=1035,Ai=2e3,uc=2001;class Qr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let am=1234567;const Wo=Math.PI/180,va=180/Math.PI;function es(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[t&255]+Jt[t>>8&255]+Jt[t>>16&255]+Jt[t>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[n&63|128]+Jt[n>>8&255]+"-"+Jt[n>>16&255]+Jt[n>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function kt(t,e,n){return Math.max(e,Math.min(n,t))}function Jd(t,e){return(t%e+e)%e}function _S(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function yS(t,e,n){return t!==e?(n-t)/(e-t):0}function jo(t,e,n){return(1-n)*t+n*e}function SS(t,e,n,i){return jo(t,e,1-Math.exp(-n*i))}function MS(t,e=1){return e-Math.abs(Jd(t,e*2)-e)}function ES(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function wS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function TS(t,e){return t+Math.floor(Math.random()*(e-t+1))}function AS(t,e){return t+Math.random()*(e-t)}function CS(t){return t*(.5-Math.random())}function RS(t){t!==void 0&&(am=t);let e=am+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bS(t){return t*Wo}function PS(t){return t*va}function Yh(t){return(t&t-1)===0&&t!==0}function LS(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function hc(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function NS(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),v=o((i-e)/2);switch(r){case"XYX":t.set(a*u,l*f,l*d,a*c);break;case"YZY":t.set(l*d,a*u,l*f,a*c);break;case"ZXZ":t.set(l*f,l*d,a*u,a*c);break;case"XZX":t.set(a*u,l*v,l*p,a*c);break;case"YXY":t.set(l*p,a*u,l*v,a*c);break;case"ZYZ":t.set(l*v,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function As(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function on(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const DS={DEG2RAD:Wo,RAD2DEG:va,generateUUID:es,clamp:kt,euclideanModulo:Jd,mapLinear:_S,inverseLerp:yS,lerp:jo,damp:SS,pingpong:MS,smoothstep:ES,smootherstep:wS,randInt:TS,randFloat:AS,randFloatSpread:CS,seededRandom:RS,degToRad:bS,radToDeg:PS,isPowerOfTwo:Yh,ceilPowerOfTwo:LS,floorPowerOfTwo:hc,setQuaternionFromProperEuler:NS,normalize:on,denormalize:As};class ve{constructor(e=0,n=0){ve.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,n,i,r,s,o,a,l,c){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],v=i[8],y=r[0],m=r[3],h=r[6],x=r[1],g=r[4],S=r[7],E=r[2],C=r[5],A=r[8];return s[0]=o*y+a*x+l*E,s[3]=o*m+a*g+l*C,s[6]=o*h+a*S+l*A,s[1]=c*y+u*x+f*E,s[4]=c*m+u*g+f*C,s[7]=c*h+u*S+f*A,s[2]=d*y+p*x+v*E,s[5]=d*m+p*g+v*C,s[8]=d*h+p*S+v*A,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,v=n*f+i*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=f*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(u*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(vu.makeScale(e,n)),this}rotate(e){return this.premultiply(vu.makeRotation(-e)),this}translate(e,n){return this.premultiply(vu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vu=new nt;function Hv(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function dc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function US(){const t=dc("canvas");return t.style.display="block",t}const lm={};function Xo(t){t in lm||(lm[t]=!0,console.warn(t))}const cm=new nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),um=new nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$a={[Ni]:{transfer:ac,primaries:lc,toReference:t=>t,fromReference:t=>t},[Mt]:{transfer:ft,primaries:lc,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[Dc]:{transfer:ac,primaries:cc,toReference:t=>t.applyMatrix3(um),fromReference:t=>t.applyMatrix3(cm)},[Zd]:{transfer:ft,primaries:cc,toReference:t=>t.convertSRGBToLinear().applyMatrix3(um),fromReference:t=>t.applyMatrix3(cm).convertLinearToSRGB()}},IS=new Set([Ni,Dc]),ct={enabled:!0,_workingColorSpace:Ni,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(t){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!t},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!IS.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=$a[e].toReference,r=$a[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return $a[t].primaries},getTransfer:function(t){return t===Hn?ac:$a[t].transfer}};function qs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function xu(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let hs;class Gv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=dc("canvas")),hs.width=e.width,hs.height=e.height;const i=hs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=hs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=dc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qs(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(qs(n[i]/255)*255):n[i]=qs(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kS=0;class Vv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kS++}),this.uuid=es(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_u(r[o].image)):s.push(_u(r[o]))}else s=_u(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function _u(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Gv.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let OS=0;class Mn extends Qr{constructor(e=Mn.DEFAULT_IMAGE,n=Mn.DEFAULT_MAPPING,i=ei,r=ei,s=Bn,o=ma,a=ti,l=lr,c=Mn.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OS++}),this.uuid=es(),this.name="",this.source=new Vv(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Xo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Hr?Mt:Hn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case jh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case jh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Xo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Mt?Hr:zv}set encoding(e){Xo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Hr?Mt:Hn}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Nv;Mn.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,n=0,i=0,r=1){vt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],v=l[9],y=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const g=(c+1)/2,S=(p+1)/2,E=(h+1)/2,C=(u+d)/4,A=(f+y)/4,P=(v+m)/4;return g>S&&g>E?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=C/i,s=A/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=C/r,s=P/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=A/s,r=P/s),this.set(i,r,s,n),this}let x=Math.sqrt((m-v)*(m-v)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(f-y)/x,this.z=(d-u)/x,this.w=Math.acos((c+p+h-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class FS extends Qr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new vt(0,0,e,n),this.scissorTest=!1,this.viewport=new vt(0,0,e,n);const r={width:e,height:n,depth:1};i.encoding!==void 0&&(Xo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Hr?Mt:Hn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Mn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Vv(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yr extends FS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Wv extends Mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zS extends Mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $r{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],v=s[o+2],y=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=p,e[n+2]=v,e[n+3]=y;return}if(f!==y||l!==d||c!==p||u!==v){let m=1-a;const h=l*d+c*p+u*v+f*y,x=h>=0?1:-1,g=1-h*h;if(g>Number.EPSILON){const E=Math.sqrt(g),C=Math.atan2(E,h*x);m=Math.sin(m*C)/E,a=Math.sin(a*C)/E}const S=a*x;if(l=l*m+d*S,c=c*m+p*S,u=u*m+v*S,f=f*m+y*S,m===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=E,c*=E,u*=E,f*=E}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],p=s[o+2],v=s[o+3];return e[n]=a*v+u*f+l*p-c*d,e[n+1]=l*v+u*d+c*f-a*p,e[n+2]=c*v+u*p+a*d-l*f,e[n+3]=u*v-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"YXZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"ZXY":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"ZYX":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"YZX":this._x=d*u*f+c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f-d*p*v;break;case"XZY":this._x=d*u*f-c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],f=n[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-n)*u)/c,d=Math.sin(n*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,n=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(hm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(hm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yu.copy(this).projectOnVector(e),this.sub(yu)}reflect(e){return this.sub(yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yu=new U,hm=new $r;class Ra{constructor(e=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Yn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Yn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Yn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(s,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qa.copy(i.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Ka.subVectors(this.max,wo),ds.subVectors(e.a,wo),fs.subVectors(e.b,wo),ps.subVectors(e.c,wo),ki.subVectors(fs,ds),Oi.subVectors(ps,fs),Mr.subVectors(ds,ps);let n=[0,-ki.z,ki.y,0,-Oi.z,Oi.y,0,-Mr.z,Mr.y,ki.z,0,-ki.x,Oi.z,0,-Oi.x,Mr.z,0,-Mr.x,-ki.y,ki.x,0,-Oi.y,Oi.x,0,-Mr.y,Mr.x,0];return!Su(n,ds,fs,ps,Ka)||(n=[1,0,0,0,1,0,0,0,1],!Su(n,ds,fs,ps,Ka))?!1:(Za.crossVectors(ki,Oi),n=[Za.x,Za.y,Za.z],Su(n,ds,fs,ps,Ka))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gi=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,qa=new Ra,ds=new U,fs=new U,ps=new U,ki=new U,Oi=new U,Mr=new U,wo=new U,Ka=new U,Za=new U,Er=new U;function Su(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Er.fromArray(t,s);const a=r.x*Math.abs(Er.x)+r.y*Math.abs(Er.y)+r.z*Math.abs(Er.z),l=e.dot(Er),c=n.dot(Er),u=i.dot(Er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const BS=new Ra,To=new U,Mu=new U;class Uc{constructor(e=new U,n=-1){this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):BS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);const n=To.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(To,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Mu)),this.expandByPoint(To.copy(e.center).sub(Mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new U,Eu=new U,Ja=new U,Fi=new U,wu=new U,Qa=new U,Tu=new U;class Qd{constructor(e=new U,n=new U(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=vi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,n),vi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Eu.copy(e).add(n).multiplyScalar(.5),Ja.copy(n).sub(e).normalize(),Fi.copy(this.origin).sub(Eu);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ja),a=Fi.dot(this.direction),l=-Fi.dot(Ja),c=Fi.lengthSq(),u=Math.abs(1-o*o);let f,d,p,v;if(u>0)if(f=o*l-a,d=o*a-l,v=s*u,f>=0)if(d>=-v)if(d<=v){const y=1/u;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Eu).addScaledVector(Ja,d),p}intersectSphere(e,n){vi.subVectors(e.center,this.origin);const i=vi.dot(this.direction),r=vi.dot(vi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,n,i,r,s){wu.subVectors(n,e),Qa.subVectors(i,e),Tu.crossVectors(wu,Qa);let o=this.direction.dot(Tu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);const l=a*this.direction.dot(Qa.crossVectors(Fi,Qa));if(l<0)return null;const c=a*this.direction.dot(wu.cross(Fi));if(c<0||l+c>o)return null;const u=-a*Fi.dot(Tu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rt{constructor(e,n,i,r,s,o,a,l,c,u,f,d,p,v,y,m){Rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,f,d,p,v,y,m)}set(e,n,i,r,s,o,a,l,c,u,f,d,p,v,y,m){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=v,h[11]=y,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/ms.setFromMatrixColumn(e,0).length(),s=1/ms.setFromMatrixColumn(e,1).length(),o=1/ms.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*f,v=a*u,y=a*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=p+v*c,n[5]=d-y*c,n[9]=-a*l,n[2]=y-d*c,n[6]=v+p*c,n[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*f,v=c*u,y=c*f;n[0]=d+y*a,n[4]=v*a-p,n[8]=o*c,n[1]=o*f,n[5]=o*u,n[9]=-a,n[2]=p*a-v,n[6]=y+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*f,v=c*u,y=c*f;n[0]=d-y*a,n[4]=-o*f,n[8]=v+p*a,n[1]=p+v*a,n[5]=o*u,n[9]=y-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*f,v=a*u,y=a*f;n[0]=l*u,n[4]=v*c-p,n[8]=d*c+y,n[1]=l*f,n[5]=y*c+d,n[9]=p*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,v=a*l,y=a*c;n[0]=l*u,n[4]=y-d*f,n[8]=v*f+p,n[1]=f,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*f+v,n[10]=d-y*f}else if(e.order==="XZY"){const d=o*l,p=o*c,v=a*l,y=a*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=d*f+y,n[5]=o*u,n[9]=p*f-v,n[2]=v*f-p,n[6]=a*u,n[10]=y*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HS,e,GS)}lookAt(e,n,i){const r=this.elements;return En.subVectors(e,n),En.lengthSq()===0&&(En.z=1),En.normalize(),zi.crossVectors(i,En),zi.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),zi.crossVectors(i,En)),zi.normalize(),el.crossVectors(En,zi),r[0]=zi.x,r[4]=el.x,r[8]=En.x,r[1]=zi.y,r[5]=el.y,r[9]=En.y,r[2]=zi.z,r[6]=el.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],v=i[2],y=i[6],m=i[10],h=i[14],x=i[3],g=i[7],S=i[11],E=i[15],C=r[0],A=r[4],P=r[8],M=r[12],T=r[1],F=r[5],j=r[9],te=r[13],D=r[2],V=r[6],X=r[10],q=r[14],z=r[3],H=r[7],G=r[11],I=r[15];return s[0]=o*C+a*T+l*D+c*z,s[4]=o*A+a*F+l*V+c*H,s[8]=o*P+a*j+l*X+c*G,s[12]=o*M+a*te+l*q+c*I,s[1]=u*C+f*T+d*D+p*z,s[5]=u*A+f*F+d*V+p*H,s[9]=u*P+f*j+d*X+p*G,s[13]=u*M+f*te+d*q+p*I,s[2]=v*C+y*T+m*D+h*z,s[6]=v*A+y*F+m*V+h*H,s[10]=v*P+y*j+m*X+h*G,s[14]=v*M+y*te+m*q+h*I,s[3]=x*C+g*T+S*D+E*z,s[7]=x*A+g*F+S*V+E*H,s[11]=x*P+g*j+S*X+E*G,s[15]=x*M+g*te+S*q+E*I,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],v=e[3],y=e[7],m=e[11],h=e[15];return v*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+y*(+n*l*p-n*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+n*c*f-n*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+h*(-r*a*u-n*l*f+n*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],v=e[12],y=e[13],m=e[14],h=e[15],x=f*m*c-y*d*c+y*l*p-a*m*p-f*l*h+a*d*h,g=v*d*c-u*m*c-v*l*p+o*m*p+u*l*h-o*d*h,S=u*y*c-v*f*c+v*a*p-o*y*p-u*a*h+o*f*h,E=v*f*l-u*y*l-v*a*d+o*y*d+u*a*m-o*f*m,C=n*x+i*g+r*S+s*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=x*A,e[1]=(y*d*s-f*m*s-y*r*p+i*m*p+f*r*h-i*d*h)*A,e[2]=(a*m*s-y*l*s+y*r*c-i*m*c-a*r*h+i*l*h)*A,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*A,e[4]=g*A,e[5]=(u*m*s-v*d*s+v*r*p-n*m*p-u*r*h+n*d*h)*A,e[6]=(v*l*s-o*m*s-v*r*c+n*m*c+o*r*h-n*l*h)*A,e[7]=(o*d*s-u*l*s+u*r*c-n*d*c-o*r*p+n*l*p)*A,e[8]=S*A,e[9]=(v*f*s-u*y*s-v*i*p+n*y*p+u*i*h-n*f*h)*A,e[10]=(o*y*s-v*a*s+v*i*c-n*y*c-o*i*h+n*a*h)*A,e[11]=(u*a*s-o*f*s-u*i*c+n*f*c+o*i*p-n*a*p)*A,e[12]=E*A,e[13]=(u*y*r-v*f*r+v*i*d-n*y*d-u*i*m+n*f*m)*A,e[14]=(v*a*r-o*y*r-v*i*l+n*y*l+o*i*m-n*a*m)*A,e[15]=(o*f*r-u*a*r+u*i*l-n*f*l-o*i*d+n*a*d)*A,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,v=s*f,y=o*u,m=o*f,h=a*f,x=l*c,g=l*u,S=l*f,E=i.x,C=i.y,A=i.z;return r[0]=(1-(y+h))*E,r[1]=(p+S)*E,r[2]=(v-g)*E,r[3]=0,r[4]=(p-S)*C,r[5]=(1-(d+h))*C,r[6]=(m+x)*C,r[7]=0,r[8]=(v+g)*A,r[9]=(m-x)*A,r[10]=(1-(d+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=ms.set(r[0],r[1],r[2]).length();const o=ms.set(r[4],r[5],r[6]).length(),a=ms.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],$n.copy(this);const c=1/s,u=1/o,f=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,n.setFromRotationMatrix($n),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Ai){const l=this.elements,c=2*s/(n-e),u=2*s/(i-r),f=(n+e)/(n-e),d=(i+r)/(i-r);let p,v;if(a===Ai)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===uc)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ai){const l=this.elements,c=1/(n-e),u=1/(i-r),f=1/(o-s),d=(n+e)*c,p=(i+r)*u;let v,y;if(a===Ai)v=(o+s)*f,y=-2*f;else if(a===uc)v=s*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const ms=new U,$n=new Rt,HS=new U(0,0,0),GS=new U(1,1,1),zi=new U,el=new U,En=new U,dm=new Rt,fm=new $r;class Ic{constructor(e=0,n=0,i=0,r=Ic.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return fm.setFromEuler(this),this.setFromQuaternion(fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ic.DEFAULT_ORDER="XYZ";class jv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let VS=0;const pm=new U,gs=new $r,xi=new Rt,tl=new U,Ao=new U,WS=new U,jS=new $r,mm=new U(1,0,0),gm=new U(0,1,0),vm=new U(0,0,1),XS={type:"added"},YS={type:"removed"};class Wt extends Qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VS++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new U,n=new Ic,i=new $r,r=new U(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new nt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new jv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return gs.setFromAxisAngle(e,n),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,n){return gs.setFromAxisAngle(e,n),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(mm,e)}rotateY(e){return this.rotateOnAxis(gm,e)}rotateZ(e){return this.rotateOnAxis(vm,e)}translateOnAxis(e,n){return pm.copy(e).applyQuaternion(this.quaternion),this.position.add(pm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(mm,e)}translateY(e){return this.translateOnAxis(gm,e)}translateZ(e){return this.translateOnAxis(vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?tl.copy(e):tl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ao,tl,this.up):xi.lookAt(tl,Ao,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),gs.setFromRotationMatrix(xi),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(XS)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(YS)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n){let i=[];this[e]===n&&i.push(this);for(let r=0,s=this.children.length;r<s;r++){const o=this.children[r].getObjectsByProperty(e,n);o.length>0&&(i=i.concat(o))}return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,WS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,jS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++){const s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Wt.DEFAULT_UP=new U(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new U,_i=new U,Au=new U,yi=new U,vs=new U,xs=new U,xm=new U,Cu=new U,Ru=new U,bu=new U;let nl=!1;class Qn{constructor(e=new U,n=new U,i=new U){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),qn.subVectors(e,n),r.cross(qn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){qn.subVectors(r,n),_i.subVectors(i,n),Au.subVectors(e,n);const o=qn.dot(qn),a=qn.dot(_i),l=qn.dot(Au),c=_i.dot(_i),u=_i.dot(Au),f=o*c-a*a;if(f===0)return s.set(-2,-1,-1);const d=1/f,p=(c*l-a*u)*d,v=(o*u-a*l)*d;return s.set(1-p-v,v,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,yi),yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getUV(e,n,i,r,s,o,a,l){return nl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),nl=!0),this.getInterpolation(e,n,i,r,s,o,a,l)}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,yi),l.setScalar(0),l.addScaledVector(s,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l}static isFrontFacing(e,n,i,r){return qn.subVectors(i,n),_i.subVectors(e,n),qn.cross(_i).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),qn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Qn.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return nl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),nl=!0),Qn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return Qn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;vs.subVectors(r,i),xs.subVectors(s,i),Cu.subVectors(e,i);const l=vs.dot(Cu),c=xs.dot(Cu);if(l<=0&&c<=0)return n.copy(i);Ru.subVectors(e,r);const u=vs.dot(Ru),f=xs.dot(Ru);if(u>=0&&f<=u)return n.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(vs,o);bu.subVectors(e,s);const p=vs.dot(bu),v=xs.dot(bu);if(v>=0&&p<=v)return n.copy(s);const y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(xs,a);const m=u*v-p*f;if(m<=0&&f-u>=0&&p-v>=0)return xm.subVectors(s,r),a=(f-u)/(f-u+(p-v)),n.copy(r).addScaledVector(xm,a);const h=1/(m+y+d);return o=y*h,a=d*h,n.copy(i).addScaledVector(vs,o).addScaledVector(xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},il={h:0,s:0,l:0};function Pu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=ct.workingColorSpace){return this.r=e,this.g=n,this.b=i,ct.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=ct.workingColorSpace){if(e=Jd(e,1),n=kt(n,0,1),i=kt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Pu(o,s,e+1/3),this.g=Pu(o,s,e),this.b=Pu(o,s,e-1/3)}return ct.toWorkingColorSpace(this,r),this}setStyle(e,n=Mt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Mt){const i=Xv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}copyLinearToSRGB(e){return this.r=xu(e.r),this.g=xu(e.g),this.b=xu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return ct.fromWorkingColorSpace(Qt.copy(this),e),Math.round(kt(Qt.r*255,0,255))*65536+Math.round(kt(Qt.g*255,0,255))*256+Math.round(kt(Qt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ct.workingColorSpace){ct.fromWorkingColorSpace(Qt.copy(this),n);const i=Qt.r,r=Qt.g,s=Qt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=ct.workingColorSpace){return ct.fromWorkingColorSpace(Qt.copy(this),n),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Mt){ct.fromWorkingColorSpace(Qt.copy(this),e);const n=Qt.r,i=Qt.g,r=Qt.b;return e!==Mt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+n,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Bi),e.getHSL(il);const i=jo(Bi.h,il.h,n),r=jo(Bi.s,il.s,n),s=jo(Bi.l,il.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new qe;qe.NAMES=Xv;let $S=0;class ho extends Qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$S++}),this.uuid=es(),this.name="",this.type="Material",this.blending=$s,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Gh,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=oc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(i.blending=this.blending),this.side!==hr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hh&&(i.blendSrc=this.blendSrc),this.blendDst!==Gh&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Pr extends ho{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Pv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new U,rl=new ve;class ri{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=sm,this.updateRange={offset:0,count:-1},this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)rl.fromBufferAttribute(this,n),rl.applyMatrix3(e),this.setXY(n,rl.x,rl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyMatrix3(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyMatrix4(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.applyNormalMatrix(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Nt.fromBufferAttribute(this,n),Nt.transformDirection(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=As(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=on(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=As(n,this.array)),n}setX(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=As(n,this.array)),n}setY(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=As(n,this.array)),n}setZ(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=As(n,this.array)),n}setW(e,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=on(n,this.array),i=on(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=on(n,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=on(n,this.array),i=on(i,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sm&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}class Yv extends ri{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class $v extends ri{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ft extends ri{constructor(e,n,i){super(new Float32Array(e),n,i)}}let qS=0;const kn=new Rt,Lu=new Wt,_s=new U,wn=new Ra,Co=new Ra,Ht=new U;class Nn extends Qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qS++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hv(e)?$v:Yv)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,n,i){return kn.makeTranslation(e,n,i),this.applyMatrix4(kn),this}scale(e,n,i){return kn.makeScale(e,n,i),this.applyMatrix4(kn),this}lookAt(e){return Lu.lookAt(e),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ft(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ra);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Uc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(wn.min,Co.min),wn.expandByPoint(Ht),Ht.addVectors(wn.max,Co.max),wn.expandByPoint(Ht)):(wn.expandByPoint(Co.min),wn.expandByPoint(Co.max))}wn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ht));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ht.fromBufferAttribute(a,c),l&&(_s.fromBufferAttribute(e,c),Ht.add(_s)),r=Math.max(r,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=n.position.array,s=n.normal.array,o=n.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ri(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let T=0;T<a;T++)c[T]=new U,u[T]=new U;const f=new U,d=new U,p=new U,v=new ve,y=new ve,m=new ve,h=new U,x=new U;function g(T,F,j){f.fromArray(r,T*3),d.fromArray(r,F*3),p.fromArray(r,j*3),v.fromArray(o,T*2),y.fromArray(o,F*2),m.fromArray(o,j*2),d.sub(f),p.sub(f),y.sub(v),m.sub(v);const te=1/(y.x*m.y-m.x*y.y);isFinite(te)&&(h.copy(d).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(te),x.copy(p).multiplyScalar(y.x).addScaledVector(d,-m.x).multiplyScalar(te),c[T].add(h),c[F].add(h),c[j].add(h),u[T].add(x),u[F].add(x),u[j].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let T=0,F=S.length;T<F;++T){const j=S[T],te=j.start,D=j.count;for(let V=te,X=te+D;V<X;V+=3)g(i[V+0],i[V+1],i[V+2])}const E=new U,C=new U,A=new U,P=new U;function M(T){A.fromArray(s,T*3),P.copy(A);const F=c[T];E.copy(F),E.sub(A.multiplyScalar(A.dot(F))).normalize(),C.crossVectors(P,F);const te=C.dot(u[T])<0?-1:1;l[T*4]=E.x,l[T*4+1]=E.y,l[T*4+2]=E.z,l[T*4+3]=te}for(let T=0,F=S.length;T<F;++T){const j=S[T],te=j.start,D=j.count;for(let V=te,X=te+D;V<X;V+=3)M(i[V+0]),M(i[V+1]),M(i[V+2])}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ri(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,f=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){const v=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ht.fromBufferAttribute(e,n),Ht.normalize(),e.setXYZ(n,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let p=0,v=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let h=0;h<u;h++)d[v++]=c[p++]}return new ri(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Nn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _m=new Rt,wr=new Qd,sl=new Uc,ym=new U,ys=new U,Ss=new U,Ms=new U,Nu=new U,ol=new U,al=new ve,ll=new ve,cl=new ve,Sm=new U,Mm=new U,Em=new U,ul=new U,hl=new U;class oe extends Wt{constructor(e=new Nn,n=new Pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ol.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Nu.fromBufferAttribute(f,e),o?ol.addScaledVector(Nu,u):ol.addScaledVector(Nu.sub(n),u))}n.add(ol)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sl.copy(i.boundingSphere),sl.applyMatrix4(s),wr.copy(e.ray).recast(e.near),!(sl.containsPoint(wr.origin)===!1&&(wr.intersectSphere(sl,ym)===null||wr.origin.distanceToSquared(ym)>(e.far-e.near)**2))&&(_m.copy(s).invert(),wr.copy(e.ray).applyMatrix4(_m),!(i.boundingBox!==null&&wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,wr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=d.length;v<y;v++){const m=d[v],h=o[m.materialIndex],x=Math.max(m.start,p.start),g=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=x,E=g;S<E;S+=3){const C=a.getX(S),A=a.getX(S+1),P=a.getX(S+2);r=dl(this,h,e,i,c,u,f,C,A,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const v=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=v,h=y;m<h;m+=3){const x=a.getX(m),g=a.getX(m+1),S=a.getX(m+2);r=dl(this,o,e,i,c,u,f,x,g,S),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=d.length;v<y;v++){const m=d[v],h=o[m.materialIndex],x=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=x,E=g;S<E;S+=3){const C=S,A=S+1,P=S+2;r=dl(this,h,e,i,c,u,f,C,A,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=v,h=y;m<h;m+=3){const x=m,g=m+1,S=m+2;r=dl(this,o,e,i,c,u,f,x,g,S),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function KS(t,e,n,i,r,s,o,a){let l;if(e.side===Sn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===hr,a),l===null)return null;hl.copy(a),hl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(hl);return c<n.near||c>n.far?null:{distance:c,point:hl.clone(),object:t}}function dl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,ys),t.getVertexPosition(l,Ss),t.getVertexPosition(c,Ms);const u=KS(t,e,n,i,ys,Ss,Ms,ul);if(u){r&&(al.fromBufferAttribute(r,a),ll.fromBufferAttribute(r,l),cl.fromBufferAttribute(r,c),u.uv=Qn.getInterpolation(ul,ys,Ss,Ms,al,ll,cl,new ve)),s&&(al.fromBufferAttribute(s,a),ll.fromBufferAttribute(s,l),cl.fromBufferAttribute(s,c),u.uv1=Qn.getInterpolation(ul,ys,Ss,Ms,al,ll,cl,new ve),u.uv2=u.uv1),o&&(Sm.fromBufferAttribute(o,a),Mm.fromBufferAttribute(o,l),Em.fromBufferAttribute(o,c),u.normal=Qn.getInterpolation(ul,ys,Ss,Ms,Sm,Mm,Em,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};Qn.getNormal(ys,Ss,Ms,f.normal),u.face=f}return u}class fe extends Nn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,p=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(f,2));function v(y,m,h,x,g,S,E,C,A,P,M){const T=S/A,F=E/P,j=S/2,te=E/2,D=C/2,V=A+1,X=P+1;let q=0,z=0;const H=new U;for(let G=0;G<X;G++){const I=G*F-te;for(let B=0;B<V;B++){const me=B*T-j;H[y]=me*x,H[m]=I*g,H[h]=D,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[h]=C>0?1:-1,u.push(H.x,H.y,H.z),f.push(B/A),f.push(1-G/P),q+=1}}for(let G=0;G<P;G++)for(let I=0;I<A;I++){const B=d+I+V*G,me=d+I+V*(G+1),xe=d+(I+1)+V*(G+1),Me=d+(I+1)+V*G;l.push(B,me,Me),l.push(me,xe,Me),z+=6}a.addGroup(p,z,M),p+=z,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ao(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function an(t){const e={};for(let n=0;n<t.length;n++){const i=ao(t[n]);for(const r in i)e[r]=i[r]}return e}function ZS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function qv(t){return t.getRenderTarget()===null?t.outputColorSpace:ct.workingColorSpace}const JS={clone:ao,merge:an};var QS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qr extends ho{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=QS,this.fragmentShader=eM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ao(e.uniforms),this.uniformsGroups=ZS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Kv extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Ai}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class An extends Kv{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Wo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Es=-90,ws=1;class tM extends Wt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(Es,ws,e,n);r.layers=this.layers,this.add(r);const s=new An(Es,ws,e,n);s.layers=this.layers,this.add(s);const o=new An(Es,ws,e,n);o.layers=this.layers,this.add(o);const a=new An(Es,ws,e,n);a.layers=this.layers,this.add(a);const l=new An(Es,ws,e,n);l.layers=this.layers,this.add(l);const c=new An(Es,ws,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===uc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(f,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Zv extends Mn{constructor(e,n,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],n=n!==void 0?n:ro,super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nM extends Yr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(Xo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Hr?Mt:Hn),this.texture=new Zv(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Bn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fe(5,5,5),s=new qr({name:"CubemapFromEquirect",uniforms:ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:or});s.uniforms.tEquirect.value=n;const o=new oe(r,s),a=n.minFilter;return n.minFilter===ma&&(n.minFilter=Bn),new tM(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Du=new U,iM=new U,rM=new nt;class Wi{constructor(e=new U(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Du.subVectors(i,n).cross(iM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Du),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||rM.getNormalMatrix(e),r=this.coplanarPoint(Du).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tr=new Uc,fl=new U;class ef{constructor(e=new Wi,n=new Wi,i=new Wi,r=new Wi,s=new Wi,o=new Wi){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ai){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],y=r[10],m=r[11],h=r[12],x=r[13],g=r[14],S=r[15];if(i[0].setComponents(l-s,d-c,m-p,S-h).normalize(),i[1].setComponents(l+s,d+c,m+p,S+h).normalize(),i[2].setComponents(l+o,d+u,m+v,S+x).normalize(),i[3].setComponents(l-o,d-u,m-v,S-x).normalize(),i[4].setComponents(l-a,d-f,m-y,S-g).normalize(),n===Ai)i[5].setComponents(l+a,d+f,m+y,S+g).normalize();else if(n===uc)i[5].setComponents(a,f,y,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){return Tr.center.set(0,0,0),Tr.radius=.7071067811865476,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(fl.x=r.normal.x>0?e.max.x:e.min.x,fl.y=r.normal.y>0?e.max.y:e.min.y,fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jv(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function sM(t,e){const n=e.isWebGL2,i=new WeakMap;function r(c,u){const f=c.array,d=c.usage,p=t.createBuffer();t.bindBuffer(u,p),t.bufferData(u,f,d),c.onUploadCallback();let v;if(f instanceof Float32Array)v=t.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)v=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=t.SHORT;else if(f instanceof Uint32Array)v=t.UNSIGNED_INT;else if(f instanceof Int32Array)v=t.INT;else if(f instanceof Int8Array)v=t.BYTE;else if(f instanceof Uint8Array)v=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version}}function s(c,u,f){const d=u.array,p=u.updateRange;t.bindBuffer(f,c),p.count===-1?t.bufferSubData(f,0,d):(n?t.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):t.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);u&&(t.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const f=i.get(c);f===void 0?i.set(c,r(c,u)):f.version<c.version&&(s(f.buffer,c,u),f.version=c.version)}return{get:o,remove:a,update:l}}class Ks extends Nn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=n/l,p=[],v=[],y=[],m=[];for(let h=0;h<u;h++){const x=h*d-o;for(let g=0;g<c;g++){const S=g*f-s;v.push(S,-x,0),y.push(0,0,1),m.push(g/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<a;x++){const g=x+c*h,S=x+c*(h+1),E=x+1+c*(h+1),C=x+1+c*h;p.push(g,S,C),p.push(S,E,C)}this.setIndex(p),this.setAttribute("position",new Ft(v,3)),this.setAttribute("normal",new Ft(y,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.width,e.height,e.widthSegments,e.heightSegments)}}var oM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aM=`#ifdef USE_ALPHAHASH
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
#endif`,lM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uM=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,hM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dM=`#ifdef USE_AOMAP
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
#endif`,fM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vM=`#ifdef USE_IRIDESCENCE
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
#endif`,xM=`#ifdef USE_BUMPMAP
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
#endif`,_M=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,SM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,MM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,EM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,TM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,AM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,CM=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,RM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,bM=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,PM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,UM="gl_FragColor = linearToOutputTexel( gl_FragColor );",IM=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,kM=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,OM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,FM=`#ifdef USE_ENVMAP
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
#endif`,zM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,BM=`#ifdef USE_ENVMAP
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
#endif`,HM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,GM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,VM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,WM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jM=`#ifdef USE_GRADIENTMAP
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
}`,XM=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,YM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$M=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,KM=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,ZM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,JM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,QM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n2=`PhysicalMaterial material;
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
	anisotropyV /= material.anisotropy;
	material.anisotropy = saturate( material.anisotropy );
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x - tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x + tbn[ 0 ] * anisotropyV.y;
#endif`,i2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,r2=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,s2=`#if defined( RE_IndirectDiffuse )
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
#endif`,o2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a2=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l2=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c2=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,u2=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,h2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p2=`#if defined( USE_POINTS_UV )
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
#endif`,m2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v2=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,_2=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,y2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,S2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A2=`#ifdef USE_NORMALMAP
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
#endif`,C2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,D2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,B2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,H2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,V2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,j2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X2=`#ifdef USE_SKINNING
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
#endif`,Y2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K2=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z2=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,J2=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rE=`uniform sampler2D t2D;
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
}`,sE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cE=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,uE=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,hE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,dE=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mE=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gE=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vE=`#include <common>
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
	#include <morphcolor_vertex>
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
}`,xE=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_E=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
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
}`,yE=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,SE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,ME=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,EE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wE=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,TE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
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
}`,AE=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,CE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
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
	#include <morphcolor_vertex>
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
}`,RE=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,bE=`#define TOON
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,PE=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,LE=`uniform float size;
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
}`,NE=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,DE=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,UE=`uniform vec3 color;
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
}`,IE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,kE=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Je={alphahash_fragment:oM,alphahash_pars_fragment:aM,alphamap_fragment:lM,alphamap_pars_fragment:cM,alphatest_fragment:uM,alphatest_pars_fragment:hM,aomap_fragment:dM,aomap_pars_fragment:fM,begin_vertex:pM,beginnormal_vertex:mM,bsdfs:gM,iridescence_fragment:vM,bumpmap_pars_fragment:xM,clipping_planes_fragment:_M,clipping_planes_pars_fragment:yM,clipping_planes_pars_vertex:SM,clipping_planes_vertex:MM,color_fragment:EM,color_pars_fragment:wM,color_pars_vertex:TM,color_vertex:AM,common:CM,cube_uv_reflection_fragment:RM,defaultnormal_vertex:bM,displacementmap_pars_vertex:PM,displacementmap_vertex:LM,emissivemap_fragment:NM,emissivemap_pars_fragment:DM,colorspace_fragment:UM,colorspace_pars_fragment:IM,envmap_fragment:kM,envmap_common_pars_fragment:OM,envmap_pars_fragment:FM,envmap_pars_vertex:zM,envmap_physical_pars_fragment:ZM,envmap_vertex:BM,fog_vertex:HM,fog_pars_vertex:GM,fog_fragment:VM,fog_pars_fragment:WM,gradientmap_pars_fragment:jM,lightmap_fragment:XM,lightmap_pars_fragment:YM,lights_lambert_fragment:$M,lights_lambert_pars_fragment:qM,lights_pars_begin:KM,lights_toon_fragment:JM,lights_toon_pars_fragment:QM,lights_phong_fragment:e2,lights_phong_pars_fragment:t2,lights_physical_fragment:n2,lights_physical_pars_fragment:i2,lights_fragment_begin:r2,lights_fragment_maps:s2,lights_fragment_end:o2,logdepthbuf_fragment:a2,logdepthbuf_pars_fragment:l2,logdepthbuf_pars_vertex:c2,logdepthbuf_vertex:u2,map_fragment:h2,map_pars_fragment:d2,map_particle_fragment:f2,map_particle_pars_fragment:p2,metalnessmap_fragment:m2,metalnessmap_pars_fragment:g2,morphcolor_vertex:v2,morphnormal_vertex:x2,morphtarget_pars_vertex:_2,morphtarget_vertex:y2,normal_fragment_begin:S2,normal_fragment_maps:M2,normal_pars_fragment:E2,normal_pars_vertex:w2,normal_vertex:T2,normalmap_pars_fragment:A2,clearcoat_normal_fragment_begin:C2,clearcoat_normal_fragment_maps:R2,clearcoat_pars_fragment:b2,iridescence_pars_fragment:P2,opaque_fragment:L2,packing:N2,premultiplied_alpha_fragment:D2,project_vertex:U2,dithering_fragment:I2,dithering_pars_fragment:k2,roughnessmap_fragment:O2,roughnessmap_pars_fragment:F2,shadowmap_pars_fragment:z2,shadowmap_pars_vertex:B2,shadowmap_vertex:H2,shadowmask_pars_fragment:G2,skinbase_vertex:V2,skinning_pars_vertex:W2,skinning_vertex:j2,skinnormal_vertex:X2,specularmap_fragment:Y2,specularmap_pars_fragment:$2,tonemapping_fragment:q2,tonemapping_pars_fragment:K2,transmission_fragment:Z2,transmission_pars_fragment:J2,uv_pars_fragment:Q2,uv_pars_vertex:eE,uv_vertex:tE,worldpos_vertex:nE,background_vert:iE,background_frag:rE,backgroundCube_vert:sE,backgroundCube_frag:oE,cube_vert:aE,cube_frag:lE,depth_vert:cE,depth_frag:uE,distanceRGBA_vert:hE,distanceRGBA_frag:dE,equirect_vert:fE,equirect_frag:pE,linedashed_vert:mE,linedashed_frag:gE,meshbasic_vert:vE,meshbasic_frag:xE,meshlambert_vert:_E,meshlambert_frag:yE,meshmatcap_vert:SE,meshmatcap_frag:ME,meshnormal_vert:EE,meshnormal_frag:wE,meshphong_vert:TE,meshphong_frag:AE,meshphysical_vert:CE,meshphysical_frag:RE,meshtoon_vert:bE,meshtoon_frag:PE,points_vert:LE,points_frag:NE,shadow_vert:DE,shadow_frag:UE,sprite_vert:IE,sprite_frag:kE},Se={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},ui={basic:{uniforms:an([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:an([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new qe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:an([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:an([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:an([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:an([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:an([Se.points,Se.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:an([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:an([Se.common,Se.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:an([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:an([Se.sprite,Se.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:an([Se.common,Se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:an([Se.lights,Se.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ui.physical={uniforms:an([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const pl={r:0,b:0,g:0};function OE(t,e,n,i,r,s,o){const a=new qe(0);let l=s===!0?0:1,c,u,f=null,d=0,p=null;function v(m,h){let x=!1,g=h.isScene===!0?h.background:null;g&&g.isTexture&&(g=(h.backgroundBlurriness>0?n:e).get(g)),g===null?y(a,l):g&&g.isColor&&(y(g,1),x=!0);const S=t.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||x)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Nc)?(u===void 0&&(u=new oe(new fe(1,1,1),new qr({name:"BackgroundCubeMaterial",uniforms:ao(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.toneMapped=ct.getTransfer(g.colorSpace)!==ft,(f!==g||d!==g.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,f=g,d=g.version,p=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new oe(new Ks(2,2),new qr({name:"BackgroundMaterial",uniforms:ao(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,c.material.toneMapped=ct.getTransfer(g.colorSpace)!==ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||d!==g.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=g,d=g.version,p=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,h){m.getRGB(pl,qv(t)),i.buffers.color.setClear(pl.r,pl.g,pl.b,h,o)}return{getClearColor:function(){return a},setClearColor:function(m,h=1){a.set(m),l=h,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:v}}function FE(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=m(null);let c=l,u=!1;function f(D,V,X,q,z){let H=!1;if(o){const G=y(q,X,V);c!==G&&(c=G,p(c.object)),H=h(D,q,X,z),H&&x(D,q,X,z)}else{const G=V.wireframe===!0;(c.geometry!==q.id||c.program!==X.id||c.wireframe!==G)&&(c.geometry=q.id,c.program=X.id,c.wireframe=G,H=!0)}z!==null&&n.update(z,t.ELEMENT_ARRAY_BUFFER),(H||u)&&(u=!1,P(D,V,X,q),z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(z).buffer))}function d(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function p(D){return i.isWebGL2?t.bindVertexArray(D):s.bindVertexArrayOES(D)}function v(D){return i.isWebGL2?t.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function y(D,V,X){const q=X.wireframe===!0;let z=a[D.id];z===void 0&&(z={},a[D.id]=z);let H=z[V.id];H===void 0&&(H={},z[V.id]=H);let G=H[q];return G===void 0&&(G=m(d()),H[q]=G),G}function m(D){const V=[],X=[],q=[];for(let z=0;z<r;z++)V[z]=0,X[z]=0,q[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:X,attributeDivisors:q,object:D,attributes:{},index:null}}function h(D,V,X,q){const z=c.attributes,H=V.attributes;let G=0;const I=X.getAttributes();for(const B in I)if(I[B].location>=0){const xe=z[B];let Me=H[B];if(Me===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(Me=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(Me=D.instanceColor)),xe===void 0||xe.attribute!==Me||Me&&xe.data!==Me.data)return!0;G++}return c.attributesNum!==G||c.index!==q}function x(D,V,X,q){const z={},H=V.attributes;let G=0;const I=X.getAttributes();for(const B in I)if(I[B].location>=0){let xe=H[B];xe===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(xe=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(xe=D.instanceColor));const Me={};Me.attribute=xe,xe&&xe.data&&(Me.data=xe.data),z[B]=Me,G++}c.attributes=z,c.attributesNum=G,c.index=q}function g(){const D=c.newAttributes;for(let V=0,X=D.length;V<X;V++)D[V]=0}function S(D){E(D,0)}function E(D,V){const X=c.newAttributes,q=c.enabledAttributes,z=c.attributeDivisors;X[D]=1,q[D]===0&&(t.enableVertexAttribArray(D),q[D]=1),z[D]!==V&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,V),z[D]=V)}function C(){const D=c.newAttributes,V=c.enabledAttributes;for(let X=0,q=V.length;X<q;X++)V[X]!==D[X]&&(t.disableVertexAttribArray(X),V[X]=0)}function A(D,V,X,q,z,H,G){G===!0?t.vertexAttribIPointer(D,V,X,z,H):t.vertexAttribPointer(D,V,X,q,z,H)}function P(D,V,X,q){if(i.isWebGL2===!1&&(D.isInstancedMesh||q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();const z=q.attributes,H=X.getAttributes(),G=V.defaultAttributeValues;for(const I in H){const B=H[I];if(B.location>=0){let me=z[I];if(me===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(me=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(me=D.instanceColor)),me!==void 0){const xe=me.normalized,Me=me.itemSize,Re=n.get(me);if(Re===void 0)continue;const De=Re.buffer,Ne=Re.type,ze=Re.bytesPerElement,We=i.isWebGL2===!0&&(Ne===t.INT||Ne===t.UNSIGNED_INT||me.gpuType===Dv);if(me.isInterleavedBufferAttribute){const Pe=me.data,L=Pe.stride,he=me.offset;if(Pe.isInstancedInterleavedBuffer){for(let ee=0;ee<B.locationSize;ee++)E(B.location+ee,Pe.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let ee=0;ee<B.locationSize;ee++)S(B.location+ee);t.bindBuffer(t.ARRAY_BUFFER,De);for(let ee=0;ee<B.locationSize;ee++)A(B.location+ee,Me/B.locationSize,Ne,xe,L*ze,(he+Me/B.locationSize*ee)*ze,We)}else{if(me.isInstancedBufferAttribute){for(let Pe=0;Pe<B.locationSize;Pe++)E(B.location+Pe,me.meshPerAttribute);D.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Pe=0;Pe<B.locationSize;Pe++)S(B.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,De);for(let Pe=0;Pe<B.locationSize;Pe++)A(B.location+Pe,Me/B.locationSize,Ne,xe,Me*ze,Me/B.locationSize*Pe*ze,We)}}else if(G!==void 0){const xe=G[I];if(xe!==void 0)switch(xe.length){case 2:t.vertexAttrib2fv(B.location,xe);break;case 3:t.vertexAttrib3fv(B.location,xe);break;case 4:t.vertexAttrib4fv(B.location,xe);break;default:t.vertexAttrib1fv(B.location,xe)}}}}C()}function M(){j();for(const D in a){const V=a[D];for(const X in V){const q=V[X];for(const z in q)v(q[z].object),delete q[z];delete V[X]}delete a[D]}}function T(D){if(a[D.id]===void 0)return;const V=a[D.id];for(const X in V){const q=V[X];for(const z in q)v(q[z].object),delete q[z];delete V[X]}delete a[D.id]}function F(D){for(const V in a){const X=a[V];if(X[D.id]===void 0)continue;const q=X[D.id];for(const z in q)v(q[z].object),delete q[z];delete X[D.id]}}function j(){te(),u=!0,c!==l&&(c=l,p(c.object))}function te(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:j,resetDefaultState:te,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:F,initAttributes:g,enableAttribute:S,disableUnusedAttributes:C}}function zE(t,e,n,i){const r=i.isWebGL2;let s;function o(c){s=c}function a(c,u){t.drawArrays(s,c,u),n.update(u,s,1)}function l(c,u,f){if(f===0)return;let d,p;if(r)d=t,p="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](s,c,u,f),n.update(u,s,f)}this.setMode=o,this.render=a,this.renderInstances=l}function BE(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext";let a=n.precision!==void 0?n.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=n.logarithmicDepthBuffer===!0,f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),y=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),h=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,S=o||e.has("OES_texture_float"),E=g&&S,C=o?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:m,maxVaryings:h,maxFragmentUniforms:x,vertexTextures:g,floatFragmentTextures:S,floatVertexTextures:E,maxSamples:C}}function HE(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Wi,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=u(f,d,0)},this.setState=function(f,d,p){const v=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,h=t.get(f);if(!r||v===null||v.length===0||s&&!m)s?u(null):c();else{const x=s?0:i,g=x*4;let S=h.clippingState||null;l.value=S,S=u(v,d,g,p);for(let E=0;E!==g;++E)S[E]=n[E];h.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,v){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=l.value,v!==!0||m===null){const h=p+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let g=0,S=p;g!==y;++g,S+=4)o.copy(f[g]).applyMatrix4(x,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function GE(t){let e=new WeakMap;function n(o,a){return a===Vh?o.mapping=ro:a===Wh&&(o.mapping=so),o}function i(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===Vh||a===Wh)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new nM(l.height/2);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Qv extends Kv{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Bs=4,wm=[.125,.215,.35,.446,.526,.582],Lr=20,Uu=new Qv,Tm=new qe;let Iu=null,ku=0,Ou=0;const Rr=(1+Math.sqrt(5))/2,Ts=1/Rr,Am=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,Rr,Ts),new U(0,Rr,-Ts),new U(Ts,0,Rr),new U(-Ts,0,Rr),new U(Rr,Ts,0),new U(-Rr,Ts,0)];class Cm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Iu=this._renderer.getRenderTarget(),ku=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Iu,ku,Ou),e.scissorTest=!1,ml(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ro||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Iu=this._renderer.getRenderTarget(),ku=this._renderer.getActiveCubeFace(),Ou=this._renderer.getActiveMipmapLevel();const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:ga,format:ti,colorSpace:Ni,depthBuffer:!1},r=Rm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rm(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=VE(s)),this._blurMaterial=WE(s,e,n)}return r}_compileMaterial(e){const n=new oe(this._lodPlanes[0],e);this._renderer.compile(n,Uu)}_sceneToCubeUV(e,n,i,r){const a=new An(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Tm),u.toneMapping=ar,u.autoClear=!1;const p=new Pr({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),v=new oe(new fe,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(Tm),y=!0);for(let h=0;h<6;h++){const x=h%3;x===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):x===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const g=this._cubeSize;ml(r,x*g,h>2?g:0,g,g),u.setRenderTarget(r),y&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===ro||e.mapping===so;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bm());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ml(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Uu)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Am[(r-1)%Am.length];this._blur(e,r-1,r,s,o)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new oe(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Lr-1),y=s/v,m=isFinite(s)?1+Math.floor(u*y):Lr;m>Lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Lr}`);const h=[];let x=0;for(let A=0;A<Lr;++A){const P=A/y,M=Math.exp(-P*P/2);h.push(M),A===0?x+=M:A<m&&(x+=2*M)}for(let A=0;A<h.length;A++)h[A]=h[A]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:g}=this;d.dTheta.value=v,d.mipInt.value=g-i;const S=this._sizeLods[r],E=3*S*(r>g-Bs?r-g+Bs:0),C=4*(this._cubeSize-S);ml(n,E,C,3*S,2*S),l.setRenderTarget(n),l.render(f,Uu)}}function VE(t){const e=[],n=[],i=[];let r=t;const s=t-Bs+1+wm.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Bs?l=wm[o-t+Bs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,v=6,y=3,m=2,h=1,x=new Float32Array(y*v*p),g=new Float32Array(m*v*p),S=new Float32Array(h*v*p);for(let C=0;C<p;C++){const A=C%3*2/3-1,P=C>2?0:-1,M=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(M,y*v*C),g.set(d,m*v*C);const T=[C,C,C,C,C,C];S.set(T,h*v*C)}const E=new Nn;E.setAttribute("position",new ri(x,y)),E.setAttribute("uv",new ri(g,m)),E.setAttribute("faceIndex",new ri(S,h)),e.push(E),r>Bs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Rm(t,e,n){const i=new Yr(t,e,n);return i.texture.mapping=Nc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ml(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function WE(t,e,n){const i=new Float32Array(Lr),r=new U(0,1,0);return new qr({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:tf(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function bm(){return new qr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tf(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Pm(){return new qr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function tf(){return`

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
	`}function jE(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Vh||l===Wh,u=l===ro||l===so;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return n===null&&(n=new Cm(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{const f=a.image;if(c&&f&&f.height>0||u&&f&&r(f)){n===null&&(n=new Cm(t));const d=c?n.fromEquirectangular(a):n.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function XE(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?n("EXT_color_buffer_float"):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){const r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function YE(t,e,n,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);for(const v in d.morphAttributes){const y=d.morphAttributes[v];for(let m=0,h=y.length;m<h;m++)e.remove(y[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(f){const d=f.attributes;for(const v in d)e.update(d[v],t.ARRAY_BUFFER);const p=f.morphAttributes;for(const v in p){const y=p[v];for(let m=0,h=y.length;m<h;m++)e.update(y[m],t.ARRAY_BUFFER)}}function c(f){const d=[],p=f.index,v=f.attributes.position;let y=0;if(p!==null){const x=p.array;y=p.version;for(let g=0,S=x.length;g<S;g+=3){const E=x[g+0],C=x[g+1],A=x[g+2];d.push(E,C,C,A,A,E)}}else if(v!==void 0){const x=v.array;y=v.version;for(let g=0,S=x.length/3-1;g<S;g+=3){const E=g+0,C=g+1,A=g+2;d.push(E,C,C,A,A,E)}}else return;const m=new(Hv(d)?$v:Yv)(d,1);m.version=y;const h=s.get(f);h&&e.remove(h),s.set(f,m)}function u(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function $E(t,e,n,i){const r=i.isWebGL2;let s;function o(d){s=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function u(d,p){t.drawElements(s,p,a,d*l),n.update(p,s,1)}function f(d,p,v){if(v===0)return;let y,m;if(r)y=t,m="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[m](s,p,a,d*l,v),n.update(p,s,v)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=f}function qE(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function KE(t,e){return t[0]-e[0]}function ZE(t,e){return Math.abs(e[1])-Math.abs(t[1])}function JE(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,o=new vt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,f){const d=c.morphTargetInfluences;if(e.isWebGL2===!0){const v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=v!==void 0?v.length:0;let m=s.get(u);if(m===void 0||m.count!==y){let V=function(){te.dispose(),s.delete(u),u.removeEventListener("dispose",V)};var p=V;m!==void 0&&m.texture.dispose();const g=u.morphAttributes.position!==void 0,S=u.morphAttributes.normal!==void 0,E=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],P=u.morphAttributes.color||[];let M=0;g===!0&&(M=1),S===!0&&(M=2),E===!0&&(M=3);let T=u.attributes.position.count*M,F=1;T>e.maxTextureSize&&(F=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const j=new Float32Array(T*F*4*y),te=new Wv(j,T,F,y);te.type=Zi,te.needsUpdate=!0;const D=M*4;for(let X=0;X<y;X++){const q=C[X],z=A[X],H=P[X],G=T*F*4*X;for(let I=0;I<q.count;I++){const B=I*D;g===!0&&(o.fromBufferAttribute(q,I),j[G+B+0]=o.x,j[G+B+1]=o.y,j[G+B+2]=o.z,j[G+B+3]=0),S===!0&&(o.fromBufferAttribute(z,I),j[G+B+4]=o.x,j[G+B+5]=o.y,j[G+B+6]=o.z,j[G+B+7]=0),E===!0&&(o.fromBufferAttribute(H,I),j[G+B+8]=o.x,j[G+B+9]=o.y,j[G+B+10]=o.z,j[G+B+11]=H.itemSize===4?o.w:1)}}m={count:y,texture:te,size:new ve(T,F)},s.set(u,m),u.addEventListener("dispose",V)}let h=0;for(let g=0;g<d.length;g++)h+=d[g];const x=u.morphTargetsRelative?1:1-h;f.getUniforms().setValue(t,"morphTargetBaseInfluence",x),f.getUniforms().setValue(t,"morphTargetInfluences",d),f.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),f.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}else{const v=d===void 0?0:d.length;let y=i[u.id];if(y===void 0||y.length!==v){y=[];for(let S=0;S<v;S++)y[S]=[S,0];i[u.id]=y}for(let S=0;S<v;S++){const E=y[S];E[0]=S,E[1]=d[S]}y.sort(ZE);for(let S=0;S<8;S++)S<v&&y[S][1]?(a[S][0]=y[S][0],a[S][1]=y[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(KE);const m=u.morphAttributes.position,h=u.morphAttributes.normal;let x=0;for(let S=0;S<8;S++){const E=a[S],C=E[0],A=E[1];C!==Number.MAX_SAFE_INTEGER&&A?(m&&u.getAttribute("morphTarget"+S)!==m[C]&&u.setAttribute("morphTarget"+S,m[C]),h&&u.getAttribute("morphNormal"+S)!==h[C]&&u.setAttribute("morphNormal"+S,h[C]),r[S]=A,x+=A):(m&&u.hasAttribute("morphTarget"+S)===!0&&u.deleteAttribute("morphTarget"+S),h&&u.hasAttribute("morphNormal"+S)===!0&&u.deleteAttribute("morphNormal"+S),r[S]=0)}const g=u.morphTargetsRelative?1:1-x;f.getUniforms().setValue(t,"morphTargetBaseInfluence",g),f.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:l}}function QE(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}const ex=new Mn,tx=new Wv,nx=new zS,ix=new Zv,Lm=[],Nm=[],Dm=new Float32Array(16),Um=new Float32Array(9),Im=new Float32Array(4);function fo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Lm[r];if(s===void 0&&(s=new Float32Array(r),Lm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function zt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Bt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function kc(t,e){let n=Nm[e];n===void 0&&(n=new Int32Array(e),Nm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function ew(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function tw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2fv(this.addr,e),Bt(n,e)}}function nw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(zt(n,e))return;t.uniform3fv(this.addr,e),Bt(n,e)}}function iw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4fv(this.addr,e),Bt(n,e)}}function rw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Bt(n,e)}else{if(zt(n,i))return;Im.set(i),t.uniformMatrix2fv(this.addr,!1,Im),Bt(n,i)}}function sw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Bt(n,e)}else{if(zt(n,i))return;Um.set(i),t.uniformMatrix3fv(this.addr,!1,Um),Bt(n,i)}}function ow(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Bt(n,e)}else{if(zt(n,i))return;Dm.set(i),t.uniformMatrix4fv(this.addr,!1,Dm),Bt(n,i)}}function aw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function lw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2iv(this.addr,e),Bt(n,e)}}function cw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;t.uniform3iv(this.addr,e),Bt(n,e)}}function uw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4iv(this.addr,e),Bt(n,e)}}function hw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function dw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2uiv(this.addr,e),Bt(n,e)}}function fw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;t.uniform3uiv(this.addr,e),Bt(n,e)}}function pw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4uiv(this.addr,e),Bt(n,e)}}function mw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2D(e||ex,r)}function gw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||nx,r)}function vw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||ix,r)}function xw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||tx,r)}function _w(t){switch(t){case 5126:return ew;case 35664:return tw;case 35665:return nw;case 35666:return iw;case 35674:return rw;case 35675:return sw;case 35676:return ow;case 5124:case 35670:return aw;case 35667:case 35671:return lw;case 35668:case 35672:return cw;case 35669:case 35673:return uw;case 5125:return hw;case 36294:return dw;case 36295:return fw;case 36296:return pw;case 35678:case 36198:case 36298:case 36306:case 35682:return mw;case 35679:case 36299:case 36307:return gw;case 35680:case 36300:case 36308:case 36293:return vw;case 36289:case 36303:case 36311:case 36292:return xw}}function yw(t,e){t.uniform1fv(this.addr,e)}function Sw(t,e){const n=fo(e,this.size,2);t.uniform2fv(this.addr,n)}function Mw(t,e){const n=fo(e,this.size,3);t.uniform3fv(this.addr,n)}function Ew(t,e){const n=fo(e,this.size,4);t.uniform4fv(this.addr,n)}function ww(t,e){const n=fo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Tw(t,e){const n=fo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Aw(t,e){const n=fo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Cw(t,e){t.uniform1iv(this.addr,e)}function Rw(t,e){t.uniform2iv(this.addr,e)}function bw(t,e){t.uniform3iv(this.addr,e)}function Pw(t,e){t.uniform4iv(this.addr,e)}function Lw(t,e){t.uniform1uiv(this.addr,e)}function Nw(t,e){t.uniform2uiv(this.addr,e)}function Dw(t,e){t.uniform3uiv(this.addr,e)}function Uw(t,e){t.uniform4uiv(this.addr,e)}function Iw(t,e,n){const i=this.cache,r=e.length,s=kc(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||ex,s[o])}function kw(t,e,n){const i=this.cache,r=e.length,s=kc(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||nx,s[o])}function Ow(t,e,n){const i=this.cache,r=e.length,s=kc(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||ix,s[o])}function Fw(t,e,n){const i=this.cache,r=e.length,s=kc(n,r);zt(i,s)||(t.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||tx,s[o])}function zw(t){switch(t){case 5126:return yw;case 35664:return Sw;case 35665:return Mw;case 35666:return Ew;case 35674:return ww;case 35675:return Tw;case 35676:return Aw;case 5124:case 35670:return Cw;case 35667:case 35671:return Rw;case 35668:case 35672:return bw;case 35669:case 35673:return Pw;case 5125:return Lw;case 36294:return Nw;case 36295:return Dw;case 36296:return Uw;case 35678:case 36198:case 36298:case 36306:case 35682:return Iw;case 35679:case 36299:case 36307:return kw;case 35680:case 36300:case 36308:case 36293:return Ow;case 36289:case 36303:case 36311:case 36292:return Fw}}class Bw{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.setValue=_w(n.type)}}class Hw{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.size=n.size,this.setValue=zw(n.type)}}class Gw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Fu=/(\w+)(\])?(\[|\.)?/g;function km(t,e){t.seq.push(e),t.map[e.id]=e}function Vw(t,e,n){const i=t.name,r=i.length;for(Fu.lastIndex=0;;){const s=Fu.exec(i),o=Fu.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){km(n,c===void 0?new Bw(a,t,e):new Hw(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new Gw(a),km(n,f)),n=f}}}class Ul{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);Vw(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Om(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Ww=37297;let jw=0;function Xw(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function Yw(t){const e=ct.getPrimaries(ct.workingColorSpace),n=ct.getPrimaries(t);let i;switch(e===n?i="":e===cc&&n===lc?i="LinearDisplayP3ToLinearSRGB":e===lc&&n===cc&&(i="LinearSRGBToLinearDisplayP3"),t){case Ni:case Dc:return[i,"LinearTransferOETF"];case Mt:case Zd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function Fm(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+Xw(t.getShaderSource(e),o)}else return r}function $w(t,e){const n=Yw(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function qw(t,e){let n;switch(e){case $1:n="Linear";break;case q1:n="Reinhard";break;case K1:n="OptimizedCineon";break;case Lv:n="ACESFilmic";break;case Z1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Kw(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Do).join(`
`)}function Zw(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Jw(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Do(t){return t!==""}function zm(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bm(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qw=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(t){return t.replace(Qw,tT)}const eT=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function tT(t,e){let n=Je[e];if(n===void 0){const i=eT.get(e);if(i!==void 0)n=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $h(n)}const nT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hm(t){return t.replace(nT,iT)}function iT(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gm(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Rv?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===bv?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function sT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case ro:case so:e="ENVMAP_TYPE_CUBE";break;case Nc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oT(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case so:e="ENVMAP_MODE_REFRACTION";break}return e}function aT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Pv:e="ENVMAP_BLENDING_MULTIPLY";break;case X1:e="ENVMAP_BLENDING_MIX";break;case Y1:e="ENVMAP_BLENDING_ADD";break}return e}function lT(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function cT(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=rT(n),c=sT(n),u=oT(n),f=aT(n),d=lT(n),p=n.isWebGL2?"":Kw(n),v=Zw(s),y=r.createProgram();let m,h,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Do).join(`
`),m.length>0&&(m+=`
`),h=[p,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Do).join(`
`),h.length>0&&(h+=`
`)):(m=[Gm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),h=[p,Gm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ar?"#define TONE_MAPPING":"",n.toneMapping!==ar?Je.tonemapping_pars_fragment:"",n.toneMapping!==ar?qw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,$w("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Do).join(`
`)),o=$h(o),o=zm(o,n),o=Bm(o,n),a=$h(a),a=zm(a,n),a=Bm(a,n),o=Hm(o),a=Hm(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===om?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===om?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const g=x+m+o,S=x+h+a,E=Om(r,r.VERTEX_SHADER,g),C=Om(r,r.FRAGMENT_SHADER,S);r.attachShader(y,E),r.attachShader(y,C),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(F){if(t.debug.checkShaderErrors){const j=r.getProgramInfoLog(y).trim(),te=r.getShaderInfoLog(E).trim(),D=r.getShaderInfoLog(C).trim();let V=!0,X=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,E,C);else{const q=Fm(r,E,"vertex"),z=Fm(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+q+`
`+z)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(te===""||D==="")&&(X=!1);X&&(F.diagnostics={runnable:V,programLog:j,vertexShader:{log:te,prefix:m},fragmentShader:{log:D,prefix:h}})}r.deleteShader(E),r.deleteShader(C),P=new Ul(r,y),M=Jw(r,y)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(y,Ww)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=jw++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=C,this}let uT=0;class hT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new dT(e),n.set(e,i)),i}}class dT{constructor(e){this.id=uT++,this.code=e,this.usedTimes=0}}function fT(t,e,n,i,r,s,o){const a=new jv,l=new hT,c=[],u=r.isWebGL2,f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return M===0?"uv":`uv${M}`}function m(M,T,F,j,te){const D=j.fog,V=te.geometry,X=M.isMeshStandardMaterial?j.environment:null,q=(M.isMeshStandardMaterial?n:e).get(M.envMap||X),z=q&&q.mapping===Nc?q.image.height:null,H=v[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const G=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,I=G!==void 0?G.length:0;let B=0;V.morphAttributes.position!==void 0&&(B=1),V.morphAttributes.normal!==void 0&&(B=2),V.morphAttributes.color!==void 0&&(B=3);let me,xe,Me,Re;if(H){const xt=ui[H];me=xt.vertexShader,xe=xt.fragmentShader}else me=M.vertexShader,xe=M.fragmentShader,l.update(M),Me=l.getVertexShaderID(M),Re=l.getFragmentShaderID(M);const De=t.getRenderTarget(),Ne=te.isInstancedMesh===!0,ze=!!M.map,We=!!M.matcap,Pe=!!q,L=!!M.aoMap,he=!!M.lightMap,ee=!!M.bumpMap,ae=!!M.normalMap,Q=!!M.displacementMap,Ae=!!M.emissiveMap,ye=!!M.metalnessMap,Ee=!!M.roughnessMap,Fe=M.anisotropy>0,Xe=M.clearcoat>0,st=M.iridescence>0,b=M.sheen>0,w=M.transmission>0,W=Fe&&!!M.anisotropyMap,ne=Xe&&!!M.clearcoatMap,Z=Xe&&!!M.clearcoatNormalMap,ie=Xe&&!!M.clearcoatRoughnessMap,de=st&&!!M.iridescenceMap,se=st&&!!M.iridescenceThicknessMap,ce=b&&!!M.sheenColorMap,N=b&&!!M.sheenRoughnessMap,le=!!M.specularMap,re=!!M.specularColorMap,Be=!!M.specularIntensityMap,Le=w&&!!M.transmissionMap,Ue=w&&!!M.thicknessMap,be=!!M.gradientMap,Te=!!M.alphaMap,Qe=M.alphaTest>0,k=!!M.alphaHash,_e=!!M.extensions,ue=!!V.attributes.uv1,J=!!V.attributes.uv2,ge=!!V.attributes.uv3;let ke=ar;return M.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ke=t.toneMapping),{isWebGL2:u,shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:me,fragmentShader:xe,defines:M.defines,customVertexShaderID:Me,customFragmentShaderID:Re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,instancing:Ne,instancingColor:Ne&&te.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:De===null?t.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Ni,map:ze,matcap:We,envMap:Pe,envMapMode:Pe&&q.mapping,envMapCubeUVHeight:z,aoMap:L,lightMap:he,bumpMap:ee,normalMap:ae,displacementMap:d&&Q,emissiveMap:Ae,normalMapObjectSpace:ae&&M.normalMapType===uS,normalMapTangentSpace:ae&&M.normalMapType===Bv,metalnessMap:ye,roughnessMap:Ee,anisotropy:Fe,anisotropyMap:W,clearcoat:Xe,clearcoatMap:ne,clearcoatNormalMap:Z,clearcoatRoughnessMap:ie,iridescence:st,iridescenceMap:de,iridescenceThicknessMap:se,sheen:b,sheenColorMap:ce,sheenRoughnessMap:N,specularMap:le,specularColorMap:re,specularIntensityMap:Be,transmission:w,transmissionMap:Le,thicknessMap:Ue,gradientMap:be,opaque:M.transparent===!1&&M.blending===$s,alphaMap:Te,alphaTest:Qe,alphaHash:k,combine:M.combine,mapUv:ze&&y(M.map.channel),aoMapUv:L&&y(M.aoMap.channel),lightMapUv:he&&y(M.lightMap.channel),bumpMapUv:ee&&y(M.bumpMap.channel),normalMapUv:ae&&y(M.normalMap.channel),displacementMapUv:Q&&y(M.displacementMap.channel),emissiveMapUv:Ae&&y(M.emissiveMap.channel),metalnessMapUv:ye&&y(M.metalnessMap.channel),roughnessMapUv:Ee&&y(M.roughnessMap.channel),anisotropyMapUv:W&&y(M.anisotropyMap.channel),clearcoatMapUv:ne&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Z&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:se&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:N&&y(M.sheenRoughnessMap.channel),specularMapUv:le&&y(M.specularMap.channel),specularColorMapUv:re&&y(M.specularColorMap.channel),specularIntensityMapUv:Be&&y(M.specularIntensityMap.channel),transmissionMapUv:Le&&y(M.transmissionMap.channel),thicknessMapUv:Ue&&y(M.thicknessMap.channel),alphaMapUv:Te&&y(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ae||Fe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:ue,vertexUv2s:J,vertexUv3s:ge,pointsUvs:te.isPoints===!0&&!!V.attributes.uv&&(ze||Te),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:te.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:B,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:t.shadowMap.enabled&&F.length>0,shadowMapType:t.shadowMap.type,toneMapping:ke,useLegacyLights:t._useLegacyLights,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===di,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:_e&&M.extensions.derivatives===!0,extensionFragDepth:_e&&M.extensions.fragDepth===!0,extensionDrawBuffers:_e&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:_e&&M.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function h(M){const T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(const F in M.defines)T.push(F),T.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(x(T,M),g(T,M),T.push(t.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function x(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function g(M,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function S(M){const T=v[M.type];let F;if(T){const j=ui[T];F=JS.clone(j.uniforms)}else F=M.uniforms;return F}function E(M,T){let F;for(let j=0,te=c.length;j<te;j++){const D=c[j];if(D.cacheKey===T){F=D,++F.usedTimes;break}}return F===void 0&&(F=new cT(t,T,M,s),c.push(F)),F}function C(M){if(--M.usedTimes===0){const T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),M.destroy()}}function A(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:S,acquireProgram:E,releaseProgram:C,releaseShaderCache:A,programs:c,dispose:P}}function pT(){let t=new WeakMap;function e(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function n(s){t.delete(s)}function i(s,o,a){t.get(s)[o]=a}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function mT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Vm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Wm(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f,d,p,v,y,m){let h=t[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:v,renderOrder:f.renderOrder,z:y,group:m},t[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=v,h.renderOrder=f.renderOrder,h.z=y,h.group=m),e++,h}function a(f,d,p,v,y,m){const h=o(f,d,p,v,y,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):n.push(h)}function l(f,d,p,v,y,m){const h=o(f,d,p,v,y,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):n.unshift(h)}function c(f,d){n.length>1&&n.sort(f||mT),i.length>1&&i.sort(d||Vm),r.length>1&&r.sort(d||Vm)}function u(){for(let f=e,d=t.length;f<d;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function gT(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Wm,t.set(i,[o])):r>=s.length?(o=new Wm,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function vT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new U,color:new qe};break;case"SpotLight":n={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=n,n}}}function xT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let _T=0;function yT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ST(t,e){const n=new vT,i=xT(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new U);const s=new U,o=new Rt,a=new Rt;function l(u,f){let d=0,p=0,v=0;for(let j=0;j<9;j++)r.probe[j].set(0,0,0);let y=0,m=0,h=0,x=0,g=0,S=0,E=0,C=0,A=0,P=0,M=0;u.sort(yT);const T=f===!0?Math.PI:1;for(let j=0,te=u.length;j<te;j++){const D=u[j],V=D.color,X=D.intensity,q=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=V.r*X*T,p+=V.g*X*T,v+=V.b*X*T;else if(D.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(D.sh.coefficients[H],X);M++}else if(D.isDirectionalLight){const H=n.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity*T),D.castShadow){const G=D.shadow,I=i.get(D);I.shadowBias=G.bias,I.shadowNormalBias=G.normalBias,I.shadowRadius=G.radius,I.shadowMapSize=G.mapSize,r.directionalShadow[y]=I,r.directionalShadowMap[y]=z,r.directionalShadowMatrix[y]=D.shadow.matrix,S++}r.directional[y]=H,y++}else if(D.isSpotLight){const H=n.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(V).multiplyScalar(X*T),H.distance=q,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,r.spot[h]=H;const G=D.shadow;if(D.map&&(r.spotLightMap[A]=D.map,A++,G.updateMatrices(D),D.castShadow&&P++),r.spotLightMatrix[h]=G.matrix,D.castShadow){const I=i.get(D);I.shadowBias=G.bias,I.shadowNormalBias=G.normalBias,I.shadowRadius=G.radius,I.shadowMapSize=G.mapSize,r.spotShadow[h]=I,r.spotShadowMap[h]=z,C++}h++}else if(D.isRectAreaLight){const H=n.get(D);H.color.copy(V).multiplyScalar(X),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),r.rectArea[x]=H,x++}else if(D.isPointLight){const H=n.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity*T),H.distance=D.distance,H.decay=D.decay,D.castShadow){const G=D.shadow,I=i.get(D);I.shadowBias=G.bias,I.shadowNormalBias=G.normalBias,I.shadowRadius=G.radius,I.shadowMapSize=G.mapSize,I.shadowCameraNear=G.camera.near,I.shadowCameraFar=G.camera.far,r.pointShadow[m]=I,r.pointShadowMap[m]=z,r.pointShadowMatrix[m]=D.shadow.matrix,E++}r.point[m]=H,m++}else if(D.isHemisphereLight){const H=n.get(D);H.skyColor.copy(D.color).multiplyScalar(X*T),H.groundColor.copy(D.groundColor).multiplyScalar(X*T),r.hemi[g]=H,g++}}x>0&&(e.isWebGL2||t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Se.LTC_FLOAT_1,r.rectAreaLTC2=Se.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Se.LTC_HALF_1,r.rectAreaLTC2=Se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=v;const F=r.hash;(F.directionalLength!==y||F.pointLength!==m||F.spotLength!==h||F.rectAreaLength!==x||F.hemiLength!==g||F.numDirectionalShadows!==S||F.numPointShadows!==E||F.numSpotShadows!==C||F.numSpotMaps!==A||F.numLightProbes!==M)&&(r.directional.length=y,r.spot.length=h,r.rectArea.length=x,r.point.length=m,r.hemi.length=g,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=E,r.pointShadowMap.length=E,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=E,r.spotLightMatrix.length=C+A-P,r.spotLightMap.length=A,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=M,F.directionalLength=y,F.pointLength=m,F.spotLength=h,F.rectAreaLength=x,F.hemiLength=g,F.numDirectionalShadows=S,F.numPointShadows=E,F.numSpotShadows=C,F.numSpotMaps=A,F.numLightProbes=M,r.version=_T++)}function c(u,f){let d=0,p=0,v=0,y=0,m=0;const h=f.matrixWorldInverse;for(let x=0,g=u.length;x<g;x++){const S=u[x];if(S.isDirectionalLight){const E=r.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),d++}else if(S.isSpotLight){const E=r.spot[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),v++}else if(S.isRectAreaLight){const E=r.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(h),a.identity(),o.copy(S.matrixWorld),o.premultiply(h),a.extractRotation(o),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){const E=r.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){const E=r.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(h),m++}}}return{setup:l,setupView:c,state:r}}function jm(t,e){const n=new ST(t,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){n.setup(i,f)}function c(f){n.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function MT(t,e){let n=new WeakMap;function i(s,o=0){const a=n.get(s);let l;return a===void 0?(l=new jm(t,e),n.set(s,[l])):o>=a.length?(l=new jm(t,e),a.push(l)):l=a[o],l}function r(){n=new WeakMap}return{get:i,dispose:r}}class ET extends ho{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wT extends ho{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const TT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AT=`uniform sampler2D shadow_pass;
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
}`;function CT(t,e,n){let i=new ef;const r=new ve,s=new ve,o=new vt,a=new ET({depthPacking:cS}),l=new wT,c={},u=n.maxTextureSize,f={[hr]:Sn,[Sn]:hr,[di]:di},d=new qr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:TT,fragmentShader:AT}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new Nn;v.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new oe(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rv;let h=this.type;this.render=function(E,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const P=t.getRenderTarget(),M=t.getActiveCubeFace(),T=t.getActiveMipmapLevel(),F=t.state;F.setBlending(or),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const j=h!==Si&&this.type===Si,te=h===Si&&this.type!==Si;for(let D=0,V=E.length;D<V;D++){const X=E[D],q=X.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const z=q.getFrameExtents();if(r.multiply(z),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/z.x),r.x=s.x*z.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/z.y),r.y=s.y*z.y,q.mapSize.y=s.y)),q.map===null||j===!0||te===!0){const G=this.type!==Si?{minFilter:cn,magFilter:cn}:{};q.map!==null&&q.map.dispose(),q.map=new Yr(r.x,r.y,G),q.map.texture.name=X.name+".shadowMap",q.camera.updateProjectionMatrix()}t.setRenderTarget(q.map),t.clear();const H=q.getViewportCount();for(let G=0;G<H;G++){const I=q.getViewport(G);o.set(s.x*I.x,s.y*I.y,s.x*I.z,s.y*I.w),F.viewport(o),q.updateMatrices(X,G),i=q.getFrustum(),S(C,A,q.camera,X,this.type)}q.isPointLightShadow!==!0&&this.type===Si&&x(q,A),q.needsUpdate=!1}h=this.type,m.needsUpdate=!1,t.setRenderTarget(P,M,T)};function x(E,C){const A=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Yr(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(C,null,A,d,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(C,null,A,p,y,null)}function g(E,C,A,P){let M=null;const T=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)M=T;else if(M=A.isPointLight===!0?l:a,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const F=M.uuid,j=C.uuid;let te=c[F];te===void 0&&(te={},c[F]=te);let D=te[j];D===void 0&&(D=M.clone(),te[j]=D),M=D}if(M.visible=C.visible,M.wireframe=C.wireframe,P===Si?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=t.properties.get(M);F.light=A}return M}function S(E,C,A,P,M){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Si)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const j=e.update(E),te=E.material;if(Array.isArray(te)){const D=j.groups;for(let V=0,X=D.length;V<X;V++){const q=D[V],z=te[q.materialIndex];if(z&&z.visible){const H=g(E,z,P,M);t.renderBufferDirect(A,null,j,H,E,q)}}}else if(te.visible){const D=g(E,te,P,M);t.renderBufferDirect(A,null,j,D,E,null)}}const F=E.children;for(let j=0,te=F.length;j<te;j++)S(F[j],C,A,P,M)}}function RT(t,e,n){const i=n.isWebGL2;function r(){let k=!1;const _e=new vt;let ue=null;const J=new vt(0,0,0,0);return{setMask:function(ge){ue!==ge&&!k&&(t.colorMask(ge,ge,ge,ge),ue=ge)},setLocked:function(ge){k=ge},setClear:function(ge,ke,Ze,xt,$t){$t===!0&&(ge*=xt,ke*=xt,Ze*=xt),_e.set(ge,ke,Ze,xt),J.equals(_e)===!1&&(t.clearColor(ge,ke,Ze,xt),J.copy(_e))},reset:function(){k=!1,ue=null,J.set(-1,0,0,0)}}}function s(){let k=!1,_e=null,ue=null,J=null;return{setTest:function(ge){ge?ze(t.DEPTH_TEST):We(t.DEPTH_TEST)},setMask:function(ge){_e!==ge&&!k&&(t.depthMask(ge),_e=ge)},setFunc:function(ge){if(ue!==ge){switch(ge){case z1:t.depthFunc(t.NEVER);break;case B1:t.depthFunc(t.ALWAYS);break;case H1:t.depthFunc(t.LESS);break;case oc:t.depthFunc(t.LEQUAL);break;case G1:t.depthFunc(t.EQUAL);break;case V1:t.depthFunc(t.GEQUAL);break;case W1:t.depthFunc(t.GREATER);break;case j1:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ue=ge}},setLocked:function(ge){k=ge},setClear:function(ge){J!==ge&&(t.clearDepth(ge),J=ge)},reset:function(){k=!1,_e=null,ue=null,J=null}}}function o(){let k=!1,_e=null,ue=null,J=null,ge=null,ke=null,Ze=null,xt=null,$t=null;return{setTest:function(ot){k||(ot?ze(t.STENCIL_TEST):We(t.STENCIL_TEST))},setMask:function(ot){_e!==ot&&!k&&(t.stencilMask(ot),_e=ot)},setFunc:function(ot,Ut,Dn){(ue!==ot||J!==Ut||ge!==Dn)&&(t.stencilFunc(ot,Ut,Dn),ue=ot,J=Ut,ge=Dn)},setOp:function(ot,Ut,Dn){(ke!==ot||Ze!==Ut||xt!==Dn)&&(t.stencilOp(ot,Ut,Dn),ke=ot,Ze=Ut,xt=Dn)},setLocked:function(ot){k=ot},setClear:function(ot){$t!==ot&&(t.clearStencil(ot),$t=ot)},reset:function(){k=!1,_e=null,ue=null,J=null,ge=null,ke=null,Ze=null,xt=null,$t=null}}}const a=new r,l=new s,c=new o,u=new WeakMap,f=new WeakMap;let d={},p={},v=new WeakMap,y=[],m=null,h=!1,x=null,g=null,S=null,E=null,C=null,A=null,P=null,M=new qe(0,0,0),T=0,F=!1,j=null,te=null,D=null,V=null,X=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=H>=2);let I=null,B={};const me=t.getParameter(t.SCISSOR_BOX),xe=t.getParameter(t.VIEWPORT),Me=new vt().fromArray(me),Re=new vt().fromArray(xe);function De(k,_e,ue,J){const ge=new Uint8Array(4),ke=t.createTexture();t.bindTexture(k,ke),t.texParameteri(k,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(k,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ze=0;Ze<ue;Ze++)i&&(k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY)?t.texImage3D(_e,0,t.RGBA,1,1,J,0,t.RGBA,t.UNSIGNED_BYTE,ge):t.texImage2D(_e+Ze,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ge);return ke}const Ne={};Ne[t.TEXTURE_2D]=De(t.TEXTURE_2D,t.TEXTURE_2D,1),Ne[t.TEXTURE_CUBE_MAP]=De(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ne[t.TEXTURE_2D_ARRAY]=De(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ne[t.TEXTURE_3D]=De(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ze(t.DEPTH_TEST),l.setFunc(oc),ye(!1),Ee(Ap),ze(t.CULL_FACE),Q(or);function ze(k){d[k]!==!0&&(t.enable(k),d[k]=!0)}function We(k){d[k]!==!1&&(t.disable(k),d[k]=!1)}function Pe(k,_e){return p[k]!==_e?(t.bindFramebuffer(k,_e),p[k]=_e,i&&(k===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=_e),k===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=_e)),!0):!1}function L(k,_e){let ue=y,J=!1;if(k)if(ue=v.get(_e),ue===void 0&&(ue=[],v.set(_e,ue)),k.isWebGLMultipleRenderTargets){const ge=k.texture;if(ue.length!==ge.length||ue[0]!==t.COLOR_ATTACHMENT0){for(let ke=0,Ze=ge.length;ke<Ze;ke++)ue[ke]=t.COLOR_ATTACHMENT0+ke;ue.length=ge.length,J=!0}}else ue[0]!==t.COLOR_ATTACHMENT0&&(ue[0]=t.COLOR_ATTACHMENT0,J=!0);else ue[0]!==t.BACK&&(ue[0]=t.BACK,J=!0);J&&(n.isWebGL2?t.drawBuffers(ue):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ue))}function he(k){return m!==k?(t.useProgram(k),m=k,!0):!1}const ee={[br]:t.FUNC_ADD,[w1]:t.FUNC_SUBTRACT,[T1]:t.FUNC_REVERSE_SUBTRACT};if(i)ee[Pp]=t.MIN,ee[Lp]=t.MAX;else{const k=e.get("EXT_blend_minmax");k!==null&&(ee[Pp]=k.MIN_EXT,ee[Lp]=k.MAX_EXT)}const ae={[A1]:t.ZERO,[C1]:t.ONE,[R1]:t.SRC_COLOR,[Hh]:t.SRC_ALPHA,[U1]:t.SRC_ALPHA_SATURATE,[N1]:t.DST_COLOR,[P1]:t.DST_ALPHA,[b1]:t.ONE_MINUS_SRC_COLOR,[Gh]:t.ONE_MINUS_SRC_ALPHA,[D1]:t.ONE_MINUS_DST_COLOR,[L1]:t.ONE_MINUS_DST_ALPHA,[I1]:t.CONSTANT_COLOR,[k1]:t.ONE_MINUS_CONSTANT_COLOR,[O1]:t.CONSTANT_ALPHA,[F1]:t.ONE_MINUS_CONSTANT_ALPHA};function Q(k,_e,ue,J,ge,ke,Ze,xt,$t,ot){if(k===or){h===!0&&(We(t.BLEND),h=!1);return}if(h===!1&&(ze(t.BLEND),h=!0),k!==E1){if(k!==x||ot!==F){if((g!==br||C!==br)&&(t.blendEquation(t.FUNC_ADD),g=br,C=br),ot)switch(k){case $s:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Cp:t.blendFunc(t.ONE,t.ONE);break;case Rp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case bp:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case $s:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Cp:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Rp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case bp:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,E=null,A=null,P=null,M.set(0,0,0),T=0,x=k,F=ot}return}ge=ge||_e,ke=ke||ue,Ze=Ze||J,(_e!==g||ge!==C)&&(t.blendEquationSeparate(ee[_e],ee[ge]),g=_e,C=ge),(ue!==S||J!==E||ke!==A||Ze!==P)&&(t.blendFuncSeparate(ae[ue],ae[J],ae[ke],ae[Ze]),S=ue,E=J,A=ke,P=Ze),(xt.equals(M)===!1||$t!==T)&&(t.blendColor(xt.r,xt.g,xt.b,$t),M.copy(xt),T=$t),x=k,F=!1}function Ae(k,_e){k.side===di?We(t.CULL_FACE):ze(t.CULL_FACE);let ue=k.side===Sn;_e&&(ue=!ue),ye(ue),k.blending===$s&&k.transparent===!1?Q(or):Q(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),a.setMask(k.colorWrite);const J=k.stencilWrite;c.setTest(J),J&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Xe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ze(t.SAMPLE_ALPHA_TO_COVERAGE):We(t.SAMPLE_ALPHA_TO_COVERAGE)}function ye(k){j!==k&&(k?t.frontFace(t.CW):t.frontFace(t.CCW),j=k)}function Ee(k){k!==S1?(ze(t.CULL_FACE),k!==te&&(k===Ap?t.cullFace(t.BACK):k===M1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):We(t.CULL_FACE),te=k}function Fe(k){k!==D&&(z&&t.lineWidth(k),D=k)}function Xe(k,_e,ue){k?(ze(t.POLYGON_OFFSET_FILL),(V!==_e||X!==ue)&&(t.polygonOffset(_e,ue),V=_e,X=ue)):We(t.POLYGON_OFFSET_FILL)}function st(k){k?ze(t.SCISSOR_TEST):We(t.SCISSOR_TEST)}function b(k){k===void 0&&(k=t.TEXTURE0+q-1),I!==k&&(t.activeTexture(k),I=k)}function w(k,_e,ue){ue===void 0&&(I===null?ue=t.TEXTURE0+q-1:ue=I);let J=B[ue];J===void 0&&(J={type:void 0,texture:void 0},B[ue]=J),(J.type!==k||J.texture!==_e)&&(I!==ue&&(t.activeTexture(ue),I=ue),t.bindTexture(k,_e||Ne[k]),J.type=k,J.texture=_e)}function W(){const k=B[I];k!==void 0&&k.type!==void 0&&(t.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ne(){try{t.compressedTexImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{t.compressedTexImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{t.texSubImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{t.texSubImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function N(){try{t.texStorage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{t.texStorage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{t.texImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{t.texImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(k){Me.equals(k)===!1&&(t.scissor(k.x,k.y,k.z,k.w),Me.copy(k))}function Ue(k){Re.equals(k)===!1&&(t.viewport(k.x,k.y,k.z,k.w),Re.copy(k))}function be(k,_e){let ue=f.get(_e);ue===void 0&&(ue=new WeakMap,f.set(_e,ue));let J=ue.get(k);J===void 0&&(J=t.getUniformBlockIndex(_e,k.name),ue.set(k,J))}function Te(k,_e){const J=f.get(_e).get(k);u.get(_e)!==J&&(t.uniformBlockBinding(_e,J,k.__bindingPointIndex),u.set(_e,J))}function Qe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},I=null,B={},p={},v=new WeakMap,y=[],m=null,h=!1,x=null,g=null,S=null,E=null,C=null,A=null,P=null,M=new qe(0,0,0),T=0,F=!1,j=null,te=null,D=null,V=null,X=null,Me.set(0,0,t.canvas.width,t.canvas.height),Re.set(0,0,t.canvas.width,t.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ze,disable:We,bindFramebuffer:Pe,drawBuffers:L,useProgram:he,setBlending:Q,setMaterial:Ae,setFlipSided:ye,setCullFace:Ee,setLineWidth:Fe,setPolygonOffset:Xe,setScissorTest:st,activeTexture:b,bindTexture:w,unbindTexture:W,compressedTexImage2D:ne,compressedTexImage3D:Z,texImage2D:re,texImage3D:Be,updateUBOMapping:be,uniformBlockBinding:Te,texStorage2D:N,texStorage3D:le,texSubImage2D:ie,texSubImage3D:de,compressedTexSubImage2D:se,compressedTexSubImage3D:ce,scissor:Le,viewport:Ue,reset:Qe}}function bT(t,e,n,i,r,s,o){const a=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,u=r.maxTextureSize,f=r.maxSamples,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new WeakMap;let y;const m=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,w){return h?new OffscreenCanvas(b,w):dc("canvas")}function g(b,w,W,ne){let Z=1;if((b.width>ne||b.height>ne)&&(Z=ne/Math.max(b.width,b.height)),Z<1||w===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){const ie=w?hc:Math.floor,de=ie(Z*b.width),se=ie(Z*b.height);y===void 0&&(y=x(de,se));const ce=W?x(de,se):y;return ce.width=de,ce.height=se,ce.getContext("2d").drawImage(b,0,0,de,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+de+"x"+se+")."),ce}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function S(b){return Yh(b.width)&&Yh(b.height)}function E(b){return a?!1:b.wrapS!==ei||b.wrapT!==ei||b.minFilter!==cn&&b.minFilter!==Bn}function C(b,w){return b.generateMipmaps&&w&&b.minFilter!==cn&&b.minFilter!==Bn}function A(b){t.generateMipmap(b)}function P(b,w,W,ne,Z=!1){if(a===!1)return w;if(b!==null){if(t[b]!==void 0)return t[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ie=w;if(w===t.RED&&(W===t.FLOAT&&(ie=t.R32F),W===t.HALF_FLOAT&&(ie=t.R16F),W===t.UNSIGNED_BYTE&&(ie=t.R8)),w===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(ie=t.R8UI),W===t.UNSIGNED_SHORT&&(ie=t.R16UI),W===t.UNSIGNED_INT&&(ie=t.R32UI),W===t.BYTE&&(ie=t.R8I),W===t.SHORT&&(ie=t.R16I),W===t.INT&&(ie=t.R32I)),w===t.RG&&(W===t.FLOAT&&(ie=t.RG32F),W===t.HALF_FLOAT&&(ie=t.RG16F),W===t.UNSIGNED_BYTE&&(ie=t.RG8)),w===t.RGBA){const de=Z?ac:ct.getTransfer(ne);W===t.FLOAT&&(ie=t.RGBA32F),W===t.HALF_FLOAT&&(ie=t.RGBA16F),W===t.UNSIGNED_BYTE&&(ie=de===ft?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function M(b,w,W){return C(b,W)===!0||b.isFramebufferTexture&&b.minFilter!==cn&&b.minFilter!==Bn?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function T(b){return b===cn||b===Np||b===hu?t.NEAREST:t.LINEAR}function F(b){const w=b.target;w.removeEventListener("dispose",F),te(w),w.isVideoTexture&&v.delete(w)}function j(b){const w=b.target;w.removeEventListener("dispose",j),V(w)}function te(b){const w=i.get(b);if(w.__webglInit===void 0)return;const W=b.source,ne=m.get(W);if(ne){const Z=ne[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&D(b),Object.keys(ne).length===0&&m.delete(W)}i.remove(b)}function D(b){const w=i.get(b);t.deleteTexture(w.__webglTexture);const W=b.source,ne=m.get(W);delete ne[w.__cacheKey],o.memory.textures--}function V(b){const w=b.texture,W=i.get(b),ne=i.get(w);if(ne.__webglTexture!==void 0&&(t.deleteTexture(ne.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(W.__webglFramebuffer[Z]))for(let ie=0;ie<W.__webglFramebuffer[Z].length;ie++)t.deleteFramebuffer(W.__webglFramebuffer[Z][ie]);else t.deleteFramebuffer(W.__webglFramebuffer[Z]);W.__webglDepthbuffer&&t.deleteRenderbuffer(W.__webglDepthbuffer[Z])}else{if(Array.isArray(W.__webglFramebuffer))for(let Z=0;Z<W.__webglFramebuffer.length;Z++)t.deleteFramebuffer(W.__webglFramebuffer[Z]);else t.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&t.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&t.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let Z=0;Z<W.__webglColorRenderbuffer.length;Z++)W.__webglColorRenderbuffer[Z]&&t.deleteRenderbuffer(W.__webglColorRenderbuffer[Z]);W.__webglDepthRenderbuffer&&t.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let Z=0,ie=w.length;Z<ie;Z++){const de=i.get(w[Z]);de.__webglTexture&&(t.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(w[Z])}i.remove(w),i.remove(b)}let X=0;function q(){X=0}function z(){const b=X;return b>=l&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+l),X+=1,b}function H(b){const w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function G(b,w){const W=i.get(b);if(b.isVideoTexture&&Xe(b),b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){const ne=b.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ze(W,b,w);return}}n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+w)}function I(b,w){const W=i.get(b);if(b.version>0&&W.__version!==b.version){ze(W,b,w);return}n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+w)}function B(b,w){const W=i.get(b);if(b.version>0&&W.__version!==b.version){ze(W,b,w);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+w)}function me(b,w){const W=i.get(b);if(b.version>0&&W.__version!==b.version){We(W,b,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+w)}const xe={[hn]:t.REPEAT,[ei]:t.CLAMP_TO_EDGE,[jh]:t.MIRRORED_REPEAT},Me={[cn]:t.NEAREST,[Np]:t.NEAREST_MIPMAP_NEAREST,[hu]:t.NEAREST_MIPMAP_LINEAR,[Bn]:t.LINEAR,[J1]:t.LINEAR_MIPMAP_NEAREST,[ma]:t.LINEAR_MIPMAP_LINEAR},Re={[hS]:t.NEVER,[xS]:t.ALWAYS,[dS]:t.LESS,[pS]:t.LEQUAL,[fS]:t.EQUAL,[vS]:t.GEQUAL,[mS]:t.GREATER,[gS]:t.NOTEQUAL};function De(b,w,W){if(W?(t.texParameteri(b,t.TEXTURE_WRAP_S,xe[w.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,xe[w.wrapT]),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,xe[w.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,Me[w.magFilter]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,Me[w.minFilter])):(t.texParameteri(b,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(b,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(w.wrapS!==ei||w.wrapT!==ei)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(b,t.TEXTURE_MAG_FILTER,T(w.magFilter)),t.texParameteri(b,t.TEXTURE_MIN_FILTER,T(w.minFilter)),w.minFilter!==cn&&w.minFilter!==Bn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,Re[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const ne=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===cn||w.minFilter!==hu&&w.minFilter!==ma||w.type===Zi&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===ga&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(t.texParameterf(b,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function Ne(b,w){let W=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",F));const ne=w.source;let Z=m.get(ne);Z===void 0&&(Z={},m.set(ne,Z));const ie=H(w);if(ie!==b.__cacheKey){Z[ie]===void 0&&(Z[ie]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Z[ie].usedTimes++;const de=Z[b.__cacheKey];de!==void 0&&(Z[b.__cacheKey].usedTimes--,de.usedTimes===0&&D(w)),b.__cacheKey=ie,b.__webglTexture=Z[ie].texture}return W}function ze(b,w,W){let ne=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=t.TEXTURE_3D);const Z=Ne(b,w),ie=w.source;n.bindTexture(ne,b.__webglTexture,t.TEXTURE0+W);const de=i.get(ie);if(ie.version!==de.__version||Z===!0){n.activeTexture(t.TEXTURE0+W);const se=ct.getPrimaries(ct.workingColorSpace),ce=w.colorSpace===Hn?null:ct.getPrimaries(w.colorSpace),N=w.colorSpace===Hn||se===ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);const le=E(w)&&S(w.image)===!1;let re=g(w.image,le,!1,u);re=st(w,re);const Be=S(re)||a,Le=s.convert(w.format,w.colorSpace);let Ue=s.convert(w.type),be=P(w.internalFormat,Le,Ue,w.colorSpace,w.isVideoTexture);De(ne,w,Be);let Te;const Qe=w.mipmaps,k=a&&w.isVideoTexture!==!0,_e=de.__version===void 0||Z===!0,ue=M(w,re,Be);if(w.isDepthTexture)be=t.DEPTH_COMPONENT,a?w.type===Zi?be=t.DEPTH_COMPONENT32F:w.type===Ki?be=t.DEPTH_COMPONENT24:w.type===zr?be=t.DEPTH24_STENCIL8:be=t.DEPTH_COMPONENT16:w.type===Zi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Br&&be===t.DEPTH_COMPONENT&&w.type!==Kd&&w.type!==Ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Ki,Ue=s.convert(w.type)),w.format===oo&&be===t.DEPTH_COMPONENT&&(be=t.DEPTH_STENCIL,w.type!==zr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=zr,Ue=s.convert(w.type))),_e&&(k?n.texStorage2D(t.TEXTURE_2D,1,be,re.width,re.height):n.texImage2D(t.TEXTURE_2D,0,be,re.width,re.height,0,Le,Ue,null));else if(w.isDataTexture)if(Qe.length>0&&Be){k&&_e&&n.texStorage2D(t.TEXTURE_2D,ue,be,Qe[0].width,Qe[0].height);for(let J=0,ge=Qe.length;J<ge;J++)Te=Qe[J],k?n.texSubImage2D(t.TEXTURE_2D,J,0,0,Te.width,Te.height,Le,Ue,Te.data):n.texImage2D(t.TEXTURE_2D,J,be,Te.width,Te.height,0,Le,Ue,Te.data);w.generateMipmaps=!1}else k?(_e&&n.texStorage2D(t.TEXTURE_2D,ue,be,re.width,re.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,re.width,re.height,Le,Ue,re.data)):n.texImage2D(t.TEXTURE_2D,0,be,re.width,re.height,0,Le,Ue,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&_e&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ue,be,Qe[0].width,Qe[0].height,re.depth);for(let J=0,ge=Qe.length;J<ge;J++)Te=Qe[J],w.format!==ti?Le!==null?k?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,Te.width,Te.height,re.depth,Le,Te.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,J,be,Te.width,Te.height,re.depth,0,Te.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?n.texSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,Te.width,Te.height,re.depth,Le,Ue,Te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,J,be,Te.width,Te.height,re.depth,0,Le,Ue,Te.data)}else{k&&_e&&n.texStorage2D(t.TEXTURE_2D,ue,be,Qe[0].width,Qe[0].height);for(let J=0,ge=Qe.length;J<ge;J++)Te=Qe[J],w.format!==ti?Le!==null?k?n.compressedTexSubImage2D(t.TEXTURE_2D,J,0,0,Te.width,Te.height,Le,Te.data):n.compressedTexImage2D(t.TEXTURE_2D,J,be,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?n.texSubImage2D(t.TEXTURE_2D,J,0,0,Te.width,Te.height,Le,Ue,Te.data):n.texImage2D(t.TEXTURE_2D,J,be,Te.width,Te.height,0,Le,Ue,Te.data)}else if(w.isDataArrayTexture)k?(_e&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ue,be,re.width,re.height,re.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Le,Ue,re.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,be,re.width,re.height,re.depth,0,Le,Ue,re.data);else if(w.isData3DTexture)k?(_e&&n.texStorage3D(t.TEXTURE_3D,ue,be,re.width,re.height,re.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Le,Ue,re.data)):n.texImage3D(t.TEXTURE_3D,0,be,re.width,re.height,re.depth,0,Le,Ue,re.data);else if(w.isFramebufferTexture){if(_e)if(k)n.texStorage2D(t.TEXTURE_2D,ue,be,re.width,re.height);else{let J=re.width,ge=re.height;for(let ke=0;ke<ue;ke++)n.texImage2D(t.TEXTURE_2D,ke,be,J,ge,0,Le,Ue,null),J>>=1,ge>>=1}}else if(Qe.length>0&&Be){k&&_e&&n.texStorage2D(t.TEXTURE_2D,ue,be,Qe[0].width,Qe[0].height);for(let J=0,ge=Qe.length;J<ge;J++)Te=Qe[J],k?n.texSubImage2D(t.TEXTURE_2D,J,0,0,Le,Ue,Te):n.texImage2D(t.TEXTURE_2D,J,be,Le,Ue,Te);w.generateMipmaps=!1}else k?(_e&&n.texStorage2D(t.TEXTURE_2D,ue,be,re.width,re.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,Le,Ue,re)):n.texImage2D(t.TEXTURE_2D,0,be,Le,Ue,re);C(w,Be)&&A(ne),de.__version=ie.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function We(b,w,W){if(w.image.length!==6)return;const ne=Ne(b,w),Z=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,b.__webglTexture,t.TEXTURE0+W);const ie=i.get(Z);if(Z.version!==ie.__version||ne===!0){n.activeTexture(t.TEXTURE0+W);const de=ct.getPrimaries(ct.workingColorSpace),se=w.colorSpace===Hn?null:ct.getPrimaries(w.colorSpace),ce=w.colorSpace===Hn||de===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const N=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,re=[];for(let J=0;J<6;J++)!N&&!le?re[J]=g(w.image[J],!1,!0,c):re[J]=le?w.image[J].image:w.image[J],re[J]=st(w,re[J]);const Be=re[0],Le=S(Be)||a,Ue=s.convert(w.format,w.colorSpace),be=s.convert(w.type),Te=P(w.internalFormat,Ue,be,w.colorSpace),Qe=a&&w.isVideoTexture!==!0,k=ie.__version===void 0||ne===!0;let _e=M(w,Be,Le);De(t.TEXTURE_CUBE_MAP,w,Le);let ue;if(N){Qe&&k&&n.texStorage2D(t.TEXTURE_CUBE_MAP,_e,Te,Be.width,Be.height);for(let J=0;J<6;J++){ue=re[J].mipmaps;for(let ge=0;ge<ue.length;ge++){const ke=ue[ge];w.format!==ti?Ue!==null?Qe?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,ke.width,ke.height,Ue,ke.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Te,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,ke.width,ke.height,Ue,be,ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Te,ke.width,ke.height,0,Ue,be,ke.data)}}}else{ue=w.mipmaps,Qe&&k&&(ue.length>0&&_e++,n.texStorage2D(t.TEXTURE_CUBE_MAP,_e,Te,re[0].width,re[0].height));for(let J=0;J<6;J++)if(le){Qe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,re[J].width,re[J].height,Ue,be,re[J].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Te,re[J].width,re[J].height,0,Ue,be,re[J].data);for(let ge=0;ge<ue.length;ge++){const Ze=ue[ge].image[J].image;Qe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Ze.width,Ze.height,Ue,be,Ze.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Te,Ze.width,Ze.height,0,Ue,be,Ze.data)}}else{Qe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ue,be,re[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Te,Ue,be,re[J]);for(let ge=0;ge<ue.length;ge++){const ke=ue[ge];Qe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Ue,be,ke.image[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Te,Ue,be,ke.image[J])}}}C(w,Le)&&A(t.TEXTURE_CUBE_MAP),ie.__version=Z.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function Pe(b,w,W,ne,Z,ie){const de=s.convert(W.format,W.colorSpace),se=s.convert(W.type),ce=P(W.internalFormat,de,se,W.colorSpace);if(!i.get(w).__hasExternalTextures){const le=Math.max(1,w.width>>ie),re=Math.max(1,w.height>>ie);Z===t.TEXTURE_3D||Z===t.TEXTURE_2D_ARRAY?n.texImage3D(Z,ie,ce,le,re,w.depth,0,de,se,null):n.texImage2D(Z,ie,ce,le,re,0,de,se,null)}n.bindFramebuffer(t.FRAMEBUFFER,b),Fe(w)?d.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ne,Z,i.get(W).__webglTexture,0,Ee(w)):(Z===t.TEXTURE_2D||Z>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ne,Z,i.get(W).__webglTexture,ie),n.bindFramebuffer(t.FRAMEBUFFER,null)}function L(b,w,W){if(t.bindRenderbuffer(t.RENDERBUFFER,b),w.depthBuffer&&!w.stencilBuffer){let ne=a===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(W||Fe(w)){const Z=w.depthTexture;Z&&Z.isDepthTexture&&(Z.type===Zi?ne=t.DEPTH_COMPONENT32F:Z.type===Ki&&(ne=t.DEPTH_COMPONENT24));const ie=Ee(w);Fe(w)?d.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ie,ne,w.width,w.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,ne,w.width,w.height)}else t.renderbufferStorage(t.RENDERBUFFER,ne,w.width,w.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,b)}else if(w.depthBuffer&&w.stencilBuffer){const ne=Ee(w);W&&Fe(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,t.DEPTH24_STENCIL8,w.width,w.height):Fe(w)?d.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ne,t.DEPTH24_STENCIL8,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,b)}else{const ne=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let Z=0;Z<ne.length;Z++){const ie=ne[Z],de=s.convert(ie.format,ie.colorSpace),se=s.convert(ie.type),ce=P(ie.internalFormat,de,se,ie.colorSpace),N=Ee(w);W&&Fe(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,N,ce,w.width,w.height):Fe(w)?d.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,N,ce,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,ce,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function he(b,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);const ne=i.get(w.depthTexture).__webglTexture,Z=Ee(w);if(w.depthTexture.format===Br)Fe(w)?d.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ne,0);else if(w.depthTexture.format===oo)Fe(w)?d.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ee(b){const w=i.get(b),W=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");he(w.__webglFramebuffer,b)}else if(W){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]=t.createRenderbuffer(),L(w.__webglDepthbuffer[ne],b,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=t.createRenderbuffer(),L(w.__webglDepthbuffer,b,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function ae(b,w,W){const ne=i.get(b);w!==void 0&&Pe(ne.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&ee(b)}function Q(b){const w=b.texture,W=i.get(b),ne=i.get(w);b.addEventListener("dispose",j),b.isWebGLMultipleRenderTargets!==!0&&(ne.__webglTexture===void 0&&(ne.__webglTexture=t.createTexture()),ne.__version=w.version,o.memory.textures++);const Z=b.isWebGLCubeRenderTarget===!0,ie=b.isWebGLMultipleRenderTargets===!0,de=S(b)||a;if(Z){W.__webglFramebuffer=[];for(let se=0;se<6;se++)if(a&&w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[se]=[];for(let ce=0;ce<w.mipmaps.length;ce++)W.__webglFramebuffer[se][ce]=t.createFramebuffer()}else W.__webglFramebuffer[se]=t.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)W.__webglFramebuffer[se]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(ie)if(r.drawBuffers){const se=b.texture;for(let ce=0,N=se.length;ce<N;ce++){const le=i.get(se[ce]);le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&Fe(b)===!1){const se=ie?w:[w];W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ce=0;ce<se.length;ce++){const N=se[ce];W.__webglColorRenderbuffer[ce]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[ce]);const le=s.convert(N.format,N.colorSpace),re=s.convert(N.type),Be=P(N.internalFormat,le,re,N.colorSpace,b.isXRRenderTarget===!0),Le=Ee(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,Be,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ce,t.RENDERBUFFER,W.__webglColorRenderbuffer[ce])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),L(W.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Z){n.bindTexture(t.TEXTURE_CUBE_MAP,ne.__webglTexture),De(t.TEXTURE_CUBE_MAP,w,de);for(let se=0;se<6;se++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let ce=0;ce<w.mipmaps.length;ce++)Pe(W.__webglFramebuffer[se][ce],b,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce);else Pe(W.__webglFramebuffer[se],b,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);C(w,de)&&A(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ie){const se=b.texture;for(let ce=0,N=se.length;ce<N;ce++){const le=se[ce],re=i.get(le);n.bindTexture(t.TEXTURE_2D,re.__webglTexture),De(t.TEXTURE_2D,le,de),Pe(W.__webglFramebuffer,b,le,t.COLOR_ATTACHMENT0+ce,t.TEXTURE_2D,0),C(le,de)&&A(t.TEXTURE_2D)}n.unbindTexture()}else{let se=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?se=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(se,ne.__webglTexture),De(se,w,de),a&&w.mipmaps&&w.mipmaps.length>0)for(let ce=0;ce<w.mipmaps.length;ce++)Pe(W.__webglFramebuffer[ce],b,w,t.COLOR_ATTACHMENT0,se,ce);else Pe(W.__webglFramebuffer,b,w,t.COLOR_ATTACHMENT0,se,0);C(w,de)&&A(se),n.unbindTexture()}b.depthBuffer&&ee(b)}function Ae(b){const w=S(b)||a,W=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ne=0,Z=W.length;ne<Z;ne++){const ie=W[ne];if(C(ie,w)){const de=b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,se=i.get(ie).__webglTexture;n.bindTexture(de,se),A(de),n.unbindTexture()}}}function ye(b){if(a&&b.samples>0&&Fe(b)===!1){const w=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],W=b.width,ne=b.height;let Z=t.COLOR_BUFFER_BIT;const ie=[],de=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=i.get(b),ce=b.isWebGLMultipleRenderTargets===!0;if(ce)for(let N=0;N<w.length;N++)n.bindFramebuffer(t.FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let N=0;N<w.length;N++){ie.push(t.COLOR_ATTACHMENT0+N),b.depthBuffer&&ie.push(de);const le=se.__ignoreDepthValues!==void 0?se.__ignoreDepthValues:!1;if(le===!1&&(b.depthBuffer&&(Z|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&(Z|=t.STENCIL_BUFFER_BIT)),ce&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,se.__webglColorRenderbuffer[N]),le===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[de]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[de])),ce){const re=i.get(w[N]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,re,0)}t.blitFramebuffer(0,0,W,ne,0,0,W,ne,Z,t.NEAREST),p&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ie)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ce)for(let N=0;N<w.length;N++){n.bindFramebuffer(t.FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,se.__webglColorRenderbuffer[N]);const le=i.get(w[N]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.TEXTURE_2D,le,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}}function Ee(b){return Math.min(f,b.samples)}function Fe(b){const w=i.get(b);return a&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(b){const w=o.render.frame;v.get(b)!==w&&(v.set(b,w),b.update())}function st(b,w){const W=b.colorSpace,ne=b.format,Z=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Xh||W!==Ni&&W!==Hn&&(ct.getTransfer(W)===ft?a===!1?e.has("EXT_sRGB")===!0&&ne===ti?(b.format=Xh,b.minFilter=Bn,b.generateMipmaps=!1):w=Gv.sRGBToLinear(w):(ne!==ti||Z!==lr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}this.allocateTextureUnit=z,this.resetTextureUnits=q,this.setTexture2D=G,this.setTexture2DArray=I,this.setTexture3D=B,this.setTextureCube=me,this.rebindTextures=ae,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Fe}function PT(t,e,n){const i=n.isWebGL2;function r(s,o=Hn){let a;const l=ct.getTransfer(o);if(s===lr)return t.UNSIGNED_BYTE;if(s===Uv)return t.UNSIGNED_SHORT_4_4_4_4;if(s===Iv)return t.UNSIGNED_SHORT_5_5_5_1;if(s===Q1)return t.BYTE;if(s===eS)return t.SHORT;if(s===Kd)return t.UNSIGNED_SHORT;if(s===Dv)return t.INT;if(s===Ki)return t.UNSIGNED_INT;if(s===Zi)return t.FLOAT;if(s===ga)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===tS)return t.ALPHA;if(s===ti)return t.RGBA;if(s===nS)return t.LUMINANCE;if(s===iS)return t.LUMINANCE_ALPHA;if(s===Br)return t.DEPTH_COMPONENT;if(s===oo)return t.DEPTH_STENCIL;if(s===Xh)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===rS)return t.RED;if(s===kv)return t.RED_INTEGER;if(s===sS)return t.RG;if(s===Ov)return t.RG_INTEGER;if(s===Fv)return t.RGBA_INTEGER;if(s===du||s===fu||s===pu||s===mu)if(l===ft)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===du)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===fu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===pu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===mu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===du)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===fu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===pu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===mu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Dp||s===Up||s===Ip||s===kp)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Dp)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Up)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Ip)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===kp)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===oS)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Op||s===Fp)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Op)return l===ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Fp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===zp||s===Bp||s===Hp||s===Gp||s===Vp||s===Wp||s===jp||s===Xp||s===Yp||s===$p||s===qp||s===Kp||s===Zp||s===Jp)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===zp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Bp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Hp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Gp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Vp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Wp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===jp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Xp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Yp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===$p)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===qp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Kp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Zp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Jp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===gu||s===Qp||s===em)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===gu)return l===ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Qp)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===em)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===aS||s===tm||s===nm||s===im)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===gu)return a.COMPRESSED_RED_RGTC1_EXT;if(s===tm)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===nm)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===im)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===zr?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:r}}class LT extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class en extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const NT={type:"move"};class zu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const m=n.getJointPose(y,i),h=this._getHandJoint(c,y);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(NT)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new en;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class DT extends Mn{constructor(e,n,i,r,s,o,a,l,c,u){if(u=u!==void 0?u:Br,u!==Br&&u!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Br&&(i=Ki),i===void 0&&u===oo&&(i=zr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class UT extends Qr{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,v=null;const y=n.getContextAttributes();let m=null,h=null;const x=[],g=[],S=new An;S.layers.enable(1),S.viewport=new vt;const E=new An;E.layers.enable(2),E.viewport=new vt;const C=[S,E],A=new LT;A.layers.enable(1),A.layers.enable(2);let P=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let B=x[I];return B===void 0&&(B=new zu,x[I]=B),B.getTargetRaySpace()},this.getControllerGrip=function(I){let B=x[I];return B===void 0&&(B=new zu,x[I]=B),B.getGripSpace()},this.getHand=function(I){let B=x[I];return B===void 0&&(B=new zu,x[I]=B),B.getHandSpace()};function T(I){const B=g.indexOf(I.inputSource);if(B===-1)return;const me=x[B];me!==void 0&&(me.update(I.inputSource,I.frame,c||o),me.dispatchEvent({type:I.type,data:I.inputSource}))}function F(){r.removeEventListener("select",T),r.removeEventListener("selectstart",T),r.removeEventListener("selectend",T),r.removeEventListener("squeeze",T),r.removeEventListener("squeezestart",T),r.removeEventListener("squeezeend",T),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",j);for(let I=0;I<x.length;I++){const B=g[I];B!==null&&(g[I]=null,x[I].disconnect(B))}P=null,M=null,e.setRenderTarget(m),p=null,d=null,f=null,r=null,h=null,G.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){s=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(I){if(r=I,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",T),r.addEventListener("selectstart",T),r.addEventListener("selectend",T),r.addEventListener("squeeze",T),r.addEventListener("squeezestart",T),r.addEventListener("squeezeend",T),r.addEventListener("end",F),r.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await n.makeXRCompatible(),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const B={antialias:r.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,B),r.updateRenderState({baseLayer:p}),h=new Yr(p.framebufferWidth,p.framebufferHeight,{format:ti,type:lr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let B=null,me=null,xe=null;y.depth&&(xe=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,B=y.stencil?oo:Br,me=y.stencil?zr:Ki);const Me={colorFormat:n.RGBA8,depthFormat:xe,scaleFactor:s};f=new XRWebGLBinding(r,n),d=f.createProjectionLayer(Me),r.updateRenderState({layers:[d]}),h=new Yr(d.textureWidth,d.textureHeight,{format:ti,type:lr,depthTexture:new DT(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});const Re=e.properties.get(h);Re.__ignoreDepthValues=d.ignoreDepthValues}h.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),G.setContext(r),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function j(I){for(let B=0;B<I.removed.length;B++){const me=I.removed[B],xe=g.indexOf(me);xe>=0&&(g[xe]=null,x[xe].disconnect(me))}for(let B=0;B<I.added.length;B++){const me=I.added[B];let xe=g.indexOf(me);if(xe===-1){for(let Re=0;Re<x.length;Re++)if(Re>=g.length){g.push(me),xe=Re;break}else if(g[Re]===null){g[Re]=me,xe=Re;break}if(xe===-1)break}const Me=x[xe];Me&&Me.connect(me)}}const te=new U,D=new U;function V(I,B,me){te.setFromMatrixPosition(B.matrixWorld),D.setFromMatrixPosition(me.matrixWorld);const xe=te.distanceTo(D),Me=B.projectionMatrix.elements,Re=me.projectionMatrix.elements,De=Me[14]/(Me[10]-1),Ne=Me[14]/(Me[10]+1),ze=(Me[9]+1)/Me[5],We=(Me[9]-1)/Me[5],Pe=(Me[8]-1)/Me[0],L=(Re[8]+1)/Re[0],he=De*Pe,ee=De*L,ae=xe/(-Pe+L),Q=ae*-Pe;B.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(Q),I.translateZ(ae),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();const Ae=De+ae,ye=Ne+ae,Ee=he-Q,Fe=ee+(xe-Q),Xe=ze*Ne/ye*Ae,st=We*Ne/ye*Ae;I.projectionMatrix.makePerspective(Ee,Fe,Xe,st,Ae,ye),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}function X(I,B){B===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(B.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(r===null)return;A.near=E.near=S.near=I.near,A.far=E.far=S.far=I.far,(P!==A.near||M!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,M=A.far);const B=I.parent,me=A.cameras;X(A,B);for(let xe=0;xe<me.length;xe++)X(me[xe],B);me.length===2?V(A,S,E):A.projectionMatrix.copy(S.projectionMatrix),q(I,A,B)};function q(I,B,me){me===null?I.matrix.copy(B.matrixWorld):(I.matrix.copy(me.matrixWorld),I.matrix.invert(),I.matrix.multiply(B.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(B.projectionMatrix),I.projectionMatrixInverse.copy(B.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=va*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)};let z=null;function H(I,B){if(u=B.getViewerPose(c||o),v=B,u!==null){const me=u.views;p!==null&&(e.setRenderTargetFramebuffer(h,p.framebuffer),e.setRenderTarget(h));let xe=!1;me.length!==A.cameras.length&&(A.cameras.length=0,xe=!0);for(let Me=0;Me<me.length;Me++){const Re=me[Me];let De=null;if(p!==null)De=p.getViewport(Re);else{const ze=f.getViewSubImage(d,Re);De=ze.viewport,Me===0&&(e.setRenderTargetTextures(h,ze.colorTexture,d.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(h))}let Ne=C[Me];Ne===void 0&&(Ne=new An,Ne.layers.enable(Me),Ne.viewport=new vt,C[Me]=Ne),Ne.matrix.fromArray(Re.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Re.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(De.x,De.y,De.width,De.height),Me===0&&(A.matrix.copy(Ne.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),xe===!0&&A.cameras.push(Ne)}}for(let me=0;me<x.length;me++){const xe=g[me],Me=x[me];xe!==null&&Me!==void 0&&Me.update(xe,B,c||o)}z&&z(I,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),v=null}const G=new Jv;G.setAnimationLoop(H),this.setAnimationLoop=function(I){z=I},this.dispose=function(){}}}function IT(t,e){function n(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,qv(t)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,x,g,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,S)):h.isMeshMatcapMaterial?(s(m,h),v(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),y(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,x,g):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,n(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Sn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,n(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Sn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,n(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,n(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const x=e.get(h).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap){m.lightMap.value=h.lightMap;const g=t._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=h.lightMapIntensity*g,n(h.lightMap,m.lightMapTransform)}h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,x,g){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=g*.5,h.map&&(m.map.value=h.map,n(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,m.roughnessMapTransform)),e.get(h).envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Sn&&m.clearcoatNormalScale.value.negate())),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,h){h.matcap&&(m.matcap.value=h.matcap)}function y(m,h){const x=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function kT(t,e,n,i){let r={},s={},o=[];const a=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,g){const S=g.program;i.uniformBlockBinding(x,S)}function c(x,g){let S=r[x.id];S===void 0&&(v(x),S=u(x),r[x.id]=S,x.addEventListener("dispose",m));const E=g.program;i.updateUBOMapping(x,E);const C=e.render.frame;s[x.id]!==C&&(d(x),s[x.id]=C)}function u(x){const g=f();x.__bindingPointIndex=g;const S=t.createBuffer(),E=x.__size,C=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,E,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,g,S),S}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const g=r[x.id],S=x.uniforms,E=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,g);for(let C=0,A=S.length;C<A;C++){const P=S[C];if(p(P,C,E)===!0){const M=P.__offset,T=Array.isArray(P.value)?P.value:[P.value];let F=0;for(let j=0;j<T.length;j++){const te=T[j],D=y(te);typeof te=="number"?(P.__data[0]=te,t.bufferSubData(t.UNIFORM_BUFFER,M+F,P.__data)):te.isMatrix3?(P.__data[0]=te.elements[0],P.__data[1]=te.elements[1],P.__data[2]=te.elements[2],P.__data[3]=te.elements[0],P.__data[4]=te.elements[3],P.__data[5]=te.elements[4],P.__data[6]=te.elements[5],P.__data[7]=te.elements[0],P.__data[8]=te.elements[6],P.__data[9]=te.elements[7],P.__data[10]=te.elements[8],P.__data[11]=te.elements[0]):(te.toArray(P.__data,F),F+=D.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,M,P.__data)}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(x,g,S){const E=x.value;if(S[g]===void 0){if(typeof E=="number")S[g]=E;else{const C=Array.isArray(E)?E:[E],A=[];for(let P=0;P<C.length;P++)A.push(C[P].clone());S[g]=A}return!0}else if(typeof E=="number"){if(S[g]!==E)return S[g]=E,!0}else{const C=Array.isArray(S[g])?S[g]:[S[g]],A=Array.isArray(E)?E:[E];for(let P=0;P<C.length;P++){const M=C[P];if(M.equals(A[P])===!1)return M.copy(A[P]),!0}}return!1}function v(x){const g=x.uniforms;let S=0;const E=16;let C=0;for(let A=0,P=g.length;A<P;A++){const M=g[A],T={boundary:0,storage:0},F=Array.isArray(M.value)?M.value:[M.value];for(let j=0,te=F.length;j<te;j++){const D=F[j],V=y(D);T.boundary+=V.boundary,T.storage+=V.storage}if(M.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=S,A>0){C=S%E;const j=E-C;C!==0&&j-T.boundary<0&&(S+=E-C,M.__offset=S)}S+=T.storage}return C=S%E,C>0&&(S+=E-C),x.__size=S,x.__cache={},this}function y(x){const g={boundary:0,storage:0};return typeof x=="number"?(g.boundary=4,g.storage=4):x.isVector2?(g.boundary=8,g.storage=8):x.isVector3||x.isColor?(g.boundary=16,g.storage=12):x.isVector4?(g.boundary=16,g.storage=16):x.isMatrix3?(g.boundary=48,g.storage=48):x.isMatrix4?(g.boundary=64,g.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),g}function m(x){const g=x.target;g.removeEventListener("dispose",m);const S=o.indexOf(g.__bindingPointIndex);o.splice(S,1),t.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function h(){for(const x in r)t.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class rx{constructor(e={}){const{canvas:n=US(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;const p=new Uint32Array(4),v=new Int32Array(4);let y=null,m=null;const h=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this._useLegacyLights=!1,this.toneMapping=ar,this.toneMappingExposure=1;const g=this;let S=!1,E=0,C=0,A=null,P=-1,M=null;const T=new vt,F=new vt;let j=null;const te=new qe(0);let D=0,V=n.width,X=n.height,q=1,z=null,H=null;const G=new vt(0,0,V,X),I=new vt(0,0,V,X);let B=!1;const me=new ef;let xe=!1,Me=!1,Re=null;const De=new Rt,Ne=new ve,ze=new U,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pe(){return A===null?q:1}let L=i;function he(R,O){for(let Y=0;Y<R.length;Y++){const $=R[Y],K=n.getContext($,O);if(K!==null)return K}return null}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${qd}`),n.addEventListener("webglcontextlost",Qe,!1),n.addEventListener("webglcontextrestored",k,!1),n.addEventListener("webglcontextcreationerror",_e,!1),L===null){const O=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&O.shift(),L=he(O,R),L===null)throw he(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ee,ae,Q,Ae,ye,Ee,Fe,Xe,st,b,w,W,ne,Z,ie,de,se,ce,N,le,re,Be,Le,Ue;function be(){ee=new XE(L),ae=new BE(L,ee,e),ee.init(ae),Be=new PT(L,ee,ae),Q=new RT(L,ee,ae),Ae=new qE(L),ye=new pT,Ee=new bT(L,ee,Q,ye,ae,Be,Ae),Fe=new GE(g),Xe=new jE(g),st=new sM(L,ae),Le=new FE(L,ee,st,ae),b=new YE(L,st,Ae,Le),w=new QE(L,b,st,Ae),N=new JE(L,ae,Ee),de=new HE(ye),W=new fT(g,Fe,Xe,ee,ae,Le,de),ne=new IT(g,ye),Z=new gT,ie=new MT(ee,ae),ce=new OE(g,Fe,Xe,Q,w,d,l),se=new CT(g,w,ae),Ue=new kT(L,Ae,ae,Q),le=new zE(L,ee,Ae,ae),re=new $E(L,ee,Ae,ae),Ae.programs=W.programs,g.capabilities=ae,g.extensions=ee,g.properties=ye,g.renderLists=Z,g.shadowMap=se,g.state=Q,g.info=Ae}be();const Te=new UT(g,L);this.xr=Te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(V,X,!1))},this.getSize=function(R){return R.set(V,X)},this.setSize=function(R,O,Y=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,X=O,n.width=Math.floor(R*q),n.height=Math.floor(O*q),Y===!0&&(n.style.width=R+"px",n.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(V*q,X*q).floor()},this.setDrawingBufferSize=function(R,O,Y){V=R,X=O,q=Y,n.width=Math.floor(R*Y),n.height=Math.floor(O*Y),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(G)},this.setViewport=function(R,O,Y,$){R.isVector4?G.set(R.x,R.y,R.z,R.w):G.set(R,O,Y,$),Q.viewport(T.copy(G).multiplyScalar(q).floor())},this.getScissor=function(R){return R.copy(I)},this.setScissor=function(R,O,Y,$){R.isVector4?I.set(R.x,R.y,R.z,R.w):I.set(R,O,Y,$),Q.scissor(F.copy(I).multiplyScalar(q).floor())},this.getScissorTest=function(){return B},this.setScissorTest=function(R){Q.setScissorTest(B=R)},this.setOpaqueSort=function(R){z=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(R=!0,O=!0,Y=!0){let $=0;if(R){let K=!1;if(A!==null){const we=A.texture.format;K=we===Fv||we===Ov||we===kv}if(K){const we=A.texture.type,Ie=we===lr||we===Ki||we===Kd||we===zr||we===Uv||we===Iv,Ge=ce.getClearColor(),je=ce.getClearAlpha(),Ke=Ge.r,Ye=Ge.g,$e=Ge.b;Ie?(p[0]=Ke,p[1]=Ye,p[2]=$e,p[3]=je,L.clearBufferuiv(L.COLOR,0,p)):(v[0]=Ke,v[1]=Ye,v[2]=$e,v[3]=je,L.clearBufferiv(L.COLOR,0,v))}else $|=L.COLOR_BUFFER_BIT}O&&($|=L.DEPTH_BUFFER_BIT),Y&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Qe,!1),n.removeEventListener("webglcontextrestored",k,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),Z.dispose(),ie.dispose(),ye.dispose(),Fe.dispose(),Xe.dispose(),w.dispose(),Le.dispose(),Ue.dispose(),W.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",$t),Te.removeEventListener("sessionend",ot),Re&&(Re.dispose(),Re=null),Ut.stop()};function Qe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const R=Ae.autoReset,O=se.enabled,Y=se.autoUpdate,$=se.needsUpdate,K=se.type;be(),Ae.autoReset=R,se.enabled=O,se.autoUpdate=Y,se.needsUpdate=$,se.type=K}function _e(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ue(R){const O=R.target;O.removeEventListener("dispose",ue),J(O)}function J(R){ge(R),ye.remove(R)}function ge(R){const O=ye.get(R).programs;O!==void 0&&(O.forEach(function(Y){W.releaseProgram(Y)}),R.isShaderMaterial&&W.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,Y,$,K,we){O===null&&(O=We);const Ie=K.isMesh&&K.matrixWorld.determinant()<0,Ge=cf(R,O,Y,$,K);Q.setMaterial($,Ie);let je=Y.index,Ke=1;if($.wireframe===!0){if(je=b.getWireframeAttribute(Y),je===void 0)return;Ke=2}const Ye=Y.drawRange,$e=Y.attributes.position;let mt=Ye.start*Ke,qt=(Ye.start+Ye.count)*Ke;we!==null&&(mt=Math.max(mt,we.start*Ke),qt=Math.min(qt,(we.start+we.count)*Ke)),je!==null?(mt=Math.max(mt,0),qt=Math.min(qt,je.count)):$e!=null&&(mt=Math.max(mt,0),qt=Math.min(qt,$e.count));const _t=qt-mt;if(_t<0||_t===1/0)return;Le.setup(K,$,Ge,Y,je);let Un,ht=le;if(je!==null&&(Un=st.get(je),ht=re,ht.setIndex(Un)),K.isMesh)$.wireframe===!0?(Q.setLineWidth($.wireframeLinewidth*Pe()),ht.setMode(L.LINES)):ht.setMode(L.TRIANGLES);else if(K.isLine){let et=$.linewidth;et===void 0&&(et=1),Q.setLineWidth(et*Pe()),K.isLineSegments?ht.setMode(L.LINES):K.isLineLoop?ht.setMode(L.LINE_LOOP):ht.setMode(L.LINE_STRIP)}else K.isPoints?ht.setMode(L.POINTS):K.isSprite&&ht.setMode(L.TRIANGLES);if(K.isInstancedMesh)ht.renderInstances(mt,_t,K.count);else if(Y.isInstancedBufferGeometry){const et=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,xr=Math.min(Y.instanceCount,et);ht.renderInstances(mt,_t,xr)}else ht.render(mt,_t)};function ke(R,O,Y){R.transparent===!0&&R.side===di&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,gr(R,O,Y),R.side=hr,R.needsUpdate=!0,gr(R,O,Y),R.side=di):gr(R,O,Y)}this.compile=function(R,O,Y=null){Y===null&&(Y=R),m=ie.get(Y),m.init(),x.push(m),Y.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),R!==Y&&R.traverseVisible(function(K){K.isLight&&K.layers.test(O.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights(g._useLegacyLights);const $=new Set;return R.traverse(function(K){const we=K.material;if(we)if(Array.isArray(we))for(let Ie=0;Ie<we.length;Ie++){const Ge=we[Ie];ke(Ge,Y,K),$.add(Ge)}else ke(we,Y,K),$.add(we)}),x.pop(),m=null,$},this.compileAsync=function(R,O,Y=null){const $=this.compile(R,O,Y);return new Promise(K=>{function we(){if($.forEach(function(Ie){ye.get(Ie).currentProgram.isReady()&&$.delete(Ie)}),$.size===0){K(R);return}setTimeout(we,10)}ee.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ze=null;function xt(R){Ze&&Ze(R)}function $t(){Ut.stop()}function ot(){Ut.start()}const Ut=new Jv;Ut.setAnimationLoop(xt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(R){Ze=R,Te.setAnimationLoop(R),R===null?Ut.stop():Ut.start()},Te.addEventListener("sessionstart",$t),Te.addEventListener("sessionend",ot),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(O),O=Te.getCamera()),R.isScene===!0&&R.onBeforeRender(g,R,O,A),m=ie.get(R,x.length),m.init(),x.push(m),De.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),me.setFromProjectionMatrix(De),Me=this.localClippingEnabled,xe=de.init(this.clippingPlanes,Me),y=Z.get(R,h.length),y.init(),h.push(y),Dn(R,O,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort(z,H),this.info.render.frame++,xe===!0&&de.beginShadows();const Y=m.state.shadowsArray;if(se.render(Y,R,O),xe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset(),ce.render(y,R),m.setupLights(g._useLegacyLights),O.isArrayCamera){const $=O.cameras;for(let K=0,we=$.length;K<we;K++){const Ie=$[K];ts(y,R,Ie,Ie.viewport)}}else ts(y,R,O);A!==null&&(Ee.updateMultisampleRenderTarget(A),Ee.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(g,R,O),Le.resetDefaultState(),P=-1,M=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,h.pop(),h.length>0?y=h[h.length-1]:y=null};function Dn(R,O,Y,$){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||me.intersectsSprite(R)){$&&ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(De);const Ie=w.update(R),Ge=R.material;Ge.visible&&y.push(R,Ie,Ge,Y,ze.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||me.intersectsObject(R))){const Ie=w.update(R),Ge=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ze.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ze.copy(Ie.boundingSphere.center)),ze.applyMatrix4(R.matrixWorld).applyMatrix4(De)),Array.isArray(Ge)){const je=Ie.groups;for(let Ke=0,Ye=je.length;Ke<Ye;Ke++){const $e=je[Ke],mt=Ge[$e.materialIndex];mt&&mt.visible&&y.push(R,Ie,mt,Y,ze.z,$e)}}else Ge.visible&&y.push(R,Ie,Ge,Y,ze.z,null)}}const we=R.children;for(let Ie=0,Ge=we.length;Ie<Ge;Ie++)Dn(we[Ie],O,Y,$)}function ts(R,O,Y,$){const K=R.opaque,we=R.transmissive,Ie=R.transparent;m.setupLightsView(Y),xe===!0&&de.setGlobalState(g.clippingPlanes,Y),we.length>0&&ns(K,we,O,Y),$&&Q.viewport(T.copy($)),K.length>0&&is(K,O,Y),we.length>0&&is(we,O,Y),Ie.length>0&&is(Ie,O,Y),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function ns(R,O,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;const we=ae.isWebGL2;Re===null&&(Re=new Yr(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?ga:lr,minFilter:ma,samples:we?4:0})),g.getDrawingBufferSize(Ne),we?Re.setSize(Ne.x,Ne.y):Re.setSize(hc(Ne.x),hc(Ne.y));const Ie=g.getRenderTarget();g.setRenderTarget(Re),g.getClearColor(te),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear();const Ge=g.toneMapping;g.toneMapping=ar,is(R,Y,$),Ee.updateMultisampleRenderTarget(Re),Ee.updateRenderTargetMipmap(Re);let je=!1;for(let Ke=0,Ye=O.length;Ke<Ye;Ke++){const $e=O[Ke],mt=$e.object,qt=$e.geometry,_t=$e.material,Un=$e.group;if(_t.side===di&&mt.layers.test($.layers)){const ht=_t.side;_t.side=Sn,_t.needsUpdate=!0,mr(mt,Y,$,qt,_t,Un),_t.side=ht,_t.needsUpdate=!0,je=!0}}je===!0&&(Ee.updateMultisampleRenderTarget(Re),Ee.updateRenderTargetMipmap(Re)),g.setRenderTarget(Ie),g.setClearColor(te,D),g.toneMapping=Ge}function is(R,O,Y){const $=O.isScene===!0?O.overrideMaterial:null;for(let K=0,we=R.length;K<we;K++){const Ie=R[K],Ge=Ie.object,je=Ie.geometry,Ke=$===null?Ie.material:$,Ye=Ie.group;Ge.layers.test(Y.layers)&&mr(Ge,O,Y,je,Ke,Ye)}}function mr(R,O,Y,$,K,we){R.onBeforeRender(g,O,Y,$,K,we),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(g,O,Y,$,R,we),K.transparent===!0&&K.side===di&&K.forceSinglePass===!1?(K.side=Sn,K.needsUpdate=!0,g.renderBufferDirect(Y,O,$,K,R,we),K.side=hr,K.needsUpdate=!0,g.renderBufferDirect(Y,O,$,K,R,we),K.side=di):g.renderBufferDirect(Y,O,$,K,R,we),R.onAfterRender(g,O,Y,$,K,we)}function gr(R,O,Y){O.isScene!==!0&&(O=We);const $=ye.get(R),K=m.state.lights,we=m.state.shadowsArray,Ie=K.state.version,Ge=W.getParameters(R,K.state,we,O,Y),je=W.getProgramCacheKey(Ge);let Ke=$.programs;$.environment=R.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(R.isMeshStandardMaterial?Xe:Fe).get(R.envMap||$.environment),Ke===void 0&&(R.addEventListener("dispose",ue),Ke=new Map,$.programs=Ke);let Ye=Ke.get(je);if(Ye!==void 0){if($.currentProgram===Ye&&$.lightsStateVersion===Ie)return vr(R,Ge),Ye}else Ge.uniforms=W.getUniforms(R),R.onBuild(Y,Ge,g),R.onBeforeCompile(Ge,g),Ye=W.acquireProgram(Ge,je),Ke.set(je,Ye),$.uniforms=Ge.uniforms;const $e=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($e.clippingPlanes=de.uniform),vr(R,Ge),$.needsLights=sn(R),$.lightsStateVersion=Ie,$.needsLights&&($e.ambientLightColor.value=K.state.ambient,$e.lightProbe.value=K.state.probe,$e.directionalLights.value=K.state.directional,$e.directionalLightShadows.value=K.state.directionalShadow,$e.spotLights.value=K.state.spot,$e.spotLightShadows.value=K.state.spotShadow,$e.rectAreaLights.value=K.state.rectArea,$e.ltc_1.value=K.state.rectAreaLTC1,$e.ltc_2.value=K.state.rectAreaLTC2,$e.pointLights.value=K.state.point,$e.pointLightShadows.value=K.state.pointShadow,$e.hemisphereLights.value=K.state.hemi,$e.directionalShadowMap.value=K.state.directionalShadowMap,$e.directionalShadowMatrix.value=K.state.directionalShadowMatrix,$e.spotShadowMap.value=K.state.spotShadowMap,$e.spotLightMatrix.value=K.state.spotLightMatrix,$e.spotLightMap.value=K.state.spotLightMap,$e.pointShadowMap.value=K.state.pointShadowMap,$e.pointShadowMatrix.value=K.state.pointShadowMatrix),$.currentProgram=Ye,$.uniformsList=null,Ye}function rs(R){if(R.uniformsList===null){const O=R.currentProgram.getUniforms();R.uniformsList=Ul.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function vr(R,O){const Y=ye.get(R);Y.outputColorSpace=O.outputColorSpace,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function cf(R,O,Y,$,K){O.isScene!==!0&&(O=We),Ee.resetTextureUnits();const we=O.fog,Ie=$.isMeshStandardMaterial?O.environment:null,Ge=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ni,je=($.isMeshStandardMaterial?Xe:Fe).get($.envMap||Ie),Ke=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ye=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),$e=!!Y.morphAttributes.position,mt=!!Y.morphAttributes.normal,qt=!!Y.morphAttributes.color;let _t=ar;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(_t=g.toneMapping);const Un=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ht=Un!==void 0?Un.length:0,et=ye.get($),xr=m.state.lights;if(xe===!0&&(Me===!0||R!==M)){const at=R===M&&$.id===P;de.setState($,R,at)}let yt=!1;$.version===et.__version?(et.needsLights&&et.lightsStateVersion!==xr.state.version||et.outputColorSpace!==Ge||K.isInstancedMesh&&et.instancing===!1||!K.isInstancedMesh&&et.instancing===!0||K.isSkinnedMesh&&et.skinning===!1||!K.isSkinnedMesh&&et.skinning===!0||K.isInstancedMesh&&et.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&et.instancingColor===!1&&K.instanceColor!==null||et.envMap!==je||$.fog===!0&&et.fog!==we||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==de.numPlanes||et.numIntersection!==de.numIntersection)||et.vertexAlphas!==Ke||et.vertexTangents!==Ye||et.morphTargets!==$e||et.morphNormals!==mt||et.morphColors!==qt||et.toneMapping!==_t||ae.isWebGL2===!0&&et.morphTargetsCount!==ht)&&(yt=!0):(yt=!0,et.__version=$.version);let oi=et.currentProgram;yt===!0&&(oi=gr($,O,K));let ba=!1,Ui=!1,He=!1;const Oe=oi.getUniforms(),tt=et.uniforms;if(Q.useProgram(oi.program)&&(ba=!0,Ui=!0,He=!0),$.id!==P&&(P=$.id,Ui=!0),ba||M!==R){Oe.setValue(L,"projectionMatrix",R.projectionMatrix),Oe.setValue(L,"viewMatrix",R.matrixWorldInverse);const at=Oe.map.cameraPosition;at!==void 0&&at.setValue(L,ze.setFromMatrixPosition(R.matrixWorld)),ae.logarithmicDepthBuffer&&Oe.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Oe.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ui=!0,He=!0)}if(K.isSkinnedMesh){Oe.setOptional(L,K,"bindMatrix"),Oe.setOptional(L,K,"bindMatrixInverse");const at=K.skeleton;at&&(ae.floatVertexTextures?(at.boneTexture===null&&at.computeBoneTexture(),Oe.setValue(L,"boneTexture",at.boneTexture,Ee),Oe.setValue(L,"boneTextureSize",at.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const bt=Y.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0&&ae.isWebGL2===!0)&&N.update(K,Y,oi),(Ui||et.receiveShadow!==K.receiveShadow)&&(et.receiveShadow=K.receiveShadow,Oe.setValue(L,"receiveShadow",K.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(tt.envMap.value=je,tt.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),Ui&&(Oe.setValue(L,"toneMappingExposure",g.toneMappingExposure),et.needsLights&&ss(tt,He),we&&$.fog===!0&&ne.refreshFogUniforms(tt,we),ne.refreshMaterialUniforms(tt,$,q,X,Re),Ul.upload(L,rs(et),tt,Ee)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ul.upload(L,rs(et),tt,Ee),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Oe.setValue(L,"center",K.center),Oe.setValue(L,"modelViewMatrix",K.modelViewMatrix),Oe.setValue(L,"normalMatrix",K.normalMatrix),Oe.setValue(L,"modelMatrix",K.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const at=$.uniformsGroups;for(let pn=0,_r=at.length;pn<_r;pn++)if(ae.isWebGL2){const In=at[pn];Ue.update(In,oi),Ue.bind(In,oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return oi}function ss(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function sn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,O,Y){ye.get(R.texture).__webglTexture=O,ye.get(R.depthTexture).__webglTexture=Y;const $=ye.get(R);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,O){const Y=ye.get(R);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,Y=0){A=R,E=O,C=Y;let $=!0,K=null,we=!1,Ie=!1;if(R){const je=ye.get(R);je.__useDefaultFramebuffer!==void 0?(Q.bindFramebuffer(L.FRAMEBUFFER,null),$=!1):je.__webglFramebuffer===void 0?Ee.setupRenderTarget(R):je.__hasExternalTextures&&Ee.rebindTextures(R,ye.get(R.texture).__webglTexture,ye.get(R.depthTexture).__webglTexture);const Ke=R.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ie=!0);const Ye=ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[O])?K=Ye[O][Y]:K=Ye[O],we=!0):ae.isWebGL2&&R.samples>0&&Ee.useMultisampledRTT(R)===!1?K=ye.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?K=Ye[Y]:K=Ye,T.copy(R.viewport),F.copy(R.scissor),j=R.scissorTest}else T.copy(G).multiplyScalar(q).floor(),F.copy(I).multiplyScalar(q).floor(),j=B;if(Q.bindFramebuffer(L.FRAMEBUFFER,K)&&ae.drawBuffers&&$&&Q.drawBuffers(R,K),Q.viewport(T),Q.scissor(F),Q.setScissorTest(j),we){const je=ye.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,je.__webglTexture,Y)}else if(Ie){const je=ye.get(R.texture),Ke=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.__webglTexture,Y||0,Ke)}P=-1},this.readRenderTargetPixels=function(R,O,Y,$,K,we,Ie){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ge=Ge[Ie]),Ge){Q.bindFramebuffer(L.FRAMEBUFFER,Ge);try{const je=R.texture,Ke=je.format,Ye=je.type;if(Ke!==ti&&Be.convert(Ke)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const $e=Ye===ga&&(ee.has("EXT_color_buffer_half_float")||ae.isWebGL2&&ee.has("EXT_color_buffer_float"));if(Ye!==lr&&Be.convert(Ye)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ye===Zi&&(ae.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float")))&&!$e){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-$&&Y>=0&&Y<=R.height-K&&L.readPixels(O,Y,$,K,Be.convert(Ke),Be.convert(Ye),we)}finally{const je=A!==null?ye.get(A).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,je)}}},this.copyFramebufferToTexture=function(R,O,Y=0){const $=Math.pow(2,-Y),K=Math.floor(O.image.width*$),we=Math.floor(O.image.height*$);Ee.setTexture2D(O,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,R.x,R.y,K,we),Q.unbindTexture()},this.copyTextureToTexture=function(R,O,Y,$=0){const K=O.image.width,we=O.image.height,Ie=Be.convert(Y.format),Ge=Be.convert(Y.type);Ee.setTexture2D(Y,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Y.unpackAlignment),O.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,$,R.x,R.y,K,we,Ie,Ge,O.image.data):O.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,$,R.x,R.y,O.mipmaps[0].width,O.mipmaps[0].height,Ie,O.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,$,R.x,R.y,Ie,Ge,O.image),$===0&&Y.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Q.unbindTexture()},this.copyTextureToTexture3D=function(R,O,Y,$,K=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const we=R.max.x-R.min.x+1,Ie=R.max.y-R.min.y+1,Ge=R.max.z-R.min.z+1,je=Be.convert($.format),Ke=Be.convert($.type);let Ye;if($.isData3DTexture)Ee.setTexture3D($,0),Ye=L.TEXTURE_3D;else if($.isDataArrayTexture)Ee.setTexture2DArray($,0),Ye=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);const $e=L.getParameter(L.UNPACK_ROW_LENGTH),mt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),qt=L.getParameter(L.UNPACK_SKIP_PIXELS),_t=L.getParameter(L.UNPACK_SKIP_ROWS),Un=L.getParameter(L.UNPACK_SKIP_IMAGES),ht=Y.isCompressedTexture?Y.mipmaps[0]:Y.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,ht.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ht.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,R.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,R.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,R.min.z),Y.isDataTexture||Y.isData3DTexture?L.texSubImage3D(Ye,K,O.x,O.y,O.z,we,Ie,Ge,je,Ke,ht.data):Y.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Ye,K,O.x,O.y,O.z,we,Ie,Ge,je,ht.data)):L.texSubImage3D(Ye,K,O.x,O.y,O.z,we,Ie,Ge,je,Ke,ht),L.pixelStorei(L.UNPACK_ROW_LENGTH,$e),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qt),L.pixelStorei(L.UNPACK_SKIP_ROWS,_t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Un),K===0&&$.generateMipmaps&&L.generateMipmap(Ye),Q.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?Ee.setTextureCube(R,0):R.isData3DTexture?Ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ee.setTexture2DArray(R,0):Ee.setTexture2D(R,0),Q.unbindTexture()},this.resetState=function(){E=0,C=0,A=null,Q.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===Zd?"display-p3":"srgb",n.unpackColorSpace=ct.workingColorSpace===Dc?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Mt?Hr:zv}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Hr?Mt:Ni}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class OT extends rx{}OT.prototype.isWebGL1Renderer=!0;class Yo{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=n,this.far=i}clone(){return new Yo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class FT extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}}class sx extends ho{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xm=new Rt,qh=new Qd,gl=new Uc,vl=new U;class zT extends Wt{constructor(e=new Nn,n=new sx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(r),gl.radius+=s,e.ray.intersectsSphere(gl)===!1)return;Xm.copy(r).invert(),qh.copy(e.ray).applyMatrix4(Xm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=d,y=p;v<y;v++){const m=c.getX(v);vl.fromBufferAttribute(f,m),Ym(vl,m,l,r,e,n,this)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,y=p;v<y;v++)vl.fromBufferAttribute(f,v),Ym(vl,v,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ym(t,e,n,i,r,s,o){const a=qh.distanceSqToPoint(t);if(a<n){const l=new U;qh.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class po extends Mn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],d=i[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new ve:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){const i=new U,r=[],s=[],o=[],a=new U,l=new Rt;for(let p=0;p<=e;p++){const v=p/e;r[p]=this.getTangentAt(v,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(kt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(kt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],p*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class nf extends mi{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n){const i=n||new ve,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class BT extends nf{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function rf(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,p*=u,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const xl=new U,Bu=new rf,Hu=new rf,Gu=new rf;class HT extends mi{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new U){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(xl.subVectors(r[0],r[1]).add(r[0]),c=xl);const f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(xl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=xl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),v<1e-4&&(v=y),m<1e-4&&(m=y),Bu.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,v,y,m),Hu.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,v,y,m),Gu.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,v,y,m)}else this.curveType==="catmullrom"&&(Bu.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Hu.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Gu.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Bu.calc(l),Hu.calc(l),Gu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $m(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function GT(t,e){const n=1-t;return n*n*e}function VT(t,e){return 2*(1-t)*t*e}function WT(t,e){return t*t*e}function $o(t,e,n,i){return GT(t,e)+VT(t,n)+WT(t,i)}function jT(t,e){const n=1-t;return n*n*n*e}function XT(t,e){const n=1-t;return 3*n*n*t*e}function YT(t,e){return 3*(1-t)*t*t*e}function $T(t,e){return t*t*t*e}function qo(t,e,n,i,r){return jT(t,e)+XT(t,n)+YT(t,i)+$T(t,r)}class ox extends mi{constructor(e=new ve,n=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new ve){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qo(e,r.x,s.x,o.x,a.x),qo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qT extends mi{constructor(e=new U,n=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new U){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qo(e,r.x,s.x,o.x,a.x),qo(e,r.y,s.y,o.y,a.y),qo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ax extends mi{constructor(e=new ve,n=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ve){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ve){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class KT extends mi{constructor(e=new U,n=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new U){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new U){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lx extends mi{constructor(e=new ve,n=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ve){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set($o(e,r.x,s.x,o.x),$o(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ZT extends mi{constructor(e=new U,n=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new U){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set($o(e,r.x,s.x,o.x),$o(e,r.y,s.y,o.y),$o(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cx extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ve){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set($m(a,l.x,c.x,u.x,f.x),$m(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new ve().fromArray(r))}return this}}var Kh=Object.freeze({__proto__:null,ArcCurve:BT,CatmullRomCurve3:HT,CubicBezierCurve:ox,CubicBezierCurve3:qT,EllipseCurve:nf,LineCurve:ax,LineCurve3:KT,QuadraticBezierCurve:lx,QuadraticBezierCurve3:ZT,SplineCurve:cx});class JT extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kh[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new Kh[r.type]().fromJSON(r))}return this}}class qm extends JT{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new ax(this.currentPoint.clone(),new ve(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new lx(this.currentPoint.clone(),new ve(e,n),new ve(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,o){const a=new ox(this.currentPoint.clone(),new ve(e,n),new ve(i,r),new ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new cx(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,r,s,o),this}absarc(e,n,i,r,s,o){return this.absellipse(e,n,i,i,r,s,o),this}ellipse(e,n,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,o,a,l),this}absellipse(e,n,i,r,s,o,a,l){const c=new nf(e,n,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class xa extends Nn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],d=[],p=[];let v=0;const y=[],m=i/2;let h=0;x(),o===!1&&(e>0&&g(!0),n>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new Ft(f,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(p,2));function x(){const S=new U,E=new U;let C=0;const A=(n-e)/i;for(let P=0;P<=s;P++){const M=[],T=P/s,F=T*(n-e)+e;for(let j=0;j<=r;j++){const te=j/r,D=te*l+a,V=Math.sin(D),X=Math.cos(D);E.x=F*V,E.y=-T*i+m,E.z=F*X,f.push(E.x,E.y,E.z),S.set(V,A,X).normalize(),d.push(S.x,S.y,S.z),p.push(te,1-T),M.push(v++)}y.push(M)}for(let P=0;P<r;P++)for(let M=0;M<s;M++){const T=y[M][P],F=y[M+1][P],j=y[M+1][P+1],te=y[M][P+1];u.push(T,F,te),u.push(F,j,te),C+=6}c.addGroup(h,C,0),h+=C}function g(S){const E=v,C=new ve,A=new U;let P=0;const M=S===!0?e:n,T=S===!0?1:-1;for(let j=1;j<=r;j++)f.push(0,m*T,0),d.push(0,T,0),p.push(.5,.5),v++;const F=v;for(let j=0;j<=r;j++){const D=j/r*l+a,V=Math.cos(D),X=Math.sin(D);A.x=M*X,A.y=m*T,A.z=M*V,f.push(A.x,A.y,A.z),d.push(0,T,0),C.x=V*.5+.5,C.y=X*.5*T+.5,p.push(C.x,C.y),v++}for(let j=0;j<r;j++){const te=E+j,D=F+j;S===!0?u.push(D,D+1,te):u.push(D+1,D,te),P+=3}c.addGroup(h,P,S===!0?1:2),h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ko extends xa{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ko(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sf extends Nn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(s.slice(),3)),this.setAttribute("uv",new Ft(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const g=new U,S=new U,E=new U;for(let C=0;C<n.length;C+=3)p(n[C+0],g),p(n[C+1],S),p(n[C+2],E),l(g,S,E,x)}function l(x,g,S,E){const C=E+1,A=[];for(let P=0;P<=C;P++){A[P]=[];const M=x.clone().lerp(S,P/C),T=g.clone().lerp(S,P/C),F=C-P;for(let j=0;j<=F;j++)j===0&&P===C?A[P][j]=M:A[P][j]=M.clone().lerp(T,j/F)}for(let P=0;P<C;P++)for(let M=0;M<2*(C-P)-1;M++){const T=Math.floor(M/2);M%2===0?(d(A[P][T+1]),d(A[P+1][T]),d(A[P][T])):(d(A[P][T+1]),d(A[P+1][T+1]),d(A[P+1][T]))}}function c(x){const g=new U;for(let S=0;S<s.length;S+=3)g.x=s[S+0],g.y=s[S+1],g.z=s[S+2],g.normalize().multiplyScalar(x),s[S+0]=g.x,s[S+1]=g.y,s[S+2]=g.z}function u(){const x=new U;for(let g=0;g<s.length;g+=3){x.x=s[g+0],x.y=s[g+1],x.z=s[g+2];const S=m(x)/2/Math.PI+.5,E=h(x)/Math.PI+.5;o.push(S,1-E)}v(),f()}function f(){for(let x=0;x<o.length;x+=6){const g=o[x+0],S=o[x+2],E=o[x+4],C=Math.max(g,S,E),A=Math.min(g,S,E);C>.9&&A<.1&&(g<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function p(x,g){const S=x*3;g.x=e[S+0],g.y=e[S+1],g.z=e[S+2]}function v(){const x=new U,g=new U,S=new U,E=new U,C=new ve,A=new ve,P=new ve;for(let M=0,T=0;M<s.length;M+=9,T+=6){x.set(s[M+0],s[M+1],s[M+2]),g.set(s[M+3],s[M+4],s[M+5]),S.set(s[M+6],s[M+7],s[M+8]),C.set(o[T+0],o[T+1]),A.set(o[T+2],o[T+3]),P.set(o[T+4],o[T+5]),E.copy(x).add(g).add(S).divideScalar(3);const F=m(E);y(C,T+0,x,F),y(A,T+2,g,F),y(P,T+4,S,F)}}function y(x,g,S,E){E<0&&x.x===1&&(o[g]=x.x-1),S.x===0&&S.z===0&&(o[g]=E/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sf(e.vertices,e.indices,e.radius,e.details)}}class fc extends sf{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new fc(e.radius,e.detail)}}class Cs extends qm{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new qm().fromJSON(r))}return this}}const QT={triangulate:function(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=ux(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,f,d,p;if(i&&(s=rA(t,e,s,n)),t.length>80*n){a=c=t[0],l=u=t[1];for(let v=n;v<r;v+=n)f=t[v],d=t[v+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);p=Math.max(c-a,u-l),p=p!==0?32767/p:0}return _a(s,o,n,a,l,p,0),o}};function ux(t,e,n,i,r){let s,o;if(r===mA(t,e,n,i)>0)for(s=e;s<n;s+=i)o=Km(s,t[s],t[s+1],o);else for(s=n-i;s>=e;s-=i)o=Km(s,t[s],t[s+1],o);return o&&Oc(o,o.next)&&(Sa(o),o=o.next),o}function Kr(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Oc(n,n.next)||Et(n.prev,n,n.next)===0)){if(Sa(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function _a(t,e,n,i,r,s,o){if(!t)return;!o&&s&&cA(t,i,r,s);let a=t,l,c;for(;t.prev!==t.next;){if(l=t.prev,c=t.next,s?tA(t,i,r,s):eA(t)){e.push(l.i/n|0),e.push(t.i/n|0),e.push(c.i/n|0),Sa(t),t=c.next,a=c.next;continue}if(t=c,t===a){o?o===1?(t=nA(Kr(t),e,n),_a(t,e,n,i,r,s,2)):o===2&&iA(t,e,n,i,r,s):_a(Kr(t),e,n,i,r,s,1);break}}}function eA(t){const e=t.prev,n=t,i=t.next;if(Et(e,n,i)>=0)return!1;const r=e.x,s=n.x,o=i.x,a=e.y,l=n.y,c=i.y,u=r<s?r<o?r:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c;let v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=d&&v.y>=f&&v.y<=p&&Hs(r,a,s,l,o,c,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function tA(t,e,n,i){const r=t.prev,s=t,o=t.next;if(Et(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,v=u<f?u<d?u:d:f<d?f:d,y=a>l?a>c?a:c:l>c?l:c,m=u>f?u>d?u:d:f>d?f:d,h=Zh(p,v,e,n,i),x=Zh(y,m,e,n,i);let g=t.prevZ,S=t.nextZ;for(;g&&g.z>=h&&S&&S.z<=x;){if(g.x>=p&&g.x<=y&&g.y>=v&&g.y<=m&&g!==r&&g!==o&&Hs(a,u,l,f,c,d,g.x,g.y)&&Et(g.prev,g,g.next)>=0||(g=g.prevZ,S.x>=p&&S.x<=y&&S.y>=v&&S.y<=m&&S!==r&&S!==o&&Hs(a,u,l,f,c,d,S.x,S.y)&&Et(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;g&&g.z>=h;){if(g.x>=p&&g.x<=y&&g.y>=v&&g.y<=m&&g!==r&&g!==o&&Hs(a,u,l,f,c,d,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;S&&S.z<=x;){if(S.x>=p&&S.x<=y&&S.y>=v&&S.y<=m&&S!==r&&S!==o&&Hs(a,u,l,f,c,d,S.x,S.y)&&Et(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function nA(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!Oc(r,s)&&hx(r,i,i.next,s)&&ya(r,s)&&ya(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),Sa(i),Sa(i.next),i=t=s),i=i.next}while(i!==t);return Kr(i)}function iA(t,e,n,i,r,s){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dA(o,a)){let l=dx(o,a);o=Kr(o,o.next),l=Kr(l,l.next),_a(o,e,n,i,r,s,0),_a(l,e,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==t)}function rA(t,e,n,i){const r=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*i,l=s<o-1?e[s+1]*i:t.length,c=ux(t,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(hA(c));for(r.sort(sA),s=0;s<r.length;s++)n=oA(r[s],n);return n}function sA(t,e){return t.x-e.x}function oA(t,e){const n=aA(t,e);if(!n)return e;const i=dx(n,t);return Kr(i,i.next),Kr(n,n.next)}function aA(t,e){let n=e,i=-1/0,r;const s=t.x,o=t.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){const d=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=s&&d>i&&(i=d,r=n.x<n.next.x?n:n.next,d===s))return r}n=n.next}while(n!==e);if(!r)return null;const a=r,l=r.x,c=r.y;let u=1/0,f;n=r;do s>=n.x&&n.x>=l&&s!==n.x&&Hs(o<c?s:i,o,l,c,o<c?i:s,o,n.x,n.y)&&(f=Math.abs(o-n.y)/(s-n.x),ya(n,t)&&(f<u||f===u&&(n.x>r.x||n.x===r.x&&lA(r,n)))&&(r=n,u=f)),n=n.next;while(n!==a);return r}function lA(t,e){return Et(t.prev,t,e.prev)<0&&Et(e.next,t,t.next)<0}function cA(t,e,n,i){let r=t;do r.z===0&&(r.z=Zh(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,uA(r)}function uA(t){let e,n,i,r,s,o,a,l,c=1;do{for(n=t,t=null,s=null,o=0;n;){for(o++,i=n,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||n.z<=i.z)?(r=n,n=n.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(o>1);return t}function Zh(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function hA(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Hs(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function dA(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!fA(t,e)&&(ya(t,e)&&ya(e,t)&&pA(t,e)&&(Et(t.prev,t,e.prev)||Et(t,e.prev,e))||Oc(t,e)&&Et(t.prev,t,t.next)>0&&Et(e.prev,e,e.next)>0)}function Et(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Oc(t,e){return t.x===e.x&&t.y===e.y}function hx(t,e,n,i){const r=yl(Et(t,e,n)),s=yl(Et(t,e,i)),o=yl(Et(n,i,t)),a=yl(Et(n,i,e));return!!(r!==s&&o!==a||r===0&&_l(t,n,e)||s===0&&_l(t,i,e)||o===0&&_l(n,t,i)||a===0&&_l(n,e,i))}function _l(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function yl(t){return t>0?1:t<0?-1:0}function fA(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&hx(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ya(t,e){return Et(t.prev,t,t.next)<0?Et(t,e,t.next)>=0&&Et(t,t.prev,e)>=0:Et(t,e,t.prev)<0||Et(t,t.next,e)<0}function pA(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function dx(t,e){const n=new Jh(t.i,t.x,t.y),i=new Jh(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Km(t,e,n,i){const r=new Jh(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Sa(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Jh(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mA(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}class Zo{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Zo.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];Zm(e),Jm(i,e);let o=e.length;n.forEach(Zm);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,Jm(i,n[l]);const a=QT.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Zm(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Jm(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Nr extends Nn{constructor(e=new Cs([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Ft(r,3)),this.setAttribute("uv",new Ft(s,2)),this.computeVertexNormals();function o(a){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1;let d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,v=n.bevelSize!==void 0?n.bevelSize:p-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const h=n.extrudePath,x=n.UVGenerator!==void 0?n.UVGenerator:gA;let g,S=!1,E,C,A,P;h&&(g=h.getSpacedPoints(u),S=!0,d=!1,E=h.computeFrenetFrames(u,!1),C=new U,A=new U,P=new U),d||(m=0,p=0,v=0,y=0);const M=a.extractPoints(c);let T=M.shape;const F=M.holes;if(!Zo.isClockWise(T)){T=T.reverse();for(let L=0,he=F.length;L<he;L++){const ee=F[L];Zo.isClockWise(ee)&&(F[L]=ee.reverse())}}const te=Zo.triangulateShape(T,F),D=T;for(let L=0,he=F.length;L<he;L++){const ee=F[L];T=T.concat(ee)}function V(L,he,ee){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(he,ee)}const X=T.length,q=te.length;function z(L,he,ee){let ae,Q,Ae;const ye=L.x-he.x,Ee=L.y-he.y,Fe=ee.x-L.x,Xe=ee.y-L.y,st=ye*ye+Ee*Ee,b=ye*Xe-Ee*Fe;if(Math.abs(b)>Number.EPSILON){const w=Math.sqrt(st),W=Math.sqrt(Fe*Fe+Xe*Xe),ne=he.x-Ee/w,Z=he.y+ye/w,ie=ee.x-Xe/W,de=ee.y+Fe/W,se=((ie-ne)*Xe-(de-Z)*Fe)/(ye*Xe-Ee*Fe);ae=ne+ye*se-L.x,Q=Z+Ee*se-L.y;const ce=ae*ae+Q*Q;if(ce<=2)return new ve(ae,Q);Ae=Math.sqrt(ce/2)}else{let w=!1;ye>Number.EPSILON?Fe>Number.EPSILON&&(w=!0):ye<-Number.EPSILON?Fe<-Number.EPSILON&&(w=!0):Math.sign(Ee)===Math.sign(Xe)&&(w=!0),w?(ae=-Ee,Q=ye,Ae=Math.sqrt(st)):(ae=ye,Q=Ee,Ae=Math.sqrt(st/2))}return new ve(ae/Ae,Q/Ae)}const H=[];for(let L=0,he=D.length,ee=he-1,ae=L+1;L<he;L++,ee++,ae++)ee===he&&(ee=0),ae===he&&(ae=0),H[L]=z(D[L],D[ee],D[ae]);const G=[];let I,B=H.concat();for(let L=0,he=F.length;L<he;L++){const ee=F[L];I=[];for(let ae=0,Q=ee.length,Ae=Q-1,ye=ae+1;ae<Q;ae++,Ae++,ye++)Ae===Q&&(Ae=0),ye===Q&&(ye=0),I[ae]=z(ee[ae],ee[Ae],ee[ye]);G.push(I),B=B.concat(I)}for(let L=0;L<m;L++){const he=L/m,ee=p*Math.cos(he*Math.PI/2),ae=v*Math.sin(he*Math.PI/2)+y;for(let Q=0,Ae=D.length;Q<Ae;Q++){const ye=V(D[Q],H[Q],ae);De(ye.x,ye.y,-ee)}for(let Q=0,Ae=F.length;Q<Ae;Q++){const ye=F[Q];I=G[Q];for(let Ee=0,Fe=ye.length;Ee<Fe;Ee++){const Xe=V(ye[Ee],I[Ee],ae);De(Xe.x,Xe.y,-ee)}}}const me=v+y;for(let L=0;L<X;L++){const he=d?V(T[L],B[L],me):T[L];S?(A.copy(E.normals[0]).multiplyScalar(he.x),C.copy(E.binormals[0]).multiplyScalar(he.y),P.copy(g[0]).add(A).add(C),De(P.x,P.y,P.z)):De(he.x,he.y,0)}for(let L=1;L<=u;L++)for(let he=0;he<X;he++){const ee=d?V(T[he],B[he],me):T[he];S?(A.copy(E.normals[L]).multiplyScalar(ee.x),C.copy(E.binormals[L]).multiplyScalar(ee.y),P.copy(g[L]).add(A).add(C),De(P.x,P.y,P.z)):De(ee.x,ee.y,f/u*L)}for(let L=m-1;L>=0;L--){const he=L/m,ee=p*Math.cos(he*Math.PI/2),ae=v*Math.sin(he*Math.PI/2)+y;for(let Q=0,Ae=D.length;Q<Ae;Q++){const ye=V(D[Q],H[Q],ae);De(ye.x,ye.y,f+ee)}for(let Q=0,Ae=F.length;Q<Ae;Q++){const ye=F[Q];I=G[Q];for(let Ee=0,Fe=ye.length;Ee<Fe;Ee++){const Xe=V(ye[Ee],I[Ee],ae);S?De(Xe.x,Xe.y+g[u-1].y,g[u-1].x+ee):De(Xe.x,Xe.y,f+ee)}}}xe(),Me();function xe(){const L=r.length/3;if(d){let he=0,ee=X*he;for(let ae=0;ae<q;ae++){const Q=te[ae];Ne(Q[2]+ee,Q[1]+ee,Q[0]+ee)}he=u+m*2,ee=X*he;for(let ae=0;ae<q;ae++){const Q=te[ae];Ne(Q[0]+ee,Q[1]+ee,Q[2]+ee)}}else{for(let he=0;he<q;he++){const ee=te[he];Ne(ee[2],ee[1],ee[0])}for(let he=0;he<q;he++){const ee=te[he];Ne(ee[0]+X*u,ee[1]+X*u,ee[2]+X*u)}}i.addGroup(L,r.length/3-L,0)}function Me(){const L=r.length/3;let he=0;Re(D,he),he+=D.length;for(let ee=0,ae=F.length;ee<ae;ee++){const Q=F[ee];Re(Q,he),he+=Q.length}i.addGroup(L,r.length/3-L,1)}function Re(L,he){let ee=L.length;for(;--ee>=0;){const ae=ee;let Q=ee-1;Q<0&&(Q=L.length-1);for(let Ae=0,ye=u+m*2;Ae<ye;Ae++){const Ee=X*Ae,Fe=X*(Ae+1),Xe=he+ae+Ee,st=he+Q+Ee,b=he+Q+Fe,w=he+ae+Fe;ze(Xe,st,b,w)}}}function De(L,he,ee){l.push(L),l.push(he),l.push(ee)}function Ne(L,he,ee){We(L),We(he),We(ee);const ae=r.length/3,Q=x.generateTopUV(i,r,ae-3,ae-2,ae-1);Pe(Q[0]),Pe(Q[1]),Pe(Q[2])}function ze(L,he,ee,ae){We(L),We(he),We(ae),We(he),We(ee),We(ae);const Q=r.length/3,Ae=x.generateSideWallUV(i,r,Q-6,Q-3,Q-2,Q-1);Pe(Ae[0]),Pe(Ae[1]),Pe(Ae[3]),Pe(Ae[1]),Pe(Ae[2]),Pe(Ae[3])}function We(L){r.push(l[L*3+0]),r.push(l[L*3+1]),r.push(l[L*3+2])}function Pe(L){s.push(L.x),s.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return vA(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=n[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Kh[r.type]().fromJSON(r)),new Nr(i,e.options)}}const gA={generateTopUV:function(t,e,n,i,r){const s=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ve(s,o),new ve(a,l),new ve(c,u)]},generateSideWallUV:function(t,e,n,i,r,s){const o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[r*3],p=e[r*3+1],v=e[r*3+2],y=e[s*3],m=e[s*3+1],h=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-f),new ve(d,1-v),new ve(y,1-h)]:[new ve(a,1-l),new ve(u,1-f),new ve(p,1-v),new ve(m,1-h)]}};function vA(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class of extends Nn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new U,d=new U,p=[],v=[],y=[],m=[];for(let h=0;h<=i;h++){const x=[],g=h/i;let S=0;h===0&&o===0?S=.5/n:h===i&&l===Math.PI&&(S=-.5/n);for(let E=0;E<=n;E++){const C=E/n;f.x=-e*Math.cos(r+C*s)*Math.sin(o+g*a),f.y=e*Math.cos(o+g*a),f.z=e*Math.sin(r+C*s)*Math.sin(o+g*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(C+S,1-g),x.push(c++)}u.push(x)}for(let h=0;h<i;h++)for(let x=0;x<n;x++){const g=u[h][x+1],S=u[h][x],E=u[h+1][x],C=u[h+1][x+1];(h!==0||o>0)&&p.push(g,S,C),(h!==i-1||l<Math.PI)&&p.push(S,E,C)}this.setIndex(p),this.setAttribute("position",new Ft(v,3)),this.setAttribute("normal",new Ft(y,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new of(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ve extends ho{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bv,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qm extends Ve{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class af extends Wt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}}class xA extends af{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const Vu=new Rt,e0=new U,t0=new U;class fx{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ef,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;e0.setFromMatrixPosition(e.matrixWorld),n.position.copy(e0),t0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(t0),n.updateMatrixWorld(),Vu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const n0=new Rt,Ro=new U,Wu=new U;class _A extends fx{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ro.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ro),Wu.copy(i.position),Wu.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Wu),i.updateMatrixWorld(),r.makeTranslation(-Ro.x,-Ro.y,-Ro.z),n0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(n0)}}class yA extends af{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new _A}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class SA extends fx{constructor(){super(new Qv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class MA extends af{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new SA}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class EA{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=i0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=i0();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function i0(){return(typeof performance>"u"?Date:performance).now()}class r0{constructor(e=1,n=0,i=0){return this.radius=e,this.phi=n,this.theta=i,this}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(kt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qd);const s0={type:"change"},ju={type:"start"},o0={type:"end"},Sl=new Qd,a0=new Wi,wA=Math.cos(70*DS.DEG2RAD);class TA extends Qr{constructor(e,n){super(),this.object=e,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:cs.ROTATE,TWO:cs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(N){N.addEventListener("keydown",w),this._domElementKeyEvents=N},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",w),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(s0),i.update(),s=r.NONE},this.update=function(){const N=new U,le=new $r().setFromUnitVectors(e.up,new U(0,1,0)),re=le.clone().invert(),Be=new U,Le=new $r,Ue=new U,be=2*Math.PI;return function(Qe=null){const k=i.object.position;N.copy(k).sub(i.target),N.applyQuaternion(le),a.setFromVector3(N),i.autoRotate&&s===r.NONE&&F(M(Qe)),i.enableDamping?(a.theta+=l.theta*i.dampingFactor,a.phi+=l.phi*i.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let _e=i.minAzimuthAngle,ue=i.maxAzimuthAngle;isFinite(_e)&&isFinite(ue)&&(_e<-Math.PI?_e+=be:_e>Math.PI&&(_e-=be),ue<-Math.PI?ue+=be:ue>Math.PI&&(ue-=be),_e<=ue?a.theta=Math.max(_e,Math.min(ue,a.theta)):a.theta=a.theta>(_e+ue)/2?Math.max(_e,a.theta):Math.min(ue,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(u,i.dampingFactor):i.target.add(u),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&C||i.object.isOrthographicCamera?a.radius=H(a.radius):a.radius=H(a.radius*c),N.setFromSpherical(a),N.applyQuaternion(re),k.copy(i.target).add(N),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,u.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),u.set(0,0,0));let J=!1;if(i.zoomToCursor&&C){let ge=null;if(i.object.isPerspectiveCamera){const ke=N.length();ge=H(ke*c);const Ze=ke-ge;i.object.position.addScaledVector(S,Ze),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){const ke=new U(E.x,E.y,0);ke.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),J=!0;const Ze=new U(E.x,E.y,0);Ze.unproject(i.object),i.object.position.sub(Ze).add(ke),i.object.updateMatrixWorld(),ge=N.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;ge!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(ge).add(i.object.position):(Sl.origin.copy(i.object.position),Sl.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(Sl.direction))<wA?e.lookAt(i.target):(a0.setFromNormalAndCoplanarPoint(i.object.up,i.target),Sl.intersectPlane(a0,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),J=!0);return c=1,C=!1,J||Be.distanceToSquared(i.object.position)>o||8*(1-Le.dot(i.object.quaternion))>o||Ue.distanceToSquared(i.target)>0?(i.dispatchEvent(s0),Be.copy(i.object.position),Le.copy(i.object.quaternion),Ue.copy(i.target),J=!1,!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",Z),i.domElement.removeEventListener("pointerdown",ye),i.domElement.removeEventListener("pointercancel",Fe),i.domElement.removeEventListener("wheel",b),i.domElement.removeEventListener("pointermove",Ee),i.domElement.removeEventListener("pointerup",Fe),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",w),i._domElementKeyEvents=null)};const i=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const o=1e-6,a=new r0,l=new r0;let c=1;const u=new U,f=new ve,d=new ve,p=new ve,v=new ve,y=new ve,m=new ve,h=new ve,x=new ve,g=new ve,S=new U,E=new ve;let C=!1;const A=[],P={};function M(N){return N!==null?2*Math.PI/60*i.autoRotateSpeed*N:2*Math.PI/60/60*i.autoRotateSpeed}function T(){return Math.pow(.95,i.zoomSpeed)}function F(N){l.theta-=N}function j(N){l.phi-=N}const te=function(){const N=new U;return function(re,Be){N.setFromMatrixColumn(Be,0),N.multiplyScalar(-re),u.add(N)}}(),D=function(){const N=new U;return function(re,Be){i.screenSpacePanning===!0?N.setFromMatrixColumn(Be,1):(N.setFromMatrixColumn(Be,0),N.crossVectors(i.object.up,N)),N.multiplyScalar(re),u.add(N)}}(),V=function(){const N=new U;return function(re,Be){const Le=i.domElement;if(i.object.isPerspectiveCamera){const Ue=i.object.position;N.copy(Ue).sub(i.target);let be=N.length();be*=Math.tan(i.object.fov/2*Math.PI/180),te(2*re*be/Le.clientHeight,i.object.matrix),D(2*Be*be/Le.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(te(re*(i.object.right-i.object.left)/i.object.zoom/Le.clientWidth,i.object.matrix),D(Be*(i.object.top-i.object.bottom)/i.object.zoom/Le.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function X(N){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function q(N){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function z(N){if(!i.zoomToCursor)return;C=!0;const le=i.domElement.getBoundingClientRect(),re=N.clientX-le.left,Be=N.clientY-le.top,Le=le.width,Ue=le.height;E.x=re/Le*2-1,E.y=-(Be/Ue)*2+1,S.set(E.x,E.y,1).unproject(i.object).sub(i.object.position).normalize()}function H(N){return Math.max(i.minDistance,Math.min(i.maxDistance,N))}function G(N){f.set(N.clientX,N.clientY)}function I(N){z(N),h.set(N.clientX,N.clientY)}function B(N){v.set(N.clientX,N.clientY)}function me(N){d.set(N.clientX,N.clientY),p.subVectors(d,f).multiplyScalar(i.rotateSpeed);const le=i.domElement;F(2*Math.PI*p.x/le.clientHeight),j(2*Math.PI*p.y/le.clientHeight),f.copy(d),i.update()}function xe(N){x.set(N.clientX,N.clientY),g.subVectors(x,h),g.y>0?X(T()):g.y<0&&q(T()),h.copy(x),i.update()}function Me(N){y.set(N.clientX,N.clientY),m.subVectors(y,v).multiplyScalar(i.panSpeed),V(m.x,m.y),v.copy(y),i.update()}function Re(N){z(N),N.deltaY<0?q(T()):N.deltaY>0&&X(T()),i.update()}function De(N){let le=!1;switch(N.code){case i.keys.UP:N.ctrlKey||N.metaKey||N.shiftKey?j(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):V(0,i.keyPanSpeed),le=!0;break;case i.keys.BOTTOM:N.ctrlKey||N.metaKey||N.shiftKey?j(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):V(0,-i.keyPanSpeed),le=!0;break;case i.keys.LEFT:N.ctrlKey||N.metaKey||N.shiftKey?F(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):V(i.keyPanSpeed,0),le=!0;break;case i.keys.RIGHT:N.ctrlKey||N.metaKey||N.shiftKey?F(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):V(-i.keyPanSpeed,0),le=!0;break}le&&(N.preventDefault(),i.update())}function Ne(){if(A.length===1)f.set(A[0].pageX,A[0].pageY);else{const N=.5*(A[0].pageX+A[1].pageX),le=.5*(A[0].pageY+A[1].pageY);f.set(N,le)}}function ze(){if(A.length===1)v.set(A[0].pageX,A[0].pageY);else{const N=.5*(A[0].pageX+A[1].pageX),le=.5*(A[0].pageY+A[1].pageY);v.set(N,le)}}function We(){const N=A[0].pageX-A[1].pageX,le=A[0].pageY-A[1].pageY,re=Math.sqrt(N*N+le*le);h.set(0,re)}function Pe(){i.enableZoom&&We(),i.enablePan&&ze()}function L(){i.enableZoom&&We(),i.enableRotate&&Ne()}function he(N){if(A.length==1)d.set(N.pageX,N.pageY);else{const re=ce(N),Be=.5*(N.pageX+re.x),Le=.5*(N.pageY+re.y);d.set(Be,Le)}p.subVectors(d,f).multiplyScalar(i.rotateSpeed);const le=i.domElement;F(2*Math.PI*p.x/le.clientHeight),j(2*Math.PI*p.y/le.clientHeight),f.copy(d)}function ee(N){if(A.length===1)y.set(N.pageX,N.pageY);else{const le=ce(N),re=.5*(N.pageX+le.x),Be=.5*(N.pageY+le.y);y.set(re,Be)}m.subVectors(y,v).multiplyScalar(i.panSpeed),V(m.x,m.y),v.copy(y)}function ae(N){const le=ce(N),re=N.pageX-le.x,Be=N.pageY-le.y,Le=Math.sqrt(re*re+Be*Be);x.set(0,Le),g.set(0,Math.pow(x.y/h.y,i.zoomSpeed)),X(g.y),h.copy(x)}function Q(N){i.enableZoom&&ae(N),i.enablePan&&ee(N)}function Ae(N){i.enableZoom&&ae(N),i.enableRotate&&he(N)}function ye(N){i.enabled!==!1&&(A.length===0&&(i.domElement.setPointerCapture(N.pointerId),i.domElement.addEventListener("pointermove",Ee),i.domElement.addEventListener("pointerup",Fe)),ie(N),N.pointerType==="touch"?W(N):Xe(N))}function Ee(N){i.enabled!==!1&&(N.pointerType==="touch"?ne(N):st(N))}function Fe(N){de(N),A.length===0&&(i.domElement.releasePointerCapture(N.pointerId),i.domElement.removeEventListener("pointermove",Ee),i.domElement.removeEventListener("pointerup",Fe)),i.dispatchEvent(o0),s=r.NONE}function Xe(N){let le;switch(N.button){case 0:le=i.mouseButtons.LEFT;break;case 1:le=i.mouseButtons.MIDDLE;break;case 2:le=i.mouseButtons.RIGHT;break;default:le=-1}switch(le){case ls.DOLLY:if(i.enableZoom===!1)return;I(N),s=r.DOLLY;break;case ls.ROTATE:if(N.ctrlKey||N.metaKey||N.shiftKey){if(i.enablePan===!1)return;B(N),s=r.PAN}else{if(i.enableRotate===!1)return;G(N),s=r.ROTATE}break;case ls.PAN:if(N.ctrlKey||N.metaKey||N.shiftKey){if(i.enableRotate===!1)return;G(N),s=r.ROTATE}else{if(i.enablePan===!1)return;B(N),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(ju)}function st(N){switch(s){case r.ROTATE:if(i.enableRotate===!1)return;me(N);break;case r.DOLLY:if(i.enableZoom===!1)return;xe(N);break;case r.PAN:if(i.enablePan===!1)return;Me(N);break}}function b(N){i.enabled===!1||i.enableZoom===!1||s!==r.NONE||(N.preventDefault(),i.dispatchEvent(ju),Re(N),i.dispatchEvent(o0))}function w(N){i.enabled===!1||i.enablePan===!1||De(N)}function W(N){switch(se(N),A.length){case 1:switch(i.touches.ONE){case cs.ROTATE:if(i.enableRotate===!1)return;Ne(),s=r.TOUCH_ROTATE;break;case cs.PAN:if(i.enablePan===!1)return;ze(),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(i.touches.TWO){case cs.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Pe(),s=r.TOUCH_DOLLY_PAN;break;case cs.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;L(),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(ju)}function ne(N){switch(se(N),s){case r.TOUCH_ROTATE:if(i.enableRotate===!1)return;he(N),i.update();break;case r.TOUCH_PAN:if(i.enablePan===!1)return;ee(N),i.update();break;case r.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Q(N),i.update();break;case r.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Ae(N),i.update();break;default:s=r.NONE}}function Z(N){i.enabled!==!1&&N.preventDefault()}function ie(N){A.push(N)}function de(N){delete P[N.pointerId];for(let le=0;le<A.length;le++)if(A[le].pointerId==N.pointerId){A.splice(le,1);return}}function se(N){let le=P[N.pointerId];le===void 0&&(le=new ve,P[N.pointerId]=le),le.set(N.pageX,N.pageY)}function ce(N){const le=N.pointerId===A[0].pointerId?A[1]:A[0];return P[le.pointerId]}i.domElement.addEventListener("contextmenu",Z),i.domElement.addEventListener("pointerdown",ye),i.domElement.addEventListener("pointercancel",Fe),i.domElement.addEventListener("wheel",b,{passive:!1}),this.update()}}const Yi={ando:{shortLabel:"안도 모던",title:"안도 다다오 모던 평지붕 + 수공간",architectRef:"참고 건축가: 안도 다다오(Tadao Ando) · 최욱",rainSnowRating:"평지붕 방수·드레인 정기 관리 필요",costDeltaMan:0,summary:"노출 콘크리트 수평 처마(1.15m)와 상부 천창, 수면 반사로 갤러리 같은 공간감을 연출합니다.",highlights:["군더더기 없는 수평 라인과 압도적인 모던 외관","수공간과 대형 픽스창으로 운악산 차경 극대화"]},hanokModern:{shortLabel:"한국 처마",title:"현대 한국식 깊은 처마(1.45m) + 툇마루",architectRef:"참고 건축가: 조정구(구가도시건축) · 승효상(이로재) · 황두진",rainSnowRating:"운악산 집중호우·폭설 배수 최상 (누수 리스크 최소)",costDeltaMan:-1400,summary:"박공 경사지붕과 1.45m 깊은 목재 처마·툇마루로 비 오는 날에도 창문을 열고 산을 바라볼 수 있습니다.",highlights:["비가 들이치지 않는 깊은 처마 아래 툇마루·차담 공간","평지붕 대비 방수·유지관리 부담 적고 어르신께 가장 편안한 정서"]},passiveShed:{shortLabel:"패시브+태양광",title:"친환경 패시브 외쪽지붕 + 고측창 + 태양광",architectRef:"참고 컨셉: 한국형 패시브하우스 · 친환경 저에너지 주택",rainSnowRating:"단일 경사 배수 우수 + 지붕 천창 없어 누수 0%",costDeltaMan:-1800,summary:"남향 단일 경사지붕에 3kW 태양광을 얹고, 북측 높은 벽 상단에 고측창을 두어 채광과 난방비 절감을 극대화합니다.",highlights:["지붕을 뚫지 않는 고측창(Clerestory)으로 공사비 절감 & 누수 차단","남향 경사 지붕 각도가 태양광 발전 효율에 최적화"]},geniusPavilion:{shortLabel:"★천재 해법",title:"〈운악산 두 개의 파빌리온〉 초저예산 건축상급",architectRef:"영감: 글렌 머컷(징크의 시학) + 아라베나 + 유현준",rainSnowRating:"외쪽지붕 배수 최상 + 현무암 빗물정원(동파 0%)",costDeltaMan:-6200,summary:"기존 10평 그레이 징크 농막과 동일한 세로 골 징크로 본채를 통일하고, 검은 스틸 회랑 처마로 두 동을 하나의 작품처럼 연결합니다.",highlights:["10평 농막을 별채 주인공으로 승화 + 23평 컴팩트 패시브 본채로 약 6,200만 원 절감","외부 무광 징크 × 내부 따뜻한 자작나무/오크 반전 디자인"]},yooCourtyard:{shortLabel:"유현준 중정",title:"유현준식 분동·벽돌 담장 + 중정 회랑 하우스",architectRef:"참고 건축가: 유현준 (공간의 위계 · 외부 거실)",rainSnowRating:"파라펫 지붕 + 지붕 있는 중정 회랑(비 안 맞고 농막 이동)",costDeltaMan:-800,summary:"따뜻한 적벽돌 외장과 서측 벽돌 담장으로 창고 시선을 완벽히 끊고, 본채와 10평 농막을 회랑 지붕으로 연결해 아늑한 외부 거실을 만듭니다.",highlights:["본채-중정-10평 농막이 하나의 프라이빗 안마당으로 통합","거실과 높이가 같은 목재 데크로 '외부 거실' 완성"]},localApt:{shortLabel:"동네 아파트형",title:"실속 동네 건축가 (판상형 아파트 감성 · 파벽돌)",architectRef:"참고 컨셉: 국내 표준 전원주택 · 하자 최소화 실속형",rainSnowRating:"아스팔트 슁글 박공지붕 (시공 용이·유지보수 간편)",costDeltaMan:-3600,summary:"어르신께 가장 익숙한 아파트식 실용 구조에 붉은/회색 파벽돌·박공지붕·흰색 창호를 적용해 공사비와 시공 리스크를 최소화합니다.",highlights:["지역 시공사 누구나 능숙하게 시공 가능해 하자 리스크 최저","익숙하고 편안한 아파트형 동선과 안정적인 예산"]}},px={boiler:{label:"일반 보일러 (기름/LPG)",costDeltaMan:0,winterMonthlyBill:"월 약 35 ~ 50만 원 (포천 한파 기준)",summary:"초기 설치비는 기본 포함이지만, 포천 영하 15℃ 혹한기에는 연료비 부담이 큽니다."},geothermal:{label:"지열 히트펌프 (정부 보조)",costDeltaMan:650,winterMonthlyBill:"월 약 10 ~ 16만 원 (약 65% 절감)",summary:"땅속 일정 온도(15℃)를 이용해 사계절 냉·난방. 국비·지자체 보조금 적용 시 자부담 약 600~700만 원대."},solarHybrid:{label:"태양광 3kW + 전열교환기",costDeltaMan:480,winterMonthlyBill:"월 약 15 ~ 22만 원 (약 50% 절감)",summary:"정부 지원 태양광(자부담 약 130만) + 폐열회수 환기장치(전열교환기)로 실내 열손실을 최소화."}},Ma=3.305785,tn=[{x:-17.1,z:-19},{x:10.9,z:-28.9},{x:7.5,z:3},{x:15.2,z:19},{x:7.3,z:33.2},{x:.7,z:24.7}],lf=300;function Qh(t){const e=[],n=tn.length;for(let i=0;i<n;i++){const r=tn[i],s=tn[(i+1)%n];if(r.z<=t&&s.z>=t||s.z<=t&&r.z>=t)if(Math.abs(s.z-r.z)<1e-6)e.push(r.x,s.x);else{const o=(t-r.z)/(s.z-r.z);e.push(r.x+(s.x-r.x)*o)}}return e.length===0?[-5,5]:[Math.min(...e),Math.max(...e)]}function ed(t,e){const n=s=>e?s.z<=t:s.z>=t,i=[],r=tn.length;for(let s=0;s<r;s++){const o=tn[s],a=tn[(s+1)%r],l=n(o),c=n(a);if(l&&c)i.push(a);else if(l&&!c){const u=(t-o.z)/(a.z-o.z);i.push({x:o.x+(a.x-o.x)*u,z:t})}else if(!l&&c){const u=(t-o.z)/(a.z-o.z);i.push({x:o.x+(a.x-o.x)*u,z:t}),i.push(a)}}return i}function AA(t){let e=0;for(let n=0;n<t.length;n++){const i=t[n],r=t[(n+1)%t.length];e+=i.x*r.z-r.x*i.z}return Math.abs(e)/2}function mx(t){const e=t*Ma;let n=-26,i=24;for(let r=0;r<28;r++){const s=(n+i)/2;AA(ed(s,!0))<e?n=s:i=s}return(n+i)/2}const Uo=-19.5,Dr=Uo*Math.PI/180,mn={x:-2.6,z:-16.8},On={width:14.2,depth:6.8,wallHeight:3.15,eaveOverhangSouth:1.15,eaveOverhangOther:.35,roofThickness:.36},pc=[{id:"master-bath-dress",name:"드레스룸 + 부부욕실",englishName:"Dress & En-suite Bath",pyeong:2.5,sqm:8.3,x:0,z:0,w:3.2,d:2.1,category:"bath",color:"#d4dce3",floorMaterial:"논슬립 포세린 타일 / 원목 마루",features:["북서측 4층 건물 및 겨울 북풍을 1차 차단하는 코너 배치","건식 세면대 + 무턱 샤워부스","매립형 스테인리스 안전 손잡이 보강"],barrierFreeNote:"단차 0mm 트렌치 배수 및 휠체어 회전 반경 확보"},{id:"master-bedroom",name:"안방",englishName:"Master Bedroom",pyeong:4.1,sqm:13.4,x:0,z:2.1,w:3.2,d:4.7,category:"private",color:"#e8dfd3",floorMaterial:"온돌용 천연 오크 원목마루",features:["남향 운악산 방향 대형 3중 로이유리 시스템 창호 (풍부한 일조량)","북서측 4층 건물 방향 무창 콘크리트 벽체로 완벽한 프라이버시 확보","깊은 1.15m 처마로 여름 직사광선 차단·겨울 햇빛 유입"],barrierFreeNote:"문턱 0mm 슬라이딩 도어 및 야간 저조도 풋등 설치"},{id:"utility-boiler",name:"다용도실 / 보일러실",englishName:"Utility & Boiler Room",pyeong:3,sqm:9.9,x:3.2,z:0,w:3.2,d:3.1,category:"service",color:"#d9ddd8",floorMaterial:"미끄럼 방지 자기질 타일",features:["김치냉장고·냉동고·세탁기·고효율 보일러 일괄 수용","외부 보조 출입문을 통해 텃밭·기존 농막 및 주차 구역으로 바로 연결","ㄷ자형 주방과 바로 이어지는 효율적 가사 동선"],barrierFreeNote:"외부 동선 완만 경사 연결로 장보기·농작물 반입 용이"},{id:"guest-study",name:"손님방 / 서재",englishName:"Guest Room & Study",pyeong:3.5,sqm:11.6,x:3.2,z:3.1,w:3.2,d:3.7,category:"private",color:"#e6e0d6",floorMaterial:"온돌용 천연 오크 원목마루",features:["평소 어르신 취미·서재 공간, 주말·명절 자녀 및 쌍둥이 손주 침실 활용","남향 앞마당·텃밭 및 운악산 능선 조망 창호","다락방 옵션 선택 시 고정식 수납 계단으로 별자리 다락방 연결"],barrierFreeNote:"폭 950mm 미닫이문으로 개방감 및 무장애 이동 확보"},{id:"corridor",name:"북측 천창 갤러리 복도",englishName:"Skylight Gallery",pyeong:1.4,sqm:4.6,x:3.2,z:2.1,w:3.2,d:1,category:"corridor",color:"#dedad2",floorMaterial:"오크 원목마루 (노출 콘크리트 벽면)",features:["북측 노출 콘크리트 벽면 상부 천창(Skylight) 자연광 연출","안도 다다오식 빛의 그라데이션이 흐르는 동선","전 구간 벽면 연속 매립형 안전 손잡이"],barrierFreeNote:"유효폭 확보 및 전 구간 단차 0mm 연속 바닥"},{id:"living-kitchen",name:"거실 + 주방·식당",englishName:"Living, Dining & Kitchen",pyeong:11.5,sqm:38,x:6.4,z:0,w:5.8,d:6.8,category:"living",color:"#f0ebe2",floorMaterial:"천연 오크 원목마루 (주방부 포세린)",features:["남측 40m 깊이 열린 정원·운악산 능선 차경(Framing) 대형 3중 로이유리 창","거실 앞 얕은 수공간(Water Basin)에 하늘과 운악산 반사","ㄷ자형 주방 + 6인용 대형 가족 식탁 (명절·손주 방문 대응)","북측 상부 수평 천창으로 낮 시간 균일한 자연 채광"],barrierFreeNote:"거실-남측 테라스 0mm 무문턱 매립 레일 시스템 창호"},{id:"public-bath",name:"공용 화장실",englishName:"Common Bathroom",pyeong:1.5,sqm:5,x:12.2,z:0,w:2,d:2.5,category:"bath",color:"#d4dce3",floorMaterial:"논슬립 포세린 타일",features:["북동측 진입로·창고 방향 프라이버시 버퍼 존 배치","현관·거실 인접 배치로 방문 가족 및 손주 이용 편리","안전 손잡이 및 비상 호출 벨 배선"],barrierFreeNote:"단차 0mm 무문턱 출입 및 미끄럼 방지 타일"},{id:"entry-sunroom",name:"현관 + 유리 방풍실(전실)",englishName:"Entry & Glass Windbreak Sunroom",pyeong:2.1,sqm:6.9,x:12.2,z:2.5,w:2,d:4.3,category:"entry",color:"#d6e4e5",floorMaterial:"현무암 논슬립 석재 타일",features:["북동측 진입로에서 안도 콘크리트 진입 벽체를 따라 꺾여 들어오는 출입 동선","포천 영하 15℃ 한파 대응 이중 유리 방풍실(썬룸·온실 겸용)","1:12 완만 콘크리트 경사로와 단차 0mm 직결"],barrierFreeNote:"계단 없는 1:12 완만 경사로 + 신발 착좌 벤치"}],CA={option1:{title:"1안: 경량목구조 + 부분 노출 콘크리트",subtitle:"실용·고단열·가성비 중심",badge:"실용·고단열 추천",wallSpec:"2×6 경량목구조 + 외단열(EPS/미네랄울) + 북·서측 송판/노출 콘크리트 차폐벽",insulation:"포천 한파(-15℃ 이하) 최적화 중부1지역 패시브급 기밀·고단열",costIndex:"평당 약 750 ~ 880만 원 (약 2.2 ~ 2.6억)",atticCostAdd:"+ 약 2,000 ~ 3,300만 원 (별자리 다락방 + 경사 천창)",constructionPeriod:"약 4 ~ 5개월",pros:["겨울철 난방비 절감 및 결로·열교 제어에 매우 유리","북서측 4층 건물 차폐벽·진입 벽체에 노출 콘크리트 포인트 적용","별자리 다락방 및 경사 천창 추가 시 2안 대비 비용 부담이 낮음"],cautions:["순수 RC 특유의 일체형 모노리스 질감은 포인트 구간 위주 구현","외장재 접합부 방수·코킹 유지관리 필요"]},option2:{title:"2안: 철근콘크리트(노출 콘크리트) + 실내 원목",subtitle:"안도 다다오 원형 디자인 구현 중심",badge:"디자인 원형 구현",wallSpec:"철근콘크리트(RC) 제치장 노출 콘크리트(폼타이 콘) + 고성능 내단열 + 실내 오크 원목",insulation:"중단열 또는 고성능 경질우레탄/페놀폼 내단열 + 열교차단재 필수 적용",costIndex:"평당 약 950 ~ 1,150만 원 (약 2.8 ~ 3.4억)",atticCostAdd:"+ 약 3,000 ~ 4,800만 원 (별자리 다락방 + 경사 천창)",constructionPeriod:"약 6 ~ 8개월",pros:["안도 다다오 고유의 폼타이 매트릭스와 1.15m 캔틸레버 처마를 원형 그대로 구현","북서측 4층 건물·북동측 창고 소음을 압도적으로 차단하는 차음 성능","외부 노출 콘크리트의 차가움과 실내 원목의 따뜻함이 이루는 극적 대비"],cautions:["포천 혹한기 대비 캔틸레버·슬래브 열교 차단 디테일과 기밀 시공 필수","숙련된 노출 콘크리트 거푸집 시공팀 선정에 따라 품질 및 예산 편차 발생"]}},l0={summer:{label:"하지 (6월)",maxAltitudeDeg:75.5,sunriseHour:5.2,sunsetHour:19.9,description:"태양 고도가 높아 1.15m 깊은 처마가 남향 거실 직사광선을 효과적으로 차단합니다."},equinox:{label:"춘·추분 (3·9월)",maxAltitudeDeg:52.1,sunriseHour:6.5,sunsetHour:18.5,description:"부드러운 사광이 앞마당 수공간에 반사되어 거실 천장과 콘크리트 벽면을 밝힙니다."},winter:{label:"동지 (12월)",maxAltitudeDeg:28.7,sunriseHour:7.7,sunsetHour:17.2,description:"낮은 겨울 태양이 처마 아래를 통과해 남향 거실·안방 깊숙이 들어와 난방 부하를 줄입니다."}};function mc(t,e){const n=37.88*Math.PI/180,r=(t==="summer"?23.44:t==="winter"?-23.44:0)*Math.PI/180,s=(e-12.5)*15,o=s*Math.PI/180,a=Math.sin(n)*Math.sin(r)+Math.cos(n)*Math.cos(r)*Math.cos(o),l=Math.asin(Math.max(-1,Math.min(1,a))),c=l*180/Math.PI,u=(Math.sin(r)-Math.sin(n)*a)/(Math.cos(n)*Math.cos(l)+1e-6);let f=Math.acos(Math.max(-1,Math.min(1,u)))*180/Math.PI;return s>0&&(f=360-f),{altitudeDeg:c,azimuthDeg:f}}function RA(t=3,e=1.5){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#b9bcc0",i.fillRect(0,0,512,512);for(let c=0;c<2400;c++){const u=Math.random()*512,f=Math.random()*512,d=1+Math.random()*4,p=172+Math.floor(Math.random()*26);i.fillStyle=`rgba(${p},${p+1},${p+3},0.16)`,i.beginPath(),i.arc(u,f,d,0,Math.PI*2),i.fill()}const r=2,s=4,o=512/r,a=512/s;i.strokeStyle="rgba(72, 76, 82, 0.42)",i.lineWidth=2;for(let c=0;c<=r;c++)i.beginPath(),i.moveTo(c*o,0),i.lineTo(c*o,512),i.stroke();for(let c=0;c<=s;c++)i.beginPath(),i.moveTo(0,c*a),i.lineTo(512,c*a),i.stroke();for(let c=0;c<r;c++)for(let u=0;u<s;u++){const f=c*o,d=u*a,p=[f+o*.17,f+o*.5,f+o*.83],v=[d+a*.28,d+a*.72];for(const y of p)for(const m of v)i.fillStyle="rgba(58, 62, 68, 0.72)",i.beginPath(),i.arc(y,m,4.2,0,Math.PI*2),i.fill(),i.fillStyle="rgba(225, 228, 232, 0.35)",i.beginPath(),i.arc(y-1,m-1,1.8,0,Math.PI*2),i.fill()}const l=new po(n);return l.wrapS=hn,l.wrapT=hn,l.repeat.set(t,e),l.colorSpace=Mt,l}function bA(t=3,e=1.5){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#aca9a2",i.fillRect(0,0,512,512);const r=32;for(let o=0;o<512;o+=r){const a=160+Math.floor(Math.random()*18);i.fillStyle=`rgb(${a}, ${a-2}, ${a-6})`,i.fillRect(0,o,512,r-1);for(let l=0;l<14;l++)i.fillStyle=`rgba(90, 86, 78, ${.06+Math.random()*.08})`,i.fillRect(0,o+Math.random()*r,512,1.5);i.fillStyle="rgba(65, 62, 58, 0.4)",i.fillRect(0,o+r-1,512,1.5)}const s=new po(n);return s.wrapS=hn,s.wrapT=hn,s.repeat.set(t,e),s.colorSpace=Mt,s}function c0(t="#b8946e",e=4,n=2){const i=document.createElement("canvas");i.width=512,i.height=512;const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,512,512);const s=32;for(let a=0;a<512;a+=s){const l=Math.floor(Math.random()*18)-9;r.fillStyle=`rgba(${l>0?255:40}, ${l>0?240:25}, ${l>0?210:10}, ${Math.abs(l)*.012})`,r.fillRect(a,0,s-1,512),r.fillStyle="rgba(60, 38, 18, 0.25)",r.fillRect(a+s-1,0,1.5,512)}const o=new po(i);return o.wrapS=hn,o.wrapT=hn,o.repeat.set(e,n),o.colorSpace=Mt,o}function PA(t=6,e=3){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle="#c8c3b8",i.fillRect(0,0,256,256);for(let s=0;s<3200;s++){const o=Math.random()*256,a=Math.random()*256,l=.8+Math.random()*2.2,c=130+Math.floor(Math.random()*90);i.fillStyle=`rgb(${c},${c-3},${c-8})`,i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.fill()}const r=new po(n);return r.wrapS=hn,r.wrapT=hn,r.repeat.set(t,e),r.colorSpace=Mt,r}function LA(t=5,e=1.5){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#aeb5bd",i.fillRect(0,0,512,512);const r=24;for(let o=0;o<512;o+=r)i.fillStyle="rgba(255, 255, 255, 0.14)",i.fillRect(o,0,4,512),i.fillStyle="rgba(40, 46, 54, 0.34)",i.fillRect(o+r-3,0,3,512);const s=new po(n);return s.wrapS=hn,s.wrapT=hn,s.repeat.set(t,e),s.colorSpace=Mt,s}function u0(t="#9c6652",e=5,n=2){const i=document.createElement("canvas");i.width=512,i.height=512;const r=i.getContext("2d");r.fillStyle="#d6d2ca",r.fillRect(0,0,512,512);const s=16,o=6,a=512/s,l=512/o;for(let u=0;u<s;u++){const f=u%2*(l/2);for(let d=-1;d<=o;d++){r.fillStyle=t,r.fillRect(d*l+f+2,u*a+2,l-4,a-4);const p=Math.floor(Math.random()*24)-12;r.fillStyle=p>0?`rgba(255,245,235,${p*.008})`:`rgba(30,20,15,${-p*.01})`,r.fillRect(d*l+f+2,u*a+2,l-4,a-4)}}const c=new po(i);return c.wrapS=hn,c.wrapT=hn,c.repeat.set(e,n),c.colorSpace=Mt,c}function Hi(t,e,n){const i=Math.cos(Dr),r=Math.sin(Dr),s=mn.x+t*i-n*r,o=mn.z+t*r+n*i;return[s,e,o]}const Xu={hero:{pos:[22,16,12],target:[-2,1.5,-13]},entry:{pos:[12,3.8,-32],target:[1,1.8,-14]},garden:{pos:[6,3.6,5],target:[-2.5,1.8,-15]},eastWall:{pos:[-22,8.5,-26],target:[-2.5,2,-15]},top:{pos:[0,58,6],target:[0,0,-2]},livingView:{pos:Hi(1.8,1.48,.2),target:Hi(2.2,1.42,48)},masterView:{pos:Hi(-5.4,1.45,.5),target:Hi(-4.6,1.4,42)},kitchenView:{pos:Hi(2,1.58,-2),target:Hi(1.8,1.35,24)},attic:{pos:Hi(-1.5,4.55,-1),target:Hi(-1.2,8.8,7)}},NA=({config:t,cameraPreset:e,cameraTrigger:n})=>{const i=Pt.useRef(null),r=Pt.useRef(null);Pt.useEffect(()=>{const c=i.current;if(!c)return;const u=new FT;u.background=new qe("#dbe6ee"),u.fog=new Yo("#dbe6ee",62,185);const f=new An(44,c.clientWidth/Math.max(1,c.clientHeight),.2,340);f.position.set(...Xu.hero.pos);const d=new rx({antialias:!0,powerPreference:"high-performance"});d.setSize(c.clientWidth,c.clientHeight),d.setPixelRatio(Math.min(window.devicePixelRatio,2)),d.shadowMap.enabled=!0,d.shadowMap.type=bv,d.toneMapping=Lv,d.toneMappingExposure=1.06,c.appendChild(d.domElement);const p=new TA(f,d.domElement);p.enableDamping=!0,p.dampingFactor=.06,p.maxPolarAngle=Math.PI/2-.03,p.minDistance=3.5,p.maxDistance=100,p.target.set(...Xu.hero.target);const v=new xA("#e8f2ff","#8b8373",.62);u.add(v);const y=new MA("#fff5e4",2);y.castShadow=!0,y.shadow.mapSize.width=2048,y.shadow.mapSize.height=2048,y.shadow.camera.near=2,y.shadow.camera.far=130;const m=42;y.shadow.camera.left=-m,y.shadow.camera.right=m,y.shadow.camera.top=m,y.shadow.camera.bottom=-m,y.shadow.bias=-4e-4,u.add(y);const h=new oe(new of(1.4,24,24),new Pr({color:"#fde68a"}));u.add(h);const x=new yA("#ffcf86",0,26);x.position.set(mn.x+1.5,2.5,mn.z+.5),u.add(x);const g=new Float32Array(900*3);for(let He=0;He<900;He++){const Oe=Math.random()*Math.PI*2,tt=Math.random()*(Math.PI*.46),bt=145;g[He*3]=bt*Math.sin(tt)*Math.cos(Oe),g[He*3+1]=bt*Math.cos(tt)+8,g[He*3+2]=bt*Math.sin(tt)*Math.sin(Oe)}const S=new Nn;S.setAttribute("position",new ri(g,3));const E=new zT(S,new sx({color:"#fef9c3",size:1.2,sizeAttenuation:!0}));E.visible=!1,u.add(E);const C=RA(3.2,1.1),A=bA(3,1.1),P=c0("#ad865f",4,1.4),M=LA(5,1.5),T=u0("#9e644e",5,2),F=u0("#8b8680",5,2),j=c0("#cfa97e",5,3),te=PA(3,8),D={andoConcrete:new Ve({map:C,roughness:.78,metalness:.04}),boardConcrete:new Ve({map:A,roughness:.86,metalness:.03}),timberExterior:new Ve({map:P,roughness:.72,metalness:.02}),zincSiding:new Ve({map:M,roughness:.55,metalness:.25}),warmBrick:new Ve({map:T,roughness:.88,metalness:.02}),greyBrick:new Ve({map:F,roughness:.88,metalness:.02}),oakInterior:new Ve({map:j,roughness:.62,metalness:.02}),darkFrame:new Ve({color:"#22262b",roughness:.45,metalness:.4}),whiteFrame:new Ve({color:"#f8fafc",roughness:.4,metalness:.1}),glass:new Qm({color:"#c9e6f2",transparent:!0,opacity:.34,roughness:.08,metalness:.1,reflectivity:.9})},V=new oe(new Ks(280,280),new Ve({color:"#9aa88c",roughness:.95}));V.rotation.x=-Math.PI/2,V.position.y=-.22,V.receiveShadow=!0,u.add(V);const X=(He,Oe,tt,bt,at,pn,_r,In)=>{const yr=new Ks(tt,bt,64,20);yr.rotateX(-Math.PI/2);const Sr=yr.attributes.position,uf=[],vx=new qe(pn),xx=new qe(_r),Pa=new qe;for(let mo=0;mo<Sr.count;mo++){const os=Sr.getX(mo),Fc=Sr.getZ(mo),df=os/(tt*.5),ff=Fc/(bt*.5),_x=Math.max(0,1-df*df*.92),yx=Math.max(0,1-ff*ff),Sx=Math.pow(_x,.7)*Math.pow(yx,1.15),Mx=Math.sin(os*.032+In)*.5+.5,Ex=1-Math.abs(Math.sin(os*.075+Fc*.04+In*1.7)),wx=Math.sin(os*.16-Fc*.09+In*2.3)*.5+.5,Tx=Math.exp(-Math.pow((os-16)/36,2))*.45+Math.exp(-Math.pow((os+12)/28,2))*.3,pf=Sx*at*(.38*Mx+.36*Ex+.14*wx+Tx);Sr.setY(mo,pf-.8);const Ax=Math.min(1,pf/Math.max(1,at*.85));Pa.copy(vx).lerp(xx,Ax),uf.push(Pa.r,Pa.g,Pa.b)}yr.setAttribute("color",new Ft(uf,3)),yr.computeVertexNormals();const hf=new oe(yr,new Ve({vertexColors:!0,roughness:.96,metalness:.02,flatShading:!1}));hf.position.set(He,0,Oe),u.add(hf)};X(10,86,220,42,20,"#4f6b53","#668268",1.2),X(22,128,260,56,46,"#627c85","#95abb5",2.8);const q=new Cs;q.moveTo(tn[0].x,-tn[0].z);for(let He=1;He<tn.length;He++)q.lineTo(tn[He].x,-tn[He].z);q.closePath();const z=new Nr(q,{depth:.22,bevelEnabled:!1});z.rotateX(-Math.PI/2);const H=new oe(z,new Ve({color:"#cfd3c2",roughness:.92}));H.position.y=-.22,H.receiveShadow=!0,u.add(H);const G=new oe(new fe(5.2,.08,20),new Ve({color:"#7d7f82",roughness:.9}));G.position.set(8.6,-.16,-37.5),G.receiveShadow=!0,u.add(G);const I=new oe(new fe(4.4,.06,26),new Ve({map:te,roughness:.95}));I.position.set(8,.02,-16),I.rotation.y=.1,I.receiveShadow=!0,u.add(I);const B=new oe(new fe(15.5,.06,3.8),new Ve({map:te,roughness:.95}));B.position.set(1.2,.02,-3.2),B.rotation.y=.08,B.receiveShadow=!0,u.add(B);const me=new en;me.position.set(6.6,0,-24.2),me.rotation.y=-Dr;const xe=new oe(new fe(5.2,.08,5),new Ve({color:"#cbd5e1",roughness:.85}));xe.position.y=.04,xe.receiveShadow=!0,me.add(xe);const Me=new Pr({color:"#ffffff"});[-2.5,0,2.5].forEach(He=>{const Oe=new oe(new fe(.1,.02,4.8),Me);Oe.position.set(He,.09,0),me.add(Oe)});const Re=new oe(new fe(5.2,.14,5.2),new Ve({color:"#2b3036",roughness:.45,metalness:.5}));Re.position.set(0,2.55,0),Re.castShadow=!0,me.add(Re),[-2.4,0,2.4].forEach(He=>{const Oe=new oe(new fe(.14,2.55,.14),D.darkFrame);Oe.position.set(He,1.275,-2.35),Oe.castShadow=!0,me.add(Oe)});const De=new Ve({color:"#18181b",roughness:.8}),Ne=new Ve({color:"#1e293b",roughness:.15,metalness:.6}),ze=(He,Oe,tt,bt,at=.34)=>{const pn=new xa(at,at,.24,16);pn.rotateZ(Math.PI/2),[[-Oe,at,tt],[Oe,at,tt],[-Oe,at,bt],[Oe,at,bt]].forEach(([_r,In,yr])=>{const Sr=new oe(pn,De);Sr.position.set(_r,In,yr),He.add(Sr)})},We=new en,Pe=new Ve({color:"#d4d8dd",roughness:.2,metalness:.55}),L=new oe(new fe(1.86,.56,4.92),Pe);L.position.set(0,.58,0),L.castShadow=!0,We.add(L);const he=new oe(new fe(1.56,.48,2.35),Ne);he.position.set(0,1.08,-.18),he.castShadow=!0,We.add(he);const ee=new oe(new fe(1.5,.08,1.85),Pe);ee.position.set(0,1.34,-.2),We.add(ee);const ae=new oe(new fe(1.15,.42,.08),D.darkFrame);ae.position.set(0,.52,2.46),We.add(ae),ze(We,.85,1.48,-1.42,.33),We.position.set(-1.28,.08,0),me.add(We);const Q=new en,Ae=new Ve({color:"#f8fafc",roughness:.3,metalness:.2}),ye=new oe(new fe(1.66,.32,4.85),D.darkFrame);ye.position.set(0,.52,0),Q.add(ye);const Ee=new oe(new fe(1.72,1.32,1.65),Ae);Ee.position.set(0,1.32,1.55),Ee.castShadow=!0,Q.add(Ee);const Fe=new oe(new fe(1.58,.62,.1),Ne);Fe.position.set(0,1.54,2.36),Q.add(Fe);const Xe=new oe(new fe(1.74,.14,3.05),Ae);Xe.position.set(0,.78,-.88),Xe.castShadow=!0,Q.add(Xe);const st=new oe(new fe(.1,.42,3.05),Ae);st.position.set(-.82,1.04,-.88),Q.add(st);const b=new oe(new fe(.1,.42,3.05),Ae);b.position.set(.82,1.04,-.88),Q.add(b);const w=new oe(new fe(1.74,.42,.1),Ae);w.position.set(0,1.04,-2.35),Q.add(w);const W=new oe(new fe(1.68,1.05,.08),Ae);W.position.set(0,1.36,.62),Q.add(W),ze(Q,.8,1.62,-1.25,.34),Q.position.set(1.28,.08,0),me.add(Q),u.add(me);const ne=Math.hypot(10.9- -17.1,-28.9- -19),Z=new oe(new fe(ne-1.2,.52,.85),D.boardConcrete);Z.position.set((-17.1+10.9)/2,.26,(-19+-28.9)/2+.55),Z.rotation.y=-Dr,Z.castShadow=!0,Z.receiveShadow=!0,u.add(Z);const ie=new oe(new fe(ne,1.15,.06),new Ve({color:"#16a34a",transparent:!0,opacity:.65,roughness:.8}));ie.position.set((-17.1+10.9)/2,.58,(-19+-28.9)/2),ie.rotation.y=-Dr,u.add(ie);const de=new oe(new fe(1.3,.08,.9),D.darkFrame);de.position.set(-4.5,.05,-22.2),de.rotation.y=-Dr,u.add(de);const se=new Ve({color:"#475569",roughness:.7});for(let He=1;He<tn.length;He++){const Oe=tn[He],tt=tn[(He+1)%tn.length],bt=tt.x-Oe.x,at=tt.z-Oe.z,pn=Math.hypot(bt,at),_r=Math.atan2(at,bt),In=new oe(new fe(pn,.07,.07),se);In.position.set((Oe.x+tt.x)/2,.95,(Oe.z+tt.z)/2),In.rotation.y=-_r,u.add(In)}const ce=new oe(new fe(20,.08,.2),new Pr({color:"#ea580c"}));ce.position.y=.06,u.add(ce);const N=new Ve({color:"#8f7e65",roughness:.96});for(let He=0;He<5;He++){const Oe=new oe(new fe(8.2,.12,.9),N);Oe.position.set(4.5,.05,5.5+He*2.3),Oe.receiveShadow=!0,u.add(Oe)}const le=(He,Oe,tt=1)=>{const bt=new en,at=new oe(new xa(.12*tt,.18*tt,2.2*tt,7),new Ve({color:"#5c4632",roughness:.9}));at.position.y=1.1*tt,at.castShadow=!0,bt.add(at);const pn=new oe(new Ko(1.5*tt,3.8*tt,7),new Ve({color:"#476b42",roughness:.88,flatShading:!0}));pn.position.y=3.2*tt,pn.castShadow=!0,bt.add(pn),bt.position.set(He,0,Oe),u.add(bt)};le(11.2,16.5,1.3),le(6.2,26.5,1.5),le(10.6,22,1.4),le(2.5,29,1.6),le(-1.8,13.5,1.1);const re=new en,Be=new Ve({color:"#b4bac2",roughness:.62,metalness:.15}),Le=new Ve({color:"#868e96",roughness:.52,metalness:.25}),Ue=new oe(new fe(8.5,2.55,3.9),Be);Ue.position.y=1.275,Ue.castShadow=!0,Ue.receiveShadow=!0,re.add(Ue);const be=new Cs;be.moveTo(-2.15,0),be.lineTo(2.15,0),be.lineTo(0,.82),be.closePath();const Te=new Nr(be,{depth:8.9,bevelEnabled:!1});Te.translate(0,2.55,-4.45),Te.rotateY(Math.PI/2);const Qe=new oe(Te,Le);Qe.castShadow=!0,re.add(Qe);const k=new oe(new fe(1,2.05,.1),D.darkFrame);k.position.set(-2.1,1.02,-1.97),re.add(k);const _e=new oe(new fe(2,1.4,.1),new Ve({color:"#f1f5f9"}));_e.position.set(1.6,1.28,-1.97),re.add(_e);const ue=new oe(new fe(.1,1.2,1.5),new Ve({color:"#f1f5f9"}));ue.position.set(4.27,1.35,0),re.add(ue),re.rotation.y=-1.184,u.add(re);const J=new en,ge=new oe(new fe(3.8,.14,2.9),D.oakInterior);ge.position.y=.07,ge.receiveShadow=!0,J.add(ge);const ke=new Ve({color:"#cbd5e1",roughness:.3,metalness:.7}),Ze=new oe(new fe(3,.85,.7),ke);Ze.position.set(0,.56,-.95),Ze.castShadow=!0,J.add(Ze);const xt=new oe(new fe(.75,.25,.55),D.darkFrame);xt.position.set(.95,1.08,-.95),J.add(xt);const $t=new oe(new fe(2.1,.72,.9),D.timberExterior);$t.position.set(0,.5,.45),$t.castShadow=!0,J.add($t),[[-1.75,-1.3],[1.75,-1.3],[-1.75,1.3],[1.75,1.3]].forEach(([He,Oe])=>{const tt=new oe(new fe(.11,2.45,.11),D.darkFrame);tt.position.set(He,1.36,Oe),tt.castShadow=!0,J.add(tt)});const ot=new oe(new fe(4,.1,3.1),D.darkFrame);ot.position.set(0,2.58,0),ot.castShadow=!0,J.add(ot),J.rotation.y=.38,u.add(J);const Ut=new oe(new fe(11.5,12.4,13.5),new Ve({color:"#b5a7a7",roughness:.88}));Ut.position.set(-17.7,6.2,-28.2),Ut.castShadow=!0,u.add(Ut);const Dn=new Ve({color:"#4a5568",roughness:.35});for(let He=0;He<4;He++)for(let Oe=-1;Oe<=1;Oe++){const tt=new oe(new fe(1.7,1.25,.14),Dn);tt.position.set(-17.7+Oe*3.1,2+He*2.8,-21.4),u.add(tt)}const ts=new oe(new fe(7.2,5.2,17.5),new Ve({color:"#a8b0b3",roughness:.85}));ts.position.set(17.2,2.6,-27.5),ts.castShadow=!0,u.add(ts);const ns=new oe(new fe(10,6.2,16),new Ve({color:"#e5e7eb",roughness:.65,metalness:.12}));ns.position.set(-23.5,3.1,-12.5),ns.castShadow=!0,ns.receiveShadow=!0,u.add(ns);const is=new Ve({color:"#b88b5a",roughness:.96}),mr=new oe(new fe(11,1.85,34),is);mr.position.set(15.2,.92,4.5),mr.rotation.y=-.14,mr.receiveShadow=!0,u.add(mr);const gr=new Ve({color:"#8c8881",roughness:.9,flatShading:!0});for(let He=0;He<16;He++){const Oe=new oe(new fc(.68,0),gr);Oe.position.set(9.4+He*.22,.55,-8.5+He*1.9),Oe.scale.set(1.1,.85,1.25),Oe.castShadow=!0,u.add(Oe)}const rs=new oe(new fe(7,4.2,9.5),new Ve({color:"#6b4f3a",roughness:.85}));rs.position.set(16.8,1.85+2.1,3.5),rs.castShadow=!0,u.add(rs);for(let He=0;He<5;He++)le(11.4+He*.65,-6+He*5.2,1.15);const vr=new oe(new Ko(9.5,4.8,9),new Ve({color:"#647350",roughness:.96,flatShading:!0}));vr.position.set(-20.5,2,2),vr.scale.set(.95,1,1.85),vr.rotation.y=.38,u.add(vr),[[-15.5,-8.5,1.55],[-14.2,-5,1.8],[-13.2,-1.5,1.9],[-12,2,1.75],[-10.8,5.5,1.8],[-9.6,9,1.65],[-8.4,12.5,1.7],[-7.2,16,1.85],[-6,19.5,1.6],[-4.8,23,1.75],[-17.2,-2,1.65],[-15.5,4.5,1.7],[-13.5,11.5,1.6]].forEach(([He,Oe,tt])=>le(He,Oe,tt));const ss=new oe(new fc(.95,1),gr);ss.position.set(3.2,.42,8.2),ss.scale.set(1.6,.65,1.1),ss.castShadow=!0,u.add(ss),le(3.6,6.8,.62);const sn=new en;sn.position.set(mn.x,0,mn.z),sn.rotation.y=-Dr,u.add(sn);const R=On.width,O=On.depth,Y=new oe(new fe(6.6,.18,2.9),D.andoConcrete);Y.position.set(-R/2+8.7,.09,O/2+2.65),Y.receiveShadow=!0,sn.add(Y);const $=new oe(new Ks(6.1,2.4),new Qm({color:"#6ea8bf",roughness:.06,metalness:.18,reflectivity:1,clearcoat:1,transparent:!0,opacity:.88}));$.rotation.x=-Math.PI/2,$.position.set(-R/2+8.7,.19,O/2+2.65),sn.add($);const K=new oe(new fe(R+.4,.24,1.35),D.andoConcrete);K.position.set(0,.12,O/2+.675),K.receiveShadow=!0,sn.add(K);const we=new Cs;we.moveTo(0,0),we.lineTo(2.7,0),we.lineTo(0,.24),we.closePath();const Ie=new Nr(we,{depth:2.2,bevelEnabled:!1}),Ge=new oe(Ie,D.andoConcrete);Ge.position.set(R/2,0,-O/2+3.6),Ge.receiveShadow=!0,sn.add(Ge);const je=new en;sn.add(je);const Ke=new en;sn.add(Ke);const Ye=new en;sn.add(Ye);const $e=new en,mt=new Ko(9,24,4,1,!0);mt.rotateX(-Math.PI/2);const qt=new oe(mt,new Pr({color:"#10b981",transparent:!0,opacity:.12,side:di}));qt.position.set(-R/2+8.7,1.6,O/2+12),$e.add(qt),sn.add($e);const _t=new en,Un=new Pr({color:"#f59e0b"}),ht=new oe(new fe(3.2,.06,.24),Un);ht.position.set(R/2+1.2,.28,-O/2+4.7),_t.add(ht);const et=new oe(new fe(10.8,.06,.24),Un);et.position.set(-R/2+7.4,.28,-O/2+2.7),_t.add(et),sn.add(_t),r.current={scene:u,camera:f,controls:p,sunLight:y,sunOrb:h,hemiLight:v,interiorWarmLight:x,starField:E,housePivot:sn,roofGroup:Ke,atticGroup:Ye,houseDynamicGroup:je,splitLineMesh:ce,nongmakGroup:re,outdoorKitchenGroup:J,waterMesh:$,sightlineGroup:$e,barrierFreeGroup:_t,materials:D};const xr=()=>{c&&(f.aspect=c.clientWidth/Math.max(1,c.clientHeight),f.updateProjectionMatrix(),d.setSize(c.clientWidth,c.clientHeight))};window.addEventListener("resize",xr);const yt=new ResizeObserver(xr);yt.observe(c);let oi=0;const ba=new EA,Ui=()=>{oi=requestAnimationFrame(Ui);const He=ba.getElapsedTime();$.position.y=.19+Math.sin(He*1.4)*.004,p.update(),d.render(u,f)};return Ui(),()=>{cancelAnimationFrame(oi),window.removeEventListener("resize",xr),yt.disconnect(),p.dispose(),d.dispose(),d.domElement.parentNode===c&&c.removeChild(d.domElement)}},[]),Pt.useEffect(()=>{const c=r.current;if(!c)return;const{houseDynamicGroup:u,roofGroup:f,atticGroup:d,materials:p}=c;for(;u.children.length;)u.remove(u.children[0]);for(;f.children.length;)f.remove(f.children[0]);for(;d.children.length;)d.remove(d.children[0]);const v=On.width,y=On.depth,m=-v/2,h=-y/2,x=On.wallHeight,g=t.structure==="option2",S=t.archStyle,E=S==="geniusPavilion"?p.zincSiding:S==="yooCourtyard"?p.warmBrick:S==="localApt"?p.greyBrick:g?p.andoConcrete:p.timberExterior,C=S==="geniusPavilion"?p.zincSiding:S==="yooCourtyard"?p.warmBrick:S==="localApt"?p.greyBrick:g?p.andoConcrete:p.boardConcrete,A=S==="localApt"?p.whiteFrame:p.darkFrame,P=new oe(new fe(v,.24,y),p.oakInterior);P.position.set(0,.12,0),P.receiveShadow=!0,u.add(P);const M=new oe(new fe(.4,x,y+.5),C);M.position.set(m+.2,.24+x/2,0),M.castShadow=!0,M.receiveShadow=!0,u.add(M);const T=new oe(new fe(v+.5,x,.38),C);T.position.set(0,.24+x/2,h+.19),T.castShadow=!0,T.receiveShadow=!0,u.add(T);const F=new oe(new fe(.3,x,2.55),E);F.position.set(m+v-.15,.24+x/2,h+1.275),F.castShadow=!0,u.add(F),[3.2,6.4,12.2].forEach(ne=>{const Z=new oe(new fe(.32,x,.32),C);Z.position.set(m+ne,.24+x/2,h+y-.16),Z.castShadow=!0,u.add(Z)}),[{x1:.4,x2:3.04},{x1:3.36,x2:6.24},{x1:6.56,x2:12.04}].forEach(ne=>{const Z=ne.x2-ne.x1,ie=m+(ne.x1+ne.x2)/2,de=new oe(new fe(Z,x-.35,.08),p.glass);de.position.set(ie,.24+(x-.35)/2,h+y-.14),u.add(de);const se=new oe(new fe(Z,.12,.16),A);se.position.set(ie,.24+x-.26,h+y-.14),u.add(se);const ce=new oe(new fe(.08,x-.35,.14),A);ce.position.set(ie,.24+(x-.35)/2,h+y-.14),u.add(ce)});const j=new oe(new fe(1.9,x-.2,.08),p.glass);j.position.set(m+13.2,.24+(x-.2)/2,h+y-.1),u.add(j);const te=new oe(new fe(.08,x-.2,4.15),p.glass);te.position.set(m+v-.08,.24+(x-.2)/2,h+4.65),u.add(te);const D=new oe(new fe(.14,x,.14),p.darkFrame);D.position.set(m+v-.08,.24+x/2,h+y-.08),u.add(D);const V=g?p.oakInterior:new Ve({color:"#ece8e1",roughness:.88}),X=(ne,Z,ie,de,se=x-.15)=>{const ce=new oe(new fe(ie,se,de),V);ce.position.set(m+ne+ie/2,.24+se/2,h+Z+de/2),ce.castShadow=!0,u.add(ce)},q=(ne,Z,ie,de)=>{const se=x-2.25,ce=new oe(new fe(ie,se,de),V);ce.position.set(m+ne+ie/2,.24+2.1+se/2,h+Z+de/2),u.add(ce)};X(3.15,.35,.14,1.8),q(3.15,2.15,.14,.9),X(3.15,3.05,.14,3.5),X(.4,2.05,.6,.14),q(1,2.05,.85,.14),X(1.85,2.05,1.3,.14),X(6.35,.35,.14,.8),q(6.35,1.15,.14,.9),X(6.35,2.05,.14,.85),X(6.35,3.3,.14,3.2),X(12.15,.35,.14,1.2),q(12.15,1.55,.14,.8),X(12.15,2.5,.14,.85),q(12.15,3.35,.14,1.35),X(12.15,4.7,.14,1.9);const z=new oe(new fe(.12,2.15,1.35),p.darkFrame);z.position.set(m+12.22,.24+1.075,h+4.025),u.add(z);const H=new oe(new fe(.16,1.92,1.12),p.glass);H.position.set(m+12.22,.24+1.08,h+4.025),u.add(H);const G=new Ve({color:"#8f6b47",roughness:.7}),I=new Ve({color:"#d8d2c7",roughness:.9}),B=new Ve({color:"#e5e7eb",roughness:.5}),me=new oe(new fe(4.6,.88,.65),B);me.position.set(m+9,.68,h+.72),u.add(me);const xe=new oe(new fe(2.4,.88,.75),B);xe.position.set(m+8.6,.68,h+1.85),u.add(xe);const Me=new oe(new fe(2.3,.74,1),G);Me.position.set(m+8.8,.61,h+3.05),u.add(Me);const Re=new oe(new fe(3,.75,.9),I);Re.position.set(m+8.9,.62,h+5),u.add(Re);const De=new oe(new fe(1.85,.55,2.1),I);De.position.set(m+1.45,.52,h+4.5),u.add(De);const Ne=v+On.eaveOverhangOther*2,ze=On.roofThickness,We=.24+x+ze/2;if(t.archStyle==="ando"||t.archStyle==="yooCourtyard"){const ne=new oe(new fe(Ne,ze,.95),C);ne.position.set(0,We,h-.35+.475),ne.castShadow=!0,f.add(ne);const Z=new oe(new fe(9.2,.14,.5),p.glass);Z.position.set(m+7.5,We+.08,h+.85),f.add(Z);const ie=y+On.eaveOverhangSouth-.75,de=new oe(new fe(Ne,ze,ie),C);de.position.set(0,We,h+1.1+ie/2),de.castShadow=!0,de.receiveShadow=!0,f.add(de);const se=new oe(new fe(Ne-.16,.04,1.35),p.oakInterior);se.position.set(0,We-ze/2-.01,h+y+.52),f.add(se)}else if(t.archStyle==="hanokModern"){const ne=new Ve({color:"#374151",roughness:.62,metalness:.22}),Z=y+2.35,ie=v+1.5,de=1.95,se=new Cs;se.moveTo(-Z/2,0),se.lineTo(Z/2,0),se.lineTo(0,de),se.closePath();const ce=new Nr(se,{depth:ie,bevelEnabled:!1});ce.translate(0,.24+x-.05,-ie/2),ce.rotateY(Math.PI/2);const N=new oe(ce,ne);N.position.z=.28,N.castShadow=!0,N.receiveShadow=!0,f.add(N);const le=new Ve({color:"#a1754c",roughness:.72});for(let Be=-7;Be<=7;Be++){const Le=new oe(new fe(.1,.12,1.55),le);Le.position.set(Be*.98,.24+x-.06,h+y+.72),f.add(Le)}const re=new oe(new fe(v+.3,.14,1.4),p.oakInterior);re.position.set(0,.22,h+y+.7),re.receiveShadow=!0,u.add(re)}else if(t.archStyle==="passiveShed"||t.archStyle==="geniusPavilion"){const Z=new Ve({color:"#475569",roughness:.5,metalness:.35}),ie=y+1.85,de=new oe(new fe(Ne+.4,.28,ie),Z);de.position.set(0,.24+x+.85,.35),de.rotation.x=.21,de.castShadow=!0,de.receiveShadow=!0,f.add(de);const se=new oe(new fe(v-.6,1.15,.12),p.glass);se.position.set(0,.24+x+.75,h+.22),f.add(se);const ce=new Ve({color:"#1e3a5f",roughness:.18,metalness:.7});for(let N=0;N<6;N++){const le=new oe(new fe(1.75,.06,2.2),ce);le.position.set(-4.8+N*1.92,.24+x+.84,1.15),le.rotation.x=.21,f.add(le)}}if(t.archStyle==="geniusPavilion"){const ne=new oe(new fe(5.6,.12,8.8),p.darkFrame);ne.position.set(m-2.6,.24+x-.1,h+y+3.8),ne.castShadow=!0,f.add(ne),[[m-5.1,h+y+7.9],[m-.2,h+y+7.9]].forEach(([ie,de])=>{const se=new oe(new fe(.12,x-.1,.12),p.darkFrame);se.position.set(ie,.24+(x-.1)/2,de),se.castShadow=!0,u.add(se)});const Z=new oe(new fe(.32,1.8,11.5),new Ve({color:"#4b5563",roughness:.92}));Z.position.set(m-5.2,.9,h+y+2.4),Z.castShadow=!0,u.add(Z)}else if(t.archStyle==="yooCourtyard"){const ne=new oe(new fe(.36,2,12),p.warmBrick);ne.position.set(m-2.2,1,h+y+3.2),ne.castShadow=!0,u.add(ne);const Z=new oe(new fe(2.6,.18,9.5),p.darkFrame);Z.position.set(m-.9,.24+x-.2,h+y+4.5),Z.castShadow=!0,f.add(Z);const ie=new oe(new fe(v+2.2,.16,4.2),p.oakInterior);ie.position.set(-.6,.16,h+y+2.1),ie.receiveShadow=!0,u.add(ie)}else if(t.archStyle==="localApt"){const ne=new Ve({color:"#44403c",roughness:.9}),Z=y+1.2,ie=v+.9,de=new Cs;de.moveTo(-Z/2,0),de.lineTo(Z/2,0),de.lineTo(0,1.75),de.closePath();const se=new Nr(de,{depth:ie,bevelEnabled:!1});se.translate(0,.24+x-.05,-ie/2),se.rotateY(Math.PI/2);const ce=new oe(se,ne);ce.castShadow=!0,f.add(ce)}const Pe=m+5.6,L=h+2.3,he=We+ze/2,ee=4.8,ae=3.6,Q=1.85,Ae=new oe(new fe(ee,Q+.25,.24),C);Ae.position.set(Pe,he+(Q+.25)/2,L-ae/2+.12),Ae.castShadow=!0,d.add(Ae);const ye=new oe(new fe(.24,Q,ae),C);ye.position.set(Pe-ee/2+.12,he+Q/2,L),ye.castShadow=!0,d.add(ye);const Ee=new oe(new fe(.24,Q,ae),E);Ee.position.set(Pe+ee/2-.12,he+Q/2,L),Ee.castShadow=!0,d.add(Ee);const Fe=new oe(new fe(ee-.48,Q-.45,.08),p.glass);Fe.position.set(Pe,he+(Q-.45)/2+.15,L+ae/2-.1),d.add(Fe);const Xe=.24,st=new oe(new fe(1,.2,ae+.5),C);st.position.set(Pe-ee/2+.5,he+Q,L),st.rotation.x=Xe,st.castShadow=!0,d.add(st);const b=new oe(new fe(1,.2,ae+.5),C);b.position.set(Pe+ee/2-.5,he+Q,L),b.rotation.x=Xe,b.castShadow=!0,d.add(b);const w=new oe(new fe(2.8,.08,ae-.5),p.glass);w.position.set(Pe,he+Q+.04,L),w.rotation.x=Xe,d.add(w);const W=new oe(new fe(.08,.12,ae-.5),p.darkFrame);W.position.set(Pe,he+Q+.05,L),W.rotation.x=Xe,d.add(W)},[t.structure,t.archStyle]),Pt.useEffect(()=>{const c=r.current;if(!c)return;const{scene:u,sunLight:f,sunOrb:d,hemiLight:p,interiorWarmLight:v,starField:y,roofGroup:m,atticGroup:h,splitLineMesh:x,nongmakGroup:g,outdoorKitchenGroup:S,sightlineGroup:E,barrierFreeGroup:C}=c;m.visible=t.showRoof,h.visible=t.hasAttic&&t.showRoof,E.visible=t.showSightlines,C.visible=t.showBarrierFree;const A=mx(t.conversionPyeong),[P,M]=Qh(A);if(x.position.set((P+M)/2,.06,A),x.scale.x=(M-P)/20,g.position.set(t.nongmakPos.x,0,t.nongmakPos.z),S.position.set(t.nongmakPos.x+4.3,0,t.nongmakPos.z-2.2),S.visible=t.hasOutdoorKitchen,t.nightMode){const G=new qe("#0b132b");u.background=G,u.fog instanceof Yo&&u.fog.color.copy(G),f.intensity=.14,f.color.set("#93c5fd"),f.position.set(-18,36,22),d.visible=!1,p.intensity=.2,v.intensity=2.6,y.visible=!0;return}y.visible=!1,v.intensity=0;const{altitudeDeg:T,azimuthDeg:F}=mc(t.season,t.solarHour),j=Math.max(3,T)*Math.PI/180,te=(F-t.northAngleDeg)*Math.PI/180,D=58,V=D*Math.cos(j)*Math.sin(te),X=D*Math.sin(j),q=-D*Math.cos(j)*Math.cos(te);f.position.set(V,X,q),d.position.set(V*1.35,X*1.35,q*1.35),d.visible=t.showSunRay&&T>0;const z=Math.max(0,Math.min(1,T/45)),H=new qe("#c8b6a6").lerp(new qe("#d6e5f2"),z);T<=1&&H.set("#2c3a4f"),u.background=H,u.fog instanceof Yo&&u.fog.color.copy(H),f.intensity=T<=0?.15:.8+z*1.45,f.color.set("#ffcf96").lerp(new qe("#fff9ee"),z),p.intensity=T<=0?.25:.45+z*.25},[t.showRoof,t.hasAttic,t.hasOutdoorKitchen,t.nightMode,t.showSightlines,t.showBarrierFree,t.conversionPyeong,t.nongmakPos,t.season,t.solarHour,t.northAngleDeg,t.showSunRay]),Pt.useEffect(()=>{const c=r.current;if(!c)return;const u=Xu[e];c.camera.position.set(...u.pos),c.controls.target.set(...u.target),c.controls.update()},[e,n]);const s=mc(t.season,t.solarHour),o=Math.floor(t.solarHour),a=Math.round((t.solarHour-o)*60),l=`${String(o).padStart(2,"0")}:${String(a).padStart(2,"0")}`;return _.jsxs("div",{className:"scene3d-wrap",children:[_.jsx("div",{ref:i,className:"scene3d-canvas"}),_.jsxs("div",{className:"scene3d-hud",children:[_.jsxs("div",{className:"hud-pill",children:[_.jsx("strong",{children:"3D 안도 다다오 뷰어 (경계 평행 남동향 19.5° · 운악산 정면)"}),_.jsx("span",{children:t.nightMode?"포천 화현면 야간 별자리 모드 ★":`방위 N ${t.northAngleDeg}° · 태양 고도 ${Math.max(0,s.altitudeDeg).toFixed(1)}° (${l})`})]}),_.jsx("div",{className:"hud-hint",children:"드래그: 회전 · 우클릭: 이동 · 스크롤: 줌"})]})]})},h0=({config:t,onUpdateConfig:e,onJumpToFloor:n})=>{const i=Pt.useRef(null),[r,s]=Pt.useState(!1),o=mx(t.conversionPyeong),[a,l]=Qh(o),c=Math.round((lf-t.conversionPyeong)*10)/10,u=Math.round(t.conversionPyeong*Ma),f=Math.round(c*Ma),d=mc(t.season,t.solarHour),p=(d.azimuthDeg-t.northAngleDeg)*Math.PI/180,v=Math.sin(p),y=-Math.cos(p),m=tn.map(C=>`${C.x.toFixed(1)},${C.z.toFixed(1)}`).join(" "),h=ed(o,!0).map(C=>`${C.x.toFixed(1)},${C.z.toFixed(1)}`).join(" "),x=ed(o,!1).map(C=>`${C.x.toFixed(1)},${C.z.toFixed(1)}`).join(" "),g=C=>{if(!r||!i.current)return;const A=i.current.createSVGPoint();A.x=C.clientX,A.y=C.clientY;const P=i.current.getScreenCTM();if(!P)return;const M=A.matrixTransform(P.inverse()),T=Math.max(-22,Math.min(26,M.y)),[F,j]=Qh(T),te=Math.max(F+2.5,Math.min(j-2.5,M.x));e({nongmakPos:{x:Math.round(te*10)/10,z:Math.round(T*10)/10}})},S=On.width,E=On.depth;return _.jsxs("div",{className:"plan-canvas-wrap",children:[_.jsxs("div",{className:"plan-floating-badge",children:[_.jsx("span",{children:"화현리 510-3 실측 배치도 (경계 평행 남동향 19.5° · 운악산 정면)"}),_.jsxs("span",{className:"badge-sub",children:["북측 대지 ",t.conversionPyeong,"평 (",u,"㎡) · 남측 농지 유지 ",c,"평 (",f,"㎡)"]})]}),_.jsxs("svg",{ref:i,viewBox:"-29 -40 58 81",className:"arch-svg",onPointerMove:g,onPointerUp:()=>s(!1),onPointerLeave:()=>s(!1),children:[_.jsxs("defs",{children:[_.jsxs("pattern",{id:"gravelPattern",width:"1.2",height:"1.2",patternUnits:"userSpaceOnUse",children:[_.jsx("rect",{width:"1.2",height:"1.2",fill:"#d8d4cc"}),_.jsx("circle",{cx:"0.3",cy:"0.3",r:"0.12",fill:"#9c968b"}),_.jsx("circle",{cx:"0.9",cy:"0.5",r:"0.1",fill:"#b4aea3"}),_.jsx("circle",{cx:"0.5",cy:"0.95",r:"0.11",fill:"#8b857a"})]}),_.jsxs("pattern",{id:"farmRows",width:"2.2",height:"1.8",patternUnits:"userSpaceOnUse",children:[_.jsx("rect",{width:"2.2",height:"1.8",fill:"#e4eadc"}),_.jsx("line",{x1:"0",y1:"0.9",x2:"2.2",y2:"0.9",stroke:"#b9c8a8",strokeWidth:"0.22"})]}),_.jsxs("pattern",{id:"waterRipples",width:"1.6",height:"0.8",patternUnits:"userSpaceOnUse",children:[_.jsx("rect",{width:"1.6",height:"0.8",fill:"#b8d5df"}),_.jsx("line",{x1:"0.2",y1:"0.4",x2:"1.2",y2:"0.4",stroke:"#8eb8c8",strokeWidth:"0.09"})]}),_.jsxs("pattern",{id:"neighborHatch",width:"1.4",height:"1.4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:[_.jsx("rect",{width:"1.4",height:"1.4",fill:"#d9cfd0"}),_.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"1.4",stroke:"#b09195",strokeWidth:"0.25"})]}),_.jsx("marker",{id:"arrowGreen",viewBox:"0 0 10 10",refX:"7",refY:"5",markerWidth:"4.5",markerHeight:"4.5",orient:"auto",children:_.jsx("path",{d:"M 0 1 L 10 5 L 0 9 z",fill:"#2e7d5b"})}),_.jsx("marker",{id:"arrowAmber",viewBox:"0 0 10 10",refX:"7",refY:"5",markerWidth:"4.5",markerHeight:"4.5",orient:"auto",children:_.jsx("path",{d:"M 0 1 L 10 5 L 0 9 z",fill:"#d97706"})})]}),_.jsxs("g",{stroke:"#e5e2dc",strokeWidth:"0.06",children:[Array.from({length:28},(C,A)=>{const P=-28+A*2;return _.jsx("line",{x1:P,y1:-38,x2:P,y2:40},`gx-${P}`)}),Array.from({length:40},(C,A)=>{const P=-38+A*2;return _.jsx("line",{x1:-28,y1:P,x2:28,y2:P},`gy-${P}`)})]}),_.jsxs("g",{children:[_.jsx("path",{d:"M 6.0,-40 L 11.2,-40 L 11.2,-26.5 L 6.0,-26.5 Z",fill:"#e6e4df",stroke:"#b7b3aa",strokeWidth:"0.16"}),_.jsx("text",{x:"8.6",y:"-33.5",fontSize:"1.05",fill:"#57534e",textAnchor:"middle",transform:"rotate(-90 8.6 -33.5)",children:"북측 진입도로 (배상면주가 방면)"})]}),_.jsxs("g",{children:[_.jsx("rect",{x:-23.5,y:-35,width:11.5,height:13.5,fill:"url(#neighborHatch)",stroke:"#9a5c63",strokeWidth:"0.28",rx:"0.3"}),_.jsx("text",{x:-17.7,y:-27.8,fontSize:"1.25",fontWeight:"700",fill:"#7a373f",textAnchor:"middle",children:"인접 4층 건물"}),_.jsx("text",{x:-17.7,y:-25.8,fontSize:"0.95",fill:"#7a373f",textAnchor:"middle",children:"(북서측 · 차폐 대상)"})]}),_.jsxs("g",{children:[_.jsx("rect",{x:13.5,y:-36.5,width:7.5,height:17.5,fill:"url(#neighborHatch)",stroke:"#9a5c63",strokeWidth:"0.22",rx:"0.3"}),_.jsx("text",{x:17.2,y:-27.5,fontSize:"1.05",fontWeight:"600",fill:"#7a373f",textAnchor:"middle",transform:"rotate(-90 17.2 -27.5)",children:"인접 창고·건물 (북동측)"})]}),_.jsxs("g",{children:[_.jsx("rect",{x:-27.5,y:-19.5,width:9,height:15.5,fill:"url(#neighborHatch)",stroke:"#9a5c63",strokeWidth:"0.24",rx:"0.3"}),_.jsx("text",{x:-23,y:-11.8,fontSize:"1.05",fontWeight:"700",fill:"#7a373f",textAnchor:"middle",transform:"rotate(-90 -23.0 -11.8)",children:"서측 대형 흰색 창고"})]}),_.jsxs("g",{children:[_.jsx("polygon",{points:"8.6,-8.5 23.0,-8.5 25.5,20.0 15.6,20.0",fill:"#ede4d5",stroke:"#b48a5a",strokeWidth:"0.18",strokeDasharray:"0.6 0.35"}),_.jsx("rect",{x:15,y:-1.5,width:7,height:9.5,fill:"#d6c5b3",stroke:"#7c5d41",strokeWidth:"0.2",rx:"0.25"}),_.jsx("text",{x:18.5,y:3.4,fontSize:"0.92",fontWeight:"600",fill:"#5c4028",textAnchor:"middle",children:"동측 목조건물"}),_.jsx("text",{x:18.5,y:5,fontSize:"0.78",fill:"#7c5d41",textAnchor:"middle",children:"(절토면 +1.8m)"}),_.jsx("text",{x:12.4,y:13.5,fontSize:"0.82",fontWeight:"600",fill:"#92400e",textAnchor:"middle",transform:"rotate(78 12.4 13.5)",children:"조경석 옹벽·배수로 권장"})]}),_.jsxs("g",{opacity:"0.85",children:[_.jsx("ellipse",{cx:-10.5,cy:22,rx:8.5,ry:11,fill:"#d3e3c8",stroke:"#4d7c46",strokeWidth:"0.18",strokeDasharray:"0.7 0.4"}),_.jsx("text",{x:-10.5,y:22.3,fontSize:"1.0",fontWeight:"700",fill:"#2f5d34",textAnchor:"middle",children:"남서측 소나무 숲 사면"})]}),_.jsxs("g",{opacity:"0.92",children:[_.jsx("path",{d:"M -18 38.0 Q -2 34.0 10 36.2 T 26 33.0",fill:"none",stroke:"#5a7f6c",strokeWidth:"0.4",strokeDasharray:"0.9 0.5"}),_.jsx("text",{x:"6",y:"39.2",fontSize:"1.32",fontWeight:"700",fill:"#2f5d47",textAnchor:"middle",children:"▼ 남동향(19.5°) · 운악산 정상 정면 조망 (차경) ▼"})]}),_.jsx("polygon",{points:x,fill:"url(#farmRows)",stroke:"none"}),_.jsx("polygon",{points:h,fill:"#f2efe9",stroke:"none"}),_.jsx("path",{d:`M 6.0,-27.2 L 10.6,-28.7 L 9.5,-3.0 L ${t.nongmakPos.x+2.8},${t.nongmakPos.z+1.8} L ${t.nongmakPos.x+2.8},${t.nongmakPos.z-1.8} L 5.6,-5.5 L 5.6,-24.0 Z`,fill:"url(#gravelPattern)",stroke:"#9c9589",strokeWidth:"0.16"}),_.jsxs("g",{children:[_.jsxs("g",{transform:`translate(6.6, -24.2) rotate(${Uo})`,children:[_.jsx("rect",{x:-2.6,y:-2.5,width:2.6,height:5,fill:"#e2e8f0",fillOpacity:"0.86",stroke:"#334155",strokeWidth:"0.16",strokeDasharray:"0.45 0.25"}),_.jsx("rect",{x:0,y:-2.5,width:2.6,height:5,fill:"#e2e8f0",fillOpacity:"0.86",stroke:"#334155",strokeWidth:"0.16",strokeDasharray:"0.45 0.25"}),_.jsx("text",{x:-1.3,y:.15,fontSize:"0.72",fontWeight:"700",fill:"#1e293b",textAnchor:"middle",children:"ES300h"}),_.jsx("text",{x:1.3,y:.15,fontSize:"0.78",fontWeight:"700",fill:"#1e293b",textAnchor:"middle",children:"포터"})]}),_.jsx("text",{x:13.5,y:-23.5,fontSize:"0.82",fontWeight:"700",fill:"#1e293b",textAnchor:"middle",children:"병렬 2대 주차 (카포트)"}),_.jsx("text",{x:13.5,y:-22,fontSize:"0.7",fill:"#475569",textAnchor:"middle",children:"본채 이격 1.1m · 간섭 없음"}),_.jsx("text",{x:1.2,y:-2.5,fontSize:"0.76",fontWeight:"600",fill:"#57534e",textAnchor:"middle",children:"명절 추가 주차·회차 공간 (2~3대)"})]}),_.jsxs("g",{children:[_.jsx("line",{x1:"-16.8",y1:"-19.1",x2:"10.5",y2:"-28.8",stroke:"#16a34a",strokeWidth:"0.38"}),_.jsx("line",{x1:"-16.5",y1:"-18.5",x2:"10.2",y2:"-28.0",stroke:"#78716c",strokeWidth:"0.85",strokeDasharray:"1.2 0.25"}),_.jsx("rect",{x:"-4.5",y:"-22.4",width:"1.4",height:"1.0",fill:"#4b5563",stroke:"#111827",strokeWidth:"0.12",transform:`rotate(${Uo} -4.5 -22.4)`}),_.jsx("text",{x:"-5.5",y:"-24.6",fontSize:"0.82",fontWeight:"600",fill:"#15803d",textAnchor:"middle",transform:`rotate(${Uo} -5.5 -24.6)`,children:"직선 보강블록 · 초록펜스 · 우수집수정"})]}),[{x:11.2,y:16.5,r:1.5},{x:6.2,y:26.5,r:1.55},{x:10.6,y:22,r:1.35},{x:-1.8,y:13.5,r:1.35}].map((C,A)=>_.jsxs("g",{children:[_.jsx("circle",{cx:C.x,cy:C.y,r:C.r,fill:"#9fc088",fillOpacity:"0.55",stroke:"#5b7f48",strokeWidth:"0.14"}),_.jsx("circle",{cx:C.x,cy:C.y,r:.22,fill:"#5b7f48"})]},`tree-${A}`)),_.jsxs("g",{className:"draggable-nongmak",style:{cursor:"grab"},onPointerDown:C=>{C.stopPropagation(),s(!0)},transform:`translate(${t.nongmakPos.x}, ${t.nongmakPos.z}) rotate(-22.2)`,children:[_.jsx("rect",{x:-1.95,y:-4.25,width:3.9,height:8.5,fill:"#94a3b8",stroke:"#1e293b",strokeWidth:"0.24",rx:"0.15"}),_.jsx("line",{x1:0,y1:-4.25,x2:0,y2:4.25,stroke:"#334155",strokeWidth:"0.14"}),_.jsx("line",{x1:1.95,y1:-1.8,x2:1.95,y2:2.2,stroke:"#0ea5e9",strokeWidth:"0.28"}),_.jsx("polygon",{points:"2.7,0.2 2.1,-0.25 2.1,0.65",fill:"#0f172a"}),_.jsx("text",{x:0,y:.2,fontSize:"0.86",fontWeight:"700",fill:"#0f172a",textAnchor:"middle",transform:"rotate(-90 0 0.2)",children:"완성 농막 (10평)"}),_.jsx("text",{x:0,y:5.5,fontSize:"0.74",fill:"#475569",textAnchor:"middle",children:"서측 경계 평행 · 길쪽 정면"})]}),t.hasOutdoorKitchen&&_.jsxs("g",{transform:`translate(${t.nongmakPos.x+4.3}, ${t.nongmakPos.z-2.2}) rotate(-22.2)`,children:[_.jsx("rect",{x:-1.8,y:-1.35,width:3.6,height:2.7,fill:"#fef3c7",fillOpacity:"0.85",stroke:"#b45309",strokeWidth:"0.18",strokeDasharray:"0.35 0.2",rx:"0.15"}),_.jsx("rect",{x:-1.55,y:-1.1,width:3.1,height:.65,fill:"#cbd5e1",stroke:"#475569",strokeWidth:"0.08"}),_.jsx("text",{x:0,y:.45,fontSize:"0.76",fontWeight:"700",fill:"#92400e",textAnchor:"middle",children:"외부 주방·파고라"}),_.jsx("text",{x:0,y:1.15,fontSize:"0.62",fill:"#b45309",textAnchor:"middle",children:"싱크·바비큐·김장"})]}),_.jsxs("g",{children:[_.jsx("line",{x1:a-.8,y1:o,x2:l+.8,y2:o,stroke:"#c2410c",strokeWidth:"0.28",strokeDasharray:"0.85 0.45"}),_.jsx("rect",{x:l+1.2,y:o-1.1,width:"9.0",height:"2.2",rx:"0.3",fill:"#fff7ed",stroke:"#c2410c",strokeWidth:"0.14"}),_.jsxs("text",{x:l+5.7,y:o+.35,fontSize:"0.88",fontWeight:"600",fill:"#9a3412",textAnchor:"middle",children:["가분할선 (",t.conversionPyeong,"평)"]})]}),_.jsxs("g",{transform:`translate(${mn.x}, ${mn.z}) rotate(${Uo})`,children:[_.jsx("rect",{x:-S/2+5.6,y:E/2+1.3,width:6.2,height:2.6,fill:"url(#waterRipples)",stroke:"#4d7e91",strokeWidth:"0.2"}),_.jsx("text",{x:-S/2+8.7,y:E/2+2.9,fontSize:"0.9",fontWeight:"600",fill:"#1e4e61",textAnchor:"middle",children:"수공간 (Water Basin)"}),_.jsx("rect",{x:-S/2,y:E/2,width:S,height:1.3,fill:"#d9d4cb",stroke:"#8a847a",strokeWidth:"0.14"}),_.jsx("rect",{x:S/2,y:-E/2+3.6,width:2.5,height:2.3,fill:t.showBarrierFree?"#fde68a":"#d6d3cd",stroke:t.showBarrierFree?"#d97706":"#78716c",strokeWidth:"0.18"}),_.jsx("text",{x:S/2+1.25,y:-E/2+5,fontSize:"0.72",fontWeight:"700",fill:"#78350f",textAnchor:"middle",children:"램프"}),_.jsxs("g",{className:"clickable-house",style:{cursor:"pointer"},onClick:n,children:[_.jsx("rect",{x:-S/2-.35,y:-E/2-.35,width:S+.7,height:E+1.5,fill:"none",stroke:"#52525b",strokeWidth:"0.15",strokeDasharray:"0.45 0.3"}),_.jsx("rect",{x:-S/2,y:-E/2,width:S,height:E,fill:t.structure==="option2"?"#b8bcc0":"#d6cdc0",stroke:"#1f2937",strokeWidth:"0.32"}),_.jsx("rect",{x:-S/2,y:-E/2,width:S,height:.55,fill:"#374151"}),_.jsx("rect",{x:-S/2,y:-E/2,width:.55,height:E,fill:"#374151"}),_.jsx("rect",{x:-S/2+3.2,y:-E/2+1,width:8.6,height:.42,fill:"#e0f2fe",stroke:"#0284c7",strokeWidth:"0.1"}),t.hasAttic&&_.jsx("rect",{x:-S/2+3.2,y:-E/2+.5,width:4.8,height:3.6,fill:"#fef08a",fillOpacity:"0.35",stroke:"#ca8a04",strokeWidth:"0.18",strokeDasharray:"0.4 0.25"}),_.jsx("rect",{x:S/2-2,y:-E/2+2.5,width:2,height:4.3,fill:"#bae6fd",fillOpacity:"0.6",stroke:"#0369a1",strokeWidth:"0.16"}),_.jsxs("text",{x:-.6,y:.1,fontSize:"1.15",fontWeight:"700",fill:"#111827",textAnchor:"middle",children:["본채 (남동향 29.2평",t.hasAttic?"+다락":"",")"]}),_.jsx("text",{x:-.6,y:1.45,fontSize:"0.8",fill:"#374151",textAnchor:"middle",children:"뒤쪽 직선 경계 평행 정렬 (-19.5°)"}),_.jsx("text",{x:-.6,y:2.55,fontSize:"0.7",fill:"#1d4ed8",textAnchor:"middle",children:"클릭하여 평면도 보기 →"})]}),t.showSightlines&&_.jsxs("g",{pointerEvents:"none",children:[_.jsx("polygon",{points:`${-S/2+8.7},${E/2} ${-S/2-1.5},${E/2+44} ${S/2+8},${E/2+44}`,fill:"#10b981",fillOpacity:"0.11",stroke:"#059669",strokeWidth:"0.16",strokeDasharray:"0.6 0.4"}),_.jsx("line",{x1:-S/2+8.7,y1:E/2+.2,x2:-S/2+8.7,y2:E/2+38,stroke:"#059669",strokeWidth:"0.32",markerEnd:"url(#arrowGreen)"}),_.jsx("path",{d:`M ${-S/2-.7},${E/2+.4} L ${-S/2-.7},${-E/2-.7} L ${S/2+.4},${-E/2-.7}`,fill:"none",stroke:"#dc2626",strokeWidth:"0.42"})]})]}),_.jsx("polygon",{points:m,fill:"none",stroke:"#1d4ed8",strokeWidth:"0.42"}),_.jsxs("text",{x:3.8,y:6.5,fontSize:"1.15",fontWeight:"700",fill:"#365314",textAnchor:"middle",children:["남측 농지 유지 구역 (",c,"평 · 텃밭/유실수)"]}),t.showSunRay&&!t.nightMode&&d.altitudeDeg>2&&_.jsxs("g",{children:[_.jsx("line",{x1:mn.x+v*16,y1:mn.z+y*16,x2:mn.x+v*8,y2:mn.z+y*8,stroke:"#d97706",strokeWidth:"0.35",markerEnd:"url(#arrowAmber)"}),_.jsx("circle",{cx:mn.x+v*16.8,cy:mn.z+y*16.8,r:"1.05",fill:"#fbbf24",stroke:"#d97706",strokeWidth:"0.2"})]}),_.jsxs("g",{transform:`translate(-24.0, -34.5) rotate(${t.northAngleDeg})`,children:[_.jsx("circle",{cx:"0",cy:"0",r:"2.7",fill:"#ffffff",fillOpacity:"0.92",stroke:"#334155",strokeWidth:"0.18"}),_.jsx("polygon",{points:"0,-2.1 0.55,0.2 0,-0.25 -0.55,0.2",fill:"#dc2626"}),_.jsx("polygon",{points:"0,2.1 0.55,-0.2 0,0.25 -0.55,-0.2",fill:"#94a3b8"}),_.jsx("text",{x:"0",y:"-2.9",fontSize:"1.15",fontWeight:"700",fill:"#dc2626",textAnchor:"middle",children:"N"})]})]})]})},d0=({config:t,onSelectRoom:e})=>{const n=On.width,i=On.depth;return _.jsxs("div",{className:"plan-canvas-wrap",children:[_.jsxs("div",{className:"plan-floating-badge",children:[_.jsxs("span",{children:["단층 29.2평 평면도 (3-Bay 남향 · 96.6㎡",t.hasAttic?" + 별자리 다락 5.5평":"",")"]}),_.jsx("span",{className:"badge-sub",children:"서측 4층 빌라 차단벽 · 북측 텃밭 보조출입 · 전 구간 단차 0mm"})]}),_.jsxs("svg",{viewBox:"-2.6 -2.4 19.6 13.0",className:"arch-svg",children:[_.jsxs("defs",{children:[_.jsxs("pattern",{id:"concHatch",width:"0.35",height:"0.35",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:[_.jsx("rect",{width:"0.35",height:"0.35",fill:"#64748b"}),_.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"0.35",stroke:"#334155",strokeWidth:"0.08"})]}),_.jsxs("pattern",{id:"woodWallHatch",width:"0.4",height:"0.4",patternUnits:"userSpaceOnUse",children:[_.jsx("rect",{width:"0.4",height:"0.4",fill:"#9c8a72"}),_.jsx("line",{x1:"0",y1:"0.2",x2:"0.4",y2:"0.2",stroke:"#6e5e49",strokeWidth:"0.06"})]}),_.jsxs("pattern",{id:"waterMini",width:"0.8",height:"0.4",patternUnits:"userSpaceOnUse",children:[_.jsx("rect",{width:"0.8",height:"0.4",fill:"#c7e2ec"}),_.jsx("line",{x1:"0.1",y1:"0.2",x2:"0.6",y2:"0.2",stroke:"#7fb3c6",strokeWidth:"0.05"})]})]}),_.jsxs("g",{children:[_.jsx("rect",{x:3.2,y:-1.65,width:3.2,height:1.25,fill:"#e4eadc",stroke:"#65a30d",strokeWidth:"0.05",strokeDasharray:"0.16 0.1"}),_.jsx("text",{x:4.8,y:-1.1,fontSize:"0.28",fontWeight:"700",fill:"#3f6212",textAnchor:"middle",children:"↑ 북측 넓은 텃밭 · 기존 농막 직결"}),_.jsx("text",{x:4.8,y:-.68,fontSize:"0.22",fill:"#4d7c0f",textAnchor:"middle",children:"(다용도실 외부 보조 출입문)"})]}),_.jsx("text",{x:-1.55,y:i/2,fontSize:"0.33",fontWeight:"700",fill:"#991b1b",textAnchor:"middle",transform:`rotate(-90 -1.55 ${i/2})`,children:"서측: 4층 빌라 시선·서향 차단벽 (무창)"}),_.jsx("rect",{x:0,y:i,width:n,height:1.25,fill:"#e6e1d8",stroke:"#9ca3af",strokeWidth:"0.05"}),_.jsx("text",{x:3,y:i+.72,fontSize:"0.28",fill:"#57534e",textAnchor:"middle",children:"남측 외부 테라스 (단차 0mm · 운악산 조망)"}),_.jsx("rect",{x:6,y:i+1.25,width:6,height:1.65,fill:"url(#waterMini)",stroke:"#4d7e91",strokeWidth:"0.06"}),_.jsx("text",{x:9,y:i+2.2,fontSize:"0.32",fontWeight:"600",fill:"#1e4e61",textAnchor:"middle",children:"얕은 수공간 (Water Basin · 하늘·운악산 반사)"}),_.jsxs("g",{children:[_.jsx("rect",{x:12.2,y:i+1.25,width:2,height:2.1,fill:t.showBarrierFree?"#fef3c7":"#e2dfd9",stroke:t.showBarrierFree?"#d97706":"#78716c",strokeWidth:"0.06"}),_.jsx("line",{x1:13.2,y1:i+3.05,x2:13.2,y2:i+1.55,stroke:"#b45309",strokeWidth:"0.07"}),_.jsx("polygon",{points:`13.2,${i+1.45} 12.96,${i+1.85} 13.44,${i+1.85}`,fill:"#b45309"}),_.jsx("text",{x:13.2,y:i+2.55,fontSize:"0.25",fontWeight:"700",fill:"#78350f",textAnchor:"middle",children:"1:12 램프"}),_.jsx("text",{x:13.2,y:i+3,fontSize:"0.2",fill:"#92400e",textAnchor:"middle",children:"남측 진입 연결"})]}),pc.map(r=>{const s=t.selectedRoomId===r.id;return _.jsxs("g",{style:{cursor:"pointer"},onClick:()=>e(s?null:r.id),children:[_.jsx("rect",{x:r.x,y:r.z,width:r.w,height:r.d,fill:r.color,stroke:s?"#2563eb":"#94a3b8",strokeWidth:s?.14:.05}),s&&_.jsx("rect",{x:r.x+.06,y:r.z+.06,width:r.w-.12,height:r.d-.12,fill:"#3b82f6",fillOpacity:"0.12",pointerEvents:"none"})]},r.id)}),_.jsxs("g",{stroke:"#64748b",strokeWidth:"0.04",fill:"#ffffff",fillOpacity:"0.72",pointerEvents:"none",children:[_.jsx("rect",{x:.45,y:3.4,width:1.85,height:2.1,rx:"0.08"}),_.jsx("rect",{x:.6,y:3.52,width:.7,height:.38,rx:"0.06",fill:"#e2e8f0"}),_.jsx("rect",{x:1.45,y:3.52,width:.7,height:.38,rx:"0.06",fill:"#e2e8f0"}),_.jsx("rect",{x:.22,y:.25,width:1.25,height:.55,fill:"#cbd5e1"}),_.jsx("rect",{x:1.75,y:.25,width:1.25,height:.9,fill:"#e0f2fe"}),_.jsx("circle",{cx:2.6,cy:1.85,r:.24}),_.jsx("rect",{x:3.38,y:.28,width:.75,height:.65,fill:"#cbd5e1"}),_.jsx("rect",{x:4.2,y:.28,width:.75,height:.65,fill:"#cbd5e1"}),_.jsx("rect",{x:5.05,y:.28,width:.65,height:.65,fill:"#e2e8f0"}),_.jsx("rect",{x:3.45,y:3.45,width:1.45,height:.65,rx:"0.05"}),_.jsx("rect",{x:3.55,y:4.85,width:1.8,height:1.1,rx:"0.08"}),_.jsx("path",{d:"M 6.65 0.35 L 11.45 0.35 L 11.45 2.15 L 10.75 2.15 L 10.75 1.05 L 7.35 1.05 L 7.35 2.15 L 6.65 2.15 Z",fill:"#e2e8f0",stroke:"#475569",strokeWidth:"0.05"}),_.jsx("rect",{x:7.55,y:2.45,width:2.4,height:1.05,rx:"0.08"}),[7.9,8.75,9.6].map(r=>_.jsxs(E0.Fragment,{children:[_.jsx("rect",{x:r-.18,y:2.18,width:.36,height:.2,rx:"0.04"}),_.jsx("rect",{x:r-.18,y:3.58,width:.36,height:.2,rx:"0.04"})]},`chair-${r}`)),_.jsx("rect",{x:7.3,y:4.55,width:3.1,height:.85,rx:"0.1"}),_.jsx("rect",{x:8.1,y:5.6,width:1.5,height:.55,rx:"0.06"}),_.jsx("rect",{x:12.45,y:.28,width:.95,height:.8,fill:"#e0f2fe"}),_.jsx("circle",{cx:13.55,cy:1.65,r:.22}),_.jsx("rect",{x:12.4,y:2.8,width:.55,height:1.6,fill:"#cbd5e1"}),_.jsx("circle",{cx:13.65,cy:6.15,r:.25,fill:"#86efac",stroke:"#15803d"})]}),t.hasAttic&&_.jsxs("g",{pointerEvents:"none",children:[_.jsx("rect",{x:3.2,y:.4,width:4.8,height:3.6,fill:"#fef08a",fillOpacity:"0.22",stroke:"#ca8a04",strokeWidth:"0.09",strokeDasharray:"0.24 0.14"}),_.jsx("rect",{x:5.65,y:3.15,width:.7,height:2.35,fill:"#fde68a",stroke:"#a16207",strokeWidth:"0.06"}),Array.from({length:8},(r,s)=>_.jsx("line",{x1:5.65,y1:3.35+s*.28,x2:6.35,y2:3.35+s*.28,stroke:"#a16207",strokeWidth:"0.04"},`step-${s}`)),_.jsx("text",{x:5.6,y:1.55,fontSize:"0.26",fontWeight:"700",fill:"#854d0e",textAnchor:"middle",children:"★ 상부 별자리 다락방 (5.5평 · 15° 경사 천창)"})]}),_.jsxs("g",{children:[_.jsx("rect",{x:0,y:0,width:.34,height:i,fill:"url(#concHatch)",stroke:"#1e293b",strokeWidth:"0.07"}),_.jsx("rect",{x:0,y:0,width:4.1,height:.32,fill:t.structure==="option2"?"url(#concHatch)":"url(#woodWallHatch)",stroke:"#1e293b",strokeWidth:"0.07"}),_.jsx("rect",{x:5.2,y:0,width:n-5.2,height:.32,fill:t.structure==="option2"?"url(#concHatch)":"url(#woodWallHatch)",stroke:"#1e293b",strokeWidth:"0.07"}),_.jsx("rect",{x:n-.26,y:0,width:.26,height:2.6,fill:t.structure==="option2"?"url(#concHatch)":"url(#woodWallHatch)",stroke:"#1e293b",strokeWidth:"0.06"}),_.jsx("line",{x1:.34,y1:i,x2:3,y2:i,stroke:"#0284c7",strokeWidth:"0.18"}),_.jsx("line",{x1:3.4,y1:i,x2:6.1,y2:i,stroke:"#0284c7",strokeWidth:"0.18"}),_.jsx("line",{x1:6.6,y1:i,x2:12,y2:i,stroke:"#0284c7",strokeWidth:"0.22"}),_.jsx("line",{x1:12.2,y1:i,x2:n,y2:i,stroke:"#0ea5e9",strokeWidth:"0.18"}),_.jsx("line",{x1:n,y1:2.6,x2:n,y2:i,stroke:"#0ea5e9",strokeWidth:"0.18"})]}),_.jsxs("g",{pointerEvents:"none",children:[_.jsx("line",{x1:12.75,y1:i,x2:13.75,y2:i,stroke:"#faf9f6",strokeWidth:"0.24"}),_.jsx("line",{x1:12.75,y1:i,x2:12.75,y2:i-.95,stroke:"#78350f",strokeWidth:"0.09"}),_.jsx("path",{d:`M 12.75 ${i-.95} A 0.95 0.95 0 0 1 13.70 ${i}`,fill:"none",stroke:"#92400e",strokeWidth:"0.045",strokeDasharray:"0.12 0.08"}),_.jsx("line",{x1:12.2,y1:3.35,x2:12.2,y2:4.7,stroke:"#faf9f6",strokeWidth:"0.22"}),_.jsx("line",{x1:12.14,y1:3.35,x2:12.14,y2:4.15,stroke:"#78350f",strokeWidth:"0.09"}),_.jsx("line",{x1:12.26,y1:3.9,x2:12.26,y2:4.7,stroke:"#78350f",strokeWidth:"0.09"}),_.jsx("text",{x:11.88,y:4.08,fontSize:"0.21",fontWeight:"700",fill:"#78350f",textAnchor:"end",children:"중문"}),_.jsx("line",{x1:12.2,y1:1.55,x2:12.2,y2:2.35,stroke:"#faf9f6",strokeWidth:"0.18"}),_.jsx("line",{x1:12.2,y1:1.55,x2:12.95,y2:1.55,stroke:"#78350f",strokeWidth:"0.08"}),_.jsx("path",{d:"M 12.95 1.55 A 0.78 0.78 0 0 1 12.2 2.33",fill:"none",stroke:"#92400e",strokeWidth:"0.045",strokeDasharray:"0.12 0.08"}),_.jsx("line",{x1:6.4,y1:1.15,x2:6.4,y2:2.05,stroke:"#faf9f6",strokeWidth:"0.18"}),_.jsx("line",{x1:6.4,y1:1.15,x2:5.55,y2:1.15,stroke:"#78350f",strokeWidth:"0.08"}),_.jsx("path",{d:"M 5.55 1.15 A 0.85 0.85 0 0 0 6.4 2.0",fill:"none",stroke:"#92400e",strokeWidth:"0.045",strokeDasharray:"0.12 0.08"}),_.jsx("line",{x1:4.2,y1:.16,x2:5.1,y2:.16,stroke:"#faf9f6",strokeWidth:"0.34"}),_.jsx("line",{x1:4.2,y1:.16,x2:4.2,y2:-.72,stroke:"#3f6212",strokeWidth:"0.09"}),_.jsx("path",{d:"M 4.2 -0.72 A 0.88 0.88 0 0 1 5.08 0.16",fill:"none",stroke:"#4d7c0f",strokeWidth:"0.045",strokeDasharray:"0.12 0.08"}),_.jsx("line",{x1:4.95,y1:3.1,x2:5.9,y2:3.1,stroke:"#faf9f6",strokeWidth:"0.18"}),_.jsx("line",{x1:4.8,y1:3.02,x2:5.75,y2:3.02,stroke:"#78350f",strokeWidth:"0.09"}),_.jsx("line",{x1:4.95,y1:3.18,x2:5.9,y2:3.18,stroke:"#b45309",strokeWidth:"0.04",strokeDasharray:"0.14 0.1"}),_.jsx("line",{x1:3.2,y1:2.15,x2:3.2,y2:3.05,stroke:"#faf9f6",strokeWidth:"0.18"}),_.jsx("line",{x1:3.12,y1:2.12,x2:3.12,y2:3.02,stroke:"#78350f",strokeWidth:"0.09"}),_.jsx("line",{x1:3.28,y1:2.15,x2:3.28,y2:3.05,stroke:"#b45309",strokeWidth:"0.04",strokeDasharray:"0.14 0.1"}),_.jsx("line",{x1:1,y1:2.1,x2:1.85,y2:2.1,stroke:"#faf9f6",strokeWidth:"0.18"}),_.jsx("line",{x1:.85,y1:2.02,x2:1.7,y2:2.02,stroke:"#78350f",strokeWidth:"0.08"})]}),_.jsx("rect",{x:3.2,y:.6,width:8.6,height:.38,fill:"#bae6fd",fillOpacity:"0.45",stroke:"#0284c7",strokeWidth:"0.05",strokeDasharray:"0.18 0.12",pointerEvents:"none"}),_.jsx("text",{x:8.6,y:.88,fontSize:"0.23",fill:"#0369a1",textAnchor:"middle",fontWeight:"600",pointerEvents:"none",children:"상부 천창 (Skylight 자연광 벽면)"}),_.jsx("line",{x1:-.35,y1:i+1.15,x2:n+.35,y2:i+1.15,stroke:"#475569",strokeWidth:"0.06",strokeDasharray:"0.28 0.18"}),_.jsx("text",{x:11.8,y:i+1.05,fontSize:"0.22",fill:"#475569",textAnchor:"end",children:"깊은 처마선 (1.15m 캔틸레버)"}),t.showBarrierFree&&_.jsxs("g",{pointerEvents:"none",children:[_.jsx("path",{d:`M 13.2 ${i+2} L 13.2 4.6 L 11.4 3.8 L 6.0 2.6 L 2.2 2.6 L 2.2 3.6`,fill:"none",stroke:"#d97706",strokeWidth:"0.13",strokeDasharray:"0.26 0.14"}),_.jsx("circle",{cx:13.2,cy:4.6,r:.16,fill:"#f59e0b"}),_.jsx("circle",{cx:11.4,cy:3.8,r:.16,fill:"#f59e0b"}),_.jsx("circle",{cx:3.2,cy:2.6,r:.16,fill:"#f59e0b"}),_.jsx("text",{x:9,y:4.25,fontSize:"0.26",fontWeight:"700",fill:"#b45309",textAnchor:"middle",children:"전 구간 단차 0mm 무장애 동선 (안전 손잡이 매립)"})]}),pc.map(r=>_.jsxs("g",{pointerEvents:"none",children:[_.jsx("text",{x:r.x+r.w/2,y:r.z+r.d/2-(r.id==="corridor"?.02:.12),fontSize:r.id==="corridor"?"0.24":"0.32",fontWeight:"700",fill:"#0f172a",textAnchor:"middle",children:r.name}),_.jsxs("text",{x:r.x+r.w/2,y:r.z+r.d/2+(r.id==="corridor"?.25:.3),fontSize:"0.25",fill:"#475569",textAnchor:"middle",children:[r.pyeong,"평 (",r.sqm,"㎡)"]})]},`label-${r.id}`)),t.showDimensions&&_.jsxs("g",{fill:"#475569",stroke:"#64748b",strokeWidth:"0.04",fontSize:"0.3",children:[_.jsx("line",{x1:0,y1:-.38,x2:n,y2:-.38}),_.jsx("text",{x:10.2,y:-.55,textAnchor:"middle",stroke:"none",fontWeight:"600",children:"14.2m (3-Bay 남향 배치)"}),_.jsx("line",{x1:-.65,y1:0,x2:-.65,y2:i}),_.jsx("text",{x:-.88,y:i/2,textAnchor:"middle",stroke:"none",transform:`rotate(-90 -0.88 ${i/2})`,children:"6.8m"})]})]})]})},DA=[{id:"hero",label:"전체 조감"},{id:"entry",label:"진입 시퀀스"},{id:"garden",label:"수공간·남향"},{id:"livingView",label:"거실→운악산"},{id:"masterView",label:"안방→숲·마당"},{id:"kitchenView",label:"주방→거실뷰"},{id:"eastWall",label:"서측 차폐벽"},{id:"attic",label:"다락 별하늘"},{id:"top",label:"배치 탑뷰"}],UA=({config:t,onUpdateConfig:e,cameraPreset:n,onSelectCamera:i,isPlayingSun:r,onTogglePlaySun:s})=>{const o=CA[t.structure],a=l0[t.season],l=mc(t.season,t.solarHour),c=pc.find(v=>v.id===t.selectedRoomId)||null,u=Math.round((lf-t.conversionPyeong)*10)/10,f=Math.floor(t.solarHour),d=Math.round((t.solarHour-f)*60),p=`${String(f).padStart(2,"0")}:${String(d).padStart(2,"0")}`;return _.jsxs("aside",{className:"sidebar",children:[_.jsxs("section",{className:"panel-section",children:[_.jsxs("div",{className:"section-header",children:[_.jsx(i1,{size:15}),_.jsx("h3",{children:"건축 스타일 · 구조 · 친환경 난방 비교"})]}),_.jsx("div",{className:"preset-grid",children:["ando","hanokModern","passiveShed","geniusPavilion","yooCourtyard","localApt"].map(v=>_.jsx("button",{className:t.archStyle===v?"preset-btn active":"preset-btn",onClick:()=>e({archStyle:v}),children:Yi[v].shortLabel},v))}),_.jsxs("div",{className:"spec-card",children:[_.jsx("div",{className:"spec-card-top",children:_.jsx("strong",{children:Yi[t.archStyle].title})}),_.jsx("p",{className:"spec-meta",children:Yi[t.archStyle].architectRef}),_.jsx("p",{className:"spec-meta",children:Yi[t.archStyle].summary}),_.jsxs("div",{className:"spec-kv",children:[_.jsx("span",{children:"비·눈 배수"}),_.jsx("strong",{children:Yi[t.archStyle].rainSnowRating})]})]}),_.jsxs("div",{className:"segmented-control",children:[_.jsx("button",{className:t.structure==="option1"?"active":"",onClick:()=>e({structure:"option1"}),children:"1안: 목구조+콘크리트"}),_.jsx("button",{className:t.structure==="option2"?"active":"",onClick:()=>e({structure:"option2"}),children:"2안: RC 노출콘크리트"})]}),_.jsxs("div",{className:"control-row",children:[_.jsx("div",{className:"control-label",children:_.jsx("span",{children:"친환경 난방 방식 (포천 -15℃ 대응)"})}),_.jsx("div",{className:"segmented-control three",children:[{id:"boiler",label:"일반 보일러"},{id:"solarHybrid",label:"태양광+환기"},{id:"geothermal",label:"지열 히트펌프"}].map(v=>_.jsx("button",{className:t.ecoHeating===v.id?"active":"",onClick:()=>e({ecoHeating:v.id}),children:v.label},v.id))}),_.jsxs("p",{className:"solar-note",children:["예상 겨울 난방비: ",_.jsx("strong",{children:px[t.ecoHeating].winterMonthlyBill})]})]}),_.jsxs("div",{className:"toggle-grid",children:[_.jsxs("button",{className:t.hasAttic?"toggle-btn active":"toggle-btn",onClick:()=>e({hasAttic:!t.hasAttic}),children:[_.jsx(Cv,{size:13}),_.jsx("span",{children:"별자리 다락 (+5.5평)"})]}),_.jsxs("button",{className:t.hasOutdoorKitchen?"toggle-btn active":"toggle-btn",onClick:()=>e({hasOutdoorKitchen:!t.hasOutdoorKitchen}),children:[_.jsx(Tp,{size:13}),_.jsx("span",{children:"외부 주방·파고라"})]}),_.jsxs("button",{className:t.nightMode?"toggle-btn active":"toggle-btn",onClick:()=>e({nightMode:!t.nightMode}),children:[_.jsx(f1,{size:13}),_.jsx("span",{children:"야간 별자리 모드"})]})]}),_.jsxs("div",{className:"spec-card",children:[_.jsxs("div",{className:"spec-card-top",children:[_.jsx("strong",{children:o.title}),_.jsx("span",{className:"tag-pill",children:o.badge})]}),_.jsx("p",{className:"spec-meta",children:o.wallSpec}),_.jsxs("div",{className:"spec-kv",children:[_.jsx("span",{children:"기본 건축비"}),_.jsx("strong",{children:o.costIndex})]}),t.hasAttic&&_.jsxs("div",{className:"spec-kv",children:[_.jsx("span",{children:"다락·천창 추가"}),_.jsx("strong",{style:{color:"#b45309"},children:o.atticCostAdd})]}),_.jsxs("div",{className:"spec-kv",children:[_.jsx("span",{children:"예상 공기"}),_.jsx("strong",{children:o.constructionPeriod})]}),_.jsx("ul",{className:"spec-list",children:o.pros.map((v,y)=>_.jsx("li",{children:v},y))})]})]}),_.jsxs("section",{className:"panel-section",children:[_.jsxs("div",{className:"section-header",children:[_.jsx(a1,{size:15}),_.jsx("h3",{children:"방위 · 가분할 · 주변 맥락 조정"})]}),_.jsxs("div",{className:"control-row",children:[_.jsxs("div",{className:"control-label",children:[_.jsx("span",{children:"진북 방위각 (기본 0° = 정남향 운악산)"}),_.jsxs("span",{className:"mono",children:[t.northAngleDeg,"°"]})]}),_.jsx("input",{type:"range",min:-180,max:180,step:5,value:t.northAngleDeg,onChange:v=>e({northAngleDeg:Number(v.target.value)})}),_.jsx("div",{className:"quick-chips",children:[{label:"정남향(0°)",val:0},{label:"남동향(-25°)",val:-25},{label:"남서향(+25°)",val:25}].map(v=>_.jsx("button",{className:t.northAngleDeg===v.val?"chip active":"chip",onClick:()=>e({northAngleDeg:v.val}),children:v.label},v.val))})]}),_.jsxs("div",{className:"control-row",children:[_.jsxs("div",{className:"control-label",children:[_.jsx("span",{children:"대지 농지전용 가분할"}),_.jsxs("span",{className:"mono",children:["대지 ",t.conversionPyeong,"평 / 농지 ",u,"평"]})]}),_.jsx("input",{type:"range",min:120,max:150,step:5,value:t.conversionPyeong,onChange:v=>e({conversionPyeong:Number(v.target.value)})})]}),_.jsxs("div",{className:"control-row",children:[_.jsx("div",{className:"control-label",children:_.jsx("span",{children:"인접 4층 빌라·창고 방향"})}),_.jsx("div",{className:"quick-chips",children:[{id:"west",label:"서측(기본)"},{id:"east",label:"동측"},{id:"northeast",label:"북동측"},{id:"north",label:"북측"}].map(v=>_.jsx("button",{className:t.neighborSide===v.id?"chip active":"chip",onClick:()=>e({neighborSide:v.id}),children:v.label},v.id))})]}),_.jsxs("div",{className:"control-row",children:[_.jsxs("div",{className:"control-label",children:[_.jsx("span",{children:"완성 농막 위치 (2D 배치도 드래그 가능)"}),_.jsxs("span",{className:"mono",children:["X:",t.nongmakPos.x,"m, Z:",t.nongmakPos.z,"m"]})]}),_.jsxs("div",{className:"dual-sliders",children:[_.jsx("input",{type:"range",min:-15,max:10,step:.5,value:t.nongmakPos.x,onChange:v=>e({nongmakPos:{...t.nongmakPos,x:Number(v.target.value)}})}),_.jsx("input",{type:"range",min:-21,max:24,step:.5,value:t.nongmakPos.z,onChange:v=>e({nongmakPos:{...t.nongmakPos,z:Number(v.target.value)}})})]})]})]}),_.jsxs("section",{className:"panel-section",children:[_.jsxs("div",{className:"section-header",children:[_.jsx(_1,{size:15}),_.jsx("h3",{children:"포천 화현면 일조·처마 시뮬레이션"})]}),_.jsx("div",{className:"segmented-control three",children:["summer","equinox","winter"].map(v=>_.jsx("button",{className:t.season===v?"active":"",onClick:()=>e({season:v,nightMode:!1}),children:l0[v].label.split(" ")[0]},v))}),_.jsxs("div",{className:"control-row",children:[_.jsxs("div",{className:"control-label",children:[_.jsxs("span",{children:["시각 · 태양 고도 ",Math.max(0,l.altitudeDeg).toFixed(1),"°"]}),_.jsxs("div",{className:"inline-actions",children:[_.jsx("span",{className:"mono",children:p}),_.jsx("button",{className:"icon-btn",onClick:s,title:"일조 자동 재생",children:r?_.jsx(p1,{size:13}):_.jsx(m1,{size:13})})]})]}),_.jsx("input",{type:"range",min:6,max:19,step:.25,value:t.solarHour,onChange:v=>e({solarHour:Number(v.target.value),nightMode:!1})}),_.jsx("p",{className:"solar-note",children:a.description})]})]}),_.jsxs("section",{className:"panel-section",children:[_.jsxs("div",{className:"section-header",children:[_.jsx(r1,{size:15}),_.jsx("h3",{children:"카메라 시점 & 건축 레이어"})]}),_.jsx("div",{className:"preset-grid",children:DA.map(v=>_.jsx("button",{className:n===v.id?"preset-btn active":"preset-btn",onClick:()=>i(v.id),children:v.label},v.id))}),_.jsxs("div",{className:"toggle-grid",children:[_.jsxs("button",{className:t.showRoof?"toggle-btn active":"toggle-btn",onClick:()=>e({showRoof:!t.showRoof}),children:[_.jsx(Tp,{size:13}),_.jsx("span",{children:t.showRoof?"지붕 표시 중":"지붕 열림(내부)"})]}),_.jsxs("button",{className:t.showSightlines?"toggle-btn active":"toggle-btn",onClick:()=>e({showSightlines:!t.showSightlines}),children:[_.jsx(l1,{size:13}),_.jsx("span",{children:"차경·차폐 시선"})]}),_.jsxs("button",{className:t.showBarrierFree?"toggle-btn active":"toggle-btn",onClick:()=>e({showBarrierFree:!t.showBarrierFree}),children:[_.jsx(wp,{size:13}),_.jsx("span",{children:"무장애 0mm 동선"})]}),_.jsxs("button",{className:t.showDimensions?"toggle-btn active":"toggle-btn",onClick:()=>e({showDimensions:!t.showDimensions}),children:[_.jsx(v1,{size:13}),_.jsx("span",{children:"치수선 표시"})]})]})]}),_.jsxs("section",{className:"panel-section",children:[_.jsxs("div",{className:"section-header",children:[_.jsx(u1,{size:15}),_.jsx("h3",{children:"실별 공간 구성 (총 29.2평 / 96.6㎡)"})]}),_.jsx("div",{className:"room-chips",children:pc.map(v=>_.jsxs("button",{className:t.selectedRoomId===v.id?"room-chip active":"room-chip",onClick:()=>e({selectedRoomId:t.selectedRoomId===v.id?null:v.id}),children:[_.jsx("span",{children:v.name}),_.jsxs("span",{className:"mono",children:[v.pyeong,"평"]})]},v.id))}),c?_.jsxs("div",{className:"room-detail-card",children:[_.jsxs("div",{className:"spec-card-top",children:[_.jsx("strong",{children:c.name}),_.jsxs("span",{className:"mono",children:[c.pyeong,"평 (",c.sqm,"㎡)"]})]}),_.jsxs("p",{className:"spec-meta",children:["마감: ",c.floorMaterial]}),_.jsx("ul",{className:"spec-list",children:c.features.map((v,y)=>_.jsx("li",{children:v},y))}),_.jsxs("div",{className:"bf-callout",children:[_.jsx(wp,{size:13}),_.jsx("span",{children:c.barrierFreeNote})]})]}):_.jsxs("div",{className:"empty-hint",children:[_.jsx(c1,{size:13}),_.jsx("span",{children:"위 실 버튼이나 2D 평면도의 실을 클릭하면 상세 스펙이 표시됩니다."})]})]})]})},IA={eastRetainingWall:!0,carport2Car:!0,waterBasin:!0,barrierFreePkg:!0,tripleLowEUpgrade:!0,sunroomGlazing:!0,landscapeFence:!0,grade:"standard",contingencyPct:7},kA={economy:.9,standard:1,premium:1.14},Il=29.2;function gx(t,e,n,i,r="ando",s="solarHybrid",o=!0){const a=kA[i.grade],l=t==="option1"?810:1050,c=Yi[r].costDeltaMan,u=Math.round(Il*l*a)+c,f=px[s],d=e*Ma,p=lf*Ma,v=2.4,y=Math.round(d*v),m=Math.round((p-d)*v),h=Math.round((t==="option1"?2600:3900)*a),x=[{id:"main-house",category:"structure",name:t==="option1"?"본채 신축 공사 (1안: 경량목구조 + 콘크리트 포인트)":"본채 신축 공사 (2안: RC 제치장 노출 콘크리트 + 실내 원목)",unitNote:`${Il}평 × 평당 약 ${Math.round(l*a).toLocaleString()}만 원 (${Yi[r].shortLabel} 지붕 반영 ${c===0?"기준":`${c.toLocaleString()}만`})`,amountMan:u,enabled:!0,optional:!1,tip:Yi[r].rainSnowRating},{id:"eco-heating",category:"option",name:`친환경 난방 시스템: ${f.label}`,unitNote:`포천 한파 예상 난방비: ${f.winterMonthlyBill}`,amountMan:f.costDeltaMan,enabled:f.costDeltaMan>0,optional:!1,tip:f.summary},{id:"attic-stargazing",category:"option",name:"별자리 다락방 (+5.5평) + 15° 경사 3중 천창·고정 수납계단",unitNote:"전동 암막 블라인드 + 단열 슬라이딩 출입문 포함",amountMan:h,enabled:n,optional:!0,linkedTo:"attic",tip:"건축법상 바닥면적 미산입 (취득세·건폐율 증가 없음)"},{id:"triple-lowe",category:"option",name:"포천 한파(-15℃) 대응 3중 로이 시스템 창호 업그레이드",unitNote:"남향 대형 차경 픽스창 + 북측 상부 천창(Skylight)",amountMan:Math.round(1200*a),enabled:i.tripleLowEUpgrade,optional:!0,tip:"영하 15도 혹한기 난방비 절감 및 결로 방지 핵심 항목"},{id:"sunroom-glazing",category:"option",name:"현관 유리 방풍실(전실/썬룸) 이중 시스템 샷시",unitNote:"약 2.1평 겨울철 외풍 차단 + 미니 온실 겸용",amountMan:Math.round(550*a),enabled:i.sunroomGlazing,optional:!0},{id:"barrier-free",category:"option",name:"70대 어르신 무장애(Barrier-Free) 특화 패키지",unitNote:"전 구간 0mm 매립 레일·1:12 콘크리트 경사로·안전 손잡이·야간 풋등",amountMan:Math.round(650*a),enabled:i.barrierFreePkg,optional:!0,tip:"거실-테라스-욕실 문턱 0mm 및 미끄럼 방지 포세린 타일 포함"},{id:"water-basin",category:"option",name:"안도 다다오 얕은 수공간(Water Basin) + 방수·순환펌프",unitNote:"거실 창 앞 6.2m × 2.6m 수면 반사 연못 + 남측 외부 테라스",amountMan:Math.round(850*a),enabled:i.waterBasin,optional:!0,tip:"동절기 배수 밸브(동파 방지) 및 저소음 여과 순환 포함"},{id:"east-retaining",category:"civil",name:"동측 절토면(+1.8m) 조경석 옹벽 + 빗물 배수로(측구)",unitNote:"현장 360° 영상 확인 필수 보강 공종 (약 30m 구간)",amountMan:Math.round(1250*a),enabled:i.eastRetainingWall,optional:!0,tip:"장마철 황토 사면 토사 유실 및 습기 유입 원천 차단"},{id:"carport-2car",category:"civil",name:"병렬 2대 주차장 콘크리트 패드 + 스틸 카포트 지붕",unitNote:"ES300h + 포터 2대 동시 주차 (5.2m × 5.0m)",amountMan:Math.round(850*a),enabled:i.carport2Car,optional:!0,tip:"포천 겨울 폭설·서리 대응 및 현관 램프 최단 동선"},{id:"outdoor-kitchen",category:"civil",name:"외부 주방 (스테인리스 싱크·동파방지 부동전) + 바비큐 파고라",unitNote:"본채-10평 농막 사이 중정 배치 (김장·텃밭 세척·가족 바비큐 겸용)",amountMan:Math.round(450*a),enabled:o,optional:!0,linkedTo:"outdoorKitchen",tip:"포천 영하 15℃ 대비 지하 퇴수 밸브(부동전) 시공 필수"},{id:"landscape-fence",category:"civil",name:"외부 조경·잔디 마당·동측 차폐 식재·야외 수전",unitNote:"기존 쇄석길·보강블록·10평 농막 존치 연계 정리",amountMan:Math.round(750*a),enabled:i.landscapeFence,optional:!0},{id:"design-permit",category:"permit",name:"건축 설계·인허가·감리비",unitNote:"단층 29.2평 실시설계 + 건축신고/허가 + 사용승인",amountMan:Math.round(1750*(i.grade==="premium"?1.15:1)),enabled:!0,optional:!1},{id:"survey-split",category:"permit",name:"토목 측량·가분할·개발행위허가비",unitNote:`300평 중 대지 ${e}평 가분할 측량 (10평 농막 존치 협의)`,amountMan:600,enabled:!0,optional:!1},{id:"farmland-fee",category:"permit",name:"농지보전부담금 (대지 전용 면적 비례)",unitNote:`${e}평 (${Math.round(d)}㎡) 전용 기준 · 전체 전용 대비 약 ${m.toLocaleString()}만 원 절감`,amountMan:y,enabled:!0,optional:!1,tip:"개별공시지가 30% 적용 (포천 화현면 추정치, 실제 고지서 기준 변동)"},{id:"utilities",category:"permit",name:"상수도/지하수 · 정화조 · 전기/통신 인입비",unitNote:"단독주택 기반시설 인입 및 보일러 연료탱크(LPG/기름)",amountMan:1050,enabled:!0,optional:!1}],g=x.filter(T=>T.enabled&&(T.category==="structure"||T.category==="option"||T.category==="civil")).reduce((T,F)=>T+F.amountMan,0),S=x.filter(T=>T.enabled&&T.category==="permit").reduce((T,F)=>T+F.amountMan,0),E=Math.round(g*.0316);x.push({id:"acq-tax",category:"tax",name:"취득세 및 소유권 보존등기 제비용 (약 3.16%)",unitNote:"신축 주택 과세표준 기준 추정",amountMan:E,enabled:!0,optional:!1});const C=Math.round(g*i.contingencyPct/100);i.contingencyPct>0&&x.push({id:"contingency",category:"tax",name:`예비비 (공사비의 ${i.contingencyPct}%)`,unitNote:"지반·자재 단가 변동 및 현장 추가 공종 대비",amountMan:C,enabled:!0,optional:!1});const A=g+S+E+C,P=(t==="option1"?1:-1)*(Math.round(Il*(1050-810)*a)+(n?Math.round(1300*a):0)),M=Math.round(A+P*(1+.0316+i.contingencyPct/100));return{items:x,totalMan:A,subtotalConstructionMan:g,taxAndPermitMan:S+E,contingencyMan:C,farmlandTaxSavedMan:m,option1TotalMan:t==="option1"?A:M,option2TotalMan:t==="option2"?A:M}}function li(t){const e=Math.floor(t/1e4),n=Math.round(t%1e4);return e===0?`${n.toLocaleString()}만 원`:n===0?`${e}억 원`:`${e}억 ${n.toLocaleString()}만 원`}const Yu={structure:{title:"1. 본채 신축 골조·마감",color:"#2c4a3e"},option:{title:"2. 안도 디자인 · 고단열 · 무장애 · 다락 옵션",color:"#2563eb"},civil:{title:"3. 현장 토목 · 카포트 · 외부 공종",color:"#d97706"},permit:{title:"4. 설계 · 인허가 · 가분할 · 기반 인입",color:"#7c3aed"},tax:{title:"5. 세금 · 등기 · 예비비",color:"#64748b"}},OA={"east-retaining":"eastRetainingWall","carport-2car":"carport2Car","water-basin":"waterBasin","barrier-free":"barrierFreePkg","triple-lowe":"tripleLowEUpgrade","sunroom-glazing":"sunroomGlazing","landscape-fence":"landscapeFence"},FA=({config:t,budgetState:e,onUpdateConfig:n,onUpdateBudget:i})=>{const r=gx(t.structure,t.conversionPyeong,t.hasAttic,e,t.archStyle,t.ecoHeating,t.hasOutdoorKitchen),s=c=>{if(c==="attic-stargazing"){n({hasAttic:!t.hasAttic});return}if(c==="outdoor-kitchen"){n({hasOutdoorKitchen:!t.hasOutdoorKitchen});return}const u=OA[c];u&&i({[u]:!e[u]})},o=["structure","option","civil","permit","tax"],a=o.map(c=>({cat:c,...Yu[c],sum:r.items.filter(u=>u.category===c&&u.enabled).reduce((u,f)=>u+f.amountMan,0)})),l=r.option2TotalMan-r.option1TotalMan;return _.jsx("div",{className:"budget-wrap",children:_.jsxs("div",{className:"budget-inner",children:[_.jsxs("div",{className:"budget-hero",children:[_.jsxs("div",{className:"budget-hero-left",children:[_.jsxs("div",{className:"budget-eyebrow",children:[_.jsx(Av,{size:15}),_.jsx("span",{children:"포천 화현리 510-3 항목별 실시간 건축 예산 시뮬레이터"})]}),_.jsxs("h2",{children:["예상 총 사업비 ",_.jsx("span",{children:li(r.totalMan)})]}),_.jsxs("p",{children:["본채 ",Il,"평",t.hasAttic?" + 별자리 다락 5.5평":""," · 대지 전용 ",t.conversionPyeong,"평 기준 (토지 매입비 및 기존 10평 농막 비용 제외)"]})]}),_.jsx("div",{className:"budget-hero-actions",children:_.jsxs("button",{className:"print-btn",onClick:()=>window.print(),children:[_.jsx(g1,{size:14}),_.jsx("span",{children:"예산표 인쇄 / PDF 저장"})]})})]}),_.jsxs("div",{className:"budget-summary-grid",children:[_.jsxs("div",{className:"budget-kpi-card",children:[_.jsx("span",{className:"kpi-label",children:"1안 (경량목구조 + 콘크리트 포인트)"}),_.jsx("strong",{className:t.structure==="option1"?"kpi-val active":"kpi-val",children:li(r.option1TotalMan)}),_.jsx("button",{className:t.structure==="option1"?"kpi-btn active":"kpi-btn",onClick:()=>n({structure:"option1"}),children:t.structure==="option1"?"현재 선택 중":"1안으로 전환"})]}),_.jsxs("div",{className:"budget-kpi-card",children:[_.jsx("span",{className:"kpi-label",children:"2안 (RC 노출 콘크리트 + 실내 원목)"}),_.jsx("strong",{className:t.structure==="option2"?"kpi-val active":"kpi-val",children:li(r.option2TotalMan)}),_.jsx("button",{className:t.structure==="option2"?"kpi-btn active":"kpi-btn",onClick:()=>n({structure:"option2"}),children:t.structure==="option2"?"현재 선택 중":`2안으로 전환 (+${li(l)})`})]}),_.jsxs("div",{className:"budget-kpi-card",children:[_.jsx("span",{className:"kpi-label",children:"마감 등급 · 예비비 조절"}),_.jsx("div",{className:"segmented-control three",style:{marginTop:4},children:[{id:"economy",label:"실속형(-10%)"},{id:"standard",label:"표준형"},{id:"premium",label:"고급형(+14%)"}].map(c=>_.jsx("button",{className:e.grade===c.id?"active":"",onClick:()=>i({grade:c.id}),children:c.label},c.id))}),_.jsxs("div",{className:"budget-slider-row",children:[_.jsxs("span",{children:["예비비 비율: ",e.contingencyPct,"%"]}),_.jsx("input",{type:"range",min:0,max:15,step:1,value:e.contingencyPct,onChange:c=>i({contingencyPct:Number(c.target.value)})})]})]}),_.jsxs("div",{className:"budget-kpi-card saving",children:[_.jsxs("span",{className:"kpi-label",children:[_.jsx(y1,{size:13})," 가분할 전략 절감 효과"]}),_.jsxs("strong",{className:"kpi-val",style:{color:"#15803d"},children:["약 ",r.farmlandTaxSavedMan.toLocaleString(),"만 원 절감"]}),_.jsxs("span",{className:"kpi-sub",children:["300평 전체 전용 대비 대지 ",t.conversionPyeong,"평만 전용하여 농지보전부담금 및 향후 보유세 절감"]})]})]}),_.jsxs("div",{className:"budget-alt-banner",children:[_.jsxs("div",{className:"budget-alt-left",children:[_.jsx("span",{className:"alt-tag",children:"1억 이하 초절약 대안"}),_.jsx("strong",{children:"15~16평 공장 표준 모듈러 본채 + 기존 10평 농막 별채 연계 (체감 26평)"}),_.jsx("p",{children:"본채 15~16평 표준형 모듈러(약 7,200만) + 최소 90평 가분할·인허가·인입(약 2,200만) + 연결 데크(약 400만) · 기존 10평 농막을 손님방·서재로 활용해 정식 주택(전입신고 가능)을 1억 미만으로 구현"})]}),_.jsxs("div",{className:"budget-alt-right",children:[_.jsx("span",{className:"alt-price-label",children:"예상 총사업비"}),_.jsx("strong",{className:"alt-price",children:"약 9,000만 ~ 9,900만 원"}),_.jsxs("span",{className:"alt-diff",children:["현재 안 대비 약 ",li(Math.max(0,r.totalMan-9500))," 절감"]})]})]}),_.jsxs("div",{className:"budget-bar-section",children:[_.jsx("div",{className:"stacked-bar",children:a.map(c=>{const u=r.totalMan>0?c.sum/r.totalMan*100:0;return u<=0?null:_.jsx("div",{style:{width:`${u}%`,background:c.color},title:`${c.title}: ${li(c.sum)} (${u.toFixed(1)}%)`},c.cat)})}),_.jsx("div",{className:"stacked-legend",children:a.map(c=>_.jsxs("div",{className:"legend-item",children:[_.jsx("span",{className:"legend-dot",style:{background:c.color}}),_.jsxs("span",{children:[c.title.replace(/^\d+\.\s*/,""),": ",_.jsx("strong",{children:li(c.sum)})]})]},c.cat))})]}),_.jsx("div",{className:"budget-groups",children:o.map(c=>{const u=r.items.filter(d=>d.category===c),f=u.filter(d=>d.enabled).reduce((d,p)=>d+p.amountMan,0);return _.jsxs("div",{className:"budget-group-card",children:[_.jsxs("div",{className:"budget-group-header",children:[_.jsxs("h4",{children:[_.jsx("span",{className:"legend-dot",style:{background:Yu[c].color}}),Yu[c].title]}),_.jsx("strong",{className:"mono",children:li(f)})]}),_.jsx("div",{className:"budget-rows",children:u.map(d=>_.jsxs("div",{className:`budget-row ${d.enabled?"":"disabled"} ${d.optional?"clickable":""}`,onClick:()=>d.optional&&s(d.id),children:[_.jsx("div",{className:"budget-row-check",children:d.optional?d.enabled?_.jsx(s1,{size:16,color:"#2c4a3e"}):_.jsx(x1,{size:16,color:"#94a3b8"}):_.jsx("span",{className:"req-badge",children:"필수"})}),_.jsxs("div",{className:"budget-row-info",children:[_.jsxs("div",{className:"budget-row-title",children:[_.jsx("strong",{children:d.name}),(d.linkedTo==="attic"||d.linkedTo==="outdoorKitchen")&&_.jsxs("span",{className:"sync-badge",children:[_.jsx(Cv,{size:11})," 3D 뷰어 연동"]})]}),_.jsx("div",{className:"budget-row-note",children:d.unitNote}),d.tip&&_.jsxs("div",{className:"budget-row-tip",children:["💡 ",d.tip]})]}),_.jsx("div",{className:"budget-row-amount mono",children:d.enabled?li(d.amountMan):"제외됨"})]},d.id))})]},c)})}),_.jsx("p",{className:"budget-disclaimer",children:"※ 위 금액은 2026년 경기도 포천 지역 단독주택 표준 단가 기준의 기획 단계 추정 예산(VAT 별도/포함 여부는 시공사 계약 조건에 따라 상이)이며, 실제 지반 조사·실시설계·시공사 견적에 따라 ±10~15% 변동될 수 있습니다."})]})})},zA={northAngleDeg:0,archStyle:"ando",structure:"option1",ecoHeating:"solarHybrid",conversionPyeong:135,neighborSide:"west",nongmakPos:{x:-7.2,z:-2.5},season:"winter",solarHour:13,nightMode:!1,hasAttic:!1,hasOutdoorKitchen:!0,showRoof:!0,showSightlines:!0,showBarrierFree:!0,showDimensions:!0,showSunRay:!0,selectedRoomId:"living-kitchen"},BA=()=>{const[t,e]=Pt.useState(zA),[n,i]=Pt.useState(IA),[r,s]=Pt.useState("split"),[o,a]=Pt.useState("hero"),[l,c]=Pt.useState(0),[u,f]=Pt.useState(!1),d=gx(t.structure,t.conversionPyeong,t.hasAttic,n,t.archStyle,t.ecoHeating,t.hasOutdoorKitchen),p=m=>{e(h=>({...h,...m}))},v=m=>{i(h=>({...h,...m}))},y=m=>{m==="attic"&&e(h=>({...h,hasAttic:!0,nightMode:!0})),a(m),c(h=>h+1),(r==="site"||r==="floor")&&s("3d")};return Pt.useEffect(()=>{if(!u)return;const m=window.setInterval(()=>{e(h=>{const x=h.solarHour+.15;return{...h,nightMode:!1,solarHour:x>18.5?6.5:Number(x.toFixed(2))}})},120);return()=>window.clearInterval(m)},[u]),_.jsxs("div",{className:"app-shell",children:[_.jsxs("header",{className:"top-bar",children:[_.jsxs("div",{className:"brand",children:[_.jsx("div",{className:"brand-mark",children:"510-3"}),_.jsxs("div",{children:[_.jsx("h1",{children:"포천시 화현면 화현리 510-3 전원주택 건축 뷰어"}),_.jsx("p",{children:"남향 진입 세로형 300평 · 서측 4층 빌라 차폐 · 단층 29.2평 3-Bay · 안도 다다오 컨셉"})]})]}),_.jsxs("nav",{className:"view-tabs","aria-label":"뷰 모드 선택",children:[_.jsxs("button",{className:r==="split"?"active":"",onClick:()=>s("split"),children:[_.jsx(o1,{size:15}),_.jsx("span",{children:"3D + 도면 통합"})]}),_.jsxs("button",{className:r==="3d"?"active":"",onClick:()=>s("3d"),children:[_.jsx(n1,{size:15}),_.jsx("span",{children:"3D 매스·일조"})]}),_.jsxs("button",{className:r==="site"?"active":"",onClick:()=>s("site"),children:[_.jsx(d1,{size:15}),_.jsx("span",{children:"300평 배치도"})]}),_.jsxs("button",{className:r==="floor"?"active":"",onClick:()=>s("floor"),children:[_.jsx(h1,{size:15}),_.jsx("span",{children:"29.2평 평면도"})]}),_.jsxs("button",{className:r==="budget"?"active":"",onClick:()=>s("budget"),children:[_.jsx(Av,{size:15}),_.jsxs("span",{children:["예산 (",li(d.totalMan),")"]})]})]})]}),_.jsxs("div",{className:"workspace",children:[_.jsxs("main",{className:`viewport-area mode-${r}`,children:[(r==="3d"||r==="split")&&_.jsx("div",{className:"pane pane-3d",children:_.jsx(NA,{config:t,cameraPreset:o,cameraTrigger:l})}),r==="site"&&_.jsx("div",{className:"pane pane-full",children:_.jsx(h0,{config:t,onUpdateConfig:p,onJumpToFloor:()=>s("floor")})}),r==="floor"&&_.jsx("div",{className:"pane pane-full",children:_.jsx(d0,{config:t,onSelectRoom:m=>p({selectedRoomId:m})})}),r==="budget"&&_.jsx("div",{className:"pane pane-full",children:_.jsx(FA,{config:t,budgetState:n,onUpdateConfig:p,onUpdateBudget:v})}),r==="split"&&_.jsxs("div",{className:"pane-split-right",children:[_.jsx("div",{className:"pane pane-half",children:_.jsx(h0,{config:t,onUpdateConfig:p,onJumpToFloor:()=>s("floor")})}),_.jsx("div",{className:"pane pane-half",children:_.jsx(d0,{config:t,onSelectRoom:m=>p({selectedRoomId:m})})})]})]}),_.jsx(UA,{config:t,onUpdateConfig:p,cameraPreset:o,onSelectCamera:y,isPlayingSun:u,onTogglePlaySun:()=>f(m=>!m)})]})]})};$u.createRoot(document.getElementById("root")).render(_.jsx(E0.StrictMode,{children:_.jsx(BA,{})}));"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{})});
