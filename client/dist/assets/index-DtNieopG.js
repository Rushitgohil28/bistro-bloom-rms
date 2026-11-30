(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function Zg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Ku={exports:{}},Jo={},Zu={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bm;function qx(){if(bm)return _t;bm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),g=Symbol.iterator;function v(U){return U===null||typeof U!="object"?null:(U=g&&U[g]||U["@@iterator"],typeof U=="function"?U:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function M(U,ie,De){this.props=U,this.context=ie,this.refs=w,this.updater=De||_}M.prototype.isReactComponent={},M.prototype.setState=function(U,ie){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,ie,"setState")},M.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function y(){}y.prototype=M.prototype;function L(U,ie,De){this.props=U,this.context=ie,this.refs=w,this.updater=De||_}var P=L.prototype=new y;P.constructor=L,E(P,M.prototype),P.isPureReactComponent=!0;var A=Array.isArray,X=Object.prototype.hasOwnProperty,F={current:null},O={key:!0,ref:!0,__self:!0,__source:!0};function H(U,ie,De){var J,fe={},Ee=null,Se=null;if(ie!=null)for(J in ie.ref!==void 0&&(Se=ie.ref),ie.key!==void 0&&(Ee=""+ie.key),ie)X.call(ie,J)&&!O.hasOwnProperty(J)&&(fe[J]=ie[J]);var Ce=arguments.length-2;if(Ce===1)fe.children=De;else if(1<Ce){for(var Ue=Array(Ce),xe=0;xe<Ce;xe++)Ue[xe]=arguments[xe+2];fe.children=Ue}if(U&&U.defaultProps)for(J in Ce=U.defaultProps,Ce)fe[J]===void 0&&(fe[J]=Ce[J]);return{$$typeof:s,type:U,key:Ee,ref:Se,props:fe,_owner:F.current}}function N(U,ie){return{$$typeof:s,type:U.type,key:ie,ref:U.ref,props:U.props,_owner:U._owner}}function C(U){return typeof U=="object"&&U!==null&&U.$$typeof===s}function k(U){var ie={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(De){return ie[De]})}var te=/\/+/g;function Z(U,ie){return typeof U=="object"&&U!==null&&U.key!=null?k(""+U.key):ie.toString(36)}function le(U,ie,De,J,fe){var Ee=typeof U;(Ee==="undefined"||Ee==="boolean")&&(U=null);var Se=!1;if(U===null)Se=!0;else switch(Ee){case"string":case"number":Se=!0;break;case"object":switch(U.$$typeof){case s:case e:Se=!0}}if(Se)return Se=U,fe=fe(Se),U=J===""?"."+Z(Se,0):J,A(fe)?(De="",U!=null&&(De=U.replace(te,"$&/")+"/"),le(fe,ie,De,"",function(xe){return xe})):fe!=null&&(C(fe)&&(fe=N(fe,De+(!fe.key||Se&&Se.key===fe.key?"":(""+fe.key).replace(te,"$&/")+"/")+U)),ie.push(fe)),1;if(Se=0,J=J===""?".":J+":",A(U))for(var Ce=0;Ce<U.length;Ce++){Ee=U[Ce];var Ue=J+Z(Ee,Ce);Se+=le(Ee,ie,De,Ue,fe)}else if(Ue=v(U),typeof Ue=="function")for(U=Ue.call(U),Ce=0;!(Ee=U.next()).done;)Ee=Ee.value,Ue=J+Z(Ee,Ce++),Se+=le(Ee,ie,De,Ue,fe);else if(Ee==="object")throw ie=String(U),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return Se}function oe(U,ie,De){if(U==null)return U;var J=[],fe=0;return le(U,J,"","",function(Ee){return ie.call(De,Ee,fe++)}),J}function ce(U){if(U._status===-1){var ie=U._result;ie=ie(),ie.then(function(De){(U._status===0||U._status===-1)&&(U._status=1,U._result=De)},function(De){(U._status===0||U._status===-1)&&(U._status=2,U._result=De)}),U._status===-1&&(U._status=0,U._result=ie)}if(U._status===1)return U._result.default;throw U._result}var he={current:null},V={transition:null},de={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:V,ReactCurrentOwner:F};function ae(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:oe,forEach:function(U,ie,De){oe(U,function(){ie.apply(this,arguments)},De)},count:function(U){var ie=0;return oe(U,function(){ie++}),ie},toArray:function(U){return oe(U,function(ie){return ie})||[]},only:function(U){if(!C(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},_t.Component=M,_t.Fragment=t,_t.Profiler=o,_t.PureComponent=L,_t.StrictMode=r,_t.Suspense=d,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,_t.act=ae,_t.cloneElement=function(U,ie,De){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var J=E({},U.props),fe=U.key,Ee=U.ref,Se=U._owner;if(ie!=null){if(ie.ref!==void 0&&(Ee=ie.ref,Se=F.current),ie.key!==void 0&&(fe=""+ie.key),U.type&&U.type.defaultProps)var Ce=U.type.defaultProps;for(Ue in ie)X.call(ie,Ue)&&!O.hasOwnProperty(Ue)&&(J[Ue]=ie[Ue]===void 0&&Ce!==void 0?Ce[Ue]:ie[Ue])}var Ue=arguments.length-2;if(Ue===1)J.children=De;else if(1<Ue){Ce=Array(Ue);for(var xe=0;xe<Ue;xe++)Ce[xe]=arguments[xe+2];J.children=Ce}return{$$typeof:s,type:U.type,key:fe,ref:Ee,props:J,_owner:Se}},_t.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},_t.createElement=H,_t.createFactory=function(U){var ie=H.bind(null,U);return ie.type=U,ie},_t.createRef=function(){return{current:null}},_t.forwardRef=function(U){return{$$typeof:h,render:U}},_t.isValidElement=C,_t.lazy=function(U){return{$$typeof:p,_payload:{_status:-1,_result:U},_init:ce}},_t.memo=function(U,ie){return{$$typeof:f,type:U,compare:ie===void 0?null:ie}},_t.startTransition=function(U){var ie=V.transition;V.transition={};try{U()}finally{V.transition=ie}},_t.unstable_act=ae,_t.useCallback=function(U,ie){return he.current.useCallback(U,ie)},_t.useContext=function(U){return he.current.useContext(U)},_t.useDebugValue=function(){},_t.useDeferredValue=function(U){return he.current.useDeferredValue(U)},_t.useEffect=function(U,ie){return he.current.useEffect(U,ie)},_t.useId=function(){return he.current.useId()},_t.useImperativeHandle=function(U,ie,De){return he.current.useImperativeHandle(U,ie,De)},_t.useInsertionEffect=function(U,ie){return he.current.useInsertionEffect(U,ie)},_t.useLayoutEffect=function(U,ie){return he.current.useLayoutEffect(U,ie)},_t.useMemo=function(U,ie){return he.current.useMemo(U,ie)},_t.useReducer=function(U,ie,De){return he.current.useReducer(U,ie,De)},_t.useRef=function(U){return he.current.useRef(U)},_t.useState=function(U){return he.current.useState(U)},_t.useSyncExternalStore=function(U,ie,De){return he.current.useSyncExternalStore(U,ie,De)},_t.useTransition=function(){return he.current.useTransition()},_t.version="18.3.1",_t}var Am;function Ud(){return Am||(Am=1,Zu.exports=qx()),Zu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cm;function Yx(){if(Cm)return Jo;Cm=1;var s=Ud(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(h,d,f){var p,g={},v=null,_=null;f!==void 0&&(v=""+f),d.key!==void 0&&(v=""+d.key),d.ref!==void 0&&(_=d.ref);for(p in d)r.call(d,p)&&!l.hasOwnProperty(p)&&(g[p]=d[p]);if(h&&h.defaultProps)for(p in d=h.defaultProps,d)g[p]===void 0&&(g[p]=d[p]);return{$$typeof:e,type:h,key:v,ref:_,props:g,_owner:o.current}}return Jo.Fragment=t,Jo.jsx=u,Jo.jsxs=u,Jo}var Rm;function $x(){return Rm||(Rm=1,Ku.exports=Yx()),Ku.exports}var S=$x(),We=Ud();const nn=Zg(We);var wl={},Qu={exports:{}},Bn={},Ju={exports:{}},eh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pm;function Kx(){return Pm||(Pm=1,(function(s){function e(V,de){var ae=V.length;V.push(de);e:for(;0<ae;){var U=ae-1>>>1,ie=V[U];if(0<o(ie,de))V[U]=de,V[ae]=ie,ae=U;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var de=V[0],ae=V.pop();if(ae!==de){V[0]=ae;e:for(var U=0,ie=V.length,De=ie>>>1;U<De;){var J=2*(U+1)-1,fe=V[J],Ee=J+1,Se=V[Ee];if(0>o(fe,ae))Ee<ie&&0>o(Se,fe)?(V[U]=Se,V[Ee]=ae,U=Ee):(V[U]=fe,V[J]=ae,U=J);else if(Ee<ie&&0>o(Se,ae))V[U]=Se,V[Ee]=ae,U=Ee;else break e}}return de}function o(V,de){var ae=V.sortIndex-de.sortIndex;return ae!==0?ae:V.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,h=u.now();s.unstable_now=function(){return u.now()-h}}var d=[],f=[],p=1,g=null,v=3,_=!1,E=!1,w=!1,M=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(V){for(var de=t(f);de!==null;){if(de.callback===null)r(f);else if(de.startTime<=V)r(f),de.sortIndex=de.expirationTime,e(d,de);else break;de=t(f)}}function A(V){if(w=!1,P(V),!E)if(t(d)!==null)E=!0,ce(X);else{var de=t(f);de!==null&&he(A,de.startTime-V)}}function X(V,de){E=!1,w&&(w=!1,y(H),H=-1),_=!0;var ae=v;try{for(P(de),g=t(d);g!==null&&(!(g.expirationTime>de)||V&&!k());){var U=g.callback;if(typeof U=="function"){g.callback=null,v=g.priorityLevel;var ie=U(g.expirationTime<=de);de=s.unstable_now(),typeof ie=="function"?g.callback=ie:g===t(d)&&r(d),P(de)}else r(d);g=t(d)}if(g!==null)var De=!0;else{var J=t(f);J!==null&&he(A,J.startTime-de),De=!1}return De}finally{g=null,v=ae,_=!1}}var F=!1,O=null,H=-1,N=5,C=-1;function k(){return!(s.unstable_now()-C<N)}function te(){if(O!==null){var V=s.unstable_now();C=V;var de=!0;try{de=O(!0,V)}finally{de?Z():(F=!1,O=null)}}else F=!1}var Z;if(typeof L=="function")Z=function(){L(te)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,oe=le.port2;le.port1.onmessage=te,Z=function(){oe.postMessage(null)}}else Z=function(){M(te,0)};function ce(V){O=V,F||(F=!0,Z())}function he(V,de){H=M(function(){V(s.unstable_now())},de)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){E||_||(E=!0,ce(X))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(d)},s.unstable_next=function(V){switch(v){case 1:case 2:case 3:var de=3;break;default:de=v}var ae=v;v=de;try{return V()}finally{v=ae}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,de){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var ae=v;v=V;try{return de()}finally{v=ae}},s.unstable_scheduleCallback=function(V,de,ae){var U=s.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?U+ae:U):ae=U,V){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=ae+ie,V={id:p++,callback:de,priorityLevel:V,startTime:ae,expirationTime:ie,sortIndex:-1},ae>U?(V.sortIndex=ae,e(f,V),t(d)===null&&V===t(f)&&(w?(y(H),H=-1):w=!0,he(A,ae-U))):(V.sortIndex=ie,e(d,V),E||_||(E=!0,ce(X))),V},s.unstable_shouldYield=k,s.unstable_wrapCallback=function(V){var de=v;return function(){var ae=v;v=de;try{return V.apply(this,arguments)}finally{v=ae}}}})(eh)),eh}var Nm;function Zx(){return Nm||(Nm=1,Ju.exports=Kx()),Ju.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lm;function Qx(){if(Lm)return Bn;Lm=1;var s=Ud(),e=Zx();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},g={};function v(n){return d.call(g,n)?!0:d.call(p,n)?!1:f.test(n)?g[n]=!0:(p[n]=!0,!1)}function _(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,c){if(i===null||typeof i>"u"||_(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,a,c,m,x,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=m,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=x,this.removeEmptyString=T}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,L);M[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,L);M[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,L);M[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,i,a,c){var m=M.hasOwnProperty(i)?M[i]:null;(m!==null?m.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,m,c)&&(a=null),c||m===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):m.mustUseProperty?n[m.propertyName]=a===null?m.type===3?!1:"":a:(i=m.attributeName,c=m.attributeNamespace,a===null?n.removeAttribute(i):(m=m.type,a=m===3||m===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var A=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,X=Symbol.for("react.element"),F=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),k=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),oe=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),V=Symbol.iterator;function de(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var ae=Object.assign,U;function ie(n){if(U===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);U=i&&i[1]||""}return`
`+U+n}var De=!1;function J(n,i){if(!n||De)return"";De=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ne){var c=ne}Reflect.construct(n,[],i)}else{try{i.call()}catch(ne){c=ne}n.call(i.prototype)}else{try{throw Error()}catch(ne){c=ne}n()}}catch(ne){if(ne&&c&&typeof ne.stack=="string"){for(var m=ne.stack.split(`
`),x=c.stack.split(`
`),T=m.length-1,I=x.length-1;1<=T&&0<=I&&m[T]!==x[I];)I--;for(;1<=T&&0<=I;T--,I--)if(m[T]!==x[I]){if(T!==1||I!==1)do if(T--,I--,0>I||m[T]!==x[I]){var z=`
`+m[T].replace(" at new "," at ");return n.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",n.displayName)),z}while(1<=T&&0<=I);break}}}finally{De=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ie(n):""}function fe(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case O:return"Fragment";case F:return"Portal";case N:return"Profiler";case H:return"StrictMode";case Z:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case k:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case te:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case oe:return i=n.displayName||null,i!==null?i:Ee(n.type)||"Memo";case ce:i=n._payload,n=n._init;try{return Ee(n(i))}catch{}}return null}function Se(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===H?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ue(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function xe(n){var i=Ue(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var m=a.get,x=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return m.call(this)},set:function(T){c=""+T,x.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Le(n){n._valueTracker||(n._valueTracker=xe(n))}function Ve(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Ue(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function ot(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function j(n,i){var a=i.checked;return ae({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Ut(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Ce(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function xt(n,i){i=i.checked,i!=null&&P(n,"checked",i,!1)}function mt(n,i){xt(n,i);var a=Ce(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Rt(n,i.type,a):i.hasOwnProperty("defaultValue")&&Rt(n,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function et(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Rt(n,i,a){(i!=="number"||ot(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Qe=Array.isArray;function D(n,i,a,c){if(n=n.options,i){i={};for(var m=0;m<a.length;m++)i["$"+a[m]]=!0;for(a=0;a<n.length;a++)m=i.hasOwnProperty("$"+n[a].value),n[a].selected!==m&&(n[a].selected=m),m&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Ce(a),i=null,m=0;m<n.length;m++){if(n[m].value===a){n[m].selected=!0,c&&(n[m].defaultSelected=!0);return}i!==null||n[m].disabled||(i=n[m])}i!==null&&(i.selected=!0)}}function b(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return ae({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ee(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Qe(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Ce(a)}}function ge(n,i){var a=Ce(i.value),c=Ce(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ge(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,m){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,m)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function dt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Te={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=["Webkit","ms","Moz","O"];Object.keys(Te).forEach(function(n){ze.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Te[i]=Te[n]})});function tt(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Te.hasOwnProperty(n)&&Te[n]?(""+i).trim():i+"px"}function rt(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,m=tt(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,m):n[a]=m}}var ke=ae({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ft(n,i){if(i){if(ke[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function st(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function W(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ne=null,ue=null,me=null;function B(n){if(n=ko(n)){if(typeof Ne!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ba(i),Ne(n.stateNode,n.type,i))}}function ve(n){ue?me?me.push(n):me=[n]:ue=n}function Be(){if(ue){var n=ue,i=me;if(me=ue=null,B(n),i)for(n=0;n<i.length;n++)B(i[n])}}function ht(n,i){return n(i)}function zt(){}var St=!1;function Ln(n,i,a){if(St)return n(i,a);St=!0;try{return ht(n,i,a)}finally{St=!1,(ue!==null||me!==null)&&(zt(),Be())}}function An(n,i){var a=n.stateNode;if(a===null)return null;var c=Ba(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var gs=!1;if(h)try{var or={};Object.defineProperty(or,"passive",{get:function(){gs=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{gs=!1}function Fi(n,i,a,c,m,x,T,I,z){var ne=Array.prototype.slice.call(arguments,3);try{i.apply(a,ne)}catch(Me){this.onError(Me)}}var Oi=!1,Br=null,zr=!1,ar=null,_a={onError:function(n){Oi=!0,Br=n}};function vs(n,i,a,c,m,x,T,I,z){Oi=!1,Br=null,Fi.apply(_a,arguments)}function ya(n,i,a,c,m,x,T,I,z){if(vs.apply(this,arguments),Oi){if(Oi){var ne=Br;Oi=!1,Br=null}else throw Error(t(198));zr||(zr=!0,ar=ne)}}function wi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Sa(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Ma(n){if(wi(n)!==n)throw Error(t(188))}function xc(n){var i=n.alternate;if(!i){if(i=wi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var m=a.return;if(m===null)break;var x=m.alternate;if(x===null){if(c=m.return,c!==null){a=c;continue}break}if(m.child===x.child){for(x=m.child;x;){if(x===a)return Ma(m),n;if(x===c)return Ma(m),i;x=x.sibling}throw Error(t(188))}if(a.return!==c.return)a=m,c=x;else{for(var T=!1,I=m.child;I;){if(I===a){T=!0,a=m,c=x;break}if(I===c){T=!0,c=m,a=x;break}I=I.sibling}if(!T){for(I=x.child;I;){if(I===a){T=!0,a=x,c=m;break}if(I===c){T=!0,c=x,a=m;break}I=I.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function R(n){return n=xc(n),n!==null?Y(n):null}function Y(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Y(n);if(i!==null)return i;n=n.sibling}return null}var re=e.unstable_scheduleCallback,se=e.unstable_cancelCallback,$=e.unstable_shouldYield,Re=e.unstable_requestPaint,be=e.unstable_now,$e=e.unstable_getCurrentPriorityLevel,Xe=e.unstable_ImmediatePriority,at=e.unstable_UserBlockingPriority,ct=e.unstable_NormalPriority,Ke=e.unstable_LowPriority,Tt=e.unstable_IdlePriority,Dt=null,Et=null;function xn(n){if(Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(Dt,n,void 0,(n.current.flags&128)===128)}catch{}}var pt=Math.clz32?Math.clz32:Nt,Je=Math.log,ci=Math.LN2;function Nt(n){return n>>>=0,n===0?32:31-(Je(n)/ci|0)|0}var _n=64,ui=4194304;function sn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ti(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,m=n.suspendedLanes,x=n.pingedLanes,T=a&268435455;if(T!==0){var I=T&~m;I!==0?c=sn(I):(x&=T,x!==0&&(c=sn(x)))}else T=a&~m,T!==0?c=sn(T):x!==0&&(c=sn(x));if(c===0)return 0;if(i!==0&&i!==c&&(i&m)===0&&(m=c&-c,x=i&-i,m>=x||m===16&&(x&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-pt(i),m=1<<a,c|=n[a],i&=~m;return c}function Bt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Kn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,m=n.expirationTimes,x=n.pendingLanes;0<x;){var T=31-pt(x),I=1<<T,z=m[T];z===-1?((I&a)===0||(I&c)!==0)&&(m[T]=Bt(I,i)):z<=i&&(n.expiredLanes|=I),x&=~I}}function ki(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Cn(){var n=_n;return _n<<=1,(_n&4194240)===0&&(_n=64),n}function Zn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Dn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-pt(i),n[i]=a}function Ea(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var m=31-pt(a),x=1<<m;i[m]=0,c[m]=-1,n[m]=-1,a&=~x}}function _c(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-pt(a),m=1<<c;m&i|n[c]&i&&(n[c]|=i),a&=~m}}var Ft=0;function rf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var sf,yc,of,af,lf,Sc=!1,wa=[],lr=null,cr=null,ur=null,Mo=new Map,Eo=new Map,hr=[],mv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function cf(n,i){switch(n){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":Mo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Eo.delete(i.pointerId)}}function wo(n,i,a,c,m,x){return n===null||n.nativeEvent!==x?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:x,targetContainers:[m]},i!==null&&(i=ko(i),i!==null&&yc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),n)}function gv(n,i,a,c,m){switch(i){case"focusin":return lr=wo(lr,n,i,a,c,m),!0;case"dragenter":return cr=wo(cr,n,i,a,c,m),!0;case"mouseover":return ur=wo(ur,n,i,a,c,m),!0;case"pointerover":var x=m.pointerId;return Mo.set(x,wo(Mo.get(x)||null,n,i,a,c,m)),!0;case"gotpointercapture":return x=m.pointerId,Eo.set(x,wo(Eo.get(x)||null,n,i,a,c,m)),!0}return!1}function uf(n){var i=Vr(n.target);if(i!==null){var a=wi(i);if(a!==null){if(i=a.tag,i===13){if(i=Sa(a),i!==null){n.blockedOn=i,lf(n.priority,function(){of(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ta(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Ec(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Pt=c,a.target.dispatchEvent(c),Pt=null}else return i=ko(a),i!==null&&yc(i),n.blockedOn=a,!1;i.shift()}return!0}function hf(n,i,a){Ta(n)&&a.delete(i)}function vv(){Sc=!1,lr!==null&&Ta(lr)&&(lr=null),cr!==null&&Ta(cr)&&(cr=null),ur!==null&&Ta(ur)&&(ur=null),Mo.forEach(hf),Eo.forEach(hf)}function To(n,i){n.blockedOn===i&&(n.blockedOn=null,Sc||(Sc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,vv)))}function bo(n){function i(m){return To(m,n)}if(0<wa.length){To(wa[0],n);for(var a=1;a<wa.length;a++){var c=wa[a];c.blockedOn===n&&(c.blockedOn=null)}}for(lr!==null&&To(lr,n),cr!==null&&To(cr,n),ur!==null&&To(ur,n),Mo.forEach(i),Eo.forEach(i),a=0;a<hr.length;a++)c=hr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<hr.length&&(a=hr[0],a.blockedOn===null);)uf(a),a.blockedOn===null&&hr.shift()}var xs=A.ReactCurrentBatchConfig,ba=!0;function xv(n,i,a,c){var m=Ft,x=xs.transition;xs.transition=null;try{Ft=1,Mc(n,i,a,c)}finally{Ft=m,xs.transition=x}}function _v(n,i,a,c){var m=Ft,x=xs.transition;xs.transition=null;try{Ft=4,Mc(n,i,a,c)}finally{Ft=m,xs.transition=x}}function Mc(n,i,a,c){if(ba){var m=Ec(n,i,a,c);if(m===null)zc(n,i,c,Aa,a),cf(n,c);else if(gv(m,n,i,a,c))c.stopPropagation();else if(cf(n,c),i&4&&-1<mv.indexOf(n)){for(;m!==null;){var x=ko(m);if(x!==null&&sf(x),x=Ec(n,i,a,c),x===null&&zc(n,i,c,Aa,a),x===m)break;m=x}m!==null&&c.stopPropagation()}else zc(n,i,c,null,a)}}var Aa=null;function Ec(n,i,a,c){if(Aa=null,n=W(c),n=Vr(n),n!==null)if(i=wi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Sa(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Aa=n,null}function df(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($e()){case Xe:return 1;case at:return 4;case ct:case Ke:return 16;case Tt:return 536870912;default:return 16}default:return 16}}var dr=null,wc=null,Ca=null;function ff(){if(Ca)return Ca;var n,i=wc,a=i.length,c,m="value"in dr?dr.value:dr.textContent,x=m.length;for(n=0;n<a&&i[n]===m[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===m[x-c];c++);return Ca=m.slice(n,1<c?1-c:void 0)}function Ra(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Pa(){return!0}function pf(){return!1}function jn(n){function i(a,c,m,x,T){this._reactName=a,this._targetInst=m,this.type=c,this.nativeEvent=x,this.target=T,this.currentTarget=null;for(var I in n)n.hasOwnProperty(I)&&(a=n[I],this[I]=a?a(x):x[I]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?Pa:pf,this.isPropagationStopped=pf,this}return ae(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pa)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pa)},persist:function(){},isPersistent:Pa}),i}var _s={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Tc=jn(_s),Ao=ae({},_s,{view:0,detail:0}),yv=jn(Ao),bc,Ac,Co,Na=ae({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Rc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Co&&(Co&&n.type==="mousemove"?(bc=n.screenX-Co.screenX,Ac=n.screenY-Co.screenY):Ac=bc=0,Co=n),bc)},movementY:function(n){return"movementY"in n?n.movementY:Ac}}),mf=jn(Na),Sv=ae({},Na,{dataTransfer:0}),Mv=jn(Sv),Ev=ae({},Ao,{relatedTarget:0}),Cc=jn(Ev),wv=ae({},_s,{animationName:0,elapsedTime:0,pseudoElement:0}),Tv=jn(wv),bv=ae({},_s,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Av=jn(bv),Cv=ae({},_s,{data:0}),gf=jn(Cv),Rv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Pv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Lv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Nv[n])?!!i[n]:!1}function Rc(){return Lv}var Dv=ae({},Ao,{key:function(n){if(n.key){var i=Rv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ra(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Pv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Rc,charCode:function(n){return n.type==="keypress"?Ra(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ra(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Iv=jn(Dv),Uv=ae({},Na,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),vf=jn(Uv),Fv=ae({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Rc}),Ov=jn(Fv),kv=ae({},_s,{propertyName:0,elapsedTime:0,pseudoElement:0}),Bv=jn(kv),zv=ae({},Na,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Vv=jn(zv),Hv=[9,13,27,32],Pc=h&&"CompositionEvent"in window,Ro=null;h&&"documentMode"in document&&(Ro=document.documentMode);var Gv=h&&"TextEvent"in window&&!Ro,xf=h&&(!Pc||Ro&&8<Ro&&11>=Ro),_f=" ",yf=!1;function Sf(n,i){switch(n){case"keyup":return Hv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ys=!1;function jv(n,i){switch(n){case"compositionend":return Mf(i);case"keypress":return i.which!==32?null:(yf=!0,_f);case"textInput":return n=i.data,n===_f&&yf?null:n;default:return null}}function Wv(n,i){if(ys)return n==="compositionend"||!Pc&&Sf(n,i)?(n=ff(),Ca=wc=dr=null,ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return xf&&i.locale!=="ko"?null:i.data;default:return null}}var Xv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ef(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Xv[n.type]:i==="textarea"}function wf(n,i,a,c){ve(c),i=Fa(i,"onChange"),0<i.length&&(a=new Tc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Po=null,No=null;function qv(n){Hf(n,0)}function La(n){var i=Ts(n);if(Ve(i))return n}function Yv(n,i){if(n==="change")return i}var Tf=!1;if(h){var Nc;if(h){var Lc="oninput"in document;if(!Lc){var bf=document.createElement("div");bf.setAttribute("oninput","return;"),Lc=typeof bf.oninput=="function"}Nc=Lc}else Nc=!1;Tf=Nc&&(!document.documentMode||9<document.documentMode)}function Af(){Po&&(Po.detachEvent("onpropertychange",Cf),No=Po=null)}function Cf(n){if(n.propertyName==="value"&&La(No)){var i=[];wf(i,No,n,W(n)),Ln(qv,i)}}function $v(n,i,a){n==="focusin"?(Af(),Po=i,No=a,Po.attachEvent("onpropertychange",Cf)):n==="focusout"&&Af()}function Kv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return La(No)}function Zv(n,i){if(n==="click")return La(i)}function Qv(n,i){if(n==="input"||n==="change")return La(i)}function Jv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var hi=typeof Object.is=="function"?Object.is:Jv;function Lo(n,i){if(hi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var m=a[c];if(!d.call(i,m)||!hi(n[m],i[m]))return!1}return!0}function Rf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Pf(n,i){var a=Rf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Rf(a)}}function Nf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Nf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Lf(){for(var n=window,i=ot();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=ot(n.document)}return i}function Dc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function ex(n){var i=Lf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Nf(a.ownerDocument.documentElement,a)){if(c!==null&&Dc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var m=a.textContent.length,x=Math.min(c.start,m);c=c.end===void 0?x:Math.min(c.end,m),!n.extend&&x>c&&(m=c,c=x,x=m),m=Pf(a,x);var T=Pf(a,c);m&&T&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(m.node,m.offset),n.removeAllRanges(),x>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var tx=h&&"documentMode"in document&&11>=document.documentMode,Ss=null,Ic=null,Do=null,Uc=!1;function Df(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Uc||Ss==null||Ss!==ot(c)||(c=Ss,"selectionStart"in c&&Dc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Do&&Lo(Do,c)||(Do=c,c=Fa(Ic,"onSelect"),0<c.length&&(i=new Tc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Ss)))}function Da(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Ms={animationend:Da("Animation","AnimationEnd"),animationiteration:Da("Animation","AnimationIteration"),animationstart:Da("Animation","AnimationStart"),transitionend:Da("Transition","TransitionEnd")},Fc={},If={};h&&(If=document.createElement("div").style,"AnimationEvent"in window||(delete Ms.animationend.animation,delete Ms.animationiteration.animation,delete Ms.animationstart.animation),"TransitionEvent"in window||delete Ms.transitionend.transition);function Ia(n){if(Fc[n])return Fc[n];if(!Ms[n])return n;var i=Ms[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in If)return Fc[n]=i[a];return n}var Uf=Ia("animationend"),Ff=Ia("animationiteration"),Of=Ia("animationstart"),kf=Ia("transitionend"),Bf=new Map,zf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(n,i){Bf.set(n,i),l(i,[n])}for(var Oc=0;Oc<zf.length;Oc++){var kc=zf[Oc],nx=kc.toLowerCase(),ix=kc[0].toUpperCase()+kc.slice(1);fr(nx,"on"+ix)}fr(Uf,"onAnimationEnd"),fr(Ff,"onAnimationIteration"),fr(Of,"onAnimationStart"),fr("dblclick","onDoubleClick"),fr("focusin","onFocus"),fr("focusout","onBlur"),fr(kf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Io="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rx=new Set("cancel close invalid load scroll toggle".split(" ").concat(Io));function Vf(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,ya(c,i,void 0,n),n.currentTarget=null}function Hf(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],m=c.event;c=c.listeners;e:{var x=void 0;if(i)for(var T=c.length-1;0<=T;T--){var I=c[T],z=I.instance,ne=I.currentTarget;if(I=I.listener,z!==x&&m.isPropagationStopped())break e;Vf(m,I,ne),x=z}else for(T=0;T<c.length;T++){if(I=c[T],z=I.instance,ne=I.currentTarget,I=I.listener,z!==x&&m.isPropagationStopped())break e;Vf(m,I,ne),x=z}}}if(zr)throw n=ar,zr=!1,ar=null,n}function Ht(n,i){var a=i[Xc];a===void 0&&(a=i[Xc]=new Set);var c=n+"__bubble";a.has(c)||(Gf(i,n,2,!1),a.add(c))}function Bc(n,i,a){var c=0;i&&(c|=4),Gf(a,n,c,i)}var Ua="_reactListening"+Math.random().toString(36).slice(2);function Uo(n){if(!n[Ua]){n[Ua]=!0,r.forEach(function(a){a!=="selectionchange"&&(rx.has(a)||Bc(a,!1,n),Bc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ua]||(i[Ua]=!0,Bc("selectionchange",!1,i))}}function Gf(n,i,a,c){switch(df(i)){case 1:var m=xv;break;case 4:m=_v;break;default:m=Mc}a=m.bind(null,i,a,n),m=void 0,!gs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),c?m!==void 0?n.addEventListener(i,a,{capture:!0,passive:m}):n.addEventListener(i,a,!0):m!==void 0?n.addEventListener(i,a,{passive:m}):n.addEventListener(i,a,!1)}function zc(n,i,a,c,m){var x=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var I=c.stateNode.containerInfo;if(I===m||I.nodeType===8&&I.parentNode===m)break;if(T===4)for(T=c.return;T!==null;){var z=T.tag;if((z===3||z===4)&&(z=T.stateNode.containerInfo,z===m||z.nodeType===8&&z.parentNode===m))return;T=T.return}for(;I!==null;){if(T=Vr(I),T===null)return;if(z=T.tag,z===5||z===6){c=x=T;continue e}I=I.parentNode}}c=c.return}Ln(function(){var ne=x,Me=W(a),we=[];e:{var ye=Bf.get(n);if(ye!==void 0){var Oe=Tc,je=n;switch(n){case"keypress":if(Ra(a)===0)break e;case"keydown":case"keyup":Oe=Iv;break;case"focusin":je="focus",Oe=Cc;break;case"focusout":je="blur",Oe=Cc;break;case"beforeblur":case"afterblur":Oe=Cc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Oe=mf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Oe=Mv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Oe=Ov;break;case Uf:case Ff:case Of:Oe=Tv;break;case kf:Oe=Bv;break;case"scroll":Oe=yv;break;case"wheel":Oe=Vv;break;case"copy":case"cut":case"paste":Oe=Av;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Oe=vf}var qe=(i&4)!==0,Jt=!qe&&n==="scroll",K=qe?ye!==null?ye+"Capture":null:ye;qe=[];for(var G=ne,Q;G!==null;){Q=G;var Ae=Q.stateNode;if(Q.tag===5&&Ae!==null&&(Q=Ae,K!==null&&(Ae=An(G,K),Ae!=null&&qe.push(Fo(G,Ae,Q)))),Jt)break;G=G.return}0<qe.length&&(ye=new Oe(ye,je,null,a,Me),we.push({event:ye,listeners:qe}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",Oe=n==="mouseout"||n==="pointerout",ye&&a!==Pt&&(je=a.relatedTarget||a.fromElement)&&(Vr(je)||je[Bi]))break e;if((Oe||ye)&&(ye=Me.window===Me?Me:(ye=Me.ownerDocument)?ye.defaultView||ye.parentWindow:window,Oe?(je=a.relatedTarget||a.toElement,Oe=ne,je=je?Vr(je):null,je!==null&&(Jt=wi(je),je!==Jt||je.tag!==5&&je.tag!==6)&&(je=null)):(Oe=null,je=ne),Oe!==je)){if(qe=mf,Ae="onMouseLeave",K="onMouseEnter",G="mouse",(n==="pointerout"||n==="pointerover")&&(qe=vf,Ae="onPointerLeave",K="onPointerEnter",G="pointer"),Jt=Oe==null?ye:Ts(Oe),Q=je==null?ye:Ts(je),ye=new qe(Ae,G+"leave",Oe,a,Me),ye.target=Jt,ye.relatedTarget=Q,Ae=null,Vr(Me)===ne&&(qe=new qe(K,G+"enter",je,a,Me),qe.target=Q,qe.relatedTarget=Jt,Ae=qe),Jt=Ae,Oe&&je)t:{for(qe=Oe,K=je,G=0,Q=qe;Q;Q=Es(Q))G++;for(Q=0,Ae=K;Ae;Ae=Es(Ae))Q++;for(;0<G-Q;)qe=Es(qe),G--;for(;0<Q-G;)K=Es(K),Q--;for(;G--;){if(qe===K||K!==null&&qe===K.alternate)break t;qe=Es(qe),K=Es(K)}qe=null}else qe=null;Oe!==null&&jf(we,ye,Oe,qe,!1),je!==null&&Jt!==null&&jf(we,Jt,je,qe,!0)}}e:{if(ye=ne?Ts(ne):window,Oe=ye.nodeName&&ye.nodeName.toLowerCase(),Oe==="select"||Oe==="input"&&ye.type==="file")var Ze=Yv;else if(Ef(ye))if(Tf)Ze=Qv;else{Ze=Kv;var nt=$v}else(Oe=ye.nodeName)&&Oe.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Ze=Zv);if(Ze&&(Ze=Ze(n,ne))){wf(we,Ze,a,Me);break e}nt&&nt(n,ye,ne),n==="focusout"&&(nt=ye._wrapperState)&&nt.controlled&&ye.type==="number"&&Rt(ye,"number",ye.value)}switch(nt=ne?Ts(ne):window,n){case"focusin":(Ef(nt)||nt.contentEditable==="true")&&(Ss=nt,Ic=ne,Do=null);break;case"focusout":Do=Ic=Ss=null;break;case"mousedown":Uc=!0;break;case"contextmenu":case"mouseup":case"dragend":Uc=!1,Df(we,a,Me);break;case"selectionchange":if(tx)break;case"keydown":case"keyup":Df(we,a,Me)}var it;if(Pc)e:{switch(n){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else ys?Sf(n,a)&&(lt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(lt="onCompositionStart");lt&&(xf&&a.locale!=="ko"&&(ys||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&ys&&(it=ff()):(dr=Me,wc="value"in dr?dr.value:dr.textContent,ys=!0)),nt=Fa(ne,lt),0<nt.length&&(lt=new gf(lt,n,null,a,Me),we.push({event:lt,listeners:nt}),it?lt.data=it:(it=Mf(a),it!==null&&(lt.data=it)))),(it=Gv?jv(n,a):Wv(n,a))&&(ne=Fa(ne,"onBeforeInput"),0<ne.length&&(Me=new gf("onBeforeInput","beforeinput",null,a,Me),we.push({event:Me,listeners:ne}),Me.data=it))}Hf(we,i)})}function Fo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Fa(n,i){for(var a=i+"Capture",c=[];n!==null;){var m=n,x=m.stateNode;m.tag===5&&x!==null&&(m=x,x=An(n,a),x!=null&&c.unshift(Fo(n,x,m)),x=An(n,i),x!=null&&c.push(Fo(n,x,m))),n=n.return}return c}function Es(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function jf(n,i,a,c,m){for(var x=i._reactName,T=[];a!==null&&a!==c;){var I=a,z=I.alternate,ne=I.stateNode;if(z!==null&&z===c)break;I.tag===5&&ne!==null&&(I=ne,m?(z=An(a,x),z!=null&&T.unshift(Fo(a,z,I))):m||(z=An(a,x),z!=null&&T.push(Fo(a,z,I)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var sx=/\r\n?/g,ox=/\u0000|\uFFFD/g;function Wf(n){return(typeof n=="string"?n:""+n).replace(sx,`
`).replace(ox,"")}function Oa(n,i,a){if(i=Wf(i),Wf(n)!==i&&a)throw Error(t(425))}function ka(){}var Vc=null,Hc=null;function Gc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var jc=typeof setTimeout=="function"?setTimeout:void 0,ax=typeof clearTimeout=="function"?clearTimeout:void 0,Xf=typeof Promise=="function"?Promise:void 0,lx=typeof queueMicrotask=="function"?queueMicrotask:typeof Xf<"u"?function(n){return Xf.resolve(null).then(n).catch(cx)}:jc;function cx(n){setTimeout(function(){throw n})}function Wc(n,i){var a=i,c=0;do{var m=a.nextSibling;if(n.removeChild(a),m&&m.nodeType===8)if(a=m.data,a==="/$"){if(c===0){n.removeChild(m),bo(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=m}while(a);bo(i)}function pr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function qf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var ws=Math.random().toString(36).slice(2),bi="__reactFiber$"+ws,Oo="__reactProps$"+ws,Bi="__reactContainer$"+ws,Xc="__reactEvents$"+ws,ux="__reactListeners$"+ws,hx="__reactHandles$"+ws;function Vr(n){var i=n[bi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Bi]||a[bi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=qf(n);n!==null;){if(a=n[bi])return a;n=qf(n)}return i}n=a,a=n.parentNode}return null}function ko(n){return n=n[bi]||n[Bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ts(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ba(n){return n[Oo]||null}var qc=[],bs=-1;function mr(n){return{current:n}}function Gt(n){0>bs||(n.current=qc[bs],qc[bs]=null,bs--)}function Vt(n,i){bs++,qc[bs]=n.current,n.current=i}var gr={},yn=mr(gr),In=mr(!1),Hr=gr;function As(n,i){var a=n.type.contextTypes;if(!a)return gr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var m={},x;for(x in a)m[x]=i[x];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=m),m}function Un(n){return n=n.childContextTypes,n!=null}function za(){Gt(In),Gt(yn)}function Yf(n,i,a){if(yn.current!==gr)throw Error(t(168));Vt(yn,i),Vt(In,a)}function $f(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var m in c)if(!(m in i))throw Error(t(108,Se(n)||"Unknown",m));return ae({},a,c)}function Va(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||gr,Hr=yn.current,Vt(yn,n),Vt(In,In.current),!0}function Kf(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=$f(n,i,Hr),c.__reactInternalMemoizedMergedChildContext=n,Gt(In),Gt(yn),Vt(yn,n)):Gt(In),Vt(In,a)}var zi=null,Ha=!1,Yc=!1;function Zf(n){zi===null?zi=[n]:zi.push(n)}function dx(n){Ha=!0,Zf(n)}function vr(){if(!Yc&&zi!==null){Yc=!0;var n=0,i=Ft;try{var a=zi;for(Ft=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}zi=null,Ha=!1}catch(m){throw zi!==null&&(zi=zi.slice(n+1)),re(Xe,vr),m}finally{Ft=i,Yc=!1}}return null}var Cs=[],Rs=0,Ga=null,ja=0,Qn=[],Jn=0,Gr=null,Vi=1,Hi="";function jr(n,i){Cs[Rs++]=ja,Cs[Rs++]=Ga,Ga=n,ja=i}function Qf(n,i,a){Qn[Jn++]=Vi,Qn[Jn++]=Hi,Qn[Jn++]=Gr,Gr=n;var c=Vi;n=Hi;var m=32-pt(c)-1;c&=~(1<<m),a+=1;var x=32-pt(i)+m;if(30<x){var T=m-m%5;x=(c&(1<<T)-1).toString(32),c>>=T,m-=T,Vi=1<<32-pt(i)+m|a<<m|c,Hi=x+n}else Vi=1<<x|a<<m|c,Hi=n}function $c(n){n.return!==null&&(jr(n,1),Qf(n,1,0))}function Kc(n){for(;n===Ga;)Ga=Cs[--Rs],Cs[Rs]=null,ja=Cs[--Rs],Cs[Rs]=null;for(;n===Gr;)Gr=Qn[--Jn],Qn[Jn]=null,Hi=Qn[--Jn],Qn[Jn]=null,Vi=Qn[--Jn],Qn[Jn]=null}var Wn=null,Xn=null,Wt=!1,di=null;function Jf(n,i){var a=ii(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function ep(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Wn=n,Xn=pr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Wn=n,Xn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Gr!==null?{id:Vi,overflow:Hi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ii(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Wn=n,Xn=null,!0):!1;default:return!1}}function Zc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Qc(n){if(Wt){var i=Xn;if(i){var a=i;if(!ep(n,i)){if(Zc(n))throw Error(t(418));i=pr(a.nextSibling);var c=Wn;i&&ep(n,i)?Jf(c,a):(n.flags=n.flags&-4097|2,Wt=!1,Wn=n)}}else{if(Zc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Wt=!1,Wn=n}}}function tp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Wn=n}function Wa(n){if(n!==Wn)return!1;if(!Wt)return tp(n),Wt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Gc(n.type,n.memoizedProps)),i&&(i=Xn)){if(Zc(n))throw np(),Error(t(418));for(;i;)Jf(n,i),i=pr(i.nextSibling)}if(tp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Xn=pr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Xn=null}}else Xn=Wn?pr(n.stateNode.nextSibling):null;return!0}function np(){for(var n=Xn;n;)n=pr(n.nextSibling)}function Ps(){Xn=Wn=null,Wt=!1}function Jc(n){di===null?di=[n]:di.push(n)}var fx=A.ReactCurrentBatchConfig;function Bo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var m=c,x=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(T){var I=m.refs;T===null?delete I[x]:I[x]=T},i._stringRef=x,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Xa(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function ip(n){var i=n._init;return i(n._payload)}function rp(n){function i(K,G){if(n){var Q=K.deletions;Q===null?(K.deletions=[G],K.flags|=16):Q.push(G)}}function a(K,G){if(!n)return null;for(;G!==null;)i(K,G),G=G.sibling;return null}function c(K,G){for(K=new Map;G!==null;)G.key!==null?K.set(G.key,G):K.set(G.index,G),G=G.sibling;return K}function m(K,G){return K=Tr(K,G),K.index=0,K.sibling=null,K}function x(K,G,Q){return K.index=Q,n?(Q=K.alternate,Q!==null?(Q=Q.index,Q<G?(K.flags|=2,G):Q):(K.flags|=2,G)):(K.flags|=1048576,G)}function T(K){return n&&K.alternate===null&&(K.flags|=2),K}function I(K,G,Q,Ae){return G===null||G.tag!==6?(G=ju(Q,K.mode,Ae),G.return=K,G):(G=m(G,Q),G.return=K,G)}function z(K,G,Q,Ae){var Ze=Q.type;return Ze===O?Me(K,G,Q.props.children,Ae,Q.key):G!==null&&(G.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ce&&ip(Ze)===G.type)?(Ae=m(G,Q.props),Ae.ref=Bo(K,G,Q),Ae.return=K,Ae):(Ae=gl(Q.type,Q.key,Q.props,null,K.mode,Ae),Ae.ref=Bo(K,G,Q),Ae.return=K,Ae)}function ne(K,G,Q,Ae){return G===null||G.tag!==4||G.stateNode.containerInfo!==Q.containerInfo||G.stateNode.implementation!==Q.implementation?(G=Wu(Q,K.mode,Ae),G.return=K,G):(G=m(G,Q.children||[]),G.return=K,G)}function Me(K,G,Q,Ae,Ze){return G===null||G.tag!==7?(G=Qr(Q,K.mode,Ae,Ze),G.return=K,G):(G=m(G,Q),G.return=K,G)}function we(K,G,Q){if(typeof G=="string"&&G!==""||typeof G=="number")return G=ju(""+G,K.mode,Q),G.return=K,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case X:return Q=gl(G.type,G.key,G.props,null,K.mode,Q),Q.ref=Bo(K,null,G),Q.return=K,Q;case F:return G=Wu(G,K.mode,Q),G.return=K,G;case ce:var Ae=G._init;return we(K,Ae(G._payload),Q)}if(Qe(G)||de(G))return G=Qr(G,K.mode,Q,null),G.return=K,G;Xa(K,G)}return null}function ye(K,G,Q,Ae){var Ze=G!==null?G.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number")return Ze!==null?null:I(K,G,""+Q,Ae);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case X:return Q.key===Ze?z(K,G,Q,Ae):null;case F:return Q.key===Ze?ne(K,G,Q,Ae):null;case ce:return Ze=Q._init,ye(K,G,Ze(Q._payload),Ae)}if(Qe(Q)||de(Q))return Ze!==null?null:Me(K,G,Q,Ae,null);Xa(K,Q)}return null}function Oe(K,G,Q,Ae,Ze){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return K=K.get(Q)||null,I(G,K,""+Ae,Ze);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case X:return K=K.get(Ae.key===null?Q:Ae.key)||null,z(G,K,Ae,Ze);case F:return K=K.get(Ae.key===null?Q:Ae.key)||null,ne(G,K,Ae,Ze);case ce:var nt=Ae._init;return Oe(K,G,Q,nt(Ae._payload),Ze)}if(Qe(Ae)||de(Ae))return K=K.get(Q)||null,Me(G,K,Ae,Ze,null);Xa(G,Ae)}return null}function je(K,G,Q,Ae){for(var Ze=null,nt=null,it=G,lt=G=0,fn=null;it!==null&&lt<Q.length;lt++){it.index>lt?(fn=it,it=null):fn=it.sibling;var Lt=ye(K,it,Q[lt],Ae);if(Lt===null){it===null&&(it=fn);break}n&&it&&Lt.alternate===null&&i(K,it),G=x(Lt,G,lt),nt===null?Ze=Lt:nt.sibling=Lt,nt=Lt,it=fn}if(lt===Q.length)return a(K,it),Wt&&jr(K,lt),Ze;if(it===null){for(;lt<Q.length;lt++)it=we(K,Q[lt],Ae),it!==null&&(G=x(it,G,lt),nt===null?Ze=it:nt.sibling=it,nt=it);return Wt&&jr(K,lt),Ze}for(it=c(K,it);lt<Q.length;lt++)fn=Oe(it,K,lt,Q[lt],Ae),fn!==null&&(n&&fn.alternate!==null&&it.delete(fn.key===null?lt:fn.key),G=x(fn,G,lt),nt===null?Ze=fn:nt.sibling=fn,nt=fn);return n&&it.forEach(function(br){return i(K,br)}),Wt&&jr(K,lt),Ze}function qe(K,G,Q,Ae){var Ze=de(Q);if(typeof Ze!="function")throw Error(t(150));if(Q=Ze.call(Q),Q==null)throw Error(t(151));for(var nt=Ze=null,it=G,lt=G=0,fn=null,Lt=Q.next();it!==null&&!Lt.done;lt++,Lt=Q.next()){it.index>lt?(fn=it,it=null):fn=it.sibling;var br=ye(K,it,Lt.value,Ae);if(br===null){it===null&&(it=fn);break}n&&it&&br.alternate===null&&i(K,it),G=x(br,G,lt),nt===null?Ze=br:nt.sibling=br,nt=br,it=fn}if(Lt.done)return a(K,it),Wt&&jr(K,lt),Ze;if(it===null){for(;!Lt.done;lt++,Lt=Q.next())Lt=we(K,Lt.value,Ae),Lt!==null&&(G=x(Lt,G,lt),nt===null?Ze=Lt:nt.sibling=Lt,nt=Lt);return Wt&&jr(K,lt),Ze}for(it=c(K,it);!Lt.done;lt++,Lt=Q.next())Lt=Oe(it,K,lt,Lt.value,Ae),Lt!==null&&(n&&Lt.alternate!==null&&it.delete(Lt.key===null?lt:Lt.key),G=x(Lt,G,lt),nt===null?Ze=Lt:nt.sibling=Lt,nt=Lt);return n&&it.forEach(function(Xx){return i(K,Xx)}),Wt&&jr(K,lt),Ze}function Jt(K,G,Q,Ae){if(typeof Q=="object"&&Q!==null&&Q.type===O&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case X:e:{for(var Ze=Q.key,nt=G;nt!==null;){if(nt.key===Ze){if(Ze=Q.type,Ze===O){if(nt.tag===7){a(K,nt.sibling),G=m(nt,Q.props.children),G.return=K,K=G;break e}}else if(nt.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ce&&ip(Ze)===nt.type){a(K,nt.sibling),G=m(nt,Q.props),G.ref=Bo(K,nt,Q),G.return=K,K=G;break e}a(K,nt);break}else i(K,nt);nt=nt.sibling}Q.type===O?(G=Qr(Q.props.children,K.mode,Ae,Q.key),G.return=K,K=G):(Ae=gl(Q.type,Q.key,Q.props,null,K.mode,Ae),Ae.ref=Bo(K,G,Q),Ae.return=K,K=Ae)}return T(K);case F:e:{for(nt=Q.key;G!==null;){if(G.key===nt)if(G.tag===4&&G.stateNode.containerInfo===Q.containerInfo&&G.stateNode.implementation===Q.implementation){a(K,G.sibling),G=m(G,Q.children||[]),G.return=K,K=G;break e}else{a(K,G);break}else i(K,G);G=G.sibling}G=Wu(Q,K.mode,Ae),G.return=K,K=G}return T(K);case ce:return nt=Q._init,Jt(K,G,nt(Q._payload),Ae)}if(Qe(Q))return je(K,G,Q,Ae);if(de(Q))return qe(K,G,Q,Ae);Xa(K,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"?(Q=""+Q,G!==null&&G.tag===6?(a(K,G.sibling),G=m(G,Q),G.return=K,K=G):(a(K,G),G=ju(Q,K.mode,Ae),G.return=K,K=G),T(K)):a(K,G)}return Jt}var Ns=rp(!0),sp=rp(!1),qa=mr(null),Ya=null,Ls=null,eu=null;function tu(){eu=Ls=Ya=null}function nu(n){var i=qa.current;Gt(qa),n._currentValue=i}function iu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Ds(n,i){Ya=n,eu=Ls=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Fn=!0),n.firstContext=null)}function ei(n){var i=n._currentValue;if(eu!==n)if(n={context:n,memoizedValue:i,next:null},Ls===null){if(Ya===null)throw Error(t(308));Ls=n,Ya.dependencies={lanes:0,firstContext:n}}else Ls=Ls.next=n;return i}var Wr=null;function ru(n){Wr===null?Wr=[n]:Wr.push(n)}function op(n,i,a,c){var m=i.interleaved;return m===null?(a.next=a,ru(i)):(a.next=m.next,m.next=a),i.interleaved=a,Gi(n,c)}function Gi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var xr=!1;function su(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ap(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ji(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function _r(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(At&2)!==0){var m=c.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),c.pending=i,Gi(n,a)}return m=c.interleaved,m===null?(i.next=i,ru(c)):(i.next=m.next,m.next=i),c.interleaved=i,Gi(n,a)}function $a(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,_c(n,a)}}function lp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var m=null,x=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};x===null?m=x=T:x=x.next=T,a=a.next}while(a!==null);x===null?m=x=i:x=x.next=i}else m=x=i;a={baseState:c.baseState,firstBaseUpdate:m,lastBaseUpdate:x,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Ka(n,i,a,c){var m=n.updateQueue;xr=!1;var x=m.firstBaseUpdate,T=m.lastBaseUpdate,I=m.shared.pending;if(I!==null){m.shared.pending=null;var z=I,ne=z.next;z.next=null,T===null?x=ne:T.next=ne,T=z;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,I=Me.lastBaseUpdate,I!==T&&(I===null?Me.firstBaseUpdate=ne:I.next=ne,Me.lastBaseUpdate=z))}if(x!==null){var we=m.baseState;T=0,Me=ne=z=null,I=x;do{var ye=I.lane,Oe=I.eventTime;if((c&ye)===ye){Me!==null&&(Me=Me.next={eventTime:Oe,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var je=n,qe=I;switch(ye=i,Oe=a,qe.tag){case 1:if(je=qe.payload,typeof je=="function"){we=je.call(Oe,we,ye);break e}we=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=qe.payload,ye=typeof je=="function"?je.call(Oe,we,ye):je,ye==null)break e;we=ae({},we,ye);break e;case 2:xr=!0}}I.callback!==null&&I.lane!==0&&(n.flags|=64,ye=m.effects,ye===null?m.effects=[I]:ye.push(I))}else Oe={eventTime:Oe,lane:ye,tag:I.tag,payload:I.payload,callback:I.callback,next:null},Me===null?(ne=Me=Oe,z=we):Me=Me.next=Oe,T|=ye;if(I=I.next,I===null){if(I=m.shared.pending,I===null)break;ye=I,I=ye.next,ye.next=null,m.lastBaseUpdate=ye,m.shared.pending=null}}while(!0);if(Me===null&&(z=we),m.baseState=z,m.firstBaseUpdate=ne,m.lastBaseUpdate=Me,i=m.shared.interleaved,i!==null){m=i;do T|=m.lane,m=m.next;while(m!==i)}else x===null&&(m.shared.lanes=0);Yr|=T,n.lanes=T,n.memoizedState=we}}function cp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],m=c.callback;if(m!==null){if(c.callback=null,c=a,typeof m!="function")throw Error(t(191,m));m.call(c)}}}var zo={},Ai=mr(zo),Vo=mr(zo),Ho=mr(zo);function Xr(n){if(n===zo)throw Error(t(174));return n}function ou(n,i){switch(Vt(Ho,i),Vt(Vo,n),Vt(Ai,zo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ge(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ge(i,n)}Gt(Ai),Vt(Ai,i)}function Is(){Gt(Ai),Gt(Vo),Gt(Ho)}function up(n){Xr(Ho.current);var i=Xr(Ai.current),a=Ge(i,n.type);i!==a&&(Vt(Vo,n),Vt(Ai,a))}function au(n){Vo.current===n&&(Gt(Ai),Gt(Vo))}var Xt=mr(0);function Za(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var lu=[];function cu(){for(var n=0;n<lu.length;n++)lu[n]._workInProgressVersionPrimary=null;lu.length=0}var Qa=A.ReactCurrentDispatcher,uu=A.ReactCurrentBatchConfig,qr=0,qt=null,on=null,hn=null,Ja=!1,Go=!1,jo=0,px=0;function Sn(){throw Error(t(321))}function hu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!hi(n[a],i[a]))return!1;return!0}function du(n,i,a,c,m,x){if(qr=x,qt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Qa.current=n===null||n.memoizedState===null?xx:_x,n=a(c,m),Go){x=0;do{if(Go=!1,jo=0,25<=x)throw Error(t(301));x+=1,hn=on=null,i.updateQueue=null,Qa.current=yx,n=a(c,m)}while(Go)}if(Qa.current=nl,i=on!==null&&on.next!==null,qr=0,hn=on=qt=null,Ja=!1,i)throw Error(t(300));return n}function fu(){var n=jo!==0;return jo=0,n}function Ci(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?qt.memoizedState=hn=n:hn=hn.next=n,hn}function ti(){if(on===null){var n=qt.alternate;n=n!==null?n.memoizedState:null}else n=on.next;var i=hn===null?qt.memoizedState:hn.next;if(i!==null)hn=i,on=n;else{if(n===null)throw Error(t(310));on=n,n={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},hn===null?qt.memoizedState=hn=n:hn=hn.next=n}return hn}function Wo(n,i){return typeof i=="function"?i(n):i}function pu(n){var i=ti(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=on,m=c.baseQueue,x=a.pending;if(x!==null){if(m!==null){var T=m.next;m.next=x.next,x.next=T}c.baseQueue=m=x,a.pending=null}if(m!==null){x=m.next,c=c.baseState;var I=T=null,z=null,ne=x;do{var Me=ne.lane;if((qr&Me)===Me)z!==null&&(z=z.next={lane:0,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),c=ne.hasEagerState?ne.eagerState:n(c,ne.action);else{var we={lane:Me,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null};z===null?(I=z=we,T=c):z=z.next=we,qt.lanes|=Me,Yr|=Me}ne=ne.next}while(ne!==null&&ne!==x);z===null?T=c:z.next=I,hi(c,i.memoizedState)||(Fn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=z,a.lastRenderedState=c}if(n=a.interleaved,n!==null){m=n;do x=m.lane,qt.lanes|=x,Yr|=x,m=m.next;while(m!==n)}else m===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function mu(n){var i=ti(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,m=a.pending,x=i.memoizedState;if(m!==null){a.pending=null;var T=m=m.next;do x=n(x,T.action),T=T.next;while(T!==m);hi(x,i.memoizedState)||(Fn=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),a.lastRenderedState=x}return[x,c]}function hp(){}function dp(n,i){var a=qt,c=ti(),m=i(),x=!hi(c.memoizedState,m);if(x&&(c.memoizedState=m,Fn=!0),c=c.queue,gu(mp.bind(null,a,c,n),[n]),c.getSnapshot!==i||x||hn!==null&&hn.memoizedState.tag&1){if(a.flags|=2048,Xo(9,pp.bind(null,a,c,m,i),void 0,null),dn===null)throw Error(t(349));(qr&30)!==0||fp(a,i,m)}return m}function fp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function pp(n,i,a,c){i.value=a,i.getSnapshot=c,gp(i)&&vp(n)}function mp(n,i,a){return a(function(){gp(i)&&vp(n)})}function gp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!hi(n,a)}catch{return!0}}function vp(n){var i=Gi(n,1);i!==null&&gi(i,n,1,-1)}function xp(n){var i=Ci();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wo,lastRenderedState:n},i.queue=n,n=n.dispatch=vx.bind(null,qt,n),[i.memoizedState,n]}function Xo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function _p(){return ti().memoizedState}function el(n,i,a,c){var m=Ci();qt.flags|=n,m.memoizedState=Xo(1|i,a,void 0,c===void 0?null:c)}function tl(n,i,a,c){var m=ti();c=c===void 0?null:c;var x=void 0;if(on!==null){var T=on.memoizedState;if(x=T.destroy,c!==null&&hu(c,T.deps)){m.memoizedState=Xo(i,a,x,c);return}}qt.flags|=n,m.memoizedState=Xo(1|i,a,x,c)}function yp(n,i){return el(8390656,8,n,i)}function gu(n,i){return tl(2048,8,n,i)}function Sp(n,i){return tl(4,2,n,i)}function Mp(n,i){return tl(4,4,n,i)}function Ep(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function wp(n,i,a){return a=a!=null?a.concat([n]):null,tl(4,4,Ep.bind(null,i,n),a)}function vu(){}function Tp(n,i){var a=ti();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&hu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function bp(n,i){var a=ti();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&hu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Ap(n,i,a){return(qr&21)===0?(n.baseState&&(n.baseState=!1,Fn=!0),n.memoizedState=a):(hi(a,i)||(a=Cn(),qt.lanes|=a,Yr|=a,n.baseState=!0),i)}function mx(n,i){var a=Ft;Ft=a!==0&&4>a?a:4,n(!0);var c=uu.transition;uu.transition={};try{n(!1),i()}finally{Ft=a,uu.transition=c}}function Cp(){return ti().memoizedState}function gx(n,i,a){var c=Er(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Rp(n))Pp(i,a);else if(a=op(n,i,a,c),a!==null){var m=Pn();gi(a,n,c,m),Np(a,i,c)}}function vx(n,i,a){var c=Er(n),m={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Rp(n))Pp(i,m);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var T=i.lastRenderedState,I=x(T,a);if(m.hasEagerState=!0,m.eagerState=I,hi(I,T)){var z=i.interleaved;z===null?(m.next=m,ru(i)):(m.next=z.next,z.next=m),i.interleaved=m;return}}catch{}finally{}a=op(n,i,m,c),a!==null&&(m=Pn(),gi(a,n,c,m),Np(a,i,c))}}function Rp(n){var i=n.alternate;return n===qt||i!==null&&i===qt}function Pp(n,i){Go=Ja=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Np(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,_c(n,a)}}var nl={readContext:ei,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useInsertionEffect:Sn,useLayoutEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useMutableSource:Sn,useSyncExternalStore:Sn,useId:Sn,unstable_isNewReconciler:!1},xx={readContext:ei,useCallback:function(n,i){return Ci().memoizedState=[n,i===void 0?null:i],n},useContext:ei,useEffect:yp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,el(4194308,4,Ep.bind(null,i,n),a)},useLayoutEffect:function(n,i){return el(4194308,4,n,i)},useInsertionEffect:function(n,i){return el(4,2,n,i)},useMemo:function(n,i){var a=Ci();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ci();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=gx.bind(null,qt,n),[c.memoizedState,n]},useRef:function(n){var i=Ci();return n={current:n},i.memoizedState=n},useState:xp,useDebugValue:vu,useDeferredValue:function(n){return Ci().memoizedState=n},useTransition:function(){var n=xp(!1),i=n[0];return n=mx.bind(null,n[1]),Ci().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=qt,m=Ci();if(Wt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),dn===null)throw Error(t(349));(qr&30)!==0||fp(c,i,a)}m.memoizedState=a;var x={value:a,getSnapshot:i};return m.queue=x,yp(mp.bind(null,c,x,n),[n]),c.flags|=2048,Xo(9,pp.bind(null,c,x,a,i),void 0,null),a},useId:function(){var n=Ci(),i=dn.identifierPrefix;if(Wt){var a=Hi,c=Vi;a=(c&~(1<<32-pt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=jo++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=px++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},_x={readContext:ei,useCallback:Tp,useContext:ei,useEffect:gu,useImperativeHandle:wp,useInsertionEffect:Sp,useLayoutEffect:Mp,useMemo:bp,useReducer:pu,useRef:_p,useState:function(){return pu(Wo)},useDebugValue:vu,useDeferredValue:function(n){var i=ti();return Ap(i,on.memoizedState,n)},useTransition:function(){var n=pu(Wo)[0],i=ti().memoizedState;return[n,i]},useMutableSource:hp,useSyncExternalStore:dp,useId:Cp,unstable_isNewReconciler:!1},yx={readContext:ei,useCallback:Tp,useContext:ei,useEffect:gu,useImperativeHandle:wp,useInsertionEffect:Sp,useLayoutEffect:Mp,useMemo:bp,useReducer:mu,useRef:_p,useState:function(){return mu(Wo)},useDebugValue:vu,useDeferredValue:function(n){var i=ti();return on===null?i.memoizedState=n:Ap(i,on.memoizedState,n)},useTransition:function(){var n=mu(Wo)[0],i=ti().memoizedState;return[n,i]},useMutableSource:hp,useSyncExternalStore:dp,useId:Cp,unstable_isNewReconciler:!1};function fi(n,i){if(n&&n.defaultProps){i=ae({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function xu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:ae({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var il={isMounted:function(n){return(n=n._reactInternals)?wi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Pn(),m=Er(n),x=ji(c,m);x.payload=i,a!=null&&(x.callback=a),i=_r(n,x,m),i!==null&&(gi(i,n,m,c),$a(i,n,m))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Pn(),m=Er(n),x=ji(c,m);x.tag=1,x.payload=i,a!=null&&(x.callback=a),i=_r(n,x,m),i!==null&&(gi(i,n,m,c),$a(i,n,m))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Pn(),c=Er(n),m=ji(a,c);m.tag=2,i!=null&&(m.callback=i),i=_r(n,m,c),i!==null&&(gi(i,n,c,a),$a(i,n,c))}};function Lp(n,i,a,c,m,x,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,x,T):i.prototype&&i.prototype.isPureReactComponent?!Lo(a,c)||!Lo(m,x):!0}function Dp(n,i,a){var c=!1,m=gr,x=i.contextType;return typeof x=="object"&&x!==null?x=ei(x):(m=Un(i)?Hr:yn.current,c=i.contextTypes,x=(c=c!=null)?As(n,m):gr),i=new i(a,x),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=il,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=x),i}function Ip(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&il.enqueueReplaceState(i,i.state,null)}function _u(n,i,a,c){var m=n.stateNode;m.props=a,m.state=n.memoizedState,m.refs={},su(n);var x=i.contextType;typeof x=="object"&&x!==null?m.context=ei(x):(x=Un(i)?Hr:yn.current,m.context=As(n,x)),m.state=n.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(xu(n,i,x,a),m.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(i=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),i!==m.state&&il.enqueueReplaceState(m,m.state,null),Ka(n,a,m,c),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function Us(n,i){try{var a="",c=i;do a+=fe(c),c=c.return;while(c);var m=a}catch(x){m=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:i,stack:m,digest:null}}function yu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Su(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Sx=typeof WeakMap=="function"?WeakMap:Map;function Up(n,i,a){a=ji(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){ul||(ul=!0,Fu=c),Su(n,i)},a}function Fp(n,i,a){a=ji(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var m=i.value;a.payload=function(){return c(m)},a.callback=function(){Su(n,i)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){Su(n,i),typeof c!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function Op(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new Sx;var m=new Set;c.set(i,m)}else m=c.get(i),m===void 0&&(m=new Set,c.set(i,m));m.has(a)||(m.add(a),n=Ux.bind(null,n,i,a),i.then(n,n))}function kp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Bp(n,i,a,c,m){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=ji(-1,1),i.tag=2,_r(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var Mx=A.ReactCurrentOwner,Fn=!1;function Rn(n,i,a,c){i.child=n===null?sp(i,null,a,c):Ns(i,n.child,a,c)}function zp(n,i,a,c,m){a=a.render;var x=i.ref;return Ds(i,m),c=du(n,i,a,c,x,m),a=fu(),n!==null&&!Fn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~m,Wi(n,i,m)):(Wt&&a&&$c(i),i.flags|=1,Rn(n,i,c,m),i.child)}function Vp(n,i,a,c,m){if(n===null){var x=a.type;return typeof x=="function"&&!Gu(x)&&x.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=x,Hp(n,i,x,c,m)):(n=gl(a.type,null,c,i,i.mode,m),n.ref=i.ref,n.return=i,i.child=n)}if(x=n.child,(n.lanes&m)===0){var T=x.memoizedProps;if(a=a.compare,a=a!==null?a:Lo,a(T,c)&&n.ref===i.ref)return Wi(n,i,m)}return i.flags|=1,n=Tr(x,c),n.ref=i.ref,n.return=i,i.child=n}function Hp(n,i,a,c,m){if(n!==null){var x=n.memoizedProps;if(Lo(x,c)&&n.ref===i.ref)if(Fn=!1,i.pendingProps=c=x,(n.lanes&m)!==0)(n.flags&131072)!==0&&(Fn=!0);else return i.lanes=n.lanes,Wi(n,i,m)}return Mu(n,i,a,c,m)}function Gp(n,i,a){var c=i.pendingProps,m=c.children,x=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Vt(Os,qn),qn|=a;else{if((a&1073741824)===0)return n=x!==null?x.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Vt(Os,qn),qn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=x!==null?x.baseLanes:a,Vt(Os,qn),qn|=c}else x!==null?(c=x.baseLanes|a,i.memoizedState=null):c=a,Vt(Os,qn),qn|=c;return Rn(n,i,m,a),i.child}function jp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Mu(n,i,a,c,m){var x=Un(a)?Hr:yn.current;return x=As(i,x),Ds(i,m),a=du(n,i,a,c,x,m),c=fu(),n!==null&&!Fn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~m,Wi(n,i,m)):(Wt&&c&&$c(i),i.flags|=1,Rn(n,i,a,m),i.child)}function Wp(n,i,a,c,m){if(Un(a)){var x=!0;Va(i)}else x=!1;if(Ds(i,m),i.stateNode===null)sl(n,i),Dp(i,a,c),_u(i,a,c,m),c=!0;else if(n===null){var T=i.stateNode,I=i.memoizedProps;T.props=I;var z=T.context,ne=a.contextType;typeof ne=="object"&&ne!==null?ne=ei(ne):(ne=Un(a)?Hr:yn.current,ne=As(i,ne));var Me=a.getDerivedStateFromProps,we=typeof Me=="function"||typeof T.getSnapshotBeforeUpdate=="function";we||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==c||z!==ne)&&Ip(i,T,c,ne),xr=!1;var ye=i.memoizedState;T.state=ye,Ka(i,c,T,m),z=i.memoizedState,I!==c||ye!==z||In.current||xr?(typeof Me=="function"&&(xu(i,a,Me,c),z=i.memoizedState),(I=xr||Lp(i,a,I,c,ye,z,ne))?(we||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=z),T.props=c,T.state=z,T.context=ne,c=I):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,ap(n,i),I=i.memoizedProps,ne=i.type===i.elementType?I:fi(i.type,I),T.props=ne,we=i.pendingProps,ye=T.context,z=a.contextType,typeof z=="object"&&z!==null?z=ei(z):(z=Un(a)?Hr:yn.current,z=As(i,z));var Oe=a.getDerivedStateFromProps;(Me=typeof Oe=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==we||ye!==z)&&Ip(i,T,c,z),xr=!1,ye=i.memoizedState,T.state=ye,Ka(i,c,T,m);var je=i.memoizedState;I!==we||ye!==je||In.current||xr?(typeof Oe=="function"&&(xu(i,a,Oe,c),je=i.memoizedState),(ne=xr||Lp(i,a,ne,c,ye,je,z)||!1)?(Me||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,je,z),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,je,z)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||I===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=je),T.props=c,T.state=je,T.context=z,c=ne):(typeof T.componentDidUpdate!="function"||I===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),c=!1)}return Eu(n,i,a,c,x,m)}function Eu(n,i,a,c,m,x){jp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return m&&Kf(i,a,!1),Wi(n,i,x);c=i.stateNode,Mx.current=i;var I=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Ns(i,n.child,null,x),i.child=Ns(i,null,I,x)):Rn(n,i,I,x),i.memoizedState=c.state,m&&Kf(i,a,!0),i.child}function Xp(n){var i=n.stateNode;i.pendingContext?Yf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Yf(n,i.context,!1),ou(n,i.containerInfo)}function qp(n,i,a,c,m){return Ps(),Jc(m),i.flags|=256,Rn(n,i,a,c),i.child}var wu={dehydrated:null,treeContext:null,retryLane:0};function Tu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Yp(n,i,a){var c=i.pendingProps,m=Xt.current,x=!1,T=(i.flags&128)!==0,I;if((I=T)||(I=n!==null&&n.memoizedState===null?!1:(m&2)!==0),I?(x=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Vt(Xt,m&1),n===null)return Qc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,x?(c=i.mode,x=i.child,T={mode:"hidden",children:T},(c&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=T):x=vl(T,c,0,null),n=Qr(n,c,a,null),x.return=i,n.return=i,x.sibling=n,i.child=x,i.child.memoizedState=Tu(a),i.memoizedState=wu,n):bu(i,T));if(m=n.memoizedState,m!==null&&(I=m.dehydrated,I!==null))return Ex(n,i,T,c,I,m,a);if(x){x=c.fallback,T=i.mode,m=n.child,I=m.sibling;var z={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==m?(c=i.child,c.childLanes=0,c.pendingProps=z,i.deletions=null):(c=Tr(m,z),c.subtreeFlags=m.subtreeFlags&14680064),I!==null?x=Tr(I,x):(x=Qr(x,T,a,null),x.flags|=2),x.return=i,c.return=i,c.sibling=x,i.child=c,c=x,x=i.child,T=n.child.memoizedState,T=T===null?Tu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},x.memoizedState=T,x.childLanes=n.childLanes&~a,i.memoizedState=wu,c}return x=n.child,n=x.sibling,c=Tr(x,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function bu(n,i){return i=vl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function rl(n,i,a,c){return c!==null&&Jc(c),Ns(i,n.child,null,a),n=bu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Ex(n,i,a,c,m,x,T){if(a)return i.flags&256?(i.flags&=-257,c=yu(Error(t(422))),rl(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(x=c.fallback,m=i.mode,c=vl({mode:"visible",children:c.children},m,0,null),x=Qr(x,m,T,null),x.flags|=2,c.return=i,x.return=i,c.sibling=x,i.child=c,(i.mode&1)!==0&&Ns(i,n.child,null,T),i.child.memoizedState=Tu(T),i.memoizedState=wu,x);if((i.mode&1)===0)return rl(n,i,T,null);if(m.data==="$!"){if(c=m.nextSibling&&m.nextSibling.dataset,c)var I=c.dgst;return c=I,x=Error(t(419)),c=yu(x,c,void 0),rl(n,i,T,c)}if(I=(T&n.childLanes)!==0,Fn||I){if(c=dn,c!==null){switch(T&-T){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(c.suspendedLanes|T))!==0?0:m,m!==0&&m!==x.retryLane&&(x.retryLane=m,Gi(n,m),gi(c,n,m,-1))}return Hu(),c=yu(Error(t(421))),rl(n,i,T,c)}return m.data==="$?"?(i.flags|=128,i.child=n.child,i=Fx.bind(null,n),m._reactRetry=i,null):(n=x.treeContext,Xn=pr(m.nextSibling),Wn=i,Wt=!0,di=null,n!==null&&(Qn[Jn++]=Vi,Qn[Jn++]=Hi,Qn[Jn++]=Gr,Vi=n.id,Hi=n.overflow,Gr=i),i=bu(i,c.children),i.flags|=4096,i)}function $p(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),iu(n.return,i,a)}function Au(n,i,a,c,m){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:m}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=a,x.tailMode=m)}function Kp(n,i,a){var c=i.pendingProps,m=c.revealOrder,x=c.tail;if(Rn(n,i,c.children,a),c=Xt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&$p(n,a,i);else if(n.tag===19)$p(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Vt(Xt,c),(i.mode&1)===0)i.memoizedState=null;else switch(m){case"forwards":for(a=i.child,m=null;a!==null;)n=a.alternate,n!==null&&Za(n)===null&&(m=a),a=a.sibling;a=m,a===null?(m=i.child,i.child=null):(m=a.sibling,a.sibling=null),Au(i,!1,m,a,x);break;case"backwards":for(a=null,m=i.child,i.child=null;m!==null;){if(n=m.alternate,n!==null&&Za(n)===null){i.child=m;break}n=m.sibling,m.sibling=a,a=m,m=n}Au(i,!0,a,null,x);break;case"together":Au(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function sl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Wi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Yr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Tr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Tr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function wx(n,i,a){switch(i.tag){case 3:Xp(i),Ps();break;case 5:up(i);break;case 1:Un(i.type)&&Va(i);break;case 4:ou(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,m=i.memoizedProps.value;Vt(qa,c._currentValue),c._currentValue=m;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Vt(Xt,Xt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Yp(n,i,a):(Vt(Xt,Xt.current&1),n=Wi(n,i,a),n!==null?n.sibling:null);Vt(Xt,Xt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Kp(n,i,a);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Vt(Xt,Xt.current),c)break;return null;case 22:case 23:return i.lanes=0,Gp(n,i,a)}return Wi(n,i,a)}var Zp,Cu,Qp,Jp;Zp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Cu=function(){},Qp=function(n,i,a,c){var m=n.memoizedProps;if(m!==c){n=i.stateNode,Xr(Ai.current);var x=null;switch(a){case"input":m=j(n,m),c=j(n,c),x=[];break;case"select":m=ae({},m,{value:void 0}),c=ae({},c,{value:void 0}),x=[];break;case"textarea":m=b(n,m),c=b(n,c),x=[];break;default:typeof m.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=ka)}ft(a,c);var T;a=null;for(ne in m)if(!c.hasOwnProperty(ne)&&m.hasOwnProperty(ne)&&m[ne]!=null)if(ne==="style"){var I=m[ne];for(T in I)I.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else ne!=="dangerouslySetInnerHTML"&&ne!=="children"&&ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&ne!=="autoFocus"&&(o.hasOwnProperty(ne)?x||(x=[]):(x=x||[]).push(ne,null));for(ne in c){var z=c[ne];if(I=m!=null?m[ne]:void 0,c.hasOwnProperty(ne)&&z!==I&&(z!=null||I!=null))if(ne==="style")if(I){for(T in I)!I.hasOwnProperty(T)||z&&z.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in z)z.hasOwnProperty(T)&&I[T]!==z[T]&&(a||(a={}),a[T]=z[T])}else a||(x||(x=[]),x.push(ne,a)),a=z;else ne==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,I=I?I.__html:void 0,z!=null&&I!==z&&(x=x||[]).push(ne,z)):ne==="children"?typeof z!="string"&&typeof z!="number"||(x=x||[]).push(ne,""+z):ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&(o.hasOwnProperty(ne)?(z!=null&&ne==="onScroll"&&Ht("scroll",n),x||I===z||(x=[])):(x=x||[]).push(ne,z))}a&&(x=x||[]).push("style",a);var ne=x;(i.updateQueue=ne)&&(i.flags|=4)}},Jp=function(n,i,a,c){a!==c&&(i.flags|=4)};function qo(n,i){if(!Wt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Mn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var m=n.child;m!==null;)a|=m.lanes|m.childLanes,c|=m.subtreeFlags&14680064,c|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)a|=m.lanes|m.childLanes,c|=m.subtreeFlags,c|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function Tx(n,i,a){var c=i.pendingProps;switch(Kc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mn(i),null;case 1:return Un(i.type)&&za(),Mn(i),null;case 3:return c=i.stateNode,Is(),Gt(In),Gt(yn),cu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Wa(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,di!==null&&(Bu(di),di=null))),Cu(n,i),Mn(i),null;case 5:au(i);var m=Xr(Ho.current);if(a=i.type,n!==null&&i.stateNode!=null)Qp(n,i,a,c,m),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Mn(i),null}if(n=Xr(Ai.current),Wa(i)){c=i.stateNode,a=i.type;var x=i.memoizedProps;switch(c[bi]=i,c[Oo]=x,n=(i.mode&1)!==0,a){case"dialog":Ht("cancel",c),Ht("close",c);break;case"iframe":case"object":case"embed":Ht("load",c);break;case"video":case"audio":for(m=0;m<Io.length;m++)Ht(Io[m],c);break;case"source":Ht("error",c);break;case"img":case"image":case"link":Ht("error",c),Ht("load",c);break;case"details":Ht("toggle",c);break;case"input":Ut(c,x),Ht("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!x.multiple},Ht("invalid",c);break;case"textarea":ee(c,x),Ht("invalid",c)}ft(a,x),m=null;for(var T in x)if(x.hasOwnProperty(T)){var I=x[T];T==="children"?typeof I=="string"?c.textContent!==I&&(x.suppressHydrationWarning!==!0&&Oa(c.textContent,I,n),m=["children",I]):typeof I=="number"&&c.textContent!==""+I&&(x.suppressHydrationWarning!==!0&&Oa(c.textContent,I,n),m=["children",""+I]):o.hasOwnProperty(T)&&I!=null&&T==="onScroll"&&Ht("scroll",c)}switch(a){case"input":Le(c),et(c,x,!0);break;case"textarea":Le(c),_e(c);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(c.onclick=ka)}c=m,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[bi]=i,n[Oo]=c,Zp(n,i,!1,!1),i.stateNode=n;e:{switch(T=st(a,c),a){case"dialog":Ht("cancel",n),Ht("close",n),m=c;break;case"iframe":case"object":case"embed":Ht("load",n),m=c;break;case"video":case"audio":for(m=0;m<Io.length;m++)Ht(Io[m],n);m=c;break;case"source":Ht("error",n),m=c;break;case"img":case"image":case"link":Ht("error",n),Ht("load",n),m=c;break;case"details":Ht("toggle",n),m=c;break;case"input":Ut(n,c),m=j(n,c),Ht("invalid",n);break;case"option":m=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},m=ae({},c,{value:void 0}),Ht("invalid",n);break;case"textarea":ee(n,c),m=b(n,c),Ht("invalid",n);break;default:m=c}ft(a,m),I=m;for(x in I)if(I.hasOwnProperty(x)){var z=I[x];x==="style"?rt(n,z):x==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Fe(n,z)):x==="children"?typeof z=="string"?(a!=="textarea"||z!=="")&&dt(n,z):typeof z=="number"&&dt(n,""+z):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?z!=null&&x==="onScroll"&&Ht("scroll",n):z!=null&&P(n,x,z,T))}switch(a){case"input":Le(n),et(n,c,!1);break;case"textarea":Le(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ce(c.value));break;case"select":n.multiple=!!c.multiple,x=c.value,x!=null?D(n,!!c.multiple,x,!1):c.defaultValue!=null&&D(n,!!c.multiple,c.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=ka)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Mn(i),null;case 6:if(n&&i.stateNode!=null)Jp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Xr(Ho.current),Xr(Ai.current),Wa(i)){if(c=i.stateNode,a=i.memoizedProps,c[bi]=i,(x=c.nodeValue!==a)&&(n=Wn,n!==null))switch(n.tag){case 3:Oa(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Oa(c.nodeValue,a,(n.mode&1)!==0)}x&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[bi]=i,i.stateNode=c}return Mn(i),null;case 13:if(Gt(Xt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Wt&&Xn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)np(),Ps(),i.flags|=98560,x=!1;else if(x=Wa(i),c!==null&&c.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[bi]=i}else Ps(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Mn(i),x=!1}else di!==null&&(Bu(di),di=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Xt.current&1)!==0?an===0&&(an=3):Hu())),i.updateQueue!==null&&(i.flags|=4),Mn(i),null);case 4:return Is(),Cu(n,i),n===null&&Uo(i.stateNode.containerInfo),Mn(i),null;case 10:return nu(i.type._context),Mn(i),null;case 17:return Un(i.type)&&za(),Mn(i),null;case 19:if(Gt(Xt),x=i.memoizedState,x===null)return Mn(i),null;if(c=(i.flags&128)!==0,T=x.rendering,T===null)if(c)qo(x,!1);else{if(an!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Za(n),T!==null){for(i.flags|=128,qo(x,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)x=a,n=c,x.flags&=14680066,T=x.alternate,T===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=T.childLanes,x.lanes=T.lanes,x.child=T.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=T.memoizedProps,x.memoizedState=T.memoizedState,x.updateQueue=T.updateQueue,x.type=T.type,n=T.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Vt(Xt,Xt.current&1|2),i.child}n=n.sibling}x.tail!==null&&be()>ks&&(i.flags|=128,c=!0,qo(x,!1),i.lanes=4194304)}else{if(!c)if(n=Za(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),qo(x,!0),x.tail===null&&x.tailMode==="hidden"&&!T.alternate&&!Wt)return Mn(i),null}else 2*be()-x.renderingStartTime>ks&&a!==1073741824&&(i.flags|=128,c=!0,qo(x,!1),i.lanes=4194304);x.isBackwards?(T.sibling=i.child,i.child=T):(a=x.last,a!==null?a.sibling=T:i.child=T,x.last=T)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=be(),i.sibling=null,a=Xt.current,Vt(Xt,c?a&1|2:a&1),i):(Mn(i),null);case 22:case 23:return Vu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(qn&1073741824)!==0&&(Mn(i),i.subtreeFlags&6&&(i.flags|=8192)):Mn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function bx(n,i){switch(Kc(i),i.tag){case 1:return Un(i.type)&&za(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Is(),Gt(In),Gt(yn),cu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return au(i),null;case 13:if(Gt(Xt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ps()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Gt(Xt),null;case 4:return Is(),null;case 10:return nu(i.type._context),null;case 22:case 23:return Vu(),null;case 24:return null;default:return null}}var ol=!1,En=!1,Ax=typeof WeakSet=="function"?WeakSet:Set,He=null;function Fs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){$t(n,i,c)}else a.current=null}function Ru(n,i,a){try{a()}catch(c){$t(n,i,c)}}var em=!1;function Cx(n,i){if(Vc=ba,n=Lf(),Dc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var m=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{a.nodeType,x.nodeType}catch{a=null;break e}var T=0,I=-1,z=-1,ne=0,Me=0,we=n,ye=null;t:for(;;){for(var Oe;we!==a||m!==0&&we.nodeType!==3||(I=T+m),we!==x||c!==0&&we.nodeType!==3||(z=T+c),we.nodeType===3&&(T+=we.nodeValue.length),(Oe=we.firstChild)!==null;)ye=we,we=Oe;for(;;){if(we===n)break t;if(ye===a&&++ne===m&&(I=T),ye===x&&++Me===c&&(z=T),(Oe=we.nextSibling)!==null)break;we=ye,ye=we.parentNode}we=Oe}a=I===-1||z===-1?null:{start:I,end:z}}else a=null}a=a||{start:0,end:0}}else a=null;for(Hc={focusedElem:n,selectionRange:a},ba=!1,He=i;He!==null;)if(i=He,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,He=n;else for(;He!==null;){i=He;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var qe=je.memoizedProps,Jt=je.memoizedState,K=i.stateNode,G=K.getSnapshotBeforeUpdate(i.elementType===i.type?qe:fi(i.type,qe),Jt);K.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var Q=i.stateNode.containerInfo;Q.nodeType===1?Q.textContent="":Q.nodeType===9&&Q.documentElement&&Q.removeChild(Q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){$t(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,He=n;break}He=i.return}return je=em,em=!1,je}function Yo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var m=c=c.next;do{if((m.tag&n)===n){var x=m.destroy;m.destroy=void 0,x!==void 0&&Ru(i,a,x)}m=m.next}while(m!==c)}}function al(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Pu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function tm(n){var i=n.alternate;i!==null&&(n.alternate=null,tm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[bi],delete i[Oo],delete i[Xc],delete i[ux],delete i[hx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function nm(n){return n.tag===5||n.tag===3||n.tag===4}function im(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||nm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Nu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=ka));else if(c!==4&&(n=n.child,n!==null))for(Nu(n,i,a),n=n.sibling;n!==null;)Nu(n,i,a),n=n.sibling}function Lu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Lu(n,i,a),n=n.sibling;n!==null;)Lu(n,i,a),n=n.sibling}var gn=null,pi=!1;function yr(n,i,a){for(a=a.child;a!==null;)rm(n,i,a),a=a.sibling}function rm(n,i,a){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(Dt,a)}catch{}switch(a.tag){case 5:En||Fs(a,i);case 6:var c=gn,m=pi;gn=null,yr(n,i,a),gn=c,pi=m,gn!==null&&(pi?(n=gn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):gn.removeChild(a.stateNode));break;case 18:gn!==null&&(pi?(n=gn,a=a.stateNode,n.nodeType===8?Wc(n.parentNode,a):n.nodeType===1&&Wc(n,a),bo(n)):Wc(gn,a.stateNode));break;case 4:c=gn,m=pi,gn=a.stateNode.containerInfo,pi=!0,yr(n,i,a),gn=c,pi=m;break;case 0:case 11:case 14:case 15:if(!En&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){m=c=c.next;do{var x=m,T=x.destroy;x=x.tag,T!==void 0&&((x&2)!==0||(x&4)!==0)&&Ru(a,i,T),m=m.next}while(m!==c)}yr(n,i,a);break;case 1:if(!En&&(Fs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(I){$t(a,i,I)}yr(n,i,a);break;case 21:yr(n,i,a);break;case 22:a.mode&1?(En=(c=En)||a.memoizedState!==null,yr(n,i,a),En=c):yr(n,i,a);break;default:yr(n,i,a)}}function sm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Ax),i.forEach(function(c){var m=Ox.bind(null,n,c);a.has(c)||(a.add(c),c.then(m,m))})}}function mi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var m=a[c];try{var x=n,T=i,I=T;e:for(;I!==null;){switch(I.tag){case 5:gn=I.stateNode,pi=!1;break e;case 3:gn=I.stateNode.containerInfo,pi=!0;break e;case 4:gn=I.stateNode.containerInfo,pi=!0;break e}I=I.return}if(gn===null)throw Error(t(160));rm(x,T,m),gn=null,pi=!1;var z=m.alternate;z!==null&&(z.return=null),m.return=null}catch(ne){$t(m,i,ne)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)om(i,n),i=i.sibling}function om(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(mi(i,n),Ri(n),c&4){try{Yo(3,n,n.return),al(3,n)}catch(qe){$t(n,n.return,qe)}try{Yo(5,n,n.return)}catch(qe){$t(n,n.return,qe)}}break;case 1:mi(i,n),Ri(n),c&512&&a!==null&&Fs(a,a.return);break;case 5:if(mi(i,n),Ri(n),c&512&&a!==null&&Fs(a,a.return),n.flags&32){var m=n.stateNode;try{dt(m,"")}catch(qe){$t(n,n.return,qe)}}if(c&4&&(m=n.stateNode,m!=null)){var x=n.memoizedProps,T=a!==null?a.memoizedProps:x,I=n.type,z=n.updateQueue;if(n.updateQueue=null,z!==null)try{I==="input"&&x.type==="radio"&&x.name!=null&&xt(m,x),st(I,T);var ne=st(I,x);for(T=0;T<z.length;T+=2){var Me=z[T],we=z[T+1];Me==="style"?rt(m,we):Me==="dangerouslySetInnerHTML"?Fe(m,we):Me==="children"?dt(m,we):P(m,Me,we,ne)}switch(I){case"input":mt(m,x);break;case"textarea":ge(m,x);break;case"select":var ye=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!x.multiple;var Oe=x.value;Oe!=null?D(m,!!x.multiple,Oe,!1):ye!==!!x.multiple&&(x.defaultValue!=null?D(m,!!x.multiple,x.defaultValue,!0):D(m,!!x.multiple,x.multiple?[]:"",!1))}m[Oo]=x}catch(qe){$t(n,n.return,qe)}}break;case 6:if(mi(i,n),Ri(n),c&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,x=n.memoizedProps;try{m.nodeValue=x}catch(qe){$t(n,n.return,qe)}}break;case 3:if(mi(i,n),Ri(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{bo(i.containerInfo)}catch(qe){$t(n,n.return,qe)}break;case 4:mi(i,n),Ri(n);break;case 13:mi(i,n),Ri(n),m=n.child,m.flags&8192&&(x=m.memoizedState!==null,m.stateNode.isHidden=x,!x||m.alternate!==null&&m.alternate.memoizedState!==null||(Uu=be())),c&4&&sm(n);break;case 22:if(Me=a!==null&&a.memoizedState!==null,n.mode&1?(En=(ne=En)||Me,mi(i,n),En=ne):mi(i,n),Ri(n),c&8192){if(ne=n.memoizedState!==null,(n.stateNode.isHidden=ne)&&!Me&&(n.mode&1)!==0)for(He=n,Me=n.child;Me!==null;){for(we=He=Me;He!==null;){switch(ye=He,Oe=ye.child,ye.tag){case 0:case 11:case 14:case 15:Yo(4,ye,ye.return);break;case 1:Fs(ye,ye.return);var je=ye.stateNode;if(typeof je.componentWillUnmount=="function"){c=ye,a=ye.return;try{i=c,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch(qe){$t(c,a,qe)}}break;case 5:Fs(ye,ye.return);break;case 22:if(ye.memoizedState!==null){cm(we);continue}}Oe!==null?(Oe.return=ye,He=Oe):cm(we)}Me=Me.sibling}e:for(Me=null,we=n;;){if(we.tag===5){if(Me===null){Me=we;try{m=we.stateNode,ne?(x=m.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(I=we.stateNode,z=we.memoizedProps.style,T=z!=null&&z.hasOwnProperty("display")?z.display:null,I.style.display=tt("display",T))}catch(qe){$t(n,n.return,qe)}}}else if(we.tag===6){if(Me===null)try{we.stateNode.nodeValue=ne?"":we.memoizedProps}catch(qe){$t(n,n.return,qe)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;Me===we&&(Me=null),we=we.return}Me===we&&(Me=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:mi(i,n),Ri(n),c&4&&sm(n);break;case 21:break;default:mi(i,n),Ri(n)}}function Ri(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(nm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var m=c.stateNode;c.flags&32&&(dt(m,""),c.flags&=-33);var x=im(n);Lu(n,x,m);break;case 3:case 4:var T=c.stateNode.containerInfo,I=im(n);Nu(n,I,T);break;default:throw Error(t(161))}}catch(z){$t(n,n.return,z)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Rx(n,i,a){He=n,am(n)}function am(n,i,a){for(var c=(n.mode&1)!==0;He!==null;){var m=He,x=m.child;if(m.tag===22&&c){var T=m.memoizedState!==null||ol;if(!T){var I=m.alternate,z=I!==null&&I.memoizedState!==null||En;I=ol;var ne=En;if(ol=T,(En=z)&&!ne)for(He=m;He!==null;)T=He,z=T.child,T.tag===22&&T.memoizedState!==null?um(m):z!==null?(z.return=T,He=z):um(m);for(;x!==null;)He=x,am(x),x=x.sibling;He=m,ol=I,En=ne}lm(n)}else(m.subtreeFlags&8772)!==0&&x!==null?(x.return=m,He=x):lm(n)}}function lm(n){for(;He!==null;){var i=He;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:En||al(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!En)if(a===null)c.componentDidMount();else{var m=i.elementType===i.type?a.memoizedProps:fi(i.type,a.memoizedProps);c.componentDidUpdate(m,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&cp(i,x,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}cp(i,T,a)}break;case 5:var I=i.stateNode;if(a===null&&i.flags&4){a=I;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&a.focus();break;case"img":z.src&&(a.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ne=i.alternate;if(ne!==null){var Me=ne.memoizedState;if(Me!==null){var we=Me.dehydrated;we!==null&&bo(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}En||i.flags&512&&Pu(i)}catch(ye){$t(i,i.return,ye)}}if(i===n){He=null;break}if(a=i.sibling,a!==null){a.return=i.return,He=a;break}He=i.return}}function cm(n){for(;He!==null;){var i=He;if(i===n){He=null;break}var a=i.sibling;if(a!==null){a.return=i.return,He=a;break}He=i.return}}function um(n){for(;He!==null;){var i=He;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{al(4,i)}catch(z){$t(i,a,z)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var m=i.return;try{c.componentDidMount()}catch(z){$t(i,m,z)}}var x=i.return;try{Pu(i)}catch(z){$t(i,x,z)}break;case 5:var T=i.return;try{Pu(i)}catch(z){$t(i,T,z)}}}catch(z){$t(i,i.return,z)}if(i===n){He=null;break}var I=i.sibling;if(I!==null){I.return=i.return,He=I;break}He=i.return}}var Px=Math.ceil,ll=A.ReactCurrentDispatcher,Du=A.ReactCurrentOwner,ni=A.ReactCurrentBatchConfig,At=0,dn=null,en=null,vn=0,qn=0,Os=mr(0),an=0,$o=null,Yr=0,cl=0,Iu=0,Ko=null,On=null,Uu=0,ks=1/0,Xi=null,ul=!1,Fu=null,Sr=null,hl=!1,Mr=null,dl=0,Zo=0,Ou=null,fl=-1,pl=0;function Pn(){return(At&6)!==0?be():fl!==-1?fl:fl=be()}function Er(n){return(n.mode&1)===0?1:(At&2)!==0&&vn!==0?vn&-vn:fx.transition!==null?(pl===0&&(pl=Cn()),pl):(n=Ft,n!==0||(n=window.event,n=n===void 0?16:df(n.type)),n)}function gi(n,i,a,c){if(50<Zo)throw Zo=0,Ou=null,Error(t(185));Dn(n,a,c),((At&2)===0||n!==dn)&&(n===dn&&((At&2)===0&&(cl|=a),an===4&&wr(n,vn)),kn(n,c),a===1&&At===0&&(i.mode&1)===0&&(ks=be()+500,Ha&&vr()))}function kn(n,i){var a=n.callbackNode;Kn(n,i);var c=Ti(n,n===dn?vn:0);if(c===0)a!==null&&se(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&se(a),i===1)n.tag===0?dx(dm.bind(null,n)):Zf(dm.bind(null,n)),lx(function(){(At&6)===0&&vr()}),a=null;else{switch(rf(c)){case 1:a=Xe;break;case 4:a=at;break;case 16:a=ct;break;case 536870912:a=Tt;break;default:a=ct}a=ym(a,hm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function hm(n,i){if(fl=-1,pl=0,(At&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Bs()&&n.callbackNode!==a)return null;var c=Ti(n,n===dn?vn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=ml(n,c);else{i=c;var m=At;At|=2;var x=pm();(dn!==n||vn!==i)&&(Xi=null,ks=be()+500,Kr(n,i));do try{Dx();break}catch(I){fm(n,I)}while(!0);tu(),ll.current=x,At=m,en!==null?i=0:(dn=null,vn=0,i=an)}if(i!==0){if(i===2&&(m=ki(n),m!==0&&(c=m,i=ku(n,m))),i===1)throw a=$o,Kr(n,0),wr(n,c),kn(n,be()),a;if(i===6)wr(n,c);else{if(m=n.current.alternate,(c&30)===0&&!Nx(m)&&(i=ml(n,c),i===2&&(x=ki(n),x!==0&&(c=x,i=ku(n,x))),i===1))throw a=$o,Kr(n,0),wr(n,c),kn(n,be()),a;switch(n.finishedWork=m,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Zr(n,On,Xi);break;case 3:if(wr(n,c),(c&130023424)===c&&(i=Uu+500-be(),10<i)){if(Ti(n,0)!==0)break;if(m=n.suspendedLanes,(m&c)!==c){Pn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=jc(Zr.bind(null,n,On,Xi),i);break}Zr(n,On,Xi);break;case 4:if(wr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,m=-1;0<c;){var T=31-pt(c);x=1<<T,T=i[T],T>m&&(m=T),c&=~x}if(c=m,c=be()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Px(c/1960))-c,10<c){n.timeoutHandle=jc(Zr.bind(null,n,On,Xi),c);break}Zr(n,On,Xi);break;case 5:Zr(n,On,Xi);break;default:throw Error(t(329))}}}return kn(n,be()),n.callbackNode===a?hm.bind(null,n):null}function ku(n,i){var a=Ko;return n.current.memoizedState.isDehydrated&&(Kr(n,i).flags|=256),n=ml(n,i),n!==2&&(i=On,On=a,i!==null&&Bu(i)),n}function Bu(n){On===null?On=n:On.push.apply(On,n)}function Nx(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var m=a[c],x=m.getSnapshot;m=m.value;try{if(!hi(x(),m))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wr(n,i){for(i&=~Iu,i&=~cl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-pt(i),c=1<<a;n[a]=-1,i&=~c}}function dm(n){if((At&6)!==0)throw Error(t(327));Bs();var i=Ti(n,0);if((i&1)===0)return kn(n,be()),null;var a=ml(n,i);if(n.tag!==0&&a===2){var c=ki(n);c!==0&&(i=c,a=ku(n,c))}if(a===1)throw a=$o,Kr(n,0),wr(n,i),kn(n,be()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Zr(n,On,Xi),kn(n,be()),null}function zu(n,i){var a=At;At|=1;try{return n(i)}finally{At=a,At===0&&(ks=be()+500,Ha&&vr())}}function $r(n){Mr!==null&&Mr.tag===0&&(At&6)===0&&Bs();var i=At;At|=1;var a=ni.transition,c=Ft;try{if(ni.transition=null,Ft=1,n)return n()}finally{Ft=c,ni.transition=a,At=i,(At&6)===0&&vr()}}function Vu(){qn=Os.current,Gt(Os)}function Kr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,ax(a)),en!==null)for(a=en.return;a!==null;){var c=a;switch(Kc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&za();break;case 3:Is(),Gt(In),Gt(yn),cu();break;case 5:au(c);break;case 4:Is();break;case 13:Gt(Xt);break;case 19:Gt(Xt);break;case 10:nu(c.type._context);break;case 22:case 23:Vu()}a=a.return}if(dn=n,en=n=Tr(n.current,null),vn=qn=i,an=0,$o=null,Iu=cl=Yr=0,On=Ko=null,Wr!==null){for(i=0;i<Wr.length;i++)if(a=Wr[i],c=a.interleaved,c!==null){a.interleaved=null;var m=c.next,x=a.pending;if(x!==null){var T=x.next;x.next=m,c.next=T}a.pending=c}Wr=null}return n}function fm(n,i){do{var a=en;try{if(tu(),Qa.current=nl,Ja){for(var c=qt.memoizedState;c!==null;){var m=c.queue;m!==null&&(m.pending=null),c=c.next}Ja=!1}if(qr=0,hn=on=qt=null,Go=!1,jo=0,Du.current=null,a===null||a.return===null){an=1,$o=i,en=null;break}e:{var x=n,T=a.return,I=a,z=i;if(i=vn,I.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var ne=z,Me=I,we=Me.tag;if((Me.mode&1)===0&&(we===0||we===11||we===15)){var ye=Me.alternate;ye?(Me.updateQueue=ye.updateQueue,Me.memoizedState=ye.memoizedState,Me.lanes=ye.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var Oe=kp(T);if(Oe!==null){Oe.flags&=-257,Bp(Oe,T,I,x,i),Oe.mode&1&&Op(x,ne,i),i=Oe,z=ne;var je=i.updateQueue;if(je===null){var qe=new Set;qe.add(z),i.updateQueue=qe}else je.add(z);break e}else{if((i&1)===0){Op(x,ne,i),Hu();break e}z=Error(t(426))}}else if(Wt&&I.mode&1){var Jt=kp(T);if(Jt!==null){(Jt.flags&65536)===0&&(Jt.flags|=256),Bp(Jt,T,I,x,i),Jc(Us(z,I));break e}}x=z=Us(z,I),an!==4&&(an=2),Ko===null?Ko=[x]:Ko.push(x),x=T;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var K=Up(x,z,i);lp(x,K);break e;case 1:I=z;var G=x.type,Q=x.stateNode;if((x.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||Q!==null&&typeof Q.componentDidCatch=="function"&&(Sr===null||!Sr.has(Q)))){x.flags|=65536,i&=-i,x.lanes|=i;var Ae=Fp(x,I,i);lp(x,Ae);break e}}x=x.return}while(x!==null)}gm(a)}catch(Ze){i=Ze,en===a&&a!==null&&(en=a=a.return);continue}break}while(!0)}function pm(){var n=ll.current;return ll.current=nl,n===null?nl:n}function Hu(){(an===0||an===3||an===2)&&(an=4),dn===null||(Yr&268435455)===0&&(cl&268435455)===0||wr(dn,vn)}function ml(n,i){var a=At;At|=2;var c=pm();(dn!==n||vn!==i)&&(Xi=null,Kr(n,i));do try{Lx();break}catch(m){fm(n,m)}while(!0);if(tu(),At=a,ll.current=c,en!==null)throw Error(t(261));return dn=null,vn=0,an}function Lx(){for(;en!==null;)mm(en)}function Dx(){for(;en!==null&&!$();)mm(en)}function mm(n){var i=_m(n.alternate,n,qn);n.memoizedProps=n.pendingProps,i===null?gm(n):en=i,Du.current=null}function gm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=Tx(a,i,qn),a!==null){en=a;return}}else{if(a=bx(a,i),a!==null){a.flags&=32767,en=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,en=null;return}}if(i=i.sibling,i!==null){en=i;return}en=i=n}while(i!==null);an===0&&(an=5)}function Zr(n,i,a){var c=Ft,m=ni.transition;try{ni.transition=null,Ft=1,Ix(n,i,a,c)}finally{ni.transition=m,Ft=c}return null}function Ix(n,i,a,c){do Bs();while(Mr!==null);if((At&6)!==0)throw Error(t(327));a=n.finishedWork;var m=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=a.lanes|a.childLanes;if(Ea(n,x),n===dn&&(en=dn=null,vn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||hl||(hl=!0,ym(ct,function(){return Bs(),null})),x=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||x){x=ni.transition,ni.transition=null;var T=Ft;Ft=1;var I=At;At|=4,Du.current=null,Cx(n,a),om(a,n),ex(Hc),ba=!!Vc,Hc=Vc=null,n.current=a,Rx(a),Re(),At=I,Ft=T,ni.transition=x}else n.current=a;if(hl&&(hl=!1,Mr=n,dl=m),x=n.pendingLanes,x===0&&(Sr=null),xn(a.stateNode),kn(n,be()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)m=i[a],c(m.value,{componentStack:m.stack,digest:m.digest});if(ul)throw ul=!1,n=Fu,Fu=null,n;return(dl&1)!==0&&n.tag!==0&&Bs(),x=n.pendingLanes,(x&1)!==0?n===Ou?Zo++:(Zo=0,Ou=n):Zo=0,vr(),null}function Bs(){if(Mr!==null){var n=rf(dl),i=ni.transition,a=Ft;try{if(ni.transition=null,Ft=16>n?16:n,Mr===null)var c=!1;else{if(n=Mr,Mr=null,dl=0,(At&6)!==0)throw Error(t(331));var m=At;for(At|=4,He=n.current;He!==null;){var x=He,T=x.child;if((He.flags&16)!==0){var I=x.deletions;if(I!==null){for(var z=0;z<I.length;z++){var ne=I[z];for(He=ne;He!==null;){var Me=He;switch(Me.tag){case 0:case 11:case 15:Yo(8,Me,x)}var we=Me.child;if(we!==null)we.return=Me,He=we;else for(;He!==null;){Me=He;var ye=Me.sibling,Oe=Me.return;if(tm(Me),Me===ne){He=null;break}if(ye!==null){ye.return=Oe,He=ye;break}He=Oe}}}var je=x.alternate;if(je!==null){var qe=je.child;if(qe!==null){je.child=null;do{var Jt=qe.sibling;qe.sibling=null,qe=Jt}while(qe!==null)}}He=x}}if((x.subtreeFlags&2064)!==0&&T!==null)T.return=x,He=T;else e:for(;He!==null;){if(x=He,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:Yo(9,x,x.return)}var K=x.sibling;if(K!==null){K.return=x.return,He=K;break e}He=x.return}}var G=n.current;for(He=G;He!==null;){T=He;var Q=T.child;if((T.subtreeFlags&2064)!==0&&Q!==null)Q.return=T,He=Q;else e:for(T=G;He!==null;){if(I=He,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:al(9,I)}}catch(Ze){$t(I,I.return,Ze)}if(I===T){He=null;break e}var Ae=I.sibling;if(Ae!==null){Ae.return=I.return,He=Ae;break e}He=I.return}}if(At=m,vr(),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(Dt,n)}catch{}c=!0}return c}finally{Ft=a,ni.transition=i}}return!1}function vm(n,i,a){i=Us(a,i),i=Up(n,i,1),n=_r(n,i,1),i=Pn(),n!==null&&(Dn(n,1,i),kn(n,i))}function $t(n,i,a){if(n.tag===3)vm(n,n,a);else for(;i!==null;){if(i.tag===3){vm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Sr===null||!Sr.has(c))){n=Us(a,n),n=Fp(i,n,1),i=_r(i,n,1),n=Pn(),i!==null&&(Dn(i,1,n),kn(i,n));break}}i=i.return}}function Ux(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Pn(),n.pingedLanes|=n.suspendedLanes&a,dn===n&&(vn&a)===a&&(an===4||an===3&&(vn&130023424)===vn&&500>be()-Uu?Kr(n,0):Iu|=a),kn(n,i)}function xm(n,i){i===0&&((n.mode&1)===0?i=1:(i=ui,ui<<=1,(ui&130023424)===0&&(ui=4194304)));var a=Pn();n=Gi(n,i),n!==null&&(Dn(n,i,a),kn(n,a))}function Fx(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),xm(n,a)}function Ox(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,m=n.memoizedState;m!==null&&(a=m.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),xm(n,a)}var _m;_m=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||In.current)Fn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Fn=!1,wx(n,i,a);Fn=(n.flags&131072)!==0}else Fn=!1,Wt&&(i.flags&1048576)!==0&&Qf(i,ja,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;sl(n,i),n=i.pendingProps;var m=As(i,yn.current);Ds(i,a),m=du(null,i,c,n,m,a);var x=fu();return i.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Un(c)?(x=!0,Va(i)):x=!1,i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,su(i),m.updater=il,i.stateNode=m,m._reactInternals=i,_u(i,c,n,a),i=Eu(null,i,c,!0,x,a)):(i.tag=0,Wt&&x&&$c(i),Rn(null,i,m,a),i=i.child),i;case 16:c=i.elementType;e:{switch(sl(n,i),n=i.pendingProps,m=c._init,c=m(c._payload),i.type=c,m=i.tag=Bx(c),n=fi(c,n),m){case 0:i=Mu(null,i,c,n,a);break e;case 1:i=Wp(null,i,c,n,a);break e;case 11:i=zp(null,i,c,n,a);break e;case 14:i=Vp(null,i,c,fi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:fi(c,m),Mu(n,i,c,m,a);case 1:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:fi(c,m),Wp(n,i,c,m,a);case 3:e:{if(Xp(i),n===null)throw Error(t(387));c=i.pendingProps,x=i.memoizedState,m=x.element,ap(n,i),Ka(i,c,null,a);var T=i.memoizedState;if(c=T.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){m=Us(Error(t(423)),i),i=qp(n,i,c,a,m);break e}else if(c!==m){m=Us(Error(t(424)),i),i=qp(n,i,c,a,m);break e}else for(Xn=pr(i.stateNode.containerInfo.firstChild),Wn=i,Wt=!0,di=null,a=sp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ps(),c===m){i=Wi(n,i,a);break e}Rn(n,i,c,a)}i=i.child}return i;case 5:return up(i),n===null&&Qc(i),c=i.type,m=i.pendingProps,x=n!==null?n.memoizedProps:null,T=m.children,Gc(c,m)?T=null:x!==null&&Gc(c,x)&&(i.flags|=32),jp(n,i),Rn(n,i,T,a),i.child;case 6:return n===null&&Qc(i),null;case 13:return Yp(n,i,a);case 4:return ou(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ns(i,null,c,a):Rn(n,i,c,a),i.child;case 11:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:fi(c,m),zp(n,i,c,m,a);case 7:return Rn(n,i,i.pendingProps,a),i.child;case 8:return Rn(n,i,i.pendingProps.children,a),i.child;case 12:return Rn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,m=i.pendingProps,x=i.memoizedProps,T=m.value,Vt(qa,c._currentValue),c._currentValue=T,x!==null)if(hi(x.value,T)){if(x.children===m.children&&!In.current){i=Wi(n,i,a);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var I=x.dependencies;if(I!==null){T=x.child;for(var z=I.firstContext;z!==null;){if(z.context===c){if(x.tag===1){z=ji(-1,a&-a),z.tag=2;var ne=x.updateQueue;if(ne!==null){ne=ne.shared;var Me=ne.pending;Me===null?z.next=z:(z.next=Me.next,Me.next=z),ne.pending=z}}x.lanes|=a,z=x.alternate,z!==null&&(z.lanes|=a),iu(x.return,a,i),I.lanes|=a;break}z=z.next}}else if(x.tag===10)T=x.type===i.type?null:x.child;else if(x.tag===18){if(T=x.return,T===null)throw Error(t(341));T.lanes|=a,I=T.alternate,I!==null&&(I.lanes|=a),iu(T,a,i),T=x.sibling}else T=x.child;if(T!==null)T.return=x;else for(T=x;T!==null;){if(T===i){T=null;break}if(x=T.sibling,x!==null){x.return=T.return,T=x;break}T=T.return}x=T}Rn(n,i,m.children,a),i=i.child}return i;case 9:return m=i.type,c=i.pendingProps.children,Ds(i,a),m=ei(m),c=c(m),i.flags|=1,Rn(n,i,c,a),i.child;case 14:return c=i.type,m=fi(c,i.pendingProps),m=fi(c.type,m),Vp(n,i,c,m,a);case 15:return Hp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,m=i.pendingProps,m=i.elementType===c?m:fi(c,m),sl(n,i),i.tag=1,Un(c)?(n=!0,Va(i)):n=!1,Ds(i,a),Dp(i,c,m),_u(i,c,m,a),Eu(null,i,c,!0,n,a);case 19:return Kp(n,i,a);case 22:return Gp(n,i,a)}throw Error(t(156,i.tag))};function ym(n,i){return re(n,i)}function kx(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(n,i,a,c){return new kx(n,i,a,c)}function Gu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Bx(n){if(typeof n=="function")return Gu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===te)return 11;if(n===oe)return 14}return 2}function Tr(n,i){var a=n.alternate;return a===null?(a=ii(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function gl(n,i,a,c,m,x){var T=2;if(c=n,typeof n=="function")Gu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case O:return Qr(a.children,m,x,i);case H:T=8,m|=8;break;case N:return n=ii(12,a,i,m|2),n.elementType=N,n.lanes=x,n;case Z:return n=ii(13,a,i,m),n.elementType=Z,n.lanes=x,n;case le:return n=ii(19,a,i,m),n.elementType=le,n.lanes=x,n;case he:return vl(a,m,x,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:T=10;break e;case k:T=9;break e;case te:T=11;break e;case oe:T=14;break e;case ce:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ii(T,a,i,m),i.elementType=n,i.type=c,i.lanes=x,i}function Qr(n,i,a,c){return n=ii(7,n,c,i),n.lanes=a,n}function vl(n,i,a,c){return n=ii(22,n,c,i),n.elementType=he,n.lanes=a,n.stateNode={isHidden:!1},n}function ju(n,i,a){return n=ii(6,n,null,i),n.lanes=a,n}function Wu(n,i,a){return i=ii(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function zx(n,i,a,c,m){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zn(0),this.expirationTimes=Zn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zn(0),this.identifierPrefix=c,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Xu(n,i,a,c,m,x,T,I,z){return n=new zx(n,i,a,I,z),i===1?(i=1,x===!0&&(i|=8)):i=0,x=ii(3,null,null,i),n.current=x,x.stateNode=n,x.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},su(x),n}function Vx(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:F,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Sm(n){if(!n)return gr;n=n._reactInternals;e:{if(wi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Un(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Un(a))return $f(n,a,i)}return i}function Mm(n,i,a,c,m,x,T,I,z){return n=Xu(a,c,!0,n,m,x,T,I,z),n.context=Sm(null),a=n.current,c=Pn(),m=Er(a),x=ji(c,m),x.callback=i??null,_r(a,x,m),n.current.lanes=m,Dn(n,m,c),kn(n,c),n}function xl(n,i,a,c){var m=i.current,x=Pn(),T=Er(m);return a=Sm(a),i.context===null?i.context=a:i.pendingContext=a,i=ji(x,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=_r(m,i,T),n!==null&&(gi(n,m,T,x),$a(n,m,T)),T}function _l(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Em(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function qu(n,i){Em(n,i),(n=n.alternate)&&Em(n,i)}function Hx(){return null}var wm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Yu(n){this._internalRoot=n}yl.prototype.render=Yu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));xl(n,i,null,null)},yl.prototype.unmount=Yu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;$r(function(){xl(null,n,null,null)}),i[Bi]=null}};function yl(n){this._internalRoot=n}yl.prototype.unstable_scheduleHydration=function(n){if(n){var i=af();n={blockedOn:null,target:n,priority:i};for(var a=0;a<hr.length&&i!==0&&i<hr[a].priority;a++);hr.splice(a,0,n),a===0&&uf(n)}};function $u(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Sl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Tm(){}function Gx(n,i,a,c,m){if(m){if(typeof c=="function"){var x=c;c=function(){var ne=_l(T);x.call(ne)}}var T=Mm(i,c,n,0,null,!1,!1,"",Tm);return n._reactRootContainer=T,n[Bi]=T.current,Uo(n.nodeType===8?n.parentNode:n),$r(),T}for(;m=n.lastChild;)n.removeChild(m);if(typeof c=="function"){var I=c;c=function(){var ne=_l(z);I.call(ne)}}var z=Xu(n,0,!1,null,null,!1,!1,"",Tm);return n._reactRootContainer=z,n[Bi]=z.current,Uo(n.nodeType===8?n.parentNode:n),$r(function(){xl(i,z,a,c)}),z}function Ml(n,i,a,c,m){var x=a._reactRootContainer;if(x){var T=x;if(typeof m=="function"){var I=m;m=function(){var z=_l(T);I.call(z)}}xl(i,T,n,m)}else T=Gx(a,i,n,m,c);return _l(T)}sf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=sn(i.pendingLanes);a!==0&&(_c(i,a|1),kn(i,be()),(At&6)===0&&(ks=be()+500,vr()))}break;case 13:$r(function(){var c=Gi(n,1);if(c!==null){var m=Pn();gi(c,n,1,m)}}),qu(n,1)}},yc=function(n){if(n.tag===13){var i=Gi(n,134217728);if(i!==null){var a=Pn();gi(i,n,134217728,a)}qu(n,134217728)}},of=function(n){if(n.tag===13){var i=Er(n),a=Gi(n,i);if(a!==null){var c=Pn();gi(a,n,i,c)}qu(n,i)}},af=function(){return Ft},lf=function(n,i){var a=Ft;try{return Ft=n,i()}finally{Ft=a}},Ne=function(n,i,a){switch(i){case"input":if(mt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var m=Ba(c);if(!m)throw Error(t(90));Ve(c),mt(c,m)}}}break;case"textarea":ge(n,a);break;case"select":i=a.value,i!=null&&D(n,!!a.multiple,i,!1)}},ht=zu,zt=$r;var jx={usingClientEntryPoint:!1,Events:[ko,Ts,Ba,ve,Be,zu]},Qo={findFiberByHostInstance:Vr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Wx={bundleType:Qo.bundleType,version:Qo.version,rendererPackageName:Qo.rendererPackageName,rendererConfig:Qo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=R(n),n===null?null:n.stateNode},findFiberByHostInstance:Qo.findFiberByHostInstance||Hx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var El=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!El.isDisabled&&El.supportsFiber)try{Dt=El.inject(Wx),Et=El}catch{}}return Bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jx,Bn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$u(i))throw Error(t(200));return Vx(n,i,null,a)},Bn.createRoot=function(n,i){if(!$u(n))throw Error(t(299));var a=!1,c="",m=wm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(m=i.onRecoverableError)),i=Xu(n,1,!1,null,null,a,!1,c,m),n[Bi]=i.current,Uo(n.nodeType===8?n.parentNode:n),new Yu(i)},Bn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=R(i),n=n===null?null:n.stateNode,n},Bn.flushSync=function(n){return $r(n)},Bn.hydrate=function(n,i,a){if(!Sl(i))throw Error(t(200));return Ml(null,n,i,!0,a)},Bn.hydrateRoot=function(n,i,a){if(!$u(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,m=!1,x="",T=wm;if(a!=null&&(a.unstable_strictMode===!0&&(m=!0),a.identifierPrefix!==void 0&&(x=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Mm(i,null,n,1,a??null,m,!1,x,T),n[Bi]=i.current,Uo(n),c)for(n=0;n<c.length;n++)a=c[n],m=a._getVersion,m=m(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,m]:i.mutableSourceEagerHydrationData.push(a,m);return new yl(i)},Bn.render=function(n,i,a){if(!Sl(i))throw Error(t(200));return Ml(null,n,i,!1,a)},Bn.unmountComponentAtNode=function(n){if(!Sl(n))throw Error(t(40));return n._reactRootContainer?($r(function(){Ml(null,null,n,!1,function(){n._reactRootContainer=null,n[Bi]=null})}),!0):!1},Bn.unstable_batchedUpdates=zu,Bn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Sl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Ml(n,i,a,!1,c)},Bn.version="18.3.1-next-f1338f8080-20240426",Bn}var Dm;function Jx(){if(Dm)return Qu.exports;Dm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Qu.exports=Qx(),Qu.exports}var Im;function e_(){if(Im)return wl;Im=1;var s=Jx();return wl.createRoot=s.createRoot,wl.hydrateRoot=s.hydrateRoot,wl}var t_=e_();const n_=Zg(t_),Ii=Object.create(null);Ii.open="0";Ii.close="1";Ii.ping="2";Ii.pong="3";Ii.message="4";Ii.upgrade="5";Ii.noop="6";const Kl=Object.create(null);Object.keys(Ii).forEach(s=>{Kl[Ii[s]]=s});const kh={type:"error",data:"parser error"},Qg=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",Jg=typeof ArrayBuffer=="function",e0=s=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(s):s&&s.buffer instanceof ArrayBuffer,Fd=({type:s,data:e},t,r)=>Qg&&e instanceof Blob?t?r(e):Um(e,r):Jg&&(e instanceof ArrayBuffer||e0(e))?t?r(e):Um(new Blob([e]),r):r(Ii[s]+(e||"")),Um=(s,e)=>{const t=new FileReader;return t.onload=function(){const r=t.result.split(",")[1];e("b"+(r||""))},t.readAsDataURL(s)};function Fm(s){return s instanceof Uint8Array?s:s instanceof ArrayBuffer?new Uint8Array(s):new Uint8Array(s.buffer,s.byteOffset,s.byteLength)}let th;function i_(s,e){if(Qg&&s.data instanceof Blob)return s.data.arrayBuffer().then(Fm).then(e);if(Jg&&(s.data instanceof ArrayBuffer||e0(s.data)))return e(Fm(s.data));Fd(s,!1,t=>{th||(th=new TextEncoder),e(th.encode(t))})}const Om="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",oa=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let s=0;s<Om.length;s++)oa[Om.charCodeAt(s)]=s;const r_=s=>{let e=s.length*.75,t=s.length,r,o=0,l,u,h,d;s[s.length-1]==="="&&(e--,s[s.length-2]==="="&&e--);const f=new ArrayBuffer(e),p=new Uint8Array(f);for(r=0;r<t;r+=4)l=oa[s.charCodeAt(r)],u=oa[s.charCodeAt(r+1)],h=oa[s.charCodeAt(r+2)],d=oa[s.charCodeAt(r+3)],p[o++]=l<<2|u>>4,p[o++]=(u&15)<<4|h>>2,p[o++]=(h&3)<<6|d&63;return f},s_=typeof ArrayBuffer=="function",Od=(s,e)=>{if(typeof s!="string")return{type:"message",data:t0(s,e)};const t=s.charAt(0);return t==="b"?{type:"message",data:o_(s.substring(1),e)}:Kl[t]?s.length>1?{type:Kl[t],data:s.substring(1)}:{type:Kl[t]}:kh},o_=(s,e)=>{if(s_){const t=r_(s);return t0(t,e)}else return{base64:!0,data:s}},t0=(s,e)=>{switch(e){case"blob":return s instanceof Blob?s:new Blob([s]);case"arraybuffer":default:return s instanceof ArrayBuffer?s:s.buffer}},n0="",a_=(s,e)=>{const t=s.length,r=new Array(t);let o=0;s.forEach((l,u)=>{Fd(l,!1,h=>{r[u]=h,++o===t&&e(r.join(n0))})})},l_=(s,e)=>{const t=s.split(n0),r=[];for(let o=0;o<t.length;o++){const l=Od(t[o],e);if(r.push(l),l.type==="error")break}return r};function c_(){return new TransformStream({transform(s,e){i_(s,t=>{const r=t.length;let o;if(r<126)o=new Uint8Array(1),new DataView(o.buffer).setUint8(0,r);else if(r<65536){o=new Uint8Array(3);const l=new DataView(o.buffer);l.setUint8(0,126),l.setUint16(1,r)}else{o=new Uint8Array(9);const l=new DataView(o.buffer);l.setUint8(0,127),l.setBigUint64(1,BigInt(r))}s.data&&typeof s.data!="string"&&(o[0]|=128),e.enqueue(o),e.enqueue(t)})}})}let nh;function Tl(s){return s.reduce((e,t)=>e+t.length,0)}function bl(s,e){if(s[0].length===e)return s.shift();const t=new Uint8Array(e);let r=0;for(let o=0;o<e;o++)t[o]=s[0][r++],r===s[0].length&&(s.shift(),r=0);return s.length&&r<s[0].length&&(s[0]=s[0].slice(r)),t}function u_(s,e){nh||(nh=new TextDecoder);const t=[];let r=0,o=-1,l=!1;return new TransformStream({transform(u,h){for(t.push(u);;){if(r===0){if(Tl(t)<1)break;const d=bl(t,1);l=(d[0]&128)===128,o=d[0]&127,o<126?r=3:o===126?r=1:r=2}else if(r===1){if(Tl(t)<2)break;const d=bl(t,2);o=new DataView(d.buffer,d.byteOffset,d.length).getUint16(0),r=3}else if(r===2){if(Tl(t)<8)break;const d=bl(t,8),f=new DataView(d.buffer,d.byteOffset,d.length),p=f.getUint32(0);if(p>Math.pow(2,21)-1){h.enqueue(kh);break}o=p*Math.pow(2,32)+f.getUint32(4),r=3}else{if(Tl(t)<o)break;const d=bl(t,o);h.enqueue(Od(l?d:nh.decode(d),e)),r=0}if(o===0||o>s){h.enqueue(kh);break}}}})}const i0=4;function rn(s){if(s)return h_(s)}function h_(s){for(var e in rn.prototype)s[e]=rn.prototype[e];return s}rn.prototype.on=rn.prototype.addEventListener=function(s,e){return this._callbacks=this._callbacks||{},(this._callbacks["$"+s]=this._callbacks["$"+s]||[]).push(e),this};rn.prototype.once=function(s,e){function t(){this.off(s,t),e.apply(this,arguments)}return t.fn=e,this.on(s,t),this};rn.prototype.off=rn.prototype.removeListener=rn.prototype.removeAllListeners=rn.prototype.removeEventListener=function(s,e){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var t=this._callbacks["$"+s];if(!t)return this;if(arguments.length==1)return delete this._callbacks["$"+s],this;for(var r,o=0;o<t.length;o++)if(r=t[o],r===e||r.fn===e){t.splice(o,1);break}return t.length===0&&delete this._callbacks["$"+s],this};rn.prototype.emit=function(s){this._callbacks=this._callbacks||{};for(var e=new Array(arguments.length-1),t=this._callbacks["$"+s],r=1;r<arguments.length;r++)e[r-1]=arguments[r];if(t){t=t.slice(0);for(var r=0,o=t.length;r<o;++r)t[r].apply(this,e)}return this};rn.prototype.emitReserved=rn.prototype.emit;rn.prototype.listeners=function(s){return this._callbacks=this._callbacks||{},this._callbacks["$"+s]||[]};rn.prototype.hasListeners=function(s){return!!this.listeners(s).length};const dc=typeof Promise=="function"&&typeof Promise.resolve=="function"?e=>Promise.resolve().then(e):(e,t)=>t(e,0),oi=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),d_="arraybuffer";function r0(s,...e){return e.reduce((t,r)=>(s.hasOwnProperty(r)&&(t[r]=s[r]),t),{})}const f_=oi.setTimeout,p_=oi.clearTimeout;function fc(s,e){e.useNativeTimers?(s.setTimeoutFn=f_.bind(oi),s.clearTimeoutFn=p_.bind(oi)):(s.setTimeoutFn=oi.setTimeout.bind(oi),s.clearTimeoutFn=oi.clearTimeout.bind(oi))}const m_=1.33;function g_(s){return typeof s=="string"?v_(s):Math.ceil((s.byteLength||s.size)*m_)}function v_(s){let e=0,t=0;for(let r=0,o=s.length;r<o;r++)e=s.charCodeAt(r),e<128?t+=1:e<2048?t+=2:e<55296||e>=57344?t+=3:(r++,t+=4);return t}function s0(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function x_(s){let e="";for(let t in s)s.hasOwnProperty(t)&&(e.length&&(e+="&"),e+=encodeURIComponent(t)+"="+encodeURIComponent(s[t]));return e}function __(s){let e={},t=s.split("&");for(let r=0,o=t.length;r<o;r++){let l=t[r].split("=");e[decodeURIComponent(l[0])]=decodeURIComponent(l.slice(1).join("="))}return e}class y_ extends Error{constructor(e,t,r){super(e),this.description=t,this.context=r,this.type="TransportError"}}class kd extends rn{constructor(e){super(),this.writable=!1,fc(this,e),this.opts=e,this.query=e.query,this.socket=e.socket,this.supportsBinary=!e.forceBase64}onError(e,t,r){return super.emitReserved("error",new y_(e,t,r)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(e){this.readyState==="open"&&this.write(e)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(e){const t=Od(e,this.socket.binaryType);this.onPacket(t)}onPacket(e){super.emitReserved("packet",e)}onClose(e){this.readyState="closed",super.emitReserved("close",e)}pause(e){}createUri(e,t={}){return e+"://"+this._hostname()+this._port()+this.opts.path+this._query(t)}_hostname(){const e=this.opts.hostname;return e.indexOf(":")===-1?e:"["+e+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(e){const t=x_(e);return t.length?"?"+t:""}}class S_ extends kd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(e){this.readyState="pausing";const t=()=>{this.readyState="paused",e()};if(this._polling||!this.writable){let r=0;this._polling&&(r++,this.once("pollComplete",function(){--r||t()})),this.writable||(r++,this.once("drain",function(){--r||t()}))}else t()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(e){const t=r=>{if(this.readyState==="opening"&&r.type==="open"&&this.onOpen(),r.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(r)};l_(e,this.socket.binaryType).forEach(t),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const e=()=>{this.write([{type:"close"}])};this.readyState==="open"?e():this.once("open",e)}write(e){this.writable=!1,a_(e,t=>{this.doWrite(t,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const e=this.opts.secure?"https":"http",t=this.query||{};return this.opts.timestampRequests!==!1&&(t[this.opts.timestampParam]=s0()),!this.supportsBinary&&!t.sid&&(t.b64=1),this.createUri(e,t)}}let o0=!1;try{o0=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const M_=o0;function E_(){}class w_ extends S_{constructor(e){if(super(e),typeof location<"u"){const t=location.protocol==="https:";let r=location.port;r||(r=t?"443":"80"),this.xd=typeof location<"u"&&e.hostname!==location.hostname||r!==e.port}}doWrite(e,t){const r=this.request({method:"POST",data:e});r.on("success",t),r.on("error",(o,l)=>{this.onError("xhr post error",o,l)})}doPoll(){const e=this.request();e.on("data",this.onData.bind(this)),e.on("error",(t,r)=>{this.onError("xhr poll error",t,r)}),this.pollXhr=e}}class Li extends rn{constructor(e,t,r){super(),this.createRequest=e,fc(this,r),this._opts=r,this._method=r.method||"GET",this._uri=t,this._data=r.data!==void 0?r.data:null,this._create()}_create(){var e;const t=r0(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");t.xdomain=!!this._opts.xd;const r=this._xhr=this.createRequest(t);try{r.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){r.setDisableHeaderCheck&&r.setDisableHeaderCheck(!0);for(let o in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(o)&&r.setRequestHeader(o,this._opts.extraHeaders[o])}}catch{}if(this._method==="POST")try{r.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{r.setRequestHeader("Accept","*/*")}catch{}(e=this._opts.cookieJar)===null||e===void 0||e.addCookies(r),"withCredentials"in r&&(r.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(r.timeout=this._opts.requestTimeout),r.onreadystatechange=()=>{var o;r.readyState===3&&((o=this._opts.cookieJar)===null||o===void 0||o.parseCookies(r.getResponseHeader("set-cookie"))),r.readyState===4&&(r.status===200||r.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof r.status=="number"?r.status:0)},0))},r.send(this._data)}catch(o){this.setTimeoutFn(()=>{this._onError(o)},0);return}typeof document<"u"&&(this._index=Li.requestsCount++,Li.requests[this._index]=this)}_onError(e){this.emitReserved("error",e,this._xhr),this._cleanup(!0)}_cleanup(e){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=E_,e)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Li.requests[this._index],this._xhr=null}}_onLoad(){const e=this._xhr.responseText;e!==null&&(this.emitReserved("data",e),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}Li.requestsCount=0;Li.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",km);else if(typeof addEventListener=="function"){const s="onpagehide"in oi?"pagehide":"unload";addEventListener(s,km,!1)}}function km(){for(let s in Li.requests)Li.requests.hasOwnProperty(s)&&Li.requests[s].abort()}const T_=(function(){const s=a0({xdomain:!1});return s&&s.responseType!==null})();class b_ extends w_{constructor(e){super(e);const t=e&&e.forceBase64;this.supportsBinary=T_&&!t}request(e={}){return Object.assign(e,{xd:this.xd},this.opts),new Li(a0,this.uri(),e)}}function a0(s){const e=s.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!e||M_))return new XMLHttpRequest}catch{}if(!e)try{return new oi[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const l0=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class A_ extends kd{get name(){return"websocket"}doOpen(){const e=this.uri(),t=this.opts.protocols,r=l0?{}:r0(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(r.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(e,t,r)}catch(o){return this.emitReserved("error",o)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=e=>this.onClose({description:"websocket connection closed",context:e}),this.ws.onmessage=e=>this.onData(e.data),this.ws.onerror=e=>this.onError("websocket error",e)}write(e){this.writable=!1;for(let t=0;t<e.length;t++){const r=e[t],o=t===e.length-1;Fd(r,this.supportsBinary,l=>{try{this.doWrite(r,l)}catch{}o&&dc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const e=this.opts.secure?"wss":"ws",t=this.query||{};return this.opts.timestampRequests&&(t[this.opts.timestampParam]=s0()),this.supportsBinary||(t.b64=1),this.createUri(e,t)}}const ih=oi.WebSocket||oi.MozWebSocket;class C_ extends A_{createSocket(e,t,r){return l0?new ih(e,t,r):t?new ih(e,t):new ih(e)}doWrite(e,t){this.ws.send(t)}}class R_ extends kd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(e){return this.emitReserved("error",e)}this._transport.closed.then(()=>{this.onClose()}).catch(e=>{this.onError("webtransport error",e)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(e=>{const t=u_(Number.MAX_SAFE_INTEGER,this.socket.binaryType),r=e.readable.pipeThrough(t).getReader(),o=c_();o.readable.pipeTo(e.writable),this._writer=o.writable.getWriter();const l=()=>{r.read().then(({done:h,value:d})=>{h||(this.onPacket(d),l())}).catch(h=>{})};l();const u={type:"open"};this.query.sid&&(u.data=`{"sid":"${this.query.sid}"}`),this._writer.write(u).then(()=>this.onOpen())})})}write(e){this.writable=!1;for(let t=0;t<e.length;t++){const r=e[t],o=t===e.length-1;this._writer.write(r).then(()=>{o&&dc(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var e;(e=this._transport)===null||e===void 0||e.close()}}const P_={websocket:C_,webtransport:R_,polling:b_},N_=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,L_=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Bh(s){if(s.length>8e3)throw"URI too long";const e=s,t=s.indexOf("["),r=s.indexOf("]");t!=-1&&r!=-1&&(s=s.substring(0,t)+s.substring(t,r).replace(/:/g,";")+s.substring(r,s.length));let o=N_.exec(s||""),l={},u=14;for(;u--;)l[L_[u]]=o[u]||"";return t!=-1&&r!=-1&&(l.source=e,l.host=l.host.substring(1,l.host.length-1).replace(/;/g,":"),l.authority=l.authority.replace("[","").replace("]","").replace(/;/g,":"),l.ipv6uri=!0),l.pathNames=D_(l,l.path),l.queryKey=I_(l,l.query),l}function D_(s,e){const t=/\/{2,9}/g,r=e.replace(t,"/").split("/");return(e.slice(0,1)=="/"||e.length===0)&&r.splice(0,1),e.slice(-1)=="/"&&r.splice(r.length-1,1),r}function I_(s,e){const t={};return e.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(r,o,l){o&&(t[o]=l)}),t}const zh=typeof addEventListener=="function"&&typeof removeEventListener=="function",Zl=[];zh&&addEventListener("offline",()=>{Zl.forEach(s=>s())},!1);let c0=class to extends rn{constructor(e,t={}){var r,o;if(super(),this.binaryType=d_,this.writeBuffer=[],this._prevBufferLen=0,this._upgrades=[],this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,e&&typeof e=="object"&&(t=e,e=null),e){const l=Bh(e);t.hostname=l.host,t.secure=l.protocol==="https"||l.protocol==="wss",t.port=l.port,l.query&&(t.query=l.query)}else t.host&&(t.hostname=Bh(t.host).host);if(fc(this,t),this.secure=t.secure!=null?t.secure:typeof location<"u"&&location.protocol==="https:",t.hostname&&!t.port&&(t.port=this.secure?"443":"80"),this.hostname=t.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=t.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),t.transportImplementations&&t.transports)throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");t.transportImplementations||!((r=t.transports)===null||r===void 0)&&r.length&&typeof t.transports[0]=="function"?(this.transports=[],this._transportsByName=Object.create(null),((o=t.transportImplementations)!==null&&o!==void 0?o:t.transports).forEach(l=>{const u=l.prototype.name;this.transports.push(u),this._transportsByName[u]=l})):(this.transports=t.transports?[...t.transports]:["polling","websocket","webtransport"],this._transportsByName=P_),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},t),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=__(this.opts.query)),zh&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Zl.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(e){const t=Object.assign({},this.opts.query);t.EIO=i0,t.transport=e,this.id&&(t.sid=this.id);const r=Object.assign({},this.opts,{query:t,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[e]);return new this._transportsByName[e](r)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const e=this.opts.rememberUpgrade&&to.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const t=this.createTransport(e);t.open(),this.setTransport(t)}setTransport(e){this.transport&&this.transport.removeAllListeners(),this.transport=e,e.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",t=>this._onClose("transport close",t))}_probe(e){let t=this.createTransport(e),r=!1;to.priorWebsocketSuccess=!1;const o=()=>{r||(t.send([{type:"ping",data:"probe"}]),t.once("packet",g=>{if(!r)if(g.type==="pong"&&g.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",t),!t)return;to.priorWebsocketSuccess=t.name==="websocket",this.transport.pause(()=>{r||this.readyState!=="closed"&&(p(),this.setTransport(t),t.send([{type:"upgrade"}]),this.emitReserved("upgrade",t),t=null,this.upgrading=!1,this.flush())})}else{const v=new Error("probe error");v.transport=t.name,this.emitReserved("upgradeError",v)}}))};function l(){r||(r=!0,p(),t.close(),t=null)}const u=g=>{const v=new Error("probe error: "+g);v.transport=t.name,l(),this.emitReserved("upgradeError",v)};function h(){u("transport closed")}function d(){u("socket closed")}function f(g){t&&g.name!==t.name&&l()}const p=()=>{t.removeListener("open",o),t.removeListener("error",u),t.removeListener("close",h),this.off("close",d),this.off("upgrading",f)};t.once("open",o),t.once("error",u),t.once("close",h),this.once("close",d),this.once("upgrading",f),this._upgrades.indexOf("webtransport")!==-1&&e!=="webtransport"?this.setTimeoutFn(()=>{r||t.open()},200):t.open()}onOpen(){if(this.readyState="open",to.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush(),this.readyState==="open"&&this.opts.upgrade)for(let e=0;e<this._upgrades.length;e++)this._probe(this._upgrades[e])}_onPacket(e){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",e),this.emitReserved("heartbeat"),e.type){case"open":this.onHandshake(JSON.parse(e.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const t=new Error("server error");t.code=e.data,this._onError(t);break;case"message":this.emitReserved("data",e.data),this.emitReserved("message",e.data);break}}onHandshake(e){this.emitReserved("handshake",e),this.id=e.sid,this.transport.query.sid=e.sid,this._upgrades=this._filterUpgrades(e.upgrades),this._pingInterval=e.pingInterval,this._pingTimeout=e.pingTimeout,this._maxPayload=e.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const e=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+e,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},e),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const e=this._getWritablePackets();this.transport.send(e),this._prevBufferLen=e.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let t=1;for(let r=0;r<this.writeBuffer.length;r++){const o=this.writeBuffer[r].data;if(o&&(t+=g_(o)),r>0&&t>this._maxPayload)return this.writeBuffer.slice(0,r);t+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const e=Date.now()>this._pingTimeoutTime;return e&&(this._pingTimeoutTime=0,dc(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),e}write(e,t,r){return this._sendPacket("message",e,t,r),this}send(e,t,r){return this._sendPacket("message",e,t,r),this}_sendPacket(e,t,r,o){if(typeof t=="function"&&(o=t,t=void 0),typeof r=="function"&&(o=r,r=null),this.readyState==="closing"||this.readyState==="closed")return;r=r||{},r.compress=r.compress!==!1;const l={type:e,data:t,options:r};this.emitReserved("packetCreate",l),this.writeBuffer.push(l),o&&this.once("flush",o),this.flush()}close(){const e=()=>{this._onClose("forced close"),this.transport.close()},t=()=>{this.off("upgrade",t),this.off("upgradeError",t),e()},r=()=>{this.once("upgrade",t),this.once("upgradeError",t)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?r():e()}):this.upgrading?r():e()),this}_onError(e){if(to.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",e),this._onClose("transport error",e)}_onClose(e,t){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),zh&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const r=Zl.indexOf(this._offlineEventListener);r!==-1&&Zl.splice(r,1)}this.readyState="closed",this.id=null,this.emitReserved("close",e,t),this.writeBuffer=[],this._prevBufferLen=0}}_filterUpgrades(e){const t=[];for(let r=0;r<e.length;r++)~this.transports.indexOf(e[r])&&t.push(e[r]);return t}};c0.protocol=i0;function U_(s,e="",t){let r=s;t=t||typeof location<"u"&&location,s==null&&(s=t.protocol+"//"+t.host),typeof s=="string"&&(s.charAt(0)==="/"&&(s.charAt(1)==="/"?s=t.protocol+s:s=t.host+s),/^(https?|wss?):\/\//.test(s)||(typeof t<"u"?s=t.protocol+"//"+s:s="https://"+s),r=Bh(s)),r.port||(/^(http|ws)$/.test(r.protocol)?r.port="80":/^(http|ws)s$/.test(r.protocol)&&(r.port="443")),r.path=r.path||"/";const l=r.host.indexOf(":")!==-1?"["+r.host+"]":r.host;return r.id=r.protocol+"://"+l+":"+r.port+e,r.href=r.protocol+"://"+l+(t&&t.port===r.port?"":":"+r.port),r}const F_=typeof ArrayBuffer=="function",O_=s=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(s):s.buffer instanceof ArrayBuffer,u0=Object.prototype.toString,k_=typeof Blob=="function"||typeof Blob<"u"&&u0.call(Blob)==="[object BlobConstructor]",B_=typeof File=="function"||typeof File<"u"&&u0.call(File)==="[object FileConstructor]";function Bd(s){return F_&&(s instanceof ArrayBuffer||O_(s))||k_&&s instanceof Blob||B_&&s instanceof File}function Ql(s,e){if(!s||typeof s!="object")return!1;if(Array.isArray(s)){for(let t=0,r=s.length;t<r;t++)if(Ql(s[t]))return!0;return!1}if(Bd(s))return!0;if(s.toJSON&&typeof s.toJSON=="function"&&arguments.length===1)return Ql(s.toJSON(),!0);for(const t in s)if(Object.prototype.hasOwnProperty.call(s,t)&&Ql(s[t]))return!0;return!1}function z_(s){const e=[],t=s.data,r=s;return r.data=Jl(t,e),r.attachments=e.length,{packet:r,buffers:e}}function Jl(s,e,t){if(!s)return s;if(Bd(s)){const r={_placeholder:!0,num:e.length};return e.push(s),r}else if(Array.isArray(s)){const r=new Array(s.length);for(let o=0;o<s.length;o++)r[o]=Jl(s[o],e);return r}else if(typeof s=="object"&&!(s instanceof Date)){if(s.toJSON&&typeof s.toJSON=="function"&&!t)return Jl(s.toJSON(),e,!0);const r={};for(const o in s)Object.prototype.hasOwnProperty.call(s,o)&&(r[o]=Jl(s[o],e));return r}return s}function V_(s,e){return s.data=Vh(s.data,e),delete s.attachments,s}function Vh(s,e){if(!s)return s;if(s&&s._placeholder===!0){if(typeof s.num=="number"&&s.num>=0&&s.num<e.length)return e[s.num];throw new Error("illegal attachments")}else if(Array.isArray(s))for(let t=0;t<s.length;t++)s[t]=Vh(s[t],e);else if(typeof s=="object")for(const t in s)Object.prototype.hasOwnProperty.call(s,t)&&(s[t]=Vh(s[t],e));return s}const H_=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var bt;(function(s){s[s.CONNECT=0]="CONNECT",s[s.DISCONNECT=1]="DISCONNECT",s[s.EVENT=2]="EVENT",s[s.ACK=3]="ACK",s[s.CONNECT_ERROR=4]="CONNECT_ERROR",s[s.BINARY_EVENT=5]="BINARY_EVENT",s[s.BINARY_ACK=6]="BINARY_ACK"})(bt||(bt={}));class G_{constructor(e){this.replacer=e}encode(e){return(e.type===bt.EVENT||e.type===bt.ACK)&&Ql(e)?this.encodeAsBinary({type:e.type===bt.EVENT?bt.BINARY_EVENT:bt.BINARY_ACK,nsp:e.nsp,data:e.data,id:e.id}):[this.encodeAsString(e)]}encodeAsString(e){let t=""+e.type;return(e.type===bt.BINARY_EVENT||e.type===bt.BINARY_ACK)&&(t+=e.attachments+"-"),e.nsp&&e.nsp!=="/"&&(t+=e.nsp+","),e.id!=null&&(t+=e.id),e.data!=null&&(t+=JSON.stringify(e.data,this.replacer)),t}encodeAsBinary(e){const t=z_(e),r=this.encodeAsString(t.packet),o=t.buffers;return o.unshift(r),o}}class zd extends rn{constructor(e){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof e=="function"?{reviver:e}:e)}add(e){let t;if(typeof e=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");t=this.decodeString(e);const r=t.type===bt.BINARY_EVENT;r||t.type===bt.BINARY_ACK?(t.type=r?bt.EVENT:bt.ACK,this.reconstructor=new j_(t)):super.emitReserved("decoded",t)}else if(Bd(e)||e.base64)if(this.reconstructor)t=this.reconstructor.takeBinaryData(e),t&&(this.reconstructor=null,super.emitReserved("decoded",t));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+e)}decodeString(e){let t=0;const r={type:Number(e.charAt(0))};if(bt[r.type]===void 0)throw new Error("unknown packet type "+r.type);if(r.type===bt.BINARY_EVENT||r.type===bt.BINARY_ACK){const l=t+1;for(;e.charAt(++t)!=="-"&&t!=e.length;);const u=e.substring(l,t);if(u!=Number(u)||e.charAt(t)!=="-")throw new Error("Illegal attachments");const h=Number(u);if(!W_(h)||h<1)throw new Error("Illegal attachments");if(h>this.opts.maxAttachments)throw new Error("too many attachments");r.attachments=h}if(e.charAt(t+1)==="/"){const l=t+1;for(;++t&&!(e.charAt(t)===","||t===e.length););r.nsp=e.substring(l,t)}else r.nsp="/";const o=e.charAt(t+1);if(o!==""&&Number(o)==o){const l=t+1;for(;++t;){const u=e.charAt(t);if(u==null||Number(u)!=u){--t;break}if(t===e.length)break}r.id=Number(e.substring(l,t+1))}if(e.charAt(++t)){const l=this.tryParse(e.substr(t));if(zd.isPayloadValid(r.type,l))r.data=l;else throw new Error("invalid payload")}return r}tryParse(e){try{return JSON.parse(e,this.opts.reviver)}catch{return!1}}static isPayloadValid(e,t){switch(e){case bt.CONNECT:return Bm(t);case bt.DISCONNECT:return t===void 0;case bt.CONNECT_ERROR:return typeof t=="string"||Bm(t);case bt.EVENT:case bt.BINARY_EVENT:return Array.isArray(t)&&(typeof t[0]=="number"||typeof t[0]=="string"&&H_.indexOf(t[0])===-1);case bt.ACK:case bt.BINARY_ACK:return Array.isArray(t)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class j_{constructor(e){this.packet=e,this.buffers=[],this.reconPack=e}takeBinaryData(e){if(this.buffers.push(e),this.buffers.length===this.reconPack.attachments){const t=V_(this.reconPack,this.buffers);return this.finishedReconstruction(),t}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const W_=Number.isInteger||function(s){return typeof s=="number"&&isFinite(s)&&Math.floor(s)===s};function Bm(s){return Object.prototype.toString.call(s)==="[object Object]"}const X_=Object.freeze(Object.defineProperty({__proto__:null,Decoder:zd,Encoder:G_,get PacketType(){return bt}},Symbol.toStringTag,{value:"Module"}));function yi(s,e,t){return s.on(e,t),function(){s.off(e,t)}}const q_=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class h0 extends rn{constructor(e,t,r){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=e,this.nsp=t,r&&r.auth&&(this.auth=r.auth),this._opts=Object.assign({},r),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const e=this.io;this.subs=[yi(e,"open",this.onopen.bind(this)),yi(e,"packet",this.onpacket.bind(this)),yi(e,"error",this.onerror.bind(this)),yi(e,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...e){return e.unshift("message"),this.emit.apply(this,e),this}emit(e,...t){var r,o,l;if(q_.hasOwnProperty(e))throw new Error('"'+e.toString()+'" is a reserved event name');if(t.unshift(e),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(t),this;const u={type:bt.EVENT,data:t};if(u.options={},u.options.compress=this.flags.compress!==!1,typeof t[t.length-1]=="function"){const p=this.ids++,g=t.pop();this._registerAckCallback(p,g),u.id=p}const h=(o=(r=this.io.engine)===null||r===void 0?void 0:r.transport)===null||o===void 0?void 0:o.writable,d=this.connected&&!(!((l=this.io.engine)===null||l===void 0)&&l._hasPingExpired());return this.flags.volatile&&!h||(d?(this.notifyOutgoingListeners(u),this.packet(u)):this.sendBuffer.push(u)),this.flags={},this}_registerAckCallback(e,t){var r;const o=(r=this.flags.timeout)!==null&&r!==void 0?r:this._opts.ackTimeout;if(o===void 0){this.acks[e]=t;return}const l=this.io.setTimeoutFn(()=>{delete this.acks[e];for(let h=0;h<this.sendBuffer.length;h++)this.sendBuffer[h].id===e&&this.sendBuffer.splice(h,1);t.call(this,new Error("operation has timed out"))},o),u=(...h)=>{this.io.clearTimeoutFn(l),t.apply(this,h)};u.withError=!0,this.acks[e]=u}emitWithAck(e,...t){return new Promise((r,o)=>{const l=(u,h)=>u?o(u):r(h);l.withError=!0,t.push(l),this.emit(e,...t)})}_addToQueue(e){let t;typeof e[e.length-1]=="function"&&(t=e.pop());const r={id:this._queueSeq++,tryCount:0,pending:!1,args:e,flags:Object.assign({fromQueue:!0},this.flags)};e.push((o,...l)=>(this._queue[0],o!==null?r.tryCount>this._opts.retries&&(this._queue.shift(),t&&t(o)):(this._queue.shift(),t&&t(null,...l)),r.pending=!1,this._drainQueue())),this._queue.push(r),this._drainQueue()}_drainQueue(e=!1){if(!this.connected||this._queue.length===0)return;const t=this._queue[0];t.pending&&!e||(t.pending=!0,t.tryCount++,this.flags=t.flags,this.emit.apply(this,t.args))}packet(e){e.nsp=this.nsp,this.io._packet(e)}onopen(){typeof this.auth=="function"?this.auth(e=>{this._sendConnectPacket(e)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(e){this.packet({type:bt.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},e):e})}onerror(e){this.connected||this.emitReserved("connect_error",e)}onclose(e,t){this.connected=!1,delete this.id,this.emitReserved("disconnect",e,t),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(e=>{if(!this.sendBuffer.some(r=>String(r.id)===e)){const r=this.acks[e];delete this.acks[e],r.withError&&r.call(this,new Error("socket has been disconnected"))}})}onpacket(e){if(e.nsp===this.nsp)switch(e.type){case bt.CONNECT:e.data&&e.data.sid?this.onconnect(e.data.sid,e.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case bt.EVENT:case bt.BINARY_EVENT:this.onevent(e);break;case bt.ACK:case bt.BINARY_ACK:this.onack(e);break;case bt.DISCONNECT:this.ondisconnect();break;case bt.CONNECT_ERROR:this.destroy();const r=new Error(e.data.message);r.data=e.data.data,this.emitReserved("connect_error",r);break}}onevent(e){const t=e.data||[];e.id!=null&&t.push(this.ack(e.id)),this.connected?this.emitEvent(t):this.receiveBuffer.push(Object.freeze(t))}emitEvent(e){if(this._anyListeners&&this._anyListeners.length){const t=this._anyListeners.slice();for(const r of t)r.apply(this,e)}super.emit.apply(this,e),this._pid&&e.length&&typeof e[e.length-1]=="string"&&(this._lastOffset=e[e.length-1])}ack(e){const t=this;let r=!1;return function(...o){r||(r=!0,t.packet({type:bt.ACK,id:e,data:o}))}}onack(e){const t=this.acks[e.id];typeof t=="function"&&(delete this.acks[e.id],t.withError&&e.data.unshift(null),t.apply(this,e.data))}onconnect(e,t){this.id=e,this.recovered=t&&this._pid===t,this._pid=t,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(e=>this.emitEvent(e)),this.receiveBuffer=[],this.sendBuffer.forEach(e=>{this.notifyOutgoingListeners(e),this.packet(e)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(e=>e()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:bt.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(e){return this.flags.compress=e,this}get volatile(){return this.flags.volatile=!0,this}timeout(e){return this.flags.timeout=e,this}onAny(e){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(e),this}prependAny(e){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(e),this}offAny(e){if(!this._anyListeners)return this;if(e){const t=this._anyListeners;for(let r=0;r<t.length;r++)if(e===t[r])return t.splice(r,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(e){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(e),this}prependAnyOutgoing(e){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(e),this}offAnyOutgoing(e){if(!this._anyOutgoingListeners)return this;if(e){const t=this._anyOutgoingListeners;for(let r=0;r<t.length;r++)if(e===t[r])return t.splice(r,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(e){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const t=this._anyOutgoingListeners.slice();for(const r of t)r.apply(this,e.data)}}}function xo(s){s=s||{},this.ms=s.min||100,this.max=s.max||1e4,this.factor=s.factor||2,this.jitter=s.jitter>0&&s.jitter<=1?s.jitter:0,this.attempts=0}xo.prototype.duration=function(){var s=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var e=Math.random(),t=Math.floor(e*this.jitter*s);s=(Math.floor(e*10)&1)==0?s-t:s+t}return Math.min(s,this.max)|0};xo.prototype.reset=function(){this.attempts=0};xo.prototype.setMin=function(s){this.ms=s};xo.prototype.setMax=function(s){this.max=s};xo.prototype.setJitter=function(s){this.jitter=s};class Hh extends rn{constructor(e,t){var r;super(),this.nsps={},this.subs=[],e&&typeof e=="object"&&(t=e,e=void 0),t=t||{},t.path=t.path||"/socket.io",this.opts=t,fc(this,t),this.reconnection(t.reconnection!==!1),this.reconnectionAttempts(t.reconnectionAttempts||1/0),this.reconnectionDelay(t.reconnectionDelay||1e3),this.reconnectionDelayMax(t.reconnectionDelayMax||5e3),this.randomizationFactor((r=t.randomizationFactor)!==null&&r!==void 0?r:.5),this.backoff=new xo({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(t.timeout==null?2e4:t.timeout),this._readyState="closed",this.uri=e;const o=t.parser||X_;this.encoder=new o.Encoder,this.decoder=new o.Decoder,this._autoConnect=t.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(e){return arguments.length?(this._reconnection=!!e,e||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(e){return e===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=e,this)}reconnectionDelay(e){var t;return e===void 0?this._reconnectionDelay:(this._reconnectionDelay=e,(t=this.backoff)===null||t===void 0||t.setMin(e),this)}randomizationFactor(e){var t;return e===void 0?this._randomizationFactor:(this._randomizationFactor=e,(t=this.backoff)===null||t===void 0||t.setJitter(e),this)}reconnectionDelayMax(e){var t;return e===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=e,(t=this.backoff)===null||t===void 0||t.setMax(e),this)}timeout(e){return arguments.length?(this._timeout=e,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(e){if(~this._readyState.indexOf("open"))return this;this.engine=new c0(this.uri,this.opts);const t=this.engine,r=this;this._readyState="opening",this.skipReconnect=!1;const o=yi(t,"open",function(){r.onopen(),e&&e()}),l=h=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",h),e?e(h):this.maybeReconnectOnOpen()},u=yi(t,"error",l);if(this._timeout!==!1){const h=this._timeout,d=this.setTimeoutFn(()=>{o(),l(new Error("timeout")),t.close()},h);this.opts.autoUnref&&d.unref(),this.subs.push(()=>{this.clearTimeoutFn(d)})}return this.subs.push(o),this.subs.push(u),this}connect(e){return this.open(e)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const e=this.engine;this.subs.push(yi(e,"ping",this.onping.bind(this)),yi(e,"data",this.ondata.bind(this)),yi(e,"error",this.onerror.bind(this)),yi(e,"close",this.onclose.bind(this)),yi(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(e){try{this.decoder.add(e)}catch(t){this.onclose("parse error",t)}}ondecoded(e){dc(()=>{this.emitReserved("packet",e)},this.setTimeoutFn)}onerror(e){this.emitReserved("error",e)}socket(e,t){let r=this.nsps[e];return r?this._autoConnect&&!r.active&&r.connect():(r=new h0(this,e,t),this.nsps[e]=r),r}_destroy(e){const t=Object.keys(this.nsps);for(const r of t)if(this.nsps[r].active)return;this._close()}_packet(e){const t=this.encoder.encode(e);for(let r=0;r<t.length;r++)this.engine.write(t[r],e.options)}cleanup(){this.subs.forEach(e=>e()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(e,t){var r;this.cleanup(),(r=this.engine)===null||r===void 0||r.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",e,t),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const e=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const t=this.backoff.duration();this._reconnecting=!0;const r=this.setTimeoutFn(()=>{e.skipReconnect||(this.emitReserved("reconnect_attempt",e.backoff.attempts),!e.skipReconnect&&e.open(o=>{o?(e._reconnecting=!1,e.reconnect(),this.emitReserved("reconnect_error",o)):e.onreconnect()}))},t);this.opts.autoUnref&&r.unref(),this.subs.push(()=>{this.clearTimeoutFn(r)})}}onreconnect(){const e=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",e)}}const ea={};function ec(s,e){typeof s=="object"&&(e=s,s=void 0),e=e||{};const t=U_(s,e.path||"/socket.io"),r=t.source,o=t.id,l=t.path,u=ea[o]&&l in ea[o].nsps,h=e.forceNew||e["force new connection"]||e.multiplex===!1||u;let d;return h?d=new Hh(r,e):(ea[o]||(ea[o]=new Hh(r,e)),d=ea[o]),t.query&&!e.query&&(e.query=t.queryKey),d.socket(t.path,e)}Object.assign(ec,{Manager:Hh,Socket:h0,io:ec,connect:ec});/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),d0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=We.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...h},d)=>We.createElement("svg",{ref:d,...$_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:d0("lucide",o),...h},[...u.map(([f,p])=>We.createElement(f,p)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const It=(s,e)=>{const t=We.forwardRef(({className:r,...o},l)=>We.createElement(K_,{ref:l,iconNode:e,className:d0(`lucide-${Y_(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vd=It("BellRing",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=It("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f0=It("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ma=It("ChefHat",[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hd=It("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=It("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=It("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=It("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=It("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ca=It("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=It("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p0=It("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=It("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zm=It("Minus",[["path",{d:"M5 12h14",key:"1ays0h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=It("Nfc",[["path",{d:"M6 8.32a7.43 7.43 0 0 1 0 7.36",key:"9iaqei"}],["path",{d:"M9.46 6.21a11.76 11.76 0 0 1 0 11.58",key:"1yha7l"}],["path",{d:"M12.91 4.1a15.91 15.91 0 0 1 .01 15.8",key:"4iu2gk"}],["path",{d:"M16.37 2a20.16 20.16 0 0 1 0 20",key:"sap9u2"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tc=It("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=It("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m0=It("QrCode",[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=It("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=It("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=It("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=It("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=It("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ua=It("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=It("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vm=It("UtensilsCrossed",[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",key:"n7qcjb"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",key:"d0u48b"}],["path",{d:"m2.1 21.8 6.4-6.3",key:"yn04lh"}],["path",{d:"m19 5-7 7",key:"194lzd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=It("Utensils",[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"j28e5"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=It("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=It("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=It("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const no=It("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gd="170",ao={ROTATE:0,DOLLY:1,PAN:2},io={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},py=0,Hm=1,my=2,g0=1,v0=2,Qi=3,Or=0,Hn=1,Ji=2,Ur=0,lo=1,Gm=2,jm=3,Wm=4,gy=5,os=100,vy=101,xy=102,_y=103,yy=104,Sy=200,My=201,Ey=202,wy=203,Wh=204,Xh=205,Ty=206,by=207,Ay=208,Cy=209,Ry=210,Py=211,Ny=212,Ly=213,Dy=214,qh=0,Yh=1,$h=2,ho=3,Kh=4,Zh=5,Qh=6,Jh=7,x0=0,Iy=1,Uy=2,Fr=0,Fy=1,Oy=2,ky=3,By=4,zy=5,Vy=6,Hy=7,_0=300,fo=301,po=302,ed=303,td=304,pc=306,nd=1e3,ls=1001,id=1002,Ei=1003,Gy=1004,Al=1005,Ni=1006,rh=1007,cs=1008,rr=1009,y0=1010,S0=1011,fa=1012,jd=1013,hs=1014,er=1015,ga=1016,Wd=1017,Xd=1018,mo=1020,M0=35902,E0=1021,w0=1022,Mi=1023,T0=1024,b0=1025,co=1026,go=1027,A0=1028,qd=1029,C0=1030,Yd=1031,$d=1033,nc=33776,ic=33777,rc=33778,sc=33779,rd=35840,sd=35841,od=35842,ad=35843,ld=36196,cd=37492,ud=37496,hd=37808,dd=37809,fd=37810,pd=37811,md=37812,gd=37813,vd=37814,xd=37815,_d=37816,yd=37817,Sd=37818,Md=37819,Ed=37820,wd=37821,oc=36492,Td=36494,bd=36495,R0=36283,Ad=36284,Cd=36285,Rd=36286,jy=3200,Wy=3201,P0=0,Xy=1,Ir="",si="srgb",_o="srgb-linear",mc="linear",Ot="srgb",zs=7680,Xm=519,qy=512,Yy=513,$y=514,N0=515,Ky=516,Zy=517,Qy=518,Jy=519,qm=35044,Ym="300 es",tr=2e3,cc=2001;class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ac=Math.PI/180,Pd=180/Math.PI;function va(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[r&255]+wn[r>>8&255]+wn[r>>16&255]+wn[r>>24&255]).toLowerCase()}function mn(s,e,t){return Math.max(e,Math.min(t,s))}function e1(s,e){return(s%e+e)%e}function sh(s,e,t){return(1-t)*s+t*e}function ta(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function zn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const t1={DEG2RAD:ac};class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,r,o,l,u,h,d,f){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,h,d,f)}set(e,t,r,o,l,u,h,d,f){const p=this.elements;return p[0]=e,p[1]=o,p[2]=h,p[3]=t,p[4]=l,p[5]=d,p[6]=r,p[7]=u,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],h=r[3],d=r[6],f=r[1],p=r[4],g=r[7],v=r[2],_=r[5],E=r[8],w=o[0],M=o[3],y=o[6],L=o[1],P=o[4],A=o[7],X=o[2],F=o[5],O=o[8];return l[0]=u*w+h*L+d*X,l[3]=u*M+h*P+d*F,l[6]=u*y+h*A+d*O,l[1]=f*w+p*L+g*X,l[4]=f*M+p*P+g*F,l[7]=f*y+p*A+g*O,l[2]=v*w+_*L+E*X,l[5]=v*M+_*P+E*F,l[8]=v*y+_*A+E*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],d=e[6],f=e[7],p=e[8];return t*u*p-t*h*f-r*l*p+r*h*d+o*l*f-o*u*d}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],d=e[6],f=e[7],p=e[8],g=p*u-h*f,v=h*d-p*l,_=f*l-u*d,E=t*g+r*v+o*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=g*w,e[1]=(o*f-p*r)*w,e[2]=(h*r-o*u)*w,e[3]=v*w,e[4]=(p*t-o*d)*w,e[5]=(o*l-h*t)*w,e[6]=_*w,e[7]=(r*d-f*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,h){const d=Math.cos(l),f=Math.sin(l);return this.set(r*d,r*f,-r*(d*u+f*h)+u+e,-o*f,o*d,-o*(-f*u+d*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(oh.makeScale(e,t)),this}rotate(e){return this.premultiply(oh.makeRotation(-e)),this}translate(e,t){return this.premultiply(oh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oh=new gt;function L0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function uc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function n1(){const s=uc("canvas");return s.style.display="block",s}const $m={};function aa(s){s in $m||($m[s]=!0,console.warn(s))}function i1(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function r1(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function s1(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ct={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ot&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ot&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ir?mc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function nr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function uo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Km=[.64,.33,.3,.6,.15,.06],Zm=[.2126,.7152,.0722],Qm=[.3127,.329],Jm=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eg=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[_o]:{primaries:Km,whitePoint:Qm,transfer:mc,toXYZ:Jm,fromXYZ:eg,luminanceCoefficients:Zm,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:Km,whitePoint:Qm,transfer:Ot,toXYZ:Jm,fromXYZ:eg,luminanceCoefficients:Zm,outputColorSpaceConfig:{drawingBufferColorSpace:si}}});let Vs;class o1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=uc("canvas")),Vs.width=e.width,Vs.height=e.height;const r=Vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=uc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=nr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(nr(t[r]/255)*255):t[r]=nr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let a1=0;class D0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=va(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?l.push(ah(o[u].image)):l.push(ah(o[u]))}else l=ah(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function ah(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?o1.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let l1=0;class Gn extends ms{constructor(e=Gn.DEFAULT_IMAGE,t=Gn.DEFAULT_MAPPING,r=ls,o=ls,l=Ni,u=cs,h=Mi,d=rr,f=Gn.DEFAULT_ANISOTROPY,p=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=va(),this.name="",this.source=new D0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=d,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nd:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case id:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nd:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case id:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=_0;Gn.DEFAULT_ANISOTROPY=1;class Zt{constructor(e=0,t=0,r=0,o=1){Zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const d=e.elements,f=d[0],p=d[4],g=d[8],v=d[1],_=d[5],E=d[9],w=d[2],M=d[6],y=d[10];if(Math.abs(p-v)<.01&&Math.abs(g-w)<.01&&Math.abs(E-M)<.01){if(Math.abs(p+v)<.1&&Math.abs(g+w)<.1&&Math.abs(E+M)<.1&&Math.abs(f+_+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(f+1)/2,A=(_+1)/2,X=(y+1)/2,F=(p+v)/4,O=(g+w)/4,H=(E+M)/4;return P>A&&P>X?P<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(P),o=F/r,l=O/r):A>X?A<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(A),r=F/o,l=H/o):X<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(X),r=O/l,o=H/l),this.set(r,o,l,t),this}let L=Math.sqrt((M-E)*(M-E)+(g-w)*(g-w)+(v-p)*(v-p));return Math.abs(L)<.001&&(L=1),this.x=(M-E)/L,this.y=(g-w)/L,this.z=(v-p)/L,this.w=Math.acos((f+_+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class c1 extends ms{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Gn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let h=0;h<u;h++)this.textures[h]=l.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new D0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ds extends c1{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class I0 extends Gn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class u1 extends Gn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fs{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,h){let d=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];const v=l[u+0],_=l[u+1],E=l[u+2],w=l[u+3];if(h===0){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=g;return}if(h===1){e[t+0]=v,e[t+1]=_,e[t+2]=E,e[t+3]=w;return}if(g!==w||d!==v||f!==_||p!==E){let M=1-h;const y=d*v+f*_+p*E+g*w,L=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const X=Math.sqrt(P),F=Math.atan2(X,y*L);M=Math.sin(M*F)/X,h=Math.sin(h*F)/X}const A=h*L;if(d=d*M+v*A,f=f*M+_*A,p=p*M+E*A,g=g*M+w*A,M===1-h){const X=1/Math.sqrt(d*d+f*f+p*p+g*g);d*=X,f*=X,p*=X,g*=X}}e[t]=d,e[t+1]=f,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,u){const h=r[o],d=r[o+1],f=r[o+2],p=r[o+3],g=l[u],v=l[u+1],_=l[u+2],E=l[u+3];return e[t]=h*E+p*g+d*_-f*v,e[t+1]=d*E+p*v+f*g-h*_,e[t+2]=f*E+p*_+h*v-d*g,e[t+3]=p*E-h*g-d*v-f*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,h=Math.cos,d=Math.sin,f=h(r/2),p=h(o/2),g=h(l/2),v=d(r/2),_=d(o/2),E=d(l/2);switch(u){case"XYZ":this._x=v*p*g+f*_*E,this._y=f*_*g-v*p*E,this._z=f*p*E+v*_*g,this._w=f*p*g-v*_*E;break;case"YXZ":this._x=v*p*g+f*_*E,this._y=f*_*g-v*p*E,this._z=f*p*E-v*_*g,this._w=f*p*g+v*_*E;break;case"ZXY":this._x=v*p*g-f*_*E,this._y=f*_*g+v*p*E,this._z=f*p*E+v*_*g,this._w=f*p*g-v*_*E;break;case"ZYX":this._x=v*p*g-f*_*E,this._y=f*_*g+v*p*E,this._z=f*p*E-v*_*g,this._w=f*p*g+v*_*E;break;case"YZX":this._x=v*p*g+f*_*E,this._y=f*_*g+v*p*E,this._z=f*p*E-v*_*g,this._w=f*p*g-v*_*E;break;case"XZY":this._x=v*p*g-f*_*E,this._y=f*_*g-v*p*E,this._z=f*p*E+v*_*g,this._w=f*p*g+v*_*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],h=t[5],d=t[9],f=t[2],p=t[6],g=t[10],v=r+h+g;if(v>0){const _=.5/Math.sqrt(v+1);this._w=.25/_,this._x=(p-d)*_,this._y=(l-f)*_,this._z=(u-o)*_}else if(r>h&&r>g){const _=2*Math.sqrt(1+r-h-g);this._w=(p-d)/_,this._x=.25*_,this._y=(o+u)/_,this._z=(l+f)/_}else if(h>g){const _=2*Math.sqrt(1+h-r-g);this._w=(l-f)/_,this._x=(o+u)/_,this._y=.25*_,this._z=(d+p)/_}else{const _=2*Math.sqrt(1+g-r-h);this._w=(u-o)/_,this._x=(l+f)/_,this._y=(d+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,h=t._x,d=t._y,f=t._z,p=t._w;return this._x=r*p+u*h+o*f-l*d,this._y=o*p+u*d+l*h-r*f,this._z=l*p+u*f+r*d-o*h,this._w=u*p-r*h-o*d-l*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let h=u*e._w+r*e._x+o*e._y+l*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const d=1-h*h;if(d<=Number.EPSILON){const _=1-t;return this._w=_*u+t*this._w,this._x=_*r+t*this._x,this._y=_*o+t*this._y,this._z=_*l+t*this._z,this.normalize(),this}const f=Math.sqrt(d),p=Math.atan2(f,h),g=Math.sin((1-t)*p)/f,v=Math.sin(t*p)/f;return this._w=u*g+this._w*v,this._x=r*g+this._x*v,this._y=o*g+this._y*v,this._z=l*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,h=e.z,d=e.w,f=2*(u*o-h*r),p=2*(h*t-l*o),g=2*(l*r-u*t);return this.x=t+d*f+u*g-h*p,this.y=r+d*p+h*f-l*g,this.z=o+d*g+l*p-u*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,h=t.y,d=t.z;return this.x=o*d-l*h,this.y=l*u-r*d,this.z=r*h-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return lh.copy(this).projectOnVector(e),this.sub(lh)}reflect(e){return this.sub(lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(mn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lh=new q,tg=new fs;class xa{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=l.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,vi):vi.fromBufferAttribute(l,u),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Cl.copy(r.boundingBox)),Cl.applyMatrix4(e.matrixWorld),this.union(Cl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),Rl.subVectors(this.max,na),Hs.subVectors(e.a,na),Gs.subVectors(e.b,na),js.subVectors(e.c,na),Ar.subVectors(Gs,Hs),Cr.subVectors(js,Gs),Jr.subVectors(Hs,js);let t=[0,-Ar.z,Ar.y,0,-Cr.z,Cr.y,0,-Jr.z,Jr.y,Ar.z,0,-Ar.x,Cr.z,0,-Cr.x,Jr.z,0,-Jr.x,-Ar.y,Ar.x,0,-Cr.y,Cr.x,0,-Jr.y,Jr.x,0];return!ch(t,Hs,Gs,js,Rl)||(t=[1,0,0,0,1,0,0,0,1],!ch(t,Hs,Gs,js,Rl))?!1:(Pl.crossVectors(Ar,Cr),t=[Pl.x,Pl.y,Pl.z],ch(t,Hs,Gs,js,Rl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const qi=[new q,new q,new q,new q,new q,new q,new q,new q],vi=new q,Cl=new xa,Hs=new q,Gs=new q,js=new q,Ar=new q,Cr=new q,Jr=new q,na=new q,Rl=new q,Pl=new q,es=new q;function ch(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){es.fromArray(s,l);const h=o.x*Math.abs(es.x)+o.y*Math.abs(es.y)+o.z*Math.abs(es.z),d=e.dot(es),f=t.dot(es),p=r.dot(es);if(Math.max(-Math.max(d,f,p),Math.min(d,f,p))>h)return!1}return!0}const h1=new xa,ia=new q,uh=new q;class Kd{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):h1.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);const t=ia.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ia,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(uh)),this.expandByPoint(ia.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yi=new q,hh=new q,Nl=new q,Rr=new q,dh=new q,Ll=new q,fh=new q;class U0{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){hh.copy(e).add(t).multiplyScalar(.5),Nl.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(hh);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Nl),h=Rr.dot(this.direction),d=-Rr.dot(Nl),f=Rr.lengthSq(),p=Math.abs(1-u*u);let g,v,_,E;if(p>0)if(g=u*d-h,v=u*h-d,E=l*p,g>=0)if(v>=-E)if(v<=E){const w=1/p;g*=w,v*=w,_=g*(g+u*v+2*h)+v*(u*g+v+2*d)+f}else v=l,g=Math.max(0,-(u*v+h)),_=-g*g+v*(v+2*d)+f;else v=-l,g=Math.max(0,-(u*v+h)),_=-g*g+v*(v+2*d)+f;else v<=-E?(g=Math.max(0,-(-u*l+h)),v=g>0?-l:Math.min(Math.max(-l,-d),l),_=-g*g+v*(v+2*d)+f):v<=E?(g=0,v=Math.min(Math.max(-l,-d),l),_=v*(v+2*d)+f):(g=Math.max(0,-(u*l+h)),v=g>0?l:Math.min(Math.max(-l,-d),l),_=-g*g+v*(v+2*d)+f);else v=u>0?-l:l,g=Math.max(0,-(u*v+h)),_=-g*g+v*(v+2*d)+f;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(hh).addScaledVector(Nl,v),_}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);const r=Yi.dot(this.direction),o=Yi.dot(Yi)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),h=r-u,d=r+u;return d<0?null:h<0?this.at(d,t):this.at(h,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,h,d;const f=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,v=this.origin;return f>=0?(r=(e.min.x-v.x)*f,o=(e.max.x-v.x)*f):(r=(e.max.x-v.x)*f,o=(e.min.x-v.x)*f),p>=0?(l=(e.min.y-v.y)*p,u=(e.max.y-v.y)*p):(l=(e.max.y-v.y)*p,u=(e.min.y-v.y)*p),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),g>=0?(h=(e.min.z-v.z)*g,d=(e.max.z-v.z)*g):(h=(e.max.z-v.z)*g,d=(e.min.z-v.z)*g),r>d||h>o)||((h>r||r!==r)&&(r=h),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,r,o,l){dh.subVectors(t,e),Ll.subVectors(r,e),fh.crossVectors(dh,Ll);let u=this.direction.dot(fh),h;if(u>0){if(o)return null;h=1}else if(u<0)h=-1,u=-u;else return null;Rr.subVectors(this.origin,e);const d=h*this.direction.dot(Ll.crossVectors(Rr,Ll));if(d<0)return null;const f=h*this.direction.dot(dh.cross(Rr));if(f<0||d+f>u)return null;const p=-h*Rr.dot(fh);return p<0?null:this.at(p/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(e,t,r,o,l,u,h,d,f,p,g,v,_,E,w,M){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,h,d,f,p,g,v,_,E,w,M)}set(e,t,r,o,l,u,h,d,f,p,g,v,_,E,w,M){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=u,y[9]=h,y[13]=d,y[2]=f,y[6]=p,y[10]=g,y[14]=v,y[3]=_,y[7]=E,y[11]=w,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Ws.setFromMatrixColumn(e,0).length(),l=1/Ws.setFromMatrixColumn(e,1).length(),u=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),h=Math.sin(r),d=Math.cos(o),f=Math.sin(o),p=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const v=u*p,_=u*g,E=h*p,w=h*g;t[0]=d*p,t[4]=-d*g,t[8]=f,t[1]=_+E*f,t[5]=v-w*f,t[9]=-h*d,t[2]=w-v*f,t[6]=E+_*f,t[10]=u*d}else if(e.order==="YXZ"){const v=d*p,_=d*g,E=f*p,w=f*g;t[0]=v+w*h,t[4]=E*h-_,t[8]=u*f,t[1]=u*g,t[5]=u*p,t[9]=-h,t[2]=_*h-E,t[6]=w+v*h,t[10]=u*d}else if(e.order==="ZXY"){const v=d*p,_=d*g,E=f*p,w=f*g;t[0]=v-w*h,t[4]=-u*g,t[8]=E+_*h,t[1]=_+E*h,t[5]=u*p,t[9]=w-v*h,t[2]=-u*f,t[6]=h,t[10]=u*d}else if(e.order==="ZYX"){const v=u*p,_=u*g,E=h*p,w=h*g;t[0]=d*p,t[4]=E*f-_,t[8]=v*f+w,t[1]=d*g,t[5]=w*f+v,t[9]=_*f-E,t[2]=-f,t[6]=h*d,t[10]=u*d}else if(e.order==="YZX"){const v=u*d,_=u*f,E=h*d,w=h*f;t[0]=d*p,t[4]=w-v*g,t[8]=E*g+_,t[1]=g,t[5]=u*p,t[9]=-h*p,t[2]=-f*p,t[6]=_*g+E,t[10]=v-w*g}else if(e.order==="XZY"){const v=u*d,_=u*f,E=h*d,w=h*f;t[0]=d*p,t[4]=-g,t[8]=f*p,t[1]=v*g+w,t[5]=u*p,t[9]=_*g-E,t[2]=E*g-_,t[6]=h*p,t[10]=w*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d1,e,f1)}lookAt(e,t,r){const o=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Pr.crossVectors(r,Yn),Pr.lengthSq()===0&&(Math.abs(r.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Pr.crossVectors(r,Yn)),Pr.normalize(),Dl.crossVectors(Yn,Pr),o[0]=Pr.x,o[4]=Dl.x,o[8]=Yn.x,o[1]=Pr.y,o[5]=Dl.y,o[9]=Yn.y,o[2]=Pr.z,o[6]=Dl.z,o[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],h=r[4],d=r[8],f=r[12],p=r[1],g=r[5],v=r[9],_=r[13],E=r[2],w=r[6],M=r[10],y=r[14],L=r[3],P=r[7],A=r[11],X=r[15],F=o[0],O=o[4],H=o[8],N=o[12],C=o[1],k=o[5],te=o[9],Z=o[13],le=o[2],oe=o[6],ce=o[10],he=o[14],V=o[3],de=o[7],ae=o[11],U=o[15];return l[0]=u*F+h*C+d*le+f*V,l[4]=u*O+h*k+d*oe+f*de,l[8]=u*H+h*te+d*ce+f*ae,l[12]=u*N+h*Z+d*he+f*U,l[1]=p*F+g*C+v*le+_*V,l[5]=p*O+g*k+v*oe+_*de,l[9]=p*H+g*te+v*ce+_*ae,l[13]=p*N+g*Z+v*he+_*U,l[2]=E*F+w*C+M*le+y*V,l[6]=E*O+w*k+M*oe+y*de,l[10]=E*H+w*te+M*ce+y*ae,l[14]=E*N+w*Z+M*he+y*U,l[3]=L*F+P*C+A*le+X*V,l[7]=L*O+P*k+A*oe+X*de,l[11]=L*H+P*te+A*ce+X*ae,l[15]=L*N+P*Z+A*he+X*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],h=e[5],d=e[9],f=e[13],p=e[2],g=e[6],v=e[10],_=e[14],E=e[3],w=e[7],M=e[11],y=e[15];return E*(+l*d*g-o*f*g-l*h*v+r*f*v+o*h*_-r*d*_)+w*(+t*d*_-t*f*v+l*u*v-o*u*_+o*f*p-l*d*p)+M*(+t*f*g-t*h*_-l*u*g+r*u*_+l*h*p-r*f*p)+y*(-o*h*p-t*d*g+t*h*v+o*u*g-r*u*v+r*d*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],d=e[6],f=e[7],p=e[8],g=e[9],v=e[10],_=e[11],E=e[12],w=e[13],M=e[14],y=e[15],L=g*M*f-w*v*f+w*d*_-h*M*_-g*d*y+h*v*y,P=E*v*f-p*M*f-E*d*_+u*M*_+p*d*y-u*v*y,A=p*w*f-E*g*f+E*h*_-u*w*_-p*h*y+u*g*y,X=E*g*d-p*w*d-E*h*v+u*w*v+p*h*M-u*g*M,F=t*L+r*P+o*A+l*X;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/F;return e[0]=L*O,e[1]=(w*v*l-g*M*l-w*o*_+r*M*_+g*o*y-r*v*y)*O,e[2]=(h*M*l-w*d*l+w*o*f-r*M*f-h*o*y+r*d*y)*O,e[3]=(g*d*l-h*v*l-g*o*f+r*v*f+h*o*_-r*d*_)*O,e[4]=P*O,e[5]=(p*M*l-E*v*l+E*o*_-t*M*_-p*o*y+t*v*y)*O,e[6]=(E*d*l-u*M*l-E*o*f+t*M*f+u*o*y-t*d*y)*O,e[7]=(u*v*l-p*d*l+p*o*f-t*v*f-u*o*_+t*d*_)*O,e[8]=A*O,e[9]=(E*g*l-p*w*l-E*r*_+t*w*_+p*r*y-t*g*y)*O,e[10]=(u*w*l-E*h*l+E*r*f-t*w*f-u*r*y+t*h*y)*O,e[11]=(p*h*l-u*g*l-p*r*f+t*g*f+u*r*_-t*h*_)*O,e[12]=X*O,e[13]=(p*w*o-E*g*o+E*r*v-t*w*v-p*r*M+t*g*M)*O,e[14]=(E*h*o-u*w*o-E*r*d+t*w*d+u*r*M-t*h*M)*O,e[15]=(u*g*o-p*h*o+p*r*d-t*g*d-u*r*v+t*h*v)*O,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,h=e.y,d=e.z,f=l*u,p=l*h;return this.set(f*u+r,f*h-o*d,f*d+o*h,0,f*h+o*d,p*h+r,p*d-o*u,0,f*d-o*h,p*d+o*u,l*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,h=t._z,d=t._w,f=l+l,p=u+u,g=h+h,v=l*f,_=l*p,E=l*g,w=u*p,M=u*g,y=h*g,L=d*f,P=d*p,A=d*g,X=r.x,F=r.y,O=r.z;return o[0]=(1-(w+y))*X,o[1]=(_+A)*X,o[2]=(E-P)*X,o[3]=0,o[4]=(_-A)*F,o[5]=(1-(v+y))*F,o[6]=(M+L)*F,o[7]=0,o[8]=(E+P)*O,o[9]=(M-L)*O,o[10]=(1-(v+w))*O,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Ws.set(o[0],o[1],o[2]).length();const u=Ws.set(o[4],o[5],o[6]).length(),h=Ws.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],xi.copy(this);const f=1/l,p=1/u,g=1/h;return xi.elements[0]*=f,xi.elements[1]*=f,xi.elements[2]*=f,xi.elements[4]*=p,xi.elements[5]*=p,xi.elements[6]*=p,xi.elements[8]*=g,xi.elements[9]*=g,xi.elements[10]*=g,t.setFromRotationMatrix(xi),r.x=l,r.y=u,r.z=h,this}makePerspective(e,t,r,o,l,u,h=tr){const d=this.elements,f=2*l/(t-e),p=2*l/(r-o),g=(t+e)/(t-e),v=(r+o)/(r-o);let _,E;if(h===tr)_=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(h===cc)_=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=f,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=p,d[9]=v,d[13]=0,d[2]=0,d[6]=0,d[10]=_,d[14]=E,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,r,o,l,u,h=tr){const d=this.elements,f=1/(t-e),p=1/(r-o),g=1/(u-l),v=(t+e)*f,_=(r+o)*p;let E,w;if(h===tr)E=(u+l)*g,w=-2*g;else if(h===cc)E=l*g,w=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=2*f,d[4]=0,d[8]=0,d[12]=-v,d[1]=0,d[5]=2*p,d[9]=0,d[13]=-_,d[2]=0,d[6]=0,d[10]=w,d[14]=-E,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ws=new q,xi=new Yt,d1=new q(0,0,0),f1=new q(1,1,1),Pr=new q,Dl=new q,Yn=new q,ng=new Yt,ig=new fs;class Ui{constructor(e=0,t=0,r=0,o=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],h=o[8],d=o[1],f=o[5],p=o[9],g=o[2],v=o[6],_=o[10];switch(t){case"XYZ":this._y=Math.asin(mn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,f),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,_),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(mn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-u,f)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-mn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,_),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-u,f));break;case"YZX":this._z=Math.asin(mn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(h,_));break;case"XZY":this._z=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,f),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return ng.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ng,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ig.setFromEuler(this),this.setFromQuaternion(ig,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class F0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let p1=0;const rg=new q,Xs=new fs,$i=new Yt,Il=new q,ra=new q,m1=new q,g1=new fs,sg=new q(1,0,0),og=new q(0,1,0),ag=new q(0,0,1),lg={type:"added"},v1={type:"removed"},qs={type:"childadded",child:null},ph={type:"childremoved",child:null};class bn extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new q,t=new Ui,r=new fs,o=new q(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Yt},normalMatrix:{value:new gt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new F0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(sg,e)}rotateY(e){return this.rotateOnAxis(og,e)}rotateZ(e){return this.rotateOnAxis(ag,e)}translateOnAxis(e,t){return rg.copy(e).applyQuaternion(this.quaternion),this.position.add(rg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sg,e)}translateY(e){return this.translateOnAxis(og,e)}translateZ(e){return this.translateOnAxis(ag,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Il.copy(e):Il.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(ra,Il,this.up):$i.lookAt(Il,ra,this.up),this.quaternion.setFromRotationMatrix($i),o&&($i.extractRotation(o.matrixWorld),Xs.setFromRotationMatrix($i),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lg),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v1),ph.child=e,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lg),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,m1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,g1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const d=h.shapes;if(Array.isArray(d))for(let f=0,p=d.length;f<p;f++){const g=d[f];l(e.shapes,g)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let d=0,f=this.material.length;d<f;d++)h.push(l(e.materials,this.material[d]));o.material=h}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const d=this.animations[h];o.animations.push(l(e.animations,d))}}if(t){const h=u(e.geometries),d=u(e.materials),f=u(e.textures),p=u(e.images),g=u(e.shapes),v=u(e.skeletons),_=u(e.animations),E=u(e.nodes);h.length>0&&(r.geometries=h),d.length>0&&(r.materials=d),f.length>0&&(r.textures=f),p.length>0&&(r.images=p),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),_.length>0&&(r.animations=_),E.length>0&&(r.nodes=E)}return r.object=o,r;function u(h){const d=[];for(const f in h){const p=h[f];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}bn.DEFAULT_UP=new q(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _i=new q,Ki=new q,mh=new q,Zi=new q,Ys=new q,$s=new q,cg=new q,gh=new q,vh=new q,xh=new q,_h=new Zt,yh=new Zt,Sh=new Zt;class Si{constructor(e=new q,t=new q,r=new q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),_i.subVectors(e,t),o.cross(_i);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){_i.subVectors(o,t),Ki.subVectors(r,t),mh.subVectors(e,t);const u=_i.dot(_i),h=_i.dot(Ki),d=_i.dot(mh),f=Ki.dot(Ki),p=Ki.dot(mh),g=u*f-h*h;if(g===0)return l.set(0,0,0),null;const v=1/g,_=(f*d-h*p)*v,E=(u*p-h*d)*v;return l.set(1-_-E,E,_)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,r,o,l,u,h,d){return this.getBarycoord(e,t,r,o,Zi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,Zi.x),d.addScaledVector(u,Zi.y),d.addScaledVector(h,Zi.z),d)}static getInterpolatedAttribute(e,t,r,o,l,u){return _h.setScalar(0),yh.setScalar(0),Sh.setScalar(0),_h.fromBufferAttribute(e,t),yh.fromBufferAttribute(e,r),Sh.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(_h,l.x),u.addScaledVector(yh,l.y),u.addScaledVector(Sh,l.z),u}static isFrontFacing(e,t,r,o){return _i.subVectors(r,t),Ki.subVectors(e,t),_i.cross(Ki).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),_i.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Si.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,h;Ys.subVectors(o,r),$s.subVectors(l,r),gh.subVectors(e,r);const d=Ys.dot(gh),f=$s.dot(gh);if(d<=0&&f<=0)return t.copy(r);vh.subVectors(e,o);const p=Ys.dot(vh),g=$s.dot(vh);if(p>=0&&g<=p)return t.copy(o);const v=d*g-p*f;if(v<=0&&d>=0&&p<=0)return u=d/(d-p),t.copy(r).addScaledVector(Ys,u);xh.subVectors(e,l);const _=Ys.dot(xh),E=$s.dot(xh);if(E>=0&&_<=E)return t.copy(l);const w=_*f-d*E;if(w<=0&&f>=0&&E<=0)return h=f/(f-E),t.copy(r).addScaledVector($s,h);const M=p*E-_*g;if(M<=0&&g-p>=0&&_-E>=0)return cg.subVectors(l,o),h=(g-p)/(g-p+(_-E)),t.copy(o).addScaledVector(cg,h);const y=1/(M+w+v);return u=w*y,h=v*y,t.copy(r).addScaledVector(Ys,u).addScaledVector($s,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const O0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function Mh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class yt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Ct.workingColorSpace){if(e=e1(e,1),t=mn(t,0,1),r=mn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Mh(u,l,e+1/3),this.g=Mh(u,l,e),this.b=Mh(u,l,e-1/3)}return Ct.toWorkingColorSpace(this,o),this}setStyle(e,t=si){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){const r=O0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return Ct.fromWorkingColorSpace(Tn.copy(this),e),Math.round(mn(Tn.r*255,0,255))*65536+Math.round(mn(Tn.g*255,0,255))*256+Math.round(mn(Tn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(Tn.copy(this),t);const r=Tn.r,o=Tn.g,l=Tn.b,u=Math.max(r,o,l),h=Math.min(r,o,l);let d,f;const p=(h+u)/2;if(h===u)d=0,f=0;else{const g=u-h;switch(f=p<=.5?g/(u+h):g/(2-u-h),u){case r:d=(o-l)/g+(o<l?6:0);break;case o:d=(l-r)/g+2;break;case l:d=(r-o)/g+4;break}d/=6}return e.h=d,e.s=f,e.l=p,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=si){Ct.fromWorkingColorSpace(Tn.copy(this),e);const t=Tn.r,r=Tn.g,o=Tn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(Ul);const r=sh(Nr.h,Ul.h,t),o=sh(Nr.s,Ul.s,t),l=sh(Nr.l,Ul.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new yt;yt.NAMES=O0;let x1=0;class yo extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=va(),this.name="",this.blending=lo,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(r.blending=this.blending),this.side!==Or&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Wh&&(r.blendSrc=this.blendSrc),this.blendDst!==Xh&&(r.blendDst=this.blendDst),this.blendEquation!==os&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const h in l){const d=l[h];delete d.metadata,u.push(d)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class k0 extends yo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=x0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new q,Fl=new Ye;class Di{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=qm,this.updateRanges=[],this.gpuType=er,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Fl.fromBufferAttribute(this,t),Fl.applyMatrix3(e),this.setXY(t,Fl.x,Fl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ta(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=zn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ta(t,this.array)),t}setX(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ta(t,this.array)),t}setY(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ta(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ta(t,this.array)),t}setW(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),r=zn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),r=zn(r,this.array),o=zn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),r=zn(r,this.array),o=zn(o,this.array),l=zn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qm&&(e.usage=this.usage),e}}class B0 extends Di{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class z0 extends Di{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Qt extends Di{constructor(e,t,r){super(new Float32Array(e),t,r)}}let _1=0;const ri=new Yt,Eh=new bn,Ks=new q,$n=new xa,sa=new xa,pn=new q;class li extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L0(e)?z0:B0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new gt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,r){return ri.makeTranslation(e,t,r),this.applyMatrix4(ri),this}scale(e,t,r){return ri.makeScale(e,t,r),this.applyMatrix4(ri),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Qt(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];$n.setFromBufferAttribute(l),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const h=t[l];sa.setFromBufferAttribute(h),this.morphTargetsRelative?(pn.addVectors($n.min,sa.min),$n.expandByPoint(pn),pn.addVectors($n.max,sa.max),$n.expandByPoint(pn)):($n.expandByPoint(sa.min),$n.expandByPoint(sa.max))}$n.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)pn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(pn));if(t)for(let l=0,u=t.length;l<u;l++){const h=t[l],d=this.morphTargetsRelative;for(let f=0,p=h.count;f<p;f++)pn.fromBufferAttribute(h,f),d&&(Ks.fromBufferAttribute(e,f),pn.add(Ks)),o=Math.max(o,r.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Di(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),h=[],d=[];for(let H=0;H<r.count;H++)h[H]=new q,d[H]=new q;const f=new q,p=new q,g=new q,v=new Ye,_=new Ye,E=new Ye,w=new q,M=new q;function y(H,N,C){f.fromBufferAttribute(r,H),p.fromBufferAttribute(r,N),g.fromBufferAttribute(r,C),v.fromBufferAttribute(l,H),_.fromBufferAttribute(l,N),E.fromBufferAttribute(l,C),p.sub(f),g.sub(f),_.sub(v),E.sub(v);const k=1/(_.x*E.y-E.x*_.y);isFinite(k)&&(w.copy(p).multiplyScalar(E.y).addScaledVector(g,-_.y).multiplyScalar(k),M.copy(g).multiplyScalar(_.x).addScaledVector(p,-E.x).multiplyScalar(k),h[H].add(w),h[N].add(w),h[C].add(w),d[H].add(M),d[N].add(M),d[C].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let H=0,N=L.length;H<N;++H){const C=L[H],k=C.start,te=C.count;for(let Z=k,le=k+te;Z<le;Z+=3)y(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}const P=new q,A=new q,X=new q,F=new q;function O(H){X.fromBufferAttribute(o,H),F.copy(X);const N=h[H];P.copy(N),P.sub(X.multiplyScalar(X.dot(N))).normalize(),A.crossVectors(F,N);const k=A.dot(d[H])<0?-1:1;u.setXYZW(H,P.x,P.y,P.z,k)}for(let H=0,N=L.length;H<N;++H){const C=L[H],k=C.start,te=C.count;for(let Z=k,le=k+te;Z<le;Z+=3)O(e.getX(Z+0)),O(e.getX(Z+1)),O(e.getX(Z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Di(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,_=r.count;v<_;v++)r.setXYZ(v,0,0,0);const o=new q,l=new q,u=new q,h=new q,d=new q,f=new q,p=new q,g=new q;if(e)for(let v=0,_=e.count;v<_;v+=3){const E=e.getX(v+0),w=e.getX(v+1),M=e.getX(v+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,M),p.subVectors(u,l),g.subVectors(o,l),p.cross(g),h.fromBufferAttribute(r,E),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,M),h.add(p),d.add(p),f.add(p),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(M,f.x,f.y,f.z)}else for(let v=0,_=t.count;v<_;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),p.subVectors(u,l),g.subVectors(o,l),p.cross(g),r.setXYZ(v+0,p.x,p.y,p.z),r.setXYZ(v+1,p.x,p.y,p.z),r.setXYZ(v+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(h,d){const f=h.array,p=h.itemSize,g=h.normalized,v=new f.constructor(d.length*p);let _=0,E=0;for(let w=0,M=d.length;w<M;w++){h.isInterleavedBufferAttribute?_=d[w]*h.data.stride+h.offset:_=d[w]*p;for(let y=0;y<p;y++)v[E++]=f[_++]}return new Di(v,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new li,r=this.index.array,o=this.attributes;for(const h in o){const d=o[h],f=e(d,r);t.setAttribute(h,f)}const l=this.morphAttributes;for(const h in l){const d=[],f=l[h];for(let p=0,g=f.length;p<g;p++){const v=f[p],_=e(v,r);d.push(_)}t.morphAttributes[h]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,d=u.length;h<d;h++){const f=u[h];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const f=r[d];e.data.attributes[d]=f.toJSON(e.data)}const o={};let l=!1;for(const d in this.morphAttributes){const f=this.morphAttributes[d],p=[];for(let g=0,v=f.length;g<v;g++){const _=f[g];p.push(_.toJSON(e.data))}p.length>0&&(o[d]=p,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const f in o){const p=o[f];this.setAttribute(f,p.clone(t))}const l=e.morphAttributes;for(const f in l){const p=[],g=l[f];for(let v=0,_=g.length;v<_;v++)p.push(g[v].clone(t));this.morphAttributes[f]=p}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let f=0,p=u.length;f<p;f++){const g=u[f];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ug=new Yt,ts=new U0,Ol=new Kd,hg=new q,kl=new q,Bl=new q,zl=new q,wh=new q,Vl=new q,dg=new q,Hl=new q;class ut extends bn{constructor(e=new li,t=new k0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const h=this.morphTargetInfluences;if(l&&h){Vl.set(0,0,0);for(let d=0,f=l.length;d<f;d++){const p=h[d],g=l[d];p!==0&&(wh.fromBufferAttribute(g,e),u?Vl.addScaledVector(wh,p):Vl.addScaledVector(wh.sub(t),p))}t.add(Vl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ol.copy(r.boundingSphere),Ol.applyMatrix4(l),ts.copy(e.ray).recast(e.near),!(Ol.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ol,hg)===null||ts.origin.distanceToSquared(hg)>(e.far-e.near)**2))&&(ug.copy(l).invert(),ts.copy(e.ray).applyMatrix4(ug),!(r.boundingBox!==null&&ts.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,h=l.index,d=l.attributes.position,f=l.attributes.uv,p=l.attributes.uv1,g=l.attributes.normal,v=l.groups,_=l.drawRange;if(h!==null)if(Array.isArray(u))for(let E=0,w=v.length;E<w;E++){const M=v[E],y=u[M.materialIndex],L=Math.max(M.start,_.start),P=Math.min(h.count,Math.min(M.start+M.count,_.start+_.count));for(let A=L,X=P;A<X;A+=3){const F=h.getX(A),O=h.getX(A+1),H=h.getX(A+2);o=Gl(this,y,e,r,f,p,g,F,O,H),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const E=Math.max(0,_.start),w=Math.min(h.count,_.start+_.count);for(let M=E,y=w;M<y;M+=3){const L=h.getX(M),P=h.getX(M+1),A=h.getX(M+2);o=Gl(this,u,e,r,f,p,g,L,P,A),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let E=0,w=v.length;E<w;E++){const M=v[E],y=u[M.materialIndex],L=Math.max(M.start,_.start),P=Math.min(d.count,Math.min(M.start+M.count,_.start+_.count));for(let A=L,X=P;A<X;A+=3){const F=A,O=A+1,H=A+2;o=Gl(this,y,e,r,f,p,g,F,O,H),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const E=Math.max(0,_.start),w=Math.min(d.count,_.start+_.count);for(let M=E,y=w;M<y;M+=3){const L=M,P=M+1,A=M+2;o=Gl(this,u,e,r,f,p,g,L,P,A),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}}}function y1(s,e,t,r,o,l,u,h){let d;if(e.side===Hn?d=r.intersectTriangle(u,l,o,!0,h):d=r.intersectTriangle(o,l,u,e.side===Or,h),d===null)return null;Hl.copy(h),Hl.applyMatrix4(s.matrixWorld);const f=t.ray.origin.distanceTo(Hl);return f<t.near||f>t.far?null:{distance:f,point:Hl.clone(),object:s}}function Gl(s,e,t,r,o,l,u,h,d,f){s.getVertexPosition(h,kl),s.getVertexPosition(d,Bl),s.getVertexPosition(f,zl);const p=y1(s,e,t,r,kl,Bl,zl,dg);if(p){const g=new q;Si.getBarycoord(dg,kl,Bl,zl,g),o&&(p.uv=Si.getInterpolatedAttribute(o,h,d,f,g,new Ye)),l&&(p.uv1=Si.getInterpolatedAttribute(l,h,d,f,g,new Ye)),u&&(p.normal=Si.getInterpolatedAttribute(u,h,d,f,g,new q),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));const v={a:h,b:d,c:f,normal:new q,materialIndex:0};Si.getNormal(kl,Bl,zl,v.normal),p.face=v,p.barycoord=g}return p}class ir extends li{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const h=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const d=[],f=[],p=[],g=[];let v=0,_=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,o,u,2),E("x","z","y",1,-1,e,r,-t,o,u,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(d),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(g,2));function E(w,M,y,L,P,A,X,F,O,H,N){const C=A/O,k=X/H,te=A/2,Z=X/2,le=F/2,oe=O+1,ce=H+1;let he=0,V=0;const de=new q;for(let ae=0;ae<ce;ae++){const U=ae*k-Z;for(let ie=0;ie<oe;ie++){const De=ie*C-te;de[w]=De*L,de[M]=U*P,de[y]=le,f.push(de.x,de.y,de.z),de[w]=0,de[M]=0,de[y]=F>0?1:-1,p.push(de.x,de.y,de.z),g.push(ie/O),g.push(1-ae/H),he+=1}}for(let ae=0;ae<H;ae++)for(let U=0;U<O;U++){const ie=v+U+oe*ae,De=v+U+oe*(ae+1),J=v+(U+1)+oe*(ae+1),fe=v+(U+1)+oe*ae;d.push(ie,De,fe),d.push(De,J,fe),V+=6}h.addGroup(_,V,N),_+=V,v+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vo(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Nn(s){const e={};for(let t=0;t<s.length;t++){const r=vo(s[t]);for(const o in r)e[o]=r[o]}return e}function S1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function V0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const M1={clone:vo,merge:Nn};var E1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kr extends yo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E1,this.fragmentShader=w1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=S1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class H0 extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=tr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new q,fg=new Ye,pg=new Ye;class ai extends H0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pd*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,fg,pg),t.subVectors(pg,fg)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ac*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,f=u.fullHeight;l+=u.offsetX*o/d,t-=u.offsetY*r/f,o*=u.width/d,r*=u.height/f}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zs=-90,Qs=1;class T1 extends bn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ai(Zs,Qs,e,t);o.layers=this.layers,this.add(o);const l=new ai(Zs,Qs,e,t);l.layers=this.layers,this.add(l);const u=new ai(Zs,Qs,e,t);u.layers=this.layers,this.add(u);const h=new ai(Zs,Qs,e,t);h.layers=this.layers,this.add(h);const d=new ai(Zs,Qs,e,t);d.layers=this.layers,this.add(d);const f=new ai(Zs,Qs,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,h,d]=t;for(const f of t)this.remove(f);if(e===tr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===cc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,h,d,f,p]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,h),e.setRenderTarget(r,3,o),e.render(t,d),e.setRenderTarget(r,4,o),e.render(t,f),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,o),e.render(t,p),e.setRenderTarget(g,v,_),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class G0 extends Gn{constructor(e,t,r,o,l,u,h,d,f,p){e=e!==void 0?e:[],t=t!==void 0?t:fo,super(e,t,r,o,l,u,h,d,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class b1 extends ds{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new G0(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ir(5,5,5),l=new kr({name:"CubemapFromEquirect",uniforms:vo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Hn,blending:Ur});l.uniforms.tEquirect.value=t;const u=new ut(o,l),h=t.minFilter;return t.minFilter===cs&&(t.minFilter=Ni),new T1(1,10,this).update(e,u),t.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Th=new q,A1=new q,C1=new gt;class Dr{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Th.subVectors(r,t).cross(A1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Th),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||C1.getNormalMatrix(e),o=this.coplanarPoint(Th).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ns=new Kd,jl=new q;class Zd{constructor(e=new Dr,t=new Dr,r=new Dr,o=new Dr,l=new Dr,u=new Dr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(r),h[3].copy(o),h[4].copy(l),h[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=tr){const r=this.planes,o=e.elements,l=o[0],u=o[1],h=o[2],d=o[3],f=o[4],p=o[5],g=o[6],v=o[7],_=o[8],E=o[9],w=o[10],M=o[11],y=o[12],L=o[13],P=o[14],A=o[15];if(r[0].setComponents(d-l,v-f,M-_,A-y).normalize(),r[1].setComponents(d+l,v+f,M+_,A+y).normalize(),r[2].setComponents(d+u,v+p,M+E,A+L).normalize(),r[3].setComponents(d-u,v-p,M-E,A-L).normalize(),r[4].setComponents(d-h,v-g,M-w,A-P).normalize(),t===tr)r[5].setComponents(d+h,v+g,M+w,A+P).normalize();else if(t===cc)r[5].setComponents(h,g,w,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(jl.x=o.normal.x>0?e.max.x:e.min.x,jl.y=o.normal.y>0?e.max.y:e.min.y,jl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function j0(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function R1(s){const e=new WeakMap;function t(h,d){const f=h.array,p=h.usage,g=f.byteLength,v=s.createBuffer();s.bindBuffer(d,v),s.bufferData(d,f,p),h.onUploadCallback();let _;if(f instanceof Float32Array)_=s.FLOAT;else if(f instanceof Uint16Array)h.isFloat16BufferAttribute?_=s.HALF_FLOAT:_=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=s.SHORT;else if(f instanceof Uint32Array)_=s.UNSIGNED_INT;else if(f instanceof Int32Array)_=s.INT;else if(f instanceof Int8Array)_=s.BYTE;else if(f instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:g}}function r(h,d,f){const p=d.array,g=d.updateRanges;if(s.bindBuffer(f,h),g.length===0)s.bufferSubData(f,0,p);else{g.sort((_,E)=>_.start-E.start);let v=0;for(let _=1;_<g.length;_++){const E=g[v],w=g[_];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++v,g[v]=w)}g.length=v+1;for(let _=0,E=g.length;_<E;_++){const w=g[_];s.bufferSubData(f,w.start*p.BYTES_PER_ELEMENT,p,w.start,w.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const d=e.get(h);d&&(s.deleteBuffer(d.buffer),e.delete(h))}function u(h,d){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const p=e.get(h);(!p||p.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const f=e.get(h);if(f===void 0)e.set(h,t(h,d));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,h,d),f.version=h.version}}return{get:o,remove:l,update:u}}class gc extends li{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,h=Math.floor(r),d=Math.floor(o),f=h+1,p=d+1,g=e/h,v=t/d,_=[],E=[],w=[],M=[];for(let y=0;y<p;y++){const L=y*v-u;for(let P=0;P<f;P++){const A=P*g-l;E.push(A,-L,0),w.push(0,0,1),M.push(P/h),M.push(1-y/d)}}for(let y=0;y<d;y++)for(let L=0;L<h;L++){const P=L+f*y,A=L+f*(y+1),X=L+1+f*(y+1),F=L+1+f*y;_.push(P,A,F),_.push(A,X,F)}this.setIndex(_),this.setAttribute("position",new Qt(E,3)),this.setAttribute("normal",new Qt(w,3)),this.setAttribute("uv",new Qt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.width,e.height,e.widthSegments,e.heightSegments)}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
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
#endif`,L1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F1=`#ifdef USE_AOMAP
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
#endif`,O1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k1=`#ifdef USE_BATCHING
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
#endif`,B1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G1=`#ifdef USE_IRIDESCENCE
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
#endif`,j1=`#ifdef USE_BUMPMAP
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,J1=`#define PI 3.141592653589793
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
} // validated`,eS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tS=`vec3 transformedNormal = objectNormal;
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
#endif`,nS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oS="gl_FragColor = linearToOutputTexel( gl_FragColor );",aS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lS=`#ifdef USE_ENVMAP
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
#endif`,cS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uS=`#ifdef USE_ENVMAP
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
#endif`,hS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dS=`#ifdef USE_ENVMAP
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
#endif`,fS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vS=`#ifdef USE_GRADIENTMAP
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
}`,xS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_S=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SS=`uniform bool receiveShadow;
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
#endif`,MS=`#ifdef USE_ENVMAP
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
#endif`,ES=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AS=`PhysicalMaterial material;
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
#endif`,CS=`struct PhysicalMaterial {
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
}`,RS=`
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
#endif`,PS=`#if defined( RE_IndirectDiffuse )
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
#endif`,NS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,DS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,US=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,FS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BS=`#if defined( USE_POINTS_UV )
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
#endif`,zS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WS=`#ifdef USE_MORPHTARGETS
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
#endif`,XS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$S=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,QS=`#ifdef USE_NORMALMAP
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
#endif`,JS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pM=`float getShadowMask() {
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
}`,mM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gM=`#ifdef USE_SKINNING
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
#endif`,vM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xM=`#ifdef USE_SKINNING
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
#endif`,_M=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,MM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,EM=`#ifdef USE_TRANSMISSION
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
#endif`,wM=`#ifdef USE_TRANSMISSION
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PM=`uniform sampler2D t2D;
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
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UM=`#include <common>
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
}`,FM=`#if DEPTH_PACKING == 3200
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
}`,OM=`#define DISTANCE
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
}`,kM=`#define DISTANCE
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
}`,BM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VM=`uniform float scale;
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
}`,HM=`uniform vec3 diffuse;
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
}`,GM=`#include <common>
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
}`,jM=`uniform vec3 diffuse;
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
}`,WM=`#define LAMBERT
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
}`,XM=`#define LAMBERT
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
}`,qM=`#define MATCAP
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
}`,YM=`#define MATCAP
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
}`,$M=`#define NORMAL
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
}`,KM=`#define NORMAL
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
}`,ZM=`#define PHONG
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
}`,QM=`#define PHONG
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
}`,JM=`#define STANDARD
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
}`,eE=`#define STANDARD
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
}`,tE=`#define TOON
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
}`,nE=`#define TOON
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
}`,iE=`uniform float size;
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
}`,rE=`uniform vec3 diffuse;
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
}`,sE=`#include <common>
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
}`,oE=`uniform vec3 color;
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
}`,aE=`uniform float rotation;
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
}`,lE=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:P1,alphahash_pars_fragment:N1,alphamap_fragment:L1,alphamap_pars_fragment:D1,alphatest_fragment:I1,alphatest_pars_fragment:U1,aomap_fragment:F1,aomap_pars_fragment:O1,batching_pars_vertex:k1,batching_vertex:B1,begin_vertex:z1,beginnormal_vertex:V1,bsdfs:H1,iridescence_fragment:G1,bumpmap_pars_fragment:j1,clipping_planes_fragment:W1,clipping_planes_pars_fragment:X1,clipping_planes_pars_vertex:q1,clipping_planes_vertex:Y1,color_fragment:$1,color_pars_fragment:K1,color_pars_vertex:Z1,color_vertex:Q1,common:J1,cube_uv_reflection_fragment:eS,defaultnormal_vertex:tS,displacementmap_pars_vertex:nS,displacementmap_vertex:iS,emissivemap_fragment:rS,emissivemap_pars_fragment:sS,colorspace_fragment:oS,colorspace_pars_fragment:aS,envmap_fragment:lS,envmap_common_pars_fragment:cS,envmap_pars_fragment:uS,envmap_pars_vertex:hS,envmap_physical_pars_fragment:MS,envmap_vertex:dS,fog_vertex:fS,fog_pars_vertex:pS,fog_fragment:mS,fog_pars_fragment:gS,gradientmap_pars_fragment:vS,lightmap_pars_fragment:xS,lights_lambert_fragment:_S,lights_lambert_pars_fragment:yS,lights_pars_begin:SS,lights_toon_fragment:ES,lights_toon_pars_fragment:wS,lights_phong_fragment:TS,lights_phong_pars_fragment:bS,lights_physical_fragment:AS,lights_physical_pars_fragment:CS,lights_fragment_begin:RS,lights_fragment_maps:PS,lights_fragment_end:NS,logdepthbuf_fragment:LS,logdepthbuf_pars_fragment:DS,logdepthbuf_pars_vertex:IS,logdepthbuf_vertex:US,map_fragment:FS,map_pars_fragment:OS,map_particle_fragment:kS,map_particle_pars_fragment:BS,metalnessmap_fragment:zS,metalnessmap_pars_fragment:VS,morphinstance_vertex:HS,morphcolor_vertex:GS,morphnormal_vertex:jS,morphtarget_pars_vertex:WS,morphtarget_vertex:XS,normal_fragment_begin:qS,normal_fragment_maps:YS,normal_pars_fragment:$S,normal_pars_vertex:KS,normal_vertex:ZS,normalmap_pars_fragment:QS,clearcoat_normal_fragment_begin:JS,clearcoat_normal_fragment_maps:eM,clearcoat_pars_fragment:tM,iridescence_pars_fragment:nM,opaque_fragment:iM,packing:rM,premultiplied_alpha_fragment:sM,project_vertex:oM,dithering_fragment:aM,dithering_pars_fragment:lM,roughnessmap_fragment:cM,roughnessmap_pars_fragment:uM,shadowmap_pars_fragment:hM,shadowmap_pars_vertex:dM,shadowmap_vertex:fM,shadowmask_pars_fragment:pM,skinbase_vertex:mM,skinning_pars_vertex:gM,skinning_vertex:vM,skinnormal_vertex:xM,specularmap_fragment:_M,specularmap_pars_fragment:yM,tonemapping_fragment:SM,tonemapping_pars_fragment:MM,transmission_fragment:EM,transmission_pars_fragment:wM,uv_pars_fragment:TM,uv_pars_vertex:bM,uv_vertex:AM,worldpos_vertex:CM,background_vert:RM,background_frag:PM,backgroundCube_vert:NM,backgroundCube_frag:LM,cube_vert:DM,cube_frag:IM,depth_vert:UM,depth_frag:FM,distanceRGBA_vert:OM,distanceRGBA_frag:kM,equirect_vert:BM,equirect_frag:zM,linedashed_vert:VM,linedashed_frag:HM,meshbasic_vert:GM,meshbasic_frag:jM,meshlambert_vert:WM,meshlambert_frag:XM,meshmatcap_vert:qM,meshmatcap_frag:YM,meshnormal_vert:$M,meshnormal_frag:KM,meshphong_vert:ZM,meshphong_frag:QM,meshphysical_vert:JM,meshphysical_frag:eE,meshtoon_vert:tE,meshtoon_frag:nE,points_vert:iE,points_frag:rE,shadow_vert:sE,shadow_frag:oE,sprite_vert:aE,sprite_frag:lE},Ie={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Pi={basic:{uniforms:Nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Nn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Nn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Nn([Ie.points,Ie.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Nn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Nn([Ie.common,Ie.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Nn([Ie.sprite,Ie.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:Nn([Ie.common,Ie.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:Nn([Ie.lights,Ie.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Pi.physical={uniforms:Nn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};const Wl={r:0,b:0,g:0},is=new Ui,cE=new Yt;function uE(s,e,t,r,o,l,u){const h=new yt(0);let d=l===!0?0:1,f,p,g=null,v=0,_=null;function E(L){let P=L.isScene===!0?L.background:null;return P&&P.isTexture&&(P=(L.backgroundBlurriness>0?t:e).get(P)),P}function w(L){let P=!1;const A=E(L);A===null?y(h,d):A&&A.isColor&&(y(A,1),P=!0);const X=s.xr.getEnvironmentBlendMode();X==="additive"?r.buffers.color.setClear(0,0,0,1,u):X==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(L,P){const A=E(P);A&&(A.isCubeTexture||A.mapping===pc)?(p===void 0&&(p=new ut(new ir(1,1,1),new kr({name:"BackgroundCubeMaterial",uniforms:vo(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(X,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),is.copy(P.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),p.material.uniforms.envMap.value=A,p.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(cE.makeRotationFromEuler(is)),p.material.toneMapped=Ct.getTransfer(A.colorSpace)!==Ot,(g!==A||v!==A.version||_!==s.toneMapping)&&(p.material.needsUpdate=!0,g=A,v=A.version,_=s.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(f===void 0&&(f=new ut(new gc(2,2),new kr({name:"BackgroundMaterial",uniforms:vo(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(f)),f.material.uniforms.t2D.value=A,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.toneMapped=Ct.getTransfer(A.colorSpace)!==Ot,A.matrixAutoUpdate===!0&&A.updateMatrix(),f.material.uniforms.uvTransform.value.copy(A.matrix),(g!==A||v!==A.version||_!==s.toneMapping)&&(f.material.needsUpdate=!0,g=A,v=A.version,_=s.toneMapping),f.layers.enableAll(),L.unshift(f,f.geometry,f.material,0,0,null))}function y(L,P){L.getRGB(Wl,V0(s)),r.buffers.color.setClear(Wl.r,Wl.g,Wl.b,P,u)}return{getClearColor:function(){return h},setClearColor:function(L,P=1){h.set(L),d=P,y(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(L){d=L,y(h,d)},render:w,addToRenderList:M}}function hE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function h(C,k,te,Z,le){let oe=!1;const ce=g(Z,te,k);l!==ce&&(l=ce,f(l.object)),oe=_(C,Z,te,le),oe&&E(C,Z,te,le),le!==null&&e.update(le,s.ELEMENT_ARRAY_BUFFER),(oe||u)&&(u=!1,A(C,k,te,Z),le!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function d(){return s.createVertexArray()}function f(C){return s.bindVertexArray(C)}function p(C){return s.deleteVertexArray(C)}function g(C,k,te){const Z=te.wireframe===!0;let le=r[C.id];le===void 0&&(le={},r[C.id]=le);let oe=le[k.id];oe===void 0&&(oe={},le[k.id]=oe);let ce=oe[Z];return ce===void 0&&(ce=v(d()),oe[Z]=ce),ce}function v(C){const k=[],te=[],Z=[];for(let le=0;le<t;le++)k[le]=0,te[le]=0,Z[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:te,attributeDivisors:Z,object:C,attributes:{},index:null}}function _(C,k,te,Z){const le=l.attributes,oe=k.attributes;let ce=0;const he=te.getAttributes();for(const V in he)if(he[V].location>=0){const ae=le[V];let U=oe[V];if(U===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(U=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(U=C.instanceColor)),ae===void 0||ae.attribute!==U||U&&ae.data!==U.data)return!0;ce++}return l.attributesNum!==ce||l.index!==Z}function E(C,k,te,Z){const le={},oe=k.attributes;let ce=0;const he=te.getAttributes();for(const V in he)if(he[V].location>=0){let ae=oe[V];ae===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor));const U={};U.attribute=ae,ae&&ae.data&&(U.data=ae.data),le[V]=U,ce++}l.attributes=le,l.attributesNum=ce,l.index=Z}function w(){const C=l.newAttributes;for(let k=0,te=C.length;k<te;k++)C[k]=0}function M(C){y(C,0)}function y(C,k){const te=l.newAttributes,Z=l.enabledAttributes,le=l.attributeDivisors;te[C]=1,Z[C]===0&&(s.enableVertexAttribArray(C),Z[C]=1),le[C]!==k&&(s.vertexAttribDivisor(C,k),le[C]=k)}function L(){const C=l.newAttributes,k=l.enabledAttributes;for(let te=0,Z=k.length;te<Z;te++)k[te]!==C[te]&&(s.disableVertexAttribArray(te),k[te]=0)}function P(C,k,te,Z,le,oe,ce){ce===!0?s.vertexAttribIPointer(C,k,te,le,oe):s.vertexAttribPointer(C,k,te,Z,le,oe)}function A(C,k,te,Z){w();const le=Z.attributes,oe=te.getAttributes(),ce=k.defaultAttributeValues;for(const he in oe){const V=oe[he];if(V.location>=0){let de=le[he];if(de===void 0&&(he==="instanceMatrix"&&C.instanceMatrix&&(de=C.instanceMatrix),he==="instanceColor"&&C.instanceColor&&(de=C.instanceColor)),de!==void 0){const ae=de.normalized,U=de.itemSize,ie=e.get(de);if(ie===void 0)continue;const De=ie.buffer,J=ie.type,fe=ie.bytesPerElement,Ee=J===s.INT||J===s.UNSIGNED_INT||de.gpuType===jd;if(de.isInterleavedBufferAttribute){const Se=de.data,Ce=Se.stride,Ue=de.offset;if(Se.isInstancedInterleavedBuffer){for(let xe=0;xe<V.locationSize;xe++)y(V.location+xe,Se.meshPerAttribute);C.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let xe=0;xe<V.locationSize;xe++)M(V.location+xe);s.bindBuffer(s.ARRAY_BUFFER,De);for(let xe=0;xe<V.locationSize;xe++)P(V.location+xe,U/V.locationSize,J,ae,Ce*fe,(Ue+U/V.locationSize*xe)*fe,Ee)}else{if(de.isInstancedBufferAttribute){for(let Se=0;Se<V.locationSize;Se++)y(V.location+Se,de.meshPerAttribute);C.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Se=0;Se<V.locationSize;Se++)M(V.location+Se);s.bindBuffer(s.ARRAY_BUFFER,De);for(let Se=0;Se<V.locationSize;Se++)P(V.location+Se,U/V.locationSize,J,ae,U*fe,U/V.locationSize*Se*fe,Ee)}}else if(ce!==void 0){const ae=ce[he];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(V.location,ae);break;case 3:s.vertexAttrib3fv(V.location,ae);break;case 4:s.vertexAttrib4fv(V.location,ae);break;default:s.vertexAttrib1fv(V.location,ae)}}}}L()}function X(){H();for(const C in r){const k=r[C];for(const te in k){const Z=k[te];for(const le in Z)p(Z[le].object),delete Z[le];delete k[te]}delete r[C]}}function F(C){if(r[C.id]===void 0)return;const k=r[C.id];for(const te in k){const Z=k[te];for(const le in Z)p(Z[le].object),delete Z[le];delete k[te]}delete r[C.id]}function O(C){for(const k in r){const te=r[k];if(te[C.id]===void 0)continue;const Z=te[C.id];for(const le in Z)p(Z[le].object),delete Z[le];delete te[C.id]}}function H(){N(),u=!0,l!==o&&(l=o,f(l.object))}function N(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:H,resetDefaultState:N,dispose:X,releaseStatesOfGeometry:F,releaseStatesOfProgram:O,initAttributes:w,enableAttribute:M,disableUnusedAttributes:L}}function dE(s,e,t){let r;function o(f){r=f}function l(f,p){s.drawArrays(r,f,p),t.update(p,r,1)}function u(f,p,g){g!==0&&(s.drawArraysInstanced(r,f,p,g),t.update(p,r,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,p,0,g);let _=0;for(let E=0;E<g;E++)_+=p[E];t.update(_,r,1)}function d(f,p,g,v){if(g===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let E=0;E<f.length;E++)u(f[E],p[E],v[E]);else{_.multiDrawArraysInstancedWEBGL(r,f,0,p,0,v,0,g);let E=0;for(let w=0;w<g;w++)E+=p[w]*v[w];t.update(E,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function fE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(O){return!(O!==Mi&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const H=O===ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==rr&&r.convert(O)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==er&&!H)}function d(O){if(O==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const p=d(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),_=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),X=E>0,F=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:_,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:L,maxVaryings:P,maxFragmentUniforms:A,vertexTextures:X,maxSamples:F}}function pE(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Dr,h=new gt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const _=g.length!==0||v||r!==0||o;return o=v,r=g.length,_},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){t=p(g,v,0)},this.setState=function(g,v,_){const E=g.clippingPlanes,w=g.clipIntersection,M=g.clipShadows,y=s.get(g);if(!o||E===null||E.length===0||l&&!M)l?p(null):f();else{const L=l?0:r,P=L*4;let A=y.clippingState||null;d.value=A,A=p(E,v,P,_);for(let X=0;X!==P;++X)A[X]=t[X];y.clippingState=A,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=L}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function p(g,v,_,E){const w=g!==null?g.length:0;let M=null;if(w!==0){if(M=d.value,E!==!0||M===null){const y=_+w*4,L=v.matrixWorldInverse;h.getNormalMatrix(L),(M===null||M.length<y)&&(M=new Float32Array(y));for(let P=0,A=_;P!==w;++P,A+=4)u.copy(g[P]).applyMatrix4(L,h),u.normal.toArray(M,A),M[A+3]=u.constant}d.value=M,d.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,M}}function mE(s){let e=new WeakMap;function t(u,h){return h===ed?u.mapping=fo:h===td&&(u.mapping=po),u}function r(u){if(u&&u.isTexture){const h=u.mapping;if(h===ed||h===td)if(e.has(u)){const d=e.get(u).texture;return t(d,u.mapping)}else{const d=u.image;if(d&&d.height>0){const f=new b1(d.height);return f.fromEquirectangularTexture(s,u),e.set(u,f),u.addEventListener("dispose",o),t(f.texture,u.mapping)}else return null}}return u}function o(u){const h=u.target;h.removeEventListener("dispose",o);const d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class W0 extends H0{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,h=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,u=l+f*this.view.width,h-=p*this.view.offsetY,d=h-p*this.view.height}this.projectionMatrix.makeOrthographic(l,u,h,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ro=4,mg=[.125,.215,.35,.446,.526,.582],as=20,bh=new W0,gg=new yt;let Ah=null,Ch=0,Rh=0,Ph=!1;const ss=(1+Math.sqrt(5))/2,Js=1/ss,vg=[new q(-ss,Js,0),new q(ss,Js,0),new q(-Js,0,ss),new q(Js,0,ss),new q(0,ss,-Js),new q(0,ss,Js),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)];class xg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Ah=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ah,Ch,Rh),this._renderer.xr.enabled=Ph,e.scissorTest=!1,Xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fo||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ah=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Rh=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:ga,format:Mi,colorSpace:_o,depthBuffer:!1},o=_g(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_g(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gE(l)),this._blurMaterial=vE(l,e,t)}return o}_compileMaterial(e){const t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,bh)}_sceneToCubeUV(e,t,r,o){const h=new ai(90,1,t,r),d=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,v=p.toneMapping;p.getClearColor(gg),p.toneMapping=Fr,p.autoClear=!1;const _=new k0({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),E=new ut(new ir,_);let w=!1;const M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,w=!0):(_.color.copy(gg),w=!0);for(let y=0;y<6;y++){const L=y%3;L===0?(h.up.set(0,d[y],0),h.lookAt(f[y],0,0)):L===1?(h.up.set(0,0,d[y]),h.lookAt(0,f[y],0)):(h.up.set(0,d[y],0),h.lookAt(0,0,f[y]));const P=this._cubeSize;Xl(o,L*P,y>2?P:0,P,P),p.setRenderTarget(o),w&&p.render(E,h),p.render(e,h)}E.geometry.dispose(),E.material.dispose(),p.toneMapping=v,p.autoClear=g,e.background=M}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===fo||e.mapping===po;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yg());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new ut(this._lodPlanes[0],l),h=l.uniforms;h.envMap.value=e;const d=this._cubeSize;Xl(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(u,bh)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=vg[(o-l-1)%vg.length];this._blur(e,l-1,l,u,h)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,h){const d=this._renderer,f=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,g=new ut(this._lodPlanes[o],f),v=f.uniforms,_=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*_):2*Math.PI/(2*as-1),w=l/E,M=isFinite(l)?1+Math.floor(p*w):as;M>as&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${as}`);const y=[];let L=0;for(let O=0;O<as;++O){const H=O/w,N=Math.exp(-H*H/2);y.push(N),O===0?L+=N:O<M&&(L+=2*N)}for(let O=0;O<y.length;O++)y[O]=y[O]/L;v.envMap.value=e.texture,v.samples.value=M,v.weights.value=y,v.latitudinal.value=u==="latitudinal",h&&(v.poleAxis.value=h);const{_lodMax:P}=this;v.dTheta.value=E,v.mipInt.value=P-r;const A=this._sizeLods[o],X=3*A*(o>P-ro?o-P+ro:0),F=4*(this._cubeSize-A);Xl(t,X,F,3*A,2*A),d.setRenderTarget(t),d.render(g,bh)}}function gE(s){const e=[],t=[],r=[];let o=s;const l=s-ro+1+mg.length;for(let u=0;u<l;u++){const h=Math.pow(2,o);t.push(h);let d=1/h;u>s-ro?d=mg[u-s+ro-1]:u===0&&(d=0),r.push(d);const f=1/(h-2),p=-f,g=1+f,v=[p,p,g,p,g,g,p,p,g,g,p,g],_=6,E=6,w=3,M=2,y=1,L=new Float32Array(w*E*_),P=new Float32Array(M*E*_),A=new Float32Array(y*E*_);for(let F=0;F<_;F++){const O=F%3*2/3-1,H=F>2?0:-1,N=[O,H,0,O+2/3,H,0,O+2/3,H+1,0,O,H,0,O+2/3,H+1,0,O,H+1,0];L.set(N,w*E*F),P.set(v,M*E*F);const C=[F,F,F,F,F,F];A.set(C,y*E*F)}const X=new li;X.setAttribute("position",new Di(L,w)),X.setAttribute("uv",new Di(P,M)),X.setAttribute("faceIndex",new Di(A,y)),e.push(X),o>ro&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function _g(s,e,t){const r=new ds(s,e,t);return r.texture.mapping=pc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Xl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function vE(s,e,t){const r=new Float32Array(as),o=new q(0,1,0);return new kr({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function yg(){return new kr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Sg(){return new kr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Qd(){return`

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
	`}function xE(s){let e=new WeakMap,t=null;function r(h){if(h&&h.isTexture){const d=h.mapping,f=d===ed||d===td,p=d===fo||d===po;if(f||p){let g=e.get(h);const v=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return t===null&&(t=new xg(s)),g=f?t.fromEquirectangular(h,g):t.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{const _=h.image;return f&&_&&_.height>0||p&&_&&o(_)?(t===null&&(t=new xg(s)),g=f?t.fromEquirectangular(h):t.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",l),g.texture):null}}}return h}function o(h){let d=0;const f=6;for(let p=0;p<f;p++)h[p]!==void 0&&d++;return d===f}function l(h){const d=h.target;d.removeEventListener("dispose",l);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function _E(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&aa("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function yE(s,e,t,r){const o={},l=new WeakMap;function u(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const E in v.attributes)e.remove(v.attributes[E]);for(const E in v.morphAttributes){const w=v.morphAttributes[E];for(let M=0,y=w.length;M<y;M++)e.remove(w[M])}v.removeEventListener("dispose",u),delete o[v.id];const _=l.get(v);_&&(e.remove(_),l.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function h(g,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,t.memory.geometries++),v}function d(g){const v=g.attributes;for(const E in v)e.update(v[E],s.ARRAY_BUFFER);const _=g.morphAttributes;for(const E in _){const w=_[E];for(let M=0,y=w.length;M<y;M++)e.update(w[M],s.ARRAY_BUFFER)}}function f(g){const v=[],_=g.index,E=g.attributes.position;let w=0;if(_!==null){const L=_.array;w=_.version;for(let P=0,A=L.length;P<A;P+=3){const X=L[P+0],F=L[P+1],O=L[P+2];v.push(X,F,F,O,O,X)}}else if(E!==void 0){const L=E.array;w=E.version;for(let P=0,A=L.length/3-1;P<A;P+=3){const X=P+0,F=P+1,O=P+2;v.push(X,F,F,O,O,X)}}else return;const M=new(L0(v)?z0:B0)(v,1);M.version=w;const y=l.get(g);y&&e.remove(y),l.set(g,M)}function p(g){const v=l.get(g);if(v){const _=g.index;_!==null&&v.version<_.version&&f(g)}else f(g);return l.get(g)}return{get:h,update:d,getWireframeAttribute:p}}function SE(s,e,t){let r;function o(v){r=v}let l,u;function h(v){l=v.type,u=v.bytesPerElement}function d(v,_){s.drawElements(r,_,l,v*u),t.update(_,r,1)}function f(v,_,E){E!==0&&(s.drawElementsInstanced(r,_,l,v*u,E),t.update(_,r,E))}function p(v,_,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,l,v,0,E);let M=0;for(let y=0;y<E;y++)M+=_[y];t.update(M,r,1)}function g(v,_,E,w){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<v.length;y++)f(v[y]/u,_[y],w[y]);else{M.multiDrawElementsInstancedWEBGL(r,_,0,l,v,0,w,0,E);let y=0;for(let L=0;L<E;L++)y+=_[L]*w[L];t.update(y,r,1)}}this.setMode=o,this.setIndex=h,this.render=d,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function ME(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,h){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=h*(l/3);break;case s.LINES:t.lines+=h*(l/2);break;case s.LINE_STRIP:t.lines+=h*(l-1);break;case s.LINE_LOOP:t.lines+=h*l;break;case s.POINTS:t.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function EE(s,e,t){const r=new WeakMap,o=new Zt;function l(u,h,d){const f=u.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0;let v=r.get(h);if(v===void 0||v.count!==g){let C=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",C)};var _=C;v!==void 0&&v.texture.dispose();const E=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let A=0;E===!0&&(A=1),w===!0&&(A=2),M===!0&&(A=3);let X=h.attributes.position.count*A,F=1;X>e.maxTextureSize&&(F=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);const O=new Float32Array(X*F*4*g),H=new I0(O,X,F,g);H.type=er,H.needsUpdate=!0;const N=A*4;for(let k=0;k<g;k++){const te=y[k],Z=L[k],le=P[k],oe=X*F*4*k;for(let ce=0;ce<te.count;ce++){const he=ce*N;E===!0&&(o.fromBufferAttribute(te,ce),O[oe+he+0]=o.x,O[oe+he+1]=o.y,O[oe+he+2]=o.z,O[oe+he+3]=0),w===!0&&(o.fromBufferAttribute(Z,ce),O[oe+he+4]=o.x,O[oe+he+5]=o.y,O[oe+he+6]=o.z,O[oe+he+7]=0),M===!0&&(o.fromBufferAttribute(le,ce),O[oe+he+8]=o.x,O[oe+he+9]=o.y,O[oe+he+10]=o.z,O[oe+he+11]=le.itemSize===4?o.w:1)}}v={count:g,texture:H,size:new Ye(X,F)},r.set(h,v),h.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let M=0;M<f.length;M++)E+=f[M];const w=h.morphTargetsRelative?1:1-E;d.getUniforms().setValue(s,"morphTargetBaseInfluence",w),d.getUniforms().setValue(s,"morphTargetInfluences",f)}d.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function wE(s,e,t,r){let o=new WeakMap;function l(d){const f=r.render.frame,p=d.geometry,g=e.get(d,p);if(o.get(g)!==f&&(e.update(g),o.set(g,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",h)===!1&&d.addEventListener("dispose",h),o.get(d)!==f&&(t.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,s.ARRAY_BUFFER),o.set(d,f))),d.isSkinnedMesh){const v=d.skeleton;o.get(v)!==f&&(v.update(),o.set(v,f))}return g}function u(){o=new WeakMap}function h(d){const f=d.target;f.removeEventListener("dispose",h),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:l,dispose:u}}class X0 extends Gn{constructor(e,t,r,o,l,u,h,d,f,p=co){if(p!==co&&p!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&p===co&&(r=hs),r===void 0&&p===go&&(r=mo),super(null,o,l,u,h,d,p,r,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=h!==void 0?h:Ei,this.minFilter=d!==void 0?d:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const q0=new Gn,Mg=new X0(1,1),Y0=new I0,$0=new u1,K0=new G0,Eg=[],wg=[],Tg=new Float32Array(16),bg=new Float32Array(9),Ag=new Float32Array(4);function So(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Eg[o];if(l===void 0&&(l=new Float32Array(o),Eg[o]=l),e!==0){r.toArray(l,0);for(let u=1,h=0;u!==e;++u)h+=t,s[u].toArray(l,h)}return l}function cn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function un(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function vc(s,e){let t=wg[e];t===void 0&&(t=new Int32Array(e),wg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function TE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function bE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2fv(this.addr,e),un(t,e)}}function AE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;s.uniform3fv(this.addr,e),un(t,e)}}function CE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4fv(this.addr,e),un(t,e)}}function RE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,r))return;Ag.set(r),s.uniformMatrix2fv(this.addr,!1,Ag),un(t,r)}}function PE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,r))return;bg.set(r),s.uniformMatrix3fv(this.addr,!1,bg),un(t,r)}}function NE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,r))return;Tg.set(r),s.uniformMatrix4fv(this.addr,!1,Tg),un(t,r)}}function LE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function DE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2iv(this.addr,e),un(t,e)}}function IE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3iv(this.addr,e),un(t,e)}}function UE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4iv(this.addr,e),un(t,e)}}function FE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function OE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;s.uniform2uiv(this.addr,e),un(t,e)}}function kE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;s.uniform3uiv(this.addr,e),un(t,e)}}function BE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;s.uniform4uiv(this.addr,e),un(t,e)}}function zE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(Mg.compareFunction=N0,l=Mg):l=q0,t.setTexture2D(e||l,o)}function VE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||$0,o)}function HE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||K0,o)}function GE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Y0,o)}function jE(s){switch(s){case 5126:return TE;case 35664:return bE;case 35665:return AE;case 35666:return CE;case 35674:return RE;case 35675:return PE;case 35676:return NE;case 5124:case 35670:return LE;case 35667:case 35671:return DE;case 35668:case 35672:return IE;case 35669:case 35673:return UE;case 5125:return FE;case 36294:return OE;case 36295:return kE;case 36296:return BE;case 35678:case 36198:case 36298:case 36306:case 35682:return zE;case 35679:case 36299:case 36307:return VE;case 35680:case 36300:case 36308:case 36293:return HE;case 36289:case 36303:case 36311:case 36292:return GE}}function WE(s,e){s.uniform1fv(this.addr,e)}function XE(s,e){const t=So(e,this.size,2);s.uniform2fv(this.addr,t)}function qE(s,e){const t=So(e,this.size,3);s.uniform3fv(this.addr,t)}function YE(s,e){const t=So(e,this.size,4);s.uniform4fv(this.addr,t)}function $E(s,e){const t=So(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function KE(s,e){const t=So(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ZE(s,e){const t=So(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function QE(s,e){s.uniform1iv(this.addr,e)}function JE(s,e){s.uniform2iv(this.addr,e)}function ew(s,e){s.uniform3iv(this.addr,e)}function tw(s,e){s.uniform4iv(this.addr,e)}function nw(s,e){s.uniform1uiv(this.addr,e)}function iw(s,e){s.uniform2uiv(this.addr,e)}function rw(s,e){s.uniform3uiv(this.addr,e)}function sw(s,e){s.uniform4uiv(this.addr,e)}function ow(s,e,t){const r=this.cache,o=e.length,l=vc(t,o);cn(r,l)||(s.uniform1iv(this.addr,l),un(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||q0,l[u])}function aw(s,e,t){const r=this.cache,o=e.length,l=vc(t,o);cn(r,l)||(s.uniform1iv(this.addr,l),un(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||$0,l[u])}function lw(s,e,t){const r=this.cache,o=e.length,l=vc(t,o);cn(r,l)||(s.uniform1iv(this.addr,l),un(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||K0,l[u])}function cw(s,e,t){const r=this.cache,o=e.length,l=vc(t,o);cn(r,l)||(s.uniform1iv(this.addr,l),un(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Y0,l[u])}function uw(s){switch(s){case 5126:return WE;case 35664:return XE;case 35665:return qE;case 35666:return YE;case 35674:return $E;case 35675:return KE;case 35676:return ZE;case 5124:case 35670:return QE;case 35667:case 35671:return JE;case 35668:case 35672:return ew;case 35669:case 35673:return tw;case 5125:return nw;case 36294:return iw;case 36295:return rw;case 36296:return sw;case 35678:case 36198:case 36298:case 36306:case 35682:return ow;case 35679:case 36299:case 36307:return aw;case 35680:case 36300:case 36308:case 36293:return lw;case 36289:case 36303:case 36311:case 36292:return cw}}class hw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=jE(t.type)}}class dw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uw(t.type)}}class fw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const h=o[l];h.setValue(e,t[h.id],r)}}}const Nh=/(\w+)(\])?(\[|\.)?/g;function Cg(s,e){s.seq.push(e),s.map[e.id]=e}function pw(s,e,t){const r=s.name,o=r.length;for(Nh.lastIndex=0;;){const l=Nh.exec(r),u=Nh.lastIndex;let h=l[1];const d=l[2]==="]",f=l[3];if(d&&(h=h|0),f===void 0||f==="["&&u+2===o){Cg(t,f===void 0?new hw(h,s,e):new dw(h,s,e));break}else{let g=t.map[h];g===void 0&&(g=new fw(h),Cg(t,g)),t=g}}}class lc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);pw(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const h=t[l],d=r[h.id];d.needsUpdate!==!1&&h.setValue(e,d.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function Rg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const mw=37297;let gw=0;function vw(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const h=u+1;r.push(`${h===e?">":" "} ${h}: ${t[u]}`)}return r.join(`
`)}const Pg=new gt;function xw(s){Ct._getMatrix(Pg,Ct.workingColorSpace,s);const e=`mat3( ${Pg.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case mc:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ng(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+vw(s.getShaderSource(e),u)}else return o}function _w(s,e){const t=xw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yw(s,e){let t;switch(e){case Fy:t="Linear";break;case Oy:t="Reinhard";break;case ky:t="Cineon";break;case By:t="ACESFilmic";break;case Vy:t="AgX";break;case Hy:t="Neutral";break;case zy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ql=new q;function Sw(){Ct.getLuminanceCoefficients(ql);const s=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function Ew(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function ww(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let h=1;l.type===s.FLOAT_MAT2&&(h=2),l.type===s.FLOAT_MAT3&&(h=3),l.type===s.FLOAT_MAT4&&(h=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:h}}return t}function la(s){return s!==""}function Lg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(s){return s.replace(Tw,Aw)}const bw=new Map;function Aw(s,e){let t=vt[e];if(t===void 0){const r=bw.get(e);if(r!==void 0)t=vt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Nd(t)}const Cw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(s){return s.replace(Cw,Rw)}function Rw(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Ug(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Pw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===g0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===v0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function Nw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fo:case po:e="ENVMAP_TYPE_CUBE";break;case pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case po:e="ENVMAP_MODE_REFRACTION";break}return e}function Dw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case x0:e="ENVMAP_BLENDING_MULTIPLY";break;case Iy:e="ENVMAP_BLENDING_MIX";break;case Uy:e="ENVMAP_BLENDING_ADD";break}return e}function Iw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Uw(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,h=t.fragmentShader;const d=Pw(t),f=Nw(t),p=Lw(t),g=Dw(t),v=Iw(t),_=Mw(t),E=Ew(l),w=o.createProgram();let M,y,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(la).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(la).join(`
`),y.length>0&&(y+=`
`)):(M=[Ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),y=[Ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?vt.tonemapping_pars_fragment:"",t.toneMapping!==Fr?yw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,_w("linearToOutputTexel",t.outputColorSpace),Sw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),u=Nd(u),u=Lg(u,t),u=Dg(u,t),h=Nd(h),h=Lg(h,t),h=Dg(h,t),u=Ig(u),h=Ig(h),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",t.glslVersion===Ym?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ym?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=L+M+u,A=L+y+h,X=Rg(o,o.VERTEX_SHADER,P),F=Rg(o,o.FRAGMENT_SHADER,A);o.attachShader(w,X),o.attachShader(w,F),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function O(k){if(s.debug.checkShaderErrors){const te=o.getProgramInfoLog(w).trim(),Z=o.getShaderInfoLog(X).trim(),le=o.getShaderInfoLog(F).trim();let oe=!0,ce=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(oe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,X,F);else{const he=Ng(o,X,"vertex"),V=Ng(o,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+te+`
`+he+`
`+V)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(Z===""||le==="")&&(ce=!1);ce&&(k.diagnostics={runnable:oe,programLog:te,vertexShader:{log:Z,prefix:M},fragmentShader:{log:le,prefix:y}})}o.deleteShader(X),o.deleteShader(F),H=new lc(o,w),N=ww(o,w)}let H;this.getUniforms=function(){return H===void 0&&O(this),H};let N;this.getAttributes=function(){return N===void 0&&O(this),N};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(w,mw)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gw++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=X,this.fragmentShader=F,this}let Fw=0;class Ow{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new kw(e),t.set(e,r)),r}}class kw{constructor(e){this.id=Fw++,this.code=e,this.usedTimes=0}}function Bw(s,e,t,r,o,l,u){const h=new F0,d=new Ow,f=new Set,p=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let _=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(N){return f.add(N),N===0?"uv":`uv${N}`}function M(N,C,k,te,Z){const le=te.fog,oe=Z.geometry,ce=N.isMeshStandardMaterial?te.environment:null,he=(N.isMeshStandardMaterial?t:e).get(N.envMap||ce),V=he&&he.mapping===pc?he.image.height:null,de=E[N.type];N.precision!==null&&(_=o.getMaxPrecision(N.precision),_!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",_,"instead."));const ae=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,U=ae!==void 0?ae.length:0;let ie=0;oe.morphAttributes.position!==void 0&&(ie=1),oe.morphAttributes.normal!==void 0&&(ie=2),oe.morphAttributes.color!==void 0&&(ie=3);let De,J,fe,Ee;if(de){const St=Pi[de];De=St.vertexShader,J=St.fragmentShader}else De=N.vertexShader,J=N.fragmentShader,d.update(N),fe=d.getVertexShaderID(N),Ee=d.getFragmentShaderID(N);const Se=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),Ue=Z.isInstancedMesh===!0,xe=Z.isBatchedMesh===!0,Le=!!N.map,Ve=!!N.matcap,ot=!!he,j=!!N.aoMap,Ut=!!N.lightMap,xt=!!N.bumpMap,mt=!!N.normalMap,et=!!N.displacementMap,Rt=!!N.emissiveMap,Qe=!!N.metalnessMap,D=!!N.roughnessMap,b=N.anisotropy>0,ee=N.clearcoat>0,ge=N.dispersion>0,_e=N.iridescence>0,pe=N.sheen>0,Ge=N.transmission>0,Pe=b&&!!N.anisotropyMap,Fe=ee&&!!N.clearcoatMap,dt=ee&&!!N.clearcoatNormalMap,Te=ee&&!!N.clearcoatRoughnessMap,ze=_e&&!!N.iridescenceMap,tt=_e&&!!N.iridescenceThicknessMap,rt=pe&&!!N.sheenColorMap,ke=pe&&!!N.sheenRoughnessMap,ft=!!N.specularMap,st=!!N.specularColorMap,Pt=!!N.specularIntensityMap,W=Ge&&!!N.transmissionMap,Ne=Ge&&!!N.thicknessMap,ue=!!N.gradientMap,me=!!N.alphaMap,B=N.alphaTest>0,ve=!!N.alphaHash,Be=!!N.extensions;let ht=Fr;N.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(ht=s.toneMapping);const zt={shaderID:de,shaderType:N.type,shaderName:N.name,vertexShader:De,fragmentShader:J,defines:N.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:_,batching:xe,batchingColor:xe&&Z._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&Z.instanceColor!==null,instancingMorph:Ue&&Z.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:_o,alphaToCoverage:!!N.alphaToCoverage,map:Le,matcap:Ve,envMap:ot,envMapMode:ot&&he.mapping,envMapCubeUVHeight:V,aoMap:j,lightMap:Ut,bumpMap:xt,normalMap:mt,displacementMap:v&&et,emissiveMap:Rt,normalMapObjectSpace:mt&&N.normalMapType===Xy,normalMapTangentSpace:mt&&N.normalMapType===P0,metalnessMap:Qe,roughnessMap:D,anisotropy:b,anisotropyMap:Pe,clearcoat:ee,clearcoatMap:Fe,clearcoatNormalMap:dt,clearcoatRoughnessMap:Te,dispersion:ge,iridescence:_e,iridescenceMap:ze,iridescenceThicknessMap:tt,sheen:pe,sheenColorMap:rt,sheenRoughnessMap:ke,specularMap:ft,specularColorMap:st,specularIntensityMap:Pt,transmission:Ge,transmissionMap:W,thicknessMap:Ne,gradientMap:ue,opaque:N.transparent===!1&&N.blending===lo&&N.alphaToCoverage===!1,alphaMap:me,alphaTest:B,alphaHash:ve,combine:N.combine,mapUv:Le&&w(N.map.channel),aoMapUv:j&&w(N.aoMap.channel),lightMapUv:Ut&&w(N.lightMap.channel),bumpMapUv:xt&&w(N.bumpMap.channel),normalMapUv:mt&&w(N.normalMap.channel),displacementMapUv:et&&w(N.displacementMap.channel),emissiveMapUv:Rt&&w(N.emissiveMap.channel),metalnessMapUv:Qe&&w(N.metalnessMap.channel),roughnessMapUv:D&&w(N.roughnessMap.channel),anisotropyMapUv:Pe&&w(N.anisotropyMap.channel),clearcoatMapUv:Fe&&w(N.clearcoatMap.channel),clearcoatNormalMapUv:dt&&w(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&w(N.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&w(N.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&w(N.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&w(N.sheenColorMap.channel),sheenRoughnessMapUv:ke&&w(N.sheenRoughnessMap.channel),specularMapUv:ft&&w(N.specularMap.channel),specularColorMapUv:st&&w(N.specularColorMap.channel),specularIntensityMapUv:Pt&&w(N.specularIntensityMap.channel),transmissionMapUv:W&&w(N.transmissionMap.channel),thicknessMapUv:Ne&&w(N.thicknessMap.channel),alphaMapUv:me&&w(N.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(mt||b),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!oe.attributes.uv&&(Le||me),fog:!!le,useFog:N.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Ce,skinning:Z.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:N.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,decodeVideoTexture:Le&&N.map.isVideoTexture===!0&&Ct.getTransfer(N.map.colorSpace)===Ot,decodeVideoTextureEmissive:Rt&&N.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(N.emissiveMap.colorSpace)===Ot,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Ji,flipSided:N.side===Hn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:Be&&N.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&N.extensions.multiDraw===!0||xe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return zt.vertexUv1s=f.has(1),zt.vertexUv2s=f.has(2),zt.vertexUv3s=f.has(3),f.clear(),zt}function y(N){const C=[];if(N.shaderID?C.push(N.shaderID):(C.push(N.customVertexShaderID),C.push(N.customFragmentShaderID)),N.defines!==void 0)for(const k in N.defines)C.push(k),C.push(N.defines[k]);return N.isRawShaderMaterial===!1&&(L(C,N),P(C,N),C.push(s.outputColorSpace)),C.push(N.customProgramCacheKey),C.join()}function L(N,C){N.push(C.precision),N.push(C.outputColorSpace),N.push(C.envMapMode),N.push(C.envMapCubeUVHeight),N.push(C.mapUv),N.push(C.alphaMapUv),N.push(C.lightMapUv),N.push(C.aoMapUv),N.push(C.bumpMapUv),N.push(C.normalMapUv),N.push(C.displacementMapUv),N.push(C.emissiveMapUv),N.push(C.metalnessMapUv),N.push(C.roughnessMapUv),N.push(C.anisotropyMapUv),N.push(C.clearcoatMapUv),N.push(C.clearcoatNormalMapUv),N.push(C.clearcoatRoughnessMapUv),N.push(C.iridescenceMapUv),N.push(C.iridescenceThicknessMapUv),N.push(C.sheenColorMapUv),N.push(C.sheenRoughnessMapUv),N.push(C.specularMapUv),N.push(C.specularColorMapUv),N.push(C.specularIntensityMapUv),N.push(C.transmissionMapUv),N.push(C.thicknessMapUv),N.push(C.combine),N.push(C.fogExp2),N.push(C.sizeAttenuation),N.push(C.morphTargetsCount),N.push(C.morphAttributeCount),N.push(C.numDirLights),N.push(C.numPointLights),N.push(C.numSpotLights),N.push(C.numSpotLightMaps),N.push(C.numHemiLights),N.push(C.numRectAreaLights),N.push(C.numDirLightShadows),N.push(C.numPointLightShadows),N.push(C.numSpotLightShadows),N.push(C.numSpotLightShadowsWithMaps),N.push(C.numLightProbes),N.push(C.shadowMapType),N.push(C.toneMapping),N.push(C.numClippingPlanes),N.push(C.numClipIntersection),N.push(C.depthPacking)}function P(N,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),N.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),N.push(h.mask)}function A(N){const C=E[N.type];let k;if(C){const te=Pi[C];k=M1.clone(te.uniforms)}else k=N.uniforms;return k}function X(N,C){let k;for(let te=0,Z=p.length;te<Z;te++){const le=p[te];if(le.cacheKey===C){k=le,++k.usedTimes;break}}return k===void 0&&(k=new Uw(s,C,N,l),p.push(k)),k}function F(N){if(--N.usedTimes===0){const C=p.indexOf(N);p[C]=p[p.length-1],p.pop(),N.destroy()}}function O(N){d.remove(N)}function H(){d.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:A,acquireProgram:X,releaseProgram:F,releaseShaderCache:O,programs:p,dispose:H}}function zw(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function r(u){s.delete(u)}function o(u,h,d){s.get(u)[h]=d}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Vw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Fg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Og(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(g,v,_,E,w,M){let y=s[e];return y===void 0?(y={id:g.id,object:g,geometry:v,material:_,groupOrder:E,renderOrder:g.renderOrder,z:w,group:M},s[e]=y):(y.id=g.id,y.object=g,y.geometry=v,y.material=_,y.groupOrder=E,y.renderOrder=g.renderOrder,y.z=w,y.group=M),e++,y}function h(g,v,_,E,w,M){const y=u(g,v,_,E,w,M);_.transmission>0?r.push(y):_.transparent===!0?o.push(y):t.push(y)}function d(g,v,_,E,w,M){const y=u(g,v,_,E,w,M);_.transmission>0?r.unshift(y):_.transparent===!0?o.unshift(y):t.unshift(y)}function f(g,v){t.length>1&&t.sort(g||Vw),r.length>1&&r.sort(v||Fg),o.length>1&&o.sort(v||Fg)}function p(){for(let g=e,v=s.length;g<v;g++){const _=s[g];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:h,unshift:d,finish:p,sort:f}}function Hw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new Og,s.set(r,[u])):o>=l.length?(u=new Og,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function Gw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new yt};break;case"SpotLight":t={position:new q,direction:new q,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function jw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Ww=0;function Xw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function qw(s){const e=new Gw,t=jw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new q);const o=new q,l=new Yt,u=new Yt;function h(f){let p=0,g=0,v=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let _=0,E=0,w=0,M=0,y=0,L=0,P=0,A=0,X=0,F=0,O=0;f.sort(Xw);for(let N=0,C=f.length;N<C;N++){const k=f[N],te=k.color,Z=k.intensity,le=k.distance,oe=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)p+=te.r*Z,g+=te.g*Z,v+=te.b*Z;else if(k.isLightProbe){for(let ce=0;ce<9;ce++)r.probe[ce].addScaledVector(k.sh.coefficients[ce],Z);O++}else if(k.isDirectionalLight){const ce=e.get(k);if(ce.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const he=k.shadow,V=t.get(k);V.shadowIntensity=he.intensity,V.shadowBias=he.bias,V.shadowNormalBias=he.normalBias,V.shadowRadius=he.radius,V.shadowMapSize=he.mapSize,r.directionalShadow[_]=V,r.directionalShadowMap[_]=oe,r.directionalShadowMatrix[_]=k.shadow.matrix,L++}r.directional[_]=ce,_++}else if(k.isSpotLight){const ce=e.get(k);ce.position.setFromMatrixPosition(k.matrixWorld),ce.color.copy(te).multiplyScalar(Z),ce.distance=le,ce.coneCos=Math.cos(k.angle),ce.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ce.decay=k.decay,r.spot[w]=ce;const he=k.shadow;if(k.map&&(r.spotLightMap[X]=k.map,X++,he.updateMatrices(k),k.castShadow&&F++),r.spotLightMatrix[w]=he.matrix,k.castShadow){const V=t.get(k);V.shadowIntensity=he.intensity,V.shadowBias=he.bias,V.shadowNormalBias=he.normalBias,V.shadowRadius=he.radius,V.shadowMapSize=he.mapSize,r.spotShadow[w]=V,r.spotShadowMap[w]=oe,A++}w++}else if(k.isRectAreaLight){const ce=e.get(k);ce.color.copy(te).multiplyScalar(Z),ce.halfWidth.set(k.width*.5,0,0),ce.halfHeight.set(0,k.height*.5,0),r.rectArea[M]=ce,M++}else if(k.isPointLight){const ce=e.get(k);if(ce.color.copy(k.color).multiplyScalar(k.intensity),ce.distance=k.distance,ce.decay=k.decay,k.castShadow){const he=k.shadow,V=t.get(k);V.shadowIntensity=he.intensity,V.shadowBias=he.bias,V.shadowNormalBias=he.normalBias,V.shadowRadius=he.radius,V.shadowMapSize=he.mapSize,V.shadowCameraNear=he.camera.near,V.shadowCameraFar=he.camera.far,r.pointShadow[E]=V,r.pointShadowMap[E]=oe,r.pointShadowMatrix[E]=k.shadow.matrix,P++}r.point[E]=ce,E++}else if(k.isHemisphereLight){const ce=e.get(k);ce.skyColor.copy(k.color).multiplyScalar(Z),ce.groundColor.copy(k.groundColor).multiplyScalar(Z),r.hemi[y]=ce,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=g,r.ambient[2]=v;const H=r.hash;(H.directionalLength!==_||H.pointLength!==E||H.spotLength!==w||H.rectAreaLength!==M||H.hemiLength!==y||H.numDirectionalShadows!==L||H.numPointShadows!==P||H.numSpotShadows!==A||H.numSpotMaps!==X||H.numLightProbes!==O)&&(r.directional.length=_,r.spot.length=w,r.rectArea.length=M,r.point.length=E,r.hemi.length=y,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=A+X-F,r.spotLightMap.length=X,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=O,H.directionalLength=_,H.pointLength=E,H.spotLength=w,H.rectAreaLength=M,H.hemiLength=y,H.numDirectionalShadows=L,H.numPointShadows=P,H.numSpotShadows=A,H.numSpotMaps=X,H.numLightProbes=O,r.version=Ww++)}function d(f,p){let g=0,v=0,_=0,E=0,w=0;const M=p.matrixWorldInverse;for(let y=0,L=f.length;y<L;y++){const P=f[y];if(P.isDirectionalLight){const A=r.directional[g];A.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(M),g++}else if(P.isSpotLight){const A=r.spot[_];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(M),_++}else if(P.isRectAreaLight){const A=r.rectArea[E];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(M),u.identity(),l.copy(P.matrixWorld),l.premultiply(M),u.extractRotation(l),A.halfWidth.set(P.width*.5,0,0),A.halfHeight.set(0,P.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),E++}else if(P.isPointLight){const A=r.point[v];A.position.setFromMatrixPosition(P.matrixWorld),A.position.applyMatrix4(M),v++}else if(P.isHemisphereLight){const A=r.hemi[w];A.direction.setFromMatrixPosition(P.matrixWorld),A.direction.transformDirection(M),w++}}}return{setup:h,setupView:d,state:r}}function kg(s){const e=new qw(s),t=[],r=[];function o(p){f.camera=p,t.length=0,r.length=0}function l(p){t.push(p)}function u(p){r.push(p)}function h(){e.setup(t)}function d(p){e.setupView(t,p)}const f={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:f,setupLights:h,setupLightsView:d,pushLight:l,pushShadow:u}}function Yw(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let h;return u===void 0?(h=new kg(s),e.set(o,[h])):l>=u.length?(h=new kg(s),u.push(h)):h=u[l],h}function r(){e=new WeakMap}return{get:t,dispose:r}}class $w extends yo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kw extends yo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qw=`uniform sampler2D shadow_pass;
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
}`;function Jw(s,e,t){let r=new Zd;const o=new Ye,l=new Ye,u=new Zt,h=new $w({depthPacking:Wy}),d=new Kw,f={},p=t.maxTextureSize,g={[Or]:Hn,[Hn]:Or,[Ji]:Ji},v=new kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Zw,fragmentShader:Qw}),_=v.clone();_.defines.HORIZONTAL_PASS=1;const E=new li;E.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new ut(E,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=g0;let y=this.type;this.render=function(F,O,H){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||F.length===0)return;const N=s.getRenderTarget(),C=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),te=s.state;te.setBlending(Ur),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const Z=y!==Qi&&this.type===Qi,le=y===Qi&&this.type!==Qi;for(let oe=0,ce=F.length;oe<ce;oe++){const he=F[oe],V=he.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const de=V.getFrameExtents();if(o.multiply(de),l.copy(V.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(l.x=Math.floor(p/de.x),o.x=l.x*de.x,V.mapSize.x=l.x),o.y>p&&(l.y=Math.floor(p/de.y),o.y=l.y*de.y,V.mapSize.y=l.y)),V.map===null||Z===!0||le===!0){const U=this.type!==Qi?{minFilter:Ei,magFilter:Ei}:{};V.map!==null&&V.map.dispose(),V.map=new ds(o.x,o.y,U),V.map.texture.name=he.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const ae=V.getViewportCount();for(let U=0;U<ae;U++){const ie=V.getViewport(U);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),te.viewport(u),V.updateMatrices(he,U),r=V.getFrustum(),A(O,H,V.camera,he,this.type)}V.isPointLightShadow!==!0&&this.type===Qi&&L(V,H),V.needsUpdate=!1}y=this.type,M.needsUpdate=!1,s.setRenderTarget(N,C,k)};function L(F,O){const H=e.update(w);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,_.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,_.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new ds(o.x,o.y)),v.uniforms.shadow_pass.value=F.map.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,s.setRenderTarget(F.mapPass),s.clear(),s.renderBufferDirect(O,null,H,v,w,null),_.uniforms.shadow_pass.value=F.mapPass.texture,_.uniforms.resolution.value=F.mapSize,_.uniforms.radius.value=F.radius,s.setRenderTarget(F.map),s.clear(),s.renderBufferDirect(O,null,H,_,w,null)}function P(F,O,H,N){let C=null;const k=H.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(k!==void 0)C=k;else if(C=H.isPointLight===!0?d:h,s.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const te=C.uuid,Z=O.uuid;let le=f[te];le===void 0&&(le={},f[te]=le);let oe=le[Z];oe===void 0&&(oe=C.clone(),le[Z]=oe,O.addEventListener("dispose",X)),C=oe}if(C.visible=O.visible,C.wireframe=O.wireframe,N===Qi?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:g[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,H.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const te=s.properties.get(C);te.light=H}return C}function A(F,O,H,N,C){if(F.visible===!1)return;if(F.layers.test(O.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===Qi)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,F.matrixWorld);const Z=e.update(F),le=F.material;if(Array.isArray(le)){const oe=Z.groups;for(let ce=0,he=oe.length;ce<he;ce++){const V=oe[ce],de=le[V.materialIndex];if(de&&de.visible){const ae=P(F,de,N,C);F.onBeforeShadow(s,F,O,H,Z,ae,V),s.renderBufferDirect(H,null,Z,ae,F,V),F.onAfterShadow(s,F,O,H,Z,ae,V)}}}else if(le.visible){const oe=P(F,le,N,C);F.onBeforeShadow(s,F,O,H,Z,oe,null),s.renderBufferDirect(H,null,Z,oe,F,null),F.onAfterShadow(s,F,O,H,Z,oe,null)}}const te=F.children;for(let Z=0,le=te.length;Z<le;Z++)A(te[Z],O,H,N,C)}function X(F){F.target.removeEventListener("dispose",X);for(const H in f){const N=f[H],C=F.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}const eT={[qh]:Yh,[$h]:Qh,[Kh]:Jh,[ho]:Zh,[Yh]:qh,[Qh]:$h,[Jh]:Kh,[Zh]:ho};function tT(s,e){function t(){let W=!1;const Ne=new Zt;let ue=null;const me=new Zt(0,0,0,0);return{setMask:function(B){ue!==B&&!W&&(s.colorMask(B,B,B,B),ue=B)},setLocked:function(B){W=B},setClear:function(B,ve,Be,ht,zt){zt===!0&&(B*=ht,ve*=ht,Be*=ht),Ne.set(B,ve,Be,ht),me.equals(Ne)===!1&&(s.clearColor(B,ve,Be,ht),me.copy(Ne))},reset:function(){W=!1,ue=null,me.set(-1,0,0,0)}}}function r(){let W=!1,Ne=!1,ue=null,me=null,B=null;return{setReversed:function(ve){if(Ne!==ve){const Be=e.get("EXT_clip_control");Ne?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);const ht=B;B=null,this.setClear(ht)}Ne=ve},getReversed:function(){return Ne},setTest:function(ve){ve?Se(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(ve){ue!==ve&&!W&&(s.depthMask(ve),ue=ve)},setFunc:function(ve){if(Ne&&(ve=eT[ve]),me!==ve){switch(ve){case qh:s.depthFunc(s.NEVER);break;case Yh:s.depthFunc(s.ALWAYS);break;case $h:s.depthFunc(s.LESS);break;case ho:s.depthFunc(s.LEQUAL);break;case Kh:s.depthFunc(s.EQUAL);break;case Zh:s.depthFunc(s.GEQUAL);break;case Qh:s.depthFunc(s.GREATER);break;case Jh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=ve}},setLocked:function(ve){W=ve},setClear:function(ve){B!==ve&&(Ne&&(ve=1-ve),s.clearDepth(ve),B=ve)},reset:function(){W=!1,ue=null,me=null,B=null,Ne=!1}}}function o(){let W=!1,Ne=null,ue=null,me=null,B=null,ve=null,Be=null,ht=null,zt=null;return{setTest:function(St){W||(St?Se(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(St){Ne!==St&&!W&&(s.stencilMask(St),Ne=St)},setFunc:function(St,Ln,An){(ue!==St||me!==Ln||B!==An)&&(s.stencilFunc(St,Ln,An),ue=St,me=Ln,B=An)},setOp:function(St,Ln,An){(ve!==St||Be!==Ln||ht!==An)&&(s.stencilOp(St,Ln,An),ve=St,Be=Ln,ht=An)},setLocked:function(St){W=St},setClear:function(St){zt!==St&&(s.clearStencil(St),zt=St)},reset:function(){W=!1,Ne=null,ue=null,me=null,B=null,ve=null,Be=null,ht=null,zt=null}}}const l=new t,u=new r,h=new o,d=new WeakMap,f=new WeakMap;let p={},g={},v=new WeakMap,_=[],E=null,w=!1,M=null,y=null,L=null,P=null,A=null,X=null,F=null,O=new yt(0,0,0),H=0,N=!1,C=null,k=null,te=null,Z=null,le=null;const oe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ce=!1,he=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(V)[1]),ce=he>=1):V.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ce=he>=2);let de=null,ae={};const U=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),De=new Zt().fromArray(U),J=new Zt().fromArray(ie);function fe(W,Ne,ue,me){const B=new Uint8Array(4),ve=s.createTexture();s.bindTexture(W,ve),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<ue;Be++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(Ne,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,B):s.texImage2D(Ne+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,B);return ve}const Ee={};Ee[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),h.setClear(0),Se(s.DEPTH_TEST),u.setFunc(ho),xt(!1),mt(Hm),Se(s.CULL_FACE),j(Ur);function Se(W){p[W]!==!0&&(s.enable(W),p[W]=!0)}function Ce(W){p[W]!==!1&&(s.disable(W),p[W]=!1)}function Ue(W,Ne){return g[W]!==Ne?(s.bindFramebuffer(W,Ne),g[W]=Ne,W===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Ne),W===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Ne),!0):!1}function xe(W,Ne){let ue=_,me=!1;if(W){ue=v.get(Ne),ue===void 0&&(ue=[],v.set(Ne,ue));const B=W.textures;if(ue.length!==B.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Be=B.length;ve<Be;ve++)ue[ve]=s.COLOR_ATTACHMENT0+ve;ue.length=B.length,me=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,me=!0);me&&s.drawBuffers(ue)}function Le(W){return E!==W?(s.useProgram(W),E=W,!0):!1}const Ve={[os]:s.FUNC_ADD,[vy]:s.FUNC_SUBTRACT,[xy]:s.FUNC_REVERSE_SUBTRACT};Ve[_y]=s.MIN,Ve[yy]=s.MAX;const ot={[Sy]:s.ZERO,[My]:s.ONE,[Ey]:s.SRC_COLOR,[Wh]:s.SRC_ALPHA,[Ry]:s.SRC_ALPHA_SATURATE,[Ay]:s.DST_COLOR,[Ty]:s.DST_ALPHA,[wy]:s.ONE_MINUS_SRC_COLOR,[Xh]:s.ONE_MINUS_SRC_ALPHA,[Cy]:s.ONE_MINUS_DST_COLOR,[by]:s.ONE_MINUS_DST_ALPHA,[Py]:s.CONSTANT_COLOR,[Ny]:s.ONE_MINUS_CONSTANT_COLOR,[Ly]:s.CONSTANT_ALPHA,[Dy]:s.ONE_MINUS_CONSTANT_ALPHA};function j(W,Ne,ue,me,B,ve,Be,ht,zt,St){if(W===Ur){w===!0&&(Ce(s.BLEND),w=!1);return}if(w===!1&&(Se(s.BLEND),w=!0),W!==gy){if(W!==M||St!==N){if((y!==os||A!==os)&&(s.blendEquation(s.FUNC_ADD),y=os,A=os),St)switch(W){case lo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gm:s.blendFunc(s.ONE,s.ONE);break;case jm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case lo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case jm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}L=null,P=null,X=null,F=null,O.set(0,0,0),H=0,M=W,N=St}return}B=B||Ne,ve=ve||ue,Be=Be||me,(Ne!==y||B!==A)&&(s.blendEquationSeparate(Ve[Ne],Ve[B]),y=Ne,A=B),(ue!==L||me!==P||ve!==X||Be!==F)&&(s.blendFuncSeparate(ot[ue],ot[me],ot[ve],ot[Be]),L=ue,P=me,X=ve,F=Be),(ht.equals(O)===!1||zt!==H)&&(s.blendColor(ht.r,ht.g,ht.b,zt),O.copy(ht),H=zt),M=W,N=!1}function Ut(W,Ne){W.side===Ji?Ce(s.CULL_FACE):Se(s.CULL_FACE);let ue=W.side===Hn;Ne&&(ue=!ue),xt(ue),W.blending===lo&&W.transparent===!1?j(Ur):j(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),u.setFunc(W.depthFunc),u.setTest(W.depthTest),u.setMask(W.depthWrite),l.setMask(W.colorWrite);const me=W.stencilWrite;h.setTest(me),me&&(h.setMask(W.stencilWriteMask),h.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),h.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Rt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function xt(W){C!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),C=W)}function mt(W){W!==py?(Se(s.CULL_FACE),W!==k&&(W===Hm?s.cullFace(s.BACK):W===my?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),k=W}function et(W){W!==te&&(ce&&s.lineWidth(W),te=W)}function Rt(W,Ne,ue){W?(Se(s.POLYGON_OFFSET_FILL),(Z!==Ne||le!==ue)&&(s.polygonOffset(Ne,ue),Z=Ne,le=ue)):Ce(s.POLYGON_OFFSET_FILL)}function Qe(W){W?Se(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function D(W){W===void 0&&(W=s.TEXTURE0+oe-1),de!==W&&(s.activeTexture(W),de=W)}function b(W,Ne,ue){ue===void 0&&(de===null?ue=s.TEXTURE0+oe-1:ue=de);let me=ae[ue];me===void 0&&(me={type:void 0,texture:void 0},ae[ue]=me),(me.type!==W||me.texture!==Ne)&&(de!==ue&&(s.activeTexture(ue),de=ue),s.bindTexture(W,Ne||Ee[W]),me.type=W,me.texture=Ne)}function ee(){const W=ae[de];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ge(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ge(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ze(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(W){De.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),De.copy(W))}function ke(W){J.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),J.copy(W))}function ft(W,Ne){let ue=f.get(Ne);ue===void 0&&(ue=new WeakMap,f.set(Ne,ue));let me=ue.get(W);me===void 0&&(me=s.getUniformBlockIndex(Ne,W.name),ue.set(W,me))}function st(W,Ne){const me=f.get(Ne).get(W);d.get(Ne)!==me&&(s.uniformBlockBinding(Ne,me,W.__bindingPointIndex),d.set(Ne,me))}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),p={},de=null,ae={},g={},v=new WeakMap,_=[],E=null,w=!1,M=null,y=null,L=null,P=null,A=null,X=null,F=null,O=new yt(0,0,0),H=0,N=!1,C=null,k=null,te=null,Z=null,le=null,De.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),h.reset()}return{buffers:{color:l,depth:u,stencil:h},enable:Se,disable:Ce,bindFramebuffer:Ue,drawBuffers:xe,useProgram:Le,setBlending:j,setMaterial:Ut,setFlipSided:xt,setCullFace:mt,setLineWidth:et,setPolygonOffset:Rt,setScissorTest:Qe,activeTexture:D,bindTexture:b,unbindTexture:ee,compressedTexImage2D:ge,compressedTexImage3D:_e,texImage2D:ze,texImage3D:tt,updateUBOMapping:ft,uniformBlockBinding:st,texStorage2D:dt,texStorage3D:Te,texSubImage2D:pe,texSubImage3D:Ge,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Fe,scissor:rt,viewport:ke,reset:Pt}}function Bg(s,e,t,r){const o=nT(r);switch(t){case E0:return s*e;case T0:return s*e;case b0:return s*e*2;case A0:return s*e/o.components*o.byteLength;case qd:return s*e/o.components*o.byteLength;case C0:return s*e*2/o.components*o.byteLength;case Yd:return s*e*2/o.components*o.byteLength;case w0:return s*e*3/o.components*o.byteLength;case Mi:return s*e*4/o.components*o.byteLength;case $d:return s*e*4/o.components*o.byteLength;case nc:case ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case rc:case sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sd:case ad:return Math.max(s,16)*Math.max(e,8)/4;case rd:case od:return Math.max(s,8)*Math.max(e,8)/2;case ld:case cd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ud:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case fd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case pd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case md:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case gd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case vd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case _d:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case yd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Sd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Md:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ed:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case wd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case oc:case Td:case bd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case R0:case Ad:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Cd:case Rd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nT(s){switch(s){case rr:case y0:return{byteLength:1,components:1};case fa:case S0:case ga:return{byteLength:2,components:1};case Wd:case Xd:return{byteLength:2,components:4};case hs:case jd:case er:return{byteLength:4,components:1};case M0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function iT(s,e,t,r,o,l,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ye,p=new WeakMap;let g;const v=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(D,b){return _?new OffscreenCanvas(D,b):uc("canvas")}function w(D,b,ee){let ge=1;const _e=Qe(D);if((_e.width>ee||_e.height>ee)&&(ge=ee/Math.max(_e.width,_e.height)),ge<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const pe=Math.floor(ge*_e.width),Ge=Math.floor(ge*_e.height);g===void 0&&(g=E(pe,Ge));const Pe=b?E(pe,Ge):g;return Pe.width=pe,Pe.height=Ge,Pe.getContext("2d").drawImage(D,0,0,pe,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+pe+"x"+Ge+")."),Pe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),D;return D}function M(D){return D.generateMipmaps}function y(D){s.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function P(D,b,ee,ge,_e=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let pe=b;if(b===s.RED&&(ee===s.FLOAT&&(pe=s.R32F),ee===s.HALF_FLOAT&&(pe=s.R16F),ee===s.UNSIGNED_BYTE&&(pe=s.R8)),b===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.R8UI),ee===s.UNSIGNED_SHORT&&(pe=s.R16UI),ee===s.UNSIGNED_INT&&(pe=s.R32UI),ee===s.BYTE&&(pe=s.R8I),ee===s.SHORT&&(pe=s.R16I),ee===s.INT&&(pe=s.R32I)),b===s.RG&&(ee===s.FLOAT&&(pe=s.RG32F),ee===s.HALF_FLOAT&&(pe=s.RG16F),ee===s.UNSIGNED_BYTE&&(pe=s.RG8)),b===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.RG8UI),ee===s.UNSIGNED_SHORT&&(pe=s.RG16UI),ee===s.UNSIGNED_INT&&(pe=s.RG32UI),ee===s.BYTE&&(pe=s.RG8I),ee===s.SHORT&&(pe=s.RG16I),ee===s.INT&&(pe=s.RG32I)),b===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),ee===s.UNSIGNED_INT&&(pe=s.RGB32UI),ee===s.BYTE&&(pe=s.RGB8I),ee===s.SHORT&&(pe=s.RGB16I),ee===s.INT&&(pe=s.RGB32I)),b===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),ee===s.UNSIGNED_INT&&(pe=s.RGBA32UI),ee===s.BYTE&&(pe=s.RGBA8I),ee===s.SHORT&&(pe=s.RGBA16I),ee===s.INT&&(pe=s.RGBA32I)),b===s.RGB&&ee===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),b===s.RGBA){const Ge=_e?mc:Ct.getTransfer(ge);ee===s.FLOAT&&(pe=s.RGBA32F),ee===s.HALF_FLOAT&&(pe=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(pe=Ge===Ot?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function A(D,b){let ee;return D?b===null||b===hs||b===mo?ee=s.DEPTH24_STENCIL8:b===er?ee=s.DEPTH32F_STENCIL8:b===fa&&(ee=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hs||b===mo?ee=s.DEPTH_COMPONENT24:b===er?ee=s.DEPTH_COMPONENT32F:b===fa&&(ee=s.DEPTH_COMPONENT16),ee}function X(D,b){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ei&&D.minFilter!==Ni?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function F(D){const b=D.target;b.removeEventListener("dispose",F),H(b),b.isVideoTexture&&p.delete(b)}function O(D){const b=D.target;b.removeEventListener("dispose",O),C(b)}function H(D){const b=r.get(D);if(b.__webglInit===void 0)return;const ee=D.source,ge=v.get(ee);if(ge){const _e=ge[b.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&N(D),Object.keys(ge).length===0&&v.delete(ee)}r.remove(D)}function N(D){const b=r.get(D);s.deleteTexture(b.__webglTexture);const ee=D.source,ge=v.get(ee);delete ge[b.__cacheKey],u.memory.textures--}function C(D){const b=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(b.__webglFramebuffer[ge]))for(let _e=0;_e<b.__webglFramebuffer[ge].length;_e++)s.deleteFramebuffer(b.__webglFramebuffer[ge][_e]);else s.deleteFramebuffer(b.__webglFramebuffer[ge]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ge])}else{if(Array.isArray(b.__webglFramebuffer))for(let ge=0;ge<b.__webglFramebuffer.length;ge++)s.deleteFramebuffer(b.__webglFramebuffer[ge]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ge=0;ge<b.__webglColorRenderbuffer.length;ge++)b.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ge]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ee=D.textures;for(let ge=0,_e=ee.length;ge<_e;ge++){const pe=r.get(ee[ge]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),u.memory.textures--),r.remove(ee[ge])}r.remove(D)}let k=0;function te(){k=0}function Z(){const D=k;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),k+=1,D}function le(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function oe(D,b){const ee=r.get(D);if(D.isVideoTexture&&et(D),D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){const ge=D.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(ee,D,b);return}}t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+b)}function ce(D,b){const ee=r.get(D);if(D.version>0&&ee.__version!==D.version){J(ee,D,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+b)}function he(D,b){const ee=r.get(D);if(D.version>0&&ee.__version!==D.version){J(ee,D,b);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+b)}function V(D,b){const ee=r.get(D);if(D.version>0&&ee.__version!==D.version){fe(ee,D,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+b)}const de={[nd]:s.REPEAT,[ls]:s.CLAMP_TO_EDGE,[id]:s.MIRRORED_REPEAT},ae={[Ei]:s.NEAREST,[Gy]:s.NEAREST_MIPMAP_NEAREST,[Al]:s.NEAREST_MIPMAP_LINEAR,[Ni]:s.LINEAR,[rh]:s.LINEAR_MIPMAP_NEAREST,[cs]:s.LINEAR_MIPMAP_LINEAR},U={[qy]:s.NEVER,[Jy]:s.ALWAYS,[Yy]:s.LESS,[N0]:s.LEQUAL,[$y]:s.EQUAL,[Qy]:s.GEQUAL,[Ky]:s.GREATER,[Zy]:s.NOTEQUAL};function ie(D,b){if(b.type===er&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ni||b.magFilter===rh||b.magFilter===Al||b.magFilter===cs||b.minFilter===Ni||b.minFilter===rh||b.minFilter===Al||b.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,de[b.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,de[b.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,de[b.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ae[b.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ae[b.minFilter]),b.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,U[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ei||b.minFilter!==Al&&b.minFilter!==cs||b.type===er&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function De(D,b){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",F));const ge=b.source;let _e=v.get(ge);_e===void 0&&(_e={},v.set(ge,_e));const pe=le(b);if(pe!==D.__cacheKey){_e[pe]===void 0&&(_e[pe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ee=!0),_e[pe].usedTimes++;const Ge=_e[D.__cacheKey];Ge!==void 0&&(_e[D.__cacheKey].usedTimes--,Ge.usedTimes===0&&N(b)),D.__cacheKey=pe,D.__webglTexture=_e[pe].texture}return ee}function J(D,b,ee){let ge=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ge=s.TEXTURE_3D);const _e=De(D,b),pe=b.source;t.bindTexture(ge,D.__webglTexture,s.TEXTURE0+ee);const Ge=r.get(pe);if(pe.version!==Ge.__version||_e===!0){t.activeTexture(s.TEXTURE0+ee);const Pe=Ct.getPrimaries(Ct.workingColorSpace),Fe=b.colorSpace===Ir?null:Ct.getPrimaries(b.colorSpace),dt=b.colorSpace===Ir||Pe===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Te=w(b.image,!1,o.maxTextureSize);Te=Rt(b,Te);const ze=l.convert(b.format,b.colorSpace),tt=l.convert(b.type);let rt=P(b.internalFormat,ze,tt,b.colorSpace,b.isVideoTexture);ie(ge,b);let ke;const ft=b.mipmaps,st=b.isVideoTexture!==!0,Pt=Ge.__version===void 0||_e===!0,W=pe.dataReady,Ne=X(b,Te);if(b.isDepthTexture)rt=A(b.format===go,b.type),Pt&&(st?t.texStorage2D(s.TEXTURE_2D,1,rt,Te.width,Te.height):t.texImage2D(s.TEXTURE_2D,0,rt,Te.width,Te.height,0,ze,tt,null));else if(b.isDataTexture)if(ft.length>0){st&&Pt&&t.texStorage2D(s.TEXTURE_2D,Ne,rt,ft[0].width,ft[0].height);for(let ue=0,me=ft.length;ue<me;ue++)ke=ft[ue],st?W&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ke.width,ke.height,ze,tt,ke.data):t.texImage2D(s.TEXTURE_2D,ue,rt,ke.width,ke.height,0,ze,tt,ke.data);b.generateMipmaps=!1}else st?(Pt&&t.texStorage2D(s.TEXTURE_2D,Ne,rt,Te.width,Te.height),W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te.width,Te.height,ze,tt,Te.data)):t.texImage2D(s.TEXTURE_2D,0,rt,Te.width,Te.height,0,ze,tt,Te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,rt,ft[0].width,ft[0].height,Te.depth);for(let ue=0,me=ft.length;ue<me;ue++)if(ke=ft[ue],b.format!==Mi)if(ze!==null)if(st){if(W)if(b.layerUpdates.size>0){const B=Bg(ke.width,ke.height,b.format,b.type);for(const ve of b.layerUpdates){const Be=ke.data.subarray(ve*B/ke.data.BYTES_PER_ELEMENT,(ve+1)*B/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,ve,ke.width,ke.height,1,ze,Be)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,ke.width,ke.height,Te.depth,ze,ke.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,rt,ke.width,ke.height,Te.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?W&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,ke.width,ke.height,Te.depth,ze,tt,ke.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,rt,ke.width,ke.height,Te.depth,0,ze,tt,ke.data)}else{st&&Pt&&t.texStorage2D(s.TEXTURE_2D,Ne,rt,ft[0].width,ft[0].height);for(let ue=0,me=ft.length;ue<me;ue++)ke=ft[ue],b.format!==Mi?ze!==null?st?W&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,ke.width,ke.height,ze,ke.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,rt,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?W&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ke.width,ke.height,ze,tt,ke.data):t.texImage2D(s.TEXTURE_2D,ue,rt,ke.width,ke.height,0,ze,tt,ke.data)}else if(b.isDataArrayTexture)if(st){if(Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,rt,Te.width,Te.height,Te.depth),W)if(b.layerUpdates.size>0){const ue=Bg(Te.width,Te.height,b.format,b.type);for(const me of b.layerUpdates){const B=Te.data.subarray(me*ue/Te.data.BYTES_PER_ELEMENT,(me+1)*ue/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,Te.width,Te.height,1,ze,tt,B)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,ze,tt,Te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,rt,Te.width,Te.height,Te.depth,0,ze,tt,Te.data);else if(b.isData3DTexture)st?(Pt&&t.texStorage3D(s.TEXTURE_3D,Ne,rt,Te.width,Te.height,Te.depth),W&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,ze,tt,Te.data)):t.texImage3D(s.TEXTURE_3D,0,rt,Te.width,Te.height,Te.depth,0,ze,tt,Te.data);else if(b.isFramebufferTexture){if(Pt)if(st)t.texStorage2D(s.TEXTURE_2D,Ne,rt,Te.width,Te.height);else{let ue=Te.width,me=Te.height;for(let B=0;B<Ne;B++)t.texImage2D(s.TEXTURE_2D,B,rt,ue,me,0,ze,tt,null),ue>>=1,me>>=1}}else if(ft.length>0){if(st&&Pt){const ue=Qe(ft[0]);t.texStorage2D(s.TEXTURE_2D,Ne,rt,ue.width,ue.height)}for(let ue=0,me=ft.length;ue<me;ue++)ke=ft[ue],st?W&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,ze,tt,ke):t.texImage2D(s.TEXTURE_2D,ue,rt,ze,tt,ke);b.generateMipmaps=!1}else if(st){if(Pt){const ue=Qe(Te);t.texStorage2D(s.TEXTURE_2D,Ne,rt,ue.width,ue.height)}W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ze,tt,Te)}else t.texImage2D(s.TEXTURE_2D,0,rt,ze,tt,Te);M(b)&&y(ge),Ge.__version=pe.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function fe(D,b,ee){if(b.image.length!==6)return;const ge=De(D,b),_e=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+ee);const pe=r.get(_e);if(_e.version!==pe.__version||ge===!0){t.activeTexture(s.TEXTURE0+ee);const Ge=Ct.getPrimaries(Ct.workingColorSpace),Pe=b.colorSpace===Ir?null:Ct.getPrimaries(b.colorSpace),Fe=b.colorSpace===Ir||Ge===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const dt=b.isCompressedTexture||b.image[0].isCompressedTexture,Te=b.image[0]&&b.image[0].isDataTexture,ze=[];for(let me=0;me<6;me++)!dt&&!Te?ze[me]=w(b.image[me],!0,o.maxCubemapSize):ze[me]=Te?b.image[me].image:b.image[me],ze[me]=Rt(b,ze[me]);const tt=ze[0],rt=l.convert(b.format,b.colorSpace),ke=l.convert(b.type),ft=P(b.internalFormat,rt,ke,b.colorSpace),st=b.isVideoTexture!==!0,Pt=pe.__version===void 0||ge===!0,W=_e.dataReady;let Ne=X(b,tt);ie(s.TEXTURE_CUBE_MAP,b);let ue;if(dt){st&&Pt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,ft,tt.width,tt.height);for(let me=0;me<6;me++){ue=ze[me].mipmaps;for(let B=0;B<ue.length;B++){const ve=ue[B];b.format!==Mi?rt!==null?st?W&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,B,0,0,ve.width,ve.height,rt,ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,B,ft,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,B,0,0,ve.width,ve.height,rt,ke,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,B,ft,ve.width,ve.height,0,rt,ke,ve.data)}}}else{if(ue=b.mipmaps,st&&Pt){ue.length>0&&Ne++;const me=Qe(ze[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,ft,me.width,me.height)}for(let me=0;me<6;me++)if(Te){st?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ze[me].width,ze[me].height,rt,ke,ze[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ft,ze[me].width,ze[me].height,0,rt,ke,ze[me].data);for(let B=0;B<ue.length;B++){const Be=ue[B].image[me].image;st?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,B+1,0,0,Be.width,Be.height,rt,ke,Be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,B+1,ft,Be.width,Be.height,0,rt,ke,Be.data)}}else{st?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,rt,ke,ze[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ft,rt,ke,ze[me]);for(let B=0;B<ue.length;B++){const ve=ue[B];st?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,B+1,0,0,rt,ke,ve.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,B+1,ft,rt,ke,ve.image[me])}}}M(b)&&y(s.TEXTURE_CUBE_MAP),pe.__version=_e.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Ee(D,b,ee,ge,_e,pe){const Ge=l.convert(ee.format,ee.colorSpace),Pe=l.convert(ee.type),Fe=P(ee.internalFormat,Ge,Pe,ee.colorSpace),dt=r.get(b),Te=r.get(ee);if(Te.__renderTarget=b,!dt.__hasExternalTextures){const ze=Math.max(1,b.width>>pe),tt=Math.max(1,b.height>>pe);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,pe,Fe,ze,tt,b.depth,0,Ge,Pe,null):t.texImage2D(_e,pe,Fe,ze,tt,0,Ge,Pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),mt(b)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,_e,Te.__webglTexture,0,xt(b)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,_e,Te.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(D,b,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,D),b.depthBuffer){const ge=b.depthTexture,_e=ge&&ge.isDepthTexture?ge.type:null,pe=A(b.stencilBuffer,_e),Ge=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=xt(b);mt(b)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,pe,b.width,b.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,pe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,pe,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ge,s.RENDERBUFFER,D)}else{const ge=b.textures;for(let _e=0;_e<ge.length;_e++){const pe=ge[_e],Ge=l.convert(pe.format,pe.colorSpace),Pe=l.convert(pe.type),Fe=P(pe.internalFormat,Ge,Pe,pe.colorSpace),dt=xt(b);ee&&mt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,Fe,b.width,b.height):mt(b)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,Fe,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(D,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=r.get(b.depthTexture);ge.__renderTarget=b,(!ge.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),oe(b.depthTexture,0);const _e=ge.__webglTexture,pe=xt(b);if(b.depthTexture.format===co)mt(b)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(b.depthTexture.format===go)mt(b)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Ue(D){const b=r.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const ge=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ge){const _e=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ge.removeEventListener("dispose",_e)};ge.addEventListener("dispose",_e),b.__depthDisposeCallback=_e}b.__boundDepthTexture=ge}if(D.depthTexture&&!b.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Ce(b.__webglFramebuffer,D)}else if(ee){b.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ge]),b.__webglDepthbuffer[ge]===void 0)b.__webglDepthbuffer[ge]=s.createRenderbuffer(),Se(b.__webglDepthbuffer[ge],D,!1);else{const _e=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=b.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Se(b.__webglDepthbuffer,D,!1);else{const ge=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(D,b,ee){const ge=r.get(D);b!==void 0&&Ee(ge.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&Ue(D)}function Le(D){const b=D.texture,ee=r.get(D),ge=r.get(b);D.addEventListener("dispose",O);const _e=D.textures,pe=D.isWebGLCubeRenderTarget===!0,Ge=_e.length>1;if(Ge||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=b.version,u.memory.textures++),pe){ee.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer[Pe]=[];for(let Fe=0;Fe<b.mipmaps.length;Fe++)ee.__webglFramebuffer[Pe][Fe]=s.createFramebuffer()}else ee.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Pe=0;Pe<b.mipmaps.length;Pe++)ee.__webglFramebuffer[Pe]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Ge)for(let Pe=0,Fe=_e.length;Pe<Fe;Pe++){const dt=r.get(_e[Pe]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&mt(D)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Pe=0;Pe<_e.length;Pe++){const Fe=_e[Pe];ee.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[Pe]);const dt=l.convert(Fe.format,Fe.colorSpace),Te=l.convert(Fe.type),ze=P(Fe.internalFormat,dt,Te,Fe.colorSpace,D.isXRRenderTarget===!0),tt=xt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,ze,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,ee.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),Se(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),ie(s.TEXTURE_CUBE_MAP,b);for(let Pe=0;Pe<6;Pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)Ee(ee.__webglFramebuffer[Pe][Fe],D,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Fe);else Ee(ee.__webglFramebuffer[Pe],D,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);M(b)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Pe=0,Fe=_e.length;Pe<Fe;Pe++){const dt=_e[Pe],Te=r.get(dt);t.bindTexture(s.TEXTURE_2D,Te.__webglTexture),ie(s.TEXTURE_2D,dt),Ee(ee.__webglFramebuffer,D,dt,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),M(dt)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pe=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ge.__webglTexture),ie(Pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Fe=0;Fe<b.mipmaps.length;Fe++)Ee(ee.__webglFramebuffer[Fe],D,b,s.COLOR_ATTACHMENT0,Pe,Fe);else Ee(ee.__webglFramebuffer,D,b,s.COLOR_ATTACHMENT0,Pe,0);M(b)&&y(Pe),t.unbindTexture()}D.depthBuffer&&Ue(D)}function Ve(D){const b=D.textures;for(let ee=0,ge=b.length;ee<ge;ee++){const _e=b[ee];if(M(_e)){const pe=L(D),Ge=r.get(_e).__webglTexture;t.bindTexture(pe,Ge),y(pe),t.unbindTexture()}}}const ot=[],j=[];function Ut(D){if(D.samples>0){if(mt(D)===!1){const b=D.textures,ee=D.width,ge=D.height;let _e=s.COLOR_BUFFER_BIT;const pe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ge=r.get(D),Pe=b.length>1;if(Pe)for(let Fe=0;Fe<b.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Fe=0;Fe<b.length;Fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);const dt=r.get(b[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,dt,0)}s.blitFramebuffer(0,0,ee,ge,0,0,ee,ge,_e,s.NEAREST),d===!0&&(ot.length=0,j.length=0,ot.push(s.COLOR_ATTACHMENT0+Fe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ot.push(pe),j.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,j)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let Fe=0;Fe<b.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);const dt=r.get(b[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,dt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&d){const b=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function xt(D){return Math.min(o.maxSamples,D.samples)}function mt(D){const b=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function et(D){const b=u.render.frame;p.get(D)!==b&&(p.set(D,b),D.update())}function Rt(D,b){const ee=D.colorSpace,ge=D.format,_e=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==_o&&ee!==Ir&&(Ct.getTransfer(ee)===Ot?(ge!==Mi||_e!==rr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),b}function Qe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=Z,this.resetTextureUnits=te,this.setTexture2D=oe,this.setTexture2DArray=ce,this.setTexture3D=he,this.setTextureCube=V,this.rebindTextures=xe,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=mt}function rT(s,e){function t(r,o=Ir){let l;const u=Ct.getTransfer(o);if(r===rr)return s.UNSIGNED_BYTE;if(r===Wd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Xd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===M0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===y0)return s.BYTE;if(r===S0)return s.SHORT;if(r===fa)return s.UNSIGNED_SHORT;if(r===jd)return s.INT;if(r===hs)return s.UNSIGNED_INT;if(r===er)return s.FLOAT;if(r===ga)return s.HALF_FLOAT;if(r===E0)return s.ALPHA;if(r===w0)return s.RGB;if(r===Mi)return s.RGBA;if(r===T0)return s.LUMINANCE;if(r===b0)return s.LUMINANCE_ALPHA;if(r===co)return s.DEPTH_COMPONENT;if(r===go)return s.DEPTH_STENCIL;if(r===A0)return s.RED;if(r===qd)return s.RED_INTEGER;if(r===C0)return s.RG;if(r===Yd)return s.RG_INTEGER;if(r===$d)return s.RGBA_INTEGER;if(r===nc||r===ic||r===rc||r===sc)if(u===Ot)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===nc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ic)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===sc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===nc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ic)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===rc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===sc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===rd||r===sd||r===od||r===ad)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===rd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===od)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ad)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ld||r===cd||r===ud)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===ld||r===cd)return u===Ot?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===ud)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===hd||r===dd||r===fd||r===pd||r===md||r===gd||r===vd||r===xd||r===_d||r===yd||r===Sd||r===Md||r===Ed||r===wd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===hd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===dd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===fd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===pd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===md)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===gd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===_d)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===yd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Sd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Md)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ed)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wd)return u===Ot?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===oc||r===Td||r===bd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===oc)return u===Ot?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Td)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===bd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===R0||r===Ad||r===Cd||r===Rd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===oc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Ad)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Cd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Rd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===mo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class sT extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class so extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oT={type:"move"};class Lh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new so,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new so,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new so,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const h=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){u=!0;for(const w of e.hand.values()){const M=t.getJointPose(w,r),y=this._getHandJoint(f,w);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const p=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],v=p.position.distanceTo(g.position),_=.02,E=.005;f.inputState.pinching&&v>_+E?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&v<=_-E&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1));h!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(oT)))}return h!==null&&(h.visible=o!==null),d!==null&&(d.visible=l!==null),f!==null&&(f.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new so;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const aT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lT=`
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

}`;class cT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Gn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new kr({vertexShader:aT,fragmentShader:lT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new gc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uT extends ms{constructor(e,t){super();const r=this;let o=null,l=1,u=null,h="local-floor",d=1,f=null,p=null,g=null,v=null,_=null,E=null;const w=new cT,M=t.getContextAttributes();let y=null,L=null;const P=[],A=[],X=new Ye;let F=null;const O=new ai;O.viewport=new Zt;const H=new ai;H.viewport=new Zt;const N=[O,H],C=new sT;let k=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=P[J];return fe===void 0&&(fe=new Lh,P[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=P[J];return fe===void 0&&(fe=new Lh,P[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=P[J];return fe===void 0&&(fe=new Lh,P[J]=fe),fe.getHandSpace()};function Z(J){const fe=A.indexOf(J.inputSource);if(fe===-1)return;const Ee=P[fe];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,f||u),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function le(){o.removeEventListener("select",Z),o.removeEventListener("selectstart",Z),o.removeEventListener("selectend",Z),o.removeEventListener("squeeze",Z),o.removeEventListener("squeezestart",Z),o.removeEventListener("squeezeend",Z),o.removeEventListener("end",le),o.removeEventListener("inputsourceschange",oe);for(let J=0;J<P.length;J++){const fe=A[J];fe!==null&&(A[J]=null,P[J].disconnect(fe))}k=null,te=null,w.reset(),e.setRenderTarget(y),_=null,v=null,g=null,o=null,L=null,De.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(X.width,X.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){h=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||u},this.setReferenceSpace=function(J){f=J},this.getBaseLayer=function(){return v!==null?v:_},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",Z),o.addEventListener("selectstart",Z),o.addEventListener("selectend",Z),o.addEventListener("squeeze",Z),o.addEventListener("squeezestart",Z),o.addEventListener("squeezeend",Z),o.addEventListener("end",le),o.addEventListener("inputsourceschange",oe),M.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(X),o.renderState.layers===void 0){const fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};_=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),L=new ds(_.framebufferWidth,_.framebufferHeight,{format:Mi,type:rr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let fe=null,Ee=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=M.stencil?go:co,Ee=M.stencil?mo:hs);const Ce={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:l};g=new XRWebGLBinding(o,t),v=g.createProjectionLayer(Ce),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new ds(v.textureWidth,v.textureHeight,{format:Mi,type:rr,depthTexture:new X0(v.textureWidth,v.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(d),f=null,u=await o.requestReferenceSpace(h),De.setContext(o),De.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function oe(J){for(let fe=0;fe<J.removed.length;fe++){const Ee=J.removed[fe],Se=A.indexOf(Ee);Se>=0&&(A[Se]=null,P[Se].disconnect(Ee))}for(let fe=0;fe<J.added.length;fe++){const Ee=J.added[fe];let Se=A.indexOf(Ee);if(Se===-1){for(let Ue=0;Ue<P.length;Ue++)if(Ue>=A.length){A.push(Ee),Se=Ue;break}else if(A[Ue]===null){A[Ue]=Ee,Se=Ue;break}if(Se===-1)break}const Ce=P[Se];Ce&&Ce.connect(Ee)}}const ce=new q,he=new q;function V(J,fe,Ee){ce.setFromMatrixPosition(fe.matrixWorld),he.setFromMatrixPosition(Ee.matrixWorld);const Se=ce.distanceTo(he),Ce=fe.projectionMatrix.elements,Ue=Ee.projectionMatrix.elements,xe=Ce[14]/(Ce[10]-1),Le=Ce[14]/(Ce[10]+1),Ve=(Ce[9]+1)/Ce[5],ot=(Ce[9]-1)/Ce[5],j=(Ce[8]-1)/Ce[0],Ut=(Ue[8]+1)/Ue[0],xt=xe*j,mt=xe*Ut,et=Se/(-j+Ut),Rt=et*-j;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Rt),J.translateZ(et),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ce[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Qe=xe+et,D=Le+et,b=xt-Rt,ee=mt+(Se-Rt),ge=Ve*Le/D*Qe,_e=ot*Le/D*Qe;J.projectionMatrix.makePerspective(b,ee,ge,_e,Qe,D),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function de(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let fe=J.near,Ee=J.far;w.texture!==null&&(w.depthNear>0&&(fe=w.depthNear),w.depthFar>0&&(Ee=w.depthFar)),C.near=H.near=O.near=fe,C.far=H.far=O.far=Ee,(k!==C.near||te!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,te=C.far),O.layers.mask=J.layers.mask|2,H.layers.mask=J.layers.mask|4,C.layers.mask=O.layers.mask|H.layers.mask;const Se=J.parent,Ce=C.cameras;de(C,Se);for(let Ue=0;Ue<Ce.length;Ue++)de(Ce[Ue],Se);Ce.length===2?V(C,O,H):C.projectionMatrix.copy(O.projectionMatrix),ae(J,C,Se)};function ae(J,fe,Ee){Ee===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Pd*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&_===null))return d},this.setFoveation=function(J){d=J,v!==null&&(v.fixedFoveation=J),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=J)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(C)};let U=null;function ie(J,fe){if(p=fe.getViewerPose(f||u),E=fe,p!==null){const Ee=p.views;_!==null&&(e.setRenderTargetFramebuffer(L,_.framebuffer),e.setRenderTarget(L));let Se=!1;Ee.length!==C.cameras.length&&(C.cameras.length=0,Se=!0);for(let Ue=0;Ue<Ee.length;Ue++){const xe=Ee[Ue];let Le=null;if(_!==null)Le=_.getViewport(xe);else{const ot=g.getViewSubImage(v,xe);Le=ot.viewport,Ue===0&&(e.setRenderTargetTextures(L,ot.colorTexture,v.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(L))}let Ve=N[Ue];Ve===void 0&&(Ve=new ai,Ve.layers.enable(Ue),Ve.viewport=new Zt,N[Ue]=Ve),Ve.matrix.fromArray(xe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(xe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Le.x,Le.y,Le.width,Le.height),Ue===0&&(C.matrix.copy(Ve.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Se===!0&&C.cameras.push(Ve)}const Ce=o.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ue=g.getDepthInformation(Ee[0]);Ue&&Ue.isValid&&Ue.texture&&w.init(e,Ue,o.renderState)}}for(let Ee=0;Ee<P.length;Ee++){const Se=A[Ee],Ce=P[Ee];Se!==null&&Ce!==void 0&&Ce.update(Se,fe,f||u)}U&&U(J,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),E=null}const De=new j0;De.setAnimationLoop(ie),this.setAnimationLoop=function(J){U=J},this.dispose=function(){}}}const rs=new Ui,hT=new Yt;function dT(s,e){function t(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function r(M,y){y.color.getRGB(M.fogColor.value,V0(s)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function o(M,y,L,P,A){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(M,y):y.isMeshToonMaterial?(l(M,y),g(M,y)):y.isMeshPhongMaterial?(l(M,y),p(M,y)):y.isMeshStandardMaterial?(l(M,y),v(M,y),y.isMeshPhysicalMaterial&&_(M,y,A)):y.isMeshMatcapMaterial?(l(M,y),E(M,y)):y.isMeshDepthMaterial?l(M,y):y.isMeshDistanceMaterial?(l(M,y),w(M,y)):y.isMeshNormalMaterial?l(M,y):y.isLineBasicMaterial?(u(M,y),y.isLineDashedMaterial&&h(M,y)):y.isPointsMaterial?d(M,y,L,P):y.isSpriteMaterial?f(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,t(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,t(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===Hn&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,t(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===Hn&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,t(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,t(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const L=e.get(y),P=L.envMap,A=L.envMapRotation;P&&(M.envMap.value=P,rs.copy(A),rs.x*=-1,rs.y*=-1,rs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),M.envMapRotation.value.setFromMatrix4(hT.makeRotationFromEuler(rs)),M.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,M.aoMapTransform))}function u(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,t(y.map,M.mapTransform))}function h(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function d(M,y,L,P){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*L,M.scale.value=P*.5,y.map&&(M.map.value=y.map,t(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function f(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,t(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,t(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function p(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function g(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function v(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function _(M,y,L){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Hn&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function w(M,y){const L=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function fT(s,e,t,r){let o={},l={},u=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function d(L,P){const A=P.program;r.uniformBlockBinding(L,A)}function f(L,P){let A=o[L.id];A===void 0&&(E(L),A=p(L),o[L.id]=A,L.addEventListener("dispose",M));const X=P.program;r.updateUBOMapping(L,X);const F=e.render.frame;l[L.id]!==F&&(v(L),l[L.id]=F)}function p(L){const P=g();L.__bindingPointIndex=P;const A=s.createBuffer(),X=L.__size,F=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,X,F),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,A),A}function g(){for(let L=0;L<h;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(L){const P=o[L.id],A=L.uniforms,X=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let F=0,O=A.length;F<O;F++){const H=Array.isArray(A[F])?A[F]:[A[F]];for(let N=0,C=H.length;N<C;N++){const k=H[N];if(_(k,F,N,X)===!0){const te=k.__offset,Z=Array.isArray(k.value)?k.value:[k.value];let le=0;for(let oe=0;oe<Z.length;oe++){const ce=Z[oe],he=w(ce);typeof ce=="number"||typeof ce=="boolean"?(k.__data[0]=ce,s.bufferSubData(s.UNIFORM_BUFFER,te+le,k.__data)):ce.isMatrix3?(k.__data[0]=ce.elements[0],k.__data[1]=ce.elements[1],k.__data[2]=ce.elements[2],k.__data[3]=0,k.__data[4]=ce.elements[3],k.__data[5]=ce.elements[4],k.__data[6]=ce.elements[5],k.__data[7]=0,k.__data[8]=ce.elements[6],k.__data[9]=ce.elements[7],k.__data[10]=ce.elements[8],k.__data[11]=0):(ce.toArray(k.__data,le),le+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,te,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function _(L,P,A,X){const F=L.value,O=P+"_"+A;if(X[O]===void 0)return typeof F=="number"||typeof F=="boolean"?X[O]=F:X[O]=F.clone(),!0;{const H=X[O];if(typeof F=="number"||typeof F=="boolean"){if(H!==F)return X[O]=F,!0}else if(H.equals(F)===!1)return H.copy(F),!0}return!1}function E(L){const P=L.uniforms;let A=0;const X=16;for(let O=0,H=P.length;O<H;O++){const N=Array.isArray(P[O])?P[O]:[P[O]];for(let C=0,k=N.length;C<k;C++){const te=N[C],Z=Array.isArray(te.value)?te.value:[te.value];for(let le=0,oe=Z.length;le<oe;le++){const ce=Z[le],he=w(ce),V=A%X,de=V%he.boundary,ae=V+de;A+=de,ae!==0&&X-ae<he.storage&&(A+=X-ae),te.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=A,A+=he.storage}}}const F=A%X;return F>0&&(A+=X-F),L.__size=A,L.__cache={},this}function w(L){const P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=48,P.storage=48):L.isMatrix4?(P.boundary=64,P.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),P}function M(L){const P=L.target;P.removeEventListener("dispose",M);const A=u.indexOf(P.__bindingPointIndex);u.splice(A,1),s.deleteBuffer(o[P.id]),delete o[P.id],delete l[P.id]}function y(){for(const L in o)s.deleteBuffer(o[L]);u=[],o={},l={}}return{bind:d,update:f,dispose:y}}class pT{constructor(e={}){const{canvas:t=n1(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=u;const E=new Uint32Array(4),w=new Int32Array(4);let M=null,y=null;const L=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=si,this.toneMapping=Fr,this.toneMappingExposure=1;const A=this;let X=!1,F=0,O=0,H=null,N=-1,C=null;const k=new Zt,te=new Zt;let Z=null;const le=new yt(0);let oe=0,ce=t.width,he=t.height,V=1,de=null,ae=null;const U=new Zt(0,0,ce,he),ie=new Zt(0,0,ce,he);let De=!1;const J=new Zd;let fe=!1,Ee=!1;const Se=new Yt,Ce=new Yt,Ue=new q,xe=new Zt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function ot(){return H===null?V:1}let j=r;function Ut(R,Y){return t.getContext(R,Y)}try{const R={alpha:!0,depth:o,stencil:l,antialias:h,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gd}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",ve,!1),j===null){const Y="webgl2";if(j=Ut(Y,R),j===null)throw Ut(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let xt,mt,et,Rt,Qe,D,b,ee,ge,_e,pe,Ge,Pe,Fe,dt,Te,ze,tt,rt,ke,ft,st,Pt,W;function Ne(){xt=new _E(j),xt.init(),st=new rT(j,xt),mt=new fE(j,xt,e,st),et=new tT(j,xt),mt.reverseDepthBuffer&&v&&et.buffers.depth.setReversed(!0),Rt=new ME(j),Qe=new zw,D=new iT(j,xt,et,Qe,mt,st,Rt),b=new mE(A),ee=new xE(A),ge=new R1(j),Pt=new hE(j,ge),_e=new yE(j,ge,Rt,Pt),pe=new wE(j,_e,ge,Rt),rt=new EE(j,mt,D),Te=new pE(Qe),Ge=new Bw(A,b,ee,xt,mt,Pt,Te),Pe=new dT(A,Qe),Fe=new Hw,dt=new Yw(xt),tt=new uE(A,b,ee,et,pe,_,d),ze=new Jw(A,pe,mt),W=new fT(j,Rt,mt,et),ke=new dE(j,xt,Rt),ft=new SE(j,xt,Rt),Rt.programs=Ge.programs,A.capabilities=mt,A.extensions=xt,A.properties=Qe,A.renderLists=Fe,A.shadowMap=ze,A.state=et,A.info=Rt}Ne();const ue=new uT(A,j);this.xr=ue,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const R=xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(ce,he,!1))},this.getSize=function(R){return R.set(ce,he)},this.setSize=function(R,Y,re=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ce=R,he=Y,t.width=Math.floor(R*V),t.height=Math.floor(Y*V),re===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(ce*V,he*V).floor()},this.setDrawingBufferSize=function(R,Y,re){ce=R,he=Y,V=re,t.width=Math.floor(R*re),t.height=Math.floor(Y*re),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(k)},this.getViewport=function(R){return R.copy(U)},this.setViewport=function(R,Y,re,se){R.isVector4?U.set(R.x,R.y,R.z,R.w):U.set(R,Y,re,se),et.viewport(k.copy(U).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(ie)},this.setScissor=function(R,Y,re,se){R.isVector4?ie.set(R.x,R.y,R.z,R.w):ie.set(R,Y,re,se),et.scissor(te.copy(ie).multiplyScalar(V).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(R){et.setScissorTest(De=R)},this.setOpaqueSort=function(R){de=R},this.setTransparentSort=function(R){ae=R},this.getClearColor=function(R){return R.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(R=!0,Y=!0,re=!0){let se=0;if(R){let $=!1;if(H!==null){const Re=H.texture.format;$=Re===$d||Re===Yd||Re===qd}if($){const Re=H.texture.type,be=Re===rr||Re===hs||Re===fa||Re===mo||Re===Wd||Re===Xd,$e=tt.getClearColor(),Xe=tt.getClearAlpha(),at=$e.r,ct=$e.g,Ke=$e.b;be?(E[0]=at,E[1]=ct,E[2]=Ke,E[3]=Xe,j.clearBufferuiv(j.COLOR,0,E)):(w[0]=at,w[1]=ct,w[2]=Ke,w[3]=Xe,j.clearBufferiv(j.COLOR,0,w))}else se|=j.COLOR_BUFFER_BIT}Y&&(se|=j.DEPTH_BUFFER_BIT),re&&(se|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Fe.dispose(),dt.dispose(),Qe.dispose(),b.dispose(),ee.dispose(),pe.dispose(),Pt.dispose(),W.dispose(),Ge.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",gs),ue.removeEventListener("sessionend",or),Fi.stop()};function me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;const R=Rt.autoReset,Y=ze.enabled,re=ze.autoUpdate,se=ze.needsUpdate,$=ze.type;Ne(),Rt.autoReset=R,ze.enabled=Y,ze.autoUpdate=re,ze.needsUpdate=se,ze.type=$}function ve(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Be(R){const Y=R.target;Y.removeEventListener("dispose",Be),ht(Y)}function ht(R){zt(R),Qe.remove(R)}function zt(R){const Y=Qe.get(R).programs;Y!==void 0&&(Y.forEach(function(re){Ge.releaseProgram(re)}),R.isShaderMaterial&&Ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,re,se,$,Re){Y===null&&(Y=Le);const be=$.isMesh&&$.matrixWorld.determinant()<0,$e=Sa(R,Y,re,se,$);et.setMaterial(se,be);let Xe=re.index,at=1;if(se.wireframe===!0){if(Xe=_e.getWireframeAttribute(re),Xe===void 0)return;at=2}const ct=re.drawRange,Ke=re.attributes.position;let Tt=ct.start*at,Dt=(ct.start+ct.count)*at;Re!==null&&(Tt=Math.max(Tt,Re.start*at),Dt=Math.min(Dt,(Re.start+Re.count)*at)),Xe!==null?(Tt=Math.max(Tt,0),Dt=Math.min(Dt,Xe.count)):Ke!=null&&(Tt=Math.max(Tt,0),Dt=Math.min(Dt,Ke.count));const Et=Dt-Tt;if(Et<0||Et===1/0)return;Pt.setup($,se,$e,re,Xe);let xn,pt=ke;if(Xe!==null&&(xn=ge.get(Xe),pt=ft,pt.setIndex(xn)),$.isMesh)se.wireframe===!0?(et.setLineWidth(se.wireframeLinewidth*ot()),pt.setMode(j.LINES)):pt.setMode(j.TRIANGLES);else if($.isLine){let Je=se.linewidth;Je===void 0&&(Je=1),et.setLineWidth(Je*ot()),$.isLineSegments?pt.setMode(j.LINES):$.isLineLoop?pt.setMode(j.LINE_LOOP):pt.setMode(j.LINE_STRIP)}else $.isPoints?pt.setMode(j.POINTS):$.isSprite&&pt.setMode(j.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)pt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Je=$._multiDrawStarts,ci=$._multiDrawCounts,Nt=$._multiDrawCount,_n=Xe?ge.get(Xe).bytesPerElement:1,ui=Qe.get(se).currentProgram.getUniforms();for(let sn=0;sn<Nt;sn++)ui.setValue(j,"_gl_DrawID",sn),pt.render(Je[sn]/_n,ci[sn])}else if($.isInstancedMesh)pt.renderInstances(Tt,Et,$.count);else if(re.isInstancedBufferGeometry){const Je=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,ci=Math.min(re.instanceCount,Je);pt.renderInstances(Tt,Et,ci)}else pt.render(Tt,Et)};function St(R,Y,re){R.transparent===!0&&R.side===Ji&&R.forceSinglePass===!1?(R.side=Hn,R.needsUpdate=!0,vs(R,Y,re),R.side=Or,R.needsUpdate=!0,vs(R,Y,re),R.side=Ji):vs(R,Y,re)}this.compile=function(R,Y,re=null){re===null&&(re=R),y=dt.get(re),y.init(Y),P.push(y),re.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),R!==re&&R.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const se=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Re=$.material;if(Re)if(Array.isArray(Re))for(let be=0;be<Re.length;be++){const $e=Re[be];St($e,re,$),se.add($e)}else St(Re,re,$),se.add(Re)}),P.pop(),y=null,se},this.compileAsync=function(R,Y,re=null){const se=this.compile(R,Y,re);return new Promise($=>{function Re(){if(se.forEach(function(be){Qe.get(be).currentProgram.isReady()&&se.delete(be)}),se.size===0){$(R);return}setTimeout(Re,10)}xt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Ln=null;function An(R){Ln&&Ln(R)}function gs(){Fi.stop()}function or(){Fi.start()}const Fi=new j0;Fi.setAnimationLoop(An),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(R){Ln=R,ue.setAnimationLoop(R),R===null?Fi.stop():Fi.start()},ue.addEventListener("sessionstart",gs),ue.addEventListener("sessionend",or),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(Y),Y=ue.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,Y,H),y=dt.get(R,P.length),y.init(Y),P.push(y),Ce.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.setFromProjectionMatrix(Ce),Ee=this.localClippingEnabled,fe=Te.init(this.clippingPlanes,Ee),M=Fe.get(R,L.length),M.init(),L.push(M),ue.enabled===!0&&ue.isPresenting===!0){const Re=A.xr.getDepthSensingMesh();Re!==null&&Oi(Re,Y,-1/0,A.sortObjects)}Oi(R,Y,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(de,ae),Ve=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ve&&tt.addToRenderList(M,R),this.info.render.frame++,fe===!0&&Te.beginShadows();const re=y.state.shadowsArray;ze.render(re,R,Y),fe===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=M.opaque,$=M.transmissive;if(y.setupLights(),Y.isArrayCamera){const Re=Y.cameras;if($.length>0)for(let be=0,$e=Re.length;be<$e;be++){const Xe=Re[be];zr(se,$,R,Xe)}Ve&&tt.render(R);for(let be=0,$e=Re.length;be<$e;be++){const Xe=Re[be];Br(M,R,Xe,Xe.viewport)}}else $.length>0&&zr(se,$,R,Y),Ve&&tt.render(R),Br(M,R,Y);H!==null&&(D.updateMultisampleRenderTarget(H),D.updateRenderTargetMipmap(H)),R.isScene===!0&&R.onAfterRender(A,R,Y),Pt.resetDefaultState(),N=-1,C=null,P.pop(),P.length>0?(y=P[P.length-1],fe===!0&&Te.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function Oi(R,Y,re,se){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||J.intersectsSprite(R)){se&&xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ce);const be=pe.update(R),$e=R.material;$e.visible&&M.push(R,be,$e,re,xe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||J.intersectsObject(R))){const be=pe.update(R),$e=R.material;if(se&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),xe.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),xe.copy(be.boundingSphere.center)),xe.applyMatrix4(R.matrixWorld).applyMatrix4(Ce)),Array.isArray($e)){const Xe=be.groups;for(let at=0,ct=Xe.length;at<ct;at++){const Ke=Xe[at],Tt=$e[Ke.materialIndex];Tt&&Tt.visible&&M.push(R,be,Tt,re,xe.z,Ke)}}else $e.visible&&M.push(R,be,$e,re,xe.z,null)}}const Re=R.children;for(let be=0,$e=Re.length;be<$e;be++)Oi(Re[be],Y,re,se)}function Br(R,Y,re,se){const $=R.opaque,Re=R.transmissive,be=R.transparent;y.setupLightsView(re),fe===!0&&Te.setGlobalState(A.clippingPlanes,re),se&&et.viewport(k.copy(se)),$.length>0&&ar($,Y,re),Re.length>0&&ar(Re,Y,re),be.length>0&&ar(be,Y,re),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function zr(R,Y,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[se.id]===void 0&&(y.state.transmissionRenderTarget[se.id]=new ds(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?ga:rr,minFilter:cs,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const Re=y.state.transmissionRenderTarget[se.id],be=se.viewport||k;Re.setSize(be.z,be.w);const $e=A.getRenderTarget();A.setRenderTarget(Re),A.getClearColor(le),oe=A.getClearAlpha(),oe<1&&A.setClearColor(16777215,.5),A.clear(),Ve&&tt.render(re);const Xe=A.toneMapping;A.toneMapping=Fr;const at=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),y.setupLightsView(se),fe===!0&&Te.setGlobalState(A.clippingPlanes,se),ar(R,re,se),D.updateMultisampleRenderTarget(Re),D.updateRenderTargetMipmap(Re),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ke=0,Tt=Y.length;Ke<Tt;Ke++){const Dt=Y[Ke],Et=Dt.object,xn=Dt.geometry,pt=Dt.material,Je=Dt.group;if(pt.side===Ji&&Et.layers.test(se.layers)){const ci=pt.side;pt.side=Hn,pt.needsUpdate=!0,_a(Et,re,se,xn,pt,Je),pt.side=ci,pt.needsUpdate=!0,ct=!0}}ct===!0&&(D.updateMultisampleRenderTarget(Re),D.updateRenderTargetMipmap(Re))}A.setRenderTarget($e),A.setClearColor(le,oe),at!==void 0&&(se.viewport=at),A.toneMapping=Xe}function ar(R,Y,re){const se=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,Re=R.length;$<Re;$++){const be=R[$],$e=be.object,Xe=be.geometry,at=se===null?be.material:se,ct=be.group;$e.layers.test(re.layers)&&_a($e,Y,re,Xe,at,ct)}}function _a(R,Y,re,se,$,Re){R.onBeforeRender(A,Y,re,se,$,Re),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(A,Y,re,se,R,Re),$.transparent===!0&&$.side===Ji&&$.forceSinglePass===!1?($.side=Hn,$.needsUpdate=!0,A.renderBufferDirect(re,Y,se,$,R,Re),$.side=Or,$.needsUpdate=!0,A.renderBufferDirect(re,Y,se,$,R,Re),$.side=Ji):A.renderBufferDirect(re,Y,se,$,R,Re),R.onAfterRender(A,Y,re,se,$,Re)}function vs(R,Y,re){Y.isScene!==!0&&(Y=Le);const se=Qe.get(R),$=y.state.lights,Re=y.state.shadowsArray,be=$.state.version,$e=Ge.getParameters(R,$.state,Re,Y,re),Xe=Ge.getProgramCacheKey($e);let at=se.programs;se.environment=R.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(R.isMeshStandardMaterial?ee:b).get(R.envMap||se.environment),se.envMapRotation=se.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,at===void 0&&(R.addEventListener("dispose",Be),at=new Map,se.programs=at);let ct=at.get(Xe);if(ct!==void 0){if(se.currentProgram===ct&&se.lightsStateVersion===be)return wi(R,$e),ct}else $e.uniforms=Ge.getUniforms(R),R.onBeforeCompile($e,A),ct=Ge.acquireProgram($e,Xe),at.set(Xe,ct),se.uniforms=$e.uniforms;const Ke=se.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ke.clippingPlanes=Te.uniform),wi(R,$e),se.needsLights=xc(R),se.lightsStateVersion=be,se.needsLights&&(Ke.ambientLightColor.value=$.state.ambient,Ke.lightProbe.value=$.state.probe,Ke.directionalLights.value=$.state.directional,Ke.directionalLightShadows.value=$.state.directionalShadow,Ke.spotLights.value=$.state.spot,Ke.spotLightShadows.value=$.state.spotShadow,Ke.rectAreaLights.value=$.state.rectArea,Ke.ltc_1.value=$.state.rectAreaLTC1,Ke.ltc_2.value=$.state.rectAreaLTC2,Ke.pointLights.value=$.state.point,Ke.pointLightShadows.value=$.state.pointShadow,Ke.hemisphereLights.value=$.state.hemi,Ke.directionalShadowMap.value=$.state.directionalShadowMap,Ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ke.spotShadowMap.value=$.state.spotShadowMap,Ke.spotLightMatrix.value=$.state.spotLightMatrix,Ke.spotLightMap.value=$.state.spotLightMap,Ke.pointShadowMap.value=$.state.pointShadowMap,Ke.pointShadowMatrix.value=$.state.pointShadowMatrix),se.currentProgram=ct,se.uniformsList=null,ct}function ya(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=lc.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function wi(R,Y){const re=Qe.get(R);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.batchingColor=Y.batchingColor,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.instancingMorph=Y.instancingMorph,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}function Sa(R,Y,re,se,$){Y.isScene!==!0&&(Y=Le),D.resetTextureUnits();const Re=Y.fog,be=se.isMeshStandardMaterial?Y.environment:null,$e=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_o,Xe=(se.isMeshStandardMaterial?ee:b).get(se.envMap||be),at=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ct=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ke=!!re.morphAttributes.position,Tt=!!re.morphAttributes.normal,Dt=!!re.morphAttributes.color;let Et=Fr;se.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Et=A.toneMapping);const xn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,pt=xn!==void 0?xn.length:0,Je=Qe.get(se),ci=y.state.lights;if(fe===!0&&(Ee===!0||R!==C)){const Cn=R===C&&se.id===N;Te.setState(se,R,Cn)}let Nt=!1;se.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==ci.state.version||Je.outputColorSpace!==$e||$.isBatchedMesh&&Je.batching===!1||!$.isBatchedMesh&&Je.batching===!0||$.isBatchedMesh&&Je.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Je.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Je.instancing===!1||!$.isInstancedMesh&&Je.instancing===!0||$.isSkinnedMesh&&Je.skinning===!1||!$.isSkinnedMesh&&Je.skinning===!0||$.isInstancedMesh&&Je.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Je.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Je.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Je.instancingMorph===!1&&$.morphTexture!==null||Je.envMap!==Xe||se.fog===!0&&Je.fog!==Re||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Te.numPlanes||Je.numIntersection!==Te.numIntersection)||Je.vertexAlphas!==at||Je.vertexTangents!==ct||Je.morphTargets!==Ke||Je.morphNormals!==Tt||Je.morphColors!==Dt||Je.toneMapping!==Et||Je.morphTargetsCount!==pt)&&(Nt=!0):(Nt=!0,Je.__version=se.version);let _n=Je.currentProgram;Nt===!0&&(_n=vs(se,Y,$));let ui=!1,sn=!1,Ti=!1;const Bt=_n.getUniforms(),Kn=Je.uniforms;if(et.useProgram(_n.program)&&(ui=!0,sn=!0,Ti=!0),se.id!==N&&(N=se.id,sn=!0),ui||C!==R){et.buffers.depth.getReversed()?(Se.copy(R.projectionMatrix),r1(Se),s1(Se),Bt.setValue(j,"projectionMatrix",Se)):Bt.setValue(j,"projectionMatrix",R.projectionMatrix),Bt.setValue(j,"viewMatrix",R.matrixWorldInverse);const Zn=Bt.map.cameraPosition;Zn!==void 0&&Zn.setValue(j,Ue.setFromMatrixPosition(R.matrixWorld)),mt.logarithmicDepthBuffer&&Bt.setValue(j,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Bt.setValue(j,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,sn=!0,Ti=!0)}if($.isSkinnedMesh){Bt.setOptional(j,$,"bindMatrix"),Bt.setOptional(j,$,"bindMatrixInverse");const Cn=$.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Bt.setValue(j,"boneTexture",Cn.boneTexture,D))}$.isBatchedMesh&&(Bt.setOptional(j,$,"batchingTexture"),Bt.setValue(j,"batchingTexture",$._matricesTexture,D),Bt.setOptional(j,$,"batchingIdTexture"),Bt.setValue(j,"batchingIdTexture",$._indirectTexture,D),Bt.setOptional(j,$,"batchingColorTexture"),$._colorsTexture!==null&&Bt.setValue(j,"batchingColorTexture",$._colorsTexture,D));const ki=re.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&rt.update($,re,_n),(sn||Je.receiveShadow!==$.receiveShadow)&&(Je.receiveShadow=$.receiveShadow,Bt.setValue(j,"receiveShadow",$.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Kn.envMap.value=Xe,Kn.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(Kn.envMapIntensity.value=Y.environmentIntensity),sn&&(Bt.setValue(j,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&Ma(Kn,Ti),Re&&se.fog===!0&&Pe.refreshFogUniforms(Kn,Re),Pe.refreshMaterialUniforms(Kn,se,V,he,y.state.transmissionRenderTarget[R.id]),lc.upload(j,ya(Je),Kn,D)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(lc.upload(j,ya(Je),Kn,D),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Bt.setValue(j,"center",$.center),Bt.setValue(j,"modelViewMatrix",$.modelViewMatrix),Bt.setValue(j,"normalMatrix",$.normalMatrix),Bt.setValue(j,"modelMatrix",$.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const Cn=se.uniformsGroups;for(let Zn=0,Dn=Cn.length;Zn<Dn;Zn++){const Ea=Cn[Zn];W.update(Ea,_n),W.bind(Ea,_n)}}return _n}function Ma(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function xc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,Y,re){Qe.get(R.texture).__webglTexture=Y,Qe.get(R.depthTexture).__webglTexture=re;const se=Qe.get(R);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Y){const re=Qe.get(R);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,re=0){H=R,F=Y,O=re;let se=!0,$=null,Re=!1,be=!1;if(R){const Xe=Qe.get(R);if(Xe.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(j.FRAMEBUFFER,null),se=!1;else if(Xe.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Xe.__hasExternalTextures)D.rebindTextures(R,Qe.get(R.texture).__webglTexture,Qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ke=R.depthTexture;if(Xe.__boundDepthTexture!==Ke){if(Ke!==null&&Qe.has(Ke)&&(R.width!==Ke.image.width||R.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const at=R.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(be=!0);const ct=Qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ct[Y])?$=ct[Y][re]:$=ct[Y],Re=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?$=Qe.get(R).__webglMultisampledFramebuffer:Array.isArray(ct)?$=ct[re]:$=ct,k.copy(R.viewport),te.copy(R.scissor),Z=R.scissorTest}else k.copy(U).multiplyScalar(V).floor(),te.copy(ie).multiplyScalar(V).floor(),Z=De;if(et.bindFramebuffer(j.FRAMEBUFFER,$)&&se&&et.drawBuffers(R,$),et.viewport(k),et.scissor(te),et.setScissorTest(Z),Re){const Xe=Qe.get(R.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Xe.__webglTexture,re)}else if(be){const Xe=Qe.get(R.texture),at=Y||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,Xe.__webglTexture,re||0,at)}N=-1},this.readRenderTargetPixels=function(R,Y,re,se,$,Re,be){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&($e=$e[be]),$e){et.bindFramebuffer(j.FRAMEBUFFER,$e);try{const Xe=R.texture,at=Xe.format,ct=Xe.type;if(!mt.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-se&&re>=0&&re<=R.height-$&&j.readPixels(Y,re,se,$,st.convert(at),st.convert(ct),Re)}finally{const Xe=H!==null?Qe.get(H).__webglFramebuffer:null;et.bindFramebuffer(j.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,Y,re,se,$,Re,be){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&($e=$e[be]),$e){const Xe=R.texture,at=Xe.format,ct=Xe.type;if(!mt.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=R.width-se&&re>=0&&re<=R.height-$){et.bindFramebuffer(j.FRAMEBUFFER,$e);const Ke=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ke),j.bufferData(j.PIXEL_PACK_BUFFER,Re.byteLength,j.STREAM_READ),j.readPixels(Y,re,se,$,st.convert(at),st.convert(ct),0);const Tt=H!==null?Qe.get(H).__webglFramebuffer:null;et.bindFramebuffer(j.FRAMEBUFFER,Tt);const Dt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await i1(j,Dt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ke),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Re),j.deleteBuffer(Ke),j.deleteSync(Dt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Y=null,re=0){R.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1]);const se=Math.pow(2,-re),$=Math.floor(R.image.width*se),Re=Math.floor(R.image.height*se),be=Y!==null?Y.x:0,$e=Y!==null?Y.y:0;D.setTexture2D(R,0),j.copyTexSubImage2D(j.TEXTURE_2D,re,0,0,be,$e,$,Re),et.unbindTexture()},this.copyTextureToTexture=function(R,Y,re=null,se=null,$=0){R.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,R=arguments[1],Y=arguments[2],$=arguments[3]||0,re=null);let Re,be,$e,Xe,at,ct,Ke,Tt,Dt;const Et=R.isCompressedTexture?R.mipmaps[$]:R.image;re!==null?(Re=re.max.x-re.min.x,be=re.max.y-re.min.y,$e=re.isBox3?re.max.z-re.min.z:1,Xe=re.min.x,at=re.min.y,ct=re.isBox3?re.min.z:0):(Re=Et.width,be=Et.height,$e=Et.depth||1,Xe=0,at=0,ct=0),se!==null?(Ke=se.x,Tt=se.y,Dt=se.z):(Ke=0,Tt=0,Dt=0);const xn=st.convert(Y.format),pt=st.convert(Y.type);let Je;Y.isData3DTexture?(D.setTexture3D(Y,0),Je=j.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(D.setTexture2DArray(Y,0),Je=j.TEXTURE_2D_ARRAY):(D.setTexture2D(Y,0),Je=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Y.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,Y.unpackAlignment);const ci=j.getParameter(j.UNPACK_ROW_LENGTH),Nt=j.getParameter(j.UNPACK_IMAGE_HEIGHT),_n=j.getParameter(j.UNPACK_SKIP_PIXELS),ui=j.getParameter(j.UNPACK_SKIP_ROWS),sn=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Et.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Et.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Xe),j.pixelStorei(j.UNPACK_SKIP_ROWS,at),j.pixelStorei(j.UNPACK_SKIP_IMAGES,ct);const Ti=R.isDataArrayTexture||R.isData3DTexture,Bt=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Kn=Qe.get(R),ki=Qe.get(Y),Cn=Qe.get(Kn.__renderTarget),Zn=Qe.get(ki.__renderTarget);et.bindFramebuffer(j.READ_FRAMEBUFFER,Cn.__webglFramebuffer),et.bindFramebuffer(j.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Dn=0;Dn<$e;Dn++)Ti&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Qe.get(R).__webglTexture,$,ct+Dn),R.isDepthTexture?(Bt&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Qe.get(Y).__webglTexture,$,Dt+Dn),j.blitFramebuffer(Xe,at,Re,be,Ke,Tt,Re,be,j.DEPTH_BUFFER_BIT,j.NEAREST)):Bt?j.copyTexSubImage3D(Je,$,Ke,Tt,Dt+Dn,Xe,at,Re,be):j.copyTexSubImage2D(Je,$,Ke,Tt,Dt+Dn,Xe,at,Re,be);et.bindFramebuffer(j.READ_FRAMEBUFFER,null),et.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Bt?R.isDataTexture||R.isData3DTexture?j.texSubImage3D(Je,$,Ke,Tt,Dt,Re,be,$e,xn,pt,Et.data):Y.isCompressedArrayTexture?j.compressedTexSubImage3D(Je,$,Ke,Tt,Dt,Re,be,$e,xn,Et.data):j.texSubImage3D(Je,$,Ke,Tt,Dt,Re,be,$e,xn,pt,Et):R.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,$,Ke,Tt,Re,be,xn,pt,Et.data):R.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,$,Ke,Tt,Et.width,Et.height,xn,Et.data):j.texSubImage2D(j.TEXTURE_2D,$,Ke,Tt,Re,be,xn,pt,Et);j.pixelStorei(j.UNPACK_ROW_LENGTH,ci),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Nt),j.pixelStorei(j.UNPACK_SKIP_PIXELS,_n),j.pixelStorei(j.UNPACK_SKIP_ROWS,ui),j.pixelStorei(j.UNPACK_SKIP_IMAGES,sn),$===0&&Y.generateMipmaps&&j.generateMipmap(Je),et.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,re=null,se=null,$=0){return R.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,R=arguments[2],Y=arguments[3],$=arguments[4]||0),aa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Y,re,se,$)},this.initRenderTarget=function(R){Qe.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),et.unbindTexture()},this.resetState=function(){F=0,O=0,H=null,et.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}class mT extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sr{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let h=0,d=l-1,f;for(;h<=d;)if(o=Math.floor(h+(d-h)/2),f=r[o]-u,f<0)h=o+1;else if(f>0)d=o-1;else{d=o;break}if(o=d,r[o]===u)return o/(l-1);const p=r[o],v=r[o+1]-p,_=(u-p)/v;return(o+_)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),h=this.getPoint(l),d=t||(u.isVector2?new Ye:new q);return d.copy(h).sub(u).normalize(),d}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new q,o=[],l=[],u=[],h=new q,d=new Yt;for(let _=0;_<=e;_++){const E=_/e;o[_]=this.getTangentAt(E,new q)}l[0]=new q,u[0]=new q;let f=Number.MAX_VALUE;const p=Math.abs(o[0].x),g=Math.abs(o[0].y),v=Math.abs(o[0].z);p<=f&&(f=p,r.set(1,0,0)),g<=f&&(f=g,r.set(0,1,0)),v<=f&&r.set(0,0,1),h.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],h),u[0].crossVectors(o[0],l[0]);for(let _=1;_<=e;_++){if(l[_]=l[_-1].clone(),u[_]=u[_-1].clone(),h.crossVectors(o[_-1],o[_]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(mn(o[_-1].dot(o[_]),-1,1));l[_].applyMatrix4(d.makeRotationAxis(h,E))}u[_].crossVectors(o[_],l[_])}if(t===!0){let _=Math.acos(mn(l[0].dot(l[e]),-1,1));_/=e,o[0].dot(h.crossVectors(l[0],l[e]))>0&&(_=-_);for(let E=1;E<=e;E++)l[E].applyMatrix4(d.makeRotationAxis(o[E],_*E)),u[E].crossVectors(o[E],l[E])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Z0 extends sr{constructor(e=0,t=0,r=1,o=1,l=0,u=Math.PI*2,h=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=h,this.aRotation=d}getPoint(e,t=new Ye){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(u?l=0:l=o),this.aClockwise===!0&&!u&&(l===o?l=-o:l=l-o);const h=this.aStartAngle+e*l;let d=this.aX+this.xRadius*Math.cos(h),f=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),v=d-this.aX,_=f-this.aY;d=v*p-_*g+this.aX,f=v*g+_*p+this.aY}return r.set(d,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gT extends Z0{constructor(e,t,r,o,l,u){super(e,t,r,r,o,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Jd(){let s=0,e=0,t=0,r=0;function o(l,u,h,d){s=l,e=h,t=-3*l+3*u-2*h-d,r=2*l-2*u+h+d}return{initCatmullRom:function(l,u,h,d,f){o(u,h,f*(h-l),f*(d-u))},initNonuniformCatmullRom:function(l,u,h,d,f,p,g){let v=(u-l)/f-(h-l)/(f+p)+(h-u)/p,_=(h-u)/p-(d-u)/(p+g)+(d-h)/g;v*=p,_*=p,o(u,h,v,_)},calc:function(l){const u=l*l,h=u*l;return s+e*l+t*u+r*h}}}const Yl=new q,Dh=new Jd,Ih=new Jd,Uh=new Jd;class Q0 extends sr{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new q){const r=t,o=this.points,l=o.length,u=(l-(this.closed?0:1))*e;let h=Math.floor(u),d=u-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/l)+1)*l:d===0&&h===l-1&&(h=l-2,d=1);let f,p;this.closed||h>0?f=o[(h-1)%l]:(Yl.subVectors(o[0],o[1]).add(o[0]),f=Yl);const g=o[h%l],v=o[(h+1)%l];if(this.closed||h+2<l?p=o[(h+2)%l]:(Yl.subVectors(o[l-1],o[l-2]).add(o[l-1]),p=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){const _=this.curveType==="chordal"?.5:.25;let E=Math.pow(f.distanceToSquared(g),_),w=Math.pow(g.distanceToSquared(v),_),M=Math.pow(v.distanceToSquared(p),_);w<1e-4&&(w=1),E<1e-4&&(E=w),M<1e-4&&(M=w),Dh.initNonuniformCatmullRom(f.x,g.x,v.x,p.x,E,w,M),Ih.initNonuniformCatmullRom(f.y,g.y,v.y,p.y,E,w,M),Uh.initNonuniformCatmullRom(f.z,g.z,v.z,p.z,E,w,M)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(f.x,g.x,v.x,p.x,this.tension),Ih.initCatmullRom(f.y,g.y,v.y,p.y,this.tension),Uh.initCatmullRom(f.z,g.z,v.z,p.z,this.tension));return r.set(Dh.calc(d),Ih.calc(d),Uh.calc(d)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new q().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function zg(s,e,t,r,o){const l=(r-e)*.5,u=(o-t)*.5,h=s*s,d=s*h;return(2*t-2*r+l+u)*d+(-3*t+3*r-2*l-u)*h+l*s+t}function vT(s,e){const t=1-s;return t*t*e}function xT(s,e){return 2*(1-s)*s*e}function _T(s,e){return s*s*e}function ha(s,e,t,r){return vT(s,e)+xT(s,t)+_T(s,r)}function yT(s,e){const t=1-s;return t*t*t*e}function ST(s,e){const t=1-s;return 3*t*t*s*e}function MT(s,e){return 3*(1-s)*s*s*e}function ET(s,e){return s*s*s*e}function da(s,e,t,r,o){return yT(s,e)+ST(s,t)+MT(s,r)+ET(s,o)}class wT extends sr{constructor(e=new Ye,t=new Ye,r=new Ye,o=new Ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Ye){const r=t,o=this.v0,l=this.v1,u=this.v2,h=this.v3;return r.set(da(e,o.x,l.x,u.x,h.x),da(e,o.y,l.y,u.y,h.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class TT extends sr{constructor(e=new q,t=new q,r=new q,o=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new q){const r=t,o=this.v0,l=this.v1,u=this.v2,h=this.v3;return r.set(da(e,o.x,l.x,u.x,h.x),da(e,o.y,l.y,u.y,h.y),da(e,o.z,l.z,u.z,h.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bT extends sr{constructor(e=new Ye,t=new Ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ye){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class AT extends sr{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class CT extends sr{constructor(e=new Ye,t=new Ye,r=new Ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Ye){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(ha(e,o.x,l.x,u.x),ha(e,o.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class J0 extends sr{constructor(e=new q,t=new q,r=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new q){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(ha(e,o.x,l.x,u.x),ha(e,o.y,l.y,u.y),ha(e,o.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class RT extends sr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ye){const r=t,o=this.points,l=(o.length-1)*e,u=Math.floor(l),h=l-u,d=o[u===0?u:u-1],f=o[u],p=o[u>o.length-2?o.length-1:u+1],g=o[u>o.length-3?o.length-1:u+2];return r.set(zg(h,d.x,f.x,p.x,g.x),zg(h,d.y,f.y,p.y,g.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Ye().fromArray(o))}return this}}var PT=Object.freeze({__proto__:null,ArcCurve:gT,CatmullRomCurve3:Q0,CubicBezierCurve:wT,CubicBezierCurve3:TT,EllipseCurve:Z0,LineCurve:bT,LineCurve3:AT,QuadraticBezierCurve:CT,QuadraticBezierCurve3:J0,SplineCurve:RT});class ef extends li{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],u=[],h=[],d=[],f=new q,p=new Ye;u.push(0,0,0),h.push(0,0,1),d.push(.5,.5);for(let g=0,v=3;g<=t;g++,v+=3){const _=r+g/t*o;f.x=e*Math.cos(_),f.y=e*Math.sin(_),u.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(u[v]/e+1)/2,p.y=(u[v+1]/e+1)/2,d.push(p.x,p.y)}for(let g=1;g<=t;g++)l.push(g,g+1,0);this.setIndex(l),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ef(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class jt extends li{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,h=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:h,thetaLength:d};const f=this;o=Math.floor(o),l=Math.floor(l);const p=[],g=[],v=[],_=[];let E=0;const w=[],M=r/2;let y=0;L(),u===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(_,2));function L(){const A=new q,X=new q;let F=0;const O=(t-e)/r;for(let H=0;H<=l;H++){const N=[],C=H/l,k=C*(t-e)+e;for(let te=0;te<=o;te++){const Z=te/o,le=Z*d+h,oe=Math.sin(le),ce=Math.cos(le);X.x=k*oe,X.y=-C*r+M,X.z=k*ce,g.push(X.x,X.y,X.z),A.set(oe,O,ce).normalize(),v.push(A.x,A.y,A.z),_.push(Z,1-C),N.push(E++)}w.push(N)}for(let H=0;H<o;H++)for(let N=0;N<l;N++){const C=w[N][H],k=w[N+1][H],te=w[N+1][H+1],Z=w[N][H+1];(e>0||N!==0)&&(p.push(C,k,Z),F+=3),(t>0||N!==l-1)&&(p.push(k,te,Z),F+=3)}f.addGroup(y,F,0),y+=F}function P(A){const X=E,F=new Ye,O=new q;let H=0;const N=A===!0?e:t,C=A===!0?1:-1;for(let te=1;te<=o;te++)g.push(0,M*C,0),v.push(0,C,0),_.push(.5,.5),E++;const k=E;for(let te=0;te<=o;te++){const le=te/o*d+h,oe=Math.cos(le),ce=Math.sin(le);O.x=N*ce,O.y=M*C,O.z=N*oe,g.push(O.x,O.y,O.z),v.push(0,C,0),F.x=oe*.5+.5,F.y=ce*.5*C+.5,_.push(F.x,F.y),E++}for(let te=0;te<o;te++){const Z=X+te,le=k+te;A===!0?p.push(le,le+1,Z):p.push(le+1,le,Z),H+=3}f.addGroup(y,H,A===!0?1:2),y+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class us extends li{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:h},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const d=Math.min(u+h,Math.PI);let f=0;const p=[],g=new q,v=new q,_=[],E=[],w=[],M=[];for(let y=0;y<=r;y++){const L=[],P=y/r;let A=0;y===0&&u===0?A=.5/t:y===r&&d===Math.PI&&(A=-.5/t);for(let X=0;X<=t;X++){const F=X/t;g.x=-e*Math.cos(o+F*l)*Math.sin(u+P*h),g.y=e*Math.cos(u+P*h),g.z=e*Math.sin(o+F*l)*Math.sin(u+P*h),E.push(g.x,g.y,g.z),v.copy(g).normalize(),w.push(v.x,v.y,v.z),M.push(F+A,1-P),L.push(f++)}p.push(L)}for(let y=0;y<r;y++)for(let L=0;L<t;L++){const P=p[y][L+1],A=p[y][L],X=p[y+1][L],F=p[y+1][L+1];(y!==0||u>0)&&_.push(P,A,F),(y!==r-1||d<Math.PI)&&_.push(A,X,F)}this.setIndex(_),this.setAttribute("position",new Qt(E,3)),this.setAttribute("normal",new Qt(w,3)),this.setAttribute("uv",new Qt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pa extends li{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const u=[],h=[],d=[],f=[],p=new q,g=new q,v=new q;for(let _=0;_<=r;_++)for(let E=0;E<=o;E++){const w=E/o*l,M=_/r*Math.PI*2;g.x=(e+t*Math.cos(M))*Math.cos(w),g.y=(e+t*Math.cos(M))*Math.sin(w),g.z=t*Math.sin(M),h.push(g.x,g.y,g.z),p.x=e*Math.cos(w),p.y=e*Math.sin(w),v.subVectors(g,p).normalize(),d.push(v.x,v.y,v.z),f.push(E/o),f.push(_/r)}for(let _=1;_<=r;_++)for(let E=1;E<=o;E++){const w=(o+1)*_+E-1,M=(o+1)*(_-1)+E-1,y=(o+1)*(_-1)+E,L=(o+1)*_+E;u.push(w,M,L),u.push(M,y,L)}this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class tf extends li{constructor(e=new J0(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,r=1,o=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:o,closed:l};const u=e.computeFrenetFrames(t,l);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const h=new q,d=new q,f=new Ye;let p=new q;const g=[],v=[],_=[],E=[];w(),this.setIndex(E),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(_,2));function w(){for(let P=0;P<t;P++)M(P);M(l===!1?t:0),L(),y()}function M(P){p=e.getPointAt(P/t,p);const A=u.normals[P],X=u.binormals[P];for(let F=0;F<=o;F++){const O=F/o*Math.PI*2,H=Math.sin(O),N=-Math.cos(O);d.x=N*A.x+H*X.x,d.y=N*A.y+H*X.y,d.z=N*A.z+H*X.z,d.normalize(),v.push(d.x,d.y,d.z),h.x=p.x+r*d.x,h.y=p.y+r*d.y,h.z=p.z+r*d.z,g.push(h.x,h.y,h.z)}}function y(){for(let P=1;P<=t;P++)for(let A=1;A<=o;A++){const X=(o+1)*(P-1)+(A-1),F=(o+1)*P+(A-1),O=(o+1)*P+A,H=(o+1)*(P-1)+A;E.push(X,F,H),E.push(F,O,H)}}function L(){for(let P=0;P<=t;P++)for(let A=0;A<=o;A++)f.x=P/t,f.y=A/o,_.push(f.x,f.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new tf(new PT[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class NT extends yo{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new yt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class wt extends yo{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=P0,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class LT extends wt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ev extends bn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Fh=new Yt,Vg=new q,Hg=new q;class DT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zd,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Vg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vg),Hg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hg),t.updateMatrixWorld(),Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class IT extends DT{constructor(){super(new W0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gg extends ev{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new IT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class UT extends ev{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class jg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(mn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class FT extends ms{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gd);const Wg={type:"change"},nf={type:"start"},tv={type:"end"},$l=new U0,Xg=new Dr,OT=Math.cos(70*t1.DEG2RAD),ln=new q,Vn=2*Math.PI,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oh=1e-6;class kT extends FT{constructor(e,t=null){super(e,t),this.state=kt.NONE,this.enabled=!0,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ao.ROTATE,MIDDLE:ao.DOLLY,RIGHT:ao.PAN},this.touches={ONE:io.ROTATE,TWO:io.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new fs,this._lastTargetPosition=new q,this._quat=new fs().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jg,this._sphericalDelta=new jg,this._scale=1,this._panOffset=new q,this._rotateStart=new Ye,this._rotateEnd=new Ye,this._rotateDelta=new Ye,this._panStart=new Ye,this._panEnd=new Ye,this._panDelta=new Ye,this._dollyStart=new Ye,this._dollyEnd=new Ye,this._dollyDelta=new Ye,this._dollyDirection=new q,this._mouse=new Ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zT.bind(this),this._onPointerDown=BT.bind(this),this._onPointerUp=VT.bind(this),this._onContextMenu=YT.bind(this),this._onMouseWheel=jT.bind(this),this._onKeyDown=WT.bind(this),this._onTouchStart=XT.bind(this),this._onTouchMove=qT.bind(this),this._onMouseDown=HT.bind(this),this._onMouseMove=GT.bind(this),this._interceptControlDown=$T.bind(this),this._interceptControlUp=KT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wg),this.update(),this.state=kt.NONE}update(e=null){const t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Vn:r>Math.PI&&(r-=Vn),o<-Math.PI?o+=Vn:o>Math.PI&&(o-=Vn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const h=ln.length();u=this._clampDistance(h*this._scale);const d=h-u;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),l=!!d}else if(this.object.isOrthographicCamera){const h=new q(this._mouse.x,this._mouse.y,0);h.unproject(this.object);const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=d!==this.object.zoom;const f=new q(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(h),this.object.updateMatrixWorld(),u=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):($l.origin.copy(this.object.position),$l.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($l.direction))<OT?this.object.lookAt(this.target):(Xg.setFromNormalAndCoplanarPoint(this.object.up,this.target),$l.intersectPlane(Xg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oh||this._lastTargetPosition.distanceToSquared(this.target)>Oh?(this.dispatchEvent(Wg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;ln.copy(o).sub(this.target);let l=ln.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,h=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,h=(e.pageY+t.y)*.5;this._updateZoomParameters(u,h)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function BT(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function zT(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function VT(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tv),this.state=kt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function HT(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ao.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=kt.DOLLY;break;case ao.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=kt.ROTATE}break;case ao.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=kt.PAN}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(nf)}function GT(s){switch(this.state){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function jT(s){this.enabled===!1||this.enableZoom===!1||this.state!==kt.NONE||(s.preventDefault(),this.dispatchEvent(nf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(tv))}function WT(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function XT(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case io.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=kt.TOUCH_ROTATE;break;case io.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}break;case 2:switch(this.touches.TWO){case io.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=kt.TOUCH_DOLLY_PAN;break;case io.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(nf)}function qT(s){switch(this._trackPointer(s),this.state){case kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=kt.NONE}}function YT(s){this.enabled!==!1&&s.preventDefault()}function $T(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KT(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ZT(s,e,t){const r=new so,o=new yt(s.color||"#F59E0B"),l=s.shape==="cheese"||s.shape==="sauce"?1:9,u=e==="burger"?.85:e==="pizza"?1.35:.9,h=e==="pizza"?.23:e==="burger"?.62:e==="pasta"?.56:e==="bowl"?.52:.62;if(s.shape==="cheese"){const d=new jt(u*.95,u*.98,.04,32),f=new wt({color:"#FEF08A",roughness:.35,metalness:.05,transparent:!0,opacity:.88}),p=new ut(d,f);return p.position.y=h-.01,p.castShadow=!0,p.receiveShadow=!0,r.add(p),r}if(s.shape==="sauce"){const d=[];for(let _=0;_<=24;_++){const E=_/24*Math.PI*3.5,w=_/24*u*.8;d.push(new q(Math.cos(E)*w,h+.03,Math.sin(E)*w))}const f=new Q0(d),p=new tf(f,48,.028,8,!1),g=new wt({color:o,roughness:.25,metalness:.1}),v=new ut(p,g);return r.add(v),r}for(let d=0;d<l;d++){const f=d/l*Math.PI*2+t*.7,p=d===0?.15:(.35+d*37%60/100)*u,g=Math.cos(f)*p,v=Math.sin(f)*p;let _;if(s.shape==="pepperoni"){const E=new jt(.18,.18,.035,20),w=new wt({color:"#DC2626",roughness:.45});_=new ut(E,w)}else if(s.shape==="olive"||s.shape==="jalapeno"||s.shape==="onion"){const E=new pa(.11,.035,10,20),w=new wt({color:o,roughness:.35});_=new ut(E,w),_.rotation.x=Math.PI/2+Math.sin(d)*.15}else if(s.shape==="basil"){const E=new us(.14,12,8);E.scale(1.2,.18,.7);const w=new wt({color:"#15803D",roughness:.5});_=new ut(E,w),_.rotation.y=f,_.rotation.z=.2}else if(s.shape==="paneer"){const E=new ir(.17,.14,.17),w=new wt({color:"#FDE68A",roughness:.6});_=new ut(E,w),_.rotation.y=f}else if(s.shape==="mushroom"){const E=new jt(.13,.08,.06,12),w=new wt({color:"#A8A29E",roughness:.7});_=new ut(E,w)}else{const E=new us(.065,10,10),w=new wt({color:o,roughness:.3});_=new ut(E,w)}_.position.set(g,h+.02+d%2*.015,v),_.castShadow=!0,r.add(_)}return r}function QT(s,e){const t=new so,r=(s==null?void 0:s.modelType)||"pizza",o=new yt((s==null?void 0:s.modelColor)||"#059669");if(r==="pizza"){const l=new jt(1.95,1.95,.1,48),u=new wt({color:"#C68B59",roughness:.75}),h=new ut(l,u);h.position.y=-.05,h.receiveShadow=!0,t.add(h);const d=new jt(1.65,1.68,.12,48),f=new wt({color:"#EAB364",roughness:.8}),p=new ut(d,f);p.position.y=.06,p.castShadow=!0,p.receiveShadow=!0,t.add(p);const g=new pa(1.56,.14,16,48),v=new wt({color:"#D99145",roughness:.75}),_=new ut(g,v);_.rotation.x=Math.PI/2,_.position.y=.12,_.castShadow=!0,t.add(_);const E=new jt(1.48,1.48,.04,40),w=new wt({color:o,roughness:.4}),M=new ut(E,w);M.position.y=.14,t.add(M);const y=new jt(1.42,1.42,.04,40),L=new wt({color:"#FEF9C3",roughness:.35}),P=new ut(y,L);P.position.y=.17,P.receiveShadow=!0,t.add(P)}else if(r==="burger"){const l=new jt(1.8,1.45,.1,48),u=new wt({color:"#FFFFFF",roughness:.2,metalness:.05}),h=new ut(l,u);h.position.y=-.05,h.receiveShadow=!0,t.add(h);const d=new ut(new jt(1,.95,.28,32),new wt({color:"#E09F5A",roughness:.7}));d.position.y=.16,d.castShadow=!0,t.add(d);const f=new ut(new jt(1.12,1.08,.08,24),new wt({color:"#4ADE80",roughness:.55}));f.position.y=.34,f.castShadow=!0,t.add(f);const p=new ut(new jt(1.02,1.02,.26,32),new wt({color:"#5C3317",roughness:.85}));p.position.y=.49,p.castShadow=!0,t.add(p);const g=new ut(new ir(1.5,.06,1.5),new wt({color:"#FACC15",roughness:.35}));g.position.y=.64,g.rotation.y=Math.PI/4,t.add(g);const v=new ut(new jt(.92,.92,.08,24),new wt({color:"#EF4444",roughness:.3}));v.position.y=.72,t.add(v);const _=new us(1.02,32,16,0,Math.PI*2,0,Math.PI/2),E=new ut(_,new wt({color:"#D98A3C",roughness:.6}));E.position.y=.78,E.scale.y=.75,E.castShadow=!0,t.add(E);const w=new us(.035,8,8);w.scale(1.5,.6,1);const M=new wt({color:"#FEF3C7",roughness:.5});for(let y=0;y<18;y++){const L=Math.acos(1-(y+.5)/22),P=Math.PI*(1+Math.sqrt(5))*y,A=new ut(w,M);A.position.set(Math.sin(L)*Math.cos(P)*.98,.78+Math.cos(L)*.75,Math.sin(L)*Math.sin(P)*.98),t.add(A)}}else if(r==="pasta"||r==="bowl"){const l=new ut(new jt(1.55,.95,.75,40),new wt({color:"#FFF8F0",roughness:.25,metalness:.05}));l.position.y=.32,l.castShadow=!0,l.receiveShadow=!0,t.add(l);const u=new ut(new jt(1.38,1.38,.12,36),new wt({color:o,roughness:.35}));if(u.position.y=.52,t.add(u),r==="pasta"){const h=new wt({color:"#FDE047",roughness:.45});for(let d=0;d<10;d++){const f=new ut(new pa(.35+d%3*.18,.055,10,24),h);f.rotation.x=Math.PI/2+d%2*.25,f.rotation.y=d*.6,f.position.set(Math.cos(d)*.32,.56+d%3*.03,Math.sin(d)*.32),f.castShadow=!0,t.add(f)}}else{const h=["#22C55E","#F97316","#EF4444","#EAB308","#84CC16"];h.forEach((d,f)=>{const p=f/h.length*Math.PI*2,g=new ut(new us(.36,16,12),new wt({color:d,roughness:.5}));g.scale.y=.55,g.position.set(Math.cos(p)*.65,.55,Math.sin(p)*.65),g.castShadow=!0,t.add(g)})}}else if(r==="fries"){const l=new ut(new jt(1.5,1.2,.08,36),new wt({color:"#FFFFFF",roughness:.2}));l.position.y=-.04,t.add(l);const u=new ut(new jt(.85,.65,.9,28),new wt({color:"#14221B",roughness:.5}));u.position.y=.45,u.castShadow=!0,t.add(u);const h=new wt({color:"#FBBF24",roughness:.6});for(let d=0;d<24;d++){const f=new ut(new ir(.11,1.15,.11),h),p=d/24*Math.PI*2,g=d%3*.22;f.position.set(Math.cos(p)*g,.85+d%2*.1,Math.sin(p)*g),f.rotation.z=Math.cos(p)*.25,f.rotation.x=Math.sin(p)*.25,f.castShadow=!0,t.add(f)}}else if(r==="drink"){const l=new ut(new jt(.75,.58,1.8,32,1,!0),new LT({color:"#FFFFFF",transparent:!0,opacity:.35,roughness:.1,metalness:.1}));l.position.y=.9,t.add(l);const u=new ut(new jt(.68,.54,1.4,32),new wt({color:o,transparent:!0,opacity:.82,roughness:.15}));u.position.y=.72,t.add(u);const h=new wt({color:"#E0F2FE",transparent:!0,opacity:.75,roughness:.1});for(let f=0;f<4;f++){const p=new ut(new ir(.28,.28,.28),h);p.position.set(f%2?.2:-.2,1.32,f<2?.18:-.18),p.rotation.set(f,f*.5,.3),t.add(p)}const d=new ut(new jt(.04,.04,2.2,12),new wt({color:"#14221B",roughness:.3}));d.position.set(.25,1.2,.1),d.rotation.z=-.22,t.add(d)}else{const l=new ut(new jt(1.4,1.2,.08,36),new wt({color:"#FFFFFF",roughness:.2}));l.position.y=-.04,t.add(l);const u=new ut(new jt(.85,.8,.45,32),new wt({color:"#78350F",roughness:.8}));u.position.y=.25,t.add(u);const h=new ut(new jt(.86,.85,.45,32),new wt({color:"#FFFBEB",roughness:.4}));h.position.y=.7,t.add(h);const d=new ut(new jt(.86,.86,.06,32),new wt({color:"#451A03",roughness:.95}));d.position.y=.95,t.add(d)}return e.forEach((l,u)=>{const h=ZT(l,r,u);t.add(h)}),t}function JT({item:s,selectedToppings:e=[],height:t=280}){const r=We.useRef(null);return We.useEffect(()=>{const o=r.current;if(!o)return;const l=o.clientWidth||360,u=o.clientHeight||t,h=new mT;h.background=new yt("#ECFDF5");const d=new ai(42,l/u,.1,100);d.position.set(0,2.7,3.8);const f=new pT({antialias:!0,alpha:!1});f.setSize(l,u),f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=v0,o.innerHTML="",o.appendChild(f.domElement);const p=new UT("#FFFBEB",.85);h.add(p);const g=new Gg("#ECFDF5",1.4);g.position.set(4,7,4),g.castShadow=!0,g.shadow.mapSize.width=1024,g.shadow.mapSize.height=1024,h.add(g);const v=new Gg("#FCD34D",.55);v.position.set(-4,3,-3),h.add(v);const _=new ut(new ef(4.5,48),new NT({opacity:.14}));_.rotation.x=-Math.PI/2,_.position.y=-.11,_.receiveShadow=!0,h.add(_);const E=QT(s,e);h.add(E);const w=new kT(d,f.domElement);w.enableDamping=!0,w.dampingFactor=.06,w.enablePan=!1,w.minDistance=2.4,w.maxDistance=6.2,w.maxPolarAngle=Math.PI/2.1,w.autoRotate=!0,w.autoRotateSpeed=1.6;let M;const y=()=>{M=requestAnimationFrame(y),w.update(),f.render(h,d)};y();const L=new ResizeObserver(()=>{if(!o)return;const P=o.clientWidth,A=o.clientHeight;P>0&&A>0&&(d.aspect=P/A,d.updateProjectionMatrix(),f.setSize(P,A))});return L.observe(o),()=>{cancelAnimationFrame(M),L.disconnect(),w.dispose(),f.dispose()}},[s,e,t]),S.jsxs("div",{className:"relative w-full overflow-hidden rounded-2xl border border-emerald-100 bg-emerald-50/70",children:[S.jsx("div",{ref:r,className:"h-[210px] w-full touch-none cursor-grab active:cursor-grabbing sm:h-[270px]"}),S.jsxs("div",{className:"pointer-events-none absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-2 text-[10px] font-medium text-amber-900/80 sm:bottom-2.5 sm:left-3 sm:right-3 sm:text-[11px]",children:[S.jsx("span",{className:"truncate rounded-full bg-white/85 px-2.5 py-1 shadow-sm backdrop-blur",children:"Drag to rotate 360° • Pinch/Scroll to zoom"}),S.jsxs("span",{className:"shrink-0 rounded-full bg-white/85 px-2.5 py-1 shadow-sm backdrop-blur",children:["3D (",e.length," toppings)"]})]})]})}const qg={pizza:"from-[#FFF1E6] via-[#FFE4D1] to-[#FFD6BA]",burger:"from-[#FEF3C7] via-[#FDE68A]/70 to-[#FCD34D]/50",pasta:"from-[#FFF7ED] via-[#FFEDD5] to-[#FED7AA]/70",bowl:"from-[#ECFDF5] via-[#D1FAE5]/80 to-[#A7F3D0]/50",fries:"from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A]/70",drink:"from-[#FFF1F2] via-[#FFE4E6] to-[#FECDD3]/70",dessert:"from-[#FDF8F6] via-[#F5EBE0] to-[#E6CCB2]/60"};function e2({modelType:s="pizza",modelColor:e="#E85D2A"}){const t=qg[s]||qg.pizza;return S.jsxs("div",{className:`relative flex h-40 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${t}`,children:[S.jsx("div",{className:"absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/40 blur-xl"}),S.jsx("div",{className:"absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-white/35 blur-xl"}),s==="pizza"&&S.jsxs("svg",{viewBox:"0 0 120 120",className:"h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105 group-hover:rotate-3",children:[S.jsx("circle",{cx:"60",cy:"60",r:"50",fill:"#D99145"}),S.jsx("circle",{cx:"60",cy:"60",r:"42",fill:e}),S.jsx("circle",{cx:"60",cy:"60",r:"39",fill:"#FEF08A",opacity:"0.92"}),S.jsx("circle",{cx:"44",cy:"46",r:"7",fill:"#DC2626"}),S.jsx("circle",{cx:"74",cy:"48",r:"7",fill:"#DC2626"}),S.jsx("circle",{cx:"58",cy:"74",r:"7",fill:"#DC2626"}),S.jsx("circle",{cx:"77",cy:"71",r:"5.5",fill:"#1F2937"}),S.jsx("circle",{cx:"42",cy:"70",r:"5.5",fill:"#1F2937"}),S.jsx("ellipse",{cx:"60",cy:"56",rx:"7",ry:"4",fill:"#16A34A",transform:"rotate(-25 60 56)"}),S.jsx("ellipse",{cx:"52",cy:"36",rx:"6",ry:"3.5",fill:"#16A34A",transform:"rotate(20 52 36)"})]}),s==="burger"&&S.jsxs("svg",{viewBox:"0 0 120 120",className:"h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105",children:[S.jsx("path",{d:"M22 54 C22 28, 98 28, 98 54 Z",fill:"#D98A3C"}),S.jsx("ellipse",{cx:"45",cy:"40",rx:"2.5",ry:"1.4",fill:"#FEF3C7"}),S.jsx("ellipse",{cx:"60",cy:"36",rx:"2.5",ry:"1.4",fill:"#FEF3C7"}),S.jsx("ellipse",{cx:"75",cy:"41",rx:"2.5",ry:"1.4",fill:"#FEF3C7"}),S.jsx("rect",{x:"20",y:"55",width:"80",height:"8",rx:"4",fill:"#4ADE80"}),S.jsx("polygon",{points:"24,62 96,62 84,72 60,66 36,72",fill:"#FACC15"}),S.jsx("rect",{x:"22",y:"68",width:"76",height:"14",rx:"7",fill:"#5C3317"}),S.jsx("rect",{x:"24",y:"83",width:"72",height:"14",rx:"6",fill:"#E09F5A"})]}),s==="pasta"&&S.jsxs("svg",{viewBox:"0 0 120 120",className:"h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105",children:[S.jsx("path",{d:"M18 60 C18 96, 102 96, 102 60 Z",fill:"#FFFFFF"}),S.jsx("ellipse",{cx:"60",cy:"60",rx:"42",ry:"14",fill:"#FFF7ED",stroke:"#FED7AA",strokeWidth:"2"}),S.jsx("ellipse",{cx:"60",cy:"58",rx:"32",ry:"9",fill:e,opacity:"0.9"}),S.jsx("path",{d:"M36 56 Q60 40 84 56",fill:"none",stroke:"#FDE047",strokeWidth:"6",strokeLinecap:"round"}),S.jsx("path",{d:"M40 61 Q60 47 80 61",fill:"none",stroke:"#FACC15",strokeWidth:"5",strokeLinecap:"round"}),S.jsx("ellipse",{cx:"60",cy:"48",rx:"6",ry:"3.5",fill:"#16A34A",transform:"rotate(-15 60 48)"})]}),s==="bowl"&&S.jsxs("svg",{viewBox:"0 0 120 120",className:"h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105",children:[S.jsx("path",{d:"M20 58 C20 96, 100 96, 100 58 Z",fill:"#FFFFFF"}),S.jsx("ellipse",{cx:"60",cy:"58",rx:"40",ry:"13",fill:"#ECFDF5"}),S.jsx("circle",{cx:"44",cy:"52",r:"10",fill:"#22C55E"}),S.jsx("circle",{cx:"62",cy:"48",r:"10",fill:"#F97316"}),S.jsx("circle",{cx:"76",cy:"54",r:"9",fill:"#EF4444"}),S.jsx("circle",{cx:"56",cy:"60",r:"8",fill:"#EAB308"})]}),s==="fries"&&S.jsxs("svg",{viewBox:"0 0 120 120",className:"h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105",children:[S.jsx("rect",{x:"40",y:"24",width:"8",height:"44",rx:"3",fill:"#FBBF24",transform:"rotate(-8 44 46)"}),S.jsx("rect",{x:"52",y:"20",width:"8",height:"48",rx:"3",fill:"#F59E0B"}),S.jsx("rect",{x:"64",y:"22",width:"8",height:"46",rx:"3",fill:"#FBBF24",transform:"rotate(7 68 45)"}),S.jsx("rect",{x:"74",y:"28",width:"8",height:"40",rx:"3",fill:"#FCD34D",transform:"rotate(14 78 48)"}),S.jsx("path",{d:"M32 54 L88 54 L80 96 L40 96 Z",fill:"#1F1A17"}),S.jsx("circle",{cx:"60",cy:"75",r:"8",fill:"#E85D2A"})]}),s==="drink"&&S.jsxs("svg",{viewBox:"0 0 120 120",className:"h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105",children:[S.jsx("line",{x1:"68",y1:"18",x2:"58",y2:"62",stroke:"#1F1A17",strokeWidth:"4",strokeLinecap:"round"}),S.jsx("path",{d:"M38 34 L82 34 L74 98 L46 98 Z",fill:"#FFFFFF",opacity:"0.65"}),S.jsx("path",{d:"M41 48 L79 48 L73 95 L47 95 Z",fill:e,opacity:"0.85"}),S.jsx("rect",{x:"48",y:"42",width:"11",height:"11",rx:"2",fill:"#E0F2FE",opacity:"0.85",transform:"rotate(12 53 47)"}),S.jsx("rect",{x:"61",y:"44",width:"10",height:"10",rx:"2",fill:"#E0F2FE",opacity:"0.85",transform:"rotate(-10 66 49)"}),S.jsx("ellipse",{cx:"44",cy:"34",rx:"7",ry:"4",fill:"#16A34A",transform:"rotate(-20 44 34)"})]}),s==="dessert"&&S.jsxs("svg",{viewBox:"0 0 120 120",className:"h-28 w-28 drop-shadow-md transition duration-300 group-hover:scale-105",children:[S.jsx("rect",{x:"34",y:"34",width:"52",height:"58",rx:"12",fill:"#FFFFFF",opacity:"0.7"}),S.jsx("rect",{x:"37",y:"68",width:"46",height:"20",rx:"6",fill:"#78350F"}),S.jsx("rect",{x:"37",y:"46",width:"46",height:"22",rx:"4",fill:"#FFFBEB"}),S.jsx("rect",{x:"37",y:"38",width:"46",height:"10",rx:"5",fill:"#451A03"}),S.jsx("circle",{cx:"60",cy:"33",r:"5",fill:"#DC2626"})]})]})}const t2=[{name:"All",emoji:"🍽️"},{name:"Wood-Fired Pizza",emoji:"🍕"},{name:"Gourmet Burgers",emoji:"🍔"},{name:"Artisanal Pasta",emoji:"🍝"},{name:"Fresh Bowls",emoji:"🥗"},{name:"Sides & Starters",emoji:"🍟"},{name:"Craft Drinks & Desserts",emoji:"🍹"}],Yg=[{key:"pending",label:"Order Sent",desc:"Waiting for reception approval"},{key:"approved",label:"Approved",desc:"Sent to cooking department"},{key:"baking",label:"Baking Food",desc:"Chef is preparing your dish"},{key:"delivered",label:"Delivered",desc:"Served fresh at your table"}],n2=["Delicious Food!","Loved 3D Menu","Fast Service","Great Toppings","Warm Ambience","Worth Every Rupee"];function i2({restaurantName:s,tagline:e,menu:t,toppings:r,tables:o,tableNumber:l,onSelectTable:u,tableOrders:h,onPlaceOrder:d,onPayBill:f,onSubmitReview:p}){var ue,me;const[g,v]=We.useState("All"),[_,E]=We.useState(!1),[w,M]=We.useState(""),[y,L]=We.useState(null),[P,A]=We.useState(""),[X,F]=We.useState([]),[O,H]=We.useState(""),[N,C]=We.useState(1),[k,te]=We.useState([]),[Z,le]=We.useState(!1),[oe,ce]=We.useState(""),[he,V]=We.useState(!1),[de,ae]=We.useState(!1),[U,ie]=We.useState("upi"),[De,J]=We.useState(30),[fe,Ee]=We.useState(!1),[Se,Ce]=We.useState(!1),[Ue,xe]=We.useState(null),[Le,Ve]=We.useState(5),[ot,j]=We.useState(5),[Ut,xt]=We.useState(5),[mt,et]=We.useState(["Delicious Food!","Loved 3D Menu"]),[Rt,Qe]=We.useState(""),[D,b]=We.useState(!1),ee=We.useMemo(()=>t.filter(B=>{if(g!=="All"&&B.category!==g||_&&!B.isVeg)return!1;if(w.trim()){const ve=w.toLowerCase();return B.name.toLowerCase().includes(ve)||B.description.toLowerCase().includes(ve)}return!0}),[t,g,_,w]),ge=B=>{var ve,Be;L(B),A(((Be=(ve=B.sizes)==null?void 0:ve[0])==null?void 0:Be.name)||"Regular"),F(B.defaultToppings||[]),H(""),C(1)},_e=B=>{F(ve=>ve.includes(B)?ve.filter(Be=>Be!==B):[...ve,B])},pe=We.useMemo(()=>r.filter(B=>X.includes(B.id)),[r,X]),Ge=We.useMemo(()=>{var Be,ht;if(!y)return 0;const B=((Be=y.sizes)==null?void 0:Be.find(zt=>zt.name===P))||((ht=y.sizes)==null?void 0:ht[0]),ve=pe.reduce((zt,St)=>zt+St.price,0);return y.price+((B==null?void 0:B.priceDelta)||0)+ve},[y,P,pe]),Pe=()=>{y&&(te(B=>[...B,{cartId:`${y.id}-${Date.now()}`,itemId:y.id,name:y.name,isVeg:y.isVeg,size:P,toppingIds:X,toppings:pe,notes:O,quantity:N,unitPrice:Ge,totalPrice:Ge*N}]),L(null),le(!0))},Fe=(B,ve)=>{te(Be=>Be.map(ht=>ht.cartId===B?{...ht,quantity:ht.quantity+ve,totalPrice:(ht.quantity+ve)*ht.unitPrice}:ht).filter(ht=>ht.quantity>0))},dt=k.reduce((B,ve)=>B+ve.totalPrice,0),Te=Math.round(dt*.05),ze=dt+Te,tt=k.reduce((B,ve)=>B+ve.quantity,0),rt=async()=>{if(!(!l||k.length===0)){V(!0);try{await d({tableNumber:l,customerName:oe,items:k.map(B=>({itemId:B.itemId,size:B.size,toppingIds:B.toppingIds,notes:B.notes,quantity:B.quantity}))}),te([]),le(!1)}finally{V(!1)}}},ke=h.filter(B=>B.status!=="rejected"),ft=ke.filter(B=>B.paymentStatus==="unpaid"),st=ft.reduce((B,ve)=>B+ve.total,0),Pt=ft.some(B=>B.status==="delivered"),W=async()=>{var B,ve;Ee(!0);try{const Be=await f({tableNumber:l,paymentMethod:U,tip:De});ae(!1),xe(((ve=(B=Be==null?void 0:Be.orders)==null?void 0:B[0])==null?void 0:ve.id)||null),b(!1),Ce(!0)}finally{Ee(!1)}},Ne=async B=>{B.preventDefault(),await p({tableNumber:l,orderId:Ue,customerName:oe,stars:Le,foodStars:ot,serviceStars:Ut,tags:mt,comment:Rt}),b(!0),setTimeout(()=>{Ce(!1),Qe("")},1600)};return S.jsxs("div",{className:"mx-auto max-w-7xl px-4 pb-28 pt-5 sm:px-6",children:[S.jsxs("div",{className:"relative mb-7 overflow-hidden rounded-[2rem] border border-emerald-200/70 bg-gradient-to-br from-white via-[#ECFDF5] to-[#FEF3C7]/80 p-5 shadow-md shadow-emerald-950/5 sm:p-8",children:[S.jsx("div",{className:"pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-200/35 blur-3xl"}),S.jsx("div",{className:"pointer-events-none absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-amber-200/35 blur-3xl"}),S.jsxs("div",{className:"relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center",children:[S.jsxs("div",{children:[S.jsxs("div",{className:"mb-2.5 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/90 px-3.5 py-1 text-xs font-bold text-[#065F46] shadow-sm",children:[S.jsx(m0,{className:"h-3.5 w-3.5"}),S.jsx("span",{children:"QR & NFC Smart Table Ordering"}),S.jsx("span",{className:"h-2 w-2 animate-pulse rounded-full bg-emerald-500"}),S.jsx("span",{className:"text-emerald-700",children:"Live Kitchen"})]}),S.jsx("h1",{className:"font-display text-3xl font-bold tracking-tight text-[#14221B] sm:text-5xl",children:s}),S.jsxs("p",{className:"mt-2 max-w-xl text-sm leading-relaxed text-[#4B6356] sm:text-base",children:[e," — Customize toppings & inspect every dish in interactive 360° 3D before ordering."]}),S.jsxs("div",{className:"mt-4 flex flex-wrap gap-2 text-[11px] font-bold text-[#065F46]",children:[S.jsx("span",{className:"rounded-full bg-white/80 px-3 py-1 shadow-sm",children:"✨ Live 3D Toppings"}),S.jsx("span",{className:"rounded-full bg-white/80 px-3 py-1 shadow-sm",children:"🔥 Real-time Baking Status"}),S.jsx("span",{className:"rounded-full bg-white/80 px-3 py-1 shadow-sm",children:"💳 Pay After Meal"})]})]}),S.jsxs("div",{className:"flex w-full items-center gap-3.5 rounded-2xl border border-emerald-200 bg-white/95 p-4 shadow-md shadow-emerald-950/5 backdrop-blur lg:w-auto lg:min-w-[240px]",children:[S.jsx("div",{className:"flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#059669] to-[#065F46] text-white shadow-sm",children:S.jsx(uy,{className:"h-5 w-5"})}),S.jsxs("div",{className:"min-w-0 flex-1",children:[S.jsx("div",{className:"text-[11px] font-bold uppercase tracking-wider text-[#647D6F]",children:"Your Table"}),S.jsx("select",{value:l,onChange:B=>u(Number(B.target.value)),className:"mt-0.5 w-full cursor-pointer bg-transparent text-base font-extrabold text-[#14221B] focus:outline-none",children:o.map(B=>S.jsxs("option",{value:B.number,children:[B.label," (Table #",B.number,")"]},B.id))})]})]})]})]}),ke.length>0&&S.jsxs("div",{className:"mb-7 rounded-3xl border border-emerald-200/80 bg-white p-5 shadow-sm",children:[S.jsxs("div",{className:"mb-4 flex flex-wrap items-center justify-between gap-3",children:[S.jsxs("div",{children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{className:"inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500"}),S.jsxs("h2",{className:"text-lg font-extrabold text-[#14221B]",children:["Table ",l," — Live Order Tracker"]})]}),S.jsx("p",{className:"text-xs text-[#4B6356]",children:"Updates automatically in real-time from Reception & Kitchen"})]}),st>0?S.jsxs("button",{onClick:()=>ae(!0),className:`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-sm transition ${Pt?"bg-emerald-600 hover:bg-emerald-700":"bg-[#059669] hover:bg-[#047857]"}`,children:[S.jsx(jh,{className:"h-4 w-4"}),"Pay Bill Online (₹",st,")"]}):S.jsxs("button",{onClick:()=>{b(!1),Ce(!0)},className:"inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-amber-600",children:[S.jsx(ua,{className:"h-4 w-4 fill-white"}),"Rate Your Meal"]})]}),S.jsx("div",{className:"grid gap-4 md:grid-cols-2",children:ke.slice(0,4).map(B=>{const ve=Yg.findIndex(Be=>Be.key===B.status);return S.jsxs("div",{className:"rounded-2xl border border-emerald-100 bg-[#F7FBF8] p-4",children:[S.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx("span",{className:"rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-[#065F46]",children:B.id}),S.jsxs("span",{className:"text-xs font-medium text-[#4B6356]",children:[B.items.reduce((Be,ht)=>Be+ht.quantity,0)," items • ₹",B.total]})]}),S.jsx("span",{className:`rounded-full px-2.5 py-0.5 text-xs font-bold ${B.paymentStatus==="paid"?"bg-emerald-100 text-emerald-700":"bg-amber-100 text-amber-800"}`,children:B.paymentStatus==="paid"?"Paid ✓":"Unpaid"})]}),S.jsx("div",{className:"grid grid-cols-4 gap-1.5",children:Yg.map((Be,ht)=>{const zt=ht<=ve,St=ht===ve;return S.jsxs("div",{className:"flex flex-col",children:[S.jsx("div",{className:`h-2 w-full rounded-full transition-all ${zt?B.status==="delivered"?"bg-emerald-500":"bg-[#059669]":"bg-emerald-100"}`}),S.jsx("span",{className:`mt-1.5 text-[11px] font-bold leading-tight ${St?B.status==="delivered"?"text-emerald-700":"text-[#059669]":zt?"text-[#14221B]":"text-[#849C8E]"}`,children:Be.label})]},Be.key)})}),S.jsxs("div",{className:"mt-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold shadow-sm",children:[B.status==="baking"&&S.jsxs(S.Fragment,{children:[S.jsx(ca,{className:"h-4 w-4 animate-bounce text-emerald-600"}),S.jsx("span",{className:"text-emerald-700",children:"Baking Food — Our chef is freshly preparing your order!"})]}),B.status==="delivered"&&S.jsxs(S.Fragment,{children:[S.jsx(Hd,{className:"h-4 w-4 text-emerald-600"}),S.jsx("span",{className:"text-emerald-700",children:"Delivered — Enjoy your meal! Pay online whenever you’re ready."})]}),B.status==="approved"&&S.jsxs(S.Fragment,{children:[S.jsx(ma,{className:"h-4 w-4 text-amber-600"}),S.jsx("span",{className:"text-amber-800",children:"Approved by Reception — Queued in the kitchen."})]}),B.status==="pending"&&S.jsxs(S.Fragment,{children:[S.jsx(Gh,{className:"h-4 w-4 text-emerald-600"}),S.jsx("span",{className:"text-[#4B6356]",children:"Order received — Reception bell is ringing for approval."})]})]})]},B.id)})})]}),S.jsxs("div",{className:"mb-6 space-y-4",children:[S.jsxs("div",{className:"flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",children:[S.jsxs("div",{className:"relative flex-1 sm:max-w-md",children:[S.jsx(ry,{className:"absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#758E80]"}),S.jsx("input",{type:"text",value:w,onChange:B=>M(B.target.value),placeholder:"Search wood-fired pizza, truffle pasta, burgers...",className:"w-full rounded-2xl border border-emerald-200/80 bg-white py-2.5 pl-10 pr-4 text-sm text-[#14221B] placeholder-[#758E80] shadow-sm focus:border-[#059669] focus:outline-none"})]}),S.jsxs("button",{onClick:()=>E(B=>!B),className:`inline-flex items-center gap-2 self-start rounded-2xl border px-4 py-2.5 text-xs font-bold transition ${_?"border-emerald-500 bg-emerald-50 text-emerald-700":"border-emerald-200/80 bg-white text-[#4B6356] hover:border-emerald-300"}`,children:[S.jsx("span",{className:`h-2.5 w-2.5 rounded-full ${_?"bg-emerald-500":"bg-emerald-400/60"}`}),"Pure Veg Only"]})]}),S.jsx("div",{className:"no-scrollbar flex gap-2 overflow-x-auto pb-1",children:t2.map(B=>S.jsxs("button",{onClick:()=>v(B.name),className:`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition ${g===B.name?"bg-[#059669] text-white shadow-md shadow-emerald-600/20":"border border-emerald-100 bg-white text-[#4B6356] hover:border-emerald-200 hover:bg-emerald-50/70"}`,children:[S.jsx("span",{children:B.emoji}),S.jsx("span",{children:B.name})]},B.name))})]}),S.jsx("div",{className:"grid gap-5 sm:grid-cols-2 lg:grid-cols-3",children:ee.map(B=>S.jsxs("div",{onClick:()=>ge(B),className:"group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-emerald-100/90 bg-white p-3.5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/5 active:scale-[0.99]",children:[S.jsxs("div",{className:"relative",children:[S.jsx(e2,{modelType:B.modelType,modelColor:B.modelColor}),S.jsxs("div",{className:"absolute left-2.5 top-2.5 flex items-center gap-1.5",children:[S.jsx("span",{className:"flex h-5 w-5 items-center justify-center rounded-md bg-white/95 shadow-sm backdrop-blur",children:S.jsx("span",{className:`h-2.5 w-2.5 rounded-full ${B.isVeg?"bg-emerald-600":"bg-red-600"}`})}),B.popular&&S.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-700 shadow-sm backdrop-blur",children:[S.jsx(ly,{className:"h-3 w-3 text-amber-500"})," Bestseller"]})]}),S.jsxs("span",{className:"absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#14221B]/85 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm backdrop-blur",children:[S.jsx(Z_,{className:"h-3 w-3 text-[#FCD34D]"}),"3D View"]})]}),S.jsxs("div",{className:"flex flex-1 flex-col px-1.5 pb-1 pt-3.5",children:[S.jsx("div",{className:"text-[11px] font-bold uppercase tracking-wider text-[#647D6F]",children:B.category}),S.jsx("h3",{className:"mt-0.5 text-lg font-extrabold text-[#14221B] transition group-hover:text-[#059669]",children:B.name}),S.jsx("p",{className:"mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#4B6356]",children:B.description}),S.jsxs("div",{className:"mt-3.5 flex items-center gap-2.5 text-xs font-medium text-[#647D6F]",children:[S.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-800",children:[S.jsx(ua,{className:"h-3 w-3 fill-amber-400 text-amber-400"}),S.jsx("strong",{children:B.rating})]}),S.jsxs("span",{className:"inline-flex items-center gap-1",children:[S.jsx(Gh,{className:"h-3.5 w-3.5"}),B.prepTime]}),S.jsx("span",{children:"•"}),S.jsx("span",{children:B.calories})]}),S.jsxs("div",{className:"mt-4 flex items-center justify-between border-t border-emerald-50 pt-3.5",children:[S.jsxs("div",{children:[S.jsx("span",{className:"text-[11px] font-medium text-[#647D6F]",children:"Starts at"}),S.jsxs("div",{className:"text-xl font-extrabold text-[#14221B]",children:["₹",B.price]})]}),S.jsxs("button",{type:"button",className:"inline-flex items-center gap-1.5 rounded-2xl bg-emerald-50 px-4 py-2.5 text-xs font-extrabold text-[#059669] transition group-hover:bg-[#059669] group-hover:text-white group-hover:shadow-md group-hover:shadow-emerald-600/20",children:[S.jsx(tc,{className:"h-4 w-4"}),"Customize"]})]})]})]},B.id))}),tt>0&&S.jsx("div",{className:"fixed bottom-5 left-1/2 z-30 w-[92%] max-w-xl -translate-x-1/2",children:S.jsxs("button",{onClick:()=>le(!0),className:"flex w-full items-center justify-between rounded-2xl bg-[#14221B] px-5 py-3.5 text-white shadow-xl transition hover:bg-[#332B26]",children:[S.jsxs("div",{className:"flex items-center gap-3",children:[S.jsx("div",{className:"flex h-9 w-9 items-center justify-center rounded-xl bg-[#059669] font-extrabold",children:tt}),S.jsxs("div",{className:"text-left",children:[S.jsxs("div",{className:"text-sm font-bold",children:["Table ",l," Order"]}),S.jsx("div",{className:"text-xs text-emerald-200",children:"Tap to review & send to kitchen"})]})]}),S.jsxs("div",{className:"flex items-center gap-2 text-base font-extrabold",children:[S.jsxs("span",{children:["₹",ze]}),S.jsx(oy,{className:"h-5 w-5 text-[#FCD34D]"})]})]})}),y&&S.jsx("div",{className:"fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-sm sm:items-center sm:p-5",children:S.jsxs("div",{className:"flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-[#F7FBF8] shadow-2xl sm:max-h-[92vh] sm:rounded-3xl",children:[S.jsxs("div",{className:"flex-1 overflow-y-auto p-4 sm:p-6",children:[S.jsxs("div",{className:"mb-3 flex items-start justify-between gap-3 sm:mb-4",children:[S.jsxs("div",{className:"min-w-0",children:[S.jsxs("span",{className:"text-[11px] font-bold uppercase tracking-wider text-[#059669] sm:text-xs",children:[y.category," • Interactive 3D"]}),S.jsx("h2",{className:"font-display text-xl font-bold text-[#14221B] sm:text-2xl",children:y.name})]}),S.jsx("button",{onClick:()=>L(null),className:"shrink-0 rounded-full bg-emerald-100 p-2 text-[#4B6356] hover:bg-emerald-200",children:S.jsx(no,{className:"h-5 w-5"})})]}),S.jsx(JT,{item:y,selectedToppings:pe}),S.jsx("p",{className:"mt-3 text-xs leading-relaxed text-[#4B6356] sm:mt-4 sm:text-sm",children:y.description}),((ue=y.sizes)==null?void 0:ue.length)>0&&S.jsxs("div",{className:"mt-4 sm:mt-5",children:[S.jsx("h4",{className:"mb-2 text-xs font-extrabold uppercase tracking-wider text-[#647D6F]",children:"Choose Portion Size"}),S.jsx("div",{className:"grid grid-cols-2 gap-2 sm:grid-cols-3",children:y.sizes.map(B=>S.jsxs("button",{onClick:()=>A(B.name),className:`rounded-2xl border p-2.5 text-left text-xs font-bold transition sm:p-3 ${P===B.name?"border-[#059669] bg-emerald-50 text-[#065F46]":"border-emerald-100 bg-white text-[#14221B] hover:border-emerald-200"}`,children:[S.jsx("div",{className:"truncate",children:B.name}),S.jsx("div",{className:"mt-0.5 text-[11px] font-semibold text-[#647D6F]",children:B.priceDelta===0?"Base price":`+₹${B.priceDelta}`})]},B.name))})]}),((me=y.availableToppings)==null?void 0:me.length)>0&&S.jsxs("div",{className:"mt-4 sm:mt-5",children:[S.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[S.jsx("h4",{className:"text-xs font-extrabold uppercase tracking-wider text-[#647D6F]",children:"Toppings & Garnish (Updates 3D)"}),S.jsxs("span",{className:"text-xs font-semibold text-[#059669]",children:[X.length," selected"]})]}),S.jsx("div",{className:"grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3",children:r.filter(B=>y.availableToppings.includes(B.id)).map(B=>{const ve=X.includes(B.id);return S.jsxs("button",{type:"button",onClick:()=>_e(B.id),className:`flex min-w-0 items-center justify-between rounded-2xl border px-3 py-2.5 text-left text-xs font-bold transition ${ve?"border-[#059669] bg-emerald-50 text-[#065F46]":"border-emerald-100 bg-white text-[#14221B] hover:border-emerald-200"}`,children:[S.jsxs("span",{className:"flex min-w-0 items-center gap-2",children:[S.jsx("span",{className:"h-3 w-3 shrink-0 rounded-full border border-black/10",style:{backgroundColor:B.color}}),S.jsx("span",{className:"truncate",children:B.name})]}),S.jsxs("span",{className:"ml-2 shrink-0 text-[11px] text-[#4B6356]",children:["+₹",B.price]})]},B.id)})})]}),S.jsx("div",{className:"mt-4 sm:mt-5",children:S.jsx("input",{type:"text",value:O,onChange:B=>H(B.target.value),placeholder:"Special cooking note (e.g., extra crispy, less spicy)...",className:"w-full rounded-2xl border border-emerald-200 bg-white px-4 py-2.5 text-sm text-[#14221B] placeholder-[#758E80] focus:border-[#059669] focus:outline-none"})})]}),S.jsxs("div",{className:"flex items-center justify-between gap-3 border-t border-emerald-100 bg-white px-4 py-3 sm:px-6 sm:py-4",children:[S.jsxs("div",{className:"flex shrink-0 items-center gap-2 rounded-2xl border border-emerald-200 bg-[#F7FBF8] px-2.5 py-1.5 sm:gap-3 sm:px-3",children:[S.jsx("button",{onClick:()=>C(B=>Math.max(1,B-1)),className:"rounded-lg p-1 text-[#4B6356] hover:bg-emerald-50",children:S.jsx(zm,{className:"h-4 w-4"})}),S.jsx("span",{className:"w-5 text-center text-sm font-extrabold",children:N}),S.jsx("button",{onClick:()=>C(B=>B+1),className:"rounded-lg p-1 text-[#4B6356] hover:bg-emerald-50",children:S.jsx(tc,{className:"h-4 w-4"})})]}),S.jsxs("button",{onClick:Pe,className:"flex-1 truncate rounded-2xl bg-[#059669] px-4 py-3 text-xs font-extrabold text-white shadow-md transition hover:bg-[#047857] sm:px-6 sm:py-3.5 sm:text-sm",children:["Add to Order — ₹",Ge*N]})]})]})}),Z&&S.jsx("div",{className:"fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm",children:S.jsxs("div",{className:"flex h-full w-full max-w-md flex-col bg-[#F7FBF8] p-5 shadow-2xl",children:[S.jsxs("div",{className:"flex items-center justify-between border-b border-emerald-100 pb-4",children:[S.jsxs("div",{children:[S.jsxs("h2",{className:"text-xl font-extrabold text-[#14221B]",children:["Table ",l," Cart"]}),S.jsx("p",{className:"text-xs text-[#4B6356]",children:"Review items before sending to Reception"})]}),S.jsx("button",{onClick:()=>le(!1),className:"rounded-full bg-emerald-100 p-2 text-[#4B6356]",children:S.jsx(no,{className:"h-5 w-5"})})]}),S.jsx("div",{className:"flex-1 space-y-3 overflow-y-auto py-4",children:k.map(B=>S.jsxs("div",{className:"rounded-2xl border border-emerald-100 bg-white p-3.5",children:[S.jsxs("div",{className:"flex items-start justify-between gap-2",children:[S.jsxs("div",{children:[S.jsx("div",{className:"text-sm font-extrabold text-[#14221B]",children:B.name}),S.jsx("div",{className:"text-xs text-[#647D6F]",children:B.size}),B.toppings.length>0&&S.jsx("div",{className:"mt-1 flex flex-wrap gap-1",children:B.toppings.map(ve=>S.jsxs("span",{className:"rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#065F46]",children:["+",ve.name]},ve.id))}),B.notes&&S.jsxs("div",{className:"mt-1 text-[11px] italic text-[#4B6356]",children:["“",B.notes,"”"]})]}),S.jsxs("div",{className:"text-sm font-extrabold text-[#14221B]",children:["₹",B.totalPrice]})]}),S.jsxs("div",{className:"mt-2.5 flex items-center justify-end gap-2",children:[S.jsx("button",{onClick:()=>Fe(B.cartId,-1),className:"rounded-lg border border-emerald-200 p-1 text-[#4B6356]",children:S.jsx(zm,{className:"h-3.5 w-3.5"})}),S.jsx("span",{className:"w-5 text-center text-xs font-bold",children:B.quantity}),S.jsx("button",{onClick:()=>Fe(B.cartId,1),className:"rounded-lg border border-emerald-200 p-1 text-[#4B6356]",children:S.jsx(tc,{className:"h-3.5 w-3.5"})})]})]},B.cartId))}),S.jsxs("div",{className:"space-y-3 border-t border-emerald-100 pt-4",children:[S.jsx("input",{type:"text",value:oe,onChange:B=>ce(B.target.value),placeholder:"Your Name (optional)",className:"w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-sm focus:border-[#059669] focus:outline-none"}),S.jsxs("div",{className:"space-y-1 text-xs text-[#4B6356]",children:[S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{children:"Subtotal"}),S.jsxs("span",{children:["₹",dt]})]}),S.jsxs("div",{className:"flex justify-between",children:[S.jsx("span",{children:"GST (5%)"}),S.jsxs("span",{children:["₹",Te]})]}),S.jsxs("div",{className:"flex justify-between text-base font-extrabold text-[#14221B]",children:[S.jsx("span",{children:"Total"}),S.jsxs("span",{children:["₹",ze]})]})]}),S.jsx("button",{disabled:he||k.length===0,onClick:rt,className:"w-full rounded-2xl bg-[#059669] py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#047857] disabled:opacity-50",children:he?"Sending Order...":`Place Order • Table ${l}`})]})]})}),de&&S.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm",children:S.jsxs("div",{className:"w-full max-w-md rounded-3xl bg-[#F7FBF8] p-6 shadow-2xl",children:[S.jsxs("div",{className:"mb-4 flex items-center justify-between",children:[S.jsxs("h2",{className:"font-display text-2xl font-bold text-[#14221B]",children:["Pay Table ",l," Bill"]}),S.jsx("button",{onClick:()=>ae(!1),className:"rounded-full bg-emerald-100 p-2 text-[#4B6356]",children:S.jsx(no,{className:"h-4 w-4"})})]}),S.jsxs("div",{className:"rounded-2xl border border-emerald-100 bg-white p-4 text-sm",children:[S.jsxs("div",{className:"flex justify-between text-[#4B6356]",children:[S.jsxs("span",{children:[ft.length," Order(s) Total"]}),S.jsxs("span",{className:"font-bold text-[#14221B]",children:["₹",st]})]}),S.jsxs("div",{className:"mt-3",children:[S.jsx("div",{className:"mb-1.5 text-xs font-bold text-[#647D6F]",children:"Add Staff Tip"}),S.jsx("div",{className:"grid grid-cols-4 gap-2",children:[0,30,50,100].map(B=>S.jsx("button",{onClick:()=>J(B),className:`rounded-xl border py-1.5 text-xs font-bold ${De===B?"border-[#059669] bg-emerald-50 text-[#059669]":"border-emerald-100 bg-[#F7FBF8] text-[#4B6356]"}`,children:B===0?"No Tip":`₹${B}`},B))})]}),S.jsxs("div",{className:"mt-4 flex justify-between border-t border-emerald-100 pt-3 text-base font-extrabold text-[#14221B]",children:[S.jsx("span",{children:"Grand Total"}),S.jsxs("span",{children:["₹",st+De]})]})]}),S.jsxs("div",{className:"mt-4 space-y-2",children:[S.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#647D6F]",children:"Payment Method"}),[{id:"upi",label:"UPI / GPay / PhonePe",icon:ay},{id:"card",label:"Credit / Debit Card",icon:jh},{id:"wallet",label:"Digital Wallet",icon:fy}].map(B=>{const ve=B.icon;return S.jsxs("button",{onClick:()=>ie(B.id),className:`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-bold transition ${U===B.id?"border-emerald-500 bg-emerald-50 text-emerald-800":"border-emerald-100 bg-white text-[#14221B]"}`,children:[S.jsx(ve,{className:"h-4 w-4"}),S.jsx("span",{children:B.label})]},B.id)})]}),S.jsx("button",{disabled:fe,onClick:W,className:"mt-5 w-full rounded-2xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-emerald-700",children:fe?"Processing Payment...":`Pay ₹${st+De} Securely`})]})}),Se&&S.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm",children:S.jsx("div",{className:"w-full max-w-md rounded-3xl bg-[#F7FBF8] p-6 shadow-2xl",children:D?S.jsxs("div",{className:"py-8 text-center",children:[S.jsx("div",{className:"mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600",children:S.jsx(ey,{className:"h-7 w-7 fill-emerald-600"})}),S.jsx("h3",{className:"font-display text-2xl font-bold text-[#14221B]",children:"Thank You for Dining!"}),S.jsx("p",{className:"mt-1 text-sm text-[#4B6356]",children:"Your rating has been shared with our team."})]}):S.jsxs("form",{onSubmit:Ne,children:[S.jsxs("div",{className:"mb-4 flex items-center justify-between",children:[S.jsxs("div",{children:[S.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-emerald-600",children:"Payment Successful ✓"}),S.jsx("h2",{className:"font-display text-2xl font-bold text-[#14221B]",children:"Rate Your Experience"})]}),S.jsx("button",{type:"button",onClick:()=>Ce(!1),className:"rounded-full bg-emerald-100 p-2 text-[#4B6356]",children:S.jsx(no,{className:"h-4 w-4"})})]}),S.jsxs("div",{className:"rounded-2xl border border-emerald-100 bg-white p-4 text-center",children:[S.jsx("div",{className:"text-xs font-bold text-[#647D6F]",children:"Overall Experience"}),S.jsx("div",{className:"mt-2 flex justify-center gap-2",children:[1,2,3,4,5].map(B=>S.jsx("button",{type:"button",onClick:()=>{Ve(B),j(B),xt(B)},className:"transition hover:scale-110",children:S.jsx(ua,{className:`h-8 w-8 ${B<=Le?"fill-amber-400 text-amber-400":"text-emerald-200"}`})},B))})]}),S.jsx("div",{className:"mt-4 flex flex-wrap gap-2",children:n2.map(B=>{const ve=mt.includes(B);return S.jsx("button",{type:"button",onClick:()=>et(Be=>Be.includes(B)?Be.filter(ht=>ht!==B):[...Be,B]),className:`rounded-full px-3 py-1.5 text-xs font-bold transition ${ve?"bg-[#059669] text-white":"border border-emerald-100 bg-white text-[#4B6356]"}`,children:B},B)})}),S.jsx("textarea",{rows:3,value:Rt,onChange:B=>Qe(B.target.value),placeholder:"Share what you loved about the food or 3D menu...",className:"mt-4 w-full rounded-2xl border border-emerald-200 bg-white p-3 text-sm focus:border-[#059669] focus:outline-none"}),S.jsx("button",{type:"submit",className:"mt-4 w-full rounded-2xl bg-[#059669] py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#047857]",children:"Submit Rating"})]})})})]})}let eo=null;function nv(){if(!eo){const s=window.AudioContext||window.webkitAudioContext;s&&(eo=new s)}return eo&&eo.state==="suspended"&&eo.resume().catch(()=>{}),eo}function Ld(){const s=nv();if(!s)return;const e=s.currentTime;[{freq:880,start:0,dur:.18},{freq:1174.66,start:.16,dur:.24},{freq:880,start:.48,dur:.18},{freq:1318.51,start:.64,dur:.35}].forEach(({freq:r,start:o,dur:l})=>{const u=s.createOscillator(),h=s.createGain();u.type="triangle",u.frequency.setValueAtTime(r,e+o),h.gain.setValueAtTime(.001,e+o),h.gain.exponentialRampToValueAtTime(.35,e+o+.02),h.gain.exponentialRampToValueAtTime(.001,e+o+l),u.connect(h),h.connect(s.destination),u.start(e+o),u.stop(e+o+l+.02)})}function r2(){const s=nv();if(!s)return;const e=s.currentTime,t=s.createOscillator(),r=s.createGain();t.type="sine",t.frequency.setValueAtTime(1046.5,e),r.gain.setValueAtTime(.001,e),r.gain.exponentialRampToValueAtTime(.28,e+.02),r.gain.exponentialRampToValueAtTime(.001,e+.45),t.connect(r),r.connect(s.destination),t.start(e),t.stop(e+.5)}function s2({orders:s,reviews:e,soundEnabled:t,onToggleSound:r,onUpdateStatus:o}){const l=s.filter(v=>v.status==="pending"),u=s.filter(v=>["approved","baking"].includes(v.status)),h=s.filter(v=>v.status==="delivered"),[d,f]=We.useState(!1);We.useEffect(()=>{if(l.length===0){f(!1);return}if(f(!0),!t)return;const v=setInterval(()=>{Ld()},4500);return()=>clearInterval(v)},[l.length,t]);const p=s.filter(v=>v.paymentStatus==="paid").reduce((v,_)=>v+_.total+(_.tip||0),0),g=e.length>0?(e.reduce((v,_)=>v+_.stars,0)/e.length).toFixed(1):"5.0";return S.jsxs("div",{className:"mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6",children:[S.jsxs("div",{className:"mb-6 flex flex-wrap items-center justify-between gap-4",children:[S.jsxs("div",{children:[S.jsx("h1",{className:"font-display text-3xl font-bold text-[#14221B]",children:"Reception Command Desk"}),S.jsx("p",{className:"text-sm text-[#4B6356]",children:"Live table order alerts, approval queue, billing status & guest ratings."})]}),S.jsxs("div",{className:"flex w-full items-center gap-2.5 sm:w-auto",children:[S.jsx("button",{onClick:()=>Ld(),className:"flex-1 rounded-xl border border-emerald-200 bg-white px-3.5 py-2 text-xs font-bold text-[#14221B] shadow-sm hover:bg-emerald-50 sm:flex-none",children:"Test Bell"}),S.jsxs("button",{onClick:r,className:`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold shadow-sm transition sm:flex-none ${t?"bg-emerald-600 text-white hover:bg-emerald-700":"bg-red-100 text-red-700 hover:bg-red-200"}`,children:[t?S.jsx(hy,{className:"h-4 w-4"}):S.jsx(dy,{className:"h-4 w-4"}),t?"Alarm ON":"Muted"]})]})]}),S.jsxs("div",{className:"mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4",children:[S.jsxs("div",{className:"rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm",children:[S.jsx("div",{className:"text-xs font-bold text-[#647D6F]",children:"Pending Approval"}),S.jsx("div",{className:"mt-1 text-2xl font-extrabold text-[#059669]",children:l.length})]}),S.jsxs("div",{className:"rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm",children:[S.jsx("div",{className:"text-xs font-bold text-[#647D6F]",children:"In Kitchen"}),S.jsx("div",{className:"mt-1 text-2xl font-extrabold text-amber-600",children:u.length})]}),S.jsxs("div",{className:"rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm",children:[S.jsx("div",{className:"text-xs font-bold text-[#647D6F]",children:"Paid Revenue"}),S.jsxs("div",{className:"mt-1 text-2xl font-extrabold text-emerald-600",children:["₹",p]})]}),S.jsxs("div",{className:"rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm",children:[S.jsx("div",{className:"text-xs font-bold text-[#647D6F]",children:"Guest Rating"}),S.jsxs("div",{className:"mt-1 flex items-center gap-1.5 text-2xl font-extrabold text-[#14221B]",children:[S.jsx("span",{children:g}),S.jsx(ua,{className:"h-5 w-5 fill-amber-400 text-amber-400"}),S.jsxs("span",{className:"text-xs font-semibold text-[#647D6F]",children:["(",e.length,")"]})]})]})]}),l.length>0&&S.jsxs("div",{className:`mb-8 rounded-3xl border-2 border-[#059669] bg-gradient-to-r from-orange-50 to-amber-50 p-5 shadow-lg ${d?"animate-alarm-ring":""}`,children:[S.jsxs("div",{className:"mb-4 flex items-center gap-3",children:[S.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-2xl bg-[#059669] text-white",children:S.jsx(Vd,{className:"h-6 w-6 animate-bounce"})}),S.jsxs("div",{children:[S.jsxs("h2",{className:"text-lg font-extrabold text-[#065F46]",children:["Incoming Table Order Alarm (",l.length,")"]}),S.jsx("p",{className:"text-xs font-medium text-[#065F46]",children:"Approve order to immediately send it to the Cooking Department."})]})]}),S.jsx("div",{className:"grid gap-4 md:grid-cols-2",children:l.map(v=>S.jsxs("div",{className:"rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm",children:[S.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsxs("span",{className:"rounded-xl bg-[#059669] px-3 py-1 text-sm font-extrabold text-white",children:["Table ",v.tableNumber]}),S.jsx("span",{className:"text-xs font-bold text-[#4B6356]",children:v.id})]}),S.jsxs("span",{className:"text-base font-extrabold text-[#14221B]",children:["₹",v.total]})]}),S.jsx("ul",{className:"mb-4 space-y-2 text-sm",children:v.items.map((_,E)=>{var w;return S.jsxs("li",{className:"rounded-xl bg-[#F7FBF8] px-3 py-2",children:[S.jsxs("div",{className:"flex justify-between font-bold text-[#14221B]",children:[S.jsxs("span",{children:[_.quantity,"× ",_.name," (",_.size,")"]}),S.jsxs("span",{children:["₹",_.totalPrice]})]}),((w=_.toppings)==null?void 0:w.length)>0&&S.jsxs("div",{className:"mt-1 text-xs text-[#065F46]",children:["Toppings: ",_.toppings.map(M=>M.name).join(", ")]}),_.notes&&S.jsxs("div",{className:"mt-0.5 text-xs italic text-[#4B6356]",children:["Note: ",_.notes]})]},E)})}),S.jsxs("div",{className:"flex gap-2",children:[S.jsxs("button",{onClick:()=>o(v.id,"approved"),className:"flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-emerald-700",children:[S.jsx(f0,{className:"h-4 w-4"}),"Approve & Send to Kitchen"]}),S.jsx("button",{onClick:()=>o(v.id,"rejected"),className:"flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700 hover:bg-red-100",children:S.jsx(no,{className:"h-4 w-4"})})]})]},v.id))})]}),S.jsxs("div",{className:"grid gap-6 lg:grid-cols-3",children:[S.jsxs("div",{className:"space-y-4 lg:col-span-2",children:[S.jsx("h3",{className:"text-lg font-extrabold text-[#14221B]",children:"Live Kitchen & Billing Status"}),u.length===0&&h.length===0?S.jsx("div",{className:"rounded-3xl border border-dashed border-emerald-200 bg-white p-8 text-center text-sm text-[#647D6F]",children:"No active or completed orders yet. Scan a table QR to place a test order!"}):S.jsx("div",{className:"space-y-3",children:[...u,...h.slice(0,12)].map(v=>{var _;return S.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm",children:[S.jsxs("div",{children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsxs("span",{className:"rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-[#065F46]",children:["Table ",v.tableNumber]}),S.jsx("span",{className:"text-xs font-bold text-[#4B6356]",children:v.id}),S.jsxs("span",{className:`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${v.status==="baking"?"bg-amber-100 text-amber-800":v.status==="delivered"?"bg-emerald-100 text-emerald-700":"bg-blue-100 text-blue-700"}`,children:[v.status==="baking"&&S.jsx(ca,{className:"h-3 w-3"}),v.status==="approved"&&S.jsx(ma,{className:"h-3 w-3"}),v.status==="delivered"&&S.jsx(Hd,{className:"h-3 w-3"}),v.status==="baking"?"Baking Food":v.status==="delivered"?"Delivered":"Queued in Kitchen"]})]}),S.jsx("div",{className:"mt-1.5 text-xs text-[#4B6356]",children:v.items.map(E=>`${E.quantity}× ${E.name}`).join(" • ")})]}),S.jsx("div",{className:"flex items-center gap-3",children:S.jsxs("div",{className:"text-right",children:[S.jsxs("div",{className:"text-sm font-extrabold text-[#14221B]",children:["₹",v.total]}),S.jsxs("div",{className:`inline-flex items-center gap-1 text-[11px] font-bold ${v.paymentStatus==="paid"?"text-emerald-600":"text-amber-700"}`,children:[S.jsx(jh,{className:"h-3 w-3"}),v.paymentStatus==="paid"?`Paid (${(_=v.paymentMethod)==null?void 0:_.toUpperCase()})`:"Unpaid"]})]})})]},v.id)})})]}),S.jsxs("div",{className:"space-y-4",children:[S.jsx("h3",{className:"text-lg font-extrabold text-[#14221B]",children:"Recent Guest Ratings"}),e.length===0?S.jsx("div",{className:"rounded-3xl border border-dashed border-emerald-200 bg-white p-6 text-center text-xs text-[#647D6F]",children:"Guest ratings will appear here right after online bill payment."}):S.jsx("div",{className:"space-y-3",children:e.slice(0,8).map(v=>{var _;return S.jsxs("div",{className:"rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm",children:[S.jsxs("div",{className:"flex items-center justify-between",children:[S.jsx("span",{className:"text-xs font-extrabold text-[#14221B]",children:v.customerName||`Table ${v.tableNumber}`}),S.jsx("div",{className:"flex items-center gap-0.5",children:Array.from({length:v.stars}).map((E,w)=>S.jsx(ua,{className:"h-3.5 w-3.5 fill-amber-400 text-amber-400"},w))})]}),((_=v.tags)==null?void 0:_.length)>0&&S.jsx("div",{className:"mt-2 flex flex-wrap gap-1",children:v.tags.map(E=>S.jsx("span",{className:"rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#065F46]",children:E},E))}),v.comment&&S.jsxs("p",{className:"mt-2 text-xs italic text-[#4B6356]",children:["“",v.comment,"”"]})]},v.id)})})]})]})]})}function o2({orders:s,onUpdateStatus:e}){const t=s.filter(l=>l.status==="approved"),r=s.filter(l=>l.status==="baking"),o=s.filter(l=>l.status==="delivered").slice(0,6);return S.jsxs("div",{className:"mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6",children:[S.jsxs("div",{className:"mb-6 flex flex-wrap items-center justify-between gap-3",children:[S.jsxs("div",{children:[S.jsx("h1",{className:"font-display text-3xl font-bold text-[#14221B]",children:"Cooking Department (Kitchen Display)"}),S.jsx("p",{className:"text-sm text-[#4B6356]",children:"Approved orders arrive here instantly. Updating status notifies the customer’s table live."})]}),S.jsxs("div",{className:"flex gap-3 text-xs font-bold",children:[S.jsxs("span",{className:"rounded-xl bg-amber-100 px-3.5 py-2 text-amber-900",children:["Queued: ",t.length]}),S.jsxs("span",{className:"rounded-xl bg-emerald-100 px-3.5 py-2 text-[#065F46]",children:["Baking Food: ",r.length]})]})]}),S.jsxs("div",{className:"grid gap-6 lg:grid-cols-2",children:[S.jsxs("div",{className:"space-y-4",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx(ma,{className:"h-5 w-5 text-[#059669]"}),S.jsxs("h2",{className:"text-lg font-extrabold text-[#14221B]",children:["Approved Queue (",t.length,")"]})]}),t.length===0?S.jsx("div",{className:"rounded-3xl border border-dashed border-emerald-200 bg-white p-8 text-center text-sm text-[#647D6F]",children:"No approved orders waiting. New orders appear here once Reception approves them."}):t.map(l=>S.jsxs("div",{className:"rounded-3xl border border-emerald-200 bg-white p-5 shadow-sm",children:[S.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsxs("span",{className:"rounded-xl bg-[#14221B] px-3 py-1 text-sm font-extrabold text-white",children:["Table ",l.tableNumber]}),S.jsx("span",{className:"text-xs font-bold text-[#647D6F]",children:l.id})]}),S.jsxs("span",{className:"inline-flex items-center gap-1 text-xs font-semibold text-[#647D6F]",children:[S.jsx(Gh,{className:"h-3.5 w-3.5"}),new Date(l.createdAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})]})]}),S.jsx("div",{className:"mb-4 space-y-2",children:l.items.map((u,h)=>{var d;return S.jsxs("div",{className:"rounded-2xl bg-[#F7FBF8] p-3",children:[S.jsxs("div",{className:"text-sm font-extrabold text-[#14221B]",children:[u.quantity,"× ",u.name," ",S.jsxs("span",{className:"font-semibold text-[#647D6F]",children:["(",u.size,")"]})]}),((d=u.toppings)==null?void 0:d.length)>0&&S.jsx("div",{className:"mt-1 flex flex-wrap gap-1",children:u.toppings.map(f=>S.jsxs("span",{className:"rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-[#065F46]",children:["+ ",f.name]},f.id))}),u.notes&&S.jsxs("div",{className:"mt-1 text-xs font-semibold text-amber-800",children:["Chef Note: ",u.notes]})]},h)})}),S.jsxs("button",{onClick:()=>e(l.id,"baking"),className:"flex w-full items-center justify-center gap-2 rounded-2xl bg-[#059669] py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#047857]",children:[S.jsx(ca,{className:"h-4 w-4"}),"Start Baking / Cooking"]})]},l.id))]}),S.jsxs("div",{className:"space-y-4",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsx(ca,{className:"h-5 w-5 text-amber-600"}),S.jsxs("h2",{className:"text-lg font-extrabold text-[#14221B]",children:["Currently Baking Food (",r.length,")"]})]}),r.length===0?S.jsx("div",{className:"rounded-3xl border border-dashed border-emerald-200 bg-white p-8 text-center text-sm text-[#647D6F]",children:"Nothing currently on the stove/oven."}):r.map(l=>S.jsxs("div",{className:"rounded-3xl border-2 border-amber-400 bg-amber-50/40 p-5 shadow-sm",children:[S.jsxs("div",{className:"mb-3 flex items-center justify-between",children:[S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsxs("span",{className:"rounded-xl bg-amber-600 px-3 py-1 text-sm font-extrabold text-white",children:["Table ",l.tableNumber]}),S.jsx("span",{className:"text-xs font-bold text-[#647D6F]",children:l.id})]}),S.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-800",children:[S.jsx(ca,{className:"h-3.5 w-3.5 animate-pulse"}),"Baking Food"]})]}),S.jsx("div",{className:"mb-4 space-y-2",children:l.items.map((u,h)=>{var d;return S.jsxs("div",{className:"rounded-2xl bg-white p-3",children:[S.jsxs("div",{className:"text-sm font-extrabold text-[#14221B]",children:[u.quantity,"× ",u.name," (",u.size,")"]}),((d=u.toppings)==null?void 0:d.length)>0&&S.jsxs("div",{className:"mt-1 text-xs font-semibold text-[#065F46]",children:["Toppings: ",u.toppings.map(f=>f.name).join(", ")]})]},h)})}),S.jsxs("button",{onClick:()=>e(l.id,"delivered"),className:"flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700",children:[S.jsx(Hd,{className:"h-4 w-4"}),"Mark Ready & Delivered to Table"]})]},l.id)),o.length>0&&S.jsxs("div",{className:"pt-4",children:[S.jsx("h3",{className:"mb-2 text-xs font-extrabold uppercase tracking-wider text-[#647D6F]",children:"Recently Delivered"}),S.jsx("div",{className:"space-y-2",children:o.map(l=>S.jsxs("div",{className:"flex items-center justify-between rounded-2xl border border-emerald-100 bg-white px-4 py-2.5 text-xs",children:[S.jsxs("span",{className:"font-bold text-[#14221B]",children:["Table ",l.tableNumber," • ",l.id]}),S.jsx("span",{className:"font-bold text-emerald-600",children:"Delivered ✓"})]},l.id))})]})]})]})]})}var a2=Object.defineProperty,hc=Object.getOwnPropertySymbols,iv=Object.prototype.hasOwnProperty,rv=Object.prototype.propertyIsEnumerable,$g=(s,e,t)=>e in s?a2(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t,Dd=(s,e)=>{for(var t in e||(e={}))iv.call(e,t)&&$g(s,t,e[t]);if(hc)for(var t of hc(e))rv.call(e,t)&&$g(s,t,e[t]);return s},Id=(s,e)=>{var t={};for(var r in s)iv.call(s,r)&&e.indexOf(r)<0&&(t[r]=s[r]);if(s!=null&&hc)for(var r of hc(s))e.indexOf(r)<0&&rv.call(s,r)&&(t[r]=s[r]);return t};/**
 * @license QR Code generator library (TypeScript)
 * Copyright (c) Project Nayuki.
 * SPDX-License-Identifier: MIT
 */var ps;(s=>{const e=class Mt{constructor(d,f,p,g){if(this.version=d,this.errorCorrectionLevel=f,this.modules=[],this.isFunction=[],d<Mt.MIN_VERSION||d>Mt.MAX_VERSION)throw new RangeError("Version value out of range");if(g<-1||g>7)throw new RangeError("Mask value out of range");this.size=d*4+17;let v=[];for(let E=0;E<this.size;E++)v.push(!1);for(let E=0;E<this.size;E++)this.modules.push(v.slice()),this.isFunction.push(v.slice());this.drawFunctionPatterns();const _=this.addEccAndInterleave(p);if(this.drawCodewords(_),g==-1){let E=1e9;for(let w=0;w<8;w++){this.applyMask(w),this.drawFormatBits(w);const M=this.getPenaltyScore();M<E&&(g=w,E=M),this.applyMask(w)}}o(0<=g&&g<=7),this.mask=g,this.applyMask(g),this.drawFormatBits(g),this.isFunction=[]}static encodeText(d,f){const p=s.QrSegment.makeSegments(d);return Mt.encodeSegments(p,f)}static encodeBinary(d,f){const p=s.QrSegment.makeBytes(d);return Mt.encodeSegments([p],f)}static encodeSegments(d,f,p=1,g=40,v=-1,_=!0){if(!(Mt.MIN_VERSION<=p&&p<=g&&g<=Mt.MAX_VERSION)||v<-1||v>7)throw new RangeError("Invalid value");let E,w;for(E=p;;E++){const P=Mt.getNumDataCodewords(E,f)*8,A=u.getTotalBits(d,E);if(A<=P){w=A;break}if(E>=g)throw new RangeError("Data too long")}for(const P of[Mt.Ecc.MEDIUM,Mt.Ecc.QUARTILE,Mt.Ecc.HIGH])_&&w<=Mt.getNumDataCodewords(E,P)*8&&(f=P);let M=[];for(const P of d){t(P.mode.modeBits,4,M),t(P.numChars,P.mode.numCharCountBits(E),M);for(const A of P.getData())M.push(A)}o(M.length==w);const y=Mt.getNumDataCodewords(E,f)*8;o(M.length<=y),t(0,Math.min(4,y-M.length),M),t(0,(8-M.length%8)%8,M),o(M.length%8==0);for(let P=236;M.length<y;P^=253)t(P,8,M);let L=[];for(;L.length*8<M.length;)L.push(0);return M.forEach((P,A)=>L[A>>>3]|=P<<7-(A&7)),new Mt(E,f,L,v)}getModule(d,f){return 0<=d&&d<this.size&&0<=f&&f<this.size&&this.modules[f][d]}getModules(){return this.modules}drawFunctionPatterns(){for(let p=0;p<this.size;p++)this.setFunctionModule(6,p,p%2==0),this.setFunctionModule(p,6,p%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const d=this.getAlignmentPatternPositions(),f=d.length;for(let p=0;p<f;p++)for(let g=0;g<f;g++)p==0&&g==0||p==0&&g==f-1||p==f-1&&g==0||this.drawAlignmentPattern(d[p],d[g]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(d){const f=this.errorCorrectionLevel.formatBits<<3|d;let p=f;for(let v=0;v<10;v++)p=p<<1^(p>>>9)*1335;const g=(f<<10|p)^21522;o(g>>>15==0);for(let v=0;v<=5;v++)this.setFunctionModule(8,v,r(g,v));this.setFunctionModule(8,7,r(g,6)),this.setFunctionModule(8,8,r(g,7)),this.setFunctionModule(7,8,r(g,8));for(let v=9;v<15;v++)this.setFunctionModule(14-v,8,r(g,v));for(let v=0;v<8;v++)this.setFunctionModule(this.size-1-v,8,r(g,v));for(let v=8;v<15;v++)this.setFunctionModule(8,this.size-15+v,r(g,v));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let d=this.version;for(let p=0;p<12;p++)d=d<<1^(d>>>11)*7973;const f=this.version<<12|d;o(f>>>18==0);for(let p=0;p<18;p++){const g=r(f,p),v=this.size-11+p%3,_=Math.floor(p/3);this.setFunctionModule(v,_,g),this.setFunctionModule(_,v,g)}}drawFinderPattern(d,f){for(let p=-4;p<=4;p++)for(let g=-4;g<=4;g++){const v=Math.max(Math.abs(g),Math.abs(p)),_=d+g,E=f+p;0<=_&&_<this.size&&0<=E&&E<this.size&&this.setFunctionModule(_,E,v!=2&&v!=4)}}drawAlignmentPattern(d,f){for(let p=-2;p<=2;p++)for(let g=-2;g<=2;g++)this.setFunctionModule(d+g,f+p,Math.max(Math.abs(g),Math.abs(p))!=1)}setFunctionModule(d,f,p){this.modules[f][d]=p,this.isFunction[f][d]=!0}addEccAndInterleave(d){const f=this.version,p=this.errorCorrectionLevel;if(d.length!=Mt.getNumDataCodewords(f,p))throw new RangeError("Invalid argument");const g=Mt.NUM_ERROR_CORRECTION_BLOCKS[p.ordinal][f],v=Mt.ECC_CODEWORDS_PER_BLOCK[p.ordinal][f],_=Math.floor(Mt.getNumRawDataModules(f)/8),E=g-_%g,w=Math.floor(_/g);let M=[];const y=Mt.reedSolomonComputeDivisor(v);for(let P=0,A=0;P<g;P++){let X=d.slice(A,A+w-v+(P<E?0:1));A+=X.length;const F=Mt.reedSolomonComputeRemainder(X,y);P<E&&X.push(0),M.push(X.concat(F))}let L=[];for(let P=0;P<M[0].length;P++)M.forEach((A,X)=>{(P!=w-v||X>=E)&&L.push(A[P])});return o(L.length==_),L}drawCodewords(d){if(d.length!=Math.floor(Mt.getNumRawDataModules(this.version)/8))throw new RangeError("Invalid argument");let f=0;for(let p=this.size-1;p>=1;p-=2){p==6&&(p=5);for(let g=0;g<this.size;g++)for(let v=0;v<2;v++){const _=p-v,w=(p+1&2)==0?this.size-1-g:g;!this.isFunction[w][_]&&f<d.length*8&&(this.modules[w][_]=r(d[f>>>3],7-(f&7)),f++)}}o(f==d.length*8)}applyMask(d){if(d<0||d>7)throw new RangeError("Mask value out of range");for(let f=0;f<this.size;f++)for(let p=0;p<this.size;p++){let g;switch(d){case 0:g=(p+f)%2==0;break;case 1:g=f%2==0;break;case 2:g=p%3==0;break;case 3:g=(p+f)%3==0;break;case 4:g=(Math.floor(p/3)+Math.floor(f/2))%2==0;break;case 5:g=p*f%2+p*f%3==0;break;case 6:g=(p*f%2+p*f%3)%2==0;break;case 7:g=((p+f)%2+p*f%3)%2==0;break;default:throw new Error("Unreachable")}!this.isFunction[f][p]&&g&&(this.modules[f][p]=!this.modules[f][p])}}getPenaltyScore(){let d=0;for(let v=0;v<this.size;v++){let _=!1,E=0,w=[0,0,0,0,0,0,0];for(let M=0;M<this.size;M++)this.modules[v][M]==_?(E++,E==5?d+=Mt.PENALTY_N1:E>5&&d++):(this.finderPenaltyAddHistory(E,w),_||(d+=this.finderPenaltyCountPatterns(w)*Mt.PENALTY_N3),_=this.modules[v][M],E=1);d+=this.finderPenaltyTerminateAndCount(_,E,w)*Mt.PENALTY_N3}for(let v=0;v<this.size;v++){let _=!1,E=0,w=[0,0,0,0,0,0,0];for(let M=0;M<this.size;M++)this.modules[M][v]==_?(E++,E==5?d+=Mt.PENALTY_N1:E>5&&d++):(this.finderPenaltyAddHistory(E,w),_||(d+=this.finderPenaltyCountPatterns(w)*Mt.PENALTY_N3),_=this.modules[M][v],E=1);d+=this.finderPenaltyTerminateAndCount(_,E,w)*Mt.PENALTY_N3}for(let v=0;v<this.size-1;v++)for(let _=0;_<this.size-1;_++){const E=this.modules[v][_];E==this.modules[v][_+1]&&E==this.modules[v+1][_]&&E==this.modules[v+1][_+1]&&(d+=Mt.PENALTY_N2)}let f=0;for(const v of this.modules)f=v.reduce((_,E)=>_+(E?1:0),f);const p=this.size*this.size,g=Math.ceil(Math.abs(f*20-p*10)/p)-1;return o(0<=g&&g<=9),d+=g*Mt.PENALTY_N4,o(0<=d&&d<=2568888),d}getAlignmentPatternPositions(){if(this.version==1)return[];{const d=Math.floor(this.version/7)+2,f=this.version==32?26:Math.ceil((this.version*4+4)/(d*2-2))*2;let p=[6];for(let g=this.size-7;p.length<d;g-=f)p.splice(1,0,g);return p}}static getNumRawDataModules(d){if(d<Mt.MIN_VERSION||d>Mt.MAX_VERSION)throw new RangeError("Version number out of range");let f=(16*d+128)*d+64;if(d>=2){const p=Math.floor(d/7)+2;f-=(25*p-10)*p-55,d>=7&&(f-=36)}return o(208<=f&&f<=29648),f}static getNumDataCodewords(d,f){return Math.floor(Mt.getNumRawDataModules(d)/8)-Mt.ECC_CODEWORDS_PER_BLOCK[f.ordinal][d]*Mt.NUM_ERROR_CORRECTION_BLOCKS[f.ordinal][d]}static reedSolomonComputeDivisor(d){if(d<1||d>255)throw new RangeError("Degree out of range");let f=[];for(let g=0;g<d-1;g++)f.push(0);f.push(1);let p=1;for(let g=0;g<d;g++){for(let v=0;v<f.length;v++)f[v]=Mt.reedSolomonMultiply(f[v],p),v+1<f.length&&(f[v]^=f[v+1]);p=Mt.reedSolomonMultiply(p,2)}return f}static reedSolomonComputeRemainder(d,f){let p=f.map(g=>0);for(const g of d){const v=g^p.shift();p.push(0),f.forEach((_,E)=>p[E]^=Mt.reedSolomonMultiply(_,v))}return p}static reedSolomonMultiply(d,f){if(d>>>8||f>>>8)throw new RangeError("Byte out of range");let p=0;for(let g=7;g>=0;g--)p=p<<1^(p>>>7)*285,p^=(f>>>g&1)*d;return o(p>>>8==0),p}finderPenaltyCountPatterns(d){const f=d[1];o(f<=this.size*3);const p=f>0&&d[2]==f&&d[3]==f*3&&d[4]==f&&d[5]==f;return(p&&d[0]>=f*4&&d[6]>=f?1:0)+(p&&d[6]>=f*4&&d[0]>=f?1:0)}finderPenaltyTerminateAndCount(d,f,p){return d&&(this.finderPenaltyAddHistory(f,p),f=0),f+=this.size,this.finderPenaltyAddHistory(f,p),this.finderPenaltyCountPatterns(p)}finderPenaltyAddHistory(d,f){f[0]==0&&(d+=this.size),f.pop(),f.unshift(d)}};e.MIN_VERSION=1,e.MAX_VERSION=40,e.PENALTY_N1=3,e.PENALTY_N2=3,e.PENALTY_N3=40,e.PENALTY_N4=10,e.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],e.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],s.QrCode=e;function t(h,d,f){if(d<0||d>31||h>>>d)throw new RangeError("Value out of range");for(let p=d-1;p>=0;p--)f.push(h>>>p&1)}function r(h,d){return(h>>>d&1)!=0}function o(h){if(!h)throw new Error("Assertion error")}const l=class Kt{constructor(d,f,p){if(this.mode=d,this.numChars=f,this.bitData=p,f<0)throw new RangeError("Invalid argument");this.bitData=p.slice()}static makeBytes(d){let f=[];for(const p of d)t(p,8,f);return new Kt(Kt.Mode.BYTE,d.length,f)}static makeNumeric(d){if(!Kt.isNumeric(d))throw new RangeError("String contains non-numeric characters");let f=[];for(let p=0;p<d.length;){const g=Math.min(d.length-p,3);t(parseInt(d.substring(p,p+g),10),g*3+1,f),p+=g}return new Kt(Kt.Mode.NUMERIC,d.length,f)}static makeAlphanumeric(d){if(!Kt.isAlphanumeric(d))throw new RangeError("String contains unencodable characters in alphanumeric mode");let f=[],p;for(p=0;p+2<=d.length;p+=2){let g=Kt.ALPHANUMERIC_CHARSET.indexOf(d.charAt(p))*45;g+=Kt.ALPHANUMERIC_CHARSET.indexOf(d.charAt(p+1)),t(g,11,f)}return p<d.length&&t(Kt.ALPHANUMERIC_CHARSET.indexOf(d.charAt(p)),6,f),new Kt(Kt.Mode.ALPHANUMERIC,d.length,f)}static makeSegments(d){return d==""?[]:Kt.isNumeric(d)?[Kt.makeNumeric(d)]:Kt.isAlphanumeric(d)?[Kt.makeAlphanumeric(d)]:[Kt.makeBytes(Kt.toUtf8ByteArray(d))]}static makeEci(d){let f=[];if(d<0)throw new RangeError("ECI assignment value out of range");if(d<128)t(d,8,f);else if(d<16384)t(2,2,f),t(d,14,f);else if(d<1e6)t(6,3,f),t(d,21,f);else throw new RangeError("ECI assignment value out of range");return new Kt(Kt.Mode.ECI,0,f)}static isNumeric(d){return Kt.NUMERIC_REGEX.test(d)}static isAlphanumeric(d){return Kt.ALPHANUMERIC_REGEX.test(d)}getData(){return this.bitData.slice()}static getTotalBits(d,f){let p=0;for(const g of d){const v=g.mode.numCharCountBits(f);if(g.numChars>=1<<v)return 1/0;p+=4+v+g.bitData.length}return p}static toUtf8ByteArray(d){d=encodeURI(d);let f=[];for(let p=0;p<d.length;p++)d.charAt(p)!="%"?f.push(d.charCodeAt(p)):(f.push(parseInt(d.substring(p+1,p+3),16)),p+=2);return f}};l.NUMERIC_REGEX=/^[0-9]*$/,l.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,l.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";let u=l;s.QrSegment=l})(ps||(ps={}));(s=>{(e=>{const t=class{constructor(o,l){this.ordinal=o,this.formatBits=l}};t.LOW=new t(0,1),t.MEDIUM=new t(1,0),t.QUARTILE=new t(2,3),t.HIGH=new t(3,2),e.Ecc=t})(s.QrCode||(s.QrCode={}))})(ps||(ps={}));(s=>{(e=>{const t=class{constructor(o,l){this.modeBits=o,this.numBitsCharCount=l}numCharCountBits(o){return this.numBitsCharCount[Math.floor((o+7)/17)]}};t.NUMERIC=new t(1,[10,12,14]),t.ALPHANUMERIC=new t(2,[9,11,13]),t.BYTE=new t(4,[8,16,16]),t.KANJI=new t(8,[8,10,12]),t.ECI=new t(7,[0,0,0]),e.Mode=t})(s.QrSegment||(s.QrSegment={}))})(ps||(ps={}));var oo=ps;/**
 * @license qrcode.react
 * Copyright (c) Paul O'Shannessy
 * SPDX-License-Identifier: ISC
 */var l2={L:oo.QrCode.Ecc.LOW,M:oo.QrCode.Ecc.MEDIUM,Q:oo.QrCode.Ecc.QUARTILE,H:oo.QrCode.Ecc.HIGH},sv=128,ov="L",av="#FFFFFF",lv="#000000",cv=!1,uv=1,c2=4,u2=0,h2=.1;function hv(s,e=0){const t=[];return s.forEach(function(r,o){let l=null;r.forEach(function(u,h){if(!u&&l!==null){t.push(`M${l+e} ${o+e}h${h-l}v1H${l+e}z`),l=null;return}if(h===r.length-1){if(!u)return;l===null?t.push(`M${h+e},${o+e} h1v1H${h+e}z`):t.push(`M${l+e},${o+e} h${h+1-l}v1H${l+e}z`);return}u&&l===null&&(l=h)})}),t.join("")}function dv(s,e){return s.slice().map((t,r)=>r<e.y||r>=e.y+e.h?t:t.map((o,l)=>l<e.x||l>=e.x+e.w?o:!1))}function d2(s,e,t,r){if(r==null)return null;const o=s.length+t*2,l=Math.floor(e*h2),u=o/e,h=(r.width||l)*u,d=(r.height||l)*u,f=r.x==null?s.length/2-h/2:r.x*u,p=r.y==null?s.length/2-d/2:r.y*u,g=r.opacity==null?1:r.opacity;let v=null;if(r.excavate){let E=Math.floor(f),w=Math.floor(p),M=Math.ceil(h+f-E),y=Math.ceil(d+p-w);v={x:E,y:w,w:M,h:y}}const _=r.crossOrigin;return{x:f,y:p,h:d,w:h,excavation:v,opacity:g,crossOrigin:_}}function f2(s,e){return e!=null?Math.max(Math.floor(e),0):s?c2:u2}function fv({value:s,level:e,minVersion:t,includeMargin:r,marginSize:o,imageSettings:l,size:u,boostLevel:h}){let d=nn.useMemo(()=>{const E=(Array.isArray(s)?s:[s]).reduce((w,M)=>(w.push(...oo.QrSegment.makeSegments(M)),w),[]);return oo.QrCode.encodeSegments(E,l2[e],t,void 0,void 0,h)},[s,e,t,h]);const{cells:f,margin:p,numCells:g,calculatedImageSettings:v}=nn.useMemo(()=>{let _=d.getModules();const E=f2(r,o),w=_.length+E*2,M=d2(_,u,E,l);return{cells:_,margin:E,numCells:w,calculatedImageSettings:M}},[d,u,l,r,o]);return{qrcode:d,margin:p,cells:f,numCells:g,calculatedImageSettings:v}}var p2=(function(){try{new Path2D().addPath(new Path2D)}catch{return!1}return!0})(),m2=nn.forwardRef(function(e,t){const r=e,{value:o,size:l=sv,level:u=ov,bgColor:h=av,fgColor:d=lv,includeMargin:f=cv,minVersion:p=uv,boostLevel:g,marginSize:v,imageSettings:_}=r,w=Id(r,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","marginSize","imageSettings"]),{style:M}=w,y=Id(w,["style"]),L=_==null?void 0:_.src,P=nn.useRef(null),A=nn.useRef(null),X=nn.useCallback(le=>{P.current=le,typeof t=="function"?t(le):t&&(t.current=le)},[t]),[F,O]=nn.useState(!1),{margin:H,cells:N,numCells:C,calculatedImageSettings:k}=fv({value:o,level:u,minVersion:p,boostLevel:g,includeMargin:f,marginSize:v,imageSettings:_,size:l});nn.useEffect(()=>{if(P.current!=null){const le=P.current,oe=le.getContext("2d");if(!oe)return;let ce=N;const he=A.current,V=k!=null&&he!==null&&he.complete&&he.naturalHeight!==0&&he.naturalWidth!==0;V&&k.excavation!=null&&(ce=dv(N,k.excavation));const de=window.devicePixelRatio||1;le.height=le.width=l*de;const ae=l/C*de;oe.scale(ae,ae),oe.fillStyle=h,oe.fillRect(0,0,C,C),oe.fillStyle=d,p2?oe.fill(new Path2D(hv(ce,H))):N.forEach(function(U,ie){U.forEach(function(De,J){De&&oe.fillRect(J+H,ie+H,1,1)})}),k&&(oe.globalAlpha=k.opacity),V&&oe.drawImage(he,k.x+H,k.y+H,k.w,k.h)}}),nn.useEffect(()=>{O(!1)},[L]);const te=Dd({height:l,width:l},M);let Z=null;return L!=null&&(Z=nn.createElement("img",{src:L,key:L,style:{display:"none"},onLoad:()=>{O(!0)},ref:A,crossOrigin:k==null?void 0:k.crossOrigin})),nn.createElement(nn.Fragment,null,nn.createElement("canvas",Dd({style:te,height:l,width:l,ref:X,role:"img"},y)),Z)});m2.displayName="QRCodeCanvas";var pv=nn.forwardRef(function(e,t){const r=e,{value:o,size:l=sv,level:u=ov,bgColor:h=av,fgColor:d=lv,includeMargin:f=cv,minVersion:p=uv,boostLevel:g,title:v,marginSize:_,imageSettings:E}=r,w=Id(r,["value","size","level","bgColor","fgColor","includeMargin","minVersion","boostLevel","title","marginSize","imageSettings"]),{margin:M,cells:y,numCells:L,calculatedImageSettings:P}=fv({value:o,level:u,minVersion:p,boostLevel:g,includeMargin:f,marginSize:_,imageSettings:E,size:l});let A=y,X=null;E!=null&&P!=null&&(P.excavation!=null&&(A=dv(y,P.excavation)),X=nn.createElement("image",{href:E.src,height:P.h,width:P.w,x:P.x+M,y:P.y+M,preserveAspectRatio:"none",opacity:P.opacity,crossOrigin:P.crossOrigin}));const F=hv(A,M);return nn.createElement("svg",Dd({height:l,width:l,viewBox:`0 0 ${L} ${L}`,ref:t,role:"img"},w),!!v&&nn.createElement("title",null,v),nn.createElement("path",{fill:h,d:`M0,0 h${L}v${L}H0z`,shapeRendering:"crispEdges"}),nn.createElement("path",{fill:d,d:F,shapeRendering:"crispEdges"}),X)});pv.displayName="QRCodeSVG";function g2({tables:s,networkIp:e,onAddTable:t,onDeleteTable:r,onPreviewTable:o}){const l=typeof window<"u"&&window.location.hostname==="localhost"&&e!=="localhost"?`http://${e}:3000`:typeof window<"u"?window.location.origin:"http://localhost:3000",[u,h]=We.useState(l),[d,f]=We.useState(""),[p,g]=We.useState(""),[v,_]=We.useState(null),E=(M,y)=>{var L;(L=navigator.clipboard)==null||L.writeText(M),_(y),setTimeout(()=>_(null),1500)},w=async M=>{M.preventDefault(),d&&(await t({number:Number(d),label:p||`Table ${d}`,seats:4}),f(""),g(""))};return S.jsxs("div",{className:"mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6",children:[S.jsxs("div",{className:"mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden",children:[S.jsxs("div",{children:[S.jsx("h1",{className:"font-display text-3xl font-bold text-[#14221B]",children:"Table QR & NFC Tap Stickers"}),S.jsx("p",{className:"text-sm text-[#4B6356]",children:"Print QR stickers or program NFC mobile tap tags for each table. Scanning auto-detects the table number!"})]}),S.jsxs("button",{onClick:()=>window.print(),className:"inline-flex items-center gap-2 rounded-2xl bg-[#14221B] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#332B26]",children:[S.jsx(iy,{className:"h-4 w-4"}),"Print All Table Stickers"]})]}),S.jsxs("div",{className:"mb-6 grid gap-4 rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm md:grid-cols-2 print:hidden",children:[S.jsxs("div",{children:[S.jsx("label",{className:"text-xs font-extrabold uppercase tracking-wider text-[#647D6F]",children:"Live Restaurant URL (Embedded in QR & NFC Tags)"}),S.jsx("input",{type:"text",value:u,onChange:M=>h(M.target.value.replace(/\/$/,"")),className:"mt-1.5 w-full rounded-xl border border-emerald-200 bg-[#F7FBF8] px-3.5 py-2 text-sm font-semibold text-[#14221B] focus:border-[#059669] focus:outline-none"}),S.jsxs("p",{className:"mt-1 text-[11px] text-[#647D6F]",children:["Tip: On the same Wi-Fi, phones can scan"," ",S.jsxs("button",{type:"button",onClick:()=>h(`http://${e}:3000`),className:"font-bold text-[#059669] underline",children:["http://",e,":3000"]})," ","or your live deployed domain."]})]}),S.jsxs("form",{onSubmit:w,className:"flex flex-col gap-2 sm:flex-row sm:items-end",children:[S.jsxs("div",{className:"w-full sm:w-24",children:[S.jsx("label",{className:"text-xs font-extrabold uppercase tracking-wider text-[#647D6F]",children:"Table #"}),S.jsx("input",{type:"number",min:"1",value:d,onChange:M=>f(M.target.value),placeholder:"11",className:"mt-1.5 w-full rounded-xl border border-emerald-200 bg-[#F7FBF8] px-3 py-2 text-sm font-semibold focus:border-[#059669] focus:outline-none"})]}),S.jsxs("div",{className:"w-full sm:flex-1",children:[S.jsx("label",{className:"text-xs font-extrabold uppercase tracking-wider text-[#647D6F]",children:"Label"}),S.jsx("input",{type:"text",value:p,onChange:M=>g(M.target.value),placeholder:"e.g. Garden 11",className:"mt-1.5 w-full rounded-xl border border-emerald-200 bg-[#F7FBF8] px-3 py-2 text-sm font-semibold focus:border-[#059669] focus:outline-none"})]}),S.jsxs("button",{type:"submit",className:"inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#059669] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#047857] sm:w-auto",children:[S.jsx(tc,{className:"h-4 w-4"}),"Add Table"]})]})]}),S.jsx("div",{className:"grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",children:s.map(M=>{const y=`${u}/?table=${M.number}`;return S.jsxs("div",{className:"flex flex-col items-center rounded-3xl border border-emerald-200 bg-white p-5 text-center shadow-sm",children:[S.jsxs("div",{className:"mb-1 flex w-full items-center justify-between print:hidden",children:[S.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#065F46]",children:[S.jsx(ny,{className:"h-3 w-3"})," ",M.nfcTagId]}),S.jsx("button",{onClick:()=>r(M.number),title:"Remove table",className:"rounded-lg p-1 text-[#849C8E] hover:bg-red-50 hover:text-red-600",children:S.jsx(cy,{className:"h-3.5 w-3.5"})})]}),S.jsx("h3",{className:"mt-1 font-display text-xl font-bold text-[#14221B]",children:M.label}),S.jsx("p",{className:"mb-3 text-xs font-semibold text-[#647D6F]",children:"Scan QR or Tap Phone for 3D Menu"}),S.jsx("div",{className:"rounded-2xl border border-emerald-100 bg-[#F7FBF8] p-3",children:S.jsx(pv,{value:y,size:148,fgColor:"#14221B",bgColor:"#F7FBF8"})}),S.jsx("div",{className:"mt-3 w-full truncate rounded-xl bg-emerald-50/70 px-2.5 py-1.5 text-[11px] font-mono text-[#4B6356]",children:y}),S.jsxs("div",{className:"mt-3 flex w-full gap-2 print:hidden",children:[S.jsx("button",{onClick:()=>E(y,M.id),className:"flex flex-1 items-center justify-center gap-1 rounded-xl border border-emerald-200 py-2 text-xs font-bold text-[#14221B] hover:bg-emerald-50",children:v===M.id?S.jsxs(S.Fragment,{children:[S.jsx(f0,{className:"h-3.5 w-3.5 text-emerald-600"})," Copied"]}):S.jsxs(S.Fragment,{children:[S.jsx(Q_,{className:"h-3.5 w-3.5"})," Copy NFC URL"]})}),S.jsxs("button",{onClick:()=>o(M.number),className:"flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#059669] py-2 text-xs font-bold text-white hover:bg-[#047857]",children:[S.jsx(J_,{className:"h-3.5 w-3.5"})," Open Menu"]})]})]},M.id)})})]})}function Kg({defaultRole:s="reception",onSuccess:e,onClose:t,isFullPage:r=!1}){const[o,l]=We.useState(s),[u,h]=We.useState(""),[d,f]=We.useState(""),[p,g]=We.useState(!1),v=async E=>{E.preventDefault(),f(""),g(!0);try{const w=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({role:o,pin:u})}),M=await w.json();if(!w.ok){f(M.error||"Incorrect PIN");return}e(M.token,M.role)}catch{f("Connection failed. Please try again.")}finally{g(!1)}},_=S.jsxs("div",{className:"w-full max-w-md rounded-3xl border border-emerald-100 bg-[#F7FBF8] p-6 shadow-2xl",children:[S.jsxs("div",{className:"mb-5 flex items-start justify-between",children:[S.jsxs("div",{className:"flex items-center gap-3",children:[S.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-2xl bg-[#14221B] text-white",children:S.jsx(sy,{className:"h-5 w-5 text-[#FCD34D]"})}),S.jsxs("div",{children:[S.jsx("h2",{className:"font-display text-2xl font-bold text-[#14221B]",children:"Staff Portal Login"}),S.jsx("p",{className:"text-xs text-[#4B6356]",children:"Authorized Reception & Kitchen staff only"})]})]}),t&&S.jsx("button",{type:"button",onClick:t,className:"rounded-full bg-emerald-100 p-2 text-[#4B6356] hover:bg-emerald-200",children:S.jsx(no,{className:"h-4 w-4"})})]}),S.jsxs("form",{onSubmit:v,className:"space-y-4",children:[S.jsxs("div",{children:[S.jsx("label",{className:"mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#647D6F]",children:"Select Department"}),S.jsxs("div",{className:"grid grid-cols-2 gap-2.5",children:[S.jsxs("button",{type:"button",onClick:()=>l("reception"),className:`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-xs font-bold transition ${o==="reception"?"border-[#059669] bg-emerald-50 text-[#065F46]":"border-emerald-100 bg-white text-[#4B6356]"}`,children:[S.jsx(Vd,{className:"h-5 w-5"}),S.jsx("span",{children:"Reception & Admin"})]}),S.jsxs("button",{type:"button",onClick:()=>l("kitchen"),className:`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-xs font-bold transition ${o==="kitchen"?"border-[#059669] bg-emerald-50 text-[#065F46]":"border-emerald-100 bg-white text-[#4B6356]"}`,children:[S.jsx(ma,{className:"h-5 w-5"}),S.jsx("span",{children:"Cooking Dept"})]})]})]}),S.jsxs("div",{children:[S.jsx("label",{className:"mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#647D6F]",children:"Enter Staff PIN"}),S.jsxs("div",{className:"relative",children:[S.jsx(p0,{className:"absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#758E80]"}),S.jsx("input",{type:"password",inputMode:"numeric",autoFocus:!0,value:u,onChange:E=>h(E.target.value),placeholder:"Enter 4-digit PIN",className:"w-full rounded-2xl border border-emerald-200 bg-white py-3 pl-10 pr-4 text-sm font-bold tracking-widest text-[#14221B] focus:border-[#059669] focus:outline-none"})]}),d&&S.jsx("p",{className:"mt-1.5 text-xs font-bold text-red-600",children:d}),S.jsxs("p",{className:"mt-2 text-[11px] text-[#647D6F]",children:["Default PINs — Reception: ",S.jsx("strong",{className:"text-[#14221B]",children:"1111"})," • Kitchen:"," ",S.jsx("strong",{className:"text-[#14221B]",children:"2222"})]})]}),S.jsx("button",{type:"submit",disabled:p||!u,className:"w-full rounded-2xl bg-[#14221B] py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-[#332B26] disabled:opacity-50",children:p?"Verifying...":"Unlock Staff Dashboard"})]})]});return r?S.jsx("div",{className:"flex min-h-[80vh] items-center justify-center px-4 py-10",children:_}):S.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm",children:_})}function v2(){const s=window.location.pathname.toLowerCase(),e=new URLSearchParams(window.location.search),t=Number(e.get("table"))||1;return s.startsWith("/reception")?{tab:"reception",table:t}:s.startsWith("/kitchen")?{tab:"kitchen",table:t}:s.startsWith("/tables")||s.startsWith("/qr")?{tab:"tables",table:t}:{tab:"customer",table:t}}function x2(){const s=We.useMemo(()=>v2(),[]),[e,t]=We.useState(s.tab),[r,o]=We.useState(s.table),[l,u]=We.useState(()=>localStorage.getItem("bb_staff_token")||""),[h,d]=We.useState(()=>localStorage.getItem("bb_staff_role")||""),[f,p]=We.useState(!1),[g,v]=We.useState("Bistro Bloom"),[_,E]=We.useState("Wood-Fired Kitchen & Artisan Bar"),[w,M]=We.useState([]),[y,L]=We.useState([]),[P,A]=We.useState([]),[X,F]=We.useState([]),[O,H]=We.useState([]),[N,C]=We.useState("localhost"),[k,te]=We.useState(!0),[Z,le]=We.useState(!0),oe=xe=>{t(xe);const Le=xe==="customer"?`/?table=${r}`:xe==="reception"?"/reception":xe==="kitchen"?"/kitchen":"/tables";window.history.pushState({},"",Le)};We.useEffect(()=>{l&&fetch("/api/auth/me",{headers:{Authorization:`Bearer ${l}`}}).then(xe=>xe.ok?xe.json():null).then(xe=>{xe!=null&&xe.authenticated?d(xe.role):(localStorage.removeItem("bb_staff_token"),localStorage.removeItem("bb_staff_role"),u(""),d(""))}).catch(()=>{})},[l]),We.useEffect(()=>{async function xe(){try{const[Le,Ve,ot,j]=await Promise.all([fetch("/api/menu").then(Ut=>Ut.json()),fetch("/api/tables").then(Ut=>Ut.json()),fetch("/api/orders").then(Ut=>Ut.json()),fetch("/api/reviews").then(Ut=>Ut.json())]);v(Le.restaurantName||"Bistro Bloom"),E(Le.tagline||""),M(Le.menu||[]),L(Le.toppings||[]),C(Le.networkIp||"localhost"),A(Ve.tables||[]),F(ot||[]),H(j||[])}catch(Le){console.error("Failed to load initial data",Le)}finally{le(!1)}}xe()},[]),We.useEffect(()=>{const xe=ec();return h==="reception"&&xe.emit("join:role","reception"),(h==="kitchen"||h==="reception")&&xe.emit("join:role","kitchen"),xe.emit("join:table",r),xe.on("order:new",Le=>{F(Ve=>Ve.some(ot=>ot.id===Le.id)?Ve:[Le,...Ve]),h==="reception"&&k&&Ld()}),xe.on("order:updated",Le=>{F(Ve=>Ve.some(j=>j.id===Le.id)?Ve.map(j=>j.id===Le.id?Le:j):[Le,...Ve]),Le.status==="approved"&&h&&k&&r2()}),xe.on("order:paid",Le=>{F(Ve=>Ve.map(ot=>ot.id===Le.id?Le:ot))}),xe.on("review:new",Le=>{H(Ve=>Ve.some(ot=>ot.id===Le.id)?Ve:[Le,...Ve])}),xe.on("tables:updated",Le=>{A(Le)}),()=>{xe.disconnect()}},[r,k,h]);const ce=(xe,Le)=>{localStorage.setItem("bb_staff_token",xe),localStorage.setItem("bb_staff_role",Le),u(xe),d(Le),p(!1),e==="customer"?oe(Le==="kitchen"?"kitchen":"reception"):Le==="kitchen"&&e!=="kitchen"&&oe("kitchen")},he=async()=>{l&&await fetch("/api/auth/logout",{method:"POST",headers:{Authorization:`Bearer ${l}`}}).catch(()=>{}),localStorage.removeItem("bb_staff_token"),localStorage.removeItem("bb_staff_role"),u(""),d(""),oe("customer")},V=()=>{localStorage.removeItem("bb_staff_token"),localStorage.removeItem("bb_staff_role"),u(""),d(""),p(!0)},de=async xe=>{const Le=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(xe)});if(!Le.ok)throw new Error("Order failed");const Ve=await Le.json();return F(ot=>ot.some(j=>j.id===Ve.id)?ot:[Ve,...ot]),Ve},ae=async(xe,Le)=>{const Ve=await fetch(`/api/orders/${xe}/status`,{method:"PATCH",headers:{"Content-Type":"application/json",Authorization:`Bearer ${l}`},body:JSON.stringify({status:Le})});if(Ve.status===401){V();return}if(Ve.ok){const ot=await Ve.json();F(j=>j.map(Ut=>Ut.id===ot.id?ot:Ut))}},U=async xe=>(await fetch("/api/orders/pay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(xe)})).json(),ie=async xe=>(await fetch("/api/reviews",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(xe)})).json(),De=async xe=>{const Le=await fetch("/api/tables",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${l}`},body:JSON.stringify(xe)});if(Le.status===401){V();return}if(Le.ok){const Ve=await Le.json();A(ot=>[...ot,Ve].sort((j,Ut)=>j.number-Ut.number))}},J=async xe=>{const Le=await fetch(`/api/tables/${xe}`,{method:"DELETE",headers:{Authorization:`Bearer ${l}`}});if(Le.status===401){V();return}Le.ok&&A(Ve=>Ve.filter(ot=>ot.number!==xe))},fe=X.filter(xe=>xe.status==="pending").length,Ee=X.filter(xe=>["approved","baking"].includes(xe.status)).length,Se=X.filter(xe=>xe.tableNumber===r),Ce=!!(l&&h),Ue=e==="customer"||Ce&&(h==="reception"||h==="kitchen"&&e==="kitchen");return Z?S.jsx("div",{className:"flex min-h-screen items-center justify-center bg-[#F7FBF8]",children:S.jsxs("div",{className:"text-center",children:[S.jsx("div",{className:"mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-emerald-200 border-t-[#059669]"}),S.jsxs("p",{className:"text-sm font-bold text-[#4B6356]",children:["Loading ",g,"..."]})]})}):S.jsxs("div",{className:"min-h-screen bg-[#F7FBF8] text-[#14221B]",children:[S.jsx("header",{className:"sticky top-0 z-40 border-b border-emerald-100 bg-white/95 backdrop-blur-md print:hidden",children:S.jsxs("div",{className:"mx-auto flex max-w-7xl flex-col gap-2.5 px-3 py-2.5 sm:px-6 md:flex-row md:items-center md:justify-between md:py-3",children:[S.jsxs("div",{className:"flex items-center justify-between gap-3",children:[S.jsxs("div",{onClick:()=>oe("customer"),className:"flex cursor-pointer items-center gap-2.5",children:[S.jsx("div",{className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#059669] text-white shadow-sm",children:S.jsx(Vm,{className:"h-5 w-5"})}),S.jsxs("div",{children:[S.jsx("div",{className:"font-display text-lg font-bold leading-none text-[#14221B]",children:g}),S.jsx("div",{className:"text-[11px] font-semibold text-[#647D6F]",children:Ce?`${h.toUpperCase()} PORTAL`:"Smart Table Menu"})]})]}),!Ce&&S.jsxs("div",{className:"flex items-center gap-2",children:[S.jsxs("span",{className:"rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#065F46]",children:["Table #",r]}),S.jsxs("button",{onClick:()=>p(!0),className:"inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-[#F7FBF8] px-3 py-1.5 text-xs font-bold text-[#4B6356] transition hover:border-emerald-300 hover:text-[#14221B]",children:[S.jsx(p0,{className:"h-3.5 w-3.5"}),S.jsx("span",{children:"Staff Login"})]})]})]}),Ce&&S.jsxs("nav",{className:"no-scrollbar flex w-full items-center gap-1.5 overflow-x-auto rounded-2xl bg-[#EFF7F1] p-1 md:w-auto",children:[S.jsxs("button",{onClick:()=>oe("customer"),className:`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${e==="customer"?"bg-white text-[#059669] shadow-sm":"text-[#4B6356] hover:text-[#14221B]"}`,children:[S.jsx(Vm,{className:"h-3.5 w-3.5"}),"Table ",r," Menu"]}),h==="reception"&&S.jsxs("button",{onClick:()=>oe("reception"),className:`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${e==="reception"?"bg-white text-[#059669] shadow-sm":"text-[#4B6356] hover:text-[#14221B]"}`,children:[S.jsx(Vd,{className:`h-3.5 w-3.5 ${fe>0?"animate-bounce text-[#059669]":""}`}),"Reception",fe>0&&S.jsx("span",{className:"rounded-full bg-[#059669] px-1.5 py-0.5 text-[10px] font-extrabold text-white",children:fe})]}),S.jsxs("button",{onClick:()=>oe("kitchen"),className:`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${e==="kitchen"?"bg-white text-[#059669] shadow-sm":"text-[#4B6356] hover:text-[#14221B]"}`,children:[S.jsx(ma,{className:"h-3.5 w-3.5"}),"Kitchen",Ee>0&&S.jsx("span",{className:"rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-extrabold text-white",children:Ee})]}),h==="reception"&&S.jsxs("button",{onClick:()=>oe("tables"),className:`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:px-3.5 ${e==="tables"?"bg-white text-[#059669] shadow-sm":"text-[#4B6356] hover:text-[#14221B]"}`,children:[S.jsx(m0,{className:"h-3.5 w-3.5"}),"QR & NFC"]}),S.jsxs("button",{onClick:he,title:"Logout Staff",className:"flex shrink-0 items-center gap-1 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50",children:[S.jsx(ty,{className:"h-3.5 w-3.5"}),"Logout"]})]})]})}),Ue?S.jsxs(S.Fragment,{children:[e==="customer"&&S.jsx(i2,{restaurantName:g,tagline:_,menu:w,toppings:y,tables:P,tableNumber:r,onSelectTable:o,tableOrders:Se,onPlaceOrder:de,onPayBill:U,onSubmitReview:ie}),e==="reception"&&h==="reception"&&S.jsx(s2,{orders:X,reviews:O,soundEnabled:k,onToggleSound:()=>te(xe=>!xe),onUpdateStatus:ae}),e==="kitchen"&&S.jsx(o2,{orders:X,onUpdateStatus:ae}),e==="tables"&&h==="reception"&&S.jsx(g2,{tables:P,networkIp:N,onAddTable:De,onDeleteTable:J,onPreviewTable:xe=>{o(xe),oe("customer")}})]}):S.jsx(Kg,{isFullPage:!0,defaultRole:e==="kitchen"?"kitchen":"reception",onSuccess:ce}),f&&S.jsx(Kg,{onSuccess:ce,onClose:()=>p(!1)})]})}n_.createRoot(document.getElementById("root")).render(S.jsx(nn.StrictMode,{children:S.jsx(x2,{})}));
