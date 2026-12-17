(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function yv(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var hd={exports:{}},eo={},pd={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qm;function Ax(){if(qm)return vt;qm=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function _(B){return B===null||typeof B!="object"?null:(B=g&&B[g]||B["@@iterator"],typeof B=="function"?B:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function M(B,ce,De){this.props=B,this.context=ce,this.refs=w,this.updater=De||x}M.prototype.isReactComponent={},M.prototype.setState=function(B,ce){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ce,"setState")},M.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function y(){}y.prototype=M.prototype;function A(B,ce,De){this.props=B,this.context=ce,this.refs=w,this.updater=De||x}var b=A.prototype=new y;b.constructor=A,E(b,M.prototype),b.isPureReactComponent=!0;var R=Array.isArray,k=Object.prototype.hasOwnProperty,U={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function O(B,ce,De){var se,ge={},pe=null,me=null;if(ce!=null)for(se in ce.ref!==void 0&&(me=ce.ref),ce.key!==void 0&&(pe=""+ce.key),ce)k.call(ce,se)&&!D.hasOwnProperty(se)&&(ge[se]=ce[se]);var Ce=arguments.length-2;if(Ce===1)ge.children=De;else if(1<Ce){for(var Ie=Array(Ce),Ze=0;Ze<Ce;Ze++)Ie[Ze]=arguments[Ze+2];ge.children=Ie}if(B&&B.defaultProps)for(se in Ce=B.defaultProps,Ce)ge[se]===void 0&&(ge[se]=Ce[se]);return{$$typeof:r,type:B,key:pe,ref:me,props:ge,_owner:U.current}}function P(B,ce){return{$$typeof:r,type:B.type,key:ce,ref:B.ref,props:B.props,_owner:B._owner}}function T(B){return typeof B=="object"&&B!==null&&B.$$typeof===r}function I(B){var ce={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(De){return ce[De]})}var H=/\/+/g;function X(B,ce){return typeof B=="object"&&B!==null&&B.key!=null?I(""+B.key):ce.toString(36)}function ie(B,ce,De,se,ge){var pe=typeof B;(pe==="undefined"||pe==="boolean")&&(B=null);var me=!1;if(B===null)me=!0;else switch(pe){case"string":case"number":me=!0;break;case"object":switch(B.$$typeof){case r:case e:me=!0}}if(me)return me=B,ge=ge(me),B=se===""?"."+X(me,0):se,R(ge)?(De="",B!=null&&(De=B.replace(H,"$&/")+"/"),ie(ge,ce,De,"",function(Ze){return Ze})):ge!=null&&(T(ge)&&(ge=P(ge,De+(!ge.key||me&&me.key===ge.key?"":(""+ge.key).replace(H,"$&/")+"/")+B)),ce.push(ge)),1;if(me=0,se=se===""?".":se+":",R(B))for(var Ce=0;Ce<B.length;Ce++){pe=B[Ce];var Ie=se+X(pe,Ce);me+=ie(pe,ce,De,Ie,ge)}else if(Ie=_(B),typeof Ie=="function")for(B=Ie.call(B),Ce=0;!(pe=B.next()).done;)pe=pe.value,Ie=se+X(pe,Ce++),me+=ie(pe,ce,De,Ie,ge);else if(pe==="object")throw ce=String(B),Error("Objects are not valid as a React child (found: "+(ce==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ce)+"). If you meant to render a collection of children, use an array instead.");return me}function Y(B,ce,De){if(B==null)return B;var se=[],ge=0;return ie(B,se,"","",function(pe){return ce.call(De,pe,ge++)}),se}function ee(B){if(B._status===-1){var ce=B._result;ce=ce(),ce.then(function(De){(B._status===0||B._status===-1)&&(B._status=1,B._result=De)},function(De){(B._status===0||B._status===-1)&&(B._status=2,B._result=De)}),B._status===-1&&(B._status=0,B._result=ce)}if(B._status===1)return B._result.default;throw B._result}var oe={current:null},V={transition:null},he={ReactCurrentDispatcher:oe,ReactCurrentBatchConfig:V,ReactCurrentOwner:U};function de(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:Y,forEach:function(B,ce,De){Y(B,function(){ce.apply(this,arguments)},De)},count:function(B){var ce=0;return Y(B,function(){ce++}),ce},toArray:function(B){return Y(B,function(ce){return ce})||[]},only:function(B){if(!T(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},vt.Component=M,vt.Fragment=t,vt.Profiler=a,vt.PureComponent=A,vt.StrictMode=s,vt.Suspense=d,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=he,vt.act=de,vt.cloneElement=function(B,ce,De){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var se=E({},B.props),ge=B.key,pe=B.ref,me=B._owner;if(ce!=null){if(ce.ref!==void 0&&(pe=ce.ref,me=U.current),ce.key!==void 0&&(ge=""+ce.key),B.type&&B.type.defaultProps)var Ce=B.type.defaultProps;for(Ie in ce)k.call(ce,Ie)&&!D.hasOwnProperty(Ie)&&(se[Ie]=ce[Ie]===void 0&&Ce!==void 0?Ce[Ie]:ce[Ie])}var Ie=arguments.length-2;if(Ie===1)se.children=De;else if(1<Ie){Ce=Array(Ie);for(var Ze=0;Ze<Ie;Ze++)Ce[Ze]=arguments[Ze+2];se.children=Ce}return{$$typeof:r,type:B.type,key:ge,ref:pe,props:se,_owner:me}},vt.createContext=function(B){return B={$$typeof:u,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:l,_context:B},B.Consumer=B},vt.createElement=O,vt.createFactory=function(B){var ce=O.bind(null,B);return ce.type=B,ce},vt.createRef=function(){return{current:null}},vt.forwardRef=function(B){return{$$typeof:f,render:B}},vt.isValidElement=T,vt.lazy=function(B){return{$$typeof:m,_payload:{_status:-1,_result:B},_init:ee}},vt.memo=function(B,ce){return{$$typeof:h,type:B,compare:ce===void 0?null:ce}},vt.startTransition=function(B){var ce=V.transition;V.transition={};try{B()}finally{V.transition=ce}},vt.unstable_act=de,vt.useCallback=function(B,ce){return oe.current.useCallback(B,ce)},vt.useContext=function(B){return oe.current.useContext(B)},vt.useDebugValue=function(){},vt.useDeferredValue=function(B){return oe.current.useDeferredValue(B)},vt.useEffect=function(B,ce){return oe.current.useEffect(B,ce)},vt.useId=function(){return oe.current.useId()},vt.useImperativeHandle=function(B,ce,De){return oe.current.useImperativeHandle(B,ce,De)},vt.useInsertionEffect=function(B,ce){return oe.current.useInsertionEffect(B,ce)},vt.useLayoutEffect=function(B,ce){return oe.current.useLayoutEffect(B,ce)},vt.useMemo=function(B,ce){return oe.current.useMemo(B,ce)},vt.useReducer=function(B,ce,De){return oe.current.useReducer(B,ce,De)},vt.useRef=function(B){return oe.current.useRef(B)},vt.useState=function(B){return oe.current.useState(B)},vt.useSyncExternalStore=function(B,ce,De){return oe.current.useSyncExternalStore(B,ce,De)},vt.useTransition=function(){return oe.current.useTransition()},vt.version="18.3.1",vt}var Ym;function Jf(){return Ym||(Ym=1,pd.exports=Ax()),pd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Km;function Px(){if(Km)return eo;Km=1;var r=Jf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,a=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,d,h){var m,g={},_=null,x=null;h!==void 0&&(_=""+h),d.key!==void 0&&(_=""+d.key),d.ref!==void 0&&(x=d.ref);for(m in d)s.call(d,m)&&!l.hasOwnProperty(m)&&(g[m]=d[m]);if(f&&f.defaultProps)for(m in d=f.defaultProps,d)g[m]===void 0&&(g[m]=d[m]);return{$$typeof:e,type:f,key:_,ref:x,props:g,_owner:a.current}}return eo.Fragment=t,eo.jsx=u,eo.jsxs=u,eo}var Qm;function Nx(){return Qm||(Qm=1,hd.exports=Px()),hd.exports}var p=Nx(),j=Jf();const nn=yv(j);var Ll={},md={exports:{}},jn={},gd={exports:{}},vd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zm;function Lx(){return Zm||(Zm=1,(function(r){function e(V,he){var de=V.length;V.push(he);e:for(;0<de;){var B=de-1>>>1,ce=V[B];if(0<a(ce,he))V[B]=he,V[de]=ce,de=B;else break e}}function t(V){return V.length===0?null:V[0]}function s(V){if(V.length===0)return null;var he=V[0],de=V.pop();if(de!==he){V[0]=de;e:for(var B=0,ce=V.length,De=ce>>>1;B<De;){var se=2*(B+1)-1,ge=V[se],pe=se+1,me=V[pe];if(0>a(ge,de))pe<ce&&0>a(me,ge)?(V[B]=me,V[pe]=de,B=pe):(V[B]=ge,V[se]=de,B=se);else if(pe<ce&&0>a(me,de))V[B]=me,V[pe]=de,B=pe;else break e}}return he}function a(V,he){var de=V.sortIndex-he.sortIndex;return de!==0?de:V.id-he.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();r.unstable_now=function(){return u.now()-f}}var d=[],h=[],m=1,g=null,_=3,x=!1,E=!1,w=!1,M=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function b(V){for(var he=t(h);he!==null;){if(he.callback===null)s(h);else if(he.startTime<=V)s(h),he.sortIndex=he.expirationTime,e(d,he);else break;he=t(h)}}function R(V){if(w=!1,b(V),!E)if(t(d)!==null)E=!0,ee(k);else{var he=t(h);he!==null&&oe(R,he.startTime-V)}}function k(V,he){E=!1,w&&(w=!1,y(O),O=-1),x=!0;var de=_;try{for(b(he),g=t(d);g!==null&&(!(g.expirationTime>he)||V&&!I());){var B=g.callback;if(typeof B=="function"){g.callback=null,_=g.priorityLevel;var ce=B(g.expirationTime<=he);he=r.unstable_now(),typeof ce=="function"?g.callback=ce:g===t(d)&&s(d),b(he)}else s(d);g=t(d)}if(g!==null)var De=!0;else{var se=t(h);se!==null&&oe(R,se.startTime-he),De=!1}return De}finally{g=null,_=de,x=!1}}var U=!1,D=null,O=-1,P=5,T=-1;function I(){return!(r.unstable_now()-T<P)}function H(){if(D!==null){var V=r.unstable_now();T=V;var he=!0;try{he=D(!0,V)}finally{he?X():(U=!1,D=null)}}else U=!1}var X;if(typeof A=="function")X=function(){A(H)};else if(typeof MessageChannel<"u"){var ie=new MessageChannel,Y=ie.port2;ie.port1.onmessage=H,X=function(){Y.postMessage(null)}}else X=function(){M(H,0)};function ee(V){D=V,U||(U=!0,X())}function oe(V,he){O=M(function(){V(r.unstable_now())},he)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(V){V.callback=null},r.unstable_continueExecution=function(){E||x||(E=!0,ee(k))},r.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<V?Math.floor(1e3/V):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_getFirstCallbackNode=function(){return t(d)},r.unstable_next=function(V){switch(_){case 1:case 2:case 3:var he=3;break;default:he=_}var de=_;_=he;try{return V()}finally{_=de}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(V,he){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var de=_;_=V;try{return he()}finally{_=de}},r.unstable_scheduleCallback=function(V,he,de){var B=r.unstable_now();switch(typeof de=="object"&&de!==null?(de=de.delay,de=typeof de=="number"&&0<de?B+de:B):de=B,V){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=de+ce,V={id:m++,callback:he,priorityLevel:V,startTime:de,expirationTime:ce,sortIndex:-1},de>B?(V.sortIndex=de,e(h,V),t(d)===null&&V===t(h)&&(w?(y(O),O=-1):w=!0,oe(R,de-B))):(V.sortIndex=ce,e(d,V),E||x||(E=!0,ee(k))),V},r.unstable_shouldYield=I,r.unstable_wrapCallback=function(V){var he=_;return function(){var de=_;_=he;try{return V.apply(this,arguments)}finally{_=de}}}})(vd)),vd}var Jm;function Dx(){return Jm||(Jm=1,gd.exports=Lx()),gd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var eg;function Ix(){if(eg)return jn;eg=1;var r=Jf(),e=Dx();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)s.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function _(n){return d.call(g,n)?!0:d.call(m,n)?!1:h.test(n)?g[n]=!0:(m[n]=!0,!1)}function x(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,c){if(i===null||typeof i>"u"||x(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,c,v,S,C){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=v,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=S,this.removeEmptyString=C}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function A(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,A);M[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,A);M[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,A);M[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function b(n,i,o,c){var v=M.hasOwnProperty(i)?M[i]:null;(v!==null?v.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,v,c)&&(o=null),c||v===null?_(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):v.mustUseProperty?n[v.propertyName]=o===null?v.type===3?!1:"":o:(i=v.attributeName,c=v.attributeNamespace,o===null?n.removeAttribute(i):(v=v.type,o=v===3||v===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var R=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,k=Symbol.for("react.element"),U=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),T=Symbol.for("react.provider"),I=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),ie=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),ee=Symbol.for("react.lazy"),oe=Symbol.for("react.offscreen"),V=Symbol.iterator;function he(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var de=Object.assign,B;function ce(n){if(B===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);B=i&&i[1]||""}return`
`+B+n}var De=!1;function se(n,i){if(!n||De)return"";De=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ue){var c=ue}Reflect.construct(n,[],i)}else{try{i.call()}catch(ue){c=ue}n.call(i.prototype)}else{try{throw Error()}catch(ue){c=ue}n()}}catch(ue){if(ue&&c&&typeof ue.stack=="string"){for(var v=ue.stack.split(`
`),S=c.stack.split(`
`),C=v.length-1,z=S.length-1;1<=C&&0<=z&&v[C]!==S[z];)z--;for(;1<=C&&0<=z;C--,z--)if(v[C]!==S[z]){if(C!==1||z!==1)do if(C--,z--,0>z||v[C]!==S[z]){var W=`
`+v[C].replace(" at new "," at ");return n.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",n.displayName)),W}while(1<=C&&0<=z);break}}}finally{De=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?ce(n):""}function ge(n){switch(n.tag){case 5:return ce(n.type);case 16:return ce("Lazy");case 13:return ce("Suspense");case 19:return ce("SuspenseList");case 0:case 2:case 15:return n=se(n.type,!1),n;case 11:return n=se(n.type.render,!1),n;case 1:return n=se(n.type,!0),n;default:return""}}function pe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case D:return"Fragment";case U:return"Portal";case P:return"Profiler";case O:return"StrictMode";case X:return"Suspense";case ie:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case I:return(n.displayName||"Context")+".Consumer";case T:return(n._context.displayName||"Context")+".Provider";case H:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Y:return i=n.displayName||null,i!==null?i:pe(n.type)||"Memo";case ee:i=n._payload,n=n._init;try{return pe(n(i))}catch{}}return null}function me(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pe(i);case 8:return i===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ie(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ze(n){var i=Ie(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var v=o.get,S=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return v.call(this)},set:function(C){c=""+C,S.call(this,C)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(C){c=""+C},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function q(n){n._valueTracker||(n._valueTracker=Ze(n))}function Re(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Ie(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function wt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function G(n,i){var o=i.checked;return de({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function Zt(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Ce(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ot(n,i){i=i.checked,i!=null&&b(n,"checked",i,!1)}function ht(n,i){ot(n,i);var o=Ce(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Nt(n,i.type,o):i.hasOwnProperty("defaultValue")&&Nt(n,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ke(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Nt(n,i,o){(i!=="number"||wt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Xe=Array.isArray;function F(n,i,o,c){if(n=n.options,i){i={};for(var v=0;v<o.length;v++)i["$"+o[v]]=!0;for(o=0;o<n.length;o++)v=i.hasOwnProperty("$"+n[o].value),n[o].selected!==v&&(n[o].selected=v),v&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Ce(o),i=null,v=0;v<n.length;v++){if(n[v].value===o){n[v].selected=!0,c&&(n[v].defaultSelected=!0);return}i!==null||n[v].disabled||(i=n[v])}i!==null&&(i.selected=!0)}}function N(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return de({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ae(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Xe(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Ce(o)}}function xe(n,i){var o=Ce(i.value),c=Ce(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function Se(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function ve(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qe(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?ve(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ae,ze=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,v){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,v)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ae=Ae||document.createElement("div"),Ae.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ae.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function mt(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Te={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},je=["Webkit","ms","Moz","O"];Object.keys(Te).forEach(function(n){je.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Te[i]=Te[n]})});function Je(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Te.hasOwnProperty(n)&&Te[n]?(""+i).trim():i+"px"}function it(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,v=Je(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,v):n[o]=v}}var He=de({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gt(n,i){if(i){if(He[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function lt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lt=null;function K(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Pe=null,fe=null,_e=null;function Fe(n){if(n=za(n)){if(typeof Pe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=$o(i),Pe(n.stateNode,n.type,i))}}function Ue(n){fe?_e?_e.push(n):_e=[n]:fe=n}function ct(){if(fe){var n=fe,i=_e;if(_e=fe=null,Fe(n),i)for(n=0;n<i.length;n++)Fe(i[n])}}function kt(n,i){return n(i)}function rn(){}var bt=!1;function Un(n,i,o){if(bt)return n(i,o);bt=!0;try{return kt(n,i,o)}finally{bt=!1,(fe!==null||_e!==null)&&(rn(),ct())}}function An(n,i){var o=n.stateNode;if(o===null)return null;var c=$o(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var _s=!1;if(f)try{var rr={};Object.defineProperty(rr,"passive",{get:function(){_s=!0}}),window.addEventListener("test",rr,rr),window.removeEventListener("test",rr,rr)}catch{_s=!1}function Ii(n,i,o,c,v,S,C,z,W){var ue=Array.prototype.slice.call(arguments,3);try{i.apply(o,ue)}catch(Me){this.onError(Me)}}var Ui=!1,zr=null,Br=!1,sr=null,To={onError:function(n){Ui=!0,zr=n}};function xs(n,i,o,c,v,S,C,z,W){Ui=!1,zr=null,Ii.apply(To,arguments)}function bo(n,i,o,c,v,S,C,z,W){if(xs.apply(this,arguments),Ui){if(Ui){var ue=zr;Ui=!1,zr=null}else throw Error(t(198));Br||(Br=!0,sr=ue)}}function Mi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function Co(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Ro(n){if(Mi(n)!==n)throw Error(t(188))}function Fc(n){var i=n.alternate;if(!i){if(i=Mi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var v=o.return;if(v===null)break;var S=v.alternate;if(S===null){if(c=v.return,c!==null){o=c;continue}break}if(v.child===S.child){for(S=v.child;S;){if(S===o)return Ro(v),n;if(S===c)return Ro(v),i;S=S.sibling}throw Error(t(188))}if(o.return!==c.return)o=v,c=S;else{for(var C=!1,z=v.child;z;){if(z===o){C=!0,o=v,c=S;break}if(z===c){C=!0,c=v,o=S;break}z=z.sibling}if(!C){for(z=S.child;z;){if(z===o){C=!0,o=S,c=v;break}if(z===c){C=!0,c=S,o=v;break}z=z.sibling}if(!C)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function Ao(n){return n=Fc(n),n!==null?Po(n):null}function Po(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Po(n);if(i!==null)return i;n=n.sibling}return null}var No=e.unstable_scheduleCallback,L=e.unstable_cancelCallback,Z=e.unstable_shouldYield,le=e.unstable_requestPaint,ne=e.unstable_now,J=e.unstable_getCurrentPriorityLevel,we=e.unstable_ImmediatePriority,Ne=e.unstable_UserBlockingPriority,Oe=e.unstable_NormalPriority,Ve=e.unstable_LowPriority,rt=e.unstable_IdlePriority,nt=null,We=null;function Et(n){if(We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(nt,n,void 0,(n.current.flags&128)===128)}catch{}}var dt=Math.clz32?Math.clz32:Tt,$t=Math.log,Ht=Math.LN2;function Tt(n){return n>>>=0,n===0?32:31-($t(n)/Ht|0)|0}var Qe=64,qt=4194304;function xt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function _n(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,v=n.suspendedLanes,S=n.pingedLanes,C=o&268435455;if(C!==0){var z=C&~v;z!==0?c=xt(z):(S&=C,S!==0&&(c=xt(S)))}else C=o&~v,C!==0?c=xt(C):S!==0&&(c=xt(S));if(c===0)return 0;if(i!==0&&i!==c&&(i&v)===0&&(v=c&-c,S=i&-i,v>=S||v===16&&(S&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-dt(i),v=1<<o,c|=n[o],i&=~v;return c}function ar(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pn(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,v=n.expirationTimes,S=n.pendingLanes;0<S;){var C=31-dt(S),z=1<<C,W=v[C];W===-1?((z&o)===0||(z&c)!==0)&&(v[C]=ar(z,i)):W<=i&&(n.expiredLanes|=z),S&=~z}}function Fi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ft(){var n=Qe;return Qe<<=1,(Qe&4194240)===0&&(Qe=64),n}function xn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function cn(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-dt(i),n[i]=o}function mn(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var v=31-dt(o),S=1<<v;i[v]=0,c[v]=-1,n[v]=-1,o&=~S}}function un(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-dt(o),v=1<<c;v&i|n[c]&i&&(n[c]|=i),o&=~v}}var Ct=0;function Ei(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ch,Oc,Rh,Ah,Ph,kc=!1,Lo=[],or=null,lr=null,cr=null,Ea=new Map,wa=new Map,ur=[],Q0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Nh(n,i){switch(n){case"focusin":case"focusout":or=null;break;case"dragenter":case"dragleave":lr=null;break;case"mouseover":case"mouseout":cr=null;break;case"pointerover":case"pointerout":Ea.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":wa.delete(i.pointerId)}}function Ta(n,i,o,c,v,S){return n===null||n.nativeEvent!==S?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:S,targetContainers:[v]},i!==null&&(i=za(i),i!==null&&Oc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,v!==null&&i.indexOf(v)===-1&&i.push(v),n)}function Z0(n,i,o,c,v){switch(i){case"focusin":return or=Ta(or,n,i,o,c,v),!0;case"dragenter":return lr=Ta(lr,n,i,o,c,v),!0;case"mouseover":return cr=Ta(cr,n,i,o,c,v),!0;case"pointerover":var S=v.pointerId;return Ea.set(S,Ta(Ea.get(S)||null,n,i,o,c,v)),!0;case"gotpointercapture":return S=v.pointerId,wa.set(S,Ta(wa.get(S)||null,n,i,o,c,v)),!0}return!1}function Lh(n){var i=jr(n.target);if(i!==null){var o=Mi(i);if(o!==null){if(i=o.tag,i===13){if(i=Co(o),i!==null){n.blockedOn=i,Ph(n.priority,function(){Rh(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Do(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Bc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);Lt=c,o.target.dispatchEvent(c),Lt=null}else return i=za(o),i!==null&&Oc(i),n.blockedOn=o,!1;i.shift()}return!0}function Dh(n,i,o){Do(n)&&o.delete(i)}function J0(){kc=!1,or!==null&&Do(or)&&(or=null),lr!==null&&Do(lr)&&(lr=null),cr!==null&&Do(cr)&&(cr=null),Ea.forEach(Dh),wa.forEach(Dh)}function ba(n,i){n.blockedOn===i&&(n.blockedOn=null,kc||(kc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,J0)))}function Ca(n){function i(v){return ba(v,n)}if(0<Lo.length){ba(Lo[0],n);for(var o=1;o<Lo.length;o++){var c=Lo[o];c.blockedOn===n&&(c.blockedOn=null)}}for(or!==null&&ba(or,n),lr!==null&&ba(lr,n),cr!==null&&ba(cr,n),Ea.forEach(i),wa.forEach(i),o=0;o<ur.length;o++)c=ur[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<ur.length&&(o=ur[0],o.blockedOn===null);)Lh(o),o.blockedOn===null&&ur.shift()}var ys=R.ReactCurrentBatchConfig,Io=!0;function e_(n,i,o,c){var v=Ct,S=ys.transition;ys.transition=null;try{Ct=1,zc(n,i,o,c)}finally{Ct=v,ys.transition=S}}function t_(n,i,o,c){var v=Ct,S=ys.transition;ys.transition=null;try{Ct=4,zc(n,i,o,c)}finally{Ct=v,ys.transition=S}}function zc(n,i,o,c){if(Io){var v=Bc(n,i,o,c);if(v===null)iu(n,i,c,Uo,o),Nh(n,c);else if(Z0(v,n,i,o,c))c.stopPropagation();else if(Nh(n,c),i&4&&-1<Q0.indexOf(n)){for(;v!==null;){var S=za(v);if(S!==null&&Ch(S),S=Bc(n,i,o,c),S===null&&iu(n,i,c,Uo,o),S===v)break;v=S}v!==null&&c.stopPropagation()}else iu(n,i,c,null,o)}}var Uo=null;function Bc(n,i,o,c){if(Uo=null,n=K(c),n=jr(n),n!==null)if(i=Mi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=Co(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Uo=n,null}function Ih(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(J()){case we:return 1;case Ne:return 4;case Oe:case Ve:return 16;case rt:return 536870912;default:return 16}default:return 16}}var dr=null,jc=null,Fo=null;function Uh(){if(Fo)return Fo;var n,i=jc,o=i.length,c,v="value"in dr?dr.value:dr.textContent,S=v.length;for(n=0;n<o&&i[n]===v[n];n++);var C=o-n;for(c=1;c<=C&&i[o-c]===v[S-c];c++);return Fo=v.slice(n,1<c?1-c:void 0)}function Oo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function ko(){return!0}function Fh(){return!1}function Wn(n){function i(o,c,v,S,C){this._reactName=o,this._targetInst=v,this.type=c,this.nativeEvent=S,this.target=C,this.currentTarget=null;for(var z in n)n.hasOwnProperty(z)&&(o=n[z],this[z]=o?o(S):S[z]);return this.isDefaultPrevented=(S.defaultPrevented!=null?S.defaultPrevented:S.returnValue===!1)?ko:Fh,this.isPropagationStopped=Fh,this}return de(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=ko)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=ko)},persist:function(){},isPersistent:ko}),i}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hc=Wn(Ss),Ra=de({},Ss,{view:0,detail:0}),n_=Wn(Ra),Vc,Gc,Aa,zo=de({},Ra,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Aa&&(Aa&&n.type==="mousemove"?(Vc=n.screenX-Aa.screenX,Gc=n.screenY-Aa.screenY):Gc=Vc=0,Aa=n),Vc)},movementY:function(n){return"movementY"in n?n.movementY:Gc}}),Oh=Wn(zo),i_=de({},zo,{dataTransfer:0}),r_=Wn(i_),s_=de({},Ra,{relatedTarget:0}),Wc=Wn(s_),a_=de({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),o_=Wn(a_),l_=de({},Ss,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),c_=Wn(l_),u_=de({},Ss,{data:0}),kh=Wn(u_),d_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},f_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},h_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function p_(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=h_[n])?!!i[n]:!1}function Xc(){return p_}var m_=de({},Ra,{key:function(n){if(n.key){var i=d_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Oo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?f_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xc,charCode:function(n){return n.type==="keypress"?Oo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Oo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),g_=Wn(m_),v_=de({},zo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zh=Wn(v_),__=de({},Ra,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xc}),x_=Wn(__),y_=de({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),S_=Wn(y_),M_=de({},zo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),E_=Wn(M_),w_=[9,13,27,32],$c=f&&"CompositionEvent"in window,Pa=null;f&&"documentMode"in document&&(Pa=document.documentMode);var T_=f&&"TextEvent"in window&&!Pa,Bh=f&&(!$c||Pa&&8<Pa&&11>=Pa),jh=" ",Hh=!1;function Vh(n,i){switch(n){case"keyup":return w_.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ms=!1;function b_(n,i){switch(n){case"compositionend":return Gh(i);case"keypress":return i.which!==32?null:(Hh=!0,jh);case"textInput":return n=i.data,n===jh&&Hh?null:n;default:return null}}function C_(n,i){if(Ms)return n==="compositionend"||!$c&&Vh(n,i)?(n=Uh(),Fo=jc=dr=null,Ms=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Bh&&i.locale!=="ko"?null:i.data;default:return null}}var R_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!R_[n.type]:i==="textarea"}function Xh(n,i,o,c){Ue(c),i=Go(i,"onChange"),0<i.length&&(o=new Hc("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var Na=null,La=null;function A_(n){up(n,0)}function Bo(n){var i=Cs(n);if(Re(i))return n}function P_(n,i){if(n==="change")return i}var $h=!1;if(f){var qc;if(f){var Yc="oninput"in document;if(!Yc){var qh=document.createElement("div");qh.setAttribute("oninput","return;"),Yc=typeof qh.oninput=="function"}qc=Yc}else qc=!1;$h=qc&&(!document.documentMode||9<document.documentMode)}function Yh(){Na&&(Na.detachEvent("onpropertychange",Kh),La=Na=null)}function Kh(n){if(n.propertyName==="value"&&Bo(La)){var i=[];Xh(i,La,n,K(n)),Un(A_,i)}}function N_(n,i,o){n==="focusin"?(Yh(),Na=i,La=o,Na.attachEvent("onpropertychange",Kh)):n==="focusout"&&Yh()}function L_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Bo(La)}function D_(n,i){if(n==="click")return Bo(i)}function I_(n,i){if(n==="input"||n==="change")return Bo(i)}function U_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ci=typeof Object.is=="function"?Object.is:U_;function Da(n,i){if(ci(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var v=o[c];if(!d.call(i,v)||!ci(n[v],i[v]))return!1}return!0}function Qh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Zh(n,i){var o=Qh(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Qh(o)}}function Jh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Jh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function ep(){for(var n=window,i=wt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=wt(n.document)}return i}function Kc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function F_(n){var i=ep(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Jh(o.ownerDocument.documentElement,o)){if(c!==null&&Kc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var v=o.textContent.length,S=Math.min(c.start,v);c=c.end===void 0?S:Math.min(c.end,v),!n.extend&&S>c&&(v=c,c=S,S=v),v=Zh(o,S);var C=Zh(o,c);v&&C&&(n.rangeCount!==1||n.anchorNode!==v.node||n.anchorOffset!==v.offset||n.focusNode!==C.node||n.focusOffset!==C.offset)&&(i=i.createRange(),i.setStart(v.node,v.offset),n.removeAllRanges(),S>c?(n.addRange(i),n.extend(C.node,C.offset)):(i.setEnd(C.node,C.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var O_=f&&"documentMode"in document&&11>=document.documentMode,Es=null,Qc=null,Ia=null,Zc=!1;function tp(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Zc||Es==null||Es!==wt(c)||(c=Es,"selectionStart"in c&&Kc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ia&&Da(Ia,c)||(Ia=c,c=Go(Qc,"onSelect"),0<c.length&&(i=new Hc("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=Es)))}function jo(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var ws={animationend:jo("Animation","AnimationEnd"),animationiteration:jo("Animation","AnimationIteration"),animationstart:jo("Animation","AnimationStart"),transitionend:jo("Transition","TransitionEnd")},Jc={},np={};f&&(np=document.createElement("div").style,"AnimationEvent"in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),"TransitionEvent"in window||delete ws.transitionend.transition);function Ho(n){if(Jc[n])return Jc[n];if(!ws[n])return n;var i=ws[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in np)return Jc[n]=i[o];return n}var ip=Ho("animationend"),rp=Ho("animationiteration"),sp=Ho("animationstart"),ap=Ho("transitionend"),op=new Map,lp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(n,i){op.set(n,i),l(i,[n])}for(var eu=0;eu<lp.length;eu++){var tu=lp[eu],k_=tu.toLowerCase(),z_=tu[0].toUpperCase()+tu.slice(1);fr(k_,"on"+z_)}fr(ip,"onAnimationEnd"),fr(rp,"onAnimationIteration"),fr(sp,"onAnimationStart"),fr("dblclick","onDoubleClick"),fr("focusin","onFocus"),fr("focusout","onBlur"),fr(ap,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),B_=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ua));function cp(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,bo(c,i,void 0,n),n.currentTarget=null}function up(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],v=c.event;c=c.listeners;e:{var S=void 0;if(i)for(var C=c.length-1;0<=C;C--){var z=c[C],W=z.instance,ue=z.currentTarget;if(z=z.listener,W!==S&&v.isPropagationStopped())break e;cp(v,z,ue),S=W}else for(C=0;C<c.length;C++){if(z=c[C],W=z.instance,ue=z.currentTarget,z=z.listener,W!==S&&v.isPropagationStopped())break e;cp(v,z,ue),S=W}}}if(Br)throw n=sr,Br=!1,sr=null,n}function zt(n,i){var o=i[cu];o===void 0&&(o=i[cu]=new Set);var c=n+"__bubble";o.has(c)||(dp(i,n,2,!1),o.add(c))}function nu(n,i,o){var c=0;i&&(c|=4),dp(o,n,c,i)}var Vo="_reactListening"+Math.random().toString(36).slice(2);function Fa(n){if(!n[Vo]){n[Vo]=!0,s.forEach(function(o){o!=="selectionchange"&&(B_.has(o)||nu(o,!1,n),nu(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Vo]||(i[Vo]=!0,nu("selectionchange",!1,i))}}function dp(n,i,o,c){switch(Ih(i)){case 1:var v=e_;break;case 4:v=t_;break;default:v=zc}o=v.bind(null,i,o,n),v=void 0,!_s||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(v=!0),c?v!==void 0?n.addEventListener(i,o,{capture:!0,passive:v}):n.addEventListener(i,o,!0):v!==void 0?n.addEventListener(i,o,{passive:v}):n.addEventListener(i,o,!1)}function iu(n,i,o,c,v){var S=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var C=c.tag;if(C===3||C===4){var z=c.stateNode.containerInfo;if(z===v||z.nodeType===8&&z.parentNode===v)break;if(C===4)for(C=c.return;C!==null;){var W=C.tag;if((W===3||W===4)&&(W=C.stateNode.containerInfo,W===v||W.nodeType===8&&W.parentNode===v))return;C=C.return}for(;z!==null;){if(C=jr(z),C===null)return;if(W=C.tag,W===5||W===6){c=S=C;continue e}z=z.parentNode}}c=c.return}Un(function(){var ue=S,Me=K(o),Ee=[];e:{var ye=op.get(n);if(ye!==void 0){var ke=Hc,Ge=n;switch(n){case"keypress":if(Oo(o)===0)break e;case"keydown":case"keyup":ke=g_;break;case"focusin":Ge="focus",ke=Wc;break;case"focusout":Ge="blur",ke=Wc;break;case"beforeblur":case"afterblur":ke=Wc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=Oh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=r_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=x_;break;case ip:case rp:case sp:ke=o_;break;case ap:ke=S_;break;case"scroll":ke=n_;break;case"wheel":ke=E_;break;case"copy":case"cut":case"paste":ke=c_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=zh}var $e=(i&4)!==0,Jt=!$e&&n==="scroll",te=$e?ye!==null?ye+"Capture":null:ye;$e=[];for(var $=ue,re;$!==null;){re=$;var be=re.stateNode;if(re.tag===5&&be!==null&&(re=be,te!==null&&(be=An($,te),be!=null&&$e.push(Oa($,be,re)))),Jt)break;$=$.return}0<$e.length&&(ye=new ke(ye,Ge,null,o,Me),Ee.push({event:ye,listeners:$e}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",ke=n==="mouseout"||n==="pointerout",ye&&o!==Lt&&(Ge=o.relatedTarget||o.fromElement)&&(jr(Ge)||Ge[Oi]))break e;if((ke||ye)&&(ye=Me.window===Me?Me:(ye=Me.ownerDocument)?ye.defaultView||ye.parentWindow:window,ke?(Ge=o.relatedTarget||o.toElement,ke=ue,Ge=Ge?jr(Ge):null,Ge!==null&&(Jt=Mi(Ge),Ge!==Jt||Ge.tag!==5&&Ge.tag!==6)&&(Ge=null)):(ke=null,Ge=ue),ke!==Ge)){if($e=Oh,be="onMouseLeave",te="onMouseEnter",$="mouse",(n==="pointerout"||n==="pointerover")&&($e=zh,be="onPointerLeave",te="onPointerEnter",$="pointer"),Jt=ke==null?ye:Cs(ke),re=Ge==null?ye:Cs(Ge),ye=new $e(be,$+"leave",ke,o,Me),ye.target=Jt,ye.relatedTarget=re,be=null,jr(Me)===ue&&($e=new $e(te,$+"enter",Ge,o,Me),$e.target=re,$e.relatedTarget=Jt,be=$e),Jt=be,ke&&Ge)t:{for($e=ke,te=Ge,$=0,re=$e;re;re=Ts(re))$++;for(re=0,be=te;be;be=Ts(be))re++;for(;0<$-re;)$e=Ts($e),$--;for(;0<re-$;)te=Ts(te),re--;for(;$--;){if($e===te||te!==null&&$e===te.alternate)break t;$e=Ts($e),te=Ts(te)}$e=null}else $e=null;ke!==null&&fp(Ee,ye,ke,$e,!1),Ge!==null&&Jt!==null&&fp(Ee,Jt,Ge,$e,!0)}}e:{if(ye=ue?Cs(ue):window,ke=ye.nodeName&&ye.nodeName.toLowerCase(),ke==="select"||ke==="input"&&ye.type==="file")var Ye=P_;else if(Wh(ye))if($h)Ye=I_;else{Ye=L_;var et=N_}else(ke=ye.nodeName)&&ke.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Ye=D_);if(Ye&&(Ye=Ye(n,ue))){Xh(Ee,Ye,o,Me);break e}et&&et(n,ye,ue),n==="focusout"&&(et=ye._wrapperState)&&et.controlled&&ye.type==="number"&&Nt(ye,"number",ye.value)}switch(et=ue?Cs(ue):window,n){case"focusin":(Wh(et)||et.contentEditable==="true")&&(Es=et,Qc=ue,Ia=null);break;case"focusout":Ia=Qc=Es=null;break;case"mousedown":Zc=!0;break;case"contextmenu":case"mouseup":case"dragend":Zc=!1,tp(Ee,o,Me);break;case"selectionchange":if(O_)break;case"keydown":case"keyup":tp(Ee,o,Me)}var tt;if($c)e:{switch(n){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else Ms?Vh(n,o)&&(st="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(st="onCompositionStart");st&&(Bh&&o.locale!=="ko"&&(Ms||st!=="onCompositionStart"?st==="onCompositionEnd"&&Ms&&(tt=Uh()):(dr=Me,jc="value"in dr?dr.value:dr.textContent,Ms=!0)),et=Go(ue,st),0<et.length&&(st=new kh(st,n,null,o,Me),Ee.push({event:st,listeners:et}),tt?st.data=tt:(tt=Gh(o),tt!==null&&(st.data=tt)))),(tt=T_?b_(n,o):C_(n,o))&&(ue=Go(ue,"onBeforeInput"),0<ue.length&&(Me=new kh("onBeforeInput","beforeinput",null,o,Me),Ee.push({event:Me,listeners:ue}),Me.data=tt))}up(Ee,i)})}function Oa(n,i,o){return{instance:n,listener:i,currentTarget:o}}function Go(n,i){for(var o=i+"Capture",c=[];n!==null;){var v=n,S=v.stateNode;v.tag===5&&S!==null&&(v=S,S=An(n,o),S!=null&&c.unshift(Oa(n,S,v)),S=An(n,i),S!=null&&c.push(Oa(n,S,v))),n=n.return}return c}function Ts(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function fp(n,i,o,c,v){for(var S=i._reactName,C=[];o!==null&&o!==c;){var z=o,W=z.alternate,ue=z.stateNode;if(W!==null&&W===c)break;z.tag===5&&ue!==null&&(z=ue,v?(W=An(o,S),W!=null&&C.unshift(Oa(o,W,z))):v||(W=An(o,S),W!=null&&C.push(Oa(o,W,z)))),o=o.return}C.length!==0&&n.push({event:i,listeners:C})}var j_=/\r\n?/g,H_=/\u0000|\uFFFD/g;function hp(n){return(typeof n=="string"?n:""+n).replace(j_,`
`).replace(H_,"")}function Wo(n,i,o){if(i=hp(i),hp(n)!==i&&o)throw Error(t(425))}function Xo(){}var ru=null,su=null;function au(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var ou=typeof setTimeout=="function"?setTimeout:void 0,V_=typeof clearTimeout=="function"?clearTimeout:void 0,pp=typeof Promise=="function"?Promise:void 0,G_=typeof queueMicrotask=="function"?queueMicrotask:typeof pp<"u"?function(n){return pp.resolve(null).then(n).catch(W_)}:ou;function W_(n){setTimeout(function(){throw n})}function lu(n,i){var o=i,c=0;do{var v=o.nextSibling;if(n.removeChild(o),v&&v.nodeType===8)if(o=v.data,o==="/$"){if(c===0){n.removeChild(v),Ca(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=v}while(o);Ca(i)}function hr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function mp(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var bs=Math.random().toString(36).slice(2),wi="__reactFiber$"+bs,ka="__reactProps$"+bs,Oi="__reactContainer$"+bs,cu="__reactEvents$"+bs,X_="__reactListeners$"+bs,$_="__reactHandles$"+bs;function jr(n){var i=n[wi];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Oi]||o[wi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=mp(n);n!==null;){if(o=n[wi])return o;n=mp(n)}return i}n=o,o=n.parentNode}return null}function za(n){return n=n[wi]||n[Oi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Cs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function $o(n){return n[ka]||null}var uu=[],Rs=-1;function pr(n){return{current:n}}function Bt(n){0>Rs||(n.current=uu[Rs],uu[Rs]=null,Rs--)}function Ot(n,i){Rs++,uu[Rs]=n.current,n.current=i}var mr={},yn=pr(mr),Fn=pr(!1),Hr=mr;function As(n,i){var o=n.type.contextTypes;if(!o)return mr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var v={},S;for(S in o)v[S]=i[S];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=v),v}function On(n){return n=n.childContextTypes,n!=null}function qo(){Bt(Fn),Bt(yn)}function gp(n,i,o){if(yn.current!==mr)throw Error(t(168));Ot(yn,i),Ot(Fn,o)}function vp(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var v in c)if(!(v in i))throw Error(t(108,me(n)||"Unknown",v));return de({},o,c)}function Yo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||mr,Hr=yn.current,Ot(yn,n),Ot(Fn,Fn.current),!0}function _p(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=vp(n,i,Hr),c.__reactInternalMemoizedMergedChildContext=n,Bt(Fn),Bt(yn),Ot(yn,n)):Bt(Fn),Ot(Fn,o)}var ki=null,Ko=!1,du=!1;function xp(n){ki===null?ki=[n]:ki.push(n)}function q_(n){Ko=!0,xp(n)}function gr(){if(!du&&ki!==null){du=!0;var n=0,i=Ct;try{var o=ki;for(Ct=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}ki=null,Ko=!1}catch(v){throw ki!==null&&(ki=ki.slice(n+1)),No(we,gr),v}finally{Ct=i,du=!1}}return null}var Ps=[],Ns=0,Qo=null,Zo=0,Zn=[],Jn=0,Vr=null,zi=1,Bi="";function Gr(n,i){Ps[Ns++]=Zo,Ps[Ns++]=Qo,Qo=n,Zo=i}function yp(n,i,o){Zn[Jn++]=zi,Zn[Jn++]=Bi,Zn[Jn++]=Vr,Vr=n;var c=zi;n=Bi;var v=32-dt(c)-1;c&=~(1<<v),o+=1;var S=32-dt(i)+v;if(30<S){var C=v-v%5;S=(c&(1<<C)-1).toString(32),c>>=C,v-=C,zi=1<<32-dt(i)+v|o<<v|c,Bi=S+n}else zi=1<<S|o<<v|c,Bi=n}function fu(n){n.return!==null&&(Gr(n,1),yp(n,1,0))}function hu(n){for(;n===Qo;)Qo=Ps[--Ns],Ps[Ns]=null,Zo=Ps[--Ns],Ps[Ns]=null;for(;n===Vr;)Vr=Zn[--Jn],Zn[Jn]=null,Bi=Zn[--Jn],Zn[Jn]=null,zi=Zn[--Jn],Zn[Jn]=null}var Xn=null,$n=null,Vt=!1,ui=null;function Sp(n,i){var o=ii(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Mp(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Xn=n,$n=hr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Xn=n,$n=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Vr!==null?{id:zi,overflow:Bi}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=ii(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Xn=n,$n=null,!0):!1;default:return!1}}function pu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function mu(n){if(Vt){var i=$n;if(i){var o=i;if(!Mp(n,i)){if(pu(n))throw Error(t(418));i=hr(o.nextSibling);var c=Xn;i&&Mp(n,i)?Sp(c,o):(n.flags=n.flags&-4097|2,Vt=!1,Xn=n)}}else{if(pu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,Xn=n}}}function Ep(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Xn=n}function Jo(n){if(n!==Xn)return!1;if(!Vt)return Ep(n),Vt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!au(n.type,n.memoizedProps)),i&&(i=$n)){if(pu(n))throw wp(),Error(t(418));for(;i;)Sp(n,i),i=hr(i.nextSibling)}if(Ep(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){$n=hr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}$n=null}}else $n=Xn?hr(n.stateNode.nextSibling):null;return!0}function wp(){for(var n=$n;n;)n=hr(n.nextSibling)}function Ls(){$n=Xn=null,Vt=!1}function gu(n){ui===null?ui=[n]:ui.push(n)}var Y_=R.ReactCurrentBatchConfig;function Ba(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var v=c,S=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===S?i.ref:(i=function(C){var z=v.refs;C===null?delete z[S]:z[S]=C},i._stringRef=S,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function el(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Tp(n){var i=n._init;return i(n._payload)}function bp(n){function i(te,$){if(n){var re=te.deletions;re===null?(te.deletions=[$],te.flags|=16):re.push($)}}function o(te,$){if(!n)return null;for(;$!==null;)i(te,$),$=$.sibling;return null}function c(te,$){for(te=new Map;$!==null;)$.key!==null?te.set($.key,$):te.set($.index,$),$=$.sibling;return te}function v(te,$){return te=wr(te,$),te.index=0,te.sibling=null,te}function S(te,$,re){return te.index=re,n?(re=te.alternate,re!==null?(re=re.index,re<$?(te.flags|=2,$):re):(te.flags|=2,$)):(te.flags|=1048576,$)}function C(te){return n&&te.alternate===null&&(te.flags|=2),te}function z(te,$,re,be){return $===null||$.tag!==6?($=od(re,te.mode,be),$.return=te,$):($=v($,re),$.return=te,$)}function W(te,$,re,be){var Ye=re.type;return Ye===D?Me(te,$,re.props.children,be,re.key):$!==null&&($.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===ee&&Tp(Ye)===$.type)?(be=v($,re.props),be.ref=Ba(te,$,re),be.return=te,be):(be=wl(re.type,re.key,re.props,null,te.mode,be),be.ref=Ba(te,$,re),be.return=te,be)}function ue(te,$,re,be){return $===null||$.tag!==4||$.stateNode.containerInfo!==re.containerInfo||$.stateNode.implementation!==re.implementation?($=ld(re,te.mode,be),$.return=te,$):($=v($,re.children||[]),$.return=te,$)}function Me(te,$,re,be,Ye){return $===null||$.tag!==7?($=Zr(re,te.mode,be,Ye),$.return=te,$):($=v($,re),$.return=te,$)}function Ee(te,$,re){if(typeof $=="string"&&$!==""||typeof $=="number")return $=od(""+$,te.mode,re),$.return=te,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case k:return re=wl($.type,$.key,$.props,null,te.mode,re),re.ref=Ba(te,null,$),re.return=te,re;case U:return $=ld($,te.mode,re),$.return=te,$;case ee:var be=$._init;return Ee(te,be($._payload),re)}if(Xe($)||he($))return $=Zr($,te.mode,re,null),$.return=te,$;el(te,$)}return null}function ye(te,$,re,be){var Ye=$!==null?$.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return Ye!==null?null:z(te,$,""+re,be);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case k:return re.key===Ye?W(te,$,re,be):null;case U:return re.key===Ye?ue(te,$,re,be):null;case ee:return Ye=re._init,ye(te,$,Ye(re._payload),be)}if(Xe(re)||he(re))return Ye!==null?null:Me(te,$,re,be,null);el(te,re)}return null}function ke(te,$,re,be,Ye){if(typeof be=="string"&&be!==""||typeof be=="number")return te=te.get(re)||null,z($,te,""+be,Ye);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case k:return te=te.get(be.key===null?re:be.key)||null,W($,te,be,Ye);case U:return te=te.get(be.key===null?re:be.key)||null,ue($,te,be,Ye);case ee:var et=be._init;return ke(te,$,re,et(be._payload),Ye)}if(Xe(be)||he(be))return te=te.get(re)||null,Me($,te,be,Ye,null);el($,be)}return null}function Ge(te,$,re,be){for(var Ye=null,et=null,tt=$,st=$=0,hn=null;tt!==null&&st<re.length;st++){tt.index>st?(hn=tt,tt=null):hn=tt.sibling;var At=ye(te,tt,re[st],be);if(At===null){tt===null&&(tt=hn);break}n&&tt&&At.alternate===null&&i(te,tt),$=S(At,$,st),et===null?Ye=At:et.sibling=At,et=At,tt=hn}if(st===re.length)return o(te,tt),Vt&&Gr(te,st),Ye;if(tt===null){for(;st<re.length;st++)tt=Ee(te,re[st],be),tt!==null&&($=S(tt,$,st),et===null?Ye=tt:et.sibling=tt,et=tt);return Vt&&Gr(te,st),Ye}for(tt=c(te,tt);st<re.length;st++)hn=ke(tt,te,st,re[st],be),hn!==null&&(n&&hn.alternate!==null&&tt.delete(hn.key===null?st:hn.key),$=S(hn,$,st),et===null?Ye=hn:et.sibling=hn,et=hn);return n&&tt.forEach(function(Tr){return i(te,Tr)}),Vt&&Gr(te,st),Ye}function $e(te,$,re,be){var Ye=he(re);if(typeof Ye!="function")throw Error(t(150));if(re=Ye.call(re),re==null)throw Error(t(151));for(var et=Ye=null,tt=$,st=$=0,hn=null,At=re.next();tt!==null&&!At.done;st++,At=re.next()){tt.index>st?(hn=tt,tt=null):hn=tt.sibling;var Tr=ye(te,tt,At.value,be);if(Tr===null){tt===null&&(tt=hn);break}n&&tt&&Tr.alternate===null&&i(te,tt),$=S(Tr,$,st),et===null?Ye=Tr:et.sibling=Tr,et=Tr,tt=hn}if(At.done)return o(te,tt),Vt&&Gr(te,st),Ye;if(tt===null){for(;!At.done;st++,At=re.next())At=Ee(te,At.value,be),At!==null&&($=S(At,$,st),et===null?Ye=At:et.sibling=At,et=At);return Vt&&Gr(te,st),Ye}for(tt=c(te,tt);!At.done;st++,At=re.next())At=ke(tt,te,st,At.value,be),At!==null&&(n&&At.alternate!==null&&tt.delete(At.key===null?st:At.key),$=S(At,$,st),et===null?Ye=At:et.sibling=At,et=At);return n&&tt.forEach(function(Rx){return i(te,Rx)}),Vt&&Gr(te,st),Ye}function Jt(te,$,re,be){if(typeof re=="object"&&re!==null&&re.type===D&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case k:e:{for(var Ye=re.key,et=$;et!==null;){if(et.key===Ye){if(Ye=re.type,Ye===D){if(et.tag===7){o(te,et.sibling),$=v(et,re.props.children),$.return=te,te=$;break e}}else if(et.elementType===Ye||typeof Ye=="object"&&Ye!==null&&Ye.$$typeof===ee&&Tp(Ye)===et.type){o(te,et.sibling),$=v(et,re.props),$.ref=Ba(te,et,re),$.return=te,te=$;break e}o(te,et);break}else i(te,et);et=et.sibling}re.type===D?($=Zr(re.props.children,te.mode,be,re.key),$.return=te,te=$):(be=wl(re.type,re.key,re.props,null,te.mode,be),be.ref=Ba(te,$,re),be.return=te,te=be)}return C(te);case U:e:{for(et=re.key;$!==null;){if($.key===et)if($.tag===4&&$.stateNode.containerInfo===re.containerInfo&&$.stateNode.implementation===re.implementation){o(te,$.sibling),$=v($,re.children||[]),$.return=te,te=$;break e}else{o(te,$);break}else i(te,$);$=$.sibling}$=ld(re,te.mode,be),$.return=te,te=$}return C(te);case ee:return et=re._init,Jt(te,$,et(re._payload),be)}if(Xe(re))return Ge(te,$,re,be);if(he(re))return $e(te,$,re,be);el(te,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,$!==null&&$.tag===6?(o(te,$.sibling),$=v($,re),$.return=te,te=$):(o(te,$),$=od(re,te.mode,be),$.return=te,te=$),C(te)):o(te,$)}return Jt}var Ds=bp(!0),Cp=bp(!1),tl=pr(null),nl=null,Is=null,vu=null;function _u(){vu=Is=nl=null}function xu(n){var i=tl.current;Bt(tl),n._currentValue=i}function yu(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function Us(n,i){nl=n,vu=Is=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(kn=!0),n.firstContext=null)}function ei(n){var i=n._currentValue;if(vu!==n)if(n={context:n,memoizedValue:i,next:null},Is===null){if(nl===null)throw Error(t(308));Is=n,nl.dependencies={lanes:0,firstContext:n}}else Is=Is.next=n;return i}var Wr=null;function Su(n){Wr===null?Wr=[n]:Wr.push(n)}function Rp(n,i,o,c){var v=i.interleaved;return v===null?(o.next=o,Su(i)):(o.next=v.next,v.next=o),i.interleaved=o,ji(n,c)}function ji(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var vr=!1;function Mu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ap(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Hi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function _r(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Rt&2)!==0){var v=c.pending;return v===null?i.next=i:(i.next=v.next,v.next=i),c.pending=i,ji(n,o)}return v=c.interleaved,v===null?(i.next=i,Su(c)):(i.next=v.next,v.next=i),c.interleaved=i,ji(n,o)}function il(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,un(n,o)}}function Pp(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var v=null,S=null;if(o=o.firstBaseUpdate,o!==null){do{var C={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};S===null?v=S=C:S=S.next=C,o=o.next}while(o!==null);S===null?v=S=i:S=S.next=i}else v=S=i;o={baseState:c.baseState,firstBaseUpdate:v,lastBaseUpdate:S,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function rl(n,i,o,c){var v=n.updateQueue;vr=!1;var S=v.firstBaseUpdate,C=v.lastBaseUpdate,z=v.shared.pending;if(z!==null){v.shared.pending=null;var W=z,ue=W.next;W.next=null,C===null?S=ue:C.next=ue,C=W;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,z=Me.lastBaseUpdate,z!==C&&(z===null?Me.firstBaseUpdate=ue:z.next=ue,Me.lastBaseUpdate=W))}if(S!==null){var Ee=v.baseState;C=0,Me=ue=W=null,z=S;do{var ye=z.lane,ke=z.eventTime;if((c&ye)===ye){Me!==null&&(Me=Me.next={eventTime:ke,lane:0,tag:z.tag,payload:z.payload,callback:z.callback,next:null});e:{var Ge=n,$e=z;switch(ye=i,ke=o,$e.tag){case 1:if(Ge=$e.payload,typeof Ge=="function"){Ee=Ge.call(ke,Ee,ye);break e}Ee=Ge;break e;case 3:Ge.flags=Ge.flags&-65537|128;case 0:if(Ge=$e.payload,ye=typeof Ge=="function"?Ge.call(ke,Ee,ye):Ge,ye==null)break e;Ee=de({},Ee,ye);break e;case 2:vr=!0}}z.callback!==null&&z.lane!==0&&(n.flags|=64,ye=v.effects,ye===null?v.effects=[z]:ye.push(z))}else ke={eventTime:ke,lane:ye,tag:z.tag,payload:z.payload,callback:z.callback,next:null},Me===null?(ue=Me=ke,W=Ee):Me=Me.next=ke,C|=ye;if(z=z.next,z===null){if(z=v.shared.pending,z===null)break;ye=z,z=ye.next,ye.next=null,v.lastBaseUpdate=ye,v.shared.pending=null}}while(!0);if(Me===null&&(W=Ee),v.baseState=W,v.firstBaseUpdate=ue,v.lastBaseUpdate=Me,i=v.shared.interleaved,i!==null){v=i;do C|=v.lane,v=v.next;while(v!==i)}else S===null&&(v.shared.lanes=0);qr|=C,n.lanes=C,n.memoizedState=Ee}}function Np(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],v=c.callback;if(v!==null){if(c.callback=null,c=o,typeof v!="function")throw Error(t(191,v));v.call(c)}}}var ja={},Ti=pr(ja),Ha=pr(ja),Va=pr(ja);function Xr(n){if(n===ja)throw Error(t(174));return n}function Eu(n,i){switch(Ot(Va,i),Ot(Ha,n),Ot(Ti,ja),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:qe(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=qe(i,n)}Bt(Ti),Ot(Ti,i)}function Fs(){Bt(Ti),Bt(Ha),Bt(Va)}function Lp(n){Xr(Va.current);var i=Xr(Ti.current),o=qe(i,n.type);i!==o&&(Ot(Ha,n),Ot(Ti,o))}function wu(n){Ha.current===n&&(Bt(Ti),Bt(Ha))}var Wt=pr(0);function sl(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Tu=[];function bu(){for(var n=0;n<Tu.length;n++)Tu[n]._workInProgressVersionPrimary=null;Tu.length=0}var al=R.ReactCurrentDispatcher,Cu=R.ReactCurrentBatchConfig,$r=0,Xt=null,sn=null,dn=null,ol=!1,Ga=!1,Wa=0,K_=0;function Sn(){throw Error(t(321))}function Ru(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!ci(n[o],i[o]))return!1;return!0}function Au(n,i,o,c,v,S){if($r=S,Xt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,al.current=n===null||n.memoizedState===null?ex:tx,n=o(c,v),Ga){S=0;do{if(Ga=!1,Wa=0,25<=S)throw Error(t(301));S+=1,dn=sn=null,i.updateQueue=null,al.current=nx,n=o(c,v)}while(Ga)}if(al.current=ul,i=sn!==null&&sn.next!==null,$r=0,dn=sn=Xt=null,ol=!1,i)throw Error(t(300));return n}function Pu(){var n=Wa!==0;return Wa=0,n}function bi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?Xt.memoizedState=dn=n:dn=dn.next=n,dn}function ti(){if(sn===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var i=dn===null?Xt.memoizedState:dn.next;if(i!==null)dn=i,sn=n;else{if(n===null)throw Error(t(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},dn===null?Xt.memoizedState=dn=n:dn=dn.next=n}return dn}function Xa(n,i){return typeof i=="function"?i(n):i}function Nu(n){var i=ti(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=sn,v=c.baseQueue,S=o.pending;if(S!==null){if(v!==null){var C=v.next;v.next=S.next,S.next=C}c.baseQueue=v=S,o.pending=null}if(v!==null){S=v.next,c=c.baseState;var z=C=null,W=null,ue=S;do{var Me=ue.lane;if(($r&Me)===Me)W!==null&&(W=W.next={lane:0,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),c=ue.hasEagerState?ue.eagerState:n(c,ue.action);else{var Ee={lane:Me,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null};W===null?(z=W=Ee,C=c):W=W.next=Ee,Xt.lanes|=Me,qr|=Me}ue=ue.next}while(ue!==null&&ue!==S);W===null?C=c:W.next=z,ci(c,i.memoizedState)||(kn=!0),i.memoizedState=c,i.baseState=C,i.baseQueue=W,o.lastRenderedState=c}if(n=o.interleaved,n!==null){v=n;do S=v.lane,Xt.lanes|=S,qr|=S,v=v.next;while(v!==n)}else v===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Lu(n){var i=ti(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,v=o.pending,S=i.memoizedState;if(v!==null){o.pending=null;var C=v=v.next;do S=n(S,C.action),C=C.next;while(C!==v);ci(S,i.memoizedState)||(kn=!0),i.memoizedState=S,i.baseQueue===null&&(i.baseState=S),o.lastRenderedState=S}return[S,c]}function Dp(){}function Ip(n,i){var o=Xt,c=ti(),v=i(),S=!ci(c.memoizedState,v);if(S&&(c.memoizedState=v,kn=!0),c=c.queue,Du(Op.bind(null,o,c,n),[n]),c.getSnapshot!==i||S||dn!==null&&dn.memoizedState.tag&1){if(o.flags|=2048,$a(9,Fp.bind(null,o,c,v,i),void 0,null),fn===null)throw Error(t(349));($r&30)!==0||Up(o,i,v)}return v}function Up(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function Fp(n,i,o,c){i.value=o,i.getSnapshot=c,kp(i)&&zp(n)}function Op(n,i,o){return o(function(){kp(i)&&zp(n)})}function kp(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!ci(n,o)}catch{return!0}}function zp(n){var i=ji(n,1);i!==null&&pi(i,n,1,-1)}function Bp(n){var i=bi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xa,lastRenderedState:n},i.queue=n,n=n.dispatch=J_.bind(null,Xt,n),[i.memoizedState,n]}function $a(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function jp(){return ti().memoizedState}function ll(n,i,o,c){var v=bi();Xt.flags|=n,v.memoizedState=$a(1|i,o,void 0,c===void 0?null:c)}function cl(n,i,o,c){var v=ti();c=c===void 0?null:c;var S=void 0;if(sn!==null){var C=sn.memoizedState;if(S=C.destroy,c!==null&&Ru(c,C.deps)){v.memoizedState=$a(i,o,S,c);return}}Xt.flags|=n,v.memoizedState=$a(1|i,o,S,c)}function Hp(n,i){return ll(8390656,8,n,i)}function Du(n,i){return cl(2048,8,n,i)}function Vp(n,i){return cl(4,2,n,i)}function Gp(n,i){return cl(4,4,n,i)}function Wp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Xp(n,i,o){return o=o!=null?o.concat([n]):null,cl(4,4,Wp.bind(null,i,n),o)}function Iu(){}function $p(n,i){var o=ti();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Ru(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function qp(n,i){var o=ti();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Ru(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function Yp(n,i,o){return($r&21)===0?(n.baseState&&(n.baseState=!1,kn=!0),n.memoizedState=o):(ci(o,i)||(o=Ft(),Xt.lanes|=o,qr|=o,n.baseState=!0),i)}function Q_(n,i){var o=Ct;Ct=o!==0&&4>o?o:4,n(!0);var c=Cu.transition;Cu.transition={};try{n(!1),i()}finally{Ct=o,Cu.transition=c}}function Kp(){return ti().memoizedState}function Z_(n,i,o){var c=Mr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},Qp(n))Zp(i,o);else if(o=Rp(n,i,o,c),o!==null){var v=Ln();pi(o,n,c,v),Jp(o,i,c)}}function J_(n,i,o){var c=Mr(n),v={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(Qp(n))Zp(i,v);else{var S=n.alternate;if(n.lanes===0&&(S===null||S.lanes===0)&&(S=i.lastRenderedReducer,S!==null))try{var C=i.lastRenderedState,z=S(C,o);if(v.hasEagerState=!0,v.eagerState=z,ci(z,C)){var W=i.interleaved;W===null?(v.next=v,Su(i)):(v.next=W.next,W.next=v),i.interleaved=v;return}}catch{}finally{}o=Rp(n,i,v,c),o!==null&&(v=Ln(),pi(o,n,c,v),Jp(o,i,c))}}function Qp(n){var i=n.alternate;return n===Xt||i!==null&&i===Xt}function Zp(n,i){Ga=ol=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Jp(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,un(n,o)}}var ul={readContext:ei,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useInsertionEffect:Sn,useLayoutEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useMutableSource:Sn,useSyncExternalStore:Sn,useId:Sn,unstable_isNewReconciler:!1},ex={readContext:ei,useCallback:function(n,i){return bi().memoizedState=[n,i===void 0?null:i],n},useContext:ei,useEffect:Hp,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,ll(4194308,4,Wp.bind(null,i,n),o)},useLayoutEffect:function(n,i){return ll(4194308,4,n,i)},useInsertionEffect:function(n,i){return ll(4,2,n,i)},useMemo:function(n,i){var o=bi();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=bi();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Z_.bind(null,Xt,n),[c.memoizedState,n]},useRef:function(n){var i=bi();return n={current:n},i.memoizedState=n},useState:Bp,useDebugValue:Iu,useDeferredValue:function(n){return bi().memoizedState=n},useTransition:function(){var n=Bp(!1),i=n[0];return n=Q_.bind(null,n[1]),bi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=Xt,v=bi();if(Vt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),fn===null)throw Error(t(349));($r&30)!==0||Up(c,i,o)}v.memoizedState=o;var S={value:o,getSnapshot:i};return v.queue=S,Hp(Op.bind(null,c,S,n),[n]),c.flags|=2048,$a(9,Fp.bind(null,c,S,o,i),void 0,null),o},useId:function(){var n=bi(),i=fn.identifierPrefix;if(Vt){var o=Bi,c=zi;o=(c&~(1<<32-dt(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Wa++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=K_++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},tx={readContext:ei,useCallback:$p,useContext:ei,useEffect:Du,useImperativeHandle:Xp,useInsertionEffect:Vp,useLayoutEffect:Gp,useMemo:qp,useReducer:Nu,useRef:jp,useState:function(){return Nu(Xa)},useDebugValue:Iu,useDeferredValue:function(n){var i=ti();return Yp(i,sn.memoizedState,n)},useTransition:function(){var n=Nu(Xa)[0],i=ti().memoizedState;return[n,i]},useMutableSource:Dp,useSyncExternalStore:Ip,useId:Kp,unstable_isNewReconciler:!1},nx={readContext:ei,useCallback:$p,useContext:ei,useEffect:Du,useImperativeHandle:Xp,useInsertionEffect:Vp,useLayoutEffect:Gp,useMemo:qp,useReducer:Lu,useRef:jp,useState:function(){return Lu(Xa)},useDebugValue:Iu,useDeferredValue:function(n){var i=ti();return sn===null?i.memoizedState=n:Yp(i,sn.memoizedState,n)},useTransition:function(){var n=Lu(Xa)[0],i=ti().memoizedState;return[n,i]},useMutableSource:Dp,useSyncExternalStore:Ip,useId:Kp,unstable_isNewReconciler:!1};function di(n,i){if(n&&n.defaultProps){i=de({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function Uu(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:de({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var dl={isMounted:function(n){return(n=n._reactInternals)?Mi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=Ln(),v=Mr(n),S=Hi(c,v);S.payload=i,o!=null&&(S.callback=o),i=_r(n,S,v),i!==null&&(pi(i,n,v,c),il(i,n,v))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=Ln(),v=Mr(n),S=Hi(c,v);S.tag=1,S.payload=i,o!=null&&(S.callback=o),i=_r(n,S,v),i!==null&&(pi(i,n,v,c),il(i,n,v))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Ln(),c=Mr(n),v=Hi(o,c);v.tag=2,i!=null&&(v.callback=i),i=_r(n,v,c),i!==null&&(pi(i,n,c,o),il(i,n,c))}};function em(n,i,o,c,v,S,C){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,S,C):i.prototype&&i.prototype.isPureReactComponent?!Da(o,c)||!Da(v,S):!0}function tm(n,i,o){var c=!1,v=mr,S=i.contextType;return typeof S=="object"&&S!==null?S=ei(S):(v=On(i)?Hr:yn.current,c=i.contextTypes,S=(c=c!=null)?As(n,v):mr),i=new i(o,S),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=dl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=v,n.__reactInternalMemoizedMaskedChildContext=S),i}function nm(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&dl.enqueueReplaceState(i,i.state,null)}function Fu(n,i,o,c){var v=n.stateNode;v.props=o,v.state=n.memoizedState,v.refs={},Mu(n);var S=i.contextType;typeof S=="object"&&S!==null?v.context=ei(S):(S=On(i)?Hr:yn.current,v.context=As(n,S)),v.state=n.memoizedState,S=i.getDerivedStateFromProps,typeof S=="function"&&(Uu(n,i,S,o),v.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(i=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),i!==v.state&&dl.enqueueReplaceState(v,v.state,null),rl(n,o,v,c),v.state=n.memoizedState),typeof v.componentDidMount=="function"&&(n.flags|=4194308)}function Os(n,i){try{var o="",c=i;do o+=ge(c),c=c.return;while(c);var v=o}catch(S){v=`
Error generating stack: `+S.message+`
`+S.stack}return{value:n,source:i,stack:v,digest:null}}function Ou(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function ku(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var ix=typeof WeakMap=="function"?WeakMap:Map;function im(n,i,o){o=Hi(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){_l||(_l=!0,Ju=c),ku(n,i)},o}function rm(n,i,o){o=Hi(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var v=i.value;o.payload=function(){return c(v)},o.callback=function(){ku(n,i)}}var S=n.stateNode;return S!==null&&typeof S.componentDidCatch=="function"&&(o.callback=function(){ku(n,i),typeof c!="function"&&(yr===null?yr=new Set([this]):yr.add(this));var C=i.stack;this.componentDidCatch(i.value,{componentStack:C!==null?C:""})}),o}function sm(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new ix;var v=new Set;c.set(i,v)}else v=c.get(i),v===void 0&&(v=new Set,c.set(i,v));v.has(o)||(v.add(o),n=vx.bind(null,n,i,o),i.then(n,n))}function am(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function om(n,i,o,c,v){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Hi(-1,1),i.tag=2,_r(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=v,n)}var rx=R.ReactCurrentOwner,kn=!1;function Nn(n,i,o,c){i.child=n===null?Cp(i,null,o,c):Ds(i,n.child,o,c)}function lm(n,i,o,c,v){o=o.render;var S=i.ref;return Us(i,v),c=Au(n,i,o,c,S,v),o=Pu(),n!==null&&!kn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~v,Vi(n,i,v)):(Vt&&o&&fu(i),i.flags|=1,Nn(n,i,c,v),i.child)}function cm(n,i,o,c,v){if(n===null){var S=o.type;return typeof S=="function"&&!ad(S)&&S.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=S,um(n,i,S,c,v)):(n=wl(o.type,null,c,i,i.mode,v),n.ref=i.ref,n.return=i,i.child=n)}if(S=n.child,(n.lanes&v)===0){var C=S.memoizedProps;if(o=o.compare,o=o!==null?o:Da,o(C,c)&&n.ref===i.ref)return Vi(n,i,v)}return i.flags|=1,n=wr(S,c),n.ref=i.ref,n.return=i,i.child=n}function um(n,i,o,c,v){if(n!==null){var S=n.memoizedProps;if(Da(S,c)&&n.ref===i.ref)if(kn=!1,i.pendingProps=c=S,(n.lanes&v)!==0)(n.flags&131072)!==0&&(kn=!0);else return i.lanes=n.lanes,Vi(n,i,v)}return zu(n,i,o,c,v)}function dm(n,i,o){var c=i.pendingProps,v=c.children,S=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(zs,qn),qn|=o;else{if((o&1073741824)===0)return n=S!==null?S.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(zs,qn),qn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=S!==null?S.baseLanes:o,Ot(zs,qn),qn|=c}else S!==null?(c=S.baseLanes|o,i.memoizedState=null):c=o,Ot(zs,qn),qn|=c;return Nn(n,i,v,o),i.child}function fm(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function zu(n,i,o,c,v){var S=On(o)?Hr:yn.current;return S=As(i,S),Us(i,v),o=Au(n,i,o,c,S,v),c=Pu(),n!==null&&!kn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~v,Vi(n,i,v)):(Vt&&c&&fu(i),i.flags|=1,Nn(n,i,o,v),i.child)}function hm(n,i,o,c,v){if(On(o)){var S=!0;Yo(i)}else S=!1;if(Us(i,v),i.stateNode===null)hl(n,i),tm(i,o,c),Fu(i,o,c,v),c=!0;else if(n===null){var C=i.stateNode,z=i.memoizedProps;C.props=z;var W=C.context,ue=o.contextType;typeof ue=="object"&&ue!==null?ue=ei(ue):(ue=On(o)?Hr:yn.current,ue=As(i,ue));var Me=o.getDerivedStateFromProps,Ee=typeof Me=="function"||typeof C.getSnapshotBeforeUpdate=="function";Ee||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(z!==c||W!==ue)&&nm(i,C,c,ue),vr=!1;var ye=i.memoizedState;C.state=ye,rl(i,c,C,v),W=i.memoizedState,z!==c||ye!==W||Fn.current||vr?(typeof Me=="function"&&(Uu(i,o,Me,c),W=i.memoizedState),(z=vr||em(i,o,z,c,ye,W,ue))?(Ee||typeof C.UNSAFE_componentWillMount!="function"&&typeof C.componentWillMount!="function"||(typeof C.componentWillMount=="function"&&C.componentWillMount(),typeof C.UNSAFE_componentWillMount=="function"&&C.UNSAFE_componentWillMount()),typeof C.componentDidMount=="function"&&(i.flags|=4194308)):(typeof C.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=W),C.props=c,C.state=W,C.context=ue,c=z):(typeof C.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{C=i.stateNode,Ap(n,i),z=i.memoizedProps,ue=i.type===i.elementType?z:di(i.type,z),C.props=ue,Ee=i.pendingProps,ye=C.context,W=o.contextType,typeof W=="object"&&W!==null?W=ei(W):(W=On(o)?Hr:yn.current,W=As(i,W));var ke=o.getDerivedStateFromProps;(Me=typeof ke=="function"||typeof C.getSnapshotBeforeUpdate=="function")||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(z!==Ee||ye!==W)&&nm(i,C,c,W),vr=!1,ye=i.memoizedState,C.state=ye,rl(i,c,C,v);var Ge=i.memoizedState;z!==Ee||ye!==Ge||Fn.current||vr?(typeof ke=="function"&&(Uu(i,o,ke,c),Ge=i.memoizedState),(ue=vr||em(i,o,ue,c,ye,Ge,W)||!1)?(Me||typeof C.UNSAFE_componentWillUpdate!="function"&&typeof C.componentWillUpdate!="function"||(typeof C.componentWillUpdate=="function"&&C.componentWillUpdate(c,Ge,W),typeof C.UNSAFE_componentWillUpdate=="function"&&C.UNSAFE_componentWillUpdate(c,Ge,W)),typeof C.componentDidUpdate=="function"&&(i.flags|=4),typeof C.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof C.componentDidUpdate!="function"||z===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ge),C.props=c,C.state=Ge,C.context=W,c=ue):(typeof C.componentDidUpdate!="function"||z===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),c=!1)}return Bu(n,i,o,c,S,v)}function Bu(n,i,o,c,v,S){fm(n,i);var C=(i.flags&128)!==0;if(!c&&!C)return v&&_p(i,o,!1),Vi(n,i,S);c=i.stateNode,rx.current=i;var z=C&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&C?(i.child=Ds(i,n.child,null,S),i.child=Ds(i,null,z,S)):Nn(n,i,z,S),i.memoizedState=c.state,v&&_p(i,o,!0),i.child}function pm(n){var i=n.stateNode;i.pendingContext?gp(n,i.pendingContext,i.pendingContext!==i.context):i.context&&gp(n,i.context,!1),Eu(n,i.containerInfo)}function mm(n,i,o,c,v){return Ls(),gu(v),i.flags|=256,Nn(n,i,o,c),i.child}var ju={dehydrated:null,treeContext:null,retryLane:0};function Hu(n){return{baseLanes:n,cachePool:null,transitions:null}}function gm(n,i,o){var c=i.pendingProps,v=Wt.current,S=!1,C=(i.flags&128)!==0,z;if((z=C)||(z=n!==null&&n.memoizedState===null?!1:(v&2)!==0),z?(S=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(v|=1),Ot(Wt,v&1),n===null)return mu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(C=c.children,n=c.fallback,S?(c=i.mode,S=i.child,C={mode:"hidden",children:C},(c&1)===0&&S!==null?(S.childLanes=0,S.pendingProps=C):S=Tl(C,c,0,null),n=Zr(n,c,o,null),S.return=i,n.return=i,S.sibling=n,i.child=S,i.child.memoizedState=Hu(o),i.memoizedState=ju,n):Vu(i,C));if(v=n.memoizedState,v!==null&&(z=v.dehydrated,z!==null))return sx(n,i,C,c,z,v,o);if(S){S=c.fallback,C=i.mode,v=n.child,z=v.sibling;var W={mode:"hidden",children:c.children};return(C&1)===0&&i.child!==v?(c=i.child,c.childLanes=0,c.pendingProps=W,i.deletions=null):(c=wr(v,W),c.subtreeFlags=v.subtreeFlags&14680064),z!==null?S=wr(z,S):(S=Zr(S,C,o,null),S.flags|=2),S.return=i,c.return=i,c.sibling=S,i.child=c,c=S,S=i.child,C=n.child.memoizedState,C=C===null?Hu(o):{baseLanes:C.baseLanes|o,cachePool:null,transitions:C.transitions},S.memoizedState=C,S.childLanes=n.childLanes&~o,i.memoizedState=ju,c}return S=n.child,n=S.sibling,c=wr(S,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function Vu(n,i){return i=Tl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function fl(n,i,o,c){return c!==null&&gu(c),Ds(i,n.child,null,o),n=Vu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function sx(n,i,o,c,v,S,C){if(o)return i.flags&256?(i.flags&=-257,c=Ou(Error(t(422))),fl(n,i,C,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(S=c.fallback,v=i.mode,c=Tl({mode:"visible",children:c.children},v,0,null),S=Zr(S,v,C,null),S.flags|=2,c.return=i,S.return=i,c.sibling=S,i.child=c,(i.mode&1)!==0&&Ds(i,n.child,null,C),i.child.memoizedState=Hu(C),i.memoizedState=ju,S);if((i.mode&1)===0)return fl(n,i,C,null);if(v.data==="$!"){if(c=v.nextSibling&&v.nextSibling.dataset,c)var z=c.dgst;return c=z,S=Error(t(419)),c=Ou(S,c,void 0),fl(n,i,C,c)}if(z=(C&n.childLanes)!==0,kn||z){if(c=fn,c!==null){switch(C&-C){case 4:v=2;break;case 16:v=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:v=32;break;case 536870912:v=268435456;break;default:v=0}v=(v&(c.suspendedLanes|C))!==0?0:v,v!==0&&v!==S.retryLane&&(S.retryLane=v,ji(n,v),pi(c,n,v,-1))}return sd(),c=Ou(Error(t(421))),fl(n,i,C,c)}return v.data==="$?"?(i.flags|=128,i.child=n.child,i=_x.bind(null,n),v._reactRetry=i,null):(n=S.treeContext,$n=hr(v.nextSibling),Xn=i,Vt=!0,ui=null,n!==null&&(Zn[Jn++]=zi,Zn[Jn++]=Bi,Zn[Jn++]=Vr,zi=n.id,Bi=n.overflow,Vr=i),i=Vu(i,c.children),i.flags|=4096,i)}function vm(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),yu(n.return,i,o)}function Gu(n,i,o,c,v){var S=n.memoizedState;S===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:v}:(S.isBackwards=i,S.rendering=null,S.renderingStartTime=0,S.last=c,S.tail=o,S.tailMode=v)}function _m(n,i,o){var c=i.pendingProps,v=c.revealOrder,S=c.tail;if(Nn(n,i,c.children,o),c=Wt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&vm(n,o,i);else if(n.tag===19)vm(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ot(Wt,c),(i.mode&1)===0)i.memoizedState=null;else switch(v){case"forwards":for(o=i.child,v=null;o!==null;)n=o.alternate,n!==null&&sl(n)===null&&(v=o),o=o.sibling;o=v,o===null?(v=i.child,i.child=null):(v=o.sibling,o.sibling=null),Gu(i,!1,v,o,S);break;case"backwards":for(o=null,v=i.child,i.child=null;v!==null;){if(n=v.alternate,n!==null&&sl(n)===null){i.child=v;break}n=v.sibling,v.sibling=o,o=v,v=n}Gu(i,!0,o,null,S);break;case"together":Gu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function hl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Vi(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),qr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=wr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=wr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function ax(n,i,o){switch(i.tag){case 3:pm(i),Ls();break;case 5:Lp(i);break;case 1:On(i.type)&&Yo(i);break;case 4:Eu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,v=i.memoizedProps.value;Ot(tl,c._currentValue),c._currentValue=v;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ot(Wt,Wt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?gm(n,i,o):(Ot(Wt,Wt.current&1),n=Vi(n,i,o),n!==null?n.sibling:null);Ot(Wt,Wt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return _m(n,i,o);i.flags|=128}if(v=i.memoizedState,v!==null&&(v.rendering=null,v.tail=null,v.lastEffect=null),Ot(Wt,Wt.current),c)break;return null;case 22:case 23:return i.lanes=0,dm(n,i,o)}return Vi(n,i,o)}var xm,Wu,ym,Sm;xm=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Wu=function(){},ym=function(n,i,o,c){var v=n.memoizedProps;if(v!==c){n=i.stateNode,Xr(Ti.current);var S=null;switch(o){case"input":v=G(n,v),c=G(n,c),S=[];break;case"select":v=de({},v,{value:void 0}),c=de({},c,{value:void 0}),S=[];break;case"textarea":v=N(n,v),c=N(n,c),S=[];break;default:typeof v.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Xo)}gt(o,c);var C;o=null;for(ue in v)if(!c.hasOwnProperty(ue)&&v.hasOwnProperty(ue)&&v[ue]!=null)if(ue==="style"){var z=v[ue];for(C in z)z.hasOwnProperty(C)&&(o||(o={}),o[C]="")}else ue!=="dangerouslySetInnerHTML"&&ue!=="children"&&ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&ue!=="autoFocus"&&(a.hasOwnProperty(ue)?S||(S=[]):(S=S||[]).push(ue,null));for(ue in c){var W=c[ue];if(z=v!=null?v[ue]:void 0,c.hasOwnProperty(ue)&&W!==z&&(W!=null||z!=null))if(ue==="style")if(z){for(C in z)!z.hasOwnProperty(C)||W&&W.hasOwnProperty(C)||(o||(o={}),o[C]="");for(C in W)W.hasOwnProperty(C)&&z[C]!==W[C]&&(o||(o={}),o[C]=W[C])}else o||(S||(S=[]),S.push(ue,o)),o=W;else ue==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,z=z?z.__html:void 0,W!=null&&z!==W&&(S=S||[]).push(ue,W)):ue==="children"?typeof W!="string"&&typeof W!="number"||(S=S||[]).push(ue,""+W):ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&(a.hasOwnProperty(ue)?(W!=null&&ue==="onScroll"&&zt("scroll",n),S||z===W||(S=[])):(S=S||[]).push(ue,W))}o&&(S=S||[]).push("style",o);var ue=S;(i.updateQueue=ue)&&(i.flags|=4)}},Sm=function(n,i,o,c){o!==c&&(i.flags|=4)};function qa(n,i){if(!Vt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Mn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var v=n.child;v!==null;)o|=v.lanes|v.childLanes,c|=v.subtreeFlags&14680064,c|=v.flags&14680064,v.return=n,v=v.sibling;else for(v=n.child;v!==null;)o|=v.lanes|v.childLanes,c|=v.subtreeFlags,c|=v.flags,v.return=n,v=v.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function ox(n,i,o){var c=i.pendingProps;switch(hu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mn(i),null;case 1:return On(i.type)&&qo(),Mn(i),null;case 3:return c=i.stateNode,Fs(),Bt(Fn),Bt(yn),bu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Jo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ui!==null&&(nd(ui),ui=null))),Wu(n,i),Mn(i),null;case 5:wu(i);var v=Xr(Va.current);if(o=i.type,n!==null&&i.stateNode!=null)ym(n,i,o,c,v),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Mn(i),null}if(n=Xr(Ti.current),Jo(i)){c=i.stateNode,o=i.type;var S=i.memoizedProps;switch(c[wi]=i,c[ka]=S,n=(i.mode&1)!==0,o){case"dialog":zt("cancel",c),zt("close",c);break;case"iframe":case"object":case"embed":zt("load",c);break;case"video":case"audio":for(v=0;v<Ua.length;v++)zt(Ua[v],c);break;case"source":zt("error",c);break;case"img":case"image":case"link":zt("error",c),zt("load",c);break;case"details":zt("toggle",c);break;case"input":Zt(c,S),zt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!S.multiple},zt("invalid",c);break;case"textarea":ae(c,S),zt("invalid",c)}gt(o,S),v=null;for(var C in S)if(S.hasOwnProperty(C)){var z=S[C];C==="children"?typeof z=="string"?c.textContent!==z&&(S.suppressHydrationWarning!==!0&&Wo(c.textContent,z,n),v=["children",z]):typeof z=="number"&&c.textContent!==""+z&&(S.suppressHydrationWarning!==!0&&Wo(c.textContent,z,n),v=["children",""+z]):a.hasOwnProperty(C)&&z!=null&&C==="onScroll"&&zt("scroll",c)}switch(o){case"input":q(c),Ke(c,S,!0);break;case"textarea":q(c),Se(c);break;case"select":case"option":break;default:typeof S.onClick=="function"&&(c.onclick=Xo)}c=v,i.updateQueue=c,c!==null&&(i.flags|=4)}else{C=v.nodeType===9?v:v.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ve(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=C.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=C.createElement(o,{is:c.is}):(n=C.createElement(o),o==="select"&&(C=n,c.multiple?C.multiple=!0:c.size&&(C.size=c.size))):n=C.createElementNS(n,o),n[wi]=i,n[ka]=c,xm(n,i,!1,!1),i.stateNode=n;e:{switch(C=lt(o,c),o){case"dialog":zt("cancel",n),zt("close",n),v=c;break;case"iframe":case"object":case"embed":zt("load",n),v=c;break;case"video":case"audio":for(v=0;v<Ua.length;v++)zt(Ua[v],n);v=c;break;case"source":zt("error",n),v=c;break;case"img":case"image":case"link":zt("error",n),zt("load",n),v=c;break;case"details":zt("toggle",n),v=c;break;case"input":Zt(n,c),v=G(n,c),zt("invalid",n);break;case"option":v=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},v=de({},c,{value:void 0}),zt("invalid",n);break;case"textarea":ae(n,c),v=N(n,c),zt("invalid",n);break;default:v=c}gt(o,v),z=v;for(S in z)if(z.hasOwnProperty(S)){var W=z[S];S==="style"?it(n,W):S==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&ze(n,W)):S==="children"?typeof W=="string"?(o!=="textarea"||W!=="")&&mt(n,W):typeof W=="number"&&mt(n,""+W):S!=="suppressContentEditableWarning"&&S!=="suppressHydrationWarning"&&S!=="autoFocus"&&(a.hasOwnProperty(S)?W!=null&&S==="onScroll"&&zt("scroll",n):W!=null&&b(n,S,W,C))}switch(o){case"input":q(n),Ke(n,c,!1);break;case"textarea":q(n),Se(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ce(c.value));break;case"select":n.multiple=!!c.multiple,S=c.value,S!=null?F(n,!!c.multiple,S,!1):c.defaultValue!=null&&F(n,!!c.multiple,c.defaultValue,!0);break;default:typeof v.onClick=="function"&&(n.onclick=Xo)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Mn(i),null;case 6:if(n&&i.stateNode!=null)Sm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=Xr(Va.current),Xr(Ti.current),Jo(i)){if(c=i.stateNode,o=i.memoizedProps,c[wi]=i,(S=c.nodeValue!==o)&&(n=Xn,n!==null))switch(n.tag){case 3:Wo(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Wo(c.nodeValue,o,(n.mode&1)!==0)}S&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[wi]=i,i.stateNode=c}return Mn(i),null;case 13:if(Bt(Wt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&$n!==null&&(i.mode&1)!==0&&(i.flags&128)===0)wp(),Ls(),i.flags|=98560,S=!1;else if(S=Jo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!S)throw Error(t(318));if(S=i.memoizedState,S=S!==null?S.dehydrated:null,!S)throw Error(t(317));S[wi]=i}else Ls(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Mn(i),S=!1}else ui!==null&&(nd(ui),ui=null),S=!0;if(!S)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Wt.current&1)!==0?an===0&&(an=3):sd())),i.updateQueue!==null&&(i.flags|=4),Mn(i),null);case 4:return Fs(),Wu(n,i),n===null&&Fa(i.stateNode.containerInfo),Mn(i),null;case 10:return xu(i.type._context),Mn(i),null;case 17:return On(i.type)&&qo(),Mn(i),null;case 19:if(Bt(Wt),S=i.memoizedState,S===null)return Mn(i),null;if(c=(i.flags&128)!==0,C=S.rendering,C===null)if(c)qa(S,!1);else{if(an!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(C=sl(n),C!==null){for(i.flags|=128,qa(S,!1),c=C.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)S=o,n=c,S.flags&=14680066,C=S.alternate,C===null?(S.childLanes=0,S.lanes=n,S.child=null,S.subtreeFlags=0,S.memoizedProps=null,S.memoizedState=null,S.updateQueue=null,S.dependencies=null,S.stateNode=null):(S.childLanes=C.childLanes,S.lanes=C.lanes,S.child=C.child,S.subtreeFlags=0,S.deletions=null,S.memoizedProps=C.memoizedProps,S.memoizedState=C.memoizedState,S.updateQueue=C.updateQueue,S.type=C.type,n=C.dependencies,S.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Ot(Wt,Wt.current&1|2),i.child}n=n.sibling}S.tail!==null&&ne()>Bs&&(i.flags|=128,c=!0,qa(S,!1),i.lanes=4194304)}else{if(!c)if(n=sl(C),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),qa(S,!0),S.tail===null&&S.tailMode==="hidden"&&!C.alternate&&!Vt)return Mn(i),null}else 2*ne()-S.renderingStartTime>Bs&&o!==1073741824&&(i.flags|=128,c=!0,qa(S,!1),i.lanes=4194304);S.isBackwards?(C.sibling=i.child,i.child=C):(o=S.last,o!==null?o.sibling=C:i.child=C,S.last=C)}return S.tail!==null?(i=S.tail,S.rendering=i,S.tail=i.sibling,S.renderingStartTime=ne(),i.sibling=null,o=Wt.current,Ot(Wt,c?o&1|2:o&1),i):(Mn(i),null);case 22:case 23:return rd(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(qn&1073741824)!==0&&(Mn(i),i.subtreeFlags&6&&(i.flags|=8192)):Mn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function lx(n,i){switch(hu(i),i.tag){case 1:return On(i.type)&&qo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Fs(),Bt(Fn),Bt(yn),bu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return wu(i),null;case 13:if(Bt(Wt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ls()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Bt(Wt),null;case 4:return Fs(),null;case 10:return xu(i.type._context),null;case 22:case 23:return rd(),null;case 24:return null;default:return null}}var pl=!1,En=!1,cx=typeof WeakSet=="function"?WeakSet:Set,Be=null;function ks(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Yt(n,i,c)}else o.current=null}function Xu(n,i,o){try{o()}catch(c){Yt(n,i,c)}}var Mm=!1;function ux(n,i){if(ru=Io,n=ep(),Kc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var v=c.anchorOffset,S=c.focusNode;c=c.focusOffset;try{o.nodeType,S.nodeType}catch{o=null;break e}var C=0,z=-1,W=-1,ue=0,Me=0,Ee=n,ye=null;t:for(;;){for(var ke;Ee!==o||v!==0&&Ee.nodeType!==3||(z=C+v),Ee!==S||c!==0&&Ee.nodeType!==3||(W=C+c),Ee.nodeType===3&&(C+=Ee.nodeValue.length),(ke=Ee.firstChild)!==null;)ye=Ee,Ee=ke;for(;;){if(Ee===n)break t;if(ye===o&&++ue===v&&(z=C),ye===S&&++Me===c&&(W=C),(ke=Ee.nextSibling)!==null)break;Ee=ye,ye=Ee.parentNode}Ee=ke}o=z===-1||W===-1?null:{start:z,end:W}}else o=null}o=o||{start:0,end:0}}else o=null;for(su={focusedElem:n,selectionRange:o},Io=!1,Be=i;Be!==null;)if(i=Be,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Be=n;else for(;Be!==null;){i=Be;try{var Ge=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ge!==null){var $e=Ge.memoizedProps,Jt=Ge.memoizedState,te=i.stateNode,$=te.getSnapshotBeforeUpdate(i.elementType===i.type?$e:di(i.type,$e),Jt);te.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var re=i.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(be){Yt(i,i.return,be)}if(n=i.sibling,n!==null){n.return=i.return,Be=n;break}Be=i.return}return Ge=Mm,Mm=!1,Ge}function Ya(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var v=c=c.next;do{if((v.tag&n)===n){var S=v.destroy;v.destroy=void 0,S!==void 0&&Xu(i,o,S)}v=v.next}while(v!==c)}}function ml(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function $u(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function Em(n){var i=n.alternate;i!==null&&(n.alternate=null,Em(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[wi],delete i[ka],delete i[cu],delete i[X_],delete i[$_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function wm(n){return n.tag===5||n.tag===3||n.tag===4}function Tm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||wm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function qu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=Xo));else if(c!==4&&(n=n.child,n!==null))for(qu(n,i,o),n=n.sibling;n!==null;)qu(n,i,o),n=n.sibling}function Yu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Yu(n,i,o),n=n.sibling;n!==null;)Yu(n,i,o),n=n.sibling}var gn=null,fi=!1;function xr(n,i,o){for(o=o.child;o!==null;)bm(n,i,o),o=o.sibling}function bm(n,i,o){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(nt,o)}catch{}switch(o.tag){case 5:En||ks(o,i);case 6:var c=gn,v=fi;gn=null,xr(n,i,o),gn=c,fi=v,gn!==null&&(fi?(n=gn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):gn.removeChild(o.stateNode));break;case 18:gn!==null&&(fi?(n=gn,o=o.stateNode,n.nodeType===8?lu(n.parentNode,o):n.nodeType===1&&lu(n,o),Ca(n)):lu(gn,o.stateNode));break;case 4:c=gn,v=fi,gn=o.stateNode.containerInfo,fi=!0,xr(n,i,o),gn=c,fi=v;break;case 0:case 11:case 14:case 15:if(!En&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){v=c=c.next;do{var S=v,C=S.destroy;S=S.tag,C!==void 0&&((S&2)!==0||(S&4)!==0)&&Xu(o,i,C),v=v.next}while(v!==c)}xr(n,i,o);break;case 1:if(!En&&(ks(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(z){Yt(o,i,z)}xr(n,i,o);break;case 21:xr(n,i,o);break;case 22:o.mode&1?(En=(c=En)||o.memoizedState!==null,xr(n,i,o),En=c):xr(n,i,o);break;default:xr(n,i,o)}}function Cm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new cx),i.forEach(function(c){var v=xx.bind(null,n,c);o.has(c)||(o.add(c),c.then(v,v))})}}function hi(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var v=o[c];try{var S=n,C=i,z=C;e:for(;z!==null;){switch(z.tag){case 5:gn=z.stateNode,fi=!1;break e;case 3:gn=z.stateNode.containerInfo,fi=!0;break e;case 4:gn=z.stateNode.containerInfo,fi=!0;break e}z=z.return}if(gn===null)throw Error(t(160));bm(S,C,v),gn=null,fi=!1;var W=v.alternate;W!==null&&(W.return=null),v.return=null}catch(ue){Yt(v,i,ue)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Rm(i,n),i=i.sibling}function Rm(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(hi(i,n),Ci(n),c&4){try{Ya(3,n,n.return),ml(3,n)}catch($e){Yt(n,n.return,$e)}try{Ya(5,n,n.return)}catch($e){Yt(n,n.return,$e)}}break;case 1:hi(i,n),Ci(n),c&512&&o!==null&&ks(o,o.return);break;case 5:if(hi(i,n),Ci(n),c&512&&o!==null&&ks(o,o.return),n.flags&32){var v=n.stateNode;try{mt(v,"")}catch($e){Yt(n,n.return,$e)}}if(c&4&&(v=n.stateNode,v!=null)){var S=n.memoizedProps,C=o!==null?o.memoizedProps:S,z=n.type,W=n.updateQueue;if(n.updateQueue=null,W!==null)try{z==="input"&&S.type==="radio"&&S.name!=null&&ot(v,S),lt(z,C);var ue=lt(z,S);for(C=0;C<W.length;C+=2){var Me=W[C],Ee=W[C+1];Me==="style"?it(v,Ee):Me==="dangerouslySetInnerHTML"?ze(v,Ee):Me==="children"?mt(v,Ee):b(v,Me,Ee,ue)}switch(z){case"input":ht(v,S);break;case"textarea":xe(v,S);break;case"select":var ye=v._wrapperState.wasMultiple;v._wrapperState.wasMultiple=!!S.multiple;var ke=S.value;ke!=null?F(v,!!S.multiple,ke,!1):ye!==!!S.multiple&&(S.defaultValue!=null?F(v,!!S.multiple,S.defaultValue,!0):F(v,!!S.multiple,S.multiple?[]:"",!1))}v[ka]=S}catch($e){Yt(n,n.return,$e)}}break;case 6:if(hi(i,n),Ci(n),c&4){if(n.stateNode===null)throw Error(t(162));v=n.stateNode,S=n.memoizedProps;try{v.nodeValue=S}catch($e){Yt(n,n.return,$e)}}break;case 3:if(hi(i,n),Ci(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{Ca(i.containerInfo)}catch($e){Yt(n,n.return,$e)}break;case 4:hi(i,n),Ci(n);break;case 13:hi(i,n),Ci(n),v=n.child,v.flags&8192&&(S=v.memoizedState!==null,v.stateNode.isHidden=S,!S||v.alternate!==null&&v.alternate.memoizedState!==null||(Zu=ne())),c&4&&Cm(n);break;case 22:if(Me=o!==null&&o.memoizedState!==null,n.mode&1?(En=(ue=En)||Me,hi(i,n),En=ue):hi(i,n),Ci(n),c&8192){if(ue=n.memoizedState!==null,(n.stateNode.isHidden=ue)&&!Me&&(n.mode&1)!==0)for(Be=n,Me=n.child;Me!==null;){for(Ee=Be=Me;Be!==null;){switch(ye=Be,ke=ye.child,ye.tag){case 0:case 11:case 14:case 15:Ya(4,ye,ye.return);break;case 1:ks(ye,ye.return);var Ge=ye.stateNode;if(typeof Ge.componentWillUnmount=="function"){c=ye,o=ye.return;try{i=c,Ge.props=i.memoizedProps,Ge.state=i.memoizedState,Ge.componentWillUnmount()}catch($e){Yt(c,o,$e)}}break;case 5:ks(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Nm(Ee);continue}}ke!==null?(ke.return=ye,Be=ke):Nm(Ee)}Me=Me.sibling}e:for(Me=null,Ee=n;;){if(Ee.tag===5){if(Me===null){Me=Ee;try{v=Ee.stateNode,ue?(S=v.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none"):(z=Ee.stateNode,W=Ee.memoizedProps.style,C=W!=null&&W.hasOwnProperty("display")?W.display:null,z.style.display=Je("display",C))}catch($e){Yt(n,n.return,$e)}}}else if(Ee.tag===6){if(Me===null)try{Ee.stateNode.nodeValue=ue?"":Ee.memoizedProps}catch($e){Yt(n,n.return,$e)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;Me===Ee&&(Me=null),Ee=Ee.return}Me===Ee&&(Me=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:hi(i,n),Ci(n),c&4&&Cm(n);break;case 21:break;default:hi(i,n),Ci(n)}}function Ci(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(wm(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var v=c.stateNode;c.flags&32&&(mt(v,""),c.flags&=-33);var S=Tm(n);Yu(n,S,v);break;case 3:case 4:var C=c.stateNode.containerInfo,z=Tm(n);qu(n,z,C);break;default:throw Error(t(161))}}catch(W){Yt(n,n.return,W)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function dx(n,i,o){Be=n,Am(n)}function Am(n,i,o){for(var c=(n.mode&1)!==0;Be!==null;){var v=Be,S=v.child;if(v.tag===22&&c){var C=v.memoizedState!==null||pl;if(!C){var z=v.alternate,W=z!==null&&z.memoizedState!==null||En;z=pl;var ue=En;if(pl=C,(En=W)&&!ue)for(Be=v;Be!==null;)C=Be,W=C.child,C.tag===22&&C.memoizedState!==null?Lm(v):W!==null?(W.return=C,Be=W):Lm(v);for(;S!==null;)Be=S,Am(S),S=S.sibling;Be=v,pl=z,En=ue}Pm(n)}else(v.subtreeFlags&8772)!==0&&S!==null?(S.return=v,Be=S):Pm(n)}}function Pm(n){for(;Be!==null;){var i=Be;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:En||ml(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!En)if(o===null)c.componentDidMount();else{var v=i.elementType===i.type?o.memoizedProps:di(i.type,o.memoizedProps);c.componentDidUpdate(v,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var S=i.updateQueue;S!==null&&Np(i,S,c);break;case 3:var C=i.updateQueue;if(C!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Np(i,C,o)}break;case 5:var z=i.stateNode;if(o===null&&i.flags&4){o=z;var W=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&o.focus();break;case"img":W.src&&(o.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ue=i.alternate;if(ue!==null){var Me=ue.memoizedState;if(Me!==null){var Ee=Me.dehydrated;Ee!==null&&Ca(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}En||i.flags&512&&$u(i)}catch(ye){Yt(i,i.return,ye)}}if(i===n){Be=null;break}if(o=i.sibling,o!==null){o.return=i.return,Be=o;break}Be=i.return}}function Nm(n){for(;Be!==null;){var i=Be;if(i===n){Be=null;break}var o=i.sibling;if(o!==null){o.return=i.return,Be=o;break}Be=i.return}}function Lm(n){for(;Be!==null;){var i=Be;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{ml(4,i)}catch(W){Yt(i,o,W)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var v=i.return;try{c.componentDidMount()}catch(W){Yt(i,v,W)}}var S=i.return;try{$u(i)}catch(W){Yt(i,S,W)}break;case 5:var C=i.return;try{$u(i)}catch(W){Yt(i,C,W)}}}catch(W){Yt(i,i.return,W)}if(i===n){Be=null;break}var z=i.sibling;if(z!==null){z.return=i.return,Be=z;break}Be=i.return}}var fx=Math.ceil,gl=R.ReactCurrentDispatcher,Ku=R.ReactCurrentOwner,ni=R.ReactCurrentBatchConfig,Rt=0,fn=null,en=null,vn=0,qn=0,zs=pr(0),an=0,Ka=null,qr=0,vl=0,Qu=0,Qa=null,zn=null,Zu=0,Bs=1/0,Gi=null,_l=!1,Ju=null,yr=null,xl=!1,Sr=null,yl=0,Za=0,ed=null,Sl=-1,Ml=0;function Ln(){return(Rt&6)!==0?ne():Sl!==-1?Sl:Sl=ne()}function Mr(n){return(n.mode&1)===0?1:(Rt&2)!==0&&vn!==0?vn&-vn:Y_.transition!==null?(Ml===0&&(Ml=Ft()),Ml):(n=Ct,n!==0||(n=window.event,n=n===void 0?16:Ih(n.type)),n)}function pi(n,i,o,c){if(50<Za)throw Za=0,ed=null,Error(t(185));cn(n,o,c),((Rt&2)===0||n!==fn)&&(n===fn&&((Rt&2)===0&&(vl|=o),an===4&&Er(n,vn)),Bn(n,c),o===1&&Rt===0&&(i.mode&1)===0&&(Bs=ne()+500,Ko&&gr()))}function Bn(n,i){var o=n.callbackNode;Pn(n,i);var c=_n(n,n===fn?vn:0);if(c===0)o!==null&&L(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&L(o),i===1)n.tag===0?q_(Im.bind(null,n)):xp(Im.bind(null,n)),G_(function(){(Rt&6)===0&&gr()}),o=null;else{switch(Ei(c)){case 1:o=we;break;case 4:o=Ne;break;case 16:o=Oe;break;case 536870912:o=rt;break;default:o=Oe}o=Hm(o,Dm.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Dm(n,i){if(Sl=-1,Ml=0,(Rt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(js()&&n.callbackNode!==o)return null;var c=_n(n,n===fn?vn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=El(n,c);else{i=c;var v=Rt;Rt|=2;var S=Fm();(fn!==n||vn!==i)&&(Gi=null,Bs=ne()+500,Kr(n,i));do try{mx();break}catch(z){Um(n,z)}while(!0);_u(),gl.current=S,Rt=v,en!==null?i=0:(fn=null,vn=0,i=an)}if(i!==0){if(i===2&&(v=Fi(n),v!==0&&(c=v,i=td(n,v))),i===1)throw o=Ka,Kr(n,0),Er(n,c),Bn(n,ne()),o;if(i===6)Er(n,c);else{if(v=n.current.alternate,(c&30)===0&&!hx(v)&&(i=El(n,c),i===2&&(S=Fi(n),S!==0&&(c=S,i=td(n,S))),i===1))throw o=Ka,Kr(n,0),Er(n,c),Bn(n,ne()),o;switch(n.finishedWork=v,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Qr(n,zn,Gi);break;case 3:if(Er(n,c),(c&130023424)===c&&(i=Zu+500-ne(),10<i)){if(_n(n,0)!==0)break;if(v=n.suspendedLanes,(v&c)!==c){Ln(),n.pingedLanes|=n.suspendedLanes&v;break}n.timeoutHandle=ou(Qr.bind(null,n,zn,Gi),i);break}Qr(n,zn,Gi);break;case 4:if(Er(n,c),(c&4194240)===c)break;for(i=n.eventTimes,v=-1;0<c;){var C=31-dt(c);S=1<<C,C=i[C],C>v&&(v=C),c&=~S}if(c=v,c=ne()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*fx(c/1960))-c,10<c){n.timeoutHandle=ou(Qr.bind(null,n,zn,Gi),c);break}Qr(n,zn,Gi);break;case 5:Qr(n,zn,Gi);break;default:throw Error(t(329))}}}return Bn(n,ne()),n.callbackNode===o?Dm.bind(null,n):null}function td(n,i){var o=Qa;return n.current.memoizedState.isDehydrated&&(Kr(n,i).flags|=256),n=El(n,i),n!==2&&(i=zn,zn=o,i!==null&&nd(i)),n}function nd(n){zn===null?zn=n:zn.push.apply(zn,n)}function hx(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var v=o[c],S=v.getSnapshot;v=v.value;try{if(!ci(S(),v))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Er(n,i){for(i&=~Qu,i&=~vl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-dt(i),c=1<<o;n[o]=-1,i&=~c}}function Im(n){if((Rt&6)!==0)throw Error(t(327));js();var i=_n(n,0);if((i&1)===0)return Bn(n,ne()),null;var o=El(n,i);if(n.tag!==0&&o===2){var c=Fi(n);c!==0&&(i=c,o=td(n,c))}if(o===1)throw o=Ka,Kr(n,0),Er(n,i),Bn(n,ne()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Qr(n,zn,Gi),Bn(n,ne()),null}function id(n,i){var o=Rt;Rt|=1;try{return n(i)}finally{Rt=o,Rt===0&&(Bs=ne()+500,Ko&&gr())}}function Yr(n){Sr!==null&&Sr.tag===0&&(Rt&6)===0&&js();var i=Rt;Rt|=1;var o=ni.transition,c=Ct;try{if(ni.transition=null,Ct=1,n)return n()}finally{Ct=c,ni.transition=o,Rt=i,(Rt&6)===0&&gr()}}function rd(){qn=zs.current,Bt(zs)}function Kr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,V_(o)),en!==null)for(o=en.return;o!==null;){var c=o;switch(hu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&qo();break;case 3:Fs(),Bt(Fn),Bt(yn),bu();break;case 5:wu(c);break;case 4:Fs();break;case 13:Bt(Wt);break;case 19:Bt(Wt);break;case 10:xu(c.type._context);break;case 22:case 23:rd()}o=o.return}if(fn=n,en=n=wr(n.current,null),vn=qn=i,an=0,Ka=null,Qu=vl=qr=0,zn=Qa=null,Wr!==null){for(i=0;i<Wr.length;i++)if(o=Wr[i],c=o.interleaved,c!==null){o.interleaved=null;var v=c.next,S=o.pending;if(S!==null){var C=S.next;S.next=v,c.next=C}o.pending=c}Wr=null}return n}function Um(n,i){do{var o=en;try{if(_u(),al.current=ul,ol){for(var c=Xt.memoizedState;c!==null;){var v=c.queue;v!==null&&(v.pending=null),c=c.next}ol=!1}if($r=0,dn=sn=Xt=null,Ga=!1,Wa=0,Ku.current=null,o===null||o.return===null){an=1,Ka=i,en=null;break}e:{var S=n,C=o.return,z=o,W=i;if(i=vn,z.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var ue=W,Me=z,Ee=Me.tag;if((Me.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var ye=Me.alternate;ye?(Me.updateQueue=ye.updateQueue,Me.memoizedState=ye.memoizedState,Me.lanes=ye.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var ke=am(C);if(ke!==null){ke.flags&=-257,om(ke,C,z,S,i),ke.mode&1&&sm(S,ue,i),i=ke,W=ue;var Ge=i.updateQueue;if(Ge===null){var $e=new Set;$e.add(W),i.updateQueue=$e}else Ge.add(W);break e}else{if((i&1)===0){sm(S,ue,i),sd();break e}W=Error(t(426))}}else if(Vt&&z.mode&1){var Jt=am(C);if(Jt!==null){(Jt.flags&65536)===0&&(Jt.flags|=256),om(Jt,C,z,S,i),gu(Os(W,z));break e}}S=W=Os(W,z),an!==4&&(an=2),Qa===null?Qa=[S]:Qa.push(S),S=C;do{switch(S.tag){case 3:S.flags|=65536,i&=-i,S.lanes|=i;var te=im(S,W,i);Pp(S,te);break e;case 1:z=W;var $=S.type,re=S.stateNode;if((S.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(yr===null||!yr.has(re)))){S.flags|=65536,i&=-i,S.lanes|=i;var be=rm(S,z,i);Pp(S,be);break e}}S=S.return}while(S!==null)}km(o)}catch(Ye){i=Ye,en===o&&o!==null&&(en=o=o.return);continue}break}while(!0)}function Fm(){var n=gl.current;return gl.current=ul,n===null?ul:n}function sd(){(an===0||an===3||an===2)&&(an=4),fn===null||(qr&268435455)===0&&(vl&268435455)===0||Er(fn,vn)}function El(n,i){var o=Rt;Rt|=2;var c=Fm();(fn!==n||vn!==i)&&(Gi=null,Kr(n,i));do try{px();break}catch(v){Um(n,v)}while(!0);if(_u(),Rt=o,gl.current=c,en!==null)throw Error(t(261));return fn=null,vn=0,an}function px(){for(;en!==null;)Om(en)}function mx(){for(;en!==null&&!Z();)Om(en)}function Om(n){var i=jm(n.alternate,n,qn);n.memoizedProps=n.pendingProps,i===null?km(n):en=i,Ku.current=null}function km(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=ox(o,i,qn),o!==null){en=o;return}}else{if(o=lx(o,i),o!==null){o.flags&=32767,en=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,en=null;return}}if(i=i.sibling,i!==null){en=i;return}en=i=n}while(i!==null);an===0&&(an=5)}function Qr(n,i,o){var c=Ct,v=ni.transition;try{ni.transition=null,Ct=1,gx(n,i,o,c)}finally{ni.transition=v,Ct=c}return null}function gx(n,i,o,c){do js();while(Sr!==null);if((Rt&6)!==0)throw Error(t(327));o=n.finishedWork;var v=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var S=o.lanes|o.childLanes;if(mn(n,S),n===fn&&(en=fn=null,vn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||xl||(xl=!0,Hm(Oe,function(){return js(),null})),S=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||S){S=ni.transition,ni.transition=null;var C=Ct;Ct=1;var z=Rt;Rt|=4,Ku.current=null,ux(n,o),Rm(o,n),F_(su),Io=!!ru,su=ru=null,n.current=o,dx(o),le(),Rt=z,Ct=C,ni.transition=S}else n.current=o;if(xl&&(xl=!1,Sr=n,yl=v),S=n.pendingLanes,S===0&&(yr=null),Et(o.stateNode),Bn(n,ne()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)v=i[o],c(v.value,{componentStack:v.stack,digest:v.digest});if(_l)throw _l=!1,n=Ju,Ju=null,n;return(yl&1)!==0&&n.tag!==0&&js(),S=n.pendingLanes,(S&1)!==0?n===ed?Za++:(Za=0,ed=n):Za=0,gr(),null}function js(){if(Sr!==null){var n=Ei(yl),i=ni.transition,o=Ct;try{if(ni.transition=null,Ct=16>n?16:n,Sr===null)var c=!1;else{if(n=Sr,Sr=null,yl=0,(Rt&6)!==0)throw Error(t(331));var v=Rt;for(Rt|=4,Be=n.current;Be!==null;){var S=Be,C=S.child;if((Be.flags&16)!==0){var z=S.deletions;if(z!==null){for(var W=0;W<z.length;W++){var ue=z[W];for(Be=ue;Be!==null;){var Me=Be;switch(Me.tag){case 0:case 11:case 15:Ya(8,Me,S)}var Ee=Me.child;if(Ee!==null)Ee.return=Me,Be=Ee;else for(;Be!==null;){Me=Be;var ye=Me.sibling,ke=Me.return;if(Em(Me),Me===ue){Be=null;break}if(ye!==null){ye.return=ke,Be=ye;break}Be=ke}}}var Ge=S.alternate;if(Ge!==null){var $e=Ge.child;if($e!==null){Ge.child=null;do{var Jt=$e.sibling;$e.sibling=null,$e=Jt}while($e!==null)}}Be=S}}if((S.subtreeFlags&2064)!==0&&C!==null)C.return=S,Be=C;else e:for(;Be!==null;){if(S=Be,(S.flags&2048)!==0)switch(S.tag){case 0:case 11:case 15:Ya(9,S,S.return)}var te=S.sibling;if(te!==null){te.return=S.return,Be=te;break e}Be=S.return}}var $=n.current;for(Be=$;Be!==null;){C=Be;var re=C.child;if((C.subtreeFlags&2064)!==0&&re!==null)re.return=C,Be=re;else e:for(C=$;Be!==null;){if(z=Be,(z.flags&2048)!==0)try{switch(z.tag){case 0:case 11:case 15:ml(9,z)}}catch(Ye){Yt(z,z.return,Ye)}if(z===C){Be=null;break e}var be=z.sibling;if(be!==null){be.return=z.return,Be=be;break e}Be=z.return}}if(Rt=v,gr(),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(nt,n)}catch{}c=!0}return c}finally{Ct=o,ni.transition=i}}return!1}function zm(n,i,o){i=Os(o,i),i=im(n,i,1),n=_r(n,i,1),i=Ln(),n!==null&&(cn(n,1,i),Bn(n,i))}function Yt(n,i,o){if(n.tag===3)zm(n,n,o);else for(;i!==null;){if(i.tag===3){zm(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(yr===null||!yr.has(c))){n=Os(o,n),n=rm(i,n,1),i=_r(i,n,1),n=Ln(),i!==null&&(cn(i,1,n),Bn(i,n));break}}i=i.return}}function vx(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=Ln(),n.pingedLanes|=n.suspendedLanes&o,fn===n&&(vn&o)===o&&(an===4||an===3&&(vn&130023424)===vn&&500>ne()-Zu?Kr(n,0):Qu|=o),Bn(n,i)}function Bm(n,i){i===0&&((n.mode&1)===0?i=1:(i=qt,qt<<=1,(qt&130023424)===0&&(qt=4194304)));var o=Ln();n=ji(n,i),n!==null&&(cn(n,i,o),Bn(n,o))}function _x(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),Bm(n,o)}function xx(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,v=n.memoizedState;v!==null&&(o=v.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Bm(n,o)}var jm;jm=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Fn.current)kn=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return kn=!1,ax(n,i,o);kn=(n.flags&131072)!==0}else kn=!1,Vt&&(i.flags&1048576)!==0&&yp(i,Zo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;hl(n,i),n=i.pendingProps;var v=As(i,yn.current);Us(i,o),v=Au(null,i,c,n,v,o);var S=Pu();return i.flags|=1,typeof v=="object"&&v!==null&&typeof v.render=="function"&&v.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,On(c)?(S=!0,Yo(i)):S=!1,i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,Mu(i),v.updater=dl,i.stateNode=v,v._reactInternals=i,Fu(i,c,n,o),i=Bu(null,i,c,!0,S,o)):(i.tag=0,Vt&&S&&fu(i),Nn(null,i,v,o),i=i.child),i;case 16:c=i.elementType;e:{switch(hl(n,i),n=i.pendingProps,v=c._init,c=v(c._payload),i.type=c,v=i.tag=Sx(c),n=di(c,n),v){case 0:i=zu(null,i,c,n,o);break e;case 1:i=hm(null,i,c,n,o);break e;case 11:i=lm(null,i,c,n,o);break e;case 14:i=cm(null,i,c,di(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,v=i.pendingProps,v=i.elementType===c?v:di(c,v),zu(n,i,c,v,o);case 1:return c=i.type,v=i.pendingProps,v=i.elementType===c?v:di(c,v),hm(n,i,c,v,o);case 3:e:{if(pm(i),n===null)throw Error(t(387));c=i.pendingProps,S=i.memoizedState,v=S.element,Ap(n,i),rl(i,c,null,o);var C=i.memoizedState;if(c=C.element,S.isDehydrated)if(S={element:c,isDehydrated:!1,cache:C.cache,pendingSuspenseBoundaries:C.pendingSuspenseBoundaries,transitions:C.transitions},i.updateQueue.baseState=S,i.memoizedState=S,i.flags&256){v=Os(Error(t(423)),i),i=mm(n,i,c,o,v);break e}else if(c!==v){v=Os(Error(t(424)),i),i=mm(n,i,c,o,v);break e}else for($n=hr(i.stateNode.containerInfo.firstChild),Xn=i,Vt=!0,ui=null,o=Cp(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ls(),c===v){i=Vi(n,i,o);break e}Nn(n,i,c,o)}i=i.child}return i;case 5:return Lp(i),n===null&&mu(i),c=i.type,v=i.pendingProps,S=n!==null?n.memoizedProps:null,C=v.children,au(c,v)?C=null:S!==null&&au(c,S)&&(i.flags|=32),fm(n,i),Nn(n,i,C,o),i.child;case 6:return n===null&&mu(i),null;case 13:return gm(n,i,o);case 4:return Eu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ds(i,null,c,o):Nn(n,i,c,o),i.child;case 11:return c=i.type,v=i.pendingProps,v=i.elementType===c?v:di(c,v),lm(n,i,c,v,o);case 7:return Nn(n,i,i.pendingProps,o),i.child;case 8:return Nn(n,i,i.pendingProps.children,o),i.child;case 12:return Nn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,v=i.pendingProps,S=i.memoizedProps,C=v.value,Ot(tl,c._currentValue),c._currentValue=C,S!==null)if(ci(S.value,C)){if(S.children===v.children&&!Fn.current){i=Vi(n,i,o);break e}}else for(S=i.child,S!==null&&(S.return=i);S!==null;){var z=S.dependencies;if(z!==null){C=S.child;for(var W=z.firstContext;W!==null;){if(W.context===c){if(S.tag===1){W=Hi(-1,o&-o),W.tag=2;var ue=S.updateQueue;if(ue!==null){ue=ue.shared;var Me=ue.pending;Me===null?W.next=W:(W.next=Me.next,Me.next=W),ue.pending=W}}S.lanes|=o,W=S.alternate,W!==null&&(W.lanes|=o),yu(S.return,o,i),z.lanes|=o;break}W=W.next}}else if(S.tag===10)C=S.type===i.type?null:S.child;else if(S.tag===18){if(C=S.return,C===null)throw Error(t(341));C.lanes|=o,z=C.alternate,z!==null&&(z.lanes|=o),yu(C,o,i),C=S.sibling}else C=S.child;if(C!==null)C.return=S;else for(C=S;C!==null;){if(C===i){C=null;break}if(S=C.sibling,S!==null){S.return=C.return,C=S;break}C=C.return}S=C}Nn(n,i,v.children,o),i=i.child}return i;case 9:return v=i.type,c=i.pendingProps.children,Us(i,o),v=ei(v),c=c(v),i.flags|=1,Nn(n,i,c,o),i.child;case 14:return c=i.type,v=di(c,i.pendingProps),v=di(c.type,v),cm(n,i,c,v,o);case 15:return um(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,v=i.pendingProps,v=i.elementType===c?v:di(c,v),hl(n,i),i.tag=1,On(c)?(n=!0,Yo(i)):n=!1,Us(i,o),tm(i,c,v),Fu(i,c,v,o),Bu(null,i,c,!0,n,o);case 19:return _m(n,i,o);case 22:return dm(n,i,o)}throw Error(t(156,i.tag))};function Hm(n,i){return No(n,i)}function yx(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(n,i,o,c){return new yx(n,i,o,c)}function ad(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Sx(n){if(typeof n=="function")return ad(n)?1:0;if(n!=null){if(n=n.$$typeof,n===H)return 11;if(n===Y)return 14}return 2}function wr(n,i){var o=n.alternate;return o===null?(o=ii(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function wl(n,i,o,c,v,S){var C=2;if(c=n,typeof n=="function")ad(n)&&(C=1);else if(typeof n=="string")C=5;else e:switch(n){case D:return Zr(o.children,v,S,i);case O:C=8,v|=8;break;case P:return n=ii(12,o,i,v|2),n.elementType=P,n.lanes=S,n;case X:return n=ii(13,o,i,v),n.elementType=X,n.lanes=S,n;case ie:return n=ii(19,o,i,v),n.elementType=ie,n.lanes=S,n;case oe:return Tl(o,v,S,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case T:C=10;break e;case I:C=9;break e;case H:C=11;break e;case Y:C=14;break e;case ee:C=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ii(C,o,i,v),i.elementType=n,i.type=c,i.lanes=S,i}function Zr(n,i,o,c){return n=ii(7,n,c,i),n.lanes=o,n}function Tl(n,i,o,c){return n=ii(22,n,c,i),n.elementType=oe,n.lanes=o,n.stateNode={isHidden:!1},n}function od(n,i,o){return n=ii(6,n,null,i),n.lanes=o,n}function ld(n,i,o){return i=ii(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Mx(n,i,o,c,v){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xn(0),this.expirationTimes=xn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xn(0),this.identifierPrefix=c,this.onRecoverableError=v,this.mutableSourceEagerHydrationData=null}function cd(n,i,o,c,v,S,C,z,W){return n=new Mx(n,i,o,z,W),i===1?(i=1,S===!0&&(i|=8)):i=0,S=ii(3,null,null,i),n.current=S,S.stateNode=n,S.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Mu(S),n}function Ex(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function Vm(n){if(!n)return mr;n=n._reactInternals;e:{if(Mi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(On(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(On(o))return vp(n,o,i)}return i}function Gm(n,i,o,c,v,S,C,z,W){return n=cd(o,c,!0,n,v,S,C,z,W),n.context=Vm(null),o=n.current,c=Ln(),v=Mr(o),S=Hi(c,v),S.callback=i??null,_r(o,S,v),n.current.lanes=v,cn(n,v,c),Bn(n,c),n}function bl(n,i,o,c){var v=i.current,S=Ln(),C=Mr(v);return o=Vm(o),i.context===null?i.context=o:i.pendingContext=o,i=Hi(S,C),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=_r(v,i,C),n!==null&&(pi(n,v,C,S),il(n,v,C)),C}function Cl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Wm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function ud(n,i){Wm(n,i),(n=n.alternate)&&Wm(n,i)}function wx(){return null}var Xm=typeof reportError=="function"?reportError:function(n){console.error(n)};function dd(n){this._internalRoot=n}Rl.prototype.render=dd.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));bl(n,i,null,null)},Rl.prototype.unmount=dd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Yr(function(){bl(null,n,null,null)}),i[Oi]=null}};function Rl(n){this._internalRoot=n}Rl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ah();n={blockedOn:null,target:n,priority:i};for(var o=0;o<ur.length&&i!==0&&i<ur[o].priority;o++);ur.splice(o,0,n),o===0&&Lh(n)}};function fd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Al(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function $m(){}function Tx(n,i,o,c,v){if(v){if(typeof c=="function"){var S=c;c=function(){var ue=Cl(C);S.call(ue)}}var C=Gm(i,c,n,0,null,!1,!1,"",$m);return n._reactRootContainer=C,n[Oi]=C.current,Fa(n.nodeType===8?n.parentNode:n),Yr(),C}for(;v=n.lastChild;)n.removeChild(v);if(typeof c=="function"){var z=c;c=function(){var ue=Cl(W);z.call(ue)}}var W=cd(n,0,!1,null,null,!1,!1,"",$m);return n._reactRootContainer=W,n[Oi]=W.current,Fa(n.nodeType===8?n.parentNode:n),Yr(function(){bl(i,W,o,c)}),W}function Pl(n,i,o,c,v){var S=o._reactRootContainer;if(S){var C=S;if(typeof v=="function"){var z=v;v=function(){var W=Cl(C);z.call(W)}}bl(i,C,n,v)}else C=Tx(o,i,n,v,c);return Cl(C)}Ch=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=xt(i.pendingLanes);o!==0&&(un(i,o|1),Bn(i,ne()),(Rt&6)===0&&(Bs=ne()+500,gr()))}break;case 13:Yr(function(){var c=ji(n,1);if(c!==null){var v=Ln();pi(c,n,1,v)}}),ud(n,1)}},Oc=function(n){if(n.tag===13){var i=ji(n,134217728);if(i!==null){var o=Ln();pi(i,n,134217728,o)}ud(n,134217728)}},Rh=function(n){if(n.tag===13){var i=Mr(n),o=ji(n,i);if(o!==null){var c=Ln();pi(o,n,i,c)}ud(n,i)}},Ah=function(){return Ct},Ph=function(n,i){var o=Ct;try{return Ct=n,i()}finally{Ct=o}},Pe=function(n,i,o){switch(i){case"input":if(ht(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var v=$o(c);if(!v)throw Error(t(90));Re(c),ht(c,v)}}}break;case"textarea":xe(n,o);break;case"select":i=o.value,i!=null&&F(n,!!o.multiple,i,!1)}},kt=id,rn=Yr;var bx={usingClientEntryPoint:!1,Events:[za,Cs,$o,Ue,ct,id]},Ja={findFiberByHostInstance:jr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Cx={bundleType:Ja.bundleType,version:Ja.version,rendererPackageName:Ja.rendererPackageName,rendererConfig:Ja.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Ao(n),n===null?null:n.stateNode},findFiberByHostInstance:Ja.findFiberByHostInstance||wx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nl.isDisabled&&Nl.supportsFiber)try{nt=Nl.inject(Cx),We=Nl}catch{}}return jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bx,jn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!fd(i))throw Error(t(200));return Ex(n,i,null,o)},jn.createRoot=function(n,i){if(!fd(n))throw Error(t(299));var o=!1,c="",v=Xm;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(v=i.onRecoverableError)),i=cd(n,1,!1,null,null,o,!1,c,v),n[Oi]=i.current,Fa(n.nodeType===8?n.parentNode:n),new dd(i)},jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Ao(i),n=n===null?null:n.stateNode,n},jn.flushSync=function(n){return Yr(n)},jn.hydrate=function(n,i,o){if(!Al(i))throw Error(t(200));return Pl(null,n,i,!0,o)},jn.hydrateRoot=function(n,i,o){if(!fd(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,v=!1,S="",C=Xm;if(o!=null&&(o.unstable_strictMode===!0&&(v=!0),o.identifierPrefix!==void 0&&(S=o.identifierPrefix),o.onRecoverableError!==void 0&&(C=o.onRecoverableError)),i=Gm(i,null,n,1,o??null,v,!1,S,C),n[Oi]=i.current,Fa(n),c)for(n=0;n<c.length;n++)o=c[n],v=o._getVersion,v=v(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,v]:i.mutableSourceEagerHydrationData.push(o,v);return new Rl(i)},jn.render=function(n,i,o){if(!Al(i))throw Error(t(200));return Pl(null,n,i,!1,o)},jn.unmountComponentAtNode=function(n){if(!Al(n))throw Error(t(40));return n._reactRootContainer?(Yr(function(){Pl(null,null,n,!1,function(){n._reactRootContainer=null,n[Oi]=null})}),!0):!1},jn.unstable_batchedUpdates=id,jn.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!Al(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Pl(n,i,o,!1,c)},jn.version="18.3.1-next-f1338f8080-20240426",jn}var tg;function Ux(){if(tg)return md.exports;tg=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),md.exports=Ix(),md.exports}var ng;function Fx(){if(ng)return Ll;ng=1;var r=Ux();return Ll.createRoot=r.createRoot,Ll.hydrateRoot=r.hydrateRoot,Ll}var Ox=Fx();const kx=yv(Ox);/**
 * react-router v7.18.8
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var bc=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,Sv=/^[\\/]{2}/;function zx(r,e){return e+r.replace(/\\/g,"/")}var ig="popstate";function rg(r){return typeof r=="object"&&r!=null&&"pathname"in r&&"search"in r&&"hash"in r&&"state"in r&&"key"in r}function Bx(r={}){function e(s,a){var h;let l=(h=a.state)==null?void 0:h.masked,{pathname:u,search:f,hash:d}=l||s.location;return nf("",{pathname:u,search:f,hash:d},a.state&&a.state.usr||null,a.state&&a.state.key||"default",l?{pathname:s.location.pathname,search:s.location.search,hash:s.location.hash}:void 0)}function t(s,a){return typeof a=="string"?a:la(a)}return Hx(e,t,null,r)}function Gt(r,e){if(r===!1||r===null||typeof r>"u")throw new Error(e)}function Ni(r,e){if(!r){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function jx(){return Math.random().toString(36).substring(2,10)}function sg(r,e){return{usr:r.state,key:r.key,idx:e,masked:r.mask?{pathname:r.pathname,search:r.search,hash:r.hash}:void 0}}function nf(r,e,t=null,s,a){return{pathname:typeof r=="string"?r:r.pathname,search:"",hash:"",...typeof e=="string"?_a(e):e,state:t,key:e&&e.key||s||jx(),mask:a}}function la({pathname:r="/",search:e="",hash:t=""}){return e&&e!=="?"&&(r+=e.charAt(0)==="?"?e:"?"+e),t&&t!=="#"&&(r+=t.charAt(0)==="#"?t:"#"+t),r}function _a(r){let e={};if(r){let t=r.indexOf("#");t>=0&&(e.hash=r.substring(t),r=r.substring(0,t));let s=r.indexOf("?");s>=0&&(e.search=r.substring(s),r=r.substring(0,s)),r&&(e.pathname=r)}return e}function Hx(r,e,t,s={}){let{window:a=document.defaultView,v5Compat:l=!1}=s,u=a.history,f="POP",d=null,h=m();h==null&&(h=0,u.replaceState({...u.state,idx:h},""));function m(){return(u.state||{idx:null}).idx}function g(){f="POP";let M=m(),y=M==null?null:M-h;h=M,d&&d({action:f,location:w.location,delta:y})}function _(M,y){f="PUSH";let A=rg(M)?M:nf(w.location,M,y);h=m()+1;let b=sg(A,h),R=w.createHref(A.mask||A);try{u.pushState(b,"",R)}catch(k){if(k instanceof DOMException&&k.name==="DataCloneError")throw k;a.location.assign(R)}l&&d&&d({action:f,location:w.location,delta:1})}function x(M,y){f="REPLACE";let A=rg(M)?M:nf(w.location,M,y);h=m();let b=sg(A,h),R=w.createHref(A.mask||A);u.replaceState(b,"",R),l&&d&&d({action:f,location:w.location,delta:0})}function E(M){return Vx(a,M)}let w={get action(){return f},get location(){return r(a,u)},listen(M){if(d)throw new Error("A history only accepts one active listener");return a.addEventListener(ig,g),d=M,()=>{a.removeEventListener(ig,g),d=null}},createHref(M){return e(a,M)},createURL:E,encodeLocation(M){let y=E(M);return{pathname:y.pathname,search:y.search,hash:y.hash}},push:_,replace:x,go(M){return u.go(M)}};return w}function Vx(r,e,t=!1){let s="http://localhost";r&&(s=r.location.origin!=="null"?r.location.origin:r.location.href),Gt(s,"No window.location.(origin|href) available to create URL");let a=typeof e=="string"?e:la(e);return a=a.replace(/ $/,"%20"),!t&&Sv.test(a)&&(a=s+a),new URL(a,s)}var rf=new URL("http://localhost");function Mv(r){if(r.createURL)return r.createURL("/");try{return new URL(r.createHref("/"),rf)}catch{return rf}}function _d(r,e){return r.origin===e.origin&&(r.origin!=="null"||r.protocol===e.protocol&&r.host===e.host)}var Gx=/^\/\/[^\\/]/;function ag(r){return Gx.test(r.replace(/[\t\n\r]/g,""))}function Ev(r,e){if(r.startsWith("//"))return ag(r);let t=e.protocol.toLowerCase();if(!r.toLowerCase().startsWith(t))return!1;let s=r.slice(t.length);return e.host===""||s.startsWith("//")&&ag(s)}function wv(r){let e=r.replace(/[\t\n\r]/g,""),t=0;for(;e.charCodeAt(t)<=32;)t++;if(e=e.slice(t),!bc.test(e))return;let s;try{s=new URL(r,rf)}catch{return}if(!Ev(r,s))throw new Error("External navigation is not allowed")}function Tv(r,e,t,s){let a=null;try{a=r==null?null:new URL(r,t)}catch{}let l=new URL(e,t),u=a!=null&&!_d(a,t),f=!_d(l,t);if(s==="reject"){if(u||f)throw new Error("External navigation is not allowed")}else if(f&&(a==null||!Ev(r,a)||!_d(a,l)))throw new Error("External navigation is not allowed")}function bv(r,e,t="/"){return Wx(r,e,t,!1)}function Wx(r,e,t,s,a){let l=typeof e=="string"?_a(e):e,u=tr(l.pathname||"/",t);if(u==null)return null;let f=Xx(r),d=null,h=ry(u);for(let m=0;d==null&&m<f.length;++m)d=ny(f[m],h,s);return d}function Xx(r){let e=Cv(r);return $x(e),e}function Cv(r,e=[],t=[],s="",a=!1){let l=(u,f,d=a,h)=>{let m={relativePath:h===void 0?u.path||"":h,caseSensitive:u.caseSensitive===!0,childrenIndex:f,route:u};if(m.relativePath.startsWith("/")){if(!m.relativePath.startsWith(s)&&d)return;Gt(m.relativePath.startsWith(s),`Absolute route path "${m.relativePath}" nested under path "${s}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),m.relativePath=m.relativePath.slice(s.length)}let g=xi([s,m.relativePath]),_=t.concat(m);u.children&&u.children.length>0&&(Gt(u.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),Cv(u.children,e,_,g,d)),!(u.path==null&&!u.index)&&e.push({path:g,score:ey(g,u.index),routesMeta:_.map((x,E)=>{let[w,M]=Pv(x.relativePath,x.caseSensitive,E===_.length-1);return{...x,matcher:w,compiledParams:M}})})};return r.forEach((u,f)=>{var d;if(iy(u,t),u.path===""||!((d=u.path)!=null&&d.includes("?")))l(u,f);else for(let h of Rv(u.path))l(u,f,!0,h)}),e}function Rv(r){let e=r.split("/");if(e.length===0)return[];let[t,...s]=e,a=t.endsWith("?"),l=t.replace(/\?$/,"");if(s.length===0)return a?[l,""]:[l];let u=Rv(s.join("/")),f=[];return f.push(...u.map(d=>d===""?l:[l,d].join("/"))),a&&f.push(...u),f.map(d=>r.startsWith("/")&&d===""?"/":d)}function $x(r){r.sort((e,t)=>e.score!==t.score?t.score-e.score:ty(e.routesMeta.map(s=>s.childrenIndex),t.routesMeta.map(s=>s.childrenIndex)))}var qx=/^:[\w-]+$/,Yx=3,Kx=2,Qx=1,Zx=10,Jx=-2,og=r=>r==="*";function ey(r,e){let t=r.split("/"),s=t.length;return t.some(og)&&(s+=Jx),e&&(s+=Kx),t.filter(a=>!og(a)).reduce((a,l)=>a+(qx.test(l)?Yx:l===""?Qx:Zx),s)}function ty(r,e){return r.length===e.length&&r.slice(0,-1).every((s,a)=>s===e[a])?r[r.length-1]-e[e.length-1]:0}function ny(r,e,t=!1){let{routesMeta:s}=r,a={},l="/",u=[];for(let f=0;f<s.length;++f){let d=s[f],h=f===s.length-1,m=l==="/"?e:e.slice(l.length)||"/",g={path:d.relativePath,caseSensitive:d.caseSensitive,end:h},_=d.matcher&&d.compiledParams?Av(g,m,d.matcher,d.compiledParams):_c(g,m),x=d.route;if(!_&&h&&t&&!s[s.length-1].route.index&&(_=_c({path:d.relativePath,caseSensitive:d.caseSensitive,end:!1},m)),!_)return null;Object.assign(a,_.params),u.push({params:a,pathname:xi([l,_.pathname]),pathnameBase:oy(xi([l,_.pathnameBase])),route:x}),_.pathnameBase!=="/"&&(l=xi([l,_.pathnameBase]))}return u}var vc=12;function iy(r,e){let t=sf(r.path);for(let s of e)t+=sf(s.route.path);Gt(t<=vc,`Route path ${JSON.stringify(r.path)} exceeds the limit of ${vc} optional segments, counting its parent routes.`)}function sf(r){return r?r.split("?").length-1:0}function _c(r,e){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let{path:t}=r;if(sf(t)>vc)throw new Error(`Path pattern ${JSON.stringify(t)} exceeds the limit of ${vc} optional segments.`);let[s,a]=Pv(t,r.caseSensitive,r.end);return Av(r,e,s,a)}function Av(r,e,t,s){let a=e.match(t);if(!a)return null;let l=a[0],u=ca(l,1),f=a.slice(1);return{params:s.reduce((h,{paramName:m,isOptional:g},_)=>{if(m==="*"){let E=f[_]||"";u=ca(l.slice(0,l.length-E.length),1)}const x=f[_];return g&&!x?h[m]=void 0:h[m]=(x||"").replace(/%2F/g,"/"),h},{}),pathname:l,pathnameBase:u,pattern:r}}function Pv(r,e=!1,t=!0){Ni(r==="*"||!r.endsWith("*")||r.endsWith("/*"),`Route path "${r}" will be treated as if it were "${r.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${r.replace(/\*$/,"/*")}".`);let s=[],a="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,f,d,h,m)=>{if(s.push({paramName:f,isOptional:d!=null}),d){let g=m.charAt(h+u.length);return g&&g!=="/"?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return r.endsWith("*")?(s.push({paramName:"*"}),a+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?a+="\\/*$":r!==""&&r!=="/"&&(a+="(?:(?=\\/|$))"),[new RegExp(a,e?void 0:"i"),s]}function ry(r){try{return r.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Ni(!1,`The URL path "${r}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${e}).`),r}}function tr(r,e){if(e==="/")return r;if(!r.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,s=r.charAt(t);return s&&s!=="/"?null:r.slice(t)||"/"}function sy(r,e="/"){let{pathname:t,search:s="",hash:a=""}=typeof r=="string"?_a(r):r,l;return t?(t=Lv(t),t.startsWith("/")||t.startsWith("\\")?l=lg(t.substring(1),"/"):l=lg(t,e)):l=e,{pathname:l,search:ly(s),hash:cy(a)}}function lg(r,e){let t=ca(e).split("/");return r.split("/").forEach(a=>{a===".."?t.length>1&&t.pop():a!=="."&&t.push(a)}),t.length>1?t.join("/"):"/"}function xd(r,e,t,s){return`Cannot include a '${r}' character in a manually specified \`to.${e}\` field [${JSON.stringify(s)}].  Please separate it out to the \`to.${t}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function ay(r){return r.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Nv(r){let e=ay(r);return e.map((t,s)=>s===e.length-1?t.pathname:t.pathnameBase)}function eh(r,e,t,s=!1){let a;typeof r=="string"?a=_a(r):(a={...r},Gt(!a.pathname||!a.pathname.includes("?"),xd("?","pathname","search",a)),Gt(!a.pathname||!a.pathname.includes("#"),xd("#","pathname","hash",a)),Gt(!a.search||!a.search.includes("#"),xd("#","search","hash",a)));let l=r===""||a.pathname==="",u=l?"/":a.pathname,f;if(u==null)f=t;else{let g=e.length-1;if(!s&&u.startsWith("..")){let _=u.split("/");for(;_[0]==="..";)_.shift(),g-=1;a.pathname=_.join("/")}f=g>=0?e[g]:"/"}let d=sy(a,f),h=u&&u!=="/"&&u.endsWith("/"),m=(l||u===".")&&t.endsWith("/");return!d.pathname.endsWith("/")&&(h||m)&&(d.pathname+="/"),d}var Lv=r=>r.replace(/[\\/]{2,}/g,"/"),xi=r=>Lv(r.join("/"));function ca(r,e=0){let t=r.length;for(;t>e&&r.charCodeAt(t-1)===47;)t--;return t===r.length?r:r.slice(0,t)}var oy=r=>ca(r).replace(/^\/*/,"/"),ly=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,cy=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r,uy=class{constructor(r,e,t,s=!1){this.status=r,this.statusText=e||"",this.internal=s,t instanceof Error?(this.data=t.toString(),this.error=t):this.data=t}};function dy(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}function fy(r){let e=r.map(t=>t.route.path).filter(Boolean);return xi(e)||"/"}var Dv=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Iv(r,e){let t=r;if(typeof t!="string"||!bc.test(t))return{absoluteURL:void 0,isExternal:!1,to:t};let s=t,a=!1;if(Dv)try{let l=new URL(window.location.href),u=Sv.test(t)?new URL(zx(t,l.protocol)):new URL(t),f=tr(u.pathname,e);u.origin===l.origin&&f!=null?t=f+u.search+u.hash:a=!0}catch{Ni(!1,`<Link to="${t}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:s,isExternal:a,to:t}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Uv=["POST","PUT","PATCH","DELETE"];new Set(Uv);var hy=["GET",...Uv];new Set(hy);var py=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function my(r){try{return py.includes(new URL(r).protocol)}catch{return!1}}var xa=j.createContext(null);xa.displayName="DataRouter";var Cc=j.createContext(null);Cc.displayName="DataRouterState";var Fv=j.createContext(!1);function gy(){return j.useContext(Fv)}var Ov=j.createContext({isTransitioning:!1});Ov.displayName="ViewTransition";var vy=j.createContext(new Map);vy.displayName="Fetchers";var _y=j.createContext(null);_y.displayName="Await";var oi=j.createContext(null);oi.displayName="Navigation";var go=j.createContext(null);go.displayName="Location";var Di=j.createContext({outlet:null,matches:[],isDataRoute:!1});Di.displayName="Route";var th=j.createContext(null);th.displayName="RouteError";var kv="REACT_ROUTER_ERROR",xy="REDIRECT",yy="ROUTE_ERROR_RESPONSE";function Sy(r){if(r.startsWith(`${kv}:${xy}:{`))try{let e=JSON.parse(r.slice(28));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.location=="string"&&typeof e.reloadDocument=="boolean"&&typeof e.replace=="boolean")return e}catch{}}function My(r){if(r.startsWith(`${kv}:${yy}:{`))try{let e=JSON.parse(r.slice(40));if(typeof e=="object"&&e&&typeof e.status=="number"&&typeof e.statusText=="string")return new uy(e.status,e.statusText,e.data)}catch{}}function Ey(r,{relative:e}={}){Gt(vo(),"useHref() may be used only in the context of a <Router> component.");let{basename:t,navigator:s}=j.useContext(oi),{hash:a,pathname:l,search:u}=_o(r,{relative:e}),f=l;return t!=="/"&&(f=l==="/"?t:xi([t,l])),s.createHref({pathname:f,search:u,hash:a})}function vo(){return j.useContext(go)!=null}function ir(){return Gt(vo(),"useLocation() may be used only in the context of a <Router> component."),j.useContext(go).location}var zv="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Bv(r){j.useContext(oi).static||j.useLayoutEffect(r)}function Rc(){let{isDataRoute:r}=j.useContext(Di);return r?Oy():wy()}function wy(){Gt(vo(),"useNavigate() may be used only in the context of a <Router> component.");let r=j.useContext(xa),{basename:e,navigator:t}=j.useContext(oi),{matches:s}=j.useContext(Di),{pathname:a}=ir(),l=JSON.stringify(Nv(s)),u=j.useRef(!1);return Bv(()=>{u.current=!0}),j.useCallback((d,h={})=>{if(Ni(u.current,zv),!u.current)return;if(typeof d=="number"){t.go(d);return}let m=eh(d,JSON.parse(l),a,h.relative==="path");r==null&&e!=="/"&&(m.pathname=m.pathname==="/"?e:xi([e,m.pathname])),Tv(typeof d=="string"?d:la(d),t.createHref(m),Mv(t),"reject"),(h.replace?t.replace:t.push)(m,h.state,h)},[e,t,l,a,r])}j.createContext(null);function Ty(){let{matches:r}=j.useContext(Di),e=r[r.length-1];return(e==null?void 0:e.params)??{}}function _o(r,{relative:e}={}){let{matches:t}=j.useContext(Di),{pathname:s}=ir(),a=JSON.stringify(Nv(t));return j.useMemo(()=>eh(r,JSON.parse(a),s,e==="path"),[r,a,s,e])}function by(r,e){return jv(r,e)}function jv(r,e,t){var M;Gt(vo(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:s}=j.useContext(oi),{matches:a}=j.useContext(Di),l=a[a.length-1],u=l?l.params:{},f=l?l.pathname:"/",d=l?l.pathnameBase:"/",h=l&&l.route;{let y=h&&h.path||"";Vv(f,!h||y.endsWith("*")||y.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${f}" (under <Route path="${y}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${y}"> to <Route path="${y==="/"?"*":`${y}/*`}">.`)}let m=ir(),g;if(e){let y=typeof e=="string"?_a(e):e;Gt(d==="/"||((M=y.pathname)==null?void 0:M.startsWith(d)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${d}" but pathname "${y.pathname}" was given in the \`location\` prop.`),g=y}else g=m;let _=g.pathname||"/",x=_;if(d!=="/"){let y=d.replace(/^\//,"").split("/");x="/"+_.replace(/^\//,"").split("/").slice(y.length).join("/")}let E=t&&t.state.matches.length?t.state.matches.map(y=>Object.assign(y,{route:t.manifest[y.route.id]||y.route})):bv(r,{pathname:x});Ni(h||E!=null,`No routes matched location "${g.pathname}${g.search}${g.hash}" `),Ni(E==null||E[E.length-1].route.element!==void 0||E[E.length-1].route.Component!==void 0||E[E.length-1].route.lazy!==void 0,`Matched leaf route at location "${g.pathname}${g.search}${g.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let w=Ny(E&&E.map(y=>Object.assign({},y,{params:Object.assign({},u,y.params),pathname:xi([d,s.encodeLocation?s.encodeLocation(y.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:y.pathname]),pathnameBase:y.pathnameBase==="/"?d:xi([d,s.encodeLocation?s.encodeLocation(y.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:y.pathnameBase])})),a,t);return e&&w?j.createElement(go.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...g},navigationType:"POP"}},w):w}function Cy(){let r=Fy(),e=dy(r)?`${r.status} ${r.statusText}`:r instanceof Error?r.message:JSON.stringify(r),t=r instanceof Error?r.stack:null,s="rgba(200,200,200, 0.5)",a={padding:"0.5rem",backgroundColor:s},l={padding:"2px 4px",backgroundColor:s},u=null;return console.error("Error handled by React Router default ErrorBoundary:",r),u=j.createElement(j.Fragment,null,j.createElement("p",null,"💿 Hey developer 👋"),j.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",j.createElement("code",{style:l},"ErrorBoundary")," or"," ",j.createElement("code",{style:l},"errorElement")," prop on your route.")),j.createElement(j.Fragment,null,j.createElement("h2",null,"Unexpected Application Error!"),j.createElement("h3",{style:{fontStyle:"italic"}},e),t?j.createElement("pre",{style:a},t):null,u)}var Ry=j.createElement(Cy,null),Hv=class extends j.Component{constructor(r){super(r),this.state={location:r.location,revalidation:r.revalidation,error:r.error}}static getDerivedStateFromError(r){return{error:r}}static getDerivedStateFromProps(r,e){return e.location!==r.location||e.revalidation!=="idle"&&r.revalidation==="idle"?{error:r.error,location:r.location,revalidation:r.revalidation}:{error:r.error!==void 0?r.error:e.error,location:e.location,revalidation:r.revalidation||e.revalidation}}componentDidCatch(r,e){this.props.onError?this.props.onError(r,e):console.error("React Router caught the following error during render",r)}render(){let r=this.state.error;if(this.context&&typeof r=="object"&&r&&"digest"in r&&typeof r.digest=="string"){const t=My(r.digest);t&&(r=t)}let e=r!==void 0?j.createElement(Di.Provider,{value:this.props.routeContext},j.createElement(th.Provider,{value:r,children:this.props.component})):this.props.children;return this.context?j.createElement(Ay,{error:r},e):e}};Hv.contextType=Fv;var yd=new WeakMap;function Ay({children:r,error:e}){let{basename:t,navigator:s}=j.useContext(oi);if(typeof e=="object"&&e&&"digest"in e&&typeof e.digest=="string"){let a=Sy(e.digest);if(a){let l=yd.get(e);if(l)throw l;let u=Iv(a.location,t),f=u.absoluteURL||u.to;if(Tv(a.location,f,Mv(s),"allow-explicit"),my(f))throw new Error("Invalid redirect location");if(Dv&&!yd.get(e))if(u.isExternal||a.reloadDocument)window.location.href=f;else{const d=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(u.to,{replace:a.replace}));throw yd.set(e,d),d}return j.createElement("meta",{httpEquiv:"refresh",content:`0;url=${f}`})}}return r}function Py({routeContext:r,match:e,children:t}){let s=j.useContext(xa);return s&&s.static&&s.staticContext&&(e.route.errorElement||e.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=e.route.id),j.createElement(Di.Provider,{value:r},t)}function Ny(r,e=[],t){let s=t==null?void 0:t.state;if(r==null){if(!s)return null;if(s.errors)r=s.matches;else if(e.length===0&&!s.initialized&&s.matches.length>0)r=s.matches;else return null}let a=r,l=s==null?void 0:s.errors;if(l!=null){let m=a.findIndex(g=>g.route.id&&(l==null?void 0:l[g.route.id])!==void 0);Gt(m>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(l).join(",")}`),a=a.slice(0,Math.min(a.length,m+1))}let u=!1,f=-1;if(t&&s){u=s.renderFallback;for(let m=0;m<a.length;m++){let g=a[m];if((g.route.HydrateFallback||g.route.hydrateFallbackElement)&&(f=m),g.route.id){let{loaderData:_,errors:x}=s,E=g.route.loader&&!_.hasOwnProperty(g.route.id)&&(!x||x[g.route.id]===void 0);if(g.route.lazy||E){t.isStatic&&(u=!0),f>=0?a=a.slice(0,f+1):a=[a[0]];break}}}}let d=t==null?void 0:t.onError,h=s&&d?(m,g)=>{var _,x;d(m,{location:s.location,params:((x=(_=s.matches)==null?void 0:_[0])==null?void 0:x.params)??{},pattern:fy(s.matches),errorInfo:g})}:void 0;return a.reduceRight((m,g,_)=>{let x,E=!1,w=null,M=null;s&&(x=l&&g.route.id?l[g.route.id]:void 0,w=g.route.errorElement||Ry,u&&(f<0&&_===0?(Vv("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),E=!0,M=null):f===_&&(E=!0,M=g.route.hydrateFallbackElement||null)));let y=e.concat(a.slice(0,_+1)),A=()=>{let b;return x?b=w:E?b=M:g.route.Component?b=j.createElement(g.route.Component,null):g.route.element?b=g.route.element:b=m,j.createElement(Py,{match:g,routeContext:{outlet:m,matches:y,isDataRoute:s!=null},children:b})};return s&&(g.route.ErrorBoundary||g.route.errorElement||_===0)?j.createElement(Hv,{location:s.location,revalidation:s.revalidation,component:w,error:x,children:A(),routeContext:{outlet:null,matches:y,isDataRoute:!0},onError:h}):A()},null)}function nh(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Ly(r){let e=j.useContext(xa);return Gt(e,nh(r)),e}function Dy(r){let e=j.useContext(Cc);return Gt(e,nh(r)),e}function Iy(r){let e=j.useContext(Di);return Gt(e,nh(r)),e}function ih(r){let e=Iy(r),t=e.matches[e.matches.length-1];return Gt(t.route.id,`${r} can only be used on routes that contain a unique "id"`),t.route.id}function Uy(){return ih("useRouteId")}function Fy(){var s;let r=j.useContext(th),e=Dy("useRouteError"),t=ih("useRouteError");return r!==void 0?r:(s=e.errors)==null?void 0:s[t]}function Oy(){let{router:r}=Ly("useNavigate"),e=ih("useNavigate"),t=j.useRef(!1);return Bv(()=>{t.current=!0}),j.useCallback(async(a,l={})=>{Ni(t.current,zv),t.current&&(typeof a=="number"?await r.navigate(a):await r.navigate(a,{fromRouteId:e,...l}))},[r,e])}var cg={};function Vv(r,e,t){!e&&!cg[r]&&(cg[r]=!0,Ni(!1,t))}j.memo(ky);function ky({routes:r,manifest:e,future:t,state:s,isStatic:a,onError:l}){return jv(r,void 0,{manifest:e,state:s,isStatic:a,onError:l})}function Ri(r){Gt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function zy({basename:r="/",children:e=null,location:t,navigationType:s="POP",navigator:a,static:l=!1,useTransitions:u}){Gt(!vo(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let f=r.replace(/^\/*/,"/"),d=j.useMemo(()=>({basename:f,navigator:a,static:l,useTransitions:u,future:{}}),[f,a,l,u]);typeof t=="string"&&(t=_a(t));let{pathname:h="/",search:m="",hash:g="",state:_=null,key:x="default",mask:E}=t,w=j.useMemo(()=>{let M=tr(h,f);return M==null?null:{location:{pathname:M,search:m,hash:g,state:_,key:x,mask:E},navigationType:s}},[f,h,m,g,_,x,s,E]);return Ni(w!=null,`<Router basename="${f}"> is not able to match the URL "${h}${m}${g}" because it does not start with the basename, so the <Router> won't render anything.`),w==null?null:j.createElement(oi.Provider,{value:d},j.createElement(go.Provider,{children:e,value:w}))}function By({children:r,location:e}){return by(af(r),e)}function af(r,e=[]){let t=[];return j.Children.forEach(r,(s,a)=>{if(!j.isValidElement(s))return;let l=[...e,a];if(s.type===j.Fragment){t.push.apply(t,af(s.props.children,l));return}Gt(s.type===Ri,`[${typeof s.type=="string"?s.type:s.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Gt(!s.props.index||!s.props.children,"An index route cannot have child routes.");let u={id:s.props.id||l.join("-"),caseSensitive:s.props.caseSensitive,element:s.props.element,Component:s.props.Component,index:s.props.index,path:s.props.path,middleware:s.props.middleware,loader:s.props.loader,action:s.props.action,hydrateFallbackElement:s.props.hydrateFallbackElement,HydrateFallback:s.props.HydrateFallback,errorElement:s.props.errorElement,ErrorBoundary:s.props.ErrorBoundary,hasErrorBoundary:s.props.hasErrorBoundary===!0||s.props.ErrorBoundary!=null||s.props.errorElement!=null,shouldRevalidate:s.props.shouldRevalidate,handle:s.props.handle,lazy:s.props.lazy};s.props.children&&(u.children=af(s.props.children,l)),t.push(u)}),t}var lc="get",cc="application/x-www-form-urlencoded";function Ac(r){return typeof HTMLElement<"u"&&r instanceof HTMLElement}function jy(r){return Ac(r)&&r.tagName.toLowerCase()==="button"}function Hy(r){return Ac(r)&&r.tagName.toLowerCase()==="form"}function Vy(r){return Ac(r)&&r.tagName.toLowerCase()==="input"}function Gy(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function Wy(r,e){return r.button===0&&(!e||e==="_self")&&!Gy(r)}var Dl=null;function Xy(){if(Dl===null)try{new FormData(document.createElement("form"),0),Dl=!1}catch{Dl=!0}return Dl}var $y=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Sd(r){return r!=null&&!$y.has(r)?(Ni(!1,`"${r}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${cc}"`),null):r}function qy(r,e){let t,s,a,l,u;if(Hy(r)){let f=r.getAttribute("action");s=f?tr(f,e):null,t=r.getAttribute("method")||lc,a=Sd(r.getAttribute("enctype"))||cc,l=new FormData(r)}else if(jy(r)||Vy(r)&&(r.type==="submit"||r.type==="image")){let f=r.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let d=r.getAttribute("formaction")||f.getAttribute("action");if(s=d?tr(d,e):null,t=r.getAttribute("formmethod")||f.getAttribute("method")||lc,a=Sd(r.getAttribute("formenctype"))||Sd(f.getAttribute("enctype"))||cc,l=new FormData(f,r),!Xy()){let{name:h,type:m,value:g}=r;if(m==="image"){let _=h?`${h}.`:"";l.append(`${_}x`,"0"),l.append(`${_}y`,"0")}else h&&l.append(h,g)}}else{if(Ac(r))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');t=lc,s=null,a=cc,u=r}return l&&a==="text/plain"&&(u=l,l=void 0),{action:s,method:t.toLowerCase(),encType:a,formData:l,body:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function rh(r,e){if(r===!1||r===null||typeof r>"u")throw new Error(e)}function Gv(r,e,t,s){let a=typeof r=="string"?new URL(r,typeof window>"u"?"server://singlefetch/":window.location.origin):r;return t?a.pathname.endsWith("/")?a.pathname=`${a.pathname}_.${s}`:a.pathname=`${a.pathname}.${s}`:a.pathname==="/"?a.pathname=`_root.${s}`:e&&tr(a.pathname,e)==="/"?a.pathname=`${ca(e)}/_root.${s}`:a.pathname=`${ca(a.pathname)}.${s}`,a}async function Yy(r,e){if(r.id in e)return e[r.id];try{let t=await import(r.module);return e[r.id]=t,t}catch(t){return console.error(`Error loading route module \`${r.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Ky(r){return r==null?!1:r.href==null?r.rel==="preload"&&typeof r.imageSrcSet=="string"&&typeof r.imageSizes=="string":typeof r.rel=="string"&&typeof r.href=="string"}async function Qy(r,e,t){let s=await Promise.all(r.map(async a=>{let l=e.routes[a.route.id];if(l){let u=await Yy(l,t);return u.links?u.links():[]}return[]}));return tS(s.flat(1).filter(Ky).filter(a=>a.rel==="stylesheet"||a.rel==="preload").map(a=>a.rel==="stylesheet"?{...a,rel:"prefetch",as:"style"}:{...a,rel:"prefetch"}))}function ug(r,e,t,s,a,l){let u=(d,h)=>t[h]?d.route.id!==t[h].route.id:!0,f=(d,h)=>{var m;return t[h].pathname!==d.pathname||((m=t[h].route.path)==null?void 0:m.endsWith("*"))&&t[h].params["*"]!==d.params["*"]};return l==="assets"?e.filter((d,h)=>u(d,h)||f(d,h)):l==="data"?e.filter((d,h)=>{var g;let m=s.routes[d.route.id];if(!m||!m.hasLoader)return!1;if(u(d,h)||f(d,h))return!0;if(d.route.shouldRevalidate){let _=d.route.shouldRevalidate({currentUrl:new URL(a.pathname+a.search+a.hash,window.origin),currentParams:((g=t[0])==null?void 0:g.params)||{},nextUrl:new URL(r,window.origin),nextParams:d.params,defaultShouldRevalidate:!0});if(typeof _=="boolean")return _}return!0}):[]}function Zy(r,e,{includeHydrateFallback:t}={}){return Jy(r.map(s=>{let a=e.routes[s.route.id];if(!a)return[];let l=[a.module];return a.clientActionModule&&(l=l.concat(a.clientActionModule)),a.clientLoaderModule&&(l=l.concat(a.clientLoaderModule)),t&&a.hydrateFallbackModule&&(l=l.concat(a.hydrateFallbackModule)),a.imports&&(l=l.concat(a.imports)),l}).flat(1))}function Jy(r){return[...new Set(r)]}function eS(r){let e={},t=Object.keys(r).sort();for(let s of t)e[s]=r[s];return e}function tS(r,e){let t=new Set;return new Set(e),r.reduce((s,a)=>{let l=JSON.stringify(eS(a));return t.has(l)||(t.add(l),s.push({key:l,link:a})),s},[])}function sh(){let r=j.useContext(xa);return rh(r,"You must render this element inside a <DataRouterContext.Provider> element"),r}function nS(){let r=j.useContext(Cc);return rh(r,"You must render this element inside a <DataRouterStateContext.Provider> element"),r}var ah=j.createContext(void 0);ah.displayName="FrameworkContext";function Pc(){let r=j.useContext(ah);return rh(r,"You must render this element inside a <HydratedRouter> element"),r}function iS(r,e){let t=j.useContext(ah),[s,a]=j.useState(!1),[l,u]=j.useState(!1),{onFocus:f,onBlur:d,onMouseEnter:h,onMouseLeave:m,onTouchStart:g}=e,_=j.useRef(null);j.useEffect(()=>{if(r==="render"&&u(!0),r==="viewport"){let w=y=>{y.forEach(A=>{u(A.isIntersecting)})},M=new IntersectionObserver(w,{threshold:.5});return _.current&&M.observe(_.current),()=>{M.disconnect()}}},[r]),j.useEffect(()=>{if(s){let w=setTimeout(()=>{u(!0)},100);return()=>{clearTimeout(w)}}},[s]);let x=()=>{a(!0)},E=()=>{a(!1),u(!1)};return t?r!=="intent"?[l,_,{}]:[l,_,{onFocus:to(f,x),onBlur:to(d,E),onMouseEnter:to(h,x),onMouseLeave:to(m,E),onTouchStart:to(g,x)}]:[!1,_,{}]}function to(r,e){return t=>{r&&r(t),t.defaultPrevented||e(t)}}function rS({page:r,...e}){let t=gy(),{nonce:s}=Pc(),{router:a}=sh(),l=j.useMemo(()=>bv(a.routes,r,a.basename),[a.routes,r,a.basename]);return l?(e.nonce==null&&s&&(e={...e,nonce:s}),t?j.createElement(aS,{page:r,matches:l,...e}):j.createElement(oS,{page:r,matches:l,...e})):null}function sS(r){let{manifest:e,routeModules:t}=Pc(),[s,a]=j.useState([]);return j.useEffect(()=>{let l=!1;return Qy(r,e,t).then(u=>{l||a(u)}),()=>{l=!0}},[r,e,t]),s}function aS({page:r,matches:e,...t}){let s=ir(),{future:a}=Pc(),{basename:l}=sh(),u=j.useMemo(()=>{if(r===s.pathname+s.search+s.hash)return[];let f=Gv(r,l,a.v8_trailingSlashAwareDataRequests,"rsc"),d=!1,h=[];for(let m of e)typeof m.route.shouldRevalidate=="function"?d=!0:h.push(m.route.id);return d&&h.length>0&&f.searchParams.set("_routes",h.join(",")),[f.pathname+f.search]},[l,a.v8_trailingSlashAwareDataRequests,r,s,e]);return j.createElement(j.Fragment,null,u.map(f=>j.createElement("link",{key:f,rel:"prefetch",as:"fetch",href:f,...t})))}function oS({page:r,matches:e,...t}){let s=ir(),{future:a,manifest:l,routeModules:u}=Pc(),{basename:f}=sh(),{loaderData:d,matches:h}=nS(),m=j.useMemo(()=>ug(r,e,h,l,s,"data"),[r,e,h,l,s]),g=j.useMemo(()=>ug(r,e,h,l,s,"assets"),[r,e,h,l,s]),_=j.useMemo(()=>{if(r===s.pathname+s.search+s.hash)return[];let w=new Set,M=!1;if(e.forEach(A=>{var R;let b=l.routes[A.route.id];!b||!b.hasLoader||(!m.some(k=>k.route.id===A.route.id)&&A.route.id in d&&((R=u[A.route.id])!=null&&R.shouldRevalidate)||b.hasClientLoader?M=!0:w.add(A.route.id))}),w.size===0)return[];let y=Gv(r,f,a.v8_trailingSlashAwareDataRequests,"data");return M&&w.size>0&&y.searchParams.set("_routes",e.filter(A=>w.has(A.route.id)).map(A=>A.route.id).join(",")),[y.pathname+y.search]},[f,a.v8_trailingSlashAwareDataRequests,d,s,l,m,e,r,u]),x=j.useMemo(()=>Zy(g,l),[g,l]),E=sS(g);return j.createElement(j.Fragment,null,_.map(w=>j.createElement("link",{key:w,rel:"prefetch",as:"fetch",href:w,...t})),x.map(w=>j.createElement("link",{key:w,rel:"modulepreload",href:w,...t})),E.map(({key:w,link:M})=>j.createElement("link",{key:w,nonce:t.nonce,...M,crossOrigin:M.crossOrigin??t.crossOrigin})))}function lS(...r){return e=>{r.forEach(t=>{typeof t=="function"?t(e):t!=null&&(t.current=e)})}}var cS=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{cS&&(window.__reactRouterVersion="7.18.8")}catch{}function uS({basename:r,children:e,useTransitions:t,window:s}){let a=j.useRef();a.current==null&&(a.current=Bx({window:s,v5Compat:!0}));let l=a.current,[u,f]=j.useState({action:l.action,location:l.location}),d=j.useCallback(h=>{t===!1?f(h):j.startTransition(()=>f(h))},[t]);return j.useLayoutEffect(()=>l.listen(d),[l,d]),j.createElement(zy,{basename:r,children:e,location:u.location,navigationType:u.action,navigator:l,useTransitions:t})}var fs=j.forwardRef(function({onClick:e,discover:t="render",prefetch:s="none",relative:a,reloadDocument:l,replace:u,mask:f,state:d,target:h,to:m,preventScrollReset:g,viewTransition:_,defaultShouldRevalidate:x,...E},w){let{basename:M,navigator:y,useTransitions:A}=j.useContext(oi),b=typeof m=="string"&&bc.test(m),R=Iv(m,M);m=R.to;let k=Ey(m,{relative:a}),U=ir(),D=null;if(f){let ee=eh(f,[],U.mask?U.mask.pathname:"/",!0);M!=="/"&&(ee.pathname=ee.pathname==="/"?M:xi([M,ee.pathname])),D=y.createHref(ee)}let[O,P,T]=iS(s,E),I=hS(m,{replace:u,mask:f,state:d,target:h,preventScrollReset:g,relative:a,viewTransition:_,defaultShouldRevalidate:x,useTransitions:A});function H(ee){e&&e(ee),ee.defaultPrevented||I(ee)}let X=!(R.isExternal||l),ie=(X?D:void 0)||R.absoluteURL||k;wv(ie);let Y=j.createElement("a",{...E,...T,href:ie,onClick:X?H:e,ref:lS(w,P),target:h,"data-discover":!b&&t==="render"?"true":void 0});return O&&!b?j.createElement(j.Fragment,null,Y,j.createElement(rS,{page:k})):Y});fs.displayName="Link";var of=j.forwardRef(function({"aria-current":e="page",caseSensitive:t=!1,className:s="",end:a=!1,style:l,to:u,viewTransition:f,children:d,...h},m){let g=_o(u,{relative:h.relative}),_=ir(),x=j.useContext(Cc),{navigator:E,basename:w}=j.useContext(oi),M=x!=null&&_S(g)&&f===!0,y=E.encodeLocation?E.encodeLocation(g).pathname:g.pathname,A=_.pathname,b=x&&x.navigation&&x.navigation.location?x.navigation.location.pathname:null;t||(A=A.toLowerCase(),b=b?b.toLowerCase():null,y=y.toLowerCase()),b&&w&&(b=tr(b,w)||b);const R=y!=="/"&&y.endsWith("/")?y.length-1:y.length;let k=A===y||!a&&A.startsWith(y)&&A.charAt(R)==="/",U=b!=null&&(b===y||!a&&b.startsWith(y)&&b.charAt(y.length)==="/"),D={isActive:k,isPending:U,isTransitioning:M},O=k?e:void 0,P;typeof s=="function"?P=s(D):P=[s,k?"active":null,U?"pending":null,M?"transitioning":null].filter(Boolean).join(" ");let T=typeof l=="function"?l(D):l;return j.createElement(fs,{...h,"aria-current":O,className:P,ref:m,style:T,to:u,viewTransition:f},typeof d=="function"?d(D):d)});of.displayName="NavLink";var dS=j.forwardRef(({discover:r="render",fetcherKey:e,navigate:t,reloadDocument:s,replace:a,state:l,method:u=lc,action:f,onSubmit:d,relative:h,preventScrollReset:m,viewTransition:g,defaultShouldRevalidate:_,...x},E)=>{let{useTransitions:w}=j.useContext(oi),M=gS(),y=vS(f,{relative:h}),A=u.toLowerCase()==="get"?"get":"post",b=typeof f=="string"&&bc.test(f),R=k=>{if(d&&d(k),k.defaultPrevented)return;k.preventDefault();let U=k.nativeEvent.submitter,D=(U==null?void 0:U.getAttribute("formmethod"))||u,O=()=>M(U||k.currentTarget,{fetcherKey:e,method:D,navigate:t,replace:a,state:l,relative:h,preventScrollReset:m,viewTransition:g,defaultShouldRevalidate:_});w&&t!==!1?j.startTransition(()=>O()):O()};return j.createElement("form",{ref:E,method:A,action:y,onSubmit:s?d:R,...x,"data-discover":!b&&r==="render"?"true":void 0})});dS.displayName="Form";function fS(r){return`${r} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Wv(r){let e=j.useContext(xa);return Gt(e,fS(r)),e}function hS(r,{target:e,replace:t,mask:s,state:a,preventScrollReset:l,relative:u,viewTransition:f,defaultShouldRevalidate:d,useTransitions:h}={}){let m=Rc(),g=ir(),_=_o(r,{relative:u});return j.useCallback(x=>{if(Wy(x,e)){x.preventDefault();let E=t!==void 0?t:la(g)===la(_),w=()=>m(r,{replace:E,mask:s,state:a,preventScrollReset:l,relative:u,viewTransition:f,defaultShouldRevalidate:d});h?j.startTransition(()=>w()):w()}},[g,m,_,t,s,a,e,r,l,u,f,d,h])}var pS=0,mS=()=>`__${String(++pS)}__`;function gS(){let{router:r}=Wv("useSubmit"),{basename:e}=j.useContext(oi),t=Uy(),s=r.fetch,a=r.navigate;return j.useCallback(async(l,u={})=>{let{action:f,method:d,encType:h,formData:m,body:g}=qy(l,e);if(u.navigate===!1){let _=u.fetcherKey||mS();await s(_,t,u.action||f,{defaultShouldRevalidate:u.defaultShouldRevalidate,preventScrollReset:u.preventScrollReset,formData:m,body:g,formMethod:u.method||d,formEncType:u.encType||h,flushSync:u.flushSync})}else await a(u.action||f,{defaultShouldRevalidate:u.defaultShouldRevalidate,preventScrollReset:u.preventScrollReset,formData:m,body:g,formMethod:u.method||d,formEncType:u.encType||h,replace:u.replace,state:u.state,fromRouteId:t,flushSync:u.flushSync,viewTransition:u.viewTransition})},[s,a,e,t])}function vS(r,{relative:e}={}){let{basename:t}=j.useContext(oi),s=j.useContext(Di);Gt(s,"useFormAction must be used inside a RouteContext");let[a]=s.matches.slice(-1),l={..._o(r||".",{relative:e})},u=ir();if(r==null){l.search=u.search;let d=new URLSearchParams(l.search),h=d.getAll("index");if(h.some(g=>g==="")){d.delete("index"),h.filter(_=>_).forEach(_=>d.append("index",_));let g=d.toString();l.search=g?`?${g}`:""}}(!r||r===".")&&a.route.index&&(l.search=l.search?l.search.replace(/^\?/,"?index&"):"?index"),t!=="/"&&(l.pathname=l.pathname==="/"?t:xi([t,l.pathname]));let f=la(l);return wv(f),f}function _S(r,{relative:e}={}){let t=j.useContext(Ov);Gt(t!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:s}=Wv("useViewTransitionState"),a=_o(r,{relative:e});if(!t.isTransitioning)return!1;let l=tr(t.currentLocation.pathname,s)||t.currentLocation.pathname,u=tr(t.nextLocation.pathname,s)||t.nextLocation.pathname;return _c(a.pathname,u)!=null||_c(a.pathname,l)!=null}const Xv="/api";function xS(){return localStorage.getItem("ember_token")}async function at(r,e={}){const t=xS(),s={"Content-Type":"application/json",...e.headers||{}};t&&(s.Authorization=`Bearer ${t}`);const a=await fetch(`${Xv}${r}`,{...e,headers:s}),l=await a.json().catch(()=>({}));if(!a.ok){const u=new Error(l.message||`Request failed (${a.status})`);throw u.status=a.status,u.data=l,u}return l}function oh(r){const e=new EventSource(`${Xv}/orders/stream`);return["order_created","order_updated","payment_updated","table_updated"].forEach(s=>{e.addEventListener(s,a=>{try{r(s,JSON.parse(a.data))}catch{}})}),()=>e.close()}function Dt(r){return`₹${Number(r||0).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})}`}const $v=j.createContext(null),wn={TOKEN:"ember_token",USER:"ember_user",TABLE:"ember_active_table",CART:"ember_cart",ORDERS:"ember_tracked_orders"};function yS({children:r}){const[e,t]=j.useState(()=>{try{const H=localStorage.getItem(wn.USER);return H?JSON.parse(H):null}catch{return null}}),[s,a]=j.useState(()=>{try{const H=localStorage.getItem(wn.TABLE);return H?JSON.parse(H):null}catch{return null}}),[l,u]=j.useState(()=>{try{const H=localStorage.getItem(wn.CART);return H?JSON.parse(H):[]}catch{return[]}}),[f,d]=j.useState(()=>{try{const H=localStorage.getItem(wn.ORDERS);return H?JSON.parse(H):["ORD-1004","ORD-1001"]}catch{return[]}}),[h,m]=j.useState(!1),[g,_]=j.useState(!1),[x,E]=j.useState([]),w=j.useCallback((H,X="info")=>{const ie=Date.now()+Math.random();E(Y=>[...Y,{id:ie,message:H,type:X}]),setTimeout(()=>{E(Y=>Y.filter(ee=>ee.id!==ie))},3600)},[]);j.useEffect(()=>{localStorage.getItem(wn.TOKEN)&&at("/auth/me").then(X=>{t(X.user),localStorage.setItem(wn.USER,JSON.stringify(X.user))}).catch(()=>{localStorage.removeItem(wn.TOKEN),localStorage.removeItem(wn.USER),t(null)})},[]),j.useEffect(()=>{localStorage.setItem(wn.CART,JSON.stringify(l))},[l]),j.useEffect(()=>{s?localStorage.setItem(wn.TABLE,JSON.stringify(s)):localStorage.removeItem(wn.TABLE)},[s]),j.useEffect(()=>{localStorage.setItem(wn.ORDERS,JSON.stringify(f))},[f]);const M=(H,X)=>{localStorage.setItem(wn.TOKEN,H),localStorage.setItem(wn.USER,JSON.stringify(X)),t(X)},y=()=>{localStorage.removeItem(wn.TOKEN),localStorage.removeItem(wn.USER),t(null),w("Signed out successfully")},A=async H=>{const X=await at(`/tables/qr/${encodeURIComponent(H)}`);return a(X.table),w(`Table ${X.table.table_number} (${X.table.zone}) identified via QR!`,"success"),X},b=(H,X=1)=>{u(ie=>{const Y=ie.findIndex(ee=>ee.id===H.id);if(Y>-1){const ee=[...ie];return ee[Y]={...ee[Y],quantity:ee[Y].quantity+X},ee}return[...ie,{...H,quantity:X}]}),w(`Added ${H.name} to cart`,"success")},R=(H,X)=>{u(ie=>ie.map(Y=>Y.id===H?{...Y,quantity:Y.quantity+X}:Y).filter(Y=>Y.quantity>0))},k=H=>{u(X=>X.filter(ie=>ie.id!==H))},U=()=>u([]),D=H=>{d(X=>X.includes(H)?X:[H,...X].slice(0,20))},O=l.reduce((H,X)=>H+Number(X.price)*X.quantity,0),P=Number((O*.05).toFixed(2)),T=Number((O+P).toFixed(2)),I=l.reduce((H,X)=>H+X.quantity,0);return p.jsx($v.Provider,{value:{user:e,loginSession:M,logoutSession:y,activeTable:s,setActiveTable:a,identifyTableByToken:A,cart:l,addToCart:b,updateCartQty:R,removeFromCart:k,clearCart:U,cartSubtotal:O,cartTax:P,cartTotal:T,cartCount:I,cartOpen:h,setCartOpen:m,qrModalOpen:g,setQrModalOpen:_,trackedOrderNumbers:f,rememberOrderNumber:D,notify:w,toasts:x},children:r})}function li(){const r=j.useContext($v);if(!r)throw new Error("useApp must be used inside AppProvider");return r}/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SS=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),qv=(...r)=>r.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var MS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ES=j.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:a="",children:l,iconNode:u,...f},d)=>j.createElement("svg",{ref:d,...MS,width:e,height:e,stroke:r,strokeWidth:s?Number(t)*24/Number(e):t,className:qv("lucide",a),...f},[...u.map(([h,m])=>j.createElement(h,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut=(r,e)=>{const t=j.forwardRef(({className:s,...a},l)=>j.createElement(ES,{ref:l,iconNode:e,className:qv(`lucide-${SS(r)}`,s),...a}));return t.displayName=`${r}`,t};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wS=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Yv=ut("ArrowRight",wS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TS=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M6 12h.01M18 12h.01",key:"113zkx"}]],Kv=ut("Banknote",TS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bS=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}]],CS=ut("BellRing",bS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RS=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],AS=ut("Bell",RS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PS=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],NS=ut("ChartColumn",PS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LS=[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]],Nc=ut("ChefHat",LS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ir=ut("CircleCheck",DS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],Qv=ut("CircleX",IS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const US=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],FS=ut("ClipboardList",US);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OS=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],xo=ut("Clock",OS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kS=[["path",{d:"M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z",key:"1pvr1r"}],["path",{d:"M20 16a8 8 0 1 0-16 0",key:"1pa543"}],["path",{d:"M12 4v4",key:"1bq03y"}],["path",{d:"M10 4h4",key:"1xpv9s"}]],lh=ut("ConciergeBell",kS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zS=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],Zv=ut("CreditCard",zS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BS=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],dg=ut("Download",BS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],lf=ut("Flame",jS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],VS=ut("Leaf",HS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GS=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],ch=ut("Lock",GS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WS=[["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}],["polyline",{points:"10 17 15 12 10 7",key:"1ail0h"}],["line",{x1:"15",x2:"3",y1:"12",y2:"12",key:"v6grx8"}]],Jv=ut("LogIn",WS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]],$S=ut("LogOut",XS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],YS=ut("MapPin",qS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]],QS=ut("Menu",KS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M8 12a2 2 0 0 0 2-2V8H8",key:"1jfesj"}],["path",{d:"M14 12a2 2 0 0 0 2-2V8h-2",key:"1dq9mh"}]],JS=ut("MessageSquareQuote",ZS);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e1=[["path",{d:"M5 12h14",key:"1ays0h"}]],e0=ut("Minus",e1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}]],n1=ut("PenLine",t1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Dr=ut("Plus",i1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],s1=ut("Printer",r1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a1=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]],ua=ut("QrCode",a1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o1=[["path",{d:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",key:"q3az6g"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",key:"1h4pet"}],["path",{d:"M12 17.5v-11",key:"1jc1ny"}]],t0=ut("Receipt",o1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l1=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],po=ut("RefreshCw",l1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c1=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]],u1=ut("ScanLine",c1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],n0=ut("Search",d1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f1=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],h1=ut("Send",f1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],uh=ut("ShieldCheck",p1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m1=[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]],xc=ut("ShoppingBag",m1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],v1=ut("Smartphone",g1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _1=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],fg=ut("Sparkles",_1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x1=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Lc=ut("Star",x1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y1=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],co=ut("Trash2",y1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],M1=ut("UserPlus",S1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E1=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],w1=ut("User",E1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]],dh=ut("Users",T1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b1=[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",key:"n7qcjb"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",key:"d0u48b"}],["path",{d:"m2.1 21.8 6.4-6.3",key:"yn04lh"}],["path",{d:"m19 5-7 7",key:"194lzd"}]],C1=ut("UtensilsCrossed",b1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R1=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]],A1=ut("Utensils",R1);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ya=ut("X",P1);function N1(){const{user:r,logoutSession:e,activeTable:t,cartCount:s,setCartOpen:a,setQrModalOpen:l}=li(),[u,f]=j.useState(!1),d=Rc(),h=[{to:"/",label:"Menu",icon:C1},{to:"/orders",label:"Track Orders",icon:xo},{to:"/reviews",label:"Reviews",icon:Lc},{to:"/kitchen",label:"Kitchen",icon:Nc},{to:"/waiter",label:"Waiter",icon:lh},{to:"/admin",label:"Admin",icon:uh}];return p.jsxs("header",{className:"navbar no-print",children:[p.jsxs("div",{className:"container navbar-inner",children:[p.jsxs(fs,{to:"/",className:"brand-logo",children:[p.jsx("div",{className:"brand-icon-3d",children:p.jsx(ua,{size:22,strokeWidth:2.3})}),p.jsxs("div",{children:[p.jsxs("div",{style:{fontWeight:700,fontSize:"1.05rem",lineHeight:1.1},children:["Ember ",p.jsx("span",{className:"text-gradient",children:"& Gold"})]}),p.jsx("div",{style:{fontSize:"0.72rem",color:"var(--text-muted)"},children:"Smart QR Dining OS"})]})]}),p.jsx("nav",{className:"nav-links",children:h.map(({to:m,label:g,icon:_})=>p.jsxs(of,{to:m,end:m==="/",className:({isActive:x})=>`nav-link ${x?"active":""}`,children:[p.jsx(_,{size:16}),g]},m))}),p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>l(!0),title:"Scan or switch restaurant table QR",children:[p.jsx(ua,{size:16}),p.jsx("span",{children:t?`Table ${t.table_number}`:"Scan Table QR"})]}),p.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>a(!0),"aria-label":"Open Cart",children:[p.jsx(xc,{size:16}),p.jsx("span",{children:"Cart"}),s>0&&p.jsx("span",{style:{background:"#150d08",color:"#ffd166",borderRadius:99,padding:"1px 7px",fontSize:"0.75rem",fontWeight:700},children:s})]}),r?p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[p.jsxs("span",{className:"badge badge-gold",style:{display:"inline-flex"},children:[r.role,": ",r.name.split(" ")[0]]}),p.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:()=>{e(),d("/")},title:"Logout",children:p.jsx($S,{size:15})})]}):p.jsxs(fs,{to:"/login",className:"btn btn-ghost btn-sm",children:[p.jsx(Jv,{size:15}),p.jsx("span",{children:"Login"})]}),p.jsx("button",{type:"button",className:"btn btn-ghost btn-sm mobile-menu-btn",onClick:()=>f(m=>!m),"aria-label":"Toggle Menu",children:u?p.jsx(ya,{size:18}):p.jsx(QS,{size:18})})]})]}),u&&p.jsx("div",{style:{padding:"12px 20px 18px",borderTop:"1px solid var(--border-gold)",background:"rgba(14, 10, 7, 0.96)",display:"flex",flexWrap:"wrap",gap:8},children:h.map(({to:m,label:g,icon:_})=>p.jsxs(of,{to:m,end:m==="/",onClick:()=>f(!1),className:({isActive:x})=>`nav-link ${x?"active":""}`,children:[p.jsx(_,{size:16}),g]},m))})]})}function L1(){const{qrModalOpen:r,setQrModalOpen:e,identifyTableByToken:t,activeTable:s,notify:a}=li(),[l,u]=j.useState([]),[f,d]=j.useState(""),[h,m]=j.useState(!1);if(j.useEffect(()=>{r&&at("/tables").then(_=>u(_.tables||[])).catch(()=>{})},[r]),!r)return null;const g=async _=>{if(_.trim()){m(!0);try{await t(_.trim()),e(!1)}catch(x){a(x.message||"Invalid table QR token","error")}finally{m(!1)}}};return p.jsx("div",{className:"modal-backdrop",onClick:()=>e(!1),children:p.jsxs("div",{className:"modal-box",onClick:_=>_.stopPropagation(),style:{maxWidth:780},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[p.jsxs("div",{children:[p.jsxs("h2",{style:{fontSize:"1.5rem"},children:["Scan Table ",p.jsx("span",{className:"text-gradient",children:"QR Code"})]}),p.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem"},children:"Enter a table QR token or tap any live table QR card below to auto-identify your dining table."})]}),p.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:()=>e(!1),children:p.jsx(ya,{size:18})})]}),p.jsxs("form",{onSubmit:_=>{_.preventDefault(),g(f)},style:{display:"flex",gap:10,marginBottom:22},children:[p.jsx("input",{className:"input",placeholder:"Paste QR token e.g. QR-T01-EMBER",value:f,onChange:_=>d(_.target.value)}),p.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:h,children:[p.jsx(u1,{size:17}),h?"Scanning...":"Identify Table"]})]}),p.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(165px, 1fr))",gap:14},children:l.map(_=>{const x=(s==null?void 0:s.id)===_.id;return p.jsxs("div",{className:"card-3d",style:{padding:12,cursor:"pointer",borderColor:x?"var(--accent-gold)":void 0,textAlign:"center"},onClick:()=>_.qr_token&&g(_.qr_token),children:[_.qr_image_data?p.jsx("img",{src:_.qr_image_data,alt:`QR ${_.table_number}`,style:{width:"100%",maxWidth:124,borderRadius:10,margin:"0 auto 8px",display:"block",border:"2px solid rgba(245,176,65,0.4)"}}):p.jsx(ua,{size:72,style:{margin:"12px auto"}}),p.jsxs("div",{style:{fontWeight:700,fontSize:"1rem",color:"var(--accent-amber)"},children:["Table ",_.table_number]}),p.jsxs("div",{style:{fontSize:"0.76rem",color:"var(--text-muted)",display:"flex",justifyContent:"center",gap:8,marginTop:4},children:[p.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:3},children:[p.jsx(YS,{size:12})," ",_.zone]}),p.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:3},children:[p.jsx(dh,{size:12})," ",_.capacity]})]}),p.jsx("div",{style:{marginTop:8},children:p.jsx("span",{className:`badge ${x?"badge-gold":"badge-orange"}`,children:x?"Active Table":"Tap to Scan"})})]},_.id)})})]})})}function D1({onProceedCheckout:r}){const{cart:e,cartOpen:t,setCartOpen:s,updateCartQty:a,removeFromCart:l,cartSubtotal:u,cartTax:f,cartTotal:d,activeTable:h,setQrModalOpen:m}=li(),[g,_]=j.useState("");return t?p.jsx("div",{className:"drawer-backdrop",onClick:()=>s(!1),children:p.jsxs("aside",{className:"drawer-panel",onClick:x=>x.stopPropagation(),children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[p.jsx(xc,{size:20,color:"#ffd166"}),p.jsx("h2",{style:{fontSize:"1.35rem"},children:"Your Table Cart"})]}),p.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:()=>s(!1),children:p.jsx(ya,{size:18})})]}),p.jsxs("div",{className:"glass-panel",style:{padding:"10px 14px",marginBottom:16,display:"flex",justifyContent:"space-between",alignItems:"center"},children:[p.jsxs("div",{children:[p.jsx("div",{style:{fontSize:"0.74rem",color:"var(--text-muted)"},children:"DINING TABLE"}),p.jsx("div",{style:{fontWeight:700,color:"var(--accent-amber)"},children:h?`Table ${h.table_number} (${h.zone})`:"No table selected"})]}),p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>m(!0),children:[p.jsx(ua,{size:14})," ",h?"Switch":"Select"]})]}),e.length===0?p.jsx("div",{style:{flex:1,display:"grid",placeItems:"center",textAlign:"center",color:"var(--text-muted)"},children:p.jsxs("div",{children:[p.jsx(xc,{size:44,style:{opacity:.4,marginBottom:10}}),p.jsx("p",{children:"Your plate is empty."}),p.jsx("p",{style:{fontSize:"0.85rem",marginTop:4},children:"Add signature dishes from our menu to begin ordering."})]})}):p.jsxs(p.Fragment,{children:[p.jsx("div",{style:{flex:1,display:"flex",flexDirection:"column",gap:12,overflowY:"auto"},children:e.map(x=>p.jsxs("div",{style:{display:"flex",gap:12,padding:12,borderRadius:12,background:"rgba(255,255,255,0.03)",border:"1px solid var(--border-soft)"},children:[p.jsx("img",{src:x.image_url,alt:x.name,style:{width:62,height:62,borderRadius:10,objectFit:"cover",flexShrink:0}}),p.jsxs("div",{style:{flex:1,minWidth:0},children:[p.jsx("div",{style:{fontWeight:600,fontSize:"0.94rem"},children:x.name}),p.jsxs("div",{style:{color:"var(--accent-gold)",fontSize:"0.85rem",fontWeight:600},children:[Dt(x.price)," × ",x.quantity," = ",Dt(x.price*x.quantity)]}),p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginTop:8},children:[p.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",style:{padding:"4px 8px"},onClick:()=>a(x.id,-1),children:p.jsx(e0,{size:14})}),p.jsx("span",{style:{fontWeight:700,minWidth:20,textAlign:"center"},children:x.quantity}),p.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",style:{padding:"4px 8px"},onClick:()=>a(x.id,1),children:p.jsx(Dr,{size:14})}),p.jsx("button",{type:"button",className:"btn btn-danger btn-sm",style:{padding:"4px 8px",marginLeft:"auto"},onClick:()=>l(x.id),children:p.jsx(co,{size:14})})]})]})]},x.id))}),p.jsxs("div",{style:{marginTop:14},children:[p.jsx("label",{className:"input-label",children:"Chef Instructions / Allergies (optional)"}),p.jsx("textarea",{className:"textarea",rows:2,placeholder:"Less spicy, extra garlic dip, serve starters first...",value:g,onChange:x=>_(x.target.value)})]}),p.jsxs("div",{style:{marginTop:16,paddingTop:14,borderTop:"1px solid var(--border-gold)",display:"flex",flexDirection:"column",gap:6},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",color:"var(--text-muted)"},children:[p.jsx("span",{children:"Subtotal"}),p.jsx("span",{children:Dt(u)})]}),p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",color:"var(--text-muted)"},children:[p.jsx("span",{children:"GST & Culinary Tax (5%)"}),p.jsx("span",{children:Dt(f)})]}),p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"1.15rem",fontWeight:700,color:"var(--accent-amber)",marginTop:4},children:[p.jsx("span",{children:"Total Bill"}),p.jsx("span",{children:Dt(d)})]}),p.jsxs("button",{type:"button",className:"btn btn-primary",style:{width:"100%",marginTop:12},onClick:()=>{s(!1),r(g)},children:[p.jsx("span",{children:"Proceed to Checkout & Pay"}),p.jsx(Yv,{size:17})]})]})]})]})}):null}var I1=Object.defineProperty,yc=Object.getOwnPropertySymbols,i0=Object.prototype.hasOwnProperty,r0=Object.prototype.propertyIsEnumerable,hg=(r,e,t)=>e in r?I1(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t,cf=(r,e)=>{for(var t in e||(e={}))i0.call(e,t)&&hg(r,t,e[t]);if(yc)for(var t of yc(e))r0.call(e,t)&&hg(r,t,e[t]);return r},uf=(r,e)=>{var t={};for(var s in r)i0.call(r,s)&&e.indexOf(s)<0&&(t[s]=r[s]);if(r!=null&&yc)for(var s of yc(r))e.indexOf(s)<0&&r0.call(r,s)&&(t[s]=r[s]);return t};/**
 * @license QR Code generator library (TypeScript)
 * Copyright (c) Project Nayuki.
 * SPDX-License-Identifier: MIT
 */var hs;(r=>{const e=class _t{constructor(d,h,m,g){if(this.version=d,this.errorCorrectionLevel=h,this.modules=[],this.isFunction=[],d<_t.MIN_VERSION||d>_t.MAX_VERSION)throw new RangeError("Version value out of range");if(g<-1||g>7)throw new RangeError("Mask value out of range");this.size=d*4+17;let _=[];for(let E=0;E<this.size;E++)_.push(!1);for(let E=0;E<this.size;E++)this.modules.push(_.slice()),this.isFunction.push(_.slice());this.drawFunctionPatterns();const x=this.addEccAndInterleave(m);if(this.drawCodewords(x),g==-1){let E=1e9;for(let w=0;w<8;w++){this.applyMask(w),this.drawFormatBits(w);const M=this.getPenaltyScore();M<E&&(g=w,E=M),this.applyMask(w)}}a(0<=g&&g<=7),this.mask=g,this.applyMask(g),this.drawFormatBits(g),this.isFunction=[]}static encodeText(d,h){const m=r.QrSegment.makeSegments(d);return _t.encodeSegments(m,h)}static encodeBinary(d,h){const m=r.QrSegment.makeBytes(d);return _t.encodeSegments([m],h)}static encodeSegments(d,h,m=1,g=40,_=-1,x=!0){if(!(_t.MIN_VERSION<=m&&m<=g&&g<=_t.MAX_VERSION)||_<-1||_>7)throw new RangeError("Invalid value");let E,w;for(E=m;;E++){const b=_t.getNumDataCodewords(E,h)*8,R=u.getTotalBits(d,E);if(R<=b){w=R;break}if(E>=g)throw new RangeError("Data too long")}for(const b of[_t.Ecc.MEDIUM,_t.Ecc.QUARTILE,_t.Ecc.HIGH])x&&w<=_t.getNumDataCodewords(E,b)*8&&(h=b);let M=[];for(const b of d){t(b.mode.modeBits,4,M),t(b.numChars,b.mode.numCharCountBits(E),M);for(const R of b.getData())M.push(R)}a(M.length==w);const y=_t.getNumDataCodewords(E,h)*8;a(M.length<=y),t(0,Math.min(4,y-M.length),M),t(0,(8-M.length%8)%8,M),a(M.length%8==0);for(let b=236;M.length<y;b^=253)t(b,8,M);let A=[];for(;A.length*8<M.length;)A.push(0);return M.forEach((b,R)=>A[R>>>3]|=b<<7-(R&7)),new _t(E,h,A,_)}getModule(d,h){return 0<=d&&d<this.size&&0<=h&&h<this.size&&this.modules[h][d]}getModules(){return this.modules}drawFunctionPatterns(){for(let m=0;m<this.size;m++)this.setFunctionModule(6,m,m%2==0),this.setFunctionModule(m,6,m%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const d=this.getAlignmentPatternPositions(),h=d.length;for(let m=0;m<h;m++)for(let g=0;g<h;g++)m==0&&g==0||m==0&&g==h-1||m==h-1&&g==0||this.drawAlignmentPattern(d[m],d[g]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(d){const h=this.errorCorrectionLevel.formatBits<<3|d;let m=h;for(let _=0;_<10;_++)m=m<<1^(m>>>9)*1335;const g=(h<<10|m)^21522;a(g>>>15==0);for(let _=0;_<=5;_++)this.setFunctionModule(8,_,s(g,_));this.setFunctionModule(8,7,s(g,6)),this.setFunctionModule(8,8,s(g,7)),this.setFunctionModule(7,8,s(g,8));for(let _=9;_<15;_++)this.setFunctionModule(14-_,8,s(g,_));for(let _=0;_<8;_++)this.setFunctionModule(this.size-1-_,8,s(g,_));for(let _=8;_<15;_++)this.setFunctionModule(8,this.size-15+_,s(g,_));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let d=this.version;for(let m=0;m<12;m++)d=d<<1^(d>>>11)*7973;const h=this.version<<12|d;a(h>>>18==0);for(let m=0;m<18;m++){const g=s(h,m),_=this.size-11+m%3,x=Math.floor(m/3);this.setFunctionModule(_,x,g),this.setFunctionModule(x,_,g)}}drawFinderPattern(d,h){for(let m=-4;m<=4;m++)for(let g=-4;g<=4;g++){const _=Math.max(Math.abs(g),Math.abs(m)),x=d+g,E=h+m;0<=x&&x<this.size&&0<=E&&E<this.size&&this.setFunctionModule(x,E,_!=2&&_!=4)}}drawAlignmentPattern(d,h){for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++)this.setFunctionModule(d+g,h+m,Math.max(Math.abs(g),Math.abs(m))!=1)}setFunctionModule(d,h,m){this.modules[h][d]=m,this.isFunction[h][d]=!0}addEccAndInterleave(d){const h=this.version,m=this.errorCorrectionLevel;if(d.length!=_t.getNumDataCodewords(h,m))throw new RangeError("Invalid argument");const g=_t.NUM_ERROR_CORRECTION_BLOCKS[m.ordinal][h],_=_t.ECC_CODEWORDS_PER_BLOCK[m.ordinal][h],x=Math.floor(_t.getNumRawDataModules(h)/8),E=g-x%g,w=Math.floor(x/g);let M=[];const y=_t.reedSolomonComputeDivisor(_);for(let b=0,R=0;b<g;b++){let k=d.slice(R,R+w-_+(b<E?0:1));R+=k.length;const U=_t.reedSolomonComputeRemainder(k,y);b<E&&k.push(0),M.push(k.concat(U))}let A=[];for(let b=0;b<M[0].length;b++)M.forEach((R,k)=>{(b!=w-_||k>=E)&&A.push(R[b])});return a(A.length==x),A}drawCodewords(d){if(d.length!=Math.floor(_t.getNumRawDataModules(this.version)/8))throw new RangeError("Invalid argument");let h=0;for(let m=this.size-1;m>=1;m-=2){m==6&&(m=5);for(let g=0;g<this.size;g++)for(let _=0;_<2;_++){const x=m-_,w=(m+1&2)==0?this.size-1-g:g;!this.isFunction[w][x]&&h<d.length*8&&(this.modules[w][x]=s(d[h>>>3],7-(h&7)),h++)}}a(h==d.length*8)}applyMask(d){if(d<0||d>7)throw new RangeError("Mask value out of range");for(let h=0;h<this.size;h++)for(let m=0;m<this.size;m++){let g;switch(d){case 0:g=(m+h)%2==0;break;case 1:g=h%2==0;break;case 2:g=m%3==0;break;case 3:g=(m+h)%3==0;break;case 4:g=(Math.floor(m/3)+Math.floor(h/2))%2==0;break;case 5:g=m*h%2+m*h%3==0;break;case 6:g=(m*h%2+m*h%3)%2==0;break;case 7:g=((m+h)%2+m*h%3)%2==0;break;default:throw new Error("Unreachable")}!this.isFunction[h][m]&&g&&(this.modules[h][m]=!this.modules[h][m])}}getPenaltyScore(){let d=0;for(let _=0;_<this.size;_++){let x=!1,E=0,w=[0,0,0,0,0,0,0];for(let M=0;M<this.size;M++)this.modules[_][M]==x?(E++,E==5?d+=_t.PENALTY_N1:E>5&&d++):(this.finderPenaltyAddHistory(E,w),x||(d+=this.finderPenaltyCountPatterns(w)*_t.PENALTY_N3),x=this.modules[_][M],E=1);d+=this.finderPenaltyTerminateAndCount(x,E,w)*_t.PENALTY_N3}for(let _=0;_<this.size;_++){let x=!1,E=0,w=[0,0,0,0,0,0,0];for(let M=0;M<this.size;M++)this.modules[M][_]==x?(E++,E==5?d+=_t.PENALTY_N1:E>5&&d++):(this.finderPenaltyAddHistory(E,w),x||(d+=this.finderPenaltyCountPatterns(w)*_t.PENALTY_N3),x=this.modules[M][_],E=1);d+=this.finderPenaltyTerminateAndCount(x,E,w)*_t.PENALTY_N3}for(let _=0;_<this.size-1;_++)for(let x=0;x<this.size-1;x++){const E=this.modules[_][x];E==this.modules[_][x+1]&&E==this.modules[_+1][x]&&E==this.modules[_+1][x+1]&&(d+=_t.PENALTY_N2)}let h=0;for(const _ of this.modules)h=_.reduce((x,E)=>x+(E?1:0),h);const m=this.size*this.size,g=Math.ceil(Math.abs(h*20-m*10)/m)-1;return a(0<=g&&g<=9),d+=g*_t.PENALTY_N4,a(0<=d&&d<=2568888),d}getAlignmentPatternPositions(){if(this.version==1)return[];{const d=Math.floor(this.version/7)+2,h=this.version==32?26:Math.ceil((this.version*4+4)/(d*2-2))*2;let m=[6];for(let g=this.size-7;m.length<d;g-=h)m.splice(1,0,g);return m}}static getNumRawDataModules(d){if(d<_t.MIN_VERSION||d>_t.MAX_VERSION)throw new RangeError("Version number out of range");let h=(16*d+128)*d+64;if(d>=2){const m=Math.floor(d/7)+2;h-=(25*m-10)*m-55,d>=7&&(h-=36)}return a(208<=h&&h<=29648),h}static getNumDataCodewords(d,h){return Math.floor(_t.getNumRawDataModules(d)/8)-_t.ECC_CODEWORDS_PER_BLOCK[h.ordinal][d]*_t.NUM_ERROR_CORRECTION_BLOCKS[h.ordinal][d]}static reedSolomonComputeDivisor(d){if(d<1||d>255)throw new RangeError("Degree out of range");let h=[];for(let g=0;g<d-1;g++)h.push(0);h.push(1);let m=1;for(let g=0;g<d;g++){for(let _=0;_<h.length;_++)h[_]=_t.reedSolomonMultiply(h[_],m),_+1<h.length&&(h[_]^=h[_+1]);m=_t.reedSolomonMultiply(m,2)}return h}static reedSolomonComputeRemainder(d,h){let m=h.map(g=>0);for(const g of d){const _=g^m.shift();m.push(0),h.forEach((x,E)=>m[E]^=_t.reedSolomonMultiply(x,_))}return m}static reedSolomonMultiply(d,h){if(d>>>8||h>>>8)throw new RangeError("Byte out of range");let m=0;for(let g=7;g>=0;g--)m=m<<1^(m>>>7)*285,m^=(h>>>g&1)*d;return a(m>>>8==0),m}finderPenaltyCountPatterns(d){const h=d[1];a(h<=this.size*3);const m=h>0&&d[2]==h&&d[3]==h*3&&d[4]==h&&d[5]==h;return(m&&d[0]>=h*4&&d[6]>=h?1:0)+(m&&d[6]>=h*4&&d[0]>=h?1:0)}finderPenaltyTerminateAndCount(d,h,m){return d&&(this.finderPenaltyAddHistory(h,m),h=0),h+=this.size,this.finderPenaltyAddHistory(h,m),this.finderPenaltyCountPatterns(m)}finderPenaltyAddHistory(d,h){h[0]==0&&(d+=this.size),h.pop(),h.unshift(d)}};e.MIN_VERSION=1,e.MAX_VERSION=40,e.PENALTY_N1=3,e.PENALTY_N2=3,e.PENALTY_N3=40,e.PENALTY_N4=10,e.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],e.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],r.QrCode=e;function t(f,d,h){if(d<0||d>31||f>>>d)throw new RangeError("Value out of range");for(let m=d-1;m>=0;m--)h.push(f>>>m&1)}function s(f,d){return(f>>>d&1)!=0}function a(f){if(!f)throw new Error("Assertion error")}const l=class Kt{constructor(d,h,m){if(this.mode=d,this.numChars=h,this.bitData=m,h<0)throw new RangeError("Invalid argument");this.bitData=m.slice()}static makeBytes(d){let h=[];for(const m of d)t(m,8,h);return new Kt(Kt.Mode.BYTE,d.length,h)}static makeNumeric(d){if(!Kt.isNumeric(d))throw new RangeError("String contains non-numeric characters");let h=[];for(let m=0;m<d.length;){const g=Math.min(d.length-m,3);t(parseInt(d.substring(m,m+g),10),g*3+1,h),m+=g}return new Kt(Kt.Mode.NUMERIC,d.length,h)}static makeAlphanumeric(d){if(!Kt.isAlphanumeric(d))throw new RangeError("String contains unencodable characters in alphanumeric mode");let h=[],m;for(m=0;m+2<=d.length;m+=2){let g=Kt.ALPHANUMERIC_CHARSET.indexOf(d.charAt(m))*45;g+=Kt.ALPHANUMERIC_CHARSET.indexOf(d.charAt(m+1)),t(g,11,h)}return m<d.length&&t(Kt.ALPHANUMERIC_CHARSET.indexOf(d.charAt(m)),6,h),new Kt(Kt.Mode.ALPHANUMERIC,d.length,h)}static makeSegments(d){return d==""?[]:Kt.isNumeric(d)?[Kt.makeNumeric(d)]:Kt.isAlphanumeric(d)?[Kt.makeAlphanumeric(d)]:[Kt.makeBytes(Kt.toUtf8ByteArray(d))]}static makeEci(d){let h=[];if(d<0)throw new RangeError("ECI assignment value out of range");if(d<128)t(d,8,h);else if(d<16384)t(2,2,h),t(d,14,h);else if(d<1e6)t(6,3,h),t(d,21,h);else throw new RangeError("ECI assignment value out of range");return new Kt(Kt.Mode.ECI,0,h)}static isNumeric(d){return Kt.NUMERIC_REGEX.test(d)}static isAlphanumeric(d){return Kt.ALPHANUMERIC_REGEX.test(d)}getData(){return this.bitData.slice()}static getTotalBits(d,h){let m=0;for(const g of d){const _=g.mode.numCharCountBits(h);if(g.numChars>=1<<_)return 1/0;m+=4+_+g.bitData.length}return m}static toUtf8ByteArray(d){d=encodeURI(d);let h=[];for(let m=0;m<d.length;m++)d.charAt(m)!="%"?h.push(d.charCodeAt(m)):(h.push(parseInt(d.substring(m+1,m+3),16)),m+=2);return h}};l.NUMERIC_REGEX=/^[0-9]*$/,l.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,l.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";let u=l;r.QrSegment=l})(hs||(hs={}));(r=>{(e=>{const t=class{constructor(a,l){this.ordinal=a,this.formatBits=l}};t.LOW=new t(0,1),t.MEDIUM=new t(1,0),t.QUARTILE=new t(2,3),t.HIGH=new t(3,2),e.Ecc=t})(r.QrCode||(r.QrCode={}))})(hs||(hs={}));(r=>{(e=>{const t=class{constructor(a,l){this.modeBits=a,this.numBitsCharCount=l}numCharCountBits(a){return this.numBitsCharCount[Math.floor((a+7)/17)]}};t.NUMERIC=new t(1,[10,12,14]),t.ALPHANUMERIC=new t(2,[9,11,13]),t.BYTE=new t(4,[8,16,16]),t.KANJI=new t(8,[8,10,12]),t.ECI=new t(7,[0,0,0]),e.Mode=t})(r.QrSegment||(r.QrSegment={}))})(hs||(hs={}));var ia=hs;/**
 * @license qrcode.react
 * Copyright (c) Paul O'Shannessy
 * SPDX-License-Identifier: ISC
 */var U1={L:ia.QrCode.Ecc.LOW,M:ia.QrCode.Ecc.MEDIUM,Q:ia.QrCode.Ecc.QUARTILE,H:ia.QrCode.Ecc.HIGH},s0=128,a0="L",o0="#FFFFFF",l0="#000000",c0=!1,u0=1,F1=4,O1=0,k1=.1;function d0(r,e=0){const t=[];return r.forEach(function(s,a){let l=null;s.forEach(function(u,f){if(!u&&l!==null){t.push(`M${l+e} ${a+e}h${f-l}v1H${l+e}z`),l=null;return}if(f===s.length-1){if(!u)return;l===null?t.push(`M${f+e},${a+e} h1v1H${f+e}z`):t.push(`M${l+e},${a+e} h${f+1-l}v1H${l+e}z`);return}u&&l===null&&(l=f)})}),t.join("")}function f0(r,e){return r.slice().map((t,s)=>s<e.y||s>=e.y+e.h?t:t.map((a,l)=>l<e.x||l>=e.x+e.w?a:!1))}function z1(r,e,t,s){if(s==null)return null;const a=r.length+t*2,l=Math.floor(e*k1),u=a/e,f=(s.width||l)*u,d=(s.height||l)*u,h=s.x==null?r.length/2-f/2:s.x*u,m=s.y==null?r.length/2-d/2:s.y*u,g=s.opacity==null?1:s.opacity;let _=null;if(s.excavate){let E=Math.floor(h),w=Math.floor(m),M=Math.ceil(f+h-E),y=Math.ceil(d+m-w);_={x:E,y:w,w:M,h:y}}const x=s.crossOrigin;return{x:h,y:m,h:d,w:f,excavation:_,opacity:g,crossOrigin:x}}function B1(r,e){return e!=null?Math.max(Math.floor(e),0):r?F1:O1}function h0({value:r,level:e,minVersion:t,includeMargin:s,marginSize:a,imageSettings:l,size:u,boostLevel:f}){let d=nn.useMemo(()=>{const E=(Array.isArray(r)?r:[r]).reduce((w,M)=>(w.push(...ia.QrSegment.makeSegments(M)),w),[]);return ia.QrCode.encodeSegments(E,U1[e],t,void 0,void 0,f)},[r,e,t,f]);const{cells:h,margin:m,numCells:g,calculatedImageSettings:_}=nn.useMemo(()=>{let x=d.getModules();const E=B1(s,a),w=x.length+E*2,M=z1(x,u,E,l);return{cells:x,margin:E,numCells:w,calculatedImageSettings:M}},[d,u,l,s,a]);return{qrcode:d,margin:m,cells:h,numCells:g,calculatedImageSettings:_}}var j1=(function(){try{new Path2D().addPath(new Path2D)}catch{return!1}return!0})(),H1=nn.forwardRef(function(e,t){const s=e,{value:a,size:l=s0,level:u=a0,bgColor:f=o0,fgColor:d=l0,includeMargin:h=c0,minVersion:m=u0,boostLevel:g,marginSize:_,imageSettings:x}=s,w=uf(s,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","marginSize","imageSettings"]),{style:M}=w,y=uf(w,["style"]),A=x==null?void 0:x.src,b=nn.useRef(null),R=nn.useRef(null),k=nn.useCallback(ie=>{b.current=ie,typeof t=="function"?t(ie):t&&(t.current=ie)},[t]),[U,D]=nn.useState(!1),{margin:O,cells:P,numCells:T,calculatedImageSettings:I}=h0({value:a,level:u,minVersion:m,boostLevel:g,includeMargin:h,marginSize:_,imageSettings:x,size:l});nn.useEffect(()=>{if(b.current!=null){const ie=b.current,Y=ie.getContext("2d");if(!Y)return;let ee=P;const oe=R.current,V=I!=null&&oe!==null&&oe.complete&&oe.naturalHeight!==0&&oe.naturalWidth!==0;V&&I.excavation!=null&&(ee=f0(P,I.excavation));const he=window.devicePixelRatio||1;ie.height=ie.width=l*he;const de=l/T*he;Y.scale(de,de),Y.fillStyle=f,Y.fillRect(0,0,T,T),Y.fillStyle=d,j1?Y.fill(new Path2D(d0(ee,O))):P.forEach(function(B,ce){B.forEach(function(De,se){De&&Y.fillRect(se+O,ce+O,1,1)})}),I&&(Y.globalAlpha=I.opacity),V&&Y.drawImage(oe,I.x+O,I.y+O,I.w,I.h)}}),nn.useEffect(()=>{D(!1)},[A]);const H=cf({height:l,width:l},M);let X=null;return A!=null&&(X=nn.createElement("img",{src:A,key:A,style:{display:"none"},onLoad:()=>{D(!0)},ref:R,crossOrigin:I==null?void 0:I.crossOrigin})),nn.createElement(nn.Fragment,null,nn.createElement("canvas",cf({style:H,height:l,width:l,ref:k,role:"img"},y)),X)});H1.displayName="QRCodeCanvas";var p0=nn.forwardRef(function(e,t){const s=e,{value:a,size:l=s0,level:u=a0,bgColor:f=o0,fgColor:d=l0,includeMargin:h=c0,minVersion:m=u0,boostLevel:g,title:_,marginSize:x,imageSettings:E}=s,w=uf(s,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","title","marginSize","imageSettings"]),{margin:M,cells:y,numCells:A,calculatedImageSettings:b}=h0({value:a,level:u,minVersion:m,boostLevel:g,includeMargin:h,marginSize:x,imageSettings:E,size:l});let R=y,k=null;E!=null&&b!=null&&(b.excavation!=null&&(R=f0(y,b.excavation)),k=nn.createElement("image",{href:E.src,height:b.h,width:b.w,x:b.x+M,y:b.y+M,preserveAspectRatio:"none",opacity:b.opacity,crossOrigin:b.crossOrigin}));const U=d0(R,M);return nn.createElement("svg",cf({height:l,width:l,viewBox:`0 0 ${A} ${A}`,ref:t,role:"img"},w),!!_&&nn.createElement("title",null,_),nn.createElement("path",{fill:f,d:`M0,0 h${A}v${A}H0z`,shapeRendering:"crispEdges"}),nn.createElement("path",{fill:d,d:U,shapeRendering:"crispEdges"}),k)});p0.displayName="QRCodeSVG";function V1({open:r,onClose:e,initialNotes:t="",onOrderPlaced:s}){const{user:a,cart:l,cartSubtotal:u,cartTax:f,cartTotal:d,activeTable:h,clearCart:m,rememberOrderNumber:g,notify:_,setActiveTable:x}=li(),[E,w]=j.useState([]),[M,y]=j.useState((h==null?void 0:h.id)||""),[A,b]=j.useState((a==null?void 0:a.name)||""),[R,k]=j.useState(t),[U,D]=j.useState("upi"),[O,P]=j.useState("diner@okaxis"),[T,I]=j.useState("4242"),[H,X]=j.useState(!1);if(j.useEffect(()=>{k(t)},[t]),j.useEffect(()=>{h!=null&&h.id&&y(h.id)},[h]),j.useEffect(()=>{r&&at("/tables").then(Y=>{var ee;w(Y.tables||[]),!M&&((ee=Y.tables)!=null&&ee.length)&&y(Y.tables[0].id)}).catch(()=>{})},[r]),!r)return null;const ie=async Y=>{if(Y.preventDefault(),!M){_("Please select your dining table first.","error");return}X(!0);try{const ee={table_id:Number(M),customer_name:A.trim()||void 0,special_notes:R.trim()||void 0,payment_method:U,pay_now:U!=="cash",items:l.map(B=>({food_item_id:B.id,quantity:B.quantity}))},V=(await at("/orders",{method:"POST",body:JSON.stringify(ee)})).order,he=await at("/payments/checkout",{method:"POST",body:JSON.stringify({order_id:V.id,payment_method:U})}),de=E.find(B=>Number(B.id)===Number(M));de&&x(de),g(V.order_number),m(),_(`Order ${V.order_number} sent to Kitchen!`,"success"),s(V,he.receipt),e()}catch(ee){_(ee.message||"Failed to place order","error")}finally{X(!1)}};return p.jsx("div",{className:"modal-backdrop",onClick:e,children:p.jsxs("div",{className:"modal-box",onClick:Y=>Y.stopPropagation(),style:{maxWidth:640},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16},children:[p.jsxs("div",{children:[p.jsxs("h2",{style:{fontSize:"1.5rem"},children:["Confirm Order & ",p.jsx("span",{className:"text-gradient",children:"Smart Checkout"})]}),p.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.88rem"},children:"Test Mode Payment Gateway • Instant Kitchen Dispatch"})]}),p.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:e,children:p.jsx(ya,{size:18})})]}),p.jsxs("form",{onSubmit:ie,style:{display:"flex",flexDirection:"column",gap:16},children:[p.jsxs("div",{className:"grid-2",children:[p.jsxs("div",{children:[p.jsx("label",{className:"input-label",children:"Dining Table"}),p.jsxs("select",{className:"select",value:M,onChange:Y=>y(Y.target.value),required:!0,children:[p.jsx("option",{value:"",children:"Select Table..."}),E.map(Y=>p.jsxs("option",{value:Y.id,children:["Table ",Y.table_number," — ",Y.zone," (",Y.capacity," seats)"]},Y.id))]})]}),p.jsxs("div",{children:[p.jsx("label",{className:"input-label",children:"Guest Name"}),p.jsx("input",{className:"input",placeholder:"Enter your name",value:A,onChange:Y=>b(Y.target.value)})]})]}),p.jsxs("div",{children:[p.jsx("label",{className:"input-label",children:"Special Notes for Chef"}),p.jsx("input",{className:"input",placeholder:"Any spice preference or plating request",value:R,onChange:Y=>k(Y.target.value)})]}),p.jsxs("div",{children:[p.jsx("label",{className:"input-label",children:"Select Payment Method (Test Mode)"}),p.jsx("div",{className:"grid-3",style:{gap:10},children:[{id:"upi",label:"UPI Instant",icon:v1,sub:"GPay / PhonePe"},{id:"online",label:"Online / Card",icon:Zv,sub:"SmartPay Test"},{id:"cash",label:"Cash at Table",icon:Kv,sub:"Pay Waiter"}].map(({id:Y,label:ee,icon:oe,sub:V})=>p.jsxs("button",{type:"button",onClick:()=>D(Y),className:"card-3d",style:{padding:12,textAlign:"left",cursor:"pointer",borderColor:U===Y?"var(--accent-gold)":"var(--border-soft)",background:U===Y?"linear-gradient(145deg, rgba(255,107,26,0.22), rgba(245,176,65,0.12))":void 0},children:[p.jsx(oe,{size:18,color:U===Y?"#ffd166":"#b8a38f"}),p.jsx("div",{style:{fontWeight:700,fontSize:"0.9rem",marginTop:6},children:ee}),p.jsx("div",{style:{fontSize:"0.74rem",color:"var(--text-muted)"},children:V})]},Y))})]}),U==="upi"&&p.jsxs("div",{className:"glass-panel",style:{padding:14,display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"},children:[p.jsx("div",{style:{background:"#fff",padding:8,borderRadius:10},children:p.jsx(p0,{value:`upi://pay?pa=embergold@icici&pn=EmberGold&am=${d}`,size:86})}),p.jsxs("div",{style:{flex:1,minWidth:180},children:[p.jsx("div",{style:{fontSize:"0.82rem",color:"var(--accent-amber)",fontWeight:600},children:"TEST MODE UPI COLLECT"}),p.jsx("input",{className:"input",style:{marginTop:6},value:O,onChange:Y=>P(Y.target.value),placeholder:"yourname@upi"})]})]}),U==="online"&&p.jsxs("div",{className:"glass-panel",style:{padding:14},children:[p.jsx("div",{style:{fontSize:"0.8rem",color:"var(--accent-amber)",fontWeight:600,marginBottom:8},children:"SMARTPAY TEST CARD GATEWAY"}),p.jsxs("div",{className:"grid-2",style:{gap:10},children:[p.jsx("input",{className:"input",value:`4111 •••• •••• ${T}`,onChange:Y=>I(Y.target.value.slice(-4))}),p.jsx("input",{className:"input",defaultValue:"12/29  •  CVV 888",readOnly:!0})]})]}),p.jsxs("div",{className:"glass-panel",style:{padding:14,display:"flex",flexDirection:"column",gap:6,fontSize:"0.92rem"},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",color:"var(--text-muted)"},children:[p.jsxs("span",{children:["Items (",l.reduce((Y,ee)=>Y+ee.quantity,0),")"]}),p.jsx("span",{children:Dt(u)})]}),p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",color:"var(--text-muted)"},children:[p.jsx("span",{children:"GST (5%)"}),p.jsx("span",{children:Dt(f)})]}),p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontWeight:700,fontSize:"1.15rem",color:"var(--accent-amber)",borderTop:"1px solid var(--border-soft)",paddingTop:8},children:[p.jsx("span",{children:"Total Payable"}),p.jsx("span",{children:Dt(d)})]})]}),p.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:H,style:{width:"100%"},children:[p.jsx(uh,{size:18}),p.jsx("span",{children:H?"Processing Order...":U==="cash"?`Place Order (${Dt(d)} Cash)`:`Pay ${Dt(d)} & Place Order`}),p.jsx(Ir,{size:17})]})]})]})})}function fh({receipt:r,onClose:e}){if(!r)return null;const{order:t,items:s=[],payment:a}=r;return p.jsx("div",{className:"modal-backdrop",onClick:e,children:p.jsxs("div",{className:"modal-box",onClick:l=>l.stopPropagation(),style:{maxWidth:540},children:[p.jsxs("div",{className:"no-print",style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[p.jsx("span",{className:"badge badge-gold",children:"Digital Restaurant Receipt"}),p.jsxs("div",{style:{display:"flex",gap:8},children:[p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>window.print(),children:[p.jsx(s1,{size:15})," Print / PDF"]}),p.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:e,children:p.jsx(ya,{size:18})})]})]}),p.jsxs("div",{style:{padding:20,borderRadius:16,background:"rgba(12, 8, 6, 0.9)",border:"1px dashed rgba(245, 176, 65, 0.45)"},children:[p.jsxs("div",{style:{textAlign:"center",borderBottom:"1px solid var(--border-soft)",paddingBottom:14},children:[p.jsx("h2",{style:{fontSize:"1.5rem",color:"var(--accent-amber)"},children:t.restaurant_name||"Ember & Gold Kitchen"}),p.jsx("p",{style:{fontSize:"0.8rem",color:"var(--text-muted)"},children:t.restaurant_address||"42 Saffron Boulevard, Bengaluru"}),p.jsxs("div",{style:{marginTop:10,display:"flex",justifyContent:"center",gap:8,flexWrap:"wrap"},children:[p.jsxs("span",{className:"badge badge-orange",children:["Order #",t.order_number]}),p.jsxs("span",{className:"badge badge-gold",children:["Table ",t.table_number]}),p.jsxs("span",{className:`badge ${t.payment_status==="paid"?"badge-green":"badge-orange"}`,children:[t.payment_status==="paid"?p.jsx(Ir,{size:12}):p.jsx(xo,{size:12}),t.payment_status.toUpperCase()]})]})]}),p.jsx("div",{style:{padding:"14px 0",borderBottom:"1px solid var(--border-soft)"},children:s.map(l=>p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:"0.92rem"},children:[p.jsxs("span",{children:[l.item_name," ",p.jsxs("strong",{style:{color:"var(--accent-amber)"},children:["×",l.quantity]})]}),p.jsx("span",{children:Dt(l.total_price)})]},l.id))}),p.jsxs("div",{style:{paddingTop:12,display:"flex",flexDirection:"column",gap:6,fontSize:"0.92rem"},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",color:"var(--text-muted)"},children:[p.jsx("span",{children:"Subtotal"}),p.jsx("span",{children:Dt(t.subtotal)})]}),p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",color:"var(--text-muted)"},children:[p.jsx("span",{children:"GST (5%)"}),p.jsx("span",{children:Dt(t.tax_amount)})]}),p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontWeight:700,fontSize:"1.15rem",color:"var(--accent-amber)",marginTop:4},children:[p.jsx("span",{children:"Grand Total"}),p.jsx("span",{children:Dt(t.total_amount)})]})]}),a&&p.jsxs("div",{style:{marginTop:14,paddingTop:12,borderTop:"1px solid var(--border-soft)",fontSize:"0.78rem",color:"var(--text-muted)",display:"grid",gap:4},children:[p.jsxs("div",{children:["Receipt No: ",a.receipt_number]}),p.jsxs("div",{children:["Transaction ID: ",a.transaction_id]}),p.jsxs("div",{children:["Method: ",a.payment_method.toUpperCase()," (",a.payment_gateway,")"]})]})]})]})})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hh="172",G1=0,pg=1,W1=2,m0=1,X1=2,Ki=3,Or=0,Vn=1,Qi=2,Ur=0,sa=1,mg=2,gg=3,vg=4,$1=5,ls=100,q1=101,Y1=102,K1=103,Q1=104,Z1=200,J1=201,eM=202,tM=203,df=204,ff=205,nM=206,iM=207,rM=208,sM=209,aM=210,oM=211,lM=212,cM=213,uM=214,hf=0,pf=1,mf=2,da=3,gf=4,vf=5,_f=6,xf=7,g0=0,dM=1,fM=2,Fr=0,hM=1,pM=2,mM=3,gM=4,vM=5,_M=6,xM=7,v0=300,fa=301,ha=302,yf=303,Sf=304,Dc=306,Mf=1e3,us=1001,Ef=1002,yi=1003,yM=1004,Il=1005,Pi=1006,Md=1007,ds=1008,nr=1009,_0=1010,x0=1011,mo=1012,ph=1013,ps=1014,Zi=1015,yo=1016,mh=1017,gh=1018,pa=1020,y0=35902,S0=1021,M0=1022,_i=1023,E0=1024,w0=1025,aa=1026,ma=1027,T0=1028,vh=1029,b0=1030,_h=1031,xh=1033,uc=33776,dc=33777,fc=33778,hc=33779,wf=35840,Tf=35841,bf=35842,Cf=35843,Rf=36196,Af=37492,Pf=37496,Nf=37808,Lf=37809,Df=37810,If=37811,Uf=37812,Ff=37813,Of=37814,kf=37815,zf=37816,Bf=37817,jf=37818,Hf=37819,Vf=37820,Gf=37821,pc=36492,Wf=36494,Xf=36495,C0=36283,$f=36284,qf=36285,Yf=36286,SM=3200,MM=3201,R0=0,EM=1,Lr="",si="srgb",ga="srgb-linear",Sc="linear",It="srgb",Hs=7680,_g=519,wM=512,TM=513,bM=514,A0=515,CM=516,RM=517,AM=518,PM=519,xg=35044,yg="300 es",Ji=2e3,Mc=2001;class Sa{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const a=s.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mc=Math.PI/180,Kf=180/Math.PI;function So(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[s&255]+Tn[s>>8&255]+Tn[s>>16&255]+Tn[s>>24&255]).toLowerCase()}function yt(r,e,t){return Math.max(e,Math.min(t,r))}function NM(r,e){return(r%e+e)%e}function Ed(r,e,t){return(1-t)*r+t*e}function no(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Hn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Mt{constructor(e=0,t=0){Mt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6],this.y=a[1]*t+a[4]*s+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(yt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*a+e.x,this.y=l*a+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,s,a,l,u,f,d,h){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,u,f,d,h)}set(e,t,s,a,l,u,f,d,h){const m=this.elements;return m[0]=e,m[1]=a,m[2]=f,m[3]=t,m[4]=l,m[5]=d,m[6]=s,m[7]=u,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,u=s[0],f=s[3],d=s[6],h=s[1],m=s[4],g=s[7],_=s[2],x=s[5],E=s[8],w=a[0],M=a[3],y=a[6],A=a[1],b=a[4],R=a[7],k=a[2],U=a[5],D=a[8];return l[0]=u*w+f*A+d*k,l[3]=u*M+f*b+d*U,l[6]=u*y+f*R+d*D,l[1]=h*w+m*A+g*k,l[4]=h*M+m*b+g*U,l[7]=h*y+m*R+g*D,l[2]=_*w+x*A+E*k,l[5]=_*M+x*b+E*U,l[8]=_*y+x*R+E*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8];return t*u*m-t*f*h-s*l*m+s*f*d+a*l*h-a*u*d}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8],g=m*u-f*h,_=f*d-m*l,x=h*l-u*d,E=t*g+s*_+a*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=g*w,e[1]=(a*h-m*s)*w,e[2]=(f*s-a*u)*w,e[3]=_*w,e[4]=(m*t-a*d)*w,e[5]=(a*l-f*t)*w,e[6]=x*w,e[7]=(s*d-h*t)*w,e[8]=(u*t-s*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,a,l,u,f){const d=Math.cos(l),h=Math.sin(l);return this.set(s*d,s*h,-s*(d*u+h*f)+u+e,-a*h,a*d,-a*(-h*u+d*f)+f+t,0,0,1),this}scale(e,t){return this.premultiply(wd.makeScale(e,t)),this}rotate(e){return this.premultiply(wd.makeRotation(-e)),this}translate(e,t){return this.premultiply(wd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<9;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wd=new ft;function P0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ec(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function LM(){const r=Ec("canvas");return r.style.display="block",r}const Sg={};function na(r){r in Sg||(Sg[r]=!0,console.warn(r))}function DM(r,e,t){return new Promise(function(s,a){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:a();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function IM(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function UM(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Mg=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eg=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function FM(){const r={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(a,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===It&&(a.r=er(a.r),a.g=er(a.g),a.b=er(a.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===It&&(a.r=oa(a.r),a.g=oa(a.g),a.b=oa(a.b))),a},fromWorkingColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},toWorkingColorSpace:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Lr?Sc:this.spaces[a].transfer},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,u){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[ga]:{primaries:e,whitePoint:s,transfer:Sc,toXYZ:Mg,fromXYZ:Eg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:s,transfer:It,toXYZ:Mg,fromXYZ:Eg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),r}const Pt=FM();function er(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function oa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Vs;class OM{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=Ec("canvas")),Vs.width=e.width,Vs.height=e.height;const s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ec("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const a=s.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=er(l[u]/255)*255;return s.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(er(t[s]/255)*255):t[s]=er(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kM=0;class N0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kM++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,f=a.length;u<f;u++)a[u].isDataTexture?l.push(Td(a[u].image)):l.push(Td(a[u]))}else l=Td(a);s.url=l}return t||(e.images[this.uuid]=s),s}}function Td(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?OM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zM=0;class Gn extends Sa{constructor(e=Gn.DEFAULT_IMAGE,t=Gn.DEFAULT_MAPPING,s=us,a=us,l=Pi,u=ds,f=_i,d=nr,h=Gn.DEFAULT_ANISOTROPY,m=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zM++}),this.uuid=So(),this.name="",this.source=new N0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=d,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==v0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mf:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case Ef:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mf:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case Ef:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=v0;Gn.DEFAULT_ANISOTROPY=1;class Ut{constructor(e=0,t=0,s=0,a=1){Ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,a){return this.x=e,this.y=t,this.z=s,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,a,l;const d=e.elements,h=d[0],m=d[4],g=d[8],_=d[1],x=d[5],E=d[9],w=d[2],M=d[6],y=d[10];if(Math.abs(m-_)<.01&&Math.abs(g-w)<.01&&Math.abs(E-M)<.01){if(Math.abs(m+_)<.1&&Math.abs(g+w)<.1&&Math.abs(E+M)<.1&&Math.abs(h+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(h+1)/2,R=(x+1)/2,k=(y+1)/2,U=(m+_)/4,D=(g+w)/4,O=(E+M)/4;return b>R&&b>k?b<.01?(s=0,a=.707106781,l=.707106781):(s=Math.sqrt(b),a=U/s,l=D/s):R>k?R<.01?(s=.707106781,a=0,l=.707106781):(a=Math.sqrt(R),s=U/a,l=O/a):k<.01?(s=.707106781,a=.707106781,l=0):(l=Math.sqrt(k),s=D/l,a=O/l),this.set(s,a,l,t),this}let A=Math.sqrt((M-E)*(M-E)+(g-w)*(g-w)+(_-m)*(_-m));return Math.abs(A)<.001&&(A=1),this.x=(M-E)/A,this.y=(g-w)/A,this.z=(_-m)/A,this.w=Math.acos((h+x+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class BM extends Sa{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);const a={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new Gn(a,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const u=s.count;for(let f=0;f<u;f++)this.textures[f]=l.clone(),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,a=e.textures.length;s<a;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new N0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ms extends BM{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class L0 extends Gn{constructor(e=null,t=1,s=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=yi,this.minFilter=yi,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jM extends Gn{constructor(e=null,t=1,s=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=yi,this.minFilter=yi,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mo{constructor(e=0,t=0,s=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=a}static slerpFlat(e,t,s,a,l,u,f){let d=s[a+0],h=s[a+1],m=s[a+2],g=s[a+3];const _=l[u+0],x=l[u+1],E=l[u+2],w=l[u+3];if(f===0){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g;return}if(f===1){e[t+0]=_,e[t+1]=x,e[t+2]=E,e[t+3]=w;return}if(g!==w||d!==_||h!==x||m!==E){let M=1-f;const y=d*_+h*x+m*E+g*w,A=y>=0?1:-1,b=1-y*y;if(b>Number.EPSILON){const k=Math.sqrt(b),U=Math.atan2(k,y*A);M=Math.sin(M*U)/k,f=Math.sin(f*U)/k}const R=f*A;if(d=d*M+_*R,h=h*M+x*R,m=m*M+E*R,g=g*M+w*R,M===1-f){const k=1/Math.sqrt(d*d+h*h+m*m+g*g);d*=k,h*=k,m*=k,g*=k}}e[t]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,s,a,l,u){const f=s[a],d=s[a+1],h=s[a+2],m=s[a+3],g=l[u],_=l[u+1],x=l[u+2],E=l[u+3];return e[t]=f*E+m*g+d*x-h*_,e[t+1]=d*E+m*_+h*g-f*x,e[t+2]=h*E+m*x+f*_-d*g,e[t+3]=m*E-f*g-d*_-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,a){return this._x=e,this._y=t,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,a=e._y,l=e._z,u=e._order,f=Math.cos,d=Math.sin,h=f(s/2),m=f(a/2),g=f(l/2),_=d(s/2),x=d(a/2),E=d(l/2);switch(u){case"XYZ":this._x=_*m*g+h*x*E,this._y=h*x*g-_*m*E,this._z=h*m*E+_*x*g,this._w=h*m*g-_*x*E;break;case"YXZ":this._x=_*m*g+h*x*E,this._y=h*x*g-_*m*E,this._z=h*m*E-_*x*g,this._w=h*m*g+_*x*E;break;case"ZXY":this._x=_*m*g-h*x*E,this._y=h*x*g+_*m*E,this._z=h*m*E+_*x*g,this._w=h*m*g-_*x*E;break;case"ZYX":this._x=_*m*g-h*x*E,this._y=h*x*g+_*m*E,this._z=h*m*E-_*x*g,this._w=h*m*g+_*x*E;break;case"YZX":this._x=_*m*g+h*x*E,this._y=h*x*g+_*m*E,this._z=h*m*E-_*x*g,this._w=h*m*g-_*x*E;break;case"XZY":this._x=_*m*g-h*x*E,this._y=h*x*g-_*m*E,this._z=h*m*E+_*x*g,this._w=h*m*g+_*x*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,a=Math.sin(s);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],a=t[4],l=t[8],u=t[1],f=t[5],d=t[9],h=t[2],m=t[6],g=t[10],_=s+f+g;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(m-d)*x,this._y=(l-h)*x,this._z=(u-a)*x}else if(s>f&&s>g){const x=2*Math.sqrt(1+s-f-g);this._w=(m-d)/x,this._x=.25*x,this._y=(a+u)/x,this._z=(l+h)/x}else if(f>g){const x=2*Math.sqrt(1+f-s-g);this._w=(l-h)/x,this._x=(a+u)/x,this._y=.25*x,this._z=(d+m)/x}else{const x=2*Math.sqrt(1+g-s-f);this._w=(u-a)/x,this._x=(l+h)/x,this._y=(d+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const a=Math.min(1,t/s);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,a=e._y,l=e._z,u=e._w,f=t._x,d=t._y,h=t._z,m=t._w;return this._x=s*m+u*f+a*h-l*d,this._y=a*m+u*d+l*f-s*h,this._z=l*m+u*h+s*d-a*f,this._w=u*m-s*f-a*d-l*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,a=this._y,l=this._z,u=this._w;let f=u*e._w+s*e._x+a*e._y+l*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=u,this._x=s,this._y=a,this._z=l,this;const d=1-f*f;if(d<=Number.EPSILON){const x=1-t;return this._w=x*u+t*this._w,this._x=x*s+t*this._x,this._y=x*a+t*this._y,this._z=x*l+t*this._z,this.normalize(),this}const h=Math.sqrt(d),m=Math.atan2(h,f),g=Math.sin((1-t)*m)/h,_=Math.sin(t*m)/h;return this._w=u*g+this._w*_,this._x=s*g+this._x*_,this._y=a*g+this._y*_,this._z=l*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),a=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,t=0,s=0){Q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*a,this.y=l[1]*t+l[4]*s+l[7]*a,this.z=l[2]*t+l[5]*s+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,a=this.z,l=e.x,u=e.y,f=e.z,d=e.w,h=2*(u*a-f*s),m=2*(f*t-l*a),g=2*(l*s-u*t);return this.x=t+d*h+u*g-f*m,this.y=s+d*m+f*h-l*g,this.z=a+d*g+l*m-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*a,this.y=l[1]*t+l[5]*s+l[9]*a,this.z=l[2]*t+l[6]*s+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,a=e.y,l=e.z,u=t.x,f=t.y,d=t.z;return this.x=a*d-l*f,this.y=l*u-s*d,this.z=s*f-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return bd.copy(this).projectOnVector(e),this.sub(bd)}reflect(e){return this.sub(bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(yt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,a=this.z-e.z;return t*t+s*s+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const a=Math.sin(t)*e;return this.x=a*Math.sin(s),this.y=Math.cos(t)*e,this.z=a*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bd=new Q,wg=new Mo;class Eo{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,mi):mi.fromBufferAttribute(l,u),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ul.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ul.copy(s.boundingBox)),Ul.applyMatrix4(e.matrixWorld),this.union(Ul)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),Fl.subVectors(this.max,io),Gs.subVectors(e.a,io),Ws.subVectors(e.b,io),Xs.subVectors(e.c,io),br.subVectors(Ws,Gs),Cr.subVectors(Xs,Ws),Jr.subVectors(Gs,Xs);let t=[0,-br.z,br.y,0,-Cr.z,Cr.y,0,-Jr.z,Jr.y,br.z,0,-br.x,Cr.z,0,-Cr.x,Jr.z,0,-Jr.x,-br.y,br.x,0,-Cr.y,Cr.x,0,-Jr.y,Jr.x,0];return!Cd(t,Gs,Ws,Xs,Fl)||(t=[1,0,0,0,1,0,0,0,1],!Cd(t,Gs,Ws,Xs,Fl))?!1:(Ol.crossVectors(br,Cr),t=[Ol.x,Ol.y,Ol.z],Cd(t,Gs,Ws,Xs,Fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Wi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],mi=new Q,Ul=new Eo,Gs=new Q,Ws=new Q,Xs=new Q,br=new Q,Cr=new Q,Jr=new Q,io=new Q,Fl=new Q,Ol=new Q,es=new Q;function Cd(r,e,t,s,a){for(let l=0,u=r.length-3;l<=u;l+=3){es.fromArray(r,l);const f=a.x*Math.abs(es.x)+a.y*Math.abs(es.y)+a.z*Math.abs(es.z),d=e.dot(es),h=t.dot(es),m=s.dot(es);if(Math.max(-Math.max(d,h,m),Math.min(d,h,m))>f)return!1}return!0}const HM=new Eo,ro=new Q,Rd=new Q;class wo{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):HM.setFromPoints(e).getCenter(s);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);const t=ro.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),a=(s-this.radius)*.5;this.center.addScaledVector(ro,a/s),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(Rd)),this.expandByPoint(ro.copy(e.center).sub(Rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xi=new Q,Ad=new Q,kl=new Q,Rr=new Q,Pd=new Q,zl=new Q,Nd=new Q;class yh{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,s,a){Ad.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(Ad);const l=e.distanceTo(t)*.5,u=-this.direction.dot(kl),f=Rr.dot(this.direction),d=-Rr.dot(kl),h=Rr.lengthSq(),m=Math.abs(1-u*u);let g,_,x,E;if(m>0)if(g=u*d-f,_=u*f-d,E=l*m,g>=0)if(_>=-E)if(_<=E){const w=1/m;g*=w,_*=w,x=g*(g+u*_+2*f)+_*(u*g+_+2*d)+h}else _=l,g=Math.max(0,-(u*_+f)),x=-g*g+_*(_+2*d)+h;else _=-l,g=Math.max(0,-(u*_+f)),x=-g*g+_*(_+2*d)+h;else _<=-E?(g=Math.max(0,-(-u*l+f)),_=g>0?-l:Math.min(Math.max(-l,-d),l),x=-g*g+_*(_+2*d)+h):_<=E?(g=0,_=Math.min(Math.max(-l,-d),l),x=_*(_+2*d)+h):(g=Math.max(0,-(u*l+f)),_=g>0?l:Math.min(Math.max(-l,-d),l),x=-g*g+_*(_+2*d)+h);else _=u>0?-l:l,g=Math.max(0,-(u*_+f)),x=-g*g+_*(_+2*d)+h;return s&&s.copy(this.origin).addScaledVector(this.direction,g),a&&a.copy(Ad).addScaledVector(kl,_),x}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);const s=Xi.dot(this.direction),a=Xi.dot(Xi)-s*s,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),f=s-u,d=s+u;return d<0?null:f<0?this.at(d,t):this.at(f,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,a,l,u,f,d;const h=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,_=this.origin;return h>=0?(s=(e.min.x-_.x)*h,a=(e.max.x-_.x)*h):(s=(e.max.x-_.x)*h,a=(e.min.x-_.x)*h),m>=0?(l=(e.min.y-_.y)*m,u=(e.max.y-_.y)*m):(l=(e.max.y-_.y)*m,u=(e.min.y-_.y)*m),s>u||l>a||((l>s||isNaN(s))&&(s=l),(u<a||isNaN(a))&&(a=u),g>=0?(f=(e.min.z-_.z)*g,d=(e.max.z-_.z)*g):(f=(e.max.z-_.z)*g,d=(e.min.z-_.z)*g),s>d||f>a)||((f>s||s!==s)&&(s=f),(d<a||a!==a)&&(a=d),a<0)?null:this.at(s>=0?s:a,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,s,a,l){Pd.subVectors(t,e),zl.subVectors(s,e),Nd.crossVectors(Pd,zl);let u=this.direction.dot(Nd),f;if(u>0){if(a)return null;f=1}else if(u<0)f=-1,u=-u;else return null;Rr.subVectors(this.origin,e);const d=f*this.direction.dot(zl.crossVectors(Rr,zl));if(d<0)return null;const h=f*this.direction.dot(Pd.cross(Rr));if(h<0||d+h>u)return null;const m=-f*Rr.dot(Nd);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(e,t,s,a,l,u,f,d,h,m,g,_,x,E,w,M){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,u,f,d,h,m,g,_,x,E,w,M)}set(e,t,s,a,l,u,f,d,h,m,g,_,x,E,w,M){const y=this.elements;return y[0]=e,y[4]=t,y[8]=s,y[12]=a,y[1]=l,y[5]=u,y[9]=f,y[13]=d,y[2]=h,y[6]=m,y[10]=g,y[14]=_,y[3]=x,y[7]=E,y[11]=w,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,a=1/$s.setFromMatrixColumn(e,0).length(),l=1/$s.setFromMatrixColumn(e,1).length(),u=1/$s.setFromMatrixColumn(e,2).length();return t[0]=s[0]*a,t[1]=s[1]*a,t[2]=s[2]*a,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,a=e.y,l=e.z,u=Math.cos(s),f=Math.sin(s),d=Math.cos(a),h=Math.sin(a),m=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const _=u*m,x=u*g,E=f*m,w=f*g;t[0]=d*m,t[4]=-d*g,t[8]=h,t[1]=x+E*h,t[5]=_-w*h,t[9]=-f*d,t[2]=w-_*h,t[6]=E+x*h,t[10]=u*d}else if(e.order==="YXZ"){const _=d*m,x=d*g,E=h*m,w=h*g;t[0]=_+w*f,t[4]=E*f-x,t[8]=u*h,t[1]=u*g,t[5]=u*m,t[9]=-f,t[2]=x*f-E,t[6]=w+_*f,t[10]=u*d}else if(e.order==="ZXY"){const _=d*m,x=d*g,E=h*m,w=h*g;t[0]=_-w*f,t[4]=-u*g,t[8]=E+x*f,t[1]=x+E*f,t[5]=u*m,t[9]=w-_*f,t[2]=-u*h,t[6]=f,t[10]=u*d}else if(e.order==="ZYX"){const _=u*m,x=u*g,E=f*m,w=f*g;t[0]=d*m,t[4]=E*h-x,t[8]=_*h+w,t[1]=d*g,t[5]=w*h+_,t[9]=x*h-E,t[2]=-h,t[6]=f*d,t[10]=u*d}else if(e.order==="YZX"){const _=u*d,x=u*h,E=f*d,w=f*h;t[0]=d*m,t[4]=w-_*g,t[8]=E*g+x,t[1]=g,t[5]=u*m,t[9]=-f*m,t[2]=-h*m,t[6]=x*g+E,t[10]=_-w*g}else if(e.order==="XZY"){const _=u*d,x=u*h,E=f*d,w=f*h;t[0]=d*m,t[4]=-g,t[8]=h*m,t[1]=_*g+w,t[5]=u*m,t[9]=x*g-E,t[2]=E*g-x,t[6]=f*m,t[10]=w*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(VM,e,GM)}lookAt(e,t,s){const a=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ar.crossVectors(s,Yn),Ar.lengthSq()===0&&(Math.abs(s.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ar.crossVectors(s,Yn)),Ar.normalize(),Bl.crossVectors(Yn,Ar),a[0]=Ar.x,a[4]=Bl.x,a[8]=Yn.x,a[1]=Ar.y,a[5]=Bl.y,a[9]=Yn.y,a[2]=Ar.z,a[6]=Bl.z,a[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,u=s[0],f=s[4],d=s[8],h=s[12],m=s[1],g=s[5],_=s[9],x=s[13],E=s[2],w=s[6],M=s[10],y=s[14],A=s[3],b=s[7],R=s[11],k=s[15],U=a[0],D=a[4],O=a[8],P=a[12],T=a[1],I=a[5],H=a[9],X=a[13],ie=a[2],Y=a[6],ee=a[10],oe=a[14],V=a[3],he=a[7],de=a[11],B=a[15];return l[0]=u*U+f*T+d*ie+h*V,l[4]=u*D+f*I+d*Y+h*he,l[8]=u*O+f*H+d*ee+h*de,l[12]=u*P+f*X+d*oe+h*B,l[1]=m*U+g*T+_*ie+x*V,l[5]=m*D+g*I+_*Y+x*he,l[9]=m*O+g*H+_*ee+x*de,l[13]=m*P+g*X+_*oe+x*B,l[2]=E*U+w*T+M*ie+y*V,l[6]=E*D+w*I+M*Y+y*he,l[10]=E*O+w*H+M*ee+y*de,l[14]=E*P+w*X+M*oe+y*B,l[3]=A*U+b*T+R*ie+k*V,l[7]=A*D+b*I+R*Y+k*he,l[11]=A*O+b*H+R*ee+k*de,l[15]=A*P+b*X+R*oe+k*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],a=e[8],l=e[12],u=e[1],f=e[5],d=e[9],h=e[13],m=e[2],g=e[6],_=e[10],x=e[14],E=e[3],w=e[7],M=e[11],y=e[15];return E*(+l*d*g-a*h*g-l*f*_+s*h*_+a*f*x-s*d*x)+w*(+t*d*x-t*h*_+l*u*_-a*u*x+a*h*m-l*d*m)+M*(+t*h*g-t*f*x-l*u*g+s*u*x+l*f*m-s*h*m)+y*(-a*f*m-t*d*g+t*f*_+a*u*g-s*u*_+s*d*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],f=e[5],d=e[6],h=e[7],m=e[8],g=e[9],_=e[10],x=e[11],E=e[12],w=e[13],M=e[14],y=e[15],A=g*M*h-w*_*h+w*d*x-f*M*x-g*d*y+f*_*y,b=E*_*h-m*M*h-E*d*x+u*M*x+m*d*y-u*_*y,R=m*w*h-E*g*h+E*f*x-u*w*x-m*f*y+u*g*y,k=E*g*d-m*w*d-E*f*_+u*w*_+m*f*M-u*g*M,U=t*A+s*b+a*R+l*k;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/U;return e[0]=A*D,e[1]=(w*_*l-g*M*l-w*a*x+s*M*x+g*a*y-s*_*y)*D,e[2]=(f*M*l-w*d*l+w*a*h-s*M*h-f*a*y+s*d*y)*D,e[3]=(g*d*l-f*_*l-g*a*h+s*_*h+f*a*x-s*d*x)*D,e[4]=b*D,e[5]=(m*M*l-E*_*l+E*a*x-t*M*x-m*a*y+t*_*y)*D,e[6]=(E*d*l-u*M*l-E*a*h+t*M*h+u*a*y-t*d*y)*D,e[7]=(u*_*l-m*d*l+m*a*h-t*_*h-u*a*x+t*d*x)*D,e[8]=R*D,e[9]=(E*g*l-m*w*l-E*s*x+t*w*x+m*s*y-t*g*y)*D,e[10]=(u*w*l-E*f*l+E*s*h-t*w*h-u*s*y+t*f*y)*D,e[11]=(m*f*l-u*g*l-m*s*h+t*g*h+u*s*x-t*f*x)*D,e[12]=k*D,e[13]=(m*w*a-E*g*a+E*s*_-t*w*_-m*s*M+t*g*M)*D,e[14]=(E*f*a-u*w*a-E*s*d+t*w*d+u*s*M-t*f*M)*D,e[15]=(u*g*a-m*f*a+m*s*d-t*g*d-u*s*_+t*f*_)*D,this}scale(e){const t=this.elements,s=e.x,a=e.y,l=e.z;return t[0]*=s,t[4]*=a,t[8]*=l,t[1]*=s,t[5]*=a,t[9]*=l,t[2]*=s,t[6]*=a,t[10]*=l,t[3]*=s,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,a))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),a=Math.sin(t),l=1-s,u=e.x,f=e.y,d=e.z,h=l*u,m=l*f;return this.set(h*u+s,h*f-a*d,h*d+a*f,0,h*f+a*d,m*f+s,m*d-a*u,0,h*d-a*f,m*d+a*u,l*d*d+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,a,l,u){return this.set(1,s,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,s){const a=this.elements,l=t._x,u=t._y,f=t._z,d=t._w,h=l+l,m=u+u,g=f+f,_=l*h,x=l*m,E=l*g,w=u*m,M=u*g,y=f*g,A=d*h,b=d*m,R=d*g,k=s.x,U=s.y,D=s.z;return a[0]=(1-(w+y))*k,a[1]=(x+R)*k,a[2]=(E-b)*k,a[3]=0,a[4]=(x-R)*U,a[5]=(1-(_+y))*U,a[6]=(M+A)*U,a[7]=0,a[8]=(E+b)*D,a[9]=(M-A)*D,a[10]=(1-(_+w))*D,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,s){const a=this.elements;let l=$s.set(a[0],a[1],a[2]).length();const u=$s.set(a[4],a[5],a[6]).length(),f=$s.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],gi.copy(this);const h=1/l,m=1/u,g=1/f;return gi.elements[0]*=h,gi.elements[1]*=h,gi.elements[2]*=h,gi.elements[4]*=m,gi.elements[5]*=m,gi.elements[6]*=m,gi.elements[8]*=g,gi.elements[9]*=g,gi.elements[10]*=g,t.setFromRotationMatrix(gi),s.x=l,s.y=u,s.z=f,this}makePerspective(e,t,s,a,l,u,f=Ji){const d=this.elements,h=2*l/(t-e),m=2*l/(s-a),g=(t+e)/(t-e),_=(s+a)/(s-a);let x,E;if(f===Ji)x=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(f===Mc)x=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return d[0]=h,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=m,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=x,d[14]=E,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,s,a,l,u,f=Ji){const d=this.elements,h=1/(t-e),m=1/(s-a),g=1/(u-l),_=(t+e)*h,x=(s+a)*m;let E,w;if(f===Ji)E=(u+l)*g,w=-2*g;else if(f===Mc)E=l*g,w=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-_,d[1]=0,d[5]=2*m,d[9]=0,d[13]=-x,d[2]=0,d[6]=0,d[10]=w,d[14]=-E,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<16;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const $s=new Q,gi=new jt,VM=new Q(0,0,0),GM=new Q(1,1,1),Ar=new Q,Bl=new Q,Yn=new Q,Tg=new jt,bg=new Mo;class Li{constructor(e=0,t=0,s=0,a=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,a=this._order){return this._x=e,this._y=t,this._z=s,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const a=e.elements,l=a[0],u=a[4],f=a[8],d=a[1],h=a[5],m=a[9],g=a[2],_=a[6],x=a[10];switch(t){case"XYZ":this._y=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(_,h),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(f,x),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(yt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-yt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(f,x));break;case"XZY":this._z=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,h),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-m,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return Tg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tg,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bg.setFromEuler(this),this.setFromQuaternion(bg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class D0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let WM=0;const Cg=new Q,qs=new Mo,$i=new jt,jl=new Q,so=new Q,XM=new Q,$M=new Mo,Rg=new Q(1,0,0),Ag=new Q(0,1,0),Pg=new Q(0,0,1),Ng={type:"added"},qM={type:"removed"},Ys={type:"childadded",child:null},Ld={type:"childremoved",child:null};class Rn extends Sa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:WM++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();const e=new Q,t=new Li,s=new Mo,a=new Q(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new jt},normalMatrix:{value:new ft}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new D0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Rg,e)}rotateY(e){return this.rotateOnAxis(Ag,e)}rotateZ(e){return this.rotateOnAxis(Pg,e)}translateOnAxis(e,t){return Cg.copy(e).applyQuaternion(this.quaternion),this.position.add(Cg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rg,e)}translateY(e){return this.translateOnAxis(Ag,e)}translateZ(e){return this.translateOnAxis(Pg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?jl.copy(e):jl.set(e,t,s);const a=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(so,jl,this.up):$i.lookAt(jl,so,this.up),this.quaternion.setFromRotationMatrix($i),a&&($i.extractRotation(a.matrixWorld),qs.setFromRotationMatrix($i),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ng),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qM),Ld.child=e,this.dispatchEvent(Ld),Ld.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ng),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,a=this.children.length;s<a;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,XM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,$M,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const d=f.shapes;if(Array.isArray(d))for(let h=0,m=d.length;h<m;h++){const g=d[h];l(e.shapes,g)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let d=0,h=this.material.length;d<h;d++)f.push(l(e.materials,this.material[d]));a.material=f}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let f=0;f<this.children.length;f++)a.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let f=0;f<this.animations.length;f++){const d=this.animations[f];a.animations.push(l(e.animations,d))}}if(t){const f=u(e.geometries),d=u(e.materials),h=u(e.textures),m=u(e.images),g=u(e.shapes),_=u(e.skeletons),x=u(e.animations),E=u(e.nodes);f.length>0&&(s.geometries=f),d.length>0&&(s.materials=d),h.length>0&&(s.textures=h),m.length>0&&(s.images=m),g.length>0&&(s.shapes=g),_.length>0&&(s.skeletons=_),x.length>0&&(s.animations=x),E.length>0&&(s.nodes=E)}return s.object=a,s;function u(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const a=e.children[s];this.add(a.clone())}return this}}Rn.DEFAULT_UP=new Q(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new Q,qi=new Q,Dd=new Q,Yi=new Q,Ks=new Q,Qs=new Q,Lg=new Q,Id=new Q,Ud=new Q,Fd=new Q,Od=new Ut,kd=new Ut,zd=new Ut;class ai{constructor(e=new Q,t=new Q,s=new Q){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,a){a.subVectors(s,t),vi.subVectors(e,t),a.cross(vi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,s,a,l){vi.subVectors(a,t),qi.subVectors(s,t),Dd.subVectors(e,t);const u=vi.dot(vi),f=vi.dot(qi),d=vi.dot(Dd),h=qi.dot(qi),m=qi.dot(Dd),g=u*h-f*f;if(g===0)return l.set(0,0,0),null;const _=1/g,x=(h*d-f*m)*_,E=(u*m-f*d)*_;return l.set(1-x-E,E,x)}static containsPoint(e,t,s,a){return this.getBarycoord(e,t,s,a,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,s,a,l,u,f,d){return this.getBarycoord(e,t,s,a,Yi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,Yi.x),d.addScaledVector(u,Yi.y),d.addScaledVector(f,Yi.z),d)}static getInterpolatedAttribute(e,t,s,a,l,u){return Od.setScalar(0),kd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,t),kd.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(Od,l.x),u.addScaledVector(kd,l.y),u.addScaledVector(zd,l.z),u}static isFrontFacing(e,t,s,a){return vi.subVectors(s,t),qi.subVectors(e,t),vi.cross(qi).dot(a)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,a){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,s,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),vi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,a,l){return ai.getInterpolation(e,this.a,this.b,this.c,t,s,a,l)}containsPoint(e){return ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,a=this.b,l=this.c;let u,f;Ks.subVectors(a,s),Qs.subVectors(l,s),Id.subVectors(e,s);const d=Ks.dot(Id),h=Qs.dot(Id);if(d<=0&&h<=0)return t.copy(s);Ud.subVectors(e,a);const m=Ks.dot(Ud),g=Qs.dot(Ud);if(m>=0&&g<=m)return t.copy(a);const _=d*g-m*h;if(_<=0&&d>=0&&m<=0)return u=d/(d-m),t.copy(s).addScaledVector(Ks,u);Fd.subVectors(e,l);const x=Ks.dot(Fd),E=Qs.dot(Fd);if(E>=0&&x<=E)return t.copy(l);const w=x*h-d*E;if(w<=0&&h>=0&&E<=0)return f=h/(h-E),t.copy(s).addScaledVector(Qs,f);const M=m*E-x*g;if(M<=0&&g-m>=0&&x-E>=0)return Lg.subVectors(l,a),f=(g-m)/(g-m+(x-E)),t.copy(a).addScaledVector(Lg,f);const y=1/(M+w+_);return u=w*y,f=_*y,t.copy(s).addScaledVector(Ks,u).addScaledVector(Qs,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},Hl={h:0,s:0,l:0};function Bd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class St{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,s,a=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=s,Pt.toWorkingColorSpace(this,a),this}setHSL(e,t,s,a=Pt.workingColorSpace){if(e=NM(e,1),t=yt(t,0,1),s=yt(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=Bd(u,l,e+1/3),this.g=Bd(u,l,e),this.b=Bd(u,l,e-1/3)}return Pt.toWorkingColorSpace(this,a),this}setStyle(e,t=si){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],f=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){const s=I0[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return Pt.fromWorkingColorSpace(bn.copy(this),e),Math.round(yt(bn.r*255,0,255))*65536+Math.round(yt(bn.g*255,0,255))*256+Math.round(yt(bn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(bn.copy(this),t);const s=bn.r,a=bn.g,l=bn.b,u=Math.max(s,a,l),f=Math.min(s,a,l);let d,h;const m=(f+u)/2;if(f===u)d=0,h=0;else{const g=u-f;switch(h=m<=.5?g/(u+f):g/(2-u-f),u){case s:d=(a-l)/g+(a<l?6:0);break;case a:d=(l-s)/g+2;break;case l:d=(s-a)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=m,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=si){Pt.fromWorkingColorSpace(bn.copy(this),e);const t=bn.r,s=bn.g,a=bn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(a*255)})`}offsetHSL(e,t,s){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(Hl);const s=Ed(Pr.h,Hl.h,t),a=Ed(Pr.s,Hl.s,t),l=Ed(Pr.l,Hl.l,t);return this.setHSL(s,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*a,this.g=l[1]*t+l[4]*s+l[7]*a,this.b=l[2]*t+l[5]*s+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new St;St.NAMES=I0;let YM=0;class vs extends Sa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:YM++}),this.uuid=So(),this.name="",this.type="Material",this.blending=sa,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=df,this.blendDst=ff,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_g,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(s):a&&a.isVector3&&s&&s.isVector3?a.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==sa&&(s.blending=this.blending),this.side!==Or&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==df&&(s.blendSrc=this.blendSrc),this.blendDst!==ff&&(s.blendDst=this.blendDst),this.blendEquation!==ls&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_g&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function a(l){const u=[];for(const f in l){const d=l[f];delete d.metadata,u.push(d)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const a=t.length;s=new Array(a);for(let l=0;l!==a;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class U0 extends vs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=g0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new Q,Vl=new Mt;class Si{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=xg,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[s+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Vl.fromBufferAttribute(this,t),Vl.applyMatrix3(e),this.setXY(t,Vl.x,Vl.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=no(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Hn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=no(t,this.array)),t}setX(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=no(t,this.array)),t}setY(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=no(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=no(t,this.array)),t}setW(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),s=Hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,a){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),s=Hn(s,this.array),a=Hn(a,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this}setXYZW(e,t,s,a,l){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),s=Hn(s,this.array),a=Hn(a,this.array),l=Hn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xg&&(e.usage=this.usage),e}}class F0 extends Si{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class O0 extends Si{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class Qt extends Si{constructor(e,t,s){super(new Float32Array(e),t,s)}}let KM=0;const ri=new jt,jd=new Rn,Zs=new Q,Kn=new Eo,ao=new Eo,pn=new Q;class In extends Sa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:KM++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(P0(e)?O0:F0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new ft().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,s){return ri.makeTranslation(e,t,s),this.applyMatrix4(ri),this}scale(e,t,s){return ri.makeScale(e,t,s),this.applyMatrix4(ri),this}lookAt(e){return jd.lookAt(e),jd.updateMatrix(),this.applyMatrix4(jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Qt(s,3))}else{const s=Math.min(e.length,t.count);for(let a=0;a<s;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Eo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];Kn.setFromBufferAttribute(l),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const s=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];ao.setFromBufferAttribute(f),this.morphTargetsRelative?(pn.addVectors(Kn.min,ao.min),Kn.expandByPoint(pn),pn.addVectors(Kn.max,ao.max),Kn.expandByPoint(pn)):(Kn.expandByPoint(ao.min),Kn.expandByPoint(ao.max))}Kn.getCenter(s);let a=0;for(let l=0,u=e.count;l<u;l++)pn.fromBufferAttribute(e,l),a=Math.max(a,s.distanceToSquared(pn));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],d=this.morphTargetsRelative;for(let h=0,m=f.count;h<m;h++)pn.fromBufferAttribute(f,h),d&&(Zs.fromBufferAttribute(e,h),pn.add(Zs)),a=Math.max(a,s.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Si(new Float32Array(4*s.count),4));const u=this.getAttribute("tangent"),f=[],d=[];for(let O=0;O<s.count;O++)f[O]=new Q,d[O]=new Q;const h=new Q,m=new Q,g=new Q,_=new Mt,x=new Mt,E=new Mt,w=new Q,M=new Q;function y(O,P,T){h.fromBufferAttribute(s,O),m.fromBufferAttribute(s,P),g.fromBufferAttribute(s,T),_.fromBufferAttribute(l,O),x.fromBufferAttribute(l,P),E.fromBufferAttribute(l,T),m.sub(h),g.sub(h),x.sub(_),E.sub(_);const I=1/(x.x*E.y-E.x*x.y);isFinite(I)&&(w.copy(m).multiplyScalar(E.y).addScaledVector(g,-x.y).multiplyScalar(I),M.copy(g).multiplyScalar(x.x).addScaledVector(m,-E.x).multiplyScalar(I),f[O].add(w),f[P].add(w),f[T].add(w),d[O].add(M),d[P].add(M),d[T].add(M))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let O=0,P=A.length;O<P;++O){const T=A[O],I=T.start,H=T.count;for(let X=I,ie=I+H;X<ie;X+=3)y(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const b=new Q,R=new Q,k=new Q,U=new Q;function D(O){k.fromBufferAttribute(a,O),U.copy(k);const P=f[O];b.copy(P),b.sub(k.multiplyScalar(k.dot(P))).normalize(),R.crossVectors(U,P);const I=R.dot(d[O])<0?-1:1;u.setXYZW(O,b.x,b.y,b.z,I)}for(let O=0,P=A.length;O<P;++O){const T=A[O],I=T.start,H=T.count;for(let X=I,ie=I+H;X<ie;X+=3)D(e.getX(X+0)),D(e.getX(X+1)),D(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Si(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let _=0,x=s.count;_<x;_++)s.setXYZ(_,0,0,0);const a=new Q,l=new Q,u=new Q,f=new Q,d=new Q,h=new Q,m=new Q,g=new Q;if(e)for(let _=0,x=e.count;_<x;_+=3){const E=e.getX(_+0),w=e.getX(_+1),M=e.getX(_+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,M),m.subVectors(u,l),g.subVectors(a,l),m.cross(g),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,w),h.fromBufferAttribute(s,M),f.add(m),d.add(m),h.add(m),s.setXYZ(E,f.x,f.y,f.z),s.setXYZ(w,d.x,d.y,d.z),s.setXYZ(M,h.x,h.y,h.z)}else for(let _=0,x=t.count;_<x;_+=3)a.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),u.fromBufferAttribute(t,_+2),m.subVectors(u,l),g.subVectors(a,l),m.cross(g),s.setXYZ(_+0,m.x,m.y,m.z),s.setXYZ(_+1,m.x,m.y,m.z),s.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(f,d){const h=f.array,m=f.itemSize,g=f.normalized,_=new h.constructor(d.length*m);let x=0,E=0;for(let w=0,M=d.length;w<M;w++){f.isInterleavedBufferAttribute?x=d[w]*f.data.stride+f.offset:x=d[w]*m;for(let y=0;y<m;y++)_[E++]=h[x++]}return new Si(_,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new In,s=this.index.array,a=this.attributes;for(const f in a){const d=a[f],h=e(d,s);t.setAttribute(f,h)}const l=this.morphAttributes;for(const f in l){const d=[],h=l[f];for(let m=0,g=h.length;m<g;m++){const _=h[m],x=e(_,s);d.push(x)}t.morphAttributes[f]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,d=u.length;f<d;f++){const h=u[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const d in s){const h=s[d];e.data.attributes[d]=h.toJSON(e.data)}const a={};let l=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],m=[];for(let g=0,_=h.length;g<_;g++){const x=h[g];m.push(x.toJSON(e.data))}m.length>0&&(a[d]=m,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const a=e.attributes;for(const h in a){const m=a[h];this.setAttribute(h,m.clone(t))}const l=e.morphAttributes;for(const h in l){const m=[],g=l[h];for(let _=0,x=g.length;_<x;_++)m.push(g[_].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,m=u.length;h<m;h++){const g=u[h];this.addGroup(g.start,g.count,g.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dg=new jt,ts=new yh,Gl=new wo,Ig=new Q,Wl=new Q,Xl=new Q,$l=new Q,Hd=new Q,ql=new Q,Ug=new Q,Yl=new Q;class Cn extends Rn{constructor(e=new In,t=new U0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const s=this.geometry,a=s.attributes.position,l=s.morphAttributes.position,u=s.morphTargetsRelative;t.fromBufferAttribute(a,e);const f=this.morphTargetInfluences;if(l&&f){ql.set(0,0,0);for(let d=0,h=l.length;d<h;d++){const m=f[d],g=l[d];m!==0&&(Hd.fromBufferAttribute(g,e),u?ql.addScaledVector(Hd,m):ql.addScaledVector(Hd.sub(t),m))}t.add(ql)}return t}raycast(e,t){const s=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Gl.copy(s.boundingSphere),Gl.applyMatrix4(l),ts.copy(e.ray).recast(e.near),!(Gl.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Gl,Ig)===null||ts.origin.distanceToSquared(Ig)>(e.far-e.near)**2))&&(Dg.copy(l).invert(),ts.copy(e.ray).applyMatrix4(Dg),!(s.boundingBox!==null&&ts.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,s){let a;const l=this.geometry,u=this.material,f=l.index,d=l.attributes.position,h=l.attributes.uv,m=l.attributes.uv1,g=l.attributes.normal,_=l.groups,x=l.drawRange;if(f!==null)if(Array.isArray(u))for(let E=0,w=_.length;E<w;E++){const M=_[E],y=u[M.materialIndex],A=Math.max(M.start,x.start),b=Math.min(f.count,Math.min(M.start+M.count,x.start+x.count));for(let R=A,k=b;R<k;R+=3){const U=f.getX(R),D=f.getX(R+1),O=f.getX(R+2);a=Kl(this,y,e,s,h,m,g,U,D,O),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const E=Math.max(0,x.start),w=Math.min(f.count,x.start+x.count);for(let M=E,y=w;M<y;M+=3){const A=f.getX(M),b=f.getX(M+1),R=f.getX(M+2);a=Kl(this,u,e,s,h,m,g,A,b,R),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}else if(d!==void 0)if(Array.isArray(u))for(let E=0,w=_.length;E<w;E++){const M=_[E],y=u[M.materialIndex],A=Math.max(M.start,x.start),b=Math.min(d.count,Math.min(M.start+M.count,x.start+x.count));for(let R=A,k=b;R<k;R+=3){const U=R,D=R+1,O=R+2;a=Kl(this,y,e,s,h,m,g,U,D,O),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const E=Math.max(0,x.start),w=Math.min(d.count,x.start+x.count);for(let M=E,y=w;M<y;M+=3){const A=M,b=M+1,R=M+2;a=Kl(this,u,e,s,h,m,g,A,b,R),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}}}function QM(r,e,t,s,a,l,u,f){let d;if(e.side===Vn?d=s.intersectTriangle(u,l,a,!0,f):d=s.intersectTriangle(a,l,u,e.side===Or,f),d===null)return null;Yl.copy(f),Yl.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(Yl);return h<t.near||h>t.far?null:{distance:h,point:Yl.clone(),object:r}}function Kl(r,e,t,s,a,l,u,f,d,h){r.getVertexPosition(f,Wl),r.getVertexPosition(d,Xl),r.getVertexPosition(h,$l);const m=QM(r,e,t,s,Wl,Xl,$l,Ug);if(m){const g=new Q;ai.getBarycoord(Ug,Wl,Xl,$l,g),a&&(m.uv=ai.getInterpolatedAttribute(a,f,d,h,g,new Mt)),l&&(m.uv1=ai.getInterpolatedAttribute(l,f,d,h,g,new Mt)),u&&(m.normal=ai.getInterpolatedAttribute(u,f,d,h,g,new Q),m.normal.dot(s.direction)>0&&m.normal.multiplyScalar(-1));const _={a:f,b:d,c:h,normal:new Q,materialIndex:0};ai.getNormal(Wl,Xl,$l,_.normal),m.face=_,m.barycoord=g}return m}class gs extends In{constructor(e=1,t=1,s=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:a,heightSegments:l,depthSegments:u};const f=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const d=[],h=[],m=[],g=[];let _=0,x=0;E("z","y","x",-1,-1,s,t,e,u,l,0),E("z","y","x",1,-1,s,t,-e,u,l,1),E("x","z","y",1,1,e,s,t,a,u,2),E("x","z","y",1,-1,e,s,-t,a,u,3),E("x","y","z",1,-1,e,t,s,a,l,4),E("x","y","z",-1,-1,e,t,-s,a,l,5),this.setIndex(d),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(g,2));function E(w,M,y,A,b,R,k,U,D,O,P){const T=R/D,I=k/O,H=R/2,X=k/2,ie=U/2,Y=D+1,ee=O+1;let oe=0,V=0;const he=new Q;for(let de=0;de<ee;de++){const B=de*I-X;for(let ce=0;ce<Y;ce++){const De=ce*T-H;he[w]=De*A,he[M]=B*b,he[y]=ie,h.push(he.x,he.y,he.z),he[w]=0,he[M]=0,he[y]=U>0?1:-1,m.push(he.x,he.y,he.z),g.push(ce/D),g.push(1-de/O),oe+=1}}for(let de=0;de<O;de++)for(let B=0;B<D;B++){const ce=_+B+Y*de,De=_+B+Y*(de+1),se=_+(B+1)+Y*(de+1),ge=_+(B+1)+Y*de;d.push(ce,De,ge),d.push(De,se,ge),V+=6}f.addGroup(x,V,P),x+=V,_+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function va(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const a=r[t][s];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=a.clone():Array.isArray(a)?e[t][s]=a.slice():e[t][s]=a}}return e}function Dn(r){const e={};for(let t=0;t<r.length;t++){const s=va(r[t]);for(const a in s)e[a]=s[a]}return e}function ZM(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function k0(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const JM={clone:va,merge:Dn};var eE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kr extends vs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eE,this.fragmentShader=tE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=ZM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const a in this.extensions)this.extensions[a]===!0&&(s[a]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class z0 extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Nr=new Q,Fg=new Mt,Og=new Mt;class Qn extends z0{constructor(e=50,t=1,s=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Kf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kf*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,Fg,Og),t.subVectors(Og,Fg)}setViewOffset(e,t,s,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(mc*.5*this.fov)/this.zoom,s=2*t,a=this.aspect*s,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,h=u.fullHeight;l+=u.offsetX*a/d,t-=u.offsetY*s/h,a*=u.width/d,s*=u.height/h}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Js=-90,ea=1;class nE extends Rn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Qn(Js,ea,e,t);a.layers=this.layers,this.add(a);const l=new Qn(Js,ea,e,t);l.layers=this.layers,this.add(l);const u=new Qn(Js,ea,e,t);u.layers=this.layers,this.add(u);const f=new Qn(Js,ea,e,t);f.layers=this.layers,this.add(f);const d=new Qn(Js,ea,e,t);d.layers=this.layers,this.add(d);const h=new Qn(Js,ea,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,a,l,u,f,d]=t;for(const h of t)this.remove(h);if(e===Ji)s.up.set(0,1,0),s.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Mc)s.up.set(0,-1,0),s.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,d,h,m]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,a),e.render(t,l),e.setRenderTarget(s,1,a),e.render(t,u),e.setRenderTarget(s,2,a),e.render(t,f),e.setRenderTarget(s,3,a),e.render(t,d),e.setRenderTarget(s,4,a),e.render(t,h),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,a),e.render(t,m),e.setRenderTarget(g,_,x),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class B0 extends Gn{constructor(e,t,s,a,l,u,f,d,h,m){e=e!==void 0?e:[],t=t!==void 0?t:fa,super(e,t,s,a,l,u,f,d,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class iE extends ms{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},a=[s,s,s,s,s,s];this.texture=new B0(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new gs(5,5,5),l=new kr({name:"CubemapFromEquirect",uniforms:va(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Vn,blending:Ur});l.uniforms.tEquirect.value=t;const u=new Cn(a,l),f=t.minFilter;return t.minFilter===ds&&(t.minFilter=Pi),new nE(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,s,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,a);e.setRenderTarget(l)}}class rE extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Vd=new Q,sE=new Q,aE=new ft;class ss{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,a){return this.normal.set(e,t,s),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const a=Vd.subVectors(s,t).cross(sE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(Vd),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||aE.getNormalMatrix(e),a=this.coplanarPoint(Vd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new wo,Ql=new Q;class Sh{constructor(e=new ss,t=new ss,s=new ss,a=new ss,l=new ss,u=new ss){this.planes=[e,t,s,a,l,u]}set(e,t,s,a,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(s),f[3].copy(a),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Ji){const s=this.planes,a=e.elements,l=a[0],u=a[1],f=a[2],d=a[3],h=a[4],m=a[5],g=a[6],_=a[7],x=a[8],E=a[9],w=a[10],M=a[11],y=a[12],A=a[13],b=a[14],R=a[15];if(s[0].setComponents(d-l,_-h,M-x,R-y).normalize(),s[1].setComponents(d+l,_+h,M+x,R+y).normalize(),s[2].setComponents(d+u,_+m,M+E,R+A).normalize(),s[3].setComponents(d-u,_-m,M-E,R-A).normalize(),s[4].setComponents(d-f,_-g,M-w,R-b).normalize(),t===Ji)s[5].setComponents(d+f,_+g,M+w,R+b).normalize();else if(t===Mc)s[5].setComponents(f,g,w,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,s=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const a=t[s];if(Ql.x=a.normal.x>0?e.max.x:e.min.x,Ql.y=a.normal.y>0?e.max.y:e.min.y,Ql.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class j0 extends vs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const wc=new Q,Tc=new Q,kg=new jt,oo=new yh,Zl=new wo,Gd=new Q,zg=new Q;class oE extends Rn{constructor(e=new In,t=new j0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[0];for(let a=1,l=t.count;a<l;a++)wc.fromBufferAttribute(t,a-1),Tc.fromBufferAttribute(t,a),s[a]=s[a-1],s[a]+=wc.distanceTo(Tc);e.setAttribute("lineDistance",new Qt(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const s=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Zl.copy(s.boundingSphere),Zl.applyMatrix4(a),Zl.radius+=l,e.ray.intersectsSphere(Zl)===!1)return;kg.copy(a).invert(),oo.copy(e.ray).applyMatrix4(kg);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,h=this.isLineSegments?2:1,m=s.index,_=s.attributes.position;if(m!==null){const x=Math.max(0,u.start),E=Math.min(m.count,u.start+u.count);for(let w=x,M=E-1;w<M;w+=h){const y=m.getX(w),A=m.getX(w+1),b=Jl(this,e,oo,d,y,A);b&&t.push(b)}if(this.isLineLoop){const w=m.getX(E-1),M=m.getX(x),y=Jl(this,e,oo,d,w,M);y&&t.push(y)}}else{const x=Math.max(0,u.start),E=Math.min(_.count,u.start+u.count);for(let w=x,M=E-1;w<M;w+=h){const y=Jl(this,e,oo,d,w,w+1);y&&t.push(y)}if(this.isLineLoop){const w=Jl(this,e,oo,d,E-1,x);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Jl(r,e,t,s,a,l){const u=r.geometry.attributes.position;if(wc.fromBufferAttribute(u,a),Tc.fromBufferAttribute(u,l),t.distanceSqToSegment(wc,Tc,Gd,zg)>s)return;Gd.applyMatrix4(r.matrixWorld);const d=e.ray.origin.distanceTo(Gd);if(!(d<e.near||d>e.far))return{distance:d,point:zg.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Bg=new Q,jg=new Q;class lE extends oE{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[];for(let a=0,l=t.count;a<l;a+=2)Bg.fromBufferAttribute(t,a),jg.fromBufferAttribute(t,a+1),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Bg.distanceTo(jg);e.setAttribute("lineDistance",new Qt(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class H0 extends vs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hg=new jt,Qf=new yh,ec=new wo,tc=new Q;class cE extends Rn{constructor(e=new In,t=new H0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const s=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,u=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),ec.copy(s.boundingSphere),ec.applyMatrix4(a),ec.radius+=l,e.ray.intersectsSphere(ec)===!1)return;Hg.copy(a).invert(),Qf.copy(e.ray).applyMatrix4(Hg);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=f*f,h=s.index,g=s.attributes.position;if(h!==null){const _=Math.max(0,u.start),x=Math.min(h.count,u.start+u.count);for(let E=_,w=x;E<w;E++){const M=h.getX(E);tc.fromBufferAttribute(g,M),Vg(tc,M,d,a,e,t,this)}}else{const _=Math.max(0,u.start),x=Math.min(g.count,u.start+u.count);for(let E=_,w=x;E<w;E++)tc.fromBufferAttribute(g,E),Vg(tc,E,d,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Vg(r,e,t,s,a,l,u){const f=Qf.distanceSqToPoint(r);if(f<t){const d=new Q;Qf.closestPointToPoint(r,d),d.applyMatrix4(s);const h=a.ray.origin.distanceTo(d);if(h<a.near||h>a.far)return;l.push({distance:h,distanceToRay:Math.sqrt(f),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class uo extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class V0 extends Gn{constructor(e,t,s,a,l,u,f,d,h,m=aa){if(m!==aa&&m!==ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&m===aa&&(s=ps),s===void 0&&m===ma&&(s=pa),super(null,a,l,u,f,d,m,s,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=f!==void 0?f:yi,this.minFilter=d!==void 0?d:yi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mh extends In{constructor(e=1,t=1,s=1,a=32,l=1,u=!1,f=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:s,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:f,thetaLength:d};const h=this;a=Math.floor(a),l=Math.floor(l);const m=[],g=[],_=[],x=[];let E=0;const w=[],M=s/2;let y=0;A(),u===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(m),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(x,2));function A(){const R=new Q,k=new Q;let U=0;const D=(t-e)/s;for(let O=0;O<=l;O++){const P=[],T=O/l,I=T*(t-e)+e;for(let H=0;H<=a;H++){const X=H/a,ie=X*d+f,Y=Math.sin(ie),ee=Math.cos(ie);k.x=I*Y,k.y=-T*s+M,k.z=I*ee,g.push(k.x,k.y,k.z),R.set(Y,D,ee).normalize(),_.push(R.x,R.y,R.z),x.push(X,1-T),P.push(E++)}w.push(P)}for(let O=0;O<a;O++)for(let P=0;P<l;P++){const T=w[P][O],I=w[P+1][O],H=w[P+1][O+1],X=w[P][O+1];(e>0||P!==0)&&(m.push(T,I,X),U+=3),(t>0||P!==l-1)&&(m.push(I,H,X),U+=3)}h.addGroup(y,U,0),y+=U}function b(R){const k=E,U=new Mt,D=new Q;let O=0;const P=R===!0?e:t,T=R===!0?1:-1;for(let H=1;H<=a;H++)g.push(0,M*T,0),_.push(0,T,0),x.push(.5,.5),E++;const I=E;for(let H=0;H<=a;H++){const ie=H/a*d+f,Y=Math.cos(ie),ee=Math.sin(ie);D.x=P*ee,D.y=M*T,D.z=P*Y,g.push(D.x,D.y,D.z),_.push(0,T,0),U.x=Y*.5+.5,U.y=ee*.5*T+.5,x.push(U.x,U.y),E++}for(let H=0;H<a;H++){const X=k+H,ie=I+H;R===!0?m.push(ie,ie+1,X):m.push(ie+1,ie,X),O+=3}h.addGroup(y,O,R===!0?1:2),y+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mh(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Eh extends In{constructor(e=[],t=[],s=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:s,detail:a};const l=[],u=[];f(a),h(s),m(),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(l.slice(),3)),this.setAttribute("uv",new Qt(u,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function f(A){const b=new Q,R=new Q,k=new Q;for(let U=0;U<t.length;U+=3)x(t[U+0],b),x(t[U+1],R),x(t[U+2],k),d(b,R,k,A)}function d(A,b,R,k){const U=k+1,D=[];for(let O=0;O<=U;O++){D[O]=[];const P=A.clone().lerp(R,O/U),T=b.clone().lerp(R,O/U),I=U-O;for(let H=0;H<=I;H++)H===0&&O===U?D[O][H]=P:D[O][H]=P.clone().lerp(T,H/I)}for(let O=0;O<U;O++)for(let P=0;P<2*(U-O)-1;P++){const T=Math.floor(P/2);P%2===0?(_(D[O][T+1]),_(D[O+1][T]),_(D[O][T])):(_(D[O][T+1]),_(D[O+1][T+1]),_(D[O+1][T]))}}function h(A){const b=new Q;for(let R=0;R<l.length;R+=3)b.x=l[R+0],b.y=l[R+1],b.z=l[R+2],b.normalize().multiplyScalar(A),l[R+0]=b.x,l[R+1]=b.y,l[R+2]=b.z}function m(){const A=new Q;for(let b=0;b<l.length;b+=3){A.x=l[b+0],A.y=l[b+1],A.z=l[b+2];const R=M(A)/2/Math.PI+.5,k=y(A)/Math.PI+.5;u.push(R,1-k)}E(),g()}function g(){for(let A=0;A<u.length;A+=6){const b=u[A+0],R=u[A+2],k=u[A+4],U=Math.max(b,R,k),D=Math.min(b,R,k);U>.9&&D<.1&&(b<.2&&(u[A+0]+=1),R<.2&&(u[A+2]+=1),k<.2&&(u[A+4]+=1))}}function _(A){l.push(A.x,A.y,A.z)}function x(A,b){const R=A*3;b.x=e[R+0],b.y=e[R+1],b.z=e[R+2]}function E(){const A=new Q,b=new Q,R=new Q,k=new Q,U=new Mt,D=new Mt,O=new Mt;for(let P=0,T=0;P<l.length;P+=9,T+=6){A.set(l[P+0],l[P+1],l[P+2]),b.set(l[P+3],l[P+4],l[P+5]),R.set(l[P+6],l[P+7],l[P+8]),U.set(u[T+0],u[T+1]),D.set(u[T+2],u[T+3]),O.set(u[T+4],u[T+5]),k.copy(A).add(b).add(R).divideScalar(3);const I=M(k);w(U,T+0,A,I),w(D,T+2,b,I),w(O,T+4,R,I)}}function w(A,b,R,k){k<0&&A.x===1&&(u[b]=A.x-1),R.x===0&&R.z===0&&(u[b]=k/2/Math.PI+.5)}function M(A){return Math.atan2(A.z,-A.x)}function y(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eh(e.vertices,e.indices,e.radius,e.details)}}const nc=new Q,ic=new Q,Wd=new Q,rc=new ai;class uE extends In{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const a=Math.pow(10,4),l=Math.cos(mc*t),u=e.getIndex(),f=e.getAttribute("position"),d=u?u.count:f.count,h=[0,0,0],m=["a","b","c"],g=new Array(3),_={},x=[];for(let E=0;E<d;E+=3){u?(h[0]=u.getX(E),h[1]=u.getX(E+1),h[2]=u.getX(E+2)):(h[0]=E,h[1]=E+1,h[2]=E+2);const{a:w,b:M,c:y}=rc;if(w.fromBufferAttribute(f,h[0]),M.fromBufferAttribute(f,h[1]),y.fromBufferAttribute(f,h[2]),rc.getNormal(Wd),g[0]=`${Math.round(w.x*a)},${Math.round(w.y*a)},${Math.round(w.z*a)}`,g[1]=`${Math.round(M.x*a)},${Math.round(M.y*a)},${Math.round(M.z*a)}`,g[2]=`${Math.round(y.x*a)},${Math.round(y.y*a)},${Math.round(y.z*a)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let A=0;A<3;A++){const b=(A+1)%3,R=g[A],k=g[b],U=rc[m[A]],D=rc[m[b]],O=`${R}_${k}`,P=`${k}_${R}`;P in _&&_[P]?(Wd.dot(_[P].normal)<=l&&(x.push(U.x,U.y,U.z),x.push(D.x,D.y,D.z)),_[P]=null):O in _||(_[O]={index0:h[A],index1:h[b],normal:Wd.clone()})}}for(const E in _)if(_[E]){const{index0:w,index1:M}=_[E];nc.fromBufferAttribute(f,w),ic.fromBufferAttribute(f,M),x.push(nc.x,nc.y,nc.z),x.push(ic.x,ic.y,ic.z)}this.setAttribute("position",new Qt(x,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class wh extends Eh{constructor(e=1,t=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,a,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wh(e.radius,e.detail)}}class Ic extends In{constructor(e=1,t=1,s=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:a};const l=e/2,u=t/2,f=Math.floor(s),d=Math.floor(a),h=f+1,m=d+1,g=e/f,_=t/d,x=[],E=[],w=[],M=[];for(let y=0;y<m;y++){const A=y*_-u;for(let b=0;b<h;b++){const R=b*g-l;E.push(R,-A,0),w.push(0,0,1),M.push(b/f),M.push(1-y/d)}}for(let y=0;y<d;y++)for(let A=0;A<f;A++){const b=A+h*y,R=A+h*(y+1),k=A+1+h*(y+1),U=A+1+h*y;x.push(b,R,U),x.push(R,k,U)}this.setIndex(x),this.setAttribute("position",new Qt(E,3)),this.setAttribute("normal",new Qt(w,3)),this.setAttribute("uv",new Qt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ic(e.width,e.height,e.widthSegments,e.heightSegments)}}class Th extends In{constructor(e=1,t=32,s=16,a=0,l=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:a,phiLength:l,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));const d=Math.min(u+f,Math.PI);let h=0;const m=[],g=new Q,_=new Q,x=[],E=[],w=[],M=[];for(let y=0;y<=s;y++){const A=[],b=y/s;let R=0;y===0&&u===0?R=.5/t:y===s&&d===Math.PI&&(R=-.5/t);for(let k=0;k<=t;k++){const U=k/t;g.x=-e*Math.cos(a+U*l)*Math.sin(u+b*f),g.y=e*Math.cos(u+b*f),g.z=e*Math.sin(a+U*l)*Math.sin(u+b*f),E.push(g.x,g.y,g.z),_.copy(g).normalize(),w.push(_.x,_.y,_.z),M.push(U+R,1-b),A.push(h++)}m.push(A)}for(let y=0;y<s;y++)for(let A=0;A<t;A++){const b=m[y][A+1],R=m[y][A],k=m[y+1][A],U=m[y+1][A+1];(y!==0||u>0)&&x.push(b,R,U),(y!==s-1||d<Math.PI)&&x.push(R,k,U)}this.setIndex(x),this.setAttribute("position",new Qt(E,3)),this.setAttribute("normal",new Qt(w,3)),this.setAttribute("uv",new Qt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Th(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ho extends In{constructor(e=1,t=.4,s=12,a=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:s,tubularSegments:a,arc:l},s=Math.floor(s),a=Math.floor(a);const u=[],f=[],d=[],h=[],m=new Q,g=new Q,_=new Q;for(let x=0;x<=s;x++)for(let E=0;E<=a;E++){const w=E/a*l,M=x/s*Math.PI*2;g.x=(e+t*Math.cos(M))*Math.cos(w),g.y=(e+t*Math.cos(M))*Math.sin(w),g.z=t*Math.sin(M),f.push(g.x,g.y,g.z),m.x=e*Math.cos(w),m.y=e*Math.sin(w),_.subVectors(g,m).normalize(),d.push(_.x,_.y,_.z),h.push(E/a),h.push(x/s)}for(let x=1;x<=s;x++)for(let E=1;E<=a;E++){const w=(a+1)*x+E-1,M=(a+1)*(x-1)+E-1,y=(a+1)*(x-1)+E,A=(a+1)*x+E;u.push(w,M,A),u.push(M,y,A)}this.setIndex(u),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class as extends vs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=R0,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dE extends as{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class fE extends vs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=SM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hE extends vs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class G0 extends Rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Xd=new jt,Gg=new Q,Wg=new Q;class pE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sh,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;Gg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gg),Wg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wg),t.updateMatrixWorld(),Xd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xg=new jt,lo=new Q,$d=new Q;class mE extends pE{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(e,t=0){const s=this.camera,a=this.matrix,l=e.distance||s.far;l!==s.far&&(s.far=l,s.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),s.position.copy(lo),$d.copy(s.position),$d.add(this._cubeDirections[t]),s.up.copy(this._cubeUps[t]),s.lookAt($d),s.updateMatrixWorld(),a.makeTranslation(-lo.x,-lo.y,-lo.z),Xg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xg)}}class $g extends G0{constructor(e,t,s=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=a,this.shadow=new mE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class gE extends z0{constructor(e=-1,t=1,s=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=s-e,u=s+e,f=a+t,d=a-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,u=l+h*this.view.width,f-=m*this.view.offsetY,d=f-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vE extends G0{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class _E extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class xE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=qg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function qg(){return performance.now()}function Yg(r,e,t,s){const a=yE(s);switch(t){case S0:return r*e;case E0:return r*e;case w0:return r*e*2;case T0:return r*e/a.components*a.byteLength;case vh:return r*e/a.components*a.byteLength;case b0:return r*e*2/a.components*a.byteLength;case _h:return r*e*2/a.components*a.byteLength;case M0:return r*e*3/a.components*a.byteLength;case _i:return r*e*4/a.components*a.byteLength;case xh:return r*e*4/a.components*a.byteLength;case uc:case dc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case fc:case hc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Tf:case Cf:return Math.max(r,16)*Math.max(e,8)/4;case wf:case bf:return Math.max(r,8)*Math.max(e,8)/2;case Rf:case Af:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Pf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Nf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Lf:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Df:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case If:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Uf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ff:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Of:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case kf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case zf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Bf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case jf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Hf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Vf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Gf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case pc:case Wf:case Xf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case C0:case $f:return Math.ceil(r/4)*Math.ceil(e/4)*8;case qf:case Yf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yE(r){switch(r){case nr:case _0:return{byteLength:1,components:1};case mo:case x0:case yo:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case ps:case ph:case Zi:return{byteLength:4,components:1};case y0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hh);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function W0(){let r=null,e=!1,t=null,s=null;function a(l,u){t(l,u),s=r.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(s=r.requestAnimationFrame(a),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function SE(r){const e=new WeakMap;function t(f,d){const h=f.array,m=f.usage,g=h.byteLength,_=r.createBuffer();r.bindBuffer(d,_),r.bufferData(d,h,m),f.onUploadCallback();let x;if(h instanceof Float32Array)x=r.FLOAT;else if(h instanceof Uint16Array)f.isFloat16BufferAttribute?x=r.HALF_FLOAT:x=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=r.SHORT;else if(h instanceof Uint32Array)x=r.UNSIGNED_INT;else if(h instanceof Int32Array)x=r.INT;else if(h instanceof Int8Array)x=r.BYTE;else if(h instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:f.version,size:g}}function s(f,d,h){const m=d.array,g=d.updateRanges;if(r.bindBuffer(h,f),g.length===0)r.bufferSubData(h,0,m);else{g.sort((x,E)=>x.start-E.start);let _=0;for(let x=1;x<g.length;x++){const E=g[_],w=g[x];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++_,g[_]=w)}g.length=_+1;for(let x=0,E=g.length;x<E;x++){const w=g[x];r.bufferSubData(h,w.start*m.BYTES_PER_ELEMENT,m,w.start,w.count)}d.clearUpdateRanges()}d.onUploadCallback()}function a(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const d=e.get(f);d&&(r.deleteBuffer(d.buffer),e.delete(f))}function u(f,d){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const m=e.get(f);(!m||m.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const h=e.get(f);if(h===void 0)e.set(f,t(f,d));else if(h.version<f.version){if(h.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,f,d),h.version=f.version}}return{get:a,remove:l,update:u}}var ME=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,EE=`#ifdef USE_ALPHAHASH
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
#endif`,TE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,CE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RE=`#ifdef USE_AOMAP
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
#endif`,AE=`#ifdef USE_AOMAP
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
#endif`,NE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,UE=`#ifdef USE_IRIDESCENCE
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
#endif`,FE=`#ifdef USE_BUMPMAP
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
#endif`,OE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,HE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,VE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,GE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,WE=`#define PI 3.141592653589793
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
} // validated`,XE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$E=`vec3 transformedNormal = objectNormal;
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
#endif`,qE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,QE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZE="gl_FragColor = linearToOutputTexel( gl_FragColor );",JE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ew=`#ifdef USE_ENVMAP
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
#endif`,tw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nw=`#ifdef USE_ENVMAP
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
#endif`,iw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rw=`#ifdef USE_ENVMAP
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
#endif`,sw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,aw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ow=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cw=`#ifdef USE_GRADIENTMAP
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
}`,uw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hw=`uniform bool receiveShadow;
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
#endif`,pw=`#ifdef USE_ENVMAP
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
#endif`,mw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_w=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xw=`PhysicalMaterial material;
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
#endif`,yw=`struct PhysicalMaterial {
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
}`,Sw=`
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
#endif`,Mw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ew=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ww=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tw=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bw=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cw=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Aw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nw=`#if defined( USE_POINTS_UV )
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
#endif`,Lw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ow=`#ifdef USE_MORPHTARGETS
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
#endif`,kw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gw=`#ifdef USE_NORMALMAP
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
#endif`,Ww=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$w=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,aT=`float getShadowMask() {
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
}`,oT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lT=`#ifdef USE_SKINNING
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
#endif`,cT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uT=`#ifdef USE_SKINNING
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
#endif`,dT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mT=`#ifdef USE_TRANSMISSION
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
#endif`,gT=`#ifdef USE_TRANSMISSION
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
#endif`,vT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ST=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MT=`uniform sampler2D t2D;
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
}`,ET=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,TT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CT=`#include <common>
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
}`,RT=`#if DEPTH_PACKING == 3200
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
}`,AT=`#define DISTANCE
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
}`,PT=`#define DISTANCE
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
}`,NT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DT=`uniform float scale;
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
}`,IT=`uniform vec3 diffuse;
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
}`,UT=`#include <common>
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
}`,FT=`uniform vec3 diffuse;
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
}`,OT=`#define LAMBERT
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
}`,kT=`#define LAMBERT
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
}`,zT=`#define MATCAP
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
}`,BT=`#define MATCAP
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
}`,jT=`#define NORMAL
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
}`,HT=`#define NORMAL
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
}`,VT=`#define PHONG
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
}`,GT=`#define PHONG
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
}`,WT=`#define STANDARD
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
}`,XT=`#define STANDARD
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
}`,$T=`#define TOON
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
}`,qT=`#define TOON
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
}`,YT=`uniform float size;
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
}`,KT=`uniform vec3 diffuse;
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
}`,QT=`#include <common>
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
}`,ZT=`uniform vec3 color;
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
}`,JT=`uniform float rotation;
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
}`,eb=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:ME,alphahash_pars_fragment:EE,alphamap_fragment:wE,alphamap_pars_fragment:TE,alphatest_fragment:bE,alphatest_pars_fragment:CE,aomap_fragment:RE,aomap_pars_fragment:AE,batching_pars_vertex:PE,batching_vertex:NE,begin_vertex:LE,beginnormal_vertex:DE,bsdfs:IE,iridescence_fragment:UE,bumpmap_pars_fragment:FE,clipping_planes_fragment:OE,clipping_planes_pars_fragment:kE,clipping_planes_pars_vertex:zE,clipping_planes_vertex:BE,color_fragment:jE,color_pars_fragment:HE,color_pars_vertex:VE,color_vertex:GE,common:WE,cube_uv_reflection_fragment:XE,defaultnormal_vertex:$E,displacementmap_pars_vertex:qE,displacementmap_vertex:YE,emissivemap_fragment:KE,emissivemap_pars_fragment:QE,colorspace_fragment:ZE,colorspace_pars_fragment:JE,envmap_fragment:ew,envmap_common_pars_fragment:tw,envmap_pars_fragment:nw,envmap_pars_vertex:iw,envmap_physical_pars_fragment:pw,envmap_vertex:rw,fog_vertex:sw,fog_pars_vertex:aw,fog_fragment:ow,fog_pars_fragment:lw,gradientmap_pars_fragment:cw,lightmap_pars_fragment:uw,lights_lambert_fragment:dw,lights_lambert_pars_fragment:fw,lights_pars_begin:hw,lights_toon_fragment:mw,lights_toon_pars_fragment:gw,lights_phong_fragment:vw,lights_phong_pars_fragment:_w,lights_physical_fragment:xw,lights_physical_pars_fragment:yw,lights_fragment_begin:Sw,lights_fragment_maps:Mw,lights_fragment_end:Ew,logdepthbuf_fragment:ww,logdepthbuf_pars_fragment:Tw,logdepthbuf_pars_vertex:bw,logdepthbuf_vertex:Cw,map_fragment:Rw,map_pars_fragment:Aw,map_particle_fragment:Pw,map_particle_pars_fragment:Nw,metalnessmap_fragment:Lw,metalnessmap_pars_fragment:Dw,morphinstance_vertex:Iw,morphcolor_vertex:Uw,morphnormal_vertex:Fw,morphtarget_pars_vertex:Ow,morphtarget_vertex:kw,normal_fragment_begin:zw,normal_fragment_maps:Bw,normal_pars_fragment:jw,normal_pars_vertex:Hw,normal_vertex:Vw,normalmap_pars_fragment:Gw,clearcoat_normal_fragment_begin:Ww,clearcoat_normal_fragment_maps:Xw,clearcoat_pars_fragment:$w,iridescence_pars_fragment:qw,opaque_fragment:Yw,packing:Kw,premultiplied_alpha_fragment:Qw,project_vertex:Zw,dithering_fragment:Jw,dithering_pars_fragment:eT,roughnessmap_fragment:tT,roughnessmap_pars_fragment:nT,shadowmap_pars_fragment:iT,shadowmap_pars_vertex:rT,shadowmap_vertex:sT,shadowmask_pars_fragment:aT,skinbase_vertex:oT,skinning_pars_vertex:lT,skinning_vertex:cT,skinnormal_vertex:uT,specularmap_fragment:dT,specularmap_pars_fragment:fT,tonemapping_fragment:hT,tonemapping_pars_fragment:pT,transmission_fragment:mT,transmission_pars_fragment:gT,uv_pars_fragment:vT,uv_pars_vertex:_T,uv_vertex:xT,worldpos_vertex:yT,background_vert:ST,background_frag:MT,backgroundCube_vert:ET,backgroundCube_frag:wT,cube_vert:TT,cube_frag:bT,depth_vert:CT,depth_frag:RT,distanceRGBA_vert:AT,distanceRGBA_frag:PT,equirect_vert:NT,equirect_frag:LT,linedashed_vert:DT,linedashed_frag:IT,meshbasic_vert:UT,meshbasic_frag:FT,meshlambert_vert:OT,meshlambert_frag:kT,meshmatcap_vert:zT,meshmatcap_frag:BT,meshnormal_vert:jT,meshnormal_frag:HT,meshphong_vert:VT,meshphong_frag:GT,meshphysical_vert:WT,meshphysical_frag:XT,meshtoon_vert:$T,meshtoon_frag:qT,points_vert:YT,points_frag:KT,shadow_vert:QT,shadow_frag:ZT,sprite_vert:JT,sprite_frag:eb},Le={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ai={basic:{uniforms:Dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new St(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Dn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Dn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new St(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Dn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Dn([Le.points,Le.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Dn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Dn([Le.common,Le.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Dn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Dn([Le.sprite,Le.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Dn([Le.common,Le.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Dn([Le.lights,Le.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ai.physical={uniforms:Dn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const sc={r:0,b:0,g:0},is=new Li,tb=new jt;function nb(r,e,t,s,a,l,u){const f=new St(0);let d=l===!0?0:1,h,m,g=null,_=0,x=null;function E(b){let R=b.isScene===!0?b.background:null;return R&&R.isTexture&&(R=(b.backgroundBlurriness>0?t:e).get(R)),R}function w(b){let R=!1;const k=E(b);k===null?y(f,d):k&&k.isColor&&(y(k,1),R=!0);const U=r.xr.getEnvironmentBlendMode();U==="additive"?s.buffers.color.setClear(0,0,0,1,u):U==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,u),(r.autoClear||R)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(b,R){const k=E(R);k&&(k.isCubeTexture||k.mapping===Dc)?(m===void 0&&(m=new Cn(new gs(1,1,1),new kr({name:"BackgroundCubeMaterial",uniforms:va(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(U,D,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),is.copy(R.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.material.uniforms.envMap.value=k,m.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(tb.makeRotationFromEuler(is)),m.material.toneMapped=Pt.getTransfer(k.colorSpace)!==It,(g!==k||_!==k.version||x!==r.toneMapping)&&(m.material.needsUpdate=!0,g=k,_=k.version,x=r.toneMapping),m.layers.enableAll(),b.unshift(m,m.geometry,m.material,0,0,null)):k&&k.isTexture&&(h===void 0&&(h=new Cn(new Ic(2,2),new kr({name:"BackgroundMaterial",uniforms:va(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=k,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.toneMapped=Pt.getTransfer(k.colorSpace)!==It,k.matrixAutoUpdate===!0&&k.updateMatrix(),h.material.uniforms.uvTransform.value.copy(k.matrix),(g!==k||_!==k.version||x!==r.toneMapping)&&(h.material.needsUpdate=!0,g=k,_=k.version,x=r.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function y(b,R){b.getRGB(sc,k0(r)),s.buffers.color.setClear(sc.r,sc.g,sc.b,R,u)}function A(){m!==void 0&&(m.geometry.dispose(),m.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return f},setClearColor:function(b,R=1){f.set(b),d=R,y(f,d)},getClearAlpha:function(){return d},setClearAlpha:function(b){d=b,y(f,d)},render:w,addToRenderList:M,dispose:A}}function ib(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},a=_(null);let l=a,u=!1;function f(T,I,H,X,ie){let Y=!1;const ee=g(X,H,I);l!==ee&&(l=ee,h(l.object)),Y=x(T,X,H,ie),Y&&E(T,X,H,ie),ie!==null&&e.update(ie,r.ELEMENT_ARRAY_BUFFER),(Y||u)&&(u=!1,R(T,I,H,X),ie!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function d(){return r.createVertexArray()}function h(T){return r.bindVertexArray(T)}function m(T){return r.deleteVertexArray(T)}function g(T,I,H){const X=H.wireframe===!0;let ie=s[T.id];ie===void 0&&(ie={},s[T.id]=ie);let Y=ie[I.id];Y===void 0&&(Y={},ie[I.id]=Y);let ee=Y[X];return ee===void 0&&(ee=_(d()),Y[X]=ee),ee}function _(T){const I=[],H=[],X=[];for(let ie=0;ie<t;ie++)I[ie]=0,H[ie]=0,X[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:X,object:T,attributes:{},index:null}}function x(T,I,H,X){const ie=l.attributes,Y=I.attributes;let ee=0;const oe=H.getAttributes();for(const V in oe)if(oe[V].location>=0){const de=ie[V];let B=Y[V];if(B===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(B=T.instanceColor)),de===void 0||de.attribute!==B||B&&de.data!==B.data)return!0;ee++}return l.attributesNum!==ee||l.index!==X}function E(T,I,H,X){const ie={},Y=I.attributes;let ee=0;const oe=H.getAttributes();for(const V in oe)if(oe[V].location>=0){let de=Y[V];de===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(de=T.instanceColor));const B={};B.attribute=de,de&&de.data&&(B.data=de.data),ie[V]=B,ee++}l.attributes=ie,l.attributesNum=ee,l.index=X}function w(){const T=l.newAttributes;for(let I=0,H=T.length;I<H;I++)T[I]=0}function M(T){y(T,0)}function y(T,I){const H=l.newAttributes,X=l.enabledAttributes,ie=l.attributeDivisors;H[T]=1,X[T]===0&&(r.enableVertexAttribArray(T),X[T]=1),ie[T]!==I&&(r.vertexAttribDivisor(T,I),ie[T]=I)}function A(){const T=l.newAttributes,I=l.enabledAttributes;for(let H=0,X=I.length;H<X;H++)I[H]!==T[H]&&(r.disableVertexAttribArray(H),I[H]=0)}function b(T,I,H,X,ie,Y,ee){ee===!0?r.vertexAttribIPointer(T,I,H,ie,Y):r.vertexAttribPointer(T,I,H,X,ie,Y)}function R(T,I,H,X){w();const ie=X.attributes,Y=H.getAttributes(),ee=I.defaultAttributeValues;for(const oe in Y){const V=Y[oe];if(V.location>=0){let he=ie[oe];if(he===void 0&&(oe==="instanceMatrix"&&T.instanceMatrix&&(he=T.instanceMatrix),oe==="instanceColor"&&T.instanceColor&&(he=T.instanceColor)),he!==void 0){const de=he.normalized,B=he.itemSize,ce=e.get(he);if(ce===void 0)continue;const De=ce.buffer,se=ce.type,ge=ce.bytesPerElement,pe=se===r.INT||se===r.UNSIGNED_INT||he.gpuType===ph;if(he.isInterleavedBufferAttribute){const me=he.data,Ce=me.stride,Ie=he.offset;if(me.isInstancedInterleavedBuffer){for(let Ze=0;Ze<V.locationSize;Ze++)y(V.location+Ze,me.meshPerAttribute);T.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ze=0;Ze<V.locationSize;Ze++)M(V.location+Ze);r.bindBuffer(r.ARRAY_BUFFER,De);for(let Ze=0;Ze<V.locationSize;Ze++)b(V.location+Ze,B/V.locationSize,se,de,Ce*ge,(Ie+B/V.locationSize*Ze)*ge,pe)}else{if(he.isInstancedBufferAttribute){for(let me=0;me<V.locationSize;me++)y(V.location+me,he.meshPerAttribute);T.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let me=0;me<V.locationSize;me++)M(V.location+me);r.bindBuffer(r.ARRAY_BUFFER,De);for(let me=0;me<V.locationSize;me++)b(V.location+me,B/V.locationSize,se,de,B*ge,B/V.locationSize*me*ge,pe)}}else if(ee!==void 0){const de=ee[oe];if(de!==void 0)switch(de.length){case 2:r.vertexAttrib2fv(V.location,de);break;case 3:r.vertexAttrib3fv(V.location,de);break;case 4:r.vertexAttrib4fv(V.location,de);break;default:r.vertexAttrib1fv(V.location,de)}}}}A()}function k(){O();for(const T in s){const I=s[T];for(const H in I){const X=I[H];for(const ie in X)m(X[ie].object),delete X[ie];delete I[H]}delete s[T]}}function U(T){if(s[T.id]===void 0)return;const I=s[T.id];for(const H in I){const X=I[H];for(const ie in X)m(X[ie].object),delete X[ie];delete I[H]}delete s[T.id]}function D(T){for(const I in s){const H=s[I];if(H[T.id]===void 0)continue;const X=H[T.id];for(const ie in X)m(X[ie].object),delete X[ie];delete H[T.id]}}function O(){P(),u=!0,l!==a&&(l=a,h(l.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:f,reset:O,resetDefaultState:P,dispose:k,releaseStatesOfGeometry:U,releaseStatesOfProgram:D,initAttributes:w,enableAttribute:M,disableUnusedAttributes:A}}function rb(r,e,t){let s;function a(h){s=h}function l(h,m){r.drawArrays(s,h,m),t.update(m,s,1)}function u(h,m,g){g!==0&&(r.drawArraysInstanced(s,h,m,g),t.update(m,s,g))}function f(h,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,h,0,m,0,g);let x=0;for(let E=0;E<g;E++)x+=m[E];t.update(x,s,1)}function d(h,m,g,_){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let E=0;E<h.length;E++)u(h[E],m[E],_[E]);else{x.multiDrawArraysInstancedWEBGL(s,h,0,m,0,_,0,g);let E=0;for(let w=0;w<g;w++)E+=m[w]*_[w];t.update(E,s,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function sb(r,e,t,s){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");a=r.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(D){return!(D!==_i&&s.convert(D)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(D){const O=D===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==nr&&s.convert(D)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Zi&&!O)}function d(D){if(D==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=d(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),y=r.getParameter(r.MAX_VERTEX_ATTRIBS),A=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),R=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),k=E>0,U=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:x,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:R,vertexTextures:k,maxSamples:U}}function ab(r){const e=this;let t=null,s=0,a=!1,l=!1;const u=new ss,f=new ft,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const x=g.length!==0||_||s!==0||a;return a=_,s=g.length,x},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,_){t=m(g,_,0)},this.setState=function(g,_,x){const E=g.clippingPlanes,w=g.clipIntersection,M=g.clipShadows,y=r.get(g);if(!a||E===null||E.length===0||l&&!M)l?m(null):h();else{const A=l?0:s,b=A*4;let R=y.clippingState||null;d.value=R,R=m(E,_,b,x);for(let k=0;k!==b;++k)R[k]=t[k];y.clippingState=R,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=A}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function m(g,_,x,E){const w=g!==null?g.length:0;let M=null;if(w!==0){if(M=d.value,E!==!0||M===null){const y=x+w*4,A=_.matrixWorldInverse;f.getNormalMatrix(A),(M===null||M.length<y)&&(M=new Float32Array(y));for(let b=0,R=x;b!==w;++b,R+=4)u.copy(g[b]).applyMatrix4(A,f),u.normal.toArray(M,R),M[R+3]=u.constant}d.value=M,d.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,M}}function ob(r){let e=new WeakMap;function t(u,f){return f===yf?u.mapping=fa:f===Sf&&(u.mapping=ha),u}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===yf||f===Sf)if(e.has(u)){const d=e.get(u).texture;return t(d,u.mapping)}else{const d=u.image;if(d&&d.height>0){const h=new iE(d.height);return h.fromEquirectangularTexture(r,u),e.set(u,h),u.addEventListener("dispose",a),t(h.texture,u.mapping)}else return null}}return u}function a(u){const f=u.target;f.removeEventListener("dispose",a);const d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}const ra=4,Kg=[.125,.215,.35,.446,.526,.582],cs=20,qd=new gE,Qg=new St;let Yd=null,Kd=0,Qd=0,Zd=!1;const os=(1+Math.sqrt(5))/2,ta=1/os,Zg=[new Q(-os,ta,0),new Q(os,ta,0),new Q(-ta,0,os),new Q(ta,0,os),new Q(0,os,-ta),new Q(0,os,ta),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)];class Jg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,a=100){Yd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yd,Kd,Qd),this._renderer.xr.enabled=Zd,e.scissorTest=!1,ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fa||e.mapping===ha?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Zd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:yo,format:_i,colorSpace:ga,depthBuffer:!1},a=ev(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ev(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lb(l)),this._blurMaterial=cb(l,e,t)}return a}_compileMaterial(e){const t=new Cn(this._lodPlanes[0],e);this._renderer.compile(t,qd)}_sceneToCubeUV(e,t,s,a){const f=new Qn(90,1,t,s),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,_=m.toneMapping;m.getClearColor(Qg),m.toneMapping=Fr,m.autoClear=!1;const x=new U0({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),E=new Cn(new gs,x);let w=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,w=!0):(x.color.copy(Qg),w=!0);for(let y=0;y<6;y++){const A=y%3;A===0?(f.up.set(0,d[y],0),f.lookAt(h[y],0,0)):A===1?(f.up.set(0,0,d[y]),f.lookAt(0,h[y],0)):(f.up.set(0,d[y],0),f.lookAt(0,0,h[y]));const b=this._cubeSize;ac(a,A*b,y>2?b:0,b,b),m.setRenderTarget(a),w&&m.render(E,f),m.render(e,f)}E.geometry.dispose(),E.material.dispose(),m.toneMapping=_,m.autoClear=g,e.background=M}_textureToCubeUV(e,t){const s=this._renderer,a=e.mapping===fa||e.mapping===ha;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=nv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tv());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new Cn(this._lodPlanes[0],l),f=l.uniforms;f.envMap.value=e;const d=this._cubeSize;ac(t,0,0,3*d,2*d),s.setRenderTarget(t),s.render(u,qd)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),f=Zg[(a-l-1)%Zg.length];this._blur(e,l-1,l,u,f)}t.autoClear=s}_blur(e,t,s,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,s,a,"latitudinal",l),this._halfBlur(u,e,s,s,a,"longitudinal",l)}_halfBlur(e,t,s,a,l,u,f){const d=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new Cn(this._lodPlanes[a],h),_=h.uniforms,x=this._sizeLods[s]-1,E=isFinite(l)?Math.PI/(2*x):2*Math.PI/(2*cs-1),w=l/E,M=isFinite(l)?1+Math.floor(m*w):cs;M>cs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${cs}`);const y=[];let A=0;for(let D=0;D<cs;++D){const O=D/w,P=Math.exp(-O*O/2);y.push(P),D===0?A+=P:D<M&&(A+=2*P)}for(let D=0;D<y.length;D++)y[D]=y[D]/A;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=y,_.latitudinal.value=u==="latitudinal",f&&(_.poleAxis.value=f);const{_lodMax:b}=this;_.dTheta.value=E,_.mipInt.value=b-s;const R=this._sizeLods[a],k=3*R*(a>b-ra?a-b+ra:0),U=4*(this._cubeSize-R);ac(t,k,U,3*R,2*R),d.setRenderTarget(t),d.render(g,qd)}}function lb(r){const e=[],t=[],s=[];let a=r;const l=r-ra+1+Kg.length;for(let u=0;u<l;u++){const f=Math.pow(2,a);t.push(f);let d=1/f;u>r-ra?d=Kg[u-r+ra-1]:u===0&&(d=0),s.push(d);const h=1/(f-2),m=-h,g=1+h,_=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,E=6,w=3,M=2,y=1,A=new Float32Array(w*E*x),b=new Float32Array(M*E*x),R=new Float32Array(y*E*x);for(let U=0;U<x;U++){const D=U%3*2/3-1,O=U>2?0:-1,P=[D,O,0,D+2/3,O,0,D+2/3,O+1,0,D,O,0,D+2/3,O+1,0,D,O+1,0];A.set(P,w*E*U),b.set(_,M*E*U);const T=[U,U,U,U,U,U];R.set(T,y*E*U)}const k=new In;k.setAttribute("position",new Si(A,w)),k.setAttribute("uv",new Si(b,M)),k.setAttribute("faceIndex",new Si(R,y)),e.push(k),a>ra&&a--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function ev(r,e,t){const s=new ms(r,e,t);return s.texture.mapping=Dc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function ac(r,e,t,s,a){r.viewport.set(e,t,s,a),r.scissor.set(e,t,s,a)}function cb(r,e,t){const s=new Float32Array(cs),a=new Q(0,1,0);return new kr({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function tv(){return new kr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function nv(){return new kr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function ub(r){let e=new WeakMap,t=null;function s(f){if(f&&f.isTexture){const d=f.mapping,h=d===yf||d===Sf,m=d===fa||d===ha;if(h||m){let g=e.get(f);const _=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return t===null&&(t=new Jg(r)),g=h?t.fromEquirectangular(f,g):t.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{const x=f.image;return h&&x&&x.height>0||m&&x&&a(x)?(t===null&&(t=new Jg(r)),g=h?t.fromEquirectangular(f):t.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",l),g.texture):null}}}return f}function a(f){let d=0;const h=6;for(let m=0;m<h;m++)f[m]!==void 0&&d++;return d===h}function l(f){const d=f.target;d.removeEventListener("dispose",l);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:u}}function db(r){const e={};function t(s){if(e[s]!==void 0)return e[s];let a;switch(s){case"WEBGL_depth_texture":a=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=r.getExtension(s)}return e[s]=a,a}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const a=t(s);return a===null&&na("THREE.WebGLRenderer: "+s+" extension not supported."),a}}}function fb(r,e,t,s){const a={},l=new WeakMap;function u(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);_.removeEventListener("dispose",u),delete a[_.id];const x=l.get(_);x&&(e.remove(x),l.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function f(g,_){return a[_.id]===!0||(_.addEventListener("dispose",u),a[_.id]=!0,t.memory.geometries++),_}function d(g){const _=g.attributes;for(const x in _)e.update(_[x],r.ARRAY_BUFFER)}function h(g){const _=[],x=g.index,E=g.attributes.position;let w=0;if(x!==null){const A=x.array;w=x.version;for(let b=0,R=A.length;b<R;b+=3){const k=A[b+0],U=A[b+1],D=A[b+2];_.push(k,U,U,D,D,k)}}else if(E!==void 0){const A=E.array;w=E.version;for(let b=0,R=A.length/3-1;b<R;b+=3){const k=b+0,U=b+1,D=b+2;_.push(k,U,U,D,D,k)}}else return;const M=new(P0(_)?O0:F0)(_,1);M.version=w;const y=l.get(g);y&&e.remove(y),l.set(g,M)}function m(g){const _=l.get(g);if(_){const x=g.index;x!==null&&_.version<x.version&&h(g)}else h(g);return l.get(g)}return{get:f,update:d,getWireframeAttribute:m}}function hb(r,e,t){let s;function a(_){s=_}let l,u;function f(_){l=_.type,u=_.bytesPerElement}function d(_,x){r.drawElements(s,x,l,_*u),t.update(x,s,1)}function h(_,x,E){E!==0&&(r.drawElementsInstanced(s,x,l,_*u,E),t.update(x,s,E))}function m(_,x,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,l,_,0,E);let M=0;for(let y=0;y<E;y++)M+=x[y];t.update(M,s,1)}function g(_,x,E,w){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<_.length;y++)h(_[y]/u,x[y],w[y]);else{M.multiDrawElementsInstancedWEBGL(s,x,0,l,_,0,w,0,E);let y=0;for(let A=0;A<E;A++)y+=x[A]*w[A];t.update(y,s,1)}}this.setMode=a,this.setIndex=f,this.render=d,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function pb(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,f){switch(t.calls++,u){case r.TRIANGLES:t.triangles+=f*(l/3);break;case r.LINES:t.lines+=f*(l/2);break;case r.LINE_STRIP:t.lines+=f*(l-1);break;case r.LINE_LOOP:t.lines+=f*l;break;case r.POINTS:t.points+=f*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:s}}function mb(r,e,t){const s=new WeakMap,a=new Ut;function l(u,f,d){const h=u.morphTargetInfluences,m=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=m!==void 0?m.length:0;let _=s.get(f);if(_===void 0||_.count!==g){let T=function(){O.dispose(),s.delete(f),f.removeEventListener("dispose",T)};var x=T;_!==void 0&&_.texture.dispose();const E=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,y=f.morphAttributes.position||[],A=f.morphAttributes.normal||[],b=f.morphAttributes.color||[];let R=0;E===!0&&(R=1),w===!0&&(R=2),M===!0&&(R=3);let k=f.attributes.position.count*R,U=1;k>e.maxTextureSize&&(U=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const D=new Float32Array(k*U*4*g),O=new L0(D,k,U,g);O.type=Zi,O.needsUpdate=!0;const P=R*4;for(let I=0;I<g;I++){const H=y[I],X=A[I],ie=b[I],Y=k*U*4*I;for(let ee=0;ee<H.count;ee++){const oe=ee*P;E===!0&&(a.fromBufferAttribute(H,ee),D[Y+oe+0]=a.x,D[Y+oe+1]=a.y,D[Y+oe+2]=a.z,D[Y+oe+3]=0),w===!0&&(a.fromBufferAttribute(X,ee),D[Y+oe+4]=a.x,D[Y+oe+5]=a.y,D[Y+oe+6]=a.z,D[Y+oe+7]=0),M===!0&&(a.fromBufferAttribute(ie,ee),D[Y+oe+8]=a.x,D[Y+oe+9]=a.y,D[Y+oe+10]=a.z,D[Y+oe+11]=ie.itemSize===4?a.w:1)}}_={count:g,texture:O,size:new Mt(k,U)},s.set(f,_),f.addEventListener("dispose",T)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(r,"morphTexture",u.morphTexture,t);else{let E=0;for(let M=0;M<h.length;M++)E+=h[M];const w=f.morphTargetsRelative?1:1-E;d.getUniforms().setValue(r,"morphTargetBaseInfluence",w),d.getUniforms().setValue(r,"morphTargetInfluences",h)}d.getUniforms().setValue(r,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:l}}function gb(r,e,t,s){let a=new WeakMap;function l(d){const h=s.render.frame,m=d.geometry,g=e.get(d,m);if(a.get(g)!==h&&(e.update(g),a.set(g,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",f)===!1&&d.addEventListener("dispose",f),a.get(d)!==h&&(t.update(d.instanceMatrix,r.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,r.ARRAY_BUFFER),a.set(d,h))),d.isSkinnedMesh){const _=d.skeleton;a.get(_)!==h&&(_.update(),a.set(_,h))}return g}function u(){a=new WeakMap}function f(d){const h=d.target;h.removeEventListener("dispose",f),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:l,dispose:u}}const X0=new Gn,iv=new V0(1,1),$0=new L0,q0=new jM,Y0=new B0,rv=[],sv=[],av=new Float32Array(16),ov=new Float32Array(9),lv=new Float32Array(4);function Ma(r,e,t){const s=r[0];if(s<=0||s>0)return r;const a=e*t;let l=rv[a];if(l===void 0&&(l=new Float32Array(a),rv[a]=l),e!==0){s.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,r[u].toArray(l,f)}return l}function on(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function ln(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function Uc(r,e){let t=sv[e];t===void 0&&(t=new Int32Array(e),sv[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function vb(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function _b(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;r.uniform2fv(this.addr,e),ln(t,e)}}function xb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;r.uniform3fv(this.addr,e),ln(t,e)}}function yb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;r.uniform4fv(this.addr,e),ln(t,e)}}function Sb(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(on(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,s))return;lv.set(s),r.uniformMatrix2fv(this.addr,!1,lv),ln(t,s)}}function Mb(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(on(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,s))return;ov.set(s),r.uniformMatrix3fv(this.addr,!1,ov),ln(t,s)}}function Eb(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(on(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,s))return;av.set(s),r.uniformMatrix4fv(this.addr,!1,av),ln(t,s)}}function wb(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Tb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;r.uniform2iv(this.addr,e),ln(t,e)}}function bb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;r.uniform3iv(this.addr,e),ln(t,e)}}function Cb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;r.uniform4iv(this.addr,e),ln(t,e)}}function Rb(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ab(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;r.uniform2uiv(this.addr,e),ln(t,e)}}function Pb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;r.uniform3uiv(this.addr,e),ln(t,e)}}function Nb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;r.uniform4uiv(this.addr,e),ln(t,e)}}function Lb(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a);let l;this.type===r.SAMPLER_2D_SHADOW?(iv.compareFunction=A0,l=iv):l=X0,t.setTexture2D(e||l,a)}function Db(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),t.setTexture3D(e||q0,a)}function Ib(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),t.setTextureCube(e||Y0,a)}function Ub(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),t.setTexture2DArray(e||$0,a)}function Fb(r){switch(r){case 5126:return vb;case 35664:return _b;case 35665:return xb;case 35666:return yb;case 35674:return Sb;case 35675:return Mb;case 35676:return Eb;case 5124:case 35670:return wb;case 35667:case 35671:return Tb;case 35668:case 35672:return bb;case 35669:case 35673:return Cb;case 5125:return Rb;case 36294:return Ab;case 36295:return Pb;case 36296:return Nb;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Ub}}function Ob(r,e){r.uniform1fv(this.addr,e)}function kb(r,e){const t=Ma(e,this.size,2);r.uniform2fv(this.addr,t)}function zb(r,e){const t=Ma(e,this.size,3);r.uniform3fv(this.addr,t)}function Bb(r,e){const t=Ma(e,this.size,4);r.uniform4fv(this.addr,t)}function jb(r,e){const t=Ma(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Hb(r,e){const t=Ma(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Vb(r,e){const t=Ma(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Gb(r,e){r.uniform1iv(this.addr,e)}function Wb(r,e){r.uniform2iv(this.addr,e)}function Xb(r,e){r.uniform3iv(this.addr,e)}function $b(r,e){r.uniform4iv(this.addr,e)}function qb(r,e){r.uniform1uiv(this.addr,e)}function Yb(r,e){r.uniform2uiv(this.addr,e)}function Kb(r,e){r.uniform3uiv(this.addr,e)}function Qb(r,e){r.uniform4uiv(this.addr,e)}function Zb(r,e,t){const s=this.cache,a=e.length,l=Uc(t,a);on(s,l)||(r.uniform1iv(this.addr,l),ln(s,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||X0,l[u])}function Jb(r,e,t){const s=this.cache,a=e.length,l=Uc(t,a);on(s,l)||(r.uniform1iv(this.addr,l),ln(s,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||q0,l[u])}function e2(r,e,t){const s=this.cache,a=e.length,l=Uc(t,a);on(s,l)||(r.uniform1iv(this.addr,l),ln(s,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||Y0,l[u])}function t2(r,e,t){const s=this.cache,a=e.length,l=Uc(t,a);on(s,l)||(r.uniform1iv(this.addr,l),ln(s,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||$0,l[u])}function n2(r){switch(r){case 5126:return Ob;case 35664:return kb;case 35665:return zb;case 35666:return Bb;case 35674:return jb;case 35675:return Hb;case 35676:return Vb;case 5124:case 35670:return Gb;case 35667:case 35671:return Wb;case 35668:case 35672:return Xb;case 35669:case 35673:return $b;case 5125:return qb;case 36294:return Yb;case 36295:return Kb;case 36296:return Qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Jb;case 35680:case 36300:case 36308:case 36293:return e2;case 36289:case 36303:case 36311:case 36292:return t2}}class i2{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=Fb(t.type)}}class r2{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n2(t.type)}}class s2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const f=a[l];f.setValue(e,t[f.id],s)}}}const Jd=/(\w+)(\])?(\[|\.)?/g;function cv(r,e){r.seq.push(e),r.map[e.id]=e}function a2(r,e,t){const s=r.name,a=s.length;for(Jd.lastIndex=0;;){const l=Jd.exec(s),u=Jd.lastIndex;let f=l[1];const d=l[2]==="]",h=l[3];if(d&&(f=f|0),h===void 0||h==="["&&u+2===a){cv(t,h===void 0?new i2(f,r,e):new r2(f,r,e));break}else{let g=t.map[f];g===void 0&&(g=new s2(f),cv(t,g)),t=g}}}class gc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<s;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);a2(l,u,this)}}setValue(e,t,s,a){const l=this.map[t];l!==void 0&&l.setValue(e,s,a)}setOptional(e,t,s){const a=t[s];a!==void 0&&this.setValue(e,s,a)}static upload(e,t,s,a){for(let l=0,u=t.length;l!==u;++l){const f=t[l],d=s[f.id];d.needsUpdate!==!1&&f.setValue(e,d.value,a)}}static seqWithValue(e,t){const s=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&s.push(u)}return s}}function uv(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const o2=37297;let l2=0;function c2(r,e){const t=r.split(`
`),s=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const f=u+1;s.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return s.join(`
`)}const dv=new ft;function u2(r){Pt._getMatrix(dv,Pt.workingColorSpace,r);const e=`mat3( ${dv.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(r)){case Sc:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function fv(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),a=r.getShaderInfoLog(e).trim();if(s&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+c2(r.getShaderSource(e),u)}else return a}function d2(r,e){const t=u2(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f2(r,e){let t;switch(e){case hM:t="Linear";break;case pM:t="Reinhard";break;case mM:t="Cineon";break;case gM:t="ACESFilmic";break;case _M:t="AgX";break;case xM:t="Neutral";break;case vM:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oc=new Q;function h2(){Pt.getLuminanceCoefficients(oc);const r=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function m2(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function g2(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){const l=r.getActiveAttrib(e,a),u=l.name;let f=1;l.type===r.FLOAT_MAT2&&(f=2),l.type===r.FLOAT_MAT3&&(f=3),l.type===r.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:r.getAttribLocation(e,u),locationSize:f}}return t}function fo(r){return r!==""}function hv(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const v2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zf(r){return r.replace(v2,x2)}const _2=new Map;function x2(r,e){let t=pt[e];if(t===void 0){const s=_2.get(e);if(s!==void 0)t=pt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Zf(t)}const y2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mv(r){return r.replace(y2,S2)}function S2(r,e,t,s){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function gv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function M2(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===m0?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===X1?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function E2(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case fa:case ha:e="ENVMAP_TYPE_CUBE";break;case Dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w2(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ha:e="ENVMAP_MODE_REFRACTION";break}return e}function T2(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case g0:e="ENVMAP_BLENDING_MULTIPLY";break;case dM:e="ENVMAP_BLENDING_MIX";break;case fM:e="ENVMAP_BLENDING_ADD";break}return e}function b2(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function C2(r,e,t,s){const a=r.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const d=M2(t),h=E2(t),m=w2(t),g=T2(t),_=b2(t),x=p2(t),E=m2(l),w=a.createProgram();let M,y,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(fo).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(fo).join(`
`),y.length>0&&(y+=`
`)):(M=[gv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),y=[gv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?pt.tonemapping_pars_fragment:"",t.toneMapping!==Fr?f2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,d2("linearToOutputTexel",t.outputColorSpace),h2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),u=Zf(u),u=hv(u,t),u=pv(u,t),f=Zf(f),f=hv(f,t),f=pv(f,t),u=mv(u),f=mv(f),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,M=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",t.glslVersion===yg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const b=A+M+u,R=A+y+f,k=uv(a,a.VERTEX_SHADER,b),U=uv(a,a.FRAGMENT_SHADER,R);a.attachShader(w,k),a.attachShader(w,U),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function D(I){if(r.debug.checkShaderErrors){const H=a.getProgramInfoLog(w).trim(),X=a.getShaderInfoLog(k).trim(),ie=a.getShaderInfoLog(U).trim();let Y=!0,ee=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(a,w,k,U);else{const oe=fv(a,k,"vertex"),V=fv(a,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+oe+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(X===""||ie==="")&&(ee=!1);ee&&(I.diagnostics={runnable:Y,programLog:H,vertexShader:{log:X,prefix:M},fragmentShader:{log:ie,prefix:y}})}a.deleteShader(k),a.deleteShader(U),O=new gc(a,w),P=g2(a,w)}let O;this.getUniforms=function(){return O===void 0&&D(this),O};let P;this.getAttributes=function(){return P===void 0&&D(this),P};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=a.getProgramParameter(w,o2)),T},this.destroy=function(){s.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l2++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=k,this.fragmentShader=U,this}let R2=0;class A2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(s),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new P2(e),t.set(e,s)),s}}class P2{constructor(e){this.id=R2++,this.code=e,this.usedTimes=0}}function N2(r,e,t,s,a,l,u){const f=new D0,d=new A2,h=new Set,m=[],g=a.logarithmicDepthBuffer,_=a.vertexTextures;let x=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(P){return h.add(P),P===0?"uv":`uv${P}`}function M(P,T,I,H,X){const ie=H.fog,Y=X.geometry,ee=P.isMeshStandardMaterial?H.environment:null,oe=(P.isMeshStandardMaterial?t:e).get(P.envMap||ee),V=oe&&oe.mapping===Dc?oe.image.height:null,he=E[P.type];P.precision!==null&&(x=a.getMaxPrecision(P.precision),x!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",x,"instead."));const de=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,B=de!==void 0?de.length:0;let ce=0;Y.morphAttributes.position!==void 0&&(ce=1),Y.morphAttributes.normal!==void 0&&(ce=2),Y.morphAttributes.color!==void 0&&(ce=3);let De,se,ge,pe;if(he){const bt=Ai[he];De=bt.vertexShader,se=bt.fragmentShader}else De=P.vertexShader,se=P.fragmentShader,d.update(P),ge=d.getVertexShaderID(P),pe=d.getFragmentShaderID(P);const me=r.getRenderTarget(),Ce=r.state.buffers.depth.getReversed(),Ie=X.isInstancedMesh===!0,Ze=X.isBatchedMesh===!0,q=!!P.map,Re=!!P.matcap,wt=!!oe,G=!!P.aoMap,Zt=!!P.lightMap,ot=!!P.bumpMap,ht=!!P.normalMap,Ke=!!P.displacementMap,Nt=!!P.emissiveMap,Xe=!!P.metalnessMap,F=!!P.roughnessMap,N=P.anisotropy>0,ae=P.clearcoat>0,xe=P.dispersion>0,Se=P.iridescence>0,ve=P.sheen>0,qe=P.transmission>0,Ae=N&&!!P.anisotropyMap,ze=ae&&!!P.clearcoatMap,mt=ae&&!!P.clearcoatNormalMap,Te=ae&&!!P.clearcoatRoughnessMap,je=Se&&!!P.iridescenceMap,Je=Se&&!!P.iridescenceThicknessMap,it=ve&&!!P.sheenColorMap,He=ve&&!!P.sheenRoughnessMap,gt=!!P.specularMap,lt=!!P.specularColorMap,Lt=!!P.specularIntensityMap,K=qe&&!!P.transmissionMap,Pe=qe&&!!P.thicknessMap,fe=!!P.gradientMap,_e=!!P.alphaMap,Fe=P.alphaTest>0,Ue=!!P.alphaHash,ct=!!P.extensions;let kt=Fr;P.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(kt=r.toneMapping);const rn={shaderID:he,shaderType:P.type,shaderName:P.name,vertexShader:De,fragmentShader:se,defines:P.defines,customVertexShaderID:ge,customFragmentShaderID:pe,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:x,batching:Ze,batchingColor:Ze&&X._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&X.instanceColor!==null,instancingMorph:Ie&&X.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:me===null?r.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ga,alphaToCoverage:!!P.alphaToCoverage,map:q,matcap:Re,envMap:wt,envMapMode:wt&&oe.mapping,envMapCubeUVHeight:V,aoMap:G,lightMap:Zt,bumpMap:ot,normalMap:ht,displacementMap:_&&Ke,emissiveMap:Nt,normalMapObjectSpace:ht&&P.normalMapType===EM,normalMapTangentSpace:ht&&P.normalMapType===R0,metalnessMap:Xe,roughnessMap:F,anisotropy:N,anisotropyMap:Ae,clearcoat:ae,clearcoatMap:ze,clearcoatNormalMap:mt,clearcoatRoughnessMap:Te,dispersion:xe,iridescence:Se,iridescenceMap:je,iridescenceThicknessMap:Je,sheen:ve,sheenColorMap:it,sheenRoughnessMap:He,specularMap:gt,specularColorMap:lt,specularIntensityMap:Lt,transmission:qe,transmissionMap:K,thicknessMap:Pe,gradientMap:fe,opaque:P.transparent===!1&&P.blending===sa&&P.alphaToCoverage===!1,alphaMap:_e,alphaTest:Fe,alphaHash:Ue,combine:P.combine,mapUv:q&&w(P.map.channel),aoMapUv:G&&w(P.aoMap.channel),lightMapUv:Zt&&w(P.lightMap.channel),bumpMapUv:ot&&w(P.bumpMap.channel),normalMapUv:ht&&w(P.normalMap.channel),displacementMapUv:Ke&&w(P.displacementMap.channel),emissiveMapUv:Nt&&w(P.emissiveMap.channel),metalnessMapUv:Xe&&w(P.metalnessMap.channel),roughnessMapUv:F&&w(P.roughnessMap.channel),anisotropyMapUv:Ae&&w(P.anisotropyMap.channel),clearcoatMapUv:ze&&w(P.clearcoatMap.channel),clearcoatNormalMapUv:mt&&w(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&w(P.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&w(P.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&w(P.iridescenceThicknessMap.channel),sheenColorMapUv:it&&w(P.sheenColorMap.channel),sheenRoughnessMapUv:He&&w(P.sheenRoughnessMap.channel),specularMapUv:gt&&w(P.specularMap.channel),specularColorMapUv:lt&&w(P.specularColorMap.channel),specularIntensityMapUv:Lt&&w(P.specularIntensityMap.channel),transmissionMapUv:K&&w(P.transmissionMap.channel),thicknessMapUv:Pe&&w(P.thicknessMap.channel),alphaMapUv:_e&&w(P.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ht||N),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Y.attributes.uv&&(q||_e),fog:!!ie,useFog:P.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Ce,skinning:X.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ce,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:kt,decodeVideoTexture:q&&P.map.isVideoTexture===!0&&Pt.getTransfer(P.map.colorSpace)===It,decodeVideoTextureEmissive:Nt&&P.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(P.emissiveMap.colorSpace)===It,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Qi,flipSided:P.side===Vn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ct&&P.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&P.extensions.multiDraw===!0||Ze)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return rn.vertexUv1s=h.has(1),rn.vertexUv2s=h.has(2),rn.vertexUv3s=h.has(3),h.clear(),rn}function y(P){const T=[];if(P.shaderID?T.push(P.shaderID):(T.push(P.customVertexShaderID),T.push(P.customFragmentShaderID)),P.defines!==void 0)for(const I in P.defines)T.push(I),T.push(P.defines[I]);return P.isRawShaderMaterial===!1&&(A(T,P),b(T,P),T.push(r.outputColorSpace)),T.push(P.customProgramCacheKey),T.join()}function A(P,T){P.push(T.precision),P.push(T.outputColorSpace),P.push(T.envMapMode),P.push(T.envMapCubeUVHeight),P.push(T.mapUv),P.push(T.alphaMapUv),P.push(T.lightMapUv),P.push(T.aoMapUv),P.push(T.bumpMapUv),P.push(T.normalMapUv),P.push(T.displacementMapUv),P.push(T.emissiveMapUv),P.push(T.metalnessMapUv),P.push(T.roughnessMapUv),P.push(T.anisotropyMapUv),P.push(T.clearcoatMapUv),P.push(T.clearcoatNormalMapUv),P.push(T.clearcoatRoughnessMapUv),P.push(T.iridescenceMapUv),P.push(T.iridescenceThicknessMapUv),P.push(T.sheenColorMapUv),P.push(T.sheenRoughnessMapUv),P.push(T.specularMapUv),P.push(T.specularColorMapUv),P.push(T.specularIntensityMapUv),P.push(T.transmissionMapUv),P.push(T.thicknessMapUv),P.push(T.combine),P.push(T.fogExp2),P.push(T.sizeAttenuation),P.push(T.morphTargetsCount),P.push(T.morphAttributeCount),P.push(T.numDirLights),P.push(T.numPointLights),P.push(T.numSpotLights),P.push(T.numSpotLightMaps),P.push(T.numHemiLights),P.push(T.numRectAreaLights),P.push(T.numDirLightShadows),P.push(T.numPointLightShadows),P.push(T.numSpotLightShadows),P.push(T.numSpotLightShadowsWithMaps),P.push(T.numLightProbes),P.push(T.shadowMapType),P.push(T.toneMapping),P.push(T.numClippingPlanes),P.push(T.numClipIntersection),P.push(T.depthPacking)}function b(P,T){f.disableAll(),T.supportsVertexTextures&&f.enable(0),T.instancing&&f.enable(1),T.instancingColor&&f.enable(2),T.instancingMorph&&f.enable(3),T.matcap&&f.enable(4),T.envMap&&f.enable(5),T.normalMapObjectSpace&&f.enable(6),T.normalMapTangentSpace&&f.enable(7),T.clearcoat&&f.enable(8),T.iridescence&&f.enable(9),T.alphaTest&&f.enable(10),T.vertexColors&&f.enable(11),T.vertexAlphas&&f.enable(12),T.vertexUv1s&&f.enable(13),T.vertexUv2s&&f.enable(14),T.vertexUv3s&&f.enable(15),T.vertexTangents&&f.enable(16),T.anisotropy&&f.enable(17),T.alphaHash&&f.enable(18),T.batching&&f.enable(19),T.dispersion&&f.enable(20),T.batchingColor&&f.enable(21),P.push(f.mask),f.disableAll(),T.fog&&f.enable(0),T.useFog&&f.enable(1),T.flatShading&&f.enable(2),T.logarithmicDepthBuffer&&f.enable(3),T.reverseDepthBuffer&&f.enable(4),T.skinning&&f.enable(5),T.morphTargets&&f.enable(6),T.morphNormals&&f.enable(7),T.morphColors&&f.enable(8),T.premultipliedAlpha&&f.enable(9),T.shadowMapEnabled&&f.enable(10),T.doubleSided&&f.enable(11),T.flipSided&&f.enable(12),T.useDepthPacking&&f.enable(13),T.dithering&&f.enable(14),T.transmission&&f.enable(15),T.sheen&&f.enable(16),T.opaque&&f.enable(17),T.pointsUvs&&f.enable(18),T.decodeVideoTexture&&f.enable(19),T.decodeVideoTextureEmissive&&f.enable(20),T.alphaToCoverage&&f.enable(21),P.push(f.mask)}function R(P){const T=E[P.type];let I;if(T){const H=Ai[T];I=JM.clone(H.uniforms)}else I=P.uniforms;return I}function k(P,T){let I;for(let H=0,X=m.length;H<X;H++){const ie=m[H];if(ie.cacheKey===T){I=ie,++I.usedTimes;break}}return I===void 0&&(I=new C2(r,T,P,l),m.push(I)),I}function U(P){if(--P.usedTimes===0){const T=m.indexOf(P);m[T]=m[m.length-1],m.pop(),P.destroy()}}function D(P){d.remove(P)}function O(){d.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:R,acquireProgram:k,releaseProgram:U,releaseShaderCache:D,programs:m,dispose:O}}function L2(){let r=new WeakMap;function e(u){return r.has(u)}function t(u){let f=r.get(u);return f===void 0&&(f={},r.set(u,f)),f}function s(u){r.delete(u)}function a(u,f,d){r.get(u)[f]=d}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:a,dispose:l}}function D2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function vv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function _v(){const r=[];let e=0;const t=[],s=[],a=[];function l(){e=0,t.length=0,s.length=0,a.length=0}function u(g,_,x,E,w,M){let y=r[e];return y===void 0?(y={id:g.id,object:g,geometry:_,material:x,groupOrder:E,renderOrder:g.renderOrder,z:w,group:M},r[e]=y):(y.id=g.id,y.object=g,y.geometry=_,y.material=x,y.groupOrder=E,y.renderOrder=g.renderOrder,y.z=w,y.group=M),e++,y}function f(g,_,x,E,w,M){const y=u(g,_,x,E,w,M);x.transmission>0?s.push(y):x.transparent===!0?a.push(y):t.push(y)}function d(g,_,x,E,w,M){const y=u(g,_,x,E,w,M);x.transmission>0?s.unshift(y):x.transparent===!0?a.unshift(y):t.unshift(y)}function h(g,_){t.length>1&&t.sort(g||D2),s.length>1&&s.sort(_||vv),a.length>1&&a.sort(_||vv)}function m(){for(let g=e,_=r.length;g<_;g++){const x=r[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:s,transparent:a,init:l,push:f,unshift:d,finish:m,sort:h}}function I2(){let r=new WeakMap;function e(s,a){const l=r.get(s);let u;return l===void 0?(u=new _v,r.set(s,[u])):a>=l.length?(u=new _v,l.push(u)):u=l[a],u}function t(){r=new WeakMap}return{get:e,dispose:t}}function U2(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new St};break;case"SpotLight":t={position:new Q,direction:new Q,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return r[e.id]=t,t}}}function F2(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let O2=0;function k2(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function z2(r){const e=new U2,t=F2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new Q);const a=new Q,l=new jt,u=new jt;function f(h){let m=0,g=0,_=0;for(let P=0;P<9;P++)s.probe[P].set(0,0,0);let x=0,E=0,w=0,M=0,y=0,A=0,b=0,R=0,k=0,U=0,D=0;h.sort(k2);for(let P=0,T=h.length;P<T;P++){const I=h[P],H=I.color,X=I.intensity,ie=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)m+=H.r*X,g+=H.g*X,_+=H.b*X;else if(I.isLightProbe){for(let ee=0;ee<9;ee++)s.probe[ee].addScaledVector(I.sh.coefficients[ee],X);D++}else if(I.isDirectionalLight){const ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const oe=I.shadow,V=t.get(I);V.shadowIntensity=oe.intensity,V.shadowBias=oe.bias,V.shadowNormalBias=oe.normalBias,V.shadowRadius=oe.radius,V.shadowMapSize=oe.mapSize,s.directionalShadow[x]=V,s.directionalShadowMap[x]=Y,s.directionalShadowMatrix[x]=I.shadow.matrix,A++}s.directional[x]=ee,x++}else if(I.isSpotLight){const ee=e.get(I);ee.position.setFromMatrixPosition(I.matrixWorld),ee.color.copy(H).multiplyScalar(X),ee.distance=ie,ee.coneCos=Math.cos(I.angle),ee.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ee.decay=I.decay,s.spot[w]=ee;const oe=I.shadow;if(I.map&&(s.spotLightMap[k]=I.map,k++,oe.updateMatrices(I),I.castShadow&&U++),s.spotLightMatrix[w]=oe.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=oe.intensity,V.shadowBias=oe.bias,V.shadowNormalBias=oe.normalBias,V.shadowRadius=oe.radius,V.shadowMapSize=oe.mapSize,s.spotShadow[w]=V,s.spotShadowMap[w]=Y,R++}w++}else if(I.isRectAreaLight){const ee=e.get(I);ee.color.copy(H).multiplyScalar(X),ee.halfWidth.set(I.width*.5,0,0),ee.halfHeight.set(0,I.height*.5,0),s.rectArea[M]=ee,M++}else if(I.isPointLight){const ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),ee.distance=I.distance,ee.decay=I.decay,I.castShadow){const oe=I.shadow,V=t.get(I);V.shadowIntensity=oe.intensity,V.shadowBias=oe.bias,V.shadowNormalBias=oe.normalBias,V.shadowRadius=oe.radius,V.shadowMapSize=oe.mapSize,V.shadowCameraNear=oe.camera.near,V.shadowCameraFar=oe.camera.far,s.pointShadow[E]=V,s.pointShadowMap[E]=Y,s.pointShadowMatrix[E]=I.shadow.matrix,b++}s.point[E]=ee,E++}else if(I.isHemisphereLight){const ee=e.get(I);ee.skyColor.copy(I.color).multiplyScalar(X),ee.groundColor.copy(I.groundColor).multiplyScalar(X),s.hemi[y]=ee,y++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Le.LTC_FLOAT_1,s.rectAreaLTC2=Le.LTC_FLOAT_2):(s.rectAreaLTC1=Le.LTC_HALF_1,s.rectAreaLTC2=Le.LTC_HALF_2)),s.ambient[0]=m,s.ambient[1]=g,s.ambient[2]=_;const O=s.hash;(O.directionalLength!==x||O.pointLength!==E||O.spotLength!==w||O.rectAreaLength!==M||O.hemiLength!==y||O.numDirectionalShadows!==A||O.numPointShadows!==b||O.numSpotShadows!==R||O.numSpotMaps!==k||O.numLightProbes!==D)&&(s.directional.length=x,s.spot.length=w,s.rectArea.length=M,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=R+k-U,s.spotLightMap.length=k,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=D,O.directionalLength=x,O.pointLength=E,O.spotLength=w,O.rectAreaLength=M,O.hemiLength=y,O.numDirectionalShadows=A,O.numPointShadows=b,O.numSpotShadows=R,O.numSpotMaps=k,O.numLightProbes=D,s.version=O2++)}function d(h,m){let g=0,_=0,x=0,E=0,w=0;const M=m.matrixWorldInverse;for(let y=0,A=h.length;y<A;y++){const b=h[y];if(b.isDirectionalLight){const R=s.directional[g];R.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(M),g++}else if(b.isSpotLight){const R=s.spot[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(M),R.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(M),x++}else if(b.isRectAreaLight){const R=s.rectArea[E];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(M),u.identity(),l.copy(b.matrixWorld),l.premultiply(M),u.extractRotation(l),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),E++}else if(b.isPointLight){const R=s.point[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(M),_++}else if(b.isHemisphereLight){const R=s.hemi[w];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(M),w++}}}return{setup:f,setupView:d,state:s}}function xv(r){const e=new z2(r),t=[],s=[];function a(m){h.camera=m,t.length=0,s.length=0}function l(m){t.push(m)}function u(m){s.push(m)}function f(){e.setup(t)}function d(m){e.setupView(t,m)}const h={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:f,setupLightsView:d,pushLight:l,pushShadow:u}}function B2(r){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let f;return u===void 0?(f=new xv(r),e.set(a,[f])):l>=u.length?(f=new xv(r),u.push(f)):f=u[l],f}function s(){e=new WeakMap}return{get:t,dispose:s}}const j2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H2=`uniform sampler2D shadow_pass;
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
}`;function V2(r,e,t){let s=new Sh;const a=new Mt,l=new Mt,u=new Ut,f=new fE({depthPacking:MM}),d=new hE,h={},m=t.maxTextureSize,g={[Or]:Vn,[Vn]:Or,[Qi]:Qi},_=new kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:j2,fragmentShader:H2}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const E=new In;E.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Cn(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=m0;let y=this.type;this.render=function(U,D,O){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||U.length===0)return;const P=r.getRenderTarget(),T=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),H=r.state;H.setBlending(Ur),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const X=y!==Ki&&this.type===Ki,ie=y===Ki&&this.type!==Ki;for(let Y=0,ee=U.length;Y<ee;Y++){const oe=U[Y],V=oe.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const he=V.getFrameExtents();if(a.multiply(he),l.copy(V.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(l.x=Math.floor(m/he.x),a.x=l.x*he.x,V.mapSize.x=l.x),a.y>m&&(l.y=Math.floor(m/he.y),a.y=l.y*he.y,V.mapSize.y=l.y)),V.map===null||X===!0||ie===!0){const B=this.type!==Ki?{minFilter:yi,magFilter:yi}:{};V.map!==null&&V.map.dispose(),V.map=new ms(a.x,a.y,B),V.map.texture.name=oe.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const de=V.getViewportCount();for(let B=0;B<de;B++){const ce=V.getViewport(B);u.set(l.x*ce.x,l.y*ce.y,l.x*ce.z,l.y*ce.w),H.viewport(u),V.updateMatrices(oe,B),s=V.getFrustum(),R(D,O,V.camera,oe,this.type)}V.isPointLightShadow!==!0&&this.type===Ki&&A(V,O),V.needsUpdate=!1}y=this.type,M.needsUpdate=!1,r.setRenderTarget(P,T,I)};function A(U,D){const O=e.update(w);_.defines.VSM_SAMPLES!==U.blurSamples&&(_.defines.VSM_SAMPLES=U.blurSamples,x.defines.VSM_SAMPLES=U.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new ms(a.x,a.y)),_.uniforms.shadow_pass.value=U.map.texture,_.uniforms.resolution.value=U.mapSize,_.uniforms.radius.value=U.radius,r.setRenderTarget(U.mapPass),r.clear(),r.renderBufferDirect(D,null,O,_,w,null),x.uniforms.shadow_pass.value=U.mapPass.texture,x.uniforms.resolution.value=U.mapSize,x.uniforms.radius.value=U.radius,r.setRenderTarget(U.map),r.clear(),r.renderBufferDirect(D,null,O,x,w,null)}function b(U,D,O,P){let T=null;const I=O.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(I!==void 0)T=I;else if(T=O.isPointLight===!0?d:f,r.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const H=T.uuid,X=D.uuid;let ie=h[H];ie===void 0&&(ie={},h[H]=ie);let Y=ie[X];Y===void 0&&(Y=T.clone(),ie[X]=Y,D.addEventListener("dispose",k)),T=Y}if(T.visible=D.visible,T.wireframe=D.wireframe,P===Ki?T.side=D.shadowSide!==null?D.shadowSide:D.side:T.side=D.shadowSide!==null?D.shadowSide:g[D.side],T.alphaMap=D.alphaMap,T.alphaTest=D.alphaTest,T.map=D.map,T.clipShadows=D.clipShadows,T.clippingPlanes=D.clippingPlanes,T.clipIntersection=D.clipIntersection,T.displacementMap=D.displacementMap,T.displacementScale=D.displacementScale,T.displacementBias=D.displacementBias,T.wireframeLinewidth=D.wireframeLinewidth,T.linewidth=D.linewidth,O.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const H=r.properties.get(T);H.light=O}return T}function R(U,D,O,P,T){if(U.visible===!1)return;if(U.layers.test(D.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&T===Ki)&&(!U.frustumCulled||s.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,U.matrixWorld);const X=e.update(U),ie=U.material;if(Array.isArray(ie)){const Y=X.groups;for(let ee=0,oe=Y.length;ee<oe;ee++){const V=Y[ee],he=ie[V.materialIndex];if(he&&he.visible){const de=b(U,he,P,T);U.onBeforeShadow(r,U,D,O,X,de,V),r.renderBufferDirect(O,null,X,de,U,V),U.onAfterShadow(r,U,D,O,X,de,V)}}}else if(ie.visible){const Y=b(U,ie,P,T);U.onBeforeShadow(r,U,D,O,X,Y,null),r.renderBufferDirect(O,null,X,Y,U,null),U.onAfterShadow(r,U,D,O,X,Y,null)}}const H=U.children;for(let X=0,ie=H.length;X<ie;X++)R(H[X],D,O,P,T)}function k(U){U.target.removeEventListener("dispose",k);for(const O in h){const P=h[O],T=U.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}const G2={[hf]:pf,[mf]:_f,[gf]:xf,[da]:vf,[pf]:hf,[_f]:mf,[xf]:gf,[vf]:da};function W2(r,e){function t(){let K=!1;const Pe=new Ut;let fe=null;const _e=new Ut(0,0,0,0);return{setMask:function(Fe){fe!==Fe&&!K&&(r.colorMask(Fe,Fe,Fe,Fe),fe=Fe)},setLocked:function(Fe){K=Fe},setClear:function(Fe,Ue,ct,kt,rn){rn===!0&&(Fe*=kt,Ue*=kt,ct*=kt),Pe.set(Fe,Ue,ct,kt),_e.equals(Pe)===!1&&(r.clearColor(Fe,Ue,ct,kt),_e.copy(Pe))},reset:function(){K=!1,fe=null,_e.set(-1,0,0,0)}}}function s(){let K=!1,Pe=!1,fe=null,_e=null,Fe=null;return{setReversed:function(Ue){if(Pe!==Ue){const ct=e.get("EXT_clip_control");Pe?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);const kt=Fe;Fe=null,this.setClear(kt)}Pe=Ue},getReversed:function(){return Pe},setTest:function(Ue){Ue?me(r.DEPTH_TEST):Ce(r.DEPTH_TEST)},setMask:function(Ue){fe!==Ue&&!K&&(r.depthMask(Ue),fe=Ue)},setFunc:function(Ue){if(Pe&&(Ue=G2[Ue]),_e!==Ue){switch(Ue){case hf:r.depthFunc(r.NEVER);break;case pf:r.depthFunc(r.ALWAYS);break;case mf:r.depthFunc(r.LESS);break;case da:r.depthFunc(r.LEQUAL);break;case gf:r.depthFunc(r.EQUAL);break;case vf:r.depthFunc(r.GEQUAL);break;case _f:r.depthFunc(r.GREATER);break;case xf:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_e=Ue}},setLocked:function(Ue){K=Ue},setClear:function(Ue){Fe!==Ue&&(Pe&&(Ue=1-Ue),r.clearDepth(Ue),Fe=Ue)},reset:function(){K=!1,fe=null,_e=null,Fe=null,Pe=!1}}}function a(){let K=!1,Pe=null,fe=null,_e=null,Fe=null,Ue=null,ct=null,kt=null,rn=null;return{setTest:function(bt){K||(bt?me(r.STENCIL_TEST):Ce(r.STENCIL_TEST))},setMask:function(bt){Pe!==bt&&!K&&(r.stencilMask(bt),Pe=bt)},setFunc:function(bt,Un,An){(fe!==bt||_e!==Un||Fe!==An)&&(r.stencilFunc(bt,Un,An),fe=bt,_e=Un,Fe=An)},setOp:function(bt,Un,An){(Ue!==bt||ct!==Un||kt!==An)&&(r.stencilOp(bt,Un,An),Ue=bt,ct=Un,kt=An)},setLocked:function(bt){K=bt},setClear:function(bt){rn!==bt&&(r.clearStencil(bt),rn=bt)},reset:function(){K=!1,Pe=null,fe=null,_e=null,Fe=null,Ue=null,ct=null,kt=null,rn=null}}}const l=new t,u=new s,f=new a,d=new WeakMap,h=new WeakMap;let m={},g={},_=new WeakMap,x=[],E=null,w=!1,M=null,y=null,A=null,b=null,R=null,k=null,U=null,D=new St(0,0,0),O=0,P=!1,T=null,I=null,H=null,X=null,ie=null;const Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ee=!1,oe=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(V)[1]),ee=oe>=1):V.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ee=oe>=2);let he=null,de={};const B=r.getParameter(r.SCISSOR_BOX),ce=r.getParameter(r.VIEWPORT),De=new Ut().fromArray(B),se=new Ut().fromArray(ce);function ge(K,Pe,fe,_e){const Fe=new Uint8Array(4),Ue=r.createTexture();r.bindTexture(K,Ue),r.texParameteri(K,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(K,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ct=0;ct<fe;ct++)K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?r.texImage3D(Pe,0,r.RGBA,1,1,_e,0,r.RGBA,r.UNSIGNED_BYTE,Fe):r.texImage2D(Pe+ct,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Fe);return Ue}const pe={};pe[r.TEXTURE_2D]=ge(r.TEXTURE_2D,r.TEXTURE_2D,1),pe[r.TEXTURE_CUBE_MAP]=ge(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[r.TEXTURE_2D_ARRAY]=ge(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),pe[r.TEXTURE_3D]=ge(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),me(r.DEPTH_TEST),u.setFunc(da),ot(!1),ht(pg),me(r.CULL_FACE),G(Ur);function me(K){m[K]!==!0&&(r.enable(K),m[K]=!0)}function Ce(K){m[K]!==!1&&(r.disable(K),m[K]=!1)}function Ie(K,Pe){return g[K]!==Pe?(r.bindFramebuffer(K,Pe),g[K]=Pe,K===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=Pe),K===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Ze(K,Pe){let fe=x,_e=!1;if(K){fe=_.get(Pe),fe===void 0&&(fe=[],_.set(Pe,fe));const Fe=K.textures;if(fe.length!==Fe.length||fe[0]!==r.COLOR_ATTACHMENT0){for(let Ue=0,ct=Fe.length;Ue<ct;Ue++)fe[Ue]=r.COLOR_ATTACHMENT0+Ue;fe.length=Fe.length,_e=!0}}else fe[0]!==r.BACK&&(fe[0]=r.BACK,_e=!0);_e&&r.drawBuffers(fe)}function q(K){return E!==K?(r.useProgram(K),E=K,!0):!1}const Re={[ls]:r.FUNC_ADD,[q1]:r.FUNC_SUBTRACT,[Y1]:r.FUNC_REVERSE_SUBTRACT};Re[K1]=r.MIN,Re[Q1]=r.MAX;const wt={[Z1]:r.ZERO,[J1]:r.ONE,[eM]:r.SRC_COLOR,[df]:r.SRC_ALPHA,[aM]:r.SRC_ALPHA_SATURATE,[rM]:r.DST_COLOR,[nM]:r.DST_ALPHA,[tM]:r.ONE_MINUS_SRC_COLOR,[ff]:r.ONE_MINUS_SRC_ALPHA,[sM]:r.ONE_MINUS_DST_COLOR,[iM]:r.ONE_MINUS_DST_ALPHA,[oM]:r.CONSTANT_COLOR,[lM]:r.ONE_MINUS_CONSTANT_COLOR,[cM]:r.CONSTANT_ALPHA,[uM]:r.ONE_MINUS_CONSTANT_ALPHA};function G(K,Pe,fe,_e,Fe,Ue,ct,kt,rn,bt){if(K===Ur){w===!0&&(Ce(r.BLEND),w=!1);return}if(w===!1&&(me(r.BLEND),w=!0),K!==$1){if(K!==M||bt!==P){if((y!==ls||R!==ls)&&(r.blendEquation(r.FUNC_ADD),y=ls,R=ls),bt)switch(K){case sa:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mg:r.blendFunc(r.ONE,r.ONE);break;case gg:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case vg:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case sa:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mg:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case gg:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case vg:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}A=null,b=null,k=null,U=null,D.set(0,0,0),O=0,M=K,P=bt}return}Fe=Fe||Pe,Ue=Ue||fe,ct=ct||_e,(Pe!==y||Fe!==R)&&(r.blendEquationSeparate(Re[Pe],Re[Fe]),y=Pe,R=Fe),(fe!==A||_e!==b||Ue!==k||ct!==U)&&(r.blendFuncSeparate(wt[fe],wt[_e],wt[Ue],wt[ct]),A=fe,b=_e,k=Ue,U=ct),(kt.equals(D)===!1||rn!==O)&&(r.blendColor(kt.r,kt.g,kt.b,rn),D.copy(kt),O=rn),M=K,P=!1}function Zt(K,Pe){K.side===Qi?Ce(r.CULL_FACE):me(r.CULL_FACE);let fe=K.side===Vn;Pe&&(fe=!fe),ot(fe),K.blending===sa&&K.transparent===!1?G(Ur):G(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),u.setFunc(K.depthFunc),u.setTest(K.depthTest),u.setMask(K.depthWrite),l.setMask(K.colorWrite);const _e=K.stencilWrite;f.setTest(_e),_e&&(f.setMask(K.stencilWriteMask),f.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),f.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Nt(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?me(r.SAMPLE_ALPHA_TO_COVERAGE):Ce(r.SAMPLE_ALPHA_TO_COVERAGE)}function ot(K){T!==K&&(K?r.frontFace(r.CW):r.frontFace(r.CCW),T=K)}function ht(K){K!==G1?(me(r.CULL_FACE),K!==I&&(K===pg?r.cullFace(r.BACK):K===W1?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ce(r.CULL_FACE),I=K}function Ke(K){K!==H&&(ee&&r.lineWidth(K),H=K)}function Nt(K,Pe,fe){K?(me(r.POLYGON_OFFSET_FILL),(X!==Pe||ie!==fe)&&(r.polygonOffset(Pe,fe),X=Pe,ie=fe)):Ce(r.POLYGON_OFFSET_FILL)}function Xe(K){K?me(r.SCISSOR_TEST):Ce(r.SCISSOR_TEST)}function F(K){K===void 0&&(K=r.TEXTURE0+Y-1),he!==K&&(r.activeTexture(K),he=K)}function N(K,Pe,fe){fe===void 0&&(he===null?fe=r.TEXTURE0+Y-1:fe=he);let _e=de[fe];_e===void 0&&(_e={type:void 0,texture:void 0},de[fe]=_e),(_e.type!==K||_e.texture!==Pe)&&(he!==fe&&(r.activeTexture(fe),he=fe),r.bindTexture(K,Pe||pe[K]),_e.type=K,_e.texture=Pe)}function ae(){const K=de[he];K!==void 0&&K.type!==void 0&&(r.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function xe(){try{r.compressedTexImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Se(){try{r.compressedTexImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ve(){try{r.texSubImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function qe(){try{r.texSubImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ae(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ze(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function mt(){try{r.texStorage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Te(){try{r.texStorage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function je(){try{r.texImage2D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Je(){try{r.texImage3D.apply(r,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function it(K){De.equals(K)===!1&&(r.scissor(K.x,K.y,K.z,K.w),De.copy(K))}function He(K){se.equals(K)===!1&&(r.viewport(K.x,K.y,K.z,K.w),se.copy(K))}function gt(K,Pe){let fe=h.get(Pe);fe===void 0&&(fe=new WeakMap,h.set(Pe,fe));let _e=fe.get(K);_e===void 0&&(_e=r.getUniformBlockIndex(Pe,K.name),fe.set(K,_e))}function lt(K,Pe){const _e=h.get(Pe).get(K);d.get(Pe)!==_e&&(r.uniformBlockBinding(Pe,_e,K.__bindingPointIndex),d.set(Pe,_e))}function Lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),m={},he=null,de={},g={},_=new WeakMap,x=[],E=null,w=!1,M=null,y=null,A=null,b=null,R=null,k=null,U=null,D=new St(0,0,0),O=0,P=!1,T=null,I=null,H=null,X=null,ie=null,De.set(0,0,r.canvas.width,r.canvas.height),se.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:me,disable:Ce,bindFramebuffer:Ie,drawBuffers:Ze,useProgram:q,setBlending:G,setMaterial:Zt,setFlipSided:ot,setCullFace:ht,setLineWidth:Ke,setPolygonOffset:Nt,setScissorTest:Xe,activeTexture:F,bindTexture:N,unbindTexture:ae,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:je,texImage3D:Je,updateUBOMapping:gt,uniformBlockBinding:lt,texStorage2D:mt,texStorage3D:Te,texSubImage2D:ve,texSubImage3D:qe,compressedTexSubImage2D:Ae,compressedTexSubImage3D:ze,scissor:it,viewport:He,reset:Lt}}function X2(r,e,t,s,a,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Mt,m=new WeakMap;let g;const _=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(F,N){return x?new OffscreenCanvas(F,N):Ec("canvas")}function w(F,N,ae){let xe=1;const Se=Xe(F);if((Se.width>ae||Se.height>ae)&&(xe=ae/Math.max(Se.width,Se.height)),xe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const ve=Math.floor(xe*Se.width),qe=Math.floor(xe*Se.height);g===void 0&&(g=E(ve,qe));const Ae=N?E(ve,qe):g;return Ae.width=ve,Ae.height=qe,Ae.getContext("2d").drawImage(F,0,0,ve,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ve+"x"+qe+")."),Ae}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),F;return F}function M(F){return F.generateMipmaps}function y(F){r.generateMipmap(F)}function A(F){return F.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?r.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(F,N,ae,xe,Se=!1){if(F!==null){if(r[F]!==void 0)return r[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ve=N;if(N===r.RED&&(ae===r.FLOAT&&(ve=r.R32F),ae===r.HALF_FLOAT&&(ve=r.R16F),ae===r.UNSIGNED_BYTE&&(ve=r.R8)),N===r.RED_INTEGER&&(ae===r.UNSIGNED_BYTE&&(ve=r.R8UI),ae===r.UNSIGNED_SHORT&&(ve=r.R16UI),ae===r.UNSIGNED_INT&&(ve=r.R32UI),ae===r.BYTE&&(ve=r.R8I),ae===r.SHORT&&(ve=r.R16I),ae===r.INT&&(ve=r.R32I)),N===r.RG&&(ae===r.FLOAT&&(ve=r.RG32F),ae===r.HALF_FLOAT&&(ve=r.RG16F),ae===r.UNSIGNED_BYTE&&(ve=r.RG8)),N===r.RG_INTEGER&&(ae===r.UNSIGNED_BYTE&&(ve=r.RG8UI),ae===r.UNSIGNED_SHORT&&(ve=r.RG16UI),ae===r.UNSIGNED_INT&&(ve=r.RG32UI),ae===r.BYTE&&(ve=r.RG8I),ae===r.SHORT&&(ve=r.RG16I),ae===r.INT&&(ve=r.RG32I)),N===r.RGB_INTEGER&&(ae===r.UNSIGNED_BYTE&&(ve=r.RGB8UI),ae===r.UNSIGNED_SHORT&&(ve=r.RGB16UI),ae===r.UNSIGNED_INT&&(ve=r.RGB32UI),ae===r.BYTE&&(ve=r.RGB8I),ae===r.SHORT&&(ve=r.RGB16I),ae===r.INT&&(ve=r.RGB32I)),N===r.RGBA_INTEGER&&(ae===r.UNSIGNED_BYTE&&(ve=r.RGBA8UI),ae===r.UNSIGNED_SHORT&&(ve=r.RGBA16UI),ae===r.UNSIGNED_INT&&(ve=r.RGBA32UI),ae===r.BYTE&&(ve=r.RGBA8I),ae===r.SHORT&&(ve=r.RGBA16I),ae===r.INT&&(ve=r.RGBA32I)),N===r.RGB&&ae===r.UNSIGNED_INT_5_9_9_9_REV&&(ve=r.RGB9_E5),N===r.RGBA){const qe=Se?Sc:Pt.getTransfer(xe);ae===r.FLOAT&&(ve=r.RGBA32F),ae===r.HALF_FLOAT&&(ve=r.RGBA16F),ae===r.UNSIGNED_BYTE&&(ve=qe===It?r.SRGB8_ALPHA8:r.RGBA8),ae===r.UNSIGNED_SHORT_4_4_4_4&&(ve=r.RGBA4),ae===r.UNSIGNED_SHORT_5_5_5_1&&(ve=r.RGB5_A1)}return(ve===r.R16F||ve===r.R32F||ve===r.RG16F||ve===r.RG32F||ve===r.RGBA16F||ve===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function R(F,N){let ae;return F?N===null||N===ps||N===pa?ae=r.DEPTH24_STENCIL8:N===Zi?ae=r.DEPTH32F_STENCIL8:N===mo&&(ae=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===ps||N===pa?ae=r.DEPTH_COMPONENT24:N===Zi?ae=r.DEPTH_COMPONENT32F:N===mo&&(ae=r.DEPTH_COMPONENT16),ae}function k(F,N){return M(F)===!0||F.isFramebufferTexture&&F.minFilter!==yi&&F.minFilter!==Pi?Math.log2(Math.max(N.width,N.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?N.mipmaps.length:1}function U(F){const N=F.target;N.removeEventListener("dispose",U),O(N),N.isVideoTexture&&m.delete(N)}function D(F){const N=F.target;N.removeEventListener("dispose",D),T(N)}function O(F){const N=s.get(F);if(N.__webglInit===void 0)return;const ae=F.source,xe=_.get(ae);if(xe){const Se=xe[N.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&P(F),Object.keys(xe).length===0&&_.delete(ae)}s.remove(F)}function P(F){const N=s.get(F);r.deleteTexture(N.__webglTexture);const ae=F.source,xe=_.get(ae);delete xe[N.__cacheKey],u.memory.textures--}function T(F){const N=s.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),s.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(N.__webglFramebuffer[xe]))for(let Se=0;Se<N.__webglFramebuffer[xe].length;Se++)r.deleteFramebuffer(N.__webglFramebuffer[xe][Se]);else r.deleteFramebuffer(N.__webglFramebuffer[xe]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[xe])}else{if(Array.isArray(N.__webglFramebuffer))for(let xe=0;xe<N.__webglFramebuffer.length;xe++)r.deleteFramebuffer(N.__webglFramebuffer[xe]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let xe=0;xe<N.__webglColorRenderbuffer.length;xe++)N.__webglColorRenderbuffer[xe]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[xe]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const ae=F.textures;for(let xe=0,Se=ae.length;xe<Se;xe++){const ve=s.get(ae[xe]);ve.__webglTexture&&(r.deleteTexture(ve.__webglTexture),u.memory.textures--),s.remove(ae[xe])}s.remove(F)}let I=0;function H(){I=0}function X(){const F=I;return F>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+a.maxTextures),I+=1,F}function ie(F){const N=[];return N.push(F.wrapS),N.push(F.wrapT),N.push(F.wrapR||0),N.push(F.magFilter),N.push(F.minFilter),N.push(F.anisotropy),N.push(F.internalFormat),N.push(F.format),N.push(F.type),N.push(F.generateMipmaps),N.push(F.premultiplyAlpha),N.push(F.flipY),N.push(F.unpackAlignment),N.push(F.colorSpace),N.join()}function Y(F,N){const ae=s.get(F);if(F.isVideoTexture&&Ke(F),F.isRenderTargetTexture===!1&&F.version>0&&ae.__version!==F.version){const xe=F.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(ae,F,N);return}}t.bindTexture(r.TEXTURE_2D,ae.__webglTexture,r.TEXTURE0+N)}function ee(F,N){const ae=s.get(F);if(F.version>0&&ae.__version!==F.version){se(ae,F,N);return}t.bindTexture(r.TEXTURE_2D_ARRAY,ae.__webglTexture,r.TEXTURE0+N)}function oe(F,N){const ae=s.get(F);if(F.version>0&&ae.__version!==F.version){se(ae,F,N);return}t.bindTexture(r.TEXTURE_3D,ae.__webglTexture,r.TEXTURE0+N)}function V(F,N){const ae=s.get(F);if(F.version>0&&ae.__version!==F.version){ge(ae,F,N);return}t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture,r.TEXTURE0+N)}const he={[Mf]:r.REPEAT,[us]:r.CLAMP_TO_EDGE,[Ef]:r.MIRRORED_REPEAT},de={[yi]:r.NEAREST,[yM]:r.NEAREST_MIPMAP_NEAREST,[Il]:r.NEAREST_MIPMAP_LINEAR,[Pi]:r.LINEAR,[Md]:r.LINEAR_MIPMAP_NEAREST,[ds]:r.LINEAR_MIPMAP_LINEAR},B={[wM]:r.NEVER,[PM]:r.ALWAYS,[TM]:r.LESS,[A0]:r.LEQUAL,[bM]:r.EQUAL,[AM]:r.GEQUAL,[CM]:r.GREATER,[RM]:r.NOTEQUAL};function ce(F,N){if(N.type===Zi&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===Pi||N.magFilter===Md||N.magFilter===Il||N.magFilter===ds||N.minFilter===Pi||N.minFilter===Md||N.minFilter===Il||N.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(F,r.TEXTURE_WRAP_S,he[N.wrapS]),r.texParameteri(F,r.TEXTURE_WRAP_T,he[N.wrapT]),(F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY)&&r.texParameteri(F,r.TEXTURE_WRAP_R,he[N.wrapR]),r.texParameteri(F,r.TEXTURE_MAG_FILTER,de[N.magFilter]),r.texParameteri(F,r.TEXTURE_MIN_FILTER,de[N.minFilter]),N.compareFunction&&(r.texParameteri(F,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(F,r.TEXTURE_COMPARE_FUNC,B[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===yi||N.minFilter!==Il&&N.minFilter!==ds||N.type===Zi&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||s.get(N).__currentAnisotropy){const ae=e.get("EXT_texture_filter_anisotropic");r.texParameterf(F,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,a.getMaxAnisotropy())),s.get(N).__currentAnisotropy=N.anisotropy}}}function De(F,N){let ae=!1;F.__webglInit===void 0&&(F.__webglInit=!0,N.addEventListener("dispose",U));const xe=N.source;let Se=_.get(xe);Se===void 0&&(Se={},_.set(xe,Se));const ve=ie(N);if(ve!==F.__cacheKey){Se[ve]===void 0&&(Se[ve]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,ae=!0),Se[ve].usedTimes++;const qe=Se[F.__cacheKey];qe!==void 0&&(Se[F.__cacheKey].usedTimes--,qe.usedTimes===0&&P(N)),F.__cacheKey=ve,F.__webglTexture=Se[ve].texture}return ae}function se(F,N,ae){let xe=r.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(xe=r.TEXTURE_2D_ARRAY),N.isData3DTexture&&(xe=r.TEXTURE_3D);const Se=De(F,N),ve=N.source;t.bindTexture(xe,F.__webglTexture,r.TEXTURE0+ae);const qe=s.get(ve);if(ve.version!==qe.__version||Se===!0){t.activeTexture(r.TEXTURE0+ae);const Ae=Pt.getPrimaries(Pt.workingColorSpace),ze=N.colorSpace===Lr?null:Pt.getPrimaries(N.colorSpace),mt=N.colorSpace===Lr||Ae===ze?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,N.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,N.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Te=w(N.image,!1,a.maxTextureSize);Te=Nt(N,Te);const je=l.convert(N.format,N.colorSpace),Je=l.convert(N.type);let it=b(N.internalFormat,je,Je,N.colorSpace,N.isVideoTexture);ce(xe,N);let He;const gt=N.mipmaps,lt=N.isVideoTexture!==!0,Lt=qe.__version===void 0||Se===!0,K=ve.dataReady,Pe=k(N,Te);if(N.isDepthTexture)it=R(N.format===ma,N.type),Lt&&(lt?t.texStorage2D(r.TEXTURE_2D,1,it,Te.width,Te.height):t.texImage2D(r.TEXTURE_2D,0,it,Te.width,Te.height,0,je,Je,null));else if(N.isDataTexture)if(gt.length>0){lt&&Lt&&t.texStorage2D(r.TEXTURE_2D,Pe,it,gt[0].width,gt[0].height);for(let fe=0,_e=gt.length;fe<_e;fe++)He=gt[fe],lt?K&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,He.width,He.height,je,Je,He.data):t.texImage2D(r.TEXTURE_2D,fe,it,He.width,He.height,0,je,Je,He.data);N.generateMipmaps=!1}else lt?(Lt&&t.texStorage2D(r.TEXTURE_2D,Pe,it,Te.width,Te.height),K&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Te.width,Te.height,je,Je,Te.data)):t.texImage2D(r.TEXTURE_2D,0,it,Te.width,Te.height,0,je,Je,Te.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){lt&&Lt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Pe,it,gt[0].width,gt[0].height,Te.depth);for(let fe=0,_e=gt.length;fe<_e;fe++)if(He=gt[fe],N.format!==_i)if(je!==null)if(lt){if(K)if(N.layerUpdates.size>0){const Fe=Yg(He.width,He.height,N.format,N.type);for(const Ue of N.layerUpdates){const ct=He.data.subarray(Ue*Fe/He.data.BYTES_PER_ELEMENT,(Ue+1)*Fe/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,Ue,He.width,He.height,1,je,ct)}N.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,He.width,He.height,Te.depth,je,He.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,fe,it,He.width,He.height,Te.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?K&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,He.width,He.height,Te.depth,je,Je,He.data):t.texImage3D(r.TEXTURE_2D_ARRAY,fe,it,He.width,He.height,Te.depth,0,je,Je,He.data)}else{lt&&Lt&&t.texStorage2D(r.TEXTURE_2D,Pe,it,gt[0].width,gt[0].height);for(let fe=0,_e=gt.length;fe<_e;fe++)He=gt[fe],N.format!==_i?je!==null?lt?K&&t.compressedTexSubImage2D(r.TEXTURE_2D,fe,0,0,He.width,He.height,je,He.data):t.compressedTexImage2D(r.TEXTURE_2D,fe,it,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?K&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,He.width,He.height,je,Je,He.data):t.texImage2D(r.TEXTURE_2D,fe,it,He.width,He.height,0,je,Je,He.data)}else if(N.isDataArrayTexture)if(lt){if(Lt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Pe,it,Te.width,Te.height,Te.depth),K)if(N.layerUpdates.size>0){const fe=Yg(Te.width,Te.height,N.format,N.type);for(const _e of N.layerUpdates){const Fe=Te.data.subarray(_e*fe/Te.data.BYTES_PER_ELEMENT,(_e+1)*fe/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_e,Te.width,Te.height,1,je,Je,Fe)}N.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,je,Je,Te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,it,Te.width,Te.height,Te.depth,0,je,Je,Te.data);else if(N.isData3DTexture)lt?(Lt&&t.texStorage3D(r.TEXTURE_3D,Pe,it,Te.width,Te.height,Te.depth),K&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,je,Je,Te.data)):t.texImage3D(r.TEXTURE_3D,0,it,Te.width,Te.height,Te.depth,0,je,Je,Te.data);else if(N.isFramebufferTexture){if(Lt)if(lt)t.texStorage2D(r.TEXTURE_2D,Pe,it,Te.width,Te.height);else{let fe=Te.width,_e=Te.height;for(let Fe=0;Fe<Pe;Fe++)t.texImage2D(r.TEXTURE_2D,Fe,it,fe,_e,0,je,Je,null),fe>>=1,_e>>=1}}else if(gt.length>0){if(lt&&Lt){const fe=Xe(gt[0]);t.texStorage2D(r.TEXTURE_2D,Pe,it,fe.width,fe.height)}for(let fe=0,_e=gt.length;fe<_e;fe++)He=gt[fe],lt?K&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,je,Je,He):t.texImage2D(r.TEXTURE_2D,fe,it,je,Je,He);N.generateMipmaps=!1}else if(lt){if(Lt){const fe=Xe(Te);t.texStorage2D(r.TEXTURE_2D,Pe,it,fe.width,fe.height)}K&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,je,Je,Te)}else t.texImage2D(r.TEXTURE_2D,0,it,je,Je,Te);M(N)&&y(xe),qe.__version=ve.version,N.onUpdate&&N.onUpdate(N)}F.__version=N.version}function ge(F,N,ae){if(N.image.length!==6)return;const xe=De(F,N),Se=N.source;t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+ae);const ve=s.get(Se);if(Se.version!==ve.__version||xe===!0){t.activeTexture(r.TEXTURE0+ae);const qe=Pt.getPrimaries(Pt.workingColorSpace),Ae=N.colorSpace===Lr?null:Pt.getPrimaries(N.colorSpace),ze=N.colorSpace===Lr||qe===Ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,N.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,N.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);const mt=N.isCompressedTexture||N.image[0].isCompressedTexture,Te=N.image[0]&&N.image[0].isDataTexture,je=[];for(let _e=0;_e<6;_e++)!mt&&!Te?je[_e]=w(N.image[_e],!0,a.maxCubemapSize):je[_e]=Te?N.image[_e].image:N.image[_e],je[_e]=Nt(N,je[_e]);const Je=je[0],it=l.convert(N.format,N.colorSpace),He=l.convert(N.type),gt=b(N.internalFormat,it,He,N.colorSpace),lt=N.isVideoTexture!==!0,Lt=ve.__version===void 0||xe===!0,K=Se.dataReady;let Pe=k(N,Je);ce(r.TEXTURE_CUBE_MAP,N);let fe;if(mt){lt&&Lt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Pe,gt,Je.width,Je.height);for(let _e=0;_e<6;_e++){fe=je[_e].mipmaps;for(let Fe=0;Fe<fe.length;Fe++){const Ue=fe[Fe];N.format!==_i?it!==null?lt?K&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,Ue.width,Ue.height,it,Ue.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,gt,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?K&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,0,0,Ue.width,Ue.height,it,He,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe,gt,Ue.width,Ue.height,0,it,He,Ue.data)}}}else{if(fe=N.mipmaps,lt&&Lt){fe.length>0&&Pe++;const _e=Xe(je[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Pe,gt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Te){lt?K&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,je[_e].width,je[_e].height,it,He,je[_e].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,gt,je[_e].width,je[_e].height,0,it,He,je[_e].data);for(let Fe=0;Fe<fe.length;Fe++){const ct=fe[Fe].image[_e].image;lt?K&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,ct.width,ct.height,it,He,ct.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,gt,ct.width,ct.height,0,it,He,ct.data)}}else{lt?K&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,it,He,je[_e]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,gt,it,He,je[_e]);for(let Fe=0;Fe<fe.length;Fe++){const Ue=fe[Fe];lt?K&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,0,0,it,He,Ue.image[_e]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe+1,gt,it,He,Ue.image[_e])}}}M(N)&&y(r.TEXTURE_CUBE_MAP),ve.__version=Se.version,N.onUpdate&&N.onUpdate(N)}F.__version=N.version}function pe(F,N,ae,xe,Se,ve){const qe=l.convert(ae.format,ae.colorSpace),Ae=l.convert(ae.type),ze=b(ae.internalFormat,qe,Ae,ae.colorSpace),mt=s.get(N),Te=s.get(ae);if(Te.__renderTarget=N,!mt.__hasExternalTextures){const je=Math.max(1,N.width>>ve),Je=Math.max(1,N.height>>ve);Se===r.TEXTURE_3D||Se===r.TEXTURE_2D_ARRAY?t.texImage3D(Se,ve,ze,je,Je,N.depth,0,qe,Ae,null):t.texImage2D(Se,ve,ze,je,Je,0,qe,Ae,null)}t.bindFramebuffer(r.FRAMEBUFFER,F),ht(N)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xe,Se,Te.__webglTexture,0,ot(N)):(Se===r.TEXTURE_2D||Se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,xe,Se,Te.__webglTexture,ve),t.bindFramebuffer(r.FRAMEBUFFER,null)}function me(F,N,ae){if(r.bindRenderbuffer(r.RENDERBUFFER,F),N.depthBuffer){const xe=N.depthTexture,Se=xe&&xe.isDepthTexture?xe.type:null,ve=R(N.stencilBuffer,Se),qe=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=ot(N);ht(N)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ae,ve,N.width,N.height):ae?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ae,ve,N.width,N.height):r.renderbufferStorage(r.RENDERBUFFER,ve,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,qe,r.RENDERBUFFER,F)}else{const xe=N.textures;for(let Se=0;Se<xe.length;Se++){const ve=xe[Se],qe=l.convert(ve.format,ve.colorSpace),Ae=l.convert(ve.type),ze=b(ve.internalFormat,qe,Ae,ve.colorSpace),mt=ot(N);ae&&ht(N)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt,ze,N.width,N.height):ht(N)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt,ze,N.width,N.height):r.renderbufferStorage(r.RENDERBUFFER,ze,N.width,N.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ce(F,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,F),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=s.get(N.depthTexture);xe.__renderTarget=N,(!xe.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),Y(N.depthTexture,0);const Se=xe.__webglTexture,ve=ot(N);if(N.depthTexture.format===aa)ht(N)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Se,0,ve):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Se,0);else if(N.depthTexture.format===ma)ht(N)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Se,0,ve):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function Ie(F){const N=s.get(F),ae=F.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==F.depthTexture){const xe=F.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),xe){const Se=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,xe.removeEventListener("dispose",Se)};xe.addEventListener("dispose",Se),N.__depthDisposeCallback=Se}N.__boundDepthTexture=xe}if(F.depthTexture&&!N.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");Ce(N.__webglFramebuffer,F)}else if(ae){N.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer[xe]),N.__webglDepthbuffer[xe]===void 0)N.__webglDepthbuffer[xe]=r.createRenderbuffer(),me(N.__webglDepthbuffer[xe],F,!1);else{const Se=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ve=N.__webglDepthbuffer[xe];r.bindRenderbuffer(r.RENDERBUFFER,ve),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,ve)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=r.createRenderbuffer(),me(N.__webglDepthbuffer,F,!1);else{const xe=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=N.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Se),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,Se)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ze(F,N,ae){const xe=s.get(F);N!==void 0&&pe(xe.__webglFramebuffer,F,F.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ae!==void 0&&Ie(F)}function q(F){const N=F.texture,ae=s.get(F),xe=s.get(N);F.addEventListener("dispose",D);const Se=F.textures,ve=F.isWebGLCubeRenderTarget===!0,qe=Se.length>1;if(qe||(xe.__webglTexture===void 0&&(xe.__webglTexture=r.createTexture()),xe.__version=N.version,u.memory.textures++),ve){ae.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(N.mipmaps&&N.mipmaps.length>0){ae.__webglFramebuffer[Ae]=[];for(let ze=0;ze<N.mipmaps.length;ze++)ae.__webglFramebuffer[Ae][ze]=r.createFramebuffer()}else ae.__webglFramebuffer[Ae]=r.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){ae.__webglFramebuffer=[];for(let Ae=0;Ae<N.mipmaps.length;Ae++)ae.__webglFramebuffer[Ae]=r.createFramebuffer()}else ae.__webglFramebuffer=r.createFramebuffer();if(qe)for(let Ae=0,ze=Se.length;Ae<ze;Ae++){const mt=s.get(Se[Ae]);mt.__webglTexture===void 0&&(mt.__webglTexture=r.createTexture(),u.memory.textures++)}if(F.samples>0&&ht(F)===!1){ae.__webglMultisampledFramebuffer=r.createFramebuffer(),ae.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let Ae=0;Ae<Se.length;Ae++){const ze=Se[Ae];ae.__webglColorRenderbuffer[Ae]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ae.__webglColorRenderbuffer[Ae]);const mt=l.convert(ze.format,ze.colorSpace),Te=l.convert(ze.type),je=b(ze.internalFormat,mt,Te,ze.colorSpace,F.isXRRenderTarget===!0),Je=ot(F);r.renderbufferStorageMultisample(r.RENDERBUFFER,Je,je,F.width,F.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,ae.__webglColorRenderbuffer[Ae])}r.bindRenderbuffer(r.RENDERBUFFER,null),F.depthBuffer&&(ae.__webglDepthRenderbuffer=r.createRenderbuffer(),me(ae.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ve){t.bindTexture(r.TEXTURE_CUBE_MAP,xe.__webglTexture),ce(r.TEXTURE_CUBE_MAP,N);for(let Ae=0;Ae<6;Ae++)if(N.mipmaps&&N.mipmaps.length>0)for(let ze=0;ze<N.mipmaps.length;ze++)pe(ae.__webglFramebuffer[Ae][ze],F,N,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ze);else pe(ae.__webglFramebuffer[Ae],F,N,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);M(N)&&y(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let Ae=0,ze=Se.length;Ae<ze;Ae++){const mt=Se[Ae],Te=s.get(mt);t.bindTexture(r.TEXTURE_2D,Te.__webglTexture),ce(r.TEXTURE_2D,mt),pe(ae.__webglFramebuffer,F,mt,r.COLOR_ATTACHMENT0+Ae,r.TEXTURE_2D,0),M(mt)&&y(r.TEXTURE_2D)}t.unbindTexture()}else{let Ae=r.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Ae=F.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ae,xe.__webglTexture),ce(Ae,N),N.mipmaps&&N.mipmaps.length>0)for(let ze=0;ze<N.mipmaps.length;ze++)pe(ae.__webglFramebuffer[ze],F,N,r.COLOR_ATTACHMENT0,Ae,ze);else pe(ae.__webglFramebuffer,F,N,r.COLOR_ATTACHMENT0,Ae,0);M(N)&&y(Ae),t.unbindTexture()}F.depthBuffer&&Ie(F)}function Re(F){const N=F.textures;for(let ae=0,xe=N.length;ae<xe;ae++){const Se=N[ae];if(M(Se)){const ve=A(F),qe=s.get(Se).__webglTexture;t.bindTexture(ve,qe),y(ve),t.unbindTexture()}}}const wt=[],G=[];function Zt(F){if(F.samples>0){if(ht(F)===!1){const N=F.textures,ae=F.width,xe=F.height;let Se=r.COLOR_BUFFER_BIT;const ve=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,qe=s.get(F),Ae=N.length>1;if(Ae)for(let ze=0;ze<N.length;ze++)t.bindFramebuffer(r.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,qe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let ze=0;ze<N.length;ze++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Se|=r.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Se|=r.STENCIL_BUFFER_BIT)),Ae){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,qe.__webglColorRenderbuffer[ze]);const mt=s.get(N[ze]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,mt,0)}r.blitFramebuffer(0,0,ae,xe,0,0,ae,xe,Se,r.NEAREST),d===!0&&(wt.length=0,G.length=0,wt.push(r.COLOR_ATTACHMENT0+ze),F.depthBuffer&&F.resolveDepthBuffer===!1&&(wt.push(ve),G.push(ve),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,G)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ae)for(let ze=0;ze<N.length;ze++){t.bindFramebuffer(r.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.RENDERBUFFER,qe.__webglColorRenderbuffer[ze]);const mt=s.get(N[ze]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,qe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.TEXTURE_2D,mt,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&d){const N=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[N])}}}function ot(F){return Math.min(a.maxSamples,F.samples)}function ht(F){const N=s.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Ke(F){const N=u.render.frame;m.get(F)!==N&&(m.set(F,N),F.update())}function Nt(F,N){const ae=F.colorSpace,xe=F.format,Se=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ae!==ga&&ae!==Lr&&(Pt.getTransfer(ae)===It?(xe!==_i||Se!==nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ae)),N}function Xe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=ee,this.setTexture3D=oe,this.setTextureCube=V,this.rebindTextures=Ze,this.setupRenderTarget=q,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ht}function $2(r,e){function t(s,a=Lr){let l;const u=Pt.getTransfer(a);if(s===nr)return r.UNSIGNED_BYTE;if(s===mh)return r.UNSIGNED_SHORT_4_4_4_4;if(s===gh)return r.UNSIGNED_SHORT_5_5_5_1;if(s===y0)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===_0)return r.BYTE;if(s===x0)return r.SHORT;if(s===mo)return r.UNSIGNED_SHORT;if(s===ph)return r.INT;if(s===ps)return r.UNSIGNED_INT;if(s===Zi)return r.FLOAT;if(s===yo)return r.HALF_FLOAT;if(s===S0)return r.ALPHA;if(s===M0)return r.RGB;if(s===_i)return r.RGBA;if(s===E0)return r.LUMINANCE;if(s===w0)return r.LUMINANCE_ALPHA;if(s===aa)return r.DEPTH_COMPONENT;if(s===ma)return r.DEPTH_STENCIL;if(s===T0)return r.RED;if(s===vh)return r.RED_INTEGER;if(s===b0)return r.RG;if(s===_h)return r.RG_INTEGER;if(s===xh)return r.RGBA_INTEGER;if(s===uc||s===dc||s===fc||s===hc)if(u===It)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===uc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===fc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===hc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===uc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===dc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===fc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===wf||s===Tf||s===bf||s===Cf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===wf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Tf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===bf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Cf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Rf||s===Af||s===Pf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Rf||s===Af)return u===It?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Pf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Nf||s===Lf||s===Df||s===If||s===Uf||s===Ff||s===Of||s===kf||s===zf||s===Bf||s===jf||s===Hf||s===Vf||s===Gf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===Nf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Lf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Df)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===If)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Uf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ff)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Of)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===kf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===zf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Bf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===jf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Hf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Vf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Gf)return u===It?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===pc||s===Wf||s===Xf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===pc)return u===It?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Wf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Xf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===C0||s===$f||s===qf||s===Yf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===pc)return l.COMPRESSED_RED_RGTC1_EXT;if(s===$f)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===qf)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Yf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===pa?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}const q2={type:"move"};class ef{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let a=null,l=null,u=null;const f=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const w of e.hand.values()){const M=t.getJointPose(w,s),y=this._getHandJoint(h,w);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const m=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],_=m.position.distanceTo(g.position),x=.02,E=.005;h.inputState.pinching&&_>x+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&_<=x-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1));f!==null&&(a=t.getPose(e.targetRaySpace,s),a===null&&l!==null&&(a=l),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(q2)))}return f!==null&&(f.visible=a!==null),d!==null&&(d.visible=l!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new uo;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const Y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K2=`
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

}`;class Q2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const a=new Gn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!==s.depthNear||t.depthFar!==s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new kr({vertexShader:Y2,fragmentShader:K2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cn(new Ic(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z2 extends Sa{constructor(e,t){super();const s=this;let a=null,l=1,u=null,f="local-floor",d=1,h=null,m=null,g=null,_=null,x=null,E=null;const w=new Q2,M=t.getContextAttributes();let y=null,A=null;const b=[],R=[],k=new Mt;let U=null;const D=new Qn;D.viewport=new Ut;const O=new Qn;O.viewport=new Ut;const P=[D,O],T=new _E;let I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ge=b[se];return ge===void 0&&(ge=new ef,b[se]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(se){let ge=b[se];return ge===void 0&&(ge=new ef,b[se]=ge),ge.getGripSpace()},this.getHand=function(se){let ge=b[se];return ge===void 0&&(ge=new ef,b[se]=ge),ge.getHandSpace()};function X(se){const ge=R.indexOf(se.inputSource);if(ge===-1)return;const pe=b[ge];pe!==void 0&&(pe.update(se.inputSource,se.frame,h||u),pe.dispatchEvent({type:se.type,data:se.inputSource}))}function ie(){a.removeEventListener("select",X),a.removeEventListener("selectstart",X),a.removeEventListener("selectend",X),a.removeEventListener("squeeze",X),a.removeEventListener("squeezestart",X),a.removeEventListener("squeezeend",X),a.removeEventListener("end",ie),a.removeEventListener("inputsourceschange",Y);for(let se=0;se<b.length;se++){const ge=R[se];ge!==null&&(R[se]=null,b[se].disconnect(ge))}I=null,H=null,w.reset(),e.setRenderTarget(y),x=null,_=null,g=null,a=null,A=null,De.stop(),s.isPresenting=!1,e.setPixelRatio(U),e.setSize(k.width,k.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){l=se,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){f=se,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(se){h=se},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(se){if(a=se,a!==null){if(y=e.getRenderTarget(),a.addEventListener("select",X),a.addEventListener("selectstart",X),a.addEventListener("selectend",X),a.addEventListener("squeeze",X),a.addEventListener("squeezestart",X),a.addEventListener("squeezeend",X),a.addEventListener("end",ie),a.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(k),a.enabledFeatures!==void 0&&a.enabledFeatures.includes("layers")){let pe=null,me=null,Ce=null;M.depth&&(Ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=M.stencil?ma:aa,me=M.stencil?pa:ps);const Ie={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:l};g=new XRWebGLBinding(a,t),_=g.createProjectionLayer(Ie),a.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),A=new ms(_.textureWidth,_.textureHeight,{format:_i,type:nr,depthTexture:new V0(_.textureWidth,_.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}else{const pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};x=new XRWebGLLayer(a,t,pe),a.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),A=new ms(x.framebufferWidth,x.framebufferHeight,{format:_i,type:nr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}A.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await a.requestReferenceSpace(f),De.setContext(a),De.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function Y(se){for(let ge=0;ge<se.removed.length;ge++){const pe=se.removed[ge],me=R.indexOf(pe);me>=0&&(R[me]=null,b[me].disconnect(pe))}for(let ge=0;ge<se.added.length;ge++){const pe=se.added[ge];let me=R.indexOf(pe);if(me===-1){for(let Ie=0;Ie<b.length;Ie++)if(Ie>=R.length){R.push(pe),me=Ie;break}else if(R[Ie]===null){R[Ie]=pe,me=Ie;break}if(me===-1)break}const Ce=b[me];Ce&&Ce.connect(pe)}}const ee=new Q,oe=new Q;function V(se,ge,pe){ee.setFromMatrixPosition(ge.matrixWorld),oe.setFromMatrixPosition(pe.matrixWorld);const me=ee.distanceTo(oe),Ce=ge.projectionMatrix.elements,Ie=pe.projectionMatrix.elements,Ze=Ce[14]/(Ce[10]-1),q=Ce[14]/(Ce[10]+1),Re=(Ce[9]+1)/Ce[5],wt=(Ce[9]-1)/Ce[5],G=(Ce[8]-1)/Ce[0],Zt=(Ie[8]+1)/Ie[0],ot=Ze*G,ht=Ze*Zt,Ke=me/(-G+Zt),Nt=Ke*-G;if(ge.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Nt),se.translateZ(Ke),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Ce[10]===-1)se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{const Xe=Ze+Ke,F=q+Ke,N=ot-Nt,ae=ht+(me-Nt),xe=Re*q/F*Xe,Se=wt*q/F*Xe;se.projectionMatrix.makePerspective(N,ae,xe,Se,Xe,F),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function he(se,ge){ge===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ge.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(a===null)return;let ge=se.near,pe=se.far;w.texture!==null&&(w.depthNear>0&&(ge=w.depthNear),w.depthFar>0&&(pe=w.depthFar)),T.near=O.near=D.near=ge,T.far=O.far=D.far=pe,(I!==T.near||H!==T.far)&&(a.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,H=T.far),D.layers.mask=se.layers.mask|2,O.layers.mask=se.layers.mask|4,T.layers.mask=D.layers.mask|O.layers.mask;const me=se.parent,Ce=T.cameras;he(T,me);for(let Ie=0;Ie<Ce.length;Ie++)he(Ce[Ie],me);Ce.length===2?V(T,D,O):T.projectionMatrix.copy(D.projectionMatrix),de(se,T,me)};function de(se,ge,pe){pe===null?se.matrix.copy(ge.matrixWorld):(se.matrix.copy(pe.matrixWorld),se.matrix.invert(),se.matrix.multiply(ge.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ge.projectionMatrix),se.projectionMatrixInverse.copy(ge.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Kf*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(_===null&&x===null))return d},this.setFoveation=function(se){d=se,_!==null&&(_.fixedFoveation=se),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=se)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(T)};let B=null;function ce(se,ge){if(m=ge.getViewerPose(h||u),E=ge,m!==null){const pe=m.views;x!==null&&(e.setRenderTargetFramebuffer(A,x.framebuffer),e.setRenderTarget(A));let me=!1;pe.length!==T.cameras.length&&(T.cameras.length=0,me=!0);for(let Ie=0;Ie<pe.length;Ie++){const Ze=pe[Ie];let q=null;if(x!==null)q=x.getViewport(Ze);else{const wt=g.getViewSubImage(_,Ze);q=wt.viewport,Ie===0&&(e.setRenderTargetTextures(A,wt.colorTexture,_.ignoreDepthValues?void 0:wt.depthStencilTexture),e.setRenderTarget(A))}let Re=P[Ie];Re===void 0&&(Re=new Qn,Re.layers.enable(Ie),Re.viewport=new Ut,P[Ie]=Re),Re.matrix.fromArray(Ze.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ze.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(q.x,q.y,q.width,q.height),Ie===0&&(T.matrix.copy(Re.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),me===!0&&T.cameras.push(Re)}const Ce=a.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ie=g.getDepthInformation(pe[0]);Ie&&Ie.isValid&&Ie.texture&&w.init(e,Ie,a.renderState)}}for(let pe=0;pe<b.length;pe++){const me=R[pe],Ce=b[pe];me!==null&&Ce!==void 0&&Ce.update(me,ge,h||u)}B&&B(se,ge),ge.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ge}),E=null}const De=new W0;De.setAnimationLoop(ce),this.setAnimationLoop=function(se){B=se},this.dispose=function(){}}}const rs=new Li,J2=new jt;function eC(r,e){function t(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,k0(r)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function a(M,y,A,b,R){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(M,y):y.isMeshToonMaterial?(l(M,y),g(M,y)):y.isMeshPhongMaterial?(l(M,y),m(M,y)):y.isMeshStandardMaterial?(l(M,y),_(M,y),y.isMeshPhysicalMaterial&&x(M,y,R)):y.isMeshMatcapMaterial?(l(M,y),E(M,y)):y.isMeshDepthMaterial?l(M,y):y.isMeshDistanceMaterial?(l(M,y),w(M,y)):y.isMeshNormalMaterial?l(M,y):y.isLineBasicMaterial?(u(M,y),y.isLineDashedMaterial&&f(M,y)):y.isPointsMaterial?d(M,y,A,b):y.isSpriteMaterial?h(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,t(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,t(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===Vn&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,t(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===Vn&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,t(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,t(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const A=e.get(y),b=A.envMap,R=A.envMapRotation;b&&(M.envMap.value=b,rs.copy(R),rs.x*=-1,rs.y*=-1,rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),M.envMapRotation.value.setFromMatrix4(J2.makeRotationFromEuler(rs)),M.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,M.aoMapTransform))}function u(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,t(y.map,M.mapTransform))}function f(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function d(M,y,A,b){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*A,M.scale.value=b*.5,y.map&&(M.map.value=y.map,t(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,t(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function m(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function g(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function _(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function x(M,y,A){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Vn&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=A.texture,M.transmissionSamplerSize.value.set(A.width,A.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function w(M,y){const A=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(A.matrixWorld),M.nearDistance.value=A.shadow.camera.near,M.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:a}}function tC(r,e,t,s){let a={},l={},u=[];const f=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function d(A,b){const R=b.program;s.uniformBlockBinding(A,R)}function h(A,b){let R=a[A.id];R===void 0&&(E(A),R=m(A),a[A.id]=R,A.addEventListener("dispose",M));const k=b.program;s.updateUBOMapping(A,k);const U=e.render.frame;l[A.id]!==U&&(_(A),l[A.id]=U)}function m(A){const b=g();A.__bindingPointIndex=b;const R=r.createBuffer(),k=A.__size,U=A.usage;return r.bindBuffer(r.UNIFORM_BUFFER,R),r.bufferData(r.UNIFORM_BUFFER,k,U),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,R),R}function g(){for(let A=0;A<f;A++)if(u.indexOf(A)===-1)return u.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(A){const b=a[A.id],R=A.uniforms,k=A.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let U=0,D=R.length;U<D;U++){const O=Array.isArray(R[U])?R[U]:[R[U]];for(let P=0,T=O.length;P<T;P++){const I=O[P];if(x(I,U,P,k)===!0){const H=I.__offset,X=Array.isArray(I.value)?I.value:[I.value];let ie=0;for(let Y=0;Y<X.length;Y++){const ee=X[Y],oe=w(ee);typeof ee=="number"||typeof ee=="boolean"?(I.__data[0]=ee,r.bufferSubData(r.UNIFORM_BUFFER,H+ie,I.__data)):ee.isMatrix3?(I.__data[0]=ee.elements[0],I.__data[1]=ee.elements[1],I.__data[2]=ee.elements[2],I.__data[3]=0,I.__data[4]=ee.elements[3],I.__data[5]=ee.elements[4],I.__data[6]=ee.elements[5],I.__data[7]=0,I.__data[8]=ee.elements[6],I.__data[9]=ee.elements[7],I.__data[10]=ee.elements[8],I.__data[11]=0):(ee.toArray(I.__data,ie),ie+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,H,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function x(A,b,R,k){const U=A.value,D=b+"_"+R;if(k[D]===void 0)return typeof U=="number"||typeof U=="boolean"?k[D]=U:k[D]=U.clone(),!0;{const O=k[D];if(typeof U=="number"||typeof U=="boolean"){if(O!==U)return k[D]=U,!0}else if(O.equals(U)===!1)return O.copy(U),!0}return!1}function E(A){const b=A.uniforms;let R=0;const k=16;for(let D=0,O=b.length;D<O;D++){const P=Array.isArray(b[D])?b[D]:[b[D]];for(let T=0,I=P.length;T<I;T++){const H=P[T],X=Array.isArray(H.value)?H.value:[H.value];for(let ie=0,Y=X.length;ie<Y;ie++){const ee=X[ie],oe=w(ee),V=R%k,he=V%oe.boundary,de=V+he;R+=he,de!==0&&k-de<oe.storage&&(R+=k-de),H.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=R,R+=oe.storage}}}const U=R%k;return U>0&&(R+=k-U),A.__size=R,A.__cache={},this}function w(A){const b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function M(A){const b=A.target;b.removeEventListener("dispose",M);const R=u.indexOf(b.__bindingPointIndex);u.splice(R,1),r.deleteBuffer(a[b.id]),delete a[b.id],delete l[b.id]}function y(){for(const A in a)r.deleteBuffer(a[A]);u=[],a={},l={}}return{bind:d,update:h,dispose:y}}class nC{constructor(e={}){const{canvas:t=LM(),context:s=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let x;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=s.getContextAttributes().alpha}else x=u;const E=new Uint32Array(4),w=new Int32Array(4);let M=null,y=null;const A=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=si,this.toneMapping=Fr,this.toneMappingExposure=1;const R=this;let k=!1,U=0,D=0,O=null,P=-1,T=null;const I=new Ut,H=new Ut;let X=null;const ie=new St(0);let Y=0,ee=t.width,oe=t.height,V=1,he=null,de=null;const B=new Ut(0,0,ee,oe),ce=new Ut(0,0,ee,oe);let De=!1;const se=new Sh;let ge=!1,pe=!1;this.transmissionResolutionScale=1;const me=new jt,Ce=new jt,Ie=new Q,Ze=new Ut,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Re=!1;function wt(){return O===null?V:1}let G=s;function Zt(L,Z){return t.getContext(L,Z)}try{const L={alpha:!0,depth:a,stencil:l,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hh}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),G===null){const Z="webgl2";if(G=Zt(Z,L),G===null)throw Zt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ot,ht,Ke,Nt,Xe,F,N,ae,xe,Se,ve,qe,Ae,ze,mt,Te,je,Je,it,He,gt,lt,Lt,K;function Pe(){ot=new db(G),ot.init(),lt=new $2(G,ot),ht=new sb(G,ot,e,lt),Ke=new W2(G,ot),ht.reverseDepthBuffer&&_&&Ke.buffers.depth.setReversed(!0),Nt=new pb(G),Xe=new L2,F=new X2(G,ot,Ke,Xe,ht,lt,Nt),N=new ob(R),ae=new ub(R),xe=new SE(G),Lt=new ib(G,xe),Se=new fb(G,xe,Nt,Lt),ve=new gb(G,Se,xe,Nt),it=new mb(G,ht,F),Te=new ab(Xe),qe=new N2(R,N,ae,ot,ht,Lt,Te),Ae=new eC(R,Xe),ze=new I2,mt=new B2(ot),Je=new nb(R,N,ae,Ke,ve,x,d),je=new V2(R,ve,ht),K=new tC(G,Nt,ht,Ke),He=new rb(G,ot,Nt),gt=new hb(G,ot,Nt),Nt.programs=qe.programs,R.capabilities=ht,R.extensions=ot,R.properties=Xe,R.renderLists=ze,R.shadowMap=je,R.state=Ke,R.info=Nt}Pe();const fe=new Z2(R,G);this.xr=fe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const L=ot.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ot.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(L){L!==void 0&&(V=L,this.setSize(ee,oe,!1))},this.getSize=function(L){return L.set(ee,oe)},this.setSize=function(L,Z,le=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=L,oe=Z,t.width=Math.floor(L*V),t.height=Math.floor(Z*V),le===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(ee*V,oe*V).floor()},this.setDrawingBufferSize=function(L,Z,le){ee=L,oe=Z,V=le,t.width=Math.floor(L*le),t.height=Math.floor(Z*le),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(B)},this.setViewport=function(L,Z,le,ne){L.isVector4?B.set(L.x,L.y,L.z,L.w):B.set(L,Z,le,ne),Ke.viewport(I.copy(B).multiplyScalar(V).round())},this.getScissor=function(L){return L.copy(ce)},this.setScissor=function(L,Z,le,ne){L.isVector4?ce.set(L.x,L.y,L.z,L.w):ce.set(L,Z,le,ne),Ke.scissor(H.copy(ce).multiplyScalar(V).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(L){Ke.setScissorTest(De=L)},this.setOpaqueSort=function(L){he=L},this.setTransparentSort=function(L){de=L},this.getClearColor=function(L){return L.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(L=!0,Z=!0,le=!0){let ne=0;if(L){let J=!1;if(O!==null){const we=O.texture.format;J=we===xh||we===_h||we===vh}if(J){const we=O.texture.type,Ne=we===nr||we===ps||we===mo||we===pa||we===mh||we===gh,Oe=Je.getClearColor(),Ve=Je.getClearAlpha(),rt=Oe.r,nt=Oe.g,We=Oe.b;Ne?(E[0]=rt,E[1]=nt,E[2]=We,E[3]=Ve,G.clearBufferuiv(G.COLOR,0,E)):(w[0]=rt,w[1]=nt,w[2]=We,w[3]=Ve,G.clearBufferiv(G.COLOR,0,w))}else ne|=G.COLOR_BUFFER_BIT}Z&&(ne|=G.DEPTH_BUFFER_BIT),le&&(ne|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Je.dispose(),ze.dispose(),mt.dispose(),Xe.dispose(),N.dispose(),ae.dispose(),ve.dispose(),Lt.dispose(),K.dispose(),qe.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",_s),fe.removeEventListener("sessionend",rr),Ii.stop()};function _e(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const L=Nt.autoReset,Z=je.enabled,le=je.autoUpdate,ne=je.needsUpdate,J=je.type;Pe(),Nt.autoReset=L,je.enabled=Z,je.autoUpdate=le,je.needsUpdate=ne,je.type=J}function Ue(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ct(L){const Z=L.target;Z.removeEventListener("dispose",ct),kt(Z)}function kt(L){rn(L),Xe.remove(L)}function rn(L){const Z=Xe.get(L).programs;Z!==void 0&&(Z.forEach(function(le){qe.releaseProgram(le)}),L.isShaderMaterial&&qe.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,le,ne,J,we){Z===null&&(Z=q);const Ne=J.isMesh&&J.matrixWorld.determinant()<0,Oe=Co(L,Z,le,ne,J);Ke.setMaterial(ne,Ne);let Ve=le.index,rt=1;if(ne.wireframe===!0){if(Ve=Se.getWireframeAttribute(le),Ve===void 0)return;rt=2}const nt=le.drawRange,We=le.attributes.position;let Et=nt.start*rt,dt=(nt.start+nt.count)*rt;we!==null&&(Et=Math.max(Et,we.start*rt),dt=Math.min(dt,(we.start+we.count)*rt)),Ve!==null?(Et=Math.max(Et,0),dt=Math.min(dt,Ve.count)):We!=null&&(Et=Math.max(Et,0),dt=Math.min(dt,We.count));const $t=dt-Et;if($t<0||$t===1/0)return;Lt.setup(J,ne,Oe,le,Ve);let Ht,Tt=He;if(Ve!==null&&(Ht=xe.get(Ve),Tt=gt,Tt.setIndex(Ht)),J.isMesh)ne.wireframe===!0?(Ke.setLineWidth(ne.wireframeLinewidth*wt()),Tt.setMode(G.LINES)):Tt.setMode(G.TRIANGLES);else if(J.isLine){let Qe=ne.linewidth;Qe===void 0&&(Qe=1),Ke.setLineWidth(Qe*wt()),J.isLineSegments?Tt.setMode(G.LINES):J.isLineLoop?Tt.setMode(G.LINE_LOOP):Tt.setMode(G.LINE_STRIP)}else J.isPoints?Tt.setMode(G.POINTS):J.isSprite&&Tt.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Tt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Tt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Qe=J._multiDrawStarts,qt=J._multiDrawCounts,xt=J._multiDrawCount,_n=Ve?xe.get(Ve).bytesPerElement:1,ar=Xe.get(ne).currentProgram.getUniforms();for(let Pn=0;Pn<xt;Pn++)ar.setValue(G,"_gl_DrawID",Pn),Tt.render(Qe[Pn]/_n,qt[Pn])}else if(J.isInstancedMesh)Tt.renderInstances(Et,$t,J.count);else if(le.isInstancedBufferGeometry){const Qe=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,qt=Math.min(le.instanceCount,Qe);Tt.renderInstances(Et,$t,qt)}else Tt.render(Et,$t)};function bt(L,Z,le){L.transparent===!0&&L.side===Qi&&L.forceSinglePass===!1?(L.side=Vn,L.needsUpdate=!0,xs(L,Z,le),L.side=Or,L.needsUpdate=!0,xs(L,Z,le),L.side=Qi):xs(L,Z,le)}this.compile=function(L,Z,le=null){le===null&&(le=L),y=mt.get(le),y.init(Z),b.push(y),le.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),L!==le&&L.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),y.setupLights();const ne=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const we=J.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){const Oe=we[Ne];bt(Oe,le,J),ne.add(Oe)}else bt(we,le,J),ne.add(we)}),b.pop(),y=null,ne},this.compileAsync=function(L,Z,le=null){const ne=this.compile(L,Z,le);return new Promise(J=>{function we(){if(ne.forEach(function(Ne){Xe.get(Ne).currentProgram.isReady()&&ne.delete(Ne)}),ne.size===0){J(L);return}setTimeout(we,10)}ot.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Un=null;function An(L){Un&&Un(L)}function _s(){Ii.stop()}function rr(){Ii.start()}const Ii=new W0;Ii.setAnimationLoop(An),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(L){Un=L,fe.setAnimationLoop(L),L===null?Ii.stop():Ii.start()},fe.addEventListener("sessionstart",_s),fe.addEventListener("sessionend",rr),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(Z),Z=fe.getCamera()),L.isScene===!0&&L.onBeforeRender(R,L,Z,O),y=mt.get(L,b.length),y.init(Z),b.push(y),Ce.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),se.setFromProjectionMatrix(Ce),pe=this.localClippingEnabled,ge=Te.init(this.clippingPlanes,pe),M=ze.get(L,A.length),M.init(),A.push(M),fe.enabled===!0&&fe.isPresenting===!0){const we=R.xr.getDepthSensingMesh();we!==null&&Ui(we,Z,-1/0,R.sortObjects)}Ui(L,Z,0,R.sortObjects),M.finish(),R.sortObjects===!0&&M.sort(he,de),Re=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Re&&Je.addToRenderList(M,L),this.info.render.frame++,ge===!0&&Te.beginShadows();const le=y.state.shadowsArray;je.render(le,L,Z),ge===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=M.opaque,J=M.transmissive;if(y.setupLights(),Z.isArrayCamera){const we=Z.cameras;if(J.length>0)for(let Ne=0,Oe=we.length;Ne<Oe;Ne++){const Ve=we[Ne];Br(ne,J,L,Ve)}Re&&Je.render(L);for(let Ne=0,Oe=we.length;Ne<Oe;Ne++){const Ve=we[Ne];zr(M,L,Ve,Ve.viewport)}}else J.length>0&&Br(ne,J,L,Z),Re&&Je.render(L),zr(M,L,Z);O!==null&&D===0&&(F.updateMultisampleRenderTarget(O),F.updateRenderTargetMipmap(O)),L.isScene===!0&&L.onAfterRender(R,L,Z),Lt.resetDefaultState(),P=-1,T=null,b.pop(),b.length>0?(y=b[b.length-1],ge===!0&&Te.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?M=A[A.length-1]:M=null};function Ui(L,Z,le,ne){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)le=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)y.pushLight(L),L.castShadow&&y.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||se.intersectsSprite(L)){ne&&Ze.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ce);const Ne=ve.update(L),Oe=L.material;Oe.visible&&M.push(L,Ne,Oe,le,Ze.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||se.intersectsObject(L))){const Ne=ve.update(L),Oe=L.material;if(ne&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ze.copy(L.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ze.copy(Ne.boundingSphere.center)),Ze.applyMatrix4(L.matrixWorld).applyMatrix4(Ce)),Array.isArray(Oe)){const Ve=Ne.groups;for(let rt=0,nt=Ve.length;rt<nt;rt++){const We=Ve[rt],Et=Oe[We.materialIndex];Et&&Et.visible&&M.push(L,Ne,Et,le,Ze.z,We)}}else Oe.visible&&M.push(L,Ne,Oe,le,Ze.z,null)}}const we=L.children;for(let Ne=0,Oe=we.length;Ne<Oe;Ne++)Ui(we[Ne],Z,le,ne)}function zr(L,Z,le,ne){const J=L.opaque,we=L.transmissive,Ne=L.transparent;y.setupLightsView(le),ge===!0&&Te.setGlobalState(R.clippingPlanes,le),ne&&Ke.viewport(I.copy(ne)),J.length>0&&sr(J,Z,le),we.length>0&&sr(we,Z,le),Ne.length>0&&sr(Ne,Z,le),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Br(L,Z,le,ne){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ne.id]===void 0&&(y.state.transmissionRenderTarget[ne.id]=new ms(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?yo:nr,minFilter:ds,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const we=y.state.transmissionRenderTarget[ne.id],Ne=ne.viewport||I;we.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);const Oe=R.getRenderTarget();R.setRenderTarget(we),R.getClearColor(ie),Y=R.getClearAlpha(),Y<1&&R.setClearColor(16777215,.5),R.clear(),Re&&Je.render(le);const Ve=R.toneMapping;R.toneMapping=Fr;const rt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),y.setupLightsView(ne),ge===!0&&Te.setGlobalState(R.clippingPlanes,ne),sr(L,le,ne),F.updateMultisampleRenderTarget(we),F.updateRenderTargetMipmap(we),ot.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let We=0,Et=Z.length;We<Et;We++){const dt=Z[We],$t=dt.object,Ht=dt.geometry,Tt=dt.material,Qe=dt.group;if(Tt.side===Qi&&$t.layers.test(ne.layers)){const qt=Tt.side;Tt.side=Vn,Tt.needsUpdate=!0,To($t,le,ne,Ht,Tt,Qe),Tt.side=qt,Tt.needsUpdate=!0,nt=!0}}nt===!0&&(F.updateMultisampleRenderTarget(we),F.updateRenderTargetMipmap(we))}R.setRenderTarget(Oe),R.setClearColor(ie,Y),rt!==void 0&&(ne.viewport=rt),R.toneMapping=Ve}function sr(L,Z,le){const ne=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,we=L.length;J<we;J++){const Ne=L[J],Oe=Ne.object,Ve=Ne.geometry,rt=ne===null?Ne.material:ne,nt=Ne.group;Oe.layers.test(le.layers)&&To(Oe,Z,le,Ve,rt,nt)}}function To(L,Z,le,ne,J,we){L.onBeforeRender(R,Z,le,ne,J,we),L.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(R,Z,le,ne,L,we),J.transparent===!0&&J.side===Qi&&J.forceSinglePass===!1?(J.side=Vn,J.needsUpdate=!0,R.renderBufferDirect(le,Z,ne,J,L,we),J.side=Or,J.needsUpdate=!0,R.renderBufferDirect(le,Z,ne,J,L,we),J.side=Qi):R.renderBufferDirect(le,Z,ne,J,L,we),L.onAfterRender(R,Z,le,ne,J,we)}function xs(L,Z,le){Z.isScene!==!0&&(Z=q);const ne=Xe.get(L),J=y.state.lights,we=y.state.shadowsArray,Ne=J.state.version,Oe=qe.getParameters(L,J.state,we,Z,le),Ve=qe.getProgramCacheKey(Oe);let rt=ne.programs;ne.environment=L.isMeshStandardMaterial?Z.environment:null,ne.fog=Z.fog,ne.envMap=(L.isMeshStandardMaterial?ae:N).get(L.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,rt===void 0&&(L.addEventListener("dispose",ct),rt=new Map,ne.programs=rt);let nt=rt.get(Ve);if(nt!==void 0){if(ne.currentProgram===nt&&ne.lightsStateVersion===Ne)return Mi(L,Oe),nt}else Oe.uniforms=qe.getUniforms(L),L.onBeforeCompile(Oe,R),nt=qe.acquireProgram(Oe,Ve),rt.set(Ve,nt),ne.uniforms=Oe.uniforms;const We=ne.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(We.clippingPlanes=Te.uniform),Mi(L,Oe),ne.needsLights=Fc(L),ne.lightsStateVersion=Ne,ne.needsLights&&(We.ambientLightColor.value=J.state.ambient,We.lightProbe.value=J.state.probe,We.directionalLights.value=J.state.directional,We.directionalLightShadows.value=J.state.directionalShadow,We.spotLights.value=J.state.spot,We.spotLightShadows.value=J.state.spotShadow,We.rectAreaLights.value=J.state.rectArea,We.ltc_1.value=J.state.rectAreaLTC1,We.ltc_2.value=J.state.rectAreaLTC2,We.pointLights.value=J.state.point,We.pointLightShadows.value=J.state.pointShadow,We.hemisphereLights.value=J.state.hemi,We.directionalShadowMap.value=J.state.directionalShadowMap,We.directionalShadowMatrix.value=J.state.directionalShadowMatrix,We.spotShadowMap.value=J.state.spotShadowMap,We.spotLightMatrix.value=J.state.spotLightMatrix,We.spotLightMap.value=J.state.spotLightMap,We.pointShadowMap.value=J.state.pointShadowMap,We.pointShadowMatrix.value=J.state.pointShadowMatrix),ne.currentProgram=nt,ne.uniformsList=null,nt}function bo(L){if(L.uniformsList===null){const Z=L.currentProgram.getUniforms();L.uniformsList=gc.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Mi(L,Z){const le=Xe.get(L);le.outputColorSpace=Z.outputColorSpace,le.batching=Z.batching,le.batchingColor=Z.batchingColor,le.instancing=Z.instancing,le.instancingColor=Z.instancingColor,le.instancingMorph=Z.instancingMorph,le.skinning=Z.skinning,le.morphTargets=Z.morphTargets,le.morphNormals=Z.morphNormals,le.morphColors=Z.morphColors,le.morphTargetsCount=Z.morphTargetsCount,le.numClippingPlanes=Z.numClippingPlanes,le.numIntersection=Z.numClipIntersection,le.vertexAlphas=Z.vertexAlphas,le.vertexTangents=Z.vertexTangents,le.toneMapping=Z.toneMapping}function Co(L,Z,le,ne,J){Z.isScene!==!0&&(Z=q),F.resetTextureUnits();const we=Z.fog,Ne=ne.isMeshStandardMaterial?Z.environment:null,Oe=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ga,Ve=(ne.isMeshStandardMaterial?ae:N).get(ne.envMap||Ne),rt=ne.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,nt=!!le.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),We=!!le.morphAttributes.position,Et=!!le.morphAttributes.normal,dt=!!le.morphAttributes.color;let $t=Fr;ne.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&($t=R.toneMapping);const Ht=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Tt=Ht!==void 0?Ht.length:0,Qe=Xe.get(ne),qt=y.state.lights;if(ge===!0&&(pe===!0||L!==T)){const mn=L===T&&ne.id===P;Te.setState(ne,L,mn)}let xt=!1;ne.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==qt.state.version||Qe.outputColorSpace!==Oe||J.isBatchedMesh&&Qe.batching===!1||!J.isBatchedMesh&&Qe.batching===!0||J.isBatchedMesh&&Qe.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Qe.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Qe.instancing===!1||!J.isInstancedMesh&&Qe.instancing===!0||J.isSkinnedMesh&&Qe.skinning===!1||!J.isSkinnedMesh&&Qe.skinning===!0||J.isInstancedMesh&&Qe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Qe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Qe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Qe.instancingMorph===!1&&J.morphTexture!==null||Qe.envMap!==Ve||ne.fog===!0&&Qe.fog!==we||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Te.numPlanes||Qe.numIntersection!==Te.numIntersection)||Qe.vertexAlphas!==rt||Qe.vertexTangents!==nt||Qe.morphTargets!==We||Qe.morphNormals!==Et||Qe.morphColors!==dt||Qe.toneMapping!==$t||Qe.morphTargetsCount!==Tt)&&(xt=!0):(xt=!0,Qe.__version=ne.version);let _n=Qe.currentProgram;xt===!0&&(_n=xs(ne,Z,J));let ar=!1,Pn=!1,Fi=!1;const Ft=_n.getUniforms(),xn=Qe.uniforms;if(Ke.useProgram(_n.program)&&(ar=!0,Pn=!0,Fi=!0),ne.id!==P&&(P=ne.id,Pn=!0),ar||T!==L){Ke.buffers.depth.getReversed()?(me.copy(L.projectionMatrix),IM(me),UM(me),Ft.setValue(G,"projectionMatrix",me)):Ft.setValue(G,"projectionMatrix",L.projectionMatrix),Ft.setValue(G,"viewMatrix",L.matrixWorldInverse);const un=Ft.map.cameraPosition;un!==void 0&&un.setValue(G,Ie.setFromMatrixPosition(L.matrixWorld)),ht.logarithmicDepthBuffer&&Ft.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ft.setValue(G,"isOrthographic",L.isOrthographicCamera===!0),T!==L&&(T=L,Pn=!0,Fi=!0)}if(J.isSkinnedMesh){Ft.setOptional(G,J,"bindMatrix"),Ft.setOptional(G,J,"bindMatrixInverse");const mn=J.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ft.setValue(G,"boneTexture",mn.boneTexture,F))}J.isBatchedMesh&&(Ft.setOptional(G,J,"batchingTexture"),Ft.setValue(G,"batchingTexture",J._matricesTexture,F),Ft.setOptional(G,J,"batchingIdTexture"),Ft.setValue(G,"batchingIdTexture",J._indirectTexture,F),Ft.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&Ft.setValue(G,"batchingColorTexture",J._colorsTexture,F));const cn=le.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&it.update(J,le,_n),(Pn||Qe.receiveShadow!==J.receiveShadow)&&(Qe.receiveShadow=J.receiveShadow,Ft.setValue(G,"receiveShadow",J.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(xn.envMap.value=Ve,xn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Z.environment!==null&&(xn.envMapIntensity.value=Z.environmentIntensity),Pn&&(Ft.setValue(G,"toneMappingExposure",R.toneMappingExposure),Qe.needsLights&&Ro(xn,Fi),we&&ne.fog===!0&&Ae.refreshFogUniforms(xn,we),Ae.refreshMaterialUniforms(xn,ne,V,oe,y.state.transmissionRenderTarget[L.id]),gc.upload(G,bo(Qe),xn,F)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(gc.upload(G,bo(Qe),xn,F),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ft.setValue(G,"center",J.center),Ft.setValue(G,"modelViewMatrix",J.modelViewMatrix),Ft.setValue(G,"normalMatrix",J.normalMatrix),Ft.setValue(G,"modelMatrix",J.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const mn=ne.uniformsGroups;for(let un=0,Ct=mn.length;un<Ct;un++){const Ei=mn[un];K.update(Ei,_n),K.bind(Ei,_n)}}return _n}function Ro(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Fc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(L,Z,le){Xe.get(L.texture).__webglTexture=Z,Xe.get(L.depthTexture).__webglTexture=le;const ne=Xe.get(L);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=le===void 0,ne.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Z){const le=Xe.get(L);le.__webglFramebuffer=Z,le.__useDefaultFramebuffer=Z===void 0};const Ao=G.createFramebuffer();this.setRenderTarget=function(L,Z=0,le=0){O=L,U=Z,D=le;let ne=!0,J=null,we=!1,Ne=!1;if(L){const Ve=Xe.get(L);if(Ve.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(G.FRAMEBUFFER,null),ne=!1;else if(Ve.__webglFramebuffer===void 0)F.setupRenderTarget(L);else if(Ve.__hasExternalTextures)F.rebindTextures(L,Xe.get(L.texture).__webglTexture,Xe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const We=L.depthTexture;if(Ve.__boundDepthTexture!==We){if(We!==null&&Xe.has(We)&&(L.width!==We.image.width||L.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(L)}}const rt=L.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Ne=!0);const nt=Xe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(nt[Z])?J=nt[Z][le]:J=nt[Z],we=!0):L.samples>0&&F.useMultisampledRTT(L)===!1?J=Xe.get(L).__webglMultisampledFramebuffer:Array.isArray(nt)?J=nt[le]:J=nt,I.copy(L.viewport),H.copy(L.scissor),X=L.scissorTest}else I.copy(B).multiplyScalar(V).floor(),H.copy(ce).multiplyScalar(V).floor(),X=De;if(le!==0&&(J=Ao),Ke.bindFramebuffer(G.FRAMEBUFFER,J)&&ne&&Ke.drawBuffers(L,J),Ke.viewport(I),Ke.scissor(H),Ke.setScissorTest(X),we){const Ve=Xe.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ve.__webglTexture,le)}else if(Ne){const Ve=Xe.get(L.texture),rt=Z;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ve.__webglTexture,le,rt)}else if(L!==null&&le!==0){const Ve=Xe.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ve.__webglTexture,le)}P=-1},this.readRenderTargetPixels=function(L,Z,le,ne,J,we,Ne){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Xe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe){Ke.bindFramebuffer(G.FRAMEBUFFER,Oe);try{const Ve=L.texture,rt=Ve.format,nt=Ve.type;if(!ht.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-ne&&le>=0&&le<=L.height-J&&G.readPixels(Z,le,ne,J,lt.convert(rt),lt.convert(nt),we)}finally{const Ve=O!==null?Xe.get(O).__webglFramebuffer:null;Ke.bindFramebuffer(G.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(L,Z,le,ne,J,we,Ne){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Xe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe){const Ve=L.texture,rt=Ve.format,nt=Ve.type;if(!ht.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=L.width-ne&&le>=0&&le<=L.height-J){Ke.bindFramebuffer(G.FRAMEBUFFER,Oe);const We=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,We),G.bufferData(G.PIXEL_PACK_BUFFER,we.byteLength,G.STREAM_READ),G.readPixels(Z,le,ne,J,lt.convert(rt),lt.convert(nt),0);const Et=O!==null?Xe.get(O).__webglFramebuffer:null;Ke.bindFramebuffer(G.FRAMEBUFFER,Et);const dt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await DM(G,dt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,We),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,we),G.deleteBuffer(We),G.deleteSync(dt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,le=0){L.isTexture!==!0&&(na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1]);const ne=Math.pow(2,-le),J=Math.floor(L.image.width*ne),we=Math.floor(L.image.height*ne),Ne=Z!==null?Z.x:0,Oe=Z!==null?Z.y:0;F.setTexture2D(L,0),G.copyTexSubImage2D(G.TEXTURE_2D,le,0,0,Ne,Oe,J,we),Ke.unbindTexture()};const Po=G.createFramebuffer(),No=G.createFramebuffer();this.copyTextureToTexture=function(L,Z,le=null,ne=null,J=0,we=null){L.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,L=arguments[1],Z=arguments[2],we=arguments[3]||0,le=null),we===null&&(J!==0?(na("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=J,J=0):we=0);let Ne,Oe,Ve,rt,nt,We,Et,dt,$t;const Ht=L.isCompressedTexture?L.mipmaps[we]:L.image;if(le!==null)Ne=le.max.x-le.min.x,Oe=le.max.y-le.min.y,Ve=le.isBox3?le.max.z-le.min.z:1,rt=le.min.x,nt=le.min.y,We=le.isBox3?le.min.z:0;else{const cn=Math.pow(2,-J);Ne=Math.floor(Ht.width*cn),Oe=Math.floor(Ht.height*cn),L.isDataArrayTexture?Ve=Ht.depth:L.isData3DTexture?Ve=Math.floor(Ht.depth*cn):Ve=1,rt=0,nt=0,We=0}ne!==null?(Et=ne.x,dt=ne.y,$t=ne.z):(Et=0,dt=0,$t=0);const Tt=lt.convert(Z.format),Qe=lt.convert(Z.type);let qt;Z.isData3DTexture?(F.setTexture3D(Z,0),qt=G.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(F.setTexture2DArray(Z,0),qt=G.TEXTURE_2D_ARRAY):(F.setTexture2D(Z,0),qt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment);const xt=G.getParameter(G.UNPACK_ROW_LENGTH),_n=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ar=G.getParameter(G.UNPACK_SKIP_PIXELS),Pn=G.getParameter(G.UNPACK_SKIP_ROWS),Fi=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ht.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ht.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,rt),G.pixelStorei(G.UNPACK_SKIP_ROWS,nt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,We);const Ft=L.isDataArrayTexture||L.isData3DTexture,xn=Z.isDataArrayTexture||Z.isData3DTexture;if(L.isDepthTexture){const cn=Xe.get(L),mn=Xe.get(Z),un=Xe.get(cn.__renderTarget),Ct=Xe.get(mn.__renderTarget);Ke.bindFramebuffer(G.READ_FRAMEBUFFER,un.__webglFramebuffer),Ke.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Ei=0;Ei<Ve;Ei++)Ft&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(L).__webglTexture,J,We+Ei),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(Z).__webglTexture,we,$t+Ei)),G.blitFramebuffer(rt,nt,Ne,Oe,Et,dt,Ne,Oe,G.DEPTH_BUFFER_BIT,G.NEAREST);Ke.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||Xe.has(L)){const cn=Xe.get(L),mn=Xe.get(Z);Ke.bindFramebuffer(G.READ_FRAMEBUFFER,Po),Ke.bindFramebuffer(G.DRAW_FRAMEBUFFER,No);for(let un=0;un<Ve;un++)Ft?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,cn.__webglTexture,J,We+un):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,cn.__webglTexture,J),xn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mn.__webglTexture,we,$t+un):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mn.__webglTexture,we),J!==0?G.blitFramebuffer(rt,nt,Ne,Oe,Et,dt,Ne,Oe,G.COLOR_BUFFER_BIT,G.NEAREST):xn?G.copyTexSubImage3D(qt,we,Et,dt,$t+un,rt,nt,Ne,Oe):G.copyTexSubImage2D(qt,we,Et,dt,rt,nt,Ne,Oe);Ke.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else xn?L.isDataTexture||L.isData3DTexture?G.texSubImage3D(qt,we,Et,dt,$t,Ne,Oe,Ve,Tt,Qe,Ht.data):Z.isCompressedArrayTexture?G.compressedTexSubImage3D(qt,we,Et,dt,$t,Ne,Oe,Ve,Tt,Ht.data):G.texSubImage3D(qt,we,Et,dt,$t,Ne,Oe,Ve,Tt,Qe,Ht):L.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,we,Et,dt,Ne,Oe,Tt,Qe,Ht.data):L.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,we,Et,dt,Ht.width,Ht.height,Tt,Ht.data):G.texSubImage2D(G.TEXTURE_2D,we,Et,dt,Ne,Oe,Tt,Qe,Ht);G.pixelStorei(G.UNPACK_ROW_LENGTH,xt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_n),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ar),G.pixelStorei(G.UNPACK_SKIP_ROWS,Pn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Fi),we===0&&Z.generateMipmaps&&G.generateMipmap(qt),Ke.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,le=null,ne=null,J=0){return L.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ne=arguments[1]||null,L=arguments[2],Z=arguments[3],J=arguments[4]||0),na('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,Z,le,ne,J)},this.initRenderTarget=function(L){Xe.get(L).__webglFramebuffer===void 0&&F.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?F.setTextureCube(L,0):L.isData3DTexture?F.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?F.setTexture2DArray(L,0):F.setTexture2D(L,0),Ke.unbindTexture()},this.resetState=function(){U=0,D=0,O=null,Ke.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}}function iC({tableLabel:r="T01"}){const e=j.useRef(null);return j.useEffect(()=>{const t=e.current;if(!t)return;const s=t.clientWidth||500,a=t.clientHeight||420,l=new rE,u=new Qn(45,s/a,.1,100);u.position.set(0,1.35,6.2);const f=new nC({antialias:!0,alpha:!0});f.setSize(s,a),f.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.appendChild(f.domElement);const d=new vE(16768954,.9);l.add(d);const h=new $g(16739098,4.5,18);h.position.set(3,3,3),l.add(h);const m=new $g(16765286,3.8,18);m.position.set(-3,1.5,2.5),l.add(m);const g=new uo;l.add(g);const _=new Mh(1.75,1.85,.14,48),x=new as({color:2364942,roughness:.35,metalness:.55}),E=new Cn(_,x);E.position.y=-.85,g.add(E);const w=new ho(1.82,.035,16,64),M=new as({color:16101441,emissive:16739098,emissiveIntensity:.35,metalness:.85,roughness:.2}),y=new Cn(w,M);y.rotation.x=Math.PI/2,y.position.y=-.8,g.add(y);const A=new gs(1.38,1.38,1.38),b=new dE({color:1708042,emissive:3873544,metalness:.4,roughness:.2,transmission:.25,transparent:!0,opacity:.92}),R=new Cn(A,b);R.position.y=.45,g.add(R);const k=new uE(new gs(1.52,1.52,1.52)),U=new j0({color:16765286}),D=new lE(k,U);R.add(D);const O=new wh(.55,0),P=new as({color:16758531,emissive:16739098,emissiveIntensity:.8,wireframe:!0}),T=new Cn(O,P);R.add(T);const I=new Cn(new ho(2.15,.022,12,80),new as({color:16747576,emissive:16739098,emissiveIntensity:.4}));I.rotation.x=1.15,I.rotation.y=.35,I.position.y=.35,g.add(I);const H=new Cn(new ho(2.45,.016,12,80),new as({color:16765286,emissive:16101441,emissiveIntensity:.35}));H.rotation.x=-.95,H.rotation.y=-.45,H.position.y=.35,g.add(H);const X=[],ie=new Th(.11,16,16);for(let pe=0;pe<6;pe++){const me=new as({color:pe%2===0?16765286:16739098,emissive:pe%2===0?16101441:16731392,emissiveIntensity:.7}),Ce=new Cn(ie,me);X.push({mesh:Ce,angle:pe/6*Math.PI*2,radius:2.25+pe%2*.28,speed:.45+pe*.06}),g.add(Ce)}const Y=170,ee=new Float32Array(Y*3);for(let pe=0;pe<Y;pe++)ee[pe*3]=(Math.random()-.5)*11,ee[pe*3+1]=(Math.random()-.5)*7,ee[pe*3+2]=(Math.random()-.5)*8;const oe=new In;oe.setAttribute("position",new Si(ee,3));const V=new H0({color:16758531,size:.055,transparent:!0,opacity:.78}),he=new cE(oe,V);l.add(he);const de={x:0,y:0},B=pe=>{const me=t.getBoundingClientRect();de.x=(pe.clientX-me.left)/me.width*2-1,de.y=-((pe.clientY-me.top)/me.height*2-1)};t.addEventListener("pointermove",B);const ce=()=>{if(!t)return;const pe=t.clientWidth||500,me=t.clientHeight||420;u.aspect=pe/me,u.updateProjectionMatrix(),f.setSize(pe,me)};window.addEventListener("resize",ce);let De=0;const se=new xE,ge=()=>{De=requestAnimationFrame(ge);const pe=se.getElapsedTime();R.rotation.y=pe*.55,R.rotation.x=Math.sin(pe*.7)*.18,R.position.y=.45+Math.sin(pe*1.4)*.14,T.rotation.y=-pe*1.1,T.rotation.z=pe*.7,I.rotation.z=pe*.25,H.rotation.z=-pe*.2,X.forEach((me,Ce)=>{const Ie=me.angle+pe*me.speed;me.mesh.position.x=Math.cos(Ie)*me.radius,me.mesh.position.z=Math.sin(Ie)*me.radius,me.mesh.position.y=.35+Math.sin(pe*1.6+Ce)*.42}),he.rotation.y=pe*.04,he.position.y=Math.sin(pe*.4)*.12,g.rotation.y+=(de.x*.35-g.rotation.y)*.05,g.rotation.x+=(de.y*.18-g.rotation.x)*.05,f.render(l,u)};return ge(),()=>{cancelAnimationFrame(De),t.removeEventListener("pointermove",B),window.removeEventListener("resize",ce),f.dispose(),f.domElement.parentNode===t&&t.removeChild(f.domElement)}},[]),p.jsxs("div",{className:"hero-canvas-shell",children:[p.jsx("div",{ref:e,style:{width:"100%",height:"100%"}}),p.jsxs("div",{className:"hero-3d-overlay-badge",children:[p.jsxs("div",{children:[p.jsx("div",{style:{fontSize:"0.75rem",color:"var(--accent-amber)",fontWeight:600},children:"3D SMART TABLE HOLOGRAM"}),p.jsxs("div",{style:{fontSize:"0.92rem",fontWeight:600},children:["Active Table: ",p.jsx("span",{className:"text-gradient",children:r})," • Interactive WebGL"]})]}),p.jsx("span",{className:"badge badge-gold",children:"Move Cursor to Orbit"})]})]})}function tf(){const{token:r}=Ty(),{activeTable:e,identifyTableByToken:t,cart:s,addToCart:a,updateCartQty:l,setQrModalOpen:u,setCartOpen:f,notify:d}=li(),[h,m]=j.useState(null),[g,_]=j.useState([]),[x,E]=j.useState([]),[w,M]=j.useState(!0),[y,A]=j.useState("all"),[b,R]=j.useState(""),[k,U]=j.useState(!1),[D,O]=j.useState(!1);j.useEffect(()=>{r&&t(r).catch(I=>{d(I.message||"QR code invalid or expired","error")})},[r]),j.useEffect(()=>{M(!0),at("/menu").then(I=>{m(I.restaurant),_(I.categories||[]),E(I.items||[])}).catch(I=>d(I.message||"Failed to load menu","error")).finally(()=>M(!1))},[]);const P=j.useMemo(()=>x.filter(I=>{if(y!=="all"&&Number(I.category_id)!==Number(y)||k&&!I.is_veg||D&&!I.is_spicy)return!1;if(b.trim()){const H=b.trim().toLowerCase();return I.name.toLowerCase().includes(H)||(I.description||"").toLowerCase().includes(H)||(I.category_name||"").toLowerCase().includes(H)}return!0}),[x,y,k,D,b]),T=I=>{var H;return((H=s.find(X=>X.id===I))==null?void 0:H.quantity)||0};return p.jsxs("div",{children:[p.jsx("section",{className:"container",children:p.jsxs("div",{className:"hero-grid",children:[p.jsxs("div",{children:[p.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:8,marginBottom:14},children:[p.jsxs("span",{className:"badge badge-gold",children:[p.jsx(fg,{size:13})," Smart QR Dining Experience"]}),e&&p.jsxs("span",{className:"badge badge-green",children:["Table ",e.table_number," • ",e.zone]})]}),p.jsxs("h1",{className:"hero-title",children:["Scan, Order & Savor ",p.jsx("br",{}),p.jsx("span",{className:"text-gradient",children:"Zero Wait Gastronomy"})]}),p.jsx("p",{style:{color:"var(--text-muted)",fontSize:"1.05rem",maxWidth:540,marginBottom:24},children:(h==null?void 0:h.tagline)||"Experience seamless table-side QR ordering with live 3D culinary previews, real-time kitchen tracking, and instant digital billing."}),p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:12},children:[p.jsxs("a",{href:"#menu-catalog",className:"btn btn-primary",children:[p.jsx("span",{children:"Explore Live Menu"}),p.jsx(Yv,{size:17})]}),p.jsxs("button",{type:"button",className:"btn btn-outline",onClick:()=>u(!0),children:[p.jsx(ua,{size:17}),p.jsx("span",{children:e?`Switch Table (${e.table_number})`:"Scan Table QR"})]}),s.length>0&&p.jsxs("button",{type:"button",className:"btn btn-ghost",onClick:()=>f(!0),children:[p.jsx(xc,{size:17}),p.jsxs("span",{children:["View Cart (",s.reduce((I,H)=>I+H.quantity,0),")"]})]})]}),p.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:12,marginTop:28,maxWidth:520},children:[{label:"Instant Kitchen Sync",value:"Live SSE"},{label:"Curated Dishes",value:`${x.length||16}+ Items`},{label:"Guest Rating",value:"4.9 ★"}].map(I=>p.jsxs("div",{className:"glass-panel",style:{padding:"12px 14px"},children:[p.jsx("div",{style:{fontWeight:700,fontSize:"1.05rem",color:"var(--accent-amber)"},children:I.value}),p.jsx("div",{style:{fontSize:"0.76rem",color:"var(--text-muted)"},children:I.label})]},I.label))})]}),p.jsx(iC,{tableLabel:e?`Table ${e.table_number}`:"Scan QR"})]})}),p.jsxs("section",{id:"menu-catalog",className:"container page-section",children:[p.jsxs("div",{className:"glass-panel",style:{padding:18,marginBottom:24,display:"flex",flexWrap:"wrap",gap:14,alignItems:"center",justifyContent:"space-between"},children:[p.jsxs("div",{style:{position:"relative",flex:"1 1 280px",maxWidth:420},children:[p.jsx(n0,{size:17,style:{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)",color:"var(--text-muted)"}}),p.jsx("input",{className:"input",style:{paddingLeft:38},placeholder:"Search dishes, ingredients, biryani, truffle...",value:b,onChange:I=>R(I.target.value)})]}),p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:10},children:[p.jsxs("button",{type:"button",className:`btn btn-sm ${k?"btn-success":"btn-outline"}`,onClick:()=>U(I=>!I),children:[p.jsx(VS,{size:15})," Pure Veg"]}),p.jsxs("button",{type:"button",className:`btn btn-sm ${D?"btn-primary":"btn-outline"}`,onClick:()=>O(I=>!I),children:[p.jsx(lf,{size:15})," Chef Spicy"]})]})]}),p.jsxs("div",{style:{display:"flex",gap:10,overflowX:"auto",paddingBottom:12,marginBottom:22},children:[p.jsxs("button",{type:"button",className:`btn btn-sm ${y==="all"?"btn-primary":"btn-ghost"}`,onClick:()=>A("all"),children:["All Dishes (",x.length,")"]}),g.map(I=>p.jsx("button",{type:"button",className:`btn btn-sm ${Number(y)===I.id?"btn-primary":"btn-ghost"}`,onClick:()=>A(I.id),children:I.name},I.id))]}),w?p.jsx("div",{className:"glass-panel",style:{padding:48,textAlign:"center",color:"var(--text-muted)"},children:"Loading Ember & Gold live culinary menu..."}):P.length===0?p.jsx("div",{className:"glass-panel",style:{padding:48,textAlign:"center",color:"var(--text-muted)"},children:"No dishes match your filter. Try clearing search or dietary filters."}):p.jsx("div",{className:"grid-menu",children:P.map(I=>{const H=T(I.id);return p.jsx("div",{className:"card-3d-wrap",children:p.jsxs("article",{className:"card-3d",style:{height:"100%",display:"flex",flexDirection:"column"},children:[p.jsxs("div",{style:{position:"relative",height:196,overflow:"hidden",background:"#140c08"},children:[p.jsx("img",{src:I.image_url,alt:I.name,style:{width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.45s ease"}}),p.jsxs("div",{style:{position:"absolute",top:10,left:10,right:10,display:"flex",justifyContent:"space-between",alignItems:"center"},children:[p.jsx("span",{className:`badge ${I.is_veg?"badge-green":"badge-orange"}`,children:I.is_veg?"● Veg":"▲ Non-Veg"}),p.jsxs("span",{className:"badge badge-gold",children:[p.jsx(Lc,{size:12,fill:"#ffd166"})," ",Number(I.rating||4.8).toFixed(1)]})]}),I.is_featured?p.jsxs("span",{className:"badge badge-gold",style:{position:"absolute",bottom:10,left:10},children:[p.jsx(fg,{size:11})," Chef Signature"]}):null]}),p.jsxs("div",{style:{padding:18,display:"flex",flexDirection:"column",flex:1},children:[p.jsx("div",{style:{fontSize:"0.74rem",color:"var(--accent-gold)",fontWeight:600},children:I.category_name}),p.jsx("h3",{style:{fontSize:"1.18rem",marginTop:3,marginBottom:6},children:I.name}),p.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.86rem",flex:1,marginBottom:14},children:I.description}),p.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14,fontSize:"0.8rem",color:"var(--text-muted)"},children:[p.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[p.jsx(xo,{size:14,color:"#f5b041"})," ",I.prep_time_mins," mins"]}),I.is_spicy?p.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4,color:"#ff8e5c"},children:[p.jsx(lf,{size:14})," Spiced"]}):null]}),p.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10},children:[p.jsx("div",{style:{fontSize:"1.22rem",fontWeight:700,color:"var(--accent-amber)"},children:Dt(I.price)}),H===0?p.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>a(I,1),children:[p.jsx(Dr,{size:16})," Add to Cart"]}):p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[p.jsx("button",{type:"button",className:"btn btn-outline btn-sm",style:{padding:"6px 9px"},onClick:()=>l(I.id,-1),children:p.jsx(e0,{size:14})}),p.jsx("span",{style:{fontWeight:700,minWidth:18,textAlign:"center"},children:H}),p.jsx("button",{type:"button",className:"btn btn-primary btn-sm",style:{padding:"6px 9px"},onClick:()=>l(I.id,1),children:p.jsx(Dr,{size:14})})]})]})]})]})},I.id)})})]})]})}const K0=[{key:"received",label:"Order Received",icon:CS},{key:"preparing",label:"Preparing",icon:Nc},{key:"ready",label:"Ready to Serve",icon:Ir},{key:"completed",label:"Completed",icon:Ir}];function rC(r){if(r==="pending")return 0;const e=K0.findIndex(t=>t.key===r);return e===-1?0:e}function sC({initialOrderNumber:r=""}){const{activeTable:e,trackedOrderNumbers:t,rememberOrderNumber:s,user:a,notify:l}=li(),[u,f]=j.useState([]),[d,h]=j.useState(r),[m,g]=j.useState(!0),[_,x]=j.useState(null),E=j.useCallback(async()=>{g(!0);try{const A=new URLSearchParams;e!=null&&e.id&&A.set("tableId",e.id),t.length&&A.set("orderNumbers",t.join(","));const b=A.toString()?`?${A.toString()}`:"",R=await at(`/orders${b}`);f(R.orders||[])}catch(A){l(A.message||"Unable to load orders","error")}finally{g(!1)}},[e==null?void 0:e.id,t,a==null?void 0:a.id]);j.useEffect(()=>{E()},[E]),j.useEffect(()=>oh((b,R)=>{(b==="order_created"||b==="order_updated"||b==="payment_updated")&&E()}),[E]);const w=async A=>{if(A.preventDefault(),!!d.trim())try{const b=await at(`/orders/${encodeURIComponent(d.trim())}`);s(b.order.order_number),h(""),l(`Tracking order ${b.order.order_number}`,"success")}catch(b){l(b.message||"Order not found","error")}},M=async A=>{try{const b=await at(`/payments/receipt/${A}`);x(b.receipt)}catch(b){l(b.message||"Could not load receipt","error")}},y=async(A,b)=>{try{const R=await at("/payments/checkout",{method:"POST",body:JSON.stringify({order_id:A,payment_method:b})});l("Payment confirmed! Receipt generated.","success"),x(R.receipt),E()}catch(R){l(R.message||"Payment failed","error")}};return p.jsxs("div",{className:"container page-section",children:[p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:16,marginBottom:24},children:[p.jsxs("div",{children:[p.jsx("span",{className:"badge badge-gold",children:"Real-Time SSE Updates"}),p.jsxs("h1",{style:{fontSize:"2.1rem",marginTop:6},children:["Live Order ",p.jsx("span",{className:"text-gradient",children:"Tracking & History"})]})]}),p.jsxs("form",{onSubmit:w,style:{display:"flex",gap:10,flexWrap:"wrap"},children:[p.jsxs("div",{style:{position:"relative"},children:[p.jsx(n0,{size:16,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--text-muted)"}}),p.jsx("input",{className:"input",style:{paddingLeft:36,minWidth:230},placeholder:"Track Order # e.g. ORD-1004",value:d,onChange:A=>h(A.target.value)})]}),p.jsx("button",{type:"submit",className:"btn btn-primary btn-sm",children:"Track Order"}),p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:E,children:[p.jsx(po,{size:15})," Refresh"]})]})]}),m?p.jsx("div",{className:"glass-panel",style:{padding:48,textAlign:"center",color:"var(--text-muted)"},children:"Fetching live kitchen status..."}):u.length===0?p.jsxs("div",{className:"glass-panel",style:{padding:48,textAlign:"center",color:"var(--text-muted)"},children:[p.jsx(xo,{size:40,style:{opacity:.45,marginBottom:10}}),p.jsx("p",{children:"No active or previous orders found for your current table/session."}),p.jsxs("p",{style:{fontSize:"0.88rem",marginTop:4},children:["Try tracking a seeded order like ",p.jsx("strong",{children:"ORD-1004"})," or place a fresh order from the Menu."]})]}):p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:22},children:u.map(A=>{const b=rC(A.status),R=A.status==="rejected"||A.status==="cancelled";return p.jsxs("div",{className:"card-3d",style:{padding:22},children:[p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:12,borderBottom:"1px solid var(--border-soft)",paddingBottom:14},children:[p.jsxs("div",{children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[p.jsxs("h2",{style:{fontSize:"1.3rem"},children:["#",A.order_number]}),p.jsxs("span",{className:"badge badge-gold",children:["Table ",A.table_number]}),p.jsxs("span",{className:`badge ${A.payment_status==="paid"?"badge-green":"badge-orange"}`,children:["Payment: ",A.payment_status]}),p.jsx("span",{className:`badge ${R?"badge-red":"badge-blue"}`,children:A.status.toUpperCase()})]}),p.jsxs("div",{style:{fontSize:"0.82rem",color:"var(--text-muted)",marginTop:4},children:["Guest: ",A.customer_name," • Placed: ",new Date(A.created_at).toLocaleString()]})]}),p.jsxs("div",{style:{textAlign:"right"},children:[p.jsx("div",{style:{fontSize:"1.25rem",fontWeight:700,color:"var(--accent-amber)"},children:Dt(A.total_amount)}),p.jsxs("div",{style:{display:"flex",gap:8,marginTop:8,justifyContent:"flex-end",flexWrap:"wrap"},children:[p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>M(A.id),children:[p.jsx(t0,{size:14})," Digital Receipt"]}),A.payment_status!=="paid"&&!R&&p.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>y(A.id,"upi"),children:[p.jsx(Zv,{size:14})," Pay Now (UPI Test)"]})]})]})]}),R?p.jsxs("div",{style:{marginTop:14,padding:14,borderRadius:12,background:"rgba(231,76,60,0.12)",border:"1px solid rgba(231,76,60,0.35)",display:"flex",alignItems:"center",gap:10},children:[p.jsx(Qv,{size:20,color:"#ff8e83"}),p.jsxs("span",{children:["Order was ",A.status,". ",A.rejection_reason?`Reason: ${A.rejection_reason}`:""]})]}):p.jsx("div",{className:"tracker-steps",children:K0.map((k,U)=>{const D=k.icon,O=A.status==="completed"?!0:U<b,P=A.status!=="completed"&&U===b;return p.jsxs("div",{className:`tracker-step ${O?"done":""} ${P?"active":""}`,children:[p.jsx(D,{size:20,style:{marginBottom:6}}),p.jsx("div",{style:{fontWeight:600,fontSize:"0.86rem"},children:k.label}),p.jsx("div",{style:{fontSize:"0.72rem",opacity:.78},children:O?"Done":P?A.status==="pending"?"Awaiting Kitchen":"In Progress":"Pending"})]},k.key)})}),p.jsx("div",{style:{marginTop:16,display:"flex",flexWrap:"wrap",gap:10},children:(A.items||[]).map(k=>p.jsxs("span",{className:"badge badge-gold",style:{padding:"6px 12px"},children:[k.item_name," ×",k.quantity," (",Dt(k.total_price),")"]},k.id))})]},A.id)})}),p.jsx(fh,{receipt:_,onClose:()=>x(null)})]})}function aC(){const{user:r,notify:e}=li(),[t,s]=j.useState([]),[a,l]=j.useState({total_reviews:0,avg_rating:0,avg_food_rating:0,avg_service_rating:0}),[u,f]=j.useState({customer_name:(r==null?void 0:r.name)||"",rating:5,food_rating:5,service_rating:5,comment:""}),[d,h]=j.useState(!1),m=async()=>{try{const _=await at("/reviews");s(_.reviews||[]),l(_.stats||{})}catch(_){e(_.message||"Failed to load reviews","error")}};j.useEffect(()=>{m()},[]);const g=async _=>{_.preventDefault(),h(!0);try{await at("/reviews",{method:"POST",body:JSON.stringify(u)}),e("Thank you for reviewing Ember & Gold!","success"),f(x=>({...x,comment:"",rating:5,food_rating:5,service_rating:5})),m()}catch(x){e(x.message||"Failed to submit review","error")}finally{h(!1)}};return p.jsxs("div",{className:"container page-section",children:[p.jsxs("div",{style:{marginBottom:24},children:[p.jsx("span",{className:"badge badge-gold",children:"Guest Voices"}),p.jsxs("h1",{style:{fontSize:"2.1rem",marginTop:6},children:["Restaurant ",p.jsx("span",{className:"text-gradient",children:"Reviews & Ratings"})]})]}),p.jsx("div",{className:"grid-stats",style:{marginBottom:28},children:[{label:"Overall Rating",value:`${a.avg_rating||0} ★`},{label:"Food & Taste",value:`${a.avg_food_rating||0} ★`},{label:"QR & Service Speed",value:`${a.avg_service_rating||0} ★`},{label:"Total Verified Reviews",value:a.total_reviews||0}].map(_=>p.jsxs("div",{className:"card-3d",style:{padding:20},children:[p.jsx("div",{style:{color:"var(--text-muted)",fontSize:"0.84rem"},children:_.label}),p.jsx("div",{style:{fontSize:"1.8rem",fontWeight:700,color:"var(--accent-amber)",marginTop:4},children:_.value})]},_.label))}),p.jsxs("div",{className:"grid-2",style:{alignItems:"start"},children:[p.jsxs("form",{className:"glass-panel",style:{padding:24,display:"grid",gap:14},onSubmit:g,children:[p.jsx("h2",{style:{fontSize:"1.4rem"},children:"Share Your Dining Experience"}),p.jsxs("div",{children:[p.jsx("label",{className:"input-label",children:"Your Name"}),p.jsx("input",{className:"input",required:!0,placeholder:"e.g. Ananya Sharma",value:u.customer_name,onChange:_=>f({...u,customer_name:_.target.value})})]}),p.jsx("div",{className:"grid-3",children:[{key:"rating",label:"Overall"},{key:"food_rating",label:"Food"},{key:"service_rating",label:"Service"}].map(({key:_,label:x})=>p.jsxs("div",{children:[p.jsxs("label",{className:"input-label",children:[x," Rating"]}),p.jsx("select",{className:"select",value:u[_],onChange:E=>f({...u,[_]:Number(E.target.value)}),children:[5,4,3,2,1].map(E=>p.jsxs("option",{value:E,children:[E," ★"]},E))})]},_))}),p.jsxs("div",{children:[p.jsx("label",{className:"input-label",children:"Review Comment"}),p.jsx("textarea",{className:"textarea",rows:4,required:!0,placeholder:"Tell us about the dishes, QR ordering flow, and ambience...",value:u.comment,onChange:_=>f({...u,comment:_.target.value})})]}),p.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:d,children:[p.jsx(h1,{size:16}),d?"Submitting...":"Submit Review"]})]}),p.jsx("div",{style:{display:"flex",flexDirection:"column",gap:14},children:t.map(_=>p.jsxs("article",{className:"card-3d",style:{padding:20},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[p.jsx(JS,{size:18,color:"#f5b041"}),p.jsx("strong",{children:_.customer_name})]}),p.jsx("span",{className:"badge badge-gold",children:Array.from({length:_.rating}).map((x,E)=>p.jsx(Lc,{size:12,fill:"#ffd166"},E))})]}),p.jsx("p",{style:{color:"var(--text-cream)",fontSize:"0.94rem"},children:_.comment}),p.jsxs("div",{style:{marginTop:10,fontSize:"0.76rem",color:"var(--text-muted)"},children:["Food: ",_.food_rating,"★ • Service: ",_.service_rating,"★ •"," ",new Date(_.created_at).toLocaleDateString()]})]},_.id))})]})]})}const oC=[{role:"admin",label:"Admin Manager",email:"admin@embergold.com",pass:"Admin@123",redirect:"/admin",icon:uh},{role:"kitchen",label:"Kitchen Chef",email:"kitchen@embergold.com",pass:"Kitchen@123",redirect:"/kitchen",icon:Nc},{role:"waiter",label:"Floor Waiter",email:"waiter@embergold.com",pass:"Waiter@123",redirect:"/waiter",icon:lh},{role:"customer",label:"Guest Diner",email:"customer@embergold.com",pass:"Customer@123",redirect:"/",icon:w1}];function lC(){const{loginSession:r,notify:e}=li(),t=Rc(),[s,a]=j.useState("login"),[l,u]=j.useState({name:"",email:"",password:"",phone:""}),[f,d]=j.useState(!1),h=async g=>{g.preventDefault(),d(!0);try{const _=s==="login"?"/auth/login":"/auth/register",x=s==="login"?{email:l.email,password:l.password}:{name:l.name,email:l.email,password:l.password,phone:l.phone},E=await at(_,{method:"POST",body:JSON.stringify(x)});r(E.token,E.user),e(`Welcome, ${E.user.name} (${E.user.role})`,"success"),E.user.role==="admin"?t("/admin"):E.user.role==="kitchen"?t("/kitchen"):E.user.role==="waiter"?t("/waiter"):t("/")}catch(_){e(_.message||"Authentication failed","error")}finally{d(!1)}},m=async g=>{d(!0);try{const _=await at("/auth/login",{method:"POST",body:JSON.stringify({email:g.email,password:g.pass})});r(_.token,_.user),e(`Signed in as ${g.label}`,"success"),t(g.redirect)}catch(_){e(_.message||"Quick login failed","error")}finally{d(!1)}};return p.jsx("div",{className:"container page-section",style:{maxWidth:960},children:p.jsxs("div",{className:"grid-2",style:{alignItems:"start"},children:[p.jsxs("div",{className:"glass-panel",style:{padding:28},children:[p.jsxs("div",{style:{display:"flex",gap:10,marginBottom:20},children:[p.jsxs("button",{type:"button",className:`btn btn-sm ${s==="login"?"btn-primary":"btn-ghost"}`,onClick:()=>a("login"),children:[p.jsx(Jv,{size:15})," Sign In"]}),p.jsxs("button",{type:"button",className:`btn btn-sm ${s==="register"?"btn-primary":"btn-ghost"}`,onClick:()=>a("register"),children:[p.jsx(M1,{size:15})," Customer Register"]})]}),p.jsx("h1",{style:{fontSize:"1.8rem",marginBottom:6},children:s==="login"?"Portal Sign In":"Create Diner Account"}),p.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.9rem",marginBottom:20},children:"Role-based JWT authentication for Admin, Kitchen, Waiter, and Customers."}),p.jsxs("form",{onSubmit:h,style:{display:"grid",gap:14},children:[s==="register"&&p.jsxs(p.Fragment,{children:[p.jsxs("div",{children:[p.jsx("label",{className:"input-label",children:"Full Name"}),p.jsx("input",{className:"input",required:!0,value:l.name,onChange:g=>u({...l,name:g.target.value}),placeholder:"Vikram Sharma"})]}),p.jsxs("div",{children:[p.jsx("label",{className:"input-label",children:"Phone Number"}),p.jsx("input",{className:"input",value:l.phone,onChange:g=>u({...l,phone:g.target.value}),placeholder:"+91 98765 43210"})]})]}),p.jsxs("div",{children:[p.jsx("label",{className:"input-label",children:"Email Address"}),p.jsx("input",{type:"email",className:"input",required:!0,value:l.email,onChange:g=>u({...l,email:g.target.value}),placeholder:"admin@embergold.com"})]}),p.jsxs("div",{children:[p.jsx("label",{className:"input-label",children:"Password"}),p.jsx("input",{type:"password",className:"input",required:!0,minLength:6,value:l.password,onChange:g=>u({...l,password:g.target.value}),placeholder:"••••••••"})]}),p.jsx("button",{type:"submit",className:"btn btn-primary",disabled:f,children:f?"Authenticating...":s==="login"?"Sign In":"Create Account"})]})]}),p.jsxs("div",{className:"glass-panel",style:{padding:28},children:[p.jsx("span",{className:"badge badge-gold",children:"Instant Role Switcher"}),p.jsx("h2",{style:{fontSize:"1.5rem",marginTop:8,marginBottom:8},children:"Demo Staff & Diner Access"}),p.jsx("p",{style:{color:"var(--text-muted)",fontSize:"0.88rem",marginBottom:18},children:"Click any role below to authenticate with real JWT credentials and explore its live dashboard."}),p.jsx("div",{style:{display:"grid",gap:12},children:oC.map(g=>{const _=g.icon;return p.jsxs("button",{type:"button",className:"card-3d",style:{padding:14,display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer",textAlign:"left",color:"var(--text-cream)"},onClick:()=>m(g),disabled:f,children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[p.jsx("div",{className:"brand-icon-3d",style:{width:38,height:38},children:p.jsx(_,{size:18})}),p.jsxs("div",{children:[p.jsx("div",{style:{fontWeight:700},children:g.label}),p.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:[g.email," • ",g.pass]})]})]}),p.jsx("span",{className:"badge badge-orange",children:"Login →"})]},g.role)})})]})]})})}function cC(){const{user:r,notify:e}=li(),[t,s]=j.useState([]),[a,l]=j.useState("active"),[u,f]=j.useState(!0),d=r&&["kitchen","admin"].includes(r.role),h=j.useCallback(async()=>{if(d){f(!0);try{const x=await at("/orders");s(x.orders||[])}catch(x){e(x.message||"Failed to load kitchen orders","error")}finally{f(!1)}}},[d]);j.useEffect(()=>{h()},[h]),j.useEffect(()=>d?oh((E,w)=>{E==="order_created"?(e(`New Order #${w.order_number} for Table ${w.table_number}!`,"success"),h()):(E==="order_updated"||E==="payment_updated")&&h()}):void 0,[d,h]);const m=async(x,E,w=null)=>{try{await at(`/orders/${x}/status`,{method:"PATCH",body:JSON.stringify({status:E,rejection_reason:w})}),e(`Order updated to ${E.toUpperCase()}`,"success"),h()}catch(M){e(M.message||"Failed to update status","error")}};if(!d)return p.jsx("div",{className:"container page-section",style:{maxWidth:560,textAlign:"center"},children:p.jsxs("div",{className:"glass-panel",style:{padding:36},children:[p.jsx(ch,{size:44,color:"#ffd166",style:{marginBottom:12}}),p.jsx("h1",{style:{fontSize:"1.8rem"},children:"Kitchen Display System"}),p.jsxs("p",{style:{color:"var(--text-muted)",margin:"10px 0 20px"},children:["Sign in with a ",p.jsx("strong",{children:"Kitchen"})," or ",p.jsx("strong",{children:"Admin"})," account to manage live culinary orders."]}),p.jsx(fs,{to:"/login",className:"btn btn-primary",children:"Sign In to Kitchen Portal"})]})});const g={pending:t.filter(x=>x.status==="pending").length,received:t.filter(x=>x.status==="received").length,preparing:t.filter(x=>x.status==="preparing").length,ready:t.filter(x=>x.status==="ready").length},_=t.filter(x=>a==="active"?["pending","received","preparing","ready"].includes(x.status):a==="all"?!0:x.status===a);return p.jsxs("div",{className:"container page-section",children:[p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:16,marginBottom:24},children:[p.jsxs("div",{children:[p.jsxs("span",{className:"badge badge-orange",children:[p.jsx(AS,{size:13})," Live Kitchen Display (SSE)"]}),p.jsxs("h1",{style:{fontSize:"2.1rem",marginTop:6},children:["Kitchen ",p.jsx("span",{className:"text-gradient",children:"Order Queue"})]})]}),p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:h,children:[p.jsx(po,{size:15})," Sync Orders"]})]}),p.jsx("div",{className:"grid-stats",style:{marginBottom:22},children:[{label:"New Pending",val:g.pending,badge:"badge-orange"},{label:"Order Received",val:g.received,badge:"badge-blue"},{label:"Preparing Now",val:g.preparing,badge:"badge-gold"},{label:"Ready to Serve",val:g.ready,badge:"badge-green"}].map(x=>p.jsxs("div",{className:"card-3d",style:{padding:18},children:[p.jsx("div",{style:{color:"var(--text-muted)",fontSize:"0.84rem"},children:x.label}),p.jsx("div",{style:{fontSize:"1.9rem",fontWeight:700,color:"var(--accent-amber)",marginTop:4},children:x.val})]},x.label))}),p.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:22},children:[["active","Active Queue"],["pending",`Pending (${g.pending})`],["received",`Received (${g.received})`],["preparing",`Preparing (${g.preparing})`],["ready",`Ready (${g.ready})`],["completed","Completed"],["all","All Orders"]].map(([x,E])=>p.jsx("button",{type:"button",className:`btn btn-sm ${a===x?"btn-primary":"btn-ghost"}`,onClick:()=>l(x),children:E},x))}),u?p.jsx("div",{className:"glass-panel",style:{padding:48,textAlign:"center",color:"var(--text-muted)"},children:"Loading live kitchen tickets..."}):_.length===0?p.jsxs("div",{className:"glass-panel",style:{padding:48,textAlign:"center",color:"var(--text-muted)"},children:[p.jsx(Nc,{size:42,style:{opacity:.45,marginBottom:10}}),p.jsx("p",{children:"No orders in this queue right now."})]}):p.jsx("div",{className:"grid-menu",children:_.map(x=>p.jsxs("article",{className:"card-3d",style:{padding:20,display:"flex",flexDirection:"column"},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8},children:[p.jsxs("div",{children:[p.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[p.jsxs("span",{className:"badge badge-gold",children:["Table ",x.table_number]}),p.jsxs("span",{style:{fontWeight:700,fontSize:"1.05rem"},children:["#",x.order_number]})]}),p.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)",marginTop:4},children:[x.zone," • ",x.customer_name]})]}),p.jsx("span",{className:`badge ${x.status==="pending"?"badge-orange":x.status==="preparing"?"badge-gold":x.status==="ready"||x.status==="completed"?"badge-green":x.status==="rejected"?"badge-red":"badge-blue"}`,children:x.status})]}),p.jsxs("div",{style:{margin:"14px 0",padding:"12px 0",borderTop:"1px solid var(--border-soft)",borderBottom:"1px solid var(--border-soft)",display:"flex",flexDirection:"column",gap:8,flex:1},children:[(x.items||[]).map(E=>p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.92rem"},children:[p.jsxs("span",{children:[p.jsxs("strong",{style:{color:"var(--accent-amber)",marginRight:6},children:[E.quantity,"×"]}),E.item_name]}),p.jsx("span",{style:{color:"var(--text-muted)"},children:Dt(E.total_price)})]},E.id)),x.special_notes&&p.jsxs("div",{style:{marginTop:6,padding:"8px 10px",borderRadius:8,background:"rgba(255, 107, 26, 0.12)",fontSize:"0.82rem",color:"#ffb991"},children:["Note: ",x.special_notes]})]}),p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.8rem",color:"var(--text-muted)",marginBottom:12},children:[p.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:4},children:[p.jsx(xo,{size:13})," ",new Date(x.created_at).toLocaleTimeString()]}),p.jsx("strong",{children:Dt(x.total_amount)})]}),p.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[x.status==="pending"&&p.jsxs(p.Fragment,{children:[p.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",style:{flex:1},onClick:()=>m(x.id,"received"),children:[p.jsx(Ir,{size:15})," Accept"]}),p.jsxs("button",{type:"button",className:"btn btn-danger btn-sm",onClick:()=>m(x.id,"rejected","Kitchen capacity / unavailable"),children:[p.jsx(Qv,{size:15})," Reject"]})]}),x.status==="received"&&p.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",style:{flex:1},onClick:()=>m(x.id,"preparing"),children:[p.jsx(lf,{size:15})," Start Preparing"]}),x.status==="preparing"&&p.jsxs("button",{type:"button",className:"btn btn-success btn-sm",style:{flex:1},onClick:()=>m(x.id,"ready"),children:[p.jsx(Ir,{size:15})," Mark Ready"]}),x.status==="ready"&&p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",style:{flex:1},onClick:()=>m(x.id,"completed"),children:[p.jsx(Ir,{size:15})," Mark Completed"]})]})]},x.id))})]})}function uC(){const{user:r,notify:e}=li(),[t,s]=j.useState([]),[a,l]=j.useState([]),[u,f]=j.useState([]),[d,h]=j.useState(null),[m,g]=j.useState([]),[_,x]=j.useState(""),[E,w]=j.useState(!0),M=r&&["waiter","admin"].includes(r.role),y=j.useCallback(async()=>{if(M){w(!0);try{const[D,O,P]=await Promise.all([at("/tables"),at("/orders?status=pending,received,preparing,ready"),at("/menu")]);s(D.tables||[]),l(O.orders||[]),f(P.items||[])}catch(D){e(D.message||"Failed to load waiter floor data","error")}finally{w(!1)}}},[M]);j.useEffect(()=>{y()},[y]),j.useEffect(()=>M?oh(()=>{y()}):void 0,[M,y]);const A=async(D,O)=>{try{await at(`/tables/${D}`,{method:"PUT",body:JSON.stringify({status:O})}),e(`Table status set to ${O}`,"success"),y()}catch(P){e(P.message||"Failed to update table status","error")}},b=async D=>{try{await at(`/orders/${D}/status`,{method:"PATCH",body:JSON.stringify({status:"completed"})}),e("Order marked served & completed","success"),y()}catch(O){e(O.message||"Failed to complete order","error")}},R=async D=>{try{await at(`/payments/${D}/status`,{method:"PATCH",body:JSON.stringify({status:"paid"})}),e("Payment confirmed as PAID","success"),y()}catch(O){e(O.message||"Failed to update payment","error")}},k=D=>{g(O=>{const P=O.findIndex(T=>T.id===D.id);if(P>-1){const T=[...O];return T[P]={...T[P],quantity:T[P].quantity+1},T}return[...O,{...D,quantity:1}]})},U=async D=>{if(D.preventDefault(),!(!d||m.length===0))try{await at("/orders",{method:"POST",body:JSON.stringify({table_id:d.id,customer_name:`Table ${d.table_number} (Waiter Assisted)`,special_notes:_,payment_method:"cash",items:m.map(O=>({food_item_id:O.id,quantity:O.quantity}))})}),e(`Assisted order placed for Table ${d.table_number}`,"success"),h(null),g([]),x(""),y()}catch(O){e(O.message||"Could not place assisted order","error")}};return M?p.jsxs("div",{className:"container page-section",children:[p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:16,marginBottom:24},children:[p.jsxs("div",{children:[p.jsxs("span",{className:"badge badge-gold",children:[p.jsx(lh,{size:13})," Floor & Table Management"]}),p.jsxs("h1",{style:{fontSize:"2.1rem",marginTop:6},children:["Waiter ",p.jsx("span",{className:"text-gradient",children:"Service Dashboard"})]})]}),p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:y,children:[p.jsx(po,{size:15})," Refresh Floor"]})]}),p.jsx("h2",{style:{fontSize:"1.35rem",marginBottom:14},children:"Restaurant Tables & Availability"}),E?p.jsx("div",{className:"glass-panel",style:{padding:32,textAlign:"center",color:"var(--text-muted)"},children:"Loading floor map..."}):p.jsx("div",{className:"grid-stats",style:{marginBottom:32},children:t.map(D=>p.jsxs("div",{className:"card-3d",style:{padding:18},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[p.jsxs("strong",{style:{fontSize:"1.25rem",color:"var(--accent-amber)"},children:["Table ",D.table_number]}),p.jsx("span",{className:`badge ${D.status==="available"?"badge-green":D.status==="occupied"?"badge-orange":D.status==="reserved"?"badge-blue":"badge-gold"}`,children:D.status})]}),p.jsxs("div",{style:{fontSize:"0.82rem",color:"var(--text-muted)",marginBottom:12},children:[D.zone," • ",p.jsx(dh,{size:12,style:{verticalAlign:"middle"}})," ",D.capacity," seats",p.jsx("br",{}),"Active Orders: ",p.jsx("strong",{children:D.active_orders_count||0})]}),p.jsx("label",{className:"input-label",children:"Update Table Status"}),p.jsxs("select",{className:"select",value:D.status,onChange:O=>A(D.id,O.target.value),style:{marginBottom:10},children:[p.jsx("option",{value:"available",children:"Available"}),p.jsx("option",{value:"occupied",children:"Occupied"}),p.jsx("option",{value:"reserved",children:"Reserved"}),p.jsx("option",{value:"cleaning",children:"Cleaning"})]}),p.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",style:{width:"100%"},onClick:()=>{h(D),g([])},children:[p.jsx(Dr,{size:15})," Assist Customer Order"]})]},D.id))}),p.jsxs("h2",{style:{fontSize:"1.35rem",marginBottom:14},children:["Active Customer Orders (",a.length,")"]}),p.jsx("div",{className:"glass-panel table-wrap",style:{padding:16},children:p.jsxs("table",{className:"data-table",children:[p.jsx("thead",{children:p.jsxs("tr",{children:[p.jsx("th",{children:"Order #"}),p.jsx("th",{children:"Table"}),p.jsx("th",{children:"Items"}),p.jsx("th",{children:"Kitchen Status"}),p.jsx("th",{children:"Payment"}),p.jsx("th",{children:"Total"}),p.jsx("th",{children:"Waiter Actions"})]})}),p.jsxs("tbody",{children:[a.map(D=>p.jsxs("tr",{children:[p.jsx("td",{children:p.jsx("strong",{children:D.order_number})}),p.jsx("td",{children:p.jsxs("span",{className:"badge badge-gold",children:[D.table_number," (",D.zone,")"]})}),p.jsx("td",{children:(D.items||[]).map(O=>`${O.item_name} ×${O.quantity}`).join(", ")}),p.jsx("td",{children:p.jsx("span",{className:`badge ${D.status==="ready"?"badge-green":"badge-orange"}`,children:D.status})}),p.jsx("td",{children:p.jsx("span",{className:`badge ${D.payment_status==="paid"?"badge-green":"badge-red"}`,children:D.payment_status})}),p.jsx("td",{children:Dt(D.total_amount)}),p.jsx("td",{children:p.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[D.status==="ready"&&p.jsxs("button",{type:"button",className:"btn btn-success btn-sm",onClick:()=>b(D.id),children:[p.jsx(Ir,{size:14})," Served"]}),D.payment_status!=="paid"&&p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>R(D.id),children:[p.jsx(Kv,{size:14})," Confirm Paid"]})]})})]},D.id)),a.length===0&&p.jsx("tr",{children:p.jsx("td",{colSpan:7,style:{textAlign:"center",color:"var(--text-muted)",padding:24},children:"No active orders pending service."})})]})]})}),d&&p.jsx("div",{className:"modal-backdrop",onClick:()=>h(null),children:p.jsxs("div",{className:"modal-box",onClick:D=>D.stopPropagation(),style:{maxWidth:680},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14},children:[p.jsxs("h2",{style:{fontSize:"1.4rem"},children:["Assist Order — ",p.jsxs("span",{className:"text-gradient",children:["Table ",d.table_number]})]}),p.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:()=>h(null),children:p.jsx(ya,{size:18})})]}),p.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(190px, 1fr))",gap:10,maxHeight:260,overflowY:"auto",marginBottom:16},children:u.map(D=>p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",style:{justifyContent:"space-between",textAlign:"left"},onClick:()=>k(D),children:[p.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis"},children:D.name}),p.jsx("span",{children:Dt(D.price)})]},D.id))}),p.jsxs("form",{onSubmit:U,style:{display:"grid",gap:12},children:[p.jsxs("div",{className:"glass-panel",style:{padding:12},children:[p.jsx("div",{style:{fontWeight:600,marginBottom:6},children:"Selected Items:"}),m.length===0?p.jsx("div",{style:{color:"var(--text-muted)",fontSize:"0.86rem"},children:"Tap dishes above to add them."}):m.map(D=>p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.9rem"},children:[p.jsxs("span",{children:[D.name," ×",D.quantity]}),p.jsx("span",{children:Dt(D.price*D.quantity)})]},D.id))]}),p.jsx("input",{className:"input",placeholder:"Guest request / chef notes...",value:_,onChange:D=>x(D.target.value)}),p.jsx("button",{type:"submit",className:"btn btn-primary",disabled:m.length===0,children:"Send Assisted Order to Kitchen"})]})]})})]}):p.jsx("div",{className:"container page-section",style:{maxWidth:560,textAlign:"center"},children:p.jsxs("div",{className:"glass-panel",style:{padding:36},children:[p.jsx(ch,{size:44,color:"#ffd166",style:{marginBottom:12}}),p.jsx("h1",{style:{fontSize:"1.8rem"},children:"Waiter Floor Portal"}),p.jsxs("p",{style:{color:"var(--text-muted)",margin:"10px 0 20px"},children:["Sign in with a ",p.jsx("strong",{children:"Waiter"})," or ",p.jsx("strong",{children:"Admin"})," account to manage floor tables and assist guests."]}),p.jsx(fs,{to:"/login",className:"btn btn-primary",children:"Sign In to Waiter Portal"})]})})}function dC(){const{user:r,notify:e}=li(),[t,s]=j.useState("analytics"),[a,l]=j.useState(null),[u,f]=j.useState("daily"),[d,h]=j.useState([]),[m,g]=j.useState([]),[_,x]=j.useState([]),[E,w]=j.useState([]),[M,y]=j.useState([]),[A,b]=j.useState([]),[R,k]=j.useState([]),[U,D]=j.useState(null),[O,P]=j.useState({name:"",description:"",display_order:1}),[T,I]=j.useState({id:null,name:"",category_id:"",price:"",description:"",image_url:"/images/dishes/paneer-tikka.svg",prep_time_mins:15,is_veg:!0,is_spicy:!1,is_featured:!1}),[H,X]=j.useState({table_number:"",capacity:4,zone:"Main Dining"}),[ie,Y]=j.useState({name:"",email:"",password:"",role:"kitchen",phone:""}),ee=r&&r.role==="admin",oe=j.useCallback(async()=>{var q;if(ee)try{const[Re,wt,G,Zt,ot,ht,Ke,Nt]=await Promise.all([at("/admin/analytics"),at(`/admin/reports?period=${u}`),at("/menu/categories"),at("/menu/items"),at("/tables"),at("/orders"),at("/admin/staff"),at("/reviews")]);l(Re),h(wt.rows||[]),g(G.categories||[]),x(Zt.items||[]),w(ot.tables||[]),y(ht.orders||[]),b(Ke.staff||[]),k(Nt.reviews||[]),!T.category_id&&((q=G.categories)!=null&&q.length)&&I(Xe=>({...Xe,category_id:G.categories[0].id}))}catch(Re){e(Re.message||"Failed to load admin data","error")}},[ee,u]);if(j.useEffect(()=>{oe()},[oe]),!ee)return p.jsx("div",{className:"container page-section",style:{maxWidth:560,textAlign:"center"},children:p.jsxs("div",{className:"glass-panel",style:{padding:36},children:[p.jsx(ch,{size:44,color:"#ffd166",style:{marginBottom:12}}),p.jsx("h1",{style:{fontSize:"1.8rem"},children:"Admin Command Center"}),p.jsxs("p",{style:{color:"var(--text-muted)",margin:"10px 0 20px"},children:["Sign in with an ",p.jsx("strong",{children:"Admin"})," account to access revenue analytics, menu CRUD, QR generation, and staff management."]}),p.jsx(fs,{to:"/login",className:"btn btn-primary",children:"Sign In as Admin"})]})});const V=async q=>{q.preventDefault();try{await at("/menu/categories",{method:"POST",body:JSON.stringify(O)}),P({name:"",description:"",display_order:1}),e("Category added","success"),oe()}catch(Re){e(Re.message,"error")}},he=async q=>{try{await at(`/menu/categories/${q}`,{method:"DELETE"}),e("Category deleted","success"),oe()}catch(Re){e(Re.message,"error")}},de=async q=>{var Re;q.preventDefault();try{T.id?(await at(`/menu/items/${T.id}`,{method:"PUT",body:JSON.stringify(T)}),e("Food item updated","success")):(await at("/menu/items",{method:"POST",body:JSON.stringify(T)}),e("Food item added","success")),I({id:null,name:"",category_id:((Re=m[0])==null?void 0:Re.id)||"",price:"",description:"",image_url:"/images/dishes/paneer-tikka.svg",prep_time_mins:15,is_veg:!0,is_spicy:!1,is_featured:!1}),oe()}catch(wt){e(wt.message,"error")}},B=async q=>{try{const Re=await at(`/menu/items/${q}`,{method:"DELETE"});e(Re.message||"Item removed","success"),oe()}catch(Re){e(Re.message,"error")}},ce=async q=>{try{await at(`/menu/items/${q.id}`,{method:"PUT",body:JSON.stringify({is_available:!q.is_available})}),oe()}catch(Re){e(Re.message,"error")}},De=async q=>{q.preventDefault();try{await at("/tables",{method:"POST",body:JSON.stringify(H)}),X({table_number:"",capacity:4,zone:"Main Dining"}),e("Table & unique QR code created!","success"),oe()}catch(Re){e(Re.message,"error")}},se=async q=>{try{await at(`/tables/${q}/qr/regenerate`,{method:"POST"}),e("New QR code generated for table","success"),oe()}catch(Re){e(Re.message,"error")}},ge=async q=>{try{await at(`/tables/${q}`,{method:"DELETE"}),e("Table deleted","success"),oe()}catch(Re){e(Re.message,"error")}},pe=async q=>{q.preventDefault();try{await at("/admin/staff",{method:"POST",body:JSON.stringify(ie)}),Y({name:"",email:"",password:"",role:"kitchen",phone:""}),e("Staff account created","success"),oe()}catch(Re){e(Re.message,"error")}},me=async q=>{try{await at(`/admin/staff/${q.id}`,{method:"PATCH",body:JSON.stringify({is_active:!q.is_active})}),oe()}catch(Re){e(Re.message,"error")}},Ce=async q=>{try{await at(`/admin/staff/${q}`,{method:"DELETE"}),e("Staff account deleted","success"),oe()}catch(Re){e(Re.message,"error")}},Ie=()=>{const Re=[["Period","Orders","Subtotal","Tax","Revenue","Paid Orders"].join(","),...d.map(ot=>[ot.period_label,ot.total_orders,ot.subtotal_sum,ot.tax_sum,ot.revenue_sum,ot.paid_orders].join(","))],wt=new Blob([Re.join(`
`)],{type:"text/csv;charset=utf-8;"}),G=URL.createObjectURL(wt),Zt=document.createElement("a");Zt.href=G,Zt.download=`ember-gold-${u}-sales-report.csv`,Zt.click(),URL.revokeObjectURL(G)},Ze=Math.max(...((a==null?void 0:a.dailySales)||[]).map(q=>Number(q.revenue||0)),1);return p.jsxs("div",{className:"container page-section",children:[p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:16,marginBottom:22},children:[p.jsxs("div",{children:[p.jsx("span",{className:"badge badge-gold",children:"Enterprise Restaurant Control"}),p.jsxs("h1",{style:{fontSize:"2.1rem",marginTop:6},children:["Admin ",p.jsx("span",{className:"text-gradient",children:"Analytics & Management"})]})]}),p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:oe,children:[p.jsx(po,{size:15})," Refresh Metrics"]})]}),p.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:24},children:[["analytics","Analytics & Reports",NS],["menu","Menu & Categories",A1],["tables","Tables & QR Codes",ua],["orders","Orders & Billing",FS],["staff","Staff & Reviews",dh]].map(([q,Re,wt])=>p.jsxs("button",{type:"button",className:`btn btn-sm ${t===q?"btn-primary":"btn-ghost"}`,onClick:()=>s(q),children:[p.jsx(wt,{size:15})," ",Re]},q))}),t==="analytics"&&a&&p.jsxs("div",{style:{display:"grid",gap:22},children:[p.jsx("div",{className:"grid-stats",children:[{label:"Total Revenue",val:Dt(a.summary.total_revenue)},{label:"Collected Payments",val:Dt(a.summary.collected_revenue)},{label:"Total Orders",val:a.summary.total_orders},{label:"Total Customers",val:a.summary.total_customers},{label:"Occupied Tables",val:`${a.summary.occupied_tables} / ${a.summary.total_tables}`},{label:"Average Rating",val:`${a.summary.avg_rating} ★`}].map(q=>p.jsxs("div",{className:"card-3d",style:{padding:18},children:[p.jsx("div",{style:{fontSize:"0.82rem",color:"var(--text-muted)"},children:q.label}),p.jsx("div",{style:{fontSize:"1.65rem",fontWeight:700,color:"var(--accent-amber)",marginTop:4},children:q.val})]},q.label))}),p.jsxs("div",{className:"grid-2",children:[p.jsxs("div",{className:"glass-panel",style:{padding:22},children:[p.jsx("h2",{style:{fontSize:"1.3rem",marginBottom:16},children:"Daily Revenue Trend"}),p.jsx("div",{style:{display:"flex",alignItems:"flex-end",gap:12,height:210,paddingTop:18},children:(a.dailySales||[]).map(q=>{const Re=Math.max(12,Math.round(Number(q.revenue)/Ze*100));return p.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",height:"100%"},children:[p.jsxs("div",{style:{fontSize:"0.72rem",color:"var(--accent-amber)",marginBottom:6},children:["₹",Math.round(q.revenue)]}),p.jsx("div",{style:{flex:1,width:"100%",display:"flex",alignItems:"flex-end"},children:p.jsx("div",{style:{width:"100%",height:`${Re}%`,borderRadius:"8px 8px 4px 4px",background:"linear-gradient(180deg, #ffd166 0%, #ff6b1a 100%)",boxShadow:"0 6px 16px rgba(255,107,26,0.28)"}})}),p.jsx("div",{style:{fontSize:"0.72rem",color:"var(--text-muted)",marginTop:8},children:String(q.sale_date).slice(5)})]},q.sale_date)})})]}),p.jsxs("div",{className:"glass-panel",style:{padding:22},children:[p.jsx("h2",{style:{fontSize:"1.3rem",marginBottom:14},children:"Top Performing Dishes"}),p.jsx("div",{style:{display:"grid",gap:10},children:(a.topDishes||[]).map(q=>p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",padding:"10px 12px",borderRadius:10,background:"rgba(255,255,255,0.03)"},children:[p.jsxs("div",{children:[p.jsx("div",{style:{fontWeight:600},children:q.item_name}),p.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:[q.total_qty," orders sold"]})]}),p.jsx("strong",{style:{color:"var(--accent-amber)"},children:Dt(q.total_sales)})]},q.item_name))})]})]}),p.jsxs("div",{className:"glass-panel table-wrap",style:{padding:22},children:[p.jsxs("div",{style:{display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:12,marginBottom:14},children:[p.jsxs("h2",{style:{fontSize:"1.35rem"},children:["Sales Report (",u.toUpperCase(),")"]}),p.jsxs("div",{style:{display:"flex",gap:8},children:[p.jsx("button",{type:"button",className:`btn btn-sm ${u==="daily"?"btn-primary":"btn-ghost"}`,onClick:()=>f("daily"),children:"Daily"}),p.jsx("button",{type:"button",className:`btn btn-sm ${u==="monthly"?"btn-primary":"btn-ghost"}`,onClick:()=>f("monthly"),children:"Monthly"}),p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:Ie,children:[p.jsx(dg,{size:14})," Export CSV"]})]})]}),p.jsxs("table",{className:"data-table",children:[p.jsx("thead",{children:p.jsxs("tr",{children:[p.jsx("th",{children:"Period"}),p.jsx("th",{children:"Total Orders"}),p.jsx("th",{children:"Paid Orders"}),p.jsx("th",{children:"Subtotal"}),p.jsx("th",{children:"GST (5%)"}),p.jsx("th",{children:"Total Revenue"})]})}),p.jsx("tbody",{children:d.map(q=>p.jsxs("tr",{children:[p.jsx("td",{children:p.jsx("strong",{children:q.period_label})}),p.jsx("td",{children:q.total_orders}),p.jsx("td",{children:q.paid_orders}),p.jsx("td",{children:Dt(q.subtotal_sum)}),p.jsx("td",{children:Dt(q.tax_sum)}),p.jsx("td",{style:{color:"var(--accent-amber)",fontWeight:700},children:Dt(q.revenue_sum)})]},q.period_label))})]})]})]}),t==="menu"&&p.jsxs("div",{style:{display:"grid",gap:24},children:[p.jsxs("div",{className:"grid-2",style:{alignItems:"start"},children:[p.jsxs("div",{className:"glass-panel",style:{padding:22},children:[p.jsx("h2",{style:{fontSize:"1.35rem",marginBottom:14},children:"Food Categories"}),p.jsxs("form",{onSubmit:V,style:{display:"grid",gap:10,marginBottom:18},children:[p.jsx("input",{className:"input",placeholder:"New category name",required:!0,value:O.name,onChange:q=>P({...O,name:q.target.value})}),p.jsx("input",{className:"input",placeholder:"Description",value:O.description,onChange:q=>P({...O,description:q.target.value})}),p.jsxs("button",{type:"submit",className:"btn btn-primary btn-sm",children:[p.jsx(Dr,{size:15})," Add Category"]})]}),p.jsx("div",{style:{display:"grid",gap:8},children:m.map(q=>p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 12px",borderRadius:10,background:"rgba(255,255,255,0.03)"},children:[p.jsxs("div",{children:[p.jsx("strong",{children:q.name}),p.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:[q.item_count||0," dishes"]})]}),p.jsx("button",{type:"button",className:"btn btn-danger btn-sm",onClick:()=>he(q.id),children:p.jsx(co,{size:14})})]},q.id))})]}),p.jsxs("div",{className:"glass-panel",style:{padding:22},children:[p.jsx("h2",{style:{fontSize:"1.35rem",marginBottom:14},children:T.id?"Edit Food Item":"Add New Food Item"}),p.jsxs("form",{onSubmit:de,style:{display:"grid",gap:10},children:[p.jsx("input",{className:"input",placeholder:"Dish name",required:!0,value:T.name,onChange:q=>I({...T,name:q.target.value})}),p.jsxs("div",{className:"grid-2",style:{gap:10},children:[p.jsx("select",{className:"select",value:T.category_id,onChange:q=>I({...T,category_id:q.target.value}),required:!0,children:m.map(q=>p.jsx("option",{value:q.id,children:q.name},q.id))}),p.jsx("input",{type:"number",className:"input",placeholder:"Price (INR)",required:!0,min:"1",value:T.price,onChange:q=>I({...T,price:q.target.value})})]}),p.jsx("textarea",{className:"textarea",rows:2,placeholder:"Dish description",value:T.description,onChange:q=>I({...T,description:q.target.value})}),p.jsx("input",{className:"input",placeholder:"Image URL e.g. /images/dishes/paneer-tikka.svg",value:T.image_url,onChange:q=>I({...T,image_url:q.target.value})}),p.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",fontSize:"0.88rem"},children:[p.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6},children:[p.jsx("input",{type:"checkbox",checked:!!T.is_veg,onChange:q=>I({...T,is_veg:q.target.checked})}),"Vegetarian"]}),p.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6},children:[p.jsx("input",{type:"checkbox",checked:!!T.is_spicy,onChange:q=>I({...T,is_spicy:q.target.checked})}),"Spicy"]}),p.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6},children:[p.jsx("input",{type:"checkbox",checked:!!T.is_featured,onChange:q=>I({...T,is_featured:q.target.checked})}),"Featured"]})]}),p.jsxs("div",{style:{display:"flex",gap:8},children:[p.jsxs("button",{type:"submit",className:"btn btn-primary btn-sm",style:{flex:1},children:[p.jsx(Dr,{size:15})," ",T.id?"Update Dish":"Create Dish"]}),T.id&&p.jsx("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:()=>{var q;return I({id:null,name:"",category_id:((q=m[0])==null?void 0:q.id)||"",price:"",description:"",image_url:"/images/dishes/paneer-tikka.svg",prep_time_mins:15,is_veg:!0,is_spicy:!1,is_featured:!1})},children:"Cancel"})]})]})]})]}),p.jsxs("div",{className:"glass-panel table-wrap",style:{padding:20},children:[p.jsxs("h2",{style:{fontSize:"1.35rem",marginBottom:14},children:["All Menu Dishes (",_.length,")"]}),p.jsxs("table",{className:"data-table",children:[p.jsx("thead",{children:p.jsxs("tr",{children:[p.jsx("th",{children:"Dish"}),p.jsx("th",{children:"Category"}),p.jsx("th",{children:"Price"}),p.jsx("th",{children:"Status"}),p.jsx("th",{children:"Actions"})]})}),p.jsx("tbody",{children:_.map(q=>p.jsxs("tr",{children:[p.jsx("td",{children:p.jsx("strong",{children:q.name})}),p.jsx("td",{children:q.category_name}),p.jsx("td",{children:Dt(q.price)}),p.jsx("td",{children:p.jsx("button",{type:"button",className:`badge ${q.is_available?"badge-green":"badge-red"}`,style:{cursor:"pointer",border:"none"},onClick:()=>ce(q),children:q.is_available?"Available":"Unavailable"})}),p.jsx("td",{children:p.jsxs("div",{style:{display:"flex",gap:8},children:[p.jsx("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>I({id:q.id,name:q.name,category_id:q.category_id,price:q.price,description:q.description||"",image_url:q.image_url||"",prep_time_mins:q.prep_time_mins,is_veg:!!q.is_veg,is_spicy:!!q.is_spicy,is_featured:!!q.is_featured}),children:p.jsx(n1,{size:14})}),p.jsx("button",{type:"button",className:"btn btn-danger btn-sm",onClick:()=>B(q.id),children:p.jsx(co,{size:14})})]})})]},q.id))})]})]})]}),t==="tables"&&p.jsxs("div",{style:{display:"grid",gap:22},children:[p.jsxs("form",{onSubmit:De,className:"glass-panel",style:{padding:20,display:"flex",flexWrap:"wrap",gap:12,alignItems:"flex-end"},children:[p.jsxs("div",{style:{flex:"1 1 150px"},children:[p.jsx("label",{className:"input-label",children:"Table Number"}),p.jsx("input",{className:"input",placeholder:"e.g. T09",required:!0,value:H.table_number,onChange:q=>X({...H,table_number:q.target.value})})]}),p.jsxs("div",{style:{flex:"1 1 140px"},children:[p.jsx("label",{className:"input-label",children:"Capacity"}),p.jsx("input",{type:"number",className:"input",min:"1",max:"20",value:H.capacity,onChange:q=>X({...H,capacity:Number(q.target.value)})})]}),p.jsxs("div",{style:{flex:"1 1 180px"},children:[p.jsx("label",{className:"input-label",children:"Dining Zone"}),p.jsx("input",{className:"input",value:H.zone,onChange:q=>X({...H,zone:q.target.value})})]}),p.jsxs("button",{type:"submit",className:"btn btn-primary",children:[p.jsx(Dr,{size:16})," Add Table & Generate QR"]})]}),p.jsx("div",{className:"grid-menu",children:E.map(q=>p.jsxs("div",{className:"card-3d",style:{padding:18,textAlign:"center"},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[p.jsxs("strong",{style:{fontSize:"1.15rem",color:"var(--accent-amber)"},children:["Table ",q.table_number]}),p.jsx("span",{className:"badge badge-gold",children:q.zone})]}),q.qr_image_data&&p.jsx("img",{src:q.qr_image_data,alt:`QR ${q.table_number}`,style:{width:165,borderRadius:12,margin:"8px auto",display:"block"}}),p.jsxs("div",{style:{fontSize:"0.76rem",color:"var(--text-muted)",wordBreak:"break-all"},children:["Token: ",p.jsx("strong",{children:q.qr_token})," • Scans: ",q.scans_count||0]}),p.jsxs("div",{style:{display:"flex",gap:8,marginTop:12,justifyContent:"center",flexWrap:"wrap"},children:[q.qr_image_data&&p.jsxs("a",{href:q.qr_image_data,download:`table-${q.table_number}-qr.png`,className:"btn btn-outline btn-sm",children:[p.jsx(dg,{size:14})," PNG"]}),p.jsxs("button",{type:"button",className:"btn btn-ghost btn-sm",onClick:()=>se(q.id),children:[p.jsx(po,{size:14})," New QR"]}),p.jsx("button",{type:"button",className:"btn btn-danger btn-sm",onClick:()=>ge(q.id),children:p.jsx(co,{size:14})})]})]},q.id))})]}),t==="orders"&&p.jsxs("div",{className:"glass-panel table-wrap",style:{padding:20},children:[p.jsxs("h2",{style:{fontSize:"1.35rem",marginBottom:14},children:["All Customer Orders (",M.length,")"]}),p.jsxs("table",{className:"data-table",children:[p.jsx("thead",{children:p.jsxs("tr",{children:[p.jsx("th",{children:"Order #"}),p.jsx("th",{children:"Table"}),p.jsx("th",{children:"Customer"}),p.jsx("th",{children:"Total"}),p.jsx("th",{children:"Order Status"}),p.jsx("th",{children:"Payment"}),p.jsx("th",{children:"Receipt"})]})}),p.jsx("tbody",{children:M.map(q=>p.jsxs("tr",{children:[p.jsx("td",{children:p.jsx("strong",{children:q.order_number})}),p.jsxs("td",{children:["Table ",q.table_number]}),p.jsx("td",{children:q.customer_name}),p.jsx("td",{style:{color:"var(--accent-amber)",fontWeight:700},children:Dt(q.total_amount)}),p.jsx("td",{children:p.jsx("select",{className:"select",style:{padding:"6px 10px",minWidth:130},value:q.status,onChange:async Re=>{await at(`/orders/${q.id}/status`,{method:"PATCH",body:JSON.stringify({status:Re.target.value})}),e(`Order #${q.order_number} updated`,"success"),oe()},children:["pending","received","preparing","ready","completed","rejected"].map(Re=>p.jsx("option",{value:Re,children:Re},Re))})}),p.jsx("td",{children:p.jsx("select",{className:"select",style:{padding:"6px 10px",minWidth:110},value:q.payment_status,onChange:async Re=>{await at(`/payments/${q.id}/status`,{method:"PATCH",body:JSON.stringify({status:Re.target.value})}),e("Payment status updated","success"),oe()},children:["pending","paid","failed","refunded"].map(Re=>p.jsx("option",{value:Re,children:Re},Re))})}),p.jsx("td",{children:p.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:async()=>{const Re=await at(`/payments/receipt/${q.id}`);D(Re.receipt)},children:[p.jsx(t0,{size:14})," View"]})})]},q.id))})]})]}),t==="staff"&&p.jsxs("div",{className:"grid-2",style:{alignItems:"start"},children:[p.jsxs("div",{className:"glass-panel",style:{padding:22},children:[p.jsx("h2",{style:{fontSize:"1.35rem",marginBottom:14},children:"Manage Kitchen & Waiter Staff"}),p.jsxs("form",{onSubmit:pe,style:{display:"grid",gap:10,marginBottom:18},children:[p.jsx("input",{className:"input",placeholder:"Full Name",required:!0,value:ie.name,onChange:q=>Y({...ie,name:q.target.value})}),p.jsxs("div",{className:"grid-2",style:{gap:10},children:[p.jsx("input",{type:"email",className:"input",placeholder:"Email",required:!0,value:ie.email,onChange:q=>Y({...ie,email:q.target.value})}),p.jsx("input",{type:"password",className:"input",placeholder:"Password (min 6)",required:!0,minLength:6,value:ie.password,onChange:q=>Y({...ie,password:q.target.value})})]}),p.jsxs("div",{className:"grid-2",style:{gap:10},children:[p.jsxs("select",{className:"select",value:ie.role,onChange:q=>Y({...ie,role:q.target.value}),children:[p.jsx("option",{value:"kitchen",children:"Kitchen Staff"}),p.jsx("option",{value:"waiter",children:"Waiter Staff"}),p.jsx("option",{value:"admin",children:"Admin Manager"})]}),p.jsx("input",{className:"input",placeholder:"Phone",value:ie.phone,onChange:q=>Y({...ie,phone:q.target.value})})]}),p.jsxs("button",{type:"submit",className:"btn btn-primary btn-sm",children:[p.jsx(Dr,{size:15})," Add Staff Member"]})]}),p.jsx("div",{style:{display:"grid",gap:10},children:A.map(q=>p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 12px",borderRadius:10,background:"rgba(255,255,255,0.03)"},children:[p.jsxs("div",{children:[p.jsx("strong",{children:q.name})," ",p.jsx("span",{className:"badge badge-gold",style:{marginLeft:6},children:q.role}),p.jsx("div",{style:{fontSize:"0.78rem",color:"var(--text-muted)"},children:q.email})]}),p.jsxs("div",{style:{display:"flex",gap:8},children:[p.jsx("button",{type:"button",className:`btn btn-sm ${q.is_active?"btn-success":"btn-danger"}`,onClick:()=>me(q),children:q.is_active?"Active":"Disabled"}),q.id!==r.id&&p.jsx("button",{type:"button",className:"btn btn-danger btn-sm",onClick:()=>Ce(q.id),children:p.jsx(co,{size:14})})]})]},q.id))})]}),p.jsxs("div",{className:"glass-panel",style:{padding:22},children:[p.jsxs("h2",{style:{fontSize:"1.35rem",marginBottom:14},children:["Customer Reviews (",R.length,")"]}),p.jsx("div",{style:{display:"grid",gap:12},children:R.map(q=>p.jsxs("div",{style:{padding:14,borderRadius:12,background:"rgba(255,255,255,0.03)",border:"1px solid var(--border-soft)"},children:[p.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:6},children:[p.jsx("strong",{children:q.customer_name}),p.jsxs("span",{className:"badge badge-gold",children:[p.jsx(Lc,{size:12,fill:"#ffd166"})," ",q.rating,"/5"]})]}),p.jsx("p",{style:{fontSize:"0.9rem",color:"var(--text-muted)"},children:q.comment})]},q.id))})]})]}),p.jsx(fh,{receipt:U,onClose:()=>D(null)})]})}function fC(){const{toasts:r}=li(),e=Rc(),[t,s]=j.useState(!1),[a,l]=j.useState(""),[u,f]=j.useState(null);return p.jsxs("div",{style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[p.jsx(N1,{}),p.jsx("main",{style:{flex:1},children:p.jsxs(By,{children:[p.jsx(Ri,{path:"/",element:p.jsx(tf,{})}),p.jsx(Ri,{path:"/menu",element:p.jsx(tf,{})}),p.jsx(Ri,{path:"/table/:token",element:p.jsx(tf,{})}),p.jsx(Ri,{path:"/orders",element:p.jsx(sC,{})}),p.jsx(Ri,{path:"/reviews",element:p.jsx(aC,{})}),p.jsx(Ri,{path:"/login",element:p.jsx(lC,{})}),p.jsx(Ri,{path:"/kitchen",element:p.jsx(cC,{})}),p.jsx(Ri,{path:"/waiter",element:p.jsx(uC,{})}),p.jsx(Ri,{path:"/admin",element:p.jsx(dC,{})})]})}),p.jsxs("footer",{className:"no-print",style:{borderTop:"1px solid var(--border-gold)",padding:"22px 20px",textAlign:"center",color:"var(--text-muted)",fontSize:"0.86rem",background:"rgba(9, 7, 6, 0.9)"},children:[p.jsx("strong",{style:{color:"var(--accent-amber)"},children:"Ember & Gold"})," • Smart QR-Based Restaurant Ordering & Management System • React, Three.js, Node.js/Express & MySQL"]}),p.jsx(L1,{}),p.jsx(D1,{onProceedCheckout:d=>{l(d||""),s(!0)}}),p.jsx(V1,{open:t,onClose:()=>s(!1),initialNotes:a,onOrderPlaced:(d,h)=>{f(h),e("/orders")}}),p.jsx(fh,{receipt:u,onClose:()=>f(null)}),p.jsx("div",{className:"toast-stack no-print",children:r.map(d=>p.jsx("div",{className:"toast-item",style:{borderColor:d.type==="error"?"#e74c3c":d.type==="success"?"#2ecc71":"var(--accent-gold)"},children:p.jsx("span",{children:d.message})},d.id))})]})}function hC(){return p.jsx(uS,{children:p.jsx(yS,{children:p.jsx(fC,{})})})}kx.createRoot(document.getElementById("root")).render(p.jsx(nn.StrictMode,{children:p.jsx(hC,{})}));
