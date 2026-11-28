(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function Ex(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var c0={exports:{}},pc={},u0={exports:{}},it={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sa=Symbol.for("react.element"),wx=Symbol.for("react.portal"),Tx=Symbol.for("react.fragment"),Ax=Symbol.for("react.strict_mode"),Cx=Symbol.for("react.profiler"),Rx=Symbol.for("react.provider"),bx=Symbol.for("react.context"),Px=Symbol.for("react.forward_ref"),Lx=Symbol.for("react.suspense"),Nx=Symbol.for("react.memo"),Dx=Symbol.for("react.lazy"),df=Symbol.iterator;function Ux(t){return t===null||typeof t!="object"?null:(t=df&&t[df]||t["@@iterator"],typeof t=="function"?t:null)}var h0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},d0=Object.assign,f0={};function no(t,e,n){this.props=t,this.context=e,this.refs=f0,this.updater=n||h0}no.prototype.isReactComponent={};no.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};no.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function p0(){}p0.prototype=no.prototype;function ed(t,e,n){this.props=t,this.context=e,this.refs=f0,this.updater=n||h0}var td=ed.prototype=new p0;td.constructor=ed;d0(td,no.prototype);td.isPureReactComponent=!0;var ff=Array.isArray,m0=Object.prototype.hasOwnProperty,nd={current:null},g0={key:!0,ref:!0,__self:!0,__source:!0};function v0(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)m0.call(e,i)&&!g0.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Sa,type:t,key:s,ref:o,props:r,_owner:nd.current}}function Ix(t,e){return{$$typeof:Sa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function id(t){return typeof t=="object"&&t!==null&&t.$$typeof===Sa}function kx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var pf=/\/+/g;function Fc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?kx(""+t.key):e.toString(36)}function yl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Sa:case wx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Fc(o,0):i,ff(r)?(n="",t!=null&&(n=t.replace(pf,"$&/")+"/"),yl(r,e,n,"",function(c){return c})):r!=null&&(id(r)&&(r=Ix(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(pf,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",ff(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Fc(s,a);o+=yl(s,e,n,l,r)}else if(l=Ux(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Fc(s,a++),o+=yl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ba(t,e,n){if(t==null)return t;var i=[],r=0;return yl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Ox(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var dn={current:null},Sl={transition:null},Fx={ReactCurrentDispatcher:dn,ReactCurrentBatchConfig:Sl,ReactCurrentOwner:nd};function x0(){throw Error("act(...) is not supported in production builds of React.")}it.Children={map:ba,forEach:function(t,e,n){ba(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ba(t,function(){e++}),e},toArray:function(t){return ba(t,function(e){return e})||[]},only:function(t){if(!id(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};it.Component=no;it.Fragment=Tx;it.Profiler=Cx;it.PureComponent=ed;it.StrictMode=Ax;it.Suspense=Lx;it.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fx;it.act=x0;it.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=d0({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=nd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)m0.call(e,l)&&!g0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Sa,type:t.type,key:r,ref:s,props:i,_owner:o}};it.createContext=function(t){return t={$$typeof:bx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Rx,_context:t},t.Consumer=t};it.createElement=v0;it.createFactory=function(t){var e=v0.bind(null,t);return e.type=t,e};it.createRef=function(){return{current:null}};it.forwardRef=function(t){return{$$typeof:Px,render:t}};it.isValidElement=id;it.lazy=function(t){return{$$typeof:Dx,_payload:{_status:-1,_result:t},_init:Ox}};it.memo=function(t,e){return{$$typeof:Nx,type:t,compare:e===void 0?null:e}};it.startTransition=function(t){var e=Sl.transition;Sl.transition={};try{t()}finally{Sl.transition=e}};it.unstable_act=x0;it.useCallback=function(t,e){return dn.current.useCallback(t,e)};it.useContext=function(t){return dn.current.useContext(t)};it.useDebugValue=function(){};it.useDeferredValue=function(t){return dn.current.useDeferredValue(t)};it.useEffect=function(t,e){return dn.current.useEffect(t,e)};it.useId=function(){return dn.current.useId()};it.useImperativeHandle=function(t,e,n){return dn.current.useImperativeHandle(t,e,n)};it.useInsertionEffect=function(t,e){return dn.current.useInsertionEffect(t,e)};it.useLayoutEffect=function(t,e){return dn.current.useLayoutEffect(t,e)};it.useMemo=function(t,e){return dn.current.useMemo(t,e)};it.useReducer=function(t,e,n){return dn.current.useReducer(t,e,n)};it.useRef=function(t){return dn.current.useRef(t)};it.useState=function(t){return dn.current.useState(t)};it.useSyncExternalStore=function(t,e,n){return dn.current.useSyncExternalStore(t,e,n)};it.useTransition=function(){return dn.current.useTransition()};it.version="18.3.1";u0.exports=it;var Pt=u0.exports;const _0=Ex(Pt);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zx=Pt,Bx=Symbol.for("react.element"),Hx=Symbol.for("react.fragment"),Gx=Object.prototype.hasOwnProperty,Vx=zx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Wx={key:!0,ref:!0,__self:!0,__source:!0};function y0(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Gx.call(e,i)&&!Wx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Bx,type:t,key:s,ref:o,props:r,_owner:Vx.current}}pc.Fragment=Hx;pc.jsx=y0;pc.jsxs=y0;c0.exports=pc;var _=c0.exports,Yu={},S0={exports:{}},Ln={},M0={exports:{}},E0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(z,V){var H=z.length;z.push(V);e:for(;0<H;){var I=H-1>>>1,G=z[I];if(0<r(G,V))z[I]=V,z[H]=G,H=I;else break e}}function n(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var V=z[0],H=z.pop();if(H!==V){z[0]=H;e:for(var I=0,G=z.length,ge=G>>>1;I<ge;){var xe=2*(I+1)-1,Me=z[xe],Ae=xe+1,Ce=z[Ae];if(0>r(Me,H))Ae<G&&0>r(Ce,Me)?(z[I]=Ce,z[Ae]=H,I=Ae):(z[I]=Me,z[xe]=H,I=xe);else if(Ae<G&&0>r(Ce,H))z[I]=Ce,z[Ae]=H,I=Ae;else break e}}return V}function r(z,V){var H=z.sortIndex-V.sortIndex;return H!==0?H:z.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,f=null,d=3,p=!1,v=!1,y=!1,m=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(z){for(var V=n(c);V!==null;){if(V.callback===null)i(c);else if(V.startTime<=z)i(c),V.sortIndex=V.expirationTime,e(l,V);else break;V=n(c)}}function S(z){if(y=!1,g(z),!v)if(n(l)!==null)v=!0,$(M);else{var V=n(c);V!==null&&Z(S,V.startTime-z)}}function M(z,V){v=!1,y&&(y=!1,h(P),P=-1),p=!0;var H=d;try{for(g(V),f=n(l);f!==null&&(!(f.expirationTime>V)||z&&!O());){var I=f.callback;if(typeof I=="function"){f.callback=null,d=f.priorityLevel;var G=I(f.expirationTime<=V);V=t.unstable_now(),typeof G=="function"?f.callback=G:f===n(l)&&i(l),g(V)}else i(l);f=n(l)}if(f!==null)var ge=!0;else{var xe=n(c);xe!==null&&Z(S,xe.startTime-V),ge=!1}return ge}finally{f=null,d=H,p=!1}}var C=!1,A=null,P=-1,w=5,T=-1;function O(){return!(t.unstable_now()-T<w)}function j(){if(A!==null){var z=t.unstable_now();T=z;var V=!0;try{V=A(!0,z)}finally{V?Q():(C=!1,A=null)}}else C=!1}var Q;if(typeof x=="function")Q=function(){x(j)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,W=D.port2;D.port1.onmessage=j,Q=function(){W.postMessage(null)}}else Q=function(){m(j,0)};function $(z){A=z,C||(C=!0,Q())}function Z(z,V){P=m(function(){z(t.unstable_now())},V)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(z){z.callback=null},t.unstable_continueExecution=function(){v||p||(v=!0,$(M))},t.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<z?Math.floor(1e3/z):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(z){switch(d){case 1:case 2:case 3:var V=3;break;default:V=d}var H=d;d=V;try{return z()}finally{d=H}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(z,V){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var H=d;d=z;try{return V()}finally{d=H}},t.unstable_scheduleCallback=function(z,V,H){var I=t.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?I+H:I):H=I,z){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=H+G,z={id:u++,callback:V,priorityLevel:z,startTime:H,expirationTime:G,sortIndex:-1},H>I?(z.sortIndex=H,e(c,z),n(l)===null&&z===n(c)&&(y?(h(P),P=-1):y=!0,Z(S,H-I))):(z.sortIndex=G,e(l,z),v||p||(v=!0,$(M))),z},t.unstable_shouldYield=O,t.unstable_wrapCallback=function(z){var V=d;return function(){var H=d;d=V;try{return z.apply(this,arguments)}finally{d=H}}}})(E0);M0.exports=E0;var jx=M0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xx=Pt,Pn=jx;function ue(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var w0=new Set,Ko={};function Kr(t,e){js(t,e),js(t+"Capture",e)}function js(t,e){for(Ko[t]=e,t=0;t<e.length;t++)w0.add(e[t])}var Ni=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),$u=Object.prototype.hasOwnProperty,Yx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,mf={},gf={};function $x(t){return $u.call(gf,t)?!0:$u.call(mf,t)?!1:Yx.test(t)?gf[t]=!0:(mf[t]=!0,!1)}function qx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Kx(t,e,n,i){if(e===null||typeof e>"u"||qx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function fn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var qt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){qt[t]=new fn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];qt[e]=new fn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){qt[t]=new fn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){qt[t]=new fn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){qt[t]=new fn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){qt[t]=new fn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){qt[t]=new fn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){qt[t]=new fn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){qt[t]=new fn(t,5,!1,t.toLowerCase(),null,!1,!1)});var rd=/[\-:]([a-z])/g;function sd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(rd,sd);qt[e]=new fn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(rd,sd);qt[e]=new fn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(rd,sd);qt[e]=new fn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){qt[t]=new fn(t,1,!1,t.toLowerCase(),null,!1,!1)});qt.xlinkHref=new fn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){qt[t]=new fn(t,1,!1,t.toLowerCase(),null,!0,!0)});function od(t,e,n,i){var r=qt.hasOwnProperty(e)?qt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Kx(e,n,r,i)&&(n=null),i||r===null?$x(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Oi=Xx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Pa=Symbol.for("react.element"),Ss=Symbol.for("react.portal"),Ms=Symbol.for("react.fragment"),ad=Symbol.for("react.strict_mode"),qu=Symbol.for("react.profiler"),T0=Symbol.for("react.provider"),A0=Symbol.for("react.context"),ld=Symbol.for("react.forward_ref"),Ku=Symbol.for("react.suspense"),Zu=Symbol.for("react.suspense_list"),cd=Symbol.for("react.memo"),Xi=Symbol.for("react.lazy"),C0=Symbol.for("react.offscreen"),vf=Symbol.iterator;function fo(t){return t===null||typeof t!="object"?null:(t=vf&&t[vf]||t["@@iterator"],typeof t=="function"?t:null)}var wt=Object.assign,zc;function Ao(t){if(zc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);zc=e&&e[1]||""}return`
`+zc+t}var Bc=!1;function Hc(t,e){if(!t||Bc)return"";Bc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Bc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ao(t):""}function Zx(t){switch(t.tag){case 5:return Ao(t.type);case 16:return Ao("Lazy");case 13:return Ao("Suspense");case 19:return Ao("SuspenseList");case 0:case 2:case 15:return t=Hc(t.type,!1),t;case 11:return t=Hc(t.type.render,!1),t;case 1:return t=Hc(t.type,!0),t;default:return""}}function Ju(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ms:return"Fragment";case Ss:return"Portal";case qu:return"Profiler";case ad:return"StrictMode";case Ku:return"Suspense";case Zu:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case A0:return(t.displayName||"Context")+".Consumer";case T0:return(t._context.displayName||"Context")+".Provider";case ld:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case cd:return e=t.displayName||null,e!==null?e:Ju(t.type)||"Memo";case Xi:e=t._payload,t=t._init;try{return Ju(t(e))}catch{}}return null}function Jx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ju(e);case 8:return e===ad?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function fr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function R0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Qx(t){var e=R0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function La(t){t._valueTracker||(t._valueTracker=Qx(t))}function b0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=R0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Ul(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Qu(t,e){var n=e.checked;return wt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function xf(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=fr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function P0(t,e){e=e.checked,e!=null&&od(t,"checked",e,!1)}function eh(t,e){P0(t,e);var n=fr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?th(t,e.type,n):e.hasOwnProperty("defaultValue")&&th(t,e.type,fr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function _f(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function th(t,e,n){(e!=="number"||Ul(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Co=Array.isArray;function ks(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+fr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function nh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ue(91));return wt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function yf(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ue(92));if(Co(n)){if(1<n.length)throw Error(ue(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:fr(n)}}function L0(t,e){var n=fr(e.value),i=fr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Sf(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function N0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ih(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?N0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Na,D0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Na=Na||document.createElement("div"),Na.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Na.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Zo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Do={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},e_=["Webkit","ms","Moz","O"];Object.keys(Do).forEach(function(t){e_.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Do[e]=Do[t]})});function U0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Do.hasOwnProperty(t)&&Do[t]?(""+e).trim():e+"px"}function I0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=U0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var t_=wt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function rh(t,e){if(e){if(t_[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ue(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ue(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ue(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ue(62))}}function sh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var oh=null;function ud(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ah=null,Os=null,Fs=null;function Mf(t){if(t=wa(t)){if(typeof ah!="function")throw Error(ue(280));var e=t.stateNode;e&&(e=_c(e),ah(t.stateNode,t.type,e))}}function k0(t){Os?Fs?Fs.push(t):Fs=[t]:Os=t}function O0(){if(Os){var t=Os,e=Fs;if(Fs=Os=null,Mf(t),e)for(t=0;t<e.length;t++)Mf(e[t])}}function F0(t,e){return t(e)}function z0(){}var Gc=!1;function B0(t,e,n){if(Gc)return t(e,n);Gc=!0;try{return F0(t,e,n)}finally{Gc=!1,(Os!==null||Fs!==null)&&(z0(),O0())}}function Jo(t,e){var n=t.stateNode;if(n===null)return null;var i=_c(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ue(231,e,typeof n));return n}var lh=!1;if(Ni)try{var po={};Object.defineProperty(po,"passive",{get:function(){lh=!0}}),window.addEventListener("test",po,po),window.removeEventListener("test",po,po)}catch{lh=!1}function n_(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var Uo=!1,Il=null,kl=!1,ch=null,i_={onError:function(t){Uo=!0,Il=t}};function r_(t,e,n,i,r,s,o,a,l){Uo=!1,Il=null,n_.apply(i_,arguments)}function s_(t,e,n,i,r,s,o,a,l){if(r_.apply(this,arguments),Uo){if(Uo){var c=Il;Uo=!1,Il=null}else throw Error(ue(198));kl||(kl=!0,ch=c)}}function Zr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function H0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Ef(t){if(Zr(t)!==t)throw Error(ue(188))}function o_(t){var e=t.alternate;if(!e){if(e=Zr(t),e===null)throw Error(ue(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Ef(r),t;if(s===i)return Ef(r),e;s=s.sibling}throw Error(ue(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ue(189))}}if(n.alternate!==i)throw Error(ue(190))}if(n.tag!==3)throw Error(ue(188));return n.stateNode.current===n?t:e}function G0(t){return t=o_(t),t!==null?V0(t):null}function V0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=V0(t);if(e!==null)return e;t=t.sibling}return null}var W0=Pn.unstable_scheduleCallback,wf=Pn.unstable_cancelCallback,a_=Pn.unstable_shouldYield,l_=Pn.unstable_requestPaint,Nt=Pn.unstable_now,c_=Pn.unstable_getCurrentPriorityLevel,hd=Pn.unstable_ImmediatePriority,j0=Pn.unstable_UserBlockingPriority,Ol=Pn.unstable_NormalPriority,u_=Pn.unstable_LowPriority,X0=Pn.unstable_IdlePriority,mc=null,fi=null;function h_(t){if(fi&&typeof fi.onCommitFiberRoot=="function")try{fi.onCommitFiberRoot(mc,t,void 0,(t.current.flags&128)===128)}catch{}}var ni=Math.clz32?Math.clz32:p_,d_=Math.log,f_=Math.LN2;function p_(t){return t>>>=0,t===0?32:31-(d_(t)/f_|0)|0}var Da=64,Ua=4194304;function Ro(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Fl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Ro(a):(s&=o,s!==0&&(i=Ro(s)))}else o=n&~r,o!==0?i=Ro(o):s!==0&&(i=Ro(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ni(e),r=1<<n,i|=t[n],e&=~r;return i}function m_(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function g_(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-ni(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=m_(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function uh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Y0(){var t=Da;return Da<<=1,!(Da&4194240)&&(Da=64),t}function Vc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ma(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ni(e),t[e]=n}function v_(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ni(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function dd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ni(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var lt=0;function $0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var q0,fd,K0,Z0,J0,hh=!1,Ia=[],nr=null,ir=null,rr=null,Qo=new Map,ea=new Map,qi=[],x_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Tf(t,e){switch(t){case"focusin":case"focusout":nr=null;break;case"dragenter":case"dragleave":ir=null;break;case"mouseover":case"mouseout":rr=null;break;case"pointerover":case"pointerout":Qo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ea.delete(e.pointerId)}}function mo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=wa(e),e!==null&&fd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function __(t,e,n,i,r){switch(e){case"focusin":return nr=mo(nr,t,e,n,i,r),!0;case"dragenter":return ir=mo(ir,t,e,n,i,r),!0;case"mouseover":return rr=mo(rr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Qo.set(s,mo(Qo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ea.set(s,mo(ea.get(s)||null,t,e,n,i,r)),!0}return!1}function Q0(t){var e=Dr(t.target);if(e!==null){var n=Zr(e);if(n!==null){if(e=n.tag,e===13){if(e=H0(n),e!==null){t.blockedOn=e,J0(t.priority,function(){K0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ml(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=dh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);oh=i,n.target.dispatchEvent(i),oh=null}else return e=wa(n),e!==null&&fd(e),t.blockedOn=n,!1;e.shift()}return!0}function Af(t,e,n){Ml(t)&&n.delete(e)}function y_(){hh=!1,nr!==null&&Ml(nr)&&(nr=null),ir!==null&&Ml(ir)&&(ir=null),rr!==null&&Ml(rr)&&(rr=null),Qo.forEach(Af),ea.forEach(Af)}function go(t,e){t.blockedOn===e&&(t.blockedOn=null,hh||(hh=!0,Pn.unstable_scheduleCallback(Pn.unstable_NormalPriority,y_)))}function ta(t){function e(r){return go(r,t)}if(0<Ia.length){go(Ia[0],t);for(var n=1;n<Ia.length;n++){var i=Ia[n];i.blockedOn===t&&(i.blockedOn=null)}}for(nr!==null&&go(nr,t),ir!==null&&go(ir,t),rr!==null&&go(rr,t),Qo.forEach(e),ea.forEach(e),n=0;n<qi.length;n++)i=qi[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<qi.length&&(n=qi[0],n.blockedOn===null);)Q0(n),n.blockedOn===null&&qi.shift()}var zs=Oi.ReactCurrentBatchConfig,zl=!0;function S_(t,e,n,i){var r=lt,s=zs.transition;zs.transition=null;try{lt=1,pd(t,e,n,i)}finally{lt=r,zs.transition=s}}function M_(t,e,n,i){var r=lt,s=zs.transition;zs.transition=null;try{lt=4,pd(t,e,n,i)}finally{lt=r,zs.transition=s}}function pd(t,e,n,i){if(zl){var r=dh(t,e,n,i);if(r===null)Qc(t,e,i,Bl,n),Tf(t,i);else if(__(r,t,e,n,i))i.stopPropagation();else if(Tf(t,i),e&4&&-1<x_.indexOf(t)){for(;r!==null;){var s=wa(r);if(s!==null&&q0(s),s=dh(t,e,n,i),s===null&&Qc(t,e,i,Bl,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Qc(t,e,i,null,n)}}var Bl=null;function dh(t,e,n,i){if(Bl=null,t=ud(i),t=Dr(t),t!==null)if(e=Zr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=H0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Bl=t,null}function eg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(c_()){case hd:return 1;case j0:return 4;case Ol:case u_:return 16;case X0:return 536870912;default:return 16}default:return 16}}var Ji=null,md=null,El=null;function tg(){if(El)return El;var t,e=md,n=e.length,i,r="value"in Ji?Ji.value:Ji.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return El=r.slice(t,1<i?1-i:void 0)}function wl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ka(){return!0}function Cf(){return!1}function Nn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ka:Cf,this.isPropagationStopped=Cf,this}return wt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ka)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ka)},persist:function(){},isPersistent:ka}),e}var io={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gd=Nn(io),Ea=wt({},io,{view:0,detail:0}),E_=Nn(Ea),Wc,jc,vo,gc=wt({},Ea,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vo&&(vo&&t.type==="mousemove"?(Wc=t.screenX-vo.screenX,jc=t.screenY-vo.screenY):jc=Wc=0,vo=t),Wc)},movementY:function(t){return"movementY"in t?t.movementY:jc}}),Rf=Nn(gc),w_=wt({},gc,{dataTransfer:0}),T_=Nn(w_),A_=wt({},Ea,{relatedTarget:0}),Xc=Nn(A_),C_=wt({},io,{animationName:0,elapsedTime:0,pseudoElement:0}),R_=Nn(C_),b_=wt({},io,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),P_=Nn(b_),L_=wt({},io,{data:0}),bf=Nn(L_),N_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},D_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},U_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function I_(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=U_[t])?!!e[t]:!1}function vd(){return I_}var k_=wt({},Ea,{key:function(t){if(t.key){var e=N_[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=wl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?D_[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vd,charCode:function(t){return t.type==="keypress"?wl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?wl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),O_=Nn(k_),F_=wt({},gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pf=Nn(F_),z_=wt({},Ea,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vd}),B_=Nn(z_),H_=wt({},io,{propertyName:0,elapsedTime:0,pseudoElement:0}),G_=Nn(H_),V_=wt({},gc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),W_=Nn(V_),j_=[9,13,27,32],xd=Ni&&"CompositionEvent"in window,Io=null;Ni&&"documentMode"in document&&(Io=document.documentMode);var X_=Ni&&"TextEvent"in window&&!Io,ng=Ni&&(!xd||Io&&8<Io&&11>=Io),Lf=String.fromCharCode(32),Nf=!1;function ig(t,e){switch(t){case"keyup":return j_.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Es=!1;function Y_(t,e){switch(t){case"compositionend":return rg(e);case"keypress":return e.which!==32?null:(Nf=!0,Lf);case"textInput":return t=e.data,t===Lf&&Nf?null:t;default:return null}}function $_(t,e){if(Es)return t==="compositionend"||!xd&&ig(t,e)?(t=tg(),El=md=Ji=null,Es=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ng&&e.locale!=="ko"?null:e.data;default:return null}}var q_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Df(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!q_[t.type]:e==="textarea"}function sg(t,e,n,i){k0(i),e=Hl(e,"onChange"),0<e.length&&(n=new gd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ko=null,na=null;function K_(t){gg(t,0)}function vc(t){var e=As(t);if(b0(e))return t}function Z_(t,e){if(t==="change")return e}var og=!1;if(Ni){var Yc;if(Ni){var $c="oninput"in document;if(!$c){var Uf=document.createElement("div");Uf.setAttribute("oninput","return;"),$c=typeof Uf.oninput=="function"}Yc=$c}else Yc=!1;og=Yc&&(!document.documentMode||9<document.documentMode)}function If(){ko&&(ko.detachEvent("onpropertychange",ag),na=ko=null)}function ag(t){if(t.propertyName==="value"&&vc(na)){var e=[];sg(e,na,t,ud(t)),B0(K_,e)}}function J_(t,e,n){t==="focusin"?(If(),ko=e,na=n,ko.attachEvent("onpropertychange",ag)):t==="focusout"&&If()}function Q_(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return vc(na)}function ey(t,e){if(t==="click")return vc(e)}function ty(t,e){if(t==="input"||t==="change")return vc(e)}function ny(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var si=typeof Object.is=="function"?Object.is:ny;function ia(t,e){if(si(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!$u.call(e,r)||!si(t[r],e[r]))return!1}return!0}function kf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Of(t,e){var n=kf(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=kf(n)}}function lg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?lg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function cg(){for(var t=window,e=Ul();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ul(t.document)}return e}function _d(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function iy(t){var e=cg(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&lg(n.ownerDocument.documentElement,n)){if(i!==null&&_d(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Of(n,s);var o=Of(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var ry=Ni&&"documentMode"in document&&11>=document.documentMode,ws=null,fh=null,Oo=null,ph=!1;function Ff(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ph||ws==null||ws!==Ul(i)||(i=ws,"selectionStart"in i&&_d(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Oo&&ia(Oo,i)||(Oo=i,i=Hl(fh,"onSelect"),0<i.length&&(e=new gd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ws)))}function Oa(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ts={animationend:Oa("Animation","AnimationEnd"),animationiteration:Oa("Animation","AnimationIteration"),animationstart:Oa("Animation","AnimationStart"),transitionend:Oa("Transition","TransitionEnd")},qc={},ug={};Ni&&(ug=document.createElement("div").style,"AnimationEvent"in window||(delete Ts.animationend.animation,delete Ts.animationiteration.animation,delete Ts.animationstart.animation),"TransitionEvent"in window||delete Ts.transitionend.transition);function xc(t){if(qc[t])return qc[t];if(!Ts[t])return t;var e=Ts[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in ug)return qc[t]=e[n];return t}var hg=xc("animationend"),dg=xc("animationiteration"),fg=xc("animationstart"),pg=xc("transitionend"),mg=new Map,zf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function gr(t,e){mg.set(t,e),Kr(e,[t])}for(var Kc=0;Kc<zf.length;Kc++){var Zc=zf[Kc],sy=Zc.toLowerCase(),oy=Zc[0].toUpperCase()+Zc.slice(1);gr(sy,"on"+oy)}gr(hg,"onAnimationEnd");gr(dg,"onAnimationIteration");gr(fg,"onAnimationStart");gr("dblclick","onDoubleClick");gr("focusin","onFocus");gr("focusout","onBlur");gr(pg,"onTransitionEnd");js("onMouseEnter",["mouseout","mouseover"]);js("onMouseLeave",["mouseout","mouseover"]);js("onPointerEnter",["pointerout","pointerover"]);js("onPointerLeave",["pointerout","pointerover"]);Kr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Kr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Kr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Kr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Kr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Kr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ay=new Set("cancel close invalid load scroll toggle".split(" ").concat(bo));function Bf(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,s_(i,e,void 0,t),t.currentTarget=null}function gg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Bf(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Bf(r,a,c),s=l}}}if(kl)throw t=ch,kl=!1,ch=null,t}function dt(t,e){var n=e[_h];n===void 0&&(n=e[_h]=new Set);var i=t+"__bubble";n.has(i)||(vg(e,t,2,!1),n.add(i))}function Jc(t,e,n){var i=0;e&&(i|=4),vg(n,t,i,e)}var Fa="_reactListening"+Math.random().toString(36).slice(2);function ra(t){if(!t[Fa]){t[Fa]=!0,w0.forEach(function(n){n!=="selectionchange"&&(ay.has(n)||Jc(n,!1,t),Jc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Fa]||(e[Fa]=!0,Jc("selectionchange",!1,e))}}function vg(t,e,n,i){switch(eg(e)){case 1:var r=S_;break;case 4:r=M_;break;default:r=pd}n=r.bind(null,e,n,t),r=void 0,!lh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Qc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Dr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}B0(function(){var c=s,u=ud(n),f=[];e:{var d=mg.get(t);if(d!==void 0){var p=gd,v=t;switch(t){case"keypress":if(wl(n)===0)break e;case"keydown":case"keyup":p=O_;break;case"focusin":v="focus",p=Xc;break;case"focusout":v="blur",p=Xc;break;case"beforeblur":case"afterblur":p=Xc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Rf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=T_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=B_;break;case hg:case dg:case fg:p=R_;break;case pg:p=G_;break;case"scroll":p=E_;break;case"wheel":p=W_;break;case"copy":case"cut":case"paste":p=P_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Pf}var y=(e&4)!==0,m=!y&&t==="scroll",h=y?d!==null?d+"Capture":null:d;y=[];for(var x=c,g;x!==null;){g=x;var S=g.stateNode;if(g.tag===5&&S!==null&&(g=S,h!==null&&(S=Jo(x,h),S!=null&&y.push(sa(x,S,g)))),m)break;x=x.return}0<y.length&&(d=new p(d,v,null,n,u),f.push({event:d,listeners:y}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==oh&&(v=n.relatedTarget||n.fromElement)&&(Dr(v)||v[Di]))break e;if((p||d)&&(d=u.window===u?u:(d=u.ownerDocument)?d.defaultView||d.parentWindow:window,p?(v=n.relatedTarget||n.toElement,p=c,v=v?Dr(v):null,v!==null&&(m=Zr(v),v!==m||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=c),p!==v)){if(y=Rf,S="onMouseLeave",h="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(y=Pf,S="onPointerLeave",h="onPointerEnter",x="pointer"),m=p==null?d:As(p),g=v==null?d:As(v),d=new y(S,x+"leave",p,n,u),d.target=m,d.relatedTarget=g,S=null,Dr(u)===c&&(y=new y(h,x+"enter",v,n,u),y.target=g,y.relatedTarget=m,S=y),m=S,p&&v)t:{for(y=p,h=v,x=0,g=y;g;g=ts(g))x++;for(g=0,S=h;S;S=ts(S))g++;for(;0<x-g;)y=ts(y),x--;for(;0<g-x;)h=ts(h),g--;for(;x--;){if(y===h||h!==null&&y===h.alternate)break t;y=ts(y),h=ts(h)}y=null}else y=null;p!==null&&Hf(f,d,p,y,!1),v!==null&&m!==null&&Hf(f,m,v,y,!0)}}e:{if(d=c?As(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var M=Z_;else if(Df(d))if(og)M=ty;else{M=Q_;var C=J_}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(M=ey);if(M&&(M=M(t,c))){sg(f,M,n,u);break e}C&&C(t,d,c),t==="focusout"&&(C=d._wrapperState)&&C.controlled&&d.type==="number"&&th(d,"number",d.value)}switch(C=c?As(c):window,t){case"focusin":(Df(C)||C.contentEditable==="true")&&(ws=C,fh=c,Oo=null);break;case"focusout":Oo=fh=ws=null;break;case"mousedown":ph=!0;break;case"contextmenu":case"mouseup":case"dragend":ph=!1,Ff(f,n,u);break;case"selectionchange":if(ry)break;case"keydown":case"keyup":Ff(f,n,u)}var A;if(xd)e:{switch(t){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else Es?ig(t,n)&&(P="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(P="onCompositionStart");P&&(ng&&n.locale!=="ko"&&(Es||P!=="onCompositionStart"?P==="onCompositionEnd"&&Es&&(A=tg()):(Ji=u,md="value"in Ji?Ji.value:Ji.textContent,Es=!0)),C=Hl(c,P),0<C.length&&(P=new bf(P,t,null,n,u),f.push({event:P,listeners:C}),A?P.data=A:(A=rg(n),A!==null&&(P.data=A)))),(A=X_?Y_(t,n):$_(t,n))&&(c=Hl(c,"onBeforeInput"),0<c.length&&(u=new bf("onBeforeInput","beforeinput",null,n,u),f.push({event:u,listeners:c}),u.data=A))}gg(f,e)})}function sa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Hl(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Jo(t,n),s!=null&&i.unshift(sa(t,s,r)),s=Jo(t,e),s!=null&&i.push(sa(t,s,r))),t=t.return}return i}function ts(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Hf(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Jo(n,s),l!=null&&o.unshift(sa(n,l,a))):r||(l=Jo(n,s),l!=null&&o.push(sa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var ly=/\r\n?/g,cy=/\u0000|\uFFFD/g;function Gf(t){return(typeof t=="string"?t:""+t).replace(ly,`
`).replace(cy,"")}function za(t,e,n){if(e=Gf(e),Gf(t)!==e&&n)throw Error(ue(425))}function Gl(){}var mh=null,gh=null;function vh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var xh=typeof setTimeout=="function"?setTimeout:void 0,uy=typeof clearTimeout=="function"?clearTimeout:void 0,Vf=typeof Promise=="function"?Promise:void 0,hy=typeof queueMicrotask=="function"?queueMicrotask:typeof Vf<"u"?function(t){return Vf.resolve(null).then(t).catch(dy)}:xh;function dy(t){setTimeout(function(){throw t})}function eu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ta(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ta(e)}function sr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Wf(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ro=Math.random().toString(36).slice(2),hi="__reactFiber$"+ro,oa="__reactProps$"+ro,Di="__reactContainer$"+ro,_h="__reactEvents$"+ro,fy="__reactListeners$"+ro,py="__reactHandles$"+ro;function Dr(t){var e=t[hi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Di]||n[hi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Wf(t);t!==null;){if(n=t[hi])return n;t=Wf(t)}return e}t=n,n=t.parentNode}return null}function wa(t){return t=t[hi]||t[Di],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function As(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ue(33))}function _c(t){return t[oa]||null}var yh=[],Cs=-1;function vr(t){return{current:t}}function pt(t){0>Cs||(t.current=yh[Cs],yh[Cs]=null,Cs--)}function ut(t,e){Cs++,yh[Cs]=t.current,t.current=e}var pr={},on=vr(pr),xn=vr(!1),Hr=pr;function Xs(t,e){var n=t.type.contextTypes;if(!n)return pr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function _n(t){return t=t.childContextTypes,t!=null}function Vl(){pt(xn),pt(on)}function jf(t,e,n){if(on.current!==pr)throw Error(ue(168));ut(on,e),ut(xn,n)}function xg(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ue(108,Jx(t)||"Unknown",r));return wt({},n,i)}function Wl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||pr,Hr=on.current,ut(on,t),ut(xn,xn.current),!0}function Xf(t,e,n){var i=t.stateNode;if(!i)throw Error(ue(169));n?(t=xg(t,e,Hr),i.__reactInternalMemoizedMergedChildContext=t,pt(xn),pt(on),ut(on,t)):pt(xn),ut(xn,n)}var Ci=null,yc=!1,tu=!1;function _g(t){Ci===null?Ci=[t]:Ci.push(t)}function my(t){yc=!0,_g(t)}function xr(){if(!tu&&Ci!==null){tu=!0;var t=0,e=lt;try{var n=Ci;for(lt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ci=null,yc=!1}catch(r){throw Ci!==null&&(Ci=Ci.slice(t+1)),W0(hd,xr),r}finally{lt=e,tu=!1}}return null}var Rs=[],bs=0,jl=null,Xl=0,On=[],Fn=0,Gr=null,Ri=1,bi="";function Ar(t,e){Rs[bs++]=Xl,Rs[bs++]=jl,jl=t,Xl=e}function yg(t,e,n){On[Fn++]=Ri,On[Fn++]=bi,On[Fn++]=Gr,Gr=t;var i=Ri;t=bi;var r=32-ni(i)-1;i&=~(1<<r),n+=1;var s=32-ni(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ri=1<<32-ni(e)+r|n<<r|i,bi=s+t}else Ri=1<<s|n<<r|i,bi=t}function yd(t){t.return!==null&&(Ar(t,1),yg(t,1,0))}function Sd(t){for(;t===jl;)jl=Rs[--bs],Rs[bs]=null,Xl=Rs[--bs],Rs[bs]=null;for(;t===Gr;)Gr=On[--Fn],On[Fn]=null,bi=On[--Fn],On[Fn]=null,Ri=On[--Fn],On[Fn]=null}var bn=null,Rn=null,vt=!1,Jn=null;function Sg(t,e){var n=Hn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Yf(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,bn=t,Rn=sr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,bn=t,Rn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Gr!==null?{id:Ri,overflow:bi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Hn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,bn=t,Rn=null,!0):!1;default:return!1}}function Sh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Mh(t){if(vt){var e=Rn;if(e){var n=e;if(!Yf(t,e)){if(Sh(t))throw Error(ue(418));e=sr(n.nextSibling);var i=bn;e&&Yf(t,e)?Sg(i,n):(t.flags=t.flags&-4097|2,vt=!1,bn=t)}}else{if(Sh(t))throw Error(ue(418));t.flags=t.flags&-4097|2,vt=!1,bn=t}}}function $f(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;bn=t}function Ba(t){if(t!==bn)return!1;if(!vt)return $f(t),vt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!vh(t.type,t.memoizedProps)),e&&(e=Rn)){if(Sh(t))throw Mg(),Error(ue(418));for(;e;)Sg(t,e),e=sr(e.nextSibling)}if($f(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ue(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Rn=sr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Rn=null}}else Rn=bn?sr(t.stateNode.nextSibling):null;return!0}function Mg(){for(var t=Rn;t;)t=sr(t.nextSibling)}function Ys(){Rn=bn=null,vt=!1}function Md(t){Jn===null?Jn=[t]:Jn.push(t)}var gy=Oi.ReactCurrentBatchConfig;function xo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ue(309));var i=n.stateNode}if(!i)throw Error(ue(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ue(284));if(!n._owner)throw Error(ue(290,t))}return t}function Ha(t,e){throw t=Object.prototype.toString.call(e),Error(ue(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function qf(t){var e=t._init;return e(t._payload)}function Eg(t){function e(h,x){if(t){var g=h.deletions;g===null?(h.deletions=[x],h.flags|=16):g.push(x)}}function n(h,x){if(!t)return null;for(;x!==null;)e(h,x),x=x.sibling;return null}function i(h,x){for(h=new Map;x!==null;)x.key!==null?h.set(x.key,x):h.set(x.index,x),x=x.sibling;return h}function r(h,x){return h=cr(h,x),h.index=0,h.sibling=null,h}function s(h,x,g){return h.index=g,t?(g=h.alternate,g!==null?(g=g.index,g<x?(h.flags|=2,x):g):(h.flags|=2,x)):(h.flags|=1048576,x)}function o(h){return t&&h.alternate===null&&(h.flags|=2),h}function a(h,x,g,S){return x===null||x.tag!==6?(x=lu(g,h.mode,S),x.return=h,x):(x=r(x,g),x.return=h,x)}function l(h,x,g,S){var M=g.type;return M===Ms?u(h,x,g.props.children,S,g.key):x!==null&&(x.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Xi&&qf(M)===x.type)?(S=r(x,g.props),S.ref=xo(h,x,g),S.return=h,S):(S=Ll(g.type,g.key,g.props,null,h.mode,S),S.ref=xo(h,x,g),S.return=h,S)}function c(h,x,g,S){return x===null||x.tag!==4||x.stateNode.containerInfo!==g.containerInfo||x.stateNode.implementation!==g.implementation?(x=cu(g,h.mode,S),x.return=h,x):(x=r(x,g.children||[]),x.return=h,x)}function u(h,x,g,S,M){return x===null||x.tag!==7?(x=Or(g,h.mode,S,M),x.return=h,x):(x=r(x,g),x.return=h,x)}function f(h,x,g){if(typeof x=="string"&&x!==""||typeof x=="number")return x=lu(""+x,h.mode,g),x.return=h,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Pa:return g=Ll(x.type,x.key,x.props,null,h.mode,g),g.ref=xo(h,null,x),g.return=h,g;case Ss:return x=cu(x,h.mode,g),x.return=h,x;case Xi:var S=x._init;return f(h,S(x._payload),g)}if(Co(x)||fo(x))return x=Or(x,h.mode,g,null),x.return=h,x;Ha(h,x)}return null}function d(h,x,g,S){var M=x!==null?x.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return M!==null?null:a(h,x,""+g,S);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Pa:return g.key===M?l(h,x,g,S):null;case Ss:return g.key===M?c(h,x,g,S):null;case Xi:return M=g._init,d(h,x,M(g._payload),S)}if(Co(g)||fo(g))return M!==null?null:u(h,x,g,S,null);Ha(h,g)}return null}function p(h,x,g,S,M){if(typeof S=="string"&&S!==""||typeof S=="number")return h=h.get(g)||null,a(x,h,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Pa:return h=h.get(S.key===null?g:S.key)||null,l(x,h,S,M);case Ss:return h=h.get(S.key===null?g:S.key)||null,c(x,h,S,M);case Xi:var C=S._init;return p(h,x,g,C(S._payload),M)}if(Co(S)||fo(S))return h=h.get(g)||null,u(x,h,S,M,null);Ha(x,S)}return null}function v(h,x,g,S){for(var M=null,C=null,A=x,P=x=0,w=null;A!==null&&P<g.length;P++){A.index>P?(w=A,A=null):w=A.sibling;var T=d(h,A,g[P],S);if(T===null){A===null&&(A=w);break}t&&A&&T.alternate===null&&e(h,A),x=s(T,x,P),C===null?M=T:C.sibling=T,C=T,A=w}if(P===g.length)return n(h,A),vt&&Ar(h,P),M;if(A===null){for(;P<g.length;P++)A=f(h,g[P],S),A!==null&&(x=s(A,x,P),C===null?M=A:C.sibling=A,C=A);return vt&&Ar(h,P),M}for(A=i(h,A);P<g.length;P++)w=p(A,h,P,g[P],S),w!==null&&(t&&w.alternate!==null&&A.delete(w.key===null?P:w.key),x=s(w,x,P),C===null?M=w:C.sibling=w,C=w);return t&&A.forEach(function(O){return e(h,O)}),vt&&Ar(h,P),M}function y(h,x,g,S){var M=fo(g);if(typeof M!="function")throw Error(ue(150));if(g=M.call(g),g==null)throw Error(ue(151));for(var C=M=null,A=x,P=x=0,w=null,T=g.next();A!==null&&!T.done;P++,T=g.next()){A.index>P?(w=A,A=null):w=A.sibling;var O=d(h,A,T.value,S);if(O===null){A===null&&(A=w);break}t&&A&&O.alternate===null&&e(h,A),x=s(O,x,P),C===null?M=O:C.sibling=O,C=O,A=w}if(T.done)return n(h,A),vt&&Ar(h,P),M;if(A===null){for(;!T.done;P++,T=g.next())T=f(h,T.value,S),T!==null&&(x=s(T,x,P),C===null?M=T:C.sibling=T,C=T);return vt&&Ar(h,P),M}for(A=i(h,A);!T.done;P++,T=g.next())T=p(A,h,P,T.value,S),T!==null&&(t&&T.alternate!==null&&A.delete(T.key===null?P:T.key),x=s(T,x,P),C===null?M=T:C.sibling=T,C=T);return t&&A.forEach(function(j){return e(h,j)}),vt&&Ar(h,P),M}function m(h,x,g,S){if(typeof g=="object"&&g!==null&&g.type===Ms&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Pa:e:{for(var M=g.key,C=x;C!==null;){if(C.key===M){if(M=g.type,M===Ms){if(C.tag===7){n(h,C.sibling),x=r(C,g.props.children),x.return=h,h=x;break e}}else if(C.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Xi&&qf(M)===C.type){n(h,C.sibling),x=r(C,g.props),x.ref=xo(h,C,g),x.return=h,h=x;break e}n(h,C);break}else e(h,C);C=C.sibling}g.type===Ms?(x=Or(g.props.children,h.mode,S,g.key),x.return=h,h=x):(S=Ll(g.type,g.key,g.props,null,h.mode,S),S.ref=xo(h,x,g),S.return=h,h=S)}return o(h);case Ss:e:{for(C=g.key;x!==null;){if(x.key===C)if(x.tag===4&&x.stateNode.containerInfo===g.containerInfo&&x.stateNode.implementation===g.implementation){n(h,x.sibling),x=r(x,g.children||[]),x.return=h,h=x;break e}else{n(h,x);break}else e(h,x);x=x.sibling}x=cu(g,h.mode,S),x.return=h,h=x}return o(h);case Xi:return C=g._init,m(h,x,C(g._payload),S)}if(Co(g))return v(h,x,g,S);if(fo(g))return y(h,x,g,S);Ha(h,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,x!==null&&x.tag===6?(n(h,x.sibling),x=r(x,g),x.return=h,h=x):(n(h,x),x=lu(g,h.mode,S),x.return=h,h=x),o(h)):n(h,x)}return m}var $s=Eg(!0),wg=Eg(!1),Yl=vr(null),$l=null,Ps=null,Ed=null;function wd(){Ed=Ps=$l=null}function Td(t){var e=Yl.current;pt(Yl),t._currentValue=e}function Eh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Bs(t,e){$l=t,Ed=Ps=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(vn=!0),t.firstContext=null)}function Vn(t){var e=t._currentValue;if(Ed!==t)if(t={context:t,memoizedValue:e,next:null},Ps===null){if($l===null)throw Error(ue(308));Ps=t,$l.dependencies={lanes:0,firstContext:t}}else Ps=Ps.next=t;return e}var Ur=null;function Ad(t){Ur===null?Ur=[t]:Ur.push(t)}function Tg(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Ad(e)):(n.next=r.next,r.next=n),e.interleaved=n,Ui(t,i)}function Ui(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Yi=!1;function Cd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ag(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Li(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function or(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,rt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ui(t,n)}return r=i.interleaved,r===null?(e.next=e,Ad(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ui(t,n)}function Tl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,dd(t,n)}}function Kf(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function ql(t,e,n,i){var r=t.updateQueue;Yi=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,u=c=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,y=a;switch(d=e,p=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){f=v.call(p,f,d);break e}f=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,d=typeof v=="function"?v.call(p,f,d):v,d==null)break e;f=wt({},f,d);break e;case 2:Yi=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(1);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Wr|=o,t.lanes=o,t.memoizedState=f}}function Zf(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ue(191,r));r.call(i)}}}var Ta={},pi=vr(Ta),aa=vr(Ta),la=vr(Ta);function Ir(t){if(t===Ta)throw Error(ue(174));return t}function Rd(t,e){switch(ut(la,e),ut(aa,t),ut(pi,Ta),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ih(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=ih(e,t)}pt(pi),ut(pi,e)}function qs(){pt(pi),pt(aa),pt(la)}function Cg(t){Ir(la.current);var e=Ir(pi.current),n=ih(e,t.type);e!==n&&(ut(aa,t),ut(pi,n))}function bd(t){aa.current===t&&(pt(pi),pt(aa))}var St=vr(0);function Kl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var nu=[];function Pd(){for(var t=0;t<nu.length;t++)nu[t]._workInProgressVersionPrimary=null;nu.length=0}var Al=Oi.ReactCurrentDispatcher,iu=Oi.ReactCurrentBatchConfig,Vr=0,Et=null,kt=null,Wt=null,Zl=!1,Fo=!1,ca=0,vy=0;function Jt(){throw Error(ue(321))}function Ld(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!si(t[n],e[n]))return!1;return!0}function Nd(t,e,n,i,r,s){if(Vr=s,Et=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Al.current=t===null||t.memoizedState===null?Sy:My,t=n(i,r),Fo){s=0;do{if(Fo=!1,ca=0,25<=s)throw Error(ue(301));s+=1,Wt=kt=null,e.updateQueue=null,Al.current=Ey,t=n(i,r)}while(Fo)}if(Al.current=Jl,e=kt!==null&&kt.next!==null,Vr=0,Wt=kt=Et=null,Zl=!1,e)throw Error(ue(300));return t}function Dd(){var t=ca!==0;return ca=0,t}function ci(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wt===null?Et.memoizedState=Wt=t:Wt=Wt.next=t,Wt}function Wn(){if(kt===null){var t=Et.alternate;t=t!==null?t.memoizedState:null}else t=kt.next;var e=Wt===null?Et.memoizedState:Wt.next;if(e!==null)Wt=e,kt=t;else{if(t===null)throw Error(ue(310));kt=t,t={memoizedState:kt.memoizedState,baseState:kt.baseState,baseQueue:kt.baseQueue,queue:kt.queue,next:null},Wt===null?Et.memoizedState=Wt=t:Wt=Wt.next=t}return Wt}function ua(t,e){return typeof e=="function"?e(t):e}function ru(t){var e=Wn(),n=e.queue;if(n===null)throw Error(ue(311));n.lastRenderedReducer=t;var i=kt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Vr&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Et.lanes|=u,Wr|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,si(i,e.memoizedState)||(vn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Et.lanes|=s,Wr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function su(t){var e=Wn(),n=e.queue;if(n===null)throw Error(ue(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);si(s,e.memoizedState)||(vn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Rg(){}function bg(t,e){var n=Et,i=Wn(),r=e(),s=!si(i.memoizedState,r);if(s&&(i.memoizedState=r,vn=!0),i=i.queue,Ud(Ng.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Wt!==null&&Wt.memoizedState.tag&1){if(n.flags|=2048,ha(9,Lg.bind(null,n,i,r,e),void 0,null),jt===null)throw Error(ue(349));Vr&30||Pg(n,e,r)}return r}function Pg(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Et.updateQueue,e===null?(e={lastEffect:null,stores:null},Et.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Lg(t,e,n,i){e.value=n,e.getSnapshot=i,Dg(e)&&Ug(t)}function Ng(t,e,n){return n(function(){Dg(e)&&Ug(t)})}function Dg(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!si(t,n)}catch{return!0}}function Ug(t){var e=Ui(t,1);e!==null&&ii(e,t,1,-1)}function Jf(t){var e=ci();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:t},e.queue=t,t=t.dispatch=yy.bind(null,Et,t),[e.memoizedState,t]}function ha(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Et.updateQueue,e===null?(e={lastEffect:null,stores:null},Et.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Ig(){return Wn().memoizedState}function Cl(t,e,n,i){var r=ci();Et.flags|=t,r.memoizedState=ha(1|e,n,void 0,i===void 0?null:i)}function Sc(t,e,n,i){var r=Wn();i=i===void 0?null:i;var s=void 0;if(kt!==null){var o=kt.memoizedState;if(s=o.destroy,i!==null&&Ld(i,o.deps)){r.memoizedState=ha(e,n,s,i);return}}Et.flags|=t,r.memoizedState=ha(1|e,n,s,i)}function Qf(t,e){return Cl(8390656,8,t,e)}function Ud(t,e){return Sc(2048,8,t,e)}function kg(t,e){return Sc(4,2,t,e)}function Og(t,e){return Sc(4,4,t,e)}function Fg(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function zg(t,e,n){return n=n!=null?n.concat([t]):null,Sc(4,4,Fg.bind(null,e,t),n)}function Id(){}function Bg(t,e){var n=Wn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ld(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Hg(t,e){var n=Wn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ld(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Gg(t,e,n){return Vr&21?(si(n,e)||(n=Y0(),Et.lanes|=n,Wr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,vn=!0),t.memoizedState=n)}function xy(t,e){var n=lt;lt=n!==0&&4>n?n:4,t(!0);var i=iu.transition;iu.transition={};try{t(!1),e()}finally{lt=n,iu.transition=i}}function Vg(){return Wn().memoizedState}function _y(t,e,n){var i=lr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Wg(t))jg(e,n);else if(n=Tg(t,e,n,i),n!==null){var r=hn();ii(n,t,i,r),Xg(n,e,i)}}function yy(t,e,n){var i=lr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Wg(t))jg(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,si(a,o)){var l=e.interleaved;l===null?(r.next=r,Ad(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Tg(t,e,r,i),n!==null&&(r=hn(),ii(n,t,i,r),Xg(n,e,i))}}function Wg(t){var e=t.alternate;return t===Et||e!==null&&e===Et}function jg(t,e){Fo=Zl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Xg(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,dd(t,n)}}var Jl={readContext:Vn,useCallback:Jt,useContext:Jt,useEffect:Jt,useImperativeHandle:Jt,useInsertionEffect:Jt,useLayoutEffect:Jt,useMemo:Jt,useReducer:Jt,useRef:Jt,useState:Jt,useDebugValue:Jt,useDeferredValue:Jt,useTransition:Jt,useMutableSource:Jt,useSyncExternalStore:Jt,useId:Jt,unstable_isNewReconciler:!1},Sy={readContext:Vn,useCallback:function(t,e){return ci().memoizedState=[t,e===void 0?null:e],t},useContext:Vn,useEffect:Qf,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Cl(4194308,4,Fg.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Cl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Cl(4,2,t,e)},useMemo:function(t,e){var n=ci();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ci();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=_y.bind(null,Et,t),[i.memoizedState,t]},useRef:function(t){var e=ci();return t={current:t},e.memoizedState=t},useState:Jf,useDebugValue:Id,useDeferredValue:function(t){return ci().memoizedState=t},useTransition:function(){var t=Jf(!1),e=t[0];return t=xy.bind(null,t[1]),ci().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Et,r=ci();if(vt){if(n===void 0)throw Error(ue(407));n=n()}else{if(n=e(),jt===null)throw Error(ue(349));Vr&30||Pg(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Qf(Ng.bind(null,i,s,t),[t]),i.flags|=2048,ha(9,Lg.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ci(),e=jt.identifierPrefix;if(vt){var n=bi,i=Ri;n=(i&~(1<<32-ni(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ca++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=vy++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},My={readContext:Vn,useCallback:Bg,useContext:Vn,useEffect:Ud,useImperativeHandle:zg,useInsertionEffect:kg,useLayoutEffect:Og,useMemo:Hg,useReducer:ru,useRef:Ig,useState:function(){return ru(ua)},useDebugValue:Id,useDeferredValue:function(t){var e=Wn();return Gg(e,kt.memoizedState,t)},useTransition:function(){var t=ru(ua)[0],e=Wn().memoizedState;return[t,e]},useMutableSource:Rg,useSyncExternalStore:bg,useId:Vg,unstable_isNewReconciler:!1},Ey={readContext:Vn,useCallback:Bg,useContext:Vn,useEffect:Ud,useImperativeHandle:zg,useInsertionEffect:kg,useLayoutEffect:Og,useMemo:Hg,useReducer:su,useRef:Ig,useState:function(){return su(ua)},useDebugValue:Id,useDeferredValue:function(t){var e=Wn();return kt===null?e.memoizedState=t:Gg(e,kt.memoizedState,t)},useTransition:function(){var t=su(ua)[0],e=Wn().memoizedState;return[t,e]},useMutableSource:Rg,useSyncExternalStore:bg,useId:Vg,unstable_isNewReconciler:!1};function Kn(t,e){if(t&&t.defaultProps){e=wt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function wh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:wt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Mc={isMounted:function(t){return(t=t._reactInternals)?Zr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=hn(),r=lr(t),s=Li(i,r);s.payload=e,n!=null&&(s.callback=n),e=or(t,s,r),e!==null&&(ii(e,t,r,i),Tl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=hn(),r=lr(t),s=Li(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=or(t,s,r),e!==null&&(ii(e,t,r,i),Tl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=hn(),i=lr(t),r=Li(n,i);r.tag=2,e!=null&&(r.callback=e),e=or(t,r,i),e!==null&&(ii(e,t,i,n),Tl(e,t,i))}};function ep(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ia(n,i)||!ia(r,s):!0}function Yg(t,e,n){var i=!1,r=pr,s=e.contextType;return typeof s=="object"&&s!==null?s=Vn(s):(r=_n(e)?Hr:on.current,i=e.contextTypes,s=(i=i!=null)?Xs(t,r):pr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Mc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function tp(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Mc.enqueueReplaceState(e,e.state,null)}function Th(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Cd(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Vn(s):(s=_n(e)?Hr:on.current,r.context=Xs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(wh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Mc.enqueueReplaceState(r,r.state,null),ql(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Ks(t,e){try{var n="",i=e;do n+=Zx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function ou(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Ah(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var wy=typeof WeakMap=="function"?WeakMap:Map;function $g(t,e,n){n=Li(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){ec||(ec=!0,kh=i),Ah(t,e)},n}function qg(t,e,n){n=Li(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Ah(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ah(t,e),typeof i!="function"&&(ar===null?ar=new Set([this]):ar.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function np(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new wy;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Fy.bind(null,t,e,n),e.then(t,t))}function ip(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function rp(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Li(-1,1),e.tag=2,or(n,e,1))),n.lanes|=1),t)}var Ty=Oi.ReactCurrentOwner,vn=!1;function cn(t,e,n,i){e.child=t===null?wg(e,null,n,i):$s(e,t.child,n,i)}function sp(t,e,n,i,r){n=n.render;var s=e.ref;return Bs(e,r),i=Nd(t,e,n,i,s,r),n=Dd(),t!==null&&!vn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ii(t,e,r)):(vt&&n&&yd(e),e.flags|=1,cn(t,e,i,r),e.child)}function op(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Vd(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Kg(t,e,s,i,r)):(t=Ll(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:ia,n(o,i)&&t.ref===e.ref)return Ii(t,e,r)}return e.flags|=1,t=cr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Kg(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ia(s,i)&&t.ref===e.ref)if(vn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(vn=!0);else return e.lanes=t.lanes,Ii(t,e,r)}return Ch(t,e,n,i,r)}function Zg(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ut(Ns,An),An|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ut(Ns,An),An|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,ut(Ns,An),An|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,ut(Ns,An),An|=i;return cn(t,e,r,n),e.child}function Jg(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ch(t,e,n,i,r){var s=_n(n)?Hr:on.current;return s=Xs(e,s),Bs(e,r),n=Nd(t,e,n,i,s,r),i=Dd(),t!==null&&!vn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ii(t,e,r)):(vt&&i&&yd(e),e.flags|=1,cn(t,e,n,r),e.child)}function ap(t,e,n,i,r){if(_n(n)){var s=!0;Wl(e)}else s=!1;if(Bs(e,r),e.stateNode===null)Rl(t,e),Yg(e,n,i),Th(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Vn(c):(c=_n(n)?Hr:on.current,c=Xs(e,c));var u=n.getDerivedStateFromProps,f=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&tp(e,o,i,c),Yi=!1;var d=e.memoizedState;o.state=d,ql(e,i,o,r),l=e.memoizedState,a!==i||d!==l||xn.current||Yi?(typeof u=="function"&&(wh(e,n,u,i),l=e.memoizedState),(a=Yi||ep(e,n,a,i,d,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Ag(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Kn(e.type,a),o.props=c,f=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Vn(l):(l=_n(n)?Hr:on.current,l=Xs(e,l));var p=n.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||d!==l)&&tp(e,o,i,l),Yi=!1,d=e.memoizedState,o.state=d,ql(e,i,o,r);var v=e.memoizedState;a!==f||d!==v||xn.current||Yi?(typeof p=="function"&&(wh(e,n,p,i),v=e.memoizedState),(c=Yi||ep(e,n,c,i,d,v,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return Rh(t,e,n,i,s,r)}function Rh(t,e,n,i,r,s){Jg(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Xf(e,n,!1),Ii(t,e,s);i=e.stateNode,Ty.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=$s(e,t.child,null,s),e.child=$s(e,null,a,s)):cn(t,e,a,s),e.memoizedState=i.state,r&&Xf(e,n,!0),e.child}function Qg(t){var e=t.stateNode;e.pendingContext?jf(t,e.pendingContext,e.pendingContext!==e.context):e.context&&jf(t,e.context,!1),Rd(t,e.containerInfo)}function lp(t,e,n,i,r){return Ys(),Md(r),e.flags|=256,cn(t,e,n,i),e.child}var bh={dehydrated:null,treeContext:null,retryLane:0};function Ph(t){return{baseLanes:t,cachePool:null,transitions:null}}function ev(t,e,n){var i=e.pendingProps,r=St.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),ut(St,r&1),t===null)return Mh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Tc(o,i,0,null),t=Or(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Ph(n),e.memoizedState=bh,t):kd(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return Ay(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=cr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=cr(a,s):(s=Or(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Ph(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=bh,i}return s=t.child,t=s.sibling,i=cr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function kd(t,e){return e=Tc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ga(t,e,n,i){return i!==null&&Md(i),$s(e,t.child,null,n),t=kd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Ay(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=ou(Error(ue(422))),Ga(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Tc({mode:"visible",children:i.children},r,0,null),s=Or(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&$s(e,t.child,null,o),e.child.memoizedState=Ph(o),e.memoizedState=bh,s);if(!(e.mode&1))return Ga(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ue(419)),i=ou(s,i,void 0),Ga(t,e,o,i)}if(a=(o&t.childLanes)!==0,vn||a){if(i=jt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ui(t,r),ii(i,t,r,-1))}return Gd(),i=ou(Error(ue(421))),Ga(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=zy.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Rn=sr(r.nextSibling),bn=e,vt=!0,Jn=null,t!==null&&(On[Fn++]=Ri,On[Fn++]=bi,On[Fn++]=Gr,Ri=t.id,bi=t.overflow,Gr=e),e=kd(e,i.children),e.flags|=4096,e)}function cp(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Eh(t.return,e,n)}function au(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function tv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(cn(t,e,i.children,n),i=St.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&cp(t,n,e);else if(t.tag===19)cp(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(ut(St,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Kl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),au(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Kl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}au(e,!0,n,null,s);break;case"together":au(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Rl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ii(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Wr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ue(153));if(e.child!==null){for(t=e.child,n=cr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=cr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Cy(t,e,n){switch(e.tag){case 3:Qg(e),Ys();break;case 5:Cg(e);break;case 1:_n(e.type)&&Wl(e);break;case 4:Rd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;ut(Yl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(ut(St,St.current&1),e.flags|=128,null):n&e.child.childLanes?ev(t,e,n):(ut(St,St.current&1),t=Ii(t,e,n),t!==null?t.sibling:null);ut(St,St.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return tv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ut(St,St.current),i)break;return null;case 22:case 23:return e.lanes=0,Zg(t,e,n)}return Ii(t,e,n)}var nv,Lh,iv,rv;nv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Lh=function(){};iv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Ir(pi.current);var s=null;switch(n){case"input":r=Qu(t,r),i=Qu(t,i),s=[];break;case"select":r=wt({},r,{value:void 0}),i=wt({},i,{value:void 0}),s=[];break;case"textarea":r=nh(t,r),i=nh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Gl)}rh(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ko.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ko.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&dt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};rv=function(t,e,n,i){n!==i&&(e.flags|=4)};function _o(t,e){if(!vt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Qt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Ry(t,e,n){var i=e.pendingProps;switch(Sd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(e),null;case 1:return _n(e.type)&&Vl(),Qt(e),null;case 3:return i=e.stateNode,qs(),pt(xn),pt(on),Pd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ba(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Jn!==null&&(zh(Jn),Jn=null))),Lh(t,e),Qt(e),null;case 5:bd(e);var r=Ir(la.current);if(n=e.type,t!==null&&e.stateNode!=null)iv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ue(166));return Qt(e),null}if(t=Ir(pi.current),Ba(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[hi]=e,i[oa]=s,t=(e.mode&1)!==0,n){case"dialog":dt("cancel",i),dt("close",i);break;case"iframe":case"object":case"embed":dt("load",i);break;case"video":case"audio":for(r=0;r<bo.length;r++)dt(bo[r],i);break;case"source":dt("error",i);break;case"img":case"image":case"link":dt("error",i),dt("load",i);break;case"details":dt("toggle",i);break;case"input":xf(i,s),dt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},dt("invalid",i);break;case"textarea":yf(i,s),dt("invalid",i)}rh(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&za(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&za(i.textContent,a,t),r=["children",""+a]):Ko.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&dt("scroll",i)}switch(n){case"input":La(i),_f(i,s,!0);break;case"textarea":La(i),Sf(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Gl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=N0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[hi]=e,t[oa]=i,nv(t,e,!1,!1),e.stateNode=t;e:{switch(o=sh(n,i),n){case"dialog":dt("cancel",t),dt("close",t),r=i;break;case"iframe":case"object":case"embed":dt("load",t),r=i;break;case"video":case"audio":for(r=0;r<bo.length;r++)dt(bo[r],t);r=i;break;case"source":dt("error",t),r=i;break;case"img":case"image":case"link":dt("error",t),dt("load",t),r=i;break;case"details":dt("toggle",t),r=i;break;case"input":xf(t,i),r=Qu(t,i),dt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=wt({},i,{value:void 0}),dt("invalid",t);break;case"textarea":yf(t,i),r=nh(t,i),dt("invalid",t);break;default:r=i}rh(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?I0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&D0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Zo(t,l):typeof l=="number"&&Zo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ko.hasOwnProperty(s)?l!=null&&s==="onScroll"&&dt("scroll",t):l!=null&&od(t,s,l,o))}switch(n){case"input":La(t),_f(t,i,!1);break;case"textarea":La(t),Sf(t);break;case"option":i.value!=null&&t.setAttribute("value",""+fr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ks(t,!!i.multiple,s,!1):i.defaultValue!=null&&ks(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Gl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Qt(e),null;case 6:if(t&&e.stateNode!=null)rv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ue(166));if(n=Ir(la.current),Ir(pi.current),Ba(e)){if(i=e.stateNode,n=e.memoizedProps,i[hi]=e,(s=i.nodeValue!==n)&&(t=bn,t!==null))switch(t.tag){case 3:za(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&za(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[hi]=e,e.stateNode=i}return Qt(e),null;case 13:if(pt(St),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(vt&&Rn!==null&&e.mode&1&&!(e.flags&128))Mg(),Ys(),e.flags|=98560,s=!1;else if(s=Ba(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ue(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ue(317));s[hi]=e}else Ys(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Qt(e),s=!1}else Jn!==null&&(zh(Jn),Jn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||St.current&1?Ft===0&&(Ft=3):Gd())),e.updateQueue!==null&&(e.flags|=4),Qt(e),null);case 4:return qs(),Lh(t,e),t===null&&ra(e.stateNode.containerInfo),Qt(e),null;case 10:return Td(e.type._context),Qt(e),null;case 17:return _n(e.type)&&Vl(),Qt(e),null;case 19:if(pt(St),s=e.memoizedState,s===null)return Qt(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)_o(s,!1);else{if(Ft!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Kl(t),o!==null){for(e.flags|=128,_o(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ut(St,St.current&1|2),e.child}t=t.sibling}s.tail!==null&&Nt()>Zs&&(e.flags|=128,i=!0,_o(s,!1),e.lanes=4194304)}else{if(!i)if(t=Kl(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),_o(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!vt)return Qt(e),null}else 2*Nt()-s.renderingStartTime>Zs&&n!==1073741824&&(e.flags|=128,i=!0,_o(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Nt(),e.sibling=null,n=St.current,ut(St,i?n&1|2:n&1),e):(Qt(e),null);case 22:case 23:return Hd(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?An&1073741824&&(Qt(e),e.subtreeFlags&6&&(e.flags|=8192)):Qt(e),null;case 24:return null;case 25:return null}throw Error(ue(156,e.tag))}function by(t,e){switch(Sd(e),e.tag){case 1:return _n(e.type)&&Vl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return qs(),pt(xn),pt(on),Pd(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return bd(e),null;case 13:if(pt(St),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ue(340));Ys()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return pt(St),null;case 4:return qs(),null;case 10:return Td(e.type._context),null;case 22:case 23:return Hd(),null;case 24:return null;default:return null}}var Va=!1,sn=!1,Py=typeof WeakSet=="function"?WeakSet:Set,Re=null;function Ls(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){At(t,e,i)}else n.current=null}function Nh(t,e,n){try{n()}catch(i){At(t,e,i)}}var up=!1;function Ly(t,e){if(mh=zl,t=cg(),_d(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,f=t,d=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)d=f,f=p;for(;;){if(f===t)break t;if(d===n&&++c===r&&(a=o),d===s&&++u===i&&(l=o),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(gh={focusedElem:t,selectionRange:n},zl=!1,Re=e;Re!==null;)if(e=Re,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Re=t;else for(;Re!==null;){e=Re;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,m=v.memoizedState,h=e.stateNode,x=h.getSnapshotBeforeUpdate(e.elementType===e.type?y:Kn(e.type,y),m);h.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var g=e.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ue(163))}}catch(S){At(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Re=t;break}Re=e.return}return v=up,up=!1,v}function zo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Nh(e,n,s)}r=r.next}while(r!==i)}}function Ec(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Dh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function sv(t){var e=t.alternate;e!==null&&(t.alternate=null,sv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[hi],delete e[oa],delete e[_h],delete e[fy],delete e[py])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ov(t){return t.tag===5||t.tag===3||t.tag===4}function hp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ov(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Uh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Gl));else if(i!==4&&(t=t.child,t!==null))for(Uh(t,e,n),t=t.sibling;t!==null;)Uh(t,e,n),t=t.sibling}function Ih(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Ih(t,e,n),t=t.sibling;t!==null;)Ih(t,e,n),t=t.sibling}var Yt=null,Zn=!1;function zi(t,e,n){for(n=n.child;n!==null;)av(t,e,n),n=n.sibling}function av(t,e,n){if(fi&&typeof fi.onCommitFiberUnmount=="function")try{fi.onCommitFiberUnmount(mc,n)}catch{}switch(n.tag){case 5:sn||Ls(n,e);case 6:var i=Yt,r=Zn;Yt=null,zi(t,e,n),Yt=i,Zn=r,Yt!==null&&(Zn?(t=Yt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Yt.removeChild(n.stateNode));break;case 18:Yt!==null&&(Zn?(t=Yt,n=n.stateNode,t.nodeType===8?eu(t.parentNode,n):t.nodeType===1&&eu(t,n),ta(t)):eu(Yt,n.stateNode));break;case 4:i=Yt,r=Zn,Yt=n.stateNode.containerInfo,Zn=!0,zi(t,e,n),Yt=i,Zn=r;break;case 0:case 11:case 14:case 15:if(!sn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Nh(n,e,o),r=r.next}while(r!==i)}zi(t,e,n);break;case 1:if(!sn&&(Ls(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){At(n,e,a)}zi(t,e,n);break;case 21:zi(t,e,n);break;case 22:n.mode&1?(sn=(i=sn)||n.memoizedState!==null,zi(t,e,n),sn=i):zi(t,e,n);break;default:zi(t,e,n)}}function dp(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Py),e.forEach(function(i){var r=By.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Xn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Yt=a.stateNode,Zn=!1;break e;case 3:Yt=a.stateNode.containerInfo,Zn=!0;break e;case 4:Yt=a.stateNode.containerInfo,Zn=!0;break e}a=a.return}if(Yt===null)throw Error(ue(160));av(s,o,r),Yt=null,Zn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){At(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)lv(e,t),e=e.sibling}function lv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Xn(e,t),ai(t),i&4){try{zo(3,t,t.return),Ec(3,t)}catch(y){At(t,t.return,y)}try{zo(5,t,t.return)}catch(y){At(t,t.return,y)}}break;case 1:Xn(e,t),ai(t),i&512&&n!==null&&Ls(n,n.return);break;case 5:if(Xn(e,t),ai(t),i&512&&n!==null&&Ls(n,n.return),t.flags&32){var r=t.stateNode;try{Zo(r,"")}catch(y){At(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&P0(r,s),sh(a,o);var c=sh(a,s);for(o=0;o<l.length;o+=2){var u=l[o],f=l[o+1];u==="style"?I0(r,f):u==="dangerouslySetInnerHTML"?D0(r,f):u==="children"?Zo(r,f):od(r,u,f,c)}switch(a){case"input":eh(r,s);break;case"textarea":L0(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?ks(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?ks(r,!!s.multiple,s.defaultValue,!0):ks(r,!!s.multiple,s.multiple?[]:"",!1))}r[oa]=s}catch(y){At(t,t.return,y)}}break;case 6:if(Xn(e,t),ai(t),i&4){if(t.stateNode===null)throw Error(ue(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){At(t,t.return,y)}}break;case 3:if(Xn(e,t),ai(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ta(e.containerInfo)}catch(y){At(t,t.return,y)}break;case 4:Xn(e,t),ai(t);break;case 13:Xn(e,t),ai(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(zd=Nt())),i&4&&dp(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(sn=(c=sn)||u,Xn(e,t),sn=c):Xn(e,t),ai(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(Re=t,u=t.child;u!==null;){for(f=Re=u;Re!==null;){switch(d=Re,p=d.child,d.tag){case 0:case 11:case 14:case 15:zo(4,d,d.return);break;case 1:Ls(d,d.return);var v=d.stateNode;if(typeof v.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(y){At(i,n,y)}}break;case 5:Ls(d,d.return);break;case 22:if(d.memoizedState!==null){pp(f);continue}}p!==null?(p.return=d,Re=p):pp(f)}u=u.sibling}e:for(u=null,f=t;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=U0("display",o))}catch(y){At(t,t.return,y)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(y){At(t,t.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Xn(e,t),ai(t),i&4&&dp(t);break;case 21:break;default:Xn(e,t),ai(t)}}function ai(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(ov(n)){var i=n;break e}n=n.return}throw Error(ue(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Zo(r,""),i.flags&=-33);var s=hp(t);Ih(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=hp(t);Uh(t,a,o);break;default:throw Error(ue(161))}}catch(l){At(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Ny(t,e,n){Re=t,cv(t)}function cv(t,e,n){for(var i=(t.mode&1)!==0;Re!==null;){var r=Re,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Va;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||sn;a=Va;var c=sn;if(Va=o,(sn=l)&&!c)for(Re=r;Re!==null;)o=Re,l=o.child,o.tag===22&&o.memoizedState!==null?mp(r):l!==null?(l.return=o,Re=l):mp(r);for(;s!==null;)Re=s,cv(s),s=s.sibling;Re=r,Va=a,sn=c}fp(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Re=s):fp(t)}}function fp(t){for(;Re!==null;){var e=Re;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:sn||Ec(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!sn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Kn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Zf(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Zf(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&ta(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ue(163))}sn||e.flags&512&&Dh(e)}catch(d){At(e,e.return,d)}}if(e===t){Re=null;break}if(n=e.sibling,n!==null){n.return=e.return,Re=n;break}Re=e.return}}function pp(t){for(;Re!==null;){var e=Re;if(e===t){Re=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Re=n;break}Re=e.return}}function mp(t){for(;Re!==null;){var e=Re;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ec(4,e)}catch(l){At(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){At(e,r,l)}}var s=e.return;try{Dh(e)}catch(l){At(e,s,l)}break;case 5:var o=e.return;try{Dh(e)}catch(l){At(e,o,l)}}}catch(l){At(e,e.return,l)}if(e===t){Re=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Re=a;break}Re=e.return}}var Dy=Math.ceil,Ql=Oi.ReactCurrentDispatcher,Od=Oi.ReactCurrentOwner,Gn=Oi.ReactCurrentBatchConfig,rt=0,jt=null,It=null,$t=0,An=0,Ns=vr(0),Ft=0,da=null,Wr=0,wc=0,Fd=0,Bo=null,gn=null,zd=0,Zs=1/0,Ai=null,ec=!1,kh=null,ar=null,Wa=!1,Qi=null,tc=0,Ho=0,Oh=null,bl=-1,Pl=0;function hn(){return rt&6?Nt():bl!==-1?bl:bl=Nt()}function lr(t){return t.mode&1?rt&2&&$t!==0?$t&-$t:gy.transition!==null?(Pl===0&&(Pl=Y0()),Pl):(t=lt,t!==0||(t=window.event,t=t===void 0?16:eg(t.type)),t):1}function ii(t,e,n,i){if(50<Ho)throw Ho=0,Oh=null,Error(ue(185));Ma(t,n,i),(!(rt&2)||t!==jt)&&(t===jt&&(!(rt&2)&&(wc|=n),Ft===4&&Ki(t,$t)),yn(t,i),n===1&&rt===0&&!(e.mode&1)&&(Zs=Nt()+500,yc&&xr()))}function yn(t,e){var n=t.callbackNode;g_(t,e);var i=Fl(t,t===jt?$t:0);if(i===0)n!==null&&wf(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&wf(n),e===1)t.tag===0?my(gp.bind(null,t)):_g(gp.bind(null,t)),hy(function(){!(rt&6)&&xr()}),n=null;else{switch($0(i)){case 1:n=hd;break;case 4:n=j0;break;case 16:n=Ol;break;case 536870912:n=X0;break;default:n=Ol}n=vv(n,uv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function uv(t,e){if(bl=-1,Pl=0,rt&6)throw Error(ue(327));var n=t.callbackNode;if(Hs()&&t.callbackNode!==n)return null;var i=Fl(t,t===jt?$t:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=nc(t,i);else{e=i;var r=rt;rt|=2;var s=dv();(jt!==t||$t!==e)&&(Ai=null,Zs=Nt()+500,kr(t,e));do try{ky();break}catch(a){hv(t,a)}while(1);wd(),Ql.current=s,rt=r,It!==null?e=0:(jt=null,$t=0,e=Ft)}if(e!==0){if(e===2&&(r=uh(t),r!==0&&(i=r,e=Fh(t,r))),e===1)throw n=da,kr(t,0),Ki(t,i),yn(t,Nt()),n;if(e===6)Ki(t,i);else{if(r=t.current.alternate,!(i&30)&&!Uy(r)&&(e=nc(t,i),e===2&&(s=uh(t),s!==0&&(i=s,e=Fh(t,s))),e===1))throw n=da,kr(t,0),Ki(t,i),yn(t,Nt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ue(345));case 2:Cr(t,gn,Ai);break;case 3:if(Ki(t,i),(i&130023424)===i&&(e=zd+500-Nt(),10<e)){if(Fl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){hn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=xh(Cr.bind(null,t,gn,Ai),e);break}Cr(t,gn,Ai);break;case 4:if(Ki(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-ni(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Nt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Dy(i/1960))-i,10<i){t.timeoutHandle=xh(Cr.bind(null,t,gn,Ai),i);break}Cr(t,gn,Ai);break;case 5:Cr(t,gn,Ai);break;default:throw Error(ue(329))}}}return yn(t,Nt()),t.callbackNode===n?uv.bind(null,t):null}function Fh(t,e){var n=Bo;return t.current.memoizedState.isDehydrated&&(kr(t,e).flags|=256),t=nc(t,e),t!==2&&(e=gn,gn=n,e!==null&&zh(e)),t}function zh(t){gn===null?gn=t:gn.push.apply(gn,t)}function Uy(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!si(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ki(t,e){for(e&=~Fd,e&=~wc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ni(e),i=1<<n;t[n]=-1,e&=~i}}function gp(t){if(rt&6)throw Error(ue(327));Hs();var e=Fl(t,0);if(!(e&1))return yn(t,Nt()),null;var n=nc(t,e);if(t.tag!==0&&n===2){var i=uh(t);i!==0&&(e=i,n=Fh(t,i))}if(n===1)throw n=da,kr(t,0),Ki(t,e),yn(t,Nt()),n;if(n===6)throw Error(ue(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Cr(t,gn,Ai),yn(t,Nt()),null}function Bd(t,e){var n=rt;rt|=1;try{return t(e)}finally{rt=n,rt===0&&(Zs=Nt()+500,yc&&xr())}}function jr(t){Qi!==null&&Qi.tag===0&&!(rt&6)&&Hs();var e=rt;rt|=1;var n=Gn.transition,i=lt;try{if(Gn.transition=null,lt=1,t)return t()}finally{lt=i,Gn.transition=n,rt=e,!(rt&6)&&xr()}}function Hd(){An=Ns.current,pt(Ns)}function kr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,uy(n)),It!==null)for(n=It.return;n!==null;){var i=n;switch(Sd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Vl();break;case 3:qs(),pt(xn),pt(on),Pd();break;case 5:bd(i);break;case 4:qs();break;case 13:pt(St);break;case 19:pt(St);break;case 10:Td(i.type._context);break;case 22:case 23:Hd()}n=n.return}if(jt=t,It=t=cr(t.current,null),$t=An=e,Ft=0,da=null,Fd=wc=Wr=0,gn=Bo=null,Ur!==null){for(e=0;e<Ur.length;e++)if(n=Ur[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Ur=null}return t}function hv(t,e){do{var n=It;try{if(wd(),Al.current=Jl,Zl){for(var i=Et.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Zl=!1}if(Vr=0,Wt=kt=Et=null,Fo=!1,ca=0,Od.current=null,n===null||n.return===null){Ft=1,da=e,It=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=$t,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,f=u.tag;if(!(u.mode&1)&&(f===0||f===11||f===15)){var d=u.alternate;d?(u.updateQueue=d.updateQueue,u.memoizedState=d.memoizedState,u.lanes=d.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=ip(o);if(p!==null){p.flags&=-257,rp(p,o,a,s,e),p.mode&1&&np(s,c,e),e=p,l=c;var v=e.updateQueue;if(v===null){var y=new Set;y.add(l),e.updateQueue=y}else v.add(l);break e}else{if(!(e&1)){np(s,c,e),Gd();break e}l=Error(ue(426))}}else if(vt&&a.mode&1){var m=ip(o);if(m!==null){!(m.flags&65536)&&(m.flags|=256),rp(m,o,a,s,e),Md(Ks(l,a));break e}}s=l=Ks(l,a),Ft!==4&&(Ft=2),Bo===null?Bo=[s]:Bo.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=$g(s,l,e);Kf(s,h);break e;case 1:a=l;var x=s.type,g=s.stateNode;if(!(s.flags&128)&&(typeof x.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(ar===null||!ar.has(g)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=qg(s,a,e);Kf(s,S);break e}}s=s.return}while(s!==null)}pv(n)}catch(M){e=M,It===n&&n!==null&&(It=n=n.return);continue}break}while(1)}function dv(){var t=Ql.current;return Ql.current=Jl,t===null?Jl:t}function Gd(){(Ft===0||Ft===3||Ft===2)&&(Ft=4),jt===null||!(Wr&268435455)&&!(wc&268435455)||Ki(jt,$t)}function nc(t,e){var n=rt;rt|=2;var i=dv();(jt!==t||$t!==e)&&(Ai=null,kr(t,e));do try{Iy();break}catch(r){hv(t,r)}while(1);if(wd(),rt=n,Ql.current=i,It!==null)throw Error(ue(261));return jt=null,$t=0,Ft}function Iy(){for(;It!==null;)fv(It)}function ky(){for(;It!==null&&!a_();)fv(It)}function fv(t){var e=gv(t.alternate,t,An);t.memoizedProps=t.pendingProps,e===null?pv(t):It=e,Od.current=null}function pv(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=by(n,e),n!==null){n.flags&=32767,It=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ft=6,It=null;return}}else if(n=Ry(n,e,An),n!==null){It=n;return}if(e=e.sibling,e!==null){It=e;return}It=e=t}while(e!==null);Ft===0&&(Ft=5)}function Cr(t,e,n){var i=lt,r=Gn.transition;try{Gn.transition=null,lt=1,Oy(t,e,n,i)}finally{Gn.transition=r,lt=i}return null}function Oy(t,e,n,i){do Hs();while(Qi!==null);if(rt&6)throw Error(ue(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ue(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(v_(t,s),t===jt&&(It=jt=null,$t=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Wa||(Wa=!0,vv(Ol,function(){return Hs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Gn.transition,Gn.transition=null;var o=lt;lt=1;var a=rt;rt|=4,Od.current=null,Ly(t,n),lv(n,t),iy(gh),zl=!!mh,gh=mh=null,t.current=n,Ny(n),l_(),rt=a,lt=o,Gn.transition=s}else t.current=n;if(Wa&&(Wa=!1,Qi=t,tc=r),s=t.pendingLanes,s===0&&(ar=null),h_(n.stateNode),yn(t,Nt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(ec)throw ec=!1,t=kh,kh=null,t;return tc&1&&t.tag!==0&&Hs(),s=t.pendingLanes,s&1?t===Oh?Ho++:(Ho=0,Oh=t):Ho=0,xr(),null}function Hs(){if(Qi!==null){var t=$0(tc),e=Gn.transition,n=lt;try{if(Gn.transition=null,lt=16>t?16:t,Qi===null)var i=!1;else{if(t=Qi,Qi=null,tc=0,rt&6)throw Error(ue(331));var r=rt;for(rt|=4,Re=t.current;Re!==null;){var s=Re,o=s.child;if(Re.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Re=c;Re!==null;){var u=Re;switch(u.tag){case 0:case 11:case 15:zo(8,u,s)}var f=u.child;if(f!==null)f.return=u,Re=f;else for(;Re!==null;){u=Re;var d=u.sibling,p=u.return;if(sv(u),u===c){Re=null;break}if(d!==null){d.return=p,Re=d;break}Re=p}}}var v=s.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var m=y.sibling;y.sibling=null,y=m}while(y!==null)}}Re=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Re=o;else e:for(;Re!==null;){if(s=Re,s.flags&2048)switch(s.tag){case 0:case 11:case 15:zo(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Re=h;break e}Re=s.return}}var x=t.current;for(Re=x;Re!==null;){o=Re;var g=o.child;if(o.subtreeFlags&2064&&g!==null)g.return=o,Re=g;else e:for(o=x;Re!==null;){if(a=Re,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ec(9,a)}}catch(M){At(a,a.return,M)}if(a===o){Re=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Re=S;break e}Re=a.return}}if(rt=r,xr(),fi&&typeof fi.onPostCommitFiberRoot=="function")try{fi.onPostCommitFiberRoot(mc,t)}catch{}i=!0}return i}finally{lt=n,Gn.transition=e}}return!1}function vp(t,e,n){e=Ks(n,e),e=$g(t,e,1),t=or(t,e,1),e=hn(),t!==null&&(Ma(t,1,e),yn(t,e))}function At(t,e,n){if(t.tag===3)vp(t,t,n);else for(;e!==null;){if(e.tag===3){vp(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ar===null||!ar.has(i))){t=Ks(n,t),t=qg(e,t,1),e=or(e,t,1),t=hn(),e!==null&&(Ma(e,1,t),yn(e,t));break}}e=e.return}}function Fy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=hn(),t.pingedLanes|=t.suspendedLanes&n,jt===t&&($t&n)===n&&(Ft===4||Ft===3&&($t&130023424)===$t&&500>Nt()-zd?kr(t,0):Fd|=n),yn(t,e)}function mv(t,e){e===0&&(t.mode&1?(e=Ua,Ua<<=1,!(Ua&130023424)&&(Ua=4194304)):e=1);var n=hn();t=Ui(t,e),t!==null&&(Ma(t,e,n),yn(t,n))}function zy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),mv(t,n)}function By(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ue(314))}i!==null&&i.delete(e),mv(t,n)}var gv;gv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||xn.current)vn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return vn=!1,Cy(t,e,n);vn=!!(t.flags&131072)}else vn=!1,vt&&e.flags&1048576&&yg(e,Xl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Rl(t,e),t=e.pendingProps;var r=Xs(e,on.current);Bs(e,n),r=Nd(null,e,i,t,r,n);var s=Dd();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,_n(i)?(s=!0,Wl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Cd(e),r.updater=Mc,e.stateNode=r,r._reactInternals=e,Th(e,i,t,n),e=Rh(null,e,i,!0,s,n)):(e.tag=0,vt&&s&&yd(e),cn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Rl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=Gy(i),t=Kn(i,t),r){case 0:e=Ch(null,e,i,t,n);break e;case 1:e=ap(null,e,i,t,n);break e;case 11:e=sp(null,e,i,t,n);break e;case 14:e=op(null,e,i,Kn(i.type,t),n);break e}throw Error(ue(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Kn(i,r),Ch(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Kn(i,r),ap(t,e,i,r,n);case 3:e:{if(Qg(e),t===null)throw Error(ue(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Ag(t,e),ql(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ks(Error(ue(423)),e),e=lp(t,e,i,n,r);break e}else if(i!==r){r=Ks(Error(ue(424)),e),e=lp(t,e,i,n,r);break e}else for(Rn=sr(e.stateNode.containerInfo.firstChild),bn=e,vt=!0,Jn=null,n=wg(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ys(),i===r){e=Ii(t,e,n);break e}cn(t,e,i,n)}e=e.child}return e;case 5:return Cg(e),t===null&&Mh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,vh(i,r)?o=null:s!==null&&vh(i,s)&&(e.flags|=32),Jg(t,e),cn(t,e,o,n),e.child;case 6:return t===null&&Mh(e),null;case 13:return ev(t,e,n);case 4:return Rd(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=$s(e,null,i,n):cn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Kn(i,r),sp(t,e,i,r,n);case 7:return cn(t,e,e.pendingProps,n),e.child;case 8:return cn(t,e,e.pendingProps.children,n),e.child;case 12:return cn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,ut(Yl,i._currentValue),i._currentValue=o,s!==null)if(si(s.value,o)){if(s.children===r.children&&!xn.current){e=Ii(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Li(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Eh(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ue(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Eh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}cn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Bs(e,n),r=Vn(r),i=i(r),e.flags|=1,cn(t,e,i,n),e.child;case 14:return i=e.type,r=Kn(i,e.pendingProps),r=Kn(i.type,r),op(t,e,i,r,n);case 15:return Kg(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Kn(i,r),Rl(t,e),e.tag=1,_n(i)?(t=!0,Wl(e)):t=!1,Bs(e,n),Yg(e,i,r),Th(e,i,r,n),Rh(null,e,i,!0,t,n);case 19:return tv(t,e,n);case 22:return Zg(t,e,n)}throw Error(ue(156,e.tag))};function vv(t,e){return W0(t,e)}function Hy(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hn(t,e,n,i){return new Hy(t,e,n,i)}function Vd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Gy(t){if(typeof t=="function")return Vd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ld)return 11;if(t===cd)return 14}return 2}function cr(t,e){var n=t.alternate;return n===null?(n=Hn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Ll(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Vd(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Ms:return Or(n.children,r,s,e);case ad:o=8,r|=8;break;case qu:return t=Hn(12,n,e,r|2),t.elementType=qu,t.lanes=s,t;case Ku:return t=Hn(13,n,e,r),t.elementType=Ku,t.lanes=s,t;case Zu:return t=Hn(19,n,e,r),t.elementType=Zu,t.lanes=s,t;case C0:return Tc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case T0:o=10;break e;case A0:o=9;break e;case ld:o=11;break e;case cd:o=14;break e;case Xi:o=16,i=null;break e}throw Error(ue(130,t==null?t:typeof t,""))}return e=Hn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Or(t,e,n,i){return t=Hn(7,t,i,e),t.lanes=n,t}function Tc(t,e,n,i){return t=Hn(22,t,i,e),t.elementType=C0,t.lanes=n,t.stateNode={isHidden:!1},t}function lu(t,e,n){return t=Hn(6,t,null,e),t.lanes=n,t}function cu(t,e,n){return e=Hn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Vy(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vc(0),this.expirationTimes=Vc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Wd(t,e,n,i,r,s,o,a,l){return t=new Vy(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Hn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cd(s),t}function Wy(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ss,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function xv(t){if(!t)return pr;t=t._reactInternals;e:{if(Zr(t)!==t||t.tag!==1)throw Error(ue(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(_n(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ue(171))}if(t.tag===1){var n=t.type;if(_n(n))return xg(t,n,e)}return e}function _v(t,e,n,i,r,s,o,a,l){return t=Wd(n,i,!0,t,r,s,o,a,l),t.context=xv(null),n=t.current,i=hn(),r=lr(n),s=Li(i,r),s.callback=e??null,or(n,s,r),t.current.lanes=r,Ma(t,r,i),yn(t,i),t}function Ac(t,e,n,i){var r=e.current,s=hn(),o=lr(r);return n=xv(n),e.context===null?e.context=n:e.pendingContext=n,e=Li(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=or(r,e,o),t!==null&&(ii(t,r,o,s),Tl(t,r,o)),o}function ic(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function xp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function jd(t,e){xp(t,e),(t=t.alternate)&&xp(t,e)}function jy(){return null}var yv=typeof reportError=="function"?reportError:function(t){console.error(t)};function Xd(t){this._internalRoot=t}Cc.prototype.render=Xd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ue(409));Ac(t,e,null,null)};Cc.prototype.unmount=Xd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;jr(function(){Ac(null,t,null,null)}),e[Di]=null}};function Cc(t){this._internalRoot=t}Cc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Z0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<qi.length&&e!==0&&e<qi[n].priority;n++);qi.splice(n,0,t),n===0&&Q0(t)}};function Yd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Rc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function _p(){}function Xy(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=ic(o);s.call(c)}}var o=_v(e,i,t,0,null,!1,!1,"",_p);return t._reactRootContainer=o,t[Di]=o.current,ra(t.nodeType===8?t.parentNode:t),jr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=ic(l);a.call(c)}}var l=Wd(t,0,!1,null,null,!1,!1,"",_p);return t._reactRootContainer=l,t[Di]=l.current,ra(t.nodeType===8?t.parentNode:t),jr(function(){Ac(e,l,n,i)}),l}function bc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=ic(o);a.call(l)}}Ac(e,o,t,r)}else o=Xy(n,e,t,r,i);return ic(o)}q0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ro(e.pendingLanes);n!==0&&(dd(e,n|1),yn(e,Nt()),!(rt&6)&&(Zs=Nt()+500,xr()))}break;case 13:jr(function(){var i=Ui(t,1);if(i!==null){var r=hn();ii(i,t,1,r)}}),jd(t,1)}};fd=function(t){if(t.tag===13){var e=Ui(t,134217728);if(e!==null){var n=hn();ii(e,t,134217728,n)}jd(t,134217728)}};K0=function(t){if(t.tag===13){var e=lr(t),n=Ui(t,e);if(n!==null){var i=hn();ii(n,t,e,i)}jd(t,e)}};Z0=function(){return lt};J0=function(t,e){var n=lt;try{return lt=t,e()}finally{lt=n}};ah=function(t,e,n){switch(e){case"input":if(eh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=_c(i);if(!r)throw Error(ue(90));b0(i),eh(i,r)}}}break;case"textarea":L0(t,n);break;case"select":e=n.value,e!=null&&ks(t,!!n.multiple,e,!1)}};F0=Bd;z0=jr;var Yy={usingClientEntryPoint:!1,Events:[wa,As,_c,k0,O0,Bd]},yo={findFiberByHostInstance:Dr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},$y={bundleType:yo.bundleType,version:yo.version,rendererPackageName:yo.rendererPackageName,rendererConfig:yo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Oi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=G0(t),t===null?null:t.stateNode},findFiberByHostInstance:yo.findFiberByHostInstance||jy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ja=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ja.isDisabled&&ja.supportsFiber)try{mc=ja.inject($y),fi=ja}catch{}}Ln.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Yy;Ln.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yd(e))throw Error(ue(200));return Wy(t,e,null,n)};Ln.createRoot=function(t,e){if(!Yd(t))throw Error(ue(299));var n=!1,i="",r=yv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Wd(t,1,!1,null,null,n,!1,i,r),t[Di]=e.current,ra(t.nodeType===8?t.parentNode:t),new Xd(e)};Ln.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ue(188)):(t=Object.keys(t).join(","),Error(ue(268,t)));return t=G0(e),t=t===null?null:t.stateNode,t};Ln.flushSync=function(t){return jr(t)};Ln.hydrate=function(t,e,n){if(!Rc(e))throw Error(ue(200));return bc(null,t,e,!0,n)};Ln.hydrateRoot=function(t,e,n){if(!Yd(t))throw Error(ue(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=yv;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=_v(e,null,t,1,n??null,r,!1,s,o),t[Di]=e.current,ra(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Cc(e)};Ln.render=function(t,e,n){if(!Rc(e))throw Error(ue(200));return bc(null,t,e,!1,n)};Ln.unmountComponentAtNode=function(t){if(!Rc(t))throw Error(ue(40));return t._reactRootContainer?(jr(function(){bc(null,null,t,!1,function(){t._reactRootContainer=null,t[Di]=null})}),!0):!1};Ln.unstable_batchedUpdates=Bd;Ln.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Rc(n))throw Error(ue(200));if(t==null||t._reactInternals===void 0)throw Error(ue(38));return bc(t,e,n,!1,i)};Ln.version="18.3.1-next-f1338f8080-20240426";function Sv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Sv)}catch(t){console.error(t)}}Sv(),S0.exports=Ln;var qy=S0.exports,yp=qy;Yu.createRoot=yp.createRoot,Yu.hydrateRoot=yp.hydrateRoot;/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ky={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),Tt=(t,e)=>{const n=Pt.forwardRef(({color:i="currentColor",size:r=24,strokeWidth:s=2,absoluteStrokeWidth:o,className:a="",children:l,...c},u)=>Pt.createElement("svg",{ref:u,...Ky,width:r,height:r,stroke:i,strokeWidth:o?Number(s)*24/Number(r):s,className:["lucide",`lucide-${Zy(t)}`,a].join(" "),...c},[...e.map(([f,d])=>Pt.createElement(f,d)),...Array.isArray(l)?l:[l]]));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sp=Tt("Accessibility",[["circle",{cx:"16",cy:"4",r:"1",key:"1grugj"}],["path",{d:"m18 19 1-7-6 1",key:"r0i19z"}],["path",{d:"m5 8 3-3 5.5 3-2.36 3.5",key:"9ptxx2"}],["path",{d:"M4.24 14.5a5 5 0 0 0 6.88 6",key:"10kmtu"}],["path",{d:"M13.76 17.5a5 5 0 0 0-6.88-6",key:"2qq6rc"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=Tt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=Tt("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=Tt("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e1=Tt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=Tt("CheckSquare",[["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}],["path",{d:"M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",key:"1jnkn4"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n1=Tt("Columns",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["line",{x1:"12",x2:"12",y1:"3",y2:"21",key:"1efggb"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=Tt("Compass",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76",key:"m9r19z"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=Tt("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=Tt("Home",[["path",{d:"m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"y5dka4"}],["polyline",{points:"9 22 9 12 15 12 15 22",key:"e2us08"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=Tt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=Tt("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=Tt("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l1=Tt("Map",[["polygon",{points:"3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21",key:"ok2ie8"}],["line",{x1:"9",x2:"9",y1:"3",y2:"18",key:"w34qz5"}],["line",{x1:"15",x2:"15",y1:"6",y2:"21",key:"volv9a"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=Tt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=Tt("Pause",[["rect",{width:"4",height:"16",x:"6",y:"4",key:"iffhe4"}],["rect",{width:"4",height:"16",x:"14",y:"4",key:"sjin7j"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=Tt("Play",[["polygon",{points:"5 3 19 12 5 21 5 3",key:"191637"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=Tt("Printer",[["polyline",{points:"6 9 6 2 18 2 18 9",key:"1306q4"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["rect",{width:"12",height:"8",x:"6",y:"14",key:"5ipwut"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=Tt("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=Tt("Sparkles",[["path",{d:"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z",key:"17u4zn"}],["path",{d:"M5 3v4",key:"bklmnn"}],["path",{d:"M19 17v4",key:"iiml17"}],["path",{d:"M3 5h4",key:"nem4j1"}],["path",{d:"M17 19h4",key:"lbex7p"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=Tt("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=Tt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=Tt("TrendingDown",[["polyline",{points:"22 17 13.5 8.5 8.5 13.5 2 7",key:"1r2t7k"}],["polyline",{points:"16 17 22 17 22 11",key:"11uiuu"}]]);/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $d="158",ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},v1=0,Ep=1,x1=2,wv=1,Tv=2,Ti=3,mr=0,Sn=1,di=2,ur=0,Gs=1,wp=2,Tp=3,Ap=4,_1=5,br=100,y1=101,S1=102,Cp=103,Rp=104,M1=200,E1=201,w1=202,T1=203,Bh=204,Hh=205,A1=206,C1=207,R1=208,b1=209,P1=210,L1=211,N1=212,D1=213,U1=214,I1=0,k1=1,O1=2,rc=3,F1=4,z1=5,B1=6,H1=7,Av=0,G1=1,V1=2,hr=0,W1=1,j1=2,X1=3,Cv=4,Y1=5,Rv=300,Js=301,Qs=302,Gh=303,Vh=304,Pc=306,oi=1e3,ei=1001,Wh=1002,un=1003,bp=1004,uu=1005,zn=1006,$1=1007,fa=1008,dr=1009,q1=1010,K1=1011,qd=1012,bv=1013,er=1014,tr=1015,pa=1016,Pv=1017,Lv=1018,Fr=1020,Z1=1021,ti=1023,J1=1024,Q1=1025,zr=1026,eo=1027,eS=1028,Nv=1029,tS=1030,Dv=1031,Uv=1033,hu=33776,du=33777,fu=33778,pu=33779,Pp=35840,Lp=35841,Np=35842,Dp=35843,nS=36196,Up=37492,Ip=37496,kp=37808,Op=37809,Fp=37810,zp=37811,Bp=37812,Hp=37813,Gp=37814,Vp=37815,Wp=37816,jp=37817,Xp=37818,Yp=37819,$p=37820,qp=37821,mu=36492,Kp=36494,Zp=36495,iS=36283,Jp=36284,Qp=36285,em=36286,Iv=3e3,Br=3001,rS=3200,sS=3201,kv=0,oS=1,Bn="",Lt="srgb",ki="srgb-linear",Kd="display-p3",Lc="display-p3-linear",sc="linear",ft="srgb",oc="rec709",ac="p3",rs=7680,tm=519,aS=512,lS=513,cS=514,uS=515,hS=516,dS=517,fS=518,pS=519,nm=35044,im="300 es",jh=1035,Pi=2e3,lc=2001;class Jr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rm=1234567;const Go=Math.PI/180,ma=180/Math.PI;function Qr(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[t&255]+en[t>>8&255]+en[t>>16&255]+en[t>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[n&63|128]+en[n>>8&255]+"-"+en[n>>16&255]+en[n>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function Ot(t,e,n){return Math.max(e,Math.min(n,t))}function Zd(t,e){return(t%e+e)%e}function mS(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function gS(t,e,n){return t!==e?(n-t)/(e-t):0}function Vo(t,e,n){return(1-n)*t+n*e}function vS(t,e,n,i){return Vo(t,e,1-Math.exp(-n*i))}function xS(t,e=1){return e-Math.abs(Zd(t,e*2)-e)}function _S(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function yS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function SS(t,e){return t+Math.floor(Math.random()*(e-t+1))}function MS(t,e){return t+Math.random()*(e-t)}function ES(t){return t*(.5-Math.random())}function wS(t){t!==void 0&&(rm=t);let e=rm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function TS(t){return t*Go}function AS(t){return t*ma}function Xh(t){return(t&t-1)===0&&t!==0}function CS(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function cc(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function RS(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),v=o((i-e)/2);switch(r){case"XYX":t.set(a*u,l*f,l*d,a*c);break;case"YZY":t.set(l*d,a*u,l*f,a*c);break;case"ZXZ":t.set(l*f,l*d,a*u,a*c);break;case"XZX":t.set(a*u,l*v,l*p,a*c);break;case"YXY":t.set(l*p,a*u,l*v,a*c);break;case"ZYZ":t.set(l*v,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ys(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function an(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const bS={DEG2RAD:Go,RAD2DEG:ma,generateUUID:Qr,clamp:Ot,euclideanModulo:Zd,mapLinear:mS,inverseLerp:gS,lerp:Vo,damp:vS,pingpong:xS,smoothstep:_S,smootherstep:yS,randInt:SS,randFloat:MS,randFloatSpread:ES,seededRandom:wS,degToRad:TS,radToDeg:AS,isPowerOfTwo:Xh,ceilPowerOfTwo:CS,floorPowerOfTwo:cc,setQuaternionFromProperEuler:RS,normalize:an,denormalize:ys};class pe{constructor(e=0,n=0){pe.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class tt{constructor(e,n,i,r,s,o,a,l,c){tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],v=i[8],y=r[0],m=r[3],h=r[6],x=r[1],g=r[4],S=r[7],M=r[2],C=r[5],A=r[8];return s[0]=o*y+a*x+l*M,s[3]=o*m+a*g+l*C,s[6]=o*h+a*S+l*A,s[1]=c*y+u*x+f*M,s[4]=c*m+u*g+f*C,s[7]=c*h+u*S+f*A,s[2]=d*y+p*x+v*M,s[5]=d*m+p*g+v*C,s[8]=d*h+p*S+v*A,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,v=n*f+i*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=f*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(u*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(gu.makeScale(e,n)),this}rotate(e){return this.premultiply(gu.makeRotation(-e)),this}translate(e,n){return this.premultiply(gu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gu=new tt;function Ov(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function uc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function PS(){const t=uc("canvas");return t.style.display="block",t}const sm={};function Wo(t){t in sm||(sm[t]=!0,console.warn(t))}const om=new tt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),am=new tt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xa={[ki]:{transfer:sc,primaries:oc,toReference:t=>t,fromReference:t=>t},[Lt]:{transfer:ft,primaries:oc,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[Lc]:{transfer:sc,primaries:ac,toReference:t=>t.applyMatrix3(am),fromReference:t=>t.applyMatrix3(om)},[Kd]:{transfer:ft,primaries:ac,toReference:t=>t.convertSRGBToLinear().applyMatrix3(am),fromReference:t=>t.applyMatrix3(om).convertLinearToSRGB()}},LS=new Set([ki,Lc]),ct={enabled:!0,_workingColorSpace:ki,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(t){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!t},get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!LS.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const i=Xa[e].toReference,r=Xa[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return Xa[t].primaries},getTransfer:function(t){return t===Bn?sc:Xa[t].transfer}};function Vs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function vu(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let ss;class Fv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=uc("canvas")),ss.width=e.width,ss.height=e.height;const i=ss.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ss}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=uc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Vs(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Vs(n[i]/255)*255):n[i]=Vs(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let NS=0;class zv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:NS++}),this.uuid=Qr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(xu(r[o].image)):s.push(xu(r[o]))}else s=xu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function xu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Fv.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let DS=0;class Mn extends Jr{constructor(e=Mn.DEFAULT_IMAGE,n=Mn.DEFAULT_MAPPING,i=ei,r=ei,s=zn,o=fa,a=ti,l=dr,c=Mn.DEFAULT_ANISOTROPY,u=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DS++}),this.uuid=Qr(),this.name="",this.source=new zv(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Br?Lt:Bn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Wh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Wh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Lt?Br:Iv}set encoding(e){Wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Br?Lt:Bn}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Rv;Mn.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,n=0,i=0,r=1){xt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],v=l[9],y=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const g=(c+1)/2,S=(p+1)/2,M=(h+1)/2,C=(u+d)/4,A=(f+y)/4,P=(v+m)/4;return g>S&&g>M?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=C/i,s=A/i):S>M?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=C/r,s=P/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=A/s,r=P/s),this.set(i,r,s,n),this}let x=Math.sqrt((m-v)*(m-v)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(f-y)/x,this.z=(d-u)/x,this.w=Math.acos((c+p+h-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class US extends Jr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new xt(0,0,e,n),this.scissorTest=!1,this.viewport=new xt(0,0,e,n);const r={width:e,height:n,depth:1};i.encoding!==void 0&&(Wo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Br?Lt:Bn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Mn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new zv(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xr extends US{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Bv extends Mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class IS extends Mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],p=s[o+1],v=s[o+2],y=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=p,e[n+2]=v,e[n+3]=y;return}if(f!==y||l!==d||c!==p||u!==v){let m=1-a;const h=l*d+c*p+u*v+f*y,x=h>=0?1:-1,g=1-h*h;if(g>Number.EPSILON){const M=Math.sqrt(g),C=Math.atan2(M,h*x);m=Math.sin(m*C)/M,a=Math.sin(a*C)/M}const S=a*x;if(l=l*m+d*S,c=c*m+p*S,u=u*m+v*S,f=f*m+y*S,m===1-a){const M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],p=s[o+2],v=s[o+3];return e[n]=a*v+u*f+l*p-c*d,e[n+1]=l*v+u*d+c*f-a*p,e[n+2]=c*v+u*p+a*d-l*f,e[n+3]=u*v-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"YXZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"ZXY":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"ZYX":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"YZX":this._x=d*u*f+c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f-d*p*v;break;case"XZY":this._x=d*u*f-c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],f=n[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-n)*u)/c,d=Math.sin(n*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,n=0,i=0){U.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(lm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(lm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _u.copy(this).projectOnVector(e),this.sub(_u)}reflect(e){return this.sub(_u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _u=new U,lm=new Yr;class Aa{constructor(e=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Yn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Yn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Yn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(s,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),$a.subVectors(this.max,So),os.subVectors(e.a,So),as.subVectors(e.b,So),ls.subVectors(e.c,So),Bi.subVectors(as,os),Hi.subVectors(ls,as),Mr.subVectors(os,ls);let n=[0,-Bi.z,Bi.y,0,-Hi.z,Hi.y,0,-Mr.z,Mr.y,Bi.z,0,-Bi.x,Hi.z,0,-Hi.x,Mr.z,0,-Mr.x,-Bi.y,Bi.x,0,-Hi.y,Hi.x,0,-Mr.y,Mr.x,0];return!yu(n,os,as,ls,$a)||(n=[1,0,0,0,1,0,0,0,1],!yu(n,os,as,ls,$a))?!1:(qa.crossVectors(Bi,Hi),n=[qa.x,qa.y,qa.z],yu(n,os,as,ls,$a))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const yi=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,Ya=new Aa,os=new U,as=new U,ls=new U,Bi=new U,Hi=new U,Mr=new U,So=new U,$a=new U,qa=new U,Er=new U;function yu(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Er.fromArray(t,s);const a=r.x*Math.abs(Er.x)+r.y*Math.abs(Er.y)+r.z*Math.abs(Er.z),l=e.dot(Er),c=n.dot(Er),u=i.dot(Er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const kS=new Aa,Mo=new U,Su=new U;class Nc{constructor(e=new U,n=-1){this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):kS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mo.subVectors(e,this.center);const n=Mo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Mo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mo.copy(e.center).add(Su)),this.expandByPoint(Mo.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Si=new U,Mu=new U,Ka=new U,Gi=new U,Eu=new U,Za=new U,wu=new U;class Jd{constructor(e=new U,n=new U(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Si.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,n),Si.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Mu.copy(e).add(n).multiplyScalar(.5),Ka.copy(n).sub(e).normalize(),Gi.copy(this.origin).sub(Mu);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ka),a=Gi.dot(this.direction),l=-Gi.dot(Ka),c=Gi.lengthSq(),u=Math.abs(1-o*o);let f,d,p,v;if(u>0)if(f=o*l-a,d=o*a-l,v=s*u,f>=0)if(d>=-v)if(d<=v){const y=1/u;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Mu).addScaledVector(Ka,d),p}intersectSphere(e,n){Si.subVectors(e.center,this.origin);const i=Si.dot(this.direction),r=Si.dot(Si)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,n,i,r,s){Eu.subVectors(n,e),Za.subVectors(i,e),wu.crossVectors(Eu,Za);let o=this.direction.dot(wu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,e);const l=a*this.direction.dot(Za.crossVectors(Gi,Za));if(l<0)return null;const c=a*this.direction.dot(Eu.cross(Gi));if(c<0||l+c>o)return null;const u=-a*Gi.dot(wu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(e,n,i,r,s,o,a,l,c,u,f,d,p,v,y,m){Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,f,d,p,v,y,m)}set(e,n,i,r,s,o,a,l,c,u,f,d,p,v,y,m){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=v,h[11]=y,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/cs.setFromMatrixColumn(e,0).length(),s=1/cs.setFromMatrixColumn(e,1).length(),o=1/cs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*f,v=a*u,y=a*f;n[0]=l*u,n[4]=-l*f,n[8]=c,n[1]=p+v*c,n[5]=d-y*c,n[9]=-a*l,n[2]=y-d*c,n[6]=v+p*c,n[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*f,v=c*u,y=c*f;n[0]=d+y*a,n[4]=v*a-p,n[8]=o*c,n[1]=o*f,n[5]=o*u,n[9]=-a,n[2]=p*a-v,n[6]=y+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*f,v=c*u,y=c*f;n[0]=d-y*a,n[4]=-o*f,n[8]=v+p*a,n[1]=p+v*a,n[5]=o*u,n[9]=y-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*f,v=a*u,y=a*f;n[0]=l*u,n[4]=v*c-p,n[8]=d*c+y,n[1]=l*f,n[5]=y*c+d,n[9]=p*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,v=a*l,y=a*c;n[0]=l*u,n[4]=y-d*f,n[8]=v*f+p,n[1]=f,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*f+v,n[10]=d-y*f}else if(e.order==="XZY"){const d=o*l,p=o*c,v=a*l,y=a*c;n[0]=l*u,n[4]=-f,n[8]=c*u,n[1]=d*f+y,n[5]=o*u,n[9]=p*f-v,n[2]=v*f-p,n[6]=a*u,n[10]=y*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(OS,e,FS)}lookAt(e,n,i){const r=this.elements;return wn.subVectors(e,n),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Vi.crossVectors(i,wn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Vi.crossVectors(i,wn)),Vi.normalize(),Ja.crossVectors(wn,Vi),r[0]=Vi.x,r[4]=Ja.x,r[8]=wn.x,r[1]=Vi.y,r[5]=Ja.y,r[9]=wn.y,r[2]=Vi.z,r[6]=Ja.z,r[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],v=i[2],y=i[6],m=i[10],h=i[14],x=i[3],g=i[7],S=i[11],M=i[15],C=r[0],A=r[4],P=r[8],w=r[12],T=r[1],O=r[5],j=r[9],Q=r[13],D=r[2],W=r[6],$=r[10],Z=r[14],z=r[3],V=r[7],H=r[11],I=r[15];return s[0]=o*C+a*T+l*D+c*z,s[4]=o*A+a*O+l*W+c*V,s[8]=o*P+a*j+l*$+c*H,s[12]=o*w+a*Q+l*Z+c*I,s[1]=u*C+f*T+d*D+p*z,s[5]=u*A+f*O+d*W+p*V,s[9]=u*P+f*j+d*$+p*H,s[13]=u*w+f*Q+d*Z+p*I,s[2]=v*C+y*T+m*D+h*z,s[6]=v*A+y*O+m*W+h*V,s[10]=v*P+y*j+m*$+h*H,s[14]=v*w+y*Q+m*Z+h*I,s[3]=x*C+g*T+S*D+M*z,s[7]=x*A+g*O+S*W+M*V,s[11]=x*P+g*j+S*$+M*H,s[15]=x*w+g*Q+S*Z+M*I,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],v=e[3],y=e[7],m=e[11],h=e[15];return v*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+y*(+n*l*p-n*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+n*c*f-n*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+h*(-r*a*u-n*l*f+n*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],v=e[12],y=e[13],m=e[14],h=e[15],x=f*m*c-y*d*c+y*l*p-a*m*p-f*l*h+a*d*h,g=v*d*c-u*m*c-v*l*p+o*m*p+u*l*h-o*d*h,S=u*y*c-v*f*c+v*a*p-o*y*p-u*a*h+o*f*h,M=v*f*l-u*y*l-v*a*d+o*y*d+u*a*m-o*f*m,C=n*x+i*g+r*S+s*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=x*A,e[1]=(y*d*s-f*m*s-y*r*p+i*m*p+f*r*h-i*d*h)*A,e[2]=(a*m*s-y*l*s+y*r*c-i*m*c-a*r*h+i*l*h)*A,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*A,e[4]=g*A,e[5]=(u*m*s-v*d*s+v*r*p-n*m*p-u*r*h+n*d*h)*A,e[6]=(v*l*s-o*m*s-v*r*c+n*m*c+o*r*h-n*l*h)*A,e[7]=(o*d*s-u*l*s+u*r*c-n*d*c-o*r*p+n*l*p)*A,e[8]=S*A,e[9]=(v*f*s-u*y*s-v*i*p+n*y*p+u*i*h-n*f*h)*A,e[10]=(o*y*s-v*a*s+v*i*c-n*y*c-o*i*h+n*a*h)*A,e[11]=(u*a*s-o*f*s-u*i*c+n*f*c+o*i*p-n*a*p)*A,e[12]=M*A,e[13]=(u*y*r-v*f*r+v*i*d-n*y*d-u*i*m+n*f*m)*A,e[14]=(v*a*r-o*y*r-v*i*l+n*y*l+o*i*m-n*a*m)*A,e[15]=(o*f*r-u*a*r+u*i*l-n*f*l-o*i*d+n*a*d)*A,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,v=s*f,y=o*u,m=o*f,h=a*f,x=l*c,g=l*u,S=l*f,M=i.x,C=i.y,A=i.z;return r[0]=(1-(y+h))*M,r[1]=(p+S)*M,r[2]=(v-g)*M,r[3]=0,r[4]=(p-S)*C,r[5]=(1-(d+h))*C,r[6]=(m+x)*C,r[7]=0,r[8]=(v+g)*A,r[9]=(m-x)*A,r[10]=(1-(d+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=cs.set(r[0],r[1],r[2]).length();const o=cs.set(r[4],r[5],r[6]).length(),a=cs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],$n.copy(this);const c=1/s,u=1/o,f=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,n.setFromRotationMatrix($n),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Pi){const l=this.elements,c=2*s/(n-e),u=2*s/(i-r),f=(n+e)/(n-e),d=(i+r)/(i-r);let p,v;if(a===Pi)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===lc)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Pi){const l=this.elements,c=1/(n-e),u=1/(i-r),f=1/(o-s),d=(n+e)*c,p=(i+r)*u;let v,y;if(a===Pi)v=(o+s)*f,y=-2*f;else if(a===lc)v=s*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const cs=new U,$n=new Ct,OS=new U(0,0,0),FS=new U(1,1,1),Vi=new U,Ja=new U,wn=new U,cm=new Ct,um=new Yr;class Dc{constructor(e=0,n=0,i=0,r=Dc.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return cm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return um.setFromEuler(this),this.setFromQuaternion(um,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dc.DEFAULT_ORDER="XYZ";class Hv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zS=0;const hm=new U,us=new Yr,Mi=new Ct,Qa=new U,Eo=new U,BS=new U,HS=new Yr,dm=new U(1,0,0),fm=new U(0,1,0),pm=new U(0,0,1),GS={type:"added"},VS={type:"removed"};class Xt extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zS++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new U,n=new Dc,i=new Yr,r=new U(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new tt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Hv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return us.setFromAxisAngle(e,n),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,n){return us.setFromAxisAngle(e,n),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(dm,e)}rotateY(e){return this.rotateOnAxis(fm,e)}rotateZ(e){return this.rotateOnAxis(pm,e)}translateOnAxis(e,n){return hm.copy(e).applyQuaternion(this.quaternion),this.position.add(hm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(dm,e)}translateY(e){return this.translateOnAxis(fm,e)}translateZ(e){return this.translateOnAxis(pm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Qa.copy(e):Qa.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Eo,Qa,this.up):Mi.lookAt(Qa,Eo,this.up),this.quaternion.setFromRotationMatrix(Mi),r&&(Mi.extractRotation(r.matrixWorld),us.setFromRotationMatrix(Mi),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(GS)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(VS)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n){let i=[];this[e]===n&&i.push(this);for(let r=0,s=this.children.length;r<s;r++){const o=this.children[r].getObjectsByProperty(e,n);o.length>0&&(i=i.concat(o))}return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,BS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,HS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++){const s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Xt.DEFAULT_UP=new U(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new U,Ei=new U,Tu=new U,wi=new U,hs=new U,ds=new U,mm=new U,Au=new U,Cu=new U,Ru=new U;let el=!1;class Qn{constructor(e=new U,n=new U,i=new U){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),qn.subVectors(e,n),r.cross(qn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){qn.subVectors(r,n),Ei.subVectors(i,n),Tu.subVectors(e,n);const o=qn.dot(qn),a=qn.dot(Ei),l=qn.dot(Tu),c=Ei.dot(Ei),u=Ei.dot(Tu),f=o*c-a*a;if(f===0)return s.set(-2,-1,-1);const d=1/f,p=(c*l-a*u)*d,v=(o*u-a*l)*d;return s.set(1-p-v,v,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,wi),wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getUV(e,n,i,r,s,o,a,l){return el===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),el=!0),this.getInterpolation(e,n,i,r,s,o,a,l)}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,wi),l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l}static isFrontFacing(e,n,i,r){return qn.subVectors(i,n),Ei.subVectors(e,n),qn.cross(Ei).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),qn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Qn.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return el===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),el=!0),Qn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return Qn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;hs.subVectors(r,i),ds.subVectors(s,i),Au.subVectors(e,i);const l=hs.dot(Au),c=ds.dot(Au);if(l<=0&&c<=0)return n.copy(i);Cu.subVectors(e,r);const u=hs.dot(Cu),f=ds.dot(Cu);if(u>=0&&f<=u)return n.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(hs,o);Ru.subVectors(e,s);const p=hs.dot(Ru),v=ds.dot(Ru);if(v>=0&&p<=v)return n.copy(s);const y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(ds,a);const m=u*v-p*f;if(m<=0&&f-u>=0&&p-v>=0)return mm.subVectors(s,r),a=(f-u)/(f-u+(p-v)),n.copy(r).addScaledVector(mm,a);const h=1/(m+y+d);return o=y*h,a=d*h,n.copy(i).addScaledVector(hs,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Gv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},tl={h:0,s:0,l:0};function bu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ye{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=ct.workingColorSpace){return this.r=e,this.g=n,this.b=i,ct.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=ct.workingColorSpace){if(e=Zd(e,1),n=Ot(n,0,1),i=Ot(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=bu(o,s,e+1/3),this.g=bu(o,s,e),this.b=bu(o,s,e-1/3)}return ct.toWorkingColorSpace(this,r),this}setStyle(e,n=Lt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Lt){const i=Gv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=vu(e.r),this.g=vu(e.g),this.b=vu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ct.fromWorkingColorSpace(tn.copy(this),e),Math.round(Ot(tn.r*255,0,255))*65536+Math.round(Ot(tn.g*255,0,255))*256+Math.round(Ot(tn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ct.workingColorSpace){ct.fromWorkingColorSpace(tn.copy(this),n);const i=tn.r,r=tn.g,s=tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=ct.workingColorSpace){return ct.fromWorkingColorSpace(tn.copy(this),n),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Lt){ct.fromWorkingColorSpace(tn.copy(this),e);const n=tn.r,i=tn.g,r=tn.b;return e!==Lt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+n,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Wi),e.getHSL(tl);const i=Vo(Wi.h,tl.h,n),r=Vo(Wi.s,tl.s,n),s=Vo(Wi.l,tl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Ye;Ye.NAMES=Gv;let WS=0;class so extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:WS++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=Gs,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=Hh,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=rc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==mr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bh&&(i.blendSrc=this.blendSrc),this.blendDst!==Hh&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Pr extends so{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Av,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new U,nl=new pe;class ri{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=nm,this.updateRange={offset:0,count:-1},this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)nl.fromBufferAttribute(this,n),nl.applyMatrix3(e),this.setXY(n,nl.x,nl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyMatrix3(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyMatrix4(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyNormalMatrix(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.transformDirection(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ys(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ys(n,this.array)),n}setX(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ys(n,this.array)),n}setY(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ys(n,this.array)),n}setZ(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ys(n,this.array)),n}setW(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nm&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}}class Vv extends ri{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Wv extends ri{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class zt extends ri{constructor(e,n,i){super(new Float32Array(e),n,i)}}let jS=0;const In=new Ct,Pu=new Xt,fs=new U,Tn=new Aa,wo=new Aa,Vt=new U;class Dn extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ov(e)?Wv:Vv)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,n,i){return In.makeTranslation(e,n,i),this.applyMatrix4(In),this}scale(e,n,i){return In.makeScale(e,n,i),this.applyMatrix4(In),this}lookAt(e){return Pu.lookAt(e),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new zt(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Aa);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(Tn.min,wo.min),Tn.expandByPoint(Vt),Vt.addVectors(Tn.max,wo.max),Tn.expandByPoint(Vt)):(Tn.expandByPoint(wo.min),Tn.expandByPoint(wo.max))}Tn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Vt.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(e,c),Vt.add(fs)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=n.position.array,s=n.normal.array,o=n.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ri(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],u=[];for(let T=0;T<a;T++)c[T]=new U,u[T]=new U;const f=new U,d=new U,p=new U,v=new pe,y=new pe,m=new pe,h=new U,x=new U;function g(T,O,j){f.fromArray(r,T*3),d.fromArray(r,O*3),p.fromArray(r,j*3),v.fromArray(o,T*2),y.fromArray(o,O*2),m.fromArray(o,j*2),d.sub(f),p.sub(f),y.sub(v),m.sub(v);const Q=1/(y.x*m.y-m.x*y.y);isFinite(Q)&&(h.copy(d).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(Q),x.copy(p).multiplyScalar(y.x).addScaledVector(d,-m.x).multiplyScalar(Q),c[T].add(h),c[O].add(h),c[j].add(h),u[T].add(x),u[O].add(x),u[j].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let T=0,O=S.length;T<O;++T){const j=S[T],Q=j.start,D=j.count;for(let W=Q,$=Q+D;W<$;W+=3)g(i[W+0],i[W+1],i[W+2])}const M=new U,C=new U,A=new U,P=new U;function w(T){A.fromArray(s,T*3),P.copy(A);const O=c[T];M.copy(O),M.sub(A.multiplyScalar(A.dot(O))).normalize(),C.crossVectors(P,O);const Q=C.dot(u[T])<0?-1:1;l[T*4]=M.x,l[T*4+1]=M.y,l[T*4+2]=M.z,l[T*4+3]=Q}for(let T=0,O=S.length;T<O;++T){const j=S[T],Q=j.start,D=j.count;for(let W=Q,$=Q+D;W<$;W+=3)w(i[W+0]),w(i[W+1]),w(i[W+2])}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ri(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,f=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){const v=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Vt.fromBufferAttribute(e,n),Vt.normalize(),e.setXYZ(n,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let p=0,v=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let h=0;h<u;h++)d[v++]=c[p++]}return new ri(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Dn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gm=new Ct,wr=new Jd,il=new Nc,vm=new U,ps=new U,ms=new U,gs=new U,Lu=new U,rl=new U,sl=new pe,ol=new pe,al=new pe,xm=new U,_m=new U,ym=new U,ll=new U,cl=new U;class se extends Xt{constructor(e=new Dn,n=new Pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){rl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Lu.fromBufferAttribute(f,e),o?rl.addScaledVector(Lu,u):rl.addScaledVector(Lu.sub(n),u))}n.add(rl)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(s),wr.copy(e.ray).recast(e.near),!(il.containsPoint(wr.origin)===!1&&(wr.intersectSphere(il,vm)===null||wr.origin.distanceToSquared(vm)>(e.far-e.near)**2))&&(gm.copy(s).invert(),wr.copy(e.ray).applyMatrix4(gm),!(i.boundingBox!==null&&wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,wr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=d.length;v<y;v++){const m=d[v],h=o[m.materialIndex],x=Math.max(m.start,p.start),g=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=x,M=g;S<M;S+=3){const C=a.getX(S),A=a.getX(S+1),P=a.getX(S+2);r=ul(this,h,e,i,c,u,f,C,A,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const v=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=v,h=y;m<h;m+=3){const x=a.getX(m),g=a.getX(m+1),S=a.getX(m+2);r=ul(this,o,e,i,c,u,f,x,g,S),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=d.length;v<y;v++){const m=d[v],h=o[m.materialIndex],x=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=x,M=g;S<M;S+=3){const C=S,A=S+1,P=S+2;r=ul(this,h,e,i,c,u,f,C,A,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=v,h=y;m<h;m+=3){const x=m,g=m+1,S=m+2;r=ul(this,o,e,i,c,u,f,x,g,S),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function XS(t,e,n,i,r,s,o,a){let l;if(e.side===Sn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===mr,a),l===null)return null;cl.copy(a),cl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(cl);return c<n.near||c>n.far?null:{distance:c,point:cl.clone(),object:t}}function ul(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,ps),t.getVertexPosition(l,ms),t.getVertexPosition(c,gs);const u=XS(t,e,n,i,ps,ms,gs,ll);if(u){r&&(sl.fromBufferAttribute(r,a),ol.fromBufferAttribute(r,l),al.fromBufferAttribute(r,c),u.uv=Qn.getInterpolation(ll,ps,ms,gs,sl,ol,al,new pe)),s&&(sl.fromBufferAttribute(s,a),ol.fromBufferAttribute(s,l),al.fromBufferAttribute(s,c),u.uv1=Qn.getInterpolation(ll,ps,ms,gs,sl,ol,al,new pe),u.uv2=u.uv1),o&&(xm.fromBufferAttribute(o,a),_m.fromBufferAttribute(o,l),ym.fromBufferAttribute(o,c),u.normal=Qn.getInterpolation(ll,ps,ms,gs,xm,_m,ym,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};Qn.getNormal(ps,ms,gs,f.normal),u.face=f}return u}class me extends Dn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,p=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function v(y,m,h,x,g,S,M,C,A,P,w){const T=S/A,O=M/P,j=S/2,Q=M/2,D=C/2,W=A+1,$=P+1;let Z=0,z=0;const V=new U;for(let H=0;H<$;H++){const I=H*O-Q;for(let G=0;G<W;G++){const ge=G*T-j;V[y]=ge*x,V[m]=I*g,V[h]=D,c.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[h]=C>0?1:-1,u.push(V.x,V.y,V.z),f.push(G/A),f.push(1-H/P),Z+=1}}for(let H=0;H<P;H++)for(let I=0;I<A;I++){const G=d+I+W*H,ge=d+I+W*(H+1),xe=d+(I+1)+W*(H+1),Me=d+(I+1)+W*H;l.push(G,ge,Me),l.push(ge,xe,Me),z+=6}a.addGroup(p,z,w),p+=z,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new me(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function to(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function ln(t){const e={};for(let n=0;n<t.length;n++){const i=to(t[n]);for(const r in i)e[r]=i[r]}return e}function YS(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function jv(t){return t.getRenderTarget()===null?t.outputColorSpace:ct.workingColorSpace}const $S={clone:to,merge:ln};var qS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,KS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $r extends so{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qS,this.fragmentShader=KS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=to(e.uniforms),this.uniformsGroups=YS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Xv extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Pi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Cn extends Xv{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Go*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const vs=-90,xs=1;class ZS extends Xt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Cn(vs,xs,e,n);r.layers=this.layers,this.add(r);const s=new Cn(vs,xs,e,n);s.layers=this.layers,this.add(s);const o=new Cn(vs,xs,e,n);o.layers=this.layers,this.add(o);const a=new Cn(vs,xs,e,n);a.layers=this.layers,this.add(a);const l=new Cn(vs,xs,e,n);l.layers=this.layers,this.add(l);const c=new Cn(vs,xs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(f,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Yv extends Mn{constructor(e,n,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],n=n!==void 0?n:Js,super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class JS extends Xr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(Wo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Br?Lt:Bn),this.texture=new Yv(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:zn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new me(5,5,5),s=new $r({name:"CubemapFromEquirect",uniforms:to(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:ur});s.uniforms.tEquirect.value=n;const o=new se(r,s),a=n.minFilter;return n.minFilter===fa&&(n.minFilter=zn),new ZS(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const Nu=new U,QS=new U,eM=new tt;class $i{constructor(e=new U(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Nu.subVectors(i,n).cross(QS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Nu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||eM.getNormalMatrix(e),r=this.coplanarPoint(Nu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Tr=new Nc,hl=new U;class Qd{constructor(e=new $i,n=new $i,i=new $i,r=new $i,s=new $i,o=new $i){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Pi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],y=r[10],m=r[11],h=r[12],x=r[13],g=r[14],S=r[15];if(i[0].setComponents(l-s,d-c,m-p,S-h).normalize(),i[1].setComponents(l+s,d+c,m+p,S+h).normalize(),i[2].setComponents(l+o,d+u,m+v,S+x).normalize(),i[3].setComponents(l-o,d-u,m-v,S-x).normalize(),i[4].setComponents(l-a,d-f,m-y,S-g).normalize(),n===Pi)i[5].setComponents(l+a,d+f,m+y,S+g).normalize();else if(n===lc)i[5].setComponents(a,f,y,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){return Tr.center.set(0,0,0),Tr.radius=.7071067811865476,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(hl.x=r.normal.x>0?e.max.x:e.min.x,hl.y=r.normal.y>0?e.max.y:e.min.y,hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $v(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function tM(t,e){const n=e.isWebGL2,i=new WeakMap;function r(c,u){const f=c.array,d=c.usage,p=t.createBuffer();t.bindBuffer(u,p),t.bufferData(u,f,d),c.onUploadCallback();let v;if(f instanceof Float32Array)v=t.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)v=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=t.SHORT;else if(f instanceof Uint32Array)v=t.UNSIGNED_INT;else if(f instanceof Int32Array)v=t.INT;else if(f instanceof Int8Array)v=t.BYTE;else if(f instanceof Uint8Array)v=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version}}function s(c,u,f){const d=u.array,p=u.updateRange;t.bindBuffer(f,c),p.count===-1?t.bufferSubData(f,0,d):(n?t.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):t.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);u&&(t.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const f=i.get(c);f===void 0?i.set(c,r(c,u)):f.version<c.version&&(s(f.buffer,c,u),f.version=c.version)}return{get:o,remove:a,update:l}}class Ws extends Dn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=n/l,p=[],v=[],y=[],m=[];for(let h=0;h<u;h++){const x=h*d-o;for(let g=0;g<c;g++){const S=g*f-s;v.push(S,-x,0),y.push(0,0,1),m.push(g/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<a;x++){const g=x+c*h,S=x+c*(h+1),M=x+1+c*(h+1),C=x+1+c*h;p.push(g,S,C),p.push(S,M,C)}this.setIndex(p),this.setAttribute("position",new zt(v,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.width,e.height,e.widthSegments,e.heightSegments)}}var nM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iM=`#ifdef USE_ALPHAHASH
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
#endif`,rM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oM=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,aM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lM=`#ifdef USE_AOMAP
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
#endif`,cM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fM=`#ifdef USE_IRIDESCENCE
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
#endif`,pM=`#ifdef USE_BUMPMAP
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
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_M=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,SM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,MM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,EM=`#define PI 3.141592653589793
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
} // validated`,wM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,TM=`vec3 transformedNormal = objectNormal;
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
#endif`,AM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,CM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,PM="gl_FragColor = linearToOutputTexel( gl_FragColor );",LM=`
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
}`,NM=`#ifdef USE_ENVMAP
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
#endif`,DM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,UM=`#ifdef USE_ENVMAP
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
#endif`,IM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kM=`#ifdef USE_ENVMAP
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
#endif`,OM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HM=`#ifdef USE_GRADIENTMAP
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
}`,GM=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,VM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,WM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,XM=`uniform bool receiveShadow;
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
#endif`,YM=`#ifdef USE_ENVMAP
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
#endif`,$M=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,KM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ZM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,JM=`PhysicalMaterial material;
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
#endif`,QM=`struct PhysicalMaterial {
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
}`,eE=`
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
#endif`,tE=`#if defined( RE_IndirectDiffuse )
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
#endif`,nE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,oE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,aE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uE=`#if defined( USE_POINTS_UV )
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
#endif`,hE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fE=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pE=`#ifdef USE_MORPHNORMALS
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
#endif`,mE=`#ifdef USE_MORPHTARGETS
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
#endif`,gE=`#ifdef USE_MORPHTARGETS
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
#endif`,vE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_E=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ME=`#ifdef USE_NORMALMAP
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
#endif`,EE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,NE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FE=`float getShadowMask() {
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
}`,zE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BE=`#ifdef USE_SKINNING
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
#endif`,HE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GE=`#ifdef USE_SKINNING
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
#endif`,VE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YE=`#ifdef USE_TRANSMISSION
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
#endif`,$E=`#ifdef USE_TRANSMISSION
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
#endif`,qE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const QE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e2=`uniform sampler2D t2D;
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
}`,t2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`#include <common>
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
}`,o2=`#if DEPTH_PACKING == 3200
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
}`,a2=`#define DISTANCE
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
}`,l2=`#define DISTANCE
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
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h2=`uniform float scale;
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
}`,d2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,p2=`uniform vec3 diffuse;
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
}`,m2=`#define LAMBERT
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
}`,g2=`#define LAMBERT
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
}`,v2=`#define MATCAP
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
}`,x2=`#define MATCAP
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
}`,_2=`#define NORMAL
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
}`,y2=`#define NORMAL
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
}`,S2=`#define PHONG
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
}`,M2=`#define PHONG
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
}`,E2=`#define STANDARD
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
}`,w2=`#define STANDARD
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
}`,T2=`#define TOON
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
}`,A2=`#define TOON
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
}`,C2=`uniform float size;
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
}`,R2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,P2=`uniform vec3 color;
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
}`,L2=`uniform float rotation;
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
}`,N2=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:nM,alphahash_pars_fragment:iM,alphamap_fragment:rM,alphamap_pars_fragment:sM,alphatest_fragment:oM,alphatest_pars_fragment:aM,aomap_fragment:lM,aomap_pars_fragment:cM,begin_vertex:uM,beginnormal_vertex:hM,bsdfs:dM,iridescence_fragment:fM,bumpmap_pars_fragment:pM,clipping_planes_fragment:mM,clipping_planes_pars_fragment:gM,clipping_planes_pars_vertex:vM,clipping_planes_vertex:xM,color_fragment:_M,color_pars_fragment:yM,color_pars_vertex:SM,color_vertex:MM,common:EM,cube_uv_reflection_fragment:wM,defaultnormal_vertex:TM,displacementmap_pars_vertex:AM,displacementmap_vertex:CM,emissivemap_fragment:RM,emissivemap_pars_fragment:bM,colorspace_fragment:PM,colorspace_pars_fragment:LM,envmap_fragment:NM,envmap_common_pars_fragment:DM,envmap_pars_fragment:UM,envmap_pars_vertex:IM,envmap_physical_pars_fragment:YM,envmap_vertex:kM,fog_vertex:OM,fog_pars_vertex:FM,fog_fragment:zM,fog_pars_fragment:BM,gradientmap_pars_fragment:HM,lightmap_fragment:GM,lightmap_pars_fragment:VM,lights_lambert_fragment:WM,lights_lambert_pars_fragment:jM,lights_pars_begin:XM,lights_toon_fragment:$M,lights_toon_pars_fragment:qM,lights_phong_fragment:KM,lights_phong_pars_fragment:ZM,lights_physical_fragment:JM,lights_physical_pars_fragment:QM,lights_fragment_begin:eE,lights_fragment_maps:tE,lights_fragment_end:nE,logdepthbuf_fragment:iE,logdepthbuf_pars_fragment:rE,logdepthbuf_pars_vertex:sE,logdepthbuf_vertex:oE,map_fragment:aE,map_pars_fragment:lE,map_particle_fragment:cE,map_particle_pars_fragment:uE,metalnessmap_fragment:hE,metalnessmap_pars_fragment:dE,morphcolor_vertex:fE,morphnormal_vertex:pE,morphtarget_pars_vertex:mE,morphtarget_vertex:gE,normal_fragment_begin:vE,normal_fragment_maps:xE,normal_pars_fragment:_E,normal_pars_vertex:yE,normal_vertex:SE,normalmap_pars_fragment:ME,clearcoat_normal_fragment_begin:EE,clearcoat_normal_fragment_maps:wE,clearcoat_pars_fragment:TE,iridescence_pars_fragment:AE,opaque_fragment:CE,packing:RE,premultiplied_alpha_fragment:bE,project_vertex:PE,dithering_fragment:LE,dithering_pars_fragment:NE,roughnessmap_fragment:DE,roughnessmap_pars_fragment:UE,shadowmap_pars_fragment:IE,shadowmap_pars_vertex:kE,shadowmap_vertex:OE,shadowmask_pars_fragment:FE,skinbase_vertex:zE,skinning_pars_vertex:BE,skinning_vertex:HE,skinnormal_vertex:GE,specularmap_fragment:VE,specularmap_pars_fragment:WE,tonemapping_fragment:jE,tonemapping_pars_fragment:XE,transmission_fragment:YE,transmission_pars_fragment:$E,uv_pars_fragment:qE,uv_pars_vertex:KE,uv_vertex:ZE,worldpos_vertex:JE,background_vert:QE,background_frag:e2,backgroundCube_vert:t2,backgroundCube_frag:n2,cube_vert:i2,cube_frag:r2,depth_vert:s2,depth_frag:o2,distanceRGBA_vert:a2,distanceRGBA_frag:l2,equirect_vert:c2,equirect_frag:u2,linedashed_vert:h2,linedashed_frag:d2,meshbasic_vert:f2,meshbasic_frag:p2,meshlambert_vert:m2,meshlambert_frag:g2,meshmatcap_vert:v2,meshmatcap_frag:x2,meshnormal_vert:_2,meshnormal_frag:y2,meshphong_vert:S2,meshphong_frag:M2,meshphysical_vert:E2,meshphysical_frag:w2,meshtoon_vert:T2,meshtoon_frag:A2,points_vert:C2,points_frag:R2,shadow_vert:b2,shadow_frag:P2,sprite_vert:L2,sprite_frag:N2},Se={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ui={basic:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:ln([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:ln([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:ln([Se.points,Se.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:ln([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:ln([Se.common,Se.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:ln([Se.sprite,Se.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:ln([Se.common,Se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:ln([Se.lights,Se.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ui.physical={uniforms:ln([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const dl={r:0,b:0,g:0};function D2(t,e,n,i,r,s,o){const a=new Ye(0);let l=s===!0?0:1,c,u,f=null,d=0,p=null;function v(m,h){let x=!1,g=h.isScene===!0?h.background:null;g&&g.isTexture&&(g=(h.backgroundBlurriness>0?n:e).get(g)),g===null?y(a,l):g&&g.isColor&&(y(g,1),x=!0);const S=t.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||x)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Pc)?(u===void 0&&(u=new se(new me(1,1,1),new $r({name:"BackgroundCubeMaterial",uniforms:to(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.toneMapped=ct.getTransfer(g.colorSpace)!==ft,(f!==g||d!==g.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,f=g,d=g.version,p=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new se(new Ws(2,2),new $r({name:"BackgroundMaterial",uniforms:to(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,c.material.toneMapped=ct.getTransfer(g.colorSpace)!==ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||d!==g.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=g,d=g.version,p=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,h){m.getRGB(dl,jv(t)),i.buffers.color.setClear(dl.r,dl.g,dl.b,h,o)}return{getClearColor:function(){return a},setClearColor:function(m,h=1){a.set(m),l=h,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:v}}function U2(t,e,n,i){const r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=m(null);let c=l,u=!1;function f(D,W,$,Z,z){let V=!1;if(o){const H=y(Z,$,W);c!==H&&(c=H,p(c.object)),V=h(D,Z,$,z),V&&x(D,Z,$,z)}else{const H=W.wireframe===!0;(c.geometry!==Z.id||c.program!==$.id||c.wireframe!==H)&&(c.geometry=Z.id,c.program=$.id,c.wireframe=H,V=!0)}z!==null&&n.update(z,t.ELEMENT_ARRAY_BUFFER),(V||u)&&(u=!1,P(D,W,$,Z),z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(z).buffer))}function d(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function p(D){return i.isWebGL2?t.bindVertexArray(D):s.bindVertexArrayOES(D)}function v(D){return i.isWebGL2?t.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function y(D,W,$){const Z=$.wireframe===!0;let z=a[D.id];z===void 0&&(z={},a[D.id]=z);let V=z[W.id];V===void 0&&(V={},z[W.id]=V);let H=V[Z];return H===void 0&&(H=m(d()),V[Z]=H),H}function m(D){const W=[],$=[],Z=[];for(let z=0;z<r;z++)W[z]=0,$[z]=0,Z[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:$,attributeDivisors:Z,object:D,attributes:{},index:null}}function h(D,W,$,Z){const z=c.attributes,V=W.attributes;let H=0;const I=$.getAttributes();for(const G in I)if(I[G].location>=0){const xe=z[G];let Me=V[G];if(Me===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(Me=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(Me=D.instanceColor)),xe===void 0||xe.attribute!==Me||Me&&xe.data!==Me.data)return!0;H++}return c.attributesNum!==H||c.index!==Z}function x(D,W,$,Z){const z={},V=W.attributes;let H=0;const I=$.getAttributes();for(const G in I)if(I[G].location>=0){let xe=V[G];xe===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(xe=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(xe=D.instanceColor));const Me={};Me.attribute=xe,xe&&xe.data&&(Me.data=xe.data),z[G]=Me,H++}c.attributes=z,c.attributesNum=H,c.index=Z}function g(){const D=c.newAttributes;for(let W=0,$=D.length;W<$;W++)D[W]=0}function S(D){M(D,0)}function M(D,W){const $=c.newAttributes,Z=c.enabledAttributes,z=c.attributeDivisors;$[D]=1,Z[D]===0&&(t.enableVertexAttribArray(D),Z[D]=1),z[D]!==W&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,W),z[D]=W)}function C(){const D=c.newAttributes,W=c.enabledAttributes;for(let $=0,Z=W.length;$<Z;$++)W[$]!==D[$]&&(t.disableVertexAttribArray($),W[$]=0)}function A(D,W,$,Z,z,V,H){H===!0?t.vertexAttribIPointer(D,W,$,z,V):t.vertexAttribPointer(D,W,$,Z,z,V)}function P(D,W,$,Z){if(i.isWebGL2===!1&&(D.isInstancedMesh||Z.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();const z=Z.attributes,V=$.getAttributes(),H=W.defaultAttributeValues;for(const I in V){const G=V[I];if(G.location>=0){let ge=z[I];if(ge===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(ge=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(ge=D.instanceColor)),ge!==void 0){const xe=ge.normalized,Me=ge.itemSize,Ae=n.get(ge);if(Ae===void 0)continue;const Ce=Ae.buffer,Ne=Ae.type,Ue=Ae.bytesPerElement,Ve=i.isWebGL2===!0&&(Ne===t.INT||Ne===t.UNSIGNED_INT||ge.gpuType===bv);if(ge.isInterleavedBufferAttribute){const be=ge.data,L=be.stride,ae=ge.offset;if(be.isInstancedInterleavedBuffer){for(let Y=0;Y<G.locationSize;Y++)M(G.location+Y,be.meshPerAttribute);D.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Y=0;Y<G.locationSize;Y++)S(G.location+Y);t.bindBuffer(t.ARRAY_BUFFER,Ce);for(let Y=0;Y<G.locationSize;Y++)A(G.location+Y,Me/G.locationSize,Ne,xe,L*Ue,(ae+Me/G.locationSize*Y)*Ue,Ve)}else{if(ge.isInstancedBufferAttribute){for(let be=0;be<G.locationSize;be++)M(G.location+be,ge.meshPerAttribute);D.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let be=0;be<G.locationSize;be++)S(G.location+be);t.bindBuffer(t.ARRAY_BUFFER,Ce);for(let be=0;be<G.locationSize;be++)A(G.location+be,Me/G.locationSize,Ne,xe,Me*Ue,Me/G.locationSize*be*Ue,Ve)}}else if(H!==void 0){const xe=H[I];if(xe!==void 0)switch(xe.length){case 2:t.vertexAttrib2fv(G.location,xe);break;case 3:t.vertexAttrib3fv(G.location,xe);break;case 4:t.vertexAttrib4fv(G.location,xe);break;default:t.vertexAttrib1fv(G.location,xe)}}}}C()}function w(){j();for(const D in a){const W=a[D];for(const $ in W){const Z=W[$];for(const z in Z)v(Z[z].object),delete Z[z];delete W[$]}delete a[D]}}function T(D){if(a[D.id]===void 0)return;const W=a[D.id];for(const $ in W){const Z=W[$];for(const z in Z)v(Z[z].object),delete Z[z];delete W[$]}delete a[D.id]}function O(D){for(const W in a){const $=a[W];if($[D.id]===void 0)continue;const Z=$[D.id];for(const z in Z)v(Z[z].object),delete Z[z];delete $[D.id]}}function j(){Q(),u=!0,c!==l&&(c=l,p(c.object))}function Q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:j,resetDefaultState:Q,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:O,initAttributes:g,enableAttribute:S,disableUnusedAttributes:C}}function I2(t,e,n,i){const r=i.isWebGL2;let s;function o(c){s=c}function a(c,u){t.drawArrays(s,c,u),n.update(u,s,1)}function l(c,u,f){if(f===0)return;let d,p;if(r)d=t,p="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](s,c,u,f),n.update(u,s,f)}this.setMode=o,this.render=a,this.renderInstances=l}function k2(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext";let a=n.precision!==void 0?n.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),u=n.logarithmicDepthBuffer===!0,f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),y=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),h=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,S=o||e.has("OES_texture_float"),M=g&&S,C=o?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:m,maxVaryings:h,maxFragmentUniforms:x,vertexTextures:g,floatFragmentTextures:S,floatVertexTextures:M,maxSamples:C}}function O2(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new $i,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=u(f,d,0)},this.setState=function(f,d,p){const v=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,h=t.get(f);if(!r||v===null||v.length===0||s&&!m)s?u(null):c();else{const x=s?0:i,g=x*4;let S=h.clippingState||null;l.value=S,S=u(v,d,g,p);for(let M=0;M!==g;++M)S[M]=n[M];h.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,v){const y=f!==null?f.length:0;let m=null;if(y!==0){if(m=l.value,v!==!0||m===null){const h=p+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let g=0,S=p;g!==y;++g,S+=4)o.copy(f[g]).applyMatrix4(x,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function F2(t){let e=new WeakMap;function n(o,a){return a===Gh?o.mapping=Js:a===Vh&&(o.mapping=Qs),o}function i(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===Gh||a===Vh)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new JS(l.height/2);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class qv extends Xv{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Ds=4,Sm=[.125,.215,.35,.446,.526,.582],Lr=20,Du=new qv,Mm=new Ye;let Uu=null,Iu=0,ku=0;const Rr=(1+Math.sqrt(5))/2,_s=1/Rr,Em=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,Rr,_s),new U(0,Rr,-_s),new U(_s,0,Rr),new U(-_s,0,Rr),new U(Rr,_s,0),new U(-Rr,_s,0)];class wm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Uu=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uu,Iu,ku),e.scissorTest=!1,fl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uu=this._renderer.getRenderTarget(),Iu=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel();const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:pa,format:ti,colorSpace:ki,depthBuffer:!1},r=Tm(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tm(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z2(s)),this._blurMaterial=B2(s,e,n)}return r}_compileMaterial(e){const n=new se(this._lodPlanes[0],e);this._renderer.compile(n,Du)}_sceneToCubeUV(e,n,i,r){const a=new Cn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Mm),u.toneMapping=hr,u.autoClear=!1;const p=new Pr({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),v=new se(new me,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(Mm),y=!0);for(let h=0;h<6;h++){const x=h%3;x===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):x===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const g=this._cubeSize;fl(r,x*g,h>2?g:0,g,g),u.setRenderTarget(r),y&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Js||e.mapping===Qs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Am());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;fl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Du)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Em[(r-1)%Em.length];this._blur(e,r-1,r,s,o)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new se(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Lr-1),y=s/v,m=isFinite(s)?1+Math.floor(u*y):Lr;m>Lr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Lr}`);const h=[];let x=0;for(let A=0;A<Lr;++A){const P=A/y,w=Math.exp(-P*P/2);h.push(w),A===0?x+=w:A<m&&(x+=2*w)}for(let A=0;A<h.length;A++)h[A]=h[A]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:g}=this;d.dTheta.value=v,d.mipInt.value=g-i;const S=this._sizeLods[r],M=3*S*(r>g-Ds?r-g+Ds:0),C=4*(this._cubeSize-S);fl(n,M,C,3*S,2*S),l.setRenderTarget(n),l.render(f,Du)}}function z2(t){const e=[],n=[],i=[];let r=t;const s=t-Ds+1+Sm.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Ds?l=Sm[o-t+Ds-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,v=6,y=3,m=2,h=1,x=new Float32Array(y*v*p),g=new Float32Array(m*v*p),S=new Float32Array(h*v*p);for(let C=0;C<p;C++){const A=C%3*2/3-1,P=C>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];x.set(w,y*v*C),g.set(d,m*v*C);const T=[C,C,C,C,C,C];S.set(T,h*v*C)}const M=new Dn;M.setAttribute("position",new ri(x,y)),M.setAttribute("uv",new ri(g,m)),M.setAttribute("faceIndex",new ri(S,h)),e.push(M),r>Ds&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Tm(t,e,n){const i=new Xr(t,e,n);return i.texture.mapping=Pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fl(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function B2(t,e,n){const i=new Float32Array(Lr),r=new U(0,1,0);return new $r({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ef(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Am(){return new $r({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ef(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Cm(){return new $r({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function ef(){return`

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
	`}function H2(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Gh||l===Vh,u=l===Js||l===Qs;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return n===null&&(n=new wm(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{const f=a.image;if(c&&f&&f.height>0||u&&f&&r(f)){n===null&&(n=new wm(t));const d=c?n.fromEquirectangular(a):n.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function G2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?n("EXT_color_buffer_float"):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){const r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function V2(t,e,n,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);for(const v in d.morphAttributes){const y=d.morphAttributes[v];for(let m=0,h=y.length;m<h;m++)e.remove(y[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(f){const d=f.attributes;for(const v in d)e.update(d[v],t.ARRAY_BUFFER);const p=f.morphAttributes;for(const v in p){const y=p[v];for(let m=0,h=y.length;m<h;m++)e.update(y[m],t.ARRAY_BUFFER)}}function c(f){const d=[],p=f.index,v=f.attributes.position;let y=0;if(p!==null){const x=p.array;y=p.version;for(let g=0,S=x.length;g<S;g+=3){const M=x[g+0],C=x[g+1],A=x[g+2];d.push(M,C,C,A,A,M)}}else if(v!==void 0){const x=v.array;y=v.version;for(let g=0,S=x.length/3-1;g<S;g+=3){const M=g+0,C=g+1,A=g+2;d.push(M,C,C,A,A,M)}}else return;const m=new(Ov(d)?Wv:Vv)(d,1);m.version=y;const h=s.get(f);h&&e.remove(h),s.set(f,m)}function u(f){const d=s.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function W2(t,e,n,i){const r=i.isWebGL2;let s;function o(d){s=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function u(d,p){t.drawElements(s,p,a,d*l),n.update(p,s,1)}function f(d,p,v){if(v===0)return;let y,m;if(r)y=t,m="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[m](s,p,a,d*l,v),n.update(p,s,v)}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=f}function j2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function X2(t,e){return t[0]-e[0]}function Y2(t,e){return Math.abs(e[1])-Math.abs(t[1])}function $2(t,e,n){const i={},r=new Float32Array(8),s=new WeakMap,o=new xt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,f){const d=c.morphTargetInfluences;if(e.isWebGL2===!0){const v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=v!==void 0?v.length:0;let m=s.get(u);if(m===void 0||m.count!==y){let W=function(){Q.dispose(),s.delete(u),u.removeEventListener("dispose",W)};var p=W;m!==void 0&&m.texture.dispose();const g=u.morphAttributes.position!==void 0,S=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],P=u.morphAttributes.color||[];let w=0;g===!0&&(w=1),S===!0&&(w=2),M===!0&&(w=3);let T=u.attributes.position.count*w,O=1;T>e.maxTextureSize&&(O=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const j=new Float32Array(T*O*4*y),Q=new Bv(j,T,O,y);Q.type=tr,Q.needsUpdate=!0;const D=w*4;for(let $=0;$<y;$++){const Z=C[$],z=A[$],V=P[$],H=T*O*4*$;for(let I=0;I<Z.count;I++){const G=I*D;g===!0&&(o.fromBufferAttribute(Z,I),j[H+G+0]=o.x,j[H+G+1]=o.y,j[H+G+2]=o.z,j[H+G+3]=0),S===!0&&(o.fromBufferAttribute(z,I),j[H+G+4]=o.x,j[H+G+5]=o.y,j[H+G+6]=o.z,j[H+G+7]=0),M===!0&&(o.fromBufferAttribute(V,I),j[H+G+8]=o.x,j[H+G+9]=o.y,j[H+G+10]=o.z,j[H+G+11]=V.itemSize===4?o.w:1)}}m={count:y,texture:Q,size:new pe(T,O)},s.set(u,m),u.addEventListener("dispose",W)}let h=0;for(let g=0;g<d.length;g++)h+=d[g];const x=u.morphTargetsRelative?1:1-h;f.getUniforms().setValue(t,"morphTargetBaseInfluence",x),f.getUniforms().setValue(t,"morphTargetInfluences",d),f.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),f.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}else{const v=d===void 0?0:d.length;let y=i[u.id];if(y===void 0||y.length!==v){y=[];for(let S=0;S<v;S++)y[S]=[S,0];i[u.id]=y}for(let S=0;S<v;S++){const M=y[S];M[0]=S,M[1]=d[S]}y.sort(Y2);for(let S=0;S<8;S++)S<v&&y[S][1]?(a[S][0]=y[S][0],a[S][1]=y[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(X2);const m=u.morphAttributes.position,h=u.morphAttributes.normal;let x=0;for(let S=0;S<8;S++){const M=a[S],C=M[0],A=M[1];C!==Number.MAX_SAFE_INTEGER&&A?(m&&u.getAttribute("morphTarget"+S)!==m[C]&&u.setAttribute("morphTarget"+S,m[C]),h&&u.getAttribute("morphNormal"+S)!==h[C]&&u.setAttribute("morphNormal"+S,h[C]),r[S]=A,x+=A):(m&&u.hasAttribute("morphTarget"+S)===!0&&u.deleteAttribute("morphTarget"+S),h&&u.hasAttribute("morphNormal"+S)===!0&&u.deleteAttribute("morphNormal"+S),r[S]=0)}const g=u.morphTargetsRelative?1:1-x;f.getUniforms().setValue(t,"morphTargetBaseInfluence",g),f.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:l}}function q2(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}const Kv=new Mn,Zv=new Bv,Jv=new IS,Qv=new Yv,Rm=[],bm=[],Pm=new Float32Array(16),Lm=new Float32Array(9),Nm=new Float32Array(4);function oo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Rm[r];if(s===void 0&&(s=new Float32Array(r),Rm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Bt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ht(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Uc(t,e){let n=bm[e];n===void 0&&(n=new Int32Array(e),bm[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function K2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Z2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2fv(this.addr,e),Ht(n,e)}}function J2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Bt(n,e))return;t.uniform3fv(this.addr,e),Ht(n,e)}}function Q2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4fv(this.addr,e),Ht(n,e)}}function ew(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ht(n,e)}else{if(Bt(n,i))return;Nm.set(i),t.uniformMatrix2fv(this.addr,!1,Nm),Ht(n,i)}}function tw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ht(n,e)}else{if(Bt(n,i))return;Lm.set(i),t.uniformMatrix3fv(this.addr,!1,Lm),Ht(n,i)}}function nw(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ht(n,e)}else{if(Bt(n,i))return;Pm.set(i),t.uniformMatrix4fv(this.addr,!1,Pm),Ht(n,i)}}function iw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function rw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2iv(this.addr,e),Ht(n,e)}}function sw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Bt(n,e))return;t.uniform3iv(this.addr,e),Ht(n,e)}}function ow(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4iv(this.addr,e),Ht(n,e)}}function aw(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function lw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2uiv(this.addr,e),Ht(n,e)}}function cw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Bt(n,e))return;t.uniform3uiv(this.addr,e),Ht(n,e)}}function uw(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4uiv(this.addr,e),Ht(n,e)}}function hw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2D(e||Kv,r)}function dw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Jv,r)}function fw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Qv,r)}function pw(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Zv,r)}function mw(t){switch(t){case 5126:return K2;case 35664:return Z2;case 35665:return J2;case 35666:return Q2;case 35674:return ew;case 35675:return tw;case 35676:return nw;case 5124:case 35670:return iw;case 35667:case 35671:return rw;case 35668:case 35672:return sw;case 35669:case 35673:return ow;case 5125:return aw;case 36294:return lw;case 36295:return cw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return dw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return pw}}function gw(t,e){t.uniform1fv(this.addr,e)}function vw(t,e){const n=oo(e,this.size,2);t.uniform2fv(this.addr,n)}function xw(t,e){const n=oo(e,this.size,3);t.uniform3fv(this.addr,n)}function _w(t,e){const n=oo(e,this.size,4);t.uniform4fv(this.addr,n)}function yw(t,e){const n=oo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Sw(t,e){const n=oo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Mw(t,e){const n=oo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Ew(t,e){t.uniform1iv(this.addr,e)}function ww(t,e){t.uniform2iv(this.addr,e)}function Tw(t,e){t.uniform3iv(this.addr,e)}function Aw(t,e){t.uniform4iv(this.addr,e)}function Cw(t,e){t.uniform1uiv(this.addr,e)}function Rw(t,e){t.uniform2uiv(this.addr,e)}function bw(t,e){t.uniform3uiv(this.addr,e)}function Pw(t,e){t.uniform4uiv(this.addr,e)}function Lw(t,e,n){const i=this.cache,r=e.length,s=Uc(n,r);Bt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||Kv,s[o])}function Nw(t,e,n){const i=this.cache,r=e.length,s=Uc(n,r);Bt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Jv,s[o])}function Dw(t,e,n){const i=this.cache,r=e.length,s=Uc(n,r);Bt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||Qv,s[o])}function Uw(t,e,n){const i=this.cache,r=e.length,s=Uc(n,r);Bt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Zv,s[o])}function Iw(t){switch(t){case 5126:return gw;case 35664:return vw;case 35665:return xw;case 35666:return _w;case 35674:return yw;case 35675:return Sw;case 35676:return Mw;case 5124:case 35670:return Ew;case 35667:case 35671:return ww;case 35668:case 35672:return Tw;case 35669:case 35673:return Aw;case 5125:return Cw;case 36294:return Rw;case 36295:return bw;case 36296:return Pw;case 35678:case 36198:case 36298:case 36306:case 35682:return Lw;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return Dw;case 36289:case 36303:case 36311:case 36292:return Uw}}class kw{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.setValue=mw(n.type)}}class Ow{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.size=n.size,this.setValue=Iw(n.type)}}class Fw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Ou=/(\w+)(\])?(\[|\.)?/g;function Dm(t,e){t.seq.push(e),t.map[e.id]=e}function zw(t,e,n){const i=t.name,r=i.length;for(Ou.lastIndex=0;;){const s=Ou.exec(i),o=Ou.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Dm(n,c===void 0?new kw(a,t,e):new Ow(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new Fw(a),Dm(n,f)),n=f}}}class Nl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);zw(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Um(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Bw=37297;let Hw=0;function Gw(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function Vw(t){const e=ct.getPrimaries(ct.workingColorSpace),n=ct.getPrimaries(t);let i;switch(e===n?i="":e===ac&&n===oc?i="LinearDisplayP3ToLinearSRGB":e===oc&&n===ac&&(i="LinearSRGBToLinearDisplayP3"),t){case ki:case Lc:return[i,"LinearTransferOETF"];case Lt:case Kd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function Im(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+Gw(t.getShaderSource(e),o)}else return r}function Ww(t,e){const n=Vw(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function jw(t,e){let n;switch(e){case W1:n="Linear";break;case j1:n="Reinhard";break;case X1:n="OptimizedCineon";break;case Cv:n="ACESFilmic";break;case Y1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Xw(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Po).join(`
`)}function Yw(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function $w(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Po(t){return t!==""}function km(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Om(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(t){return t.replace(qw,Zw)}const Kw=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Zw(t,e){let n=Je[e];if(n===void 0){const i=Kw.get(e);if(i!==void 0)n=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Yh(n)}const Jw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fm(t){return t.replace(Jw,Qw)}function Qw(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zm(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function eT(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===wv?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Tv?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function tT(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Js:case Qs:e="ENVMAP_TYPE_CUBE";break;case Pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nT(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Qs:e="ENVMAP_MODE_REFRACTION";break}return e}function iT(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Av:e="ENVMAP_BLENDING_MULTIPLY";break;case G1:e="ENVMAP_BLENDING_MIX";break;case V1:e="ENVMAP_BLENDING_ADD";break}return e}function rT(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function sT(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=eT(n),c=tT(n),u=nT(n),f=iT(n),d=rT(n),p=n.isWebGL2?"":Xw(n),v=Yw(s),y=r.createProgram();let m,h,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Po).join(`
`),m.length>0&&(m+=`
`),h=[p,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Po).join(`
`),h.length>0&&(h+=`
`)):(m=[zm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),h=[p,zm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hr?"#define TONE_MAPPING":"",n.toneMapping!==hr?Je.tonemapping_pars_fragment:"",n.toneMapping!==hr?jw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Ww("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Po).join(`
`)),o=Yh(o),o=km(o,n),o=Om(o,n),a=Yh(a),a=km(a,n),a=Om(a,n),o=Fm(o),a=Fm(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===im?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===im?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const g=x+m+o,S=x+h+a,M=Um(r,r.VERTEX_SHADER,g),C=Um(r,r.FRAGMENT_SHADER,S);r.attachShader(y,M),r.attachShader(y,C),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(O){if(t.debug.checkShaderErrors){const j=r.getProgramInfoLog(y).trim(),Q=r.getShaderInfoLog(M).trim(),D=r.getShaderInfoLog(C).trim();let W=!0,$=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(W=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,M,C);else{const Z=Im(r,M,"vertex"),z=Im(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+Z+`
`+z)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Q===""||D==="")&&($=!1);$&&(O.diagnostics={runnable:W,programLog:j,vertexShader:{log:Q,prefix:m},fragmentShader:{log:D,prefix:h}})}r.deleteShader(M),r.deleteShader(C),P=new Nl(r,y),w=$w(r,y)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(y,Bw)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hw++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=C,this}let oT=0;class aT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new lT(e),n.set(e,i)),i}}class lT{constructor(e){this.id=oT++,this.code=e,this.usedTimes=0}}function cT(t,e,n,i,r,s,o){const a=new Hv,l=new aT,c=[],u=r.isWebGL2,f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return w===0?"uv":`uv${w}`}function m(w,T,O,j,Q){const D=j.fog,W=Q.geometry,$=w.isMeshStandardMaterial?j.environment:null,Z=(w.isMeshStandardMaterial?n:e).get(w.envMap||$),z=Z&&Z.mapping===Pc?Z.image.height:null,V=v[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const H=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,I=H!==void 0?H.length:0;let G=0;W.morphAttributes.position!==void 0&&(G=1),W.morphAttributes.normal!==void 0&&(G=2),W.morphAttributes.color!==void 0&&(G=3);let ge,xe,Me,Ae;if(V){const mt=ui[V];ge=mt.vertexShader,xe=mt.fragmentShader}else ge=w.vertexShader,xe=w.fragmentShader,l.update(w),Me=l.getVertexShaderID(w),Ae=l.getFragmentShaderID(w);const Ce=t.getRenderTarget(),Ne=Q.isInstancedMesh===!0,Ue=!!w.map,Ve=!!w.matcap,be=!!Z,L=!!w.aoMap,ae=!!w.lightMap,Y=!!w.bumpMap,le=!!w.normalMap,ie=!!w.displacementMap,Pe=!!w.emissiveMap,_e=!!w.metalnessMap,Ee=!!w.roughnessMap,Oe=w.anisotropy>0,We=w.clearcoat>0,ot=w.iridescence>0,b=w.sheen>0,E=w.transmission>0,F=Oe&&!!w.anisotropyMap,re=We&&!!w.clearcoatMap,ee=We&&!!w.clearcoatNormalMap,ne=We&&!!w.clearcoatRoughnessMap,ye=ot&&!!w.iridescenceMap,oe=ot&&!!w.iridescenceThicknessMap,de=b&&!!w.sheenColorMap,N=b&&!!w.sheenRoughnessMap,he=!!w.specularMap,te=!!w.specularColorMap,Be=!!w.specularIntensityMap,De=E&&!!w.transmissionMap,ze=E&&!!w.thicknessMap,Le=!!w.gradientMap,Te=!!w.alphaMap,Qe=w.alphaTest>0,k=!!w.alphaHash,ve=!!w.extensions,ce=!!W.attributes.uv1,J=!!W.attributes.uv2,fe=!!W.attributes.uv3;let Ie=hr;return w.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(Ie=t.toneMapping),{isWebGL2:u,shaderID:V,shaderType:w.type,shaderName:w.name,vertexShader:ge,fragmentShader:xe,defines:w.defines,customVertexShaderID:Me,customFragmentShaderID:Ae,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,instancing:Ne,instancingColor:Ne&&Q.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ce===null?t.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:ki,map:Ue,matcap:Ve,envMap:be,envMapMode:be&&Z.mapping,envMapCubeUVHeight:z,aoMap:L,lightMap:ae,bumpMap:Y,normalMap:le,displacementMap:d&&ie,emissiveMap:Pe,normalMapObjectSpace:le&&w.normalMapType===oS,normalMapTangentSpace:le&&w.normalMapType===kv,metalnessMap:_e,roughnessMap:Ee,anisotropy:Oe,anisotropyMap:F,clearcoat:We,clearcoatMap:re,clearcoatNormalMap:ee,clearcoatRoughnessMap:ne,iridescence:ot,iridescenceMap:ye,iridescenceThicknessMap:oe,sheen:b,sheenColorMap:de,sheenRoughnessMap:N,specularMap:he,specularColorMap:te,specularIntensityMap:Be,transmission:E,transmissionMap:De,thicknessMap:ze,gradientMap:Le,opaque:w.transparent===!1&&w.blending===Gs,alphaMap:Te,alphaTest:Qe,alphaHash:k,combine:w.combine,mapUv:Ue&&y(w.map.channel),aoMapUv:L&&y(w.aoMap.channel),lightMapUv:ae&&y(w.lightMap.channel),bumpMapUv:Y&&y(w.bumpMap.channel),normalMapUv:le&&y(w.normalMap.channel),displacementMapUv:ie&&y(w.displacementMap.channel),emissiveMapUv:Pe&&y(w.emissiveMap.channel),metalnessMapUv:_e&&y(w.metalnessMap.channel),roughnessMapUv:Ee&&y(w.roughnessMap.channel),anisotropyMapUv:F&&y(w.anisotropyMap.channel),clearcoatMapUv:re&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:N&&y(w.sheenRoughnessMap.channel),specularMapUv:he&&y(w.specularMap.channel),specularColorMapUv:te&&y(w.specularColorMap.channel),specularIntensityMapUv:Be&&y(w.specularIntensityMap.channel),transmissionMapUv:De&&y(w.transmissionMap.channel),thicknessMapUv:ze&&y(w.thicknessMap.channel),alphaMapUv:Te&&y(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(le||Oe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,vertexUv1s:ce,vertexUv2s:J,vertexUv3s:fe,pointsUvs:Q.isPoints===!0&&!!W.attributes.uv&&(Ue||Te),fog:!!D,useFog:w.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:Q.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:G,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&O.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ie,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Ue&&w.map.isVideoTexture===!0&&ct.getTransfer(w.map.colorSpace)===ft,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===di,flipSided:w.side===Sn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:ve&&w.extensions.derivatives===!0,extensionFragDepth:ve&&w.extensions.fragDepth===!0,extensionDrawBuffers:ve&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:ve&&w.extensions.shaderTextureLOD===!0,rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function h(w){const T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(const O in w.defines)T.push(O),T.push(w.defines[O]);return w.isRawShaderMaterial===!1&&(x(T,w),g(T,w),T.push(t.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function x(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function g(w,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),w.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),w.push(a.mask)}function S(w){const T=v[w.type];let O;if(T){const j=ui[T];O=$S.clone(j.uniforms)}else O=w.uniforms;return O}function M(w,T){let O;for(let j=0,Q=c.length;j<Q;j++){const D=c[j];if(D.cacheKey===T){O=D,++O.usedTimes;break}}return O===void 0&&(O=new sT(t,T,w,s),c.push(O)),O}function C(w){if(--w.usedTimes===0){const T=c.indexOf(w);c[T]=c[c.length-1],c.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:S,acquireProgram:M,releaseProgram:C,releaseShaderCache:A,programs:c,dispose:P}}function uT(){let t=new WeakMap;function e(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function n(s){t.delete(s)}function i(s,o,a){t.get(s)[o]=a}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function hT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Bm(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Hm(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f,d,p,v,y,m){let h=t[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:v,renderOrder:f.renderOrder,z:y,group:m},t[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=v,h.renderOrder=f.renderOrder,h.z=y,h.group=m),e++,h}function a(f,d,p,v,y,m){const h=o(f,d,p,v,y,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):n.push(h)}function l(f,d,p,v,y,m){const h=o(f,d,p,v,y,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):n.unshift(h)}function c(f,d){n.length>1&&n.sort(f||hT),i.length>1&&i.sort(d||Bm),r.length>1&&r.sort(d||Bm)}function u(){for(let f=e,d=t.length;f<d;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function dT(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Hm,t.set(i,[o])):r>=s.length?(o=new Hm,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function fT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new U,color:new Ye};break;case"SpotLight":n={position:new U,direction:new U,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=n,n}}}function pT(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let mT=0;function gT(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function vT(t,e){const n=new fT,i=pT(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new U);const s=new U,o=new Ct,a=new Ct;function l(u,f){let d=0,p=0,v=0;for(let j=0;j<9;j++)r.probe[j].set(0,0,0);let y=0,m=0,h=0,x=0,g=0,S=0,M=0,C=0,A=0,P=0,w=0;u.sort(gT);const T=f===!0?Math.PI:1;for(let j=0,Q=u.length;j<Q;j++){const D=u[j],W=D.color,$=D.intensity,Z=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=W.r*$*T,p+=W.g*$*T,v+=W.b*$*T;else if(D.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(D.sh.coefficients[V],$);w++}else if(D.isDirectionalLight){const V=n.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity*T),D.castShadow){const H=D.shadow,I=i.get(D);I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,r.directionalShadow[y]=I,r.directionalShadowMap[y]=z,r.directionalShadowMatrix[y]=D.shadow.matrix,S++}r.directional[y]=V,y++}else if(D.isSpotLight){const V=n.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(W).multiplyScalar($*T),V.distance=Z,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,r.spot[h]=V;const H=D.shadow;if(D.map&&(r.spotLightMap[A]=D.map,A++,H.updateMatrices(D),D.castShadow&&P++),r.spotLightMatrix[h]=H.matrix,D.castShadow){const I=i.get(D);I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,r.spotShadow[h]=I,r.spotShadowMap[h]=z,C++}h++}else if(D.isRectAreaLight){const V=n.get(D);V.color.copy(W).multiplyScalar($),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),r.rectArea[x]=V,x++}else if(D.isPointLight){const V=n.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity*T),V.distance=D.distance,V.decay=D.decay,D.castShadow){const H=D.shadow,I=i.get(D);I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,I.shadowCameraNear=H.camera.near,I.shadowCameraFar=H.camera.far,r.pointShadow[m]=I,r.pointShadowMap[m]=z,r.pointShadowMatrix[m]=D.shadow.matrix,M++}r.point[m]=V,m++}else if(D.isHemisphereLight){const V=n.get(D);V.skyColor.copy(D.color).multiplyScalar($*T),V.groundColor.copy(D.groundColor).multiplyScalar($*T),r.hemi[g]=V,g++}}x>0&&(e.isWebGL2||t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Se.LTC_FLOAT_1,r.rectAreaLTC2=Se.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Se.LTC_HALF_1,r.rectAreaLTC2=Se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=v;const O=r.hash;(O.directionalLength!==y||O.pointLength!==m||O.spotLength!==h||O.rectAreaLength!==x||O.hemiLength!==g||O.numDirectionalShadows!==S||O.numPointShadows!==M||O.numSpotShadows!==C||O.numSpotMaps!==A||O.numLightProbes!==w)&&(r.directional.length=y,r.spot.length=h,r.rectArea.length=x,r.point.length=m,r.hemi.length=g,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=M,r.pointShadowMap.length=M,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=M,r.spotLightMatrix.length=C+A-P,r.spotLightMap.length=A,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=w,O.directionalLength=y,O.pointLength=m,O.spotLength=h,O.rectAreaLength=x,O.hemiLength=g,O.numDirectionalShadows=S,O.numPointShadows=M,O.numSpotShadows=C,O.numSpotMaps=A,O.numLightProbes=w,r.version=mT++)}function c(u,f){let d=0,p=0,v=0,y=0,m=0;const h=f.matrixWorldInverse;for(let x=0,g=u.length;x<g;x++){const S=u[x];if(S.isDirectionalLight){const M=r.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(h),d++}else if(S.isSpotLight){const M=r.spot[v];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(h),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(h),v++}else if(S.isRectAreaLight){const M=r.rectArea[y];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(h),a.identity(),o.copy(S.matrixWorld),o.premultiply(h),a.extractRotation(o),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){const M=r.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){const M=r.hemi[m];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(h),m++}}}return{setup:l,setupView:c,state:r}}function Gm(t,e){const n=new vT(t,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){n.setup(i,f)}function c(f){n.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xT(t,e){let n=new WeakMap;function i(s,o=0){const a=n.get(s);let l;return a===void 0?(l=new Gm(t,e),n.set(s,[l])):o>=a.length?(l=new Gm(t,e),a.push(l)):l=a[o],l}function r(){n=new WeakMap}return{get:i,dispose:r}}class _T extends so{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yT extends so{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ST=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MT=`uniform sampler2D shadow_pass;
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
}`;function ET(t,e,n){let i=new Qd;const r=new pe,s=new pe,o=new xt,a=new _T({depthPacking:sS}),l=new yT,c={},u=n.maxTextureSize,f={[mr]:Sn,[Sn]:mr,[di]:di},d=new $r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:ST,fragmentShader:MT}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new Dn;v.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new se(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wv;let h=this.type;this.render=function(M,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const P=t.getRenderTarget(),w=t.getActiveCubeFace(),T=t.getActiveMipmapLevel(),O=t.state;O.setBlending(ur),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const j=h!==Ti&&this.type===Ti,Q=h===Ti&&this.type!==Ti;for(let D=0,W=M.length;D<W;D++){const $=M[D],Z=$.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);const z=Z.getFrameExtents();if(r.multiply(z),s.copy(Z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/z.x),r.x=s.x*z.x,Z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/z.y),r.y=s.y*z.y,Z.mapSize.y=s.y)),Z.map===null||j===!0||Q===!0){const H=this.type!==Ti?{minFilter:un,magFilter:un}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Xr(r.x,r.y,H),Z.map.texture.name=$.name+".shadowMap",Z.camera.updateProjectionMatrix()}t.setRenderTarget(Z.map),t.clear();const V=Z.getViewportCount();for(let H=0;H<V;H++){const I=Z.getViewport(H);o.set(s.x*I.x,s.y*I.y,s.x*I.z,s.y*I.w),O.viewport(o),Z.updateMatrices($,H),i=Z.getFrustum(),S(C,A,Z.camera,$,this.type)}Z.isPointLightShadow!==!0&&this.type===Ti&&x(Z,A),Z.needsUpdate=!1}h=this.type,m.needsUpdate=!1,t.setRenderTarget(P,w,T)};function x(M,C){const A=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Xr(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(C,null,A,d,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(C,null,A,p,y,null)}function g(M,C,A,P){let w=null;const T=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)w=T;else if(w=A.isPointLight===!0?l:a,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const O=w.uuid,j=C.uuid;let Q=c[O];Q===void 0&&(Q={},c[O]=Q);let D=Q[j];D===void 0&&(D=w.clone(),Q[j]=D),w=D}if(w.visible=C.visible,w.wireframe=C.wireframe,P===Ti?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:f[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const O=t.properties.get(w);O.light=A}return w}function S(M,C,A,P,w){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Ti)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);const j=e.update(M),Q=M.material;if(Array.isArray(Q)){const D=j.groups;for(let W=0,$=D.length;W<$;W++){const Z=D[W],z=Q[Z.materialIndex];if(z&&z.visible){const V=g(M,z,P,w);t.renderBufferDirect(A,null,j,V,M,Z)}}}else if(Q.visible){const D=g(M,Q,P,w);t.renderBufferDirect(A,null,j,D,M,null)}}const O=M.children;for(let j=0,Q=O.length;j<Q;j++)S(O[j],C,A,P,w)}}function wT(t,e,n){const i=n.isWebGL2;function r(){let k=!1;const ve=new xt;let ce=null;const J=new xt(0,0,0,0);return{setMask:function(fe){ce!==fe&&!k&&(t.colorMask(fe,fe,fe,fe),ce=fe)},setLocked:function(fe){k=fe},setClear:function(fe,Ie,Ze,mt,pn){pn===!0&&(fe*=mt,Ie*=mt,Ze*=mt),ve.set(fe,Ie,Ze,mt),J.equals(ve)===!1&&(t.clearColor(fe,Ie,Ze,mt),J.copy(ve))},reset:function(){k=!1,ce=null,J.set(-1,0,0,0)}}}function s(){let k=!1,ve=null,ce=null,J=null;return{setTest:function(fe){fe?Ue(t.DEPTH_TEST):Ve(t.DEPTH_TEST)},setMask:function(fe){ve!==fe&&!k&&(t.depthMask(fe),ve=fe)},setFunc:function(fe){if(ce!==fe){switch(fe){case I1:t.depthFunc(t.NEVER);break;case k1:t.depthFunc(t.ALWAYS);break;case O1:t.depthFunc(t.LESS);break;case rc:t.depthFunc(t.LEQUAL);break;case F1:t.depthFunc(t.EQUAL);break;case z1:t.depthFunc(t.GEQUAL);break;case B1:t.depthFunc(t.GREATER);break;case H1:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ce=fe}},setLocked:function(fe){k=fe},setClear:function(fe){J!==fe&&(t.clearDepth(fe),J=fe)},reset:function(){k=!1,ve=null,ce=null,J=null}}}function o(){let k=!1,ve=null,ce=null,J=null,fe=null,Ie=null,Ze=null,mt=null,pn=null;return{setTest:function(at){k||(at?Ue(t.STENCIL_TEST):Ve(t.STENCIL_TEST))},setMask:function(at){ve!==at&&!k&&(t.stencilMask(at),ve=at)},setFunc:function(at,Dt,Un){(ce!==at||J!==Dt||fe!==Un)&&(t.stencilFunc(at,Dt,Un),ce=at,J=Dt,fe=Un)},setOp:function(at,Dt,Un){(Ie!==at||Ze!==Dt||mt!==Un)&&(t.stencilOp(at,Dt,Un),Ie=at,Ze=Dt,mt=Un)},setLocked:function(at){k=at},setClear:function(at){pn!==at&&(t.clearStencil(at),pn=at)},reset:function(){k=!1,ve=null,ce=null,J=null,fe=null,Ie=null,Ze=null,mt=null,pn=null}}}const a=new r,l=new s,c=new o,u=new WeakMap,f=new WeakMap;let d={},p={},v=new WeakMap,y=[],m=null,h=!1,x=null,g=null,S=null,M=null,C=null,A=null,P=null,w=new Ye(0,0,0),T=0,O=!1,j=null,Q=null,D=null,W=null,$=null;const Z=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,V=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=V>=2);let I=null,G={};const ge=t.getParameter(t.SCISSOR_BOX),xe=t.getParameter(t.VIEWPORT),Me=new xt().fromArray(ge),Ae=new xt().fromArray(xe);function Ce(k,ve,ce,J){const fe=new Uint8Array(4),Ie=t.createTexture();t.bindTexture(k,Ie),t.texParameteri(k,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(k,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ze=0;Ze<ce;Ze++)i&&(k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY)?t.texImage3D(ve,0,t.RGBA,1,1,J,0,t.RGBA,t.UNSIGNED_BYTE,fe):t.texImage2D(ve+Ze,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,fe);return Ie}const Ne={};Ne[t.TEXTURE_2D]=Ce(t.TEXTURE_2D,t.TEXTURE_2D,1),Ne[t.TEXTURE_CUBE_MAP]=Ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ne[t.TEXTURE_2D_ARRAY]=Ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ne[t.TEXTURE_3D]=Ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ue(t.DEPTH_TEST),l.setFunc(rc),_e(!1),Ee(Ep),Ue(t.CULL_FACE),ie(ur);function Ue(k){d[k]!==!0&&(t.enable(k),d[k]=!0)}function Ve(k){d[k]!==!1&&(t.disable(k),d[k]=!1)}function be(k,ve){return p[k]!==ve?(t.bindFramebuffer(k,ve),p[k]=ve,i&&(k===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=ve),k===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=ve)),!0):!1}function L(k,ve){let ce=y,J=!1;if(k)if(ce=v.get(ve),ce===void 0&&(ce=[],v.set(ve,ce)),k.isWebGLMultipleRenderTargets){const fe=k.texture;if(ce.length!==fe.length||ce[0]!==t.COLOR_ATTACHMENT0){for(let Ie=0,Ze=fe.length;Ie<Ze;Ie++)ce[Ie]=t.COLOR_ATTACHMENT0+Ie;ce.length=fe.length,J=!0}}else ce[0]!==t.COLOR_ATTACHMENT0&&(ce[0]=t.COLOR_ATTACHMENT0,J=!0);else ce[0]!==t.BACK&&(ce[0]=t.BACK,J=!0);J&&(n.isWebGL2?t.drawBuffers(ce):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ce))}function ae(k){return m!==k?(t.useProgram(k),m=k,!0):!1}const Y={[br]:t.FUNC_ADD,[y1]:t.FUNC_SUBTRACT,[S1]:t.FUNC_REVERSE_SUBTRACT};if(i)Y[Cp]=t.MIN,Y[Rp]=t.MAX;else{const k=e.get("EXT_blend_minmax");k!==null&&(Y[Cp]=k.MIN_EXT,Y[Rp]=k.MAX_EXT)}const le={[M1]:t.ZERO,[E1]:t.ONE,[w1]:t.SRC_COLOR,[Bh]:t.SRC_ALPHA,[P1]:t.SRC_ALPHA_SATURATE,[R1]:t.DST_COLOR,[A1]:t.DST_ALPHA,[T1]:t.ONE_MINUS_SRC_COLOR,[Hh]:t.ONE_MINUS_SRC_ALPHA,[b1]:t.ONE_MINUS_DST_COLOR,[C1]:t.ONE_MINUS_DST_ALPHA,[L1]:t.CONSTANT_COLOR,[N1]:t.ONE_MINUS_CONSTANT_COLOR,[D1]:t.CONSTANT_ALPHA,[U1]:t.ONE_MINUS_CONSTANT_ALPHA};function ie(k,ve,ce,J,fe,Ie,Ze,mt,pn,at){if(k===ur){h===!0&&(Ve(t.BLEND),h=!1);return}if(h===!1&&(Ue(t.BLEND),h=!0),k!==_1){if(k!==x||at!==O){if((g!==br||C!==br)&&(t.blendEquation(t.FUNC_ADD),g=br,C=br),at)switch(k){case Gs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case wp:t.blendFunc(t.ONE,t.ONE);break;case Tp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ap:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Gs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case wp:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Tp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ap:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,M=null,A=null,P=null,w.set(0,0,0),T=0,x=k,O=at}return}fe=fe||ve,Ie=Ie||ce,Ze=Ze||J,(ve!==g||fe!==C)&&(t.blendEquationSeparate(Y[ve],Y[fe]),g=ve,C=fe),(ce!==S||J!==M||Ie!==A||Ze!==P)&&(t.blendFuncSeparate(le[ce],le[J],le[Ie],le[Ze]),S=ce,M=J,A=Ie,P=Ze),(mt.equals(w)===!1||pn!==T)&&(t.blendColor(mt.r,mt.g,mt.b,pn),w.copy(mt),T=pn),x=k,O=!1}function Pe(k,ve){k.side===di?Ve(t.CULL_FACE):Ue(t.CULL_FACE);let ce=k.side===Sn;ve&&(ce=!ce),_e(ce),k.blending===Gs&&k.transparent===!1?ie(ur):ie(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),a.setMask(k.colorWrite);const J=k.stencilWrite;c.setTest(J),J&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),We(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Ue(t.SAMPLE_ALPHA_TO_COVERAGE):Ve(t.SAMPLE_ALPHA_TO_COVERAGE)}function _e(k){j!==k&&(k?t.frontFace(t.CW):t.frontFace(t.CCW),j=k)}function Ee(k){k!==v1?(Ue(t.CULL_FACE),k!==Q&&(k===Ep?t.cullFace(t.BACK):k===x1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ve(t.CULL_FACE),Q=k}function Oe(k){k!==D&&(z&&t.lineWidth(k),D=k)}function We(k,ve,ce){k?(Ue(t.POLYGON_OFFSET_FILL),(W!==ve||$!==ce)&&(t.polygonOffset(ve,ce),W=ve,$=ce)):Ve(t.POLYGON_OFFSET_FILL)}function ot(k){k?Ue(t.SCISSOR_TEST):Ve(t.SCISSOR_TEST)}function b(k){k===void 0&&(k=t.TEXTURE0+Z-1),I!==k&&(t.activeTexture(k),I=k)}function E(k,ve,ce){ce===void 0&&(I===null?ce=t.TEXTURE0+Z-1:ce=I);let J=G[ce];J===void 0&&(J={type:void 0,texture:void 0},G[ce]=J),(J.type!==k||J.texture!==ve)&&(I!==ce&&(t.activeTexture(ce),I=ce),t.bindTexture(k,ve||Ne[k]),J.type=k,J.texture=ve)}function F(){const k=G[I];k!==void 0&&k.type!==void 0&&(t.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function re(){try{t.compressedTexImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{t.compressedTexImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{t.texSubImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{t.texSubImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function N(){try{t.texStorage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{t.texStorage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{t.texImage2D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{t.texImage3D.apply(t,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(k){Me.equals(k)===!1&&(t.scissor(k.x,k.y,k.z,k.w),Me.copy(k))}function ze(k){Ae.equals(k)===!1&&(t.viewport(k.x,k.y,k.z,k.w),Ae.copy(k))}function Le(k,ve){let ce=f.get(ve);ce===void 0&&(ce=new WeakMap,f.set(ve,ce));let J=ce.get(k);J===void 0&&(J=t.getUniformBlockIndex(ve,k.name),ce.set(k,J))}function Te(k,ve){const J=f.get(ve).get(k);u.get(ve)!==J&&(t.uniformBlockBinding(ve,J,k.__bindingPointIndex),u.set(ve,J))}function Qe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},I=null,G={},p={},v=new WeakMap,y=[],m=null,h=!1,x=null,g=null,S=null,M=null,C=null,A=null,P=null,w=new Ye(0,0,0),T=0,O=!1,j=null,Q=null,D=null,W=null,$=null,Me.set(0,0,t.canvas.width,t.canvas.height),Ae.set(0,0,t.canvas.width,t.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ue,disable:Ve,bindFramebuffer:be,drawBuffers:L,useProgram:ae,setBlending:ie,setMaterial:Pe,setFlipSided:_e,setCullFace:Ee,setLineWidth:Oe,setPolygonOffset:We,setScissorTest:ot,activeTexture:b,bindTexture:E,unbindTexture:F,compressedTexImage2D:re,compressedTexImage3D:ee,texImage2D:te,texImage3D:Be,updateUBOMapping:Le,uniformBlockBinding:Te,texStorage2D:N,texStorage3D:he,texSubImage2D:ne,texSubImage3D:ye,compressedTexSubImage2D:oe,compressedTexSubImage3D:de,scissor:De,viewport:ze,reset:Qe}}function TT(t,e,n,i,r,s,o){const a=r.isWebGL2,l=r.maxTextures,c=r.maxCubemapSize,u=r.maxTextureSize,f=r.maxSamples,d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new WeakMap;let y;const m=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,E){return h?new OffscreenCanvas(b,E):uc("canvas")}function g(b,E,F,re){let ee=1;if((b.width>re||b.height>re)&&(ee=re/Math.max(b.width,b.height)),ee<1||E===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){const ne=E?cc:Math.floor,ye=ne(ee*b.width),oe=ne(ee*b.height);y===void 0&&(y=x(ye,oe));const de=F?x(ye,oe):y;return de.width=ye,de.height=oe,de.getContext("2d").drawImage(b,0,0,ye,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+ye+"x"+oe+")."),de}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function S(b){return Xh(b.width)&&Xh(b.height)}function M(b){return a?!1:b.wrapS!==ei||b.wrapT!==ei||b.minFilter!==un&&b.minFilter!==zn}function C(b,E){return b.generateMipmaps&&E&&b.minFilter!==un&&b.minFilter!==zn}function A(b){t.generateMipmap(b)}function P(b,E,F,re,ee=!1){if(a===!1)return E;if(b!==null){if(t[b]!==void 0)return t[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ne=E;if(E===t.RED&&(F===t.FLOAT&&(ne=t.R32F),F===t.HALF_FLOAT&&(ne=t.R16F),F===t.UNSIGNED_BYTE&&(ne=t.R8)),E===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(ne=t.R8UI),F===t.UNSIGNED_SHORT&&(ne=t.R16UI),F===t.UNSIGNED_INT&&(ne=t.R32UI),F===t.BYTE&&(ne=t.R8I),F===t.SHORT&&(ne=t.R16I),F===t.INT&&(ne=t.R32I)),E===t.RG&&(F===t.FLOAT&&(ne=t.RG32F),F===t.HALF_FLOAT&&(ne=t.RG16F),F===t.UNSIGNED_BYTE&&(ne=t.RG8)),E===t.RGBA){const ye=ee?sc:ct.getTransfer(re);F===t.FLOAT&&(ne=t.RGBA32F),F===t.HALF_FLOAT&&(ne=t.RGBA16F),F===t.UNSIGNED_BYTE&&(ne=ye===ft?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT_4_4_4_4&&(ne=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(ne=t.RGB5_A1)}return(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function w(b,E,F){return C(b,F)===!0||b.isFramebufferTexture&&b.minFilter!==un&&b.minFilter!==zn?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function T(b){return b===un||b===bp||b===uu?t.NEAREST:t.LINEAR}function O(b){const E=b.target;E.removeEventListener("dispose",O),Q(E),E.isVideoTexture&&v.delete(E)}function j(b){const E=b.target;E.removeEventListener("dispose",j),W(E)}function Q(b){const E=i.get(b);if(E.__webglInit===void 0)return;const F=b.source,re=m.get(F);if(re){const ee=re[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&D(b),Object.keys(re).length===0&&m.delete(F)}i.remove(b)}function D(b){const E=i.get(b);t.deleteTexture(E.__webglTexture);const F=b.source,re=m.get(F);delete re[E.__cacheKey],o.memory.textures--}function W(b){const E=b.texture,F=i.get(b),re=i.get(E);if(re.__webglTexture!==void 0&&(t.deleteTexture(re.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(F.__webglFramebuffer[ee]))for(let ne=0;ne<F.__webglFramebuffer[ee].length;ne++)t.deleteFramebuffer(F.__webglFramebuffer[ee][ne]);else t.deleteFramebuffer(F.__webglFramebuffer[ee]);F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer[ee])}else{if(Array.isArray(F.__webglFramebuffer))for(let ee=0;ee<F.__webglFramebuffer.length;ee++)t.deleteFramebuffer(F.__webglFramebuffer[ee]);else t.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&t.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let ee=0;ee<F.__webglColorRenderbuffer.length;ee++)F.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(F.__webglColorRenderbuffer[ee]);F.__webglDepthRenderbuffer&&t.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let ee=0,ne=E.length;ee<ne;ee++){const ye=i.get(E[ee]);ye.__webglTexture&&(t.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(E[ee])}i.remove(E),i.remove(b)}let $=0;function Z(){$=0}function z(){const b=$;return b>=l&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+l),$+=1,b}function V(b){const E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function H(b,E){const F=i.get(b);if(b.isVideoTexture&&We(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){const re=b.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(F,b,E);return}}n.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+E)}function I(b,E){const F=i.get(b);if(b.version>0&&F.__version!==b.version){Ue(F,b,E);return}n.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+E)}function G(b,E){const F=i.get(b);if(b.version>0&&F.__version!==b.version){Ue(F,b,E);return}n.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+E)}function ge(b,E){const F=i.get(b);if(b.version>0&&F.__version!==b.version){Ve(F,b,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+E)}const xe={[oi]:t.REPEAT,[ei]:t.CLAMP_TO_EDGE,[Wh]:t.MIRRORED_REPEAT},Me={[un]:t.NEAREST,[bp]:t.NEAREST_MIPMAP_NEAREST,[uu]:t.NEAREST_MIPMAP_LINEAR,[zn]:t.LINEAR,[$1]:t.LINEAR_MIPMAP_NEAREST,[fa]:t.LINEAR_MIPMAP_LINEAR},Ae={[aS]:t.NEVER,[pS]:t.ALWAYS,[lS]:t.LESS,[uS]:t.LEQUAL,[cS]:t.EQUAL,[fS]:t.GEQUAL,[hS]:t.GREATER,[dS]:t.NOTEQUAL};function Ce(b,E,F){if(F?(t.texParameteri(b,t.TEXTURE_WRAP_S,xe[E.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,xe[E.wrapT]),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,xe[E.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,Me[E.magFilter]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,Me[E.minFilter])):(t.texParameteri(b,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(b,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(E.wrapS!==ei||E.wrapT!==ei)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(b,t.TEXTURE_MAG_FILTER,T(E.magFilter)),t.texParameteri(b,t.TEXTURE_MIN_FILTER,T(E.minFilter)),E.minFilter!==un&&E.minFilter!==zn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,Ae[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const re=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===un||E.minFilter!==uu&&E.minFilter!==fa||E.type===tr&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===pa&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(t.texParameterf(b,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function Ne(b,E){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",O));const re=E.source;let ee=m.get(re);ee===void 0&&(ee={},m.set(re,ee));const ne=V(E);if(ne!==b.__cacheKey){ee[ne]===void 0&&(ee[ne]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ee[ne].usedTimes++;const ye=ee[b.__cacheKey];ye!==void 0&&(ee[b.__cacheKey].usedTimes--,ye.usedTimes===0&&D(E)),b.__cacheKey=ne,b.__webglTexture=ee[ne].texture}return F}function Ue(b,E,F){let re=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=t.TEXTURE_3D);const ee=Ne(b,E),ne=E.source;n.bindTexture(re,b.__webglTexture,t.TEXTURE0+F);const ye=i.get(ne);if(ne.version!==ye.__version||ee===!0){n.activeTexture(t.TEXTURE0+F);const oe=ct.getPrimaries(ct.workingColorSpace),de=E.colorSpace===Bn?null:ct.getPrimaries(E.colorSpace),N=E.colorSpace===Bn||oe===de?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);const he=M(E)&&S(E.image)===!1;let te=g(E.image,he,!1,u);te=ot(E,te);const Be=S(te)||a,De=s.convert(E.format,E.colorSpace);let ze=s.convert(E.type),Le=P(E.internalFormat,De,ze,E.colorSpace,E.isVideoTexture);Ce(re,E,Be);let Te;const Qe=E.mipmaps,k=a&&E.isVideoTexture!==!0,ve=ye.__version===void 0||ee===!0,ce=w(E,te,Be);if(E.isDepthTexture)Le=t.DEPTH_COMPONENT,a?E.type===tr?Le=t.DEPTH_COMPONENT32F:E.type===er?Le=t.DEPTH_COMPONENT24:E.type===Fr?Le=t.DEPTH24_STENCIL8:Le=t.DEPTH_COMPONENT16:E.type===tr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===zr&&Le===t.DEPTH_COMPONENT&&E.type!==qd&&E.type!==er&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=er,ze=s.convert(E.type)),E.format===eo&&Le===t.DEPTH_COMPONENT&&(Le=t.DEPTH_STENCIL,E.type!==Fr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Fr,ze=s.convert(E.type))),ve&&(k?n.texStorage2D(t.TEXTURE_2D,1,Le,te.width,te.height):n.texImage2D(t.TEXTURE_2D,0,Le,te.width,te.height,0,De,ze,null));else if(E.isDataTexture)if(Qe.length>0&&Be){k&&ve&&n.texStorage2D(t.TEXTURE_2D,ce,Le,Qe[0].width,Qe[0].height);for(let J=0,fe=Qe.length;J<fe;J++)Te=Qe[J],k?n.texSubImage2D(t.TEXTURE_2D,J,0,0,Te.width,Te.height,De,ze,Te.data):n.texImage2D(t.TEXTURE_2D,J,Le,Te.width,Te.height,0,De,ze,Te.data);E.generateMipmaps=!1}else k?(ve&&n.texStorage2D(t.TEXTURE_2D,ce,Le,te.width,te.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,te.width,te.height,De,ze,te.data)):n.texImage2D(t.TEXTURE_2D,0,Le,te.width,te.height,0,De,ze,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,Le,Qe[0].width,Qe[0].height,te.depth);for(let J=0,fe=Qe.length;J<fe;J++)Te=Qe[J],E.format!==ti?De!==null?k?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,Te.width,Te.height,te.depth,De,Te.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,J,Le,Te.width,Te.height,te.depth,0,Te.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?n.texSubImage3D(t.TEXTURE_2D_ARRAY,J,0,0,0,Te.width,Te.height,te.depth,De,ze,Te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,J,Le,Te.width,Te.height,te.depth,0,De,ze,Te.data)}else{k&&ve&&n.texStorage2D(t.TEXTURE_2D,ce,Le,Qe[0].width,Qe[0].height);for(let J=0,fe=Qe.length;J<fe;J++)Te=Qe[J],E.format!==ti?De!==null?k?n.compressedTexSubImage2D(t.TEXTURE_2D,J,0,0,Te.width,Te.height,De,Te.data):n.compressedTexImage2D(t.TEXTURE_2D,J,Le,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?n.texSubImage2D(t.TEXTURE_2D,J,0,0,Te.width,Te.height,De,ze,Te.data):n.texImage2D(t.TEXTURE_2D,J,Le,Te.width,Te.height,0,De,ze,Te.data)}else if(E.isDataArrayTexture)k?(ve&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,Le,te.width,te.height,te.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,De,ze,te.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,Le,te.width,te.height,te.depth,0,De,ze,te.data);else if(E.isData3DTexture)k?(ve&&n.texStorage3D(t.TEXTURE_3D,ce,Le,te.width,te.height,te.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,De,ze,te.data)):n.texImage3D(t.TEXTURE_3D,0,Le,te.width,te.height,te.depth,0,De,ze,te.data);else if(E.isFramebufferTexture){if(ve)if(k)n.texStorage2D(t.TEXTURE_2D,ce,Le,te.width,te.height);else{let J=te.width,fe=te.height;for(let Ie=0;Ie<ce;Ie++)n.texImage2D(t.TEXTURE_2D,Ie,Le,J,fe,0,De,ze,null),J>>=1,fe>>=1}}else if(Qe.length>0&&Be){k&&ve&&n.texStorage2D(t.TEXTURE_2D,ce,Le,Qe[0].width,Qe[0].height);for(let J=0,fe=Qe.length;J<fe;J++)Te=Qe[J],k?n.texSubImage2D(t.TEXTURE_2D,J,0,0,De,ze,Te):n.texImage2D(t.TEXTURE_2D,J,Le,De,ze,Te);E.generateMipmaps=!1}else k?(ve&&n.texStorage2D(t.TEXTURE_2D,ce,Le,te.width,te.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,De,ze,te)):n.texImage2D(t.TEXTURE_2D,0,Le,De,ze,te);C(E,Be)&&A(re),ye.__version=ne.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function Ve(b,E,F){if(E.image.length!==6)return;const re=Ne(b,E),ee=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,b.__webglTexture,t.TEXTURE0+F);const ne=i.get(ee);if(ee.version!==ne.__version||re===!0){n.activeTexture(t.TEXTURE0+F);const ye=ct.getPrimaries(ct.workingColorSpace),oe=E.colorSpace===Bn?null:ct.getPrimaries(E.colorSpace),de=E.colorSpace===Bn||ye===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const N=E.isCompressedTexture||E.image[0].isCompressedTexture,he=E.image[0]&&E.image[0].isDataTexture,te=[];for(let J=0;J<6;J++)!N&&!he?te[J]=g(E.image[J],!1,!0,c):te[J]=he?E.image[J].image:E.image[J],te[J]=ot(E,te[J]);const Be=te[0],De=S(Be)||a,ze=s.convert(E.format,E.colorSpace),Le=s.convert(E.type),Te=P(E.internalFormat,ze,Le,E.colorSpace),Qe=a&&E.isVideoTexture!==!0,k=ne.__version===void 0||re===!0;let ve=w(E,Be,De);Ce(t.TEXTURE_CUBE_MAP,E,De);let ce;if(N){Qe&&k&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ve,Te,Be.width,Be.height);for(let J=0;J<6;J++){ce=te[J].mipmaps;for(let fe=0;fe<ce.length;fe++){const Ie=ce[fe];E.format!==ti?ze!==null?Qe?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,Ie.width,Ie.height,ze,Ie.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,Te,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,0,0,Ie.width,Ie.height,ze,Le,Ie.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe,Te,Ie.width,Ie.height,0,ze,Le,Ie.data)}}}else{ce=E.mipmaps,Qe&&k&&(ce.length>0&&ve++,n.texStorage2D(t.TEXTURE_CUBE_MAP,ve,Te,te[0].width,te[0].height));for(let J=0;J<6;J++)if(he){Qe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,te[J].width,te[J].height,ze,Le,te[J].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Te,te[J].width,te[J].height,0,ze,Le,te[J].data);for(let fe=0;fe<ce.length;fe++){const Ze=ce[fe].image[J].image;Qe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,Ze.width,Ze.height,ze,Le,Ze.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,Te,Ze.width,Ze.height,0,ze,Le,Ze.data)}}else{Qe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ze,Le,te[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Te,ze,Le,te[J]);for(let fe=0;fe<ce.length;fe++){const Ie=ce[fe];Qe?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,0,0,ze,Le,Ie.image[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe+1,Te,ze,Le,Ie.image[J])}}}C(E,De)&&A(t.TEXTURE_CUBE_MAP),ne.__version=ee.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function be(b,E,F,re,ee,ne){const ye=s.convert(F.format,F.colorSpace),oe=s.convert(F.type),de=P(F.internalFormat,ye,oe,F.colorSpace);if(!i.get(E).__hasExternalTextures){const he=Math.max(1,E.width>>ne),te=Math.max(1,E.height>>ne);ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?n.texImage3D(ee,ne,de,he,te,E.depth,0,ye,oe,null):n.texImage2D(ee,ne,de,he,te,0,ye,oe,null)}n.bindFramebuffer(t.FRAMEBUFFER,b),Oe(E)?d.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,ee,i.get(F).__webglTexture,0,Ee(E)):(ee===t.TEXTURE_2D||ee>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,ee,i.get(F).__webglTexture,ne),n.bindFramebuffer(t.FRAMEBUFFER,null)}function L(b,E,F){if(t.bindRenderbuffer(t.RENDERBUFFER,b),E.depthBuffer&&!E.stencilBuffer){let re=a===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(F||Oe(E)){const ee=E.depthTexture;ee&&ee.isDepthTexture&&(ee.type===tr?re=t.DEPTH_COMPONENT32F:ee.type===er&&(re=t.DEPTH_COMPONENT24));const ne=Ee(E);Oe(E)?d.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ne,re,E.width,E.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,re,E.width,E.height)}else t.renderbufferStorage(t.RENDERBUFFER,re,E.width,E.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,b)}else if(E.depthBuffer&&E.stencilBuffer){const re=Ee(E);F&&Oe(E)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,re,t.DEPTH24_STENCIL8,E.width,E.height):Oe(E)?d.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,re,t.DEPTH24_STENCIL8,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,b)}else{const re=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ee=0;ee<re.length;ee++){const ne=re[ee],ye=s.convert(ne.format,ne.colorSpace),oe=s.convert(ne.type),de=P(ne.internalFormat,ye,oe,ne.colorSpace),N=Ee(E);F&&Oe(E)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,N,de,E.width,E.height):Oe(E)?d.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,N,de,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,de,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ae(b,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);const re=i.get(E.depthTexture).__webglTexture,ee=Ee(E);if(E.depthTexture.format===zr)Oe(E)?d.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0);else if(E.depthTexture.format===eo)Oe(E)?d.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0,ee):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Y(b){const E=i.get(b),F=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!E.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ae(E.__webglFramebuffer,b)}else if(F){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]=t.createRenderbuffer(),L(E.__webglDepthbuffer[re],b,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=t.createRenderbuffer(),L(E.__webglDepthbuffer,b,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function le(b,E,F){const re=i.get(b);E!==void 0&&be(re.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&Y(b)}function ie(b){const E=b.texture,F=i.get(b),re=i.get(E);b.addEventListener("dispose",j),b.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=E.version,o.memory.textures++);const ee=b.isWebGLCubeRenderTarget===!0,ne=b.isWebGLMultipleRenderTargets===!0,ye=S(b)||a;if(ee){F.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(a&&E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer[oe]=[];for(let de=0;de<E.mipmaps.length;de++)F.__webglFramebuffer[oe][de]=t.createFramebuffer()}else F.__webglFramebuffer[oe]=t.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)F.__webglFramebuffer[oe]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(ne)if(r.drawBuffers){const oe=b.texture;for(let de=0,N=oe.length;de<N;de++){const he=i.get(oe[de]);he.__webglTexture===void 0&&(he.__webglTexture=t.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&Oe(b)===!1){const oe=ne?E:[E];F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let de=0;de<oe.length;de++){const N=oe[de];F.__webglColorRenderbuffer[de]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[de]);const he=s.convert(N.format,N.colorSpace),te=s.convert(N.type),Be=P(N.internalFormat,he,te,N.colorSpace,b.isXRRenderTarget===!0),De=Ee(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,De,Be,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,F.__webglColorRenderbuffer[de])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),L(F.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ee){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),Ce(t.TEXTURE_CUBE_MAP,E,ye);for(let oe=0;oe<6;oe++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let de=0;de<E.mipmaps.length;de++)be(F.__webglFramebuffer[oe][de],b,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,de);else be(F.__webglFramebuffer[oe],b,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);C(E,ye)&&A(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ne){const oe=b.texture;for(let de=0,N=oe.length;de<N;de++){const he=oe[de],te=i.get(he);n.bindTexture(t.TEXTURE_2D,te.__webglTexture),Ce(t.TEXTURE_2D,he,ye),be(F.__webglFramebuffer,b,he,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,0),C(he,ye)&&A(t.TEXTURE_2D)}n.unbindTexture()}else{let oe=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?oe=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(oe,re.__webglTexture),Ce(oe,E,ye),a&&E.mipmaps&&E.mipmaps.length>0)for(let de=0;de<E.mipmaps.length;de++)be(F.__webglFramebuffer[de],b,E,t.COLOR_ATTACHMENT0,oe,de);else be(F.__webglFramebuffer,b,E,t.COLOR_ATTACHMENT0,oe,0);C(E,ye)&&A(oe),n.unbindTexture()}b.depthBuffer&&Y(b)}function Pe(b){const E=S(b)||a,F=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let re=0,ee=F.length;re<ee;re++){const ne=F[re];if(C(ne,E)){const ye=b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,oe=i.get(ne).__webglTexture;n.bindTexture(ye,oe),A(ye),n.unbindTexture()}}}function _e(b){if(a&&b.samples>0&&Oe(b)===!1){const E=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],F=b.width,re=b.height;let ee=t.COLOR_BUFFER_BIT;const ne=[],ye=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=i.get(b),de=b.isWebGLMultipleRenderTargets===!0;if(de)for(let N=0;N<E.length;N++)n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let N=0;N<E.length;N++){ne.push(t.COLOR_ATTACHMENT0+N),b.depthBuffer&&ne.push(ye);const he=oe.__ignoreDepthValues!==void 0?oe.__ignoreDepthValues:!1;if(he===!1&&(b.depthBuffer&&(ee|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&(ee|=t.STENCIL_BUFFER_BIT)),de&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,oe.__webglColorRenderbuffer[N]),he===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[ye]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[ye])),de){const te=i.get(E[N]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,te,0)}t.blitFramebuffer(0,0,F,re,0,0,F,re,ee,t.NEAREST),p&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ne)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),de)for(let N=0;N<E.length;N++){n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,oe.__webglColorRenderbuffer[N]);const he=i.get(E[N]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.TEXTURE_2D,he,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}}function Ee(b){return Math.min(f,b.samples)}function Oe(b){const E=i.get(b);return a&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function We(b){const E=o.render.frame;v.get(b)!==E&&(v.set(b,E),b.update())}function ot(b,E){const F=b.colorSpace,re=b.format,ee=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===jh||F!==ki&&F!==Bn&&(ct.getTransfer(F)===ft?a===!1?e.has("EXT_sRGB")===!0&&re===ti?(b.format=jh,b.minFilter=zn,b.generateMipmaps=!1):E=Fv.sRGBToLinear(E):(re!==ti||ee!==dr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),E}this.allocateTextureUnit=z,this.resetTextureUnits=Z,this.setTexture2D=H,this.setTexture2DArray=I,this.setTexture3D=G,this.setTextureCube=ge,this.rebindTextures=le,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Oe}function AT(t,e,n){const i=n.isWebGL2;function r(s,o=Bn){let a;const l=ct.getTransfer(o);if(s===dr)return t.UNSIGNED_BYTE;if(s===Pv)return t.UNSIGNED_SHORT_4_4_4_4;if(s===Lv)return t.UNSIGNED_SHORT_5_5_5_1;if(s===q1)return t.BYTE;if(s===K1)return t.SHORT;if(s===qd)return t.UNSIGNED_SHORT;if(s===bv)return t.INT;if(s===er)return t.UNSIGNED_INT;if(s===tr)return t.FLOAT;if(s===pa)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Z1)return t.ALPHA;if(s===ti)return t.RGBA;if(s===J1)return t.LUMINANCE;if(s===Q1)return t.LUMINANCE_ALPHA;if(s===zr)return t.DEPTH_COMPONENT;if(s===eo)return t.DEPTH_STENCIL;if(s===jh)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===eS)return t.RED;if(s===Nv)return t.RED_INTEGER;if(s===tS)return t.RG;if(s===Dv)return t.RG_INTEGER;if(s===Uv)return t.RGBA_INTEGER;if(s===hu||s===du||s===fu||s===pu)if(l===ft)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===hu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===du)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===fu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===pu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===hu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===du)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===fu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===pu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Pp||s===Lp||s===Np||s===Dp)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Pp)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Lp)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Np)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Dp)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===nS)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Up||s===Ip)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Up)return l===ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Ip)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===kp||s===Op||s===Fp||s===zp||s===Bp||s===Hp||s===Gp||s===Vp||s===Wp||s===jp||s===Xp||s===Yp||s===$p||s===qp)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===kp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Op)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Fp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===zp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Bp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Hp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Gp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Vp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Wp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===jp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Xp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Yp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===$p)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===qp)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===mu||s===Kp||s===Zp)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===mu)return l===ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Kp)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Zp)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===iS||s===Jp||s===Qp||s===em)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===mu)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Jp)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Qp)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===em)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Fr?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:r}}class CT extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class nn extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const RT={type:"move"};class Fu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const m=n.getJointPose(y,i),h=this._getHandJoint(c,y);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(RT)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class bT extends Mn{constructor(e,n,i,r,s,o,a,l,c,u){if(u=u!==void 0?u:zr,u!==zr&&u!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===zr&&(i=er),i===void 0&&u===eo&&(i=Fr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class PT extends Jr{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,v=null;const y=n.getContextAttributes();let m=null,h=null;const x=[],g=[],S=new Cn;S.layers.enable(1),S.viewport=new xt;const M=new Cn;M.layers.enable(2),M.viewport=new xt;const C=[S,M],A=new CT;A.layers.enable(1),A.layers.enable(2);let P=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let G=x[I];return G===void 0&&(G=new Fu,x[I]=G),G.getTargetRaySpace()},this.getControllerGrip=function(I){let G=x[I];return G===void 0&&(G=new Fu,x[I]=G),G.getGripSpace()},this.getHand=function(I){let G=x[I];return G===void 0&&(G=new Fu,x[I]=G),G.getHandSpace()};function T(I){const G=g.indexOf(I.inputSource);if(G===-1)return;const ge=x[G];ge!==void 0&&(ge.update(I.inputSource,I.frame,c||o),ge.dispatchEvent({type:I.type,data:I.inputSource}))}function O(){r.removeEventListener("select",T),r.removeEventListener("selectstart",T),r.removeEventListener("selectend",T),r.removeEventListener("squeeze",T),r.removeEventListener("squeezestart",T),r.removeEventListener("squeezeend",T),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",j);for(let I=0;I<x.length;I++){const G=g[I];G!==null&&(g[I]=null,x[I].disconnect(G))}P=null,w=null,e.setRenderTarget(m),p=null,d=null,f=null,r=null,h=null,H.stop(),i.isPresenting=!1,i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){s=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(I){if(r=I,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",T),r.addEventListener("selectstart",T),r.addEventListener("selectend",T),r.addEventListener("squeeze",T),r.addEventListener("squeezestart",T),r.addEventListener("squeezeend",T),r.addEventListener("end",O),r.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await n.makeXRCompatible(),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const G={antialias:r.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,G),r.updateRenderState({baseLayer:p}),h=new Xr(p.framebufferWidth,p.framebufferHeight,{format:ti,type:dr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let G=null,ge=null,xe=null;y.depth&&(xe=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,G=y.stencil?eo:zr,ge=y.stencil?Fr:er);const Me={colorFormat:n.RGBA8,depthFormat:xe,scaleFactor:s};f=new XRWebGLBinding(r,n),d=f.createProjectionLayer(Me),r.updateRenderState({layers:[d]}),h=new Xr(d.textureWidth,d.textureHeight,{format:ti,type:dr,depthTexture:new bT(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});const Ae=e.properties.get(h);Ae.__ignoreDepthValues=d.ignoreDepthValues}h.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),H.setContext(r),H.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function j(I){for(let G=0;G<I.removed.length;G++){const ge=I.removed[G],xe=g.indexOf(ge);xe>=0&&(g[xe]=null,x[xe].disconnect(ge))}for(let G=0;G<I.added.length;G++){const ge=I.added[G];let xe=g.indexOf(ge);if(xe===-1){for(let Ae=0;Ae<x.length;Ae++)if(Ae>=g.length){g.push(ge),xe=Ae;break}else if(g[Ae]===null){g[Ae]=ge,xe=Ae;break}if(xe===-1)break}const Me=x[xe];Me&&Me.connect(ge)}}const Q=new U,D=new U;function W(I,G,ge){Q.setFromMatrixPosition(G.matrixWorld),D.setFromMatrixPosition(ge.matrixWorld);const xe=Q.distanceTo(D),Me=G.projectionMatrix.elements,Ae=ge.projectionMatrix.elements,Ce=Me[14]/(Me[10]-1),Ne=Me[14]/(Me[10]+1),Ue=(Me[9]+1)/Me[5],Ve=(Me[9]-1)/Me[5],be=(Me[8]-1)/Me[0],L=(Ae[8]+1)/Ae[0],ae=Ce*be,Y=Ce*L,le=xe/(-be+L),ie=le*-be;G.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(ie),I.translateZ(le),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert();const Pe=Ce+le,_e=Ne+le,Ee=ae-ie,Oe=Y+(xe-ie),We=Ue*Ne/_e*Pe,ot=Ve*Ne/_e*Pe;I.projectionMatrix.makePerspective(Ee,Oe,We,ot,Pe,_e),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}function $(I,G){G===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(G.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(r===null)return;A.near=M.near=S.near=I.near,A.far=M.far=S.far=I.far,(P!==A.near||w!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,w=A.far);const G=I.parent,ge=A.cameras;$(A,G);for(let xe=0;xe<ge.length;xe++)$(ge[xe],G);ge.length===2?W(A,S,M):A.projectionMatrix.copy(S.projectionMatrix),Z(I,A,G)};function Z(I,G,ge){ge===null?I.matrix.copy(G.matrixWorld):(I.matrix.copy(ge.matrixWorld),I.matrix.invert(),I.matrix.multiply(G.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(G.projectionMatrix),I.projectionMatrixInverse.copy(G.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=ma*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=I)};let z=null;function V(I,G){if(u=G.getViewerPose(c||o),v=G,u!==null){const ge=u.views;p!==null&&(e.setRenderTargetFramebuffer(h,p.framebuffer),e.setRenderTarget(h));let xe=!1;ge.length!==A.cameras.length&&(A.cameras.length=0,xe=!0);for(let Me=0;Me<ge.length;Me++){const Ae=ge[Me];let Ce=null;if(p!==null)Ce=p.getViewport(Ae);else{const Ue=f.getViewSubImage(d,Ae);Ce=Ue.viewport,Me===0&&(e.setRenderTargetTextures(h,Ue.colorTexture,d.ignoreDepthValues?void 0:Ue.depthStencilTexture),e.setRenderTarget(h))}let Ne=C[Me];Ne===void 0&&(Ne=new Cn,Ne.layers.enable(Me),Ne.viewport=new xt,C[Me]=Ne),Ne.matrix.fromArray(Ae.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ae.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Me===0&&(A.matrix.copy(Ne.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),xe===!0&&A.cameras.push(Ne)}}for(let ge=0;ge<x.length;ge++){const xe=g[ge],Me=x[ge];xe!==null&&Me!==void 0&&Me.update(xe,G,c||o)}z&&z(I,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),v=null}const H=new $v;H.setAnimationLoop(V),this.setAnimationLoop=function(I){z=I},this.dispose=function(){}}}function LT(t,e){function n(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,jv(t)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,x,g,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,S)):h.isMeshMatcapMaterial?(s(m,h),v(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),y(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,x,g):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,n(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Sn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,n(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Sn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,n(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,n(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const x=e.get(h).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap){m.lightMap.value=h.lightMap;const g=t._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=h.lightMapIntensity*g,n(h.lightMap,m.lightMapTransform)}h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,x,g){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=g*.5,h.map&&(m.map.value=h.map,n(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,m.roughnessMapTransform)),e.get(h).envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Sn&&m.clearcoatNormalScale.value.negate())),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,h){h.matcap&&(m.matcap.value=h.matcap)}function y(m,h){const x=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function NT(t,e,n,i){let r={},s={},o=[];const a=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,g){const S=g.program;i.uniformBlockBinding(x,S)}function c(x,g){let S=r[x.id];S===void 0&&(v(x),S=u(x),r[x.id]=S,x.addEventListener("dispose",m));const M=g.program;i.updateUBOMapping(x,M);const C=e.render.frame;s[x.id]!==C&&(d(x),s[x.id]=C)}function u(x){const g=f();x.__bindingPointIndex=g;const S=t.createBuffer(),M=x.__size,C=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,M,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,g,S),S}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const g=r[x.id],S=x.uniforms,M=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,g);for(let C=0,A=S.length;C<A;C++){const P=S[C];if(p(P,C,M)===!0){const w=P.__offset,T=Array.isArray(P.value)?P.value:[P.value];let O=0;for(let j=0;j<T.length;j++){const Q=T[j],D=y(Q);typeof Q=="number"?(P.__data[0]=Q,t.bufferSubData(t.UNIFORM_BUFFER,w+O,P.__data)):Q.isMatrix3?(P.__data[0]=Q.elements[0],P.__data[1]=Q.elements[1],P.__data[2]=Q.elements[2],P.__data[3]=Q.elements[0],P.__data[4]=Q.elements[3],P.__data[5]=Q.elements[4],P.__data[6]=Q.elements[5],P.__data[7]=Q.elements[0],P.__data[8]=Q.elements[6],P.__data[9]=Q.elements[7],P.__data[10]=Q.elements[8],P.__data[11]=Q.elements[0]):(Q.toArray(P.__data,O),O+=D.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,w,P.__data)}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(x,g,S){const M=x.value;if(S[g]===void 0){if(typeof M=="number")S[g]=M;else{const C=Array.isArray(M)?M:[M],A=[];for(let P=0;P<C.length;P++)A.push(C[P].clone());S[g]=A}return!0}else if(typeof M=="number"){if(S[g]!==M)return S[g]=M,!0}else{const C=Array.isArray(S[g])?S[g]:[S[g]],A=Array.isArray(M)?M:[M];for(let P=0;P<C.length;P++){const w=C[P];if(w.equals(A[P])===!1)return w.copy(A[P]),!0}}return!1}function v(x){const g=x.uniforms;let S=0;const M=16;let C=0;for(let A=0,P=g.length;A<P;A++){const w=g[A],T={boundary:0,storage:0},O=Array.isArray(w.value)?w.value:[w.value];for(let j=0,Q=O.length;j<Q;j++){const D=O[j],W=y(D);T.boundary+=W.boundary,T.storage+=W.storage}if(w.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=S,A>0){C=S%M;const j=M-C;C!==0&&j-T.boundary<0&&(S+=M-C,w.__offset=S)}S+=T.storage}return C=S%M,C>0&&(S+=M-C),x.__size=S,x.__cache={},this}function y(x){const g={boundary:0,storage:0};return typeof x=="number"?(g.boundary=4,g.storage=4):x.isVector2?(g.boundary=8,g.storage=8):x.isVector3||x.isColor?(g.boundary=16,g.storage=12):x.isVector4?(g.boundary=16,g.storage=16):x.isMatrix3?(g.boundary=48,g.storage=48):x.isMatrix4?(g.boundary=64,g.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),g}function m(x){const g=x.target;g.removeEventListener("dispose",m);const S=o.indexOf(g.__bindingPointIndex);o.splice(S,1),t.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function h(){for(const x in r)t.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class ex{constructor(e={}){const{canvas:n=PS(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;const p=new Uint32Array(4),v=new Int32Array(4);let y=null,m=null;const h=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this._useLegacyLights=!1,this.toneMapping=hr,this.toneMappingExposure=1;const g=this;let S=!1,M=0,C=0,A=null,P=-1,w=null;const T=new xt,O=new xt;let j=null;const Q=new Ye(0);let D=0,W=n.width,$=n.height,Z=1,z=null,V=null;const H=new xt(0,0,W,$),I=new xt(0,0,W,$);let G=!1;const ge=new Qd;let xe=!1,Me=!1,Ae=null;const Ce=new Ct,Ne=new pe,Ue=new U,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function be(){return A===null?Z:1}let L=i;function ae(R,B){for(let X=0;X<R.length;X++){const q=R[X],K=n.getContext(q,B);if(K!==null)return K}return null}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${$d}`),n.addEventListener("webglcontextlost",Qe,!1),n.addEventListener("webglcontextrestored",k,!1),n.addEventListener("webglcontextcreationerror",ve,!1),L===null){const B=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&B.shift(),L=ae(B,R),L===null)throw ae(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Y,le,ie,Pe,_e,Ee,Oe,We,ot,b,E,F,re,ee,ne,ye,oe,de,N,he,te,Be,De,ze;function Le(){Y=new G2(L),le=new k2(L,Y,e),Y.init(le),Be=new AT(L,Y,le),ie=new wT(L,Y,le),Pe=new j2(L),_e=new uT,Ee=new TT(L,Y,ie,_e,le,Be,Pe),Oe=new F2(g),We=new H2(g),ot=new tM(L,le),De=new U2(L,Y,ot,le),b=new V2(L,ot,Pe,De),E=new q2(L,b,ot,Pe),N=new $2(L,le,Ee),ye=new O2(_e),F=new cT(g,Oe,We,Y,le,De,ye),re=new LT(g,_e),ee=new dT,ne=new xT(Y,le),de=new D2(g,Oe,We,ie,E,d,l),oe=new ET(g,E,le),ze=new NT(L,Pe,le,ie),he=new I2(L,Y,Pe,le),te=new W2(L,Y,Pe,le),Pe.programs=F.programs,g.capabilities=le,g.extensions=Y,g.properties=_e,g.renderLists=ee,g.shadowMap=oe,g.state=ie,g.info=Pe}Le();const Te=new PT(g,L);this.xr=Te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=Y.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Y.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(W,$,!1))},this.getSize=function(R){return R.set(W,$)},this.setSize=function(R,B,X=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,$=B,n.width=Math.floor(R*Z),n.height=Math.floor(B*Z),X===!0&&(n.style.width=R+"px",n.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(W*Z,$*Z).floor()},this.setDrawingBufferSize=function(R,B,X){W=R,$=B,Z=X,n.width=Math.floor(R*X),n.height=Math.floor(B*X),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(H)},this.setViewport=function(R,B,X,q){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,B,X,q),ie.viewport(T.copy(H).multiplyScalar(Z).floor())},this.getScissor=function(R){return R.copy(I)},this.setScissor=function(R,B,X,q){R.isVector4?I.set(R.x,R.y,R.z,R.w):I.set(R,B,X,q),ie.scissor(O.copy(I).multiplyScalar(Z).floor())},this.getScissorTest=function(){return G},this.setScissorTest=function(R){ie.setScissorTest(G=R)},this.setOpaqueSort=function(R){z=R},this.setTransparentSort=function(R){V=R},this.getClearColor=function(R){return R.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor.apply(de,arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha.apply(de,arguments)},this.clear=function(R=!0,B=!0,X=!0){let q=0;if(R){let K=!1;if(A!==null){const we=A.texture.format;K=we===Uv||we===Dv||we===Nv}if(K){const we=A.texture.type,ke=we===dr||we===er||we===qd||we===Fr||we===Pv||we===Lv,He=de.getClearColor(),Ge=de.getClearAlpha(),Ke=He.r,Xe=He.g,je=He.b;ke?(p[0]=Ke,p[1]=Xe,p[2]=je,p[3]=Ge,L.clearBufferuiv(L.COLOR,0,p)):(v[0]=Ke,v[1]=Xe,v[2]=je,v[3]=Ge,L.clearBufferiv(L.COLOR,0,v))}else q|=L.COLOR_BUFFER_BIT}B&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Qe,!1),n.removeEventListener("webglcontextrestored",k,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),ee.dispose(),ne.dispose(),_e.dispose(),Oe.dispose(),We.dispose(),E.dispose(),De.dispose(),ze.dispose(),F.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",pn),Te.removeEventListener("sessionend",at),Ae&&(Ae.dispose(),Ae=null),Dt.stop()};function Qe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const R=Pe.autoReset,B=oe.enabled,X=oe.autoUpdate,q=oe.needsUpdate,K=oe.type;Le(),Pe.autoReset=R,oe.enabled=B,oe.autoUpdate=X,oe.needsUpdate=q,oe.type=K}function ve(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){const B=R.target;B.removeEventListener("dispose",ce),J(B)}function J(R){fe(R),_e.remove(R)}function fe(R){const B=_e.get(R).programs;B!==void 0&&(B.forEach(function(X){F.releaseProgram(X)}),R.isShaderMaterial&&F.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,X,q,K,we){B===null&&(B=Ve);const ke=K.isMesh&&K.matrixWorld.determinant()<0,He=gi(R,B,X,q,K);ie.setMaterial(q,ke);let Ge=X.index,Ke=1;if(q.wireframe===!0){if(Ge=b.getWireframeAttribute(X),Ge===void 0)return;Ke=2}const Xe=X.drawRange,je=X.attributes.position;let gt=Xe.start*Ke,Zt=(Xe.start+Xe.count)*Ke;we!==null&&(gt=Math.max(gt,we.start*Ke),Zt=Math.min(Zt,(we.start+we.count)*Ke)),Ge!==null?(gt=Math.max(gt,0),Zt=Math.min(Zt,Ge.count)):je!=null&&(gt=Math.max(gt,0),Zt=Math.min(Zt,je.count));const Rt=Zt-gt;if(Rt<0||Rt===1/0)return;De.setup(K,q,He,X,Ge);let En,ht=he;if(Ge!==null&&(En=ot.get(Ge),ht=te,ht.setIndex(En)),K.isMesh)q.wireframe===!0?(ie.setLineWidth(q.wireframeLinewidth*be()),ht.setMode(L.LINES)):ht.setMode(L.TRIANGLES);else if(K.isLine){let et=q.linewidth;et===void 0&&(et=1),ie.setLineWidth(et*be()),K.isLineSegments?ht.setMode(L.LINES):K.isLineLoop?ht.setMode(L.LINE_LOOP):ht.setMode(L.LINE_STRIP)}else K.isPoints?ht.setMode(L.POINTS):K.isSprite&&ht.setMode(L.TRIANGLES);if(K.isInstancedMesh)ht.renderInstances(gt,Rt,K.count);else if(X.isInstancedBufferGeometry){const et=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,co=Math.min(X.instanceCount,et);ht.renderInstances(gt,Rt,co)}else ht.render(gt,Rt)};function Ie(R,B,X){R.transparent===!0&&R.side===di&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,ao(R,B,X),R.side=mr,R.needsUpdate=!0,ao(R,B,X),R.side=di):ao(R,B,X)}this.compile=function(R,B,X=null){X===null&&(X=R),m=ne.get(X),m.init(),x.push(m),X.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),R!==X&&R.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights(g._useLegacyLights);const q=new Set;return R.traverse(function(K){const we=K.material;if(we)if(Array.isArray(we))for(let ke=0;ke<we.length;ke++){const He=we[ke];Ie(He,X,K),q.add(He)}else Ie(we,X,K),q.add(we)}),x.pop(),m=null,q},this.compileAsync=function(R,B,X=null){const q=this.compile(R,B,X);return new Promise(K=>{function we(){if(q.forEach(function(ke){_e.get(ke).currentProgram.isReady()&&q.delete(ke)}),q.size===0){K(R);return}setTimeout(we,10)}Y.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Ze=null;function mt(R){Ze&&Ze(R)}function pn(){Dt.stop()}function at(){Dt.start()}const Dt=new $v;Dt.setAnimationLoop(mt),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(R){Ze=R,Te.setAnimationLoop(R),R===null?Dt.stop():Dt.start()},Te.addEventListener("sessionstart",pn),Te.addEventListener("sessionend",at),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(B),B=Te.getCamera()),R.isScene===!0&&R.onBeforeRender(g,R,B,A),m=ne.get(R,x.length),m.init(),x.push(m),Ce.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ge.setFromProjectionMatrix(Ce),Me=this.localClippingEnabled,xe=ye.init(this.clippingPlanes,Me),y=ee.get(R,h.length),y.init(),h.push(y),Un(R,B,0,g.sortObjects),y.finish(),g.sortObjects===!0&&y.sort(z,V),this.info.render.frame++,xe===!0&&ye.beginShadows();const X=m.state.shadowsArray;if(oe.render(X,R,B),xe===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),de.render(y,R),m.setupLights(g._useLegacyLights),B.isArrayCamera){const q=B.cameras;for(let K=0,we=q.length;K<we;K++){const ke=q[K];_r(y,R,ke,ke.viewport)}}else _r(y,R,B);A!==null&&(Ee.updateMultisampleRenderTarget(A),Ee.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(g,R,B),De.resetDefaultState(),P=-1,w=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,h.pop(),h.length>0?y=h[h.length-1]:y=null};function Un(R,B,X,q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ge.intersectsSprite(R)){q&&Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ce);const ke=E.update(R),He=R.material;He.visible&&y.push(R,ke,He,X,Ue.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ge.intersectsObject(R))){const ke=E.update(R),He=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ue.copy(R.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Ue.copy(ke.boundingSphere.center)),Ue.applyMatrix4(R.matrixWorld).applyMatrix4(Ce)),Array.isArray(He)){const Ge=ke.groups;for(let Ke=0,Xe=Ge.length;Ke<Xe;Ke++){const je=Ge[Ke],gt=He[je.materialIndex];gt&&gt.visible&&y.push(R,ke,gt,X,Ue.z,je)}}else He.visible&&y.push(R,ke,He,X,Ue.z,null)}}const we=R.children;for(let ke=0,He=we.length;ke<He;ke++)Un(we[ke],B,X,q)}function _r(R,B,X,q){const K=R.opaque,we=R.transmissive,ke=R.transparent;m.setupLightsView(X),xe===!0&&ye.setGlobalState(g.clippingPlanes,X),we.length>0&&Ca(K,we,B,X),q&&ie.viewport(T.copy(q)),K.length>0&&Fi(K,B,X),we.length>0&&Fi(we,B,X),ke.length>0&&Fi(ke,B,X),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Ca(R,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;const we=le.isWebGL2;Ae===null&&(Ae=new Xr(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")?pa:dr,minFilter:fa,samples:we?4:0})),g.getDrawingBufferSize(Ne),we?Ae.setSize(Ne.x,Ne.y):Ae.setSize(cc(Ne.x),cc(Ne.y));const ke=g.getRenderTarget();g.setRenderTarget(Ae),g.getClearColor(Q),D=g.getClearAlpha(),D<1&&g.setClearColor(16777215,.5),g.clear();const He=g.toneMapping;g.toneMapping=hr,Fi(R,X,q),Ee.updateMultisampleRenderTarget(Ae),Ee.updateRenderTargetMipmap(Ae);let Ge=!1;for(let Ke=0,Xe=B.length;Ke<Xe;Ke++){const je=B[Ke],gt=je.object,Zt=je.geometry,Rt=je.material,En=je.group;if(Rt.side===di&&gt.layers.test(q.layers)){const ht=Rt.side;Rt.side=Sn,Rt.needsUpdate=!0,yr(gt,X,q,Zt,Rt,En),Rt.side=ht,Rt.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ee.updateMultisampleRenderTarget(Ae),Ee.updateRenderTargetMipmap(Ae)),g.setRenderTarget(ke),g.setClearColor(Q,D),g.toneMapping=He}function Fi(R,B,X){const q=B.isScene===!0?B.overrideMaterial:null;for(let K=0,we=R.length;K<we;K++){const ke=R[K],He=ke.object,Ge=ke.geometry,Ke=q===null?ke.material:q,Xe=ke.group;He.layers.test(X.layers)&&yr(He,B,X,Ge,Ke,Xe)}}function yr(R,B,X,q,K,we){R.onBeforeRender(g,B,X,q,K,we),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(g,B,X,q,R,we),K.transparent===!0&&K.side===di&&K.forceSinglePass===!1?(K.side=Sn,K.needsUpdate=!0,g.renderBufferDirect(X,B,q,K,R,we),K.side=mr,K.needsUpdate=!0,g.renderBufferDirect(X,B,q,K,R,we),K.side=di):g.renderBufferDirect(X,B,q,K,R,we),R.onAfterRender(g,B,X,q,K,we)}function ao(R,B,X){B.isScene!==!0&&(B=Ve);const q=_e.get(R),K=m.state.lights,we=m.state.shadowsArray,ke=K.state.version,He=F.getParameters(R,K.state,we,B,X),Ge=F.getProgramCacheKey(He);let Ke=q.programs;q.environment=R.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(R.isMeshStandardMaterial?We:Oe).get(R.envMap||q.environment),Ke===void 0&&(R.addEventListener("dispose",ce),Ke=new Map,q.programs=Ke);let Xe=Ke.get(Ge);if(Xe!==void 0){if(q.currentProgram===Xe&&q.lightsStateVersion===ke)return Kt(R,He),Xe}else He.uniforms=F.getUniforms(R),R.onBuild(X,He,g),R.onBeforeCompile(He,g),Xe=F.acquireProgram(He,Ge),Ke.set(Ge,Xe),q.uniforms=He.uniforms;const je=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(je.clippingPlanes=ye.uniform),Kt(R,He),q.needsLights=lo(R),q.lightsStateVersion=ke,q.needsLights&&(je.ambientLightColor.value=K.state.ambient,je.lightProbe.value=K.state.probe,je.directionalLights.value=K.state.directional,je.directionalLightShadows.value=K.state.directionalShadow,je.spotLights.value=K.state.spot,je.spotLightShadows.value=K.state.spotShadow,je.rectAreaLights.value=K.state.rectArea,je.ltc_1.value=K.state.rectAreaLTC1,je.ltc_2.value=K.state.rectAreaLTC2,je.pointLights.value=K.state.point,je.pointLightShadows.value=K.state.pointShadow,je.hemisphereLights.value=K.state.hemi,je.directionalShadowMap.value=K.state.directionalShadowMap,je.directionalShadowMatrix.value=K.state.directionalShadowMatrix,je.spotShadowMap.value=K.state.spotShadowMap,je.spotLightMatrix.value=K.state.spotLightMatrix,je.spotLightMap.value=K.state.spotLightMap,je.pointShadowMap.value=K.state.pointShadowMap,je.pointShadowMatrix.value=K.state.pointShadowMatrix),q.currentProgram=Xe,q.uniformsList=null,Xe}function Sr(R){if(R.uniformsList===null){const B=R.currentProgram.getUniforms();R.uniformsList=Nl.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Kt(R,B){const X=_e.get(R);X.outputColorSpace=B.outputColorSpace,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function gi(R,B,X,q,K){B.isScene!==!0&&(B=Ve),Ee.resetTextureUnits();const we=B.fog,ke=q.isMeshStandardMaterial?B.environment:null,He=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ki,Ge=(q.isMeshStandardMaterial?We:Oe).get(q.envMap||ke),Ke=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),je=!!X.morphAttributes.position,gt=!!X.morphAttributes.normal,Zt=!!X.morphAttributes.color;let Rt=hr;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Rt=g.toneMapping);const En=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ht=En!==void 0?En.length:0,et=_e.get(q),co=m.state.lights;if(xe===!0&&(Me===!0||R!==w)){const yt=R===w&&q.id===P;ye.setState(q,R,yt)}let _t=!1;q.version===et.__version?(et.needsLights&&et.lightsStateVersion!==co.state.version||et.outputColorSpace!==He||K.isInstancedMesh&&et.instancing===!1||!K.isInstancedMesh&&et.instancing===!0||K.isSkinnedMesh&&et.skinning===!1||!K.isSkinnedMesh&&et.skinning===!0||K.isInstancedMesh&&et.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&et.instancingColor===!1&&K.instanceColor!==null||et.envMap!==Ge||q.fog===!0&&et.fog!==we||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==ye.numPlanes||et.numIntersection!==ye.numIntersection)||et.vertexAlphas!==Ke||et.vertexTangents!==Xe||et.morphTargets!==je||et.morphNormals!==gt||et.morphColors!==Zt||et.toneMapping!==Rt||le.isWebGL2===!0&&et.morphTargetsCount!==ht)&&(_t=!0):(_t=!0,et.__version=q.version);let Fe=et.currentProgram;_t===!0&&(Fe=ao(q,B,K));let qe=!1,nt=!1,bt=!1;const st=Fe.getUniforms(),Gt=et.uniforms;if(ie.useProgram(Fe.program)&&(qe=!0,nt=!0,bt=!0),q.id!==P&&(P=q.id,nt=!0),qe||w!==R){st.setValue(L,"projectionMatrix",R.projectionMatrix),st.setValue(L,"viewMatrix",R.matrixWorldInverse);const yt=st.map.cameraPosition;yt!==void 0&&yt.setValue(L,Ue.setFromMatrixPosition(R.matrixWorld)),le.logarithmicDepthBuffer&&st.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&st.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,nt=!0,bt=!0)}if(K.isSkinnedMesh){st.setOptional(L,K,"bindMatrix"),st.setOptional(L,K,"bindMatrixInverse");const yt=K.skeleton;yt&&(le.floatVertexTextures?(yt.boneTexture===null&&yt.computeBoneTexture(),st.setValue(L,"boneTexture",yt.boneTexture,Ee),st.setValue(L,"boneTextureSize",yt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const xi=X.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0&&le.isWebGL2===!0)&&N.update(K,X,Fe),(nt||et.receiveShadow!==K.receiveShadow)&&(et.receiveShadow=K.receiveShadow,st.setValue(L,"receiveShadow",K.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Gt.envMap.value=Ge,Gt.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),nt&&(st.setValue(L,"toneMappingExposure",g.toneMappingExposure),et.needsLights&&vi(Gt,bt),we&&q.fog===!0&&re.refreshFogUniforms(Gt,we),re.refreshMaterialUniforms(Gt,q,Z,$,Ae),Nl.upload(L,Sr(et),Gt,Ee)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Nl.upload(L,Sr(et),Gt,Ee),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&st.setValue(L,"center",K.center),st.setValue(L,"modelViewMatrix",K.modelViewMatrix),st.setValue(L,"normalMatrix",K.normalMatrix),st.setValue(L,"modelMatrix",K.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const yt=q.uniformsGroups;for(let jn=0,_i=yt.length;jn<_i;jn++)if(le.isWebGL2){const uo=yt[jn];ze.update(uo,Fe),ze.bind(uo,Fe)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Fe}function vi(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function lo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,B,X){_e.get(R.texture).__webglTexture=B,_e.get(R.depthTexture).__webglTexture=X;const q=_e.get(R);q.__hasExternalTextures=!0,q.__hasExternalTextures&&(q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,B){const X=_e.get(R);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,X=0){A=R,M=B,C=X;let q=!0,K=null,we=!1,ke=!1;if(R){const Ge=_e.get(R);Ge.__useDefaultFramebuffer!==void 0?(ie.bindFramebuffer(L.FRAMEBUFFER,null),q=!1):Ge.__webglFramebuffer===void 0?Ee.setupRenderTarget(R):Ge.__hasExternalTextures&&Ee.rebindTextures(R,_e.get(R.texture).__webglTexture,_e.get(R.depthTexture).__webglTexture);const Ke=R.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(ke=!0);const Xe=_e.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?K=Xe[B][X]:K=Xe[B],we=!0):le.isWebGL2&&R.samples>0&&Ee.useMultisampledRTT(R)===!1?K=_e.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?K=Xe[X]:K=Xe,T.copy(R.viewport),O.copy(R.scissor),j=R.scissorTest}else T.copy(H).multiplyScalar(Z).floor(),O.copy(I).multiplyScalar(Z).floor(),j=G;if(ie.bindFramebuffer(L.FRAMEBUFFER,K)&&le.drawBuffers&&q&&ie.drawBuffers(R,K),ie.viewport(T),ie.scissor(O),ie.setScissorTest(j),we){const Ge=_e.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ge.__webglTexture,X)}else if(ke){const Ge=_e.get(R.texture),Ke=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ge.__webglTexture,X||0,Ke)}P=-1},this.readRenderTargetPixels=function(R,B,X,q,K,we,ke){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=_e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(He=He[ke]),He){ie.bindFramebuffer(L.FRAMEBUFFER,He);try{const Ge=R.texture,Ke=Ge.format,Xe=Ge.type;if(Ke!==ti&&Be.convert(Ke)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const je=Xe===pa&&(Y.has("EXT_color_buffer_half_float")||le.isWebGL2&&Y.has("EXT_color_buffer_float"));if(Xe!==dr&&Be.convert(Xe)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xe===tr&&(le.isWebGL2||Y.has("OES_texture_float")||Y.has("WEBGL_color_buffer_float")))&&!je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-q&&X>=0&&X<=R.height-K&&L.readPixels(B,X,q,K,Be.convert(Ke),Be.convert(Xe),we)}finally{const Ge=A!==null?_e.get(A).__webglFramebuffer:null;ie.bindFramebuffer(L.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(R,B,X=0){const q=Math.pow(2,-X),K=Math.floor(B.image.width*q),we=Math.floor(B.image.height*q);Ee.setTexture2D(B,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,R.x,R.y,K,we),ie.unbindTexture()},this.copyTextureToTexture=function(R,B,X,q=0){const K=B.image.width,we=B.image.height,ke=Be.convert(X.format),He=Be.convert(X.type);Ee.setTexture2D(X,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment),B.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,q,R.x,R.y,K,we,ke,He,B.image.data):B.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,q,R.x,R.y,B.mipmaps[0].width,B.mipmaps[0].height,ke,B.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,q,R.x,R.y,ke,He,B.image),q===0&&X.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),ie.unbindTexture()},this.copyTextureToTexture3D=function(R,B,X,q,K=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const we=R.max.x-R.min.x+1,ke=R.max.y-R.min.y+1,He=R.max.z-R.min.z+1,Ge=Be.convert(q.format),Ke=Be.convert(q.type);let Xe;if(q.isData3DTexture)Ee.setTexture3D(q,0),Xe=L.TEXTURE_3D;else if(q.isDataArrayTexture)Ee.setTexture2DArray(q,0),Xe=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,q.unpackAlignment);const je=L.getParameter(L.UNPACK_ROW_LENGTH),gt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zt=L.getParameter(L.UNPACK_SKIP_PIXELS),Rt=L.getParameter(L.UNPACK_SKIP_ROWS),En=L.getParameter(L.UNPACK_SKIP_IMAGES),ht=X.isCompressedTexture?X.mipmaps[0]:X.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,ht.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ht.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,R.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,R.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,R.min.z),X.isDataTexture||X.isData3DTexture?L.texSubImage3D(Xe,K,B.x,B.y,B.z,we,ke,He,Ge,Ke,ht.data):X.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Xe,K,B.x,B.y,B.z,we,ke,He,Ge,ht.data)):L.texSubImage3D(Xe,K,B.x,B.y,B.z,we,ke,He,Ge,Ke,ht),L.pixelStorei(L.UNPACK_ROW_LENGTH,je),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Rt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,En),K===0&&q.generateMipmaps&&L.generateMipmap(Xe),ie.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?Ee.setTextureCube(R,0):R.isData3DTexture?Ee.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ee.setTexture2DArray(R,0):Ee.setTexture2D(R,0),ie.unbindTexture()},this.resetState=function(){M=0,C=0,A=null,ie.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===Kd?"display-p3":"srgb",n.unpackColorSpace=ct.workingColorSpace===Lc?"display-p3":"srgb"}get physicallyCorrectLights(){return console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights}set physicallyCorrectLights(e){console.warn("THREE.WebGLRenderer: The property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!e}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Lt?Br:Iv}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Br?Lt:ki}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class DT extends ex{}DT.prototype.isWebGL1Renderer=!0;class jo{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=n,this.far=i}clone(){return new jo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class UT extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}}class tx extends so{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vm=new Ct,$h=new Jd,pl=new Nc,ml=new U;class IT extends Xt{constructor(e=new Dn,n=new tx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(r),pl.radius+=s,e.ray.intersectsSphere(pl)===!1)return;Vm.copy(r).invert(),$h.copy(e.ray).applyMatrix4(Vm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=d,y=p;v<y;v++){const m=c.getX(v);ml.fromBufferAttribute(f,m),Wm(ml,m,l,r,e,n,this)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,y=p;v<y;v++)ml.fromBufferAttribute(f,v),Wm(ml,v,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Wm(t,e,n,i,r,s,o){const a=$h.distanceSqToPoint(t);if(a<n){const l=new U;$h.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}class Ic extends Mn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],d=i[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new pe:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){const i=new U,r=[],s=[],o=[],a=new U,l=new Ct;for(let p=0;p<=e;p++){const v=p/e;r[p]=this.getTangentAt(v,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Ot(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(Ot(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],p*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class tf extends mi{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n){const i=n||new pe,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class kT extends tf{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function nf(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,p*=u,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const gl=new U,zu=new nf,Bu=new nf,Hu=new nf;class OT extends mi{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new U){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(gl.subVectors(r[0],r[1]).add(r[0]),c=gl);const f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(gl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=gl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),v<1e-4&&(v=y),m<1e-4&&(m=y),zu.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,v,y,m),Bu.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,v,y,m),Hu.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,v,y,m)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Bu.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Hu.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(zu.calc(l),Bu.calc(l),Hu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jm(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function FT(t,e){const n=1-t;return n*n*e}function zT(t,e){return 2*(1-t)*t*e}function BT(t,e){return t*t*e}function Xo(t,e,n,i){return FT(t,e)+zT(t,n)+BT(t,i)}function HT(t,e){const n=1-t;return n*n*n*e}function GT(t,e){const n=1-t;return 3*n*n*t*e}function VT(t,e){return 3*(1-t)*t*t*e}function WT(t,e){return t*t*t*e}function Yo(t,e,n,i,r){return HT(t,e)+GT(t,n)+VT(t,i)+WT(t,r)}class nx extends mi{constructor(e=new pe,n=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new pe){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Yo(e,r.x,s.x,o.x,a.x),Yo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jT extends mi{constructor(e=new U,n=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new U){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Yo(e,r.x,s.x,o.x,a.x),Yo(e,r.y,s.y,o.y,a.y),Yo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ix extends mi{constructor(e=new pe,n=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new pe){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new pe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class XT extends mi{constructor(e=new U,n=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new U){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new U){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rx extends mi{constructor(e=new pe,n=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new pe){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Xo(e,r.x,s.x,o.x),Xo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class YT extends mi{constructor(e=new U,n=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new U){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Xo(e,r.x,s.x,o.x),Xo(e,r.y,s.y,o.y),Xo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sx extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new pe){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(jm(a,l.x,c.x,u.x,f.x),jm(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new pe().fromArray(r))}return this}}var qh=Object.freeze({__proto__:null,ArcCurve:kT,CatmullRomCurve3:OT,CubicBezierCurve:nx,CubicBezierCurve3:jT,EllipseCurve:tf,LineCurve:ix,LineCurve3:XT,QuadraticBezierCurve:rx,QuadraticBezierCurve3:YT,SplineCurve:sx});class $T extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qh[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new qh[r.type]().fromJSON(r))}return this}}class Xm extends $T{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new ix(this.currentPoint.clone(),new pe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new rx(this.currentPoint.clone(),new pe(e,n),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,o){const a=new nx(this.currentPoint.clone(),new pe(e,n),new pe(i,r),new pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new sx(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,r,s,o),this}absarc(e,n,i,r,s,o){return this.absellipse(e,n,i,i,r,s,o),this}ellipse(e,n,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,o,a,l),this}absellipse(e,n,i,r,s,o,a,l){const c=new tf(e,n,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ga extends Dn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],d=[],p=[];let v=0;const y=[],m=i/2;let h=0;x(),o===!1&&(e>0&&g(!0),n>0&&g(!1)),this.setIndex(u),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(p,2));function x(){const S=new U,M=new U;let C=0;const A=(n-e)/i;for(let P=0;P<=s;P++){const w=[],T=P/s,O=T*(n-e)+e;for(let j=0;j<=r;j++){const Q=j/r,D=Q*l+a,W=Math.sin(D),$=Math.cos(D);M.x=O*W,M.y=-T*i+m,M.z=O*$,f.push(M.x,M.y,M.z),S.set(W,A,$).normalize(),d.push(S.x,S.y,S.z),p.push(Q,1-T),w.push(v++)}y.push(w)}for(let P=0;P<r;P++)for(let w=0;w<s;w++){const T=y[w][P],O=y[w+1][P],j=y[w+1][P+1],Q=y[w][P+1];u.push(T,O,Q),u.push(O,j,Q),C+=6}c.addGroup(h,C,0),h+=C}function g(S){const M=v,C=new pe,A=new U;let P=0;const w=S===!0?e:n,T=S===!0?1:-1;for(let j=1;j<=r;j++)f.push(0,m*T,0),d.push(0,T,0),p.push(.5,.5),v++;const O=v;for(let j=0;j<=r;j++){const D=j/r*l+a,W=Math.cos(D),$=Math.sin(D);A.x=w*$,A.y=m*T,A.z=w*W,f.push(A.x,A.y,A.z),d.push(0,T,0),C.x=W*.5+.5,C.y=$*.5*T+.5,p.push(C.x,C.y),v++}for(let j=0;j<r;j++){const Q=M+j,D=O+j;S===!0?u.push(D,D+1,Q):u.push(D+1,D,Q),P+=3}c.addGroup(h,P,S===!0?1:2),h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $o extends ga{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new $o(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rf extends Dn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(s.slice(),3)),this.setAttribute("uv",new zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const g=new U,S=new U,M=new U;for(let C=0;C<n.length;C+=3)p(n[C+0],g),p(n[C+1],S),p(n[C+2],M),l(g,S,M,x)}function l(x,g,S,M){const C=M+1,A=[];for(let P=0;P<=C;P++){A[P]=[];const w=x.clone().lerp(S,P/C),T=g.clone().lerp(S,P/C),O=C-P;for(let j=0;j<=O;j++)j===0&&P===C?A[P][j]=w:A[P][j]=w.clone().lerp(T,j/O)}for(let P=0;P<C;P++)for(let w=0;w<2*(C-P)-1;w++){const T=Math.floor(w/2);w%2===0?(d(A[P][T+1]),d(A[P+1][T]),d(A[P][T])):(d(A[P][T+1]),d(A[P+1][T+1]),d(A[P+1][T]))}}function c(x){const g=new U;for(let S=0;S<s.length;S+=3)g.x=s[S+0],g.y=s[S+1],g.z=s[S+2],g.normalize().multiplyScalar(x),s[S+0]=g.x,s[S+1]=g.y,s[S+2]=g.z}function u(){const x=new U;for(let g=0;g<s.length;g+=3){x.x=s[g+0],x.y=s[g+1],x.z=s[g+2];const S=m(x)/2/Math.PI+.5,M=h(x)/Math.PI+.5;o.push(S,1-M)}v(),f()}function f(){for(let x=0;x<o.length;x+=6){const g=o[x+0],S=o[x+2],M=o[x+4],C=Math.max(g,S,M),A=Math.min(g,S,M);C>.9&&A<.1&&(g<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function p(x,g){const S=x*3;g.x=e[S+0],g.y=e[S+1],g.z=e[S+2]}function v(){const x=new U,g=new U,S=new U,M=new U,C=new pe,A=new pe,P=new pe;for(let w=0,T=0;w<s.length;w+=9,T+=6){x.set(s[w+0],s[w+1],s[w+2]),g.set(s[w+3],s[w+4],s[w+5]),S.set(s[w+6],s[w+7],s[w+8]),C.set(o[T+0],o[T+1]),A.set(o[T+2],o[T+3]),P.set(o[T+4],o[T+5]),M.copy(x).add(g).add(S).divideScalar(3);const O=m(M);y(C,T+0,x,O),y(A,T+2,g,O),y(P,T+4,S,O)}}function y(x,g,S,M){M<0&&x.x===1&&(o[g]=x.x-1),S.x===0&&S.z===0&&(o[g]=M/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rf(e.vertices,e.indices,e.radius,e.details)}}class hc extends rf{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new hc(e.radius,e.detail)}}class Lo extends Xm{constructor(e){super(e),this.uuid=Qr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new Xm().fromJSON(r))}return this}}const qT={triangulate:function(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=ox(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,f,d,p;if(i&&(s=eA(t,e,s,n)),t.length>80*n){a=c=t[0],l=u=t[1];for(let v=n;v<r;v+=n)f=t[v],d=t[v+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);p=Math.max(c-a,u-l),p=p!==0?32767/p:0}return va(s,o,n,a,l,p,0),o}};function ox(t,e,n,i,r){let s,o;if(r===hA(t,e,n,i)>0)for(s=e;s<n;s+=i)o=Ym(s,t[s],t[s+1],o);else for(s=n-i;s>=e;s-=i)o=Ym(s,t[s],t[s+1],o);return o&&kc(o,o.next)&&(_a(o),o=o.next),o}function qr(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(kc(n,n.next)||Mt(n.prev,n,n.next)===0)){if(_a(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function va(t,e,n,i,r,s,o){if(!t)return;!o&&s&&sA(t,i,r,s);let a=t,l,c;for(;t.prev!==t.next;){if(l=t.prev,c=t.next,s?ZT(t,i,r,s):KT(t)){e.push(l.i/n|0),e.push(t.i/n|0),e.push(c.i/n|0),_a(t),t=c.next,a=c.next;continue}if(t=c,t===a){o?o===1?(t=JT(qr(t),e,n),va(t,e,n,i,r,s,2)):o===2&&QT(t,e,n,i,r,s):va(qr(t),e,n,i,r,s,1);break}}}function KT(t){const e=t.prev,n=t,i=t.next;if(Mt(e,n,i)>=0)return!1;const r=e.x,s=n.x,o=i.x,a=e.y,l=n.y,c=i.y,u=r<s?r<o?r:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c;let v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=d&&v.y>=f&&v.y<=p&&Us(r,a,s,l,o,c,v.x,v.y)&&Mt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function ZT(t,e,n,i){const r=t.prev,s=t,o=t.next;if(Mt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,v=u<f?u<d?u:d:f<d?f:d,y=a>l?a>c?a:c:l>c?l:c,m=u>f?u>d?u:d:f>d?f:d,h=Kh(p,v,e,n,i),x=Kh(y,m,e,n,i);let g=t.prevZ,S=t.nextZ;for(;g&&g.z>=h&&S&&S.z<=x;){if(g.x>=p&&g.x<=y&&g.y>=v&&g.y<=m&&g!==r&&g!==o&&Us(a,u,l,f,c,d,g.x,g.y)&&Mt(g.prev,g,g.next)>=0||(g=g.prevZ,S.x>=p&&S.x<=y&&S.y>=v&&S.y<=m&&S!==r&&S!==o&&Us(a,u,l,f,c,d,S.x,S.y)&&Mt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;g&&g.z>=h;){if(g.x>=p&&g.x<=y&&g.y>=v&&g.y<=m&&g!==r&&g!==o&&Us(a,u,l,f,c,d,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;S&&S.z<=x;){if(S.x>=p&&S.x<=y&&S.y>=v&&S.y<=m&&S!==r&&S!==o&&Us(a,u,l,f,c,d,S.x,S.y)&&Mt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function JT(t,e,n){let i=t;do{const r=i.prev,s=i.next.next;!kc(r,s)&&ax(r,i,i.next,s)&&xa(r,s)&&xa(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),_a(i),_a(i.next),i=t=s),i=i.next}while(i!==t);return qr(i)}function QT(t,e,n,i,r,s){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lA(o,a)){let l=lx(o,a);o=qr(o,o.next),l=qr(l,l.next),va(o,e,n,i,r,s,0),va(l,e,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==t)}function eA(t,e,n,i){const r=[];let s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*i,l=s<o-1?e[s+1]*i:t.length,c=ox(t,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(aA(c));for(r.sort(tA),s=0;s<r.length;s++)n=nA(r[s],n);return n}function tA(t,e){return t.x-e.x}function nA(t,e){const n=iA(t,e);if(!n)return e;const i=lx(n,t);return qr(i,i.next),qr(n,n.next)}function iA(t,e){let n=e,i=-1/0,r;const s=t.x,o=t.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){const d=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=s&&d>i&&(i=d,r=n.x<n.next.x?n:n.next,d===s))return r}n=n.next}while(n!==e);if(!r)return null;const a=r,l=r.x,c=r.y;let u=1/0,f;n=r;do s>=n.x&&n.x>=l&&s!==n.x&&Us(o<c?s:i,o,l,c,o<c?i:s,o,n.x,n.y)&&(f=Math.abs(o-n.y)/(s-n.x),xa(n,t)&&(f<u||f===u&&(n.x>r.x||n.x===r.x&&rA(r,n)))&&(r=n,u=f)),n=n.next;while(n!==a);return r}function rA(t,e){return Mt(t.prev,t,e.prev)<0&&Mt(e.next,t,t.next)<0}function sA(t,e,n,i){let r=t;do r.z===0&&(r.z=Kh(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,oA(r)}function oA(t){let e,n,i,r,s,o,a,l,c=1;do{for(n=t,t=null,s=null,o=0;n;){for(o++,i=n,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||n.z<=i.z)?(r=n,n=n.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;n=i}s.nextZ=null,c*=2}while(o>1);return t}function Kh(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function aA(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Us(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function lA(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!cA(t,e)&&(xa(t,e)&&xa(e,t)&&uA(t,e)&&(Mt(t.prev,t,e.prev)||Mt(t,e.prev,e))||kc(t,e)&&Mt(t.prev,t,t.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function kc(t,e){return t.x===e.x&&t.y===e.y}function ax(t,e,n,i){const r=xl(Mt(t,e,n)),s=xl(Mt(t,e,i)),o=xl(Mt(n,i,t)),a=xl(Mt(n,i,e));return!!(r!==s&&o!==a||r===0&&vl(t,n,e)||s===0&&vl(t,i,e)||o===0&&vl(n,t,i)||a===0&&vl(n,e,i))}function vl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function xl(t){return t>0?1:t<0?-1:0}function cA(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&ax(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function xa(t,e){return Mt(t.prev,t,t.next)<0?Mt(t,e,t.next)>=0&&Mt(t,t.prev,e)>=0:Mt(t,e,t.prev)<0||Mt(t,t.next,e)<0}function uA(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function lx(t,e){const n=new Zh(t.i,t.x,t.y),i=new Zh(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Ym(t,e,n,i){const r=new Zh(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function _a(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Zh(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hA(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}class qo{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return qo.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];$m(e),qm(i,e);let o=e.length;n.forEach($m);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,qm(i,n[l]);const a=qT.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function $m(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function qm(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Is extends Dn{constructor(e=new Lo([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new zt(r,3)),this.setAttribute("uv",new zt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1;let d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,v=n.bevelSize!==void 0?n.bevelSize:p-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const h=n.extrudePath,x=n.UVGenerator!==void 0?n.UVGenerator:dA;let g,S=!1,M,C,A,P;h&&(g=h.getSpacedPoints(u),S=!0,d=!1,M=h.computeFrenetFrames(u,!1),C=new U,A=new U,P=new U),d||(m=0,p=0,v=0,y=0);const w=a.extractPoints(c);let T=w.shape;const O=w.holes;if(!qo.isClockWise(T)){T=T.reverse();for(let L=0,ae=O.length;L<ae;L++){const Y=O[L];qo.isClockWise(Y)&&(O[L]=Y.reverse())}}const Q=qo.triangulateShape(T,O),D=T;for(let L=0,ae=O.length;L<ae;L++){const Y=O[L];T=T.concat(Y)}function W(L,ae,Y){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(ae,Y)}const $=T.length,Z=Q.length;function z(L,ae,Y){let le,ie,Pe;const _e=L.x-ae.x,Ee=L.y-ae.y,Oe=Y.x-L.x,We=Y.y-L.y,ot=_e*_e+Ee*Ee,b=_e*We-Ee*Oe;if(Math.abs(b)>Number.EPSILON){const E=Math.sqrt(ot),F=Math.sqrt(Oe*Oe+We*We),re=ae.x-Ee/E,ee=ae.y+_e/E,ne=Y.x-We/F,ye=Y.y+Oe/F,oe=((ne-re)*We-(ye-ee)*Oe)/(_e*We-Ee*Oe);le=re+_e*oe-L.x,ie=ee+Ee*oe-L.y;const de=le*le+ie*ie;if(de<=2)return new pe(le,ie);Pe=Math.sqrt(de/2)}else{let E=!1;_e>Number.EPSILON?Oe>Number.EPSILON&&(E=!0):_e<-Number.EPSILON?Oe<-Number.EPSILON&&(E=!0):Math.sign(Ee)===Math.sign(We)&&(E=!0),E?(le=-Ee,ie=_e,Pe=Math.sqrt(ot)):(le=_e,ie=Ee,Pe=Math.sqrt(ot/2))}return new pe(le/Pe,ie/Pe)}const V=[];for(let L=0,ae=D.length,Y=ae-1,le=L+1;L<ae;L++,Y++,le++)Y===ae&&(Y=0),le===ae&&(le=0),V[L]=z(D[L],D[Y],D[le]);const H=[];let I,G=V.concat();for(let L=0,ae=O.length;L<ae;L++){const Y=O[L];I=[];for(let le=0,ie=Y.length,Pe=ie-1,_e=le+1;le<ie;le++,Pe++,_e++)Pe===ie&&(Pe=0),_e===ie&&(_e=0),I[le]=z(Y[le],Y[Pe],Y[_e]);H.push(I),G=G.concat(I)}for(let L=0;L<m;L++){const ae=L/m,Y=p*Math.cos(ae*Math.PI/2),le=v*Math.sin(ae*Math.PI/2)+y;for(let ie=0,Pe=D.length;ie<Pe;ie++){const _e=W(D[ie],V[ie],le);Ce(_e.x,_e.y,-Y)}for(let ie=0,Pe=O.length;ie<Pe;ie++){const _e=O[ie];I=H[ie];for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++){const We=W(_e[Ee],I[Ee],le);Ce(We.x,We.y,-Y)}}}const ge=v+y;for(let L=0;L<$;L++){const ae=d?W(T[L],G[L],ge):T[L];S?(A.copy(M.normals[0]).multiplyScalar(ae.x),C.copy(M.binormals[0]).multiplyScalar(ae.y),P.copy(g[0]).add(A).add(C),Ce(P.x,P.y,P.z)):Ce(ae.x,ae.y,0)}for(let L=1;L<=u;L++)for(let ae=0;ae<$;ae++){const Y=d?W(T[ae],G[ae],ge):T[ae];S?(A.copy(M.normals[L]).multiplyScalar(Y.x),C.copy(M.binormals[L]).multiplyScalar(Y.y),P.copy(g[L]).add(A).add(C),Ce(P.x,P.y,P.z)):Ce(Y.x,Y.y,f/u*L)}for(let L=m-1;L>=0;L--){const ae=L/m,Y=p*Math.cos(ae*Math.PI/2),le=v*Math.sin(ae*Math.PI/2)+y;for(let ie=0,Pe=D.length;ie<Pe;ie++){const _e=W(D[ie],V[ie],le);Ce(_e.x,_e.y,f+Y)}for(let ie=0,Pe=O.length;ie<Pe;ie++){const _e=O[ie];I=H[ie];for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++){const We=W(_e[Ee],I[Ee],le);S?Ce(We.x,We.y+g[u-1].y,g[u-1].x+Y):Ce(We.x,We.y,f+Y)}}}xe(),Me();function xe(){const L=r.length/3;if(d){let ae=0,Y=$*ae;for(let le=0;le<Z;le++){const ie=Q[le];Ne(ie[2]+Y,ie[1]+Y,ie[0]+Y)}ae=u+m*2,Y=$*ae;for(let le=0;le<Z;le++){const ie=Q[le];Ne(ie[0]+Y,ie[1]+Y,ie[2]+Y)}}else{for(let ae=0;ae<Z;ae++){const Y=Q[ae];Ne(Y[2],Y[1],Y[0])}for(let ae=0;ae<Z;ae++){const Y=Q[ae];Ne(Y[0]+$*u,Y[1]+$*u,Y[2]+$*u)}}i.addGroup(L,r.length/3-L,0)}function Me(){const L=r.length/3;let ae=0;Ae(D,ae),ae+=D.length;for(let Y=0,le=O.length;Y<le;Y++){const ie=O[Y];Ae(ie,ae),ae+=ie.length}i.addGroup(L,r.length/3-L,1)}function Ae(L,ae){let Y=L.length;for(;--Y>=0;){const le=Y;let ie=Y-1;ie<0&&(ie=L.length-1);for(let Pe=0,_e=u+m*2;Pe<_e;Pe++){const Ee=$*Pe,Oe=$*(Pe+1),We=ae+le+Ee,ot=ae+ie+Ee,b=ae+ie+Oe,E=ae+le+Oe;Ue(We,ot,b,E)}}}function Ce(L,ae,Y){l.push(L),l.push(ae),l.push(Y)}function Ne(L,ae,Y){Ve(L),Ve(ae),Ve(Y);const le=r.length/3,ie=x.generateTopUV(i,r,le-3,le-2,le-1);be(ie[0]),be(ie[1]),be(ie[2])}function Ue(L,ae,Y,le){Ve(L),Ve(ae),Ve(le),Ve(ae),Ve(Y),Ve(le);const ie=r.length/3,Pe=x.generateSideWallUV(i,r,ie-6,ie-3,ie-2,ie-1);be(Pe[0]),be(Pe[1]),be(Pe[3]),be(Pe[1]),be(Pe[2]),be(Pe[3])}function Ve(L){r.push(l[L*3+0]),r.push(l[L*3+1]),r.push(l[L*3+2])}function be(L){s.push(L.x),s.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return fA(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=n[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new qh[r.type]().fromJSON(r)),new Is(i,e.options)}}const dA={generateTopUV:function(t,e,n,i,r){const s=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new pe(s,o),new pe(a,l),new pe(c,u)]},generateSideWallUV:function(t,e,n,i,r,s){const o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[r*3],p=e[r*3+1],v=e[r*3+2],y=e[s*3],m=e[s*3+1],h=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-f),new pe(d,1-v),new pe(y,1-h)]:[new pe(a,1-l),new pe(u,1-f),new pe(p,1-v),new pe(m,1-h)]}};function fA(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class sf extends Dn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new U,d=new U,p=[],v=[],y=[],m=[];for(let h=0;h<=i;h++){const x=[],g=h/i;let S=0;h===0&&o===0?S=.5/n:h===i&&l===Math.PI&&(S=-.5/n);for(let M=0;M<=n;M++){const C=M/n;f.x=-e*Math.cos(r+C*s)*Math.sin(o+g*a),f.y=e*Math.cos(o+g*a),f.z=e*Math.sin(r+C*s)*Math.sin(o+g*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(C+S,1-g),x.push(c++)}u.push(x)}for(let h=0;h<i;h++)for(let x=0;x<n;x++){const g=u[h][x+1],S=u[h][x],M=u[h+1][x],C=u[h+1][x+1];(h!==0||o>0)&&p.push(g,S,C),(h!==i-1||l<Math.PI)&&p.push(S,M,C)}this.setIndex(p),this.setAttribute("position",new zt(v,3)),this.setAttribute("normal",new zt(y,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $e extends so{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kv,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Km extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class of extends Xt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}}class pA extends of{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const Gu=new Ct,Zm=new U,Jm=new U;class cx{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qd,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;Zm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zm),Jm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Jm),n.updateMatrixWorld(),Gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Qm=new Ct,To=new U,Vu=new U;class mA extends cx{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,n=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),To.setFromMatrixPosition(e.matrixWorld),i.position.copy(To),Vu.copy(i.position),Vu.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Vu),i.updateMatrixWorld(),r.makeTranslation(-To.x,-To.y,-To.z),Qm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qm)}}class gA extends of{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new mA}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class vA extends cx{constructor(){super(new qv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xA extends of{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new vA}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _A{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=e0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=e0();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function e0(){return(typeof performance>"u"?Date:performance).now()}class t0{constructor(e=1,n=0,i=0){return this.radius=e,this.phi=n,this.theta=i,this}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ot(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$d}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$d);const n0={type:"change"},Wu={type:"start"},i0={type:"end"},_l=new Jd,r0=new $i,yA=Math.cos(70*bS.DEG2RAD);class SA extends Jr{constructor(e,n){super(),this.object=e,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(N){N.addEventListener("keydown",E),this._domElementKeyEvents=N},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",E),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(n0),i.update(),s=r.NONE},this.update=function(){const N=new U,he=new Yr().setFromUnitVectors(e.up,new U(0,1,0)),te=he.clone().invert(),Be=new U,De=new Yr,ze=new U,Le=2*Math.PI;return function(Qe=null){const k=i.object.position;N.copy(k).sub(i.target),N.applyQuaternion(he),a.setFromVector3(N),i.autoRotate&&s===r.NONE&&O(w(Qe)),i.enableDamping?(a.theta+=l.theta*i.dampingFactor,a.phi+=l.phi*i.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let ve=i.minAzimuthAngle,ce=i.maxAzimuthAngle;isFinite(ve)&&isFinite(ce)&&(ve<-Math.PI?ve+=Le:ve>Math.PI&&(ve-=Le),ce<-Math.PI?ce+=Le:ce>Math.PI&&(ce-=Le),ve<=ce?a.theta=Math.max(ve,Math.min(ce,a.theta)):a.theta=a.theta>(ve+ce)/2?Math.max(ve,a.theta):Math.min(ce,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(u,i.dampingFactor):i.target.add(u),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&C||i.object.isOrthographicCamera?a.radius=V(a.radius):a.radius=V(a.radius*c),N.setFromSpherical(a),N.applyQuaternion(te),k.copy(i.target).add(N),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,u.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),u.set(0,0,0));let J=!1;if(i.zoomToCursor&&C){let fe=null;if(i.object.isPerspectiveCamera){const Ie=N.length();fe=V(Ie*c);const Ze=Ie-fe;i.object.position.addScaledVector(S,Ze),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){const Ie=new U(M.x,M.y,0);Ie.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),J=!0;const Ze=new U(M.x,M.y,0);Ze.unproject(i.object),i.object.position.sub(Ze).add(Ie),i.object.updateMatrixWorld(),fe=N.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;fe!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(fe).add(i.object.position):(_l.origin.copy(i.object.position),_l.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(_l.direction))<yA?e.lookAt(i.target):(r0.setFromNormalAndCoplanarPoint(i.object.up,i.target),_l.intersectPlane(r0,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),J=!0);return c=1,C=!1,J||Be.distanceToSquared(i.object.position)>o||8*(1-De.dot(i.object.quaternion))>o||ze.distanceToSquared(i.target)>0?(i.dispatchEvent(n0),Be.copy(i.object.position),De.copy(i.object.quaternion),ze.copy(i.target),J=!1,!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",ee),i.domElement.removeEventListener("pointerdown",_e),i.domElement.removeEventListener("pointercancel",Oe),i.domElement.removeEventListener("wheel",b),i.domElement.removeEventListener("pointermove",Ee),i.domElement.removeEventListener("pointerup",Oe),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",E),i._domElementKeyEvents=null)};const i=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const o=1e-6,a=new t0,l=new t0;let c=1;const u=new U,f=new pe,d=new pe,p=new pe,v=new pe,y=new pe,m=new pe,h=new pe,x=new pe,g=new pe,S=new U,M=new pe;let C=!1;const A=[],P={};function w(N){return N!==null?2*Math.PI/60*i.autoRotateSpeed*N:2*Math.PI/60/60*i.autoRotateSpeed}function T(){return Math.pow(.95,i.zoomSpeed)}function O(N){l.theta-=N}function j(N){l.phi-=N}const Q=function(){const N=new U;return function(te,Be){N.setFromMatrixColumn(Be,0),N.multiplyScalar(-te),u.add(N)}}(),D=function(){const N=new U;return function(te,Be){i.screenSpacePanning===!0?N.setFromMatrixColumn(Be,1):(N.setFromMatrixColumn(Be,0),N.crossVectors(i.object.up,N)),N.multiplyScalar(te),u.add(N)}}(),W=function(){const N=new U;return function(te,Be){const De=i.domElement;if(i.object.isPerspectiveCamera){const ze=i.object.position;N.copy(ze).sub(i.target);let Le=N.length();Le*=Math.tan(i.object.fov/2*Math.PI/180),Q(2*te*Le/De.clientHeight,i.object.matrix),D(2*Be*Le/De.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(Q(te*(i.object.right-i.object.left)/i.object.zoom/De.clientWidth,i.object.matrix),D(Be*(i.object.top-i.object.bottom)/i.object.zoom/De.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function $(N){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function Z(N){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=N:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function z(N){if(!i.zoomToCursor)return;C=!0;const he=i.domElement.getBoundingClientRect(),te=N.clientX-he.left,Be=N.clientY-he.top,De=he.width,ze=he.height;M.x=te/De*2-1,M.y=-(Be/ze)*2+1,S.set(M.x,M.y,1).unproject(i.object).sub(i.object.position).normalize()}function V(N){return Math.max(i.minDistance,Math.min(i.maxDistance,N))}function H(N){f.set(N.clientX,N.clientY)}function I(N){z(N),h.set(N.clientX,N.clientY)}function G(N){v.set(N.clientX,N.clientY)}function ge(N){d.set(N.clientX,N.clientY),p.subVectors(d,f).multiplyScalar(i.rotateSpeed);const he=i.domElement;O(2*Math.PI*p.x/he.clientHeight),j(2*Math.PI*p.y/he.clientHeight),f.copy(d),i.update()}function xe(N){x.set(N.clientX,N.clientY),g.subVectors(x,h),g.y>0?$(T()):g.y<0&&Z(T()),h.copy(x),i.update()}function Me(N){y.set(N.clientX,N.clientY),m.subVectors(y,v).multiplyScalar(i.panSpeed),W(m.x,m.y),v.copy(y),i.update()}function Ae(N){z(N),N.deltaY<0?Z(T()):N.deltaY>0&&$(T()),i.update()}function Ce(N){let he=!1;switch(N.code){case i.keys.UP:N.ctrlKey||N.metaKey||N.shiftKey?j(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):W(0,i.keyPanSpeed),he=!0;break;case i.keys.BOTTOM:N.ctrlKey||N.metaKey||N.shiftKey?j(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):W(0,-i.keyPanSpeed),he=!0;break;case i.keys.LEFT:N.ctrlKey||N.metaKey||N.shiftKey?O(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):W(i.keyPanSpeed,0),he=!0;break;case i.keys.RIGHT:N.ctrlKey||N.metaKey||N.shiftKey?O(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):W(-i.keyPanSpeed,0),he=!0;break}he&&(N.preventDefault(),i.update())}function Ne(){if(A.length===1)f.set(A[0].pageX,A[0].pageY);else{const N=.5*(A[0].pageX+A[1].pageX),he=.5*(A[0].pageY+A[1].pageY);f.set(N,he)}}function Ue(){if(A.length===1)v.set(A[0].pageX,A[0].pageY);else{const N=.5*(A[0].pageX+A[1].pageX),he=.5*(A[0].pageY+A[1].pageY);v.set(N,he)}}function Ve(){const N=A[0].pageX-A[1].pageX,he=A[0].pageY-A[1].pageY,te=Math.sqrt(N*N+he*he);h.set(0,te)}function be(){i.enableZoom&&Ve(),i.enablePan&&Ue()}function L(){i.enableZoom&&Ve(),i.enableRotate&&Ne()}function ae(N){if(A.length==1)d.set(N.pageX,N.pageY);else{const te=de(N),Be=.5*(N.pageX+te.x),De=.5*(N.pageY+te.y);d.set(Be,De)}p.subVectors(d,f).multiplyScalar(i.rotateSpeed);const he=i.domElement;O(2*Math.PI*p.x/he.clientHeight),j(2*Math.PI*p.y/he.clientHeight),f.copy(d)}function Y(N){if(A.length===1)y.set(N.pageX,N.pageY);else{const he=de(N),te=.5*(N.pageX+he.x),Be=.5*(N.pageY+he.y);y.set(te,Be)}m.subVectors(y,v).multiplyScalar(i.panSpeed),W(m.x,m.y),v.copy(y)}function le(N){const he=de(N),te=N.pageX-he.x,Be=N.pageY-he.y,De=Math.sqrt(te*te+Be*Be);x.set(0,De),g.set(0,Math.pow(x.y/h.y,i.zoomSpeed)),$(g.y),h.copy(x)}function ie(N){i.enableZoom&&le(N),i.enablePan&&Y(N)}function Pe(N){i.enableZoom&&le(N),i.enableRotate&&ae(N)}function _e(N){i.enabled!==!1&&(A.length===0&&(i.domElement.setPointerCapture(N.pointerId),i.domElement.addEventListener("pointermove",Ee),i.domElement.addEventListener("pointerup",Oe)),ne(N),N.pointerType==="touch"?F(N):We(N))}function Ee(N){i.enabled!==!1&&(N.pointerType==="touch"?re(N):ot(N))}function Oe(N){ye(N),A.length===0&&(i.domElement.releasePointerCapture(N.pointerId),i.domElement.removeEventListener("pointermove",Ee),i.domElement.removeEventListener("pointerup",Oe)),i.dispatchEvent(i0),s=r.NONE}function We(N){let he;switch(N.button){case 0:he=i.mouseButtons.LEFT;break;case 1:he=i.mouseButtons.MIDDLE;break;case 2:he=i.mouseButtons.RIGHT;break;default:he=-1}switch(he){case ns.DOLLY:if(i.enableZoom===!1)return;I(N),s=r.DOLLY;break;case ns.ROTATE:if(N.ctrlKey||N.metaKey||N.shiftKey){if(i.enablePan===!1)return;G(N),s=r.PAN}else{if(i.enableRotate===!1)return;H(N),s=r.ROTATE}break;case ns.PAN:if(N.ctrlKey||N.metaKey||N.shiftKey){if(i.enableRotate===!1)return;H(N),s=r.ROTATE}else{if(i.enablePan===!1)return;G(N),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(Wu)}function ot(N){switch(s){case r.ROTATE:if(i.enableRotate===!1)return;ge(N);break;case r.DOLLY:if(i.enableZoom===!1)return;xe(N);break;case r.PAN:if(i.enablePan===!1)return;Me(N);break}}function b(N){i.enabled===!1||i.enableZoom===!1||s!==r.NONE||(N.preventDefault(),i.dispatchEvent(Wu),Ae(N),i.dispatchEvent(i0))}function E(N){i.enabled===!1||i.enablePan===!1||Ce(N)}function F(N){switch(oe(N),A.length){case 1:switch(i.touches.ONE){case is.ROTATE:if(i.enableRotate===!1)return;Ne(),s=r.TOUCH_ROTATE;break;case is.PAN:if(i.enablePan===!1)return;Ue(),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(i.touches.TWO){case is.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;be(),s=r.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;L(),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(Wu)}function re(N){switch(oe(N),s){case r.TOUCH_ROTATE:if(i.enableRotate===!1)return;ae(N),i.update();break;case r.TOUCH_PAN:if(i.enablePan===!1)return;Y(N),i.update();break;case r.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;ie(N),i.update();break;case r.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;Pe(N),i.update();break;default:s=r.NONE}}function ee(N){i.enabled!==!1&&N.preventDefault()}function ne(N){A.push(N)}function ye(N){delete P[N.pointerId];for(let he=0;he<A.length;he++)if(A[he].pointerId==N.pointerId){A.splice(he,1);return}}function oe(N){let he=P[N.pointerId];he===void 0&&(he=new pe,P[N.pointerId]=he),he.set(N.pageX,N.pageY)}function de(N){const he=N.pointerId===A[0].pointerId?A[1]:A[0];return P[he.pointerId]}i.domElement.addEventListener("contextmenu",ee),i.domElement.addEventListener("pointerdown",_e),i.domElement.addEventListener("pointercancel",Oe),i.domElement.addEventListener("wheel",b,{passive:!1}),this.update()}}const Zi={ando:{shortLabel:"안도 모던",title:"안도 다다오 모던 평지붕 + 수공간",architectRef:"참고 건축가: 안도 다다오(Tadao Ando) · 최욱",rainSnowRating:"평지붕 방수·드레인 정기 관리 필요",costDeltaMan:0,summary:"노출 콘크리트 수평 처마(1.15m)와 상부 천창, 수면 반사로 갤러리 같은 공간감을 연출합니다.",highlights:["군더더기 없는 수평 라인과 압도적인 모던 외관","수공간과 대형 픽스창으로 운악산 차경 극대화"]},hanokModern:{shortLabel:"한국 처마",title:"현대 한국식 깊은 처마(1.45m) + 툇마루",architectRef:"참고 건축가: 조정구(구가도시건축) · 승효상(이로재) · 황두진",rainSnowRating:"운악산 집중호우·폭설 배수 최상 (누수 리스크 최소)",costDeltaMan:-1400,summary:"박공 경사지붕과 1.45m 깊은 목재 처마·툇마루로 비 오는 날에도 창문을 열고 산을 바라볼 수 있습니다.",highlights:["비가 들이치지 않는 깊은 처마 아래 툇마루·차담 공간","평지붕 대비 방수·유지관리 부담 적고 어르신께 가장 편안한 정서"]},passiveShed:{shortLabel:"패시브+태양광",title:"친환경 패시브 외쪽지붕 + 고측창 + 태양광",architectRef:"참고 컨셉: 한국형 패시브하우스 · 친환경 저에너지 주택",rainSnowRating:"단일 경사 배수 우수 + 지붕 천창 없어 누수 0%",costDeltaMan:-1800,summary:"남향 단일 경사지붕에 3kW 태양광을 얹고, 북측 높은 벽 상단에 고측창을 두어 채광과 난방비 절감을 극대화합니다.",highlights:["지붕을 뚫지 않는 고측창(Clerestory)으로 공사비 절감 & 누수 차단","남향 경사 지붕 각도가 태양광 발전 효율에 최적화"]}},ux={boiler:{label:"일반 보일러 (기름/LPG)",costDeltaMan:0,winterMonthlyBill:"월 약 35 ~ 50만 원 (포천 한파 기준)",summary:"초기 설치비는 기본 포함이지만, 포천 영하 15℃ 혹한기에는 연료비 부담이 큽니다."},geothermal:{label:"지열 히트펌프 (정부 보조)",costDeltaMan:650,winterMonthlyBill:"월 약 10 ~ 16만 원 (약 65% 절감)",summary:"땅속 일정 온도(15℃)를 이용해 사계절 냉·난방. 국비·지자체 보조금 적용 시 자부담 약 600~700만 원대."},solarHybrid:{label:"태양광 3kW + 전열교환기",costDeltaMan:480,winterMonthlyBill:"월 약 15 ~ 22만 원 (약 50% 절감)",summary:"정부 지원 태양광(자부담 약 130만) + 폐열회수 환기장치(전열교환기)로 실내 열손실을 최소화."}},ya=3.305785,rn=[{x:-17.1,z:-19},{x:10.9,z:-28.9},{x:7.5,z:3},{x:15.2,z:19},{x:7.3,z:33.2},{x:.7,z:24.7}],af=300;function Jh(t){const e=[],n=rn.length;for(let i=0;i<n;i++){const r=rn[i],s=rn[(i+1)%n];if(r.z<=t&&s.z>=t||s.z<=t&&r.z>=t)if(Math.abs(s.z-r.z)<1e-6)e.push(r.x,s.x);else{const o=(t-r.z)/(s.z-r.z);e.push(r.x+(s.x-r.x)*o)}}return e.length===0?[-5,5]:[Math.min(...e),Math.max(...e)]}function Qh(t,e){const n=s=>e?s.z<=t:s.z>=t,i=[],r=rn.length;for(let s=0;s<r;s++){const o=rn[s],a=rn[(s+1)%r],l=n(o),c=n(a);if(l&&c)i.push(a);else if(l&&!c){const u=(t-o.z)/(a.z-o.z);i.push({x:o.x+(a.x-o.x)*u,z:t})}else if(!l&&c){const u=(t-o.z)/(a.z-o.z);i.push({x:o.x+(a.x-o.x)*u,z:t}),i.push(a)}}return i}function MA(t){let e=0;for(let n=0;n<t.length;n++){const i=t[n],r=t[(n+1)%t.length];e+=i.x*r.z-r.x*i.z}return Math.abs(e)/2}function hx(t){const e=t*ya;let n=-26,i=24;for(let r=0;r<28;r++){const s=(n+i)/2;MA(Qh(s,!0))<e?n=s:i=s}return(n+i)/2}const No=-19.5,Nr=No*Math.PI/180,mn={x:-2.6,z:-16.8},kn={width:14.2,depth:6.8,wallHeight:3.15,eaveOverhangSouth:1.15,eaveOverhangOther:.35,roofThickness:.36},dc=[{id:"master-bath-dress",name:"드레스룸 + 부부욕실",englishName:"Dress & En-suite Bath",pyeong:2.5,sqm:8.3,x:0,z:0,w:3.2,d:2.1,category:"bath",color:"#d4dce3",floorMaterial:"논슬립 포세린 타일 / 원목 마루",features:["북서측 4층 건물 및 겨울 북풍을 1차 차단하는 코너 배치","건식 세면대 + 무턱 샤워부스","매립형 스테인리스 안전 손잡이 보강"],barrierFreeNote:"단차 0mm 트렌치 배수 및 휠체어 회전 반경 확보"},{id:"master-bedroom",name:"안방",englishName:"Master Bedroom",pyeong:4.1,sqm:13.4,x:0,z:2.1,w:3.2,d:4.7,category:"private",color:"#e8dfd3",floorMaterial:"온돌용 천연 오크 원목마루",features:["남향 운악산 방향 대형 3중 로이유리 시스템 창호 (풍부한 일조량)","북서측 4층 건물 방향 무창 콘크리트 벽체로 완벽한 프라이버시 확보","깊은 1.15m 처마로 여름 직사광선 차단·겨울 햇빛 유입"],barrierFreeNote:"문턱 0mm 슬라이딩 도어 및 야간 저조도 풋등 설치"},{id:"utility-boiler",name:"다용도실 / 보일러실",englishName:"Utility & Boiler Room",pyeong:3,sqm:9.9,x:3.2,z:0,w:3.2,d:3.1,category:"service",color:"#d9ddd8",floorMaterial:"미끄럼 방지 자기질 타일",features:["김치냉장고·냉동고·세탁기·고효율 보일러 일괄 수용","외부 보조 출입문을 통해 텃밭·기존 농막 및 주차 구역으로 바로 연결","ㄷ자형 주방과 바로 이어지는 효율적 가사 동선"],barrierFreeNote:"외부 동선 완만 경사 연결로 장보기·농작물 반입 용이"},{id:"guest-study",name:"손님방 / 서재",englishName:"Guest Room & Study",pyeong:3.5,sqm:11.6,x:3.2,z:3.1,w:3.2,d:3.7,category:"private",color:"#e6e0d6",floorMaterial:"온돌용 천연 오크 원목마루",features:["평소 어르신 취미·서재 공간, 주말·명절 자녀 및 쌍둥이 손주 침실 활용","남향 앞마당·텃밭 및 운악산 능선 조망 창호","다락방 옵션 선택 시 고정식 수납 계단으로 별자리 다락방 연결"],barrierFreeNote:"폭 950mm 미닫이문으로 개방감 및 무장애 이동 확보"},{id:"corridor",name:"북측 천창 갤러리 복도",englishName:"Skylight Gallery",pyeong:1.4,sqm:4.6,x:3.2,z:2.1,w:3.2,d:1,category:"corridor",color:"#dedad2",floorMaterial:"오크 원목마루 (노출 콘크리트 벽면)",features:["북측 노출 콘크리트 벽면 상부 천창(Skylight) 자연광 연출","안도 다다오식 빛의 그라데이션이 흐르는 동선","전 구간 벽면 연속 매립형 안전 손잡이"],barrierFreeNote:"유효폭 확보 및 전 구간 단차 0mm 연속 바닥"},{id:"living-kitchen",name:"거실 + 주방·식당",englishName:"Living, Dining & Kitchen",pyeong:11.5,sqm:38,x:6.4,z:0,w:5.8,d:6.8,category:"living",color:"#f0ebe2",floorMaterial:"천연 오크 원목마루 (주방부 포세린)",features:["남측 40m 깊이 열린 정원·운악산 능선 차경(Framing) 대형 3중 로이유리 창","거실 앞 얕은 수공간(Water Basin)에 하늘과 운악산 반사","ㄷ자형 주방 + 6인용 대형 가족 식탁 (명절·손주 방문 대응)","북측 상부 수평 천창으로 낮 시간 균일한 자연 채광"],barrierFreeNote:"거실-남측 테라스 0mm 무문턱 매립 레일 시스템 창호"},{id:"public-bath",name:"공용 화장실",englishName:"Common Bathroom",pyeong:1.5,sqm:5,x:12.2,z:0,w:2,d:2.5,category:"bath",color:"#d4dce3",floorMaterial:"논슬립 포세린 타일",features:["북동측 진입로·창고 방향 프라이버시 버퍼 존 배치","현관·거실 인접 배치로 방문 가족 및 손주 이용 편리","안전 손잡이 및 비상 호출 벨 배선"],barrierFreeNote:"단차 0mm 무문턱 출입 및 미끄럼 방지 타일"},{id:"entry-sunroom",name:"현관 + 유리 방풍실(전실)",englishName:"Entry & Glass Windbreak Sunroom",pyeong:2.1,sqm:6.9,x:12.2,z:2.5,w:2,d:4.3,category:"entry",color:"#d6e4e5",floorMaterial:"현무암 논슬립 석재 타일",features:["북동측 진입로에서 안도 콘크리트 진입 벽체를 따라 꺾여 들어오는 출입 동선","포천 영하 15℃ 한파 대응 이중 유리 방풍실(썬룸·온실 겸용)","1:12 완만 콘크리트 경사로와 단차 0mm 직결"],barrierFreeNote:"계단 없는 1:12 완만 경사로 + 신발 착좌 벤치"}],EA={option1:{title:"1안: 경량목구조 + 부분 노출 콘크리트",subtitle:"실용·고단열·가성비 중심",badge:"실용·고단열 추천",wallSpec:"2×6 경량목구조 + 외단열(EPS/미네랄울) + 북·서측 송판/노출 콘크리트 차폐벽",insulation:"포천 한파(-15℃ 이하) 최적화 중부1지역 패시브급 기밀·고단열",costIndex:"평당 약 750 ~ 880만 원 (약 2.2 ~ 2.6억)",atticCostAdd:"+ 약 2,000 ~ 3,300만 원 (별자리 다락방 + 경사 천창)",constructionPeriod:"약 4 ~ 5개월",pros:["겨울철 난방비 절감 및 결로·열교 제어에 매우 유리","북서측 4층 건물 차폐벽·진입 벽체에 노출 콘크리트 포인트 적용","별자리 다락방 및 경사 천창 추가 시 2안 대비 비용 부담이 낮음"],cautions:["순수 RC 특유의 일체형 모노리스 질감은 포인트 구간 위주 구현","외장재 접합부 방수·코킹 유지관리 필요"]},option2:{title:"2안: 철근콘크리트(노출 콘크리트) + 실내 원목",subtitle:"안도 다다오 원형 디자인 구현 중심",badge:"디자인 원형 구현",wallSpec:"철근콘크리트(RC) 제치장 노출 콘크리트(폼타이 콘) + 고성능 내단열 + 실내 오크 원목",insulation:"중단열 또는 고성능 경질우레탄/페놀폼 내단열 + 열교차단재 필수 적용",costIndex:"평당 약 950 ~ 1,150만 원 (약 2.8 ~ 3.4억)",atticCostAdd:"+ 약 3,000 ~ 4,800만 원 (별자리 다락방 + 경사 천창)",constructionPeriod:"약 6 ~ 8개월",pros:["안도 다다오 고유의 폼타이 매트릭스와 1.15m 캔틸레버 처마를 원형 그대로 구현","북서측 4층 건물·북동측 창고 소음을 압도적으로 차단하는 차음 성능","외부 노출 콘크리트의 차가움과 실내 원목의 따뜻함이 이루는 극적 대비"],cautions:["포천 혹한기 대비 캔틸레버·슬래브 열교 차단 디테일과 기밀 시공 필수","숙련된 노출 콘크리트 거푸집 시공팀 선정에 따라 품질 및 예산 편차 발생"]}},s0={summer:{label:"하지 (6월)",maxAltitudeDeg:75.5,sunriseHour:5.2,sunsetHour:19.9,description:"태양 고도가 높아 1.15m 깊은 처마가 남향 거실 직사광선을 효과적으로 차단합니다."},equinox:{label:"춘·추분 (3·9월)",maxAltitudeDeg:52.1,sunriseHour:6.5,sunsetHour:18.5,description:"부드러운 사광이 앞마당 수공간에 반사되어 거실 천장과 콘크리트 벽면을 밝힙니다."},winter:{label:"동지 (12월)",maxAltitudeDeg:28.7,sunriseHour:7.7,sunsetHour:17.2,description:"낮은 겨울 태양이 처마 아래를 통과해 남향 거실·안방 깊숙이 들어와 난방 부하를 줄입니다."}};function fc(t,e){const n=37.88*Math.PI/180,r=(t==="summer"?23.44:t==="winter"?-23.44:0)*Math.PI/180,s=(e-12.5)*15,o=s*Math.PI/180,a=Math.sin(n)*Math.sin(r)+Math.cos(n)*Math.cos(r)*Math.cos(o),l=Math.asin(Math.max(-1,Math.min(1,a))),c=l*180/Math.PI,u=(Math.sin(r)-Math.sin(n)*a)/(Math.cos(n)*Math.cos(l)+1e-6);let f=Math.acos(Math.max(-1,Math.min(1,u)))*180/Math.PI;return s>0&&(f=360-f),{altitudeDeg:c,azimuthDeg:f}}function wA(t=3,e=1.5){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#b9bcc0",i.fillRect(0,0,512,512);for(let c=0;c<2400;c++){const u=Math.random()*512,f=Math.random()*512,d=1+Math.random()*4,p=172+Math.floor(Math.random()*26);i.fillStyle=`rgba(${p},${p+1},${p+3},0.16)`,i.beginPath(),i.arc(u,f,d,0,Math.PI*2),i.fill()}const r=2,s=4,o=512/r,a=512/s;i.strokeStyle="rgba(72, 76, 82, 0.42)",i.lineWidth=2;for(let c=0;c<=r;c++)i.beginPath(),i.moveTo(c*o,0),i.lineTo(c*o,512),i.stroke();for(let c=0;c<=s;c++)i.beginPath(),i.moveTo(0,c*a),i.lineTo(512,c*a),i.stroke();for(let c=0;c<r;c++)for(let u=0;u<s;u++){const f=c*o,d=u*a,p=[f+o*.17,f+o*.5,f+o*.83],v=[d+a*.28,d+a*.72];for(const y of p)for(const m of v)i.fillStyle="rgba(58, 62, 68, 0.72)",i.beginPath(),i.arc(y,m,4.2,0,Math.PI*2),i.fill(),i.fillStyle="rgba(225, 228, 232, 0.35)",i.beginPath(),i.arc(y-1,m-1,1.8,0,Math.PI*2),i.fill()}const l=new Ic(n);return l.wrapS=oi,l.wrapT=oi,l.repeat.set(t,e),l.colorSpace=Lt,l}function TA(t=3,e=1.5){const n=document.createElement("canvas");n.width=512,n.height=512;const i=n.getContext("2d");i.fillStyle="#aca9a2",i.fillRect(0,0,512,512);const r=32;for(let o=0;o<512;o+=r){const a=160+Math.floor(Math.random()*18);i.fillStyle=`rgb(${a}, ${a-2}, ${a-6})`,i.fillRect(0,o,512,r-1);for(let l=0;l<14;l++)i.fillStyle=`rgba(90, 86, 78, ${.06+Math.random()*.08})`,i.fillRect(0,o+Math.random()*r,512,1.5);i.fillStyle="rgba(65, 62, 58, 0.4)",i.fillRect(0,o+r-1,512,1.5)}const s=new Ic(n);return s.wrapS=oi,s.wrapT=oi,s.repeat.set(t,e),s.colorSpace=Lt,s}function o0(t="#b8946e",e=4,n=2){const i=document.createElement("canvas");i.width=512,i.height=512;const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,512,512);const s=32;for(let a=0;a<512;a+=s){const l=Math.floor(Math.random()*18)-9;r.fillStyle=`rgba(${l>0?255:40}, ${l>0?240:25}, ${l>0?210:10}, ${Math.abs(l)*.012})`,r.fillRect(a,0,s-1,512),r.fillStyle="rgba(60, 38, 18, 0.25)",r.fillRect(a+s-1,0,1.5,512)}const o=new Ic(i);return o.wrapS=oi,o.wrapT=oi,o.repeat.set(e,n),o.colorSpace=Lt,o}function AA(t=6,e=3){const n=document.createElement("canvas");n.width=256,n.height=256;const i=n.getContext("2d");i.fillStyle="#c8c3b8",i.fillRect(0,0,256,256);for(let s=0;s<3200;s++){const o=Math.random()*256,a=Math.random()*256,l=.8+Math.random()*2.2,c=130+Math.floor(Math.random()*90);i.fillStyle=`rgb(${c},${c-3},${c-8})`,i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.fill()}const r=new Ic(n);return r.wrapS=oi,r.wrapT=oi,r.repeat.set(t,e),r.colorSpace=Lt,r}function ji(t,e,n){const i=Math.cos(Nr),r=Math.sin(Nr),s=mn.x+t*i-n*r,o=mn.z+t*r+n*i;return[s,e,o]}const ju={hero:{pos:[22,16,12],target:[-2,1.5,-13]},entry:{pos:[12,3.8,-32],target:[1,1.8,-14]},garden:{pos:[6,3.6,5],target:[-2.5,1.8,-15]},eastWall:{pos:[-22,8.5,-26],target:[-2.5,2,-15]},top:{pos:[0,58,6],target:[0,0,-2]},livingView:{pos:ji(1.8,1.48,.2),target:ji(2.2,1.42,48)},masterView:{pos:ji(-5.4,1.45,.5),target:ji(-4.6,1.4,42)},kitchenView:{pos:ji(2,1.58,-2),target:ji(1.8,1.35,24)},attic:{pos:ji(-1.5,4.55,-1),target:ji(-1.2,8.8,7)}},CA=({config:t,cameraPreset:e,cameraTrigger:n})=>{const i=Pt.useRef(null),r=Pt.useRef(null);Pt.useEffect(()=>{const c=i.current;if(!c)return;const u=new UT;u.background=new Ye("#dbe6ee"),u.fog=new jo("#dbe6ee",62,185);const f=new Cn(44,c.clientWidth/Math.max(1,c.clientHeight),.2,340);f.position.set(...ju.hero.pos);const d=new ex({antialias:!0,powerPreference:"high-performance"});d.setSize(c.clientWidth,c.clientHeight),d.setPixelRatio(Math.min(window.devicePixelRatio,2)),d.shadowMap.enabled=!0,d.shadowMap.type=Tv,d.toneMapping=Cv,d.toneMappingExposure=1.06,c.appendChild(d.domElement);const p=new SA(f,d.domElement);p.enableDamping=!0,p.dampingFactor=.06,p.maxPolarAngle=Math.PI/2-.03,p.minDistance=3.5,p.maxDistance=100,p.target.set(...ju.hero.target);const v=new pA("#e8f2ff","#8b8373",.62);u.add(v);const y=new xA("#fff5e4",2);y.castShadow=!0,y.shadow.mapSize.width=2048,y.shadow.mapSize.height=2048,y.shadow.camera.near=2,y.shadow.camera.far=130;const m=42;y.shadow.camera.left=-m,y.shadow.camera.right=m,y.shadow.camera.top=m,y.shadow.camera.bottom=-m,y.shadow.bias=-4e-4,u.add(y);const h=new se(new sf(1.4,24,24),new Pr({color:"#fde68a"}));u.add(h);const x=new gA("#ffcf86",0,26);x.position.set(mn.x+1.5,2.5,mn.z+.5),u.add(x);const g=new Float32Array(900*3);for(let Fe=0;Fe<900;Fe++){const qe=Math.random()*Math.PI*2,nt=Math.random()*(Math.PI*.46),bt=145;g[Fe*3]=bt*Math.sin(nt)*Math.cos(qe),g[Fe*3+1]=bt*Math.cos(nt)+8,g[Fe*3+2]=bt*Math.sin(nt)*Math.sin(qe)}const S=new Dn;S.setAttribute("position",new ri(g,3));const M=new IT(S,new tx({color:"#fef9c3",size:1.2,sizeAttenuation:!0}));M.visible=!1,u.add(M);const C=wA(3.2,1.1),A=TA(3,1.1),P=o0("#ad865f",4,1.4),w=o0("#cfa97e",5,3),T=AA(3,8),O={andoConcrete:new $e({map:C,roughness:.78,metalness:.04}),boardConcrete:new $e({map:A,roughness:.86,metalness:.03}),timberExterior:new $e({map:P,roughness:.72,metalness:.02}),oakInterior:new $e({map:w,roughness:.62,metalness:.02}),darkFrame:new $e({color:"#22262b",roughness:.45,metalness:.4}),glass:new Km({color:"#c9e6f2",transparent:!0,opacity:.34,roughness:.08,metalness:.1,reflectivity:.9})},j=new se(new Ws(280,280),new $e({color:"#9aa88c",roughness:.95}));j.rotation.x=-Math.PI/2,j.position.y=-.22,j.receiveShadow=!0,u.add(j);const Q=(Fe,qe,nt,bt,st,Gt,xi,yt)=>{const jn=new Ws(nt,bt,64,20);jn.rotateX(-Math.PI/2);const _i=jn.attributes.position,uo=[],fx=new Ye(Gt),px=new Ye(xi),Ra=new Ye;for(let ho=0;ho<_i.count;ho++){const es=_i.getX(ho),Oc=_i.getZ(ho),cf=es/(nt*.5),uf=Oc/(bt*.5),mx=Math.max(0,1-cf*cf*.92),gx=Math.max(0,1-uf*uf),vx=Math.pow(mx,.7)*Math.pow(gx,1.15),xx=Math.sin(es*.032+yt)*.5+.5,_x=1-Math.abs(Math.sin(es*.075+Oc*.04+yt*1.7)),yx=Math.sin(es*.16-Oc*.09+yt*2.3)*.5+.5,Sx=Math.exp(-Math.pow((es-16)/36,2))*.45+Math.exp(-Math.pow((es+12)/28,2))*.3,hf=vx*st*(.38*xx+.36*_x+.14*yx+Sx);_i.setY(ho,hf-.8);const Mx=Math.min(1,hf/Math.max(1,st*.85));Ra.copy(fx).lerp(px,Mx),uo.push(Ra.r,Ra.g,Ra.b)}jn.setAttribute("color",new zt(uo,3)),jn.computeVertexNormals();const lf=new se(jn,new $e({vertexColors:!0,roughness:.96,metalness:.02,flatShading:!1}));lf.position.set(Fe,0,qe),u.add(lf)};Q(10,86,220,42,20,"#4f6b53","#668268",1.2),Q(22,128,260,56,46,"#627c85","#95abb5",2.8);const D=new Lo;D.moveTo(rn[0].x,-rn[0].z);for(let Fe=1;Fe<rn.length;Fe++)D.lineTo(rn[Fe].x,-rn[Fe].z);D.closePath();const W=new Is(D,{depth:.22,bevelEnabled:!1});W.rotateX(-Math.PI/2);const $=new se(W,new $e({color:"#cfd3c2",roughness:.92}));$.position.y=-.22,$.receiveShadow=!0,u.add($);const Z=new se(new me(5.2,.08,20),new $e({color:"#7d7f82",roughness:.9}));Z.position.set(8.6,-.16,-37.5),Z.receiveShadow=!0,u.add(Z);const z=new se(new me(4.4,.06,26),new $e({map:T,roughness:.95}));z.position.set(8,.02,-16),z.rotation.y=.1,z.receiveShadow=!0,u.add(z);const V=new se(new me(15.5,.06,3.8),new $e({map:T,roughness:.95}));V.position.set(1.2,.02,-3.2),V.rotation.y=.08,V.receiveShadow=!0,u.add(V);const H=new nn;H.position.set(6.6,0,-24.2),H.rotation.y=-Nr;const I=new se(new me(5.2,.08,5),new $e({color:"#cbd5e1",roughness:.85}));I.position.y=.04,I.receiveShadow=!0,H.add(I);const G=new Pr({color:"#ffffff"});[-2.5,0,2.5].forEach(Fe=>{const qe=new se(new me(.1,.02,4.8),G);qe.position.set(Fe,.09,0),H.add(qe)});const ge=new se(new me(5.2,.14,5.2),new $e({color:"#2b3036",roughness:.45,metalness:.5}));ge.position.set(0,2.55,0),ge.castShadow=!0,H.add(ge),[-2.4,0,2.4].forEach(Fe=>{const qe=new se(new me(.14,2.55,.14),O.darkFrame);qe.position.set(Fe,1.275,-2.35),qe.castShadow=!0,H.add(qe)});const xe=new $e({color:"#18181b",roughness:.8}),Me=new $e({color:"#1e293b",roughness:.15,metalness:.6}),Ae=(Fe,qe,nt,bt,st=.34)=>{const Gt=new ga(st,st,.24,16);Gt.rotateZ(Math.PI/2),[[-qe,st,nt],[qe,st,nt],[-qe,st,bt],[qe,st,bt]].forEach(([xi,yt,jn])=>{const _i=new se(Gt,xe);_i.position.set(xi,yt,jn),Fe.add(_i)})},Ce=new nn,Ne=new $e({color:"#d4d8dd",roughness:.2,metalness:.55}),Ue=new se(new me(1.86,.56,4.92),Ne);Ue.position.set(0,.58,0),Ue.castShadow=!0,Ce.add(Ue);const Ve=new se(new me(1.56,.48,2.35),Me);Ve.position.set(0,1.08,-.18),Ve.castShadow=!0,Ce.add(Ve);const be=new se(new me(1.5,.08,1.85),Ne);be.position.set(0,1.34,-.2),Ce.add(be);const L=new se(new me(1.15,.42,.08),O.darkFrame);L.position.set(0,.52,2.46),Ce.add(L),Ae(Ce,.85,1.48,-1.42,.33),Ce.position.set(-1.28,.08,0),H.add(Ce);const ae=new nn,Y=new $e({color:"#f8fafc",roughness:.3,metalness:.2}),le=new se(new me(1.66,.32,4.85),O.darkFrame);le.position.set(0,.52,0),ae.add(le);const ie=new se(new me(1.72,1.32,1.65),Y);ie.position.set(0,1.32,1.55),ie.castShadow=!0,ae.add(ie);const Pe=new se(new me(1.58,.62,.1),Me);Pe.position.set(0,1.54,2.36),ae.add(Pe);const _e=new se(new me(1.74,.14,3.05),Y);_e.position.set(0,.78,-.88),_e.castShadow=!0,ae.add(_e);const Ee=new se(new me(.1,.42,3.05),Y);Ee.position.set(-.82,1.04,-.88),ae.add(Ee);const Oe=new se(new me(.1,.42,3.05),Y);Oe.position.set(.82,1.04,-.88),ae.add(Oe);const We=new se(new me(1.74,.42,.1),Y);We.position.set(0,1.04,-2.35),ae.add(We);const ot=new se(new me(1.68,1.05,.08),Y);ot.position.set(0,1.36,.62),ae.add(ot),Ae(ae,.8,1.62,-1.25,.34),ae.position.set(1.28,.08,0),H.add(ae),u.add(H);const b=Math.hypot(10.9- -17.1,-28.9- -19),E=new se(new me(b-1.2,.52,.85),O.boardConcrete);E.position.set((-17.1+10.9)/2,.26,(-19+-28.9)/2+.55),E.rotation.y=-Nr,E.castShadow=!0,E.receiveShadow=!0,u.add(E);const F=new se(new me(b,1.15,.06),new $e({color:"#16a34a",transparent:!0,opacity:.65,roughness:.8}));F.position.set((-17.1+10.9)/2,.58,(-19+-28.9)/2),F.rotation.y=-Nr,u.add(F);const re=new se(new me(1.3,.08,.9),O.darkFrame);re.position.set(-4.5,.05,-22.2),re.rotation.y=-Nr,u.add(re);const ee=new $e({color:"#475569",roughness:.7});for(let Fe=1;Fe<rn.length;Fe++){const qe=rn[Fe],nt=rn[(Fe+1)%rn.length],bt=nt.x-qe.x,st=nt.z-qe.z,Gt=Math.hypot(bt,st),xi=Math.atan2(st,bt),yt=new se(new me(Gt,.07,.07),ee);yt.position.set((qe.x+nt.x)/2,.95,(qe.z+nt.z)/2),yt.rotation.y=-xi,u.add(yt)}const ne=new se(new me(20,.08,.2),new Pr({color:"#ea580c"}));ne.position.y=.06,u.add(ne);const ye=new $e({color:"#8f7e65",roughness:.96});for(let Fe=0;Fe<5;Fe++){const qe=new se(new me(8.2,.12,.9),ye);qe.position.set(4.5,.05,5.5+Fe*2.3),qe.receiveShadow=!0,u.add(qe)}const oe=(Fe,qe,nt=1)=>{const bt=new nn,st=new se(new ga(.12*nt,.18*nt,2.2*nt,7),new $e({color:"#5c4632",roughness:.9}));st.position.y=1.1*nt,st.castShadow=!0,bt.add(st);const Gt=new se(new $o(1.5*nt,3.8*nt,7),new $e({color:"#476b42",roughness:.88,flatShading:!0}));Gt.position.y=3.2*nt,Gt.castShadow=!0,bt.add(Gt),bt.position.set(Fe,0,qe),u.add(bt)};oe(11.2,16.5,1.3),oe(6.2,26.5,1.5),oe(10.6,22,1.4),oe(2.5,29,1.6),oe(-1.8,13.5,1.1);const de=new nn,N=new $e({color:"#b4bac2",roughness:.62,metalness:.15}),he=new $e({color:"#868e96",roughness:.52,metalness:.25}),te=new se(new me(8.5,2.55,3.9),N);te.position.y=1.275,te.castShadow=!0,te.receiveShadow=!0,de.add(te);const Be=new Lo;Be.moveTo(-2.15,0),Be.lineTo(2.15,0),Be.lineTo(0,.82),Be.closePath();const De=new Is(Be,{depth:8.9,bevelEnabled:!1});De.translate(0,2.55,-4.45),De.rotateY(Math.PI/2);const ze=new se(De,he);ze.castShadow=!0,de.add(ze);const Le=new se(new me(1,2.05,.1),O.darkFrame);Le.position.set(-2.1,1.02,-1.97),de.add(Le);const Te=new se(new me(2,1.4,.1),new $e({color:"#f1f5f9"}));Te.position.set(1.6,1.28,-1.97),de.add(Te);const Qe=new se(new me(.1,1.2,1.5),new $e({color:"#f1f5f9"}));Qe.position.set(4.27,1.35,0),de.add(Qe),de.rotation.y=-1.184,u.add(de);const k=new nn,ve=new se(new me(3.8,.14,2.9),O.oakInterior);ve.position.y=.07,ve.receiveShadow=!0,k.add(ve);const ce=new $e({color:"#cbd5e1",roughness:.3,metalness:.7}),J=new se(new me(3,.85,.7),ce);J.position.set(0,.56,-.95),J.castShadow=!0,k.add(J);const fe=new se(new me(.75,.25,.55),O.darkFrame);fe.position.set(.95,1.08,-.95),k.add(fe);const Ie=new se(new me(2.1,.72,.9),O.timberExterior);Ie.position.set(0,.5,.45),Ie.castShadow=!0,k.add(Ie),[[-1.75,-1.3],[1.75,-1.3],[-1.75,1.3],[1.75,1.3]].forEach(([Fe,qe])=>{const nt=new se(new me(.11,2.45,.11),O.darkFrame);nt.position.set(Fe,1.36,qe),nt.castShadow=!0,k.add(nt)});const Ze=new se(new me(4,.1,3.1),O.darkFrame);Ze.position.set(0,2.58,0),Ze.castShadow=!0,k.add(Ze),k.rotation.y=.38,u.add(k);const mt=new se(new me(11.5,12.4,13.5),new $e({color:"#b5a7a7",roughness:.88}));mt.position.set(-17.7,6.2,-28.2),mt.castShadow=!0,u.add(mt);const pn=new $e({color:"#4a5568",roughness:.35});for(let Fe=0;Fe<4;Fe++)for(let qe=-1;qe<=1;qe++){const nt=new se(new me(1.7,1.25,.14),pn);nt.position.set(-17.7+qe*3.1,2+Fe*2.8,-21.4),u.add(nt)}const at=new se(new me(7.2,5.2,17.5),new $e({color:"#a8b0b3",roughness:.85}));at.position.set(17.2,2.6,-27.5),at.castShadow=!0,u.add(at);const Dt=new se(new me(10,6.2,16),new $e({color:"#e5e7eb",roughness:.65,metalness:.12}));Dt.position.set(-23.5,3.1,-12.5),Dt.castShadow=!0,Dt.receiveShadow=!0,u.add(Dt);const Un=new $e({color:"#b88b5a",roughness:.96}),_r=new se(new me(11,1.85,34),Un);_r.position.set(15.2,.92,4.5),_r.rotation.y=-.14,_r.receiveShadow=!0,u.add(_r);const Ca=new $e({color:"#8c8881",roughness:.9,flatShading:!0});for(let Fe=0;Fe<16;Fe++){const qe=new se(new hc(.68,0),Ca);qe.position.set(9.4+Fe*.22,.55,-8.5+Fe*1.9),qe.scale.set(1.1,.85,1.25),qe.castShadow=!0,u.add(qe)}const Fi=new se(new me(7,4.2,9.5),new $e({color:"#6b4f3a",roughness:.85}));Fi.position.set(16.8,1.85+2.1,3.5),Fi.castShadow=!0,u.add(Fi);for(let Fe=0;Fe<5;Fe++)oe(11.4+Fe*.65,-6+Fe*5.2,1.15);const yr=new se(new $o(9.5,4.8,9),new $e({color:"#647350",roughness:.96,flatShading:!0}));yr.position.set(-20.5,2,2),yr.scale.set(.95,1,1.85),yr.rotation.y=.38,u.add(yr),[[-15.5,-8.5,1.55],[-14.2,-5,1.8],[-13.2,-1.5,1.9],[-12,2,1.75],[-10.8,5.5,1.8],[-9.6,9,1.65],[-8.4,12.5,1.7],[-7.2,16,1.85],[-6,19.5,1.6],[-4.8,23,1.75],[-17.2,-2,1.65],[-15.5,4.5,1.7],[-13.5,11.5,1.6]].forEach(([Fe,qe,nt])=>oe(Fe,qe,nt));const Sr=new se(new hc(.95,1),Ca);Sr.position.set(3.2,.42,8.2),Sr.scale.set(1.6,.65,1.1),Sr.castShadow=!0,u.add(Sr),oe(3.6,6.8,.62);const Kt=new nn;Kt.position.set(mn.x,0,mn.z),Kt.rotation.y=-Nr,u.add(Kt);const gi=kn.width,vi=kn.depth,lo=new se(new me(6.6,.18,2.9),O.andoConcrete);lo.position.set(-gi/2+8.7,.09,vi/2+2.65),lo.receiveShadow=!0,Kt.add(lo);const R=new se(new Ws(6.1,2.4),new Km({color:"#6ea8bf",roughness:.06,metalness:.18,reflectivity:1,clearcoat:1,transparent:!0,opacity:.88}));R.rotation.x=-Math.PI/2,R.position.set(-gi/2+8.7,.19,vi/2+2.65),Kt.add(R);const B=new se(new me(gi+.4,.24,1.35),O.andoConcrete);B.position.set(0,.12,vi/2+.675),B.receiveShadow=!0,Kt.add(B);const X=new Lo;X.moveTo(0,0),X.lineTo(2.7,0),X.lineTo(0,.24),X.closePath();const q=new Is(X,{depth:2.2,bevelEnabled:!1}),K=new se(q,O.andoConcrete);K.position.set(gi/2,0,-vi/2+3.6),K.receiveShadow=!0,Kt.add(K);const we=new nn;Kt.add(we);const ke=new nn;Kt.add(ke);const He=new nn;Kt.add(He);const Ge=new nn,Ke=new $o(9,24,4,1,!0);Ke.rotateX(-Math.PI/2);const Xe=new se(Ke,new Pr({color:"#10b981",transparent:!0,opacity:.12,side:di}));Xe.position.set(-gi/2+8.7,1.6,vi/2+12),Ge.add(Xe),Kt.add(Ge);const je=new nn,gt=new Pr({color:"#f59e0b"}),Zt=new se(new me(3.2,.06,.24),gt);Zt.position.set(gi/2+1.2,.28,-vi/2+4.7),je.add(Zt);const Rt=new se(new me(10.8,.06,.24),gt);Rt.position.set(-gi/2+7.4,.28,-vi/2+2.7),je.add(Rt),Kt.add(je),r.current={scene:u,camera:f,controls:p,sunLight:y,sunOrb:h,hemiLight:v,interiorWarmLight:x,starField:M,housePivot:Kt,roofGroup:ke,atticGroup:He,houseDynamicGroup:we,splitLineMesh:ne,nongmakGroup:de,outdoorKitchenGroup:k,waterMesh:R,sightlineGroup:Ge,barrierFreeGroup:je,materials:O};const En=()=>{c&&(f.aspect=c.clientWidth/Math.max(1,c.clientHeight),f.updateProjectionMatrix(),d.setSize(c.clientWidth,c.clientHeight))};window.addEventListener("resize",En);const ht=new ResizeObserver(En);ht.observe(c);let et=0;const co=new _A,_t=()=>{et=requestAnimationFrame(_t);const Fe=co.getElapsedTime();R.position.y=.19+Math.sin(Fe*1.4)*.004,p.update(),d.render(u,f)};return _t(),()=>{cancelAnimationFrame(et),window.removeEventListener("resize",En),ht.disconnect(),p.dispose(),d.dispose(),d.domElement.parentNode===c&&c.removeChild(d.domElement)}},[]),Pt.useEffect(()=>{const c=r.current;if(!c)return;const{houseDynamicGroup:u,roofGroup:f,atticGroup:d,materials:p}=c;for(;u.children.length;)u.remove(u.children[0]);for(;f.children.length;)f.remove(f.children[0]);for(;d.children.length;)d.remove(d.children[0]);const v=kn.width,y=kn.depth,m=-v/2,h=-y/2,x=kn.wallHeight,g=t.structure==="option2",S=g?p.andoConcrete:p.timberExterior,M=g?p.andoConcrete:p.boardConcrete,C=new se(new me(v,.24,y),p.oakInterior);C.position.set(0,.12,0),C.receiveShadow=!0,u.add(C);const A=new se(new me(.4,x,y+.5),M);A.position.set(m+.2,.24+x/2,0),A.castShadow=!0,A.receiveShadow=!0,u.add(A);const P=new se(new me(v+.5,x,.38),M);P.position.set(0,.24+x/2,h+.19),P.castShadow=!0,P.receiveShadow=!0,u.add(P);const w=new se(new me(.3,x,2.55),S);w.position.set(m+v-.15,.24+x/2,h+1.275),w.castShadow=!0,u.add(w),[3.2,6.4,12.2].forEach(E=>{const F=new se(new me(.32,x,.32),M);F.position.set(m+E,.24+x/2,h+y-.16),F.castShadow=!0,u.add(F)}),[{x1:.4,x2:3.04},{x1:3.36,x2:6.24},{x1:6.56,x2:12.04}].forEach(E=>{const F=E.x2-E.x1,re=m+(E.x1+E.x2)/2,ee=new se(new me(F,x-.35,.08),p.glass);ee.position.set(re,.24+(x-.35)/2,h+y-.14),u.add(ee);const ne=new se(new me(F,.12,.16),p.darkFrame);ne.position.set(re,.24+x-.26,h+y-.14),u.add(ne);const ye=new se(new me(.08,x-.35,.14),p.darkFrame);ye.position.set(re,.24+(x-.35)/2,h+y-.14),u.add(ye)});const T=new se(new me(1.9,x-.2,.08),p.glass);T.position.set(m+13.2,.24+(x-.2)/2,h+y-.1),u.add(T);const O=new se(new me(.08,x-.2,4.15),p.glass);O.position.set(m+v-.08,.24+(x-.2)/2,h+4.65),u.add(O);const j=new se(new me(.14,x,.14),p.darkFrame);j.position.set(m+v-.08,.24+x/2,h+y-.08),u.add(j);const Q=g?p.oakInterior:new $e({color:"#ece8e1",roughness:.88}),D=(E,F,re,ee,ne=x-.15)=>{const ye=new se(new me(re,ne,ee),Q);ye.position.set(m+E+re/2,.24+ne/2,h+F+ee/2),ye.castShadow=!0,u.add(ye)},W=(E,F,re,ee)=>{const ne=x-2.25,ye=new se(new me(re,ne,ee),Q);ye.position.set(m+E+re/2,.24+2.1+ne/2,h+F+ee/2),u.add(ye)};D(3.15,.35,.14,1.8),W(3.15,2.15,.14,.9),D(3.15,3.05,.14,3.5),D(.4,2.05,.6,.14),W(1,2.05,.85,.14),D(1.85,2.05,1.3,.14),D(6.35,.35,.14,.8),W(6.35,1.15,.14,.9),D(6.35,2.05,.14,.85),D(6.35,3.3,.14,3.2),D(12.15,.35,.14,1.2),W(12.15,1.55,.14,.8),D(12.15,2.5,.14,.85),W(12.15,3.35,.14,1.35),D(12.15,4.7,.14,1.9);const $=new se(new me(.12,2.15,1.35),p.darkFrame);$.position.set(m+12.22,.24+1.075,h+4.025),u.add($);const Z=new se(new me(.16,1.92,1.12),p.glass);Z.position.set(m+12.22,.24+1.08,h+4.025),u.add(Z);const z=new $e({color:"#8f6b47",roughness:.7}),V=new $e({color:"#d8d2c7",roughness:.9}),H=new $e({color:"#e5e7eb",roughness:.5}),I=new se(new me(4.6,.88,.65),H);I.position.set(m+9,.68,h+.72),u.add(I);const G=new se(new me(2.4,.88,.75),H);G.position.set(m+8.6,.68,h+1.85),u.add(G);const ge=new se(new me(2.3,.74,1),z);ge.position.set(m+8.8,.61,h+3.05),u.add(ge);const xe=new se(new me(3,.75,.9),V);xe.position.set(m+8.9,.62,h+5),u.add(xe);const Me=new se(new me(1.85,.55,2.1),V);Me.position.set(m+1.45,.52,h+4.5),u.add(Me);const Ae=v+kn.eaveOverhangOther*2,Ce=kn.roofThickness,Ne=.24+x+Ce/2;if(t.archStyle==="ando"){const E=new se(new me(Ae,Ce,.95),M);E.position.set(0,Ne,h-.35+.475),E.castShadow=!0,f.add(E);const F=new se(new me(9.2,.14,.5),p.glass);F.position.set(m+7.5,Ne+.08,h+.85),f.add(F);const re=y+kn.eaveOverhangSouth-.75,ee=new se(new me(Ae,Ce,re),M);ee.position.set(0,Ne,h+1.1+re/2),ee.castShadow=!0,ee.receiveShadow=!0,f.add(ee);const ne=new se(new me(Ae-.16,.04,1.35),p.oakInterior);ne.position.set(0,Ne-Ce/2-.01,h+y+.52),f.add(ne)}else if(t.archStyle==="hanokModern"){const E=new $e({color:"#374151",roughness:.62,metalness:.22}),F=y+2.35,re=v+1.5,ee=1.95,ne=new Lo;ne.moveTo(-F/2,0),ne.lineTo(F/2,0),ne.lineTo(0,ee),ne.closePath();const ye=new Is(ne,{depth:re,bevelEnabled:!1});ye.translate(0,.24+x-.05,-re/2),ye.rotateY(Math.PI/2);const oe=new se(ye,E);oe.position.z=.28,oe.castShadow=!0,oe.receiveShadow=!0,f.add(oe);const de=new $e({color:"#a1754c",roughness:.72});for(let he=-7;he<=7;he++){const te=new se(new me(.1,.12,1.55),de);te.position.set(he*.98,.24+x-.06,h+y+.72),f.add(te)}const N=new se(new me(v+.3,.14,1.4),p.oakInterior);N.position.set(0,.22,h+y+.7),N.receiveShadow=!0,u.add(N)}else{const F=new $e({color:"#475569",roughness:.5,metalness:.35}),re=y+1.85,ee=new se(new me(Ae+.4,.28,re),F);ee.position.set(0,.24+x+.85,.35),ee.rotation.x=.21,ee.castShadow=!0,ee.receiveShadow=!0,f.add(ee);const ne=new se(new me(v-.6,1.15,.12),p.glass);ne.position.set(0,.24+x+.75,h+.22),f.add(ne);const ye=new $e({color:"#1e3a5f",roughness:.18,metalness:.7});for(let oe=0;oe<6;oe++){const de=new se(new me(1.75,.06,2.2),ye);de.position.set(-4.8+oe*1.92,.24+x+.84,1.15),de.rotation.x=.21,f.add(de)}}const Ue=m+5.6,Ve=h+2.3,be=Ne+Ce/2,L=4.8,ae=3.6,Y=1.85,le=new se(new me(L,Y+.25,.24),M);le.position.set(Ue,be+(Y+.25)/2,Ve-ae/2+.12),le.castShadow=!0,d.add(le);const ie=new se(new me(.24,Y,ae),M);ie.position.set(Ue-L/2+.12,be+Y/2,Ve),ie.castShadow=!0,d.add(ie);const Pe=new se(new me(.24,Y,ae),S);Pe.position.set(Ue+L/2-.12,be+Y/2,Ve),Pe.castShadow=!0,d.add(Pe);const _e=new se(new me(L-.48,Y-.45,.08),p.glass);_e.position.set(Ue,be+(Y-.45)/2+.15,Ve+ae/2-.1),d.add(_e);const Ee=.24,Oe=new se(new me(1,.2,ae+.5),M);Oe.position.set(Ue-L/2+.5,be+Y,Ve),Oe.rotation.x=Ee,Oe.castShadow=!0,d.add(Oe);const We=new se(new me(1,.2,ae+.5),M);We.position.set(Ue+L/2-.5,be+Y,Ve),We.rotation.x=Ee,We.castShadow=!0,d.add(We);const ot=new se(new me(2.8,.08,ae-.5),p.glass);ot.position.set(Ue,be+Y+.04,Ve),ot.rotation.x=Ee,d.add(ot);const b=new se(new me(.08,.12,ae-.5),p.darkFrame);b.position.set(Ue,be+Y+.05,Ve),b.rotation.x=Ee,d.add(b)},[t.structure,t.archStyle]),Pt.useEffect(()=>{const c=r.current;if(!c)return;const{scene:u,sunLight:f,sunOrb:d,hemiLight:p,interiorWarmLight:v,starField:y,roofGroup:m,atticGroup:h,splitLineMesh:x,nongmakGroup:g,outdoorKitchenGroup:S,sightlineGroup:M,barrierFreeGroup:C}=c;m.visible=t.showRoof,h.visible=t.hasAttic&&t.showRoof,M.visible=t.showSightlines,C.visible=t.showBarrierFree;const A=hx(t.conversionPyeong),[P,w]=Jh(A);if(x.position.set((P+w)/2,.06,A),x.scale.x=(w-P)/20,g.position.set(t.nongmakPos.x,0,t.nongmakPos.z),S.position.set(t.nongmakPos.x+4.3,0,t.nongmakPos.z-2.2),S.visible=t.hasOutdoorKitchen,t.nightMode){const H=new Ye("#0b132b");u.background=H,u.fog instanceof jo&&u.fog.color.copy(H),f.intensity=.14,f.color.set("#93c5fd"),f.position.set(-18,36,22),d.visible=!1,p.intensity=.2,v.intensity=2.6,y.visible=!0;return}y.visible=!1,v.intensity=0;const{altitudeDeg:T,azimuthDeg:O}=fc(t.season,t.solarHour),j=Math.max(3,T)*Math.PI/180,Q=(O-t.northAngleDeg)*Math.PI/180,D=58,W=D*Math.cos(j)*Math.sin(Q),$=D*Math.sin(j),Z=-D*Math.cos(j)*Math.cos(Q);f.position.set(W,$,Z),d.position.set(W*1.35,$*1.35,Z*1.35),d.visible=t.showSunRay&&T>0;const z=Math.max(0,Math.min(1,T/45)),V=new Ye("#c8b6a6").lerp(new Ye("#d6e5f2"),z);T<=1&&V.set("#2c3a4f"),u.background=V,u.fog instanceof jo&&u.fog.color.copy(V),f.intensity=T<=0?.15:.8+z*1.45,f.color.set("#ffcf96").lerp(new Ye("#fff9ee"),z),p.intensity=T<=0?.25:.45+z*.25},[t.showRoof,t.hasAttic,t.hasOutdoorKitchen,t.nightMode,t.showSightlines,t.showBarrierFree,t.conversionPyeong,t.nongmakPos,t.season,t.solarHour,t.northAngleDeg,t.showSunRay]),Pt.useEffect(()=>{const c=r.current;if(!c)return;const u=ju[e];c.camera.position.set(...u.pos),c.controls.target.set(...u.target),c.controls.update()},[e,n]);const s=fc(t.season,t.solarHour),o=Math.floor(t.solarHour),a=Math.round((t.solarHour-o)*60),l=`${String(o).padStart(2,"0")}:${String(a).padStart(2,"0")}`;return _.jsxs("div",{className:"scene3d-wrap",children:[_.jsx("div",{ref:i,className:"scene3d-canvas"}),_.jsxs("div",{className:"scene3d-hud",children:[_.jsxs("div",{className:"hud-pill",children:[_.jsx("strong",{children:"3D 안도 다다오 뷰어 (경계 평행 남동향 19.5° · 운악산 정면)"}),_.jsx("span",{children:t.nightMode?"포천 화현면 야간 별자리 모드 ★":`방위 N ${t.northAngleDeg}° · 태양 고도 ${Math.max(0,s.altitudeDeg).toFixed(1)}° (${l})`})]}),_.jsx("div",{className:"hud-hint",children:"드래그: 회전 · 우클릭: 이동 · 스크롤: 줌"})]})]})},a0=({config:t,onUpdateConfig:e,onJumpToFloor:n})=>{const i=Pt.useRef(null),[r,s]=Pt.useState(!1),o=hx(t.conversionPyeong),[a,l]=Jh(o),c=Math.round((af-t.conversionPyeong)*10)/10,u=Math.round(t.conversionPyeong*ya),f=Math.round(c*ya),d=fc(t.season,t.solarHour),p=(d.azimuthDeg-t.northAngleDeg)*Math.PI/180,v=Math.sin(p),y=-Math.cos(p),m=rn.map(C=>`${C.x.toFixed(1)},${C.z.toFixed(1)}`).join(" "),h=Qh(o,!0).map(C=>`${C.x.toFixed(1)},${C.z.toFixed(1)}`).join(" "),x=Qh(o,!1).map(C=>`${C.x.toFixed(1)},${C.z.toFixed(1)}`).join(" "),g=C=>{if(!r||!i.current)return;const A=i.current.createSVGPoint();A.x=C.clientX,A.y=C.clientY;const P=i.current.getScreenCTM();if(!P)return;const w=A.matrixTransform(P.inverse()),T=Math.max(-22,Math.min(26,w.y)),[O,j]=Jh(T),Q=Math.max(O+2.5,Math.min(j-2.5,w.x));e({nongmakPos:{x:Math.round(Q*10)/10,z:Math.round(T*10)/10}})},S=kn.width,M=kn.depth;return _.jsxs("div",{className:"plan-canvas-wrap",children:[_.jsxs("div",{className:"plan-floating-badge",children:[_.jsx("span",{children:"화현리 510-3 실측 배치도 (경계 평행 남동향 19.5° · 운악산 정면)"}),_.jsxs("span",{className:"badge-sub",children:["북측 대지 ",t.conversionPyeong,"평 (",u,"㎡) · 남측 농지 유지 ",c,"평 (",f,"㎡)"]})]}),_.jsxs("svg",{ref:i,viewBox:"-29 -40 58 81",className:"arch-svg",onPointerMove:g,onPointerUp:()=>s(!1),onPointerLeave:()=>s(!1),children:[_.jsxs("defs",{children:[_.jsxs("pattern",{id:"gravelPattern",width:"1.2",height:"1.2",patternUnits:"userSpaceOnUse",children:[_.jsx("rect",{width:"1.2",height:"1.2",fill:"#d8d4cc"}),_.jsx("circle",{cx:"0.3",cy:"0.3",r:"0.12",fill:"#9c968b"}),_.jsx("circle",{cx:"0.9",cy:"0.5",r:"0.1",fill:"#b4aea3"}),_.jsx("circle",{cx:"0.5",cy:"0.95",r:"0.11",fill:"#8b857a"})]}),_.jsxs("pattern",{id:"farmRows",width:"2.2",height:"1.8",patternUnits:"userSpaceOnUse",children:[_.jsx("rect",{width:"2.2",height:"1.8",fill:"#e4eadc"}),_.jsx("line",{x1:"0",y1:"0.9",x2:"2.2",y2:"0.9",stroke:"#b9c8a8",strokeWidth:"0.22"})]}),_.jsxs("pattern",{id:"waterRipples",width:"1.6",height:"0.8",patternUnits:"userSpaceOnUse",children:[_.jsx("rect",{width:"1.6",height:"0.8",fill:"#b8d5df"}),_.jsx("line",{x1:"0.2",y1:"0.4",x2:"1.2",y2:"0.4",stroke:"#8eb8c8",strokeWidth:"0.09"})]}),_.jsxs("pattern",{id:"neighborHatch",width:"1.4",height:"1.4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:[_.jsx("rect",{width:"1.4",height:"1.4",fill:"#d9cfd0"}),_.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"1.4",stroke:"#b09195",strokeWidth:"0.25"})]}),_.jsx("marker",{id:"arrowGreen",viewBox:"0 0 10 10",refX:"7",refY:"5",markerWidth:"4.5",markerHeight:"4.5",orient:"auto",children:_.jsx("path",{d:"M 0 1 L 10 5 L 0 9 z",fill:"#2e7d5b"})}),_.jsx("marker",{id:"arrowAmber",viewBox:"0 0 10 10",refX:"7",refY:"5",markerWidth:"4.5",markerHeight:"4.5",orient:"auto",children:_.jsx("path",{d:"M 0 1 L 10 5 L 0 9 z",fill:"#d97706"})})]}),_.jsxs("g",{stroke:"#e5e2dc",strokeWidth:"0.06",children:[Array.from({length:28},(C,A)=>{const P=-28+A*2;return _.jsx("line",{x1:P,y1:-38,x2:P,y2:40},`gx-${P}`)}),Array.from({length:40},(C,A)=>{const P=-38+A*2;return _.jsx("line",{x1:-28,y1:P,x2:28,y2:P},`gy-${P}`)})]}),_.jsxs("g",{children:[_.jsx("path",{d:"M 6.0,-40 L 11.2,-40 L 11.2,-26.5 L 6.0,-26.5 Z",fill:"#e6e4df",stroke:"#b7b3aa",strokeWidth:"0.16"}),_.jsx("text",{x:"8.6",y:"-33.5",fontSize:"1.05",fill:"#57534e",textAnchor:"middle",transform:"rotate(-90 8.6 -33.5)",children:"북측 진입도로 (배상면주가 방면)"})]}),_.jsxs("g",{children:[_.jsx("rect",{x:-23.5,y:-35,width:11.5,height:13.5,fill:"url(#neighborHatch)",stroke:"#9a5c63",strokeWidth:"0.28",rx:"0.3"}),_.jsx("text",{x:-17.7,y:-27.8,fontSize:"1.25",fontWeight:"700",fill:"#7a373f",textAnchor:"middle",children:"인접 4층 건물"}),_.jsx("text",{x:-17.7,y:-25.8,fontSize:"0.95",fill:"#7a373f",textAnchor:"middle",children:"(북서측 · 차폐 대상)"})]}),_.jsxs("g",{children:[_.jsx("rect",{x:13.5,y:-36.5,width:7.5,height:17.5,fill:"url(#neighborHatch)",stroke:"#9a5c63",strokeWidth:"0.22",rx:"0.3"}),_.jsx("text",{x:17.2,y:-27.5,fontSize:"1.05",fontWeight:"600",fill:"#7a373f",textAnchor:"middle",transform:"rotate(-90 17.2 -27.5)",children:"인접 창고·건물 (북동측)"})]}),_.jsxs("g",{children:[_.jsx("rect",{x:-27.5,y:-19.5,width:9,height:15.5,fill:"url(#neighborHatch)",stroke:"#9a5c63",strokeWidth:"0.24",rx:"0.3"}),_.jsx("text",{x:-23,y:-11.8,fontSize:"1.05",fontWeight:"700",fill:"#7a373f",textAnchor:"middle",transform:"rotate(-90 -23.0 -11.8)",children:"서측 대형 흰색 창고"})]}),_.jsxs("g",{children:[_.jsx("polygon",{points:"8.6,-8.5 23.0,-8.5 25.5,20.0 15.6,20.0",fill:"#ede4d5",stroke:"#b48a5a",strokeWidth:"0.18",strokeDasharray:"0.6 0.35"}),_.jsx("rect",{x:15,y:-1.5,width:7,height:9.5,fill:"#d6c5b3",stroke:"#7c5d41",strokeWidth:"0.2",rx:"0.25"}),_.jsx("text",{x:18.5,y:3.4,fontSize:"0.92",fontWeight:"600",fill:"#5c4028",textAnchor:"middle",children:"동측 목조건물"}),_.jsx("text",{x:18.5,y:5,fontSize:"0.78",fill:"#7c5d41",textAnchor:"middle",children:"(절토면 +1.8m)"}),_.jsx("text",{x:12.4,y:13.5,fontSize:"0.82",fontWeight:"600",fill:"#92400e",textAnchor:"middle",transform:"rotate(78 12.4 13.5)",children:"조경석 옹벽·배수로 권장"})]}),_.jsxs("g",{opacity:"0.85",children:[_.jsx("ellipse",{cx:-10.5,cy:22,rx:8.5,ry:11,fill:"#d3e3c8",stroke:"#4d7c46",strokeWidth:"0.18",strokeDasharray:"0.7 0.4"}),_.jsx("text",{x:-10.5,y:22.3,fontSize:"1.0",fontWeight:"700",fill:"#2f5d34",textAnchor:"middle",children:"남서측 소나무 숲 사면"})]}),_.jsxs("g",{opacity:"0.92",children:[_.jsx("path",{d:"M -18 38.0 Q -2 34.0 10 36.2 T 26 33.0",fill:"none",stroke:"#5a7f6c",strokeWidth:"0.4",strokeDasharray:"0.9 0.5"}),_.jsx("text",{x:"6",y:"39.2",fontSize:"1.32",fontWeight:"700",fill:"#2f5d47",textAnchor:"middle",children:"▼ 남동향(19.5°) · 운악산 정상 정면 조망 (차경) ▼"})]}),_.jsx("polygon",{points:x,fill:"url(#farmRows)",stroke:"none"}),_.jsx("polygon",{points:h,fill:"#f2efe9",stroke:"none"}),_.jsx("path",{d:`M 6.0,-27.2 L 10.6,-28.7 L 9.5,-3.0 L ${t.nongmakPos.x+2.8},${t.nongmakPos.z+1.8} L ${t.nongmakPos.x+2.8},${t.nongmakPos.z-1.8} L 5.6,-5.5 L 5.6,-24.0 Z`,fill:"url(#gravelPattern)",stroke:"#9c9589",strokeWidth:"0.16"}),_.jsxs("g",{children:[_.jsxs("g",{transform:`translate(6.6, -24.2) rotate(${No})`,children:[_.jsx("rect",{x:-2.6,y:-2.5,width:2.6,height:5,fill:"#e2e8f0",fillOpacity:"0.86",stroke:"#334155",strokeWidth:"0.16",strokeDasharray:"0.45 0.25"}),_.jsx("rect",{x:0,y:-2.5,width:2.6,height:5,fill:"#e2e8f0",fillOpacity:"0.86",stroke:"#334155",strokeWidth:"0.16",strokeDasharray:"0.45 0.25"}),_.jsx("text",{x:-1.3,y:.15,fontSize:"0.72",fontWeight:"700",fill:"#1e293b",textAnchor:"middle",children:"ES300h"}),_.jsx("text",{x:1.3,y:.15,fontSize:"0.78",fontWeight:"700",fill:"#1e293b",textAnchor:"middle",children:"포터"})]}),_.jsx("text",{x:13.5,y:-23.5,fontSize:"0.82",fontWeight:"700",fill:"#1e293b",textAnchor:"middle",children:"병렬 2대 주차 (카포트)"}),_.jsx("text",{x:13.5,y:-22,fontSize:"0.7",fill:"#475569",textAnchor:"middle",children:"본채 이격 1.1m · 간섭 없음"}),_.jsx("text",{x:1.2,y:-2.5,fontSize:"0.76",fontWeight:"600",fill:"#57534e",textAnchor:"middle",children:"명절 추가 주차·회차 공간 (2~3대)"})]}),_.jsxs("g",{children:[_.jsx("line",{x1:"-16.8",y1:"-19.1",x2:"10.5",y2:"-28.8",stroke:"#16a34a",strokeWidth:"0.38"}),_.jsx("line",{x1:"-16.5",y1:"-18.5",x2:"10.2",y2:"-28.0",stroke:"#78716c",strokeWidth:"0.85",strokeDasharray:"1.2 0.25"}),_.jsx("rect",{x:"-4.5",y:"-22.4",width:"1.4",height:"1.0",fill:"#4b5563",stroke:"#111827",strokeWidth:"0.12",transform:`rotate(${No} -4.5 -22.4)`}),_.jsx("text",{x:"-5.5",y:"-24.6",fontSize:"0.82",fontWeight:"600",fill:"#15803d",textAnchor:"middle",transform:`rotate(${No} -5.5 -24.6)`,children:"직선 보강블록 · 초록펜스 · 우수집수정"})]}),[{x:11.2,y:16.5,r:1.5},{x:6.2,y:26.5,r:1.55},{x:10.6,y:22,r:1.35},{x:-1.8,y:13.5,r:1.35}].map((C,A)=>_.jsxs("g",{children:[_.jsx("circle",{cx:C.x,cy:C.y,r:C.r,fill:"#9fc088",fillOpacity:"0.55",stroke:"#5b7f48",strokeWidth:"0.14"}),_.jsx("circle",{cx:C.x,cy:C.y,r:.22,fill:"#5b7f48"})]},`tree-${A}`)),_.jsxs("g",{className:"draggable-nongmak",style:{cursor:"grab"},onPointerDown:C=>{C.stopPropagation(),s(!0)},transform:`translate(${t.nongmakPos.x}, ${t.nongmakPos.z}) rotate(-22.2)`,children:[_.jsx("rect",{x:-1.95,y:-4.25,width:3.9,height:8.5,fill:"#94a3b8",stroke:"#1e293b",strokeWidth:"0.24",rx:"0.15"}),_.jsx("line",{x1:0,y1:-4.25,x2:0,y2:4.25,stroke:"#334155",strokeWidth:"0.14"}),_.jsx("line",{x1:1.95,y1:-1.8,x2:1.95,y2:2.2,stroke:"#0ea5e9",strokeWidth:"0.28"}),_.jsx("polygon",{points:"2.7,0.2 2.1,-0.25 2.1,0.65",fill:"#0f172a"}),_.jsx("text",{x:0,y:.2,fontSize:"0.86",fontWeight:"700",fill:"#0f172a",textAnchor:"middle",transform:"rotate(-90 0 0.2)",children:"완성 농막 (10평)"}),_.jsx("text",{x:0,y:5.5,fontSize:"0.74",fill:"#475569",textAnchor:"middle",children:"서측 경계 평행 · 길쪽 정면"})]}),t.hasOutdoorKitchen&&_.jsxs("g",{transform:`translate(${t.nongmakPos.x+4.3}, ${t.nongmakPos.z-2.2}) rotate(-22.2)`,children:[_.jsx("rect",{x:-1.8,y:-1.35,width:3.6,height:2.7,fill:"#fef3c7",fillOpacity:"0.85",stroke:"#b45309",strokeWidth:"0.18",strokeDasharray:"0.35 0.2",rx:"0.15"}),_.jsx("rect",{x:-1.55,y:-1.1,width:3.1,height:.65,fill:"#cbd5e1",stroke:"#475569",strokeWidth:"0.08"}),_.jsx("text",{x:0,y:.45,fontSize:"0.76",fontWeight:"700",fill:"#92400e",textAnchor:"middle",children:"외부 주방·파고라"}),_.jsx("text",{x:0,y:1.15,fontSize:"0.62",fill:"#b45309",textAnchor:"middle",children:"싱크·바비큐·김장"})]}),_.jsxs("g",{children:[_.jsx("line",{x1:a-.8,y1:o,x2:l+.8,y2:o,stroke:"#c2410c",strokeWidth:"0.28",strokeDasharray:"0.85 0.45"}),_.jsx("rect",{x:l+1.2,y:o-1.1,width:"9.0",height:"2.2",rx:"0.3",fill:"#fff7ed",stroke:"#c2410c",strokeWidth:"0.14"}),_.jsxs("text",{x:l+5.7,y:o+.35,fontSize:"0.88",fontWeight:"600",fill:"#9a3412",textAnchor:"middle",children:["가분할선 (",t.conversionPyeong,"평)"]})]}),_.jsxs("g",{transform:`translate(${mn.x}, ${mn.z}) rotate(${No})`,children:[_.jsx("rect",{x:-S/2+5.6,y:M/2+1.3,width:6.2,height:2.6,fill:"url(#waterRipples)",stroke:"#4d7e91",strokeWidth:"0.2"}),_.jsx("text",{x:-S/2+8.7,y:M/2+2.9,fontSize:"0.9",fontWeight:"600",fill:"#1e4e61",textAnchor:"middle",children:"수공간 (Water Basin)"}),_.jsx("rect",{x:-S/2,y:M/2,width:S,height:1.3,fill:"#d9d4cb",stroke:"#8a847a",strokeWidth:"0.14"}),_.jsx("rect",{x:S/2,y:-M/2+3.6,width:2.5,height:2.3,fill:t.showBarrierFree?"#fde68a":"#d6d3cd",stroke:t.showBarrierFree?"#d97706":"#78716c",strokeWidth:"0.18"}),_.jsx("text",{x:S/2+1.25,y:-M/2+5,fontSize:"0.72",fontWeight:"700",fill:"#78350f",textAnchor:"middle",children:"램프"}),_.jsxs("g",{className:"clickable-house",style:{cursor:"pointer"},onClick:n,children:[_.jsx("rect",{x:-S/2-.35,y:-M/2-.35,width:S+.7,height:M+1.5,fill:"none",stroke:"#52525b",strokeWidth:"0.15",strokeDasharray:"0.45 0.3"}),_.jsx("rect",{x:-S/2,y:-M/2,width:S,height:M,fill:t.structure==="option2"?"#b8bcc0":"#d6cdc0",stroke:"#1f2937",strokeWidth:"0.32"}),_.jsx("rect",{x:-S/2,y:-M/2,width:S,height:.55,fill:"#374151"}),_.jsx("rect",{x:-S/2,y:-M/2,width:.55,height:M,fill:"#374151"}),_.jsx("rect",{x:-S/2+3.2,y:-M/2+1,width:8.6,height:.42,fill:"#e0f2fe",stroke:"#0284c7",strokeWidth:"0.1"}),t.hasAttic&&_.jsx("rect",{x:-S/2+3.2,y:-M/2+.5,width:4.8,height:3.6,fill:"#fef08a",fillOpacity:"0.35",stroke:"#ca8a04",strokeWidth:"0.18",strokeDasharray:"0.4 0.25"}),_.jsx("rect",{x:S/2-2,y:-M/2+2.5,width:2,height:4.3,fill:"#bae6fd",fillOpacity:"0.6",stroke:"#0369a1",strokeWidth:"0.16"}),_.jsxs("text",{x:-.6,y:.1,fontSize:"1.15",fontWeight:"700",fill:"#111827",textAnchor:"middle",children:["본채 (남동향 29.2평",t.hasAttic?"+다락":"",")"]}),_.jsx("text",{x:-.6,y:1.45,fontSize:"0.8",fill:"#374151",textAnchor:"middle",children:"뒤쪽 직선 경계 평행 정렬 (-19.5°)"}),_.jsx("text",{x:-.6,y:2.55,fontSize:"0.7",fill:"#1d4ed8",textAnchor:"middle",children:"클릭하여 평면도 보기 →"})]}),t.showSightlines&&_.jsxs("g",{pointerEvents:"none",children:[_.jsx("polygon",{points:`${-S/2+8.7},${M/2} ${-S/2-1.5},${M/2+44} ${S/2+8},${M/2+44}`,fill:"#10b981",fillOpacity:"0.11",stroke:"#059669",strokeWidth:"0.16",strokeDasharray:"0.6 0.4"}),_.jsx("line",{x1:-S/2+8.7,y1:M/2+.2,x2:-S/2+8.7,y2:M/2+38,stroke:"#059669",strokeWidth:"0.32",markerEnd:"url(#arrowGreen)"}),_.jsx("path",{d:`M ${-S/2-.7},${M/2+.4} L ${-S/2-.7},${-M/2-.7} L ${S/2+.4},${-M/2-.7}`,fill:"none",stroke:"#dc2626",strokeWidth:"0.42"})]})]}),_.jsx("polygon",{points:m,fill:"none",stroke:"#1d4ed8",strokeWidth:"0.42"}),_.jsxs("text",{x:3.8,y:6.5,fontSize:"1.15",fontWeight:"700",fill:"#365314",textAnchor:"middle",children:["남측 농지 유지 구역 (",c,"평 · 텃밭/유실수)"]}),t.showSunRay&&!t.nightMode&&d.altitudeDeg>2&&_.jsxs("g",{children:[_.jsx("line",{x1:mn.x+v*16,y1:mn.z+y*16,x2:mn.x+v*8,y2:mn.z+y*8,stroke:"#d97706",strokeWidth:"0.35",markerEnd:"url(#arrowAmber)"}),_.jsx("circle",{cx:mn.x+v*16.8,cy:mn.z+y*16.8,r:"1.05",fill:"#fbbf24",stroke:"#d97706",strokeWidth:"0.2"})]}),_.jsxs("g",{transform:`translate(-24.0, -34.5) rotate(${t.northAngleDeg})`,children:[_.jsx("circle",{cx:"0",cy:"0",r:"2.7",fill:"#ffffff",fillOpacity:"0.92",stroke:"#334155",strokeWidth:"0.18"}),_.jsx("polygon",{points:"0,-2.1 0.55,0.2 0,-0.25 -0.55,0.2",fill:"#dc2626"}),_.jsx("polygon",{points:"0,2.1 0.55,-0.2 0,0.25 -0.55,-0.2",fill:"#94a3b8"}),_.jsx("text",{x:"0",y:"-2.9",fontSize:"1.15",fontWeight:"700",fill:"#dc2626",textAnchor:"middle",children:"N"})]})]})]})},l0=({config:t,onSelectRoom:e})=>{const n=kn.width,i=kn.depth;return _.jsxs("div",{className:"plan-canvas-wrap",children:[_.jsxs("div",{className:"plan-floating-badge",children:[_.jsxs("span",{children:["단층 29.2평 평면도 (3-Bay 남향 · 96.6㎡",t.hasAttic?" + 별자리 다락 5.5평":"",")"]}),_.jsx("span",{className:"badge-sub",children:"서측 4층 빌라 차단벽 · 북측 텃밭 보조출입 · 전 구간 단차 0mm"})]}),_.jsxs("svg",{viewBox:"-2.6 -2.4 19.6 13.0",className:"arch-svg",children:[_.jsxs("defs",{children:[_.jsxs("pattern",{id:"concHatch",width:"0.35",height:"0.35",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:[_.jsx("rect",{width:"0.35",height:"0.35",fill:"#64748b"}),_.jsx("line",{x1:"0",y1:"0",x2:"0",y2:"0.35",stroke:"#334155",strokeWidth:"0.08"})]}),_.jsxs("pattern",{id:"woodWallHatch",width:"0.4",height:"0.4",patternUnits:"userSpaceOnUse",children:[_.jsx("rect",{width:"0.4",height:"0.4",fill:"#9c8a72"}),_.jsx("line",{x1:"0",y1:"0.2",x2:"0.4",y2:"0.2",stroke:"#6e5e49",strokeWidth:"0.06"})]}),_.jsxs("pattern",{id:"waterMini",width:"0.8",height:"0.4",patternUnits:"userSpaceOnUse",children:[_.jsx("rect",{width:"0.8",height:"0.4",fill:"#c7e2ec"}),_.jsx("line",{x1:"0.1",y1:"0.2",x2:"0.6",y2:"0.2",stroke:"#7fb3c6",strokeWidth:"0.05"})]})]}),_.jsxs("g",{children:[_.jsx("rect",{x:3.2,y:-1.65,width:3.2,height:1.25,fill:"#e4eadc",stroke:"#65a30d",strokeWidth:"0.05",strokeDasharray:"0.16 0.1"}),_.jsx("text",{x:4.8,y:-1.1,fontSize:"0.28",fontWeight:"700",fill:"#3f6212",textAnchor:"middle",children:"↑ 북측 넓은 텃밭 · 기존 농막 직결"}),_.jsx("text",{x:4.8,y:-.68,fontSize:"0.22",fill:"#4d7c0f",textAnchor:"middle",children:"(다용도실 외부 보조 출입문)"})]}),_.jsx("text",{x:-1.55,y:i/2,fontSize:"0.33",fontWeight:"700",fill:"#991b1b",textAnchor:"middle",transform:`rotate(-90 -1.55 ${i/2})`,children:"서측: 4층 빌라 시선·서향 차단벽 (무창)"}),_.jsx("rect",{x:0,y:i,width:n,height:1.25,fill:"#e6e1d8",stroke:"#9ca3af",strokeWidth:"0.05"}),_.jsx("text",{x:3,y:i+.72,fontSize:"0.28",fill:"#57534e",textAnchor:"middle",children:"남측 외부 테라스 (단차 0mm · 운악산 조망)"}),_.jsx("rect",{x:6,y:i+1.25,width:6,height:1.65,fill:"url(#waterMini)",stroke:"#4d7e91",strokeWidth:"0.06"}),_.jsx("text",{x:9,y:i+2.2,fontSize:"0.32",fontWeight:"600",fill:"#1e4e61",textAnchor:"middle",children:"얕은 수공간 (Water Basin · 하늘·운악산 반사)"}),_.jsxs("g",{children:[_.jsx("rect",{x:12.2,y:i+1.25,width:2,height:2.1,fill:t.showBarrierFree?"#fef3c7":"#e2dfd9",stroke:t.showBarrierFree?"#d97706":"#78716c",strokeWidth:"0.06"}),_.jsx("line",{x1:13.2,y1:i+3.05,x2:13.2,y2:i+1.55,stroke:"#b45309",strokeWidth:"0.07"}),_.jsx("polygon",{points:`13.2,${i+1.45} 12.96,${i+1.85} 13.44,${i+1.85}`,fill:"#b45309"}),_.jsx("text",{x:13.2,y:i+2.55,fontSize:"0.25",fontWeight:"700",fill:"#78350f",textAnchor:"middle",children:"1:12 램프"}),_.jsx("text",{x:13.2,y:i+3,fontSize:"0.2",fill:"#92400e",textAnchor:"middle",children:"남측 진입 연결"})]}),dc.map(r=>{const s=t.selectedRoomId===r.id;return _.jsxs("g",{style:{cursor:"pointer"},onClick:()=>e(s?null:r.id),children:[_.jsx("rect",{x:r.x,y:r.z,width:r.w,height:r.d,fill:r.color,stroke:s?"#2563eb":"#94a3b8",strokeWidth:s?.14:.05}),s&&_.jsx("rect",{x:r.x+.06,y:r.z+.06,width:r.w-.12,height:r.d-.12,fill:"#3b82f6",fillOpacity:"0.12",pointerEvents:"none"})]},r.id)}),_.jsxs("g",{stroke:"#64748b",strokeWidth:"0.04",fill:"#ffffff",fillOpacity:"0.72",pointerEvents:"none",children:[_.jsx("rect",{x:.45,y:3.4,width:1.85,height:2.1,rx:"0.08"}),_.jsx("rect",{x:.6,y:3.52,width:.7,height:.38,rx:"0.06",fill:"#e2e8f0"}),_.jsx("rect",{x:1.45,y:3.52,width:.7,height:.38,rx:"0.06",fill:"#e2e8f0"}),_.jsx("rect",{x:.22,y:.25,width:1.25,height:.55,fill:"#cbd5e1"}),_.jsx("rect",{x:1.75,y:.25,width:1.25,height:.9,fill:"#e0f2fe"}),_.jsx("circle",{cx:2.6,cy:1.85,r:.24}),_.jsx("rect",{x:3.38,y:.28,width:.75,height:.65,fill:"#cbd5e1"}),_.jsx("rect",{x:4.2,y:.28,width:.75,height:.65,fill:"#cbd5e1"}),_.jsx("rect",{x:5.05,y:.28,width:.65,height:.65,fill:"#e2e8f0"}),_.jsx("rect",{x:3.45,y:3.45,width:1.45,height:.65,rx:"0.05"}),_.jsx("rect",{x:3.55,y:4.85,width:1.8,height:1.1,rx:"0.08"}),_.jsx("path",{d:"M 6.65 0.35 L 11.45 0.35 L 11.45 2.15 L 10.75 2.15 L 10.75 1.05 L 7.35 1.05 L 7.35 2.15 L 6.65 2.15 Z",fill:"#e2e8f0",stroke:"#475569",strokeWidth:"0.05"}),_.jsx("rect",{x:7.55,y:2.45,width:2.4,height:1.05,rx:"0.08"}),[7.9,8.75,9.6].map(r=>_.jsxs(_0.Fragment,{children:[_.jsx("rect",{x:r-.18,y:2.18,width:.36,height:.2,rx:"0.04"}),_.jsx("rect",{x:r-.18,y:3.58,width:.36,height:.2,rx:"0.04"})]},`chair-${r}`)),_.jsx("rect",{x:7.3,y:4.55,width:3.1,height:.85,rx:"0.1"}),_.jsx("rect",{x:8.1,y:5.6,width:1.5,height:.55,rx:"0.06"}),_.jsx("rect",{x:12.45,y:.28,width:.95,height:.8,fill:"#e0f2fe"}),_.jsx("circle",{cx:13.55,cy:1.65,r:.22}),_.jsx("rect",{x:12.4,y:2.8,width:.55,height:1.6,fill:"#cbd5e1"}),_.jsx("circle",{cx:13.65,cy:6.15,r:.25,fill:"#86efac",stroke:"#15803d"})]}),t.hasAttic&&_.jsxs("g",{pointerEvents:"none",children:[_.jsx("rect",{x:3.2,y:.4,width:4.8,height:3.6,fill:"#fef08a",fillOpacity:"0.22",stroke:"#ca8a04",strokeWidth:"0.09",strokeDasharray:"0.24 0.14"}),_.jsx("rect",{x:5.65,y:3.15,width:.7,height:2.35,fill:"#fde68a",stroke:"#a16207",strokeWidth:"0.06"}),Array.from({length:8},(r,s)=>_.jsx("line",{x1:5.65,y1:3.35+s*.28,x2:6.35,y2:3.35+s*.28,stroke:"#a16207",strokeWidth:"0.04"},`step-${s}`)),_.jsx("text",{x:5.6,y:1.55,fontSize:"0.26",fontWeight:"700",fill:"#854d0e",textAnchor:"middle",children:"★ 상부 별자리 다락방 (5.5평 · 15° 경사 천창)"})]}),_.jsxs("g",{children:[_.jsx("rect",{x:0,y:0,width:.34,height:i,fill:"url(#concHatch)",stroke:"#1e293b",strokeWidth:"0.07"}),_.jsx("rect",{x:0,y:0,width:4.1,height:.32,fill:t.structure==="option2"?"url(#concHatch)":"url(#woodWallHatch)",stroke:"#1e293b",strokeWidth:"0.07"}),_.jsx("rect",{x:5.2,y:0,width:n-5.2,height:.32,fill:t.structure==="option2"?"url(#concHatch)":"url(#woodWallHatch)",stroke:"#1e293b",strokeWidth:"0.07"}),_.jsx("rect",{x:n-.26,y:0,width:.26,height:2.6,fill:t.structure==="option2"?"url(#concHatch)":"url(#woodWallHatch)",stroke:"#1e293b",strokeWidth:"0.06"}),_.jsx("line",{x1:.34,y1:i,x2:3,y2:i,stroke:"#0284c7",strokeWidth:"0.18"}),_.jsx("line",{x1:3.4,y1:i,x2:6.1,y2:i,stroke:"#0284c7",strokeWidth:"0.18"}),_.jsx("line",{x1:6.6,y1:i,x2:12,y2:i,stroke:"#0284c7",strokeWidth:"0.22"}),_.jsx("line",{x1:12.2,y1:i,x2:n,y2:i,stroke:"#0ea5e9",strokeWidth:"0.18"}),_.jsx("line",{x1:n,y1:2.6,x2:n,y2:i,stroke:"#0ea5e9",strokeWidth:"0.18"})]}),_.jsxs("g",{pointerEvents:"none",children:[_.jsx("line",{x1:12.75,y1:i,x2:13.75,y2:i,stroke:"#faf9f6",strokeWidth:"0.24"}),_.jsx("line",{x1:12.75,y1:i,x2:12.75,y2:i-.95,stroke:"#78350f",strokeWidth:"0.09"}),_.jsx("path",{d:`M 12.75 ${i-.95} A 0.95 0.95 0 0 1 13.70 ${i}`,fill:"none",stroke:"#92400e",strokeWidth:"0.045",strokeDasharray:"0.12 0.08"}),_.jsx("line",{x1:12.2,y1:3.35,x2:12.2,y2:4.7,stroke:"#faf9f6",strokeWidth:"0.22"}),_.jsx("line",{x1:12.14,y1:3.35,x2:12.14,y2:4.15,stroke:"#78350f",strokeWidth:"0.09"}),_.jsx("line",{x1:12.26,y1:3.9,x2:12.26,y2:4.7,stroke:"#78350f",strokeWidth:"0.09"}),_.jsx("text",{x:11.88,y:4.08,fontSize:"0.21",fontWeight:"700",fill:"#78350f",textAnchor:"end",children:"중문"}),_.jsx("line",{x1:12.2,y1:1.55,x2:12.2,y2:2.35,stroke:"#faf9f6",strokeWidth:"0.18"}),_.jsx("line",{x1:12.2,y1:1.55,x2:12.95,y2:1.55,stroke:"#78350f",strokeWidth:"0.08"}),_.jsx("path",{d:"M 12.95 1.55 A 0.78 0.78 0 0 1 12.2 2.33",fill:"none",stroke:"#92400e",strokeWidth:"0.045",strokeDasharray:"0.12 0.08"}),_.jsx("line",{x1:6.4,y1:1.15,x2:6.4,y2:2.05,stroke:"#faf9f6",strokeWidth:"0.18"}),_.jsx("line",{x1:6.4,y1:1.15,x2:5.55,y2:1.15,stroke:"#78350f",strokeWidth:"0.08"}),_.jsx("path",{d:"M 5.55 1.15 A 0.85 0.85 0 0 0 6.4 2.0",fill:"none",stroke:"#92400e",strokeWidth:"0.045",strokeDasharray:"0.12 0.08"}),_.jsx("line",{x1:4.2,y1:.16,x2:5.1,y2:.16,stroke:"#faf9f6",strokeWidth:"0.34"}),_.jsx("line",{x1:4.2,y1:.16,x2:4.2,y2:-.72,stroke:"#3f6212",strokeWidth:"0.09"}),_.jsx("path",{d:"M 4.2 -0.72 A 0.88 0.88 0 0 1 5.08 0.16",fill:"none",stroke:"#4d7c0f",strokeWidth:"0.045",strokeDasharray:"0.12 0.08"}),_.jsx("line",{x1:4.95,y1:3.1,x2:5.9,y2:3.1,stroke:"#faf9f6",strokeWidth:"0.18"}),_.jsx("line",{x1:4.8,y1:3.02,x2:5.75,y2:3.02,stroke:"#78350f",strokeWidth:"0.09"}),_.jsx("line",{x1:4.95,y1:3.18,x2:5.9,y2:3.18,stroke:"#b45309",strokeWidth:"0.04",strokeDasharray:"0.14 0.1"}),_.jsx("line",{x1:3.2,y1:2.15,x2:3.2,y2:3.05,stroke:"#faf9f6",strokeWidth:"0.18"}),_.jsx("line",{x1:3.12,y1:2.12,x2:3.12,y2:3.02,stroke:"#78350f",strokeWidth:"0.09"}),_.jsx("line",{x1:3.28,y1:2.15,x2:3.28,y2:3.05,stroke:"#b45309",strokeWidth:"0.04",strokeDasharray:"0.14 0.1"}),_.jsx("line",{x1:1,y1:2.1,x2:1.85,y2:2.1,stroke:"#faf9f6",strokeWidth:"0.18"}),_.jsx("line",{x1:.85,y1:2.02,x2:1.7,y2:2.02,stroke:"#78350f",strokeWidth:"0.08"})]}),_.jsx("rect",{x:3.2,y:.6,width:8.6,height:.38,fill:"#bae6fd",fillOpacity:"0.45",stroke:"#0284c7",strokeWidth:"0.05",strokeDasharray:"0.18 0.12",pointerEvents:"none"}),_.jsx("text",{x:8.6,y:.88,fontSize:"0.23",fill:"#0369a1",textAnchor:"middle",fontWeight:"600",pointerEvents:"none",children:"상부 천창 (Skylight 자연광 벽면)"}),_.jsx("line",{x1:-.35,y1:i+1.15,x2:n+.35,y2:i+1.15,stroke:"#475569",strokeWidth:"0.06",strokeDasharray:"0.28 0.18"}),_.jsx("text",{x:11.8,y:i+1.05,fontSize:"0.22",fill:"#475569",textAnchor:"end",children:"깊은 처마선 (1.15m 캔틸레버)"}),t.showBarrierFree&&_.jsxs("g",{pointerEvents:"none",children:[_.jsx("path",{d:`M 13.2 ${i+2} L 13.2 4.6 L 11.4 3.8 L 6.0 2.6 L 2.2 2.6 L 2.2 3.6`,fill:"none",stroke:"#d97706",strokeWidth:"0.13",strokeDasharray:"0.26 0.14"}),_.jsx("circle",{cx:13.2,cy:4.6,r:.16,fill:"#f59e0b"}),_.jsx("circle",{cx:11.4,cy:3.8,r:.16,fill:"#f59e0b"}),_.jsx("circle",{cx:3.2,cy:2.6,r:.16,fill:"#f59e0b"}),_.jsx("text",{x:9,y:4.25,fontSize:"0.26",fontWeight:"700",fill:"#b45309",textAnchor:"middle",children:"전 구간 단차 0mm 무장애 동선 (안전 손잡이 매립)"})]}),dc.map(r=>_.jsxs("g",{pointerEvents:"none",children:[_.jsx("text",{x:r.x+r.w/2,y:r.z+r.d/2-(r.id==="corridor"?.02:.12),fontSize:r.id==="corridor"?"0.24":"0.32",fontWeight:"700",fill:"#0f172a",textAnchor:"middle",children:r.name}),_.jsxs("text",{x:r.x+r.w/2,y:r.z+r.d/2+(r.id==="corridor"?.25:.3),fontSize:"0.25",fill:"#475569",textAnchor:"middle",children:[r.pyeong,"평 (",r.sqm,"㎡)"]})]},`label-${r.id}`)),t.showDimensions&&_.jsxs("g",{fill:"#475569",stroke:"#64748b",strokeWidth:"0.04",fontSize:"0.3",children:[_.jsx("line",{x1:0,y1:-.38,x2:n,y2:-.38}),_.jsx("text",{x:10.2,y:-.55,textAnchor:"middle",stroke:"none",fontWeight:"600",children:"14.2m (3-Bay 남향 배치)"}),_.jsx("line",{x1:-.65,y1:0,x2:-.65,y2:i}),_.jsx("text",{x:-.88,y:i/2,textAnchor:"middle",stroke:"none",transform:`rotate(-90 -0.88 ${i/2})`,children:"6.8m"})]})]})]})},RA=[{id:"hero",label:"전체 조감"},{id:"entry",label:"진입 시퀀스"},{id:"garden",label:"수공간·남향"},{id:"livingView",label:"거실→운악산"},{id:"masterView",label:"안방→숲·마당"},{id:"kitchenView",label:"주방→거실뷰"},{id:"eastWall",label:"서측 차폐벽"},{id:"attic",label:"다락 별하늘"},{id:"top",label:"배치 탑뷰"}],bA=({config:t,onUpdateConfig:e,cameraPreset:n,onSelectCamera:i,isPlayingSun:r,onTogglePlaySun:s})=>{const o=EA[t.structure],a=s0[t.season],l=fc(t.season,t.solarHour),c=dc.find(v=>v.id===t.selectedRoomId)||null,u=Math.round((af-t.conversionPyeong)*10)/10,f=Math.floor(t.solarHour),d=Math.round((t.solarHour-f)*60),p=`${String(f).padStart(2,"0")}:${String(d).padStart(2,"0")}`;return _.jsxs("aside",{className:"sidebar",children:[_.jsxs("section",{className:"panel-section",children:[_.jsxs("div",{className:"section-header",children:[_.jsx(Qy,{size:15}),_.jsx("h3",{children:"건축 스타일 · 구조 · 친환경 난방 비교"})]}),_.jsx("div",{className:"segmented-control three",children:["ando","hanokModern","passiveShed"].map(v=>_.jsx("button",{className:t.archStyle===v?"active":"",onClick:()=>e({archStyle:v}),children:Zi[v].shortLabel},v))}),_.jsxs("div",{className:"spec-card",children:[_.jsx("div",{className:"spec-card-top",children:_.jsx("strong",{children:Zi[t.archStyle].title})}),_.jsx("p",{className:"spec-meta",children:Zi[t.archStyle].architectRef}),_.jsx("p",{className:"spec-meta",children:Zi[t.archStyle].summary}),_.jsxs("div",{className:"spec-kv",children:[_.jsx("span",{children:"비·눈 배수"}),_.jsx("strong",{children:Zi[t.archStyle].rainSnowRating})]})]}),_.jsxs("div",{className:"segmented-control",children:[_.jsx("button",{className:t.structure==="option1"?"active":"",onClick:()=>e({structure:"option1"}),children:"1안: 목구조+콘크리트"}),_.jsx("button",{className:t.structure==="option2"?"active":"",onClick:()=>e({structure:"option2"}),children:"2안: RC 노출콘크리트"})]}),_.jsxs("div",{className:"control-row",children:[_.jsx("div",{className:"control-label",children:_.jsx("span",{children:"친환경 난방 방식 (포천 -15℃ 대응)"})}),_.jsx("div",{className:"segmented-control three",children:[{id:"boiler",label:"일반 보일러"},{id:"solarHybrid",label:"태양광+환기"},{id:"geothermal",label:"지열 히트펌프"}].map(v=>_.jsx("button",{className:t.ecoHeating===v.id?"active":"",onClick:()=>e({ecoHeating:v.id}),children:v.label},v.id))}),_.jsxs("p",{className:"solar-note",children:["예상 겨울 난방비: ",_.jsx("strong",{children:ux[t.ecoHeating].winterMonthlyBill})]})]}),_.jsxs("div",{className:"toggle-grid",children:[_.jsxs("button",{className:t.hasAttic?"toggle-btn active":"toggle-btn",onClick:()=>e({hasAttic:!t.hasAttic}),children:[_.jsx(Ev,{size:13}),_.jsx("span",{children:"별자리 다락 (+5.5평)"})]}),_.jsxs("button",{className:t.hasOutdoorKitchen?"toggle-btn active":"toggle-btn",onClick:()=>e({hasOutdoorKitchen:!t.hasOutdoorKitchen}),children:[_.jsx(Mp,{size:13}),_.jsx("span",{children:"외부 주방·파고라"})]}),_.jsxs("button",{className:t.nightMode?"toggle-btn active":"toggle-btn",onClick:()=>e({nightMode:!t.nightMode}),children:[_.jsx(c1,{size:13}),_.jsx("span",{children:"야간 별자리 모드"})]})]}),_.jsxs("div",{className:"spec-card",children:[_.jsxs("div",{className:"spec-card-top",children:[_.jsx("strong",{children:o.title}),_.jsx("span",{className:"tag-pill",children:o.badge})]}),_.jsx("p",{className:"spec-meta",children:o.wallSpec}),_.jsxs("div",{className:"spec-kv",children:[_.jsx("span",{children:"기본 건축비"}),_.jsx("strong",{children:o.costIndex})]}),t.hasAttic&&_.jsxs("div",{className:"spec-kv",children:[_.jsx("span",{children:"다락·천창 추가"}),_.jsx("strong",{style:{color:"#b45309"},children:o.atticCostAdd})]}),_.jsxs("div",{className:"spec-kv",children:[_.jsx("span",{children:"예상 공기"}),_.jsx("strong",{children:o.constructionPeriod})]}),_.jsx("ul",{className:"spec-list",children:o.pros.map((v,y)=>_.jsx("li",{children:v},y))})]})]}),_.jsxs("section",{className:"panel-section",children:[_.jsxs("div",{className:"section-header",children:[_.jsx(i1,{size:15}),_.jsx("h3",{children:"방위 · 가분할 · 주변 맥락 조정"})]}),_.jsxs("div",{className:"control-row",children:[_.jsxs("div",{className:"control-label",children:[_.jsx("span",{children:"진북 방위각 (기본 0° = 정남향 운악산)"}),_.jsxs("span",{className:"mono",children:[t.northAngleDeg,"°"]})]}),_.jsx("input",{type:"range",min:-180,max:180,step:5,value:t.northAngleDeg,onChange:v=>e({northAngleDeg:Number(v.target.value)})}),_.jsx("div",{className:"quick-chips",children:[{label:"정남향(0°)",val:0},{label:"남동향(-25°)",val:-25},{label:"남서향(+25°)",val:25}].map(v=>_.jsx("button",{className:t.northAngleDeg===v.val?"chip active":"chip",onClick:()=>e({northAngleDeg:v.val}),children:v.label},v.val))})]}),_.jsxs("div",{className:"control-row",children:[_.jsxs("div",{className:"control-label",children:[_.jsx("span",{children:"대지 농지전용 가분할"}),_.jsxs("span",{className:"mono",children:["대지 ",t.conversionPyeong,"평 / 농지 ",u,"평"]})]}),_.jsx("input",{type:"range",min:120,max:150,step:5,value:t.conversionPyeong,onChange:v=>e({conversionPyeong:Number(v.target.value)})})]}),_.jsxs("div",{className:"control-row",children:[_.jsx("div",{className:"control-label",children:_.jsx("span",{children:"인접 4층 빌라·창고 방향"})}),_.jsx("div",{className:"quick-chips",children:[{id:"west",label:"서측(기본)"},{id:"east",label:"동측"},{id:"northeast",label:"북동측"},{id:"north",label:"북측"}].map(v=>_.jsx("button",{className:t.neighborSide===v.id?"chip active":"chip",onClick:()=>e({neighborSide:v.id}),children:v.label},v.id))})]}),_.jsxs("div",{className:"control-row",children:[_.jsxs("div",{className:"control-label",children:[_.jsx("span",{children:"완성 농막 위치 (2D 배치도 드래그 가능)"}),_.jsxs("span",{className:"mono",children:["X:",t.nongmakPos.x,"m, Z:",t.nongmakPos.z,"m"]})]}),_.jsxs("div",{className:"dual-sliders",children:[_.jsx("input",{type:"range",min:-15,max:10,step:.5,value:t.nongmakPos.x,onChange:v=>e({nongmakPos:{...t.nongmakPos,x:Number(v.target.value)}})}),_.jsx("input",{type:"range",min:-21,max:24,step:.5,value:t.nongmakPos.z,onChange:v=>e({nongmakPos:{...t.nongmakPos,z:Number(v.target.value)}})})]})]})]}),_.jsxs("section",{className:"panel-section",children:[_.jsxs("div",{className:"section-header",children:[_.jsx(m1,{size:15}),_.jsx("h3",{children:"포천 화현면 일조·처마 시뮬레이션"})]}),_.jsx("div",{className:"segmented-control three",children:["summer","equinox","winter"].map(v=>_.jsx("button",{className:t.season===v?"active":"",onClick:()=>e({season:v,nightMode:!1}),children:s0[v].label.split(" ")[0]},v))}),_.jsxs("div",{className:"control-row",children:[_.jsxs("div",{className:"control-label",children:[_.jsxs("span",{children:["시각 · 태양 고도 ",Math.max(0,l.altitudeDeg).toFixed(1),"°"]}),_.jsxs("div",{className:"inline-actions",children:[_.jsx("span",{className:"mono",children:p}),_.jsx("button",{className:"icon-btn",onClick:s,title:"일조 자동 재생",children:r?_.jsx(u1,{size:13}):_.jsx(h1,{size:13})})]})]}),_.jsx("input",{type:"range",min:6,max:19,step:.25,value:t.solarHour,onChange:v=>e({solarHour:Number(v.target.value),nightMode:!1})}),_.jsx("p",{className:"solar-note",children:a.description})]})]}),_.jsxs("section",{className:"panel-section",children:[_.jsxs("div",{className:"section-header",children:[_.jsx(e1,{size:15}),_.jsx("h3",{children:"카메라 시점 & 건축 레이어"})]}),_.jsx("div",{className:"preset-grid",children:RA.map(v=>_.jsx("button",{className:n===v.id?"preset-btn active":"preset-btn",onClick:()=>i(v.id),children:v.label},v.id))}),_.jsxs("div",{className:"toggle-grid",children:[_.jsxs("button",{className:t.showRoof?"toggle-btn active":"toggle-btn",onClick:()=>e({showRoof:!t.showRoof}),children:[_.jsx(Mp,{size:13}),_.jsx("span",{children:t.showRoof?"지붕 표시 중":"지붕 열림(내부)"})]}),_.jsxs("button",{className:t.showSightlines?"toggle-btn active":"toggle-btn",onClick:()=>e({showSightlines:!t.showSightlines}),children:[_.jsx(r1,{size:13}),_.jsx("span",{children:"차경·차폐 시선"})]}),_.jsxs("button",{className:t.showBarrierFree?"toggle-btn active":"toggle-btn",onClick:()=>e({showBarrierFree:!t.showBarrierFree}),children:[_.jsx(Sp,{size:13}),_.jsx("span",{children:"무장애 0mm 동선"})]}),_.jsxs("button",{className:t.showDimensions?"toggle-btn active":"toggle-btn",onClick:()=>e({showDimensions:!t.showDimensions}),children:[_.jsx(f1,{size:13}),_.jsx("span",{children:"치수선 표시"})]})]})]}),_.jsxs("section",{className:"panel-section",children:[_.jsxs("div",{className:"section-header",children:[_.jsx(o1,{size:15}),_.jsx("h3",{children:"실별 공간 구성 (총 29.2평 / 96.6㎡)"})]}),_.jsx("div",{className:"room-chips",children:dc.map(v=>_.jsxs("button",{className:t.selectedRoomId===v.id?"room-chip active":"room-chip",onClick:()=>e({selectedRoomId:t.selectedRoomId===v.id?null:v.id}),children:[_.jsx("span",{children:v.name}),_.jsxs("span",{className:"mono",children:[v.pyeong,"평"]})]},v.id))}),c?_.jsxs("div",{className:"room-detail-card",children:[_.jsxs("div",{className:"spec-card-top",children:[_.jsx("strong",{children:c.name}),_.jsxs("span",{className:"mono",children:[c.pyeong,"평 (",c.sqm,"㎡)"]})]}),_.jsxs("p",{className:"spec-meta",children:["마감: ",c.floorMaterial]}),_.jsx("ul",{className:"spec-list",children:c.features.map((v,y)=>_.jsx("li",{children:v},y))}),_.jsxs("div",{className:"bf-callout",children:[_.jsx(Sp,{size:13}),_.jsx("span",{children:c.barrierFreeNote})]})]}):_.jsxs("div",{className:"empty-hint",children:[_.jsx(s1,{size:13}),_.jsx("span",{children:"위 실 버튼이나 2D 평면도의 실을 클릭하면 상세 스펙이 표시됩니다."})]})]})]})},PA={eastRetainingWall:!0,carport2Car:!0,waterBasin:!0,barrierFreePkg:!0,tripleLowEUpgrade:!0,sunroomGlazing:!0,landscapeFence:!0,grade:"standard",contingencyPct:7},LA={economy:.9,standard:1,premium:1.14},Dl=29.2;function dx(t,e,n,i,r="ando",s="solarHybrid",o=!0){const a=LA[i.grade],l=t==="option1"?810:1050,c=Zi[r].costDeltaMan,u=Math.round(Dl*l*a)+c,f=ux[s],d=e*ya,p=af*ya,v=2.4,y=Math.round(d*v),m=Math.round((p-d)*v),h=Math.round((t==="option1"?2600:3900)*a),x=[{id:"main-house",category:"structure",name:t==="option1"?"본채 신축 공사 (1안: 경량목구조 + 콘크리트 포인트)":"본채 신축 공사 (2안: RC 제치장 노출 콘크리트 + 실내 원목)",unitNote:`${Dl}평 × 평당 약 ${Math.round(l*a).toLocaleString()}만 원 (${Zi[r].shortLabel} 지붕 반영 ${c===0?"기준":`${c.toLocaleString()}만`})`,amountMan:u,enabled:!0,optional:!1,tip:Zi[r].rainSnowRating},{id:"eco-heating",category:"option",name:`친환경 난방 시스템: ${f.label}`,unitNote:`포천 한파 예상 난방비: ${f.winterMonthlyBill}`,amountMan:f.costDeltaMan,enabled:f.costDeltaMan>0,optional:!1,tip:f.summary},{id:"attic-stargazing",category:"option",name:"별자리 다락방 (+5.5평) + 15° 경사 3중 천창·고정 수납계단",unitNote:"전동 암막 블라인드 + 단열 슬라이딩 출입문 포함",amountMan:h,enabled:n,optional:!0,linkedTo:"attic",tip:"건축법상 바닥면적 미산입 (취득세·건폐율 증가 없음)"},{id:"triple-lowe",category:"option",name:"포천 한파(-15℃) 대응 3중 로이 시스템 창호 업그레이드",unitNote:"남향 대형 차경 픽스창 + 북측 상부 천창(Skylight)",amountMan:Math.round(1200*a),enabled:i.tripleLowEUpgrade,optional:!0,tip:"영하 15도 혹한기 난방비 절감 및 결로 방지 핵심 항목"},{id:"sunroom-glazing",category:"option",name:"현관 유리 방풍실(전실/썬룸) 이중 시스템 샷시",unitNote:"약 2.1평 겨울철 외풍 차단 + 미니 온실 겸용",amountMan:Math.round(550*a),enabled:i.sunroomGlazing,optional:!0},{id:"barrier-free",category:"option",name:"70대 어르신 무장애(Barrier-Free) 특화 패키지",unitNote:"전 구간 0mm 매립 레일·1:12 콘크리트 경사로·안전 손잡이·야간 풋등",amountMan:Math.round(650*a),enabled:i.barrierFreePkg,optional:!0,tip:"거실-테라스-욕실 문턱 0mm 및 미끄럼 방지 포세린 타일 포함"},{id:"water-basin",category:"option",name:"안도 다다오 얕은 수공간(Water Basin) + 방수·순환펌프",unitNote:"거실 창 앞 6.2m × 2.6m 수면 반사 연못 + 남측 외부 테라스",amountMan:Math.round(850*a),enabled:i.waterBasin,optional:!0,tip:"동절기 배수 밸브(동파 방지) 및 저소음 여과 순환 포함"},{id:"east-retaining",category:"civil",name:"동측 절토면(+1.8m) 조경석 옹벽 + 빗물 배수로(측구)",unitNote:"현장 360° 영상 확인 필수 보강 공종 (약 30m 구간)",amountMan:Math.round(1250*a),enabled:i.eastRetainingWall,optional:!0,tip:"장마철 황토 사면 토사 유실 및 습기 유입 원천 차단"},{id:"carport-2car",category:"civil",name:"병렬 2대 주차장 콘크리트 패드 + 스틸 카포트 지붕",unitNote:"ES300h + 포터 2대 동시 주차 (5.2m × 5.0m)",amountMan:Math.round(850*a),enabled:i.carport2Car,optional:!0,tip:"포천 겨울 폭설·서리 대응 및 현관 램프 최단 동선"},{id:"outdoor-kitchen",category:"civil",name:"외부 주방 (스테인리스 싱크·동파방지 부동전) + 바비큐 파고라",unitNote:"본채-10평 농막 사이 중정 배치 (김장·텃밭 세척·가족 바비큐 겸용)",amountMan:Math.round(450*a),enabled:o,optional:!0,linkedTo:"outdoorKitchen",tip:"포천 영하 15℃ 대비 지하 퇴수 밸브(부동전) 시공 필수"},{id:"landscape-fence",category:"civil",name:"외부 조경·잔디 마당·동측 차폐 식재·야외 수전",unitNote:"기존 쇄석길·보강블록·10평 농막 존치 연계 정리",amountMan:Math.round(750*a),enabled:i.landscapeFence,optional:!0},{id:"design-permit",category:"permit",name:"건축 설계·인허가·감리비",unitNote:"단층 29.2평 실시설계 + 건축신고/허가 + 사용승인",amountMan:Math.round(1750*(i.grade==="premium"?1.15:1)),enabled:!0,optional:!1},{id:"survey-split",category:"permit",name:"토목 측량·가분할·개발행위허가비",unitNote:`300평 중 대지 ${e}평 가분할 측량 (10평 농막 존치 협의)`,amountMan:600,enabled:!0,optional:!1},{id:"farmland-fee",category:"permit",name:"농지보전부담금 (대지 전용 면적 비례)",unitNote:`${e}평 (${Math.round(d)}㎡) 전용 기준 · 전체 전용 대비 약 ${m.toLocaleString()}만 원 절감`,amountMan:y,enabled:!0,optional:!1,tip:"개별공시지가 30% 적용 (포천 화현면 추정치, 실제 고지서 기준 변동)"},{id:"utilities",category:"permit",name:"상수도/지하수 · 정화조 · 전기/통신 인입비",unitNote:"단독주택 기반시설 인입 및 보일러 연료탱크(LPG/기름)",amountMan:1050,enabled:!0,optional:!1}],g=x.filter(T=>T.enabled&&(T.category==="structure"||T.category==="option"||T.category==="civil")).reduce((T,O)=>T+O.amountMan,0),S=x.filter(T=>T.enabled&&T.category==="permit").reduce((T,O)=>T+O.amountMan,0),M=Math.round(g*.0316);x.push({id:"acq-tax",category:"tax",name:"취득세 및 소유권 보존등기 제비용 (약 3.16%)",unitNote:"신축 주택 과세표준 기준 추정",amountMan:M,enabled:!0,optional:!1});const C=Math.round(g*i.contingencyPct/100);i.contingencyPct>0&&x.push({id:"contingency",category:"tax",name:`예비비 (공사비의 ${i.contingencyPct}%)`,unitNote:"지반·자재 단가 변동 및 현장 추가 공종 대비",amountMan:C,enabled:!0,optional:!1});const A=g+S+M+C,P=(t==="option1"?1:-1)*(Math.round(Dl*(1050-810)*a)+(n?Math.round(1300*a):0)),w=Math.round(A+P*(1+.0316+i.contingencyPct/100));return{items:x,totalMan:A,subtotalConstructionMan:g,taxAndPermitMan:S+M,contingencyMan:C,farmlandTaxSavedMan:m,option1TotalMan:t==="option1"?A:w,option2TotalMan:t==="option2"?A:w}}function li(t){const e=Math.floor(t/1e4),n=Math.round(t%1e4);return e===0?`${n.toLocaleString()}만 원`:n===0?`${e}억 원`:`${e}억 ${n.toLocaleString()}만 원`}const Xu={structure:{title:"1. 본채 신축 골조·마감",color:"#2c4a3e"},option:{title:"2. 안도 디자인 · 고단열 · 무장애 · 다락 옵션",color:"#2563eb"},civil:{title:"3. 현장 토목 · 카포트 · 외부 공종",color:"#d97706"},permit:{title:"4. 설계 · 인허가 · 가분할 · 기반 인입",color:"#7c3aed"},tax:{title:"5. 세금 · 등기 · 예비비",color:"#64748b"}},NA={"east-retaining":"eastRetainingWall","carport-2car":"carport2Car","water-basin":"waterBasin","barrier-free":"barrierFreePkg","triple-lowe":"tripleLowEUpgrade","sunroom-glazing":"sunroomGlazing","landscape-fence":"landscapeFence"},DA=({config:t,budgetState:e,onUpdateConfig:n,onUpdateBudget:i})=>{const r=dx(t.structure,t.conversionPyeong,t.hasAttic,e,t.archStyle,t.ecoHeating,t.hasOutdoorKitchen),s=c=>{if(c==="attic-stargazing"){n({hasAttic:!t.hasAttic});return}if(c==="outdoor-kitchen"){n({hasOutdoorKitchen:!t.hasOutdoorKitchen});return}const u=NA[c];u&&i({[u]:!e[u]})},o=["structure","option","civil","permit","tax"],a=o.map(c=>({cat:c,...Xu[c],sum:r.items.filter(u=>u.category===c&&u.enabled).reduce((u,f)=>u+f.amountMan,0)})),l=r.option2TotalMan-r.option1TotalMan;return _.jsx("div",{className:"budget-wrap",children:_.jsxs("div",{className:"budget-inner",children:[_.jsxs("div",{className:"budget-hero",children:[_.jsxs("div",{className:"budget-hero-left",children:[_.jsxs("div",{className:"budget-eyebrow",children:[_.jsx(Mv,{size:15}),_.jsx("span",{children:"포천 화현리 510-3 항목별 실시간 건축 예산 시뮬레이터"})]}),_.jsxs("h2",{children:["예상 총 사업비 ",_.jsx("span",{children:li(r.totalMan)})]}),_.jsxs("p",{children:["본채 ",Dl,"평",t.hasAttic?" + 별자리 다락 5.5평":""," · 대지 전용 ",t.conversionPyeong,"평 기준 (토지 매입비 및 기존 10평 농막 비용 제외)"]})]}),_.jsx("div",{className:"budget-hero-actions",children:_.jsxs("button",{className:"print-btn",onClick:()=>window.print(),children:[_.jsx(d1,{size:14}),_.jsx("span",{children:"예산표 인쇄 / PDF 저장"})]})})]}),_.jsxs("div",{className:"budget-summary-grid",children:[_.jsxs("div",{className:"budget-kpi-card",children:[_.jsx("span",{className:"kpi-label",children:"1안 (경량목구조 + 콘크리트 포인트)"}),_.jsx("strong",{className:t.structure==="option1"?"kpi-val active":"kpi-val",children:li(r.option1TotalMan)}),_.jsx("button",{className:t.structure==="option1"?"kpi-btn active":"kpi-btn",onClick:()=>n({structure:"option1"}),children:t.structure==="option1"?"현재 선택 중":"1안으로 전환"})]}),_.jsxs("div",{className:"budget-kpi-card",children:[_.jsx("span",{className:"kpi-label",children:"2안 (RC 노출 콘크리트 + 실내 원목)"}),_.jsx("strong",{className:t.structure==="option2"?"kpi-val active":"kpi-val",children:li(r.option2TotalMan)}),_.jsx("button",{className:t.structure==="option2"?"kpi-btn active":"kpi-btn",onClick:()=>n({structure:"option2"}),children:t.structure==="option2"?"현재 선택 중":`2안으로 전환 (+${li(l)})`})]}),_.jsxs("div",{className:"budget-kpi-card",children:[_.jsx("span",{className:"kpi-label",children:"마감 등급 · 예비비 조절"}),_.jsx("div",{className:"segmented-control three",style:{marginTop:4},children:[{id:"economy",label:"실속형(-10%)"},{id:"standard",label:"표준형"},{id:"premium",label:"고급형(+14%)"}].map(c=>_.jsx("button",{className:e.grade===c.id?"active":"",onClick:()=>i({grade:c.id}),children:c.label},c.id))}),_.jsxs("div",{className:"budget-slider-row",children:[_.jsxs("span",{children:["예비비 비율: ",e.contingencyPct,"%"]}),_.jsx("input",{type:"range",min:0,max:15,step:1,value:e.contingencyPct,onChange:c=>i({contingencyPct:Number(c.target.value)})})]})]}),_.jsxs("div",{className:"budget-kpi-card saving",children:[_.jsxs("span",{className:"kpi-label",children:[_.jsx(g1,{size:13})," 가분할 전략 절감 효과"]}),_.jsxs("strong",{className:"kpi-val",style:{color:"#15803d"},children:["약 ",r.farmlandTaxSavedMan.toLocaleString(),"만 원 절감"]}),_.jsxs("span",{className:"kpi-sub",children:["300평 전체 전용 대비 대지 ",t.conversionPyeong,"평만 전용하여 농지보전부담금 및 향후 보유세 절감"]})]})]}),_.jsxs("div",{className:"budget-alt-banner",children:[_.jsxs("div",{className:"budget-alt-left",children:[_.jsx("span",{className:"alt-tag",children:"1억 이하 초절약 대안"}),_.jsx("strong",{children:"15~16평 공장 표준 모듈러 본채 + 기존 10평 농막 별채 연계 (체감 26평)"}),_.jsx("p",{children:"본채 15~16평 표준형 모듈러(약 7,200만) + 최소 90평 가분할·인허가·인입(약 2,200만) + 연결 데크(약 400만) · 기존 10평 농막을 손님방·서재로 활용해 정식 주택(전입신고 가능)을 1억 미만으로 구현"})]}),_.jsxs("div",{className:"budget-alt-right",children:[_.jsx("span",{className:"alt-price-label",children:"예상 총사업비"}),_.jsx("strong",{className:"alt-price",children:"약 9,000만 ~ 9,900만 원"}),_.jsxs("span",{className:"alt-diff",children:["현재 안 대비 약 ",li(Math.max(0,r.totalMan-9500))," 절감"]})]})]}),_.jsxs("div",{className:"budget-bar-section",children:[_.jsx("div",{className:"stacked-bar",children:a.map(c=>{const u=r.totalMan>0?c.sum/r.totalMan*100:0;return u<=0?null:_.jsx("div",{style:{width:`${u}%`,background:c.color},title:`${c.title}: ${li(c.sum)} (${u.toFixed(1)}%)`},c.cat)})}),_.jsx("div",{className:"stacked-legend",children:a.map(c=>_.jsxs("div",{className:"legend-item",children:[_.jsx("span",{className:"legend-dot",style:{background:c.color}}),_.jsxs("span",{children:[c.title.replace(/^\d+\.\s*/,""),": ",_.jsx("strong",{children:li(c.sum)})]})]},c.cat))})]}),_.jsx("div",{className:"budget-groups",children:o.map(c=>{const u=r.items.filter(d=>d.category===c),f=u.filter(d=>d.enabled).reduce((d,p)=>d+p.amountMan,0);return _.jsxs("div",{className:"budget-group-card",children:[_.jsxs("div",{className:"budget-group-header",children:[_.jsxs("h4",{children:[_.jsx("span",{className:"legend-dot",style:{background:Xu[c].color}}),Xu[c].title]}),_.jsx("strong",{className:"mono",children:li(f)})]}),_.jsx("div",{className:"budget-rows",children:u.map(d=>_.jsxs("div",{className:`budget-row ${d.enabled?"":"disabled"} ${d.optional?"clickable":""}`,onClick:()=>d.optional&&s(d.id),children:[_.jsx("div",{className:"budget-row-check",children:d.optional?d.enabled?_.jsx(t1,{size:16,color:"#2c4a3e"}):_.jsx(p1,{size:16,color:"#94a3b8"}):_.jsx("span",{className:"req-badge",children:"필수"})}),_.jsxs("div",{className:"budget-row-info",children:[_.jsxs("div",{className:"budget-row-title",children:[_.jsx("strong",{children:d.name}),(d.linkedTo==="attic"||d.linkedTo==="outdoorKitchen")&&_.jsxs("span",{className:"sync-badge",children:[_.jsx(Ev,{size:11})," 3D 뷰어 연동"]})]}),_.jsx("div",{className:"budget-row-note",children:d.unitNote}),d.tip&&_.jsxs("div",{className:"budget-row-tip",children:["💡 ",d.tip]})]}),_.jsx("div",{className:"budget-row-amount mono",children:d.enabled?li(d.amountMan):"제외됨"})]},d.id))})]},c)})}),_.jsx("p",{className:"budget-disclaimer",children:"※ 위 금액은 2026년 경기도 포천 지역 단독주택 표준 단가 기준의 기획 단계 추정 예산(VAT 별도/포함 여부는 시공사 계약 조건에 따라 상이)이며, 실제 지반 조사·실시설계·시공사 견적에 따라 ±10~15% 변동될 수 있습니다."})]})})},UA={northAngleDeg:0,archStyle:"ando",structure:"option1",ecoHeating:"solarHybrid",conversionPyeong:135,neighborSide:"west",nongmakPos:{x:-7.2,z:-2.5},season:"winter",solarHour:13,nightMode:!1,hasAttic:!1,hasOutdoorKitchen:!0,showRoof:!0,showSightlines:!0,showBarrierFree:!0,showDimensions:!0,showSunRay:!0,selectedRoomId:"living-kitchen"},IA=()=>{const[t,e]=Pt.useState(UA),[n,i]=Pt.useState(PA),[r,s]=Pt.useState("split"),[o,a]=Pt.useState("hero"),[l,c]=Pt.useState(0),[u,f]=Pt.useState(!1),d=dx(t.structure,t.conversionPyeong,t.hasAttic,n,t.archStyle,t.ecoHeating,t.hasOutdoorKitchen),p=m=>{e(h=>({...h,...m}))},v=m=>{i(h=>({...h,...m}))},y=m=>{m==="attic"&&e(h=>({...h,hasAttic:!0,nightMode:!0})),a(m),c(h=>h+1),(r==="site"||r==="floor")&&s("3d")};return Pt.useEffect(()=>{if(!u)return;const m=window.setInterval(()=>{e(h=>{const x=h.solarHour+.15;return{...h,nightMode:!1,solarHour:x>18.5?6.5:Number(x.toFixed(2))}})},120);return()=>window.clearInterval(m)},[u]),_.jsxs("div",{className:"app-shell",children:[_.jsxs("header",{className:"top-bar",children:[_.jsxs("div",{className:"brand",children:[_.jsx("div",{className:"brand-mark",children:"510-3"}),_.jsxs("div",{children:[_.jsx("h1",{children:"포천시 화현면 화현리 510-3 전원주택 건축 뷰어"}),_.jsx("p",{children:"남향 진입 세로형 300평 · 서측 4층 빌라 차폐 · 단층 29.2평 3-Bay · 안도 다다오 컨셉"})]})]}),_.jsxs("nav",{className:"view-tabs","aria-label":"뷰 모드 선택",children:[_.jsxs("button",{className:r==="split"?"active":"",onClick:()=>s("split"),children:[_.jsx(n1,{size:15}),_.jsx("span",{children:"3D + 도면 통합"})]}),_.jsxs("button",{className:r==="3d"?"active":"",onClick:()=>s("3d"),children:[_.jsx(Jy,{size:15}),_.jsx("span",{children:"3D 매스·일조"})]}),_.jsxs("button",{className:r==="site"?"active":"",onClick:()=>s("site"),children:[_.jsx(l1,{size:15}),_.jsx("span",{children:"300평 배치도"})]}),_.jsxs("button",{className:r==="floor"?"active":"",onClick:()=>s("floor"),children:[_.jsx(a1,{size:15}),_.jsx("span",{children:"29.2평 평면도"})]}),_.jsxs("button",{className:r==="budget"?"active":"",onClick:()=>s("budget"),children:[_.jsx(Mv,{size:15}),_.jsxs("span",{children:["예산 (",li(d.totalMan),")"]})]})]})]}),_.jsxs("div",{className:"workspace",children:[_.jsxs("main",{className:`viewport-area mode-${r}`,children:[(r==="3d"||r==="split")&&_.jsx("div",{className:"pane pane-3d",children:_.jsx(CA,{config:t,cameraPreset:o,cameraTrigger:l})}),r==="site"&&_.jsx("div",{className:"pane pane-full",children:_.jsx(a0,{config:t,onUpdateConfig:p,onJumpToFloor:()=>s("floor")})}),r==="floor"&&_.jsx("div",{className:"pane pane-full",children:_.jsx(l0,{config:t,onSelectRoom:m=>p({selectedRoomId:m})})}),r==="budget"&&_.jsx("div",{className:"pane pane-full",children:_.jsx(DA,{config:t,budgetState:n,onUpdateConfig:p,onUpdateBudget:v})}),r==="split"&&_.jsxs("div",{className:"pane-split-right",children:[_.jsx("div",{className:"pane pane-half",children:_.jsx(a0,{config:t,onUpdateConfig:p,onJumpToFloor:()=>s("floor")})}),_.jsx("div",{className:"pane pane-half",children:_.jsx(l0,{config:t,onSelectRoom:m=>p({selectedRoomId:m})})})]})]}),_.jsx(bA,{config:t,onUpdateConfig:p,cameraPreset:o,onSelectCamera:y,isPlayingSun:u,onTogglePlaySun:()=>f(m=>!m)})]})]})};Yu.createRoot(document.getElementById("root")).render(_.jsx(_0.StrictMode,{children:_.jsx(IA,{})}));"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{})});
