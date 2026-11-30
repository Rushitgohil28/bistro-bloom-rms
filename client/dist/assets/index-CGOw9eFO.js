(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function Yg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var $u={exports:{}},Qo={},Ku={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tm;function j_(){if(Tm)return vt;Tm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function v(I){return I===null||typeof I!="object"?null:(I=g&&I[g]||I["@@iterator"],typeof I=="function"?I:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function S(I,ee,be){this.props=I,this.context=ee,this.refs=w,this.updater=be||x}S.prototype.isReactComponent={},S.prototype.setState=function(I,ee){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ee,"setState")},S.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function y(){}y.prototype=S.prototype;function L(I,ee,be){this.props=I,this.context=ee,this.refs=w,this.updater=be||x}var P=L.prototype=new y;P.constructor=L,E(P,S.prototype),P.isPureReactComponent=!0;var b=Array.isArray,X=Object.prototype.hasOwnProperty,z={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function H(I,ee,be){var ie,pe={},we=null,Se=null;if(ee!=null)for(ie in ee.ref!==void 0&&(Se=ee.ref),ee.key!==void 0&&(we=""+ee.key),ee)X.call(ee,ie)&&!O.hasOwnProperty(ie)&&(pe[ie]=ee[ie]);var Re=arguments.length-2;if(Re===1)pe.children=be;else if(1<Re){for(var Ue=Array(Re),Je=0;Je<Re;Je++)Ue[Je]=arguments[Je+2];pe.children=Ue}if(I&&I.defaultProps)for(ie in Re=I.defaultProps,Re)pe[ie]===void 0&&(pe[ie]=Re[ie]);return{$$typeof:s,type:I,key:we,ref:Se,props:pe,_owner:z.current}}function N(I,ee){return{$$typeof:s,type:I.type,key:ee,ref:I.ref,props:I.props,_owner:I._owner}}function C(I){return typeof I=="object"&&I!==null&&I.$$typeof===s}function B(I){var ee={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(be){return ee[be]})}var re=/\/+/g;function J(I,ee){return typeof I=="object"&&I!==null&&I.key!=null?B(""+I.key):ee.toString(36)}function le(I,ee,be,ie,pe){var we=typeof I;(we==="undefined"||we==="boolean")&&(I=null);var Se=!1;if(I===null)Se=!0;else switch(we){case"string":case"number":Se=!0;break;case"object":switch(I.$$typeof){case s:case e:Se=!0}}if(Se)return Se=I,pe=pe(Se),I=ie===""?"."+J(Se,0):ie,b(pe)?(be="",I!=null&&(be=I.replace(re,"$&/")+"/"),le(pe,ee,be,"",function(Je){return Je})):pe!=null&&(C(pe)&&(pe=N(pe,be+(!pe.key||Se&&Se.key===pe.key?"":(""+pe.key).replace(re,"$&/")+"/")+I)),ee.push(pe)),1;if(Se=0,ie=ie===""?".":ie+":",b(I))for(var Re=0;Re<I.length;Re++){we=I[Re];var Ue=ie+J(we,Re);Se+=le(we,ee,be,Ue,pe)}else if(Ue=v(I),typeof Ue=="function")for(I=Ue.call(I),Re=0;!(we=I.next()).done;)we=we.value,Ue=ie+J(we,Re++),Se+=le(we,ee,be,Ue,pe);else if(we==="object")throw ee=String(I),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.");return Se}function he(I,ee,be){if(I==null)return I;var ie=[],pe=0;return le(I,ie,"","",function(we){return ee.call(be,we,pe++)}),ie}function ce(I){if(I._status===-1){var ee=I._result;ee=ee(),ee.then(function(be){(I._status===0||I._status===-1)&&(I._status=1,I._result=be)},function(be){(I._status===0||I._status===-1)&&(I._status=2,I._result=be)}),I._status===-1&&(I._status=0,I._result=ee)}if(I._status===1)return I._result.default;throw I._result}var de={current:null},F={transition:null},Q={ReactCurrentDispatcher:de,ReactCurrentBatchConfig:F,ReactCurrentOwner:z};function K(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:he,forEach:function(I,ee,be){he(I,function(){ee.apply(this,arguments)},be)},count:function(I){var ee=0;return he(I,function(){ee++}),ee},toArray:function(I){return he(I,function(ee){return ee})||[]},only:function(I){if(!C(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},vt.Component=S,vt.Fragment=t,vt.Profiler=o,vt.PureComponent=L,vt.StrictMode=r,vt.Suspense=h,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,vt.act=K,vt.cloneElement=function(I,ee,be){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var ie=E({},I.props),pe=I.key,we=I.ref,Se=I._owner;if(ee!=null){if(ee.ref!==void 0&&(we=ee.ref,Se=z.current),ee.key!==void 0&&(pe=""+ee.key),I.type&&I.type.defaultProps)var Re=I.type.defaultProps;for(Ue in ee)X.call(ee,Ue)&&!O.hasOwnProperty(Ue)&&(ie[Ue]=ee[Ue]===void 0&&Re!==void 0?Re[Ue]:ee[Ue])}var Ue=arguments.length-2;if(Ue===1)ie.children=be;else if(1<Ue){Re=Array(Ue);for(var Je=0;Je<Ue;Je++)Re[Je]=arguments[Je+2];ie.children=Re}return{$$typeof:s,type:I.type,key:pe,ref:we,props:ie,_owner:Se}},vt.createContext=function(I){return I={$$typeof:u,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:l,_context:I},I.Consumer=I},vt.createElement=H,vt.createFactory=function(I){var ee=H.bind(null,I);return ee.type=I,ee},vt.createRef=function(){return{current:null}},vt.forwardRef=function(I){return{$$typeof:d,render:I}},vt.isValidElement=C,vt.lazy=function(I){return{$$typeof:m,_payload:{_status:-1,_result:I},_init:ce}},vt.memo=function(I,ee){return{$$typeof:f,type:I,compare:ee===void 0?null:ee}},vt.startTransition=function(I){var ee=F.transition;F.transition={};try{I()}finally{F.transition=ee}},vt.unstable_act=K,vt.useCallback=function(I,ee){return de.current.useCallback(I,ee)},vt.useContext=function(I){return de.current.useContext(I)},vt.useDebugValue=function(){},vt.useDeferredValue=function(I){return de.current.useDeferredValue(I)},vt.useEffect=function(I,ee){return de.current.useEffect(I,ee)},vt.useId=function(){return de.current.useId()},vt.useImperativeHandle=function(I,ee,be){return de.current.useImperativeHandle(I,ee,be)},vt.useInsertionEffect=function(I,ee){return de.current.useInsertionEffect(I,ee)},vt.useLayoutEffect=function(I,ee){return de.current.useLayoutEffect(I,ee)},vt.useMemo=function(I,ee){return de.current.useMemo(I,ee)},vt.useReducer=function(I,ee,be){return de.current.useReducer(I,ee,be)},vt.useRef=function(I){return de.current.useRef(I)},vt.useState=function(I){return de.current.useState(I)},vt.useSyncExternalStore=function(I,ee,be){return de.current.useSyncExternalStore(I,ee,be)},vt.useTransition=function(){return de.current.useTransition()},vt.version="18.3.1",vt}var Am;function Ud(){return Am||(Am=1,Ku.exports=j_()),Ku.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bm;function W_(){if(bm)return Qo;bm=1;var s=Ud(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,f){var m,g={},v=null,x=null;f!==void 0&&(v=""+f),h.key!==void 0&&(v=""+h.key),h.ref!==void 0&&(x=h.ref);for(m in h)r.call(h,m)&&!l.hasOwnProperty(m)&&(g[m]=h[m]);if(d&&d.defaultProps)for(m in h=d.defaultProps,h)g[m]===void 0&&(g[m]=h[m]);return{$$typeof:e,type:d,key:v,ref:x,props:g,_owner:o.current}}return Qo.Fragment=t,Qo.jsx=u,Qo.jsxs=u,Qo}var Cm;function X_(){return Cm||(Cm=1,$u.exports=W_()),$u.exports}var M=X_(),Ke=Ud();const tn=Yg(Ke);var Ml={},Zu={exports:{}},Bn={},Qu={exports:{}},Ju={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rm;function q_(){return Rm||(Rm=1,(function(s){function e(F,Q){var K=F.length;F.push(Q);e:for(;0<K;){var I=K-1>>>1,ee=F[I];if(0<o(ee,Q))F[I]=Q,F[K]=ee,K=I;else break e}}function t(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var Q=F[0],K=F.pop();if(K!==Q){F[0]=K;e:for(var I=0,ee=F.length,be=ee>>>1;I<be;){var ie=2*(I+1)-1,pe=F[ie],we=ie+1,Se=F[we];if(0>o(pe,K))we<ee&&0>o(Se,pe)?(F[I]=Se,F[we]=K,I=we):(F[I]=pe,F[ie]=K,I=ie);else if(we<ee&&0>o(Se,K))F[I]=Se,F[we]=K,I=we;else break e}}return Q}function o(F,Q){var K=F.sortIndex-Q.sortIndex;return K!==0?K:F.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],f=[],m=1,g=null,v=3,x=!1,E=!1,w=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(F){for(var Q=t(f);Q!==null;){if(Q.callback===null)r(f);else if(Q.startTime<=F)r(f),Q.sortIndex=Q.expirationTime,e(h,Q);else break;Q=t(f)}}function b(F){if(w=!1,P(F),!E)if(t(h)!==null)E=!0,ce(X);else{var Q=t(f);Q!==null&&de(b,Q.startTime-F)}}function X(F,Q){E=!1,w&&(w=!1,y(H),H=-1),x=!0;var K=v;try{for(P(Q),g=t(h);g!==null&&(!(g.expirationTime>Q)||F&&!B());){var I=g.callback;if(typeof I=="function"){g.callback=null,v=g.priorityLevel;var ee=I(g.expirationTime<=Q);Q=s.unstable_now(),typeof ee=="function"?g.callback=ee:g===t(h)&&r(h),P(Q)}else r(h);g=t(h)}if(g!==null)var be=!0;else{var ie=t(f);ie!==null&&de(b,ie.startTime-Q),be=!1}return be}finally{g=null,v=K,x=!1}}var z=!1,O=null,H=-1,N=5,C=-1;function B(){return!(s.unstable_now()-C<N)}function re(){if(O!==null){var F=s.unstable_now();C=F;var Q=!0;try{Q=O(!0,F)}finally{Q?J():(z=!1,O=null)}}else z=!1}var J;if(typeof L=="function")J=function(){L(re)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,he=le.port2;le.port1.onmessage=re,J=function(){he.postMessage(null)}}else J=function(){S(re,0)};function ce(F){O=F,z||(z=!0,J())}function de(F,Q){H=S(function(){F(s.unstable_now())},Q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(F){F.callback=null},s.unstable_continueExecution=function(){E||x||(E=!0,ce(X))},s.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<F?Math.floor(1e3/F):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(F){switch(v){case 1:case 2:case 3:var Q=3;break;default:Q=v}var K=v;v=Q;try{return F()}finally{v=K}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(F,Q){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var K=v;v=F;try{return Q()}finally{v=K}},s.unstable_scheduleCallback=function(F,Q,K){var I=s.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?I+K:I):K=I,F){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=K+ee,F={id:m++,callback:Q,priorityLevel:F,startTime:K,expirationTime:ee,sortIndex:-1},K>I?(F.sortIndex=K,e(f,F),t(h)===null&&F===t(f)&&(w?(y(H),H=-1):w=!0,de(b,K-I))):(F.sortIndex=ee,e(h,F),E||x||(E=!0,ce(X))),F},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(F){var Q=v;return function(){var K=v;v=Q;try{return F.apply(this,arguments)}finally{v=K}}}})(Ju)),Ju}var Pm;function Y_(){return Pm||(Pm=1,Qu.exports=q_()),Qu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nm;function $_(){if(Nm)return Bn;Nm=1;var s=Ud(),e=Y_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function v(n){return h.call(g,n)?!0:h.call(m,n)?!1:f.test(n)?g[n]=!0:(m[n]=!0,!1)}function x(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,c){if(i===null||typeof i>"u"||x(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,a,c,p,_,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=_,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,L);S[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,L);S[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,L);S[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,i,a,c){var p=S.hasOwnProperty(i)?S[i]:null;(p!==null?p.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,p,c)&&(a=null),c||p===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,c=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var b=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,X=Symbol.for("react.element"),z=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),B=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),he=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),de=Symbol.for("react.offscreen"),F=Symbol.iterator;function Q(n){return n===null||typeof n!="object"?null:(n=F&&n[F]||n["@@iterator"],typeof n=="function"?n:null)}var K=Object.assign,I;function ee(n){if(I===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);I=i&&i[1]||""}return`
`+I+n}var be=!1;function ie(n,i){if(!n||be)return"";be=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(se){var c=se}Reflect.construct(n,[],i)}else{try{i.call()}catch(se){c=se}n.call(i.prototype)}else{try{throw Error()}catch(se){c=se}n()}}catch(se){if(se&&c&&typeof se.stack=="string"){for(var p=se.stack.split(`
`),_=c.stack.split(`
`),T=p.length-1,U=_.length-1;1<=T&&0<=U&&p[T]!==_[U];)U--;for(;1<=T&&0<=U;T--,U--)if(p[T]!==_[U]){if(T!==1||U!==1)do if(T--,U--,0>U||p[T]!==_[U]){var V=`
`+p[T].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=T&&0<=U);break}}}finally{be=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ee(n):""}function pe(n){switch(n.tag){case 5:return ee(n.type);case 16:return ee("Lazy");case 13:return ee("Suspense");case 19:return ee("SuspenseList");case 0:case 2:case 15:return n=ie(n.type,!1),n;case 11:return n=ie(n.type.render,!1),n;case 1:return n=ie(n.type,!0),n;default:return""}}function we(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case O:return"Fragment";case z:return"Portal";case N:return"Profiler";case H:return"StrictMode";case J:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case re:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case he:return i=n.displayName||null,i!==null?i:we(n.type)||"Memo";case ce:i=n._payload,n=n._init;try{return we(n(i))}catch{}}return null}function Se(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return we(i);case 8:return i===H?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Re(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ue(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Je(n){var i=Ue(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,_=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(T){c=""+T,_.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Nt(n){n._valueTracker||(n._valueTracker=Je(n))}function gt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Ue(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function It(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Y(n,i){var a=i.checked;return K({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function mn(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Re(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function mt(n,i){i=i.checked,i!=null&&P(n,"checked",i,!1)}function dt(n,i){mt(n,i);var a=Re(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?bt(n,i.type,a):i.hasOwnProperty("defaultValue")&&bt(n,i.type,Re(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ze(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function bt(n,i,a){(i!=="number"||It(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ye=Array.isArray;function D(n,i,a,c){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Re(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,c&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return K({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ne(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ye(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Re(a)}}function ge(n,i){var a=Re(i.value),c=Re(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function fe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ze(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?fe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,De=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ct(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ke=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){ke.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Me[i]=Me[n]})});function Qe(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Me.hasOwnProperty(n)&&Me[n]?(""+i).trim():i+"px"}function nt(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,p=Qe(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,p):n[a]=p}}var Fe=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ut(n,i){if(i){if(Fe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function it(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ct=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ne=null,ue=null,me=null;function k(n){if(n=Oo(n)){if(typeof Ne!="function")throw Error(t(280));var i=n.stateNode;i&&(i=ka(i),Ne(n.stateNode,n.type,i))}}function ve(n){ue?me?me.push(n):me=[n]:ue=n}function Oe(){if(ue){var n=ue,i=me;if(me=ue=null,k(n),i)for(n=0;n<i.length;n++)k(i[n])}}function lt(n,i){return n(i)}function Bt(){}var xt=!1;function Ln(n,i,a){if(xt)return n(i,a);xt=!0;try{return lt(n,i,a)}finally{xt=!1,(ue!==null||me!==null)&&(Bt(),Oe())}}function bn(n,i){var a=n.stateNode;if(a===null)return null;var c=ka(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var gs=!1;if(d)try{var or={};Object.defineProperty(or,"passive",{get:function(){gs=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{gs=!1}function Fi(n,i,a,c,p,_,T,U,V){var se=Array.prototype.slice.call(arguments,3);try{i.apply(a,se)}catch(ye){this.onError(ye)}}var Oi=!1,Br=null,zr=!1,ar=null,_a={onError:function(n){Oi=!0,Br=n}};function vs(n,i,a,c,p,_,T,U,V){Oi=!1,Br=null,Fi.apply(_a,arguments)}function xa(n,i,a,c,p,_,T,U,V){if(vs.apply(this,arguments),Oi){if(Oi){var se=Br;Oi=!1,Br=null}else throw Error(t(198));zr||(zr=!0,ar=se)}}function wi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function ya(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Sa(n){if(wi(n)!==n)throw Error(t(188))}function vc(n){var i=n.alternate;if(!i){if(i=wi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var p=a.return;if(p===null)break;var _=p.alternate;if(_===null){if(c=p.return,c!==null){a=c;continue}break}if(p.child===_.child){for(_=p.child;_;){if(_===a)return Sa(p),n;if(_===c)return Sa(p),i;_=_.sibling}throw Error(t(188))}if(a.return!==c.return)a=p,c=_;else{for(var T=!1,U=p.child;U;){if(U===a){T=!0,a=p,c=_;break}if(U===c){T=!0,c=p,a=_;break}U=U.sibling}if(!T){for(U=_.child;U;){if(U===a){T=!0,a=_,c=p;break}if(U===c){T=!0,c=_,a=p;break}U=U.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function R(n){return n=vc(n),n!==null?q(n):null}function q(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=q(n);if(i!==null)return i;n=n.sibling}return null}var oe=e.unstable_scheduleCallback,ae=e.unstable_cancelCallback,$=e.unstable_shouldYield,Ce=e.unstable_requestPaint,Te=e.unstable_now,We=e.unstable_getCurrentPriorityLevel,He=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,ot=e.unstable_NormalPriority,Xe=e.unstable_LowPriority,Mt=e.unstable_IdlePriority,Lt=null,St=null;function _n(n){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Lt,n,void 0,(n.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:Rt,$e=Math.log,ci=Math.LN2;function Rt(n){return n>>>=0,n===0?32:31-($e(n)/ci|0)|0}var xn=64,ui=4194304;function rn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ti(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,p=n.suspendedLanes,_=n.pingedLanes,T=a&268435455;if(T!==0){var U=T&~p;U!==0?c=rn(U):(_&=T,_!==0&&(c=rn(_)))}else T=a&~p,T!==0?c=rn(T):_!==0&&(c=rn(_));if(c===0)return 0;if(i!==0&&i!==c&&(i&p)===0&&(p=c&-c,_=i&-i,p>=_||p===16&&(_&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ht(i),p=1<<a,c|=n[a],i&=~p;return c}function kt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Kn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,_=n.pendingLanes;0<_;){var T=31-ht(_),U=1<<T,V=p[T];V===-1?((U&a)===0||(U&c)!==0)&&(p[T]=kt(U,i)):V<=i&&(n.expiredLanes|=U),_&=~U}}function ki(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Cn(){var n=xn;return xn<<=1,(xn&4194240)===0&&(xn=64),n}function Zn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Dn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ht(i),n[i]=a}function Ea(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-ht(a),_=1<<p;i[p]=0,c[p]=-1,n[p]=-1,a&=~_}}function _c(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ht(a),p=1<<c;p&i|n[c]&i&&(n[c]|=i),a&=~p}}var Dt=0;function nf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var rf,xc,sf,of,af,yc=!1,Ma=[],lr=null,cr=null,ur=null,So=new Map,Eo=new Map,hr=[],dv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function lf(n,i){switch(n){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":So.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Eo.delete(i.pointerId)}}function Mo(n,i,a,c,p,_){return n===null||n.nativeEvent!==_?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:_,targetContainers:[p]},i!==null&&(i=Oo(i),i!==null&&xc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function fv(n,i,a,c,p){switch(i){case"focusin":return lr=Mo(lr,n,i,a,c,p),!0;case"dragenter":return cr=Mo(cr,n,i,a,c,p),!0;case"mouseover":return ur=Mo(ur,n,i,a,c,p),!0;case"pointerover":var _=p.pointerId;return So.set(_,Mo(So.get(_)||null,n,i,a,c,p)),!0;case"gotpointercapture":return _=p.pointerId,Eo.set(_,Mo(Eo.get(_)||null,n,i,a,c,p)),!0}return!1}function cf(n){var i=Vr(n.target);if(i!==null){var a=wi(i);if(a!==null){if(i=a.tag,i===13){if(i=ya(a),i!==null){n.blockedOn=i,af(n.priority,function(){sf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function wa(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Ec(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Ct=c,a.target.dispatchEvent(c),Ct=null}else return i=Oo(a),i!==null&&xc(i),n.blockedOn=a,!1;i.shift()}return!0}function uf(n,i,a){wa(n)&&a.delete(i)}function pv(){yc=!1,lr!==null&&wa(lr)&&(lr=null),cr!==null&&wa(cr)&&(cr=null),ur!==null&&wa(ur)&&(ur=null),So.forEach(uf),Eo.forEach(uf)}function wo(n,i){n.blockedOn===i&&(n.blockedOn=null,yc||(yc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,pv)))}function To(n){function i(p){return wo(p,n)}if(0<Ma.length){wo(Ma[0],n);for(var a=1;a<Ma.length;a++){var c=Ma[a];c.blockedOn===n&&(c.blockedOn=null)}}for(lr!==null&&wo(lr,n),cr!==null&&wo(cr,n),ur!==null&&wo(ur,n),So.forEach(i),Eo.forEach(i),a=0;a<hr.length;a++)c=hr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<hr.length&&(a=hr[0],a.blockedOn===null);)cf(a),a.blockedOn===null&&hr.shift()}var _s=b.ReactCurrentBatchConfig,Ta=!0;function mv(n,i,a,c){var p=Dt,_=_s.transition;_s.transition=null;try{Dt=1,Sc(n,i,a,c)}finally{Dt=p,_s.transition=_}}function gv(n,i,a,c){var p=Dt,_=_s.transition;_s.transition=null;try{Dt=4,Sc(n,i,a,c)}finally{Dt=p,_s.transition=_}}function Sc(n,i,a,c){if(Ta){var p=Ec(n,i,a,c);if(p===null)Bc(n,i,c,Aa,a),lf(n,c);else if(fv(p,n,i,a,c))c.stopPropagation();else if(lf(n,c),i&4&&-1<dv.indexOf(n)){for(;p!==null;){var _=Oo(p);if(_!==null&&rf(_),_=Ec(n,i,a,c),_===null&&Bc(n,i,c,Aa,a),_===p)break;p=_}p!==null&&c.stopPropagation()}else Bc(n,i,c,null,a)}}var Aa=null;function Ec(n,i,a,c){if(Aa=null,n=j(c),n=Vr(n),n!==null)if(i=wi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=ya(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Aa=n,null}function hf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(We()){case He:return 1;case rt:return 4;case ot:case Xe:return 16;case Mt:return 536870912;default:return 16}default:return 16}}var dr=null,Mc=null,ba=null;function df(){if(ba)return ba;var n,i=Mc,a=i.length,c,p="value"in dr?dr.value:dr.textContent,_=p.length;for(n=0;n<a&&i[n]===p[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===p[_-c];c++);return ba=p.slice(n,1<c?1-c:void 0)}function Ca(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ra(){return!0}function ff(){return!1}function jn(n){function i(a,c,p,_,T){this._reactName=a,this._targetInst=p,this.type=c,this.nativeEvent=_,this.target=T,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(a=n[U],this[U]=a?a(_):_[U]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Ra:ff,this.isPropagationStopped=ff,this}return K(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ra)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ra)},persist:function(){},isPersistent:Ra}),i}var xs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wc=jn(xs),Ao=K({},xs,{view:0,detail:0}),vv=jn(Ao),Tc,Ac,bo,Pa=K({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==bo&&(bo&&n.type==="mousemove"?(Tc=n.screenX-bo.screenX,Ac=n.screenY-bo.screenY):Ac=Tc=0,bo=n),Tc)},movementY:function(n){return"movementY"in n?n.movementY:Ac}}),pf=jn(Pa),_v=K({},Pa,{dataTransfer:0}),xv=jn(_v),yv=K({},Ao,{relatedTarget:0}),bc=jn(yv),Sv=K({},xs,{animationName:0,elapsedTime:0,pseudoElement:0}),Ev=jn(Sv),Mv=K({},xs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),wv=jn(Mv),Tv=K({},xs,{data:0}),mf=jn(Tv),Av={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Cv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Cv[n])?!!i[n]:!1}function Cc(){return Rv}var Pv=K({},Ao,{key:function(n){if(n.key){var i=Av[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ca(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?bv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cc,charCode:function(n){return n.type==="keypress"?Ca(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ca(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Nv=jn(Pv),Lv=K({},Pa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gf=jn(Lv),Dv=K({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cc}),Iv=jn(Dv),Uv=K({},xs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fv=jn(Uv),Ov=K({},Pa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),kv=jn(Ov),Bv=[9,13,27,32],Rc=d&&"CompositionEvent"in window,Co=null;d&&"documentMode"in document&&(Co=document.documentMode);var zv=d&&"TextEvent"in window&&!Co,vf=d&&(!Rc||Co&&8<Co&&11>=Co),_f=" ",xf=!1;function yf(n,i){switch(n){case"keyup":return Bv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ys=!1;function Vv(n,i){switch(n){case"compositionend":return Sf(i);case"keypress":return i.which!==32?null:(xf=!0,_f);case"textInput":return n=i.data,n===_f&&xf?null:n;default:return null}}function Hv(n,i){if(ys)return n==="compositionend"||!Rc&&yf(n,i)?(n=df(),ba=Mc=dr=null,ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return vf&&i.locale!=="ko"?null:i.data;default:return null}}var Gv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ef(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Gv[n.type]:i==="textarea"}function Mf(n,i,a,c){ve(c),i=Ua(i,"onChange"),0<i.length&&(a=new wc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Ro=null,Po=null;function jv(n){Vf(n,0)}function Na(n){var i=Ts(n);if(gt(i))return n}function Wv(n,i){if(n==="change")return i}var wf=!1;if(d){var Pc;if(d){var Nc="oninput"in document;if(!Nc){var Tf=document.createElement("div");Tf.setAttribute("oninput","return;"),Nc=typeof Tf.oninput=="function"}Pc=Nc}else Pc=!1;wf=Pc&&(!document.documentMode||9<document.documentMode)}function Af(){Ro&&(Ro.detachEvent("onpropertychange",bf),Po=Ro=null)}function bf(n){if(n.propertyName==="value"&&Na(Po)){var i=[];Mf(i,Po,n,j(n)),Ln(jv,i)}}function Xv(n,i,a){n==="focusin"?(Af(),Ro=i,Po=a,Ro.attachEvent("onpropertychange",bf)):n==="focusout"&&Af()}function qv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Na(Po)}function Yv(n,i){if(n==="click")return Na(i)}function $v(n,i){if(n==="input"||n==="change")return Na(i)}function Kv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var hi=typeof Object.is=="function"?Object.is:Kv;function No(n,i){if(hi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var p=a[c];if(!h.call(i,p)||!hi(n[p],i[p]))return!1}return!0}function Cf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Rf(n,i){var a=Cf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Cf(a)}}function Pf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Pf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Nf(){for(var n=window,i=It();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=It(n.document)}return i}function Lc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Zv(n){var i=Nf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Pf(a.ownerDocument.documentElement,a)){if(c!==null&&Lc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,_=Math.min(c.start,p);c=c.end===void 0?_:Math.min(c.end,p),!n.extend&&_>c&&(p=c,c=_,_=p),p=Rf(a,_);var T=Rf(a,c);p&&T&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),_>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Qv=d&&"documentMode"in document&&11>=document.documentMode,Ss=null,Dc=null,Lo=null,Ic=!1;function Lf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ic||Ss==null||Ss!==It(c)||(c=Ss,"selectionStart"in c&&Lc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Lo&&No(Lo,c)||(Lo=c,c=Ua(Dc,"onSelect"),0<c.length&&(i=new wc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Ss)))}function La(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Es={animationend:La("Animation","AnimationEnd"),animationiteration:La("Animation","AnimationIteration"),animationstart:La("Animation","AnimationStart"),transitionend:La("Transition","TransitionEnd")},Uc={},Df={};d&&(Df=document.createElement("div").style,"AnimationEvent"in window||(delete Es.animationend.animation,delete Es.animationiteration.animation,delete Es.animationstart.animation),"TransitionEvent"in window||delete Es.transitionend.transition);function Da(n){if(Uc[n])return Uc[n];if(!Es[n])return n;var i=Es[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Df)return Uc[n]=i[a];return n}var If=Da("animationend"),Uf=Da("animationiteration"),Ff=Da("animationstart"),Of=Da("transitionend"),kf=new Map,Bf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(n,i){kf.set(n,i),l(i,[n])}for(var Fc=0;Fc<Bf.length;Fc++){var Oc=Bf[Fc],Jv=Oc.toLowerCase(),e_=Oc[0].toUpperCase()+Oc.slice(1);fr(Jv,"on"+e_)}fr(If,"onAnimationEnd"),fr(Uf,"onAnimationIteration"),fr(Ff,"onAnimationStart"),fr("dblclick","onDoubleClick"),fr("focusin","onFocus"),fr("focusout","onBlur"),fr(Of,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Do="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),t_=new Set("cancel close invalid load scroll toggle".split(" ").concat(Do));function zf(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,xa(c,i,void 0,n),n.currentTarget=null}function Vf(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],p=c.event;c=c.listeners;e:{var _=void 0;if(i)for(var T=c.length-1;0<=T;T--){var U=c[T],V=U.instance,se=U.currentTarget;if(U=U.listener,V!==_&&p.isPropagationStopped())break e;zf(p,U,se),_=V}else for(T=0;T<c.length;T++){if(U=c[T],V=U.instance,se=U.currentTarget,U=U.listener,V!==_&&p.isPropagationStopped())break e;zf(p,U,se),_=V}}}if(zr)throw n=ar,zr=!1,ar=null,n}function Vt(n,i){var a=i[Wc];a===void 0&&(a=i[Wc]=new Set);var c=n+"__bubble";a.has(c)||(Hf(i,n,2,!1),a.add(c))}function kc(n,i,a){var c=0;i&&(c|=4),Hf(a,n,c,i)}var Ia="_reactListening"+Math.random().toString(36).slice(2);function Io(n){if(!n[Ia]){n[Ia]=!0,r.forEach(function(a){a!=="selectionchange"&&(t_.has(a)||kc(a,!1,n),kc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ia]||(i[Ia]=!0,kc("selectionchange",!1,i))}}function Hf(n,i,a,c){switch(hf(i)){case 1:var p=mv;break;case 4:p=gv;break;default:p=Sc}a=p.bind(null,i,a,n),p=void 0,!gs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function Bc(n,i,a,c,p){var _=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var U=c.stateNode.containerInfo;if(U===p||U.nodeType===8&&U.parentNode===p)break;if(T===4)for(T=c.return;T!==null;){var V=T.tag;if((V===3||V===4)&&(V=T.stateNode.containerInfo,V===p||V.nodeType===8&&V.parentNode===p))return;T=T.return}for(;U!==null;){if(T=Vr(U),T===null)return;if(V=T.tag,V===5||V===6){c=_=T;continue e}U=U.parentNode}}c=c.return}Ln(function(){var se=_,ye=j(a),Ee=[];e:{var xe=kf.get(n);if(xe!==void 0){var Ie=wc,Ve=n;switch(n){case"keypress":if(Ca(a)===0)break e;case"keydown":case"keyup":Ie=Nv;break;case"focusin":Ve="focus",Ie=bc;break;case"focusout":Ve="blur",Ie=bc;break;case"beforeblur":case"afterblur":Ie=bc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ie=pf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ie=xv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ie=Iv;break;case If:case Uf:case Ff:Ie=Ev;break;case Of:Ie=Fv;break;case"scroll":Ie=vv;break;case"wheel":Ie=kv;break;case"copy":case"cut":case"paste":Ie=wv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ie=gf}var Ge=(i&4)!==0,Qt=!Ge&&n==="scroll",Z=Ge?xe!==null?xe+"Capture":null:xe;Ge=[];for(var G=se,te;G!==null;){te=G;var Ae=te.stateNode;if(te.tag===5&&Ae!==null&&(te=Ae,Z!==null&&(Ae=bn(G,Z),Ae!=null&&Ge.push(Uo(G,Ae,te)))),Qt)break;G=G.return}0<Ge.length&&(xe=new Ie(xe,Ve,null,a,ye),Ee.push({event:xe,listeners:Ge}))}}if((i&7)===0){e:{if(xe=n==="mouseover"||n==="pointerover",Ie=n==="mouseout"||n==="pointerout",xe&&a!==Ct&&(Ve=a.relatedTarget||a.fromElement)&&(Vr(Ve)||Ve[Bi]))break e;if((Ie||xe)&&(xe=ye.window===ye?ye:(xe=ye.ownerDocument)?xe.defaultView||xe.parentWindow:window,Ie?(Ve=a.relatedTarget||a.toElement,Ie=se,Ve=Ve?Vr(Ve):null,Ve!==null&&(Qt=wi(Ve),Ve!==Qt||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(Ie=null,Ve=se),Ie!==Ve)){if(Ge=pf,Ae="onMouseLeave",Z="onMouseEnter",G="mouse",(n==="pointerout"||n==="pointerover")&&(Ge=gf,Ae="onPointerLeave",Z="onPointerEnter",G="pointer"),Qt=Ie==null?xe:Ts(Ie),te=Ve==null?xe:Ts(Ve),xe=new Ge(Ae,G+"leave",Ie,a,ye),xe.target=Qt,xe.relatedTarget=te,Ae=null,Vr(ye)===se&&(Ge=new Ge(Z,G+"enter",Ve,a,ye),Ge.target=te,Ge.relatedTarget=Qt,Ae=Ge),Qt=Ae,Ie&&Ve)t:{for(Ge=Ie,Z=Ve,G=0,te=Ge;te;te=Ms(te))G++;for(te=0,Ae=Z;Ae;Ae=Ms(Ae))te++;for(;0<G-te;)Ge=Ms(Ge),G--;for(;0<te-G;)Z=Ms(Z),te--;for(;G--;){if(Ge===Z||Z!==null&&Ge===Z.alternate)break t;Ge=Ms(Ge),Z=Ms(Z)}Ge=null}else Ge=null;Ie!==null&&Gf(Ee,xe,Ie,Ge,!1),Ve!==null&&Qt!==null&&Gf(Ee,Qt,Ve,Ge,!0)}}e:{if(xe=se?Ts(se):window,Ie=xe.nodeName&&xe.nodeName.toLowerCase(),Ie==="select"||Ie==="input"&&xe.type==="file")var qe=Wv;else if(Ef(xe))if(wf)qe=$v;else{qe=qv;var et=Xv}else(Ie=xe.nodeName)&&Ie.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(qe=Yv);if(qe&&(qe=qe(n,se))){Mf(Ee,qe,a,ye);break e}et&&et(n,xe,se),n==="focusout"&&(et=xe._wrapperState)&&et.controlled&&xe.type==="number"&&bt(xe,"number",xe.value)}switch(et=se?Ts(se):window,n){case"focusin":(Ef(et)||et.contentEditable==="true")&&(Ss=et,Dc=se,Lo=null);break;case"focusout":Lo=Dc=Ss=null;break;case"mousedown":Ic=!0;break;case"contextmenu":case"mouseup":case"dragend":Ic=!1,Lf(Ee,a,ye);break;case"selectionchange":if(Qv)break;case"keydown":case"keyup":Lf(Ee,a,ye)}var tt;if(Rc)e:{switch(n){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else ys?yf(n,a)&&(st="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(vf&&a.locale!=="ko"&&(ys||st!=="onCompositionStart"?st==="onCompositionEnd"&&ys&&(tt=df()):(dr=ye,Mc="value"in dr?dr.value:dr.textContent,ys=!0)),et=Ua(se,st),0<et.length&&(st=new mf(st,n,null,a,ye),Ee.push({event:st,listeners:et}),tt?st.data=tt:(tt=Sf(a),tt!==null&&(st.data=tt)))),(tt=zv?Vv(n,a):Hv(n,a))&&(se=Ua(se,"onBeforeInput"),0<se.length&&(ye=new mf("onBeforeInput","beforeinput",null,a,ye),Ee.push({event:ye,listeners:se}),ye.data=tt))}Vf(Ee,i)})}function Uo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ua(n,i){for(var a=i+"Capture",c=[];n!==null;){var p=n,_=p.stateNode;p.tag===5&&_!==null&&(p=_,_=bn(n,a),_!=null&&c.unshift(Uo(n,_,p)),_=bn(n,i),_!=null&&c.push(Uo(n,_,p))),n=n.return}return c}function Ms(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Gf(n,i,a,c,p){for(var _=i._reactName,T=[];a!==null&&a!==c;){var U=a,V=U.alternate,se=U.stateNode;if(V!==null&&V===c)break;U.tag===5&&se!==null&&(U=se,p?(V=bn(a,_),V!=null&&T.unshift(Uo(a,V,U))):p||(V=bn(a,_),V!=null&&T.push(Uo(a,V,U)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var n_=/\r\n?/g,i_=/\u0000|\uFFFD/g;function jf(n){return(typeof n=="string"?n:""+n).replace(n_,`
`).replace(i_,"")}function Fa(n,i,a){if(i=jf(i),jf(n)!==i&&a)throw Error(t(425))}function Oa(){}var zc=null,Vc=null;function Hc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Gc=typeof setTimeout=="function"?setTimeout:void 0,r_=typeof clearTimeout=="function"?clearTimeout:void 0,Wf=typeof Promise=="function"?Promise:void 0,s_=typeof queueMicrotask=="function"?queueMicrotask:typeof Wf<"u"?function(n){return Wf.resolve(null).then(n).catch(o_)}:Gc;function o_(n){setTimeout(function(){throw n})}function jc(n,i){var a=i,c=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(c===0){n.removeChild(p),To(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=p}while(a);To(i)}function pr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Xf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ws=Math.random().toString(36).slice(2),Ai="__reactFiber$"+ws,Fo="__reactProps$"+ws,Bi="__reactContainer$"+ws,Wc="__reactEvents$"+ws,a_="__reactListeners$"+ws,l_="__reactHandles$"+ws;function Vr(n){var i=n[Ai];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Bi]||a[Ai]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Xf(n);n!==null;){if(a=n[Ai])return a;n=Xf(n)}return i}n=a,a=n.parentNode}return null}function Oo(n){return n=n[Ai]||n[Bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ts(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function ka(n){return n[Fo]||null}var Xc=[],As=-1;function mr(n){return{current:n}}function Ht(n){0>As||(n.current=Xc[As],Xc[As]=null,As--)}function zt(n,i){As++,Xc[As]=n.current,n.current=i}var gr={},yn=mr(gr),In=mr(!1),Hr=gr;function bs(n,i){var a=n.type.contextTypes;if(!a)return gr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var p={},_;for(_ in a)p[_]=i[_];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function Un(n){return n=n.childContextTypes,n!=null}function Ba(){Ht(In),Ht(yn)}function qf(n,i,a){if(yn.current!==gr)throw Error(t(168));zt(yn,i),zt(In,a)}function Yf(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var p in c)if(!(p in i))throw Error(t(108,Se(n)||"Unknown",p));return K({},a,c)}function za(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||gr,Hr=yn.current,zt(yn,n),zt(In,In.current),!0}function $f(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Yf(n,i,Hr),c.__reactInternalMemoizedMergedChildContext=n,Ht(In),Ht(yn),zt(yn,n)):Ht(In),zt(In,a)}var zi=null,Va=!1,qc=!1;function Kf(n){zi===null?zi=[n]:zi.push(n)}function c_(n){Va=!0,Kf(n)}function vr(){if(!qc&&zi!==null){qc=!0;var n=0,i=Dt;try{var a=zi;for(Dt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}zi=null,Va=!1}catch(p){throw zi!==null&&(zi=zi.slice(n+1)),oe(He,vr),p}finally{Dt=i,qc=!1}}return null}var Cs=[],Rs=0,Ha=null,Ga=0,Qn=[],Jn=0,Gr=null,Vi=1,Hi="";function jr(n,i){Cs[Rs++]=Ga,Cs[Rs++]=Ha,Ha=n,Ga=i}function Zf(n,i,a){Qn[Jn++]=Vi,Qn[Jn++]=Hi,Qn[Jn++]=Gr,Gr=n;var c=Vi;n=Hi;var p=32-ht(c)-1;c&=~(1<<p),a+=1;var _=32-ht(i)+p;if(30<_){var T=p-p%5;_=(c&(1<<T)-1).toString(32),c>>=T,p-=T,Vi=1<<32-ht(i)+p|a<<p|c,Hi=_+n}else Vi=1<<_|a<<p|c,Hi=n}function Yc(n){n.return!==null&&(jr(n,1),Zf(n,1,0))}function $c(n){for(;n===Ha;)Ha=Cs[--Rs],Cs[Rs]=null,Ga=Cs[--Rs],Cs[Rs]=null;for(;n===Gr;)Gr=Qn[--Jn],Qn[Jn]=null,Hi=Qn[--Jn],Qn[Jn]=null,Vi=Qn[--Jn],Qn[Jn]=null}var Wn=null,Xn=null,jt=!1,di=null;function Qf(n,i){var a=ii(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Jf(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Wn=n,Xn=pr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Wn=n,Xn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Gr!==null?{id:Vi,overflow:Hi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ii(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Wn=n,Xn=null,!0):!1;default:return!1}}function Kc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Zc(n){if(jt){var i=Xn;if(i){var a=i;if(!Jf(n,i)){if(Kc(n))throw Error(t(418));i=pr(a.nextSibling);var c=Wn;i&&Jf(n,i)?Qf(c,a):(n.flags=n.flags&-4097|2,jt=!1,Wn=n)}}else{if(Kc(n))throw Error(t(418));n.flags=n.flags&-4097|2,jt=!1,Wn=n}}}function ep(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Wn=n}function ja(n){if(n!==Wn)return!1;if(!jt)return ep(n),jt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Hc(n.type,n.memoizedProps)),i&&(i=Xn)){if(Kc(n))throw tp(),Error(t(418));for(;i;)Qf(n,i),i=pr(i.nextSibling)}if(ep(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Xn=pr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Xn=null}}else Xn=Wn?pr(n.stateNode.nextSibling):null;return!0}function tp(){for(var n=Xn;n;)n=pr(n.nextSibling)}function Ps(){Xn=Wn=null,jt=!1}function Qc(n){di===null?di=[n]:di.push(n)}var u_=b.ReactCurrentBatchConfig;function ko(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var p=c,_=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===_?i.ref:(i=function(T){var U=p.refs;T===null?delete U[_]:U[_]=T},i._stringRef=_,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Wa(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function np(n){var i=n._init;return i(n._payload)}function ip(n){function i(Z,G){if(n){var te=Z.deletions;te===null?(Z.deletions=[G],Z.flags|=16):te.push(G)}}function a(Z,G){if(!n)return null;for(;G!==null;)i(Z,G),G=G.sibling;return null}function c(Z,G){for(Z=new Map;G!==null;)G.key!==null?Z.set(G.key,G):Z.set(G.index,G),G=G.sibling;return Z}function p(Z,G){return Z=Tr(Z,G),Z.index=0,Z.sibling=null,Z}function _(Z,G,te){return Z.index=te,n?(te=Z.alternate,te!==null?(te=te.index,te<G?(Z.flags|=2,G):te):(Z.flags|=2,G)):(Z.flags|=1048576,G)}function T(Z){return n&&Z.alternate===null&&(Z.flags|=2),Z}function U(Z,G,te,Ae){return G===null||G.tag!==6?(G=Gu(te,Z.mode,Ae),G.return=Z,G):(G=p(G,te),G.return=Z,G)}function V(Z,G,te,Ae){var qe=te.type;return qe===O?ye(Z,G,te.props.children,Ae,te.key):G!==null&&(G.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===ce&&np(qe)===G.type)?(Ae=p(G,te.props),Ae.ref=ko(Z,G,te),Ae.return=Z,Ae):(Ae=ml(te.type,te.key,te.props,null,Z.mode,Ae),Ae.ref=ko(Z,G,te),Ae.return=Z,Ae)}function se(Z,G,te,Ae){return G===null||G.tag!==4||G.stateNode.containerInfo!==te.containerInfo||G.stateNode.implementation!==te.implementation?(G=ju(te,Z.mode,Ae),G.return=Z,G):(G=p(G,te.children||[]),G.return=Z,G)}function ye(Z,G,te,Ae,qe){return G===null||G.tag!==7?(G=Qr(te,Z.mode,Ae,qe),G.return=Z,G):(G=p(G,te),G.return=Z,G)}function Ee(Z,G,te){if(typeof G=="string"&&G!==""||typeof G=="number")return G=Gu(""+G,Z.mode,te),G.return=Z,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case X:return te=ml(G.type,G.key,G.props,null,Z.mode,te),te.ref=ko(Z,null,G),te.return=Z,te;case z:return G=ju(G,Z.mode,te),G.return=Z,G;case ce:var Ae=G._init;return Ee(Z,Ae(G._payload),te)}if(Ye(G)||Q(G))return G=Qr(G,Z.mode,te,null),G.return=Z,G;Wa(Z,G)}return null}function xe(Z,G,te,Ae){var qe=G!==null?G.key:null;if(typeof te=="string"&&te!==""||typeof te=="number")return qe!==null?null:U(Z,G,""+te,Ae);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case X:return te.key===qe?V(Z,G,te,Ae):null;case z:return te.key===qe?se(Z,G,te,Ae):null;case ce:return qe=te._init,xe(Z,G,qe(te._payload),Ae)}if(Ye(te)||Q(te))return qe!==null?null:ye(Z,G,te,Ae,null);Wa(Z,te)}return null}function Ie(Z,G,te,Ae,qe){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Z=Z.get(te)||null,U(G,Z,""+Ae,qe);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case X:return Z=Z.get(Ae.key===null?te:Ae.key)||null,V(G,Z,Ae,qe);case z:return Z=Z.get(Ae.key===null?te:Ae.key)||null,se(G,Z,Ae,qe);case ce:var et=Ae._init;return Ie(Z,G,te,et(Ae._payload),qe)}if(Ye(Ae)||Q(Ae))return Z=Z.get(te)||null,ye(G,Z,Ae,qe,null);Wa(G,Ae)}return null}function Ve(Z,G,te,Ae){for(var qe=null,et=null,tt=G,st=G=0,dn=null;tt!==null&&st<te.length;st++){tt.index>st?(dn=tt,tt=null):dn=tt.sibling;var Pt=xe(Z,tt,te[st],Ae);if(Pt===null){tt===null&&(tt=dn);break}n&&tt&&Pt.alternate===null&&i(Z,tt),G=_(Pt,G,st),et===null?qe=Pt:et.sibling=Pt,et=Pt,tt=dn}if(st===te.length)return a(Z,tt),jt&&jr(Z,st),qe;if(tt===null){for(;st<te.length;st++)tt=Ee(Z,te[st],Ae),tt!==null&&(G=_(tt,G,st),et===null?qe=tt:et.sibling=tt,et=tt);return jt&&jr(Z,st),qe}for(tt=c(Z,tt);st<te.length;st++)dn=Ie(tt,Z,st,te[st],Ae),dn!==null&&(n&&dn.alternate!==null&&tt.delete(dn.key===null?st:dn.key),G=_(dn,G,st),et===null?qe=dn:et.sibling=dn,et=dn);return n&&tt.forEach(function(Ar){return i(Z,Ar)}),jt&&jr(Z,st),qe}function Ge(Z,G,te,Ae){var qe=Q(te);if(typeof qe!="function")throw Error(t(150));if(te=qe.call(te),te==null)throw Error(t(151));for(var et=qe=null,tt=G,st=G=0,dn=null,Pt=te.next();tt!==null&&!Pt.done;st++,Pt=te.next()){tt.index>st?(dn=tt,tt=null):dn=tt.sibling;var Ar=xe(Z,tt,Pt.value,Ae);if(Ar===null){tt===null&&(tt=dn);break}n&&tt&&Ar.alternate===null&&i(Z,tt),G=_(Ar,G,st),et===null?qe=Ar:et.sibling=Ar,et=Ar,tt=dn}if(Pt.done)return a(Z,tt),jt&&jr(Z,st),qe;if(tt===null){for(;!Pt.done;st++,Pt=te.next())Pt=Ee(Z,Pt.value,Ae),Pt!==null&&(G=_(Pt,G,st),et===null?qe=Pt:et.sibling=Pt,et=Pt);return jt&&jr(Z,st),qe}for(tt=c(Z,tt);!Pt.done;st++,Pt=te.next())Pt=Ie(tt,Z,st,Pt.value,Ae),Pt!==null&&(n&&Pt.alternate!==null&&tt.delete(Pt.key===null?st:Pt.key),G=_(Pt,G,st),et===null?qe=Pt:et.sibling=Pt,et=Pt);return n&&tt.forEach(function(G_){return i(Z,G_)}),jt&&jr(Z,st),qe}function Qt(Z,G,te,Ae){if(typeof te=="object"&&te!==null&&te.type===O&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case X:e:{for(var qe=te.key,et=G;et!==null;){if(et.key===qe){if(qe=te.type,qe===O){if(et.tag===7){a(Z,et.sibling),G=p(et,te.props.children),G.return=Z,Z=G;break e}}else if(et.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===ce&&np(qe)===et.type){a(Z,et.sibling),G=p(et,te.props),G.ref=ko(Z,et,te),G.return=Z,Z=G;break e}a(Z,et);break}else i(Z,et);et=et.sibling}te.type===O?(G=Qr(te.props.children,Z.mode,Ae,te.key),G.return=Z,Z=G):(Ae=ml(te.type,te.key,te.props,null,Z.mode,Ae),Ae.ref=ko(Z,G,te),Ae.return=Z,Z=Ae)}return T(Z);case z:e:{for(et=te.key;G!==null;){if(G.key===et)if(G.tag===4&&G.stateNode.containerInfo===te.containerInfo&&G.stateNode.implementation===te.implementation){a(Z,G.sibling),G=p(G,te.children||[]),G.return=Z,Z=G;break e}else{a(Z,G);break}else i(Z,G);G=G.sibling}G=ju(te,Z.mode,Ae),G.return=Z,Z=G}return T(Z);case ce:return et=te._init,Qt(Z,G,et(te._payload),Ae)}if(Ye(te))return Ve(Z,G,te,Ae);if(Q(te))return Ge(Z,G,te,Ae);Wa(Z,te)}return typeof te=="string"&&te!==""||typeof te=="number"?(te=""+te,G!==null&&G.tag===6?(a(Z,G.sibling),G=p(G,te),G.return=Z,Z=G):(a(Z,G),G=Gu(te,Z.mode,Ae),G.return=Z,Z=G),T(Z)):a(Z,G)}return Qt}var Ns=ip(!0),rp=ip(!1),Xa=mr(null),qa=null,Ls=null,Jc=null;function eu(){Jc=Ls=qa=null}function tu(n){var i=Xa.current;Ht(Xa),n._currentValue=i}function nu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Ds(n,i){qa=n,Jc=Ls=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Fn=!0),n.firstContext=null)}function ei(n){var i=n._currentValue;if(Jc!==n)if(n={context:n,memoizedValue:i,next:null},Ls===null){if(qa===null)throw Error(t(308));Ls=n,qa.dependencies={lanes:0,firstContext:n}}else Ls=Ls.next=n;return i}var Wr=null;function iu(n){Wr===null?Wr=[n]:Wr.push(n)}function sp(n,i,a,c){var p=i.interleaved;return p===null?(a.next=a,iu(i)):(a.next=p.next,p.next=a),i.interleaved=a,Gi(n,c)}function Gi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var _r=!1;function ru(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function op(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ji(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function xr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,Gi(n,a)}return p=c.interleaved,p===null?(i.next=i,iu(c)):(i.next=p.next,p.next=i),c.interleaved=i,Gi(n,a)}function Ya(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,_c(n,a)}}function ap(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var p=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?p=_=T:_=_.next=T,a=a.next}while(a!==null);_===null?p=_=i:_=_.next=i}else p=_=i;a={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:_,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function $a(n,i,a,c){var p=n.updateQueue;_r=!1;var _=p.firstBaseUpdate,T=p.lastBaseUpdate,U=p.shared.pending;if(U!==null){p.shared.pending=null;var V=U,se=V.next;V.next=null,T===null?_=se:T.next=se,T=V;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,U=ye.lastBaseUpdate,U!==T&&(U===null?ye.firstBaseUpdate=se:U.next=se,ye.lastBaseUpdate=V))}if(_!==null){var Ee=p.baseState;T=0,ye=se=V=null,U=_;do{var xe=U.lane,Ie=U.eventTime;if((c&xe)===xe){ye!==null&&(ye=ye.next={eventTime:Ie,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var Ve=n,Ge=U;switch(xe=i,Ie=a,Ge.tag){case 1:if(Ve=Ge.payload,typeof Ve=="function"){Ee=Ve.call(Ie,Ee,xe);break e}Ee=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=Ge.payload,xe=typeof Ve=="function"?Ve.call(Ie,Ee,xe):Ve,xe==null)break e;Ee=K({},Ee,xe);break e;case 2:_r=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,xe=p.effects,xe===null?p.effects=[U]:xe.push(U))}else Ie={eventTime:Ie,lane:xe,tag:U.tag,payload:U.payload,callback:U.callback,next:null},ye===null?(se=ye=Ie,V=Ee):ye=ye.next=Ie,T|=xe;if(U=U.next,U===null){if(U=p.shared.pending,U===null)break;xe=U,U=xe.next,xe.next=null,p.lastBaseUpdate=xe,p.shared.pending=null}}while(!0);if(ye===null&&(V=Ee),p.baseState=V,p.firstBaseUpdate=se,p.lastBaseUpdate=ye,i=p.shared.interleaved,i!==null){p=i;do T|=p.lane,p=p.next;while(p!==i)}else _===null&&(p.shared.lanes=0);Yr|=T,n.lanes=T,n.memoizedState=Ee}}function lp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],p=c.callback;if(p!==null){if(c.callback=null,c=a,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var Bo={},bi=mr(Bo),zo=mr(Bo),Vo=mr(Bo);function Xr(n){if(n===Bo)throw Error(t(174));return n}function su(n,i){switch(zt(Vo,i),zt(zo,n),zt(bi,Bo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ze(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=ze(i,n)}Ht(bi),zt(bi,i)}function Is(){Ht(bi),Ht(zo),Ht(Vo)}function cp(n){Xr(Vo.current);var i=Xr(bi.current),a=ze(i,n.type);i!==a&&(zt(zo,n),zt(bi,a))}function ou(n){zo.current===n&&(Ht(bi),Ht(zo))}var Wt=mr(0);function Ka(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var au=[];function lu(){for(var n=0;n<au.length;n++)au[n]._workInProgressVersionPrimary=null;au.length=0}var Za=b.ReactCurrentDispatcher,cu=b.ReactCurrentBatchConfig,qr=0,Xt=null,sn=null,un=null,Qa=!1,Ho=!1,Go=0,h_=0;function Sn(){throw Error(t(321))}function uu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!hi(n[a],i[a]))return!1;return!0}function hu(n,i,a,c,p,_){if(qr=_,Xt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Za.current=n===null||n.memoizedState===null?m_:g_,n=a(c,p),Ho){_=0;do{if(Ho=!1,Go=0,25<=_)throw Error(t(301));_+=1,un=sn=null,i.updateQueue=null,Za.current=v_,n=a(c,p)}while(Ho)}if(Za.current=tl,i=sn!==null&&sn.next!==null,qr=0,un=sn=Xt=null,Qa=!1,i)throw Error(t(300));return n}function du(){var n=Go!==0;return Go=0,n}function Ci(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?Xt.memoizedState=un=n:un=un.next=n,un}function ti(){if(sn===null){var n=Xt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var i=un===null?Xt.memoizedState:un.next;if(i!==null)un=i,sn=n;else{if(n===null)throw Error(t(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},un===null?Xt.memoizedState=un=n:un=un.next=n}return un}function jo(n,i){return typeof i=="function"?i(n):i}function fu(n){var i=ti(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=sn,p=c.baseQueue,_=a.pending;if(_!==null){if(p!==null){var T=p.next;p.next=_.next,_.next=T}c.baseQueue=p=_,a.pending=null}if(p!==null){_=p.next,c=c.baseState;var U=T=null,V=null,se=_;do{var ye=se.lane;if((qr&ye)===ye)V!==null&&(V=V.next={lane:0,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null}),c=se.hasEagerState?se.eagerState:n(c,se.action);else{var Ee={lane:ye,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null};V===null?(U=V=Ee,T=c):V=V.next=Ee,Xt.lanes|=ye,Yr|=ye}se=se.next}while(se!==null&&se!==_);V===null?T=c:V.next=U,hi(c,i.memoizedState)||(Fn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=V,a.lastRenderedState=c}if(n=a.interleaved,n!==null){p=n;do _=p.lane,Xt.lanes|=_,Yr|=_,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function pu(n){var i=ti(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,p=a.pending,_=i.memoizedState;if(p!==null){a.pending=null;var T=p=p.next;do _=n(_,T.action),T=T.next;while(T!==p);hi(_,i.memoizedState)||(Fn=!0),i.memoizedState=_,i.baseQueue===null&&(i.baseState=_),a.lastRenderedState=_}return[_,c]}function up(){}function hp(n,i){var a=Xt,c=ti(),p=i(),_=!hi(c.memoizedState,p);if(_&&(c.memoizedState=p,Fn=!0),c=c.queue,mu(pp.bind(null,a,c,n),[n]),c.getSnapshot!==i||_||un!==null&&un.memoizedState.tag&1){if(a.flags|=2048,Wo(9,fp.bind(null,a,c,p,i),void 0,null),hn===null)throw Error(t(349));(qr&30)!==0||dp(a,i,p)}return p}function dp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function fp(n,i,a,c){i.value=a,i.getSnapshot=c,mp(i)&&gp(n)}function pp(n,i,a){return a(function(){mp(i)&&gp(n)})}function mp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!hi(n,a)}catch{return!0}}function gp(n){var i=Gi(n,1);i!==null&&gi(i,n,1,-1)}function vp(n){var i=Ci();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:jo,lastRenderedState:n},i.queue=n,n=n.dispatch=p_.bind(null,Xt,n),[i.memoizedState,n]}function Wo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function _p(){return ti().memoizedState}function Ja(n,i,a,c){var p=Ci();Xt.flags|=n,p.memoizedState=Wo(1|i,a,void 0,c===void 0?null:c)}function el(n,i,a,c){var p=ti();c=c===void 0?null:c;var _=void 0;if(sn!==null){var T=sn.memoizedState;if(_=T.destroy,c!==null&&uu(c,T.deps)){p.memoizedState=Wo(i,a,_,c);return}}Xt.flags|=n,p.memoizedState=Wo(1|i,a,_,c)}function xp(n,i){return Ja(8390656,8,n,i)}function mu(n,i){return el(2048,8,n,i)}function yp(n,i){return el(4,2,n,i)}function Sp(n,i){return el(4,4,n,i)}function Ep(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Mp(n,i,a){return a=a!=null?a.concat([n]):null,el(4,4,Ep.bind(null,i,n),a)}function gu(){}function wp(n,i){var a=ti();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&uu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Tp(n,i){var a=ti();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&uu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Ap(n,i,a){return(qr&21)===0?(n.baseState&&(n.baseState=!1,Fn=!0),n.memoizedState=a):(hi(a,i)||(a=Cn(),Xt.lanes|=a,Yr|=a,n.baseState=!0),i)}function d_(n,i){var a=Dt;Dt=a!==0&&4>a?a:4,n(!0);var c=cu.transition;cu.transition={};try{n(!1),i()}finally{Dt=a,cu.transition=c}}function bp(){return ti().memoizedState}function f_(n,i,a){var c=Mr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Cp(n))Rp(i,a);else if(a=sp(n,i,a,c),a!==null){var p=Pn();gi(a,n,c,p),Pp(a,i,c)}}function p_(n,i,a){var c=Mr(n),p={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Cp(n))Rp(i,p);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=i.lastRenderedReducer,_!==null))try{var T=i.lastRenderedState,U=_(T,a);if(p.hasEagerState=!0,p.eagerState=U,hi(U,T)){var V=i.interleaved;V===null?(p.next=p,iu(i)):(p.next=V.next,V.next=p),i.interleaved=p;return}}catch{}finally{}a=sp(n,i,p,c),a!==null&&(p=Pn(),gi(a,n,c,p),Pp(a,i,c))}}function Cp(n){var i=n.alternate;return n===Xt||i!==null&&i===Xt}function Rp(n,i){Ho=Qa=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Pp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,_c(n,a)}}var tl={readContext:ei,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useInsertionEffect:Sn,useLayoutEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useMutableSource:Sn,useSyncExternalStore:Sn,useId:Sn,unstable_isNewReconciler:!1},m_={readContext:ei,useCallback:function(n,i){return Ci().memoizedState=[n,i===void 0?null:i],n},useContext:ei,useEffect:xp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Ja(4194308,4,Ep.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Ja(4194308,4,n,i)},useInsertionEffect:function(n,i){return Ja(4,2,n,i)},useMemo:function(n,i){var a=Ci();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ci();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=f_.bind(null,Xt,n),[c.memoizedState,n]},useRef:function(n){var i=Ci();return n={current:n},i.memoizedState=n},useState:vp,useDebugValue:gu,useDeferredValue:function(n){return Ci().memoizedState=n},useTransition:function(){var n=vp(!1),i=n[0];return n=d_.bind(null,n[1]),Ci().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Xt,p=Ci();if(jt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),hn===null)throw Error(t(349));(qr&30)!==0||dp(c,i,a)}p.memoizedState=a;var _={value:a,getSnapshot:i};return p.queue=_,xp(pp.bind(null,c,_,n),[n]),c.flags|=2048,Wo(9,fp.bind(null,c,_,a,i),void 0,null),a},useId:function(){var n=Ci(),i=hn.identifierPrefix;if(jt){var a=Hi,c=Vi;a=(c&~(1<<32-ht(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Go++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=h_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},g_={readContext:ei,useCallback:wp,useContext:ei,useEffect:mu,useImperativeHandle:Mp,useInsertionEffect:yp,useLayoutEffect:Sp,useMemo:Tp,useReducer:fu,useRef:_p,useState:function(){return fu(jo)},useDebugValue:gu,useDeferredValue:function(n){var i=ti();return Ap(i,sn.memoizedState,n)},useTransition:function(){var n=fu(jo)[0],i=ti().memoizedState;return[n,i]},useMutableSource:up,useSyncExternalStore:hp,useId:bp,unstable_isNewReconciler:!1},v_={readContext:ei,useCallback:wp,useContext:ei,useEffect:mu,useImperativeHandle:Mp,useInsertionEffect:yp,useLayoutEffect:Sp,useMemo:Tp,useReducer:pu,useRef:_p,useState:function(){return pu(jo)},useDebugValue:gu,useDeferredValue:function(n){var i=ti();return sn===null?i.memoizedState=n:Ap(i,sn.memoizedState,n)},useTransition:function(){var n=pu(jo)[0],i=ti().memoizedState;return[n,i]},useMutableSource:up,useSyncExternalStore:hp,useId:bp,unstable_isNewReconciler:!1};function fi(n,i){if(n&&n.defaultProps){i=K({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function vu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:K({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var nl={isMounted:function(n){return(n=n._reactInternals)?wi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Pn(),p=Mr(n),_=ji(c,p);_.payload=i,a!=null&&(_.callback=a),i=xr(n,_,p),i!==null&&(gi(i,n,p,c),Ya(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Pn(),p=Mr(n),_=ji(c,p);_.tag=1,_.payload=i,a!=null&&(_.callback=a),i=xr(n,_,p),i!==null&&(gi(i,n,p,c),Ya(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Pn(),c=Mr(n),p=ji(a,c);p.tag=2,i!=null&&(p.callback=i),i=xr(n,p,c),i!==null&&(gi(i,n,c,a),Ya(i,n,c))}};function Np(n,i,a,c,p,_,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,_,T):i.prototype&&i.prototype.isPureReactComponent?!No(a,c)||!No(p,_):!0}function Lp(n,i,a){var c=!1,p=gr,_=i.contextType;return typeof _=="object"&&_!==null?_=ei(_):(p=Un(i)?Hr:yn.current,c=i.contextTypes,_=(c=c!=null)?bs(n,p):gr),i=new i(a,_),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=nl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=_),i}function Dp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&nl.enqueueReplaceState(i,i.state,null)}function _u(n,i,a,c){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},ru(n);var _=i.contextType;typeof _=="object"&&_!==null?p.context=ei(_):(_=Un(i)?Hr:yn.current,p.context=bs(n,_)),p.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(vu(n,i,_,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&nl.enqueueReplaceState(p,p.state,null),$a(n,a,p,c),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Us(n,i){try{var a="",c=i;do a+=pe(c),c=c.return;while(c);var p=a}catch(_){p=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:i,stack:p,digest:null}}function xu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function yu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var __=typeof WeakMap=="function"?WeakMap:Map;function Ip(n,i,a){a=ji(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){cl||(cl=!0,Uu=c),yu(n,i)},a}function Up(n,i,a){a=ji(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var p=i.value;a.payload=function(){return c(p)},a.callback=function(){yu(n,i)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){yu(n,i),typeof c!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function Fp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new __;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(a)||(p.add(a),n=L_.bind(null,n,i,a),i.then(n,n))}function Op(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function kp(n,i,a,c,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=ji(-1,1),i.tag=2,xr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var x_=b.ReactCurrentOwner,Fn=!1;function Rn(n,i,a,c){i.child=n===null?rp(i,null,a,c):Ns(i,n.child,a,c)}function Bp(n,i,a,c,p){a=a.render;var _=i.ref;return Ds(i,p),c=hu(n,i,a,c,_,p),a=du(),n!==null&&!Fn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Wi(n,i,p)):(jt&&a&&Yc(i),i.flags|=1,Rn(n,i,c,p),i.child)}function zp(n,i,a,c,p){if(n===null){var _=a.type;return typeof _=="function"&&!Hu(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=_,Vp(n,i,_,c,p)):(n=ml(a.type,null,c,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(_=n.child,(n.lanes&p)===0){var T=_.memoizedProps;if(a=a.compare,a=a!==null?a:No,a(T,c)&&n.ref===i.ref)return Wi(n,i,p)}return i.flags|=1,n=Tr(_,c),n.ref=i.ref,n.return=i,i.child=n}function Vp(n,i,a,c,p){if(n!==null){var _=n.memoizedProps;if(No(_,c)&&n.ref===i.ref)if(Fn=!1,i.pendingProps=c=_,(n.lanes&p)!==0)(n.flags&131072)!==0&&(Fn=!0);else return i.lanes=n.lanes,Wi(n,i,p)}return Su(n,i,a,c,p)}function Hp(n,i,a){var c=i.pendingProps,p=c.children,_=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(Os,qn),qn|=a;else{if((a&1073741824)===0)return n=_!==null?_.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,zt(Os,qn),qn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=_!==null?_.baseLanes:a,zt(Os,qn),qn|=c}else _!==null?(c=_.baseLanes|a,i.memoizedState=null):c=a,zt(Os,qn),qn|=c;return Rn(n,i,p,a),i.child}function Gp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Su(n,i,a,c,p){var _=Un(a)?Hr:yn.current;return _=bs(i,_),Ds(i,p),a=hu(n,i,a,c,_,p),c=du(),n!==null&&!Fn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Wi(n,i,p)):(jt&&c&&Yc(i),i.flags|=1,Rn(n,i,a,p),i.child)}function jp(n,i,a,c,p){if(Un(a)){var _=!0;za(i)}else _=!1;if(Ds(i,p),i.stateNode===null)rl(n,i),Lp(i,a,c),_u(i,a,c,p),c=!0;else if(n===null){var T=i.stateNode,U=i.memoizedProps;T.props=U;var V=T.context,se=a.contextType;typeof se=="object"&&se!==null?se=ei(se):(se=Un(a)?Hr:yn.current,se=bs(i,se));var ye=a.getDerivedStateFromProps,Ee=typeof ye=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ee||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==c||V!==se)&&Dp(i,T,c,se),_r=!1;var xe=i.memoizedState;T.state=xe,$a(i,c,T,p),V=i.memoizedState,U!==c||xe!==V||In.current||_r?(typeof ye=="function"&&(vu(i,a,ye,c),V=i.memoizedState),(U=_r||Np(i,a,U,c,xe,V,se))?(Ee||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=V),T.props=c,T.state=V,T.context=se,c=U):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,op(n,i),U=i.memoizedProps,se=i.type===i.elementType?U:fi(i.type,U),T.props=se,Ee=i.pendingProps,xe=T.context,V=a.contextType,typeof V=="object"&&V!==null?V=ei(V):(V=Un(a)?Hr:yn.current,V=bs(i,V));var Ie=a.getDerivedStateFromProps;(ye=typeof Ie=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==Ee||xe!==V)&&Dp(i,T,c,V),_r=!1,xe=i.memoizedState,T.state=xe,$a(i,c,T,p);var Ve=i.memoizedState;U!==Ee||xe!==Ve||In.current||_r?(typeof Ie=="function"&&(vu(i,a,Ie,c),Ve=i.memoizedState),(se=_r||Np(i,a,se,c,xe,Ve,V)||!1)?(ye||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,Ve,V),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,Ve,V)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||U===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ve),T.props=c,T.state=Ve,T.context=V,c=se):(typeof T.componentDidUpdate!="function"||U===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),c=!1)}return Eu(n,i,a,c,_,p)}function Eu(n,i,a,c,p,_){Gp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return p&&$f(i,a,!1),Wi(n,i,_);c=i.stateNode,x_.current=i;var U=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Ns(i,n.child,null,_),i.child=Ns(i,null,U,_)):Rn(n,i,U,_),i.memoizedState=c.state,p&&$f(i,a,!0),i.child}function Wp(n){var i=n.stateNode;i.pendingContext?qf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&qf(n,i.context,!1),su(n,i.containerInfo)}function Xp(n,i,a,c,p){return Ps(),Qc(p),i.flags|=256,Rn(n,i,a,c),i.child}var Mu={dehydrated:null,treeContext:null,retryLane:0};function wu(n){return{baseLanes:n,cachePool:null,transitions:null}}function qp(n,i,a){var c=i.pendingProps,p=Wt.current,_=!1,T=(i.flags&128)!==0,U;if((U=T)||(U=n!==null&&n.memoizedState===null?!1:(p&2)!==0),U?(_=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),zt(Wt,p&1),n===null)return Zc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,_?(c=i.mode,_=i.child,T={mode:"hidden",children:T},(c&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=T):_=gl(T,c,0,null),n=Qr(n,c,a,null),_.return=i,n.return=i,_.sibling=n,i.child=_,i.child.memoizedState=wu(a),i.memoizedState=Mu,n):Tu(i,T));if(p=n.memoizedState,p!==null&&(U=p.dehydrated,U!==null))return y_(n,i,T,c,U,p,a);if(_){_=c.fallback,T=i.mode,p=n.child,U=p.sibling;var V={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==p?(c=i.child,c.childLanes=0,c.pendingProps=V,i.deletions=null):(c=Tr(p,V),c.subtreeFlags=p.subtreeFlags&14680064),U!==null?_=Tr(U,_):(_=Qr(_,T,a,null),_.flags|=2),_.return=i,c.return=i,c.sibling=_,i.child=c,c=_,_=i.child,T=n.child.memoizedState,T=T===null?wu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},_.memoizedState=T,_.childLanes=n.childLanes&~a,i.memoizedState=Mu,c}return _=n.child,n=_.sibling,c=Tr(_,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Tu(n,i){return i=gl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function il(n,i,a,c){return c!==null&&Qc(c),Ns(i,n.child,null,a),n=Tu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function y_(n,i,a,c,p,_,T){if(a)return i.flags&256?(i.flags&=-257,c=xu(Error(t(422))),il(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(_=c.fallback,p=i.mode,c=gl({mode:"visible",children:c.children},p,0,null),_=Qr(_,p,T,null),_.flags|=2,c.return=i,_.return=i,c.sibling=_,i.child=c,(i.mode&1)!==0&&Ns(i,n.child,null,T),i.child.memoizedState=wu(T),i.memoizedState=Mu,_);if((i.mode&1)===0)return il(n,i,T,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var U=c.dgst;return c=U,_=Error(t(419)),c=xu(_,c,void 0),il(n,i,T,c)}if(U=(T&n.childLanes)!==0,Fn||U){if(c=hn,c!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|T))!==0?0:p,p!==0&&p!==_.retryLane&&(_.retryLane=p,Gi(n,p),gi(c,n,p,-1))}return Vu(),c=xu(Error(t(421))),il(n,i,T,c)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=D_.bind(null,n),p._reactRetry=i,null):(n=_.treeContext,Xn=pr(p.nextSibling),Wn=i,jt=!0,di=null,n!==null&&(Qn[Jn++]=Vi,Qn[Jn++]=Hi,Qn[Jn++]=Gr,Vi=n.id,Hi=n.overflow,Gr=i),i=Tu(i,c.children),i.flags|=4096,i)}function Yp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),nu(n.return,i,a)}function Au(n,i,a,c,p){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:p}:(_.isBackwards=i,_.rendering=null,_.renderingStartTime=0,_.last=c,_.tail=a,_.tailMode=p)}function $p(n,i,a){var c=i.pendingProps,p=c.revealOrder,_=c.tail;if(Rn(n,i,c.children,a),c=Wt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Yp(n,a,i);else if(n.tag===19)Yp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(zt(Wt,c),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&Ka(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),Au(i,!1,p,a,_);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&Ka(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}Au(i,!0,a,null,_);break;case"together":Au(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function rl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Wi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Yr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Tr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Tr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function S_(n,i,a){switch(i.tag){case 3:Wp(i),Ps();break;case 5:cp(i);break;case 1:Un(i.type)&&za(i);break;case 4:su(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,p=i.memoizedProps.value;zt(Xa,c._currentValue),c._currentValue=p;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(zt(Wt,Wt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?qp(n,i,a):(zt(Wt,Wt.current&1),n=Wi(n,i,a),n!==null?n.sibling:null);zt(Wt,Wt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return $p(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),zt(Wt,Wt.current),c)break;return null;case 22:case 23:return i.lanes=0,Hp(n,i,a)}return Wi(n,i,a)}var Kp,bu,Zp,Qp;Kp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},bu=function(){},Zp=function(n,i,a,c){var p=n.memoizedProps;if(p!==c){n=i.stateNode,Xr(bi.current);var _=null;switch(a){case"input":p=Y(n,p),c=Y(n,c),_=[];break;case"select":p=K({},p,{value:void 0}),c=K({},c,{value:void 0}),_=[];break;case"textarea":p=A(n,p),c=A(n,c),_=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Oa)}ut(a,c);var T;a=null;for(se in p)if(!c.hasOwnProperty(se)&&p.hasOwnProperty(se)&&p[se]!=null)if(se==="style"){var U=p[se];for(T in U)U.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else se!=="dangerouslySetInnerHTML"&&se!=="children"&&se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&se!=="autoFocus"&&(o.hasOwnProperty(se)?_||(_=[]):(_=_||[]).push(se,null));for(se in c){var V=c[se];if(U=p!=null?p[se]:void 0,c.hasOwnProperty(se)&&V!==U&&(V!=null||U!=null))if(se==="style")if(U){for(T in U)!U.hasOwnProperty(T)||V&&V.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in V)V.hasOwnProperty(T)&&U[T]!==V[T]&&(a||(a={}),a[T]=V[T])}else a||(_||(_=[]),_.push(se,a)),a=V;else se==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,U=U?U.__html:void 0,V!=null&&U!==V&&(_=_||[]).push(se,V)):se==="children"?typeof V!="string"&&typeof V!="number"||(_=_||[]).push(se,""+V):se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&(o.hasOwnProperty(se)?(V!=null&&se==="onScroll"&&Vt("scroll",n),_||U===V||(_=[])):(_=_||[]).push(se,V))}a&&(_=_||[]).push("style",a);var se=_;(i.updateQueue=se)&&(i.flags|=4)}},Qp=function(n,i,a,c){a!==c&&(i.flags|=4)};function Xo(n,i){if(!jt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function En(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function E_(n,i,a){var c=i.pendingProps;switch($c(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(i),null;case 1:return Un(i.type)&&Ba(),En(i),null;case 3:return c=i.stateNode,Is(),Ht(In),Ht(yn),lu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(ja(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,di!==null&&(ku(di),di=null))),bu(n,i),En(i),null;case 5:ou(i);var p=Xr(Vo.current);if(a=i.type,n!==null&&i.stateNode!=null)Zp(n,i,a,c,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return En(i),null}if(n=Xr(bi.current),ja(i)){c=i.stateNode,a=i.type;var _=i.memoizedProps;switch(c[Ai]=i,c[Fo]=_,n=(i.mode&1)!==0,a){case"dialog":Vt("cancel",c),Vt("close",c);break;case"iframe":case"object":case"embed":Vt("load",c);break;case"video":case"audio":for(p=0;p<Do.length;p++)Vt(Do[p],c);break;case"source":Vt("error",c);break;case"img":case"image":case"link":Vt("error",c),Vt("load",c);break;case"details":Vt("toggle",c);break;case"input":mn(c,_),Vt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!_.multiple},Vt("invalid",c);break;case"textarea":ne(c,_),Vt("invalid",c)}ut(a,_),p=null;for(var T in _)if(_.hasOwnProperty(T)){var U=_[T];T==="children"?typeof U=="string"?c.textContent!==U&&(_.suppressHydrationWarning!==!0&&Fa(c.textContent,U,n),p=["children",U]):typeof U=="number"&&c.textContent!==""+U&&(_.suppressHydrationWarning!==!0&&Fa(c.textContent,U,n),p=["children",""+U]):o.hasOwnProperty(T)&&U!=null&&T==="onScroll"&&Vt("scroll",c)}switch(a){case"input":Nt(c),Ze(c,_,!0);break;case"textarea":Nt(c),_e(c);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(c.onclick=Oa)}c=p,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=fe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[Ai]=i,n[Fo]=c,Kp(n,i,!1,!1),i.stateNode=n;e:{switch(T=it(a,c),a){case"dialog":Vt("cancel",n),Vt("close",n),p=c;break;case"iframe":case"object":case"embed":Vt("load",n),p=c;break;case"video":case"audio":for(p=0;p<Do.length;p++)Vt(Do[p],n);p=c;break;case"source":Vt("error",n),p=c;break;case"img":case"image":case"link":Vt("error",n),Vt("load",n),p=c;break;case"details":Vt("toggle",n),p=c;break;case"input":mn(n,c),p=Y(n,c),Vt("invalid",n);break;case"option":p=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},p=K({},c,{value:void 0}),Vt("invalid",n);break;case"textarea":ne(n,c),p=A(n,c),Vt("invalid",n);break;default:p=c}ut(a,p),U=p;for(_ in U)if(U.hasOwnProperty(_)){var V=U[_];_==="style"?nt(n,V):_==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&De(n,V)):_==="children"?typeof V=="string"?(a!=="textarea"||V!=="")&&ct(n,V):typeof V=="number"&&ct(n,""+V):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?V!=null&&_==="onScroll"&&Vt("scroll",n):V!=null&&P(n,_,V,T))}switch(a){case"input":Nt(n),Ze(n,c,!1);break;case"textarea":Nt(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Re(c.value));break;case"select":n.multiple=!!c.multiple,_=c.value,_!=null?D(n,!!c.multiple,_,!1):c.defaultValue!=null&&D(n,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=Oa)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return En(i),null;case 6:if(n&&i.stateNode!=null)Qp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Xr(Vo.current),Xr(bi.current),ja(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ai]=i,(_=c.nodeValue!==a)&&(n=Wn,n!==null))switch(n.tag){case 3:Fa(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Fa(c.nodeValue,a,(n.mode&1)!==0)}_&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ai]=i,i.stateNode=c}return En(i),null;case 13:if(Ht(Wt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(jt&&Xn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)tp(),Ps(),i.flags|=98560,_=!1;else if(_=ja(i),c!==null&&c.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=i.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Ai]=i}else Ps(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;En(i),_=!1}else di!==null&&(ku(di),di=null),_=!0;if(!_)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Wt.current&1)!==0?on===0&&(on=3):Vu())),i.updateQueue!==null&&(i.flags|=4),En(i),null);case 4:return Is(),bu(n,i),n===null&&Io(i.stateNode.containerInfo),En(i),null;case 10:return tu(i.type._context),En(i),null;case 17:return Un(i.type)&&Ba(),En(i),null;case 19:if(Ht(Wt),_=i.memoizedState,_===null)return En(i),null;if(c=(i.flags&128)!==0,T=_.rendering,T===null)if(c)Xo(_,!1);else{if(on!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Ka(n),T!==null){for(i.flags|=128,Xo(_,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)_=a,n=c,_.flags&=14680066,T=_.alternate,T===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=T.childLanes,_.lanes=T.lanes,_.child=T.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=T.memoizedProps,_.memoizedState=T.memoizedState,_.updateQueue=T.updateQueue,_.type=T.type,n=T.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return zt(Wt,Wt.current&1|2),i.child}n=n.sibling}_.tail!==null&&Te()>ks&&(i.flags|=128,c=!0,Xo(_,!1),i.lanes=4194304)}else{if(!c)if(n=Ka(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Xo(_,!0),_.tail===null&&_.tailMode==="hidden"&&!T.alternate&&!jt)return En(i),null}else 2*Te()-_.renderingStartTime>ks&&a!==1073741824&&(i.flags|=128,c=!0,Xo(_,!1),i.lanes=4194304);_.isBackwards?(T.sibling=i.child,i.child=T):(a=_.last,a!==null?a.sibling=T:i.child=T,_.last=T)}return _.tail!==null?(i=_.tail,_.rendering=i,_.tail=i.sibling,_.renderingStartTime=Te(),i.sibling=null,a=Wt.current,zt(Wt,c?a&1|2:a&1),i):(En(i),null);case 22:case 23:return zu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(qn&1073741824)!==0&&(En(i),i.subtreeFlags&6&&(i.flags|=8192)):En(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function M_(n,i){switch($c(i),i.tag){case 1:return Un(i.type)&&Ba(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Is(),Ht(In),Ht(yn),lu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return ou(i),null;case 13:if(Ht(Wt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ps()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ht(Wt),null;case 4:return Is(),null;case 10:return tu(i.type._context),null;case 22:case 23:return zu(),null;case 24:return null;default:return null}}var sl=!1,Mn=!1,w_=typeof WeakSet=="function"?WeakSet:Set,Be=null;function Fs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Yt(n,i,c)}else a.current=null}function Cu(n,i,a){try{a()}catch(c){Yt(n,i,c)}}var Jp=!1;function T_(n,i){if(zc=Ta,n=Nf(),Lc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var p=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var T=0,U=-1,V=-1,se=0,ye=0,Ee=n,xe=null;t:for(;;){for(var Ie;Ee!==a||p!==0&&Ee.nodeType!==3||(U=T+p),Ee!==_||c!==0&&Ee.nodeType!==3||(V=T+c),Ee.nodeType===3&&(T+=Ee.nodeValue.length),(Ie=Ee.firstChild)!==null;)xe=Ee,Ee=Ie;for(;;){if(Ee===n)break t;if(xe===a&&++se===p&&(U=T),xe===_&&++ye===c&&(V=T),(Ie=Ee.nextSibling)!==null)break;Ee=xe,xe=Ee.parentNode}Ee=Ie}a=U===-1||V===-1?null:{start:U,end:V}}else a=null}a=a||{start:0,end:0}}else a=null;for(Vc={focusedElem:n,selectionRange:a},Ta=!1,Be=i;Be!==null;)if(i=Be,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Be=n;else for(;Be!==null;){i=Be;try{var Ve=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var Ge=Ve.memoizedProps,Qt=Ve.memoizedState,Z=i.stateNode,G=Z.getSnapshotBeforeUpdate(i.elementType===i.type?Ge:fi(i.type,Ge),Qt);Z.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var te=i.stateNode.containerInfo;te.nodeType===1?te.textContent="":te.nodeType===9&&te.documentElement&&te.removeChild(te.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){Yt(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,Be=n;break}Be=i.return}return Ve=Jp,Jp=!1,Ve}function qo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&n)===n){var _=p.destroy;p.destroy=void 0,_!==void 0&&Cu(i,a,_)}p=p.next}while(p!==c)}}function ol(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Ru(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function em(n){var i=n.alternate;i!==null&&(n.alternate=null,em(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ai],delete i[Fo],delete i[Wc],delete i[a_],delete i[l_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function tm(n){return n.tag===5||n.tag===3||n.tag===4}function nm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||tm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Pu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Oa));else if(c!==4&&(n=n.child,n!==null))for(Pu(n,i,a),n=n.sibling;n!==null;)Pu(n,i,a),n=n.sibling}function Nu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Nu(n,i,a),n=n.sibling;n!==null;)Nu(n,i,a),n=n.sibling}var gn=null,pi=!1;function yr(n,i,a){for(a=a.child;a!==null;)im(n,i,a),a=a.sibling}function im(n,i,a){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Lt,a)}catch{}switch(a.tag){case 5:Mn||Fs(a,i);case 6:var c=gn,p=pi;gn=null,yr(n,i,a),gn=c,pi=p,gn!==null&&(pi?(n=gn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):gn.removeChild(a.stateNode));break;case 18:gn!==null&&(pi?(n=gn,a=a.stateNode,n.nodeType===8?jc(n.parentNode,a):n.nodeType===1&&jc(n,a),To(n)):jc(gn,a.stateNode));break;case 4:c=gn,p=pi,gn=a.stateNode.containerInfo,pi=!0,yr(n,i,a),gn=c,pi=p;break;case 0:case 11:case 14:case 15:if(!Mn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var _=p,T=_.destroy;_=_.tag,T!==void 0&&((_&2)!==0||(_&4)!==0)&&Cu(a,i,T),p=p.next}while(p!==c)}yr(n,i,a);break;case 1:if(!Mn&&(Fs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(U){Yt(a,i,U)}yr(n,i,a);break;case 21:yr(n,i,a);break;case 22:a.mode&1?(Mn=(c=Mn)||a.memoizedState!==null,yr(n,i,a),Mn=c):yr(n,i,a);break;default:yr(n,i,a)}}function rm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new w_),i.forEach(function(c){var p=I_.bind(null,n,c);a.has(c)||(a.add(c),c.then(p,p))})}}function mi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var p=a[c];try{var _=n,T=i,U=T;e:for(;U!==null;){switch(U.tag){case 5:gn=U.stateNode,pi=!1;break e;case 3:gn=U.stateNode.containerInfo,pi=!0;break e;case 4:gn=U.stateNode.containerInfo,pi=!0;break e}U=U.return}if(gn===null)throw Error(t(160));im(_,T,p),gn=null,pi=!1;var V=p.alternate;V!==null&&(V.return=null),p.return=null}catch(se){Yt(p,i,se)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)sm(i,n),i=i.sibling}function sm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(mi(i,n),Ri(n),c&4){try{qo(3,n,n.return),ol(3,n)}catch(Ge){Yt(n,n.return,Ge)}try{qo(5,n,n.return)}catch(Ge){Yt(n,n.return,Ge)}}break;case 1:mi(i,n),Ri(n),c&512&&a!==null&&Fs(a,a.return);break;case 5:if(mi(i,n),Ri(n),c&512&&a!==null&&Fs(a,a.return),n.flags&32){var p=n.stateNode;try{ct(p,"")}catch(Ge){Yt(n,n.return,Ge)}}if(c&4&&(p=n.stateNode,p!=null)){var _=n.memoizedProps,T=a!==null?a.memoizedProps:_,U=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{U==="input"&&_.type==="radio"&&_.name!=null&&mt(p,_),it(U,T);var se=it(U,_);for(T=0;T<V.length;T+=2){var ye=V[T],Ee=V[T+1];ye==="style"?nt(p,Ee):ye==="dangerouslySetInnerHTML"?De(p,Ee):ye==="children"?ct(p,Ee):P(p,ye,Ee,se)}switch(U){case"input":dt(p,_);break;case"textarea":ge(p,_);break;case"select":var xe=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!_.multiple;var Ie=_.value;Ie!=null?D(p,!!_.multiple,Ie,!1):xe!==!!_.multiple&&(_.defaultValue!=null?D(p,!!_.multiple,_.defaultValue,!0):D(p,!!_.multiple,_.multiple?[]:"",!1))}p[Fo]=_}catch(Ge){Yt(n,n.return,Ge)}}break;case 6:if(mi(i,n),Ri(n),c&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,_=n.memoizedProps;try{p.nodeValue=_}catch(Ge){Yt(n,n.return,Ge)}}break;case 3:if(mi(i,n),Ri(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{To(i.containerInfo)}catch(Ge){Yt(n,n.return,Ge)}break;case 4:mi(i,n),Ri(n);break;case 13:mi(i,n),Ri(n),p=n.child,p.flags&8192&&(_=p.memoizedState!==null,p.stateNode.isHidden=_,!_||p.alternate!==null&&p.alternate.memoizedState!==null||(Iu=Te())),c&4&&rm(n);break;case 22:if(ye=a!==null&&a.memoizedState!==null,n.mode&1?(Mn=(se=Mn)||ye,mi(i,n),Mn=se):mi(i,n),Ri(n),c&8192){if(se=n.memoizedState!==null,(n.stateNode.isHidden=se)&&!ye&&(n.mode&1)!==0)for(Be=n,ye=n.child;ye!==null;){for(Ee=Be=ye;Be!==null;){switch(xe=Be,Ie=xe.child,xe.tag){case 0:case 11:case 14:case 15:qo(4,xe,xe.return);break;case 1:Fs(xe,xe.return);var Ve=xe.stateNode;if(typeof Ve.componentWillUnmount=="function"){c=xe,a=xe.return;try{i=c,Ve.props=i.memoizedProps,Ve.state=i.memoizedState,Ve.componentWillUnmount()}catch(Ge){Yt(c,a,Ge)}}break;case 5:Fs(xe,xe.return);break;case 22:if(xe.memoizedState!==null){lm(Ee);continue}}Ie!==null?(Ie.return=xe,Be=Ie):lm(Ee)}ye=ye.sibling}e:for(ye=null,Ee=n;;){if(Ee.tag===5){if(ye===null){ye=Ee;try{p=Ee.stateNode,se?(_=p.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(U=Ee.stateNode,V=Ee.memoizedProps.style,T=V!=null&&V.hasOwnProperty("display")?V.display:null,U.style.display=Qe("display",T))}catch(Ge){Yt(n,n.return,Ge)}}}else if(Ee.tag===6){if(ye===null)try{Ee.stateNode.nodeValue=se?"":Ee.memoizedProps}catch(Ge){Yt(n,n.return,Ge)}}else if((Ee.tag!==22&&Ee.tag!==23||Ee.memoizedState===null||Ee===n)&&Ee.child!==null){Ee.child.return=Ee,Ee=Ee.child;continue}if(Ee===n)break e;for(;Ee.sibling===null;){if(Ee.return===null||Ee.return===n)break e;ye===Ee&&(ye=null),Ee=Ee.return}ye===Ee&&(ye=null),Ee.sibling.return=Ee.return,Ee=Ee.sibling}}break;case 19:mi(i,n),Ri(n),c&4&&rm(n);break;case 21:break;default:mi(i,n),Ri(n)}}function Ri(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(tm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(ct(p,""),c.flags&=-33);var _=nm(n);Nu(n,_,p);break;case 3:case 4:var T=c.stateNode.containerInfo,U=nm(n);Pu(n,U,T);break;default:throw Error(t(161))}}catch(V){Yt(n,n.return,V)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function A_(n,i,a){Be=n,om(n)}function om(n,i,a){for(var c=(n.mode&1)!==0;Be!==null;){var p=Be,_=p.child;if(p.tag===22&&c){var T=p.memoizedState!==null||sl;if(!T){var U=p.alternate,V=U!==null&&U.memoizedState!==null||Mn;U=sl;var se=Mn;if(sl=T,(Mn=V)&&!se)for(Be=p;Be!==null;)T=Be,V=T.child,T.tag===22&&T.memoizedState!==null?cm(p):V!==null?(V.return=T,Be=V):cm(p);for(;_!==null;)Be=_,om(_),_=_.sibling;Be=p,sl=U,Mn=se}am(n)}else(p.subtreeFlags&8772)!==0&&_!==null?(_.return=p,Be=_):am(n)}}function am(n){for(;Be!==null;){var i=Be;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Mn||ol(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Mn)if(a===null)c.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:fi(i.type,a.memoizedProps);c.componentDidUpdate(p,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var _=i.updateQueue;_!==null&&lp(i,_,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}lp(i,T,a)}break;case 5:var U=i.stateNode;if(a===null&&i.flags&4){a=U;var V=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&a.focus();break;case"img":V.src&&(a.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var se=i.alternate;if(se!==null){var ye=se.memoizedState;if(ye!==null){var Ee=ye.dehydrated;Ee!==null&&To(Ee)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Mn||i.flags&512&&Ru(i)}catch(xe){Yt(i,i.return,xe)}}if(i===n){Be=null;break}if(a=i.sibling,a!==null){a.return=i.return,Be=a;break}Be=i.return}}function lm(n){for(;Be!==null;){var i=Be;if(i===n){Be=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Be=a;break}Be=i.return}}function cm(n){for(;Be!==null;){var i=Be;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{ol(4,i)}catch(V){Yt(i,a,V)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var p=i.return;try{c.componentDidMount()}catch(V){Yt(i,p,V)}}var _=i.return;try{Ru(i)}catch(V){Yt(i,_,V)}break;case 5:var T=i.return;try{Ru(i)}catch(V){Yt(i,T,V)}}}catch(V){Yt(i,i.return,V)}if(i===n){Be=null;break}var U=i.sibling;if(U!==null){U.return=i.return,Be=U;break}Be=i.return}}var b_=Math.ceil,al=b.ReactCurrentDispatcher,Lu=b.ReactCurrentOwner,ni=b.ReactCurrentBatchConfig,Tt=0,hn=null,Jt=null,vn=0,qn=0,Os=mr(0),on=0,Yo=null,Yr=0,ll=0,Du=0,$o=null,On=null,Iu=0,ks=1/0,Xi=null,cl=!1,Uu=null,Sr=null,ul=!1,Er=null,hl=0,Ko=0,Fu=null,dl=-1,fl=0;function Pn(){return(Tt&6)!==0?Te():dl!==-1?dl:dl=Te()}function Mr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&vn!==0?vn&-vn:u_.transition!==null?(fl===0&&(fl=Cn()),fl):(n=Dt,n!==0||(n=window.event,n=n===void 0?16:hf(n.type)),n)}function gi(n,i,a,c){if(50<Ko)throw Ko=0,Fu=null,Error(t(185));Dn(n,a,c),((Tt&2)===0||n!==hn)&&(n===hn&&((Tt&2)===0&&(ll|=a),on===4&&wr(n,vn)),kn(n,c),a===1&&Tt===0&&(i.mode&1)===0&&(ks=Te()+500,Va&&vr()))}function kn(n,i){var a=n.callbackNode;Kn(n,i);var c=Ti(n,n===hn?vn:0);if(c===0)a!==null&&ae(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&ae(a),i===1)n.tag===0?c_(hm.bind(null,n)):Kf(hm.bind(null,n)),s_(function(){(Tt&6)===0&&vr()}),a=null;else{switch(nf(c)){case 1:a=He;break;case 4:a=rt;break;case 16:a=ot;break;case 536870912:a=Mt;break;default:a=ot}a=xm(a,um.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function um(n,i){if(dl=-1,fl=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Bs()&&n.callbackNode!==a)return null;var c=Ti(n,n===hn?vn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=pl(n,c);else{i=c;var p=Tt;Tt|=2;var _=fm();(hn!==n||vn!==i)&&(Xi=null,ks=Te()+500,Kr(n,i));do try{P_();break}catch(U){dm(n,U)}while(!0);eu(),al.current=_,Tt=p,Jt!==null?i=0:(hn=null,vn=0,i=on)}if(i!==0){if(i===2&&(p=ki(n),p!==0&&(c=p,i=Ou(n,p))),i===1)throw a=Yo,Kr(n,0),wr(n,c),kn(n,Te()),a;if(i===6)wr(n,c);else{if(p=n.current.alternate,(c&30)===0&&!C_(p)&&(i=pl(n,c),i===2&&(_=ki(n),_!==0&&(c=_,i=Ou(n,_))),i===1))throw a=Yo,Kr(n,0),wr(n,c),kn(n,Te()),a;switch(n.finishedWork=p,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Zr(n,On,Xi);break;case 3:if(wr(n,c),(c&130023424)===c&&(i=Iu+500-Te(),10<i)){if(Ti(n,0)!==0)break;if(p=n.suspendedLanes,(p&c)!==c){Pn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=Gc(Zr.bind(null,n,On,Xi),i);break}Zr(n,On,Xi);break;case 4:if(wr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,p=-1;0<c;){var T=31-ht(c);_=1<<T,T=i[T],T>p&&(p=T),c&=~_}if(c=p,c=Te()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*b_(c/1960))-c,10<c){n.timeoutHandle=Gc(Zr.bind(null,n,On,Xi),c);break}Zr(n,On,Xi);break;case 5:Zr(n,On,Xi);break;default:throw Error(t(329))}}}return kn(n,Te()),n.callbackNode===a?um.bind(null,n):null}function Ou(n,i){var a=$o;return n.current.memoizedState.isDehydrated&&(Kr(n,i).flags|=256),n=pl(n,i),n!==2&&(i=On,On=a,i!==null&&ku(i)),n}function ku(n){On===null?On=n:On.push.apply(On,n)}function C_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var p=a[c],_=p.getSnapshot;p=p.value;try{if(!hi(_(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wr(n,i){for(i&=~Du,i&=~ll,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ht(i),c=1<<a;n[a]=-1,i&=~c}}function hm(n){if((Tt&6)!==0)throw Error(t(327));Bs();var i=Ti(n,0);if((i&1)===0)return kn(n,Te()),null;var a=pl(n,i);if(n.tag!==0&&a===2){var c=ki(n);c!==0&&(i=c,a=Ou(n,c))}if(a===1)throw a=Yo,Kr(n,0),wr(n,i),kn(n,Te()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Zr(n,On,Xi),kn(n,Te()),null}function Bu(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(ks=Te()+500,Va&&vr())}}function $r(n){Er!==null&&Er.tag===0&&(Tt&6)===0&&Bs();var i=Tt;Tt|=1;var a=ni.transition,c=Dt;try{if(ni.transition=null,Dt=1,n)return n()}finally{Dt=c,ni.transition=a,Tt=i,(Tt&6)===0&&vr()}}function zu(){qn=Os.current,Ht(Os)}function Kr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,r_(a)),Jt!==null)for(a=Jt.return;a!==null;){var c=a;switch($c(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ba();break;case 3:Is(),Ht(In),Ht(yn),lu();break;case 5:ou(c);break;case 4:Is();break;case 13:Ht(Wt);break;case 19:Ht(Wt);break;case 10:tu(c.type._context);break;case 22:case 23:zu()}a=a.return}if(hn=n,Jt=n=Tr(n.current,null),vn=qn=i,on=0,Yo=null,Du=ll=Yr=0,On=$o=null,Wr!==null){for(i=0;i<Wr.length;i++)if(a=Wr[i],c=a.interleaved,c!==null){a.interleaved=null;var p=c.next,_=a.pending;if(_!==null){var T=_.next;_.next=p,c.next=T}a.pending=c}Wr=null}return n}function dm(n,i){do{var a=Jt;try{if(eu(),Za.current=tl,Qa){for(var c=Xt.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}Qa=!1}if(qr=0,un=sn=Xt=null,Ho=!1,Go=0,Lu.current=null,a===null||a.return===null){on=1,Yo=i,Jt=null;break}e:{var _=n,T=a.return,U=a,V=i;if(i=vn,U.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var se=V,ye=U,Ee=ye.tag;if((ye.mode&1)===0&&(Ee===0||Ee===11||Ee===15)){var xe=ye.alternate;xe?(ye.updateQueue=xe.updateQueue,ye.memoizedState=xe.memoizedState,ye.lanes=xe.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Ie=Op(T);if(Ie!==null){Ie.flags&=-257,kp(Ie,T,U,_,i),Ie.mode&1&&Fp(_,se,i),i=Ie,V=se;var Ve=i.updateQueue;if(Ve===null){var Ge=new Set;Ge.add(V),i.updateQueue=Ge}else Ve.add(V);break e}else{if((i&1)===0){Fp(_,se,i),Vu();break e}V=Error(t(426))}}else if(jt&&U.mode&1){var Qt=Op(T);if(Qt!==null){(Qt.flags&65536)===0&&(Qt.flags|=256),kp(Qt,T,U,_,i),Qc(Us(V,U));break e}}_=V=Us(V,U),on!==4&&(on=2),$o===null?$o=[_]:$o.push(_),_=T;do{switch(_.tag){case 3:_.flags|=65536,i&=-i,_.lanes|=i;var Z=Ip(_,V,i);ap(_,Z);break e;case 1:U=V;var G=_.type,te=_.stateNode;if((_.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||te!==null&&typeof te.componentDidCatch=="function"&&(Sr===null||!Sr.has(te)))){_.flags|=65536,i&=-i,_.lanes|=i;var Ae=Up(_,U,i);ap(_,Ae);break e}}_=_.return}while(_!==null)}mm(a)}catch(qe){i=qe,Jt===a&&a!==null&&(Jt=a=a.return);continue}break}while(!0)}function fm(){var n=al.current;return al.current=tl,n===null?tl:n}function Vu(){(on===0||on===3||on===2)&&(on=4),hn===null||(Yr&268435455)===0&&(ll&268435455)===0||wr(hn,vn)}function pl(n,i){var a=Tt;Tt|=2;var c=fm();(hn!==n||vn!==i)&&(Xi=null,Kr(n,i));do try{R_();break}catch(p){dm(n,p)}while(!0);if(eu(),Tt=a,al.current=c,Jt!==null)throw Error(t(261));return hn=null,vn=0,on}function R_(){for(;Jt!==null;)pm(Jt)}function P_(){for(;Jt!==null&&!$();)pm(Jt)}function pm(n){var i=_m(n.alternate,n,qn);n.memoizedProps=n.pendingProps,i===null?mm(n):Jt=i,Lu.current=null}function mm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=E_(a,i,qn),a!==null){Jt=a;return}}else{if(a=M_(a,i),a!==null){a.flags&=32767,Jt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{on=6,Jt=null;return}}if(i=i.sibling,i!==null){Jt=i;return}Jt=i=n}while(i!==null);on===0&&(on=5)}function Zr(n,i,a){var c=Dt,p=ni.transition;try{ni.transition=null,Dt=1,N_(n,i,a,c)}finally{ni.transition=p,Dt=c}return null}function N_(n,i,a,c){do Bs();while(Er!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=a.lanes|a.childLanes;if(Ea(n,_),n===hn&&(Jt=hn=null,vn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||ul||(ul=!0,xm(ot,function(){return Bs(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=ni.transition,ni.transition=null;var T=Dt;Dt=1;var U=Tt;Tt|=4,Lu.current=null,T_(n,a),sm(a,n),Zv(Vc),Ta=!!zc,Vc=zc=null,n.current=a,A_(a),Ce(),Tt=U,Dt=T,ni.transition=_}else n.current=a;if(ul&&(ul=!1,Er=n,hl=p),_=n.pendingLanes,_===0&&(Sr=null),_n(a.stateNode),kn(n,Te()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],c(p.value,{componentStack:p.stack,digest:p.digest});if(cl)throw cl=!1,n=Uu,Uu=null,n;return(hl&1)!==0&&n.tag!==0&&Bs(),_=n.pendingLanes,(_&1)!==0?n===Fu?Ko++:(Ko=0,Fu=n):Ko=0,vr(),null}function Bs(){if(Er!==null){var n=nf(hl),i=ni.transition,a=Dt;try{if(ni.transition=null,Dt=16>n?16:n,Er===null)var c=!1;else{if(n=Er,Er=null,hl=0,(Tt&6)!==0)throw Error(t(331));var p=Tt;for(Tt|=4,Be=n.current;Be!==null;){var _=Be,T=_.child;if((Be.flags&16)!==0){var U=_.deletions;if(U!==null){for(var V=0;V<U.length;V++){var se=U[V];for(Be=se;Be!==null;){var ye=Be;switch(ye.tag){case 0:case 11:case 15:qo(8,ye,_)}var Ee=ye.child;if(Ee!==null)Ee.return=ye,Be=Ee;else for(;Be!==null;){ye=Be;var xe=ye.sibling,Ie=ye.return;if(em(ye),ye===se){Be=null;break}if(xe!==null){xe.return=Ie,Be=xe;break}Be=Ie}}}var Ve=_.alternate;if(Ve!==null){var Ge=Ve.child;if(Ge!==null){Ve.child=null;do{var Qt=Ge.sibling;Ge.sibling=null,Ge=Qt}while(Ge!==null)}}Be=_}}if((_.subtreeFlags&2064)!==0&&T!==null)T.return=_,Be=T;else e:for(;Be!==null;){if(_=Be,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:qo(9,_,_.return)}var Z=_.sibling;if(Z!==null){Z.return=_.return,Be=Z;break e}Be=_.return}}var G=n.current;for(Be=G;Be!==null;){T=Be;var te=T.child;if((T.subtreeFlags&2064)!==0&&te!==null)te.return=T,Be=te;else e:for(T=G;Be!==null;){if(U=Be,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:ol(9,U)}}catch(qe){Yt(U,U.return,qe)}if(U===T){Be=null;break e}var Ae=U.sibling;if(Ae!==null){Ae.return=U.return,Be=Ae;break e}Be=U.return}}if(Tt=p,vr(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Lt,n)}catch{}c=!0}return c}finally{Dt=a,ni.transition=i}}return!1}function gm(n,i,a){i=Us(a,i),i=Ip(n,i,1),n=xr(n,i,1),i=Pn(),n!==null&&(Dn(n,1,i),kn(n,i))}function Yt(n,i,a){if(n.tag===3)gm(n,n,a);else for(;i!==null;){if(i.tag===3){gm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Sr===null||!Sr.has(c))){n=Us(a,n),n=Up(i,n,1),i=xr(i,n,1),n=Pn(),i!==null&&(Dn(i,1,n),kn(i,n));break}}i=i.return}}function L_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Pn(),n.pingedLanes|=n.suspendedLanes&a,hn===n&&(vn&a)===a&&(on===4||on===3&&(vn&130023424)===vn&&500>Te()-Iu?Kr(n,0):Du|=a),kn(n,i)}function vm(n,i){i===0&&((n.mode&1)===0?i=1:(i=ui,ui<<=1,(ui&130023424)===0&&(ui=4194304)));var a=Pn();n=Gi(n,i),n!==null&&(Dn(n,i,a),kn(n,a))}function D_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),vm(n,a)}function I_(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),vm(n,a)}var _m;_m=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||In.current)Fn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Fn=!1,S_(n,i,a);Fn=(n.flags&131072)!==0}else Fn=!1,jt&&(i.flags&1048576)!==0&&Zf(i,Ga,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;rl(n,i),n=i.pendingProps;var p=bs(i,yn.current);Ds(i,a),p=hu(null,i,c,n,p,a);var _=du();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Un(c)?(_=!0,za(i)):_=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,ru(i),p.updater=nl,i.stateNode=p,p._reactInternals=i,_u(i,c,n,a),i=Eu(null,i,c,!0,_,a)):(i.tag=0,jt&&_&&Yc(i),Rn(null,i,p,a),i=i.child),i;case 16:c=i.elementType;e:{switch(rl(n,i),n=i.pendingProps,p=c._init,c=p(c._payload),i.type=c,p=i.tag=F_(c),n=fi(c,n),p){case 0:i=Su(null,i,c,n,a);break e;case 1:i=jp(null,i,c,n,a);break e;case 11:i=Bp(null,i,c,n,a);break e;case 14:i=zp(null,i,c,fi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:fi(c,p),Su(n,i,c,p,a);case 1:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:fi(c,p),jp(n,i,c,p,a);case 3:e:{if(Wp(i),n===null)throw Error(t(387));c=i.pendingProps,_=i.memoizedState,p=_.element,op(n,i),$a(i,c,null,a);var T=i.memoizedState;if(c=T.element,_.isDehydrated)if(_={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=_,i.memoizedState=_,i.flags&256){p=Us(Error(t(423)),i),i=Xp(n,i,c,a,p);break e}else if(c!==p){p=Us(Error(t(424)),i),i=Xp(n,i,c,a,p);break e}else for(Xn=pr(i.stateNode.containerInfo.firstChild),Wn=i,jt=!0,di=null,a=rp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ps(),c===p){i=Wi(n,i,a);break e}Rn(n,i,c,a)}i=i.child}return i;case 5:return cp(i),n===null&&Zc(i),c=i.type,p=i.pendingProps,_=n!==null?n.memoizedProps:null,T=p.children,Hc(c,p)?T=null:_!==null&&Hc(c,_)&&(i.flags|=32),Gp(n,i),Rn(n,i,T,a),i.child;case 6:return n===null&&Zc(i),null;case 13:return qp(n,i,a);case 4:return su(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ns(i,null,c,a):Rn(n,i,c,a),i.child;case 11:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:fi(c,p),Bp(n,i,c,p,a);case 7:return Rn(n,i,i.pendingProps,a),i.child;case 8:return Rn(n,i,i.pendingProps.children,a),i.child;case 12:return Rn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,p=i.pendingProps,_=i.memoizedProps,T=p.value,zt(Xa,c._currentValue),c._currentValue=T,_!==null)if(hi(_.value,T)){if(_.children===p.children&&!In.current){i=Wi(n,i,a);break e}}else for(_=i.child,_!==null&&(_.return=i);_!==null;){var U=_.dependencies;if(U!==null){T=_.child;for(var V=U.firstContext;V!==null;){if(V.context===c){if(_.tag===1){V=ji(-1,a&-a),V.tag=2;var se=_.updateQueue;if(se!==null){se=se.shared;var ye=se.pending;ye===null?V.next=V:(V.next=ye.next,ye.next=V),se.pending=V}}_.lanes|=a,V=_.alternate,V!==null&&(V.lanes|=a),nu(_.return,a,i),U.lanes|=a;break}V=V.next}}else if(_.tag===10)T=_.type===i.type?null:_.child;else if(_.tag===18){if(T=_.return,T===null)throw Error(t(341));T.lanes|=a,U=T.alternate,U!==null&&(U.lanes|=a),nu(T,a,i),T=_.sibling}else T=_.child;if(T!==null)T.return=_;else for(T=_;T!==null;){if(T===i){T=null;break}if(_=T.sibling,_!==null){_.return=T.return,T=_;break}T=T.return}_=T}Rn(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,c=i.pendingProps.children,Ds(i,a),p=ei(p),c=c(p),i.flags|=1,Rn(n,i,c,a),i.child;case 14:return c=i.type,p=fi(c,i.pendingProps),p=fi(c.type,p),zp(n,i,c,p,a);case 15:return Vp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:fi(c,p),rl(n,i),i.tag=1,Un(c)?(n=!0,za(i)):n=!1,Ds(i,a),Lp(i,c,p),_u(i,c,p,a),Eu(null,i,c,!0,n,a);case 19:return $p(n,i,a);case 22:return Hp(n,i,a)}throw Error(t(156,i.tag))};function xm(n,i){return oe(n,i)}function U_(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(n,i,a,c){return new U_(n,i,a,c)}function Hu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function F_(n){if(typeof n=="function")return Hu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===re)return 11;if(n===he)return 14}return 2}function Tr(n,i){var a=n.alternate;return a===null?(a=ii(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function ml(n,i,a,c,p,_){var T=2;if(c=n,typeof n=="function")Hu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case O:return Qr(a.children,p,_,i);case H:T=8,p|=8;break;case N:return n=ii(12,a,i,p|2),n.elementType=N,n.lanes=_,n;case J:return n=ii(13,a,i,p),n.elementType=J,n.lanes=_,n;case le:return n=ii(19,a,i,p),n.elementType=le,n.lanes=_,n;case de:return gl(a,p,_,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:T=10;break e;case B:T=9;break e;case re:T=11;break e;case he:T=14;break e;case ce:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ii(T,a,i,p),i.elementType=n,i.type=c,i.lanes=_,i}function Qr(n,i,a,c){return n=ii(7,n,c,i),n.lanes=a,n}function gl(n,i,a,c){return n=ii(22,n,c,i),n.elementType=de,n.lanes=a,n.stateNode={isHidden:!1},n}function Gu(n,i,a){return n=ii(6,n,null,i),n.lanes=a,n}function ju(n,i,a){return i=ii(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function O_(n,i,a,c,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zn(0),this.expirationTimes=Zn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zn(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Wu(n,i,a,c,p,_,T,U,V){return n=new O_(n,i,a,U,V),i===1?(i=1,_===!0&&(i|=8)):i=0,_=ii(3,null,null,i),n.current=_,_.stateNode=n,_.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ru(_),n}function k_(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function ym(n){if(!n)return gr;n=n._reactInternals;e:{if(wi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Un(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Un(a))return Yf(n,a,i)}return i}function Sm(n,i,a,c,p,_,T,U,V){return n=Wu(a,c,!0,n,p,_,T,U,V),n.context=ym(null),a=n.current,c=Pn(),p=Mr(a),_=ji(c,p),_.callback=i??null,xr(a,_,p),n.current.lanes=p,Dn(n,p,c),kn(n,c),n}function vl(n,i,a,c){var p=i.current,_=Pn(),T=Mr(p);return a=ym(a),i.context===null?i.context=a:i.pendingContext=a,i=ji(_,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=xr(p,i,T),n!==null&&(gi(n,p,T,_),Ya(n,p,T)),T}function _l(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Em(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Xu(n,i){Em(n,i),(n=n.alternate)&&Em(n,i)}function B_(){return null}var Mm=typeof reportError=="function"?reportError:function(n){console.error(n)};function qu(n){this._internalRoot=n}xl.prototype.render=qu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));vl(n,i,null,null)},xl.prototype.unmount=qu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;$r(function(){vl(null,n,null,null)}),i[Bi]=null}};function xl(n){this._internalRoot=n}xl.prototype.unstable_scheduleHydration=function(n){if(n){var i=of();n={blockedOn:null,target:n,priority:i};for(var a=0;a<hr.length&&i!==0&&i<hr[a].priority;a++);hr.splice(a,0,n),a===0&&cf(n)}};function Yu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function wm(){}function z_(n,i,a,c,p){if(p){if(typeof c=="function"){var _=c;c=function(){var se=_l(T);_.call(se)}}var T=Sm(i,c,n,0,null,!1,!1,"",wm);return n._reactRootContainer=T,n[Bi]=T.current,Io(n.nodeType===8?n.parentNode:n),$r(),T}for(;p=n.lastChild;)n.removeChild(p);if(typeof c=="function"){var U=c;c=function(){var se=_l(V);U.call(se)}}var V=Wu(n,0,!1,null,null,!1,!1,"",wm);return n._reactRootContainer=V,n[Bi]=V.current,Io(n.nodeType===8?n.parentNode:n),$r(function(){vl(i,V,a,c)}),V}function Sl(n,i,a,c,p){var _=a._reactRootContainer;if(_){var T=_;if(typeof p=="function"){var U=p;p=function(){var V=_l(T);U.call(V)}}vl(i,T,n,p)}else T=z_(a,i,n,p,c);return _l(T)}rf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=rn(i.pendingLanes);a!==0&&(_c(i,a|1),kn(i,Te()),(Tt&6)===0&&(ks=Te()+500,vr()))}break;case 13:$r(function(){var c=Gi(n,1);if(c!==null){var p=Pn();gi(c,n,1,p)}}),Xu(n,1)}},xc=function(n){if(n.tag===13){var i=Gi(n,134217728);if(i!==null){var a=Pn();gi(i,n,134217728,a)}Xu(n,134217728)}},sf=function(n){if(n.tag===13){var i=Mr(n),a=Gi(n,i);if(a!==null){var c=Pn();gi(a,n,i,c)}Xu(n,i)}},of=function(){return Dt},af=function(n,i){var a=Dt;try{return Dt=n,i()}finally{Dt=a}},Ne=function(n,i,a){switch(i){case"input":if(dt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var p=ka(c);if(!p)throw Error(t(90));gt(c),dt(c,p)}}}break;case"textarea":ge(n,a);break;case"select":i=a.value,i!=null&&D(n,!!a.multiple,i,!1)}},lt=Bu,Bt=$r;var V_={usingClientEntryPoint:!1,Events:[Oo,Ts,ka,ve,Oe,Bu]},Zo={findFiberByHostInstance:Vr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},H_={bundleType:Zo.bundleType,version:Zo.version,rendererPackageName:Zo.rendererPackageName,rendererConfig:Zo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=R(n),n===null?null:n.stateNode},findFiberByHostInstance:Zo.findFiberByHostInstance||B_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var El=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!El.isDisabled&&El.supportsFiber)try{Lt=El.inject(H_),St=El}catch{}}return Bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=V_,Bn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yu(i))throw Error(t(200));return k_(n,i,null,a)},Bn.createRoot=function(n,i){if(!Yu(n))throw Error(t(299));var a=!1,c="",p=Mm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=Wu(n,1,!1,null,null,a,!1,c,p),n[Bi]=i.current,Io(n.nodeType===8?n.parentNode:n),new qu(i)},Bn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=R(i),n=n===null?null:n.stateNode,n},Bn.flushSync=function(n){return $r(n)},Bn.hydrate=function(n,i,a){if(!yl(i))throw Error(t(200));return Sl(null,n,i,!0,a)},Bn.hydrateRoot=function(n,i,a){if(!Yu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,p=!1,_="",T=Mm;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Sm(i,null,n,1,a??null,p,!1,_,T),n[Bi]=i.current,Io(n),c)for(n=0;n<c.length;n++)a=c[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new xl(i)},Bn.render=function(n,i,a){if(!yl(i))throw Error(t(200));return Sl(null,n,i,!1,a)},Bn.unmountComponentAtNode=function(n){if(!yl(n))throw Error(t(40));return n._reactRootContainer?($r(function(){Sl(null,null,n,!1,function(){n._reactRootContainer=null,n[Bi]=null})}),!0):!1},Bn.unstable_batchedUpdates=Bu,Bn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!yl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Sl(n,i,a,!1,c)},Bn.version="18.3.1-next-f1338f8080-20240426",Bn}var Lm;function K_(){if(Lm)return Zu.exports;Lm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Zu.exports=$_(),Zu.exports}var Dm;function Z_(){if(Dm)return Ml;Dm=1;var s=K_();return Ml.createRoot=s.createRoot,Ml.hydrateRoot=s.hydrateRoot,Ml}var Q_=Z_();const J_=Yg(Q_),Ii=Object.create(null);Ii.open="0";Ii.close="1";Ii.ping="2";Ii.pong="3";Ii.message="4";Ii.upgrade="5";Ii.noop="6";const $l=Object.create(null);Object.keys(Ii).forEach(s=>{$l[Ii[s]]=s});const Oh={type:"error",data:"parser error"},$g=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Kg=typeof ArrayBuffer=="function",Zg=s=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(s):s&&s.buffer instanceof ArrayBuffer,Fd=({type:s,data:e},t,r)=>$g&&e instanceof Blob?t?r(e):Im(e,r):Kg&&(e instanceof ArrayBuffer||Zg(e))?t?r(e):Im(new Blob([e]),r):r(Ii[s]+(e||"")),Im=(s,e)=>{const t=new FileReader;return t.onload=function(){const r=t.result.split(",")[1];e("b"+(r||""))},t.readAsDataURL(s)};function Um(s){return s instanceof Uint8Array?s:s instanceof ArrayBuffer?new Uint8Array(s):new Uint8Array(s.buffer,s.byteOffset,s.byteLength)}let eh;function ex(s,e){if($g&&s.data instanceof Blob)return s.data.arrayBuffer().then(Um).then(e);if(Kg&&(s.data instanceof ArrayBuffer||Zg(s.data)))return e(Um(s.data));Fd(s,!1,t=>{eh||(eh=new TextEncoder),e(eh.encode(t))})}const Fm="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",sa=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let s=0;s<Fm.length;s++)sa[Fm.charCodeAt(s)]=s;const tx=s=>{let e=s.length*.75,t=s.length,r,o=0,l,u,d,h;s[s.length-1]==="="&&(e--,s[s.length-2]==="="&&e--);const f=new ArrayBuffer(e),m=new Uint8Array(f);for(r=0;r<t;r+=4)l=sa[s.charCodeAt(r)],u=sa[s.charCodeAt(r+1)],d=sa[s.charCodeAt(r+2)],h=sa[s.charCodeAt(r+3)],m[o++]=l<<2|u>>4,m[o++]=(u&15)<<4|d>>2,m[o++]=(d&3)<<6|h&63;return f},nx=typeof ArrayBuffer=="function",Od=(s,e)=>{if(typeof s!="string")return{type:"message",data:Qg(s,e)};const t=s.charAt(0);return t==="b"?{type:"message",data:ix(s.substring(1),e)}:$l[t]?s.length>1?{type:$l[t],data:s.substring(1)}:{type:$l[t]}:Oh},ix=(s,e)=>{if(nx){const t=tx(s);return Qg(t,e)}else return{base64:!0,data:s}},Qg=(s,e)=>{switch(e){case"blob":return s instanceof Blob?s:new Blob([s]);case"arraybuffer":default:return s instanceof ArrayBuffer?s:s.buffer}},Jg="",rx=(s,e)=>{const t=s.length,r=new Array(t);let o=0;s.forEach((l,u)=>{Fd(l,!1,d=>{r[u]=d,++o===t&&e(r.join(Jg))})})},sx=(s,e)=>{const t=s.split(Jg),r=[];for(let o=0;o<t.length;o++){const l=Od(t[o],e);if(r.push(l),l.type==="error")break}return r};function ox(){return new TransformStream({transform(s,e){ex(s,t=>{const r=t.length;let o;if(r<126)o=new Uint8Array(1),new DataView(o.buffer).setUint8(0,r);else if(r<65536){o=new Uint8Array(3);const l=new DataView(o.buffer);l.setUint8(0,126),l.setUint16(1,r)}else{o=new Uint8Array(9);const l=new DataView(o.buffer);l.setUint8(0,127),l.setBigUint64(1,BigInt(r))}s.data&&typeof s.data!="string"&&(o[0]|=128),e.enqueue(o),e.enqueue(t)})}})}let th;function wl(s){return s.reduce((e,t)=>e+t.length,0)}function Tl(s,e){if(s[0].length===e)return s.shift();const t=new Uint8Array(e);let r=0;for(let o=0;o<e;o++)t[o]=s[0][r++],r===s[0].length&&(s.shift(),r=0);return s.length&&r<s[0].length&&(s[0]=s[0].slice(r)),t}function ax(s,e){th||(th=new TextDecoder);const t=[];let r=0,o=-1,l=!1;return new TransformStream({transform(u,d){for(t.push(u);;){if(r===0){if(wl(t)<1)break;const h=Tl(t,1);l=(h[0]&128)===128,o=h[0]&127,o<126?r=3:o===126?r=1:r=2}else if(r===1){if(wl(t)<2)break;const h=Tl(t,2);o=new DataView(h.buffer,h.byteOffset,h.length).getUint16(0),r=3}else if(r===2){if(wl(t)<8)break;const h=Tl(t,8),f=new DataView(h.buffer,h.byteOffset,h.length),m=f.getUint32(0);if(m>Math.pow(2,21)-1){d.enqueue(Oh);break}o=m*Math.pow(2,32)+f.getUint32(4),r=3}else{if(wl(t)<o)break;const h=Tl(t,o);d.enqueue(Od(l?h:th.decode(h),e)),r=0}if(o===0||o>s){d.enqueue(Oh);break}}}})}const e0=4;function nn(s){if(s)return lx(s)}function lx(s){for(var e in nn.prototype)s[e]=nn.prototype[e];return s}nn.prototype.on=nn.prototype.addEventListener=function(s,e){return this._callbacks=this._callbacks||{},(this._callbacks["$"+s]=this._callbacks["$"+s]||[]).push(e),this};nn.prototype.once=function(s,e){function t(){this.off(s,t),e.apply(this,arguments)}return t.fn=e,this.on(s,t),this};nn.prototype.off=nn.prototype.removeListener=nn.prototype.removeAllListeners=nn.prototype.removeEventListener=function(s,e){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var t=this._callbacks["$"+s];if(!t)return this;if(arguments.length==1)return delete this._callbacks["$"+s],this;for(var r,o=0;o<t.length;o++)if(r=t[o],r===e||r.fn===e){t.splice(o,1);break}return t.length===0&&delete this._callbacks["$"+s],this};nn.prototype.emit=function(s){this._callbacks=this._callbacks||{};for(var e=new Array(arguments.length-1),t=this._callbacks["$"+s],r=1;r<arguments.length;r++)e[r-1]=arguments[r];if(t){t=t.slice(0);for(var r=0,o=t.length;r<o;++r)t[r].apply(this,e)}return this};nn.prototype.emitReserved=nn.prototype.emit;nn.prototype.listeners=function(s){return this._callbacks=this._callbacks||{},this._callbacks["$"+s]||[]};nn.prototype.hasListeners=function(s){return!!this.listeners(s).length};const uc=typeof Promise=="function"&&typeof Promise.resolve=="function"?e=>Promise.resolve().then(e):(e,t)=>t(e,0),oi=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),cx="arraybuffer";function t0(s,...e){return e.reduce((t,r)=>(s.hasOwnProperty(r)&&(t[r]=s[r]),t),{})}const ux=oi.setTimeout,hx=oi.clearTimeout;function hc(s,e){e.useNativeTimers?(s.setTimeoutFn=ux.bind(oi),s.clearTimeoutFn=hx.bind(oi)):(s.setTimeoutFn=oi.setTimeout.bind(oi),s.clearTimeoutFn=oi.clearTimeout.bind(oi))}const dx=1.33;function fx(s){return typeof s=="string"?px(s):Math.ceil((s.byteLength||s.size)*dx)}function px(s){let e=0,t=0;for(let r=0,o=s.length;r<o;r++)e=s.charCodeAt(r),e<128?t+=1:e<2048?t+=2:e<55296||e>=57344?t+=3:(r++,t+=4);return t}function n0(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function mx(s){let e="";for(let t in s)s.hasOwnProperty(t)&&(e.length&&(e+="&"),e+=encodeURIComponent(t)+"="+encodeURIComponent(s[t]));return e}function gx(s){let e={},t=s.split("&");for(let r=0,o=t.length;r<o;r++){let l=t[r].split("=");e[decodeURIComponent(l[0])]=decodeURIComponent(l.slice(1).join("="))}return e}class vx extends Error{constructor(e,t,r){super(e),this.description=t,this.context=r,this.type="TransportError"}}class kd extends nn{constructor(e){super(),this.writable=!1,hc(this,e),this.opts=e,this.query=e.query,this.socket=e.socket,this.supportsBinary=!e.forceBase64}onError(e,t,r){return super.emitReserved("error",new vx(e,t,r)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(e){this.readyState==="open"&&this.write(e)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(e){const t=Od(e,this.socket.binaryType);this.onPacket(t)}onPacket(e){super.emitReserved("packet",e)}onClose(e){this.readyState="closed",super.emitReserved("close",e)}pause(e){}createUri(e,t={}){return e+"://"+this._hostname()+this._port()+this.opts.path+this._query(t)}_hostname(){const e=this.opts.hostname;return e.indexOf(":")===-1?e:"["+e+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(e){const t=mx(e);return t.length?"?"+t:""}}class _x extends kd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(e){this.readyState="pausing";const t=()=>{this.readyState="paused",e()};if(this._polling||!this.writable){let r=0;this._polling&&(r++,this.once("pollComplete",function(){--r||t()})),this.writable||(r++,this.once("drain",function(){--r||t()}))}else t()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(e){const t=r=>{if(this.readyState==="opening"&&r.type==="open"&&this.onOpen(),r.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(r)};sx(e,this.socket.binaryType).forEach(t),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const e=()=>{this.write([{type:"close"}])};this.readyState==="open"?e():this.once("open",e)}write(e){this.writable=!1,rx(e,t=>{this.doWrite(t,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const e=this.opts.secure?"https":"http",t=this.query||{};return this.opts.timestampRequests!==!1&&(t[this.opts.timestampParam]=n0()),!this.supportsBinary&&!t.sid&&(t.b64=1),this.createUri(e,t)}}let i0=!1;try{i0=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const xx=i0;function yx(){}class Sx extends _x{constructor(e){if(super(e),typeof location<"u"){const t=location.protocol==="https:";let r=location.port;r||(r=t?"443":"80"),this.xd=typeof location<"u"&&e.hostname!==location.hostname||r!==e.port}}doWrite(e,t){const r=this.request({method:"POST",data:e});r.on("success",t),r.on("error",(o,l)=>{this.onError("xhr post error",o,l)})}doPoll(){const e=this.request();e.on("data",this.onData.bind(this)),e.on("error",(t,r)=>{this.onError("xhr poll error",t,r)}),this.pollXhr=e}}class Li extends nn{constructor(e,t,r){super(),this.createRequest=e,hc(this,r),this._opts=r,this._method=r.method||"GET",this._uri=t,this._data=r.data!==void 0?r.data:null,this._create()}_create(){var e;const t=t0(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");t.xdomain=!!this._opts.xd;const r=this._xhr=this.createRequest(t);try{r.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){r.setDisableHeaderCheck&&r.setDisableHeaderCheck(!0);for(let o in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(o)&&r.setRequestHeader(o,this._opts.extraHeaders[o])}}catch{}if(this._method==="POST")try{r.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{r.setRequestHeader("Accept","*/*")}catch{}(e=this._opts.cookieJar)===null||e===void 0||e.addCookies(r),"withCredentials"in r&&(r.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(r.timeout=this._opts.requestTimeout),r.onreadystatechange=()=>{var o;r.readyState===3&&((o=this._opts.cookieJar)===null||o===void 0||o.parseCookies(r.getResponseHeader("set-cookie"))),r.readyState===4&&(r.status===200||r.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof r.status=="number"?r.status:0)},0))},r.send(this._data)}catch(o){this.setTimeoutFn(()=>{this._onError(o)},0);return}typeof document<"u"&&(this._index=Li.requestsCount++,Li.requests[this._index]=this)}_onError(e){this.emitReserved("error",e,this._xhr),this._cleanup(!0)}_cleanup(e){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=yx,e)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Li.requests[this._index],this._xhr=null}}_onLoad(){const e=this._xhr.responseText;e!==null&&(this.emitReserved("data",e),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Li.requestsCount=0;Li.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",Om);else if(typeof addEventListener=="function"){const s="onpagehide"in oi?"pagehide":"unload";addEventListener(s,Om,!1)}}function Om(){for(let s in Li.requests)Li.requests.hasOwnProperty(s)&&Li.requests[s].abort()}const Ex=(function(){const s=r0({xdomain:!1});return s&&s.responseType!==null})();class Mx extends Sx{constructor(e){super(e);const t=e&&e.forceBase64;this.supportsBinary=Ex&&!t}request(e={}){return Object.assign(e,{xd:this.xd},this.opts),new Li(r0,this.uri(),e)}}function r0(s){const e=s.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!e||xx))return new XMLHttpRequest}catch{}if(!e)try{return new oi[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const s0=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class wx extends kd{get name(){return"websocket"}doOpen(){const e=this.uri(),t=this.opts.protocols,r=s0?{}:t0(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(r.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(e,t,r)}catch(o){return this.emitReserved("error",o)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=e=>this.onClose({description:"websocket connection closed",context:e}),this.ws.onmessage=e=>this.onData(e.data),this.ws.onerror=e=>this.onError("websocket error",e)}write(e){this.writable=!1;for(let t=0;t<e.length;t++){const r=e[t],o=t===e.length-1;Fd(r,this.supportsBinary,l=>{try{this.doWrite(r,l)}catch{}o&&uc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const e=this.opts.secure?"wss":"ws",t=this.query||{};return this.opts.timestampRequests&&(t[this.opts.timestampParam]=n0()),this.supportsBinary||(t.b64=1),this.createUri(e,t)}}const nh=oi.WebSocket||oi.MozWebSocket;class Tx extends wx{createSocket(e,t,r){return s0?new nh(e,t,r):t?new nh(e,t):new nh(e)}doWrite(e,t){this.ws.send(t)}}class Ax extends kd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(e){return this.emitReserved("error",e)}this._transport.closed.then(()=>{this.onClose()}).catch(e=>{this.onError("webtransport error",e)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(e=>{const t=ax(Number.MAX_SAFE_INTEGER,this.socket.binaryType),r=e.readable.pipeThrough(t).getReader(),o=ox();o.readable.pipeTo(e.writable),this._writer=o.writable.getWriter();const l=()=>{r.read().then(({done:d,value:h})=>{d||(this.onPacket(h),l())}).catch(d=>{})};l();const u={type:"open"};this.query.sid&&(u.data=`{"sid":"${this.query.sid}"}`),this._writer.write(u).then(()=>this.onOpen())})})}write(e){this.writable=!1;for(let t=0;t<e.length;t++){const r=e[t],o=t===e.length-1;this._writer.write(r).then(()=>{o&&uc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var e;(e=this._transport)===null||e===void 0||e.close()}}const bx={websocket:Tx,webtransport:Ax,polling:Mx},Cx=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,Rx=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function kh(s){if(s.length>8e3)throw"URI too long";const e=s,t=s.indexOf("["),r=s.indexOf("]");t!=-1&&r!=-1&&(s=s.substring(0,t)+s.substring(t,r).replace(/:/g,";")+s.substring(r,s.length));let o=Cx.exec(s||""),l={},u=14;for(;u--;)l[Rx[u]]=o[u]||"";return t!=-1&&r!=-1&&(l.source=e,l.host=l.host.substring(1,l.host.length-1).replace(/;/g,":"),l.authority=l.authority.replace("[","").replace("]","").replace(/;/g,":"),l.ipv6uri=!0),l.pathNames=Px(l,l.path),l.queryKey=Nx(l,l.query),l}function Px(s,e){const t=/\/{2,9}/g,r=e.replace(t,"/").split("/");return(e.slice(0,1)=="/"||e.length===0)&&r.splice(0,1),e.slice(-1)=="/"&&r.splice(r.length-1,1),r}function Nx(s,e){const t={};return e.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(r,o,l){o&&(t[o]=l)}),t}const Bh=typeof addEventListener=="function"&&typeof removeEventListener=="function",Kl=[];Bh&&addEventListener("offline",()=>{Kl.forEach(s=>s())},!1);let o0=class to extends nn{constructor(e,t={}){var r,o;if(super(),this.binaryType=cx,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,e&&typeof e=="object"&&(t=e,e=null),e){const l=kh(e);t.hostname=l.host,t.secure=l.protocol==="https"||l.protocol==="wss",t.port=l.port,l.query&&(t.query=l.query)}else t.host&&(t.hostname=kh(t.host).host);if(hc(this,t),this.secure=t.secure!=null?t.secure:typeof location<"u"&&location.protocol==="https:",t.hostname&&!t.port&&(t.port=this.secure?"443":"80"),this.hostname=t.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=t.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),t.transportImplementations&&t.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");t.transportImplementations||!((r=t.transports)===null||r===void 0)&&r.length&&typeof t.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((o=t.transportImplementations)!==null&&o!==void 0?o:t.transports).forEach(l=>{const u=l.prototype.name;this.transports.push(u),this._transportsByName[u]=l})):(this.transports=t.transports?[...t.transports]:["polling","websocket","webtransport"],this._transportsByName=bx),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},t),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=gx(this.opts.query)),Bh&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Kl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(e){const t=Object.assign({},this.opts.query);t.EIO=e0,t.transport=e,this.id&&(t.sid=this.id);const r=Object.assign({},this.opts,{query:t,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[e]);return new this._transportsByName[e](r)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const e=this.opts.rememberUpgrade&&to.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const t=this.createTransport(e);t.open(),this.setTransport(t)}setTransport(e){this.transport&&this.transport.removeAllListeners(),this.transport=e,e.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",t=>this._onClose("transport close",t))}_probe(e){let t=this.createTransport(e),r=!1;to.priorWebsocketSuccess=!1;const o=()=>{r||(t.send([{type:"ping",data:"probe"}]),t.once("packet",g=>{if(!r)if(g.type==="pong"&&g.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",t),!t)return;to.priorWebsocketSuccess=t.name==="websocket",this.transport.pause(()=>{r||this.readyState!=="closed"&&(m(),this.setTransport(t),t.send([{type:"upgrade"}]),this.emitReserved("upgrade",t),t=null,this.upgrading=!1,this.flush())})}else{const v=new Error("probe error");v.transport=t.name,this.emitReserved("upgradeError",v)}}))};function l(){r||(r=!0,m(),t.close(),t=null)}const u=g=>{const v=new Error("probe error: "+g);v.transport=t.name,l(),this.emitReserved("upgradeError",v)};function d(){u("transport closed")}function h(){u("socket closed")}function f(g){t&&g.name!==t.name&&l()}const m=()=>{t.removeListener("open",o),t.removeListener("error",u),t.removeListener("close",d),this.off("close",h),this.off("upgrading",f)};t.once("open",o),t.once("error",u),t.once("close",d),this.once("close",h),this.once("upgrading",f),this._upgrades.indexOf("webtransport")!==-1&&e!=="webtransport"?this.setTimeoutFn(()=>{r||t.open()},200):t.open()}onOpen(){if(this.readyState="open",to.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let e=0;e<this._upgrades.length;e++)this._probe(this._upgrades[e])}_onPacket(e){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",e),this.emitReserved("heartbeat"),e.type){case"open":this.onHandshake(JSON.parse(e.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const t=new Error("server error");t.code=e.data,this._onError(t);break;case"message":this.emitReserved("data",e.data),this.emitReserved("message",e.data);break}}onHandshake(e){this.emitReserved("handshake",e),this.id=e.sid,this.transport.query.sid=e.sid,this._upgrades=this._filterUpgrades(e.upgrades),this._pingInterval=e.pingInterval,this._pingTimeout=e.pingTimeout,this._maxPayload=e.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const e=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+e,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},e),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const e=this._getWritablePackets();this.transport.send(e),this._prevBufferLen=e.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let t=1;for(let r=0;r<this.writeBuffer.length;r++){const o=this.writeBuffer[r].data;if(o&&(t+=fx(o)),r>0&&t>this._maxPayload)return this.writeBuffer.slice(0,r);t+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const e=Date.now()>this._pingTimeoutTime;return e&&(this._pingTimeoutTime=0,uc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),e}write(e,t,r){return this._sendPacket("message",e,t,r),this}send(e,t,r){return this._sendPacket("message",e,t,r),this}_sendPacket(e,t,r,o){if(typeof t=="function"&&(o=t,t=void 0),typeof r=="function"&&(o=r,r=null),this.readyState==="closing"||this.readyState==="closed")return;r=r||{},r.compress=r.compress!==!1;const l={type:e,data:t,options:r};this.emitReserved("packetCreate",l),this.writeBuffer.push(l),o&&this.once("flush",o),this.flush()}close(){const e=()=>{this._onClose("forced close"),this.transport.close()},t=()=>{this.off("upgrade",t),this.off("upgradeError",t),e()},r=()=>{this.once("upgrade",t),this.once("upgradeError",t)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?r():e()}):this.upgrading?r():e()),this}_onError(e){if(to.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",e),this._onClose("transport error",e)}_onClose(e,t){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),Bh&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const r=Kl.indexOf(this._offlineEventListener);r!==-1&&Kl.splice(r,1)}this.readyState="closed",this.id=null,this.emitReserved("close",e,t),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(e){const t=[];for(let r=0;r<e.length;r++)~this.transports.indexOf(e[r])&&t.push(e[r]);return t}};o0.protocol=e0;function Lx(s,e="",t){let r=s;t=t||typeof location<"u"&&location,s==null&&(s=t.protocol+"//"+t.host),typeof s=="string"&&(s.charAt(0)==="/"&&(s.charAt(1)==="/"?s=t.protocol+s:s=t.host+s),/^(https?|wss?):\/\//.test(s)||(typeof t<"u"?s=t.protocol+"//"+s:s="https://"+s),r=kh(s)),r.port||(/^(http|ws)$/.test(r.protocol)?r.port="80":/^(http|ws)s$/.test(r.protocol)&&(r.port="443")),r.path=r.path||"/";const l=r.host.indexOf(":")!==-1?"["+r.host+"]":r.host;return r.id=r.protocol+"://"+l+":"+r.port+e,r.href=r.protocol+"://"+l+(t&&t.port===r.port?"":":"+r.port),r}const Dx=typeof ArrayBuffer=="function",Ix=s=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(s):s.buffer instanceof ArrayBuffer,a0=Object.prototype.toString,Ux=typeof Blob=="function"||typeof Blob<"u"&&a0.call(Blob)==="[object BlobConstructor]",Fx=typeof File=="function"||typeof File<"u"&&a0.call(File)==="[object FileConstructor]";function Bd(s){return Dx&&(s instanceof ArrayBuffer||Ix(s))||Ux&&s instanceof Blob||Fx&&s instanceof File}function Zl(s,e){if(!s||typeof s!="object")return!1;if(Array.isArray(s)){for(let t=0,r=s.length;t<r;t++)if(Zl(s[t]))return!0;return!1}if(Bd(s))return!0;if(s.toJSON&&typeof s.toJSON=="function"&&arguments.length===1)return Zl(s.toJSON(),!0);for(const t in s)if(Object.prototype.hasOwnProperty.call(s,t)&&Zl(s[t]))return!0;return!1}function Ox(s){const e=[],t=s.data,r=s;return r.data=Ql(t,e),r.attachments=e.length,{packet:r,buffers:e}}function Ql(s,e,t){if(!s)return s;if(Bd(s)){const r={_placeholder:!0,num:e.length};return e.push(s),r}else if(Array.isArray(s)){const r=new Array(s.length);for(let o=0;o<s.length;o++)r[o]=Ql(s[o],e);return r}else if(typeof s=="object"&&!(s instanceof Date)){if(s.toJSON&&typeof s.toJSON=="function"&&!t)return Ql(s.toJSON(),e,!0);const r={};for(const o in s)Object.prototype.hasOwnProperty.call(s,o)&&(r[o]=Ql(s[o],e));return r}return s}function kx(s,e){return s.data=zh(s.data,e),delete s.attachments,s}function zh(s,e){if(!s)return s;if(s&&s._placeholder===!0){if(typeof s.num=="number"&&s.num>=0&&s.num<e.length)return e[s.num];throw new Error("illegal attachments")}else if(Array.isArray(s))for(let t=0;t<s.length;t++)s[t]=zh(s[t],e);else if(typeof s=="object")for(const t in s)Object.prototype.hasOwnProperty.call(s,t)&&(s[t]=zh(s[t],e));return s}const Bx=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var wt;(function(s){s[s.CONNECT=0]="CONNECT",s[s.DISCONNECT=1]="DISCONNECT",s[s.EVENT=2]="EVENT",s[s.ACK=3]="ACK",s[s.CONNECT_ERROR=4]="CONNECT_ERROR",s[s.BINARY_EVENT=5]="BINARY_EVENT",s[s.BINARY_ACK=6]="BINARY_ACK"})(wt||(wt={}));class zx{constructor(e){this.replacer=e}encode(e){return(e.type===wt.EVENT||e.type===wt.ACK)&&Zl(e)?this.encodeAsBinary({type:e.type===wt.EVENT?wt.BINARY_EVENT:wt.BINARY_ACK,nsp:e.nsp,data:e.data,id:e.id}):[this.encodeAsString(e)]}encodeAsString(e){let t=""+e.type;return(e.type===wt.BINARY_EVENT||e.type===wt.BINARY_ACK)&&(t+=e.attachments+"-"),e.nsp&&e.nsp!=="/"&&(t+=e.nsp+","),e.id!=null&&(t+=e.id),e.data!=null&&(t+=JSON.stringify(e.data,this.replacer)),t}encodeAsBinary(e){const t=Ox(e),r=this.encodeAsString(t.packet),o=t.buffers;return o.unshift(r),o}}class zd extends nn{constructor(e){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof e=="function"?{reviver:e}:e)}add(e){let t;if(typeof e=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");t=this.decodeString(e);const r=t.type===wt.BINARY_EVENT;r||t.type===wt.BINARY_ACK?(t.type=r?wt.EVENT:wt.ACK,this.reconstructor=new Vx(t)):super.emitReserved("decoded",t)}else if(Bd(e)||e.base64)if(this.reconstructor)t=this.reconstructor.takeBinaryData(e),t&&(this.reconstructor=null,super.emitReserved("decoded",t));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+e)}decodeString(e){let t=0;const r={type:Number(e.charAt(0))};if(wt[r.type]===void 0)throw new Error("unknown packet type "+r.type);if(r.type===wt.BINARY_EVENT||r.type===wt.BINARY_ACK){const l=t+1;for(;e.charAt(++t)!=="-"&&t!=e.length;);const u=e.substring(l,t);if(u!=Number(u)||e.charAt(t)!=="-")throw new Error("Illegal attachments");const d=Number(u);if(!Hx(d)||d<1)throw new Error("Illegal attachments");if(d>this.opts.maxAttachments)throw new Error("too many attachments");r.attachments=d}if(e.charAt(t+1)==="/"){const l=t+1;for(;++t&&!(e.charAt(t)===","||t===e.length););r.nsp=e.substring(l,t)}else r.nsp="/";const o=e.charAt(t+1);if(o!==""&&Number(o)==o){const l=t+1;for(;++t;){const u=e.charAt(t);if(u==null||Number(u)!=u){--t;break}if(t===e.length)break}r.id=Number(e.substring(l,t+1))}if(e.charAt(++t)){const l=this.tryParse(e.substr(t));if(zd.isPayloadValid(r.type,l))r.data=l;else throw new Error("invalid payload")}return r}tryParse(e){try{return JSON.parse(e,this.opts.reviver)}catch{return!1}}static isPayloadValid(e,t){switch(e){case wt.CONNECT:return km(t);case wt.DISCONNECT:return t===void 0;case wt.CONNECT_ERROR:return typeof t=="string"||km(t);case wt.EVENT:case wt.BINARY_EVENT:return Array.isArray(t)&&(typeof t[0]=="number"||typeof t[0]=="string"&&Bx.indexOf(t[0])===-1);case wt.ACK:case wt.BINARY_ACK:return Array.isArray(t)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class Vx{constructor(e){this.packet=e,this.buffers=[],this.reconPack=e}takeBinaryData(e){if(this.buffers.push(e),this.buffers.length===this.reconPack.attachments){const t=kx(this.reconPack,this.buffers);return this.finishedReconstruction(),t}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const Hx=Number.isInteger||function(s){return typeof s=="number"&&isFinite(s)&&Math.floor(s)===s};function km(s){return Object.prototype.toString.call(s)==="[object Object]"}const Gx=Object.freeze(Object.defineProperty({__proto__:null,Decoder:zd,Encoder:zx,get PacketType(){return wt}},Symbol.toStringTag,{value:"Module"}));function yi(s,e,t){return s.on(e,t),function(){s.off(e,t)}}const jx=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class l0 extends nn{constructor(e,t,r){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=e,this.nsp=t,r&&r.auth&&(this.auth=r.auth),this._opts=Object.assign({},r),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const e=this.io;this.subs=[yi(e,"open",this.onopen.bind(this)),yi(e,"packet",this.onpacket.bind(this)),yi(e,"error",this.onerror.bind(this)),yi(e,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...e){return e.unshift("message"),this.emit.apply(this,e),this}emit(e,...t){var r,o,l;if(jx.hasOwnProperty(e))throw new Error('"'+e.toString()+'" is a reserved event name');if(t.unshift(e),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(t),this;const u={type:wt.EVENT,data:t};if(u.options={},u.options.compress=this.flags.compress!==!1,typeof t[t.length-1]=="function"){const m=this.ids++,g=t.pop();this._registerAckCallback(m,g),u.id=m}const d=(o=(r=this.io.engine)===null||r===void 0?void 0:r.transport)===null||o===void 0?void 0:o.writable,h=this.connected&&!(!((l=this.io.engine)===null||l===void 0)&&l._hasPingExpired());return this.flags.volatile&&!d||(h?(this.notifyOutgoingListeners(u),this.packet(u)):this.sendBuffer.push(u)),this.flags={},this}_registerAckCallback(e,t){var r;const o=(r=this.flags.timeout)!==null&&r!==void 0?r:this._opts.ackTimeout;if(o===void 0){this.acks[e]=t;return}const l=this.io.setTimeoutFn(()=>{delete this.acks[e];for(let d=0;d<this.sendBuffer.length;d++)this.sendBuffer[d].id===e&&this.sendBuffer.splice(d,1);t.call(this,new Error("operation has timed out"))},o),u=(...d)=>{this.io.clearTimeoutFn(l),t.apply(this,d)};u.withError=!0,this.acks[e]=u}emitWithAck(e,...t){return new Promise((r,o)=>{const l=(u,d)=>u?o(u):r(d);l.withError=!0,t.push(l),this.emit(e,...t)})}_addToQueue(e){let t;typeof e[e.length-1]=="function"&&(t=e.pop());const r={id:this._queueSeq++,tryCount:0,pending:!1,args:e,flags:Object.assign({fromQueue:!0},this.flags)};e.push((o,...l)=>(this._queue[0],o!==null?r.tryCount>this._opts.retries&&(this._queue.shift(),t&&t(o)):(this._queue.shift(),t&&t(null,...l)),r.pending=!1,this._drainQueue())),this._queue.push(r),this._drainQueue()}_drainQueue(e=!1){if(!this.connected||this._queue.length===0)return;const t=this._queue[0];t.pending&&!e||(t.pending=!0,t.tryCount++,this.flags=t.flags,this.emit.apply(this,t.args))}packet(e){e.nsp=this.nsp,this.io._packet(e)}onopen(){typeof this.auth=="function"?this.auth(e=>{this._sendConnectPacket(e)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(e){this.packet({type:wt.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},e):e})}onerror(e){this.connected||this.emitReserved("connect_error",e)}onclose(e,t){this.connected=!1,delete this.id,this.emitReserved("disconnect",e,t),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(e=>{if(!this.sendBuffer.some(r=>String(r.id)===e)){const r=this.acks[e];delete this.acks[e],r.withError&&r.call(this,new Error("socket has been disconnected"))}})}onpacket(e){if(e.nsp===this.nsp)switch(e.type){case wt.CONNECT:e.data&&e.data.sid?this.onconnect(e.data.sid,e.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case wt.EVENT:case wt.BINARY_EVENT:this.onevent(e);break;case wt.ACK:case wt.BINARY_ACK:this.onack(e);break;case wt.DISCONNECT:this.ondisconnect();break;case wt.CONNECT_ERROR:this.destroy();const r=new Error(e.data.message);r.data=e.data.data,this.emitReserved("connect_error",r);break}}onevent(e){const t=e.data||[];e.id!=null&&t.push(this.ack(e.id)),this.connected?this.emitEvent(t):this.receiveBuffer.push(Object.freeze(t))}emitEvent(e){if(this._anyListeners&&this._anyListeners.length){const t=this._anyListeners.slice();for(const r of t)r.apply(this,e)}super.emit.apply(this,e),this._pid&&e.length&&typeof e[e.length-1]=="string"&&(this._lastOffset=e[e.length-1])}ack(e){const t=this;let r=!1;return function(...o){r||(r=!0,t.packet({type:wt.ACK,id:e,data:o}))}}onack(e){const t=this.acks[e.id];typeof t=="function"&&(delete this.acks[e.id],t.withError&&e.data.unshift(null),t.apply(this,e.data))}onconnect(e,t){this.id=e,this.recovered=t&&this._pid===t,this._pid=t,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(e=>this.emitEvent(e)),this.receiveBuffer=[],this.sendBuffer.forEach(e=>{this.notifyOutgoingListeners(e),this.packet(e)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(e=>e()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:wt.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(e){return this.flags.compress=e,this}get volatile(){return this.flags.volatile=!0,this}timeout(e){return this.flags.timeout=e,this}onAny(e){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(e),this}prependAny(e){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(e),this}offAny(e){if(!this._anyListeners)return this;if(e){const t=this._anyListeners;for(let r=0;r<t.length;r++)if(e===t[r])return t.splice(r,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(e){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(e),this}prependAnyOutgoing(e){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(e),this}offAnyOutgoing(e){if(!this._anyOutgoingListeners)return this;if(e){const t=this._anyOutgoingListeners;for(let r=0;r<t.length;r++)if(e===t[r])return t.splice(r,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(e){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const t=this._anyOutgoingListeners.slice();for(const r of t)r.apply(this,e.data)}}}function vo(s){s=s||{},this.ms=s.min||100,this.max=s.max||1e4,this.factor=s.factor||2,this.jitter=s.jitter>0&&s.jitter<=1?s.jitter:0,this.attempts=0}vo.prototype.duration=function(){var s=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var e=Math.random(),t=Math.floor(e*this.jitter*s);s=(Math.floor(e*10)&1)==0?s-t:s+t}return Math.min(s,this.max)|0};vo.prototype.reset=function(){this.attempts=0};vo.prototype.setMin=function(s){this.ms=s};vo.prototype.setMax=function(s){this.max=s};vo.prototype.setJitter=function(s){this.jitter=s};class Vh extends nn{constructor(e,t){var r;super(),this.nsps={},this.subs=[],e&&typeof e=="object"&&(t=e,e=void 0),t=t||{},t.path=t.path||"/socket.io",this.opts=t,hc(this,t),this.reconnection(t.reconnection!==!1),this.reconnectionAttempts(t.reconnectionAttempts||1/0),this.reconnectionDelay(t.reconnectionDelay||1e3),this.reconnectionDelayMax(t.reconnectionDelayMax||5e3),this.randomizationFactor((r=t.randomizationFactor)!==null&&r!==void 0?r:.5),this.backoff=new vo({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(t.timeout==null?2e4:t.timeout),this._readyState="closed",this.uri=e;const o=t.parser||Gx;this.encoder=new o.Encoder,this.decoder=new o.Decoder,this._autoConnect=t.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(e){return arguments.length?(this._reconnection=!!e,e||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(e){return e===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=e,this)}reconnectionDelay(e){var t;return e===void 0?this._reconnectionDelay:(this._reconnectionDelay=e,(t=this.backoff)===null||t===void 0||t.setMin(e),this)}randomizationFactor(e){var t;return e===void 0?this._randomizationFactor:(this._randomizationFactor=e,(t=this.backoff)===null||t===void 0||t.setJitter(e),this)}reconnectionDelayMax(e){var t;return e===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=e,(t=this.backoff)===null||t===void 0||t.setMax(e),this)}timeout(e){return arguments.length?(this._timeout=e,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(e){if(~this._readyState.indexOf("open"))return this;this.engine=new o0(this.uri,this.opts);const t=this.engine,r=this;this._readyState="opening",this.skipReconnect=!1;const o=yi(t,"open",function(){r.onopen(),e&&e()}),l=d=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",d),e?e(d):this.maybeReconnectOnOpen()},u=yi(t,"error",l);if(this._timeout!==!1){const d=this._timeout,h=this.setTimeoutFn(()=>{o(),l(new Error("timeout")),t.close()},d);this.opts.autoUnref&&h.unref(),this.subs.push(()=>{this.clearTimeoutFn(h)})}return this.subs.push(o),this.subs.push(u),this}connect(e){return this.open(e)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const e=this.engine;this.subs.push(yi(e,"ping",this.onping.bind(this)),yi(e,"data",this.ondata.bind(this)),yi(e,"error",this.onerror.bind(this)),yi(e,"close",this.onclose.bind(this)),yi(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(e){try{this.decoder.add(e)}catch(t){this.onclose("parse error",t)}}ondecoded(e){uc(()=>{this.emitReserved("packet",e)},this.setTimeoutFn)}onerror(e){this.emitReserved("error",e)}socket(e,t){let r=this.nsps[e];return r?this._autoConnect&&!r.active&&r.connect():(r=new l0(this,e,t),this.nsps[e]=r),r}_destroy(e){const t=Object.keys(this.nsps);for(const r of t)if(this.nsps[r].active)return;this._close()}_packet(e){const t=this.encoder.encode(e);for(let r=0;r<t.length;r++)this.engine.write(t[r],e.options)}cleanup(){this.subs.forEach(e=>e()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(e,t){var r;this.cleanup(),(r=this.engine)===null||r===void 0||r.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",e,t),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const e=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const t=this.backoff.duration();this._reconnecting=!0;const r=this.setTimeoutFn(()=>{e.skipReconnect||(this.emitReserved("reconnect_attempt",e.backoff.attempts),!e.skipReconnect&&e.open(o=>{o?(e._reconnecting=!1,e.reconnect(),this.emitReserved("reconnect_error",o)):e.onreconnect()}))},t);this.opts.autoUnref&&r.unref(),this.subs.push(()=>{this.clearTimeoutFn(r)})}}onreconnect(){const e=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",e)}}const Jo={};function Jl(s,e){typeof s=="object"&&(e=s,s=void 0),e=e||{};const t=Lx(s,e.path||"/socket.io"),r=t.source,o=t.id,l=t.path,u=Jo[o]&&l in Jo[o].nsps,d=e.forceNew||e["force new connection"]||e.multiplex===!1||u;let h;return d?h=new Vh(r,e):(Jo[o]||(Jo[o]=new Vh(r,e)),h=Jo[o]),t.query&&!e.query&&(e.query=t.queryKey),h.socket(t.path,e)}Object.assign(Jl,{Manager:Vh,Socket:l0,io:Jl,connect:Jl});/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),c0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=Ke.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...d},h)=>Ke.createElement("svg",{ref:h,...Xx,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:c0("lucide",o),...d},[...u.map(([f,m])=>Ke.createElement(f,m)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ot=(s,e)=>{const t=Ke.forwardRef(({className:r,...o},l)=>Ke.createElement(qx,{ref:l,iconNode:e,className:c0(`lucide-${Wx(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u0=Ot("BellRing",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=Ot("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h0=Ot("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dc=Ot("ChefHat",[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vd=Ot("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=Ot("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=Ot("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=Ot("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=Ot("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ca=Ot("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=Ot("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=Ot("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=Ot("Nfc",[["path",{d:"M6 8.32a7.43 7.43 0 0 1 0 7.36",key:"9iaqei"}],["path",{d:"M9.46 6.21a11.76 11.76 0 0 1 0 11.58",key:"1yha7l"}],["path",{d:"M12.91 4.1a15.91 15.91 0 0 1 .01 15.8",key:"4iu2gk"}],["path",{d:"M16.37 2a20.16 20.16 0 0 1 0 20",key:"sap9u2"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=Ot("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=Ot("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d0=Ot("QrCode",[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=Ot("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=Ot("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=Ot("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=Ot("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ua=Ot("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=Ot("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zm=Ot("UtensilsCrossed",[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",key:"n7qcjb"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",key:"d0u48b"}],["path",{d:"m2.1 21.8 6.4-6.3",key:"yn04lh"}],["path",{d:"m19 5-7 7",key:"194lzd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=Ot("Utensils",[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=Ot("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=Ot("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=Ot("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oa=Ot("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hd="170",oo={ROTATE:0,DOLLY:1,PAN:2},no={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cy=0,Vm=1,uy=2,f0=1,p0=2,Qi=3,Or=0,Hn=1,Ji=2,Ur=0,ao=1,Hm=2,Gm=3,jm=4,hy=5,os=100,dy=101,fy=102,py=103,my=104,gy=200,vy=201,_y=202,xy=203,Wh=204,Xh=205,yy=206,Sy=207,Ey=208,My=209,wy=210,Ty=211,Ay=212,by=213,Cy=214,qh=0,Yh=1,$h=2,uo=3,Kh=4,Zh=5,Qh=6,Jh=7,m0=0,Ry=1,Py=2,Fr=0,Ny=1,Ly=2,Dy=3,Iy=4,Uy=5,Fy=6,Oy=7,g0=300,ho=301,fo=302,ed=303,td=304,fc=306,nd=1e3,ls=1001,id=1002,Mi=1003,ky=1004,Al=1005,Ni=1006,ih=1007,cs=1008,rr=1009,v0=1010,_0=1011,fa=1012,Gd=1013,hs=1014,er=1015,ma=1016,jd=1017,Wd=1018,po=1020,x0=35902,y0=1021,S0=1022,Ei=1023,E0=1024,M0=1025,lo=1026,mo=1027,w0=1028,Xd=1029,T0=1030,qd=1031,Yd=1033,ec=33776,tc=33777,nc=33778,ic=33779,rd=35840,sd=35841,od=35842,ad=35843,ld=36196,cd=37492,ud=37496,hd=37808,dd=37809,fd=37810,pd=37811,md=37812,gd=37813,vd=37814,_d=37815,xd=37816,yd=37817,Sd=37818,Ed=37819,Md=37820,wd=37821,rc=36492,Td=36494,Ad=36495,A0=36283,bd=36284,Cd=36285,Rd=36286,By=3200,zy=3201,b0=0,Vy=1,Ir="",si="srgb",_o="srgb-linear",pc="linear",Ut="srgb",zs=7680,Wm=519,Hy=512,Gy=513,jy=514,C0=515,Wy=516,Xy=517,qy=518,Yy=519,Xm=35044,qm="300 es",tr=2e3,ac=2001;class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sc=Math.PI/180,Pd=180/Math.PI;function ga(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[r&255]+wn[r>>8&255]+wn[r>>16&255]+wn[r>>24&255]).toLowerCase()}function pn(s,e,t){return Math.max(e,Math.min(t,s))}function $y(s,e){return(s%e+e)%e}function rh(s,e,t){return(1-t)*s+t*e}function ea(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ky={DEG2RAD:sc};class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(pn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,r,o,l,u,d,h,f){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,f)}set(e,t,r,o,l,u,d,h,f){const m=this.elements;return m[0]=e,m[1]=o,m[2]=d,m[3]=t,m[4]=l,m[5]=h,m[6]=r,m[7]=u,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[3],h=r[6],f=r[1],m=r[4],g=r[7],v=r[2],x=r[5],E=r[8],w=o[0],S=o[3],y=o[6],L=o[1],P=o[4],b=o[7],X=o[2],z=o[5],O=o[8];return l[0]=u*w+d*L+h*X,l[3]=u*S+d*P+h*z,l[6]=u*y+d*b+h*O,l[1]=f*w+m*L+g*X,l[4]=f*S+m*P+g*z,l[7]=f*y+m*b+g*O,l[2]=v*w+x*L+E*X,l[5]=v*S+x*P+E*z,l[8]=v*y+x*b+E*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],f=e[7],m=e[8];return t*u*m-t*d*f-r*l*m+r*d*h+o*l*f-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],f=e[7],m=e[8],g=m*u-d*f,v=d*h-m*l,x=f*l-u*h,E=t*g+r*v+o*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=g*w,e[1]=(o*f-m*r)*w,e[2]=(d*r-o*u)*w,e[3]=v*w,e[4]=(m*t-o*h)*w,e[5]=(o*l-d*t)*w,e[6]=x*w,e[7]=(r*h-f*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,d){const h=Math.cos(l),f=Math.sin(l);return this.set(r*h,r*f,-r*(h*u+f*d)+u+e,-o*f,o*h,-o*(-f*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(sh.makeScale(e,t)),this}rotate(e){return this.premultiply(sh.makeRotation(-e)),this}translate(e,t){return this.premultiply(sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sh=new ft;function R0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function lc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zy(){const s=lc("canvas");return s.style.display="block",s}const Ym={};function aa(s){s in Ym||(Ym[s]=!0,console.warn(s))}function Qy(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Jy(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function eS(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const At={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ir?pc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function nr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function co(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const $m=[.64,.33,.3,.6,.15,.06],Km=[.2126,.7152,.0722],Zm=[.3127,.329],Qm=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jm=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[_o]:{primaries:$m,whitePoint:Zm,transfer:pc,toXYZ:Qm,fromXYZ:Jm,luminanceCoefficients:Km,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:$m,whitePoint:Zm,transfer:Ut,toXYZ:Qm,fromXYZ:Jm,luminanceCoefficients:Km,outputColorSpaceConfig:{drawingBufferColorSpace:si}}});let Vs;class tS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=lc("canvas")),Vs.width=e.width,Vs.height=e.height;const r=Vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=nr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(nr(t[r]/255)*255):t[r]=nr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let nS=0;class P0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nS++}),this.uuid=ga(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(oh(o[u].image)):l.push(oh(o[u]))}else l=oh(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function oh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?tS.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let iS=0;class Gn extends ms{constructor(e=Gn.DEFAULT_IMAGE,t=Gn.DEFAULT_MAPPING,r=ls,o=ls,l=Ni,u=cs,d=Ei,h=rr,f=Gn.DEFAULT_ANISOTROPY,m=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iS++}),this.uuid=ga(),this.name="",this.source=new P0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=f,this.format=d,this.internalFormat=null,this.type=h,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==g0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nd:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case id:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nd:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case id:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=g0;Gn.DEFAULT_ANISOTROPY=1;class Kt{constructor(e=0,t=0,r=0,o=1){Kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,f=h[0],m=h[4],g=h[8],v=h[1],x=h[5],E=h[9],w=h[2],S=h[6],y=h[10];if(Math.abs(m-v)<.01&&Math.abs(g-w)<.01&&Math.abs(E-S)<.01){if(Math.abs(m+v)<.1&&Math.abs(g+w)<.1&&Math.abs(E+S)<.1&&Math.abs(f+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(f+1)/2,b=(x+1)/2,X=(y+1)/2,z=(m+v)/4,O=(g+w)/4,H=(E+S)/4;return P>b&&P>X?P<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(P),o=z/r,l=O/r):b>X?b<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(b),r=z/o,l=H/o):X<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(X),r=O/l,o=H/l),this.set(r,o,l,t),this}let L=Math.sqrt((S-E)*(S-E)+(g-w)*(g-w)+(v-m)*(v-m));return Math.abs(L)<.001&&(L=1),this.x=(S-E)/L,this.y=(g-w)/L,this.z=(v-m)/L,this.w=Math.acos((f+x+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rS extends ms{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Gn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new P0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ds extends rS{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class N0 extends Gn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sS extends Gn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fs{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,d){let h=r[o+0],f=r[o+1],m=r[o+2],g=r[o+3];const v=l[u+0],x=l[u+1],E=l[u+2],w=l[u+3];if(d===0){e[t+0]=h,e[t+1]=f,e[t+2]=m,e[t+3]=g;return}if(d===1){e[t+0]=v,e[t+1]=x,e[t+2]=E,e[t+3]=w;return}if(g!==w||h!==v||f!==x||m!==E){let S=1-d;const y=h*v+f*x+m*E+g*w,L=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const X=Math.sqrt(P),z=Math.atan2(X,y*L);S=Math.sin(S*z)/X,d=Math.sin(d*z)/X}const b=d*L;if(h=h*S+v*b,f=f*S+x*b,m=m*S+E*b,g=g*S+w*b,S===1-d){const X=1/Math.sqrt(h*h+f*f+m*m+g*g);h*=X,f*=X,m*=X,g*=X}}e[t]=h,e[t+1]=f,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,u){const d=r[o],h=r[o+1],f=r[o+2],m=r[o+3],g=l[u],v=l[u+1],x=l[u+2],E=l[u+3];return e[t]=d*E+m*g+h*x-f*v,e[t+1]=h*E+m*v+f*g-d*x,e[t+2]=f*E+m*x+d*v-h*g,e[t+3]=m*E-d*g-h*v-f*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,f=d(r/2),m=d(o/2),g=d(l/2),v=h(r/2),x=h(o/2),E=h(l/2);switch(u){case"XYZ":this._x=v*m*g+f*x*E,this._y=f*x*g-v*m*E,this._z=f*m*E+v*x*g,this._w=f*m*g-v*x*E;break;case"YXZ":this._x=v*m*g+f*x*E,this._y=f*x*g-v*m*E,this._z=f*m*E-v*x*g,this._w=f*m*g+v*x*E;break;case"ZXY":this._x=v*m*g-f*x*E,this._y=f*x*g+v*m*E,this._z=f*m*E+v*x*g,this._w=f*m*g-v*x*E;break;case"ZYX":this._x=v*m*g-f*x*E,this._y=f*x*g+v*m*E,this._z=f*m*E-v*x*g,this._w=f*m*g+v*x*E;break;case"YZX":this._x=v*m*g+f*x*E,this._y=f*x*g+v*m*E,this._z=f*m*E-v*x*g,this._w=f*m*g-v*x*E;break;case"XZY":this._x=v*m*g-f*x*E,this._y=f*x*g-v*m*E,this._z=f*m*E+v*x*g,this._w=f*m*g+v*x*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],f=t[2],m=t[6],g=t[10],v=r+d+g;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(m-h)*x,this._y=(l-f)*x,this._z=(u-o)*x}else if(r>d&&r>g){const x=2*Math.sqrt(1+r-d-g);this._w=(m-h)/x,this._x=.25*x,this._y=(o+u)/x,this._z=(l+f)/x}else if(d>g){const x=2*Math.sqrt(1+d-r-g);this._w=(l-f)/x,this._x=(o+u)/x,this._y=.25*x,this._z=(h+m)/x}else{const x=2*Math.sqrt(1+g-r-d);this._w=(u-o)/x,this._x=(l+f)/x,this._y=(h+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,f=t._z,m=t._w;return this._x=r*m+u*d+o*f-l*h,this._y=o*m+u*h+l*d-r*f,this._z=l*m+u*f+r*h-o*d,this._w=u*m-r*d-o*h-l*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const x=1-t;return this._w=x*u+t*this._w,this._x=x*r+t*this._x,this._y=x*o+t*this._y,this._z=x*l+t*this._z,this.normalize(),this}const f=Math.sqrt(h),m=Math.atan2(f,d),g=Math.sin((1-t)*m)/f,v=Math.sin(t*m)/f;return this._w=u*g+this._w*v,this._x=r*g+this._x*v,this._y=o*g+this._y*v,this._z=l*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,r=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,f=2*(u*o-d*r),m=2*(d*t-l*o),g=2*(l*r-u*t);return this.x=t+h*f+u*g-d*m,this.y=r+h*m+d*f-l*g,this.z=o+h*g+l*m-u*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-r*h,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(pn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ah=new W,eg=new fs;class va{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,vi):vi.fromBufferAttribute(l,u),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),bl.copy(r.boundingBox)),bl.applyMatrix4(e.matrixWorld),this.union(bl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Cl.subVectors(this.max,ta),Hs.subVectors(e.a,ta),Gs.subVectors(e.b,ta),js.subVectors(e.c,ta),br.subVectors(Gs,Hs),Cr.subVectors(js,Gs),Jr.subVectors(Hs,js);let t=[0,-br.z,br.y,0,-Cr.z,Cr.y,0,-Jr.z,Jr.y,br.z,0,-br.x,Cr.z,0,-Cr.x,Jr.z,0,-Jr.x,-br.y,br.x,0,-Cr.y,Cr.x,0,-Jr.y,Jr.x,0];return!lh(t,Hs,Gs,js,Cl)||(t=[1,0,0,0,1,0,0,0,1],!lh(t,Hs,Gs,js,Cl))?!1:(Rl.crossVectors(br,Cr),t=[Rl.x,Rl.y,Rl.z],lh(t,Hs,Gs,js,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const qi=[new W,new W,new W,new W,new W,new W,new W,new W],vi=new W,bl=new va,Hs=new W,Gs=new W,js=new W,br=new W,Cr=new W,Jr=new W,ta=new W,Cl=new W,Rl=new W,es=new W;function lh(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){es.fromArray(s,l);const d=o.x*Math.abs(es.x)+o.y*Math.abs(es.y)+o.z*Math.abs(es.z),h=e.dot(es),f=t.dot(es),m=r.dot(es);if(Math.max(-Math.max(h,f,m),Math.min(h,f,m))>d)return!1}return!0}const oS=new va,na=new W,ch=new W;class $d{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):oS.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);const t=na.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(na,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(ch)),this.expandByPoint(na.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yi=new W,uh=new W,Pl=new W,Rr=new W,hh=new W,Nl=new W,dh=new W;class L0{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){uh.copy(e).add(t).multiplyScalar(.5),Pl.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(uh);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Pl),d=Rr.dot(this.direction),h=-Rr.dot(Pl),f=Rr.lengthSq(),m=Math.abs(1-u*u);let g,v,x,E;if(m>0)if(g=u*h-d,v=u*d-h,E=l*m,g>=0)if(v>=-E)if(v<=E){const w=1/m;g*=w,v*=w,x=g*(g+u*v+2*d)+v*(u*g+v+2*h)+f}else v=l,g=Math.max(0,-(u*v+d)),x=-g*g+v*(v+2*h)+f;else v=-l,g=Math.max(0,-(u*v+d)),x=-g*g+v*(v+2*h)+f;else v<=-E?(g=Math.max(0,-(-u*l+d)),v=g>0?-l:Math.min(Math.max(-l,-h),l),x=-g*g+v*(v+2*h)+f):v<=E?(g=0,v=Math.min(Math.max(-l,-h),l),x=v*(v+2*h)+f):(g=Math.max(0,-(u*l+d)),v=g>0?l:Math.min(Math.max(-l,-h),l),x=-g*g+v*(v+2*h)+f);else v=u>0?-l:l,g=Math.max(0,-(u*v+d)),x=-g*g+v*(v+2*h)+f;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(uh).addScaledVector(Pl,v),x}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);const r=Yi.dot(this.direction),o=Yi.dot(Yi)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,d,h;const f=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,v=this.origin;return f>=0?(r=(e.min.x-v.x)*f,o=(e.max.x-v.x)*f):(r=(e.max.x-v.x)*f,o=(e.min.x-v.x)*f),m>=0?(l=(e.min.y-v.y)*m,u=(e.max.y-v.y)*m):(l=(e.max.y-v.y)*m,u=(e.min.y-v.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),g>=0?(d=(e.min.z-v.z)*g,h=(e.max.z-v.z)*g):(d=(e.max.z-v.z)*g,h=(e.min.z-v.z)*g),r>h||d>o)||((d>r||r!==r)&&(r=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,r,o,l){hh.subVectors(t,e),Nl.subVectors(r,e),dh.crossVectors(hh,Nl);let u=this.direction.dot(dh),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Rr.subVectors(this.origin,e);const h=d*this.direction.dot(Nl.crossVectors(Rr,Nl));if(h<0)return null;const f=d*this.direction.dot(hh.cross(Rr));if(f<0||h+f>u)return null;const m=-d*Rr.dot(dh);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt{constructor(e,t,r,o,l,u,d,h,f,m,g,v,x,E,w,S){qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,f,m,g,v,x,E,w,S)}set(e,t,r,o,l,u,d,h,f,m,g,v,x,E,w,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=u,y[9]=d,y[13]=h,y[2]=f,y[6]=m,y[10]=g,y[14]=v,y[3]=x,y[7]=E,y[11]=w,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Ws.setFromMatrixColumn(e,0).length(),l=1/Ws.setFromMatrixColumn(e,1).length(),u=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(o),f=Math.sin(o),m=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const v=u*m,x=u*g,E=d*m,w=d*g;t[0]=h*m,t[4]=-h*g,t[8]=f,t[1]=x+E*f,t[5]=v-w*f,t[9]=-d*h,t[2]=w-v*f,t[6]=E+x*f,t[10]=u*h}else if(e.order==="YXZ"){const v=h*m,x=h*g,E=f*m,w=f*g;t[0]=v+w*d,t[4]=E*d-x,t[8]=u*f,t[1]=u*g,t[5]=u*m,t[9]=-d,t[2]=x*d-E,t[6]=w+v*d,t[10]=u*h}else if(e.order==="ZXY"){const v=h*m,x=h*g,E=f*m,w=f*g;t[0]=v-w*d,t[4]=-u*g,t[8]=E+x*d,t[1]=x+E*d,t[5]=u*m,t[9]=w-v*d,t[2]=-u*f,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const v=u*m,x=u*g,E=d*m,w=d*g;t[0]=h*m,t[4]=E*f-x,t[8]=v*f+w,t[1]=h*g,t[5]=w*f+v,t[9]=x*f-E,t[2]=-f,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const v=u*h,x=u*f,E=d*h,w=d*f;t[0]=h*m,t[4]=w-v*g,t[8]=E*g+x,t[1]=g,t[5]=u*m,t[9]=-d*m,t[2]=-f*m,t[6]=x*g+E,t[10]=v-w*g}else if(e.order==="XZY"){const v=u*h,x=u*f,E=d*h,w=d*f;t[0]=h*m,t[4]=-g,t[8]=f*m,t[1]=v*g+w,t[5]=u*m,t[9]=x*g-E,t[2]=E*g-x,t[6]=d*m,t[10]=w*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(aS,e,lS)}lookAt(e,t,r){const o=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Pr.crossVectors(r,Yn),Pr.lengthSq()===0&&(Math.abs(r.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Pr.crossVectors(r,Yn)),Pr.normalize(),Ll.crossVectors(Yn,Pr),o[0]=Pr.x,o[4]=Ll.x,o[8]=Yn.x,o[1]=Pr.y,o[5]=Ll.y,o[9]=Yn.y,o[2]=Pr.z,o[6]=Ll.z,o[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[4],h=r[8],f=r[12],m=r[1],g=r[5],v=r[9],x=r[13],E=r[2],w=r[6],S=r[10],y=r[14],L=r[3],P=r[7],b=r[11],X=r[15],z=o[0],O=o[4],H=o[8],N=o[12],C=o[1],B=o[5],re=o[9],J=o[13],le=o[2],he=o[6],ce=o[10],de=o[14],F=o[3],Q=o[7],K=o[11],I=o[15];return l[0]=u*z+d*C+h*le+f*F,l[4]=u*O+d*B+h*he+f*Q,l[8]=u*H+d*re+h*ce+f*K,l[12]=u*N+d*J+h*de+f*I,l[1]=m*z+g*C+v*le+x*F,l[5]=m*O+g*B+v*he+x*Q,l[9]=m*H+g*re+v*ce+x*K,l[13]=m*N+g*J+v*de+x*I,l[2]=E*z+w*C+S*le+y*F,l[6]=E*O+w*B+S*he+y*Q,l[10]=E*H+w*re+S*ce+y*K,l[14]=E*N+w*J+S*de+y*I,l[3]=L*z+P*C+b*le+X*F,l[7]=L*O+P*B+b*he+X*Q,l[11]=L*H+P*re+b*ce+X*K,l[15]=L*N+P*J+b*de+X*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],f=e[13],m=e[2],g=e[6],v=e[10],x=e[14],E=e[3],w=e[7],S=e[11],y=e[15];return E*(+l*h*g-o*f*g-l*d*v+r*f*v+o*d*x-r*h*x)+w*(+t*h*x-t*f*v+l*u*v-o*u*x+o*f*m-l*h*m)+S*(+t*f*g-t*d*x-l*u*g+r*u*x+l*d*m-r*f*m)+y*(-o*d*m-t*h*g+t*d*v+o*u*g-r*u*v+r*h*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],f=e[7],m=e[8],g=e[9],v=e[10],x=e[11],E=e[12],w=e[13],S=e[14],y=e[15],L=g*S*f-w*v*f+w*h*x-d*S*x-g*h*y+d*v*y,P=E*v*f-m*S*f-E*h*x+u*S*x+m*h*y-u*v*y,b=m*w*f-E*g*f+E*d*x-u*w*x-m*d*y+u*g*y,X=E*g*h-m*w*h-E*d*v+u*w*v+m*d*S-u*g*S,z=t*L+r*P+o*b+l*X;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/z;return e[0]=L*O,e[1]=(w*v*l-g*S*l-w*o*x+r*S*x+g*o*y-r*v*y)*O,e[2]=(d*S*l-w*h*l+w*o*f-r*S*f-d*o*y+r*h*y)*O,e[3]=(g*h*l-d*v*l-g*o*f+r*v*f+d*o*x-r*h*x)*O,e[4]=P*O,e[5]=(m*S*l-E*v*l+E*o*x-t*S*x-m*o*y+t*v*y)*O,e[6]=(E*h*l-u*S*l-E*o*f+t*S*f+u*o*y-t*h*y)*O,e[7]=(u*v*l-m*h*l+m*o*f-t*v*f-u*o*x+t*h*x)*O,e[8]=b*O,e[9]=(E*g*l-m*w*l-E*r*x+t*w*x+m*r*y-t*g*y)*O,e[10]=(u*w*l-E*d*l+E*r*f-t*w*f-u*r*y+t*d*y)*O,e[11]=(m*d*l-u*g*l-m*r*f+t*g*f+u*r*x-t*d*x)*O,e[12]=X*O,e[13]=(m*w*o-E*g*o+E*r*v-t*w*v-m*r*S+t*g*S)*O,e[14]=(E*d*o-u*w*o-E*r*h+t*w*h+u*r*S-t*d*S)*O,e[15]=(u*g*o-m*d*o+m*r*h-t*g*h-u*r*v+t*d*v)*O,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,d=e.y,h=e.z,f=l*u,m=l*d;return this.set(f*u+r,f*d-o*h,f*h+o*d,0,f*d+o*h,m*d+r,m*h-o*u,0,f*h-o*d,m*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,f=l+l,m=u+u,g=d+d,v=l*f,x=l*m,E=l*g,w=u*m,S=u*g,y=d*g,L=h*f,P=h*m,b=h*g,X=r.x,z=r.y,O=r.z;return o[0]=(1-(w+y))*X,o[1]=(x+b)*X,o[2]=(E-P)*X,o[3]=0,o[4]=(x-b)*z,o[5]=(1-(v+y))*z,o[6]=(S+L)*z,o[7]=0,o[8]=(E+P)*O,o[9]=(S-L)*O,o[10]=(1-(v+w))*O,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Ws.set(o[0],o[1],o[2]).length();const u=Ws.set(o[4],o[5],o[6]).length(),d=Ws.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],_i.copy(this);const f=1/l,m=1/u,g=1/d;return _i.elements[0]*=f,_i.elements[1]*=f,_i.elements[2]*=f,_i.elements[4]*=m,_i.elements[5]*=m,_i.elements[6]*=m,_i.elements[8]*=g,_i.elements[9]*=g,_i.elements[10]*=g,t.setFromRotationMatrix(_i),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,o,l,u,d=tr){const h=this.elements,f=2*l/(t-e),m=2*l/(r-o),g=(t+e)/(t-e),v=(r+o)/(r-o);let x,E;if(d===tr)x=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(d===ac)x=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=f,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=m,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,d=tr){const h=this.elements,f=1/(t-e),m=1/(r-o),g=1/(u-l),v=(t+e)*f,x=(r+o)*m;let E,w;if(d===tr)E=(u+l)*g,w=-2*g;else if(d===ac)E=l*g,w=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*f,h[4]=0,h[8]=0,h[12]=-v,h[1]=0,h[5]=2*m,h[9]=0,h[13]=-x,h[2]=0,h[6]=0,h[10]=w,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ws=new W,_i=new qt,aS=new W(0,0,0),lS=new W(1,1,1),Pr=new W,Ll=new W,Yn=new W,tg=new qt,ng=new fs;class Ui{constructor(e=0,t=0,r=0,o=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],f=o[5],m=o[9],g=o[2],v=o[6],x=o[10];switch(t){case"XYZ":this._y=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,f),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(pn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-u,f)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-pn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,f));break;case"YZX":this._z=Math.asin(pn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,f),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-m,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return tg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tg,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ng.setFromEuler(this),this.setFromQuaternion(ng,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class D0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let cS=0;const ig=new W,Xs=new fs,$i=new qt,Dl=new W,ia=new W,uS=new W,hS=new fs,rg=new W(1,0,0),sg=new W(0,1,0),og=new W(0,0,1),ag={type:"added"},dS={type:"removed"},qs={type:"childadded",child:null},fh={type:"childremoved",child:null};class An extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=ga(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new W,t=new Ui,r=new fs,o=new W(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new qt},normalMatrix:{value:new ft}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new D0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(rg,e)}rotateY(e){return this.rotateOnAxis(sg,e)}rotateZ(e){return this.rotateOnAxis(og,e)}translateOnAxis(e,t){return ig.copy(e).applyQuaternion(this.quaternion),this.position.add(ig.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rg,e)}translateY(e){return this.translateOnAxis(sg,e)}translateZ(e){return this.translateOnAxis(og,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Dl.copy(e):Dl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(ia,Dl,this.up):$i.lookAt(Dl,ia,this.up),this.quaternion.setFromRotationMatrix($i),o&&($i.extractRotation(o.matrixWorld),Xs.setFromRotationMatrix($i),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ag),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dS),fh.child=e,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ag),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,uS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,hS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let f=0,m=h.length;f<m;f++){const g=h[f];l(e.shapes,g)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,f=this.material.length;h<f;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),f=u(e.textures),m=u(e.images),g=u(e.shapes),v=u(e.skeletons),x=u(e.animations),E=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),f.length>0&&(r.textures=f),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),x.length>0&&(r.animations=x),E.length>0&&(r.nodes=E)}return r.object=o,r;function u(d){const h=[];for(const f in d){const m=d[f];delete m.metadata,h.push(m)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}An.DEFAULT_UP=new W(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new W,Ki=new W,ph=new W,Zi=new W,Ys=new W,$s=new W,lg=new W,mh=new W,gh=new W,vh=new W,_h=new Kt,xh=new Kt,yh=new Kt;class Si{constructor(e=new W,t=new W,r=new W){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),xi.subVectors(e,t),o.cross(xi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){xi.subVectors(o,t),Ki.subVectors(r,t),ph.subVectors(e,t);const u=xi.dot(xi),d=xi.dot(Ki),h=xi.dot(ph),f=Ki.dot(Ki),m=Ki.dot(ph),g=u*f-d*d;if(g===0)return l.set(0,0,0),null;const v=1/g,x=(f*h-d*m)*v,E=(u*m-d*h)*v;return l.set(1-x-E,E,x)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,r,o,l,u,d,h){return this.getBarycoord(e,t,r,o,Zi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Zi.x),h.addScaledVector(u,Zi.y),h.addScaledVector(d,Zi.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return _h.setScalar(0),xh.setScalar(0),yh.setScalar(0),_h.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,r),yh.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(_h,l.x),u.addScaledVector(xh,l.y),u.addScaledVector(yh,l.z),u}static isFrontFacing(e,t,r,o){return xi.subVectors(r,t),Ki.subVectors(e,t),xi.cross(Ki).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),xi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Si.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,d;Ys.subVectors(o,r),$s.subVectors(l,r),mh.subVectors(e,r);const h=Ys.dot(mh),f=$s.dot(mh);if(h<=0&&f<=0)return t.copy(r);gh.subVectors(e,o);const m=Ys.dot(gh),g=$s.dot(gh);if(m>=0&&g<=m)return t.copy(o);const v=h*g-m*f;if(v<=0&&h>=0&&m<=0)return u=h/(h-m),t.copy(r).addScaledVector(Ys,u);vh.subVectors(e,l);const x=Ys.dot(vh),E=$s.dot(vh);if(E>=0&&x<=E)return t.copy(l);const w=x*f-h*E;if(w<=0&&f>=0&&E<=0)return d=f/(f-E),t.copy(r).addScaledVector($s,d);const S=m*E-x*g;if(S<=0&&g-m>=0&&x-E>=0)return lg.subVectors(l,o),d=(g-m)/(g-m+(x-E)),t.copy(o).addScaledVector(lg,d);const y=1/(S+w+v);return u=w*y,d=v*y,t.copy(r).addScaledVector(Ys,u).addScaledVector($s,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},Il={h:0,s:0,l:0};function Sh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class _t{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=r,At.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=At.workingColorSpace){if(e=$y(e,1),t=pn(t,0,1),r=pn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Sh(u,l,e+1/3),this.g=Sh(u,l,e),this.b=Sh(u,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=si){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){const r=I0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return At.fromWorkingColorSpace(Tn.copy(this),e),Math.round(pn(Tn.r*255,0,255))*65536+Math.round(pn(Tn.g*255,0,255))*256+Math.round(pn(Tn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(Tn.copy(this),t);const r=Tn.r,o=Tn.g,l=Tn.b,u=Math.max(r,o,l),d=Math.min(r,o,l);let h,f;const m=(d+u)/2;if(d===u)h=0,f=0;else{const g=u-d;switch(f=m<=.5?g/(u+d):g/(2-u-d),u){case r:h=(o-l)/g+(o<l?6:0);break;case o:h=(l-r)/g+2;break;case l:h=(r-o)/g+4;break}h/=6}return e.h=h,e.s=f,e.l=m,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=si){At.fromWorkingColorSpace(Tn.copy(this),e);const t=Tn.r,r=Tn.g,o=Tn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(Il);const r=rh(Nr.h,Il.h,t),o=rh(Nr.s,Il.s,t),l=rh(Nr.l,Il.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new _t;_t.NAMES=I0;let fS=0;class xo extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fS++}),this.uuid=ga(),this.name="",this.blending=ao,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(r.blending=this.blending),this.side!==Or&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Wh&&(r.blendSrc=this.blendSrc),this.blendDst!==Xh&&(r.blendDst=this.blendDst),this.blendEquation!==os&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class U0 extends xo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=m0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const en=new W,Ul=new je;class Di{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Xm,this.updateRanges=[],this.gpuType=er,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ea(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=zn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ea(t,this.array)),t}setX(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ea(t,this.array)),t}setY(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ea(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ea(t,this.array)),t}setW(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),r=zn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),r=zn(r,this.array),o=zn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),r=zn(r,this.array),o=zn(o,this.array),l=zn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xm&&(e.usage=this.usage),e}}class F0 extends Di{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class O0 extends Di{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Zt extends Di{constructor(e,t,r){super(new Float32Array(e),t,r)}}let pS=0;const ri=new qt,Eh=new An,Ks=new W,$n=new va,ra=new va,fn=new W;class li extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pS++}),this.uuid=ga(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R0(e)?O0:F0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ft().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,r){return ri.makeTranslation(e,t,r),this.applyMatrix4(ri),this}scale(e,t,r){return ri.makeScale(e,t,r),this.applyMatrix4(ri),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Zt(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new va);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];$n.setFromBufferAttribute(l),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $d);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const r=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];ra.setFromBufferAttribute(d),this.morphTargetsRelative?(fn.addVectors($n.min,ra.min),$n.expandByPoint(fn),fn.addVectors($n.max,ra.max),$n.expandByPoint(fn)):($n.expandByPoint(ra.min),$n.expandByPoint(ra.max))}$n.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)fn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(fn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let f=0,m=d.count;f<m;f++)fn.fromBufferAttribute(d,f),h&&(Ks.fromBufferAttribute(e,f),fn.add(Ks)),o=Math.max(o,r.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Di(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let H=0;H<r.count;H++)d[H]=new W,h[H]=new W;const f=new W,m=new W,g=new W,v=new je,x=new je,E=new je,w=new W,S=new W;function y(H,N,C){f.fromBufferAttribute(r,H),m.fromBufferAttribute(r,N),g.fromBufferAttribute(r,C),v.fromBufferAttribute(l,H),x.fromBufferAttribute(l,N),E.fromBufferAttribute(l,C),m.sub(f),g.sub(f),x.sub(v),E.sub(v);const B=1/(x.x*E.y-E.x*x.y);isFinite(B)&&(w.copy(m).multiplyScalar(E.y).addScaledVector(g,-x.y).multiplyScalar(B),S.copy(g).multiplyScalar(x.x).addScaledVector(m,-E.x).multiplyScalar(B),d[H].add(w),d[N].add(w),d[C].add(w),h[H].add(S),h[N].add(S),h[C].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let H=0,N=L.length;H<N;++H){const C=L[H],B=C.start,re=C.count;for(let J=B,le=B+re;J<le;J+=3)y(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const P=new W,b=new W,X=new W,z=new W;function O(H){X.fromBufferAttribute(o,H),z.copy(X);const N=d[H];P.copy(N),P.sub(X.multiplyScalar(X.dot(N))).normalize(),b.crossVectors(z,N);const B=b.dot(h[H])<0?-1:1;u.setXYZW(H,P.x,P.y,P.z,B)}for(let H=0,N=L.length;H<N;++H){const C=L[H],B=C.start,re=C.count;for(let J=B,le=B+re;J<le;J+=3)O(e.getX(J+0)),O(e.getX(J+1)),O(e.getX(J+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Di(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,x=r.count;v<x;v++)r.setXYZ(v,0,0,0);const o=new W,l=new W,u=new W,d=new W,h=new W,f=new W,m=new W,g=new W;if(e)for(let v=0,x=e.count;v<x;v+=3){const E=e.getX(v+0),w=e.getX(v+1),S=e.getX(v+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,S),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,w),f.fromBufferAttribute(r,S),d.add(m),h.add(m),f.add(m),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(w,h.x,h.y,h.z),r.setXYZ(S,f.x,f.y,f.z)}else for(let v=0,x=t.count;v<x;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),r.setXYZ(v+0,m.x,m.y,m.z),r.setXYZ(v+1,m.x,m.y,m.z),r.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(d,h){const f=d.array,m=d.itemSize,g=d.normalized,v=new f.constructor(h.length*m);let x=0,E=0;for(let w=0,S=h.length;w<S;w++){d.isInterleavedBufferAttribute?x=h[w]*d.data.stride+d.offset:x=h[w]*m;for(let y=0;y<m;y++)v[E++]=f[x++]}return new Di(v,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new li,r=this.index.array,o=this.attributes;for(const d in o){const h=o[d],f=e(h,r);t.setAttribute(d,f)}const l=this.morphAttributes;for(const d in l){const h=[],f=l[d];for(let m=0,g=f.length;m<g;m++){const v=f[m],x=e(v,r);h.push(x)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const f=u[d];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const f=r[h];e.data.attributes[h]=f.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],m=[];for(let g=0,v=f.length;g<v;g++){const x=f[g];m.push(x.toJSON(e.data))}m.length>0&&(o[h]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const f in o){const m=o[f];this.setAttribute(f,m.clone(t))}const l=e.morphAttributes;for(const f in l){const m=[],g=l[f];for(let v=0,x=g.length;v<x;v++)m.push(g[v].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let f=0,m=u.length;f<m;f++){const g=u[f];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cg=new qt,ts=new L0,Fl=new $d,ug=new W,Ol=new W,kl=new W,Bl=new W,Mh=new W,zl=new W,hg=new W,Vl=new W;class at extends An{constructor(e=new li,t=new U0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){zl.set(0,0,0);for(let h=0,f=l.length;h<f;h++){const m=d[h],g=l[h];m!==0&&(Mh.fromBufferAttribute(g,e),u?zl.addScaledVector(Mh,m):zl.addScaledVector(Mh.sub(t),m))}t.add(zl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Fl.copy(r.boundingSphere),Fl.applyMatrix4(l),ts.copy(e.ray).recast(e.near),!(Fl.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Fl,ug)===null||ts.origin.distanceToSquared(ug)>(e.far-e.near)**2))&&(cg.copy(l).invert(),ts.copy(e.ray).applyMatrix4(cg),!(r.boundingBox!==null&&ts.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,f=l.attributes.uv,m=l.attributes.uv1,g=l.attributes.normal,v=l.groups,x=l.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,w=v.length;E<w;E++){const S=v[E],y=u[S.materialIndex],L=Math.max(S.start,x.start),P=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let b=L,X=P;b<X;b+=3){const z=d.getX(b),O=d.getX(b+1),H=d.getX(b+2);o=Hl(this,y,e,r,f,m,g,z,O,H),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const E=Math.max(0,x.start),w=Math.min(d.count,x.start+x.count);for(let S=E,y=w;S<y;S+=3){const L=d.getX(S),P=d.getX(S+1),b=d.getX(S+2);o=Hl(this,u,e,r,f,m,g,L,P,b),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let E=0,w=v.length;E<w;E++){const S=v[E],y=u[S.materialIndex],L=Math.max(S.start,x.start),P=Math.min(h.count,Math.min(S.start+S.count,x.start+x.count));for(let b=L,X=P;b<X;b+=3){const z=b,O=b+1,H=b+2;o=Hl(this,y,e,r,f,m,g,z,O,H),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const E=Math.max(0,x.start),w=Math.min(h.count,x.start+x.count);for(let S=E,y=w;S<y;S+=3){const L=S,P=S+1,b=S+2;o=Hl(this,u,e,r,f,m,g,L,P,b),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function mS(s,e,t,r,o,l,u,d){let h;if(e.side===Hn?h=r.intersectTriangle(u,l,o,!0,d):h=r.intersectTriangle(o,l,u,e.side===Or,d),h===null)return null;Vl.copy(d),Vl.applyMatrix4(s.matrixWorld);const f=t.ray.origin.distanceTo(Vl);return f<t.near||f>t.far?null:{distance:f,point:Vl.clone(),object:s}}function Hl(s,e,t,r,o,l,u,d,h,f){s.getVertexPosition(d,Ol),s.getVertexPosition(h,kl),s.getVertexPosition(f,Bl);const m=mS(s,e,t,r,Ol,kl,Bl,hg);if(m){const g=new W;Si.getBarycoord(hg,Ol,kl,Bl,g),o&&(m.uv=Si.getInterpolatedAttribute(o,d,h,f,g,new je)),l&&(m.uv1=Si.getInterpolatedAttribute(l,d,h,f,g,new je)),u&&(m.normal=Si.getInterpolatedAttribute(u,d,h,f,g,new W),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const v={a:d,b:h,c:f,normal:new W,materialIndex:0};Si.getNormal(Ol,kl,Bl,v.normal),m.face=v,m.barycoord=g}return m}class ir extends li{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],f=[],m=[],g=[];let v=0,x=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,o,u,2),E("x","z","y",1,-1,e,r,-t,o,u,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(m,3)),this.setAttribute("uv",new Zt(g,2));function E(w,S,y,L,P,b,X,z,O,H,N){const C=b/O,B=X/H,re=b/2,J=X/2,le=z/2,he=O+1,ce=H+1;let de=0,F=0;const Q=new W;for(let K=0;K<ce;K++){const I=K*B-J;for(let ee=0;ee<he;ee++){const be=ee*C-re;Q[w]=be*L,Q[S]=I*P,Q[y]=le,f.push(Q.x,Q.y,Q.z),Q[w]=0,Q[S]=0,Q[y]=z>0?1:-1,m.push(Q.x,Q.y,Q.z),g.push(ee/O),g.push(1-K/H),de+=1}}for(let K=0;K<H;K++)for(let I=0;I<O;I++){const ee=v+I+he*K,be=v+I+he*(K+1),ie=v+(I+1)+he*(K+1),pe=v+(I+1)+he*K;h.push(ee,be,pe),h.push(be,ie,pe),F+=6}d.addGroup(x,F,N),x+=F,v+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Nn(s){const e={};for(let t=0;t<s.length;t++){const r=go(s[t]);for(const o in r)e[o]=r[o]}return e}function gS(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function k0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const vS={clone:go,merge:Nn};var _S=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kr extends xo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_S,this.fragmentShader=xS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=gS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class B0 extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=tr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new W,dg=new je,fg=new je;class ai extends B0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pd*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,dg,fg),t.subVectors(fg,dg)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sc*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,f=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/f,o*=u.width/h,r*=u.height/f}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zs=-90,Qs=1;class yS extends An{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ai(Zs,Qs,e,t);o.layers=this.layers,this.add(o);const l=new ai(Zs,Qs,e,t);l.layers=this.layers,this.add(l);const u=new ai(Zs,Qs,e,t);u.layers=this.layers,this.add(u);const d=new ai(Zs,Qs,e,t);d.layers=this.layers,this.add(d);const h=new ai(Zs,Qs,e,t);h.layers=this.layers,this.add(h);const f=new ai(Zs,Qs,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,d,h]=t;for(const f of t)this.remove(f);if(e===tr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ac)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,f,m]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,f),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(g,v,x),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class z0 extends Gn{constructor(e,t,r,o,l,u,d,h,f,m){e=e!==void 0?e:[],t=t!==void 0?t:ho,super(e,t,r,o,l,u,d,h,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class SS extends ds{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new z0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ir(5,5,5),l=new kr({name:"CubemapFromEquirect",uniforms:go(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Hn,blending:Ur});l.uniforms.tEquirect.value=t;const u=new at(o,l),d=t.minFilter;return t.minFilter===cs&&(t.minFilter=Ni),new yS(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const wh=new W,ES=new W,MS=new ft;class Dr{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=wh.subVectors(r,t).cross(ES.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(wh),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||MS.getNormalMatrix(e),o=this.coplanarPoint(wh).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new $d,Gl=new W;class Kd{constructor(e=new Dr,t=new Dr,r=new Dr,o=new Dr,l=new Dr,u=new Dr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=tr){const r=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],h=o[3],f=o[4],m=o[5],g=o[6],v=o[7],x=o[8],E=o[9],w=o[10],S=o[11],y=o[12],L=o[13],P=o[14],b=o[15];if(r[0].setComponents(h-l,v-f,S-x,b-y).normalize(),r[1].setComponents(h+l,v+f,S+x,b+y).normalize(),r[2].setComponents(h+u,v+m,S+E,b+L).normalize(),r[3].setComponents(h-u,v-m,S-E,b-L).normalize(),r[4].setComponents(h-d,v-g,S-w,b-P).normalize(),t===tr)r[5].setComponents(h+d,v+g,S+w,b+P).normalize();else if(t===ac)r[5].setComponents(d,g,w,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Gl.x=o.normal.x>0?e.max.x:e.min.x,Gl.y=o.normal.y>0?e.max.y:e.min.y,Gl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function V0(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function wS(s){const e=new WeakMap;function t(d,h){const f=d.array,m=d.usage,g=f.byteLength,v=s.createBuffer();s.bindBuffer(h,v),s.bufferData(h,f,m),d.onUploadCallback();let x;if(f instanceof Float32Array)x=s.FLOAT;else if(f instanceof Uint16Array)d.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=s.SHORT;else if(f instanceof Uint32Array)x=s.UNSIGNED_INT;else if(f instanceof Int32Array)x=s.INT;else if(f instanceof Int8Array)x=s.BYTE;else if(f instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,h,f){const m=h.array,g=h.updateRanges;if(s.bindBuffer(f,d),g.length===0)s.bufferSubData(f,0,m);else{g.sort((x,E)=>x.start-E.start);let v=0;for(let x=1;x<g.length;x++){const E=g[v],w=g[x];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++v,g[v]=w)}g.length=v+1;for(let x=0,E=g.length;x<E;x++){const w=g[x];s.bufferSubData(f,w.start*m.BYTES_PER_ELEMENT,m,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const m=e.get(d);(!m||m.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const f=e.get(d);if(f===void 0)e.set(d,t(d,h));else if(f.version<d.version){if(f.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,d,h),f.version=d.version}}return{get:o,remove:l,update:u}}class mc extends li{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(r),h=Math.floor(o),f=d+1,m=h+1,g=e/d,v=t/h,x=[],E=[],w=[],S=[];for(let y=0;y<m;y++){const L=y*v-u;for(let P=0;P<f;P++){const b=P*g-l;E.push(b,-L,0),w.push(0,0,1),S.push(P/d),S.push(1-y/h)}}for(let y=0;y<h;y++)for(let L=0;L<d;L++){const P=L+f*y,b=L+f*(y+1),X=L+1+f*(y+1),z=L+1+f*y;x.push(P,b,z),x.push(b,X,z)}this.setIndex(x),this.setAttribute("position",new Zt(E,3)),this.setAttribute("normal",new Zt(w,3)),this.setAttribute("uv",new Zt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mc(e.width,e.height,e.widthSegments,e.heightSegments)}}var TS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,AS=`#ifdef USE_ALPHAHASH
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
#endif`,bS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,PS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,NS=`#ifdef USE_AOMAP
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
#endif`,LS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,DS=`#ifdef USE_BATCHING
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
#endif`,IS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,US=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,FS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kS=`#ifdef USE_IRIDESCENCE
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
#endif`,BS=`#ifdef USE_BUMPMAP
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
#endif`,zS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,VS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,HS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,GS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,WS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,XS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,YS=`#define PI 3.141592653589793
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
} // validated`,$S=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,KS=`vec3 transformedNormal = objectNormal;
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
#endif`,ZS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,QS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",n1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d1=`#ifdef USE_GRADIENTMAP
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
}`,f1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g1=`uniform bool receiveShadow;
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
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,_1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E1=`PhysicalMaterial material;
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
#endif`,M1=`struct PhysicalMaterial {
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
}`,w1=`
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`#ifdef USE_MORPHTARGETS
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
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q1=`#ifdef USE_NORMALMAP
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
#endif`,Y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cE=`float getShadowMask() {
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
}`,uE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hE=`#ifdef USE_SKINNING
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
#endif`,dE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fE=`#ifdef USE_SKINNING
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
#endif`,pE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_E=`#ifdef USE_TRANSMISSION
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
#endif`,xE=`#ifdef USE_TRANSMISSION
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
#endif`,yE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ME=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TE=`uniform sampler2D t2D;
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
}`,AE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,CE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PE=`#include <common>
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
}`,NE=`#if DEPTH_PACKING == 3200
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
}`,LE=`#define DISTANCE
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
}`,DE=`#define DISTANCE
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
}`,IE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FE=`uniform float scale;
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
}`,OE=`uniform vec3 diffuse;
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
}`,kE=`#include <common>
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
}`,BE=`uniform vec3 diffuse;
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
}`,zE=`#define LAMBERT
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
}`,VE=`#define LAMBERT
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
}`,HE=`#define MATCAP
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
}`,GE=`#define MATCAP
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
}`,jE=`#define NORMAL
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
}`,WE=`#define NORMAL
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
}`,XE=`#define PHONG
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
}`,qE=`#define PHONG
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
}`,YE=`#define STANDARD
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
}`,$E=`#define STANDARD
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
}`,KE=`#define TOON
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
}`,ZE=`#define TOON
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
}`,QE=`uniform float size;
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
}`,JE=`uniform vec3 diffuse;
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
}`,eM=`#include <common>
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
}`,tM=`uniform vec3 color;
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
}`,nM=`uniform float rotation;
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
}`,iM=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:TS,alphahash_pars_fragment:AS,alphamap_fragment:bS,alphamap_pars_fragment:CS,alphatest_fragment:RS,alphatest_pars_fragment:PS,aomap_fragment:NS,aomap_pars_fragment:LS,batching_pars_vertex:DS,batching_vertex:IS,begin_vertex:US,beginnormal_vertex:FS,bsdfs:OS,iridescence_fragment:kS,bumpmap_pars_fragment:BS,clipping_planes_fragment:zS,clipping_planes_pars_fragment:VS,clipping_planes_pars_vertex:HS,clipping_planes_vertex:GS,color_fragment:jS,color_pars_fragment:WS,color_pars_vertex:XS,color_vertex:qS,common:YS,cube_uv_reflection_fragment:$S,defaultnormal_vertex:KS,displacementmap_pars_vertex:ZS,displacementmap_vertex:QS,emissivemap_fragment:JS,emissivemap_pars_fragment:e1,colorspace_fragment:t1,colorspace_pars_fragment:n1,envmap_fragment:i1,envmap_common_pars_fragment:r1,envmap_pars_fragment:s1,envmap_pars_vertex:o1,envmap_physical_pars_fragment:v1,envmap_vertex:a1,fog_vertex:l1,fog_pars_vertex:c1,fog_fragment:u1,fog_pars_fragment:h1,gradientmap_pars_fragment:d1,lightmap_pars_fragment:f1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:m1,lights_pars_begin:g1,lights_toon_fragment:_1,lights_toon_pars_fragment:x1,lights_phong_fragment:y1,lights_phong_pars_fragment:S1,lights_physical_fragment:E1,lights_physical_pars_fragment:M1,lights_fragment_begin:w1,lights_fragment_maps:T1,lights_fragment_end:A1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:C1,logdepthbuf_pars_vertex:R1,logdepthbuf_vertex:P1,map_fragment:N1,map_pars_fragment:L1,map_particle_fragment:D1,map_particle_pars_fragment:I1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:F1,morphinstance_vertex:O1,morphcolor_vertex:k1,morphnormal_vertex:B1,morphtarget_pars_vertex:z1,morphtarget_vertex:V1,normal_fragment_begin:H1,normal_fragment_maps:G1,normal_pars_fragment:j1,normal_pars_vertex:W1,normal_vertex:X1,normalmap_pars_fragment:q1,clearcoat_normal_fragment_begin:Y1,clearcoat_normal_fragment_maps:$1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:Z1,opaque_fragment:Q1,packing:J1,premultiplied_alpha_fragment:eE,project_vertex:tE,dithering_fragment:nE,dithering_pars_fragment:iE,roughnessmap_fragment:rE,roughnessmap_pars_fragment:sE,shadowmap_pars_fragment:oE,shadowmap_pars_vertex:aE,shadowmap_vertex:lE,shadowmask_pars_fragment:cE,skinbase_vertex:uE,skinning_pars_vertex:hE,skinning_vertex:dE,skinnormal_vertex:fE,specularmap_fragment:pE,specularmap_pars_fragment:mE,tonemapping_fragment:gE,tonemapping_pars_fragment:vE,transmission_fragment:_E,transmission_pars_fragment:xE,uv_pars_fragment:yE,uv_pars_vertex:SE,uv_vertex:EE,worldpos_vertex:ME,background_vert:wE,background_frag:TE,backgroundCube_vert:AE,backgroundCube_frag:bE,cube_vert:CE,cube_frag:RE,depth_vert:PE,depth_frag:NE,distanceRGBA_vert:LE,distanceRGBA_frag:DE,equirect_vert:IE,equirect_frag:UE,linedashed_vert:FE,linedashed_frag:OE,meshbasic_vert:kE,meshbasic_frag:BE,meshlambert_vert:zE,meshlambert_frag:VE,meshmatcap_vert:HE,meshmatcap_frag:GE,meshnormal_vert:jE,meshnormal_frag:WE,meshphong_vert:XE,meshphong_frag:qE,meshphysical_vert:YE,meshphysical_frag:$E,meshtoon_vert:KE,meshtoon_frag:ZE,points_vert:QE,points_frag:JE,shadow_vert:eM,shadow_frag:tM,sprite_vert:nM,sprite_frag:iM},Le={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Pi={basic:{uniforms:Nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new _t(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Nn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Nn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new _t(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Nn([Le.points,Le.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Nn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Nn([Le.common,Le.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Nn([Le.sprite,Le.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Nn([Le.common,Le.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Nn([Le.lights,Le.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Pi.physical={uniforms:Nn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const jl={r:0,b:0,g:0},is=new Ui,rM=new qt;function sM(s,e,t,r,o,l,u){const d=new _t(0);let h=l===!0?0:1,f,m,g=null,v=0,x=null;function E(L){let P=L.isScene===!0?L.background:null;return P&&P.isTexture&&(P=(L.backgroundBlurriness>0?t:e).get(P)),P}function w(L){let P=!1;const b=E(L);b===null?y(d,h):b&&b.isColor&&(y(b,1),P=!0);const X=s.xr.getEnvironmentBlendMode();X==="additive"?r.buffers.color.setClear(0,0,0,1,u):X==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(L,P){const b=E(P);b&&(b.isCubeTexture||b.mapping===fc)?(m===void 0&&(m=new at(new ir(1,1,1),new kr({name:"BackgroundCubeMaterial",uniforms:go(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(X,z,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),is.copy(P.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.material.uniforms.envMap.value=b,m.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(rM.makeRotationFromEuler(is)),m.material.toneMapped=At.getTransfer(b.colorSpace)!==Ut,(g!==b||v!==b.version||x!==s.toneMapping)&&(m.material.needsUpdate=!0,g=b,v=b.version,x=s.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null)):b&&b.isTexture&&(f===void 0&&(f=new at(new mc(2,2),new kr({name:"BackgroundMaterial",uniforms:go(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=b,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.toneMapped=At.getTransfer(b.colorSpace)!==Ut,b.matrixAutoUpdate===!0&&b.updateMatrix(),f.material.uniforms.uvTransform.value.copy(b.matrix),(g!==b||v!==b.version||x!==s.toneMapping)&&(f.material.needsUpdate=!0,g=b,v=b.version,x=s.toneMapping),f.layers.enableAll(),L.unshift(f,f.geometry,f.material,0,0,null))}function y(L,P){L.getRGB(jl,k0(s)),r.buffers.color.setClear(jl.r,jl.g,jl.b,P,u)}return{getClearColor:function(){return d},setClearColor:function(L,P=1){d.set(L),h=P,y(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(L){h=L,y(d,h)},render:w,addToRenderList:S}}function oM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function d(C,B,re,J,le){let he=!1;const ce=g(J,re,B);l!==ce&&(l=ce,f(l.object)),he=x(C,J,re,le),he&&E(C,J,re,le),le!==null&&e.update(le,s.ELEMENT_ARRAY_BUFFER),(he||u)&&(u=!1,b(C,B,re,J),le!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function h(){return s.createVertexArray()}function f(C){return s.bindVertexArray(C)}function m(C){return s.deleteVertexArray(C)}function g(C,B,re){const J=re.wireframe===!0;let le=r[C.id];le===void 0&&(le={},r[C.id]=le);let he=le[B.id];he===void 0&&(he={},le[B.id]=he);let ce=he[J];return ce===void 0&&(ce=v(h()),he[J]=ce),ce}function v(C){const B=[],re=[],J=[];for(let le=0;le<t;le++)B[le]=0,re[le]=0,J[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:re,attributeDivisors:J,object:C,attributes:{},index:null}}function x(C,B,re,J){const le=l.attributes,he=B.attributes;let ce=0;const de=re.getAttributes();for(const F in de)if(de[F].location>=0){const K=le[F];let I=he[F];if(I===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(I=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(I=C.instanceColor)),K===void 0||K.attribute!==I||I&&K.data!==I.data)return!0;ce++}return l.attributesNum!==ce||l.index!==J}function E(C,B,re,J){const le={},he=B.attributes;let ce=0;const de=re.getAttributes();for(const F in de)if(de[F].location>=0){let K=he[F];K===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));const I={};I.attribute=K,K&&K.data&&(I.data=K.data),le[F]=I,ce++}l.attributes=le,l.attributesNum=ce,l.index=J}function w(){const C=l.newAttributes;for(let B=0,re=C.length;B<re;B++)C[B]=0}function S(C){y(C,0)}function y(C,B){const re=l.newAttributes,J=l.enabledAttributes,le=l.attributeDivisors;re[C]=1,J[C]===0&&(s.enableVertexAttribArray(C),J[C]=1),le[C]!==B&&(s.vertexAttribDivisor(C,B),le[C]=B)}function L(){const C=l.newAttributes,B=l.enabledAttributes;for(let re=0,J=B.length;re<J;re++)B[re]!==C[re]&&(s.disableVertexAttribArray(re),B[re]=0)}function P(C,B,re,J,le,he,ce){ce===!0?s.vertexAttribIPointer(C,B,re,le,he):s.vertexAttribPointer(C,B,re,J,le,he)}function b(C,B,re,J){w();const le=J.attributes,he=re.getAttributes(),ce=B.defaultAttributeValues;for(const de in he){const F=he[de];if(F.location>=0){let Q=le[de];if(Q===void 0&&(de==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),de==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){const K=Q.normalized,I=Q.itemSize,ee=e.get(Q);if(ee===void 0)continue;const be=ee.buffer,ie=ee.type,pe=ee.bytesPerElement,we=ie===s.INT||ie===s.UNSIGNED_INT||Q.gpuType===Gd;if(Q.isInterleavedBufferAttribute){const Se=Q.data,Re=Se.stride,Ue=Q.offset;if(Se.isInstancedInterleavedBuffer){for(let Je=0;Je<F.locationSize;Je++)y(F.location+Je,Se.meshPerAttribute);C.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Je=0;Je<F.locationSize;Je++)S(F.location+Je);s.bindBuffer(s.ARRAY_BUFFER,be);for(let Je=0;Je<F.locationSize;Je++)P(F.location+Je,I/F.locationSize,ie,K,Re*pe,(Ue+I/F.locationSize*Je)*pe,we)}else{if(Q.isInstancedBufferAttribute){for(let Se=0;Se<F.locationSize;Se++)y(F.location+Se,Q.meshPerAttribute);C.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Se=0;Se<F.locationSize;Se++)S(F.location+Se);s.bindBuffer(s.ARRAY_BUFFER,be);for(let Se=0;Se<F.locationSize;Se++)P(F.location+Se,I/F.locationSize,ie,K,I*pe,I/F.locationSize*Se*pe,we)}}else if(ce!==void 0){const K=ce[de];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(F.location,K);break;case 3:s.vertexAttrib3fv(F.location,K);break;case 4:s.vertexAttrib4fv(F.location,K);break;default:s.vertexAttrib1fv(F.location,K)}}}}L()}function X(){H();for(const C in r){const B=r[C];for(const re in B){const J=B[re];for(const le in J)m(J[le].object),delete J[le];delete B[re]}delete r[C]}}function z(C){if(r[C.id]===void 0)return;const B=r[C.id];for(const re in B){const J=B[re];for(const le in J)m(J[le].object),delete J[le];delete B[re]}delete r[C.id]}function O(C){for(const B in r){const re=r[B];if(re[C.id]===void 0)continue;const J=re[C.id];for(const le in J)m(J[le].object),delete J[le];delete re[C.id]}}function H(){N(),u=!0,l!==o&&(l=o,f(l.object))}function N(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:H,resetDefaultState:N,dispose:X,releaseStatesOfGeometry:z,releaseStatesOfProgram:O,initAttributes:w,enableAttribute:S,disableUnusedAttributes:L}}function aM(s,e,t){let r;function o(f){r=f}function l(f,m){s.drawArrays(r,f,m),t.update(m,r,1)}function u(f,m,g){g!==0&&(s.drawArraysInstanced(r,f,m,g),t.update(m,r,g))}function d(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,m,0,g);let x=0;for(let E=0;E<g;E++)x+=m[E];t.update(x,r,1)}function h(f,m,g,v){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let E=0;E<f.length;E++)u(f[E],m[E],v[E]);else{x.multiDrawArraysInstancedWEBGL(r,f,0,m,0,v,0,g);let E=0;for(let w=0;w<g;w++)E+=m[w]*v[w];t.update(E,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function lM(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(O){return!(O!==Ei&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const H=O===ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==rr&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==er&&!H)}function h(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const m=h(f);m!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),X=E>0,z=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:f,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:x,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:L,maxVaryings:P,maxFragmentUniforms:b,vertexTextures:X,maxSamples:z}}function cM(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Dr,d=new ft,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const x=g.length!==0||v||r!==0||o;return o=v,r=g.length,x},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){t=m(g,v,0)},this.setState=function(g,v,x){const E=g.clippingPlanes,w=g.clipIntersection,S=g.clipShadows,y=s.get(g);if(!o||E===null||E.length===0||l&&!S)l?m(null):f();else{const L=l?0:r,P=L*4;let b=y.clippingState||null;h.value=b,b=m(E,v,P,x);for(let X=0;X!==P;++X)b[X]=t[X];y.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=L}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,v,x,E){const w=g!==null?g.length:0;let S=null;if(w!==0){if(S=h.value,E!==!0||S===null){const y=x+w*4,L=v.matrixWorldInverse;d.getNormalMatrix(L),(S===null||S.length<y)&&(S=new Float32Array(y));for(let P=0,b=x;P!==w;++P,b+=4)u.copy(g[P]).applyMatrix4(L,d),u.normal.toArray(S,b),S[b+3]=u.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}function uM(s){let e=new WeakMap;function t(u,d){return d===ed?u.mapping=ho:d===td&&(u.mapping=fo),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===ed||d===td)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const f=new SS(h.height);return f.fromEquirectangularTexture(s,u),e.set(u,f),u.addEventListener("dispose",o),t(f.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class H0 extends B0{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,u=l+f*this.view.width,d-=m*this.view.offsetY,h=d-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const io=4,pg=[.125,.215,.35,.446,.526,.582],as=20,Th=new H0,mg=new _t;let Ah=null,bh=0,Ch=0,Rh=!1;const ss=(1+Math.sqrt(5))/2,Js=1/ss,gg=[new W(-ss,Js,0),new W(ss,Js,0),new W(-Js,0,ss),new W(Js,0,ss),new W(0,ss,-Js),new W(0,ss,Js),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class vg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Ah=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ah,bh,Ch),this._renderer.xr.enabled=Rh,e.scissorTest=!1,Wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ho||e.mapping===fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ah=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),Rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:ma,format:Ei,colorSpace:_o,depthBuffer:!1},o=_g(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_g(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hM(l)),this._blurMaterial=dM(l,e,t)}return o}_compileMaterial(e){const t=new at(this._lodPlanes[0],e);this._renderer.compile(t,Th)}_sceneToCubeUV(e,t,r,o){const d=new ai(90,1,t,r),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,v=m.toneMapping;m.getClearColor(mg),m.toneMapping=Fr,m.autoClear=!1;const x=new U0({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),E=new at(new ir,x);let w=!1;const S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,w=!0):(x.color.copy(mg),w=!0);for(let y=0;y<6;y++){const L=y%3;L===0?(d.up.set(0,h[y],0),d.lookAt(f[y],0,0)):L===1?(d.up.set(0,0,h[y]),d.lookAt(0,f[y],0)):(d.up.set(0,h[y],0),d.lookAt(0,0,f[y]));const P=this._cubeSize;Wl(o,L*P,y>2?P:0,P,P),m.setRenderTarget(o),w&&m.render(E,d),m.render(e,d)}E.geometry.dispose(),E.material.dispose(),m.toneMapping=v,m.autoClear=g,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===ho||e.mapping===fo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=yg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xg());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new at(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Wl(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,Th)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=gg[(o-l-1)%gg.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,d){const h=this._renderer,f=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new at(this._lodPlanes[o],f),v=f.uniforms,x=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*x):2*Math.PI/(2*as-1),w=l/E,S=isFinite(l)?1+Math.floor(m*w):as;S>as&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${as}`);const y=[];let L=0;for(let O=0;O<as;++O){const H=O/w,N=Math.exp(-H*H/2);y.push(N),O===0?L+=N:O<S&&(L+=2*N)}for(let O=0;O<y.length;O++)y[O]=y[O]/L;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=y,v.latitudinal.value=u==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:P}=this;v.dTheta.value=E,v.mipInt.value=P-r;const b=this._sizeLods[o],X=3*b*(o>P-io?o-P+io:0),z=4*(this._cubeSize-b);Wl(t,X,z,3*b,2*b),h.setRenderTarget(t),h.render(g,Th)}}function hM(s){const e=[],t=[],r=[];let o=s;const l=s-io+1+pg.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let h=1/d;u>s-io?h=pg[u-s+io-1]:u===0&&(h=0),r.push(h);const f=1/(d-2),m=-f,g=1+f,v=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,E=6,w=3,S=2,y=1,L=new Float32Array(w*E*x),P=new Float32Array(S*E*x),b=new Float32Array(y*E*x);for(let z=0;z<x;z++){const O=z%3*2/3-1,H=z>2?0:-1,N=[O,H,0,O+2/3,H,0,O+2/3,H+1,0,O,H,0,O+2/3,H+1,0,O,H+1,0];L.set(N,w*E*z),P.set(v,S*E*z);const C=[z,z,z,z,z,z];b.set(C,y*E*z)}const X=new li;X.setAttribute("position",new Di(L,w)),X.setAttribute("uv",new Di(P,S)),X.setAttribute("faceIndex",new Di(b,y)),e.push(X),o>io&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function _g(s,e,t){const r=new ds(s,e,t);return r.texture.mapping=fc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Wl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function dM(s,e,t){const r=new Float32Array(as),o=new W(0,1,0);return new kr({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Zd(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function xg(){return new kr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zd(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function yg(){return new kr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Zd(){return`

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
	`}function fM(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,f=h===ed||h===td,m=h===ho||h===fo;if(f||m){let g=e.get(d);const v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return t===null&&(t=new vg(s)),g=f?t.fromEquirectangular(d,g):t.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const x=d.image;return f&&x&&x.height>0||m&&x&&o(x)?(t===null&&(t=new vg(s)),g=f?t.fromEquirectangular(d):t.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",l),g.texture):null}}}return d}function o(d){let h=0;const f=6;for(let m=0;m<f;m++)d[m]!==void 0&&h++;return h===f}function l(d){const h=d.target;h.removeEventListener("dispose",l);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function pM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&aa("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function mM(s,e,t,r){const o={},l=new WeakMap;function u(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const E in v.attributes)e.remove(v.attributes[E]);for(const E in v.morphAttributes){const w=v.morphAttributes[E];for(let S=0,y=w.length;S<y;S++)e.remove(w[S])}v.removeEventListener("dispose",u),delete o[v.id];const x=l.get(v);x&&(e.remove(x),l.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function d(g,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,t.memory.geometries++),v}function h(g){const v=g.attributes;for(const E in v)e.update(v[E],s.ARRAY_BUFFER);const x=g.morphAttributes;for(const E in x){const w=x[E];for(let S=0,y=w.length;S<y;S++)e.update(w[S],s.ARRAY_BUFFER)}}function f(g){const v=[],x=g.index,E=g.attributes.position;let w=0;if(x!==null){const L=x.array;w=x.version;for(let P=0,b=L.length;P<b;P+=3){const X=L[P+0],z=L[P+1],O=L[P+2];v.push(X,z,z,O,O,X)}}else if(E!==void 0){const L=E.array;w=E.version;for(let P=0,b=L.length/3-1;P<b;P+=3){const X=P+0,z=P+1,O=P+2;v.push(X,z,z,O,O,X)}}else return;const S=new(R0(v)?O0:F0)(v,1);S.version=w;const y=l.get(g);y&&e.remove(y),l.set(g,S)}function m(g){const v=l.get(g);if(v){const x=g.index;x!==null&&v.version<x.version&&f(g)}else f(g);return l.get(g)}return{get:d,update:h,getWireframeAttribute:m}}function gM(s,e,t){let r;function o(v){r=v}let l,u;function d(v){l=v.type,u=v.bytesPerElement}function h(v,x){s.drawElements(r,x,l,v*u),t.update(x,r,1)}function f(v,x,E){E!==0&&(s.drawElementsInstanced(r,x,l,v*u,E),t.update(x,r,E))}function m(v,x,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,l,v,0,E);let S=0;for(let y=0;y<E;y++)S+=x[y];t.update(S,r,1)}function g(v,x,E,w){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<v.length;y++)f(v[y]/u,x[y],w[y]);else{S.multiDrawElementsInstancedWEBGL(r,x,0,l,v,0,w,0,E);let y=0;for(let L=0;L<E;L++)y+=x[L]*w[L];t.update(y,r,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=f,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function vM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function _M(s,e,t){const r=new WeakMap,o=new Kt;function l(u,d,h){const f=u.morphTargetInfluences,m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=m!==void 0?m.length:0;let v=r.get(d);if(v===void 0||v.count!==g){let C=function(){H.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var x=C;v!==void 0&&v.texture.dispose();const E=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let b=0;E===!0&&(b=1),w===!0&&(b=2),S===!0&&(b=3);let X=d.attributes.position.count*b,z=1;X>e.maxTextureSize&&(z=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);const O=new Float32Array(X*z*4*g),H=new N0(O,X,z,g);H.type=er,H.needsUpdate=!0;const N=b*4;for(let B=0;B<g;B++){const re=y[B],J=L[B],le=P[B],he=X*z*4*B;for(let ce=0;ce<re.count;ce++){const de=ce*N;E===!0&&(o.fromBufferAttribute(re,ce),O[he+de+0]=o.x,O[he+de+1]=o.y,O[he+de+2]=o.z,O[he+de+3]=0),w===!0&&(o.fromBufferAttribute(J,ce),O[he+de+4]=o.x,O[he+de+5]=o.y,O[he+de+6]=o.z,O[he+de+7]=0),S===!0&&(o.fromBufferAttribute(le,ce),O[he+de+8]=o.x,O[he+de+9]=o.y,O[he+de+10]=o.z,O[he+de+11]=le.itemSize===4?o.w:1)}}v={count:g,texture:H,size:new je(X,z)},r.set(d,v),d.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let S=0;S<f.length;S++)E+=f[S];const w=d.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",w),h.getUniforms().setValue(s,"morphTargetInfluences",f)}h.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function xM(s,e,t,r){let o=new WeakMap;function l(h){const f=r.render.frame,m=h.geometry,g=e.get(h,m);if(o.get(g)!==f&&(e.update(g),o.set(g,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==f&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,f))),h.isSkinnedMesh){const v=h.skeleton;o.get(v)!==f&&(v.update(),o.set(v,f))}return g}function u(){o=new WeakMap}function d(h){const f=h.target;f.removeEventListener("dispose",d),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:l,dispose:u}}class G0 extends Gn{constructor(e,t,r,o,l,u,d,h,f,m=lo){if(m!==lo&&m!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===lo&&(r=hs),r===void 0&&m===mo&&(r=po),super(null,o,l,u,d,h,m,r,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:Mi,this.minFilter=h!==void 0?h:Mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const j0=new Gn,Sg=new G0(1,1),W0=new N0,X0=new sS,q0=new z0,Eg=[],Mg=[],wg=new Float32Array(16),Tg=new Float32Array(9),Ag=new Float32Array(4);function yo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Eg[o];if(l===void 0&&(l=new Float32Array(o),Eg[o]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function ln(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function cn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function gc(s,e){let t=Mg[e];t===void 0&&(t=new Int32Array(e),Mg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function yM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function SM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2fv(this.addr,e),cn(t,e)}}function EM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;s.uniform3fv(this.addr,e),cn(t,e)}}function MM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4fv(this.addr,e),cn(t,e)}}function wM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(ln(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,r))return;Ag.set(r),s.uniformMatrix2fv(this.addr,!1,Ag),cn(t,r)}}function TM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(ln(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,r))return;Tg.set(r),s.uniformMatrix3fv(this.addr,!1,Tg),cn(t,r)}}function AM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(ln(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,r))return;wg.set(r),s.uniformMatrix4fv(this.addr,!1,wg),cn(t,r)}}function bM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function CM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2iv(this.addr,e),cn(t,e)}}function RM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3iv(this.addr,e),cn(t,e)}}function PM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4iv(this.addr,e),cn(t,e)}}function NM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function LM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2uiv(this.addr,e),cn(t,e)}}function DM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3uiv(this.addr,e),cn(t,e)}}function IM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4uiv(this.addr,e),cn(t,e)}}function UM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(Sg.compareFunction=C0,l=Sg):l=j0,t.setTexture2D(e||l,o)}function FM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||X0,o)}function OM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||q0,o)}function kM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||W0,o)}function BM(s){switch(s){case 5126:return yM;case 35664:return SM;case 35665:return EM;case 35666:return MM;case 35674:return wM;case 35675:return TM;case 35676:return AM;case 5124:case 35670:return bM;case 35667:case 35671:return CM;case 35668:case 35672:return RM;case 35669:case 35673:return PM;case 5125:return NM;case 36294:return LM;case 36295:return DM;case 36296:return IM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return kM}}function zM(s,e){s.uniform1fv(this.addr,e)}function VM(s,e){const t=yo(e,this.size,2);s.uniform2fv(this.addr,t)}function HM(s,e){const t=yo(e,this.size,3);s.uniform3fv(this.addr,t)}function GM(s,e){const t=yo(e,this.size,4);s.uniform4fv(this.addr,t)}function jM(s,e){const t=yo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function WM(s,e){const t=yo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function XM(s,e){const t=yo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function qM(s,e){s.uniform1iv(this.addr,e)}function YM(s,e){s.uniform2iv(this.addr,e)}function $M(s,e){s.uniform3iv(this.addr,e)}function KM(s,e){s.uniform4iv(this.addr,e)}function ZM(s,e){s.uniform1uiv(this.addr,e)}function QM(s,e){s.uniform2uiv(this.addr,e)}function JM(s,e){s.uniform3uiv(this.addr,e)}function ew(s,e){s.uniform4uiv(this.addr,e)}function tw(s,e,t){const r=this.cache,o=e.length,l=gc(t,o);ln(r,l)||(s.uniform1iv(this.addr,l),cn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||j0,l[u])}function nw(s,e,t){const r=this.cache,o=e.length,l=gc(t,o);ln(r,l)||(s.uniform1iv(this.addr,l),cn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||X0,l[u])}function iw(s,e,t){const r=this.cache,o=e.length,l=gc(t,o);ln(r,l)||(s.uniform1iv(this.addr,l),cn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||q0,l[u])}function rw(s,e,t){const r=this.cache,o=e.length,l=gc(t,o);ln(r,l)||(s.uniform1iv(this.addr,l),cn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||W0,l[u])}function sw(s){switch(s){case 5126:return zM;case 35664:return VM;case 35665:return HM;case 35666:return GM;case 35674:return jM;case 35675:return WM;case 35676:return XM;case 5124:case 35670:return qM;case 35667:case 35671:return YM;case 35668:case 35672:return $M;case 35669:case 35673:return KM;case 5125:return ZM;case 36294:return QM;case 36295:return JM;case 36296:return ew;case 35678:case 36198:case 36298:case 36306:case 35682:return tw;case 35679:case 36299:case 36307:return nw;case 35680:case 36300:case 36308:case 36293:return iw;case 36289:case 36303:case 36311:case 36292:return rw}}class ow{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=BM(t.type)}}class aw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sw(t.type)}}class lw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const Ph=/(\w+)(\])?(\[|\.)?/g;function bg(s,e){s.seq.push(e),s.map[e.id]=e}function cw(s,e,t){const r=s.name,o=r.length;for(Ph.lastIndex=0;;){const l=Ph.exec(r),u=Ph.lastIndex;let d=l[1];const h=l[2]==="]",f=l[3];if(h&&(d=d|0),f===void 0||f==="["&&u+2===o){bg(t,f===void 0?new ow(d,s,e):new aw(d,s,e));break}else{let g=t.map[d];g===void 0&&(g=new lw(d),bg(t,g)),t=g}}}class oc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);cw(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function Cg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const uw=37297;let hw=0;function dw(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const Rg=new ft;function fw(s){At._getMatrix(Rg,At.workingColorSpace,s);const e=`mat3( ${Rg.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case pc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Pg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+dw(s.getShaderSource(e),u)}else return o}function pw(s,e){const t=fw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mw(s,e){let t;switch(e){case Ny:t="Linear";break;case Ly:t="Reinhard";break;case Dy:t="Cineon";break;case Iy:t="ACESFilmic";break;case Fy:t="AgX";break;case Oy:t="Neutral";break;case Uy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xl=new W;function gw(){At.getLuminanceCoefficients(Xl);const s=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function _w(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function xw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function la(s){return s!==""}function Ng(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(s){return s.replace(yw,Ew)}const Sw=new Map;function Ew(s,e){let t=pt[e];if(t===void 0){const r=Sw.get(e);if(r!==void 0)t=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Nd(t)}const Mw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dg(s){return s.replace(Mw,ww)}function ww(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Ig(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Tw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===f0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===p0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function Aw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ho:case fo:e="ENVMAP_TYPE_CUBE";break;case fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case fo:e="ENVMAP_MODE_REFRACTION";break}return e}function Cw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case m0:e="ENVMAP_BLENDING_MULTIPLY";break;case Ry:e="ENVMAP_BLENDING_MIX";break;case Py:e="ENVMAP_BLENDING_ADD";break}return e}function Rw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Pw(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=Tw(t),f=Aw(t),m=bw(t),g=Cw(t),v=Rw(t),x=vw(t),E=_w(l),w=o.createProgram();let S,y,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(la).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(la).join(`
`),y.length>0&&(y+=`
`)):(S=[Ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),y=[Ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?pt.tonemapping_pars_fragment:"",t.toneMapping!==Fr?mw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,pw("linearToOutputTexel",t.outputColorSpace),gw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),u=Nd(u),u=Ng(u,t),u=Lg(u,t),d=Nd(d),d=Ng(d,t),d=Lg(d,t),u=Dg(u),d=Dg(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",t.glslVersion===qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=L+S+u,b=L+y+d,X=Cg(o,o.VERTEX_SHADER,P),z=Cg(o,o.FRAGMENT_SHADER,b);o.attachShader(w,X),o.attachShader(w,z),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function O(B){if(s.debug.checkShaderErrors){const re=o.getProgramInfoLog(w).trim(),J=o.getShaderInfoLog(X).trim(),le=o.getShaderInfoLog(z).trim();let he=!0,ce=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(he=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,X,z);else{const de=Pg(o,X,"vertex"),F=Pg(o,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+re+`
`+de+`
`+F)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(J===""||le==="")&&(ce=!1);ce&&(B.diagnostics={runnable:he,programLog:re,vertexShader:{log:J,prefix:S},fragmentShader:{log:le,prefix:y}})}o.deleteShader(X),o.deleteShader(z),H=new oc(o,w),N=xw(o,w)}let H;this.getUniforms=function(){return H===void 0&&O(this),H};let N;this.getAttributes=function(){return N===void 0&&O(this),N};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(w,uw)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hw++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=X,this.fragmentShader=z,this}let Nw=0;class Lw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new Dw(e),t.set(e,r)),r}}class Dw{constructor(e){this.id=Nw++,this.code=e,this.usedTimes=0}}function Iw(s,e,t,r,o,l,u){const d=new D0,h=new Lw,f=new Set,m=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let x=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(N){return f.add(N),N===0?"uv":`uv${N}`}function S(N,C,B,re,J){const le=re.fog,he=J.geometry,ce=N.isMeshStandardMaterial?re.environment:null,de=(N.isMeshStandardMaterial?t:e).get(N.envMap||ce),F=de&&de.mapping===fc?de.image.height:null,Q=E[N.type];N.precision!==null&&(x=o.getMaxPrecision(N.precision),x!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",x,"instead."));const K=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,I=K!==void 0?K.length:0;let ee=0;he.morphAttributes.position!==void 0&&(ee=1),he.morphAttributes.normal!==void 0&&(ee=2),he.morphAttributes.color!==void 0&&(ee=3);let be,ie,pe,we;if(Q){const xt=Pi[Q];be=xt.vertexShader,ie=xt.fragmentShader}else be=N.vertexShader,ie=N.fragmentShader,h.update(N),pe=h.getVertexShaderID(N),we=h.getFragmentShaderID(N);const Se=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Ue=J.isInstancedMesh===!0,Je=J.isBatchedMesh===!0,Nt=!!N.map,gt=!!N.matcap,It=!!de,Y=!!N.aoMap,mn=!!N.lightMap,mt=!!N.bumpMap,dt=!!N.normalMap,Ze=!!N.displacementMap,bt=!!N.emissiveMap,Ye=!!N.metalnessMap,D=!!N.roughnessMap,A=N.anisotropy>0,ne=N.clearcoat>0,ge=N.dispersion>0,_e=N.iridescence>0,fe=N.sheen>0,ze=N.transmission>0,Pe=A&&!!N.anisotropyMap,De=ne&&!!N.clearcoatMap,ct=ne&&!!N.clearcoatNormalMap,Me=ne&&!!N.clearcoatRoughnessMap,ke=_e&&!!N.iridescenceMap,Qe=_e&&!!N.iridescenceThicknessMap,nt=fe&&!!N.sheenColorMap,Fe=fe&&!!N.sheenRoughnessMap,ut=!!N.specularMap,it=!!N.specularColorMap,Ct=!!N.specularIntensityMap,j=ze&&!!N.transmissionMap,Ne=ze&&!!N.thicknessMap,ue=!!N.gradientMap,me=!!N.alphaMap,k=N.alphaTest>0,ve=!!N.alphaHash,Oe=!!N.extensions;let lt=Fr;N.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(lt=s.toneMapping);const Bt={shaderID:Q,shaderType:N.type,shaderName:N.name,vertexShader:be,fragmentShader:ie,defines:N.defines,customVertexShaderID:pe,customFragmentShaderID:we,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:x,batching:Je,batchingColor:Je&&J._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&J.instanceColor!==null,instancingMorph:Ue&&J.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:_o,alphaToCoverage:!!N.alphaToCoverage,map:Nt,matcap:gt,envMap:It,envMapMode:It&&de.mapping,envMapCubeUVHeight:F,aoMap:Y,lightMap:mn,bumpMap:mt,normalMap:dt,displacementMap:v&&Ze,emissiveMap:bt,normalMapObjectSpace:dt&&N.normalMapType===Vy,normalMapTangentSpace:dt&&N.normalMapType===b0,metalnessMap:Ye,roughnessMap:D,anisotropy:A,anisotropyMap:Pe,clearcoat:ne,clearcoatMap:De,clearcoatNormalMap:ct,clearcoatRoughnessMap:Me,dispersion:ge,iridescence:_e,iridescenceMap:ke,iridescenceThicknessMap:Qe,sheen:fe,sheenColorMap:nt,sheenRoughnessMap:Fe,specularMap:ut,specularColorMap:it,specularIntensityMap:Ct,transmission:ze,transmissionMap:j,thicknessMap:Ne,gradientMap:ue,opaque:N.transparent===!1&&N.blending===ao&&N.alphaToCoverage===!1,alphaMap:me,alphaTest:k,alphaHash:ve,combine:N.combine,mapUv:Nt&&w(N.map.channel),aoMapUv:Y&&w(N.aoMap.channel),lightMapUv:mn&&w(N.lightMap.channel),bumpMapUv:mt&&w(N.bumpMap.channel),normalMapUv:dt&&w(N.normalMap.channel),displacementMapUv:Ze&&w(N.displacementMap.channel),emissiveMapUv:bt&&w(N.emissiveMap.channel),metalnessMapUv:Ye&&w(N.metalnessMap.channel),roughnessMapUv:D&&w(N.roughnessMap.channel),anisotropyMapUv:Pe&&w(N.anisotropyMap.channel),clearcoatMapUv:De&&w(N.clearcoatMap.channel),clearcoatNormalMapUv:ct&&w(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&w(N.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&w(N.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&w(N.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&w(N.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&w(N.sheenRoughnessMap.channel),specularMapUv:ut&&w(N.specularMap.channel),specularColorMapUv:it&&w(N.specularColorMap.channel),specularIntensityMapUv:Ct&&w(N.specularIntensityMap.channel),transmissionMapUv:j&&w(N.transmissionMap.channel),thicknessMapUv:Ne&&w(N.thicknessMap.channel),alphaMapUv:me&&w(N.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(dt||A),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!he.attributes.uv&&(Nt||me),fog:!!le,useFog:N.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Re,skinning:J.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:ee,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:N.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Nt&&N.map.isVideoTexture===!0&&At.getTransfer(N.map.colorSpace)===Ut,decodeVideoTextureEmissive:bt&&N.emissiveMap.isVideoTexture===!0&&At.getTransfer(N.emissiveMap.colorSpace)===Ut,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Ji,flipSided:N.side===Hn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:Oe&&N.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&N.extensions.multiDraw===!0||Je)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Bt.vertexUv1s=f.has(1),Bt.vertexUv2s=f.has(2),Bt.vertexUv3s=f.has(3),f.clear(),Bt}function y(N){const C=[];if(N.shaderID?C.push(N.shaderID):(C.push(N.customVertexShaderID),C.push(N.customFragmentShaderID)),N.defines!==void 0)for(const B in N.defines)C.push(B),C.push(N.defines[B]);return N.isRawShaderMaterial===!1&&(L(C,N),P(C,N),C.push(s.outputColorSpace)),C.push(N.customProgramCacheKey),C.join()}function L(N,C){N.push(C.precision),N.push(C.outputColorSpace),N.push(C.envMapMode),N.push(C.envMapCubeUVHeight),N.push(C.mapUv),N.push(C.alphaMapUv),N.push(C.lightMapUv),N.push(C.aoMapUv),N.push(C.bumpMapUv),N.push(C.normalMapUv),N.push(C.displacementMapUv),N.push(C.emissiveMapUv),N.push(C.metalnessMapUv),N.push(C.roughnessMapUv),N.push(C.anisotropyMapUv),N.push(C.clearcoatMapUv),N.push(C.clearcoatNormalMapUv),N.push(C.clearcoatRoughnessMapUv),N.push(C.iridescenceMapUv),N.push(C.iridescenceThicknessMapUv),N.push(C.sheenColorMapUv),N.push(C.sheenRoughnessMapUv),N.push(C.specularMapUv),N.push(C.specularColorMapUv),N.push(C.specularIntensityMapUv),N.push(C.transmissionMapUv),N.push(C.thicknessMapUv),N.push(C.combine),N.push(C.fogExp2),N.push(C.sizeAttenuation),N.push(C.morphTargetsCount),N.push(C.morphAttributeCount),N.push(C.numDirLights),N.push(C.numPointLights),N.push(C.numSpotLights),N.push(C.numSpotLightMaps),N.push(C.numHemiLights),N.push(C.numRectAreaLights),N.push(C.numDirLightShadows),N.push(C.numPointLightShadows),N.push(C.numSpotLightShadows),N.push(C.numSpotLightShadowsWithMaps),N.push(C.numLightProbes),N.push(C.shadowMapType),N.push(C.toneMapping),N.push(C.numClippingPlanes),N.push(C.numClipIntersection),N.push(C.depthPacking)}function P(N,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),N.push(d.mask)}function b(N){const C=E[N.type];let B;if(C){const re=Pi[C];B=vS.clone(re.uniforms)}else B=N.uniforms;return B}function X(N,C){let B;for(let re=0,J=m.length;re<J;re++){const le=m[re];if(le.cacheKey===C){B=le,++B.usedTimes;break}}return B===void 0&&(B=new Pw(s,C,N,l),m.push(B)),B}function z(N){if(--N.usedTimes===0){const C=m.indexOf(N);m[C]=m[m.length-1],m.pop(),N.destroy()}}function O(N){h.remove(N)}function H(){h.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:b,acquireProgram:X,releaseProgram:z,releaseShaderCache:O,programs:m,dispose:H}}function Uw(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,h){s.get(u)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Fw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ug(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(g,v,x,E,w,S){let y=s[e];return y===void 0?(y={id:g.id,object:g,geometry:v,material:x,groupOrder:E,renderOrder:g.renderOrder,z:w,group:S},s[e]=y):(y.id=g.id,y.object=g,y.geometry=v,y.material=x,y.groupOrder=E,y.renderOrder=g.renderOrder,y.z=w,y.group=S),e++,y}function d(g,v,x,E,w,S){const y=u(g,v,x,E,w,S);x.transmission>0?r.push(y):x.transparent===!0?o.push(y):t.push(y)}function h(g,v,x,E,w,S){const y=u(g,v,x,E,w,S);x.transmission>0?r.unshift(y):x.transparent===!0?o.unshift(y):t.unshift(y)}function f(g,v){t.length>1&&t.sort(g||Fw),r.length>1&&r.sort(v||Ug),o.length>1&&o.sort(v||Ug)}function m(){for(let g=e,v=s.length;g<v;g++){const x=s[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:h,finish:m,sort:f}}function Ow(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new Fg,s.set(r,[u])):o>=l.length?(u=new Fg,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function kw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new _t};break;case"SpotLight":t={position:new W,direction:new W,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new W,halfWidth:new W,halfHeight:new W};break}return s[e.id]=t,t}}}function Bw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let zw=0;function Vw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Hw(s){const e=new kw,t=Bw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new W);const o=new W,l=new qt,u=new qt;function d(f){let m=0,g=0,v=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let x=0,E=0,w=0,S=0,y=0,L=0,P=0,b=0,X=0,z=0,O=0;f.sort(Vw);for(let N=0,C=f.length;N<C;N++){const B=f[N],re=B.color,J=B.intensity,le=B.distance,he=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)m+=re.r*J,g+=re.g*J,v+=re.b*J;else if(B.isLightProbe){for(let ce=0;ce<9;ce++)r.probe[ce].addScaledVector(B.sh.coefficients[ce],J);O++}else if(B.isDirectionalLight){const ce=e.get(B);if(ce.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const de=B.shadow,F=t.get(B);F.shadowIntensity=de.intensity,F.shadowBias=de.bias,F.shadowNormalBias=de.normalBias,F.shadowRadius=de.radius,F.shadowMapSize=de.mapSize,r.directionalShadow[x]=F,r.directionalShadowMap[x]=he,r.directionalShadowMatrix[x]=B.shadow.matrix,L++}r.directional[x]=ce,x++}else if(B.isSpotLight){const ce=e.get(B);ce.position.setFromMatrixPosition(B.matrixWorld),ce.color.copy(re).multiplyScalar(J),ce.distance=le,ce.coneCos=Math.cos(B.angle),ce.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ce.decay=B.decay,r.spot[w]=ce;const de=B.shadow;if(B.map&&(r.spotLightMap[X]=B.map,X++,de.updateMatrices(B),B.castShadow&&z++),r.spotLightMatrix[w]=de.matrix,B.castShadow){const F=t.get(B);F.shadowIntensity=de.intensity,F.shadowBias=de.bias,F.shadowNormalBias=de.normalBias,F.shadowRadius=de.radius,F.shadowMapSize=de.mapSize,r.spotShadow[w]=F,r.spotShadowMap[w]=he,b++}w++}else if(B.isRectAreaLight){const ce=e.get(B);ce.color.copy(re).multiplyScalar(J),ce.halfWidth.set(B.width*.5,0,0),ce.halfHeight.set(0,B.height*.5,0),r.rectArea[S]=ce,S++}else if(B.isPointLight){const ce=e.get(B);if(ce.color.copy(B.color).multiplyScalar(B.intensity),ce.distance=B.distance,ce.decay=B.decay,B.castShadow){const de=B.shadow,F=t.get(B);F.shadowIntensity=de.intensity,F.shadowBias=de.bias,F.shadowNormalBias=de.normalBias,F.shadowRadius=de.radius,F.shadowMapSize=de.mapSize,F.shadowCameraNear=de.camera.near,F.shadowCameraFar=de.camera.far,r.pointShadow[E]=F,r.pointShadowMap[E]=he,r.pointShadowMatrix[E]=B.shadow.matrix,P++}r.point[E]=ce,E++}else if(B.isHemisphereLight){const ce=e.get(B);ce.skyColor.copy(B.color).multiplyScalar(J),ce.groundColor.copy(B.groundColor).multiplyScalar(J),r.hemi[y]=ce,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=v;const H=r.hash;(H.directionalLength!==x||H.pointLength!==E||H.spotLength!==w||H.rectAreaLength!==S||H.hemiLength!==y||H.numDirectionalShadows!==L||H.numPointShadows!==P||H.numSpotShadows!==b||H.numSpotMaps!==X||H.numLightProbes!==O)&&(r.directional.length=x,r.spot.length=w,r.rectArea.length=S,r.point.length=E,r.hemi.length=y,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=b+X-z,r.spotLightMap.length=X,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=O,H.directionalLength=x,H.pointLength=E,H.spotLength=w,H.rectAreaLength=S,H.hemiLength=y,H.numDirectionalShadows=L,H.numPointShadows=P,H.numSpotShadows=b,H.numSpotMaps=X,H.numLightProbes=O,r.version=zw++)}function h(f,m){let g=0,v=0,x=0,E=0,w=0;const S=m.matrixWorldInverse;for(let y=0,L=f.length;y<L;y++){const P=f[y];if(P.isDirectionalLight){const b=r.directional[g];b.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(S),g++}else if(P.isSpotLight){const b=r.spot[x];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(S),b.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(S),x++}else if(P.isRectAreaLight){const b=r.rectArea[E];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(S),u.identity(),l.copy(P.matrixWorld),l.premultiply(S),u.extractRotation(l),b.halfWidth.set(P.width*.5,0,0),b.halfHeight.set(0,P.height*.5,0),b.halfWidth.applyMatrix4(u),b.halfHeight.applyMatrix4(u),E++}else if(P.isPointLight){const b=r.point[v];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(S),v++}else if(P.isHemisphereLight){const b=r.hemi[w];b.direction.setFromMatrixPosition(P.matrixWorld),b.direction.transformDirection(S),w++}}}return{setup:d,setupView:h,state:r}}function Og(s){const e=new Hw(s),t=[],r=[];function o(m){f.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function d(){e.setup(t)}function h(m){e.setupView(t,m)}const f={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function Gw(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new Og(s),e.set(o,[d])):l>=u.length?(d=new Og(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class jw extends xo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=By,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ww extends xo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Xw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qw=`uniform sampler2D shadow_pass;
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
}`;function Yw(s,e,t){let r=new Kd;const o=new je,l=new je,u=new Kt,d=new jw({depthPacking:zy}),h=new Ww,f={},m=t.maxTextureSize,g={[Or]:Hn,[Hn]:Or,[Ji]:Ji},v=new kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Xw,fragmentShader:qw}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const E=new li;E.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new at(E,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=f0;let y=this.type;this.render=function(z,O,H){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||z.length===0)return;const N=s.getRenderTarget(),C=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),re=s.state;re.setBlending(Ur),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);const J=y!==Qi&&this.type===Qi,le=y===Qi&&this.type!==Qi;for(let he=0,ce=z.length;he<ce;he++){const de=z[he],F=de.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;o.copy(F.mapSize);const Q=F.getFrameExtents();if(o.multiply(Q),l.copy(F.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/Q.x),o.x=l.x*Q.x,F.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/Q.y),o.y=l.y*Q.y,F.mapSize.y=l.y)),F.map===null||J===!0||le===!0){const I=this.type!==Qi?{minFilter:Mi,magFilter:Mi}:{};F.map!==null&&F.map.dispose(),F.map=new ds(o.x,o.y,I),F.map.texture.name=de.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const K=F.getViewportCount();for(let I=0;I<K;I++){const ee=F.getViewport(I);u.set(l.x*ee.x,l.y*ee.y,l.x*ee.z,l.y*ee.w),re.viewport(u),F.updateMatrices(de,I),r=F.getFrustum(),b(O,H,F.camera,de,this.type)}F.isPointLightShadow!==!0&&this.type===Qi&&L(F,H),F.needsUpdate=!1}y=this.type,S.needsUpdate=!1,s.setRenderTarget(N,C,B)};function L(z,O){const H=e.update(w);v.defines.VSM_SAMPLES!==z.blurSamples&&(v.defines.VSM_SAMPLES=z.blurSamples,x.defines.VSM_SAMPLES=z.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new ds(o.x,o.y)),v.uniforms.shadow_pass.value=z.map.texture,v.uniforms.resolution.value=z.mapSize,v.uniforms.radius.value=z.radius,s.setRenderTarget(z.mapPass),s.clear(),s.renderBufferDirect(O,null,H,v,w,null),x.uniforms.shadow_pass.value=z.mapPass.texture,x.uniforms.resolution.value=z.mapSize,x.uniforms.radius.value=z.radius,s.setRenderTarget(z.map),s.clear(),s.renderBufferDirect(O,null,H,x,w,null)}function P(z,O,H,N){let C=null;const B=H.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(B!==void 0)C=B;else if(C=H.isPointLight===!0?h:d,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const re=C.uuid,J=O.uuid;let le=f[re];le===void 0&&(le={},f[re]=le);let he=le[J];he===void 0&&(he=C.clone(),le[J]=he,O.addEventListener("dispose",X)),C=he}if(C.visible=O.visible,C.wireframe=O.wireframe,N===Qi?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:g[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,H.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const re=s.properties.get(C);re.light=H}return C}function b(z,O,H,N,C){if(z.visible===!1)return;if(z.layers.test(O.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&C===Qi)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,z.matrixWorld);const J=e.update(z),le=z.material;if(Array.isArray(le)){const he=J.groups;for(let ce=0,de=he.length;ce<de;ce++){const F=he[ce],Q=le[F.materialIndex];if(Q&&Q.visible){const K=P(z,Q,N,C);z.onBeforeShadow(s,z,O,H,J,K,F),s.renderBufferDirect(H,null,J,K,z,F),z.onAfterShadow(s,z,O,H,J,K,F)}}}else if(le.visible){const he=P(z,le,N,C);z.onBeforeShadow(s,z,O,H,J,he,null),s.renderBufferDirect(H,null,J,he,z,null),z.onAfterShadow(s,z,O,H,J,he,null)}}const re=z.children;for(let J=0,le=re.length;J<le;J++)b(re[J],O,H,N,C)}function X(z){z.target.removeEventListener("dispose",X);for(const H in f){const N=f[H],C=z.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}const $w={[qh]:Yh,[$h]:Qh,[Kh]:Jh,[uo]:Zh,[Yh]:qh,[Qh]:$h,[Jh]:Kh,[Zh]:uo};function Kw(s,e){function t(){let j=!1;const Ne=new Kt;let ue=null;const me=new Kt(0,0,0,0);return{setMask:function(k){ue!==k&&!j&&(s.colorMask(k,k,k,k),ue=k)},setLocked:function(k){j=k},setClear:function(k,ve,Oe,lt,Bt){Bt===!0&&(k*=lt,ve*=lt,Oe*=lt),Ne.set(k,ve,Oe,lt),me.equals(Ne)===!1&&(s.clearColor(k,ve,Oe,lt),me.copy(Ne))},reset:function(){j=!1,ue=null,me.set(-1,0,0,0)}}}function r(){let j=!1,Ne=!1,ue=null,me=null,k=null;return{setReversed:function(ve){if(Ne!==ve){const Oe=e.get("EXT_clip_control");Ne?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);const lt=k;k=null,this.setClear(lt)}Ne=ve},getReversed:function(){return Ne},setTest:function(ve){ve?Se(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(ve){ue!==ve&&!j&&(s.depthMask(ve),ue=ve)},setFunc:function(ve){if(Ne&&(ve=$w[ve]),me!==ve){switch(ve){case qh:s.depthFunc(s.NEVER);break;case Yh:s.depthFunc(s.ALWAYS);break;case $h:s.depthFunc(s.LESS);break;case uo:s.depthFunc(s.LEQUAL);break;case Kh:s.depthFunc(s.EQUAL);break;case Zh:s.depthFunc(s.GEQUAL);break;case Qh:s.depthFunc(s.GREATER);break;case Jh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=ve}},setLocked:function(ve){j=ve},setClear:function(ve){k!==ve&&(Ne&&(ve=1-ve),s.clearDepth(ve),k=ve)},reset:function(){j=!1,ue=null,me=null,k=null,Ne=!1}}}function o(){let j=!1,Ne=null,ue=null,me=null,k=null,ve=null,Oe=null,lt=null,Bt=null;return{setTest:function(xt){j||(xt?Se(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(xt){Ne!==xt&&!j&&(s.stencilMask(xt),Ne=xt)},setFunc:function(xt,Ln,bn){(ue!==xt||me!==Ln||k!==bn)&&(s.stencilFunc(xt,Ln,bn),ue=xt,me=Ln,k=bn)},setOp:function(xt,Ln,bn){(ve!==xt||Oe!==Ln||lt!==bn)&&(s.stencilOp(xt,Ln,bn),ve=xt,Oe=Ln,lt=bn)},setLocked:function(xt){j=xt},setClear:function(xt){Bt!==xt&&(s.clearStencil(xt),Bt=xt)},reset:function(){j=!1,Ne=null,ue=null,me=null,k=null,ve=null,Oe=null,lt=null,Bt=null}}}const l=new t,u=new r,d=new o,h=new WeakMap,f=new WeakMap;let m={},g={},v=new WeakMap,x=[],E=null,w=!1,S=null,y=null,L=null,P=null,b=null,X=null,z=null,O=new _t(0,0,0),H=0,N=!1,C=null,B=null,re=null,J=null,le=null;const he=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ce=!1,de=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(F)[1]),ce=de>=1):F.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),ce=de>=2);let Q=null,K={};const I=s.getParameter(s.SCISSOR_BOX),ee=s.getParameter(s.VIEWPORT),be=new Kt().fromArray(I),ie=new Kt().fromArray(ee);function pe(j,Ne,ue,me){const k=new Uint8Array(4),ve=s.createTexture();s.bindTexture(j,ve),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<ue;Oe++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(Ne,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,k):s.texImage2D(Ne+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,k);return ve}const we={};we[s.TEXTURE_2D]=pe(s.TEXTURE_2D,s.TEXTURE_2D,1),we[s.TEXTURE_CUBE_MAP]=pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[s.TEXTURE_2D_ARRAY]=pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),we[s.TEXTURE_3D]=pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),Se(s.DEPTH_TEST),u.setFunc(uo),mt(!1),dt(Vm),Se(s.CULL_FACE),Y(Ur);function Se(j){m[j]!==!0&&(s.enable(j),m[j]=!0)}function Re(j){m[j]!==!1&&(s.disable(j),m[j]=!1)}function Ue(j,Ne){return g[j]!==Ne?(s.bindFramebuffer(j,Ne),g[j]=Ne,j===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Ne),j===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Je(j,Ne){let ue=x,me=!1;if(j){ue=v.get(Ne),ue===void 0&&(ue=[],v.set(Ne,ue));const k=j.textures;if(ue.length!==k.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Oe=k.length;ve<Oe;ve++)ue[ve]=s.COLOR_ATTACHMENT0+ve;ue.length=k.length,me=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,me=!0);me&&s.drawBuffers(ue)}function Nt(j){return E!==j?(s.useProgram(j),E=j,!0):!1}const gt={[os]:s.FUNC_ADD,[dy]:s.FUNC_SUBTRACT,[fy]:s.FUNC_REVERSE_SUBTRACT};gt[py]=s.MIN,gt[my]=s.MAX;const It={[gy]:s.ZERO,[vy]:s.ONE,[_y]:s.SRC_COLOR,[Wh]:s.SRC_ALPHA,[wy]:s.SRC_ALPHA_SATURATE,[Ey]:s.DST_COLOR,[yy]:s.DST_ALPHA,[xy]:s.ONE_MINUS_SRC_COLOR,[Xh]:s.ONE_MINUS_SRC_ALPHA,[My]:s.ONE_MINUS_DST_COLOR,[Sy]:s.ONE_MINUS_DST_ALPHA,[Ty]:s.CONSTANT_COLOR,[Ay]:s.ONE_MINUS_CONSTANT_COLOR,[by]:s.CONSTANT_ALPHA,[Cy]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(j,Ne,ue,me,k,ve,Oe,lt,Bt,xt){if(j===Ur){w===!0&&(Re(s.BLEND),w=!1);return}if(w===!1&&(Se(s.BLEND),w=!0),j!==hy){if(j!==S||xt!==N){if((y!==os||b!==os)&&(s.blendEquation(s.FUNC_ADD),y=os,b=os),xt)switch(j){case ao:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hm:s.blendFunc(s.ONE,s.ONE);break;case Gm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case ao:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Gm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}L=null,P=null,X=null,z=null,O.set(0,0,0),H=0,S=j,N=xt}return}k=k||Ne,ve=ve||ue,Oe=Oe||me,(Ne!==y||k!==b)&&(s.blendEquationSeparate(gt[Ne],gt[k]),y=Ne,b=k),(ue!==L||me!==P||ve!==X||Oe!==z)&&(s.blendFuncSeparate(It[ue],It[me],It[ve],It[Oe]),L=ue,P=me,X=ve,z=Oe),(lt.equals(O)===!1||Bt!==H)&&(s.blendColor(lt.r,lt.g,lt.b,Bt),O.copy(lt),H=Bt),S=j,N=!1}function mn(j,Ne){j.side===Ji?Re(s.CULL_FACE):Se(s.CULL_FACE);let ue=j.side===Hn;Ne&&(ue=!ue),mt(ue),j.blending===ao&&j.transparent===!1?Y(Ur):Y(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),u.setFunc(j.depthFunc),u.setTest(j.depthTest),u.setMask(j.depthWrite),l.setMask(j.colorWrite);const me=j.stencilWrite;d.setTest(me),me&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),bt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(j){C!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),C=j)}function dt(j){j!==cy?(Se(s.CULL_FACE),j!==B&&(j===Vm?s.cullFace(s.BACK):j===uy?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),B=j}function Ze(j){j!==re&&(ce&&s.lineWidth(j),re=j)}function bt(j,Ne,ue){j?(Se(s.POLYGON_OFFSET_FILL),(J!==Ne||le!==ue)&&(s.polygonOffset(Ne,ue),J=Ne,le=ue)):Re(s.POLYGON_OFFSET_FILL)}function Ye(j){j?Se(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function D(j){j===void 0&&(j=s.TEXTURE0+he-1),Q!==j&&(s.activeTexture(j),Q=j)}function A(j,Ne,ue){ue===void 0&&(Q===null?ue=s.TEXTURE0+he-1:ue=Q);let me=K[ue];me===void 0&&(me={type:void 0,texture:void 0},K[ue]=me),(me.type!==j||me.texture!==Ne)&&(Q!==ue&&(s.activeTexture(ue),Q=ue),s.bindTexture(j,Ne||we[j]),me.type=j,me.texture=Ne)}function ne(){const j=K[Q];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ge(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function De(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ct(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ke(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Qe(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function nt(j){be.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),be.copy(j))}function Fe(j){ie.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),ie.copy(j))}function ut(j,Ne){let ue=f.get(Ne);ue===void 0&&(ue=new WeakMap,f.set(Ne,ue));let me=ue.get(j);me===void 0&&(me=s.getUniformBlockIndex(Ne,j.name),ue.set(j,me))}function it(j,Ne){const me=f.get(Ne).get(j);h.get(Ne)!==me&&(s.uniformBlockBinding(Ne,me,j.__bindingPointIndex),h.set(Ne,me))}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},Q=null,K={},g={},v=new WeakMap,x=[],E=null,w=!1,S=null,y=null,L=null,P=null,b=null,X=null,z=null,O=new _t(0,0,0),H=0,N=!1,C=null,B=null,re=null,J=null,le=null,be.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:Se,disable:Re,bindFramebuffer:Ue,drawBuffers:Je,useProgram:Nt,setBlending:Y,setMaterial:mn,setFlipSided:mt,setCullFace:dt,setLineWidth:Ze,setPolygonOffset:bt,setScissorTest:Ye,activeTexture:D,bindTexture:A,unbindTexture:ne,compressedTexImage2D:ge,compressedTexImage3D:_e,texImage2D:ke,texImage3D:Qe,updateUBOMapping:ut,uniformBlockBinding:it,texStorage2D:ct,texStorage3D:Me,texSubImage2D:fe,texSubImage3D:ze,compressedTexSubImage2D:Pe,compressedTexSubImage3D:De,scissor:nt,viewport:Fe,reset:Ct}}function kg(s,e,t,r){const o=Zw(r);switch(t){case y0:return s*e;case E0:return s*e;case M0:return s*e*2;case w0:return s*e/o.components*o.byteLength;case Xd:return s*e/o.components*o.byteLength;case T0:return s*e*2/o.components*o.byteLength;case qd:return s*e*2/o.components*o.byteLength;case S0:return s*e*3/o.components*o.byteLength;case Ei:return s*e*4/o.components*o.byteLength;case Yd:return s*e*4/o.components*o.byteLength;case ec:case tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sd:case ad:return Math.max(s,16)*Math.max(e,8)/4;case rd:case od:return Math.max(s,8)*Math.max(e,8)/2;case ld:case cd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ud:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case fd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case pd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case md:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case gd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case vd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case _d:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case xd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case yd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Sd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ed:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Md:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case wd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case rc:case Td:case Ad:return Math.ceil(s/4)*Math.ceil(e/4)*16;case A0:case bd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Cd:case Rd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zw(s){switch(s){case rr:case v0:return{byteLength:1,components:1};case fa:case _0:case ma:return{byteLength:2,components:1};case jd:case Wd:return{byteLength:2,components:4};case hs:case Gd:case er:return{byteLength:4,components:1};case x0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Qw(s,e,t,r,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new je,m=new WeakMap;let g;const v=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(D,A){return x?new OffscreenCanvas(D,A):lc("canvas")}function w(D,A,ne){let ge=1;const _e=Ye(D);if((_e.width>ne||_e.height>ne)&&(ge=ne/Math.max(_e.width,_e.height)),ge<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const fe=Math.floor(ge*_e.width),ze=Math.floor(ge*_e.height);g===void 0&&(g=E(fe,ze));const Pe=A?E(fe,ze):g;return Pe.width=fe,Pe.height=ze,Pe.getContext("2d").drawImage(D,0,0,fe,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+fe+"x"+ze+")."),Pe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),D;return D}function S(D){return D.generateMipmaps}function y(D){s.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(D,A,ne,ge,_e=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let fe=A;if(A===s.RED&&(ne===s.FLOAT&&(fe=s.R32F),ne===s.HALF_FLOAT&&(fe=s.R16F),ne===s.UNSIGNED_BYTE&&(fe=s.R8)),A===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(fe=s.R8UI),ne===s.UNSIGNED_SHORT&&(fe=s.R16UI),ne===s.UNSIGNED_INT&&(fe=s.R32UI),ne===s.BYTE&&(fe=s.R8I),ne===s.SHORT&&(fe=s.R16I),ne===s.INT&&(fe=s.R32I)),A===s.RG&&(ne===s.FLOAT&&(fe=s.RG32F),ne===s.HALF_FLOAT&&(fe=s.RG16F),ne===s.UNSIGNED_BYTE&&(fe=s.RG8)),A===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(fe=s.RG8UI),ne===s.UNSIGNED_SHORT&&(fe=s.RG16UI),ne===s.UNSIGNED_INT&&(fe=s.RG32UI),ne===s.BYTE&&(fe=s.RG8I),ne===s.SHORT&&(fe=s.RG16I),ne===s.INT&&(fe=s.RG32I)),A===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),ne===s.UNSIGNED_INT&&(fe=s.RGB32UI),ne===s.BYTE&&(fe=s.RGB8I),ne===s.SHORT&&(fe=s.RGB16I),ne===s.INT&&(fe=s.RGB32I)),A===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),ne===s.UNSIGNED_INT&&(fe=s.RGBA32UI),ne===s.BYTE&&(fe=s.RGBA8I),ne===s.SHORT&&(fe=s.RGBA16I),ne===s.INT&&(fe=s.RGBA32I)),A===s.RGB&&ne===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),A===s.RGBA){const ze=_e?pc:At.getTransfer(ge);ne===s.FLOAT&&(fe=s.RGBA32F),ne===s.HALF_FLOAT&&(fe=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(fe=ze===Ut?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function b(D,A){let ne;return D?A===null||A===hs||A===po?ne=s.DEPTH24_STENCIL8:A===er?ne=s.DEPTH32F_STENCIL8:A===fa&&(ne=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hs||A===po?ne=s.DEPTH_COMPONENT24:A===er?ne=s.DEPTH_COMPONENT32F:A===fa&&(ne=s.DEPTH_COMPONENT16),ne}function X(D,A){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mi&&D.minFilter!==Ni?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function z(D){const A=D.target;A.removeEventListener("dispose",z),H(A),A.isVideoTexture&&m.delete(A)}function O(D){const A=D.target;A.removeEventListener("dispose",O),C(A)}function H(D){const A=r.get(D);if(A.__webglInit===void 0)return;const ne=D.source,ge=v.get(ne);if(ge){const _e=ge[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&N(D),Object.keys(ge).length===0&&v.delete(ne)}r.remove(D)}function N(D){const A=r.get(D);s.deleteTexture(A.__webglTexture);const ne=D.source,ge=v.get(ne);delete ge[A.__cacheKey],u.memory.textures--}function C(D){const A=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(A.__webglFramebuffer[ge]))for(let _e=0;_e<A.__webglFramebuffer[ge].length;_e++)s.deleteFramebuffer(A.__webglFramebuffer[ge][_e]);else s.deleteFramebuffer(A.__webglFramebuffer[ge]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ge])}else{if(Array.isArray(A.__webglFramebuffer))for(let ge=0;ge<A.__webglFramebuffer.length;ge++)s.deleteFramebuffer(A.__webglFramebuffer[ge]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ge=0;ge<A.__webglColorRenderbuffer.length;ge++)A.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ge]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ne=D.textures;for(let ge=0,_e=ne.length;ge<_e;ge++){const fe=r.get(ne[ge]);fe.__webglTexture&&(s.deleteTexture(fe.__webglTexture),u.memory.textures--),r.remove(ne[ge])}r.remove(D)}let B=0;function re(){B=0}function J(){const D=B;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),B+=1,D}function le(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function he(D,A){const ne=r.get(D);if(D.isVideoTexture&&Ze(D),D.isRenderTargetTexture===!1&&D.version>0&&ne.__version!==D.version){const ge=D.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(ne,D,A);return}}t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+A)}function ce(D,A){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){ie(ne,D,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+A)}function de(D,A){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){ie(ne,D,A);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+A)}function F(D,A){const ne=r.get(D);if(D.version>0&&ne.__version!==D.version){pe(ne,D,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+A)}const Q={[nd]:s.REPEAT,[ls]:s.CLAMP_TO_EDGE,[id]:s.MIRRORED_REPEAT},K={[Mi]:s.NEAREST,[ky]:s.NEAREST_MIPMAP_NEAREST,[Al]:s.NEAREST_MIPMAP_LINEAR,[Ni]:s.LINEAR,[ih]:s.LINEAR_MIPMAP_NEAREST,[cs]:s.LINEAR_MIPMAP_LINEAR},I={[Hy]:s.NEVER,[Yy]:s.ALWAYS,[Gy]:s.LESS,[C0]:s.LEQUAL,[jy]:s.EQUAL,[qy]:s.GEQUAL,[Wy]:s.GREATER,[Xy]:s.NOTEQUAL};function ee(D,A){if(A.type===er&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ni||A.magFilter===ih||A.magFilter===Al||A.magFilter===cs||A.minFilter===Ni||A.minFilter===ih||A.minFilter===Al||A.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Q[A.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Q[A.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Q[A.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,K[A.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,K[A.minFilter]),A.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,I[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Mi||A.minFilter!==Al&&A.minFilter!==cs||A.type===er&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function be(D,A){let ne=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",z));const ge=A.source;let _e=v.get(ge);_e===void 0&&(_e={},v.set(ge,_e));const fe=le(A);if(fe!==D.__cacheKey){_e[fe]===void 0&&(_e[fe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),_e[fe].usedTimes++;const ze=_e[D.__cacheKey];ze!==void 0&&(_e[D.__cacheKey].usedTimes--,ze.usedTimes===0&&N(A)),D.__cacheKey=fe,D.__webglTexture=_e[fe].texture}return ne}function ie(D,A,ne){let ge=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=s.TEXTURE_3D);const _e=be(D,A),fe=A.source;t.bindTexture(ge,D.__webglTexture,s.TEXTURE0+ne);const ze=r.get(fe);if(fe.version!==ze.__version||_e===!0){t.activeTexture(s.TEXTURE0+ne);const Pe=At.getPrimaries(At.workingColorSpace),De=A.colorSpace===Ir?null:At.getPrimaries(A.colorSpace),ct=A.colorSpace===Ir||Pe===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Me=w(A.image,!1,o.maxTextureSize);Me=bt(A,Me);const ke=l.convert(A.format,A.colorSpace),Qe=l.convert(A.type);let nt=P(A.internalFormat,ke,Qe,A.colorSpace,A.isVideoTexture);ee(ge,A);let Fe;const ut=A.mipmaps,it=A.isVideoTexture!==!0,Ct=ze.__version===void 0||_e===!0,j=fe.dataReady,Ne=X(A,Me);if(A.isDepthTexture)nt=b(A.format===mo,A.type),Ct&&(it?t.texStorage2D(s.TEXTURE_2D,1,nt,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,nt,Me.width,Me.height,0,ke,Qe,null));else if(A.isDataTexture)if(ut.length>0){it&&Ct&&t.texStorage2D(s.TEXTURE_2D,Ne,nt,ut[0].width,ut[0].height);for(let ue=0,me=ut.length;ue<me;ue++)Fe=ut[ue],it?j&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Fe.width,Fe.height,ke,Qe,Fe.data):t.texImage2D(s.TEXTURE_2D,ue,nt,Fe.width,Fe.height,0,ke,Qe,Fe.data);A.generateMipmaps=!1}else it?(Ct&&t.texStorage2D(s.TEXTURE_2D,Ne,nt,Me.width,Me.height),j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me.width,Me.height,ke,Qe,Me.data)):t.texImage2D(s.TEXTURE_2D,0,nt,Me.width,Me.height,0,ke,Qe,Me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){it&&Ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,nt,ut[0].width,ut[0].height,Me.depth);for(let ue=0,me=ut.length;ue<me;ue++)if(Fe=ut[ue],A.format!==Ei)if(ke!==null)if(it){if(j)if(A.layerUpdates.size>0){const k=kg(Fe.width,Fe.height,A.format,A.type);for(const ve of A.layerUpdates){const Oe=Fe.data.subarray(ve*k/Fe.data.BYTES_PER_ELEMENT,(ve+1)*k/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,ve,Fe.width,Fe.height,1,ke,Oe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Fe.width,Fe.height,Me.depth,ke,Fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,nt,Fe.width,Fe.height,Me.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?j&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,Fe.width,Fe.height,Me.depth,ke,Qe,Fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,nt,Fe.width,Fe.height,Me.depth,0,ke,Qe,Fe.data)}else{it&&Ct&&t.texStorage2D(s.TEXTURE_2D,Ne,nt,ut[0].width,ut[0].height);for(let ue=0,me=ut.length;ue<me;ue++)Fe=ut[ue],A.format!==Ei?ke!==null?it?j&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,Fe.width,Fe.height,ke,Fe.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,nt,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?j&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,Fe.width,Fe.height,ke,Qe,Fe.data):t.texImage2D(s.TEXTURE_2D,ue,nt,Fe.width,Fe.height,0,ke,Qe,Fe.data)}else if(A.isDataArrayTexture)if(it){if(Ct&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,nt,Me.width,Me.height,Me.depth),j)if(A.layerUpdates.size>0){const ue=kg(Me.width,Me.height,A.format,A.type);for(const me of A.layerUpdates){const k=Me.data.subarray(me*ue/Me.data.BYTES_PER_ELEMENT,(me+1)*ue/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,Me.width,Me.height,1,ke,Qe,k)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,ke,Qe,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,nt,Me.width,Me.height,Me.depth,0,ke,Qe,Me.data);else if(A.isData3DTexture)it?(Ct&&t.texStorage3D(s.TEXTURE_3D,Ne,nt,Me.width,Me.height,Me.depth),j&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,ke,Qe,Me.data)):t.texImage3D(s.TEXTURE_3D,0,nt,Me.width,Me.height,Me.depth,0,ke,Qe,Me.data);else if(A.isFramebufferTexture){if(Ct)if(it)t.texStorage2D(s.TEXTURE_2D,Ne,nt,Me.width,Me.height);else{let ue=Me.width,me=Me.height;for(let k=0;k<Ne;k++)t.texImage2D(s.TEXTURE_2D,k,nt,ue,me,0,ke,Qe,null),ue>>=1,me>>=1}}else if(ut.length>0){if(it&&Ct){const ue=Ye(ut[0]);t.texStorage2D(s.TEXTURE_2D,Ne,nt,ue.width,ue.height)}for(let ue=0,me=ut.length;ue<me;ue++)Fe=ut[ue],it?j&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ke,Qe,Fe):t.texImage2D(s.TEXTURE_2D,ue,nt,ke,Qe,Fe);A.generateMipmaps=!1}else if(it){if(Ct){const ue=Ye(Me);t.texStorage2D(s.TEXTURE_2D,Ne,nt,ue.width,ue.height)}j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ke,Qe,Me)}else t.texImage2D(s.TEXTURE_2D,0,nt,ke,Qe,Me);S(A)&&y(ge),ze.__version=fe.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function pe(D,A,ne){if(A.image.length!==6)return;const ge=be(D,A),_e=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+ne);const fe=r.get(_e);if(_e.version!==fe.__version||ge===!0){t.activeTexture(s.TEXTURE0+ne);const ze=At.getPrimaries(At.workingColorSpace),Pe=A.colorSpace===Ir?null:At.getPrimaries(A.colorSpace),De=A.colorSpace===Ir||ze===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const ct=A.isCompressedTexture||A.image[0].isCompressedTexture,Me=A.image[0]&&A.image[0].isDataTexture,ke=[];for(let me=0;me<6;me++)!ct&&!Me?ke[me]=w(A.image[me],!0,o.maxCubemapSize):ke[me]=Me?A.image[me].image:A.image[me],ke[me]=bt(A,ke[me]);const Qe=ke[0],nt=l.convert(A.format,A.colorSpace),Fe=l.convert(A.type),ut=P(A.internalFormat,nt,Fe,A.colorSpace),it=A.isVideoTexture!==!0,Ct=fe.__version===void 0||ge===!0,j=_e.dataReady;let Ne=X(A,Qe);ee(s.TEXTURE_CUBE_MAP,A);let ue;if(ct){it&&Ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,ut,Qe.width,Qe.height);for(let me=0;me<6;me++){ue=ke[me].mipmaps;for(let k=0;k<ue.length;k++){const ve=ue[k];A.format!==Ei?nt!==null?it?j&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,k,0,0,ve.width,ve.height,nt,ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,k,ut,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,k,0,0,ve.width,ve.height,nt,Fe,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,k,ut,ve.width,ve.height,0,nt,Fe,ve.data)}}}else{if(ue=A.mipmaps,it&&Ct){ue.length>0&&Ne++;const me=Ye(ke[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,ut,me.width,me.height)}for(let me=0;me<6;me++)if(Me){it?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ke[me].width,ke[me].height,nt,Fe,ke[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ut,ke[me].width,ke[me].height,0,nt,Fe,ke[me].data);for(let k=0;k<ue.length;k++){const Oe=ue[k].image[me].image;it?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,k+1,0,0,Oe.width,Oe.height,nt,Fe,Oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,k+1,ut,Oe.width,Oe.height,0,nt,Fe,Oe.data)}}else{it?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,nt,Fe,ke[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ut,nt,Fe,ke[me]);for(let k=0;k<ue.length;k++){const ve=ue[k];it?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,k+1,0,0,nt,Fe,ve.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,k+1,ut,nt,Fe,ve.image[me])}}}S(A)&&y(s.TEXTURE_CUBE_MAP),fe.__version=_e.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function we(D,A,ne,ge,_e,fe){const ze=l.convert(ne.format,ne.colorSpace),Pe=l.convert(ne.type),De=P(ne.internalFormat,ze,Pe,ne.colorSpace),ct=r.get(A),Me=r.get(ne);if(Me.__renderTarget=A,!ct.__hasExternalTextures){const ke=Math.max(1,A.width>>fe),Qe=Math.max(1,A.height>>fe);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,fe,De,ke,Qe,A.depth,0,ze,Pe,null):t.texImage2D(_e,fe,De,ke,Qe,0,ze,Pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),dt(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,_e,Me.__webglTexture,0,mt(A)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,_e,Me.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(D,A,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,D),A.depthBuffer){const ge=A.depthTexture,_e=ge&&ge.isDepthTexture?ge.type:null,fe=b(A.stencilBuffer,_e),ze=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=mt(A);dt(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,fe,A.width,A.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,fe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,fe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ze,s.RENDERBUFFER,D)}else{const ge=A.textures;for(let _e=0;_e<ge.length;_e++){const fe=ge[_e],ze=l.convert(fe.format,fe.colorSpace),Pe=l.convert(fe.type),De=P(fe.internalFormat,ze,Pe,fe.colorSpace),ct=mt(A);ne&&dt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,De,A.width,A.height):dt(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,De,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,De,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=r.get(A.depthTexture);ge.__renderTarget=A,(!ge.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),he(A.depthTexture,0);const _e=ge.__webglTexture,fe=mt(A);if(A.depthTexture.format===lo)dt(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(A.depthTexture.format===mo)dt(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Ue(D){const A=r.get(D),ne=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const ge=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ge){const _e=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ge.removeEventListener("dispose",_e)};ge.addEventListener("dispose",_e),A.__depthDisposeCallback=_e}A.__boundDepthTexture=ge}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");Re(A.__webglFramebuffer,D)}else if(ne){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]===void 0)A.__webglDepthbuffer[ge]=s.createRenderbuffer(),Se(A.__webglDepthbuffer[ge],D,!1);else{const _e=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Se(A.__webglDepthbuffer,D,!1);else{const ge=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(D,A,ne){const ge=r.get(D);A!==void 0&&we(ge.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Ue(D)}function Nt(D){const A=D.texture,ne=r.get(D),ge=r.get(A);D.addEventListener("dispose",O);const _e=D.textures,fe=D.isWebGLCubeRenderTarget===!0,ze=_e.length>1;if(ze||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=A.version,u.memory.textures++),fe){ne.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer[Pe]=[];for(let De=0;De<A.mipmaps.length;De++)ne.__webglFramebuffer[Pe][De]=s.createFramebuffer()}else ne.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Pe=0;Pe<A.mipmaps.length;Pe++)ne.__webglFramebuffer[Pe]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(ze)for(let Pe=0,De=_e.length;Pe<De;Pe++){const ct=r.get(_e[Pe]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&dt(D)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Pe=0;Pe<_e.length;Pe++){const De=_e[Pe];ne.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[Pe]);const ct=l.convert(De.format,De.colorSpace),Me=l.convert(De.type),ke=P(De.internalFormat,ct,Me,De.colorSpace,D.isXRRenderTarget===!0),Qe=mt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,ke,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),Se(ne.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),ee(s.TEXTURE_CUBE_MAP,A);for(let Pe=0;Pe<6;Pe++)if(A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)we(ne.__webglFramebuffer[Pe][De],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,De);else we(ne.__webglFramebuffer[Pe],D,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);S(A)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let Pe=0,De=_e.length;Pe<De;Pe++){const ct=_e[Pe],Me=r.get(ct);t.bindTexture(s.TEXTURE_2D,Me.__webglTexture),ee(s.TEXTURE_2D,ct),we(ne.__webglFramebuffer,D,ct,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),S(ct)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ge.__webglTexture),ee(Pe,A),A.mipmaps&&A.mipmaps.length>0)for(let De=0;De<A.mipmaps.length;De++)we(ne.__webglFramebuffer[De],D,A,s.COLOR_ATTACHMENT0,Pe,De);else we(ne.__webglFramebuffer,D,A,s.COLOR_ATTACHMENT0,Pe,0);S(A)&&y(Pe),t.unbindTexture()}D.depthBuffer&&Ue(D)}function gt(D){const A=D.textures;for(let ne=0,ge=A.length;ne<ge;ne++){const _e=A[ne];if(S(_e)){const fe=L(D),ze=r.get(_e).__webglTexture;t.bindTexture(fe,ze),y(fe),t.unbindTexture()}}}const It=[],Y=[];function mn(D){if(D.samples>0){if(dt(D)===!1){const A=D.textures,ne=D.width,ge=D.height;let _e=s.COLOR_BUFFER_BIT;const fe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=r.get(D),Pe=A.length>1;if(Pe)for(let De=0;De<A.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let De=0;De<A.length;De++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ze.__webglColorRenderbuffer[De]);const ct=r.get(A[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,ne,ge,0,0,ne,ge,_e,s.NEAREST),h===!0&&(It.length=0,Y.length=0,It.push(s.COLOR_ATTACHMENT0+De),D.depthBuffer&&D.resolveDepthBuffer===!1&&(It.push(fe),Y.push(fe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Y)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let De=0;De<A.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,ze.__webglColorRenderbuffer[De]);const ct=r.get(A[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ze.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,ct,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const A=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function mt(D){return Math.min(o.maxSamples,D.samples)}function dt(D){const A=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(D){const A=u.render.frame;m.get(D)!==A&&(m.set(D,A),D.update())}function bt(D,A){const ne=D.colorSpace,ge=D.format,_e=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ne!==_o&&ne!==Ir&&(At.getTransfer(ne)===Ut?(ge!==Ei||_e!==rr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),A}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=J,this.resetTextureUnits=re,this.setTexture2D=he,this.setTexture2DArray=ce,this.setTexture3D=de,this.setTextureCube=F,this.rebindTextures=Je,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=mn,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=we,this.useMultisampledRTT=dt}function Jw(s,e){function t(r,o=Ir){let l;const u=At.getTransfer(o);if(r===rr)return s.UNSIGNED_BYTE;if(r===jd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Wd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===x0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===v0)return s.BYTE;if(r===_0)return s.SHORT;if(r===fa)return s.UNSIGNED_SHORT;if(r===Gd)return s.INT;if(r===hs)return s.UNSIGNED_INT;if(r===er)return s.FLOAT;if(r===ma)return s.HALF_FLOAT;if(r===y0)return s.ALPHA;if(r===S0)return s.RGB;if(r===Ei)return s.RGBA;if(r===E0)return s.LUMINANCE;if(r===M0)return s.LUMINANCE_ALPHA;if(r===lo)return s.DEPTH_COMPONENT;if(r===mo)return s.DEPTH_STENCIL;if(r===w0)return s.RED;if(r===Xd)return s.RED_INTEGER;if(r===T0)return s.RG;if(r===qd)return s.RG_INTEGER;if(r===Yd)return s.RGBA_INTEGER;if(r===ec||r===tc||r===nc||r===ic)if(u===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===ec)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===tc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===nc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ic)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===ec)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===tc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===nc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ic)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===rd||r===sd||r===od||r===ad)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===rd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===od)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ad)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ld||r===cd||r===ud)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===ld||r===cd)return u===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===ud)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===hd||r===dd||r===fd||r===pd||r===md||r===gd||r===vd||r===_d||r===xd||r===yd||r===Sd||r===Ed||r===Md||r===wd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===hd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===dd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===fd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===pd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===md)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===gd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===_d)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Sd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ed)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Md)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===rc||r===Td||r===Ad)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===rc)return u===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Td)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ad)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===A0||r===bd||r===Cd||r===Rd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===rc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===bd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Cd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Rd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===po?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class eT extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ro extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tT={type:"move"};class Nh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ro,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ro,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ro,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){u=!0;for(const w of e.hand.values()){const S=t.getJointPose(w,r),y=this._getHandJoint(f,w);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const m=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],v=m.position.distanceTo(g.position),x=.02,E=.005;f.inputState.pinching&&v>x+E?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&v<=x-E&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(tT)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),f!==null&&(f.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ro;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const nT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iT=`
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

}`;class rT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Gn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new kr({vertexShader:nT,fragmentShader:iT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new mc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sT extends ms{constructor(e,t){super();const r=this;let o=null,l=1,u=null,d="local-floor",h=1,f=null,m=null,g=null,v=null,x=null,E=null;const w=new rT,S=t.getContextAttributes();let y=null,L=null;const P=[],b=[],X=new je;let z=null;const O=new ai;O.viewport=new Kt;const H=new ai;H.viewport=new Kt;const N=[O,H],C=new eT;let B=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let pe=P[ie];return pe===void 0&&(pe=new Nh,P[ie]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ie){let pe=P[ie];return pe===void 0&&(pe=new Nh,P[ie]=pe),pe.getGripSpace()},this.getHand=function(ie){let pe=P[ie];return pe===void 0&&(pe=new Nh,P[ie]=pe),pe.getHandSpace()};function J(ie){const pe=b.indexOf(ie.inputSource);if(pe===-1)return;const we=P[pe];we!==void 0&&(we.update(ie.inputSource,ie.frame,f||u),we.dispatchEvent({type:ie.type,data:ie.inputSource}))}function le(){o.removeEventListener("select",J),o.removeEventListener("selectstart",J),o.removeEventListener("selectend",J),o.removeEventListener("squeeze",J),o.removeEventListener("squeezestart",J),o.removeEventListener("squeezeend",J),o.removeEventListener("end",le),o.removeEventListener("inputsourceschange",he);for(let ie=0;ie<P.length;ie++){const pe=b[ie];pe!==null&&(b[ie]=null,P[ie].disconnect(pe))}B=null,re=null,w.reset(),e.setRenderTarget(y),x=null,v=null,g=null,o=null,L=null,be.stop(),r.isPresenting=!1,e.setPixelRatio(z),e.setSize(X.width,X.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){l=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){d=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||u},this.setReferenceSpace=function(ie){f=ie},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(ie){if(o=ie,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",J),o.addEventListener("selectstart",J),o.addEventListener("selectend",J),o.addEventListener("squeeze",J),o.addEventListener("squeezestart",J),o.addEventListener("squeezeend",J),o.addEventListener("end",le),o.addEventListener("inputsourceschange",he),S.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(X),o.renderState.layers===void 0){const pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};x=new XRWebGLLayer(o,t,pe),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),L=new ds(x.framebufferWidth,x.framebufferHeight,{format:Ei,type:rr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let pe=null,we=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=S.stencil?mo:lo,we=S.stencil?po:hs);const Re={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:l};g=new XRWebGLBinding(o,t),v=g.createProjectionLayer(Re),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new ds(v.textureWidth,v.textureHeight,{format:Ei,type:rr,depthTexture:new G0(v.textureWidth,v.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),f=null,u=await o.requestReferenceSpace(d),be.setContext(o),be.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function he(ie){for(let pe=0;pe<ie.removed.length;pe++){const we=ie.removed[pe],Se=b.indexOf(we);Se>=0&&(b[Se]=null,P[Se].disconnect(we))}for(let pe=0;pe<ie.added.length;pe++){const we=ie.added[pe];let Se=b.indexOf(we);if(Se===-1){for(let Ue=0;Ue<P.length;Ue++)if(Ue>=b.length){b.push(we),Se=Ue;break}else if(b[Ue]===null){b[Ue]=we,Se=Ue;break}if(Se===-1)break}const Re=P[Se];Re&&Re.connect(we)}}const ce=new W,de=new W;function F(ie,pe,we){ce.setFromMatrixPosition(pe.matrixWorld),de.setFromMatrixPosition(we.matrixWorld);const Se=ce.distanceTo(de),Re=pe.projectionMatrix.elements,Ue=we.projectionMatrix.elements,Je=Re[14]/(Re[10]-1),Nt=Re[14]/(Re[10]+1),gt=(Re[9]+1)/Re[5],It=(Re[9]-1)/Re[5],Y=(Re[8]-1)/Re[0],mn=(Ue[8]+1)/Ue[0],mt=Je*Y,dt=Je*mn,Ze=Se/(-Y+mn),bt=Ze*-Y;if(pe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(bt),ie.translateZ(Ze),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Re[10]===-1)ie.projectionMatrix.copy(pe.projectionMatrix),ie.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ye=Je+Ze,D=Nt+Ze,A=mt-bt,ne=dt+(Se-bt),ge=gt*Nt/D*Ye,_e=It*Nt/D*Ye;ie.projectionMatrix.makePerspective(A,ne,ge,_e,Ye,D),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function Q(ie,pe){pe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(pe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(o===null)return;let pe=ie.near,we=ie.far;w.texture!==null&&(w.depthNear>0&&(pe=w.depthNear),w.depthFar>0&&(we=w.depthFar)),C.near=H.near=O.near=pe,C.far=H.far=O.far=we,(B!==C.near||re!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,re=C.far),O.layers.mask=ie.layers.mask|2,H.layers.mask=ie.layers.mask|4,C.layers.mask=O.layers.mask|H.layers.mask;const Se=ie.parent,Re=C.cameras;Q(C,Se);for(let Ue=0;Ue<Re.length;Ue++)Q(Re[Ue],Se);Re.length===2?F(C,O,H):C.projectionMatrix.copy(O.projectionMatrix),K(ie,C,Se)};function K(ie,pe,we){we===null?ie.matrix.copy(pe.matrixWorld):(ie.matrix.copy(we.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(pe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(pe.projectionMatrix),ie.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Pd*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&x===null))return h},this.setFoveation=function(ie){h=ie,v!==null&&(v.fixedFoveation=ie),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ie)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(C)};let I=null;function ee(ie,pe){if(m=pe.getViewerPose(f||u),E=pe,m!==null){const we=m.views;x!==null&&(e.setRenderTargetFramebuffer(L,x.framebuffer),e.setRenderTarget(L));let Se=!1;we.length!==C.cameras.length&&(C.cameras.length=0,Se=!0);for(let Ue=0;Ue<we.length;Ue++){const Je=we[Ue];let Nt=null;if(x!==null)Nt=x.getViewport(Je);else{const It=g.getViewSubImage(v,Je);Nt=It.viewport,Ue===0&&(e.setRenderTargetTextures(L,It.colorTexture,v.ignoreDepthValues?void 0:It.depthStencilTexture),e.setRenderTarget(L))}let gt=N[Ue];gt===void 0&&(gt=new ai,gt.layers.enable(Ue),gt.viewport=new Kt,N[Ue]=gt),gt.matrix.fromArray(Je.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Je.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),Ue===0&&(C.matrix.copy(gt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Se===!0&&C.cameras.push(gt)}const Re=o.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Ue=g.getDepthInformation(we[0]);Ue&&Ue.isValid&&Ue.texture&&w.init(e,Ue,o.renderState)}}for(let we=0;we<P.length;we++){const Se=b[we],Re=P[we];Se!==null&&Re!==void 0&&Re.update(Se,pe,f||u)}I&&I(ie,pe),pe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:pe}),E=null}const be=new V0;be.setAnimationLoop(ee),this.setAnimationLoop=function(ie){I=ie},this.dispose=function(){}}}const rs=new Ui,oT=new qt;function aT(s,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function r(S,y){y.color.getRGB(S.fogColor.value,k0(s)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,L,P,b){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(S,y):y.isMeshToonMaterial?(l(S,y),g(S,y)):y.isMeshPhongMaterial?(l(S,y),m(S,y)):y.isMeshStandardMaterial?(l(S,y),v(S,y),y.isMeshPhysicalMaterial&&x(S,y,b)):y.isMeshMatcapMaterial?(l(S,y),E(S,y)):y.isMeshDepthMaterial?l(S,y):y.isMeshDistanceMaterial?(l(S,y),w(S,y)):y.isMeshNormalMaterial?l(S,y):y.isLineBasicMaterial?(u(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?h(S,y,L,P):y.isSpriteMaterial?f(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Hn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Hn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const L=e.get(y),P=L.envMap,b=L.envMapRotation;P&&(S.envMap.value=P,rs.copy(b),rs.x*=-1,rs.y*=-1,rs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),S.envMapRotation.value.setFromMatrix4(oT.makeRotationFromEuler(rs)),S.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function u(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function h(S,y,L,P){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*L,S.scale.value=P*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function f(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function m(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function g(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function v(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,L){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Hn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,y){y.matcap&&(S.matcap.value=y.matcap)}function w(S,y){const L=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function lT(s,e,t,r){let o={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,P){const b=P.program;r.uniformBlockBinding(L,b)}function f(L,P){let b=o[L.id];b===void 0&&(E(L),b=m(L),o[L.id]=b,L.addEventListener("dispose",S));const X=P.program;r.updateUBOMapping(L,X);const z=e.render.frame;l[L.id]!==z&&(v(L),l[L.id]=z)}function m(L){const P=g();L.__bindingPointIndex=P;const b=s.createBuffer(),X=L.__size,z=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,X,z),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,b),b}function g(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(L){const P=o[L.id],b=L.uniforms,X=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let z=0,O=b.length;z<O;z++){const H=Array.isArray(b[z])?b[z]:[b[z]];for(let N=0,C=H.length;N<C;N++){const B=H[N];if(x(B,z,N,X)===!0){const re=B.__offset,J=Array.isArray(B.value)?B.value:[B.value];let le=0;for(let he=0;he<J.length;he++){const ce=J[he],de=w(ce);typeof ce=="number"||typeof ce=="boolean"?(B.__data[0]=ce,s.bufferSubData(s.UNIFORM_BUFFER,re+le,B.__data)):ce.isMatrix3?(B.__data[0]=ce.elements[0],B.__data[1]=ce.elements[1],B.__data[2]=ce.elements[2],B.__data[3]=0,B.__data[4]=ce.elements[3],B.__data[5]=ce.elements[4],B.__data[6]=ce.elements[5],B.__data[7]=0,B.__data[8]=ce.elements[6],B.__data[9]=ce.elements[7],B.__data[10]=ce.elements[8],B.__data[11]=0):(ce.toArray(B.__data,le),le+=de.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,re,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function x(L,P,b,X){const z=L.value,O=P+"_"+b;if(X[O]===void 0)return typeof z=="number"||typeof z=="boolean"?X[O]=z:X[O]=z.clone(),!0;{const H=X[O];if(typeof z=="number"||typeof z=="boolean"){if(H!==z)return X[O]=z,!0}else if(H.equals(z)===!1)return H.copy(z),!0}return!1}function E(L){const P=L.uniforms;let b=0;const X=16;for(let O=0,H=P.length;O<H;O++){const N=Array.isArray(P[O])?P[O]:[P[O]];for(let C=0,B=N.length;C<B;C++){const re=N[C],J=Array.isArray(re.value)?re.value:[re.value];for(let le=0,he=J.length;le<he;le++){const ce=J[le],de=w(ce),F=b%X,Q=F%de.boundary,K=F+Q;b+=Q,K!==0&&X-K<de.storage&&(b+=X-K),re.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=b,b+=de.storage}}}const z=b%X;return z>0&&(b+=X-z),L.__size=b,L.__cache={},this}function w(L){const P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=48,P.storage=48):L.isMatrix4?(P.boundary=64,P.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),P}function S(L){const P=L.target;P.removeEventListener("dispose",S);const b=u.indexOf(P.__bindingPointIndex);u.splice(b,1),s.deleteBuffer(o[P.id]),delete o[P.id],delete l[P.id]}function y(){for(const L in o)s.deleteBuffer(o[L]);u=[],o={},l={}}return{bind:h,update:f,dispose:y}}class cT{constructor(e={}){const{canvas:t=Zy(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let x;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=r.getContextAttributes().alpha}else x=u;const E=new Uint32Array(4),w=new Int32Array(4);let S=null,y=null;const L=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=si,this.toneMapping=Fr,this.toneMappingExposure=1;const b=this;let X=!1,z=0,O=0,H=null,N=-1,C=null;const B=new Kt,re=new Kt;let J=null;const le=new _t(0);let he=0,ce=t.width,de=t.height,F=1,Q=null,K=null;const I=new Kt(0,0,ce,de),ee=new Kt(0,0,ce,de);let be=!1;const ie=new Kd;let pe=!1,we=!1;const Se=new qt,Re=new qt,Ue=new W,Je=new Kt,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function It(){return H===null?F:1}let Y=r;function mn(R,q){return t.getContext(R,q)}try{const R={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hd}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",k,!1),t.addEventListener("webglcontextcreationerror",ve,!1),Y===null){const q="webgl2";if(Y=mn(q,R),Y===null)throw mn(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let mt,dt,Ze,bt,Ye,D,A,ne,ge,_e,fe,ze,Pe,De,ct,Me,ke,Qe,nt,Fe,ut,it,Ct,j;function Ne(){mt=new pM(Y),mt.init(),it=new Jw(Y,mt),dt=new lM(Y,mt,e,it),Ze=new Kw(Y,mt),dt.reverseDepthBuffer&&v&&Ze.buffers.depth.setReversed(!0),bt=new vM(Y),Ye=new Uw,D=new Qw(Y,mt,Ze,Ye,dt,it,bt),A=new uM(b),ne=new fM(b),ge=new wS(Y),Ct=new oM(Y,ge),_e=new mM(Y,ge,bt,Ct),fe=new xM(Y,_e,ge,bt),nt=new _M(Y,dt,D),Me=new cM(Ye),ze=new Iw(b,A,ne,mt,dt,Ct,Me),Pe=new aT(b,Ye),De=new Ow,ct=new Gw(mt),Qe=new sM(b,A,ne,Ze,fe,x,h),ke=new Yw(b,fe,dt),j=new lT(Y,bt,dt,Ze),Fe=new aM(Y,mt,bt),ut=new gM(Y,mt,bt),bt.programs=ze.programs,b.capabilities=dt,b.extensions=mt,b.properties=Ye,b.renderLists=De,b.shadowMap=ke,b.state=Ze,b.info=bt}Ne();const ue=new sT(b,Y);this.xr=ue,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const R=mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(ce,de,!1))},this.getSize=function(R){return R.set(ce,de)},this.setSize=function(R,q,oe=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ce=R,de=q,t.width=Math.floor(R*F),t.height=Math.floor(q*F),oe===!0&&(t.style.width=R+"px",t.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(ce*F,de*F).floor()},this.setDrawingBufferSize=function(R,q,oe){ce=R,de=q,F=oe,t.width=Math.floor(R*oe),t.height=Math.floor(q*oe),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(I)},this.setViewport=function(R,q,oe,ae){R.isVector4?I.set(R.x,R.y,R.z,R.w):I.set(R,q,oe,ae),Ze.viewport(B.copy(I).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,q,oe,ae){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,q,oe,ae),Ze.scissor(re.copy(ee).multiplyScalar(F).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(R){Ze.setScissorTest(be=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){K=R},this.getClearColor=function(R){return R.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(R=!0,q=!0,oe=!0){let ae=0;if(R){let $=!1;if(H!==null){const Ce=H.texture.format;$=Ce===Yd||Ce===qd||Ce===Xd}if($){const Ce=H.texture.type,Te=Ce===rr||Ce===hs||Ce===fa||Ce===po||Ce===jd||Ce===Wd,We=Qe.getClearColor(),He=Qe.getClearAlpha(),rt=We.r,ot=We.g,Xe=We.b;Te?(E[0]=rt,E[1]=ot,E[2]=Xe,E[3]=He,Y.clearBufferuiv(Y.COLOR,0,E)):(w[0]=rt,w[1]=ot,w[2]=Xe,w[3]=He,Y.clearBufferiv(Y.COLOR,0,w))}else ae|=Y.COLOR_BUFFER_BIT}q&&(ae|=Y.DEPTH_BUFFER_BIT),oe&&(ae|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",k,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),De.dispose(),ct.dispose(),Ye.dispose(),A.dispose(),ne.dispose(),fe.dispose(),Ct.dispose(),j.dispose(),ze.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",gs),ue.removeEventListener("sessionend",or),Fi.stop()};function me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;const R=bt.autoReset,q=ke.enabled,oe=ke.autoUpdate,ae=ke.needsUpdate,$=ke.type;Ne(),bt.autoReset=R,ke.enabled=q,ke.autoUpdate=oe,ke.needsUpdate=ae,ke.type=$}function ve(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Oe(R){const q=R.target;q.removeEventListener("dispose",Oe),lt(q)}function lt(R){Bt(R),Ye.remove(R)}function Bt(R){const q=Ye.get(R).programs;q!==void 0&&(q.forEach(function(oe){ze.releaseProgram(oe)}),R.isShaderMaterial&&ze.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,oe,ae,$,Ce){q===null&&(q=Nt);const Te=$.isMesh&&$.matrixWorld.determinant()<0,We=ya(R,q,oe,ae,$);Ze.setMaterial(ae,Te);let He=oe.index,rt=1;if(ae.wireframe===!0){if(He=_e.getWireframeAttribute(oe),He===void 0)return;rt=2}const ot=oe.drawRange,Xe=oe.attributes.position;let Mt=ot.start*rt,Lt=(ot.start+ot.count)*rt;Ce!==null&&(Mt=Math.max(Mt,Ce.start*rt),Lt=Math.min(Lt,(Ce.start+Ce.count)*rt)),He!==null?(Mt=Math.max(Mt,0),Lt=Math.min(Lt,He.count)):Xe!=null&&(Mt=Math.max(Mt,0),Lt=Math.min(Lt,Xe.count));const St=Lt-Mt;if(St<0||St===1/0)return;Ct.setup($,ae,We,oe,He);let _n,ht=Fe;if(He!==null&&(_n=ge.get(He),ht=ut,ht.setIndex(_n)),$.isMesh)ae.wireframe===!0?(Ze.setLineWidth(ae.wireframeLinewidth*It()),ht.setMode(Y.LINES)):ht.setMode(Y.TRIANGLES);else if($.isLine){let $e=ae.linewidth;$e===void 0&&($e=1),Ze.setLineWidth($e*It()),$.isLineSegments?ht.setMode(Y.LINES):$.isLineLoop?ht.setMode(Y.LINE_LOOP):ht.setMode(Y.LINE_STRIP)}else $.isPoints?ht.setMode(Y.POINTS):$.isSprite&&ht.setMode(Y.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ht.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))ht.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const $e=$._multiDrawStarts,ci=$._multiDrawCounts,Rt=$._multiDrawCount,xn=He?ge.get(He).bytesPerElement:1,ui=Ye.get(ae).currentProgram.getUniforms();for(let rn=0;rn<Rt;rn++)ui.setValue(Y,"_gl_DrawID",rn),ht.render($e[rn]/xn,ci[rn])}else if($.isInstancedMesh)ht.renderInstances(Mt,St,$.count);else if(oe.isInstancedBufferGeometry){const $e=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,ci=Math.min(oe.instanceCount,$e);ht.renderInstances(Mt,St,ci)}else ht.render(Mt,St)};function xt(R,q,oe){R.transparent===!0&&R.side===Ji&&R.forceSinglePass===!1?(R.side=Hn,R.needsUpdate=!0,vs(R,q,oe),R.side=Or,R.needsUpdate=!0,vs(R,q,oe),R.side=Ji):vs(R,q,oe)}this.compile=function(R,q,oe=null){oe===null&&(oe=R),y=ct.get(oe),y.init(q),P.push(y),oe.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),R!==oe&&R.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const ae=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Ce=$.material;if(Ce)if(Array.isArray(Ce))for(let Te=0;Te<Ce.length;Te++){const We=Ce[Te];xt(We,oe,$),ae.add(We)}else xt(Ce,oe,$),ae.add(Ce)}),P.pop(),y=null,ae},this.compileAsync=function(R,q,oe=null){const ae=this.compile(R,q,oe);return new Promise($=>{function Ce(){if(ae.forEach(function(Te){Ye.get(Te).currentProgram.isReady()&&ae.delete(Te)}),ae.size===0){$(R);return}setTimeout(Ce,10)}mt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ln=null;function bn(R){Ln&&Ln(R)}function gs(){Fi.stop()}function or(){Fi.start()}const Fi=new V0;Fi.setAnimationLoop(bn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(R){Ln=R,ue.setAnimationLoop(R),R===null?Fi.stop():Fi.start()},ue.addEventListener("sessionstart",gs),ue.addEventListener("sessionend",or),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(q),q=ue.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,q,H),y=ct.get(R,P.length),y.init(q),P.push(y),Re.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ie.setFromProjectionMatrix(Re),we=this.localClippingEnabled,pe=Me.init(this.clippingPlanes,we),S=De.get(R,L.length),S.init(),L.push(S),ue.enabled===!0&&ue.isPresenting===!0){const Ce=b.xr.getDepthSensingMesh();Ce!==null&&Oi(Ce,q,-1/0,b.sortObjects)}Oi(R,q,0,b.sortObjects),S.finish(),b.sortObjects===!0&&S.sort(Q,K),gt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,gt&&Qe.addToRenderList(S,R),this.info.render.frame++,pe===!0&&Me.beginShadows();const oe=y.state.shadowsArray;ke.render(oe,R,q),pe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=S.opaque,$=S.transmissive;if(y.setupLights(),q.isArrayCamera){const Ce=q.cameras;if($.length>0)for(let Te=0,We=Ce.length;Te<We;Te++){const He=Ce[Te];zr(ae,$,R,He)}gt&&Qe.render(R);for(let Te=0,We=Ce.length;Te<We;Te++){const He=Ce[Te];Br(S,R,He,He.viewport)}}else $.length>0&&zr(ae,$,R,q),gt&&Qe.render(R),Br(S,R,q);H!==null&&(D.updateMultisampleRenderTarget(H),D.updateRenderTargetMipmap(H)),R.isScene===!0&&R.onAfterRender(b,R,q),Ct.resetDefaultState(),N=-1,C=null,P.pop(),P.length>0?(y=P[P.length-1],pe===!0&&Me.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Oi(R,q,oe,ae){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)oe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ie.intersectsSprite(R)){ae&&Je.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Re);const Te=fe.update(R),We=R.material;We.visible&&S.push(R,Te,We,oe,Je.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ie.intersectsObject(R))){const Te=fe.update(R),We=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Je.copy(R.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Je.copy(Te.boundingSphere.center)),Je.applyMatrix4(R.matrixWorld).applyMatrix4(Re)),Array.isArray(We)){const He=Te.groups;for(let rt=0,ot=He.length;rt<ot;rt++){const Xe=He[rt],Mt=We[Xe.materialIndex];Mt&&Mt.visible&&S.push(R,Te,Mt,oe,Je.z,Xe)}}else We.visible&&S.push(R,Te,We,oe,Je.z,null)}}const Ce=R.children;for(let Te=0,We=Ce.length;Te<We;Te++)Oi(Ce[Te],q,oe,ae)}function Br(R,q,oe,ae){const $=R.opaque,Ce=R.transmissive,Te=R.transparent;y.setupLightsView(oe),pe===!0&&Me.setGlobalState(b.clippingPlanes,oe),ae&&Ze.viewport(B.copy(ae)),$.length>0&&ar($,q,oe),Ce.length>0&&ar(Ce,q,oe),Te.length>0&&ar(Te,q,oe),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function zr(R,q,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ae.id]===void 0&&(y.state.transmissionRenderTarget[ae.id]=new ds(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?ma:rr,minFilter:cs,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const Ce=y.state.transmissionRenderTarget[ae.id],Te=ae.viewport||B;Ce.setSize(Te.z,Te.w);const We=b.getRenderTarget();b.setRenderTarget(Ce),b.getClearColor(le),he=b.getClearAlpha(),he<1&&b.setClearColor(16777215,.5),b.clear(),gt&&Qe.render(oe);const He=b.toneMapping;b.toneMapping=Fr;const rt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),y.setupLightsView(ae),pe===!0&&Me.setGlobalState(b.clippingPlanes,ae),ar(R,oe,ae),D.updateMultisampleRenderTarget(Ce),D.updateRenderTargetMipmap(Ce),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Xe=0,Mt=q.length;Xe<Mt;Xe++){const Lt=q[Xe],St=Lt.object,_n=Lt.geometry,ht=Lt.material,$e=Lt.group;if(ht.side===Ji&&St.layers.test(ae.layers)){const ci=ht.side;ht.side=Hn,ht.needsUpdate=!0,_a(St,oe,ae,_n,ht,$e),ht.side=ci,ht.needsUpdate=!0,ot=!0}}ot===!0&&(D.updateMultisampleRenderTarget(Ce),D.updateRenderTargetMipmap(Ce))}b.setRenderTarget(We),b.setClearColor(le,he),rt!==void 0&&(ae.viewport=rt),b.toneMapping=He}function ar(R,q,oe){const ae=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Ce=R.length;$<Ce;$++){const Te=R[$],We=Te.object,He=Te.geometry,rt=ae===null?Te.material:ae,ot=Te.group;We.layers.test(oe.layers)&&_a(We,q,oe,He,rt,ot)}}function _a(R,q,oe,ae,$,Ce){R.onBeforeRender(b,q,oe,ae,$,Ce),R.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(b,q,oe,ae,R,Ce),$.transparent===!0&&$.side===Ji&&$.forceSinglePass===!1?($.side=Hn,$.needsUpdate=!0,b.renderBufferDirect(oe,q,ae,$,R,Ce),$.side=Or,$.needsUpdate=!0,b.renderBufferDirect(oe,q,ae,$,R,Ce),$.side=Ji):b.renderBufferDirect(oe,q,ae,$,R,Ce),R.onAfterRender(b,q,oe,ae,$,Ce)}function vs(R,q,oe){q.isScene!==!0&&(q=Nt);const ae=Ye.get(R),$=y.state.lights,Ce=y.state.shadowsArray,Te=$.state.version,We=ze.getParameters(R,$.state,Ce,q,oe),He=ze.getProgramCacheKey(We);let rt=ae.programs;ae.environment=R.isMeshStandardMaterial?q.environment:null,ae.fog=q.fog,ae.envMap=(R.isMeshStandardMaterial?ne:A).get(R.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,rt===void 0&&(R.addEventListener("dispose",Oe),rt=new Map,ae.programs=rt);let ot=rt.get(He);if(ot!==void 0){if(ae.currentProgram===ot&&ae.lightsStateVersion===Te)return wi(R,We),ot}else We.uniforms=ze.getUniforms(R),R.onBeforeCompile(We,b),ot=ze.acquireProgram(We,He),rt.set(He,ot),ae.uniforms=We.uniforms;const Xe=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xe.clippingPlanes=Me.uniform),wi(R,We),ae.needsLights=vc(R),ae.lightsStateVersion=Te,ae.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.lightProbe.value=$.state.probe,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.directionalShadowMap.value=$.state.directionalShadowMap,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotShadowMap.value=$.state.spotShadowMap,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMap.value=$.state.pointShadowMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),ae.currentProgram=ot,ae.uniformsList=null,ot}function xa(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=oc.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function wi(R,q){const oe=Ye.get(R);oe.outputColorSpace=q.outputColorSpace,oe.batching=q.batching,oe.batchingColor=q.batchingColor,oe.instancing=q.instancing,oe.instancingColor=q.instancingColor,oe.instancingMorph=q.instancingMorph,oe.skinning=q.skinning,oe.morphTargets=q.morphTargets,oe.morphNormals=q.morphNormals,oe.morphColors=q.morphColors,oe.morphTargetsCount=q.morphTargetsCount,oe.numClippingPlanes=q.numClippingPlanes,oe.numIntersection=q.numClipIntersection,oe.vertexAlphas=q.vertexAlphas,oe.vertexTangents=q.vertexTangents,oe.toneMapping=q.toneMapping}function ya(R,q,oe,ae,$){q.isScene!==!0&&(q=Nt),D.resetTextureUnits();const Ce=q.fog,Te=ae.isMeshStandardMaterial?q.environment:null,We=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_o,He=(ae.isMeshStandardMaterial?ne:A).get(ae.envMap||Te),rt=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ot=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Xe=!!oe.morphAttributes.position,Mt=!!oe.morphAttributes.normal,Lt=!!oe.morphAttributes.color;let St=Fr;ae.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(St=b.toneMapping);const _n=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ht=_n!==void 0?_n.length:0,$e=Ye.get(ae),ci=y.state.lights;if(pe===!0&&(we===!0||R!==C)){const Cn=R===C&&ae.id===N;Me.setState(ae,R,Cn)}let Rt=!1;ae.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==ci.state.version||$e.outputColorSpace!==We||$.isBatchedMesh&&$e.batching===!1||!$.isBatchedMesh&&$e.batching===!0||$.isBatchedMesh&&$e.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&$e.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&$e.instancing===!1||!$.isInstancedMesh&&$e.instancing===!0||$.isSkinnedMesh&&$e.skinning===!1||!$.isSkinnedMesh&&$e.skinning===!0||$.isInstancedMesh&&$e.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&$e.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&$e.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&$e.instancingMorph===!1&&$.morphTexture!==null||$e.envMap!==He||ae.fog===!0&&$e.fog!==Ce||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Me.numPlanes||$e.numIntersection!==Me.numIntersection)||$e.vertexAlphas!==rt||$e.vertexTangents!==ot||$e.morphTargets!==Xe||$e.morphNormals!==Mt||$e.morphColors!==Lt||$e.toneMapping!==St||$e.morphTargetsCount!==ht)&&(Rt=!0):(Rt=!0,$e.__version=ae.version);let xn=$e.currentProgram;Rt===!0&&(xn=vs(ae,q,$));let ui=!1,rn=!1,Ti=!1;const kt=xn.getUniforms(),Kn=$e.uniforms;if(Ze.useProgram(xn.program)&&(ui=!0,rn=!0,Ti=!0),ae.id!==N&&(N=ae.id,rn=!0),ui||C!==R){Ze.buffers.depth.getReversed()?(Se.copy(R.projectionMatrix),Jy(Se),eS(Se),kt.setValue(Y,"projectionMatrix",Se)):kt.setValue(Y,"projectionMatrix",R.projectionMatrix),kt.setValue(Y,"viewMatrix",R.matrixWorldInverse);const Zn=kt.map.cameraPosition;Zn!==void 0&&Zn.setValue(Y,Ue.setFromMatrixPosition(R.matrixWorld)),dt.logarithmicDepthBuffer&&kt.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&kt.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,rn=!0,Ti=!0)}if($.isSkinnedMesh){kt.setOptional(Y,$,"bindMatrix"),kt.setOptional(Y,$,"bindMatrixInverse");const Cn=$.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),kt.setValue(Y,"boneTexture",Cn.boneTexture,D))}$.isBatchedMesh&&(kt.setOptional(Y,$,"batchingTexture"),kt.setValue(Y,"batchingTexture",$._matricesTexture,D),kt.setOptional(Y,$,"batchingIdTexture"),kt.setValue(Y,"batchingIdTexture",$._indirectTexture,D),kt.setOptional(Y,$,"batchingColorTexture"),$._colorsTexture!==null&&kt.setValue(Y,"batchingColorTexture",$._colorsTexture,D));const ki=oe.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&nt.update($,oe,xn),(rn||$e.receiveShadow!==$.receiveShadow)&&($e.receiveShadow=$.receiveShadow,kt.setValue(Y,"receiveShadow",$.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Kn.envMap.value=He,Kn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&q.environment!==null&&(Kn.envMapIntensity.value=q.environmentIntensity),rn&&(kt.setValue(Y,"toneMappingExposure",b.toneMappingExposure),$e.needsLights&&Sa(Kn,Ti),Ce&&ae.fog===!0&&Pe.refreshFogUniforms(Kn,Ce),Pe.refreshMaterialUniforms(Kn,ae,F,de,y.state.transmissionRenderTarget[R.id]),oc.upload(Y,xa($e),Kn,D)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(oc.upload(Y,xa($e),Kn,D),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&kt.setValue(Y,"center",$.center),kt.setValue(Y,"modelViewMatrix",$.modelViewMatrix),kt.setValue(Y,"normalMatrix",$.normalMatrix),kt.setValue(Y,"modelMatrix",$.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Cn=ae.uniformsGroups;for(let Zn=0,Dn=Cn.length;Zn<Dn;Zn++){const Ea=Cn[Zn];j.update(Ea,xn),j.bind(Ea,xn)}}return xn}function Sa(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function vc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,q,oe){Ye.get(R.texture).__webglTexture=q,Ye.get(R.depthTexture).__webglTexture=oe;const ae=Ye.get(R);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,q){const oe=Ye.get(R);oe.__webglFramebuffer=q,oe.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,oe=0){H=R,z=q,O=oe;let ae=!0,$=null,Ce=!1,Te=!1;if(R){const He=Ye.get(R);if(He.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(Y.FRAMEBUFFER,null),ae=!1;else if(He.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(He.__hasExternalTextures)D.rebindTextures(R,Ye.get(R.texture).__webglTexture,Ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Xe=R.depthTexture;if(He.__boundDepthTexture!==Xe){if(Xe!==null&&Ye.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const rt=R.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Te=!0);const ot=Ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ot[q])?$=ot[q][oe]:$=ot[q],Ce=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?$=Ye.get(R).__webglMultisampledFramebuffer:Array.isArray(ot)?$=ot[oe]:$=ot,B.copy(R.viewport),re.copy(R.scissor),J=R.scissorTest}else B.copy(I).multiplyScalar(F).floor(),re.copy(ee).multiplyScalar(F).floor(),J=be;if(Ze.bindFramebuffer(Y.FRAMEBUFFER,$)&&ae&&Ze.drawBuffers(R,$),Ze.viewport(B),Ze.scissor(re),Ze.setScissorTest(J),Ce){const He=Ye.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,He.__webglTexture,oe)}else if(Te){const He=Ye.get(R.texture),rt=q||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,He.__webglTexture,oe||0,rt)}N=-1},this.readRenderTargetPixels=function(R,q,oe,ae,$,Ce,Te){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(We=We[Te]),We){Ze.bindFramebuffer(Y.FRAMEBUFFER,We);try{const He=R.texture,rt=He.format,ot=He.type;if(!dt.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ae&&oe>=0&&oe<=R.height-$&&Y.readPixels(q,oe,ae,$,it.convert(rt),it.convert(ot),Ce)}finally{const He=H!==null?Ye.get(H).__webglFramebuffer:null;Ze.bindFramebuffer(Y.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,q,oe,ae,$,Ce,Te){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(We=We[Te]),We){const He=R.texture,rt=He.format,ot=He.type;if(!dt.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=R.width-ae&&oe>=0&&oe<=R.height-$){Ze.bindFramebuffer(Y.FRAMEBUFFER,We);const Xe=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Xe),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ce.byteLength,Y.STREAM_READ),Y.readPixels(q,oe,ae,$,it.convert(rt),it.convert(ot),0);const Mt=H!==null?Ye.get(H).__webglFramebuffer:null;Ze.bindFramebuffer(Y.FRAMEBUFFER,Mt);const Lt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Qy(Y,Lt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Xe),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ce),Y.deleteBuffer(Xe),Y.deleteSync(Lt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,q=null,oe=0){R.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1]);const ae=Math.pow(2,-oe),$=Math.floor(R.image.width*ae),Ce=Math.floor(R.image.height*ae),Te=q!==null?q.x:0,We=q!==null?q.y:0;D.setTexture2D(R,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,oe,0,0,Te,We,$,Ce),Ze.unbindTexture()},this.copyTextureToTexture=function(R,q,oe=null,ae=null,$=0){R.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,R=arguments[1],q=arguments[2],$=arguments[3]||0,oe=null);let Ce,Te,We,He,rt,ot,Xe,Mt,Lt;const St=R.isCompressedTexture?R.mipmaps[$]:R.image;oe!==null?(Ce=oe.max.x-oe.min.x,Te=oe.max.y-oe.min.y,We=oe.isBox3?oe.max.z-oe.min.z:1,He=oe.min.x,rt=oe.min.y,ot=oe.isBox3?oe.min.z:0):(Ce=St.width,Te=St.height,We=St.depth||1,He=0,rt=0,ot=0),ae!==null?(Xe=ae.x,Mt=ae.y,Lt=ae.z):(Xe=0,Mt=0,Lt=0);const _n=it.convert(q.format),ht=it.convert(q.type);let $e;q.isData3DTexture?(D.setTexture3D(q,0),$e=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(D.setTexture2DArray(q,0),$e=Y.TEXTURE_2D_ARRAY):(D.setTexture2D(q,0),$e=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);const ci=Y.getParameter(Y.UNPACK_ROW_LENGTH),Rt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),xn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),ui=Y.getParameter(Y.UNPACK_SKIP_ROWS),rn=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,St.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,St.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,He),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,rt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,ot);const Ti=R.isDataArrayTexture||R.isData3DTexture,kt=q.isDataArrayTexture||q.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Kn=Ye.get(R),ki=Ye.get(q),Cn=Ye.get(Kn.__renderTarget),Zn=Ye.get(ki.__renderTarget);Ze.bindFramebuffer(Y.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ze.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Dn=0;Dn<We;Dn++)Ti&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ye.get(R).__webglTexture,$,ot+Dn),R.isDepthTexture?(kt&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ye.get(q).__webglTexture,$,Lt+Dn),Y.blitFramebuffer(He,rt,Ce,Te,Xe,Mt,Ce,Te,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):kt?Y.copyTexSubImage3D($e,$,Xe,Mt,Lt+Dn,He,rt,Ce,Te):Y.copyTexSubImage2D($e,$,Xe,Mt,Lt+Dn,He,rt,Ce,Te);Ze.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else kt?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D($e,$,Xe,Mt,Lt,Ce,Te,We,_n,ht,St.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D($e,$,Xe,Mt,Lt,Ce,Te,We,_n,St.data):Y.texSubImage3D($e,$,Xe,Mt,Lt,Ce,Te,We,_n,ht,St):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,$,Xe,Mt,Ce,Te,_n,ht,St.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,$,Xe,Mt,St.width,St.height,_n,St.data):Y.texSubImage2D(Y.TEXTURE_2D,$,Xe,Mt,Ce,Te,_n,ht,St);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ci),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Rt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,xn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,ui),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,rn),$===0&&q.generateMipmaps&&Y.generateMipmap($e),Ze.unbindTexture()},this.copyTextureToTexture3D=function(R,q,oe=null,ae=null,$=0){return R.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ae=arguments[1]||null,R=arguments[2],q=arguments[3],$=arguments[4]||0),aa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,q,oe,ae,$)},this.initRenderTarget=function(R){Ye.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Ze.unbindTexture()},this.resetState=function(){z=0,O=0,H=null,Ze.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}class uT extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sr{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let d=0,h=l-1,f;for(;d<=h;)if(o=Math.floor(d+(h-d)/2),f=r[o]-u,f<0)d=o+1;else if(f>0)h=o-1;else{h=o;break}if(o=h,r[o]===u)return o/(l-1);const m=r[o],v=r[o+1]-m,x=(u-m)/v;return(o+x)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),d=this.getPoint(l),h=t||(u.isVector2?new je:new W);return h.copy(d).sub(u).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new W,o=[],l=[],u=[],d=new W,h=new qt;for(let x=0;x<=e;x++){const E=x/e;o[x]=this.getTangentAt(E,new W)}l[0]=new W,u[0]=new W;let f=Number.MAX_VALUE;const m=Math.abs(o[0].x),g=Math.abs(o[0].y),v=Math.abs(o[0].z);m<=f&&(f=m,r.set(1,0,0)),g<=f&&(f=g,r.set(0,1,0)),v<=f&&r.set(0,0,1),d.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],d),u[0].crossVectors(o[0],l[0]);for(let x=1;x<=e;x++){if(l[x]=l[x-1].clone(),u[x]=u[x-1].clone(),d.crossVectors(o[x-1],o[x]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(pn(o[x-1].dot(o[x]),-1,1));l[x].applyMatrix4(h.makeRotationAxis(d,E))}u[x].crossVectors(o[x],l[x])}if(t===!0){let x=Math.acos(pn(l[0].dot(l[e]),-1,1));x/=e,o[0].dot(d.crossVectors(l[0],l[e]))>0&&(x=-x);for(let E=1;E<=e;E++)l[E].applyMatrix4(h.makeRotationAxis(o[E],x*E)),u[E].crossVectors(o[E],l[E])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Y0 extends sr{constructor(e=0,t=0,r=1,o=1,l=0,u=Math.PI*2,d=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=d,this.aRotation=h}getPoint(e,t=new je){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(u?l=0:l=o),this.aClockwise===!0&&!u&&(l===o?l=-o:l=l-o);const d=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(d),f=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const m=Math.cos(this.aRotation),g=Math.sin(this.aRotation),v=h-this.aX,x=f-this.aY;h=v*m-x*g+this.aX,f=v*g+x*m+this.aY}return r.set(h,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class hT extends Y0{constructor(e,t,r,o,l,u){super(e,t,r,r,o,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Qd(){let s=0,e=0,t=0,r=0;function o(l,u,d,h){s=l,e=d,t=-3*l+3*u-2*d-h,r=2*l-2*u+d+h}return{initCatmullRom:function(l,u,d,h,f){o(u,d,f*(d-l),f*(h-u))},initNonuniformCatmullRom:function(l,u,d,h,f,m,g){let v=(u-l)/f-(d-l)/(f+m)+(d-u)/m,x=(d-u)/m-(h-u)/(m+g)+(h-d)/g;v*=m,x*=m,o(u,d,v,x)},calc:function(l){const u=l*l,d=u*l;return s+e*l+t*u+r*d}}}const ql=new W,Lh=new Qd,Dh=new Qd,Ih=new Qd;class $0 extends sr{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new W){const r=t,o=this.points,l=o.length,u=(l-(this.closed?0:1))*e;let d=Math.floor(u),h=u-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:h===0&&d===l-1&&(d=l-2,h=1);let f,m;this.closed||d>0?f=o[(d-1)%l]:(ql.subVectors(o[0],o[1]).add(o[0]),f=ql);const g=o[d%l],v=o[(d+1)%l];if(this.closed||d+2<l?m=o[(d+2)%l]:(ql.subVectors(o[l-1],o[l-2]).add(o[l-1]),m=ql),this.curveType==="centripetal"||this.curveType==="chordal"){const x=this.curveType==="chordal"?.5:.25;let E=Math.pow(f.distanceToSquared(g),x),w=Math.pow(g.distanceToSquared(v),x),S=Math.pow(v.distanceToSquared(m),x);w<1e-4&&(w=1),E<1e-4&&(E=w),S<1e-4&&(S=w),Lh.initNonuniformCatmullRom(f.x,g.x,v.x,m.x,E,w,S),Dh.initNonuniformCatmullRom(f.y,g.y,v.y,m.y,E,w,S),Ih.initNonuniformCatmullRom(f.z,g.z,v.z,m.z,E,w,S)}else this.curveType==="catmullrom"&&(Lh.initCatmullRom(f.x,g.x,v.x,m.x,this.tension),Dh.initCatmullRom(f.y,g.y,v.y,m.y,this.tension),Ih.initCatmullRom(f.z,g.z,v.z,m.z,this.tension));return r.set(Lh.calc(h),Dh.calc(h),Ih.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new W().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bg(s,e,t,r,o){const l=(r-e)*.5,u=(o-t)*.5,d=s*s,h=s*d;return(2*t-2*r+l+u)*h+(-3*t+3*r-2*l-u)*d+l*s+t}function dT(s,e){const t=1-s;return t*t*e}function fT(s,e){return 2*(1-s)*s*e}function pT(s,e){return s*s*e}function ha(s,e,t,r){return dT(s,e)+fT(s,t)+pT(s,r)}function mT(s,e){const t=1-s;return t*t*t*e}function gT(s,e){const t=1-s;return 3*t*t*s*e}function vT(s,e){return 3*(1-s)*s*s*e}function _T(s,e){return s*s*s*e}function da(s,e,t,r,o){return mT(s,e)+gT(s,t)+vT(s,r)+_T(s,o)}class xT extends sr{constructor(e=new je,t=new je,r=new je,o=new je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new je){const r=t,o=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(da(e,o.x,l.x,u.x,d.x),da(e,o.y,l.y,u.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yT extends sr{constructor(e=new W,t=new W,r=new W,o=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new W){const r=t,o=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(da(e,o.x,l.x,u.x,d.x),da(e,o.y,l.y,u.y,d.y),da(e,o.z,l.z,u.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ST extends sr{constructor(e=new je,t=new je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new je){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ET extends sr{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class MT extends sr{constructor(e=new je,t=new je,r=new je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new je){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(ha(e,o.x,l.x,u.x),ha(e,o.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class K0 extends sr{constructor(e=new W,t=new W,r=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new W){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(ha(e,o.x,l.x,u.x),ha(e,o.y,l.y,u.y),ha(e,o.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wT extends sr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new je){const r=t,o=this.points,l=(o.length-1)*e,u=Math.floor(l),d=l-u,h=o[u===0?u:u-1],f=o[u],m=o[u>o.length-2?o.length-1:u+1],g=o[u>o.length-3?o.length-1:u+2];return r.set(Bg(d,h.x,f.x,m.x,g.x),Bg(d,h.y,f.y,m.y,g.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new je().fromArray(o))}return this}}var TT=Object.freeze({__proto__:null,ArcCurve:hT,CatmullRomCurve3:$0,CubicBezierCurve:xT,CubicBezierCurve3:yT,EllipseCurve:Y0,LineCurve:ST,LineCurve3:ET,QuadraticBezierCurve:MT,QuadraticBezierCurve3:K0,SplineCurve:wT});class Jd extends li{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],u=[],d=[],h=[],f=new W,m=new je;u.push(0,0,0),d.push(0,0,1),h.push(.5,.5);for(let g=0,v=3;g<=t;g++,v+=3){const x=r+g/t*o;f.x=e*Math.cos(x),f.y=e*Math.sin(x),u.push(f.x,f.y,f.z),d.push(0,0,1),m.x=(u[v]/e+1)/2,m.y=(u[v+1]/e+1)/2,h.push(m.x,m.y)}for(let g=1;g<=t;g++)l.push(g,g+1,0);this.setIndex(l),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jd(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Gt extends li{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const f=this;o=Math.floor(o),l=Math.floor(l);const m=[],g=[],v=[],x=[];let E=0;const w=[],S=r/2;let y=0;L(),u===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(m),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(x,2));function L(){const b=new W,X=new W;let z=0;const O=(t-e)/r;for(let H=0;H<=l;H++){const N=[],C=H/l,B=C*(t-e)+e;for(let re=0;re<=o;re++){const J=re/o,le=J*h+d,he=Math.sin(le),ce=Math.cos(le);X.x=B*he,X.y=-C*r+S,X.z=B*ce,g.push(X.x,X.y,X.z),b.set(he,O,ce).normalize(),v.push(b.x,b.y,b.z),x.push(J,1-C),N.push(E++)}w.push(N)}for(let H=0;H<o;H++)for(let N=0;N<l;N++){const C=w[N][H],B=w[N+1][H],re=w[N+1][H+1],J=w[N][H+1];(e>0||N!==0)&&(m.push(C,B,J),z+=3),(t>0||N!==l-1)&&(m.push(B,re,J),z+=3)}f.addGroup(y,z,0),y+=z}function P(b){const X=E,z=new je,O=new W;let H=0;const N=b===!0?e:t,C=b===!0?1:-1;for(let re=1;re<=o;re++)g.push(0,S*C,0),v.push(0,C,0),x.push(.5,.5),E++;const B=E;for(let re=0;re<=o;re++){const le=re/o*h+d,he=Math.cos(le),ce=Math.sin(le);O.x=N*ce,O.y=S*C,O.z=N*he,g.push(O.x,O.y,O.z),v.push(0,C,0),z.x=he*.5+.5,z.y=ce*.5*C+.5,x.push(z.x,z.y),E++}for(let re=0;re<o;re++){const J=X+re,le=B+re;b===!0?m.push(le,le+1,J):m.push(le+1,le,J),H+=3}f.addGroup(y,H,b===!0?1:2),y+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class us extends li{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+d,Math.PI);let f=0;const m=[],g=new W,v=new W,x=[],E=[],w=[],S=[];for(let y=0;y<=r;y++){const L=[],P=y/r;let b=0;y===0&&u===0?b=.5/t:y===r&&h===Math.PI&&(b=-.5/t);for(let X=0;X<=t;X++){const z=X/t;g.x=-e*Math.cos(o+z*l)*Math.sin(u+P*d),g.y=e*Math.cos(u+P*d),g.z=e*Math.sin(o+z*l)*Math.sin(u+P*d),E.push(g.x,g.y,g.z),v.copy(g).normalize(),w.push(v.x,v.y,v.z),S.push(z+b,1-P),L.push(f++)}m.push(L)}for(let y=0;y<r;y++)for(let L=0;L<t;L++){const P=m[y][L+1],b=m[y][L],X=m[y+1][L],z=m[y+1][L+1];(y!==0||u>0)&&x.push(P,b,z),(y!==r-1||h<Math.PI)&&x.push(b,X,z)}this.setIndex(x),this.setAttribute("position",new Zt(E,3)),this.setAttribute("normal",new Zt(w,3)),this.setAttribute("uv",new Zt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pa extends li{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const u=[],d=[],h=[],f=[],m=new W,g=new W,v=new W;for(let x=0;x<=r;x++)for(let E=0;E<=o;E++){const w=E/o*l,S=x/r*Math.PI*2;g.x=(e+t*Math.cos(S))*Math.cos(w),g.y=(e+t*Math.cos(S))*Math.sin(w),g.z=t*Math.sin(S),d.push(g.x,g.y,g.z),m.x=e*Math.cos(w),m.y=e*Math.sin(w),v.subVectors(g,m).normalize(),h.push(v.x,v.y,v.z),f.push(E/o),f.push(x/r)}for(let x=1;x<=r;x++)for(let E=1;E<=o;E++){const w=(o+1)*x+E-1,S=(o+1)*(x-1)+E-1,y=(o+1)*(x-1)+E,L=(o+1)*x+E;u.push(w,S,L),u.push(S,y,L)}this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ef extends li{constructor(e=new K0(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,r=1,o=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:o,closed:l};const u=e.computeFrenetFrames(t,l);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const d=new W,h=new W,f=new je;let m=new W;const g=[],v=[],x=[],E=[];w(),this.setIndex(E),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(x,2));function w(){for(let P=0;P<t;P++)S(P);S(l===!1?t:0),L(),y()}function S(P){m=e.getPointAt(P/t,m);const b=u.normals[P],X=u.binormals[P];for(let z=0;z<=o;z++){const O=z/o*Math.PI*2,H=Math.sin(O),N=-Math.cos(O);h.x=N*b.x+H*X.x,h.y=N*b.y+H*X.y,h.z=N*b.z+H*X.z,h.normalize(),v.push(h.x,h.y,h.z),d.x=m.x+r*h.x,d.y=m.y+r*h.y,d.z=m.z+r*h.z,g.push(d.x,d.y,d.z)}}function y(){for(let P=1;P<=t;P++)for(let b=1;b<=o;b++){const X=(o+1)*(P-1)+(b-1),z=(o+1)*P+(b-1),O=(o+1)*P+b,H=(o+1)*(P-1)+b;E.push(X,z,H),E.push(z,O,H)}}function L(){for(let P=0;P<=t;P++)for(let b=0;b<=o;b++)f.x=P/t,f.y=b/o,x.push(f.x,f.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ef(new TT[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class AT extends xo{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new _t(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class Et extends xo{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=b0,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bT extends Et{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Z0 extends An{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Uh=new qt,zg=new W,Vg=new W;class CT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kd,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;zg.setFromMatrixPosition(e.matrixWorld),t.position.copy(zg),Vg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vg),t.updateMatrixWorld(),Uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class RT extends CT{constructor(){super(new H0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hg extends Z0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new RT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class PT extends Z0{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Gg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(pn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class NT extends ms{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hd);const jg={type:"change"},tf={type:"start"},Q0={type:"end"},Yl=new L0,Wg=new Dr,LT=Math.cos(70*Ky.DEG2RAD),an=new W,Vn=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fh=1e-6;class DT extends NT{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.enabled=!0,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oo.ROTATE,MIDDLE:oo.DOLLY,RIGHT:oo.PAN},this.touches={ONE:no.ROTATE,TWO:no.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new fs,this._lastTargetPosition=new W,this._quat=new fs().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gg,this._sphericalDelta=new Gg,this._scale=1,this._panOffset=new W,this._rotateStart=new je,this._rotateEnd=new je,this._rotateDelta=new je,this._panStart=new je,this._panEnd=new je,this._panDelta=new je,this._dollyStart=new je,this._dollyEnd=new je,this._dollyDelta=new je,this._dollyDirection=new W,this._mouse=new je,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=UT.bind(this),this._onPointerDown=IT.bind(this),this._onPointerUp=FT.bind(this),this._onContextMenu=GT.bind(this),this._onMouseWheel=BT.bind(this),this._onKeyDown=zT.bind(this),this._onTouchStart=VT.bind(this),this._onTouchMove=HT.bind(this),this._onMouseDown=OT.bind(this),this._onMouseMove=kT.bind(this),this._interceptControlDown=jT.bind(this),this._interceptControlUp=WT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jg),this.update(),this.state=Ft.NONE}update(e=null){const t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Vn:r>Math.PI&&(r-=Vn),o<-Math.PI?o+=Vn:o>Math.PI&&(o-=Vn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=an.length();u=this._clampDistance(d*this._scale);const h=d-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new W(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const f=new W(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(d),this.object.updateMatrixWorld(),u=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Yl.origin.copy(this.object.position),Yl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yl.direction))<LT?this.object.lookAt(this.target):(Wg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yl.intersectPlane(Wg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Fh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fh||this._lastTargetPosition.distanceToSquared(this.target)>Fh?(this.dispatchEvent(jg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;an.copy(o).sub(this.target);let l=an.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new je,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function IT(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function UT(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function FT(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Q0),this.state=Ft.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function OT(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case oo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ft.DOLLY;break;case oo.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}break;case oo.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(tf)}function kT(s){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function BT(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(s.preventDefault(),this.dispatchEvent(tf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Q0))}function zT(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function VT(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case no.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ft.TOUCH_ROTATE;break;case no.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case no.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ft.TOUCH_DOLLY_PAN;break;case no.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(tf)}function HT(s){switch(this._trackPointer(s),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ft.NONE}}function GT(s){this.enabled!==!1&&s.preventDefault()}function jT(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function WT(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function XT(s,e,t){const r=new ro,o=new _t(s.color||"#F59E0B"),l=s.shape==="cheese"||s.shape==="sauce"?1:9,u=e==="burger"?.85:e==="pizza"?1.35:.9,d=e==="pizza"?.23:e==="burger"?.62:e==="pasta"?.56:e==="bowl"?.52:.62;if(s.shape==="cheese"){const h=new Gt(u*.95,u*.98,.04,32),f=new Et({color:"#FEF08A",roughness:.35,metalness:.05,transparent:!0,opacity:.88}),m=new at(h,f);return m.position.y=d-.01,m.castShadow=!0,m.receiveShadow=!0,r.add(m),r}if(s.shape==="sauce"){const h=[];for(let x=0;x<=24;x++){const E=x/24*Math.PI*3.5,w=x/24*u*.8;h.push(new W(Math.cos(E)*w,d+.03,Math.sin(E)*w))}const f=new $0(h),m=new ef(f,48,.028,8,!1),g=new Et({color:o,roughness:.25,metalness:.1}),v=new at(m,g);return r.add(v),r}for(let h=0;h<l;h++){const f=h/l*Math.PI*2+t*.7,m=h===0?.15:(.35+h*37%60/100)*u,g=Math.cos(f)*m,v=Math.sin(f)*m;let x;if(s.shape==="pepperoni"){const E=new Gt(.18,.18,.035,20),w=new Et({color:"#DC2626",roughness:.45});x=new at(E,w)}else if(s.shape==="olive"||s.shape==="jalapeno"||s.shape==="onion"){const E=new pa(.11,.035,10,20),w=new Et({color:o,roughness:.35});x=new at(E,w),x.rotation.x=Math.PI/2+Math.sin(h)*.15}else if(s.shape==="basil"){const E=new us(.14,12,8);E.scale(1.2,.18,.7);const w=new Et({color:"#15803D",roughness:.5});x=new at(E,w),x.rotation.y=f,x.rotation.z=.2}else if(s.shape==="paneer"){const E=new ir(.17,.14,.17),w=new Et({color:"#FDE68A",roughness:.6});x=new at(E,w),x.rotation.y=f}else if(s.shape==="mushroom"){const E=new Gt(.13,.08,.06,12),w=new Et({color:"#A8A29E",roughness:.7});x=new at(E,w)}else{const E=new us(.065,10,10),w=new Et({color:o,roughness:.3});x=new at(E,w)}x.position.set(g,d+.02+h%2*.015,v),x.castShadow=!0,r.add(x)}return r}function qT(s,e){const t=new ro,r=(s==null?void 0:s.modelType)||"pizza",o=new _t((s==null?void 0:s.modelColor)||"#E85D2A");if(r==="pizza"){const l=new Gt(1.95,1.95,.1,48),u=new Et({color:"#C68B59",roughness:.75}),d=new at(l,u);d.position.y=-.05,d.receiveShadow=!0,t.add(d);const h=new Gt(1.65,1.68,.12,48),f=new Et({color:"#EAB364",roughness:.8}),m=new at(h,f);m.position.y=.06,m.castShadow=!0,m.receiveShadow=!0,t.add(m);const g=new pa(1.56,.14,16,48),v=new Et({color:"#D99145",roughness:.75}),x=new at(g,v);x.rotation.x=Math.PI/2,x.position.y=.12,x.castShadow=!0,t.add(x);const E=new Gt(1.48,1.48,.04,40),w=new Et({color:o,roughness:.4}),S=new at(E,w);S.position.y=.14,t.add(S);const y=new Gt(1.42,1.42,.04,40),L=new Et({color:"#FEF9C3",roughness:.35}),P=new at(y,L);P.position.y=.17,P.receiveShadow=!0,t.add(P)}else if(r==="burger"){const l=new Gt(1.8,1.45,.1,48),u=new Et({color:"#FFFFFF",roughness:.2,metalness:.05}),d=new at(l,u);d.position.y=-.05,d.receiveShadow=!0,t.add(d);const h=new at(new Gt(1,.95,.28,32),new Et({color:"#E09F5A",roughness:.7}));h.position.y=.16,h.castShadow=!0,t.add(h);const f=new at(new Gt(1.12,1.08,.08,24),new Et({color:"#4ADE80",roughness:.55}));f.position.y=.34,f.castShadow=!0,t.add(f);const m=new at(new Gt(1.02,1.02,.26,32),new Et({color:"#5C3317",roughness:.85}));m.position.y=.49,m.castShadow=!0,t.add(m);const g=new at(new ir(1.5,.06,1.5),new Et({color:"#FACC15",roughness:.35}));g.position.y=.64,g.rotation.y=Math.PI/4,t.add(g);const v=new at(new Gt(.92,.92,.08,24),new Et({color:"#EF4444",roughness:.3}));v.position.y=.72,t.add(v);const x=new us(1.02,32,16,0,Math.PI*2,0,Math.PI/2),E=new at(x,new Et({color:"#D98A3C",roughness:.6}));E.position.y=.78,E.scale.y=.75,E.castShadow=!0,t.add(E);const w=new us(.035,8,8);w.scale(1.5,.6,1);const S=new Et({color:"#FEF3C7",roughness:.5});for(let y=0;y<18;y++){const L=Math.acos(1-(y+.5)/22),P=Math.PI*(1+Math.sqrt(5))*y,b=new at(w,S);b.position.set(Math.sin(L)*Math.cos(P)*.98,.78+Math.cos(L)*.75,Math.sin(L)*Math.sin(P)*.98),t.add(b)}}else if(r==="pasta"||r==="bowl"){const l=new at(new Gt(1.55,.95,.75,40),new Et({color:"#FFF8F0",roughness:.25,metalness:.05}));l.position.y=.32,l.castShadow=!0,l.receiveShadow=!0,t.add(l);const u=new at(new Gt(1.38,1.38,.12,36),new Et({color:o,roughness:.35}));if(u.position.y=.52,t.add(u),r==="pasta"){const d=new Et({color:"#FDE047",roughness:.45});for(let h=0;h<10;h++){const f=new at(new pa(.35+h%3*.18,.055,10,24),d);f.rotation.x=Math.PI/2+h%2*.25,f.rotation.y=h*.6,f.position.set(Math.cos(h)*.32,.56+h%3*.03,Math.sin(h)*.32),f.castShadow=!0,t.add(f)}}else{const d=["#22C55E","#F97316","#EF4444","#EAB308","#84CC16"];d.forEach((h,f)=>{const m=f/d.length*Math.PI*2,g=new at(new us(.36,16,12),new Et({color:h,roughness:.5}));g.scale.y=.55,g.position.set(Math.cos(m)*.65,.55,Math.sin(m)*.65),g.castShadow=!0,t.add(g)})}}else if(r==="fries"){const l=new at(new Gt(1.5,1.2,.08,36),new Et({color:"#FFFFFF",roughness:.2}));l.position.y=-.04,t.add(l);const u=new at(new Gt(.85,.65,.9,28),new Et({color:"#1F1A17",roughness:.5}));u.position.y=.45,u.castShadow=!0,t.add(u);const d=new Et({color:"#FBBF24",roughness:.6});for(let h=0;h<24;h++){const f=new at(new ir(.11,1.15,.11),d),m=h/24*Math.PI*2,g=h%3*.22;f.position.set(Math.cos(m)*g,.85+h%2*.1,Math.sin(m)*g),f.rotation.z=Math.cos(m)*.25,f.rotation.x=Math.sin(m)*.25,f.castShadow=!0,t.add(f)}}else if(r==="drink"){const l=new at(new Gt(.75,.58,1.8,32,1,!0),new bT({color:"#FFFFFF",transparent:!0,opacity:.35,roughness:.1,metalness:.1}));l.position.y=.9,t.add(l);const u=new at(new Gt(.68,.54,1.4,32),new Et({color:o,transparent:!0,opacity:.82,roughness:.15}));u.position.y=.72,t.add(u);const d=new Et({color:"#E0F2FE",transparent:!0,opacity:.75,roughness:.1});for(let f=0;f<4;f++){const m=new at(new ir(.28,.28,.28),d);m.position.set(f%2?.2:-.2,1.32,f<2?.18:-.18),m.rotation.set(f,f*.5,.3),t.add(m)}const h=new at(new Gt(.04,.04,2.2,12),new Et({color:"#1F1A17",roughness:.3}));h.position.set(.25,1.2,.1),h.rotation.z=-.22,t.add(h)}else{const l=new at(new Gt(1.4,1.2,.08,36),new Et({color:"#FFFFFF",roughness:.2}));l.position.y=-.04,t.add(l);const u=new at(new Gt(.85,.8,.45,32),new Et({color:"#78350F",roughness:.8}));u.position.y=.25,t.add(u);const d=new at(new Gt(.86,.85,.45,32),new Et({color:"#FFFBEB",roughness:.4}));d.position.y=.7,t.add(d);const h=new at(new Gt(.86,.86,.06,32),new Et({color:"#451A03",roughness:.95}));h.position.y=.95,t.add(h)}return e.forEach((l,u)=>{const d=XT(l,r,u);t.add(d)}),t}function YT({item:s,selectedToppings:e=[],height:t=280}){const r=Ke.useRef(null);return Ke.useEffect(()=>{const o=r.current;if(!o)return;const l=o.clientWidth||360,u=o.clientHeight||t,d=new uT;d.background=new _t("#FFF7ED");const h=new ai(42,l/u,.1,100);h.position.set(0,2.7,3.8);const f=new cT({antialias:!0,alpha:!1});f.setSize(l,u),f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=p0,o.innerHTML="",o.appendChild(f.domElement);const m=new PT("#FFFBEB",.85);d.add(m);const g=new Hg("#FFF7ED",1.4);g.position.set(4,7,4),g.castShadow=!0,g.shadow.mapSize.width=1024,g.shadow.mapSize.height=1024,d.add(g);const v=new Hg("#FDBA74",.55);v.position.set(-4,3,-3),d.add(v);const x=new at(new Jd(4.5,48),new AT({opacity:.14}));x.rotation.x=-Math.PI/2,x.position.y=-.11,x.receiveShadow=!0,d.add(x);const E=qT(s,e);d.add(E);const w=new DT(h,f.domElement);w.enableDamping=!0,w.dampingFactor=.06,w.enablePan=!1,w.minDistance=2.4,w.maxDistance=6.2,w.maxPolarAngle=Math.PI/2.1,w.autoRotate=!0,w.autoRotateSpeed=1.6;let S;const y=()=>{S=requestAnimationFrame(y),w.update(),f.render(d,h)};y();const L=new ResizeObserver(()=>{if(!o)return;const P=o.clientWidth,b=o.clientHeight;P>0&&b>0&&(h.aspect=P/b,h.updateProjectionMatrix(),f.setSize(P,b))});return L.observe(o),()=>{cancelAnimationFrame(S),L.disconnect(),w.dispose(),f.dispose()}},[s,e,t]),M.jsxs("div",{className:"relative w-full overflow-hidden rounded-2xl border border-orange-100 bg-orange-50/70",children:[M.jsx("div",{ref:r,className:"h-[210px] w-full touch-none cursor-grab active:cursor-grabbing sm:h-[270px]"}),M.jsxs("div",{className:"pointer-events-none absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-2 text-[10px] font-medium text-amber-900/80 sm:bottom-2.5 sm:left-3 sm:right-3 sm:text-[11px]",children:[M.jsx("span",{className:"truncate rounded-full bg-white/85 px-2.5 py-1 shadow-sm backdrop-blur",children:"Drag to rotate 360° • Pinch/Scroll to zoom"}),M.jsxs("span",{className:"shrink-0 rounded-full bg-white/85 px-2.5 py-1 shadow-sm backdrop-blur",children:["3D (",e.length," toppings)"]})]})]})}const $T=["All","Wood-Fired Pizza","Gourmet Burgers","Artisanal Pasta","Fresh Bowls","Sides & Starters","Craft Drinks & Desserts"],Xg=[{key:"pending",label:"Order Sent",desc:"Waiting for reception approval"},{key:"approved",label:"Approved",desc:"Sent to cooking department"},{key:"baking",label:"Baking Food",desc:"Chef is preparing your dish"},{key:"delivered",label:"Delivered",desc:"Served fresh at your table"}],KT=["Delicious Food!","Loved 3D Menu","Fast Service","Great Toppings","Warm Ambience","Worth Every Rupee"];function ZT({restaurantName:s,tagline:e,menu:t,toppings:r,tables:o,tableNumber:l,onSelectTable:u,tableOrders:d,onPlaceOrder:h,onPayBill:f,onSubmitReview:m}){var ue,me;const[g,v]=Ke.useState("All"),[x,E]=Ke.useState(!1),[w,S]=Ke.useState(""),[y,L]=Ke.useState(null),[P,b]=Ke.useState(""),[X,z]=Ke.useState([]),[O,H]=Ke.useState(""),[N,C]=Ke.useState(1),[B,re]=Ke.useState([]),[J,le]=Ke.useState(!1),[he,ce]=Ke.useState(""),[de,F]=Ke.useState(!1),[Q,K]=Ke.useState(!1),[I,ee]=Ke.useState("upi"),[be,ie]=Ke.useState(30),[pe,we]=Ke.useState(!1),[Se,Re]=Ke.useState(!1),[Ue,Je]=Ke.useState(null),[Nt,gt]=Ke.useState(5),[It,Y]=Ke.useState(5),[mn,mt]=Ke.useState(5),[dt,Ze]=Ke.useState(["Delicious Food!","Loved 3D Menu"]),[bt,Ye]=Ke.useState(""),[D,A]=Ke.useState(!1),ne=Ke.useMemo(()=>t.filter(k=>{if(g!=="All"&&k.category!==g||x&&!k.isVeg)return!1;if(w.trim()){const ve=w.toLowerCase();return k.name.toLowerCase().includes(ve)||k.description.toLowerCase().includes(ve)}return!0}),[t,g,x,w]),ge=k=>{var ve,Oe;L(k),b(((Oe=(ve=k.sizes)==null?void 0:ve[0])==null?void 0:Oe.name)||"Regular"),z(k.defaultToppings||[]),H(""),C(1)},_e=k=>{z(ve=>ve.includes(k)?ve.filter(Oe=>Oe!==k):[...ve,k])},fe=Ke.useMemo(()=>r.filter(k=>X.includes(k.id)),[r,X]),ze=Ke.useMemo(()=>{var Oe,lt;if(!y)return 0;const k=((Oe=y.sizes)==null?void 0:Oe.find(Bt=>Bt.name===P))||((lt=y.sizes)==null?void 0:lt[0]),ve=fe.reduce((Bt,xt)=>Bt+xt.price,0);return y.price+((k==null?void 0:k.priceDelta)||0)+ve},[y,P,fe]),Pe=()=>{y&&(re(k=>[...k,{cartId:`${y.id}-${Date.now()}`,itemId:y.id,name:y.name,isVeg:y.isVeg,size:P,toppingIds:X,toppings:fe,notes:O,quantity:N,unitPrice:ze,totalPrice:ze*N}]),L(null),le(!0))},De=(k,ve)=>{re(Oe=>Oe.map(lt=>lt.cartId===k?{...lt,quantity:lt.quantity+ve,totalPrice:(lt.quantity+ve)*lt.unitPrice}:lt).filter(lt=>lt.quantity>0))},ct=B.reduce((k,ve)=>k+ve.totalPrice,0),Me=Math.round(ct*.05),ke=ct+Me,Qe=B.reduce((k,ve)=>k+ve.quantity,0),nt=async()=>{if(!(!l||B.length===0)){F(!0);try{await h({tableNumber:l,customerName:he,items:B.map(k=>({itemId:k.itemId,size:k.size,toppingIds:k.toppingIds,notes:k.notes,quantity:k.quantity}))}),re([]),le(!1)}finally{F(!1)}}},Fe=d.filter(k=>k.status!=="rejected"),ut=Fe.filter(k=>k.paymentStatus==="unpaid"),it=ut.reduce((k,ve)=>k+ve.total,0),Ct=ut.some(k=>k.status==="delivered"),j=async()=>{var k,ve;we(!0);try{const Oe=await f({tableNumber:l,paymentMethod:I,tip:be});K(!1),Je(((ve=(k=Oe==null?void 0:Oe.orders)==null?void 0:k[0])==null?void 0:ve.id)||null),A(!1),Re(!0)}finally{we(!1)}},Ne=async k=>{k.preventDefault(),await m({tableNumber:l,orderId:Ue,customerName:he,stars:Nt,foodStars:It,serviceStars:mn,tags:dt,comment:bt}),A(!0),setTimeout(()=>{Re(!1),Ye("")},1600)};return M.jsxs("div",{className:"mx-auto max-w-7xl px-4 pb-28 pt-5 sm:px-6",children:[M.jsx("div",{className:"mb-6 overflow-hidden rounded-3xl border border-orange-100 bg-gradient-to-br from-white via-[#FFF7ED] to-[#FEF3C7]/60 p-5 shadow-sm sm:p-7",children:M.jsxs("div",{className:"flex flex-col justify-between gap-5 lg:flex-row lg:items-center",children:[M.jsxs("div",{children:[M.jsxs("div",{className:"mb-2 inline-flex items-center gap-2 rounded-full bg-orange-100/90 px-3 py-1 text-xs font-bold text-[#C2410C]",children:[M.jsx(d0,{className:"h-3.5 w-3.5"}),M.jsx("span",{children:"QR & NFC Smart Table Ordering"}),M.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-500"}),M.jsx("span",{className:"text-emerald-700",children:"Live"})]}),M.jsx("h1",{className:"font-display text-3xl font-bold tracking-tight text-[#1F1A17] sm:text-4xl",children:s}),M.jsxs("p",{className:"mt-1 text-sm text-[#6B5E54] sm:text-base",children:[e," — Customize toppings & inspect every dish in interactive 3D before ordering."]})]}),M.jsxs("div",{className:"flex w-full items-center gap-3 rounded-2xl border border-orange-200/80 bg-white/90 p-3.5 shadow-sm backdrop-blur lg:w-auto",children:[M.jsx("div",{className:"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E85D2A] text-white shadow-sm",children:M.jsx(sy,{className:"h-5 w-5"})}),M.jsxs("div",{className:"min-w-0 flex-1",children:[M.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wider text-[#8C7B6E]",children:"Detected Table"}),M.jsx("select",{value:l,onChange:k=>u(Number(k.target.value)),className:"mt-0.5 w-full cursor-pointer bg-transparent text-base font-extrabold text-[#1F1A17] focus:outline-none",children:o.map(k=>M.jsxs("option",{value:k.number,children:[k.label," (Table #",k.number,")"]},k.id))})]})]})]})}),Fe.length>0&&M.jsxs("div",{className:"mb-7 rounded-3xl border border-emerald-200/80 bg-white p-5 shadow-sm",children:[M.jsxs("div",{className:"mb-4 flex flex-wrap items-center justify-between gap-3",children:[M.jsxs("div",{children:[M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsx("span",{className:"inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500"}),M.jsxs("h2",{className:"text-lg font-extrabold text-[#1F1A17]",children:["Table ",l," — Live Order Tracker"]})]}),M.jsx("p",{className:"text-xs text-[#6B5E54]",children:"Updates automatically in real-time from Reception & Kitchen"})]}),it>0?M.jsxs("button",{onClick:()=>K(!0),className:`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-sm transition ${Ct?"bg-emerald-600 hover:bg-emerald-700":"bg-[#E85D2A] hover:bg-[#D44D1C]"}`,children:[M.jsx(Gh,{className:"h-4 w-4"}),"Pay Bill Online (₹",it,")"]}):M.jsxs("button",{onClick:()=>{A(!1),Re(!0)},className:"inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-amber-600",children:[M.jsx(ua,{className:"h-4 w-4 fill-white"}),"Rate Your Meal"]})]}),M.jsx("div",{className:"grid gap-4 md:grid-cols-2",children:Fe.slice(0,4).map(k=>{const ve=Xg.findIndex(Oe=>Oe.key===k.status);return M.jsxs("div",{className:"rounded-2xl border border-orange-100 bg-[#FFFBF5] p-4",children:[M.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsx("span",{className:"rounded-lg bg-orange-100 px-2.5 py-1 text-xs font-extrabold text-[#C2410C]",children:k.id}),M.jsxs("span",{className:"text-xs font-medium text-[#6B5E54]",children:[k.items.reduce((Oe,lt)=>Oe+lt.quantity,0)," items • ₹",k.total]})]}),M.jsx("span",{className:`rounded-full px-2.5 py-0.5 text-xs font-bold ${k.paymentStatus==="paid"?"bg-emerald-100 text-emerald-700":"bg-amber-100 text-amber-800"}`,children:k.paymentStatus==="paid"?"Paid ✓":"Unpaid"})]}),M.jsx("div",{className:"grid grid-cols-4 gap-1.5",children:Xg.map((Oe,lt)=>{const Bt=lt<=ve,xt=lt===ve;return M.jsxs("div",{className:"flex flex-col",children:[M.jsx("div",{className:`h-2 w-full rounded-full transition-all ${Bt?k.status==="delivered"?"bg-emerald-500":"bg-[#E85D2A]":"bg-orange-100"}`}),M.jsx("span",{className:`mt-1.5 text-[11px] font-bold leading-tight ${xt?k.status==="delivered"?"text-emerald-700":"text-[#E85D2A]":Bt?"text-[#1F1A17]":"text-[#A89A8E]"}`,children:Oe.label})]},Oe.key)})}),M.jsxs("div",{className:"mt-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold shadow-sm",children:[k.status==="baking"&&M.jsxs(M.Fragment,{children:[M.jsx(ca,{className:"h-4 w-4 animate-bounce text-orange-500"}),M.jsx("span",{className:"text-orange-700",children:"Baking Food — Our chef is freshly preparing your order!"})]}),k.status==="delivered"&&M.jsxs(M.Fragment,{children:[M.jsx(Vd,{className:"h-4 w-4 text-emerald-600"}),M.jsx("span",{className:"text-emerald-700",children:"Delivered — Enjoy your meal! Pay online whenever you’re ready."})]}),k.status==="approved"&&M.jsxs(M.Fragment,{children:[M.jsx(dc,{className:"h-4 w-4 text-amber-600"}),M.jsx("span",{className:"text-amber-800",children:"Approved by Reception — Queued in the kitchen."})]}),k.status==="pending"&&M.jsxs(M.Fragment,{children:[M.jsx(Hh,{className:"h-4 w-4 text-orange-500"}),M.jsx("span",{className:"text-[#6B5E54]",children:"Order received — Reception bell is ringing for approval."})]})]})]},k.id)})})]}),M.jsxs("div",{className:"mb-6 space-y-4",children:[M.jsxs("div",{className:"flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",children:[M.jsxs("div",{className:"relative flex-1 sm:max-w-md",children:[M.jsx(ey,{className:"absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9C8B7E]"}),M.jsx("input",{type:"text",value:w,onChange:k=>S(k.target.value),placeholder:"Search wood-fired pizza, truffle pasta, burgers...",className:"w-full rounded-2xl border border-orange-200/80 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1F1A17] placeholder-[#9C8B7E] shadow-sm focus:border-[#E85D2A] focus:outline-none"})]}),M.jsxs("button",{onClick:()=>E(k=>!k),className:`inline-flex items-center gap-2 self-start rounded-2xl border px-4 py-2.5 text-xs font-bold transition ${x?"border-emerald-500 bg-emerald-50 text-emerald-700":"border-orange-200/80 bg-white text-[#6B5E54] hover:border-orange-300"}`,children:[M.jsx("span",{className:`h-2.5 w-2.5 rounded-full ${x?"bg-emerald-500":"bg-emerald-400/60"}`}),"Pure Veg Only"]})]}),M.jsx("div",{className:"no-scrollbar flex gap-2 overflow-x-auto pb-1",children:$T.map(k=>M.jsx("button",{onClick:()=>v(k),className:`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${g===k?"bg-[#E85D2A] text-white shadow-sm":"border border-orange-100 bg-white text-[#6B5E54] hover:bg-orange-50"}`,children:k},k))})]}),M.jsx("div",{className:"grid gap-5 sm:grid-cols-2 lg:grid-cols-3",children:ne.map(k=>M.jsxs("div",{onClick:()=>ge(k),className:"group cursor-pointer overflow-hidden rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md",children:[M.jsxs("div",{className:"mb-3 flex items-start justify-between gap-2",children:[M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsx("span",{className:`flex h-4 w-4 items-center justify-center rounded border ${k.isVeg?"border-emerald-600":"border-red-600"}`,children:M.jsx("span",{className:`h-2 w-2 rounded-full ${k.isVeg?"bg-emerald-600":"bg-red-600"}`})}),M.jsx("span",{className:"text-[11px] font-bold uppercase tracking-wider text-[#8C7B6E]",children:k.category})]}),k.popular&&M.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800",children:[M.jsx(iy,{className:"h-3 w-3"})," Popular"]})]}),M.jsx("h3",{className:"text-lg font-extrabold text-[#1F1A17] group-hover:text-[#E85D2A]",children:k.name}),M.jsx("p",{className:"mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6B5E54]",children:k.description}),M.jsxs("div",{className:"mt-4 flex items-center gap-3 text-xs font-medium text-[#8C7B6E]",children:[M.jsxs("span",{className:"inline-flex items-center gap-1",children:[M.jsx(ua,{className:"h-3.5 w-3.5 fill-amber-400 text-amber-400"}),M.jsx("strong",{className:"text-[#1F1A17]",children:k.rating})]}),M.jsx("span",{children:"•"}),M.jsxs("span",{className:"inline-flex items-center gap-1",children:[M.jsx(Hh,{className:"h-3.5 w-3.5"}),k.prepTime]}),M.jsx("span",{children:"•"}),M.jsx("span",{children:k.calories})]}),M.jsxs("div",{className:"mt-5 flex items-center justify-between border-t border-orange-50 pt-4",children:[M.jsxs("div",{children:[M.jsx("span",{className:"text-xs text-[#8C7B6E]",children:"Starts at"}),M.jsxs("div",{className:"text-xl font-extrabold text-[#1F1A17]",children:["₹",k.price]})]}),M.jsxs("button",{type:"button",className:"inline-flex items-center gap-1.5 rounded-2xl bg-orange-50 px-4 py-2.5 text-xs font-extrabold text-[#E85D2A] transition group-hover:bg-[#E85D2A] group-hover:text-white",children:[M.jsx(Yx,{className:"h-4 w-4"}),"View 3D & Add"]})]})]},k.id))}),Qe>0&&M.jsx("div",{className:"fixed bottom-5 left-1/2 z-30 w-[92%] max-w-xl -translate-x-1/2",children:M.jsxs("button",{onClick:()=>le(!0),className:"flex w-full items-center justify-between rounded-2xl bg-[#1F1A17] px-5 py-3.5 text-white shadow-xl transition hover:bg-[#332B26]",children:[M.jsxs("div",{className:"flex items-center gap-3",children:[M.jsx("div",{className:"flex h-9 w-9 items-center justify-center rounded-xl bg-[#E85D2A] font-extrabold",children:Qe}),M.jsxs("div",{className:"text-left",children:[M.jsxs("div",{className:"text-sm font-bold",children:["Table ",l," Order"]}),M.jsx("div",{className:"text-xs text-orange-200",children:"Tap to review & send to kitchen"})]})]}),M.jsxs("div",{className:"flex items-center gap-2 text-base font-extrabold",children:[M.jsxs("span",{children:["₹",ke]}),M.jsx(ty,{className:"h-5 w-5 text-[#FDBA74]"})]})]})}),y&&M.jsx("div",{className:"fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-sm sm:items-center sm:p-5",children:M.jsxs("div",{className:"flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-[#FFFBF5] shadow-2xl sm:max-h-[92vh] sm:rounded-3xl",children:[M.jsxs("div",{className:"flex-1 overflow-y-auto p-4 sm:p-6",children:[M.jsxs("div",{className:"mb-3 flex items-start justify-between gap-3 sm:mb-4",children:[M.jsxs("div",{className:"min-w-0",children:[M.jsxs("span",{className:"text-[11px] font-bold uppercase tracking-wider text-[#E85D2A] sm:text-xs",children:[y.category," • Interactive 3D"]}),M.jsx("h2",{className:"font-display text-xl font-bold text-[#1F1A17] sm:text-2xl",children:y.name})]}),M.jsx("button",{onClick:()=>L(null),className:"shrink-0 rounded-full bg-orange-100 p-2 text-[#6B5E54] hover:bg-orange-200",children:M.jsx(oa,{className:"h-5 w-5"})})]}),M.jsx(YT,{item:y,selectedToppings:fe}),M.jsx("p",{className:"mt-3 text-xs leading-relaxed text-[#6B5E54] sm:mt-4 sm:text-sm",children:y.description}),((ue=y.sizes)==null?void 0:ue.length)>0&&M.jsxs("div",{className:"mt-4 sm:mt-5",children:[M.jsx("h4",{className:"mb-2 text-xs font-extrabold uppercase tracking-wider text-[#8C7B6E]",children:"Choose Portion Size"}),M.jsx("div",{className:"grid grid-cols-2 gap-2 sm:grid-cols-3",children:y.sizes.map(k=>M.jsxs("button",{onClick:()=>b(k.name),className:`rounded-2xl border p-2.5 text-left text-xs font-bold transition sm:p-3 ${P===k.name?"border-[#E85D2A] bg-orange-50 text-[#C2410C]":"border-orange-100 bg-white text-[#1F1A17] hover:border-orange-200"}`,children:[M.jsx("div",{className:"truncate",children:k.name}),M.jsx("div",{className:"mt-0.5 text-[11px] font-semibold text-[#8C7B6E]",children:k.priceDelta===0?"Base price":`+₹${k.priceDelta}`})]},k.name))})]}),((me=y.availableToppings)==null?void 0:me.length)>0&&M.jsxs("div",{className:"mt-4 sm:mt-5",children:[M.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[M.jsx("h4",{className:"text-xs font-extrabold uppercase tracking-wider text-[#8C7B6E]",children:"Toppings & Garnish (Updates 3D)"}),M.jsxs("span",{className:"text-xs font-semibold text-[#E85D2A]",children:[X.length," selected"]})]}),M.jsx("div",{className:"grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3",children:r.filter(k=>y.availableToppings.includes(k.id)).map(k=>{const ve=X.includes(k.id);return M.jsxs("button",{type:"button",onClick:()=>_e(k.id),className:`flex min-w-0 items-center justify-between rounded-2xl border px-3 py-2.5 text-left text-xs font-bold transition ${ve?"border-[#E85D2A] bg-orange-50 text-[#C2410C]":"border-orange-100 bg-white text-[#1F1A17] hover:border-orange-200"}`,children:[M.jsxs("span",{className:"flex min-w-0 items-center gap-2",children:[M.jsx("span",{className:"h-3 w-3 shrink-0 rounded-full border border-black/10",style:{backgroundColor:k.color}}),M.jsx("span",{className:"truncate",children:k.name})]}),M.jsxs("span",{className:"ml-2 shrink-0 text-[11px] text-[#6B5E54]",children:["+₹",k.price]})]},k.id)})})]}),M.jsx("div",{className:"mt-4 sm:mt-5",children:M.jsx("input",{type:"text",value:O,onChange:k=>H(k.target.value),placeholder:"Special cooking note (e.g., extra crispy, less spicy)...",className:"w-full rounded-2xl border border-orange-200 bg-white px-4 py-2.5 text-sm text-[#1F1A17] placeholder-[#9C8B7E] focus:border-[#E85D2A] focus:outline-none"})})]}),M.jsxs("div",{className:"flex items-center justify-between gap-3 border-t border-orange-100 bg-white px-4 py-3 sm:px-6 sm:py-4",children:[M.jsxs("div",{className:"flex shrink-0 items-center gap-2 rounded-2xl border border-orange-200 bg-[#FFFBF5] px-2.5 py-1.5 sm:gap-3 sm:px-3",children:[M.jsx("button",{onClick:()=>C(k=>Math.max(1,k-1)),className:"rounded-lg p-1 text-[#6B5E54] hover:bg-orange-50",children:M.jsx(Bm,{className:"h-4 w-4"})}),M.jsx("span",{className:"w-5 text-center text-sm font-extrabold",children:N}),M.jsx("button",{onClick:()=>C(k=>k+1),className:"rounded-lg p-1 text-[#6B5E54] hover:bg-orange-50",children:M.jsx(jh,{className:"h-4 w-4"})})]}),M.jsxs("button",{onClick:Pe,className:"flex-1 truncate rounded-2xl bg-[#E85D2A] px-4 py-3 text-xs font-extrabold text-white shadow-md transition hover:bg-[#D44D1C] sm:px-6 sm:py-3.5 sm:text-sm",children:["Add to Order — ₹",ze*N]})]})]})}),J&&M.jsx("div",{className:"fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm",children:M.jsxs("div",{className:"flex h-full w-full max-w-md flex-col bg-[#FFFBF5] p-5 shadow-2xl",children:[M.jsxs("div",{className:"flex items-center justify-between border-b border-orange-100 pb-4",children:[M.jsxs("div",{children:[M.jsxs("h2",{className:"text-xl font-extrabold text-[#1F1A17]",children:["Table ",l," Cart"]}),M.jsx("p",{className:"text-xs text-[#6B5E54]",children:"Review items before sending to Reception"})]}),M.jsx("button",{onClick:()=>le(!1),className:"rounded-full bg-orange-100 p-2 text-[#6B5E54]",children:M.jsx(oa,{className:"h-5 w-5"})})]}),M.jsx("div",{className:"flex-1 space-y-3 overflow-y-auto py-4",children:B.map(k=>M.jsxs("div",{className:"rounded-2xl border border-orange-100 bg-white p-3.5",children:[M.jsxs("div",{className:"flex items-start justify-between gap-2",children:[M.jsxs("div",{children:[M.jsx("div",{className:"text-sm font-extrabold text-[#1F1A17]",children:k.name}),M.jsx("div",{className:"text-xs text-[#8C7B6E]",children:k.size}),k.toppings.length>0&&M.jsx("div",{className:"mt-1 flex flex-wrap gap-1",children:k.toppings.map(ve=>M.jsxs("span",{className:"rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#C2410C]",children:["+",ve.name]},ve.id))}),k.notes&&M.jsxs("div",{className:"mt-1 text-[11px] italic text-[#6B5E54]",children:["“",k.notes,"”"]})]}),M.jsxs("div",{className:"text-sm font-extrabold text-[#1F1A17]",children:["₹",k.totalPrice]})]}),M.jsxs("div",{className:"mt-2.5 flex items-center justify-end gap-2",children:[M.jsx("button",{onClick:()=>De(k.cartId,-1),className:"rounded-lg border border-orange-200 p-1 text-[#6B5E54]",children:M.jsx(Bm,{className:"h-3.5 w-3.5"})}),M.jsx("span",{className:"w-5 text-center text-xs font-bold",children:k.quantity}),M.jsx("button",{onClick:()=>De(k.cartId,1),className:"rounded-lg border border-orange-200 p-1 text-[#6B5E54]",children:M.jsx(jh,{className:"h-3.5 w-3.5"})})]})]},k.cartId))}),M.jsxs("div",{className:"space-y-3 border-t border-orange-100 pt-4",children:[M.jsx("input",{type:"text",value:he,onChange:k=>ce(k.target.value),placeholder:"Your Name (optional)",className:"w-full rounded-xl border border-orange-200 bg-white px-3.5 py-2 text-sm focus:border-[#E85D2A] focus:outline-none"}),M.jsxs("div",{className:"space-y-1 text-xs text-[#6B5E54]",children:[M.jsxs("div",{className:"flex justify-between",children:[M.jsx("span",{children:"Subtotal"}),M.jsxs("span",{children:["₹",ct]})]}),M.jsxs("div",{className:"flex justify-between",children:[M.jsx("span",{children:"GST (5%)"}),M.jsxs("span",{children:["₹",Me]})]}),M.jsxs("div",{className:"flex justify-between text-base font-extrabold text-[#1F1A17]",children:[M.jsx("span",{children:"Total"}),M.jsxs("span",{children:["₹",ke]})]})]}),M.jsx("button",{disabled:de||B.length===0,onClick:nt,className:"w-full rounded-2xl bg-[#E85D2A] py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#D44D1C] disabled:opacity-50",children:de?"Sending Order...":`Place Order • Table ${l}`})]})]})}),Q&&M.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm",children:M.jsxs("div",{className:"w-full max-w-md rounded-3xl bg-[#FFFBF5] p-6 shadow-2xl",children:[M.jsxs("div",{className:"mb-4 flex items-center justify-between",children:[M.jsxs("h2",{className:"font-display text-2xl font-bold text-[#1F1A17]",children:["Pay Table ",l," Bill"]}),M.jsx("button",{onClick:()=>K(!1),className:"rounded-full bg-orange-100 p-2 text-[#6B5E54]",children:M.jsx(oa,{className:"h-4 w-4"})})]}),M.jsxs("div",{className:"rounded-2xl border border-orange-100 bg-white p-4 text-sm",children:[M.jsxs("div",{className:"flex justify-between text-[#6B5E54]",children:[M.jsxs("span",{children:[ut.length," Order(s) Total"]}),M.jsxs("span",{className:"font-bold text-[#1F1A17]",children:["₹",it]})]}),M.jsxs("div",{className:"mt-3",children:[M.jsx("div",{className:"mb-1.5 text-xs font-bold text-[#8C7B6E]",children:"Add Staff Tip"}),M.jsx("div",{className:"grid grid-cols-4 gap-2",children:[0,30,50,100].map(k=>M.jsx("button",{onClick:()=>ie(k),className:`rounded-xl border py-1.5 text-xs font-bold ${be===k?"border-[#E85D2A] bg-orange-50 text-[#E85D2A]":"border-orange-100 bg-[#FFFBF5] text-[#6B5E54]"}`,children:k===0?"No Tip":`₹${k}`},k))})]}),M.jsxs("div",{className:"mt-4 flex justify-between border-t border-orange-100 pt-3 text-base font-extrabold text-[#1F1A17]",children:[M.jsx("span",{children:"Grand Total"}),M.jsxs("span",{children:["₹",it+be]})]})]}),M.jsxs("div",{className:"mt-4 space-y-2",children:[M.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#8C7B6E]",children:"Payment Method"}),[{id:"upi",label:"UPI / GPay / PhonePe",icon:ny},{id:"card",label:"Credit / Debit Card",icon:Gh},{id:"wallet",label:"Digital Wallet",icon:ly}].map(k=>{const ve=k.icon;return M.jsxs("button",{onClick:()=>ee(k.id),className:`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-bold transition ${I===k.id?"border-emerald-500 bg-emerald-50 text-emerald-800":"border-orange-100 bg-white text-[#1F1A17]"}`,children:[M.jsx(ve,{className:"h-4 w-4"}),M.jsx("span",{children:k.label})]},k.id)})]}),M.jsx("button",{disabled:pe,onClick:j,className:"mt-5 w-full rounded-2xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-emerald-700",children:pe?"Processing Payment...":`Pay ₹${it+be} Securely`})]})}),Se&&M.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm",children:M.jsx("div",{className:"w-full max-w-md rounded-3xl bg-[#FFFBF5] p-6 shadow-2xl",children:D?M.jsxs("div",{className:"py-8 text-center",children:[M.jsx("div",{className:"mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600",children:M.jsx(Zx,{className:"h-7 w-7 fill-emerald-600"})}),M.jsx("h3",{className:"font-display text-2xl font-bold text-[#1F1A17]",children:"Thank You for Dining!"}),M.jsx("p",{className:"mt-1 text-sm text-[#6B5E54]",children:"Your rating has been shared with our team."})]}):M.jsxs("form",{onSubmit:Ne,children:[M.jsxs("div",{className:"mb-4 flex items-center justify-between",children:[M.jsxs("div",{children:[M.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-emerald-600",children:"Payment Successful ✓"}),M.jsx("h2",{className:"font-display text-2xl font-bold text-[#1F1A17]",children:"Rate Your Experience"})]}),M.jsx("button",{type:"button",onClick:()=>Re(!1),className:"rounded-full bg-orange-100 p-2 text-[#6B5E54]",children:M.jsx(oa,{className:"h-4 w-4"})})]}),M.jsxs("div",{className:"rounded-2xl border border-orange-100 bg-white p-4 text-center",children:[M.jsx("div",{className:"text-xs font-bold text-[#8C7B6E]",children:"Overall Experience"}),M.jsx("div",{className:"mt-2 flex justify-center gap-2",children:[1,2,3,4,5].map(k=>M.jsx("button",{type:"button",onClick:()=>{gt(k),Y(k),mt(k)},className:"transition hover:scale-110",children:M.jsx(ua,{className:`h-8 w-8 ${k<=Nt?"fill-amber-400 text-amber-400":"text-orange-200"}`})},k))})]}),M.jsx("div",{className:"mt-4 flex flex-wrap gap-2",children:KT.map(k=>{const ve=dt.includes(k);return M.jsx("button",{type:"button",onClick:()=>Ze(Oe=>Oe.includes(k)?Oe.filter(lt=>lt!==k):[...Oe,k]),className:`rounded-full px-3 py-1.5 text-xs font-bold transition ${ve?"bg-[#E85D2A] text-white":"border border-orange-100 bg-white text-[#6B5E54]"}`,children:k},k)})}),M.jsx("textarea",{rows:3,value:bt,onChange:k=>Ye(k.target.value),placeholder:"Share what you loved about the food or 3D menu...",className:"mt-4 w-full rounded-2xl border border-orange-200 bg-white p-3 text-sm focus:border-[#E85D2A] focus:outline-none"}),M.jsx("button",{type:"submit",className:"mt-4 w-full rounded-2xl bg-[#E85D2A] py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#D44D1C]",children:"Submit Rating"})]})})})]})}let eo=null;function J0(){if(!eo){const s=window.AudioContext||window.webkitAudioContext;s&&(eo=new s)}return eo&&eo.state==="suspended"&&eo.resume().catch(()=>{}),eo}function Ld(){const s=J0();if(!s)return;const e=s.currentTime;[{freq:880,start:0,dur:.18},{freq:1174.66,start:.16,dur:.24},{freq:880,start:.48,dur:.18},{freq:1318.51,start:.64,dur:.35}].forEach(({freq:r,start:o,dur:l})=>{const u=s.createOscillator(),d=s.createGain();u.type="triangle",u.frequency.setValueAtTime(r,e+o),d.gain.setValueAtTime(.001,e+o),d.gain.exponentialRampToValueAtTime(.35,e+o+.02),d.gain.exponentialRampToValueAtTime(.001,e+o+l),u.connect(d),d.connect(s.destination),u.start(e+o),u.stop(e+o+l+.02)})}function QT(){const s=J0();if(!s)return;const e=s.currentTime,t=s.createOscillator(),r=s.createGain();t.type="sine",t.frequency.setValueAtTime(1046.5,e),r.gain.setValueAtTime(.001,e),r.gain.exponentialRampToValueAtTime(.28,e+.02),r.gain.exponentialRampToValueAtTime(.001,e+.45),t.connect(r),r.connect(s.destination),t.start(e),t.stop(e+.5)}function JT({orders:s,reviews:e,soundEnabled:t,onToggleSound:r,onUpdateStatus:o}){const l=s.filter(v=>v.status==="pending"),u=s.filter(v=>["approved","baking"].includes(v.status)),d=s.filter(v=>v.status==="delivered"),[h,f]=Ke.useState(!1);Ke.useEffect(()=>{if(l.length===0){f(!1);return}if(f(!0),!t)return;const v=setInterval(()=>{Ld()},4500);return()=>clearInterval(v)},[l.length,t]);const m=s.filter(v=>v.paymentStatus==="paid").reduce((v,x)=>v+x.total+(x.tip||0),0),g=e.length>0?(e.reduce((v,x)=>v+x.stars,0)/e.length).toFixed(1):"5.0";return M.jsxs("div",{className:"mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6",children:[M.jsxs("div",{className:"mb-6 flex flex-wrap items-center justify-between gap-4",children:[M.jsxs("div",{children:[M.jsx("h1",{className:"font-display text-3xl font-bold text-[#1F1A17]",children:"Reception Command Desk"}),M.jsx("p",{className:"text-sm text-[#6B5E54]",children:"Live table order alerts, approval queue, billing status & guest ratings."})]}),M.jsxs("div",{className:"flex w-full items-center gap-2.5 sm:w-auto",children:[M.jsx("button",{onClick:()=>Ld(),className:"flex-1 rounded-xl border border-orange-200 bg-white px-3.5 py-2 text-xs font-bold text-[#1F1A17] shadow-sm hover:bg-orange-50 sm:flex-none",children:"Test Bell"}),M.jsxs("button",{onClick:r,className:`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold shadow-sm transition sm:flex-none ${t?"bg-emerald-600 text-white hover:bg-emerald-700":"bg-red-100 text-red-700 hover:bg-red-200"}`,children:[t?M.jsx(oy,{className:"h-4 w-4"}):M.jsx(ay,{className:"h-4 w-4"}),t?"Alarm ON":"Muted"]})]})]}),M.jsxs("div",{className:"mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4",children:[M.jsxs("div",{className:"rounded-2xl border border-orange-100 bg-white p-4 shadow-sm",children:[M.jsx("div",{className:"text-xs font-bold text-[#8C7B6E]",children:"Pending Approval"}),M.jsx("div",{className:"mt-1 text-2xl font-extrabold text-[#E85D2A]",children:l.length})]}),M.jsxs("div",{className:"rounded-2xl border border-orange-100 bg-white p-4 shadow-sm",children:[M.jsx("div",{className:"text-xs font-bold text-[#8C7B6E]",children:"In Kitchen"}),M.jsx("div",{className:"mt-1 text-2xl font-extrabold text-amber-600",children:u.length})]}),M.jsxs("div",{className:"rounded-2xl border border-orange-100 bg-white p-4 shadow-sm",children:[M.jsx("div",{className:"text-xs font-bold text-[#8C7B6E]",children:"Paid Revenue"}),M.jsxs("div",{className:"mt-1 text-2xl font-extrabold text-emerald-600",children:["₹",m]})]}),M.jsxs("div",{className:"rounded-2xl border border-orange-100 bg-white p-4 shadow-sm",children:[M.jsx("div",{className:"text-xs font-bold text-[#8C7B6E]",children:"Guest Rating"}),M.jsxs("div",{className:"mt-1 flex items-center gap-1.5 text-2xl font-extrabold text-[#1F1A17]",children:[M.jsx("span",{children:g}),M.jsx(ua,{className:"h-5 w-5 fill-amber-400 text-amber-400"}),M.jsxs("span",{className:"text-xs font-semibold text-[#8C7B6E]",children:["(",e.length,")"]})]})]})]}),l.length>0&&M.jsxs("div",{className:`mb-8 rounded-3xl border-2 border-[#E85D2A] bg-gradient-to-r from-orange-50 to-amber-50 p-5 shadow-lg ${h?"animate-alarm-ring":""}`,children:[M.jsxs("div",{className:"mb-4 flex items-center gap-3",children:[M.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E85D2A] text-white",children:M.jsx(u0,{className:"h-6 w-6 animate-bounce"})}),M.jsxs("div",{children:[M.jsxs("h2",{className:"text-lg font-extrabold text-[#C2410C]",children:["Incoming Table Order Alarm (",l.length,")"]}),M.jsx("p",{className:"text-xs font-medium text-[#7C2D12]",children:"Approve order to immediately send it to the Cooking Department."})]})]}),M.jsx("div",{className:"grid gap-4 md:grid-cols-2",children:l.map(v=>M.jsxs("div",{className:"rounded-2xl border border-orange-200 bg-white p-4 shadow-sm",children:[M.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsxs("span",{className:"rounded-xl bg-[#E85D2A] px-3 py-1 text-sm font-extrabold text-white",children:["Table ",v.tableNumber]}),M.jsx("span",{className:"text-xs font-bold text-[#6B5E54]",children:v.id})]}),M.jsxs("span",{className:"text-base font-extrabold text-[#1F1A17]",children:["₹",v.total]})]}),M.jsx("ul",{className:"mb-4 space-y-2 text-sm",children:v.items.map((x,E)=>{var w;return M.jsxs("li",{className:"rounded-xl bg-[#FFFBF5] px-3 py-2",children:[M.jsxs("div",{className:"flex justify-between font-bold text-[#1F1A17]",children:[M.jsxs("span",{children:[x.quantity,"× ",x.name," (",x.size,")"]}),M.jsxs("span",{children:["₹",x.totalPrice]})]}),((w=x.toppings)==null?void 0:w.length)>0&&M.jsxs("div",{className:"mt-1 text-xs text-[#C2410C]",children:["Toppings: ",x.toppings.map(S=>S.name).join(", ")]}),x.notes&&M.jsxs("div",{className:"mt-0.5 text-xs italic text-[#6B5E54]",children:["Note: ",x.notes]})]},E)})}),M.jsxs("div",{className:"flex gap-2",children:[M.jsxs("button",{onClick:()=>o(v.id,"approved"),className:"flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-700",children:[M.jsx(h0,{className:"h-4 w-4"}),"Approve & Send to Kitchen"]}),M.jsx("button",{onClick:()=>o(v.id,"rejected"),className:"flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100",children:M.jsx(oa,{className:"h-4 w-4"})})]})]},v.id))})]}),M.jsxs("div",{className:"grid gap-6 lg:grid-cols-3",children:[M.jsxs("div",{className:"space-y-4 lg:col-span-2",children:[M.jsx("h3",{className:"text-lg font-extrabold text-[#1F1A17]",children:"Live Kitchen & Billing Status"}),u.length===0&&d.length===0?M.jsx("div",{className:"rounded-3xl border border-dashed border-orange-200 bg-white p-8 text-center text-sm text-[#8C7B6E]",children:"No active or completed orders yet. Scan a table QR to place a test order!"}):M.jsx("div",{className:"space-y-3",children:[...u,...d.slice(0,12)].map(v=>{var x;return M.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm",children:[M.jsxs("div",{children:[M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsxs("span",{className:"rounded-lg bg-orange-100 px-2.5 py-1 text-xs font-extrabold text-[#C2410C]",children:["Table ",v.tableNumber]}),M.jsx("span",{className:"text-xs font-bold text-[#6B5E54]",children:v.id}),M.jsxs("span",{className:`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${v.status==="baking"?"bg-amber-100 text-amber-800":v.status==="delivered"?"bg-emerald-100 text-emerald-700":"bg-blue-100 text-blue-700"}`,children:[v.status==="baking"&&M.jsx(ca,{className:"h-3 w-3"}),v.status==="approved"&&M.jsx(dc,{className:"h-3 w-3"}),v.status==="delivered"&&M.jsx(Vd,{className:"h-3 w-3"}),v.status==="baking"?"Baking Food":v.status==="delivered"?"Delivered":"Queued in Kitchen"]})]}),M.jsx("div",{className:"mt-1.5 text-xs text-[#6B5E54]",children:v.items.map(E=>`${E.quantity}× ${E.name}`).join(" • ")})]}),M.jsx("div",{className:"flex items-center gap-3",children:M.jsxs("div",{className:"text-right",children:[M.jsxs("div",{className:"text-sm font-extrabold text-[#1F1A17]",children:["₹",v.total]}),M.jsxs("div",{className:`inline-flex items-center gap-1 text-[11px] font-bold ${v.paymentStatus==="paid"?"text-emerald-600":"text-amber-700"}`,children:[M.jsx(Gh,{className:"h-3 w-3"}),v.paymentStatus==="paid"?`Paid (${(x=v.paymentMethod)==null?void 0:x.toUpperCase()})`:"Unpaid"]})]})})]},v.id)})})]}),M.jsxs("div",{className:"space-y-4",children:[M.jsx("h3",{className:"text-lg font-extrabold text-[#1F1A17]",children:"Recent Guest Ratings"}),e.length===0?M.jsx("div",{className:"rounded-3xl border border-dashed border-orange-200 bg-white p-6 text-center text-xs text-[#8C7B6E]",children:"Guest ratings will appear here right after online bill payment."}):M.jsx("div",{className:"space-y-3",children:e.slice(0,8).map(v=>{var x;return M.jsxs("div",{className:"rounded-2xl border border-orange-100 bg-white p-4 shadow-sm",children:[M.jsxs("div",{className:"flex items-center justify-between",children:[M.jsx("span",{className:"text-xs font-extrabold text-[#1F1A17]",children:v.customerName||`Table ${v.tableNumber}`}),M.jsx("div",{className:"flex items-center gap-0.5",children:Array.from({length:v.stars}).map((E,w)=>M.jsx(ua,{className:"h-3.5 w-3.5 fill-amber-400 text-amber-400"},w))})]}),((x=v.tags)==null?void 0:x.length)>0&&M.jsx("div",{className:"mt-2 flex flex-wrap gap-1",children:v.tags.map(E=>M.jsx("span",{className:"rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#C2410C]",children:E},E))}),v.comment&&M.jsxs("p",{className:"mt-2 text-xs italic text-[#6B5E54]",children:["“",v.comment,"”"]})]},v.id)})})]})]})]})}function eA({orders:s,onUpdateStatus:e}){const t=s.filter(l=>l.status==="approved"),r=s.filter(l=>l.status==="baking"),o=s.filter(l=>l.status==="delivered").slice(0,6);return M.jsxs("div",{className:"mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6",children:[M.jsxs("div",{className:"mb-6 flex flex-wrap items-center justify-between gap-3",children:[M.jsxs("div",{children:[M.jsx("h1",{className:"font-display text-3xl font-bold text-[#1F1A17]",children:"Cooking Department (Kitchen Display)"}),M.jsx("p",{className:"text-sm text-[#6B5E54]",children:"Approved orders arrive here instantly. Updating status notifies the customer’s table live."})]}),M.jsxs("div",{className:"flex gap-3 text-xs font-bold",children:[M.jsxs("span",{className:"rounded-xl bg-amber-100 px-3.5 py-2 text-amber-900",children:["Queued: ",t.length]}),M.jsxs("span",{className:"rounded-xl bg-orange-100 px-3.5 py-2 text-[#C2410C]",children:["Baking Food: ",r.length]})]})]}),M.jsxs("div",{className:"grid gap-6 lg:grid-cols-2",children:[M.jsxs("div",{className:"space-y-4",children:[M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsx(dc,{className:"h-5 w-5 text-[#E85D2A]"}),M.jsxs("h2",{className:"text-lg font-extrabold text-[#1F1A17]",children:["Approved Queue (",t.length,")"]})]}),t.length===0?M.jsx("div",{className:"rounded-3xl border border-dashed border-orange-200 bg-white p-8 text-center text-sm text-[#8C7B6E]",children:"No approved orders waiting. New orders appear here once Reception approves them."}):t.map(l=>M.jsxs("div",{className:"rounded-3xl border border-orange-200 bg-white p-5 shadow-sm",children:[M.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsxs("span",{className:"rounded-xl bg-[#1F1A17] px-3 py-1 text-sm font-extrabold text-white",children:["Table ",l.tableNumber]}),M.jsx("span",{className:"text-xs font-bold text-[#8C7B6E]",children:l.id})]}),M.jsxs("span",{className:"inline-flex items-center gap-1 text-xs font-semibold text-[#8C7B6E]",children:[M.jsx(Hh,{className:"h-3.5 w-3.5"}),new Date(l.createdAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})]})]}),M.jsx("div",{className:"mb-4 space-y-2",children:l.items.map((u,d)=>{var h;return M.jsxs("div",{className:"rounded-2xl bg-[#FFFBF5] p-3",children:[M.jsxs("div",{className:"text-sm font-extrabold text-[#1F1A17]",children:[u.quantity,"× ",u.name," ",M.jsxs("span",{className:"font-semibold text-[#8C7B6E]",children:["(",u.size,")"]})]}),((h=u.toppings)==null?void 0:h.length)>0&&M.jsx("div",{className:"mt-1 flex flex-wrap gap-1",children:u.toppings.map(f=>M.jsxs("span",{className:"rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold text-[#C2410C]",children:["+ ",f.name]},f.id))}),u.notes&&M.jsxs("div",{className:"mt-1 text-xs font-semibold text-amber-800",children:["Chef Note: ",u.notes]})]},d)})}),M.jsxs("button",{onClick:()=>e(l.id,"baking"),className:"flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E85D2A] py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D44D1C]",children:[M.jsx(ca,{className:"h-4 w-4"}),"Start Baking / Cooking"]})]},l.id))]}),M.jsxs("div",{className:"space-y-4",children:[M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsx(ca,{className:"h-5 w-5 text-amber-600"}),M.jsxs("h2",{className:"text-lg font-extrabold text-[#1F1A17]",children:["Currently Baking Food (",r.length,")"]})]}),r.length===0?M.jsx("div",{className:"rounded-3xl border border-dashed border-orange-200 bg-white p-8 text-center text-sm text-[#8C7B6E]",children:"Nothing currently on the stove/oven."}):r.map(l=>M.jsxs("div",{className:"rounded-3xl border-2 border-amber-400 bg-amber-50/40 p-5 shadow-sm",children:[M.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsxs("span",{className:"rounded-xl bg-amber-600 px-3 py-1 text-sm font-extrabold text-white",children:["Table ",l.tableNumber]}),M.jsx("span",{className:"text-xs font-bold text-[#8C7B6E]",children:l.id})]}),M.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800",children:[M.jsx(ca,{className:"h-3.5 w-3.5 animate-pulse"}),"Baking Food"]})]}),M.jsx("div",{className:"mb-4 space-y-2",children:l.items.map((u,d)=>{var h;return M.jsxs("div",{className:"rounded-2xl bg-white p-3",children:[M.jsxs("div",{className:"text-sm font-extrabold text-[#1F1A17]",children:[u.quantity,"× ",u.name," (",u.size,")"]}),((h=u.toppings)==null?void 0:h.length)>0&&M.jsxs("div",{className:"mt-1 text-xs font-semibold text-[#C2410C]",children:["Toppings: ",u.toppings.map(f=>f.name).join(", ")]})]},d)})}),M.jsxs("button",{onClick:()=>e(l.id,"delivered"),className:"flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700",children:[M.jsx(Vd,{className:"h-4 w-4"}),"Mark Ready & Delivered to Table"]})]},l.id)),o.length>0&&M.jsxs("div",{className:"pt-4",children:[M.jsx("h3",{className:"mb-2 text-xs font-extrabold uppercase tracking-wider text-[#8C7B6E]",children:"Recently Delivered"}),M.jsx("div",{className:"space-y-2",children:o.map(l=>M.jsxs("div",{className:"flex items-center justify-between rounded-2xl border border-emerald-100 bg-white px-4 py-2.5 text-xs",children:[M.jsxs("span",{className:"font-bold text-[#1F1A17]",children:["Table ",l.tableNumber," • ",l.id]}),M.jsx("span",{className:"font-bold text-emerald-600",children:"Delivered ✓"})]},l.id))})]})]})]})]})}var tA=Object.defineProperty,cc=Object.getOwnPropertySymbols,ev=Object.prototype.hasOwnProperty,tv=Object.prototype.propertyIsEnumerable,qg=(s,e,t)=>e in s?tA(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t,Dd=(s,e)=>{for(var t in e||(e={}))ev.call(e,t)&&qg(s,t,e[t]);if(cc)for(var t of cc(e))tv.call(e,t)&&qg(s,t,e[t]);return s},Id=(s,e)=>{var t={};for(var r in s)ev.call(s,r)&&e.indexOf(r)<0&&(t[r]=s[r]);if(s!=null&&cc)for(var r of cc(s))e.indexOf(r)<0&&tv.call(s,r)&&(t[r]=s[r]);return t};/**
 * @license QR Code generator library (TypeScript)
 * Copyright (c) Project Nayuki.
 * SPDX-License-Identifier: MIT
 */var ps;(s=>{const e=class yt{constructor(h,f,m,g){if(this.version=h,this.errorCorrectionLevel=f,this.modules=[],this.isFunction=[],h<yt.MIN_VERSION||h>yt.MAX_VERSION)throw new RangeError("Version value out of range");if(g<-1||g>7)throw new RangeError("Mask value out of range");this.size=h*4+17;let v=[];for(let E=0;E<this.size;E++)v.push(!1);for(let E=0;E<this.size;E++)this.modules.push(v.slice()),this.isFunction.push(v.slice());this.drawFunctionPatterns();const x=this.addEccAndInterleave(m);if(this.drawCodewords(x),g==-1){let E=1e9;for(let w=0;w<8;w++){this.applyMask(w),this.drawFormatBits(w);const S=this.getPenaltyScore();S<E&&(g=w,E=S),this.applyMask(w)}}o(0<=g&&g<=7),this.mask=g,this.applyMask(g),this.drawFormatBits(g),this.isFunction=[]}static encodeText(h,f){const m=s.QrSegment.makeSegments(h);return yt.encodeSegments(m,f)}static encodeBinary(h,f){const m=s.QrSegment.makeBytes(h);return yt.encodeSegments([m],f)}static encodeSegments(h,f,m=1,g=40,v=-1,x=!0){if(!(yt.MIN_VERSION<=m&&m<=g&&g<=yt.MAX_VERSION)||v<-1||v>7)throw new RangeError("Invalid value");let E,w;for(E=m;;E++){const P=yt.getNumDataCodewords(E,f)*8,b=u.getTotalBits(h,E);if(b<=P){w=b;break}if(E>=g)throw new RangeError("Data too long")}for(const P of[yt.Ecc.MEDIUM,yt.Ecc.QUARTILE,yt.Ecc.HIGH])x&&w<=yt.getNumDataCodewords(E,P)*8&&(f=P);let S=[];for(const P of h){t(P.mode.modeBits,4,S),t(P.numChars,P.mode.numCharCountBits(E),S);for(const b of P.getData())S.push(b)}o(S.length==w);const y=yt.getNumDataCodewords(E,f)*8;o(S.length<=y),t(0,Math.min(4,y-S.length),S),t(0,(8-S.length%8)%8,S),o(S.length%8==0);for(let P=236;S.length<y;P^=253)t(P,8,S);let L=[];for(;L.length*8<S.length;)L.push(0);return S.forEach((P,b)=>L[b>>>3]|=P<<7-(b&7)),new yt(E,f,L,v)}getModule(h,f){return 0<=h&&h<this.size&&0<=f&&f<this.size&&this.modules[f][h]}getModules(){return this.modules}drawFunctionPatterns(){for(let m=0;m<this.size;m++)this.setFunctionModule(6,m,m%2==0),this.setFunctionModule(m,6,m%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const h=this.getAlignmentPatternPositions(),f=h.length;for(let m=0;m<f;m++)for(let g=0;g<f;g++)m==0&&g==0||m==0&&g==f-1||m==f-1&&g==0||this.drawAlignmentPattern(h[m],h[g]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(h){const f=this.errorCorrectionLevel.formatBits<<3|h;let m=f;for(let v=0;v<10;v++)m=m<<1^(m>>>9)*1335;const g=(f<<10|m)^21522;o(g>>>15==0);for(let v=0;v<=5;v++)this.setFunctionModule(8,v,r(g,v));this.setFunctionModule(8,7,r(g,6)),this.setFunctionModule(8,8,r(g,7)),this.setFunctionModule(7,8,r(g,8));for(let v=9;v<15;v++)this.setFunctionModule(14-v,8,r(g,v));for(let v=0;v<8;v++)this.setFunctionModule(this.size-1-v,8,r(g,v));for(let v=8;v<15;v++)this.setFunctionModule(8,this.size-15+v,r(g,v));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let h=this.version;for(let m=0;m<12;m++)h=h<<1^(h>>>11)*7973;const f=this.version<<12|h;o(f>>>18==0);for(let m=0;m<18;m++){const g=r(f,m),v=this.size-11+m%3,x=Math.floor(m/3);this.setFunctionModule(v,x,g),this.setFunctionModule(x,v,g)}}drawFinderPattern(h,f){for(let m=-4;m<=4;m++)for(let g=-4;g<=4;g++){const v=Math.max(Math.abs(g),Math.abs(m)),x=h+g,E=f+m;0<=x&&x<this.size&&0<=E&&E<this.size&&this.setFunctionModule(x,E,v!=2&&v!=4)}}drawAlignmentPattern(h,f){for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++)this.setFunctionModule(h+g,f+m,Math.max(Math.abs(g),Math.abs(m))!=1)}setFunctionModule(h,f,m){this.modules[f][h]=m,this.isFunction[f][h]=!0}addEccAndInterleave(h){const f=this.version,m=this.errorCorrectionLevel;if(h.length!=yt.getNumDataCodewords(f,m))throw new RangeError("Invalid argument");const g=yt.NUM_ERROR_CORRECTION_BLOCKS[m.ordinal][f],v=yt.ECC_CODEWORDS_PER_BLOCK[m.ordinal][f],x=Math.floor(yt.getNumRawDataModules(f)/8),E=g-x%g,w=Math.floor(x/g);let S=[];const y=yt.reedSolomonComputeDivisor(v);for(let P=0,b=0;P<g;P++){let X=h.slice(b,b+w-v+(P<E?0:1));b+=X.length;const z=yt.reedSolomonComputeRemainder(X,y);P<E&&X.push(0),S.push(X.concat(z))}let L=[];for(let P=0;P<S[0].length;P++)S.forEach((b,X)=>{(P!=w-v||X>=E)&&L.push(b[P])});return o(L.length==x),L}drawCodewords(h){if(h.length!=Math.floor(yt.getNumRawDataModules(this.version)/8))throw new RangeError("Invalid argument");let f=0;for(let m=this.size-1;m>=1;m-=2){m==6&&(m=5);for(let g=0;g<this.size;g++)for(let v=0;v<2;v++){const x=m-v,w=(m+1&2)==0?this.size-1-g:g;!this.isFunction[w][x]&&f<h.length*8&&(this.modules[w][x]=r(h[f>>>3],7-(f&7)),f++)}}o(f==h.length*8)}applyMask(h){if(h<0||h>7)throw new RangeError("Mask value out of range");for(let f=0;f<this.size;f++)for(let m=0;m<this.size;m++){let g;switch(h){case 0:g=(m+f)%2==0;break;case 1:g=f%2==0;break;case 2:g=m%3==0;break;case 3:g=(m+f)%3==0;break;case 4:g=(Math.floor(m/3)+Math.floor(f/2))%2==0;break;case 5:g=m*f%2+m*f%3==0;break;case 6:g=(m*f%2+m*f%3)%2==0;break;case 7:g=((m+f)%2+m*f%3)%2==0;break;default:throw new Error("Unreachable")}!this.isFunction[f][m]&&g&&(this.modules[f][m]=!this.modules[f][m])}}getPenaltyScore(){let h=0;for(let v=0;v<this.size;v++){let x=!1,E=0,w=[0,0,0,0,0,0,0];for(let S=0;S<this.size;S++)this.modules[v][S]==x?(E++,E==5?h+=yt.PENALTY_N1:E>5&&h++):(this.finderPenaltyAddHistory(E,w),x||(h+=this.finderPenaltyCountPatterns(w)*yt.PENALTY_N3),x=this.modules[v][S],E=1);h+=this.finderPenaltyTerminateAndCount(x,E,w)*yt.PENALTY_N3}for(let v=0;v<this.size;v++){let x=!1,E=0,w=[0,0,0,0,0,0,0];for(let S=0;S<this.size;S++)this.modules[S][v]==x?(E++,E==5?h+=yt.PENALTY_N1:E>5&&h++):(this.finderPenaltyAddHistory(E,w),x||(h+=this.finderPenaltyCountPatterns(w)*yt.PENALTY_N3),x=this.modules[S][v],E=1);h+=this.finderPenaltyTerminateAndCount(x,E,w)*yt.PENALTY_N3}for(let v=0;v<this.size-1;v++)for(let x=0;x<this.size-1;x++){const E=this.modules[v][x];E==this.modules[v][x+1]&&E==this.modules[v+1][x]&&E==this.modules[v+1][x+1]&&(h+=yt.PENALTY_N2)}let f=0;for(const v of this.modules)f=v.reduce((x,E)=>x+(E?1:0),f);const m=this.size*this.size,g=Math.ceil(Math.abs(f*20-m*10)/m)-1;return o(0<=g&&g<=9),h+=g*yt.PENALTY_N4,o(0<=h&&h<=2568888),h}getAlignmentPatternPositions(){if(this.version==1)return[];{const h=Math.floor(this.version/7)+2,f=this.version==32?26:Math.ceil((this.version*4+4)/(h*2-2))*2;let m=[6];for(let g=this.size-7;m.length<h;g-=f)m.splice(1,0,g);return m}}static getNumRawDataModules(h){if(h<yt.MIN_VERSION||h>yt.MAX_VERSION)throw new RangeError("Version number out of range");let f=(16*h+128)*h+64;if(h>=2){const m=Math.floor(h/7)+2;f-=(25*m-10)*m-55,h>=7&&(f-=36)}return o(208<=f&&f<=29648),f}static getNumDataCodewords(h,f){return Math.floor(yt.getNumRawDataModules(h)/8)-yt.ECC_CODEWORDS_PER_BLOCK[f.ordinal][h]*yt.NUM_ERROR_CORRECTION_BLOCKS[f.ordinal][h]}static reedSolomonComputeDivisor(h){if(h<1||h>255)throw new RangeError("Degree out of range");let f=[];for(let g=0;g<h-1;g++)f.push(0);f.push(1);let m=1;for(let g=0;g<h;g++){for(let v=0;v<f.length;v++)f[v]=yt.reedSolomonMultiply(f[v],m),v+1<f.length&&(f[v]^=f[v+1]);m=yt.reedSolomonMultiply(m,2)}return f}static reedSolomonComputeRemainder(h,f){let m=f.map(g=>0);for(const g of h){const v=g^m.shift();m.push(0),f.forEach((x,E)=>m[E]^=yt.reedSolomonMultiply(x,v))}return m}static reedSolomonMultiply(h,f){if(h>>>8||f>>>8)throw new RangeError("Byte out of range");let m=0;for(let g=7;g>=0;g--)m=m<<1^(m>>>7)*285,m^=(f>>>g&1)*h;return o(m>>>8==0),m}finderPenaltyCountPatterns(h){const f=h[1];o(f<=this.size*3);const m=f>0&&h[2]==f&&h[3]==f*3&&h[4]==f&&h[5]==f;return(m&&h[0]>=f*4&&h[6]>=f?1:0)+(m&&h[6]>=f*4&&h[0]>=f?1:0)}finderPenaltyTerminateAndCount(h,f,m){return h&&(this.finderPenaltyAddHistory(f,m),f=0),f+=this.size,this.finderPenaltyAddHistory(f,m),this.finderPenaltyCountPatterns(m)}finderPenaltyAddHistory(h,f){f[0]==0&&(h+=this.size),f.pop(),f.unshift(h)}};e.MIN_VERSION=1,e.MAX_VERSION=40,e.PENALTY_N1=3,e.PENALTY_N2=3,e.PENALTY_N3=40,e.PENALTY_N4=10,e.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],e.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],s.QrCode=e;function t(d,h,f){if(h<0||h>31||d>>>h)throw new RangeError("Value out of range");for(let m=h-1;m>=0;m--)f.push(d>>>m&1)}function r(d,h){return(d>>>h&1)!=0}function o(d){if(!d)throw new Error("Assertion error")}const l=class $t{constructor(h,f,m){if(this.mode=h,this.numChars=f,this.bitData=m,f<0)throw new RangeError("Invalid argument");this.bitData=m.slice()}static makeBytes(h){let f=[];for(const m of h)t(m,8,f);return new $t($t.Mode.BYTE,h.length,f)}static makeNumeric(h){if(!$t.isNumeric(h))throw new RangeError("String contains non-numeric characters");let f=[];for(let m=0;m<h.length;){const g=Math.min(h.length-m,3);t(parseInt(h.substring(m,m+g),10),g*3+1,f),m+=g}return new $t($t.Mode.NUMERIC,h.length,f)}static makeAlphanumeric(h){if(!$t.isAlphanumeric(h))throw new RangeError("String contains unencodable characters in alphanumeric mode");let f=[],m;for(m=0;m+2<=h.length;m+=2){let g=$t.ALPHANUMERIC_CHARSET.indexOf(h.charAt(m))*45;g+=$t.ALPHANUMERIC_CHARSET.indexOf(h.charAt(m+1)),t(g,11,f)}return m<h.length&&t($t.ALPHANUMERIC_CHARSET.indexOf(h.charAt(m)),6,f),new $t($t.Mode.ALPHANUMERIC,h.length,f)}static makeSegments(h){return h==""?[]:$t.isNumeric(h)?[$t.makeNumeric(h)]:$t.isAlphanumeric(h)?[$t.makeAlphanumeric(h)]:[$t.makeBytes($t.toUtf8ByteArray(h))]}static makeEci(h){let f=[];if(h<0)throw new RangeError("ECI assignment value out of range");if(h<128)t(h,8,f);else if(h<16384)t(2,2,f),t(h,14,f);else if(h<1e6)t(6,3,f),t(h,21,f);else throw new RangeError("ECI assignment value out of range");return new $t($t.Mode.ECI,0,f)}static isNumeric(h){return $t.NUMERIC_REGEX.test(h)}static isAlphanumeric(h){return $t.ALPHANUMERIC_REGEX.test(h)}getData(){return this.bitData.slice()}static getTotalBits(h,f){let m=0;for(const g of h){const v=g.mode.numCharCountBits(f);if(g.numChars>=1<<v)return 1/0;m+=4+v+g.bitData.length}return m}static toUtf8ByteArray(h){h=encodeURI(h);let f=[];for(let m=0;m<h.length;m++)h.charAt(m)!="%"?f.push(h.charCodeAt(m)):(f.push(parseInt(h.substring(m+1,m+3),16)),m+=2);return f}};l.NUMERIC_REGEX=/^[0-9]*$/,l.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,l.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";let u=l;s.QrSegment=l})(ps||(ps={}));(s=>{(e=>{const t=class{constructor(o,l){this.ordinal=o,this.formatBits=l}};t.LOW=new t(0,1),t.MEDIUM=new t(1,0),t.QUARTILE=new t(2,3),t.HIGH=new t(3,2),e.Ecc=t})(s.QrCode||(s.QrCode={}))})(ps||(ps={}));(s=>{(e=>{const t=class{constructor(o,l){this.modeBits=o,this.numBitsCharCount=l}numCharCountBits(o){return this.numBitsCharCount[Math.floor((o+7)/17)]}};t.NUMERIC=new t(1,[10,12,14]),t.ALPHANUMERIC=new t(2,[9,11,13]),t.BYTE=new t(4,[8,16,16]),t.KANJI=new t(8,[8,10,12]),t.ECI=new t(7,[0,0,0]),e.Mode=t})(s.QrSegment||(s.QrSegment={}))})(ps||(ps={}));var so=ps;/**
 * @license qrcode.react
 * Copyright (c) Paul O'Shannessy
 * SPDX-License-Identifier: ISC
 */var nA={L:so.QrCode.Ecc.LOW,M:so.QrCode.Ecc.MEDIUM,Q:so.QrCode.Ecc.QUARTILE,H:so.QrCode.Ecc.HIGH},nv=128,iv="L",rv="#FFFFFF",sv="#000000",ov=!1,av=1,iA=4,rA=0,sA=.1;function lv(s,e=0){const t=[];return s.forEach(function(r,o){let l=null;r.forEach(function(u,d){if(!u&&l!==null){t.push(`M${l+e} ${o+e}h${d-l}v1H${l+e}z`),l=null;return}if(d===r.length-1){if(!u)return;l===null?t.push(`M${d+e},${o+e} h1v1H${d+e}z`):t.push(`M${l+e},${o+e} h${d+1-l}v1H${l+e}z`);return}u&&l===null&&(l=d)})}),t.join("")}function cv(s,e){return s.slice().map((t,r)=>r<e.y||r>=e.y+e.h?t:t.map((o,l)=>l<e.x||l>=e.x+e.w?o:!1))}function oA(s,e,t,r){if(r==null)return null;const o=s.length+t*2,l=Math.floor(e*sA),u=o/e,d=(r.width||l)*u,h=(r.height||l)*u,f=r.x==null?s.length/2-d/2:r.x*u,m=r.y==null?s.length/2-h/2:r.y*u,g=r.opacity==null?1:r.opacity;let v=null;if(r.excavate){let E=Math.floor(f),w=Math.floor(m),S=Math.ceil(d+f-E),y=Math.ceil(h+m-w);v={x:E,y:w,w:S,h:y}}const x=r.crossOrigin;return{x:f,y:m,h,w:d,excavation:v,opacity:g,crossOrigin:x}}function aA(s,e){return e!=null?Math.max(Math.floor(e),0):s?iA:rA}function uv({value:s,level:e,minVersion:t,includeMargin:r,marginSize:o,imageSettings:l,size:u,boostLevel:d}){let h=tn.useMemo(()=>{const E=(Array.isArray(s)?s:[s]).reduce((w,S)=>(w.push(...so.QrSegment.makeSegments(S)),w),[]);return so.QrCode.encodeSegments(E,nA[e],t,void 0,void 0,d)},[s,e,t,d]);const{cells:f,margin:m,numCells:g,calculatedImageSettings:v}=tn.useMemo(()=>{let x=h.getModules();const E=aA(r,o),w=x.length+E*2,S=oA(x,u,E,l);return{cells:x,margin:E,numCells:w,calculatedImageSettings:S}},[h,u,l,r,o]);return{qrcode:h,margin:m,cells:f,numCells:g,calculatedImageSettings:v}}var lA=(function(){try{new Path2D().addPath(new Path2D)}catch{return!1}return!0})(),cA=tn.forwardRef(function(e,t){const r=e,{value:o,size:l=nv,level:u=iv,bgColor:d=rv,fgColor:h=sv,includeMargin:f=ov,minVersion:m=av,boostLevel:g,marginSize:v,imageSettings:x}=r,w=Id(r,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","marginSize","imageSettings"]),{style:S}=w,y=Id(w,["style"]),L=x==null?void 0:x.src,P=tn.useRef(null),b=tn.useRef(null),X=tn.useCallback(le=>{P.current=le,typeof t=="function"?t(le):t&&(t.current=le)},[t]),[z,O]=tn.useState(!1),{margin:H,cells:N,numCells:C,calculatedImageSettings:B}=uv({value:o,level:u,minVersion:m,boostLevel:g,includeMargin:f,marginSize:v,imageSettings:x,size:l});tn.useEffect(()=>{if(P.current!=null){const le=P.current,he=le.getContext("2d");if(!he)return;let ce=N;const de=b.current,F=B!=null&&de!==null&&de.complete&&de.naturalHeight!==0&&de.naturalWidth!==0;F&&B.excavation!=null&&(ce=cv(N,B.excavation));const Q=window.devicePixelRatio||1;le.height=le.width=l*Q;const K=l/C*Q;he.scale(K,K),he.fillStyle=d,he.fillRect(0,0,C,C),he.fillStyle=h,lA?he.fill(new Path2D(lv(ce,H))):N.forEach(function(I,ee){I.forEach(function(be,ie){be&&he.fillRect(ie+H,ee+H,1,1)})}),B&&(he.globalAlpha=B.opacity),F&&he.drawImage(de,B.x+H,B.y+H,B.w,B.h)}}),tn.useEffect(()=>{O(!1)},[L]);const re=Dd({height:l,width:l},S);let J=null;return L!=null&&(J=tn.createElement("img",{src:L,key:L,style:{display:"none"},onLoad:()=>{O(!0)},ref:b,crossOrigin:B==null?void 0:B.crossOrigin})),tn.createElement(tn.Fragment,null,tn.createElement("canvas",Dd({style:re,height:l,width:l,ref:X,role:"img"},y)),J)});cA.displayName="QRCodeCanvas";var hv=tn.forwardRef(function(e,t){const r=e,{value:o,size:l=nv,level:u=iv,bgColor:d=rv,fgColor:h=sv,includeMargin:f=ov,minVersion:m=av,boostLevel:g,title:v,marginSize:x,imageSettings:E}=r,w=Id(r,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","title","marginSize","imageSettings"]),{margin:S,cells:y,numCells:L,calculatedImageSettings:P}=uv({value:o,level:u,minVersion:m,boostLevel:g,includeMargin:f,marginSize:x,imageSettings:E,size:l});let b=y,X=null;E!=null&&P!=null&&(P.excavation!=null&&(b=cv(y,P.excavation)),X=tn.createElement("image",{href:E.src,height:P.h,width:P.w,x:P.x+S,y:P.y+S,preserveAspectRatio:"none",opacity:P.opacity,crossOrigin:P.crossOrigin}));const z=lv(b,S);return tn.createElement("svg",Dd({height:l,width:l,viewBox:`0 0 ${L} ${L}`,ref:t,role:"img"},w),!!v&&tn.createElement("title",null,v),tn.createElement("path",{fill:d,d:`M0,0 h${L}v${L}H0z`,shapeRendering:"crispEdges"}),tn.createElement("path",{fill:h,d:z,shapeRendering:"crispEdges"}),X)});hv.displayName="QRCodeSVG";function uA({tables:s,networkIp:e,onAddTable:t,onDeleteTable:r,onPreviewTable:o}){const l=typeof window<"u"&&window.location.hostname==="localhost"&&e!=="localhost"?`http://${e}:3000`:typeof window<"u"?window.location.origin:"http://localhost:3000",[u,d]=Ke.useState(l),[h,f]=Ke.useState(""),[m,g]=Ke.useState(""),[v,x]=Ke.useState(null),E=(S,y)=>{var L;(L=navigator.clipboard)==null||L.writeText(S),x(y),setTimeout(()=>x(null),1500)},w=async S=>{S.preventDefault(),h&&(await t({number:Number(h),label:m||`Table ${h}`,seats:4}),f(""),g(""))};return M.jsxs("div",{className:"mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6",children:[M.jsxs("div",{className:"mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden",children:[M.jsxs("div",{children:[M.jsx("h1",{className:"font-display text-3xl font-bold text-[#1F1A17]",children:"Table QR & NFC Tap Stickers"}),M.jsx("p",{className:"text-sm text-[#6B5E54]",children:"Print QR stickers or program NFC mobile tap tags for each table. Scanning auto-detects the table number!"})]}),M.jsxs("button",{onClick:()=>window.print(),className:"inline-flex items-center gap-2 rounded-2xl bg-[#1F1A17] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#332B26]",children:[M.jsx(Jx,{className:"h-4 w-4"}),"Print All Table Stickers"]})]}),M.jsxs("div",{className:"mb-6 grid gap-4 rounded-3xl border border-orange-100 bg-white p-5 shadow-sm md:grid-cols-2 print:hidden",children:[M.jsxs("div",{children:[M.jsx("label",{className:"text-xs font-extrabold uppercase tracking-wider text-[#8C7B6E]",children:"Live Restaurant URL (Embedded in QR & NFC Tags)"}),M.jsx("input",{type:"text",value:u,onChange:S=>d(S.target.value.replace(/\/$/,"")),className:"mt-1.5 w-full rounded-xl border border-orange-200 bg-[#FFFBF5] px-3.5 py-2 text-sm font-semibold text-[#1F1A17] focus:border-[#E85D2A] focus:outline-none"}),M.jsxs("p",{className:"mt-1 text-[11px] text-[#8C7B6E]",children:["Tip: On the same Wi-Fi, phones can scan"," ",M.jsxs("button",{type:"button",onClick:()=>d(`http://${e}:3000`),className:"font-bold text-[#E85D2A] underline",children:["http://",e,":3000"]})," ","or your live deployed domain."]})]}),M.jsxs("form",{onSubmit:w,className:"flex flex-col gap-2 sm:flex-row sm:items-end",children:[M.jsxs("div",{className:"w-full sm:w-24",children:[M.jsx("label",{className:"text-xs font-extrabold uppercase tracking-wider text-[#8C7B6E]",children:"Table #"}),M.jsx("input",{type:"number",min:"1",value:h,onChange:S=>f(S.target.value),placeholder:"11",className:"mt-1.5 w-full rounded-xl border border-orange-200 bg-[#FFFBF5] px-3 py-2 text-sm font-semibold focus:border-[#E85D2A] focus:outline-none"})]}),M.jsxs("div",{className:"w-full sm:flex-1",children:[M.jsx("label",{className:"text-xs font-extrabold uppercase tracking-wider text-[#8C7B6E]",children:"Label"}),M.jsx("input",{type:"text",value:m,onChange:S=>g(S.target.value),placeholder:"e.g. Garden 11",className:"mt-1.5 w-full rounded-xl border border-orange-200 bg-[#FFFBF5] px-3 py-2 text-sm font-semibold focus:border-[#E85D2A] focus:outline-none"})]}),M.jsxs("button",{type:"submit",className:"inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#E85D2A] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#D44D1C] sm:w-auto",children:[M.jsx(jh,{className:"h-4 w-4"}),"Add Table"]})]})]}),M.jsx("div",{className:"grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",children:s.map(S=>{const y=`${u}/?table=${S.number}`;return M.jsxs("div",{className:"flex flex-col items-center rounded-3xl border border-orange-200 bg-white p-5 text-center shadow-sm",children:[M.jsxs("div",{className:"mb-1 flex w-full items-center justify-between print:hidden",children:[M.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-[#C2410C]",children:[M.jsx(Qx,{className:"h-3 w-3"})," ",S.nfcTagId]}),M.jsx("button",{onClick:()=>r(S.number),title:"Remove table",className:"rounded-lg p-1 text-[#A89A8E] hover:bg-red-50 hover:text-red-600",children:M.jsx(ry,{className:"h-3.5 w-3.5"})})]}),M.jsx("h3",{className:"mt-1 font-display text-xl font-bold text-[#1F1A17]",children:S.label}),M.jsx("p",{className:"mb-3 text-xs font-semibold text-[#8C7B6E]",children:"Scan QR or Tap Phone for 3D Menu"}),M.jsx("div",{className:"rounded-2xl border border-orange-100 bg-[#FFFBF5] p-3",children:M.jsx(hv,{value:y,size:148,fgColor:"#1F1A17",bgColor:"#FFFBF5"})}),M.jsx("div",{className:"mt-3 w-full truncate rounded-xl bg-orange-50/70 px-2.5 py-1.5 text-[11px] font-mono text-[#6B5E54]",children:y}),M.jsxs("div",{className:"mt-3 flex w-full gap-2 print:hidden",children:[M.jsx("button",{onClick:()=>E(y,S.id),className:"flex flex-1 items-center justify-center gap-1 rounded-xl border border-orange-200 py-2 text-xs font-bold text-[#1F1A17] hover:bg-orange-50",children:v===S.id?M.jsxs(M.Fragment,{children:[M.jsx(h0,{className:"h-3.5 w-3.5 text-emerald-600"})," Copied"]}):M.jsxs(M.Fragment,{children:[M.jsx($x,{className:"h-3.5 w-3.5"})," Copy NFC URL"]})}),M.jsxs("button",{onClick:()=>o(S.number),className:"flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#E85D2A] py-2 text-xs font-bold text-white hover:bg-[#D44D1C]",children:[M.jsx(Kx,{className:"h-3.5 w-3.5"})," Open Menu"]})]})]},S.id)})})]})}function hA(){const s=window.location.pathname.toLowerCase(),e=new URLSearchParams(window.location.search),t=Number(e.get("table"))||1;return s.startsWith("/reception")?{tab:"reception",table:t}:s.startsWith("/kitchen")?{tab:"kitchen",table:t}:s.startsWith("/tables")||s.startsWith("/qr")?{tab:"tables",table:t}:{tab:"customer",table:t}}function dA(){const s=Ke.useMemo(()=>hA(),[]),[e,t]=Ke.useState(s.tab),[r,o]=Ke.useState(s.table),[l,u]=Ke.useState("Bistro Bloom"),[d,h]=Ke.useState("Wood-Fired Kitchen & Artisan Bar"),[f,m]=Ke.useState([]),[g,v]=Ke.useState([]),[x,E]=Ke.useState([]),[w,S]=Ke.useState([]),[y,L]=Ke.useState([]),[P,b]=Ke.useState("localhost"),[X,z]=Ke.useState(!0),[O,H]=Ke.useState(!0);Ke.useEffect(()=>{async function F(){try{const[Q,K,I,ee]=await Promise.all([fetch("/api/menu").then(be=>be.json()),fetch("/api/tables").then(be=>be.json()),fetch("/api/orders").then(be=>be.json()),fetch("/api/reviews").then(be=>be.json())]);u(Q.restaurantName||"Bistro Bloom"),h(Q.tagline||""),m(Q.menu||[]),v(Q.toppings||[]),b(Q.networkIp||"localhost"),E(K.tables||[]),S(I||[]),L(ee||[])}catch(Q){console.error("Failed to load initial data",Q)}finally{H(!1)}}F()},[]),Ke.useEffect(()=>{const F=Jl();return F.emit("join:role","reception"),F.emit("join:role","kitchen"),F.emit("join:table",r),F.on("order:new",Q=>{S(K=>K.some(I=>I.id===Q.id)?K:[Q,...K]),X&&Ld()}),F.on("order:updated",Q=>{S(K=>K.some(ee=>ee.id===Q.id)?K.map(ee=>ee.id===Q.id?Q:ee):[Q,...K]),Q.status==="approved"&&X&&QT()}),F.on("order:paid",Q=>{S(K=>K.map(I=>I.id===Q.id?Q:I))}),F.on("review:new",Q=>{L(K=>K.some(I=>I.id===Q.id)?K:[Q,...K])}),F.on("tables:updated",Q=>{E(Q)}),()=>{F.disconnect()}},[r,X]);const N=async F=>{const Q=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(F)});if(!Q.ok)throw new Error("Order failed");const K=await Q.json();return S(I=>I.some(ee=>ee.id===K.id)?I:[K,...I]),K},C=async(F,Q)=>{const K=await fetch(`/api/orders/${F}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:Q})});if(K.ok){const I=await K.json();S(ee=>ee.map(be=>be.id===I.id?I:be))}},B=async F=>(await fetch("/api/orders/pay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(F)})).json(),re=async F=>(await fetch("/api/reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(F)})).json(),J=async F=>{const Q=await fetch("/api/tables",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(F)});if(Q.ok){const K=await Q.json();E(I=>[...I,K].sort((ee,be)=>ee.number-be.number))}},le=async F=>{(await fetch(`/api/tables/${F}`,{method:"DELETE"})).ok&&E(K=>K.filter(I=>I.number!==F))},he=w.filter(F=>F.status==="pending").length,ce=w.filter(F=>["approved","baking"].includes(F.status)).length,de=w.filter(F=>F.tableNumber===r);return O?M.jsx("div",{className:"flex min-h-screen items-center justify-center bg-[#FFFBF5]",children:M.jsxs("div",{className:"text-center",children:[M.jsx("div",{className:"mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-[#E85D2A]"}),M.jsxs("p",{className:"text-sm font-bold text-[#6B5E54]",children:["Loading ",l,"..."]})]})}):M.jsxs("div",{className:"min-h-screen bg-[#FFFBF5] text-[#1F1A17]",children:[M.jsx("header",{className:"sticky top-0 z-40 border-b border-orange-100 bg-white/95 backdrop-blur-md print:hidden",children:M.jsxs("div",{className:"mx-auto flex max-w-7xl flex-col gap-2.5 px-3 py-2.5 sm:px-6 md:flex-row md:items-center md:justify-between md:py-3",children:[M.jsxs("div",{className:"flex items-center justify-between",children:[M.jsxs("div",{onClick:()=>t("customer"),className:"flex cursor-pointer items-center gap-2.5",children:[M.jsx("div",{className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E85D2A] text-white shadow-sm",children:M.jsx(zm,{className:"h-5 w-5"})}),M.jsxs("div",{children:[M.jsx("div",{className:"font-display text-lg font-bold leading-none text-[#1F1A17]",children:l}),M.jsx("div",{className:"text-[11px] font-semibold text-[#8C7B6E]",children:"Smart Table RMS"})]})]}),M.jsxs("span",{className:"rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-[#C2410C] md:hidden",children:["Table #",r]})]}),M.jsxs("nav",{className:"no-scrollbar flex w-full items-center gap-1.5 overflow-x-auto rounded-2xl bg-[#FAF5EE] p-1 md:w-auto",children:[M.jsxs("button",{onClick:()=>t("customer"),className:`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${e==="customer"?"bg-white text-[#E85D2A] shadow-sm":"text-[#6B5E54] hover:text-[#1F1A17]"}`,children:[M.jsx(zm,{className:"h-3.5 w-3.5"}),"Table ",r," Menu"]}),M.jsxs("button",{onClick:()=>t("reception"),className:`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${e==="reception"?"bg-white text-[#E85D2A] shadow-sm":"text-[#6B5E54] hover:text-[#1F1A17]"}`,children:[M.jsx(u0,{className:`h-3.5 w-3.5 ${he>0?"animate-bounce text-[#E85D2A]":""}`}),"Reception",he>0&&M.jsx("span",{className:"rounded-full bg-[#E85D2A] px-1.5 py-0.5 text-[10px] font-extrabold text-white",children:he})]}),M.jsxs("button",{onClick:()=>t("kitchen"),className:`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${e==="kitchen"?"bg-white text-[#E85D2A] shadow-sm":"text-[#6B5E54] hover:text-[#1F1A17]"}`,children:[M.jsx(dc,{className:"h-3.5 w-3.5"}),"Kitchen",ce>0&&M.jsx("span",{className:"rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-extrabold text-white",children:ce})]}),M.jsxs("button",{onClick:()=>t("tables"),className:`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${e==="tables"?"bg-white text-[#E85D2A] shadow-sm":"text-[#6B5E54] hover:text-[#1F1A17]"}`,children:[M.jsx(d0,{className:"h-3.5 w-3.5"}),"QR & NFC"]})]})]})}),e==="customer"&&M.jsx(ZT,{restaurantName:l,tagline:d,menu:f,toppings:g,tables:x,tableNumber:r,onSelectTable:o,tableOrders:de,onPlaceOrder:N,onPayBill:B,onSubmitReview:re}),e==="reception"&&M.jsx(JT,{orders:w,reviews:y,soundEnabled:X,onToggleSound:()=>z(F=>!F),onUpdateStatus:C}),e==="kitchen"&&M.jsx(eA,{orders:w,onUpdateStatus:C}),e==="tables"&&M.jsx(uA,{tables:x,networkIp:P,onAddTable:J,onDeleteTable:le,onPreviewTable:F=>{o(F),t("customer")}})]})}J_.createRoot(document.getElementById("root")).render(M.jsx(tn.StrictMode,{children:M.jsx(dA,{})}));
